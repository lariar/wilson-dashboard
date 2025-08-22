import { Config, Target, CommercialAttributes, OperationalAttributes, FinancialAttributes } from '@/types';

export class ScoringEngine {
  private config: Config;

  constructor(config: Config) {
    this.config = config;
  }

  /**
   * Calculate the Base Composite score from Level 2 attributes
   */
  calculateBaseComposite(
    commercial: CommercialAttributes,
    operational: OperationalAttributes,
    financial: FinancialAttributes
  ): number {
    // Calculate category averages
    const commercialScore = this.calculateCategoryAverage('commercial', commercial);
    const operationalScore = this.calculateCategoryAverage('operational', operational);
    const financialScore = this.calculateCategoryAverage('financial', financial);

    // Apply category weights
    const baseComposite = 
      commercialScore * this.config.weights.categories.commercial +
      operationalScore * this.config.weights.categories.operational +
      financialScore * this.config.weights.categories.financial;

    return baseComposite;
  }

  /**
   * Calculate weighted average for a category
   */
  private calculateCategoryAverage(
    category: 'commercial' | 'operational' | 'financial',
    attributes: CommercialAttributes | OperationalAttributes | FinancialAttributes
  ): number {
    const weights = this.getCategoryWeights(category);
    const attributeKeys = Object.keys(weights);
    
    let weightedSum = 0;
    let totalWeight = 0;

    attributeKeys.forEach(key => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const attribute = (attributes as any)[key];
      if (attribute) {
        // For POC, we'll use value_envisioned as the primary score
        // In a real implementation, this would be more sophisticated
        const score = attribute.value_envisioned;
        const weight = weights[key];
        weightedSum += score * weight;
        totalWeight += weight;
      }
    });

    return totalWeight > 0 ? weightedSum / totalWeight : 0;
  }

  /**
   * Get weights for a specific category
   */
  private getCategoryWeights(category: 'commercial' | 'operational' | 'financial'): Record<string, number> {
    switch (category) {
      case 'commercial':
        return this.config.weights.commercial_subweights;
      case 'operational':
        return this.config.weights.operational_subweights;
      case 'financial':
        return this.config.weights.financial_subweights;
      default:
        return {};
    }
  }

  /**
   * Calculate all modifier factors from Level 1 inputs
   */
  calculateModifiers(target: Partial<Target>): {
    speedFactor: number;
    confidenceFactor: number;
    valueFactor: number;
    winFactor: number;
    adjustmentFactor: number;
  } {
    // Speed to Value factor: F_speed = 0.8 + 0.4*(speed_to_value/5)
    const speedFactor = 0.8 + 0.4 * ((target.speed_to_value || 1) / 5);

    // Confidence factor: F_conf = 0.9 + 0.2*(confidence_level/5)
    const confidenceFactor = 0.9 + 0.2 * ((target.confidence_level || 1) / 5);

    // Value Envisioned factor: F_value = 0.9 + 0.2*(value_envisioned/5)
    const valueFactor = 0.9 + 0.2 * ((target.value_envisioned || 1) / 5);

    // Win factor: F_win = probability_to_win/100
    const winFactor = (target.probability_to_win || 0) / 100;

    // CxO Adjustment factor: F_adj = 1 + cxo_adjustment_pct/100
    const adjustmentFactor = 1 + ((target.cxo_adjustment_pct || 0) / 100);

    return {
      speedFactor,
      confidenceFactor,
      valueFactor,
      winFactor,
      adjustmentFactor
    };
  }

  /**
   * Calculate the final WI Target Score
   */
  calculateWITargetScore(
    baseComposite: number,
    modifiers: {
      speedFactor: number;
      confidenceFactor: number;
      valueFactor: number;
      winFactor: number;
      adjustmentFactor: number;
    }
  ): number {
    // Normalize Base Composite to 0 to 100, then apply factors
    const normalizedBase = (baseComposite / 5) * 100;
    
    const finalScore = normalizedBase * 
      modifiers.speedFactor * 
      modifiers.confidenceFactor * 
      modifiers.valueFactor * 
      modifiers.winFactor * 
      modifiers.adjustmentFactor;

    return Math.round(Math.max(0, Math.min(100, finalScore)));
  }

  /**
   * Calculate complete score for a target
   */
  calculateTargetScore(
    target: Partial<Target>,
    commercial: CommercialAttributes,
    operational: OperationalAttributes,
    financial: FinancialAttributes
  ): {
    baseComposite: number;
    modifiers: {
      speedFactor: number;
      confidenceFactor: number;
      valueFactor: number;
      winFactor: number;
      adjustmentFactor: number;
    };
    wiTargetScore: number;
    breakdown: {
      commercialScore: number;
      operationalScore: number;
      financialScore: number;
    };
  } {
    const baseComposite = this.calculateBaseComposite(commercial, operational, financial);
    const modifiers = this.calculateModifiers(target);
    const wiTargetScore = this.calculateWITargetScore(baseComposite, modifiers);

    const breakdown = {
      commercialScore: this.calculateCategoryAverage('commercial', commercial),
      operationalScore: this.calculateCategoryAverage('operational', operational),
      financialScore: this.calculateCategoryAverage('financial', financial)
    };

    return {
      baseComposite,
      modifiers,
      wiTargetScore,
      breakdown
    };
  }

  /**
   * Validate that CxO adjustment is within allowed limits
   */
  validateCxOAdjustment(adjustmentPct: number): boolean {
    const [min, max] = this.config.modifiers.cxo_adjustment_pct_limits;
    return adjustmentPct >= min && adjustmentPct <= max;
  }

  /**
   * Check if CxO comment is required for this adjustment
   */
  requiresCxOComment(adjustmentPct: number): boolean {
    return Math.abs(adjustmentPct) > this.config.audit.require_cxo_comment_over_pct;
  }
}

/**
 * Load configuration from YAML file
 */
export async function loadScoringConfig(): Promise<Config> {
  const fs = await import('fs/promises');
  const yaml = await import('js-yaml');
  const path = await import('path');
  
  try {
    const configPath = path.join(process.cwd(), 'config', 'scoring.yaml');
    const fileContents = await fs.readFile(configPath, 'utf8');
    return yaml.load(fileContents) as Config;
  } catch (error) {
    console.warn('Could not load scoring config, using defaults:', error);
    // Return default config
    return {
      weights: {
        categories: { commercial: 0.40, operational: 0.35, financial: 0.25 },
        commercial_subweights: { products: 0.34, channels: 0.33, customers: 0.33 },
        operational_subweights: { front_office: 0.34, middle_back_office: 0.33, shared_services: 0.33 },
        financial_subweights: { growth: 0.34, profitability: 0.33, valuation: 0.33 }
      },
      modifiers: {
        speed_to_value: { min: 0.8, max: 1.2 },
        confidence: { min: 0.9, max: 1.1 },
        value_envisioned: { min: 0.9, max: 1.1 },
        cxo_adjustment_pct_limits: [-20, 20]
      },
      fields: {
        probability_to_win: { min: 0, max: 100 }
      },
      audit: {
        require_cxo_comment_over_pct: 10
      }
    };
  }
}
import { Target, Assessment, CommercialAttributes, OperationalAttributes, FinancialAttributes, ChangeLog, SourceLink } from '@/types';

export const mockTargets: Target[] = [
  {
    id: '1',
    name: 'TechFlow Solutions',
    sector: 'Technology',
    stage: 'Growth',
    region: 'North America',
    owner: 'John Smith',
    value_envisioned: 5,
    speed_to_value: 4,
    probability_to_win: 85,
    confidence_level: 5,
    cxo_adjustment_pct: 5,
    wi_target_score: 104,
    status: 'Active',
    created_at: '2024-01-15T10:00:00Z',
    updated_at: '2024-08-15T15:30:00Z'
  },
  {
    id: '2',
    name: 'DataVision Analytics',
    sector: 'Data & Analytics',
    stage: 'Mature',
    region: 'Europe',
    owner: 'Sarah Johnson',
    value_envisioned: 4,
    speed_to_value: 4,
    probability_to_win: 70,
    confidence_level: 4,
    cxo_adjustment_pct: 0,
    wi_target_score: 80,
    status: 'Active',
    created_at: '2024-02-01T09:15:00Z',
    updated_at: '2024-08-10T11:20:00Z'
  },
  {
    id: '3',
    name: 'CloudSecure Inc',
    sector: 'Cybersecurity',
    stage: 'Early',
    region: 'Asia Pacific',
    owner: 'Michael Chen',
    value_envisioned: 3,
    speed_to_value: 3,
    probability_to_win: 60,
    confidence_level: 3,
    cxo_adjustment_pct: -10,
    wi_target_score: 45,
    status: 'Under Review',
    created_at: '2024-03-10T14:00:00Z',
    updated_at: '2024-08-05T16:45:00Z'
  },
  {
    id: '4',
    name: 'FinTech Innovations',
    sector: 'Financial Services',
    stage: 'Growth',
    region: 'North America',
    owner: 'Emily Davis',
    value_envisioned: 4,
    speed_to_value: 5,
    probability_to_win: 75,
    confidence_level: 4,
    cxo_adjustment_pct: 15,
    wi_target_score: 95,
    status: 'Active',
    created_at: '2024-04-20T08:30:00Z',
    updated_at: '2024-08-12T10:15:00Z'
  },
  {
    id: '5',
    name: 'GreenEnergy Systems',
    sector: 'Energy',
    stage: 'Mature',
    region: 'Europe',
    owner: 'Robert Wilson',
    value_envisioned: 2,
    speed_to_value: 2,
    probability_to_win: 40,
    confidence_level: 2,
    cxo_adjustment_pct: 0,
    wi_target_score: 25,
    status: 'On Hold',
    created_at: '2024-05-15T12:00:00Z',
    updated_at: '2024-07-30T09:00:00Z'
  }
];

export const mockCommercialAttributes: Record<string, CommercialAttributes> = {
  '1': {
    products: {
      id: 'c1-p',
      name: 'Products',
      category: 'commercial',
      value_envisioned: 4,
      speed_to_value: 2,
      probability_to_win: 4,
      confidence_level: 5,
      commentary: 'Strong complement with new category creation potential'
    },
    channels: {
      id: 'c1-ch',
      name: 'Channels',
      category: 'commercial',
      value_envisioned: 4,
      speed_to_value: 3,
      probability_to_win: 4,
      confidence_level: 5,
      commentary: 'Proven channel alignment across multiple regions'
    },
    customers: {
      id: 'c1-cu',
      name: 'Customers',
      category: 'commercial',
      value_envisioned: 4,
      speed_to_value: 5,
      probability_to_win: 4,
      confidence_level: 5,
      commentary: 'Strong ICP match and referenceable customer overlap'
    }
  }
};

export const mockOperationalAttributes: Record<string, OperationalAttributes> = {
  '1': {
    front_office: {
      id: 'o1-fo',
      name: 'Front Office',
      category: 'operational',
      value_envisioned: 3,
      speed_to_value: 5,
      probability_to_win: 3,
      confidence_level: 2,
      commentary: 'Good integration fit with moderate process maturity'
    },
    middle_back_office: {
      id: 'o1-mbo',
      name: 'Middle/Back Office',
      category: 'operational',
      value_envisioned: 4,
      speed_to_value: 3,
      probability_to_win: 3,
      confidence_level: 3,
      commentary: 'Strong process alignment and tech stack compatibility'
    },
    shared_services: {
      id: 'o1-ss',
      name: 'Shared Services',
      category: 'operational',
      value_envisioned: 5,
      speed_to_value: 4,
      probability_to_win: 5,
      confidence_level: 5,
      commentary: 'Excellent shared services integration opportunity'
    }
  }
};

export const mockFinancialAttributes: Record<string, FinancialAttributes> = {
  '1': {
    growth: {
      id: 'f1-g',
      name: 'Growth',
      category: 'financial',
      value_envisioned: 4,
      speed_to_value: 4,
      probability_to_win: 4,
      confidence_level: 4,
      commentary: 'Strong revenue growth trajectory with positive trends'
    },
    profitability: {
      id: 'f1-p',
      name: 'Profitability',
      category: 'financial',
      value_envisioned: 5,
      speed_to_value: 4,
      probability_to_win: 5,
      confidence_level: 5,
      commentary: 'Excellent profitability metrics above industry average'
    },
    valuation: {
      id: 'f1-v',
      name: 'Valuation',
      category: 'financial',
      value_envisioned: 3,
      speed_to_value: 3,
      probability_to_win: 3,
      confidence_level: 4,
      commentary: 'Fair valuation based on market comps and growth potential'
    }
  }
};

export const mockAssessments: Assessment[] = [
  {
    id: 'a1',
    target_id: '1',
    period: '2024-Q3',
    assessor_id: 'cxo1',
    commercial_score: 4.0,
    operational_score: 4.0,
    financial_score: 4.0,
    total_subscores_json: JSON.stringify({
      commercial: { products: 4, channels: 4, customers: 4 },
      operational: { front_office: 3, middle_back_office: 4, shared_services: 5 },
      financial: { growth: 4, profitability: 5, valuation: 3 }
    }),
    commentary_bullets: [
      'Product: Expands product offering beyond selling of products',
      'Channel: Strong distribution capabilities in the US Family Office segment',
      'Customers: Bolsters HNW customer base significantly',
      'Integration risk is manageable with proper planning',
      'Strong leadership team with proven execution track record'
    ],
    sources_json: JSON.stringify([
      { type: 'filing', url: 'https://sec.gov/filing123', title: '10-K Annual Report' },
      { type: 'analysis', url: 'internal', title: 'Wilson Analysis Report Q3 2024' }
    ]),
    computed_at: '2024-08-15T15:30:00Z'
  }
];

export const mockChangeLogs: ChangeLog[] = [
  {
    id: 'cl1',
    entity_type: 'target',
    entity_id: '1',
    field: 'cxo_adjustment_pct',
    old_value: '0',
    new_value: '5',
    changed_by: 'Jane Wilson (CxO)',
    changed_at: '2024-08-15T15:30:00Z',
    note: 'Increased adjustment due to strong Q3 performance and improved market conditions'
  },
  {
    id: 'cl2',
    entity_type: 'target',
    entity_id: '1',
    field: 'probability_to_win',
    old_value: '80',
    new_value: '85',
    changed_by: 'John Smith (Analyst)',
    changed_at: '2024-08-14T10:15:00Z',
    note: 'Updated based on latest competitive analysis'
  },
  {
    id: 'cl3',
    entity_type: 'assessment',
    entity_id: 'a1',
    field: 'commentary_bullets',
    old_value: '4 bullets',
    new_value: '5 bullets',
    changed_by: 'Jane Wilson (CxO)',
    changed_at: '2024-08-13T14:20:00Z',
    note: 'Added leadership team assessment'
  }
];

export const mockSourceLinks: SourceLink[] = [
  {
    id: 'sl1',
    target_id: '1',
    title: '10-K Annual Report 2024',
    url: 'https://sec.gov/Archives/edgar/data/123456/000012345624000001/filing.htm',
    data_type: 'SEC Filing',
    retrieved_at: '2024-08-01T09:00:00Z',
    provenance_note: 'Latest annual filing with financial statements'
  },
  {
    id: 'sl2',
    target_id: '1',
    title: 'Company Website - About',
    url: 'https://techflowsolutions.com/about',
    data_type: 'Company Info',
    retrieved_at: '2024-08-10T14:30:00Z',
    provenance_note: 'Corporate information and leadership bios'
  },
  {
    id: 'sl3',
    target_id: '1',
    title: 'Industry Analysis Report Q2 2024',
    url: 'internal://reports/industry-analysis-q2-2024.pdf',
    data_type: 'Market Analysis',
    retrieved_at: '2024-07-15T11:45:00Z',
    provenance_note: 'Wilson internal market research and competitive positioning'
  }
];

// Helper functions to get mock data
export function getTargetById(id: string): Target | undefined {
  return mockTargets.find(target => target.id === id);
}

export function getAssessmentByTargetId(targetId: string): Assessment | undefined {
  return mockAssessments.find(assessment => assessment.target_id === targetId);
}

export function getChangeLogsByEntityId(entityId: string): ChangeLog[] {
  return mockChangeLogs.filter(log => log.entity_id === entityId);
}

export function getSourceLinksByTargetId(targetId: string): SourceLink[] {
  return mockSourceLinks.filter(link => link.target_id === targetId);
}

export function getCommercialAttributesByTargetId(targetId: string): CommercialAttributes | undefined {
  return mockCommercialAttributes[targetId];
}

export function getOperationalAttributesByTargetId(targetId: string): OperationalAttributes | undefined {
  return mockOperationalAttributes[targetId];
}

export function getFinancialAttributesByTargetId(targetId: string): FinancialAttributes | undefined {
  return mockFinancialAttributes[targetId];
}
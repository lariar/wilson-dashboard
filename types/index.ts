// Database Models
export interface Target {
  id: string;
  name: string;
  sector: string;
  stage: string;
  region: string;
  owner: string;
  value_envisioned: number; // 1 to 5
  speed_to_value: number; // 1 to 5
  probability_to_win: number; // 0 to 100
  confidence_level: number; // 1 to 5
  cxo_adjustment_pct: number; // -20 to +20
  wi_target_score: number; // 0 to 100
  status: string;
  created_at: string;
  updated_at: string;
}

export interface Assessment {
  id: string;
  target_id: string;
  period: string;
  assessor_id: string;
  commercial_score: number; // 1 to 5
  operational_score: number; // 1 to 5
  financial_score: number; // 1 to 5
  total_subscores_json: string;
  commentary_bullets: string[];
  sources_json: string;
  computed_at: string;
}

export interface ChangeLog {
  id: string;
  entity_type: string;
  entity_id: string;
  field: string;
  old_value: string;
  new_value: string;
  changed_by: string;
  changed_at: string;
  note: string;
}

export interface SourceLink {
  id: string;
  target_id: string;
  title: string;
  url: string;
  data_type: string;
  retrieved_at: string;
  provenance_note: string;
}

// Configuration Types
export interface ConfigWeights {
  categories: {
    commercial: number;
    operational: number;
    financial: number;
  };
  commercial_subweights: {
    products: number;
    channels: number;
    customers: number;
  };
  operational_subweights: {
    front_office: number;
    middle_back_office: number;
    shared_services: number;
  };
  financial_subweights: {
    growth: number;
    profitability: number;
    valuation: number;
  };
}

export interface ConfigModifiers {
  speed_to_value: { min: number; max: number };
  confidence: { min: number; max: number };
  value_envisioned: { min: number; max: number };
  cxo_adjustment_pct_limits: [number, number];
}

export interface Config {
  weights: ConfigWeights;
  modifiers: ConfigModifiers;
  fields: {
    probability_to_win: { min: number; max: number };
  };
  audit: {
    require_cxo_comment_over_pct: number;
  };
}

// Attribute Types for Level 2
export interface Attribute {
  id: string;
  name: string;
  category: 'commercial' | 'operational' | 'financial';
  value_envisioned: number;
  speed_to_value: number;
  probability_to_win: number;
  confidence_level: number;
  commentary?: string;
}

export interface CommercialAttributes {
  products: Attribute;
  channels: Attribute;
  customers: Attribute;
}

export interface OperationalAttributes {
  front_office: Attribute;
  middle_back_office: Attribute;
  shared_services: Attribute;
}

export interface FinancialAttributes {
  growth: Attribute;
  profitability: Attribute;
  valuation: Attribute;
}

// User Roles
export type UserRole = 'client' | 'cxo' | 'analyst' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

// UI Types
export interface FilterOptions {
  sector?: string;
  stage?: string;
  region?: string;
  min_score?: number;
  min_probability?: number;
  search?: string;
}

export interface SortOptions {
  field: keyof Target;
  direction: 'asc' | 'desc';
}

// Export Options
export interface ExportOptions {
  format: 'csv' | 'pdf';
  targets: string[]; // target IDs
  filters?: FilterOptions;
}
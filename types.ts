export interface FrameworkCriterion {
  name: string;
  weight: number;
  description: string;
}

export interface Company {
  rank: number;
  name: string;
  category: string;
  score: number;
  keyFactor: string;
}

export interface TopTargetDetail {
  rank: number;
  name: string;
  justificationPoints: string[];
}

export interface AnalysisData {
  framework: FrameworkCriterion[];
  companies: Company[];
  topTargets: TopTargetDetail[];
  generatedAt: string;
}

export enum AppStatus {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}
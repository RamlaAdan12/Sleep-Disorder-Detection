// src/types/sleep.ts
// Sleep Health and Lifestyle Dataset Types
export interface SleepRecord {
  id: number;
  gender: 'Male' | 'Female' | 'Other';
  age: number;
  occupation: string;
  sleepDuration: number; // hours
  qualityOfSleep: number; // 1-10 scale
  physicalActivityLevel: number; // 1-100 scale
  stressLevel: number; // 1-10 scale
  bmiCategory: 'Normal' | 'Overweight' | 'Obese' | 'Normal Weight';
  bloodPressure: string; // e.g., "120/80"
  heartRate: number; // bpm
  dailySteps: number;
  sleepDisorder: 'None' | 'Insomnia' | 'Sleep Apnea'; // historical diagnosis
}

export interface EngineeredFeatures {
  sleepEfficiency: number; // Sleep Duration / 8h
  hrvProxy: number; // Derived HRV indicator
  activityRegularityIndex: number; // Activity consistency metric
}

export interface ProcessedSleepRecord extends SleepRecord {
  engineeredFeatures: EngineeredFeatures;
}

// src/types/sleep.ts
export interface PredictionResult {
  recordId: number;
  predictedCondition: 'None' | 'Insomnia' | 'Sleep Apnea';
  confidence: number; // 0-100%
  riskLevel: 'Normal' | 'Warning' | 'Critical';
  modelUsed: 'Random Forest' ;
  featureImportance: {
    feature: string;
    importance: number; // 0-1 normalized
  }[];
  originalRecord?: SleepRecord;
}

export interface DashboardStats {
  totalRecords: number;
  averageSleepDuration: number;
  averageQuality: number;
  disorderDistribution: {
    none: number;
    insomnia: number;
    sleepApnea: number;
  };
  riskLevel: 'Normal' | 'Warning' | 'Critical';
}

// Type aliases for convenience
export type RiskLevel = 'Normal' | 'Warning' | 'Critical';
export type SleepDisorder = 'None' | 'Insomnia' | 'Sleep Apnea';
export type ModelType = 'Random Forest' | 'XGBoost' | 'Logistic Regression';
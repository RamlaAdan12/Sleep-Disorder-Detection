// src/context/SleepDataContext.tsx
import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import {
  SleepRecord,
  ProcessedSleepRecord,
  DashboardStats,
  PredictionResult,
  EngineeredFeatures,
  RiskLevel,
} from "@/types/sleep";
import { sampleSleepData } from "@/data/sampleData";

// -----------------------------
// Context Type
// -----------------------------
interface SleepDataContextType {
  rawData: SleepRecord[];
  processedData: ProcessedSleepRecord[];
  dashboardStats: DashboardStats;
  predictions: PredictionResult[];
  isDataLoaded: boolean;
  loadSampleData: () => void;
  uploadData: (records: SleepRecord[]) => void;
  clearData: () => void;
  setPredictions: (predictions: PredictionResult[]) => void;
  averageSleepByGender: { gender: string; averageDuration: number }[];
}

// -----------------------------
// Create Context
// -----------------------------
const SleepDataContext = createContext<SleepDataContextType | undefined>(undefined);

// -----------------------------
// Engineered Features Calculator
// -----------------------------
const calculateEngineeredFeatures = (r: SleepRecord): EngineeredFeatures => ({
  sleepEfficiency: r.sleepDuration / 8, // fraction, 0–1
  hrvProxy: (100 - r.heartRate) / (r.stressLevel + 1), // match CSV
  activityRegularityIndex: r.dailySteps / (r.physicalActivityLevel + 1), // match CSV
});

// -----------------------------
// Process Records
// -----------------------------
const processRecords = (records: SleepRecord[]): ProcessedSleepRecord[] =>
  records.map((r) => ({
    ...r,
    engineeredFeatures: calculateEngineeredFeatures(r),
  }));

// -----------------------------
// Risk Level Determination
// -----------------------------
const determineRiskLevel = (predictions: PredictionResult[]): RiskLevel => {
  if (predictions.some((p) => p.predictedCondition === "Sleep Apnea")) return "Critical";
  if (predictions.some((p) => p.predictedCondition === "Insomnia")) return "Warning";
  return "Normal";
};

// -----------------------------
// Dashboard Stats
// -----------------------------
const calculateDashboardStats = (records: SleepRecord[], predictions: PredictionResult[]): DashboardStats => {
  const totalRecords = records.length;

  const disorderDistribution = { none: 0, insomnia: 0, sleepApnea: 0 };
  records.forEach((r) => {
    if (r.sleepDisorder === "None") disorderDistribution.none++;
    else if (r.sleepDisorder === "Insomnia") disorderDistribution.insomnia++;
    else if (r.sleepDisorder === "Sleep Apnea") disorderDistribution.sleepApnea++;
  });

  const averageSleepDuration = totalRecords > 0
    ? records.reduce((sum, r) => sum + r.sleepDuration, 0) / totalRecords
    : 0;

  const averageQuality = totalRecords > 0
    ? records.reduce((sum, r) => sum + r.qualityOfSleep, 0) / totalRecords
    : 0;

  return {
    totalRecords,
    averageSleepDuration,
    averageQuality,
    disorderDistribution,
    riskLevel: determineRiskLevel(predictions),
  };
};

// -----------------------------
// Average Sleep Duration by Gender
// -----------------------------
const calculateAverageSleepByGender = (records: SleepRecord[]) => {
  const grouped: Record<string, { total: number; count: number }> = {};
  records.forEach((r) => {
    const gender = r.gender || "Unknown";
    if (!grouped[gender]) grouped[gender] = { total: 0, count: 0 };
    grouped[gender].total += r.sleepDuration;
    grouped[gender].count += 1;
  });
  return Object.entries(grouped).map(([gender, { total, count }]) => ({
    gender,
    averageDuration: count > 0 ? total / count : 0,
  }));
};

// -----------------------------
// Provider
// -----------------------------
export function SleepDataProvider({ children }: { children: ReactNode }) {
  const [rawData, setRawData] = useState<SleepRecord[]>([]);
  const [processedData, setProcessedData] = useState<ProcessedSleepRecord[]>([]);
  const [predictions, setPredictionsState] = useState<PredictionResult[]>([]);
  const [dashboardStats, setDashboardStats] = useState<DashboardStats>({
    totalRecords: 0,
    averageSleepDuration: 0,
    averageQuality: 0,
    disorderDistribution: { none: 0, insomnia: 0, sleepApnea: 0 },
    riskLevel: "Normal",
  });
  const [isDataLoaded, setIsDataLoaded] = useState(false);

  // Load sample data on mount
  useEffect(() => {
    loadSampleData();
  }, []);

  // -----------------------------
  // Load Sample Data
  // -----------------------------
  const loadSampleData = () => {
    setRawData(sampleSleepData);
    const processed = processRecords(sampleSleepData);
    setProcessedData(processed);
    setPredictionsState([]);
    setDashboardStats(calculateDashboardStats(sampleSleepData, []));
    setIsDataLoaded(true);
  };

  // -----------------------------
  // Upload Data
  // -----------------------------
  const uploadData = (records: SleepRecord[]) => {
    setRawData(records);
    const processed = processRecords(records);
    setProcessedData(processed);
    setPredictionsState([]);
    setDashboardStats(calculateDashboardStats(records, []));
    setIsDataLoaded(true);
  };

  // -----------------------------
  // Clear Data
  // -----------------------------
  const clearData = () => {
    setRawData([]);
    setProcessedData([]);
    setPredictionsState([]);
    setDashboardStats({
      totalRecords: 0,
      averageSleepDuration: 0,
      averageQuality: 0,
      disorderDistribution: { none: 0, insomnia: 0, sleepApnea: 0 },
      riskLevel: "Normal",
    });
    setIsDataLoaded(false);
  };

  // -----------------------------
  // Set Predictions
  // -----------------------------
  const setPredictions = (newPredictions: PredictionResult[]) => {
    setPredictionsState(newPredictions);
    setDashboardStats(calculateDashboardStats(rawData, newPredictions));
  };

  return (
    <SleepDataContext.Provider
      value={{
        rawData,
        processedData,
        dashboardStats,
        predictions,
        isDataLoaded,
        loadSampleData,
        uploadData,
        clearData,
        setPredictions,
        averageSleepByGender: calculateAverageSleepByGender(rawData),
      }}
    >
      {children}
    </SleepDataContext.Provider>
  );
}

// -----------------------------
// Custom Hook
// -----------------------------
export function useSleepData() {
  const context = useContext(SleepDataContext);
  if (!context) throw new Error("useSleepData must be used within SleepDataProvider");
  return context;
}
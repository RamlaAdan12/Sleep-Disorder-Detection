/// src/data/sampleData.ts
import { SleepRecord, EngineeredFeatures, ProcessedSleepRecord } from '@/types/sleep';

// -----------------------------
// Sample dataset
// -----------------------------
export const sampleSleepData: SleepRecord[] = [
  {
    id: 1,
    gender: 'Male',
    age: 30,
    occupation: 'Engineer',
    sleepDuration: 8,
    qualityOfSleep: 8,
    physicalActivityLevel: 70,
    stressLevel: 3,
    bmiCategory: 'Normal',
    bloodPressure: '120/80',
    heartRate: 65,
    dailySteps: 8000,
    sleepDisorder: 'None',
  },
  {
    id: 2,
    gender: 'Female',
    age: 28,
    occupation: 'Teacher',
    sleepDuration: 5,
    qualityOfSleep: 4,
    physicalActivityLevel: 40,
    stressLevel: 8,
    bmiCategory: 'Normal',
    bloodPressure: '110/70',
    heartRate: 72,
    dailySteps: 3000,
    sleepDisorder: 'Insomnia',
  },
  {
    id: 3,
    gender: 'Male',
    age: 55,
    occupation: 'Driver',
    sleepDuration: 7.5,
    qualityOfSleep: 6,
    physicalActivityLevel: 20,
    stressLevel: 5,
    bmiCategory: 'Overweight',
    bloodPressure: '140/90',
    heartRate: 85,
    dailySteps: 2000,
    sleepDisorder: 'Sleep Apnea',
  },
  {
    id: 4,
    gender: 'Female',
    age: 35,
    occupation: 'Doctor',
    sleepDuration: 6.5,
    qualityOfSleep: 7,
    physicalActivityLevel: 60,
    stressLevel: 5,
    bmiCategory: 'Normal',
    bloodPressure: '115/75',
    heartRate: 68,
    dailySteps: 7000,
    sleepDisorder: 'None',
  },
  {
    id: 5,
    gender: 'Male',
    age: 40,
    occupation: 'Lawyer',
    sleepDuration: 5.8,
    qualityOfSleep: 4,
    physicalActivityLevel: 30,
    stressLevel: 7,
    bmiCategory: 'Overweight',
    bloodPressure: '132/85',
    heartRate: 80,
    dailySteps: 3500,
    sleepDisorder: 'Insomnia',
  },
  {
    id: 6,
    gender: 'Male',
    age: 50,
    occupation: 'Driver',
    sleepDuration: 7.8,
    qualityOfSleep: 6,
    physicalActivityLevel: 25,
    stressLevel: 6,
    bmiCategory: 'Obese',
    bloodPressure: '145/92',
    heartRate: 88,
    dailySteps: 2500,
    sleepDisorder: 'Sleep Apnea',
  },
];

// -----------------------------
// Engineered Features
// -----------------------------
export function calculateEngineeredFeatures(record: SleepRecord): EngineeredFeatures {
  const sleepEfficiency = record.sleepDuration / 8; // keep raw fraction
  const hrvProxy = (100 - record.heartRate) / (record.stressLevel + 1);
  const activityRegularityIndex = record.dailySteps / (record.physicalActivityLevel + 1);

  return {
    sleepEfficiency,
    hrvProxy,
    activityRegularityIndex,
  };
}

// Process records using this
export function processRecords(records: SleepRecord[]): ProcessedSleepRecord[] {
  return records.map(record => ({
    ...record,
    engineeredFeatures: calculateEngineeredFeatures(record),
  }));
}

// -----------------------------
// Corrected Time Series for Chart
// -----------------------------
export function generateTimeSeriesData(records: SleepRecord[]) {
  return records.map(record => ({
    day: record.id, // x-axis
    heartRate: record.heartRate, // left Y-axis
    sleepDuration: record.sleepDuration, // right Y-axis
  }));
}

// -----------------------------
// Radar Chart Data
// -----------------------------
export function generateRadarData() {
  const avgDeepSleep = 2.5;
  const avgREMSleep = 2.0;
  const avgLightSleep = 3.0;
  const avgAwake = 0.5;

  return {
    metrics: [
      { metric: 'Deep Sleep', value: avgDeepSleep / 8, description: 'Restorative sleep phase', healthyRange: '15-25%' },
      { metric: 'REM Sleep', value: avgREMSleep / 8, description: 'Dreaming and memory consolidation', healthyRange: '20-25%' },
      { metric: 'Light Sleep', value: avgLightSleep / 8, description: 'Transitional sleep phase', healthyRange: '50-60%' },
      { metric: 'Awake', value: avgAwake / 8, description: 'Time spent awake during night', healthyRange: '<5%' },
      { metric: 'Efficiency', value: sampleSleepData.reduce((acc, r) => acc + r.qualityOfSleep, 0) / sampleSleepData.length, description: 'Overall sleep quality', healthyRange: '>85%' },
      { metric: 'Restfulness', value: 70 + Math.random() * 15 - 5, description: 'Perceived restfulness', healthyRange: '>75%' },
    ],
  };
}

// -----------------------------
// Heart Rate Data by Hour
// -----------------------------
export function generateHeartRateData(hours: number = 24) {
  const data: { time: string; heartRate: number }[] = [];
  const now = new Date();

  for (let i = 0; i < hours; i++) {
    const time = new Date(now);
    time.setHours(time.getHours() - (hours - i));

    const hourOfDay = time.getHours();
    let baseRate = 65;
    if (hourOfDay >= 22 || hourOfDay <= 6) baseRate = 55;
    else if (hourOfDay >= 7 && hourOfDay <= 9) baseRate = 70;
    else if (hourOfDay >= 17 && hourOfDay <= 20) baseRate = 75;
    else baseRate = 68;

    const heartRate = Math.round(baseRate + Math.random() * 8 - 4);
    data.push({ time: time.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }), heartRate });
  }

  return data;
}
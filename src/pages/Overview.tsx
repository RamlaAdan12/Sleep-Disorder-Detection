// src/pages/Overview.tsx
import { DashboardLayout } from "@/components/DashboardLayout";
import { HeroSection } from "@/components/dashboard/HeroSection";
import { StatsCard } from "@/components/dashboard/StatsCard";
import { DisorderDistributionChart } from "@/components/dashboard/DisorderDistributionChart";
import { SleepMetricsRadar } from "@/components/dashboard/SleepMetricsRadar";
import { EngineeredFeaturesChart } from "@/components/dashboard/EngineeredFeaturesChart";
import { AverageSleepByGenderChart } from "@/components/dashboard/AverageSleepByGenderChart";
import { AverageSleepByAgeChart } from "@/components/dashboard/AverageSleepByAgeChart";
import { StressVsSleepQualityChart } from "@/components/dashboard/StressVsSleepQualityChart";
import { SleepDurationByDisorderChart } from "@/components/dashboard/SleepDurationByDisorderChart";
import { HeartRateVsSleepQualityChart } from "@/components/dashboard/HeartRateVsSleepQualityChart";
import { SleepDurationVsQualityChart } from "@/components/dashboard/SleepDurationVsQualityChart";

import { useSleepData } from "@/context/SleepDataContext";
import {
  Moon,
  Clock,
  Activity,
  CheckCircle,
  AlertTriangle,
  AlertCircle,
} from "lucide-react";

const Overview = () => {
  const { dashboardStats, isDataLoaded } = useSleepData();

  const stats = dashboardStats || {
    totalRecords: 0,
    averageSleepDuration: 0,
    averageQuality: 0,
    disorderDistribution: {
      none: 0,
      insomnia: 0,
      sleepApnea: 0,
    },
  };

  const {
    totalRecords,
    averageSleepDuration,
    averageQuality,
    disorderDistribution,
  } = stats;

  const hasDisorderData =
    disorderDistribution.none +
      disorderDistribution.insomnia +
      disorderDistribution.sleepApnea >
    0;

  if (!isDataLoaded) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-[60vh]">
          <p className="text-muted-foreground text-lg text-center px-4">
            No dataset loaded. Please upload a CSV dataset first.
          </p>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="space-y-8">

        {/* Header */}
        <div className="px-1">
          <h1 className="text-2xl md:text-3xl font-bold text-foreground">
            Sleep Health Dashboard
          </h1>
        </div>

        {/* Hero */}
        <HeroSection />

        {/* Stats Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          <StatsCard
            title="Total Records"
            value={totalRecords}
            subtitle="patients"
            icon={Activity}
            variant="primary"
          />
          <StatsCard
            title="Avg Sleep Duration"
            value={averageSleepDuration?.toFixed(2)}
            subtitle="hours"
            icon={Clock}
            variant="secondary"
          />
          <StatsCard
            title="Avg Sleep Quality"
            value={averageQuality?.toFixed(2)}
            subtitle="/10"
            icon={Moon}
            variant="success"
          />
          <StatsCard
            title="Healthy Sleep"
            value={disorderDistribution?.none ?? 0}
            subtitle={`of ${totalRecords}`}
            icon={CheckCircle}
            variant="success"
          />
          <StatsCard
            title="Insomnia Cases"
            value={disorderDistribution?.insomnia ?? 0}
            subtitle={`of ${totalRecords}`}
            icon={AlertTriangle}
            variant="warning"
          />
          <StatsCard
            title="Sleep Apnea Cases"
            value={disorderDistribution?.sleepApnea ?? 0}
            subtitle={`of ${totalRecords}`}
            icon={AlertCircle}
            variant="critical"
          />
        </div>

        {/* Charts Section */}
        <div className="space-y-6">

          {/* Row 1 */}
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            <div className="min-h-[300px]">
              {hasDisorderData ? (
                <DisorderDistributionChart />
              ) : (
                <EmptyState title="No Disorder Data Available" />
              )}
            </div>

            <div className="min-h-[300px]">
              <EngineeredFeaturesChart />
            </div>

            <div className="min-h-[300px]">
              <AverageSleepByGenderChart />
            </div>
          </div>

          {/* Row 2 */}
          <div className="grid gap-6 md:grid-cols-2">
            <div className="min-h-[320px]">
              <SleepMetricsRadar />
            </div>

            <div className="min-h-[320px]">
              <AverageSleepByAgeChart />
            </div>
          </div>

          {/* Row 3 */}
          <div className="grid gap-6">
            <div className="min-h-[350px]">
              <StressVsSleepQualityChart />
            </div>
          </div>

          {/* Advanced Insights */}
          <div className="space-y-4">
            <div>
              <h2 className="text-xl font-semibold text-foreground">
                Advanced Insights
              </h2>
              <p className="text-muted-foreground text-sm">
                Relationships between key sleep health metrics
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              <div className="min-h-[300px]">
                {hasDisorderData ? (
                  <SleepDurationByDisorderChart />
                ) : (
                  <EmptyState title="No Disorder-based Data" />
                )}
              </div>

              <div className="min-h-[300px]">
                <HeartRateVsSleepQualityChart />
              </div>

              <div className="min-h-[300px]">
                <SleepDurationVsQualityChart />
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

// Empty State
const EmptyState = ({ title }: { title: string }) => (
  <div className="flex items-center justify-center h-full min-h-[250px] border rounded-xl bg-muted/30">
    <p className="text-muted-foreground text-sm text-center px-4">
      {title}
    </p>
  </div>
);

export default Overview;
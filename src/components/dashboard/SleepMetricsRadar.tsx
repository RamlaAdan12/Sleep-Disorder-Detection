import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useSleepData } from '@/context/SleepDataContext';
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  Tooltip,
} from 'recharts';

export function SleepMetricsRadar() {
  const { processedData } = useSleepData();

  if (!processedData || processedData.length === 0) {
    return (
      <Card className="border-dashed">
        <CardContent className="p-8 md:p-12 text-center text-muted-foreground">
          No sleep data available.
        </CardContent>
      </Card>
    );
  }

  // -----------------------------
  // Averages
  // -----------------------------
  const avgSleepEfficiency =
    processedData.reduce((sum, r) => sum + r.engineeredFeatures.sleepEfficiency, 0) /
    processedData.length;

  const avgHRV =
    processedData.reduce((sum, r) => sum + r.engineeredFeatures.hrvProxy, 0) /
    processedData.length;

  const avgActivity =
    processedData.reduce((sum, r) => sum + r.engineeredFeatures.activityRegularityIndex, 0) /
    processedData.length;

  // -----------------------------
  // Proper normalization
  // -----------------------------
  const normalize = (value: number, min: number, max: number) => {
    return Math.min(100, Math.max(0, ((value - min) / (max - min)) * 100));
  };

  const data = [
    {
      metric: 'Sleep Efficiency',
      value: Math.round(avgSleepEfficiency * 100),
    },
    {
      metric: 'HRV Proxy',
      value: Math.round(normalize(avgHRV, 0, 15)),
    },
    {
      metric: 'Activity Regularity',
      value: Math.round(normalize(avgActivity, 0, 150)),
    },
  ];

  return (
    <Card className="w-full h-full">
      <CardHeader>
        <CardTitle>Sleep Metrics Overview</CardTitle>
      </CardHeader>

      <CardContent className="flex flex-col gap-4 md:gap-6">
        {/* Radar Chart */}
        <div className="w-full h-[240px] sm:h-[280px] md:h-[320px]">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart data={data} outerRadius="75%">
              <PolarGrid />
              <PolarAngleAxis dataKey="metric" />
              <PolarRadiusAxis domain={[0, 100]} />
              <Tooltip formatter={(value: number) => `${value}%`} />
              <Radar
                dataKey="value"
                stroke="hsl(var(--primary))"
                fill="hsl(var(--primary))"
                fillOpacity={0.5}
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        {/* Legend / Info */}
        <div className="space-y-2 w-full">
          {data.map((item) => (
            <div
              key={item.metric}
              className="flex justify-between text-xs sm:text-sm md:text-sm border-b pb-2"
            >
              <span>{item.metric}</span>
              <span>{item.value}%</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
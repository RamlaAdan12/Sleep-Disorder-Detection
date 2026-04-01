import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useSleepData } from '@/context/SleepDataContext';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

export function StressVsSleepQualityChart() {
  const { rawData } = useSleepData();

  if (!rawData || rawData.length === 0) {
    return (
      <Card className="border-dashed">
        <CardContent className="p-12 text-center text-muted-foreground">
          No sleep data available to display Stress vs Sleep Quality.
        </CardContent>
      </Card>
    );
  }

  // ✅ Aggregate data
  const stressMap: Record<number, { total: number; count: number }> = {};

  rawData.forEach((r) => {
    if (!stressMap[r.stressLevel]) {
      stressMap[r.stressLevel] = { total: 0, count: 0 };
    }
    stressMap[r.stressLevel].total += r.qualityOfSleep;
    stressMap[r.stressLevel].count += 1;
  });

  const data = Object.entries(stressMap)
    .map(([stressLevel, { total, count }]) => ({
      stressLevel: Number(stressLevel),
      averageSleepQuality: +(total / count).toFixed(1),
    }))
    .sort((a, b) => a.stressLevel - b.stressLevel);

  return (
    <Card className="shadow-sm">
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-semibold">
          Stress vs Sleep Quality
        </CardTitle>
      </CardHeader>

      <CardContent>
        <div className="h-[320px] w-full">
          <ResponsiveContainer>
            <LineChart data={data} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
              
              {/* ✅ LIGHT GRID */}
              <CartesianGrid stroke="rgba(0,0,0,0.05)" />

              <XAxis
                dataKey="stressLevel"
                tick={{ fontSize: 12 }}
              />

              <YAxis
                domain={[0, 10]}
                tick={{ fontSize: 12 }}
              />

              <Tooltip
                formatter={(value: number) => [
                  `${value}/10`,
                  'Sleep Quality',
                ]}
                contentStyle={{
                  borderRadius: '8px',
                  border: '1px solid hsl(var(--border))',
                }}
              />

              {/* 🔥 CLEAN LINE */}
              <Line
                type="monotone"
                dataKey="averageSleepQuality"
                stroke="hsl(var(--primary))"
                strokeWidth={3}
                dot={{ r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* ✅ VALUES BELOW (CONSISTENCY) */}
        <div className="mt-4 space-y-2">
          {data.map((item) => (
            <div
              key={item.stressLevel}
              className="flex justify-between text-sm border-b pb-2"
            >
              <span className="font-medium">
                Stress Level {item.stressLevel}
              </span>
              <span className="text-muted-foreground font-medium">
                {item.averageSleepQuality}/10
              </span>
            </div>
          ))}
        </div>

      </CardContent>
    </Card>
  );
}
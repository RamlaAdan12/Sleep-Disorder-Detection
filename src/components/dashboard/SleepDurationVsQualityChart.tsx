// src/components/dashboard/SleepDurationVsQualityChart.tsx

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useSleepData } from '@/context/SleepDataContext';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';

export function SleepDurationVsQualityChart() {
  const { rawData } = useSleepData();

  if (!rawData || rawData.length === 0) {
    return (
      <Card className="border-dashed h-full">
        <CardContent className="p-12 text-center text-muted-foreground">
          No data available.
        </CardContent>
      </Card>
    );
  }

  // Sleep ranges
  const ranges = {
    '<6 hrs': { total: 0, count: 0 },
    '6–7 hrs': { total: 0, count: 0 },
    '7–8 hrs': { total: 0, count: 0 },
    '8+ hrs': { total: 0, count: 0 },
  };

  rawData.forEach((r) => {
    const d = Number(r.sleepDuration);
    const q = Number(r.qualityOfSleep);

    if (isNaN(d) || isNaN(q)) return;

    if (d < 6) {
      ranges['<6 hrs'].total += q;
      ranges['<6 hrs'].count++;
    } else if (d < 7) {
      ranges['6–7 hrs'].total += q;
      ranges['6–7 hrs'].count++;
    } else if (d < 8) {
      ranges['7–8 hrs'].total += q;
      ranges['7–8 hrs'].count++;
    } else {
      ranges['8+ hrs'].total += q;
      ranges['8+ hrs'].count++;
    }
  });

  // Stable order
  const data = ['<6 hrs', '6–7 hrs', '7–8 hrs', '8+ hrs'].map((key) => {
    const v = ranges[key];
    return {
      name: key,
      value: v.count ? +(v.total / v.count).toFixed(1) : 0,
    };
  });

  // Color scale
  const colors = ['#ef4444', '#f59e0b', '#3b82f6', '#22c55e'];

  return (
    <Card className="shadow-sm h-full">
      <CardHeader>
        <CardTitle className="text-base font-semibold">
          Sleep Duration vs Sleep Quality
        </CardTitle>
      </CardHeader>

      <CardContent>
        {/* Chart */}
        <div className="h-[340px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={data}
              margin={{ top: 20, right: 20, left: 10, bottom: 60 }}
              barCategoryGap="80%" // 👈 increase spacing between bars
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />

              {/* X-axis */}
              <XAxis
                dataKey="name"
                interval={0}
                height={60} // 👈 more height for labels
                tick={{ fontSize: 12 }}
                angle={-20} // 👈 slight rotation for readability
                textAnchor="end"
              />

              {/* Y-axis */}
              <YAxis
                domain={[0, 10]}
                tick={{ fontSize: 12 }}
              />

              <Tooltip formatter={(v: number) => [`${v}/10`, 'Sleep Quality']} />

              {/* Bars */}
              <Bar dataKey="value" barSize={28} radius={[8, 8, 0, 0]} minPointSize={4}>
                {data.map((_, index) => (
                  <Cell key={index} fill={colors[index]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Summary List */}
        <div className="mt-4 space-y-2">
          {data.map((item, index) => (
            <div
              key={item.name}
              className="flex justify-between items-center text-sm border-b pb-2"
            >
              <span
                className="font-medium"
                style={{ color: colors[index] }}
              >
                {item.name}
              </span>
              <span className="text-muted-foreground font-semibold">
                {item.value}/10
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
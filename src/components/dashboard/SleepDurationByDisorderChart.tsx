// src/components/dashboard/SleepDurationByDisorderChart.tsx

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

export function SleepDurationByDisorderChart() {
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

  // ✅ Color mapping
  const colorMap: Record<string, string> = {
    None: '#22c55e',         // green
    'Sleep Apnea': '#f59e0b', // yellow
    Insomnia: '#ef4444',     // red
  };

  // ✅ Initialize map
  const map: Record<string, { total: number; count: number }> = {
    None: { total: 0, count: 0 },
    Insomnia: { total: 0, count: 0 },
    'Sleep Apnea': { total: 0, count: 0 },
  };

  // ✅ Normalize disorder names
  const normalize = (value: any): 'None' | 'Insomnia' | 'Sleep Apnea' => {
    const v = (value || '').toString().toLowerCase().trim();

    if (!v || v === 'none') return 'None';
    if (v.includes('insomnia')) return 'Insomnia';
    if (v.includes('apnea')) return 'Sleep Apnea';

    return 'None';
  };

  // ✅ Aggregate data
  rawData.forEach((r) => {
    const duration = Number(r.sleepDuration);
    if (isNaN(duration)) return;

    const key = normalize(r.sleepDisorder);

    map[key].total += duration;
    map[key].count++;
  });

  // ✅ Stable order for X-axis
  const data = ['None', 'Sleep Apnea', 'Insomnia'].map((key) => ({
    name: key,
    value:
      map[key].count === 0
        ? 0
        : +(map[key].total / map[key].count).toFixed(1),
  }));

  return (
    <Card className="shadow-sm h-full">
      <CardHeader>
        <CardTitle className="text-base font-semibold">
          Sleep Duration by Disorder
        </CardTitle>
      </CardHeader>

      <CardContent>
        {/* Chart */}
        <div className="h-[340px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={data}
              margin={{ top: 20, right: 20, left: 10, bottom: 40 }}
              barCategoryGap="30%"
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />

              {/* ✅ Fixed X-axis */}
              <XAxis
                dataKey="name"
                interval={0}
                angle={-15}
                textAnchor="end"
                height={50}
                tick={{ fontSize: 12 }}
              />

              {/* ✅ Fixed Y-axis */}
              <YAxis
                domain={[0, 'dataMax + 1']}
                tick={{ fontSize: 12 }}
                label={{
                  value: 'Avg Sleep (hrs)',
                  angle: -90,
                  position: 'insideLeft',
                }}
              />

              <Tooltip
                formatter={(v: number) => [`${v} hrs`, 'Avg Sleep Duration']}
              />

              {/* ✅ Colored bars */}
              <Bar dataKey="value" barSize={40} radius={[8, 8, 0, 0]}>
                {data.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={colorMap[entry.name]}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* ✅ Summary List */}
        <div className="mt-4 space-y-2">
          {data.map((item) => (
            <div
              key={item.name}
              className="flex justify-between items-center text-sm border-b pb-2"
            >
              <span
                className="font-medium"
                style={{ color: colorMap[item.name] }}
              >
                {item.name}
              </span>
              <span className="text-muted-foreground font-semibold">
                {item.value} hrs
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
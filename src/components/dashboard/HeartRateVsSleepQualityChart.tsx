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

export function HeartRateVsSleepQualityChart() {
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

  // Adjusted heart rate ranges
  const ranges = {
    Low: { total: 0, count: 0 },     // hr < 70
    Normal: { total: 0, count: 0 },  // 70 ≤ hr ≤ 85
    High: { total: 0, count: 0 },    // hr > 85
  };

  rawData.forEach((r) => {
    const hr = Number(r.heartRate);
    const q = Number(r.qualityOfSleep);
    if (isNaN(hr) || isNaN(q)) return;

    if (hr < 70) {
      ranges.Low.total += q;
      ranges.Low.count++;
    } else if (hr <= 85) {
      ranges.Normal.total += q;
      ranges.Normal.count++;
    } else {
      ranges.High.total += q;
      ranges.High.count++;
    }
  });

  const colors = {
    Low: '#3b82f6',     // blue
    Normal: '#22c55e',  // green
    High: '#ef4444',    // red
  };

  const data = ['Low', 'Normal', 'High'].map((key) => {
    const v = ranges[key];
    return {
      name: key,
      value: v.count ? +(v.total / v.count).toFixed(1) : 0,
      count: v.count, // ✅ store user count
    };
  });

  return (
    <Card className="shadow-sm h-full">
      <CardHeader>
        <CardTitle className="text-base font-semibold">
          Heart Rate vs Sleep Quality
        </CardTitle>
      </CardHeader>

      <CardContent>
        {/* Chart */}
        <div className="h-[340px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 20, right: 20, left: 10, bottom: 40 }} barCategoryGap="55%">
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="name" interval={0} height={50} tick={{ fontSize: 12 }} />
              <YAxis
                domain={[0, 10]}
                tick={{ fontSize: 12 }}
                label={{ value: 'Avg Quality (/10)', angle: -90, position: 'insideLeft' }}
              />
              <Tooltip formatter={(v: number) => [`${v}/10`, 'Sleep Quality']} />

              <Bar dataKey="value" barSize={26} radius={[8, 8, 0, 0]} minPointSize={4}>
                {data.map((entry, index) => (
                  <Cell key={index} fill={colors[entry.name]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Summary with counts */}
        <div className="mt-4 space-y-2">
          {data.map((item) => (
            <div key={item.name} className="flex justify-between items-center text-sm border-b pb-2">
              <span className="font-medium" style={{ color: colors[item.name] }}>
                {item.name}
              </span>
              <span className="text-muted-foreground font-semibold">
                {item.value}/10 ({item.count} users)
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
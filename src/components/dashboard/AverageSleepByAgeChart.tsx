 import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useSleepData } from '@/context/SleepDataContext';
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

const ageRanges = [
  { label: '18–25', min: 18, max: 25 },
  { label: '26–35', min: 26, max: 35 },
  { label: '36–45', min: 36, max: 45 },
  { label: '46–55', min: 46, max: 55 },
  { label: '56+', min: 56, max: Infinity },
];

const COLORS = ['#22c55e', '#3b82f6', '#eab308', '#ef4444', '#8b5cf6'];

export function AverageSleepByAgeChart() {
  const { rawData } = useSleepData();

  if (!rawData || rawData.length === 0) {
    return (
      <Card className="border-dashed">
        <CardContent className="p-8 md:p-12 text-center">
          <p className="text-muted-foreground text-sm md:text-base">
            No sleep data available to display.
          </p>
        </CardContent>
      </Card>
    );
  }

  const data = ageRanges
    .map((range) => {
      const records = rawData.filter(
        (r) => r.age >= range.min && r.age <= range.max
      );

      const avg =
        records.length > 0
          ? records.reduce((sum, r) => sum + r.sleepDuration, 0) /
            records.length
          : 0;

      return {
        name: range.label,
        value: Number(avg.toFixed(1)),
      };
    })
    .filter((d) => d.value > 0);

  return (
    <Card className="shadow-sm w-full h-full">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm md:text-base font-semibold">
          Average Sleep Duration by Age
        </CardTitle>
      </CardHeader>

      <CardContent className="flex flex-col justify-between h-full">
        <div className="flex flex-col items-center gap-4 md:gap-6">

          {/* ✅ Responsive Chart Container */}
          <div className="w-full h-[220px] sm:h-[260px] md:h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={60}   // slightly smaller for mobile
                  outerRadius={100}  // balanced scaling
                  paddingAngle={2}
                  stroke="none"
                  label={false}
                >
                  {data.map((_, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>

                <Tooltip
                  formatter={(value) => [`${value} hrs`, 'Avg Sleep']}
                  contentStyle={{
                    borderRadius: '8px',
                    border: '1px solid hsl(var(--border))',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* ✅ Responsive Legend */}
          <div className="w-full space-y-2">
            {data.map((item, index) => (
              <div
                key={item.name}
                className="flex items-center justify-between text-xs sm:text-sm border-b pb-2"
              >
                <div className="flex items-center gap-2">
                  <span
                    className="w-3 h-3 rounded-full flex-shrink-0"
                    style={{ backgroundColor: COLORS[index % COLORS.length] }}
                  />
                  <span className="font-medium">{item.name}</span>
                </div>
                <span className="text-muted-foreground font-medium">
                  {item.value} hrs
                </span>
              </div>
            ))}
          </div>

        </div>
      </CardContent>
    </Card>
  );
}
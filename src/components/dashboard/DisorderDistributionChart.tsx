import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useSleepData } from '@/context/SleepDataContext';
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
} from 'recharts';

const COLORS = ['#22c55e', '#facc15', '#ef4444'];

export function DisorderDistributionChart() {
  const { dashboardStats } = useSleepData();
  const { disorderDistribution, totalRecords } = dashboardStats;

  const data = [
    { name: 'None', value: disorderDistribution.none },
    { name: 'Insomnia', value: disorderDistribution.insomnia },
    { name: 'Sleep Apnea', value: disorderDistribution.sleepApnea },
  ]
    .filter((item) => item.value > 0)
    .map((item) => ({
      ...item,
      percentage:
        totalRecords > 0
          ? Number(((item.value / totalRecords) * 100).toFixed(1))
          : 0,
    }))
    .sort((a, b) => b.value - a.value);

  return (
    <Card className="shadow-sm">
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-semibold">
          Sleep Disorder Distribution
        </CardTitle>
      </CardHeader>

      <CardContent>
        <div className="flex flex-col items-center gap-6">

          {/* 🔥 CLEAN DONUT */}
          <div className="w-full h-[300px]">
            <ResponsiveContainer>
              <PieChart>
                <Pie
                  data={data}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={70}
                  outerRadius={110}
                  paddingAngle={3}
                  stroke="none"
                  label={false} // ❌ REMOVE labels
                >
                  {data.map((_, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>

                <Tooltip
                  formatter={(value: number, name: string, props: any) => [
                    `${value} records (${props.payload.percentage}%)`,
                    name,
                  ]}
                  contentStyle={{
                    borderRadius: '8px',
                    border: '1px solid hsl(var(--border))',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* ✅ CLEAN LIST BELOW (CONSISTENT STYLE) */}
          <div className="w-full space-y-2">
            {data.map((item, index) => (
              <div
                key={item.name}
                className="flex items-center justify-between text-sm border-b pb-2"
              >
                <div className="flex items-center gap-2">
                  <span
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: COLORS[index] }}
                  />
                  <span className="font-medium">{item.name}</span>
                </div>

                <div className="text-right">
                  <div className="font-medium">{item.value} records</div>
                  <div className="text-xs text-muted-foreground">
                    {item.percentage}%
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </CardContent>
    </Card>
  );
}
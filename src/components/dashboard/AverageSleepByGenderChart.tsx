import React from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { useSleepData } from "@/context/SleepDataContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const COLORS = ["#3b82f6", "#ec4899"]; // Male, Female

export function AverageSleepByGenderChart() {
  const { rawData } = useSleepData();

  if (!rawData || rawData.length === 0) {
    return (
      <Card className="border-dashed">
        <CardContent className="p-8 md:p-12 text-center text-muted-foreground">
          No data available to display average sleep duration by gender.
        </CardContent>
      </Card>
    );
  }

  // Aggregate data
  const genderGroups = rawData.reduce(
    (acc, record) => {
      if (record.gender === "Male") {
        acc.Male.total += record.sleepDuration;
        acc.Male.count += 1;
      } else if (record.gender === "Female") {
        acc.Female.total += record.sleepDuration;
        acc.Female.count += 1;
      }
      return acc;
    },
    { Male: { total: 0, count: 0 }, Female: { total: 0, count: 0 } }
  );

  const data = [
    {
      name: "Male",
      value: genderGroups.Male.count
        ? Number((genderGroups.Male.total / genderGroups.Male.count).toFixed(1))
        : 0,
    },
    {
      name: "Female",
      value: genderGroups.Female.count
        ? Number((genderGroups.Female.total / genderGroups.Female.count).toFixed(1))
        : 0,
    },
  ].filter((d) => d.value > 0);

  return (
    <Card className="shadow-sm w-full h-full">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm md:text-base font-semibold">
          Average Sleep Duration by Gender
        </CardTitle>
      </CardHeader>

      <CardContent className="flex flex-col justify-between h-full">
        <div className="flex flex-col items-center gap-4 md:gap-6">

          {/* ✅ Responsive Chart */}
          <div className="w-full h-[220px] sm:h-[260px] md:h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={60}   // better fit for mobile
                  outerRadius={100}
                  paddingAngle={3}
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
                  formatter={(value: number) => [
                    `${value.toFixed(1)} hrs`,
                    "Average Sleep",
                  ]}
                  contentStyle={{
                    borderRadius: "8px",
                    border: "1px solid hsl(var(--border))",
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
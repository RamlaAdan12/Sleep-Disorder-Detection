// src/pages/SleepAnalytics.tsx
import { DashboardLayout } from '@/components/DashboardLayout';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { useSleepData } from '@/context/SleepDataContext';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ArrowRight, Sparkles, TrendingUp, Activity } from 'lucide-react';
import { Progress } from '@/components/ui/progress';

const SleepAnalytics = () => {
  const { rawData, processedData, isDataLoaded } = useSleepData();

  if (!isDataLoaded || rawData.length === 0) {
    return (
      <DashboardLayout>
        <Card className="border-dashed">
          <CardContent className="py-12 text-center text-muted-foreground">
            No data available. Please upload your dataset first.
          </CardContent>
        </Card>
      </DashboardLayout>
    );
  }

  const featureDescriptions = [
    {
      name: 'Sleep Efficiency',
      formula: 'Sleep Duration / 8',
      description: 'Fraction of recommended 8 hours achieved',
      icon: Activity,
    },
    {
      name: 'HRV Proxy',
      formula: '(100 − Heart Rate) / (Stress Level + 1)',
      description: 'Estimate of recovery based on heart rate and stress',
      icon: TrendingUp,
    },
    {
      name: 'Activity Regularity Index',
      formula: 'Daily Steps / (Physical Activity Level + 1)',
      description: 'Consistency between daily steps and activity level',
      icon: Sparkles,
    },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold">Sleep Analytics</h1>
          <p className="text-muted-foreground">
            Explore raw and engineered features of your sleep dataset
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-3 gap-4">
          {featureDescriptions.map(f => (
            <Card key={f.name}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-sm">
                  <f.icon className="h-4 w-4 text-primary" />
                  {f.name}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <code className="text-xs bg-muted px-2 py-1 rounded block mb-2">{f.formula}</code>
                <p className="text-xs text-muted-foreground">{f.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Tabs */}
        <Tabs defaultValue="raw" className="space-y-4">
          <TabsList>
            <TabsTrigger value="raw">Raw Data</TabsTrigger>
            <TabsTrigger value="engineered">Engineered Features</TabsTrigger>
            <TabsTrigger value="compare">Before / After</TabsTrigger>
          </TabsList>

          {/* Raw Data */}
          <TabsContent value="raw">
            <Card>
              <CardHeader>
                <CardTitle>Original Dataset</CardTitle>
                <CardDescription>All columns from your CSV</CardDescription>
              </CardHeader>
              <CardContent className="overflow-x-auto max-h-[500px]">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>ID</TableHead>
                      <TableHead>Gender</TableHead>
                      <TableHead>Age</TableHead>
                      <TableHead>Occupation</TableHead>
                      <TableHead>Sleep Duration</TableHead>
                      <TableHead>Quality of Sleep</TableHead>
                      <TableHead>Physical Activity Level</TableHead>
                      <TableHead>Stress Level</TableHead>
                      <TableHead>BMI Category</TableHead>
                      <TableHead>Blood Pressure</TableHead>
                      <TableHead>Heart Rate</TableHead>
                      <TableHead>Daily Steps</TableHead>
                      <TableHead>Sleep Disorder</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {rawData.map(r => (
                      <TableRow key={r.id}>
                        <TableCell>{r.id}</TableCell>
                        <TableCell>{r.gender}</TableCell>
                        <TableCell>{r.age}</TableCell>
                        <TableCell>{r.occupation}</TableCell>
                        <TableCell>{r.sleepDuration}</TableCell>
                        <TableCell>{r.qualityOfSleep}</TableCell>
                        <TableCell>{r.physicalActivityLevel}</TableCell>
                        <TableCell>{r.stressLevel}</TableCell>
                        <TableCell>{r.bmiCategory}</TableCell>
                        <TableCell>{r.bloodPressure}</TableCell>
                        <TableCell>{r.heartRate}</TableCell>
                        <TableCell>{r.dailySteps}</TableCell>
                        <TableCell>
                          <Badge
                            variant={
                              r.sleepDisorder === 'None'
                                ? 'default'
                                : r.sleepDisorder === 'Insomnia'
                                ? 'secondary'
                                : 'destructive'
                            }
                          >
                            {r.sleepDisorder}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Engineered Features */}
          <TabsContent value="engineered">
            <Card>
              <CardHeader>
                <CardTitle>Engineered Features</CardTitle>
              </CardHeader>
              <CardContent className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>ID</TableHead>
                      <TableHead>Sleep Efficiency</TableHead>
                      <TableHead>HRV Proxy</TableHead>
                      <TableHead>Activity Regularity Index</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {processedData.map(r => (
                      <TableRow key={r.id}>
                        <TableCell>{r.id}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Progress
                              value={r.engineeredFeatures.sleepEfficiency * 100}
                              className="w-16 h-2"
                            />
                            <span>{r.engineeredFeatures.sleepEfficiency.toFixed(4)}</span>
                          </div>
                        </TableCell>
                        <TableCell>{r.engineeredFeatures.hrvProxy.toFixed(4)}</TableCell>
                        <TableCell>{r.engineeredFeatures.activityRegularityIndex.toFixed(4)}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Before / After Comparison */}
          <TabsContent value="compare">
            <Card>
              <CardHeader>
                <CardTitle>Before vs After Feature Engineering</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {processedData.slice(0, 3).map(r => (
                  <div key={r.id} className="flex gap-4 border p-4 rounded-lg">
                    <div>
                      <p className="text-xs text-muted-foreground">RAW</p>
                      <p>Sleep: {r.sleepDuration}</p>
                      <p>HR: {r.heartRate}</p>
                      <p>Steps: {r.dailySteps}</p>
                    </div>
                    <ArrowRight className="self-center" />
                    <div>
                      <p className="text-xs text-primary">ENGINEERED</p>
                      <p>Efficiency: {r.engineeredFeatures.sleepEfficiency.toFixed(4)}</p>
                      <p>HRV: {r.engineeredFeatures.hrvProxy.toFixed(4)}</p>
                      <p>Activity: {r.engineeredFeatures.activityRegularityIndex.toFixed(4)}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

        </Tabs>
      </div>
    </DashboardLayout>
  );
};

export default SleepAnalytics;
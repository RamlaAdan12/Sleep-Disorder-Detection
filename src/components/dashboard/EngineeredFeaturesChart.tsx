import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
  ChartOptions,
} from 'chart.js';
import { useSleepData } from '@/context/SleepDataContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

export const EngineeredFeaturesChart = () => {
  const { processedData } = useSleepData();

  if (!processedData || processedData.length === 0) {
    return (
      <Card className="border-dashed">
        <CardContent className="p-12 text-center text-muted-foreground">
          No processed data available.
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
  // ✅ Proper normalization
  // -----------------------------
  const normalize = (value: number, min: number, max: number) => {
    return Math.min(100, Math.max(0, ((value - min) / (max - min)) * 100));
  };

  const values = [
    Number((avgSleepEfficiency * 100).toFixed(1)), // already ratio
    Number(normalize(avgHRV, 0, 15).toFixed(1)),   // realistic HRV range
    Number(normalize(avgActivity, 0, 150).toFixed(1)), // realistic activity range
  ];

  const labels = ['Sleep Efficiency', 'HRV Proxy', 'Activity Regularity'];

  const data = {
    labels,
    datasets: [
      {
        data: values,
        backgroundColor: ['#6366f1', '#10b981', '#ef4444'],
        borderRadius: 8,
        barThickness: 35,
      },
    ],
  };

  const options: ChartOptions<'bar'> = {
    indexAxis: 'y',
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          label: (context) => `${context.raw}%`,
        },
      },
    },
    scales: {
      x: {
        beginAtZero: true,
        max: 100,
        ticks: {
          callback: (value) => `${value}%`,
        },
      },
      y: {
        grid: { display: false },
      },
    },
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Average Engineered Features</CardTitle>
      </CardHeader>

      <CardContent>
        <div className="h-[320px]">
          <Bar data={data} options={options} />
        </div>

        <div className="mt-4 space-y-2">
          {labels.map((label, i) => (
            <div key={label} className="flex justify-between text-sm border-b pb-2">
              <span>{label}</span>
              <span>{values[i]}%</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};
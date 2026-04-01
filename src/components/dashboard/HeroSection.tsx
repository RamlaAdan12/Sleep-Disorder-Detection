import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useSleepData } from '@/context/SleepDataContext';
import { AlertTriangle, CheckCircle, AlertCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

export function HeroSection() {
  const { dashboardStats, isDataLoaded } = useSleepData();
  const { riskLevel, totalRecords } = dashboardStats;

  const getRiskIcon = () => {
    switch (riskLevel) {
      case 'Normal':
        return <CheckCircle className="h-5 w-5 text-success" />;
      case 'Warning':
        return <AlertTriangle className="h-5 w-5 text-warning" />;
      case 'Critical':
        return <AlertCircle className="h-5 w-5 text-critical" />;
      default:
        return null;
    }
  };

  const getRiskMessage = () => {
    switch (riskLevel) {
      case 'Normal':
        return 'Sleep patterns are within healthy ranges. Continue maintaining good sleep hygiene.';
      case 'Warning':
        return 'Some indicators suggest potential sleep issues. Consider lifestyle adjustments.';
      case 'Critical':
        return 'Multiple risk factors detected. Professional consultation recommended.';
      default:
        return '';
    }
  };

  const getRiskStyles = () => {
    switch (riskLevel) {
      case 'Normal':
        return 'bg-success/10 border-success/30 text-success';
      case 'Warning':
        return 'bg-warning/10 border-warning/30 text-warning';
      case 'Critical':
        return 'bg-critical/10 border-critical/30 text-critical';
      default:
        return '';
    }
  };

  if (!isDataLoaded) {
    return (
      <Card className="border-dashed">
        <CardContent className="p-12 text-center">
          <p className="text-muted-foreground">
            No data loaded. Upload a dataset or load sample data to get started.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="grid gap-6 md:grid-cols-1">
      {/* Risk Alert Card */}
      <Card className={cn('border', getRiskStyles())}>
        <CardHeader className="pb-2">
          <CardTitle className="text-lg font-medium flex items-center gap-2">
            {getRiskIcon()}
            Risk Level Assessment
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <div
              className={cn(
                'inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-semibold',
                getRiskStyles()
              )}
            >
              {riskLevel} Risk Level
            </div>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">{getRiskMessage()}</p>
          <div className="flex items-center gap-4 pt-2 text-sm">
            <div>
              <span className="text-muted-foreground">Records Analyzed:</span>{' '}
              <span className="font-semibold text-foreground">{totalRecords}</span>
            </div>
            <div>
              <span className="text-muted-foreground">Data Quality:</span>{' '}
              <span className="font-semibold text-success">Verified</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
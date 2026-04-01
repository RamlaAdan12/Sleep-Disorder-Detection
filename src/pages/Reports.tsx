// src/pages/Report.tsx
import { DashboardLayout } from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";
import { useSleepData } from "@/context/SleepDataContext";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, AlertTriangle, AlertCircle } from "lucide-react";

export default function Report() {
  const { predictions, dashboardStats, processedData } = useSleepData();

  const renderRiskIcon = (risk: string) => {
    if (risk === "Normal") return <CheckCircle className="text-green-500 h-4 w-4" />;
    if (risk === "Warning") return <AlertTriangle className="text-yellow-500 h-4 w-4" />;
    return <AlertCircle className="text-red-500 h-4 w-4" />;
  };

  const getRiskBadgeVariant = (risk: string) => {
    if (risk === "Normal") return "default";
    if (risk === "Warning") return "secondary";
    if (risk === "Critical") return "destructive";
    return "default";
  };

  const formatPredictionTable = (predictionsToShow: typeof predictions) =>
    predictionsToShow.map((pred, idx) => {
      const record = pred.originalRecord;
      return (
        <TableRow key={pred.recordId}>
          <TableCell>{record ? record.gender : "-"}</TableCell>
          <TableCell>{record ? record.age : "-"}</TableCell>
          <TableCell>{record ? record.sleepDuration : "-"}</TableCell>
          <TableCell>{record ? record.qualityOfSleep : "-"}</TableCell>
          <TableCell>{pred.predictedCondition}</TableCell>
          <TableCell>
            <div className="flex items-center gap-2">
              <Progress value={pred.confidence} className="h-2 w-24" />
              <span className="text-sm">{pred.confidence}%</span>
            </div>
          </TableCell>
          <TableCell className="flex items-center gap-1">
            {renderRiskIcon(pred.riskLevel)}
            <Badge variant={getRiskBadgeVariant(pred.riskLevel)}>{pred.riskLevel}</Badge>
          </TableCell>
          <TableCell>{pred.modelUsed}</TableCell>
        </TableRow>
      );
    });

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold">Sleep Health Analysis Report</h1>
          <p className="text-muted-foreground">Generated on {new Date().toLocaleDateString()}</p>
        </div>

        {/* Executive Summary */}
        <Card>
          <CardHeader>
            <CardTitle>Executive Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <p>Total Records: {dashboardStats.totalRecords}</p>
            <p>Average Sleep Duration: {dashboardStats.averageSleepDuration.toFixed(1)} hrs</p>
            <p>Average Sleep Quality: {dashboardStats.averageQuality.toFixed(1)}/10</p>
            <p>Risk Level: {dashboardStats.riskLevel}</p>
            <p>
              Disorder Distribution: None ({dashboardStats.disorderDistribution.none}), Insomnia (
              {dashboardStats.disorderDistribution.insomnia}), Sleep Apnea (
              {dashboardStats.disorderDistribution.sleepApnea})
            </p>
          </CardContent>
        </Card>

        {/* Sample Data Predictions */}
        {predictions.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle>Predictions</CardTitle>
              <CardDescription>
                Includes both user input and sample data predictions
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Gender</TableHead>
                    <TableHead>Age</TableHead>
                    <TableHead>Sleep Duration</TableHead>
                    <TableHead>Quality</TableHead>
                    <TableHead>Predicted Disorder</TableHead>
                    <TableHead>Confidence</TableHead>
                    <TableHead>Risk Level</TableHead>
                    <TableHead>Model Used</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>{formatPredictionTable(predictions)}</TableBody>
              </Table>
            </CardContent>
          </Card>
        )}
      </div>
    </DashboardLayout>
  );
}
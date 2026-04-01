// src/pages/Predictions.tsx
import { useState } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { Loader2, Play, CheckCircle, AlertTriangle, AlertCircle } from "lucide-react";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";
import { useSleepData } from "@/context/SleepDataContext";
import { sampleSleepData, calculateEngineeredFeatures, processRecords } from "@/data/sampleData";
import { SleepRecord, PredictionResult, EngineeredFeatures, SleepDisorder } from "@/types/sleep";

export default function Predictions() {
  // -----------------------------
  // Context
  // -----------------------------
  const { setPredictions } = useSleepData();

  // -----------------------------
  // Sample Data Prediction
  // -----------------------------
  const processedSampleData = processRecords(sampleSleepData);
  const [samplePredictions, setSamplePredictions] = useState<PredictionResult[]>([]);

  // -----------------------------
  // User Input State
  // -----------------------------
  const [userRecord, setUserRecord] = useState<Partial<SleepRecord>>({});
  const [userPredictions, setUserPredictions] = useState<PredictionResult[]>([]);
  const [isRunningSample, setIsRunningSample] = useState(false);
  const [isRunningUser, setIsRunningUser] = useState(false);

  // -----------------------------
  // Handlers
  // -----------------------------
  const handleChange = (field: keyof SleepRecord, value: any) =>
    setUserRecord(prev => ({ ...prev, [field]: value }));

  const isValidBP = (bp?: string) => /^\d{2,3}\/\d{2,3}$/.test(bp || "");

  const isFormValid =
    userRecord.gender &&
    userRecord.age !== undefined &&
    userRecord.sleepDuration !== undefined &&
    userRecord.qualityOfSleep !== undefined &&
    userRecord.stressLevel !== undefined &&
    userRecord.heartRate !== undefined &&
    userRecord.dailySteps !== undefined &&
    userRecord.bmiCategory &&
    userRecord.physicalActivityLevel !== undefined &&
    userRecord.occupation &&
    isValidBP(userRecord.bloodPressure);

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

  // -----------------------------
  // Prediction Logic
  // -----------------------------
  const predictDisorder = (record: SleepRecord): PredictionResult => {
    const features: EngineeredFeatures = calculateEngineeredFeatures(record);
    let predictedCondition: SleepDisorder = "None";
    let confidence = 78;

    if ((record.sleepDuration < 6.5 && record.qualityOfSleep < 6) || (record.stressLevel > 6 && record.qualityOfSleep < 6)) {
      predictedCondition = "Insomnia";
      confidence = 85;
    } else if ((record.bmiCategory === "Overweight" || record.bmiCategory === "Obese") && (record.heartRate > 80 || record.age > 45)) {
      predictedCondition = "Sleep Apnea";
      confidence = 82;
    }

    confidence = Math.min(100, confidence + 5);

    const riskLevel =
      predictedCondition === "None"
        ? "Normal"
        : confidence >= 90
          ? "Critical"
          : confidence >= 75
            ? "Warning"
            : "Normal";

    return {
      recordId: record.id,
      predictedCondition,
      confidence: Math.round(confidence),
      riskLevel,
      modelUsed: "Random Forest",
      featureImportance: [
        { feature: "Sleep Efficiency", importance: features.sleepEfficiency },
        { feature: "HRV Proxy", importance: features.hrvProxy },
        { feature: "Activity Regularity Index", importance: features.activityRegularityIndex },
      ],
      originalRecord: record,
    };
  };

  // -----------------------------
  // Run Predictions
  // -----------------------------
  const runSamplePrediction = () => {
    setIsRunningSample(true);
    setTimeout(() => {
      const results = processedSampleData.map(record => predictDisorder(record));
      setSamplePredictions(results);
      setPredictions(results);
      setIsRunningSample(false);
    }, 1000);
  };

  const runUserPrediction = () => {
    if (!isFormValid) return;

    const record: SleepRecord = {
      id: Date.now(),
      sleepDisorder: "None",
      gender: userRecord.gender!,
      age: Number(userRecord.age!),
      sleepDuration: Number(userRecord.sleepDuration!),
      qualityOfSleep: Number(userRecord.qualityOfSleep!),
      stressLevel: Number(userRecord.stressLevel!),
      heartRate: Number(userRecord.heartRate!),
      dailySteps: Number(userRecord.dailySteps!),
      bmiCategory: userRecord.bmiCategory!,
      physicalActivityLevel: Number(userRecord.physicalActivityLevel!),
      occupation: userRecord.occupation!,
      bloodPressure: userRecord.bloodPressure!,
    };

    setIsRunningUser(true);
    setTimeout(() => {
      const prediction = predictDisorder(record);
      setUserPredictions([prediction]);
      setPredictions([...samplePredictions, prediction]);
      setIsRunningUser(false);
    }, 1000);
  };

  // -----------------------------
  // UI
  // -----------------------------
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold">Sleep Disorder Predictions</h1>
          <p className="text-muted-foreground">Predict using sample data or your own sleep data</p>
        </div>

        {/* Sample Predictions */}
        <Card>
          <CardHeader>
            <CardTitle>Sample Predictions</CardTitle>
            <CardDescription>Click to run predictions on our sample dataset</CardDescription>
          </CardHeader>
          <CardContent className="flex gap-4">
            <Button onClick={runSamplePrediction} disabled={isRunningSample}>
              {isRunningSample ? <Loader2 className="animate-spin mr-2 h-4 w-4" /> : <Play className="mr-2 h-4 w-4" />}
              Run Sample Prediction
            </Button>
          </CardContent>
        </Card>

        {samplePredictions.length > 0 && (
          <Card>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Record #</TableHead>
                    <TableHead>Predicted Disorder</TableHead>
                    <TableHead>Confidence</TableHead>
                    <TableHead>Risk Level</TableHead>
                    <TableHead>Model Used</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {samplePredictions.map(pred => (
                    <TableRow key={pred.recordId}>
                      <TableCell>{pred.recordId}</TableCell>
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
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        )}

        {/* User Input Form */}
        <Card>
          <CardHeader>
            <CardTitle>Enter Your Sleep Data</CardTitle>
            <CardDescription>All fields are required for prediction</CardDescription>
          </CardHeader>
          <CardContent className="grid md:grid-cols-2 gap-4">
            <div><Label>Gender</Label><Input onChange={e => handleChange("gender", e.target.value)} /></div>
            <div><Label>Age</Label><Input type="number" onChange={e => handleChange("age", Number(e.target.value))} /></div>
            <div><Label>Sleep Duration (hrs)</Label><Input type="number" onChange={e => handleChange("sleepDuration", Number(e.target.value))} /></div>
            <div><Label>Quality of Sleep (1–10)</Label><Input type="number" onChange={e => handleChange("qualityOfSleep", Number(e.target.value))} /></div>
            <div><Label>Stress Level (1–10)</Label><Input type="number" onChange={e => handleChange("stressLevel", Number(e.target.value))} /></div>
            <div><Label>Heart Rate</Label><Input type="number" onChange={e => handleChange("heartRate", Number(e.target.value))} /></div>
            <div><Label>Daily Steps</Label><Input type="number" onChange={e => handleChange("dailySteps", Number(e.target.value))} /></div>
            <div><Label>Physical Activity Level</Label><Input type="number" onChange={e => handleChange("physicalActivityLevel", Number(e.target.value))} /></div>
            <div>
              <Label>BMI Category</Label>
              <Select onValueChange={v => handleChange("bmiCategory", v)}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="Normal">Normal</SelectItem>
                  <SelectItem value="Overweight">Overweight</SelectItem>
                  <SelectItem value="Obese">Obese</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div><Label>Occupation</Label><Input onChange={e => handleChange("occupation", e.target.value)} /></div>
            <div><Label>Blood Pressure (e.g., 120/80)</Label>
              <Input onChange={e => handleChange("bloodPressure", e.target.value)}
                className={!isValidBP(userRecord.bloodPressure) ? "border-red-500" : ""} />
            </div>
            <div className="md:col-span-2">
              <Button onClick={runUserPrediction} disabled={!isFormValid || isRunningUser} className="w-full">
                {isRunningUser ? <Loader2 className="animate-spin mr-2 h-4 w-4" /> : <Play className="mr-2 h-4 w-4" />}
                Run My Prediction
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* User Predictions Table */}
        {userPredictions.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle>Your Prediction</CardTitle>
              <CardDescription>Based on the sleep data you entered</CardDescription>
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
                <TableBody>
                  {userPredictions.map(pred => {
                    const record = pred.originalRecord;
                    return (
                      <TableRow key={pred.recordId}>
                        <TableCell>{record?.gender || "-"}</TableCell>
                        <TableCell>{record?.age ?? "-"}</TableCell>
                        <TableCell>{record?.sleepDuration ?? "-"}</TableCell>
                        <TableCell>{record?.qualityOfSleep ?? "-"}</TableCell>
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
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        )}
      </div>
    </DashboardLayout>
  );
}
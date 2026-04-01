// src/pages/DataUpload.tsx
import { DashboardLayout } from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Upload, FileSpreadsheet, CheckCircle, AlertCircle, Database } from 'lucide-react';
import { useSleepData } from '@/context/SleepDataContext';
import { useCallback, useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { ProcessedSleepRecord, EngineeredFeatures } from '@/types/sleep';
import Papa from 'papaparse';

const DataUpload = () => {
  const { uploadData, loadSampleData, isDataLoaded, rawData } = useSleepData();
  const { toast } = useToast();

  const [isDragging, setIsDragging] = useState(false);
  const [uploadStatus, setUploadStatus] = useState<'idle' | 'processing' | 'success' | 'error'>('idle');

  const engineeredFeaturesCols = ['Sleep Efficiency', 'HRV Proxy', 'Activity Regularity Index'];

  const parseCSV = useCallback((file: File) => {
    setUploadStatus('processing');

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        try {
          if (!results.data.length) throw new Error('No records found');

          const records: ProcessedSleepRecord[] = results.data.map((row: any, index: number) => {
            const engineeredFeatures: EngineeredFeatures = {
              sleepEfficiency: parseFloat(row['Sleep Efficiency']) || 0,
              hrvProxy: parseFloat(row['HRV Proxy']) || 0,
              activityRegularityIndex: parseFloat(row['Activity Regularity Index']) || 0
            };

            return {
              id: parseInt(row['ID']) || index + 1,
              gender: row['Gender'] || 'Unknown',
              age: parseInt(row['Age']) || 0,
              occupation: row['Occupation'] || 'Unknown',
              sleepDuration: parseFloat(row['Sleep Duration']) || 0,
              qualityOfSleep: parseInt(row['Quality of Sleep']) || 0,
              physicalActivityLevel: parseInt(row['Physical Activity Level']) || 0,
              stressLevel: parseInt(row['Stress Level']) || 0,
              bmiCategory: row['BMI Category'] || 'Normal',
              bloodPressure: row['Blood Pressure'] || '120/80',
              heartRate: parseInt(row['Heart Rate']) || 70,
              dailySteps: parseInt(row['Daily Steps']) || 0,
              sleepDisorder: row['Sleep Disorder'] || 'None',
              engineeredFeatures
            };
          });

          uploadData(records);
          setUploadStatus('success');
          toast({ title: 'Upload Successful', description: `${records.length} records uploaded successfully.` });

        } catch (err) {
          setUploadStatus('error');
          toast({ title: 'Upload Failed', description: 'CSV format is incorrect.', variant: 'destructive' });
        }
      },
      error: () => {
        setUploadStatus('error');
        toast({ title: 'Parse Error', description: 'Unable to read the CSV file.', variant: 'destructive' });
      }
    });
  }, [uploadData, toast]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file && file.type === 'text/csv') parseCSV(file);
    else toast({ title: 'Invalid File', description: 'Please upload a CSV file.', variant: 'destructive' });
  }, [parseCSV, toast]);

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) parseCSV(file);
  }, [parseCSV]);

  const handleLoadSample = () => {
    loadSampleData();
    setUploadStatus('success');
    toast({ title: 'Sample Data Loaded', description: 'Sample dataset ready for analysis.' });
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">

        <div>
          <h1 className="text-2xl font-bold text-foreground">Data Upload</h1>
          <p className="text-muted-foreground mt-1">Upload sleep health dataset for prediction</p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">

          {/* Upload Card */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Upload className="h-5 w-5 text-primary" /> Upload CSV
              </CardTitle>
              <CardDescription>Drag and drop sleep dataset</CardDescription>
            </CardHeader>
            <CardContent>
              <div
                className={`border-2 border-dashed rounded-xl p-8 text-center transition-all
                  ${isDragging ? 'border-primary bg-primary/5' : 'border-muted-foreground/25'}
                  ${uploadStatus === 'success' ? 'border-success bg-success/5' : ''}
                  ${uploadStatus === 'error' ? 'border-destructive bg-destructive/5' : ''}
                  hover:border-primary hover:bg-primary/5 cursor-pointer
                `}
                onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleDrop}
                onClick={() => document.getElementById('file-input')?.click()}
              >
                <input id="file-input" type="file" accept=".csv" className="hidden" onChange={handleFileSelect} />

                {uploadStatus === 'success' ? (
                  <div className="space-y-2">
                    <CheckCircle className="h-12 w-12 mx-auto text-green-500" />
                    <p className="font-medium text-green-600">Upload Successful</p>
                    <p className="text-sm text-muted-foreground">{rawData.length} records loaded</p>
                  </div>
                ) : uploadStatus === 'error' ? (
                  <div className="space-y-2">
                    <AlertCircle className="h-12 w-12 mx-auto text-red-500" />
                    <p className="font-medium text-red-600">Upload Failed</p>
                    <p className="text-sm text-muted-foreground">Check CSV format</p>
                  </div>
                ) : uploadStatus === 'processing' ? (
                  <div className="space-y-2">
                    <div className="h-12 w-12 mx-auto border-4 border-primary border-t-transparent rounded-full animate-spin" />
                    <p className="font-medium">Processing...</p>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <FileSpreadsheet className="h-12 w-12 mx-auto text-muted-foreground" />
                    <p className="font-medium">Drop CSV file here</p>
                    <p className="text-sm text-muted-foreground">or click to browse</p>
                  </div>
                )}
              </div>

              <div className="mt-4 flex justify-center">
                <span className="text-sm text-muted-foreground">or</span>
              </div>

              <Button variant="outline" className="w-full mt-4" onClick={handleLoadSample}>
                <Database className="h-4 w-4 mr-2" /> Load Sample Data
              </Button>
            </CardContent>
          </Card>

          {/* Dataset Structure Card */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileSpreadsheet className="h-5 w-5 text-secondary" /> Dataset Structure
              </CardTitle>
              <CardDescription>Features used by the machine learning model</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">

                {/* Original Features */}
                <div>
                  <p className="text-sm font-semibold mb-2">Original Features</p>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      'ID', 'Gender', 'Age', 'Occupation', 'Sleep Duration',
                      'Quality of Sleep', 'Physical Activity Level', 'Stress Level',
                      'BMI Category', 'Blood Pressure', 'Heart Rate', 'Daily Steps'
                    ].map((col) => (
                      <div key={col} className="px-3 py-2 bg-muted rounded-lg text-sm font-medium">{col}</div>
                    ))}
                  </div>
                </div>

                {/* Engineered Features */}
                <div>
                  <p className="text-sm font-semibold mb-2">Engineered Features</p>
                  <div className="grid grid-cols-2 gap-2">
                    {engineeredFeaturesCols.map((col) => (
                      <div key={col} className="px-3 py-2 bg-muted rounded-lg text-sm font-medium">{col}</div>
                    ))}
                  </div>
                </div>

                {/* Prediction Target */}
                <div>
                  <p className="text-sm font-semibold mb-2">Prediction Target</p>
                  <div className="px-3 py-2 bg-primary/10 text-primary rounded-lg text-sm font-medium">Sleep Disorder</div>
                </div>

              </div>
            </CardContent>
          </Card>

        </div>

        {isDataLoaded && (
          <Card className="border-green-300 bg-green-50">
            <CardContent className="py-4 flex items-center gap-3">
              <CheckCircle className="h-5 w-5 text-green-600" />
              <div>
                <p className="font-medium text-green-700">Dataset Ready</p>
                <p className="text-sm text-muted-foreground">{rawData.length} records ready for prediction</p>
              </div>
            </CardContent>
          </Card>
        )}

      </div>
    </DashboardLayout>
  );
};

export default DataUpload;
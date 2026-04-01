import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import { SleepDataProvider } from "./context/SleepDataContext";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";

import Overview from "./pages/Overview";
import DataUpload from "./pages/DataUpload";
import SleepAnalytics from "./pages/SleepAnalytics";
import Predictions from "./pages/Predictions";
import Reports from "./pages/Reports";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App: React.FC = () => (
  <QueryClientProvider client={queryClient}>
    <SleepDataProvider>
      <TooltipProvider>
        {/* Global toasters */}
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Overview />} />
            <Route path="/upload" element={<DataUpload />} />
            <Route path="/analytics" element={<SleepAnalytics />} />
            <Route path="/predictions" element={<Predictions />} />
            <Route path="/reports" element={<Reports />} />
            {/* Catch-all route for unmatched paths */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </SleepDataProvider>
  </QueryClientProvider>
);

export default App;
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import SelfStudyReport from "./pages/SelfStudyReport";
import SessionsReport from "./pages/SessionsReport";
import CumulativeReport from "./pages/CumulativeReport";
import StudentCumulativeReport from "./pages/StudentCumulativeReport";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<SelfStudyReport />} />
          <Route path="/sessions/:studentId" element={<SessionsReport />} />
          <Route path="/cumulative" element={<CumulativeReport />} />
          <Route path="/student-report/:studentId" element={<StudentCumulativeReport />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

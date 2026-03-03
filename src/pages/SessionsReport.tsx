import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import { ArrowLeft, BookOpen } from "lucide-react";
import { students, selfStudyAssignments } from "@/data/mockData";

const SessionsReport = () => {
  const { studentId } = useParams<{ studentId: string }>();
  const navigate = useNavigate();
  const [scoreMode, setScoreMode] = useState<"points" | "percent">("percent");

  const student = students.find(s => s.id === studentId);
  const assignments = selfStudyAssignments.filter(a => a.studentId === studentId);

  if (!student) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground">Student not found.</p>
      </div>
    );
  }

  const getScoreDisplay = (a: typeof assignments[0]) => {
    if (a.score === "not-started") return <span className="text-muted-foreground italic">Not Started</span>;
    if (a.score === "incomplete") return <span className="text-warning font-medium">Incomplete</span>;
    if (scoreMode === "percent") return <span className="font-semibold">{a.score}%</span>;
    return <span className="font-semibold">{a.correct + a.correctOnRetry}/{a.totalQuestions}</span>;
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center gap-3">
            <button onClick={() => navigate("/")} className="p-1 hover:bg-muted rounded transition-colors">
              <ArrowLeft className="w-5 h-5 text-muted-foreground" />
            </button>
            <BookOpen className="w-6 h-6 text-primary" />
            <h1 className="text-xl font-bold text-foreground">Sessions Report — {student.name}</h1>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-6">
        {/* Points / % Toggle */}
        <div className="flex items-center gap-2 mb-4">
          <span className="text-sm text-muted-foreground">Display score as:</span>
          <div className="inline-flex rounded-md border border-border overflow-hidden">
            <button
              onClick={() => setScoreMode("percent")}
              className={`px-3 py-1.5 text-xs font-medium transition-colors ${scoreMode === "percent" ? "bg-primary text-primary-foreground" : "bg-card text-foreground hover:bg-muted"}`}
            >
              %
            </button>
            <button
              onClick={() => setScoreMode("points")}
              className={`px-3 py-1.5 text-xs font-medium transition-colors ${scoreMode === "points" ? "bg-primary text-primary-foreground" : "bg-card text-foreground hover:bg-muted"}`}
            >
              Points
            </button>
          </div>
        </div>

        <div className="bg-card border border-border rounded-lg overflow-hidden mb-6">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-primary text-primary-foreground">
                  <th className="px-4 py-3 text-left font-semibold">Date Created</th>
                  <th className="px-4 py-3 text-left font-semibold">Description</th>
                  <th className="px-4 py-3 text-left font-semibold">Created Via</th>
                  <th className="px-4 py-3 text-left font-semibold">Date Completed</th>
                  <th className="px-4 py-3 text-center font-semibold">Questions</th>
                  <th className="px-4 py-3 text-center font-semibold">Correct</th>
                  <th className="px-4 py-3 text-center font-semibold">Incorrect</th>
                  <th className="px-4 py-3 text-center font-semibold">Correct on Retry</th>
                  <th className="px-4 py-3 text-center font-semibold">CR Answered</th>
                  <th className="px-4 py-3 text-center font-semibold">Score</th>
                  <th className="px-4 py-3 text-center font-semibold">Responses</th>
                </tr>
              </thead>
              <tbody>
                {assignments.map((a, i) => (
                  <tr key={a.id} className={i % 2 === 0 ? "bg-card" : "bg-muted/50"}>
                    <td className="px-4 py-3 whitespace-nowrap">{a.dateCreated}</td>
                    <td className="px-4 py-3 font-medium">{a.description}</td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex items-center px-2 py-0.5 text-xs rounded-full font-medium ${a.createdVia === "Castle" ? "bg-primary/10 text-primary" : "bg-accent/10 text-accent"}`}>
                        Via {a.createdVia}
                      </span>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      {a.dateCompleted || <span className="text-muted-foreground italic">—</span>}
                    </td>
                    <td className="px-4 py-3 text-center">{a.totalQuestions}</td>
                    <td className="px-4 py-3 text-center">{a.correct}</td>
                    <td className="px-4 py-3 text-center">{a.incorrect}</td>
                    <td className="px-4 py-3 text-center">{a.correctOnRetry}</td>
                    <td className="px-4 py-3 text-center">
                      {a.crTotal > 0 ? (
                        <div className="flex items-center justify-center gap-1">
                          <span>{a.crAnswered}/{a.crTotal}</span>
                          {a.crAnswered < a.crTotal && a.dateCompleted && (
                            <button className="ml-1 text-[10px] font-semibold text-destructive underline underline-offset-2 hover:text-destructive/80">
                              Grade CR
                            </button>
                          )}
                        </div>
                      ) : (
                        <span className="text-muted-foreground">—</span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-center">{getScoreDisplay(a)}</td>
                    <td className="px-4 py-3 text-center">
                      <button className="px-2 py-1 text-xs font-medium bg-secondary text-secondary-foreground rounded hover:bg-secondary/80 transition-colors">
                        View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Student Session Report */}
        <button
          onClick={() => navigate(`/student-report/${studentId}`)}
          className="px-4 py-2 text-sm font-medium bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors"
        >
          View Individual Cumulative Report
        </button>
      </div>
    </div>
  );
};

export default SessionsReport;

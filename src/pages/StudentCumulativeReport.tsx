import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, BookOpen } from "lucide-react";
import { students, selfStudyAssignments } from "@/data/mockData";

const StudentCumulativeReport = () => {
  const { studentId } = useParams<{ studentId: string }>();
  const navigate = useNavigate();

  const student = students.find(s => s.id === studentId);
  const assignments = selfStudyAssignments.filter(a => a.studentId === studentId);

  if (!student) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground">Student not found.</p>
      </div>
    );
  }

  const completed = assignments.filter(a => a.dateCompleted !== null);
  const incomplete = assignments.filter(a => a.dateCompleted === null);
  const completionRate = assignments.length > 0 ? Math.round((completed.length / assignments.length) * 100) : 0;

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center gap-3">
            <button onClick={() => navigate(-1)} className="p-1 hover:bg-muted rounded transition-colors">
              <ArrowLeft className="w-5 h-5 text-muted-foreground" />
            </button>
            <BookOpen className="w-6 h-6 text-primary" />
            <h1 className="text-xl font-bold text-foreground">Individual Cumulative Report — {student.name}</h1>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="p-5 bg-card border border-border rounded-lg text-center">
            <div className="text-3xl font-bold text-foreground">{assignments.length}</div>
            <div className="text-sm text-muted-foreground mt-1">Total Self Studies</div>
          </div>
          <div className="p-5 bg-card border border-border rounded-lg text-center">
            <div className="text-3xl font-bold text-foreground">{completed.length}</div>
            <div className="text-sm text-muted-foreground mt-1">Completed</div>
          </div>
          <div className="p-5 bg-card border border-border rounded-lg text-center">
            <div className="text-3xl font-bold text-foreground">{incomplete.length}</div>
            <div className="text-sm text-muted-foreground mt-1">Incomplete</div>
          </div>
          <div className="p-5 bg-card border border-border rounded-lg text-center">
            <div className="text-3xl font-bold text-primary">{completionRate}%</div>
            <div className="text-sm text-muted-foreground mt-1">Completion Rate</div>
          </div>
        </div>

        {/* All assignments table */}
        <div className="bg-card border border-border rounded-lg overflow-hidden">
          <div className="px-6 py-4 border-b border-border">
            <h2 className="text-lg font-bold text-foreground">All Self Study Assignments</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-muted">
                  <th className="px-4 py-3 text-left font-semibold text-foreground">Description</th>
                  <th className="px-4 py-3 text-left font-semibold text-foreground">Course</th>
                  <th className="px-4 py-3 text-left font-semibold text-foreground">Date Created</th>
                  <th className="px-4 py-3 text-left font-semibold text-foreground">Date Completed</th>
                  <th className="px-4 py-3 text-center font-semibold text-foreground">Questions</th>
                  <th className="px-4 py-3 text-center font-semibold text-foreground">Correct</th>
                  <th className="px-4 py-3 text-center font-semibold text-foreground">Score</th>
                  <th className="px-4 py-3 text-center font-semibold text-foreground">Status</th>
                </tr>
              </thead>
              <tbody>
                {assignments.map((a, i) => (
                  <tr key={a.id} className={i % 2 === 0 ? "bg-card" : "bg-muted/30"}>
                    <td className="px-4 py-3 font-medium">{a.description}</td>
                    <td className="px-4 py-3">{a.course}</td>
                    <td className="px-4 py-3 whitespace-nowrap">{a.dateCreated}</td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      {a.dateCompleted || <span className="text-muted-foreground italic">—</span>}
                    </td>
                    <td className="px-4 py-3 text-center">{a.totalQuestions}</td>
                    <td className="px-4 py-3 text-center">{a.correct}</td>
                    <td className="px-4 py-3 text-center">
                      {typeof a.score === "number" ? `${a.score}%` : <span className="text-muted-foreground italic">{a.score === "not-started" ? "Not Started" : "Incomplete"}</span>}
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span className={`inline-flex items-center px-2 py-0.5 text-xs rounded-full font-medium ${
                        a.dateCompleted ? "bg-success/15 text-success" : "bg-warning/15 text-warning"
                      }`}>
                        {a.dateCompleted ? "Complete" : a.score === "not-started" ? "Not Started" : "In Progress"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentCumulativeReport;

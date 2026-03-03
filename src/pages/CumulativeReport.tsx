import { useLocation, useNavigate } from "react-router-dom";
import { ArrowLeft, BookOpen } from "lucide-react";
import { getCumulativeStats, students } from "@/data/mockData";

const CumulativeReport = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { courseFilter = ["ALL"], classFilter = ["ALL"], studentFilter = ["ALL"] } = (location.state as any) || {};

  const stats = getCumulativeStats(courseFilter, classFilter, studentFilter);

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center gap-3">
            <button onClick={() => navigate("/")} className="p-1 hover:bg-muted rounded transition-colors">
              <ArrowLeft className="w-5 h-5 text-muted-foreground" />
            </button>
            <BookOpen className="w-6 h-6 text-primary" />
            <h1 className="text-xl font-bold text-foreground">Cumulative Self Study Report</h1>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="p-5 bg-card border border-border rounded-lg text-center">
            <div className="text-3xl font-bold text-foreground">{stats.totalStudents}</div>
            <div className="text-sm text-muted-foreground mt-1">Total Students</div>
          </div>
          <div className="p-5 bg-card border border-border rounded-lg text-center">
            <div className="text-3xl font-bold text-foreground">{stats.totalAssignments}</div>
            <div className="text-sm text-muted-foreground mt-1">Total Assignments</div>
          </div>
          <div className="p-5 bg-card border border-border rounded-lg text-center">
            <div className="text-3xl font-bold text-foreground">{stats.completedCount}</div>
            <div className="text-sm text-muted-foreground mt-1">Completed</div>
          </div>
          <div className="p-5 bg-card border border-border rounded-lg text-center">
            <div className="text-3xl font-bold text-primary">{stats.completionRate}%</div>
            <div className="text-sm text-muted-foreground mt-1">Completion Rate</div>
          </div>
        </div>

        {/* Incomplete Assignments - Who needs to complete */}
        <div className="bg-card border border-border rounded-lg overflow-hidden">
          <div className="px-6 py-4 border-b border-border">
            <h2 className="text-lg font-bold text-foreground">
              Incomplete Self Study Assignments ({stats.incompleteCount})
            </h2>
            <p className="text-sm text-muted-foreground mt-1">
              Students who created a self study but have not yet completed it
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-muted">
                  <th className="px-4 py-3 text-left font-semibold text-foreground">Student</th>
                  <th className="px-4 py-3 text-left font-semibold text-foreground">Description</th>
                  <th className="px-4 py-3 text-left font-semibold text-foreground">Course</th>
                  <th className="px-4 py-3 text-left font-semibold text-foreground">Class</th>
                  <th className="px-4 py-3 text-left font-semibold text-foreground">Date Created</th>
                  <th className="px-4 py-3 text-center font-semibold text-foreground">Status</th>
                </tr>
              </thead>
              <tbody>
                {stats.incompleteAssignments.map((a, i) => (
                  <tr key={a.id} className={i % 2 === 0 ? "bg-card" : "bg-muted/30"}>
                    <td className="px-4 py-3 font-medium">{a.studentName}</td>
                    <td className="px-4 py-3">{a.description}</td>
                    <td className="px-4 py-3">{a.course}</td>
                    <td className="px-4 py-3">{a.className}</td>
                    <td className="px-4 py-3">{a.dateCreated}</td>
                    <td className="px-4 py-3 text-center">
                      <span className="inline-flex items-center px-2 py-0.5 text-xs rounded-full font-medium bg-warning/15 text-warning">
                        {a.score === "not-started" ? "Not Started" : "Incomplete"}
                      </span>
                    </td>
                  </tr>
                ))}
                {stats.incompleteAssignments.length === 0 && (
                  <tr>
                    <td colSpan={6} className="px-4 py-8 text-center text-muted-foreground">
                      All assignments have been completed!
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CumulativeReport;

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { BookOpen } from "lucide-react";
import MultiSelectFilter from "@/components/MultiSelectFilter";
import CoursesClassesPopover from "@/components/CoursesClassesPopover";
import { allCourses, allClasses, students, getStudentSummaries, getCumulativeStats } from "@/data/mockData";

const SelfStudyReport = () => {
  const navigate = useNavigate();
  const [courseFilter, setCourseFilter] = useState<string[]>(["ALL"]);
  const [classFilter, setClassFilter] = useState<string[]>(["ALL"]);
  const [studentFilter, setStudentFilter] = useState<string[]>(["ALL"]);

  const summaries = getStudentSummaries(courseFilter, classFilter, studentFilter);
  const stats = getCumulativeStats(courseFilter, classFilter, studentFilter);

  const courseOptions = allCourses.map(c => ({ value: c, label: c }));
  const classOptions = allClasses.map(c => ({ value: c, label: c }));
  
  // Get unique students based on current course/class filters
  let availableStudents = students;
  if (!courseFilter.includes("ALL")) {
    availableStudents = availableStudents.filter(s => s.courses.some(c => courseFilter.includes(c)));
  }
  if (!classFilter.includes("ALL")) {
    availableStudents = availableStudents.filter(s => s.classes.some(c => classFilter.includes(c)));
  }
  const studentOptions = availableStudents.map(s => ({ value: s.id, label: s.name }));

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center gap-3">
            <BookOpen className="w-6 h-6 text-primary" />
            <h1 className="text-xl font-bold text-foreground">Self Study Report</h1>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-6">
        {/* Filters */}
        <div className="flex flex-wrap gap-4 mb-6 p-4 bg-card border border-border rounded-lg">
          <MultiSelectFilter
            label="Course(s)"
            options={courseOptions}
            selected={courseFilter}
            onChange={setCourseFilter}
          />
          <MultiSelectFilter
            label="Class(es)"
            options={classOptions}
            selected={classFilter}
            onChange={setClassFilter}
          />
          <MultiSelectFilter
            label="Student(s)"
            options={studentOptions}
            selected={studentFilter}
            onChange={setStudentFilter}
          />
        </div>

        {/* Main Table */}
        <div className="bg-card border border-border rounded-lg overflow-hidden mb-6">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-primary text-primary-foreground">
                  <th className="px-4 py-3 text-left font-semibold">Student</th>
                  <th className="px-4 py-3 text-left font-semibold">Course(s)</th>
                  <th className="px-4 py-3 text-left font-semibold">Class(es)</th>
                  <th className="px-4 py-3 text-center font-semibold">Total # of Self Study</th>
                  <th className="px-4 py-3 text-center font-semibold">Sessions</th>
                </tr>
              </thead>
              <tbody>
                {summaries.map((row, i) => (
                  <tr key={row.student.id} className={i % 2 === 0 ? "bg-card" : "bg-muted/50"}>
                    <td className="px-4 py-3 font-medium text-foreground">{row.student.name}</td>
                    <td className="px-4 py-3">
                      <CoursesClassesPopover items={row.courses} label="Courses" />
                    </td>
                    <td className="px-4 py-3">
                      <CoursesClassesPopover items={row.classes} label="Classes" />
                    </td>
                    <td className="px-4 py-3 text-center font-semibold">{row.totalSelfStudy}</td>
                    <td className="px-4 py-3 text-center">
                      <button
                        onClick={() => navigate(`/sessions/${row.student.id}`)}
                        className="px-3 py-1 text-xs font-medium bg-primary text-primary-foreground rounded hover:bg-primary/90 transition-colors"
                      >
                        Sessions
                      </button>
                    </td>
                  </tr>
                ))}
                {summaries.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-4 py-8 text-center text-muted-foreground">
                      No self study data matches the selected filters.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Cumulative Report Summary */}
        <div className="bg-card border border-border rounded-lg p-6">
          <h2 className="text-lg font-bold text-foreground mb-4">Cumulative Summary</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
            <div className="p-4 bg-muted rounded-lg text-center">
              <div className="text-2xl font-bold text-foreground">{stats.totalStudents}</div>
              <div className="text-xs text-muted-foreground mt-1">Total Students</div>
            </div>
            <div className="p-4 bg-muted rounded-lg text-center">
              <div className="text-2xl font-bold text-foreground">{stats.totalAssignments}</div>
              <div className="text-xs text-muted-foreground mt-1">Total Assignments</div>
            </div>
            <div className="p-4 bg-muted rounded-lg text-center">
              <div className="text-2xl font-bold text-foreground">{stats.completedCount}</div>
              <div className="text-xs text-muted-foreground mt-1">Completed</div>
            </div>
            <div
              className="p-4 bg-muted rounded-lg text-center cursor-pointer hover:ring-2 hover:ring-primary transition-all"
              onClick={() => navigate("/cumulative", { state: { courseFilter, classFilter, studentFilter } })}
            >
              <div className="text-2xl font-bold text-foreground">{stats.completionRate}%</div>
              <div className="text-xs text-muted-foreground mt-1">Completion Rate</div>
              <div className="text-[10px] text-primary mt-1">Click for details</div>
            </div>
          </div>
          <button
            onClick={() => navigate("/cumulative", { state: { courseFilter, classFilter, studentFilter } })}
            className="px-4 py-2 text-sm font-medium bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors"
          >
            View Cumulative Report
          </button>
        </div>
      </div>
    </div>
  );
};

export default SelfStudyReport;

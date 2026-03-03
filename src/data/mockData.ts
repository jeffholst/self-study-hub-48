export interface Student {
  id: string;
  name: string;
  classes: string[];
  courses: string[];
}

export interface SelfStudyAssignment {
  id: string;
  studentId: string;
  description: string;
  course: string;
  className: string;
  dateCreated: string;
  dateCompleted: string | null;
  totalQuestions: number;
  correct: number;
  incorrect: number;
  correctOnRetry: number;
  crAnswered: number;
  crTotal: number;
  score: "not-started" | "incomplete" | number;
  createdVia: "Castle" | "App";
}

export const allCourses = ["Algebra 1", "Geometry", "US History", "Biology", "English 10"];
export const allClasses = ["Period 1", "Period 2", "Period 3", "Period 4", "Period 5"];

export const students: Student[] = [
  { id: "s1", name: "Anderson, James", classes: ["Period 1"], courses: ["Algebra 1"] },
  { id: "s2", name: "Brown, Emily", classes: ["Period 1", "Period 3"], courses: ["Algebra 1", "Geometry"] },
  { id: "s3", name: "Chen, Michael", classes: ["Period 2"], courses: ["US History"] },
  { id: "s4", name: "Davis, Sarah", classes: ["Period 2", "Period 4"], courses: ["US History", "Biology"] },
  { id: "s5", name: "Evans, Tyler", classes: ["Period 3"], courses: ["Geometry"] },
  { id: "s6", name: "Foster, Olivia", classes: ["Period 1", "Period 5"], courses: ["Algebra 1", "English 10"] },
  { id: "s7", name: "Garcia, Daniel", classes: ["Period 4"], courses: ["Biology"] },
  { id: "s8", name: "Harris, Mia", classes: ["Period 5"], courses: ["English 10"] },
  { id: "s9", name: "Ibrahim, Alex", classes: ["Period 2", "Period 3"], courses: ["US History", "Geometry"] },
  { id: "s10", name: "Johnson, Chloe", classes: ["Period 4", "Period 5"], courses: ["Biology", "English 10"] },
];

export const selfStudyAssignments: SelfStudyAssignment[] = [
  { id: "a1", studentId: "s1", description: "Ch 3 - Linear Equations Practice", course: "Algebra 1", className: "Period 1", dateCreated: "2026-02-15 09:30", dateCompleted: "2026-02-15 10:15", totalQuestions: 20, correct: 16, incorrect: 2, correctOnRetry: 2, crAnswered: 0, crTotal: 0, score: 90, createdVia: "Castle" },
  { id: "a2", studentId: "s1", description: "Ch 4 - Inequalities Review", course: "Algebra 1", className: "Period 1", dateCreated: "2026-02-20 14:00", dateCompleted: null, totalQuestions: 15, correct: 5, incorrect: 3, correctOnRetry: 0, crAnswered: 0, crTotal: 2, score: "incomplete", createdVia: "App" },
  { id: "a3", studentId: "s2", description: "Ch 3 - Linear Equations Practice", course: "Algebra 1", className: "Period 1", dateCreated: "2026-02-14 10:00", dateCompleted: "2026-02-14 11:00", totalQuestions: 20, correct: 18, incorrect: 1, correctOnRetry: 1, crAnswered: 0, crTotal: 0, score: 95, createdVia: "Castle" },
  { id: "a4", studentId: "s2", description: "Triangles & Angles", course: "Geometry", className: "Period 3", dateCreated: "2026-02-18 08:45", dateCompleted: "2026-02-18 09:30", totalQuestions: 25, correct: 20, incorrect: 3, correctOnRetry: 2, crAnswered: 1, crTotal: 1, score: 88, createdVia: "Castle" },
  { id: "a5", studentId: "s2", description: "Proof Basics", course: "Geometry", className: "Period 3", dateCreated: "2026-02-25 13:00", dateCompleted: null, totalQuestions: 10, correct: 0, incorrect: 0, correctOnRetry: 0, crAnswered: 0, crTotal: 3, score: "not-started", createdVia: "App" },
  { id: "a6", studentId: "s3", description: "Civil War Unit Review", course: "US History", className: "Period 2", dateCreated: "2026-02-10 11:00", dateCompleted: "2026-02-10 12:00", totalQuestions: 30, correct: 25, incorrect: 3, correctOnRetry: 2, crAnswered: 3, crTotal: 3, score: 90, createdVia: "Castle" },
  { id: "a7", studentId: "s3", description: "Reconstruction Era", course: "US History", className: "Period 2", dateCreated: "2026-02-22 09:00", dateCompleted: "2026-02-22 10:00", totalQuestions: 20, correct: 14, incorrect: 4, correctOnRetry: 2, crAnswered: 2, crTotal: 2, score: 80, createdVia: "Castle" },
  { id: "a8", studentId: "s4", description: "Civil War Unit Review", course: "US History", className: "Period 2", dateCreated: "2026-02-12 10:30", dateCompleted: "2026-02-12 11:30", totalQuestions: 30, correct: 22, incorrect: 5, correctOnRetry: 3, crAnswered: 2, crTotal: 3, score: 83, createdVia: "App" },
  { id: "a9", studentId: "s4", description: "Cell Structure", course: "Biology", className: "Period 4", dateCreated: "2026-02-16 13:00", dateCompleted: null, totalQuestions: 15, correct: 8, incorrect: 2, correctOnRetry: 1, crAnswered: 0, crTotal: 2, score: "incomplete", createdVia: "Castle" },
  { id: "a10", studentId: "s5", description: "Triangles & Angles", course: "Geometry", className: "Period 3", dateCreated: "2026-02-17 09:00", dateCompleted: "2026-02-17 09:45", totalQuestions: 25, correct: 22, incorrect: 2, correctOnRetry: 1, crAnswered: 0, crTotal: 0, score: 92, createdVia: "Castle" },
  { id: "a11", studentId: "s6", description: "Ch 3 - Linear Equations Practice", course: "Algebra 1", className: "Period 1", dateCreated: "2026-02-15 09:30", dateCompleted: "2026-02-15 10:00", totalQuestions: 20, correct: 19, incorrect: 0, correctOnRetry: 1, crAnswered: 0, crTotal: 0, score: 100, createdVia: "Castle" },
  { id: "a12", studentId: "s6", description: "Shakespeare Vocabulary", course: "English 10", className: "Period 5", dateCreated: "2026-02-19 14:00", dateCompleted: null, totalQuestions: 12, correct: 0, incorrect: 0, correctOnRetry: 0, crAnswered: 0, crTotal: 4, score: "not-started", createdVia: "App" },
  { id: "a13", studentId: "s7", description: "Cell Structure", course: "Biology", className: "Period 4", dateCreated: "2026-02-16 13:00", dateCompleted: "2026-02-16 14:00", totalQuestions: 15, correct: 12, incorrect: 2, correctOnRetry: 1, crAnswered: 1, crTotal: 1, score: 87, createdVia: "Castle" },
  { id: "a14", studentId: "s8", description: "Shakespeare Vocabulary", course: "English 10", className: "Period 5", dateCreated: "2026-02-19 14:00", dateCompleted: "2026-02-20 09:00", totalQuestions: 12, correct: 10, incorrect: 1, correctOnRetry: 1, crAnswered: 2, crTotal: 2, score: 92, createdVia: "Castle" },
  { id: "a15", studentId: "s9", description: "Civil War Unit Review", course: "US History", className: "Period 2", dateCreated: "2026-02-11 10:00", dateCompleted: "2026-02-11 11:15", totalQuestions: 30, correct: 27, incorrect: 2, correctOnRetry: 1, crAnswered: 3, crTotal: 3, score: 93, createdVia: "Castle" },
  { id: "a16", studentId: "s9", description: "Triangles & Angles", course: "Geometry", className: "Period 3", dateCreated: "2026-02-18 09:00", dateCompleted: "2026-02-18 09:50", totalQuestions: 25, correct: 21, incorrect: 2, correctOnRetry: 2, crAnswered: 0, crTotal: 0, score: 92, createdVia: "App" },
  { id: "a17", studentId: "s10", description: "Cell Structure", course: "Biology", className: "Period 4", dateCreated: "2026-02-17 13:00", dateCompleted: "2026-02-17 14:00", totalQuestions: 15, correct: 13, incorrect: 1, correctOnRetry: 1, crAnswered: 1, crTotal: 1, score: 93, createdVia: "Castle" },
  { id: "a18", studentId: "s10", description: "Shakespeare Vocabulary", course: "English 10", className: "Period 5", dateCreated: "2026-02-20 14:00", dateCompleted: "2026-02-20 14:45", totalQuestions: 12, correct: 11, incorrect: 0, correctOnRetry: 1, crAnswered: 2, crTotal: 2, score: 100, createdVia: "App" },
];

// Helper to get student summary for initial report
export function getStudentSummaries(
  courseFilter: string[],
  classFilter: string[],
  studentFilter: string[]
) {
  let filteredStudents = students;

  if (!courseFilter.includes("ALL")) {
    filteredStudents = filteredStudents.filter(s => s.courses.some(c => courseFilter.includes(c)));
  }
  if (!classFilter.includes("ALL")) {
    filteredStudents = filteredStudents.filter(s => s.classes.some(c => classFilter.includes(c)));
  }
  if (!studentFilter.includes("ALL")) {
    filteredStudents = filteredStudents.filter(s => studentFilter.includes(s.id));
  }

  return filteredStudents.map(student => {
    const studentAssignments = selfStudyAssignments.filter(a => {
      const matchStudent = a.studentId === student.id;
      const matchCourse = courseFilter.includes("ALL") || courseFilter.includes(a.course);
      const matchClass = classFilter.includes("ALL") || classFilter.includes(a.className);
      return matchStudent && matchCourse && matchClass;
    });

    return {
      student,
      totalSelfStudy: studentAssignments.length,
      assignments: studentAssignments,
      courses: [...new Set(studentAssignments.map(a => a.course))],
      classes: student.classes,
    };
  }).filter(s => s.totalSelfStudy > 0);
}

export function getCumulativeStats(
  courseFilter: string[],
  classFilter: string[],
  studentFilter: string[]
) {
  const summaries = getStudentSummaries(courseFilter, classFilter, studentFilter);
  const allAssignments = summaries.flatMap(s => s.assignments);
  const totalStudents = summaries.length;
  const totalAssignments = allAssignments.length;
  const completed = allAssignments.filter(a => a.dateCompleted !== null);
  const incomplete = allAssignments.filter(a => a.dateCompleted === null);
  const completionRate = totalAssignments > 0 ? (completed.length / totalAssignments) * 100 : 0;

  return {
    totalStudents,
    totalAssignments,
    completedCount: completed.length,
    incompleteCount: incomplete.length,
    completionRate: Math.round(completionRate),
    incompleteAssignments: incomplete.map(a => ({
      ...a,
      studentName: students.find(s => s.id === a.studentId)?.name || "Unknown",
    })),
  };
}

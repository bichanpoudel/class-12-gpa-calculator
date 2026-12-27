// NEB letter grading. Theory and practical are graded separately, and a
// subject's credit hours are split between them in proportion to full marks.
const GRADES = [
  { grade: 'A+', point: 4.0, min: 90 },
  { grade: 'A', point: 3.6, min: 80 },
  { grade: 'B+', point: 3.2, min: 70 },
  { grade: 'B', point: 2.8, min: 60 },
  { grade: 'C+', point: 2.4, min: 50 },
  { grade: 'C', point: 2.0, min: 40 },
  { grade: 'D', point: 1.6, min: 35 },
  { grade: 'NG', point: 0, min: 0 },
];

function gradeFor(marks, full) {
  const percent = (marks / full) * 100;
  return GRADES.find((g) => percent >= g.min);
}

// subjects: [{ credit, theory, theoryFull, practical, practicalFull }]
// Returns { gpa, graded }. gpa is null when any part is NG (not graded).
function calculateGpa(subjects) {
  let points = 0;
  let credits = 0;
  let notGraded = false;
  const graded = subjects.map((s) => {
    const theory = gradeFor(s.theory, s.theoryFull);
    const practical = gradeFor(s.practical, s.practicalFull);
    const theoryCredit = (s.credit * s.theoryFull) / (s.theoryFull + s.practicalFull);
    points += theory.point * theoryCredit + practical.point * (s.credit - theoryCredit);
    credits += s.credit;
    if (theory.grade === 'NG' || practical.grade === 'NG') notGraded = true;
    return { theory: theory.grade, practical: practical.grade };
  });
  return { gpa: notGraded ? null : points / credits, graded };
}

if (typeof module !== 'undefined') module.exports = { gradeFor, calculateGpa };

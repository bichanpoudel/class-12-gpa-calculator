const test = require('node:test');
const assert = require('node:assert/strict');
const { gradeFor, calculateGpa } = require('./gpa.js');

const subject = (theory, practical, credit = 5, theoryFull = 75, practicalFull = 25) =>
  ({ theory, practical, credit, theoryFull, practicalFull });

test('grade limits', () => {
  for (const [marks, grade] of [[100, 'A+'], [90, 'A+'], [89.9, 'A'], [80, 'A'], [70, 'B+'], [60, 'B'], [50, 'C+'], [40, 'C'], [35, 'D'], [34.9, 'NG'], [0, 'NG']]) {
    assert.equal(gradeFor(marks, 100).grade, grade, String(marks));
  }
});

test('full marks give 4.0', () => {
  assert.equal(calculateGpa([subject(75, 25), subject(50, 50, 5, 50, 50)]).gpa, 4);
});

test('theory and practical are weighted by credit hours', () => {
  // Theory 60/75 = A (3.6) on 3.75 credits, practical 25/25 = A+ (4.0) on 1.25
  assert.ok(Math.abs(calculateGpa([subject(60, 25)]).gpa - 3.7) < 1e-9);
});

test('one NG part means no GPA', () => {
  const result = calculateGpa([subject(75, 25), subject(20, 25)]);
  assert.equal(result.gpa, null);
  assert.equal(result.graded[1].theory, 'NG');
});

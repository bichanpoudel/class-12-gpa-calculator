# NEB Class 12 GPA Calculator

Works out the GPA of a Class 12 Science student in Nepal from theory and practical marks.

**[Open the calculator](https://bichanpoudel.github.io/class-12-gpa-calculator/)**

## How it calculates

Theory and practical are graded separately. A subject's credit hours are split between them in proportion to their full marks, so Physics (5 credits, 75 + 25 marks) counts as 3.75 credits of theory and 1.25 of practical.

`GPA = sum of (credit × grade point) ÷ total credits`

| Marks | Grade | Point |
|---|---|---|
| 90% and above | A+ | 4.0 |
| 80% to below 90% | A | 3.6 |
| 70% to below 80% | B+ | 3.2 |
| 60% to below 70% | B | 2.8 |
| 50% to below 60% | C+ | 2.4 |
| 40% to below 50% | C | 2.0 |
| 35% to below 40% | D | 1.6 |
| Below 35% | NG | no GPA |

| Subject | Credits | Theory + practical |
|---|---|---|
| Nepali | 3 | 75 + 25 |
| English | 4 | 75 + 25 |
| Physics, Chemistry, Mathematics, Biology | 5 each | 75 + 25 |
| Computer Science | 5 | 50 + 50 |

This is an unofficial estimate. Other streams (Management, Humanities) are not covered yet.

## Development

Plain HTML and JavaScript, with nothing to install. Open `index.html` in a browser. The grading rules are in `gpa.js`; test them with Node:

```sh
node --test
```

/*
  PHYSICS.PREP — PAPER DATA
  -----------------------------------------
  This is the only file you need to edit for routine updates.

  Add a new paper by copying one paper object and changing:
    1. name
    2. completed values

  completed: false = pending, true = completed.
  Keep the five section names unless you want to customise them.
*/

const defaultSections = [
  "1 Mark",
  "2 Mark",
  "3 Mark",
  "Case Study",
  "5 Mark"
];

const papers = [
  {
    id: "sp-2026-55-1-1",
    name: "CBSE SP 2026 55-1-1",
    sections: [...defaultSections],
    completed: [false, false, false, false, false]
  },
  {
    id: "sp-2026-55-1-2",
    name: "CBSE SP 2026 55-1-2",
    sections: [...defaultSections],
    completed: [false, false, false, false, false]
  },
  {
    id: "sp-2025-55-1-1",
    name: "CBSE SP 2025 55-1-1",
    sections: [...defaultSections],
    completed: [false, false, false, false, false]
  }
];

/*
  To mark a section complete, change its matching false to true.
  Example: completed: [true, true, false, false, false]
  means 1 Mark and 2 Mark are completed.
*/

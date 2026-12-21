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
    id: "sp1",
    name: "PW-1",
    sections: [...defaultSections],
    completed: [false, false, false, false, false]
  },
  {
    id: "sp2",
    name: "PW-2",
    sections: [...defaultSections],
    completed: [false, false, false, false, false]
  },
  {
    id: "sp3",
    name: "PW-3",
    sections: [...defaultSections],
    completed: [false, false, false, false, false]
  },
  {
    id: "sp4",
    name: "PW-4",
    sections: [...defaultSections],
    completed: [false, false, false, false, false]
  },
  {
    id: "sp5",
    name: "PW-5",
    sections: [...defaultSections],
    completed: [false, false, false, false, false]
  },
  {
    id: "sp6",
    name: "CBSE 2026 55-1-1",
    sections: [...defaultSections],
    completed: [false, false, false, false, false]
  },
  {
    id: "sp7",
    name: "CBSE 2026 55-1-2",
    sections: [...defaultSections],
    completed: [false, false, false, false, false]
  }
];

/*
  To mark a section complete, change its matching false to true.
  Example: completed: [true, true, false, false, false]
  means 1 Mark and 2 Mark are completed.
*/

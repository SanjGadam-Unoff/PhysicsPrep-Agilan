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
    completed: [true, true, true, true, true]
  },
  {
    id: "sp2",
    name: "PW-2",
    sections: [...defaultSections],
    completed: [true, true, true, true, true]
  },
  {
    id: "sp3",
    name: "PW-3",
    sections: [...defaultSections],
    completed: [true, true, true, true, true]
  },
  {
    id: "sp4",
    name: "PW-4",
    sections: [...defaultSections],
    completed: [true, true, true, true, true]
  },
  {
    id: "sp5",
    name: "CBSE Sample Paper",
    sections: [...defaultSections],
    completed: [true, true, true, true, true]
  },
  {
    id: "sp6",
    name: "CBSE 2026 55-3-1",
    sections: [...defaultSections],
    completed: [true, true, true, true, true]
  },
  {
    id: "sp7",
    name: "CBSE 2026 55-3-2",
    sections: [...defaultSections],
    completed: [true, true, true, true, true]
  },
  {
    id: "sp8",
    name: "CBSE 2026 55-3-3",
    sections: [...defaultSections],
    completed: [true, true, true, true, true]
  },
  {
    id: "sp9",
    name: "CBSE 2026 55-4-1",
    sections: [...defaultSections],
    completed: [true, false, false, true, false]
  },
  {
    id: "sp10",
    name: "CBSE 2026 55-4-2",
    sections: [...defaultSections],
    completed: [false, false, false, true, false]
  },
  {
    id: "sp11",
    name: "CBSE 2026 55-4-3",
    sections: [...defaultSections],
    completed: [false, false, false, true, false]
  }
];

/*
  To mark a section complete, change its matching false to true.
  Example: completed: [true, true, false, false, false]
  means 1 Mark and 2 Mark are completed.
*/

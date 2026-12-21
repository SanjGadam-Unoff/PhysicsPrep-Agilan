(() => {
  const list = document.getElementById("paper-list");
  const emptyState = document.getElementById("empty-state");
  const totalPapers = document.getElementById("paper-count");
  const completedCount = document.getElementById("completed-count");
  const overallPercent = document.getElementById("overall-percent");
  const overallBar = document.getElementById("overall-bar");
  const paperSummary = document.getElementById("paper-summary");

  const safePapers = Array.isArray(papers) ? papers : [];
  const totalSections = safePapers.reduce((sum, paper) => sum + (paper.sections || []).length, 0);
  const doneSections = safePapers.reduce((sum, paper) =>
    sum + (paper.completed || []).filter(Boolean).length, 0);
  const percent = totalSections ? Math.round((doneSections / totalSections) * 100) : 0;

  totalPapers.textContent = safePapers.length;
  completedCount.innerHTML = `${doneSections}<span class="stat-unit"> / ${totalSections}</span>`;
  overallPercent.textContent = `${percent}%`;
  overallBar.style.width = `${percent}%`;
  paperSummary.textContent = `${safePapers.length} paper${safePapers.length === 1 ? "" : "s"} in your practice list`;

  if (!safePapers.length) {
    emptyState.hidden = false;
    return;
  }

  safePapers.forEach((paper, index) => {
    const sections = Array.isArray(paper.sections) ? paper.sections : [];
    const completed = Array.isArray(paper.completed) ? paper.completed : [];
    const done = sections.filter((_, i) => Boolean(completed[i])).length;
    const paperPercent = sections.length ? Math.round((done / sections.length) * 100) : 0;
    const allDone = sections.length > 0 && done === sections.length;

    const card = document.createElement("article");
    card.className = "paper-card";
    card.style.animationDelay = `${index * 70}ms`;

    const head = document.createElement("div");
    head.className = "paper-head";

    const titleWrap = document.createElement("div");
    titleWrap.className = "paper-title-wrap";

    const parentLabel = document.createElement("label");
    parentLabel.className = "parent-check-label";

    const parent = document.createElement("input");
    parent.type = "checkbox";
    parent.className = "check-input parent-check";
    parent.checked = allDone;
    parent.indeterminate = done > 0 && !allDone;
    parent.setAttribute("aria-label", `Mark all categories complete for ${paper.name}`);

    const custom = document.createElement("span");
    custom.className = "custom-check parent-custom";
    custom.setAttribute("aria-hidden", "true");

    const name = document.createElement("span");
    name.className = "paper-name";
    name.textContent = paper.name || `Sample Paper ${index + 1}`;

    parentLabel.append(parent, custom, name);
    titleWrap.append(parentLabel);

    const status = document.createElement("span");
    status.className = `paper-status ${allDone ? "is-done" : ""}`;
    status.textContent = allDone ? "COMPLETED" : `${done}/${sections.length} DONE`;

    head.append(titleWrap, status);

    const progressLine = document.createElement("div");
    progressLine.className = "paper-progress-line";
    const track = document.createElement("div");
    track.className = "paper-track";
    const fill = document.createElement("span");
    fill.style.width = `${paperPercent}%`;
    track.append(fill);
    const pct = document.createElement("span");
    pct.className = "paper-percent";
    pct.textContent = `${paperPercent}%`;
    progressLine.append(track, pct);

    const divider = document.createElement("div");
    divider.className = "card-divider";

    const subList = document.createElement("div");
    subList.className = "sub-checklist";

    sections.forEach((section, sectionIndex) => {
      const label = document.createElement("label");
      label.className = "sub-check-label";

      const input = document.createElement("input");
      input.type = "checkbox";
      input.className = "check-input";
      input.checked = Boolean(completed[sectionIndex]);
      input.setAttribute("aria-label", `${section} completed`);

      const check = document.createElement("span");
      check.className = "custom-check";
      check.setAttribute("aria-hidden", "true");

      const text = document.createElement("span");
      text.className = "sub-check-text";
      text.textContent = section;

      label.append(input, check, text);
      subList.append(label);

      input.addEventListener("change", () => {
        // The hosted page is intentionally read-only. Progress updates are made in papers.js.
        input.checked = Boolean(completed[sectionIndex]);
      });
    });

    parent.addEventListener("change", () => {
      // Parent checkbox is a visual summary, not an interactive student control.
      parent.checked = allDone;
    });

    card.append(head, progressLine, divider, subList);
    list.append(card);
  });
})();

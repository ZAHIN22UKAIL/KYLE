document.addEventListener("DOMContentLoaded", () => {
  const currentFile = decodeURIComponent(window.location.pathname.split("/").pop());
  document.querySelectorAll(".site-nav .nav-btn").forEach((link) => {
    if (link.getAttribute("href") === currentFile) {
      link.classList.add("is-active");
      link.setAttribute("aria-current", "page");
    }
  });

  const skillItems = document.querySelectorAll("ol li");
  const tableRows = document.querySelectorAll("tbody tr");
  const table = document.querySelector("table");

  const statusNote = document.createElement("p");
  statusNote.className = "profile-status";
  statusNote.textContent = "Tip: Click a skill in the ordered list or a row in the table to highlight it.";

  if (table) {
    table.insertAdjacentElement("afterend", statusNote);
  }

  const normalize = (text) => text.replace(/\s+/g, " ").trim().toLowerCase();

  const highlightSkill = (skillName) => {
    const target = normalize(skillName);

    skillItems.forEach((item) => {
      item.classList.toggle("active", normalize(item.textContent) === target);
    });

    let matchedProficiency = "";
    tableRows.forEach((row) => {
      const cells = row.querySelectorAll("td");
      const isMatch = cells.length > 0 && normalize(cells[0].textContent) === target;
      row.classList.toggle("highlighted", isMatch);
      if (isMatch && cells[1]) {
        matchedProficiency = cells[1].textContent.trim();
      }
    });

    if (matchedProficiency) {
      statusNote.textContent = `${skillName.trim()} — Proficiency: ${matchedProficiency}.`;
    } else {
      statusNote.textContent = `Selected skill: ${skillName.trim()}.`;
    }
  };

  skillItems.forEach((item) => {
    item.addEventListener("click", () => {
      highlightSkill(item.textContent);
    });
  });

  tableRows.forEach((row) => {
    row.addEventListener("click", () => {
      const firstCell = row.querySelector("td");
      if (firstCell) {
        highlightSkill(firstCell.textContent);
      }
    });
  });
});
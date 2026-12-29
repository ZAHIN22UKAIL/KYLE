document.addEventListener("DOMContentLoaded", () => {
  const currentFile = decodeURIComponent(window.location.pathname.split("/").pop());
  document.querySelectorAll(".site-nav .nav-btn").forEach((link) => {
    if (link.getAttribute("href") === currentFile) {
      link.classList.add("is-active");
      link.setAttribute("aria-current", "page");
    }
  });

  const listItems = document.querySelectorAll("ul li");
  const note = document.createElement("p");
  note.className = "info-note";
  note.textContent = "Tip: Click any tag above (HTML, CSS, or JavaScript).";

  const list = document.querySelector("ul");
  if (list) {
    list.insertAdjacentElement("afterend", note);
  }

  const descriptions = {
    HTML: "HTML builds the structure and core content of a web page.",
    CSS: "CSS styles the colors, layout, and responsiveness of a page.",
    JavaScript: "JavaScript adds interactivity and dynamic behavior to a web page."
  };

  listItems.forEach((item) => {
    item.addEventListener("click", () => {
      listItems.forEach((el) => el.classList.remove("active"));
      item.classList.add("active");

      const skill = item.textContent.trim();
      note.textContent = descriptions[skill] || `You selected ${skill}.`;
    });
  });

  const googleLink = document.querySelector("a:not(.nav-btn)");
  if (googleLink) {
    googleLink.addEventListener("click", () => {
      console.log("User opened link:", googleLink.href);
    });
  }

  const catImg = document.querySelector("img");
  if (catImg) {
    catImg.addEventListener("error", () => {
      console.warn("Failed to load image:", catImg.src);
    });
  }
});
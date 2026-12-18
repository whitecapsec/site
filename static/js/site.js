// whitecapsec labs: progressive enhancement only. The site works without this file.
(() => {
  const root = document.documentElement;
  root.classList.replace("no-js", "js");

  document.addEventListener("DOMContentLoaded", () => {
    // Hero ledger: drills drop into the chain once, oldest first.
    const chain = document.querySelector(".chain[data-animate]");
    if (chain) {
      const rows = [...chain.children].reverse();
      const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
      rows.forEach((row, i) => {
        if (still) { row.classList.add("in"); return; }
        setTimeout(() => row.classList.add("in"), 300 + i * 380);
      });
    }

    // Copy buttons: data-copy names the element whose text is copied.
    for (const btn of document.querySelectorAll("[data-copy]")) {
      btn.addEventListener("click", async () => {
        const src = document.getElementById(btn.dataset.copy);
        if (!src) return;
        try {
          await navigator.clipboard.writeText(src.textContent.trim());
          btn.textContent = "Copied";
        } catch {
          btn.textContent = "Select and copy";
        }
        setTimeout(() => { btn.textContent = "Copy"; }, 1800);
      });
    }
  });
})();

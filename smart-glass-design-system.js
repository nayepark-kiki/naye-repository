const copyButtons = document.querySelectorAll("[data-copy]");

copyButtons.forEach((button) => {
  button.addEventListener("click", async () => {
    const value = button.getAttribute("data-copy") || "";
    const originalText = button.textContent;

    try {
      await navigator.clipboard.writeText(value);
      button.textContent = "복사됨";
      button.classList.add("is-copied");

      window.setTimeout(() => {
        button.textContent = originalText;
        button.classList.remove("is-copied");
      }, 1400);
    } catch {
      button.textContent = "복사 실패";

      window.setTimeout(() => {
        button.textContent = originalText;
      }, 1400);
    }
  });
});

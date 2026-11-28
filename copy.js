async function copyTextFrom(source) {
  try {
    await navigator.clipboard.writeText(source.textContent.trim());
    return true;
  } catch {
    // Leave the text selected for manual copying if the browser blocks both methods.
    const range = document.createRange();
    range.selectNodeContents(source);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    try {
      if (document.execCommand("copy")) {
        selection.removeAllRanges();
        return true;
      }
    } catch {
      // Some browsers disable the legacy copy command entirely.
    }
    return false;
  }
}

const copyStatus = document.getElementById("copy-status");
const messages = document.documentElement.lang === "en"
  ? { done: "Copied", manual: "Copy manually", success: "Copied to clipboard.", fallback: "Text selected. Please copy it manually." }
  : { done: "已复制", manual: "请手动复制", success: "已复制到剪贴板。", fallback: "内容已选中，请手动复制。" };
for (const button of document.querySelectorAll("[data-copy-from]")) {
  const source = document.getElementById(button.dataset.copyFrom);
  const label = button.textContent;
  let resetTimer;
  button.hidden = false;
  button.addEventListener("click", async () => {
    copyStatus.textContent = "";
    const copied = await copyTextFrom(source);
    button.textContent = copied ? messages.done : messages.manual;
    copyStatus.textContent = copied ? messages.success : messages.fallback;
    clearTimeout(resetTimer);
    resetTimer = setTimeout(() => { button.textContent = label; }, 2000);
  });
}

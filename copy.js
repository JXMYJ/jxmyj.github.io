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
for (const button of document.querySelectorAll("[data-copy-from]")) {
  const source = document.getElementById(button.dataset.copyFrom);
  const label = button.textContent;
  let resetTimer;
  button.hidden = false;
  button.addEventListener("click", async () => {
    copyStatus.textContent = "";
    const copied = await copyTextFrom(source);
    button.textContent = copied ? "已复制" : "请手动复制";
    copyStatus.textContent = copied ? "已复制到剪贴板。" : "内容已选中，请手动复制。";
    clearTimeout(resetTimer);
    resetTimer = setTimeout(() => { button.textContent = label; }, 2000);
  });
}

// Keep the current section when the reader switches languages.
const languageLink = document.querySelector("a.lang");
function syncSection() {
  const destination = new URL(languageLink.href);
  destination.hash = window.location.hash;
  languageLink.href = destination.href;
}
syncSection();
window.addEventListener("hashchange", syncSection);

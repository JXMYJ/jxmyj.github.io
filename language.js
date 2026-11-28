// Keep the current section when the reader switches languages.
const languageLink = document.querySelector("a.lang");
function syncSection() {
  const destination = new URL(languageLink.href);
  const section = document.getElementById(window.location.hash.slice(1));
  destination.hash = section?.closest("[data-alternate-hash]")?.dataset.alternateHash ?? window.location.hash;
  languageLink.href = destination.href;
}
syncSection();
window.addEventListener("hashchange", syncSection);

// Runs only on hotkey / popup button; nothing is auto-processed or injected.
// Selected text (e.g. a Google Forms question + options) wins; otherwise scrape NetAcad.
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action !== "processPage") return false;
  const sel = getSelection().toString().trim();
  if (!sel && !document.querySelector("app-root")) return false;
  if (request.showAnswers === false) {
    sendResponse({ success: true, result: false });
    return false;
  }
  (sel ? answerSelection(sel) : scrapeData())
    .then((result) => sendResponse({ success: true, result }))
    .catch((e) => sendResponse({ success: false, error: String(e) }));
  return true;
});

async function answerSelection(text) {
  const answer = await getAiAnswer(text, []);
  if (answer.startsWith("Error")) console.warn("AI:", answer);
  showToast(answer.startsWith("Error") ? "!" : answer);
  return true;
}

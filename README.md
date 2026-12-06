# Google Forms Autoanswer

A browser extension for Google Forms quizzes. Select a question and its answer options, press **Alt+Z**, and it sends the selected text to Google Gemini. The suggested answer then shows up for a few seconds as a small, faded note in the corner of the page.

It also still works on Cisco NetAcad. Fork of [vbatecan/netacad-autoanswer](https://github.com/vbatecan/netacad-autoanswer).

## What Does It Do?
- **Select → Alt+Z:** sends exactly the text you selected (question + options) to Gemini. Nothing happens until you press the hotkey.
- **Discreet answer:** the answer appears as tiny, faint gray text in the bottom-right corner for about 7 seconds, then fades out. A new answer replaces the old one. The note doesn't block clicks or change the page layout.
- **Multiple answers** (checkbox questions) are listed one per line.
- **NetAcad:** if nothing is selected, the extension reads the NetAcad question currently on screen by itself.

## How to Install
1. **Clone or download** this repository.
2. **Get a Google Gemini API key** at [Google AI Studio](https://aistudio.google.com/app/apikey).
3. **Load the extension in Chrome:**
   - Go to `chrome://extensions/`.
   - Enable "Developer mode" (top right).
   - Click "Load unpacked" and select the project folder.
4. **Configure:** click the extension icon, enter your API key, pick a model and click **Save**.

## How to Use
1. Open a Google Form (`docs.google.com/forms/...`).
2. Select the question text together with its answer options.
3. Press **Alt+Z** (or click **Run** in the popup).
4. Look at the bottom-right corner.

If you see `!` in the corner, the API call failed (details are in the page console). On NetAcad, `?` means the question couldn't be read.

Turning off **Show answers** in the popup stops the extension without uninstalling it.

### Hotkey not working?
Chrome applies the default hotkey only on first install, and silently skips it if another extension already uses that combination. Set it manually at `chrome://extensions/shortcuts` → **Google Forms Autoanswer → Process Questions on this Page**, then reload the tab.

## Customization
In `ui.js`, `TOAST_MS` sets how long the answer stays on screen, and the styles in `showToast` control its position, size, color and opacity.

## How It Works
- **background.js** listens for the hotkey and forwards it to the tab.
- **content.js** sends the selected text to Gemini if there is a selection; otherwise it falls back to the NetAcad scraper.
- **api.js** builds the prompt and makes the Gemini request.
- **scraper.js / ui.js** hold the NetAcad extractors and the corner toast.

## API Key & Privacy
- Your Gemini API key is stored locally in your browser's extension storage and is sent only to the Google Gemini API.
- Only the text you select is sent to Gemini.

## License
MIT License. See [LICENSE](LICENSE) for details.

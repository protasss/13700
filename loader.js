// Вставь в Scriptable один раз.
const URL = "https://raw.githubusercontent.com/egorprotasov19062006protasov-byte/13700/main/widget.js";
const fm = FileManager.local();
const file = fm.joinPath(fm.documentsDirectory(), "widget-cache.js");

try {
  const req = new Request(URL + "?t=" + Date.now());
  const code = await req.loadString();
  if (req.response.statusCode === 200) fm.writeString(file, code);
} catch (e) {
  // нет сети: остаётся прошлая версия
}

const widget = await importModule(file)();
if (config.runsInWidget) Script.setWidget(widget);
else await widget.presentSmall();
Script.complete();

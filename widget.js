// Начинка виджета. Этот файл можно менять, загрузчик на телефоне подтянет новую версию.
const EYE_COLOR = "#85B7EB";
const BACKGROUND = "#0B0B0B";

// width, height, corner radius
const MOODS = {
  normal: [80, 80, 22],
  happy: [84, 36, 18],
  sleepy: [86, 22, 11],
};

function moodFor(hour) {
  if (hour >= 23 || hour < 7) return "sleepy";
  if (hour >= 18) return "happy";
  return "normal";
}

module.exports = async function () {
  const [w, h, r] = MOODS[moodFor(new Date().getHours())];

  const ctx = new DrawContext();
  ctx.size = new Size(300, 300);
  ctx.opaque = false;
  ctx.respectScreenScale = true;
  ctx.setFillColor(new Color(EYE_COLOR));
  for (const cx of [90, 210]) {
    const path = new Path();
    path.addRoundedRect(new Rect(cx - w / 2, 150 - h / 2, w, h), r, r);
    ctx.addPath(path);
    ctx.fillPath();
  }

  const widget = new ListWidget();
  widget.backgroundColor = new Color(BACKGROUND);
  widget.setPadding(0, 0, 0, 0);
  widget.addImage(ctx.getImage()).centerAlignImage();
  widget.refreshAfterDate = new Date(Date.now() + 15 * 60 * 1000);
  return widget;
};

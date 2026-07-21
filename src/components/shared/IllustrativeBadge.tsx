/**
 * 场景示意图标注 — 当图片为 AI 生成时显示低调提示
 */
export function IllustrativeBadge({ show = true }: { show?: boolean }) {
  if (!show) return null;
  return (
    <span className="inline-block px-2 py-0.5 text-[10px] text-[var(--text3)] bg-[var(--bg-alt)] border border-[var(--border)] rounded-sm select-none">
      场景示意
    </span>
  );
}

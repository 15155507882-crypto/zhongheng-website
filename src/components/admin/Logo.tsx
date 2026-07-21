/**
 * Payload Admin — 自定义 Logo（侧边栏展开态）
 */
export function Logo() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      <div
        style={{
          width: 32,
          height: 32,
          borderRadius: 6,
          background: "linear-gradient(135deg, #3B82F6, #60A5FA)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "white",
          fontWeight: 700,
          fontSize: 16,
        }}
      >
        中
      </div>
      <span style={{ fontWeight: 600, fontSize: 16, color: "#E2E8F0" }}>
        中恒蜂创
      </span>
    </div>
  );
}

const cities = ["合肥","芜湖","蚌埠","淮南","马鞍山","淮北","铜陵","安庆","黄山","滁州","阜阳","宿州","六安","亳州","池州","宣城"];

export function ServiceArea() {
  return (
    <section className="bg-[var(--bg)] py-[clamp(80px,10vw,140px)] px-[clamp(24px,6vw,100px)]">
      <div className="max-w-[1440px] mx-auto">
        <p className="text-[12px] tracking-[.14em] text-[var(--accent)] font-medium mb-3">服务区域</p>
        <h2 className="text-[clamp(34px,4.5vw,60px)] leading-[1.14] tracking-[-.03em] text-[var(--text)] mb-4">覆盖安徽全省</h2>
        <p className="text-sm text-[var(--text2)] mb-12 max-w-md">总部位于安徽，服务网络覆盖全省 16 个地级市，配备本地化服务团队</p>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-8 border-t border-l border-[var(--border)]">
          {cities.map(c=><span key={c} className="py-4 px-4 text-sm text-[var(--text2)] bg-[var(--surface)] border-r border-b border-[var(--border)] hover:text-[var(--accent)] hover:bg-[var(--surface-blue)] transition-colors text-center">{c}</span>)}
        </div>
      </div>
    </section>
  );
}

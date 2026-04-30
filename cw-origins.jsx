
// BLOCK 2 — ORIGINS: two-column East/West typographic layout

function CWOrigins() {
  const sectionRef = React.useRef(null);

  React.useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) e.target.classList.add("cw-visible");
      }),
      { threshold: 0.12 }
    );
    el.querySelectorAll(".cw-fade").forEach(n => obs.observe(n));
    return () => obs.disconnect();
  }, []);

  return (
    <section id="origins" ref={sectionRef} style={originsStyles.section}>
      <div style={originsStyles.inner}>
        {/* Section label */}
        <div className="cw-fade" style={originsStyles.sectionLabel}>
          02 — ИСТОКИ ПРОТИВОСТОЯНИЯ (1946–1947)
        </div>

        {/* Big headline */}
        <h2 className="cw-fade" style={originsStyles.headline}>
          ДВА МИРА.<br />ДВЕ СИСТЕМЫ.
        </h2>

        {/* Lead paragraph */}
        <p className="cw-fade" style={originsStyles.lead}>
          После Второй мировой мир раскололся между двумя сверхдержавами
          с несовместимыми моделями устройства общества.
        </p>

        {/* Two-column confrontation */}
        <div className="cw-fade" style={originsStyles.columns}>
          {/* Divider line */}
          <div style={originsStyles.divider} />

          {/* West */}
          <div style={originsStyles.col}>
            <div style={originsStyles.colLabel}>ЗАПАД</div>
            <div style={originsStyles.colSide}>США + Союзники</div>
            <ul style={originsStyles.list}>
              <li>Рыночная экономика</li>
              <li>Частная собственность</li>
              <li>Многопартийность</li>
              <li>Индивидуальные свободы</li>
            </ul>
          </div>

          {/* East */}
          <div style={{ ...originsStyles.col, textAlign: "right", alignItems: "flex-end" }}>
            <div style={originsStyles.colLabel}>ВОСТОК</div>
            <div style={originsStyles.colSide}>СССР + Восточный блок</div>
            <ul style={{ ...originsStyles.list, alignItems: "flex-end" }}>
              <li>Государственный контроль экономики</li>
              <li>Коллективная собственность</li>
              <li>Плановое производство</li>
              <li>Однопартийность</li>
            </ul>
          </div>
        </div>

        {/* Key dates grid */}
        <div className="cw-fade" style={originsStyles.datesGrid}>
          {[
            { year: "1946", label: "«Железный занавес»", desc: "Фултонская речь Черчилля, 5 марта — идеологическая граница в Европе." },
            { year: "1947", label: "Доктрина Трумэна", desc: "12 марта — официальный курс на сдерживание коммунизма, военная и экономическая помощь." },
            { year: "1948", label: "План Маршалла", desc: "Экономическое восстановление Западной Европы против советского СЭВ." },
            { year: "1949", label: "НАТО", desc: "Военный альянс Запада — ответ: Варшавский договор (1955)." },
          ].map(({ year, label, desc }) => (
            <div key={year} style={originsStyles.dateCard}>
              <div style={originsStyles.dateYear}>{year}</div>
              <div style={originsStyles.dateLabel}>{label}</div>
              <div style={originsStyles.dateDesc}>{desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const originsStyles = {
  section: {
    background: "#0d0d0b",
    color: "#DCDCD8",
    width: "100%",
    padding: "clamp(80px, 10vw, 160px) clamp(24px, 5vw, 80px)",
  },
  inner: {
    maxWidth: 1400,
    margin: "0 auto",
  },
  sectionLabel: {
    fontSize: "clamp(9px, 0.75vw, 11px)",
    letterSpacing: "0.14em",
    fontWeight: 500,
    opacity: 0.45,
    marginBottom: 48,
    textTransform: "uppercase",
  },
  headline: {
    fontSize: "clamp(52px, 9vw, 148px)",
    fontWeight: 800,
    letterSpacing: "-0.03em",
    lineHeight: 0.9,
    margin: "0 0 clamp(40px, 5vw, 80px)",
  },
  lead: {
    fontSize: "clamp(15px, 1.4vw, 22px)",
    lineHeight: 1.6,
    maxWidth: 660,
    opacity: 0.7,
    margin: "0 0 clamp(60px, 7vw, 120px)",
    fontWeight: 400,
  },
  columns: {
    display: "grid",
    gridTemplateColumns: "1fr 2px 1fr",
    gap: "0 clamp(24px, 4vw, 64px)",
    margin: "0 0 clamp(60px, 7vw, 120px)",
    alignItems: "start",
  },
  divider: {
    width: 1,
    background: "rgba(220,220,216,0.18)",
    alignSelf: "stretch",
  },
  col: {
    display: "flex",
    flexDirection: "column",
    gap: 16,
  },
  colLabel: {
    fontSize: "clamp(9px, 0.75vw, 11px)",
    letterSpacing: "0.16em",
    fontWeight: 600,
    opacity: 0.45,
    textTransform: "uppercase",
  },
  colSide: {
    fontSize: "clamp(18px, 2vw, 28px)",
    fontWeight: 700,
    letterSpacing: "-0.01em",
  },
  list: {
    listStyle: "none",
    padding: 0,
    margin: 0,
    display: "flex",
    flexDirection: "column",
    gap: 10,
    fontSize: "clamp(13px, 1.1vw, 16px)",
    opacity: 0.65,
    lineHeight: 1.5,
  },
  datesGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "1px",
    border: "1px solid rgba(220,220,216,0.12)",
    background: "rgba(220,220,216,0.12)",
  },
  dateCard: {
    background: "#0d0d0b",
    padding: "clamp(24px, 3vw, 40px)",
    display: "flex",
    flexDirection: "column",
    gap: 8,
  },
  dateYear: {
    fontSize: "clamp(32px, 4vw, 56px)",
    fontWeight: 800,
    letterSpacing: "-0.03em",
    lineHeight: 1,
  },
  dateLabel: {
    fontSize: "clamp(11px, 0.9vw, 13px)",
    fontWeight: 600,
    letterSpacing: "0.08em",
    textTransform: "uppercase",
    opacity: 0.9,
  },
  dateDesc: {
    fontSize: "clamp(12px, 0.85vw, 13px)",
    lineHeight: 1.6,
    opacity: 0.5,
    marginTop: 4,
  },
};

window.CWOrigins = CWOrigins;

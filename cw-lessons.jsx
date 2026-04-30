
// BLOCK 6 — LESSONS + FOOTER

const LESSONS = [
  { n: "01", text: "Прямой диалог лидеров критичен для предотвращения эскалации." },
  { n: "02", text: "Многосторонние институты создают стабильные правила игры." },
  { n: "03", text: "Экономический и культурный обмен снижает уровень идеологизации конфликта." },
  { n: "04", text: "Контроль над вооружениями работает только при взаимной прозрачности." },
  { n: "05", text: "Разрядка — это всегда комплекс: дипломатия + экономика + гуманитарные связи." },
];

function CWLessons() {
  const sectionRef = React.useRef(null);

  React.useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("cw-visible"); }),
      { threshold: 0.08 }
    );
    el.querySelectorAll(".cw-fade").forEach(n => obs.observe(n));
    return () => obs.disconnect();
  }, []);

  return (
    <>
      <section id="lessons" ref={sectionRef} style={lessonStyles.section}>
        <div style={lessonStyles.inner}>
          <div className="cw-fade" style={lessonStyles.sectionLabel}>06 — УРОКИ ДЛЯ СОВРЕМЕННОСТИ</div>

          <h2 className="cw-fade" style={lessonStyles.headline}>
            ЧТО МЫ МОЖЕМ<br />ВЗЯТЬ ИЗ ЭТОГО<br />ОПЫТА
          </h2>

          {/* Numbered lessons */}
          <ol style={lessonStyles.list}>
            {LESSONS.map(({ n, text }, i) => (
              <li
                key={n}
                className="cw-fade"
                style={{ ...lessonStyles.item, animationDelay: `${i * 0.07}s` }}
              >
                <span style={lessonStyles.itemNum}>{n}</span>
                <span style={lessonStyles.itemText}>{text}</span>
              </li>
            ))}
          </ol>
        </div>

        {/* Full-width quote block */}
        <div className="cw-fade" style={lessonStyles.quoteBlock}>
          <div style={lessonStyles.quoteInner}>
            <div style={lessonStyles.quoteMark}>"</div>
            <blockquote style={lessonStyles.quote}>
              Опыт Холодной войны остаётся ориентиром: история не повторяется, но рифмуется.
            </blockquote>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={footerStyles.footer}>
        <div style={footerStyles.top}>
          <div style={footerStyles.col}>
            <div style={footerStyles.colLabel}>УНИВЕРСИТЕТ</div>
            <div style={footerStyles.colVal}>АГУ им. В.Н. Татищева<br />Астрахань, 2026</div>
          </div>
          <div style={{ ...footerStyles.col, textAlign: "center", alignItems: "center" }}>
            <div style={footerStyles.colLabel}>АВТОРЫ ПРОЕКТА</div>
            <div style={footerStyles.team}>
              {["Жигота О.Р.", "Аксеитов Д.Р.", "Богдалова Е.Д.", "Калугина Д.В."].map(a => (
                <span key={a} style={footerStyles.teamMember}>{a}</span>
              ))}
            </div>
          </div>
          <div style={{ ...footerStyles.col, textAlign: "right", alignItems: "flex-end" }}>
            <div style={footerStyles.colLabel}>КУРАТОР</div>
            <div style={footerStyles.colVal}>Колтунова А.Н.<br /><span style={{ opacity: 0.5 }}>Ассистент кафедры истории</span></div>
          </div>
        </div>

        <div style={footerStyles.divider} />

        <div style={footerStyles.bottom}>
          <span style={footerStyles.bottomText}>ХОЛОДНАЯ ВОЙНА: ОПЫТ КОНФРОНТАЦИИ И ПУТИ ПРЕОДОЛЕНИЯ</span>
          <span style={footerStyles.bottomText}>ИСТОРИЯ × АНГЛИЙСКИЙ × IT</span>
          <span style={footerStyles.bottomText}>МЕЖДИСЦИПЛИНАРНЫЙ ПРОЕКТ — 2026</span>
        </div>
      </footer>
    </>
  );
}

const lessonStyles = {
  section: {
    background: "#DCDCD8",
    color: "#0d0d0b",
    width: "100%",
    padding: "clamp(80px, 10vw, 160px) clamp(24px, 5vw, 80px) 0",
  },
  inner: { maxWidth: 1400, margin: "0 auto" },
  sectionLabel: {
    fontSize: "clamp(9px, 0.75vw, 11px)",
    letterSpacing: "0.14em",
    fontWeight: 500,
    opacity: 0.45,
    marginBottom: 48,
    textTransform: "uppercase",
  },
  headline: {
    fontSize: "clamp(48px, 8vw, 130px)",
    fontWeight: 800,
    letterSpacing: "-0.03em",
    lineHeight: 0.9,
    margin: "0 0 clamp(60px, 7vw, 100px)",
  },
  list: {
    listStyle: "none",
    padding: 0,
    margin: "0 0 clamp(80px, 10vw, 140px)",
    display: "flex",
    flexDirection: "column",
    gap: 0,
    maxWidth: 1400,
  },
  item: {
    display: "grid",
    gridTemplateColumns: "clamp(56px, 5vw, 80px) 1fr",
    gap: "clamp(16px, 2vw, 32px)",
    padding: "clamp(20px, 2.5vw, 36px) 0",
    borderTop: "1px solid rgba(13,13,11,0.10)",
    alignItems: "baseline",
  },
  itemNum: {
    fontSize: "clamp(11px, 0.9vw, 13px)",
    fontWeight: 700,
    letterSpacing: "0.06em",
    opacity: 0.35,
  },
  itemText: {
    fontSize: "clamp(18px, 2.2vw, 34px)",
    fontWeight: 600,
    letterSpacing: "-0.02em",
    lineHeight: 1.25,
  },
  quoteBlock: {
    background: "#0d0d0b",
    color: "#DCDCD8",
    padding: "clamp(60px, 8vw, 120px) clamp(24px, 5vw, 80px)",
    marginTop: 0,
  },
  quoteInner: {
    maxWidth: 1000,
    margin: "0 auto",
    position: "relative",
  },
  quoteMark: {
    fontSize: "clamp(80px, 12vw, 180px)",
    fontWeight: 800,
    lineHeight: 0.7,
    opacity: 0.12,
    marginBottom: "-0.2em",
    display: "block",
  },
  quote: {
    fontSize: "clamp(24px, 4vw, 62px)",
    fontWeight: 600,
    letterSpacing: "-0.02em",
    lineHeight: 1.2,
    margin: 0,
    fontStyle: "normal",
  },
};

const footerStyles = {
  footer: {
    background: "#0d0d0b",
    color: "#DCDCD8",
    padding: "clamp(48px, 5vw, 80px) clamp(24px, 5vw, 80px) clamp(28px, 3vw, 48px)",
  },
  top: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr 1fr",
    gap: 24,
    marginBottom: 40,
  },
  col: {
    display: "flex",
    flexDirection: "column",
    gap: 12,
  },
  colLabel: {
    fontSize: "clamp(9px, 0.7vw, 10px)",
    letterSpacing: "0.16em",
    fontWeight: 600,
    opacity: 0.35,
    textTransform: "uppercase",
  },
  colVal: {
    fontSize: "clamp(12px, 1vw, 15px)",
    lineHeight: 1.6,
    fontWeight: 500,
  },
  team: {
    display: "flex",
    flexDirection: "column",
    gap: 4,
    alignItems: "center",
  },
  teamMember: {
    fontSize: "clamp(11px, 0.9vw, 14px)",
    fontWeight: 500,
    opacity: 0.75,
    letterSpacing: "0.02em",
  },
  divider: {
    height: 1,
    background: "rgba(220,220,216,0.10)",
    margin: "0 0 28px",
  },
  bottom: {
    display: "flex",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: 8,
  },
  bottomText: {
    fontSize: "clamp(9px, 0.7vw, 10px)",
    letterSpacing: "0.12em",
    fontWeight: 500,
    opacity: 0.28,
    textTransform: "uppercase",
  },
};

window.CWLessons = CWLessons;

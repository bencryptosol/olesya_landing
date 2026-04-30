
// BLOCK 5 — MECHANISMS: three expandable cards

const MECHANISMS = [
  {
    num: "01",
    title: "DIPLOMACY",
    short: "Direct leader summits as the main instrument of détente.",
    detail: "Geneva 1985, Reykjavík 1986 — pivotal meetings that changed the course of history. The SALT I (1972) and SALT II (1979) treaties limited strategic arms. The Partial Nuclear Test Ban Treaty (1963). The UN as a neutral negotiating space.",
  },
  {
    num: "02",
    title: "ECONOMY AND HUMANITARIAN EXCHANGE",
    short: "Cooperation that erodes ideological barriers.",
    detail: "The Helsinki Final Act of 1975 — four «baskets»: security, economy and science, humanitarian ties, monitoring of compliance. The Lacy–Zarubin Agreement of 1958 on cultural-scientific exchanges between the USA and USSR. People-to-people contact — the most resilient bridge across the ideological divide.",
  },
  {
    num: "03",
    title: "CONTROL AND TRANSPARENCY",
    short: "Verification as the currency of trust between adversaries.",
    detail: "Mutual verification systems, on-site inspections, exchange of arms data. Mechanisms to prevent incidents at sea and in the air (1972). The Moscow–Washington hotline (1963). Transparency is not weakness — it is the structural basis of stability.",
  },
];

function MechanismCard({ num, title, short, detail }) {
  const [open, setOpen] = React.useState(false);
  return (
    <div
      style={{
        ...mechStyles.card,
        background: open ? "#0d0d0b" : "#DCDCD8",
        color: open ? "#DCDCD8" : "#0d0d0b",
        cursor: "pointer",
      }}
      onClick={() => setOpen(o => !o)}
      role="button"
      tabIndex={0}
      onKeyDown={e => e.key === "Enter" && setOpen(o => !o)}
    >
      <div style={mechStyles.cardTop}>
        <span style={{ ...mechStyles.cardNum, opacity: open ? 0.35 : 0.22 }}>{num}</span>
        <span style={{ ...mechStyles.cardToggle, borderColor: open ? "rgba(220,220,216,0.3)" : "rgba(13,13,11,0.2)" }}>
          {open ? "−" : "+"}
        </span>
      </div>
      <div style={mechStyles.cardTitle}>{title}</div>
      <div style={{ ...mechStyles.cardShort, opacity: open ? 0 : 0.6 }}>{short}</div>
      <div
        style={{
          ...mechStyles.cardDetail,
          maxHeight: open ? 300 : 0,
          opacity: open ? 0.75 : 0,
        }}
      >
        {detail}
      </div>
    </div>
  );
}

function CWMechanisms() {
  const sectionRef = React.useRef(null);
  React.useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("cw-visible"); }),
      { threshold: 0.1 }
    );
    el.querySelectorAll(".cw-fade").forEach(n => obs.observe(n));
    return () => obs.disconnect();
  }, []);

  return (
    <section id="mechanisms" ref={sectionRef} style={mechStyles.section}>
      <div style={mechStyles.inner}>
        <div className="cw-fade" style={mechStyles.sectionLabel}>05 — MECHANISMS OF OVERCOMING</div>

        <h2 className="cw-fade" style={mechStyles.headline}>
          FROM CONFRONTATION<br />TO DIALOGUE
        </h2>

        <p className="cw-fade" style={mechStyles.lead}>
          Three tracks that turned confrontation into managed competition.
          <br />Click a card to expand.
        </p>

        <div className="cw-fade" style={mechStyles.cardsGrid}>
          {MECHANISMS.map(m => <MechanismCard key={m.num} {...m} />)}
        </div>
      </div>
    </section>
  );
}

const mechStyles = {
  section: {
    background: "#0d0d0b",
    color: "#DCDCD8",
    width: "100%",
    padding: "clamp(80px, 10vw, 160px) clamp(24px, 5vw, 80px)",
  },
  inner: { maxWidth: 1400, margin: "0 auto" },
  sectionLabel: {
    fontSize: "clamp(9px, 0.75vw, 11px)",
    letterSpacing: "0.14em",
    fontWeight: 500,
    opacity: 0.4,
    marginBottom: 48,
    textTransform: "uppercase",
  },
  headline: {
    fontSize: "clamp(52px, 9vw, 148px)",
    fontWeight: 800,
    letterSpacing: "-0.03em",
    lineHeight: 0.9,
    margin: "0 0 clamp(24px, 3vw, 48px)",
  },
  lead: {
    fontSize: "clamp(13px, 1.05vw, 16px)",
    lineHeight: 1.65,
    opacity: 0.45,
    marginBottom: "clamp(48px, 6vw, 96px)",
    maxWidth: 480,
  },
  cardsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "1px",
    background: "rgba(220,220,216,0.10)",
    border: "1px solid rgba(220,220,216,0.10)",
  },
  card: {
    padding: "clamp(28px, 3.5vw, 52px) clamp(24px, 2.5vw, 36px)",
    display: "flex",
    flexDirection: "column",
    gap: 12,
    transition: "background 0.4s ease, color 0.4s ease",
    userSelect: "none",
    minHeight: 200,
  },
  cardTop: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  cardNum: {
    fontSize: "clamp(11px, 0.9vw, 13px)",
    fontWeight: 700,
    letterSpacing: "0.08em",
  },
  cardToggle: {
    width: 28,
    height: 28,
    borderRadius: "50%",
    border: "1px solid",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 16,
    lineHeight: 1,
    flexShrink: 0,
    transition: "border-color 0.3s",
  },
  cardTitle: {
    fontSize: "clamp(14px, 1.3vw, 19px)",
    fontWeight: 700,
    letterSpacing: "-0.01em",
    lineHeight: 1.25,
    marginTop: 8,
  },
  cardShort: {
    fontSize: "clamp(12px, 0.9vw, 14px)",
    lineHeight: 1.6,
    transition: "opacity 0.3s",
  },
  cardDetail: {
    fontSize: "clamp(12px, 0.9vw, 14px)",
    lineHeight: 1.7,
    overflow: "hidden",
    transition: "max-height 0.5s cubic-bezier(0.16,1,0.3,1), opacity 0.4s ease",
  },
};

window.CWMechanisms = CWMechanisms;

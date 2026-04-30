
// BLOCK 4 — NUCLEAR DETERRENCE: count-up stats + MAD doctrine

function useCountUp(target, inView, duration = 1800) {
  const [val, setVal] = React.useState(0);
  React.useEffect(() => {
    if (!inView) return;
    let start = null;
    const step = (ts) => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / duration, 1);
      const ease = 1 - Math.pow(1 - p, 3);
      setVal(Math.floor(ease * target));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [inView, target, duration]);
  return val;
}

const STATS = [
  { value: 70000, suffix: "+", label: "ядерных боеголовок", sub: "на пике гонки вооружений, 1986 г." },
  { value: 13, suffix: "", label: "дней", sub: "Карибский кризис — самый близкий момент к ядерной войне" },
  { value: 2, suffix: " мин", label: "до полуночи", sub: "настройка «Часов Судного дня» на пике (1953)" },
  { value: 45, suffix: " лет", label: "противостояния", sub: "длилась эпоха биполярного конфронтации" },
];

function StatCard({ value, suffix, label, sub, inView }) {
  const display = useCountUp(value, inView);
  return (
    <div style={nucStyles.statCard}>
      <div style={nucStyles.statNumber}>
        {display.toLocaleString("ru-RU")}{suffix}
      </div>
      <div style={nucStyles.statLabel}>{label}</div>
      <div style={nucStyles.statSub}>{sub}</div>
    </div>
  );
}

function CWNuclear() {
  const [inView, setInView] = React.useState(false);
  const sectionRef = React.useRef(null);

  React.useEffect(() => {
    const obs = new IntersectionObserver(
      entries => {
        if (entries[0].isIntersecting) { setInView(true); obs.disconnect(); }
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) obs.observe(sectionRef.current);
    return () => obs.disconnect();
  }, []);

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
    <section id="nuclear" ref={sectionRef} style={nucStyles.section}>
      <div style={nucStyles.inner}>
        <div className="cw-fade" style={nucStyles.sectionLabel}>04 — ЯДЕРНОЕ СДЕРЖИВАНИЕ</div>

        <h2 className="cw-fade" style={nucStyles.headline}>
          БАЛАНС<br />НА ГРАНИ
        </h2>

        {/* Pulse line */}
        <div className="cw-fade" style={nucStyles.pulseWrap}>
          <div style={nucStyles.pulseLine} />
          <div style={nucStyles.pulseGlow} />
        </div>

        {/* Stats grid */}
        <div className="cw-fade" style={nucStyles.statsGrid}>
          {STATS.map((s, i) => (
            <StatCard key={i} {...s} inView={inView} />
          ))}
        </div>

        {/* MAD doctrine text */}
        <div className="cw-fade" style={nucStyles.doctrine}>
          <div style={nucStyles.doctrinePre}>Доктрина MAD</div>
          <p style={nucStyles.doctrineText}>
            Доктрина взаимного гарантированного уничтожения парадоксальным образом стала
            фактором сдерживания: способность ответного удара делала первый удар
            самоубийственным. Из этого парадокса родилась вся дальнейшая архитектура
            контроля над вооружениями.
          </p>
        </div>
      </div>
    </section>
  );
}

const nucStyles = {
  section: {
    background: "#DCDCD8",
    color: "#0d0d0b",
    width: "100%",
    padding: "clamp(80px, 10vw, 160px) clamp(24px, 5vw, 80px)",
    borderTop: "1px solid rgba(13,13,11,0.10)",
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
    fontSize: "clamp(60px, 11vw, 180px)",
    fontWeight: 800,
    letterSpacing: "-0.03em",
    lineHeight: 0.88,
    margin: "0 0 clamp(40px, 6vw, 80px)",
  },
  pulseWrap: {
    position: "relative",
    height: 2,
    marginBottom: "clamp(48px, 6vw, 96px)",
    overflow: "visible",
  },
  pulseLine: {
    position: "absolute",
    left: 0,
    right: 0,
    top: 0,
    height: 1,
    background: "rgba(13,13,11,0.15)",
  },
  pulseGlow: {
    position: "absolute",
    top: -1,
    left: 0,
    width: "40%",
    height: 3,
    background: "#0d0d0b",
    animation: "cwPulse 3s ease-in-out infinite",
    borderRadius: 2,
  },
  statsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "1px",
    background: "rgba(13,13,11,0.12)",
    border: "1px solid rgba(13,13,11,0.12)",
    marginBottom: "clamp(60px, 7vw, 120px)",
  },
  statCard: {
    background: "#DCDCD8",
    padding: "clamp(28px, 3.5vw, 52px) clamp(24px, 2.5vw, 36px)",
    display: "flex",
    flexDirection: "column",
    gap: 8,
    alignItems: "flex-start",
  },
  statNumber: {
    fontSize: "clamp(40px, 6vw, 96px)",
    fontWeight: 800,
    letterSpacing: "-0.03em",
    lineHeight: 1,
    fontVariantNumeric: "tabular-nums",
    whiteSpace: "nowrap",
  },
  statLabel: {
    fontSize: "clamp(13px, 1.1vw, 17px)",
    fontWeight: 700,
    letterSpacing: "-0.01em",
  },
  statSub: {
    fontSize: "clamp(11px, 0.8vw, 12px)",
    lineHeight: 1.55,
    opacity: 0.5,
    marginTop: 4,
  },
  doctrine: {
    maxWidth: 720,
    borderLeft: "2px solid rgba(13,13,11,0.18)",
    paddingLeft: "clamp(20px, 2.5vw, 40px)",
  },
  doctrinePre: {
    fontSize: "clamp(9px, 0.75vw, 11px)",
    letterSpacing: "0.14em",
    fontWeight: 600,
    opacity: 0.4,
    textTransform: "uppercase",
    marginBottom: 16,
  },
  doctrineText: {
    fontSize: "clamp(15px, 1.3vw, 20px)",
    lineHeight: 1.7,
    opacity: 0.72,
    margin: 0,
  },
};

window.CWNuclear = CWNuclear;

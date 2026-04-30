
// BLOCK 3 — HORIZONTAL STICKY TIMELINE 1948–1991

const TIMELINE_EVENTS = [
  { year: "1948–49", title: "Берлинский кризис", desc: "Блокада Западного Берлина СССР. Ответ союзников — «Берлинский воздушный мост»: поставки на самолётах C-54 в аэропорт Темпельхоф.", photo: "uploads/pasted-1777521337541-0.png" },
  { year: "1950–53", title: "Корейская война", desc: "Первый горячий конфликт двух блоков. Перемирие закрепило раздел Кореи по 38-й параллели. ~5 млн погибших.", photo: "uploads/pasted-1777521363394-0.png" },
  { year: "1962", title: "Карибский кризис", desc: "13 дней на грани ядерной войны. СССР разместил ракеты на Кубе. Завершилось взаимными уступками. Пик доктрины MAD.", photo: "uploads/pasted-1777521383933-0.png" },
  { year: "1965–75", title: "Война во Вьетнаме", desc: "Прокси-конфликт. США против северовьетнамских сил при поддержке СССР и КНР. 58 000 погибших американцев.", photo: "uploads/pasted-1777521431564-0.png" },
  { year: "1968", title: "Пражская весна", desc: "Подавление чехословацких реформ войсками Варшавского договора. «Доктрина Брежнева» об ограниченном суверенитете.", photo: "uploads/pasted-1777521732663-0.png" },
  { year: "1972", title: "ОСВ-1", desc: "Первое соглашение об ограничении стратегических вооружений. Никсон и Брежнев подписали договор в Москве.", photo: "uploads/pasted-1777521757394-0.png" },
  { year: "1975", title: "Хельсинкский акт", desc: "35 государств подписали соглашение о безопасности и гуманитарном сотрудничестве. Четыре «корзины» взаимодействия.", photo: "uploads/pasted-1777521781513-0.png" },
  { year: "1979–89", title: "Война в Афганистане", desc: "Прокси-конфликт позднего этапа. Вывод советских войск в 1989 г. ускорил внутренний кризис СССР.", photo: "uploads/pasted-1777521906588-0.png" },
  { year: "1983", title: "Программа SDI", desc: "«Звёздные войны» Рейгана — технологический и экономический прессинг на СССР. Ответная гонка вооружений.", photo: "uploads/pasted-1777522069596-0.png" },
  { year: "1985", title: "Перестройка", desc: "Реформы М. Горбачёва — гласность и перестройка. Запустили необратимый демонтаж советской системы.", photo: "uploads/pasted-1777522103106-0.png" },
  { year: "1986", title: "Саммит в Рейкьявике", desc: "Поворотная встреча Горбачёва и Рейгана. Впервые обсуждалось полное ядерное разоружение.", photo: "uploads/pasted-1777522190079-0.png" },
  { year: "1989", title: "Падение Берлинской стены", desc: "9 ноября 1989 г. — символический конец разделения Европы. Начало объединения Германии.", photo: "uploads/pasted-1777522279735-0.png" },
  { year: "1991", title: "Распад СССР", desc: "25 декабря 1991 г. Горбачёв подписал указ о сложении полномочий. Холодная война завершена.", photo: "uploads/pasted-1777522326269-0.png" },
];

function CWTimeline() {
  const [activeIdx, setActiveIdx] = React.useState(0);
  const stickyRef = React.useRef(null);
  const containerRef = React.useRef(null);

  React.useEffect(() => {
    const handleScroll = () => {
      const container = containerRef.current;
      if (!container) return;
      const rect = container.getBoundingClientRect();
      const containerH = container.offsetHeight;
      const viewH = window.innerHeight;
      // progress 0→1 across the sticky scroll zone
      const scrolled = -rect.top;
      const scrollZone = containerH - viewH;
      if (scrollZone <= 0) return;
      const progress = Math.max(0, Math.min(1, scrolled / scrollZone));
      const idx = Math.round(progress * (TIMELINE_EVENTS.length - 1));
      setActiveIdx(idx);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const event = TIMELINE_EVENTS[activeIdx];
  const hasPhoto = !!event.photo;

  return (
    <section id="timeline" ref={containerRef} style={tlStyles.outerContainer}>
      <div ref={stickyRef} style={tlStyles.sticky}>

        {/* Full-bleed background photos — crossfade between them */}
        {TIMELINE_EVENTS.map((ev, i) => ev.photo ? (
          <img
            key={ev.photo}
            src={ev.photo}
            alt=""
            aria-hidden="true"
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center",
              opacity: i === activeIdx ? 1 : 0,
              transition: "opacity 0.9s cubic-bezier(0.4,0,0.2,1)",
              zIndex: 0,
              filter: "grayscale(20%) brightness(0.45)",
            }}
          />
        ) : null)}

        {/* Dark overlay for no-photo slides */}
        <div style={{
          position: "absolute",
          inset: 0,
          background: hasPhoto
            ? "linear-gradient(to right, rgba(0,0,0,0.72) 55%, rgba(0,0,0,0.18) 100%)"
            : "#DCDCD8",
          transition: "background 0.7s ease",
          zIndex: 1,
        }} />

        {/* All text content above overlay */}
        <div style={{ position: "relative", zIndex: 2, height: "100%", display: "flex", flexDirection: "column", justifyContent: "center" }}>

          {/* Section label */}
          <div style={{ ...tlStyles.sectionLabel, color: hasPhoto ? "rgba(220,220,216,0.6)" : "rgba(13,13,11,0.45)" }}>
            03 — ХРОНОЛОГИЯ КОНФРОНТАЦИИ
          </div>

          {/* Big year display */}
          <div style={{ ...tlStyles.bigYear, color: hasPhoto ? "#DCDCD8" : "#0d0d0b" }} key={activeIdx}>
            {event.year}
          </div>

          {/* Event title + desc */}
          <div style={tlStyles.eventContent} key={"c" + activeIdx}>
            <div style={{ ...tlStyles.eventTitle, color: hasPhoto ? "#DCDCD8" : "#0d0d0b" }}>{event.title}</div>
            <div style={{ ...tlStyles.eventDesc, color: hasPhoto ? "rgba(220,220,216,0.7)" : "rgba(13,13,11,0.6)" }}>{event.desc}</div>
          </div>

          {/* Dot timeline track */}
          <div style={tlStyles.track}>
            <div style={{ ...tlStyles.trackLine, background: hasPhoto ? "rgba(220,220,216,0.25)" : "rgba(13,13,11,0.15)" }} />
            {TIMELINE_EVENTS.map((ev, i) => (
              <div key={i} style={tlStyles.dotWrap}>
                <div style={{
                  ...tlStyles.dot,
                  background: i === activeIdx ? (hasPhoto ? "#DCDCD8" : "#0d0d0b") : "transparent",
                  borderColor: i <= activeIdx
                    ? (hasPhoto ? "rgba(220,220,216,0.9)" : "#0d0d0b")
                    : (hasPhoto ? "rgba(220,220,216,0.3)" : "rgba(13,13,11,0.25)"),
                  transform: i === activeIdx ? "scale(1.5)" : "scale(1)",
                }} />
                {i === activeIdx && (
                  <div style={{ ...tlStyles.dotYear, color: hasPhoto ? "#DCDCD8" : "#0d0d0b" }}>{ev.year}</div>
                )}
              </div>
            ))}
          </div>

          {/* Progress bar */}
          <div style={{ ...tlStyles.progressBar, background: hasPhoto ? "rgba(220,220,216,0.15)" : "rgba(13,13,11,0.12)" }}>
            <div style={{ ...tlStyles.progressFill, background: hasPhoto ? "#DCDCD8" : "#0d0d0b", width: `${(activeIdx / (TIMELINE_EVENTS.length - 1)) * 100}%` }} />
          </div>
          <div style={{ ...tlStyles.progressLabel, color: hasPhoto ? "rgba(220,220,216,0.4)" : "rgba(13,13,11,0.35)" }}>
            {activeIdx + 1} / {TIMELINE_EVENTS.length}
          </div>

        </div>
      </div>
    </section>
  );
}

const tlStyles = {
  outerContainer: {
    height: `${TIMELINE_EVENTS.length * 90}vh`,
    position: "relative",
    background: "#DCDCD8",
  },
  sticky: {
    position: "sticky",
    top: 0,
    height: "100vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    padding: "clamp(24px, 5vw, 80px)",
    overflow: "hidden",
  },
  sectionLabel: {
    fontSize: "clamp(9px, 0.75vw, 11px)",
    letterSpacing: "0.14em",
    fontWeight: 500,
    textTransform: "uppercase",
    marginBottom: 24,
  },
  bigYear: {
    fontSize: "clamp(80px, 16vw, 260px)",
    fontWeight: 800,
    letterSpacing: "-0.04em",
    lineHeight: 0.85,
    color: "#0d0d0b",
    marginBottom: "0.12em",
    animation: "cwFadeSlideUp 0.45s cubic-bezier(0.16,1,0.3,1) both",
  },
  eventContent: {
    maxWidth: "clamp(300px, 44vw, 640px)",
    animation: "cwFadeSlideUp 0.5s 0.06s cubic-bezier(0.16,1,0.3,1) both",
  },
  eventTitle: {
    fontSize: "clamp(20px, 2.4vw, 38px)",
    fontWeight: 700,
    letterSpacing: "-0.02em",
    marginBottom: 14,
    color: "#0d0d0b",
  },
  eventDesc: {
    fontSize: "clamp(13px, 1.1vw, 17px)",
    lineHeight: 1.7,
    color: "#0d0d0b",
    opacity: 0.6,
    maxWidth: 520,
  },
  track: {
    position: "absolute",
    bottom: 80,
    left: "clamp(24px, 5vw, 80px)",
    right: "clamp(24px, 5vw, 80px)",
    display: "flex",
    alignItems: "center",
    gap: 0,
  },
  trackLine: {
    position: "absolute",
    left: 0,
    right: 0,
    top: "50%",
    height: 1,
    background: "rgba(13,13,11,0.15)",
    transform: "translateY(-50%)",
  },
  dotWrap: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    position: "relative",
    cursor: "default",
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: "50%",
    border: "1.5px solid",
    transition: "all 0.35s cubic-bezier(0.16,1,0.3,1)",
    position: "relative",
    zIndex: 2,
  },
  dotYear: {
    position: "absolute",
    top: 18,
    fontSize: 9,
    letterSpacing: "0.06em",
    fontWeight: 600,
    color: "#0d0d0b",
    whiteSpace: "nowrap",
    transform: "translateX(-50%)",
    left: "50%",
  },
  progressBar: {
    position: "absolute",
    bottom: 36,
    left: "clamp(24px, 5vw, 80px)",
    right: "clamp(24px, 5vw, 80px)",
    height: 1,
    background: "rgba(13,13,11,0.12)",
  },
  progressFill: {
    height: "100%",
    background: "#0d0d0b",
    transition: "width 0.4s cubic-bezier(0.16,1,0.3,1)",
  },
  progressLabel: {
    position: "absolute",
    bottom: 16,
    right: "clamp(24px, 5vw, 80px)",
    fontSize: 10,
    letterSpacing: "0.1em",
    fontWeight: 500,
    opacity: 0.35,
  },
};

window.CWTimeline = CWTimeline;

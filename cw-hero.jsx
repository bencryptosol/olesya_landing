
// HERO SECTION — floating photo gallery + oversized headline
const PHOTOS = [
  /* INSERT_IMG_1 */ "uploads/DRDEyd_WK0RlE2-dRR5XuKui4SGTmlfQUIU_ObQiwvEr9k6WEw_395zEqTvSjfTbVFhJcNXO8nII4RLLPKWfCqUEYMvyLpLQ9eTqwJjRCRgZl0QSJr9zWKpdJYrwZoqBKUcSHTpsSsSrdSLRer8stra5FjpXeqzaB3ZBHFQkgjTbS6NRNjq-896BfxEEScLs-e43a2bf3.jpg",
  /* INSERT_IMG_2 */ "uploads/kGThHadiH5DlXetYfT_bbgbnUgCyqNG_VkWdOLbdovKAeAiITcEI9pedXk2V1pD2Ty7wDaf7HZVYg7ZDGgq2GAAkvDlNljswwfUqcxanvUH-SBLL9HA7RTfE44vvSaoGjRhdsQJSIA9RpnzF9g4Zttyt57AuRhQSvNHk-5jmGyJwlQl9a4vaxyOi089FD9n3.jpg",
  /* INSERT_IMG_3 */ "uploads/photo_5_600-8315cbfe.jpg",
  /* INSERT_IMG_4 */ "uploads/President_Ronald_Reagan_and_Soviet_General_Secretary_Mikhail_Gorbachev_meet_at_Hofdi_House_during_the_Reykjavik_Summit_Iceland-e2b6a5fc.jpg",
  /* INSERT_IMG_5 */ "uploads/Richard_Nixon_and_Leonid_Brezhnev_sign_ABM_treaty_and_SALT_agreement_in_Moscow-5df591bc.jpg",
  /* INSERT_IMG_6 */ "uploads/size0-2e4cf60e.jpg",
];

function CWHero() {
  const [activeIdx, setActiveIdx] = React.useState(0);
  const [parallaxY, setParallaxY] = React.useState(0);
  const galleryRef = React.useRef(null);

  // Crossfade cycle every 4.5s
  React.useEffect(() => {
    const id = setInterval(() => {
      setActiveIdx(i => (i + 1) % PHOTOS.length);
    }, 4500);
    return () => clearInterval(id);
  }, []);

  // Parallax on scroll
  React.useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setParallaxY(y * 0.18);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="cw-hero" style={heroStyles.section}>
      {/* Top-left label */}
      <div className="cw-hero-top" style={heroStyles.topLabel}>
        <span>INTERDISCIPLINARY PROJECT</span>
        <span style={{ margin: "0 12px", opacity: 0.4 }}>—</span>
        <span>2026</span>
      </div>

      {/* Oversized headline rows */}
      <div className="cw-hero-headline" style={heroStyles.headlineWrap} aria-label="Cold War: The Experience of Confrontation">
        <div style={heroStyles.headlineRow1} className="cw-clip-reveal">COLD</div>
        <div style={heroStyles.headlineRow2} className="cw-clip-reveal" style2={{animationDelay:"0.15s"}}>WAR</div>
      </div>

      {/* Center floating gallery */}
      <div
        ref={galleryRef}
        style={{
          ...heroStyles.gallery,
          transform: `translateY(${-parallaxY}px)`,
        }}
        className="cw-hero-gallery"
        aria-hidden="true"
      >
        {PHOTOS.map((src, i) => (
          <img
            key={i}
            src={src}
            alt=""
            loading="lazy"
            style={{
              ...heroStyles.galleryImg,
              opacity: i === activeIdx ? 1 : 0,
              transform: `scale(${i === activeIdx ? 1 : 0.96})`,
              animationName: "cwFloat",
              animationDelay: `${i * 0.7}s`,
              zIndex: i === activeIdx ? 2 : 1,
            }}
          />
        ))}
        {/* Shadow beneath */}
        <div style={heroStyles.galleryShadow} />
      </div>

      {/* Bottom-left: location + description + scroll */}
      <div className="cw-hero-bottom" style={heroStyles.bottomLeft}>
        <div style={heroStyles.locationLabel}>ASTRAKHAN, ASU NAMED AFTER V.N. TATISHCHEV</div>
        <div style={heroStyles.bottomDesc}>
          A study of the nature of the 20th-century bipolar
          confrontation and a search for mechanisms to overcome
          global conflicts through the prism of the present.
        </div>

      </div>


    </section>
  );
}

const heroStyles = {
  section: {
    position: "relative",
    width: "100%",
    minHeight: "100vh",
    background: "#DCDCD8",
    overflow: "hidden",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    padding: "0",
  },
  topLabel: {
    position: "absolute",
    top: 36,
    left: 40,
    fontSize: "clamp(9px, 0.75vw, 11px)",
    letterSpacing: "0.14em",
    fontWeight: 500,
    color: "#0d0d0b",
    display: "flex",
    alignItems: "center",
    zIndex: 10,
    textTransform: "uppercase",
  },
  headlineWrap: {
    position: "absolute",
    top: "12%",
    left: "-0.04em",
    zIndex: 3,
    pointerEvents: "none",
    lineHeight: 0.88,
  },
  headlineRow1: {
    fontSize: "clamp(80px, 14vw, 220px)",
    fontWeight: 800,
    letterSpacing: "-0.03em",
    color: "#0d0d0b",
    lineHeight: 0.9,
    fontFamily: "'Inter Tight', sans-serif",
    animation: "cwReveal 1.1s cubic-bezier(0.16,1,0.3,1) both",
  },
  headlineRow2: {
    fontSize: "clamp(80px, 14vw, 220px)",
    fontWeight: 800,
    letterSpacing: "-0.03em",
    color: "#0d0d0b",
    lineHeight: 0.9,
    fontFamily: "'Inter Tight', sans-serif",
    animation: "cwReveal 1.1s 0.1s cubic-bezier(0.16,1,0.3,1) both",
  },
  subHeadlineWrap: {
    position: "absolute",
    bottom: "10%",
    left: "-0.03em",
    zIndex: 3,
    pointerEvents: "none",
  },
  subHeadline: {
    fontSize: "clamp(48px, 9vw, 150px)",
    fontWeight: 800,
    letterSpacing: "-0.03em",
    color: "#0d0d0b",
    lineHeight: 0.9,
    fontFamily: "'Inter Tight', sans-serif",
    animation: "cwReveal 1.2s 0.25s cubic-bezier(0.16,1,0.3,1) both",
  },
  gallery: {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: "clamp(360px, 42vw, 700px)",
    height: "clamp(420px, 52vw, 820px)",
    zIndex: 5,
    transition: "transform 0.05s linear",
    willChange: "transform",
  },
  galleryImg: {
    position: "absolute",
    inset: 0,
    width: "100%",
    height: "100%",
    objectFit: "cover",
    transition: "opacity 1.2s ease, transform 1.2s ease",
    animationDuration: "6s",
    animationTimingFunction: "ease-in-out",
    animationIterationCount: "infinite",
    animationDirection: "alternate",
    filter: "grayscale(18%)",
  },
  galleryShadow: {
    position: "absolute",
    bottom: "-40px",
    left: "10%",
    width: "80%",
    height: "60px",
    background: "radial-gradient(ellipse at center, rgba(0,0,0,0.28) 0%, transparent 70%)",
    filter: "blur(12px)",
    zIndex: 1,
    animation: "cwFloatShadow 6s ease-in-out infinite alternate",
  },
  bottomLeft: {
    position: "absolute",
    bottom: 36,
    left: 40,
    zIndex: 10,
    display: "flex",
    flexDirection: "column",
    gap: 8,
  },
  locationLabel: {
    fontSize: "clamp(9px, 0.75vw, 11px)",
    letterSpacing: "0.12em",
    fontWeight: 500,
    color: "#0d0d0b",
    textTransform: "uppercase",
  },
  scrollHint: {
    fontSize: "clamp(9px, 0.75vw, 11px)",
    letterSpacing: "0.12em",
    fontWeight: 500,
    color: "#0d0d0b",
    textDecoration: "none",
    textTransform: "uppercase",
    opacity: 0.55,
    transition: "opacity 0.2s",
  },
  bottomDesc: {
    fontSize: "clamp(11px, 0.85vw, 13px)",
    lineHeight: 1.65,
    color: "#0d0d0b",
    opacity: 0.6,
    maxWidth: "clamp(200px, 22vw, 300px)",
  },
};

window.CWHero = CWHero;

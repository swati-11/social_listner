"use client";

export default function Home() {
  const caseStudies = [
    {
      title: "From Chaos to Clarity",
      eyebrow: "Android Auto · Google",
      methods: "Factor Analysis · MaxDiff/TURF · Co-design · Simulator Testing",
      description:
        "Designed a 4-phase research program that defined 'premiumness' as a measurable construct and shaped the biggest Android Auto rehaul in product history.",
      href: "/work/android-auto",
      bandColor: "#B85C38",
      tags: ["Factor Analysis", "MaxDiff", "Co-design"],
    },
    {
      title: "When the Phone Becomes the Key",
      eyebrow: "Digital Car Keys · Google",
      methods: "Diary Study · Expert Interviews · Concept Testing",
      description:
        "Cross-industry research across Apple, Samsung, and automotive OEMs that pivoted product architecture before a single line of code was written.",
      href: "/work/digital-car-keys",
      bandColor: "#6B7C5C",
      tags: ["Diary Study", "Expert Interviews", "Concept Testing"],
    },
    {
      title: "Finding Your Way in a New City",
      eyebrow: "Sound Transit · Civic",
      methods: "Eye-tracking · Intercept Interviews · Wayfinding Audit",
      description:
        "Eye-tracking research in live transit environments that redesigned wayfinding signage for Seattle's system ahead of FIFA World Cup 2026.",
      href: "/work/sound-transit",
      bandColor: "#4A6B8A",
      tags: ["Eye-tracking", "Intercept Interviews", "Wayfinding"],
    },
    {
      title: "The Algorithm Doesn't Know You Yet",
      eyebrow: "LinkedIn · Concept (labeled)",
      methods: "Jobs-to-be-Done · Concept Testing · Behavioral Analysis",
      description:
        "A self-initiated deep dive into LinkedIn's job recommendation algorithm that surfaced why qualified candidates systematically disengage.",
      href: "/work/linkedin",
      bandColor: "#9B8A5C",
      tags: ["JTBD", "Concept Testing", "Behavioral Analysis"],
    },
  ];

  const methodCategories = [
    {
      title: "Quantitative",
      description:
        "Survey design, MaxDiff, conjoint analysis, factor analysis, TURF, statistical significance testing",
    },
    {
      title: "Qualitative",
      description:
        "In-depth interviews, diary studies, co-design, contextual inquiry, expert interviews",
    },
    {
      title: "Specialized",
      description:
        "Eye-tracking, simulator testing, behavioral data analysis, cross-functional facilitation",
    },
  ];

  return (
    <>
      {/* Hero */}
      <section
        style={{
          minHeight: "100vh",
          backgroundColor: "var(--cream)",
          display: "flex",
          alignItems: "center",
          paddingTop: "80px",
        }}
      >
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            padding: "5rem 2rem",
            display: "grid",
            gridTemplateColumns: "3fr 2fr",
            gap: "5rem",
            alignItems: "center",
            width: "100%",
          }}
          className="hero-grid"
        >
          {/* Left */}
          <div>
            <p className="eyebrow" style={{ marginBottom: "1.5rem" }}>
              UX Research
            </p>
            <h1
              style={{
                fontSize: "clamp(2.5rem, 5vw, 3.75rem)",
                fontWeight: "400",
                color: "var(--dark-brown)",
                marginBottom: "1.75rem",
                lineHeight: "1.1",
              }}
            >
              Research that earns its seat at the table.
            </h1>
            <p
              style={{
                fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif",
                fontSize: "1.1rem",
                color: "var(--text-secondary)",
                lineHeight: "1.75",
                maxWidth: "520px",
                marginBottom: "2.5rem",
              }}
            >
              I&apos;m Swati Naama, a UX Research Lead at Google. I design research programs — not
              just studies — that eliminate guesswork from high-stakes product decisions.
            </p>
            <div style={{ display: "flex", gap: "1.25rem", flexWrap: "wrap", alignItems: "center" }}>
              <a
                href="#work"
                style={{
                  display: "inline-block",
                  backgroundColor: "var(--accent)",
                  color: "white",
                  padding: "0.85rem 2rem",
                  fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif",
                  fontSize: "0.9rem",
                  fontWeight: "500",
                  letterSpacing: "0.02em",
                  transition: "background 0.2s, transform 0.2s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = "#9A4A2C";
                  e.currentTarget.style.transform = "translateY(-1px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "var(--accent)";
                  e.currentTarget.style.transform = "none";
                }}
              >
                See my work →
              </a>
              <a
                href="/about"
                style={{
                  fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif",
                  fontSize: "0.9rem",
                  fontWeight: "500",
                  color: "var(--text-secondary)",
                  borderBottom: "1px solid var(--taupe)",
                  paddingBottom: "2px",
                  transition: "color 0.2s, border-color 0.2s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = "var(--accent)";
                  e.currentTarget.style.borderColor = "var(--accent)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = "var(--text-secondary)";
                  e.currentTarget.style.borderColor = "var(--taupe)";
                }}
              >
                About me
              </a>
            </div>
          </div>

          {/* Right: decorative quote */}
          <div
            style={{
              position: "relative",
              padding: "2.5rem",
              background: "linear-gradient(135deg, #F0E8DC 0%, #E8D8C4 100%)",
              borderLeft: "4px solid var(--accent)",
            }}
          >
            <div
              style={{
                position: "absolute",
                top: "1.5rem",
                right: "1.5rem",
                fontSize: "5rem",
                lineHeight: "1",
                color: "var(--accent)",
                opacity: 0.15,
                fontFamily: "Georgia, serif",
                pointerEvents: "none",
                userSelect: "none",
              }}
            >
              &ldquo;
            </div>
            <p
              style={{
                fontFamily: "Georgia, 'Times New Roman', serif",
                fontSize: "1.25rem",
                fontStyle: "italic",
                color: "var(--dark-brown)",
                lineHeight: "1.65",
                position: "relative",
                zIndex: 1,
              }}
            >
              The question isn&apos;t whether to invest in premiumness. It&apos;s whether you can
              measure it.
            </p>
            <p
              style={{
                marginTop: "1.25rem",
                fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif",
                fontSize: "0.75rem",
                fontWeight: "600",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "var(--accent)",
              }}
            >
              Android Auto · 2023
            </p>
          </div>
        </div>
      </section>

      {/* Case studies */}
      <section
        id="work"
        style={{ backgroundColor: "var(--cream)", padding: "6rem 2rem" }}
      >
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div style={{ marginBottom: "4rem" }}>
            <p className="eyebrow" style={{ marginBottom: "0.75rem" }}>
              Selected Work
            </p>
            <h2
              style={{
                fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)",
                fontWeight: "400",
                color: "var(--dark-brown)",
                marginBottom: "1rem",
              }}
            >
              Four projects. Four methods. One through-line.
            </h2>
            <p
              style={{
                fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif",
                fontSize: "1rem",
                color: "var(--text-muted)",
                maxWidth: "540px",
              }}
            >
              Every study here changed something — a product direction, a resource decision, a
              team&apos;s way of thinking.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, 1fr)",
              gap: "1.5rem",
            }}
            className="work-grid"
          >
            {caseStudies.map((cs) => (
              <a
                key={cs.href}
                href={cs.href}
                style={{
                  display: "block",
                  backgroundColor: "var(--warm-white)",
                  border: "1px solid var(--sand)",
                  overflow: "hidden",
                  transition: "transform 0.2s ease, box-shadow 0.2s ease",
                  textDecoration: "none",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-4px)";
                  e.currentTarget.style.boxShadow = "0 12px 40px rgba(61,43,31,0.12)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "none";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                {/* Color band */}
                <div
                  style={{
                    height: "6px",
                    backgroundColor: cs.bandColor,
                  }}
                />
                <div style={{ padding: "1.75rem" }}>
                  <p className="eyebrow" style={{ marginBottom: "0.5rem" }}>
                    {cs.eyebrow}
                  </p>
                  <p
                    style={{
                      fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif",
                      fontSize: "0.72rem",
                      color: "var(--text-muted)",
                      letterSpacing: "0.04em",
                      marginBottom: "0.75rem",
                    }}
                  >
                    {cs.methods}
                  </p>
                  <h3
                    style={{
                      fontSize: "1.3rem",
                      fontWeight: "400",
                      color: "var(--dark-brown)",
                      marginBottom: "0.75rem",
                    }}
                  >
                    {cs.title}
                  </h3>
                  <p
                    style={{
                      fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif",
                      fontSize: "0.9rem",
                      color: "var(--text-secondary)",
                      lineHeight: "1.65",
                      marginBottom: "1.5rem",
                    }}
                  >
                    {cs.description}
                  </p>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "flex-end",
                    }}
                  >
                    <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
                      {cs.tags.map((tag) => (
                        <span
                          key={tag}
                          style={{
                            fontFamily:
                              "-apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif",
                            fontSize: "0.68rem",
                            fontWeight: "600",
                            letterSpacing: "0.06em",
                            textTransform: "uppercase",
                            color: "var(--text-muted)",
                            backgroundColor: "var(--sand)",
                            padding: "0.2rem 0.6rem",
                          }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <span
                      style={{
                        fontFamily:
                          "-apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif",
                        fontSize: "0.85rem",
                        color: "var(--accent)",
                        fontWeight: "500",
                        whiteSpace: "nowrap",
                        marginLeft: "1rem",
                      }}
                    >
                      Read case study →
                    </span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section
        style={{
          backgroundColor: "var(--warm-white)",
          padding: "7rem 2rem",
          borderTop: "1px solid var(--sand)",
          borderBottom: "1px solid var(--sand)",
        }}
      >
        <div
          style={{
            maxWidth: "680px",
            margin: "0 auto",
            textAlign: "center",
          }}
        >
          <p
            style={{
              fontSize: "clamp(1.25rem, 2.5vw, 1.7rem)",
              fontStyle: "italic",
              fontWeight: "400",
              color: "var(--dark-brown)",
              lineHeight: "1.55",
              marginBottom: "1.75rem",
            }}
          >
            &ldquo;Swati doesn&apos;t just deliver research — she architects the questions that make
            the research worth doing.&rdquo;
          </p>
          <p
            style={{
              fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif",
              fontSize: "0.85rem",
              fontWeight: "500",
              letterSpacing: "0.06em",
              color: "var(--text-muted)",
            }}
          >
            — Senior PM, Android Auto
          </p>
        </div>
      </section>

      {/* Methods */}
      <section style={{ backgroundColor: "var(--cream)", padding: "7rem 2rem" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div style={{ marginBottom: "4rem" }}>
            <p className="eyebrow" style={{ marginBottom: "0.75rem" }}>
              Methods &amp; Craft
            </p>
            <h2
              style={{
                fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)",
                fontWeight: "400",
                color: "var(--dark-brown)",
              }}
            >
              I choose methods the way a surgeon chooses instruments.
            </h2>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: "2rem",
            }}
            className="methods-grid"
          >
            {methodCategories.map((cat) => (
              <div
                key={cat.title}
                style={{
                  padding: "2rem",
                  backgroundColor: "var(--warm-white)",
                  borderTop: "3px solid var(--accent)",
                }}
              >
                <h3
                  style={{
                    fontSize: "1.1rem",
                    fontWeight: "400",
                    color: "var(--dark-brown)",
                    marginBottom: "1rem",
                  }}
                >
                  {cat.title}
                </h3>
                <p
                  style={{
                    fontFamily:
                      "-apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif",
                    fontSize: "0.9rem",
                    color: "var(--text-secondary)",
                    lineHeight: "1.7",
                  }}
                >
                  {cat.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 768px) {
          .hero-grid { grid-template-columns: 1fr !important; gap: 3rem !important; }
          .work-grid { grid-template-columns: 1fr !important; }
          .methods-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </>
  );
}

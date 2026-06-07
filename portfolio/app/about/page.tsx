"use client";

export default function AboutPage() {
  const beliefs = [
    "Research has a point of view.",
    "Mixed methods aren't a compromise — they're how you triangulate the truth.",
    "The best insight is the one that gets acted on.",
    "Friction in the research process usually means friction in the product thinking.",
  ];

  const quantMethods = [
    "Survey design",
    "MaxDiff scaling",
    "Conjoint analysis",
    "Factor analysis",
    "TURF analysis",
    "Statistical significance testing",
  ];

  const qualMethods = [
    "In-depth interviews",
    "Diary studies",
    "Co-design sessions",
    "Contextual inquiry",
    "Expert interviews",
  ];

  const specializedMethods = [
    "Eye-tracking (field & lab)",
    "Simulator testing",
    "Behavioral data analysis",
    "Cross-functional facilitation",
    "Wayfinding audits",
  ];

  return (
    <>
      {/* Hero */}
      <section
        style={{
          backgroundColor: "var(--cream)",
          paddingTop: "10rem",
          paddingBottom: "6rem",
          paddingLeft: "2rem",
          paddingRight: "2rem",
          borderBottom: "1px solid var(--sand)",
        }}
      >
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <p className="eyebrow" style={{ marginBottom: "1rem" }}>About</p>
          <h1
            style={{
              fontSize: "clamp(2rem, 4vw, 3.25rem)",
              fontWeight: "400",
              color: "var(--dark-brown)",
              maxWidth: "700px",
            }}
          >
            I think in systems. I work in questions.
          </h1>
        </div>
      </section>

      {/* Main content */}
      <section style={{ backgroundColor: "var(--cream)", padding: "5rem 2rem" }}>
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "3fr 2fr",
            gap: "6rem",
            alignItems: "start",
          }}
          className="about-grid"
        >
          {/* Left: Bio */}
          <div>
            <div style={{ marginBottom: "3rem" }}>
              {[
                "I'm Swati Naama, a UX Research Lead currently at Google, where I lead research for Android Auto — a product that lives in 100 million vehicles across 58 countries.",
                "My background is in cognitive psychology and HCI, which means I think carefully about how people form mental models, make decisions under uncertainty, and build (or break) trust with technology.",
                "I design research programs, not just studies. The difference is that a study answers a question. A program changes what questions the team thinks to ask.",
              ].map((para, i) => (
                <p
                  key={i}
                  style={{
                    fontFamily:
                      "-apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif",
                    fontSize: "1.05rem",
                    color: "var(--text-secondary)",
                    lineHeight: "1.8",
                    marginBottom: "1.5rem",
                  }}
                >
                  {para}
                </p>
              ))}
            </div>

            {/* What I believe */}
            <div>
              <p
                style={{
                  fontFamily:
                    "-apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif",
                  fontSize: "0.7rem",
                  fontWeight: "600",
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  color: "var(--accent)",
                  marginBottom: "1.25rem",
                }}
              >
                What I believe
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
                {beliefs.map((belief, i) => (
                  <div
                    key={i}
                    style={{
                      display: "flex",
                      gap: "1rem",
                      alignItems: "flex-start",
                    }}
                  >
                    <span
                      style={{
                        color: "var(--accent)",
                        fontSize: "1rem",
                        lineHeight: "1.6",
                        flexShrink: 0,
                      }}
                    >
                      ·
                    </span>
                    <p
                      style={{
                        fontFamily: "Georgia, 'Times New Roman', serif",
                        fontSize: "1rem",
                        fontStyle: "italic",
                        color: "var(--dark-brown)",
                        lineHeight: "1.6",
                      }}
                    >
                      {belief}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Sidebar */}
          <div style={{ display: "flex", flexDirection: "column", gap: "2.5rem" }}>
            {/* Currently */}
            <div
              style={{
                backgroundColor: "var(--warm-white)",
                border: "1px solid var(--sand)",
                padding: "1.75rem",
              }}
            >
              <p
                style={{
                  fontFamily:
                    "-apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif",
                  fontSize: "0.7rem",
                  fontWeight: "600",
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  color: "var(--text-muted)",
                  marginBottom: "0.75rem",
                }}
              >
                Currently
              </p>
              <p
                style={{
                  fontFamily: "Georgia, 'Times New Roman', serif",
                  fontSize: "1rem",
                  color: "var(--dark-brown)",
                  marginBottom: "0.35rem",
                }}
              >
                UX Research Lead · Google
              </p>
              <p
                style={{
                  fontFamily:
                    "-apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif",
                  fontSize: "0.85rem",
                  color: "var(--text-muted)",
                  lineHeight: "1.6",
                }}
              >
                Leading research for Android Auto — focused on AI feature prioritization, new design
                language, and in-vehicle interaction research.
              </p>
            </div>

            {/* Previously */}
            <div>
              <p
                style={{
                  fontFamily:
                    "-apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif",
                  fontSize: "0.7rem",
                  fontWeight: "600",
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  color: "var(--text-muted)",
                  marginBottom: "1rem",
                }}
              >
                Previously
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.65rem" }}>
                {[
                  "UX Research at [Prior Company]",
                  "Graduate research, [University]",
                ].map((item) => (
                  <p
                    key={item}
                    style={{
                      fontFamily:
                        "-apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif",
                      fontSize: "0.9rem",
                      color: "var(--text-secondary)",
                    }}
                  >
                    {item}
                  </p>
                ))}
              </div>
            </div>

            {/* Education */}
            <div>
              <p
                style={{
                  fontFamily:
                    "-apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif",
                  fontSize: "0.7rem",
                  fontWeight: "600",
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  color: "var(--text-muted)",
                  marginBottom: "0.75rem",
                }}
              >
                Education
              </p>
              <p
                style={{
                  fontFamily:
                    "-apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif",
                  fontSize: "0.9rem",
                  color: "var(--text-secondary)",
                }}
              >
                [Degree], [University]
                <br />
                Cognitive Psychology / HCI
              </p>
            </div>

            {/* Methods */}
            <div>
              <p
                style={{
                  fontFamily:
                    "-apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif",
                  fontSize: "0.7rem",
                  fontWeight: "600",
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  color: "var(--text-muted)",
                  marginBottom: "1rem",
                }}
              >
                Methods
              </p>
              {[
                { label: "Quantitative", items: quantMethods },
                { label: "Qualitative", items: qualMethods },
                { label: "Specialized", items: specializedMethods },
              ].map((group) => (
                <div key={group.label} style={{ marginBottom: "1.25rem" }}>
                  <p
                    style={{
                      fontFamily:
                        "-apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif",
                      fontSize: "0.75rem",
                      fontWeight: "600",
                      color: "var(--accent)",
                      marginBottom: "0.4rem",
                    }}
                  >
                    {group.label}
                  </p>
                  {group.items.map((item) => (
                    <p
                      key={item}
                      style={{
                        fontFamily:
                          "-apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif",
                        fontSize: "0.85rem",
                        color: "var(--text-secondary)",
                        lineHeight: "1.75",
                      }}
                    >
                      {item}
                    </p>
                  ))}
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              <a
                href="/resume.pdf"
                style={{
                  display: "block",
                  textAlign: "center",
                  backgroundColor: "var(--accent)",
                  color: "white",
                  padding: "0.85rem 1.5rem",
                  fontFamily:
                    "-apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif",
                  fontSize: "0.85rem",
                  fontWeight: "500",
                  letterSpacing: "0.02em",
                  transition: "background 0.2s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#9A4A2C")}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "var(--accent)")}
              >
                Download Resume
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "block",
                  textAlign: "center",
                  border: "1px solid var(--taupe)",
                  color: "var(--text-secondary)",
                  padding: "0.85rem 1.5rem",
                  fontFamily:
                    "-apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif",
                  fontSize: "0.85rem",
                  fontWeight: "500",
                  transition: "border-color 0.2s, color 0.2s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "var(--accent)";
                  e.currentTarget.style.color = "var(--accent)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "var(--taupe)";
                  e.currentTarget.style.color = "var(--text-secondary)";
                }}
              >
                Connect on LinkedIn ↗
              </a>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 768px) {
          .about-grid { grid-template-columns: 1fr !important; gap: 3rem !important; }
        }
      `}</style>
    </>
  );
}

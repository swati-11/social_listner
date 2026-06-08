"use client";

import { useEffect, useState } from "react";
import CaseStudyNav from "@/components/CaseStudyNav";

export default function SoundTransitPage() {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(total > 0 ? (window.scrollY / total) * 100 : 0);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const sectionStyle = { maxWidth: "680px", margin: "0 auto" };

  const bodyText = {
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif",
    fontSize: "1.05rem",
    color: "var(--text-secondary)",
    lineHeight: "1.85",
    marginBottom: "1.25rem",
  } as React.CSSProperties;

  const h2Style = {
    fontSize: "1.6rem",
    fontWeight: "400",
    color: "var(--dark-brown)",
    marginBottom: "1.25rem",
    marginTop: "0",
  } as React.CSSProperties;

  return (
    <>
      {/* Progress bar */}
      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          height: "3px",
          backgroundColor: "#4A6B8A",
          width: `${scrollProgress}%`,
          zIndex: 200,
          transition: "width 0.1s linear",
        }}
      />

      {/* Hero */}
      <section
        style={{
          backgroundColor: "#2C3E50",
          color: "white",
          paddingTop: "9rem",
          paddingBottom: "5rem",
          paddingLeft: "2rem",
          paddingRight: "2rem",
        }}
      >
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <p
            style={{
              fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif",
              fontSize: "0.7rem",
              fontWeight: "600",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#7BAFD4",
              marginBottom: "1.5rem",
            }}
          >
            Sound Transit · Civic Research
          </p>
          <h1
            style={{
              fontSize: "clamp(1.75rem, 4vw, 3rem)",
              fontWeight: "400",
              color: "white",
              maxWidth: "800px",
              lineHeight: "1.2",
              marginBottom: "3rem",
            }}
          >
            Finding Your Way in a New City
          </h1>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: "2rem",
              borderTop: "1px solid rgba(255,255,255,0.15)",
              paddingTop: "2rem",
            }}
            className="meta-grid"
          >
            {[
              { label: "Role", value: "Lead Researcher" },
              { label: "Timeline", value: "6 months" },
              { label: "Scope", value: "18 eye-tracking + 34 intercepts" },
              { label: "Methods", value: "Eye-tracking · Intercept Interviews · Wayfinding Audit" },
            ].map((item) => (
              <div key={item.label}>
                <p
                  style={{
                    fontFamily:
                      "-apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif",
                    fontSize: "0.68rem",
                    fontWeight: "600",
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    color: "rgba(255,255,255,0.45)",
                    marginBottom: "0.35rem",
                  }}
                >
                  {item.label}
                </p>
                <p
                  style={{
                    fontFamily:
                      "-apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif",
                    fontSize: "0.9rem",
                    color: "rgba(255,255,255,0.85)",
                  }}
                >
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Body */}
      <article style={{ backgroundColor: "var(--cream)", padding: "5rem 2rem" }}>
        {/* Stakes */}
        <div
          style={{
            ...sectionStyle,
            backgroundColor: "#EBF3F8",
            border: "1px solid #C4D9E8",
            borderLeft: "4px solid #4A6B8A",
            padding: "2rem 2.25rem",
            marginBottom: "4rem",
          }}
        >
          <p
            style={{
              fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif",
              fontSize: "0.7rem",
              fontWeight: "600",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "#4A6B8A",
              marginBottom: "0.75rem",
            }}
          >
            The Stakes
          </p>
          <p
            style={{
              fontFamily: "Georgia, 'Times New Roman', serif",
              fontSize: "1.05rem",
              fontStyle: "italic",
              color: "var(--dark-brown)",
              lineHeight: "1.75",
            }}
          >
            FIFA World Cup 2026 will bring hundreds of thousands of international visitors to
            Seattle. Many will use Sound Transit&apos;s light rail system. Most won&apos;t speak
            English. The current wayfinding system assumes they can read. The question was: can they
            navigate without help?
          </p>
        </div>

        {/* Brief */}
        <div style={{ ...sectionStyle, marginBottom: "4rem" }}>
          <p className="eyebrow" style={{ marginBottom: "0.5rem" }}>01 · The Brief</p>
          <h2 style={h2Style}>Design for a rider who arrives speaking none of your languages.</h2>
          <p style={bodyText}>
            Sound Transit&apos;s wayfinding system — the signage, icons, line maps, and transfer
            indicators across its light rail network — had evolved organically over decades. For
            regular commuters, it was navigable. For first-time international visitors arriving at
            Sea-Tac Airport and trying to reach downtown or match venues in an unfamiliar city, it
            was a different experience entirely.
          </p>
          <p style={bodyText}>
            The specific research question: Where does the current signage system break down for
            non-English-speaking, first-time riders — and what redesign interventions would have the
            highest impact?
          </p>
        </div>

        {/* Eye-tracking */}
        <div style={{ ...sectionStyle, marginBottom: "4rem" }}>
          <p className="eyebrow" style={{ marginBottom: "0.5rem" }}>02 · Eye-tracking Study</p>
          <h2 style={h2Style}>They looked at color first. Color alone wasn&apos;t enough.</h2>
          <p style={bodyText}>
            I designed and ran a field eye-tracking study with 18 participants — a deliberate mix of
            native English speakers, Spanish speakers, Mandarin speakers, and Arabic speakers. Each
            participant navigated a pre-defined route through the system, traveling from Sea-Tac
            Airport to a transfer station and then to a final destination. All wore mobile eye-tracking
            glasses; I followed unobtrusively, noting where they paused, pointed, or asked for help.
          </p>
          <p style={bodyText}>
            The gaze data revealed a consistent pattern: riders fixated on color before text — and
            processed color much faster than any other visual element. This was true across all
            language groups. The line color system was the first cognitive anchor.
          </p>
          <p style={bodyText}>
            But at transfer stations — where two or more lines intersected — color alone was
            insufficient. The problem: the current signage used text labels to disambiguate between
            platforms heading in different directions. Without reading comprehension, riders
            couldn&apos;t determine which platform was correct. Gaze data showed participants
            repeatedly looking at the correct sign, then looking away, then returning — a pattern
            consistent with &apos;I can see this, but I don&apos;t know what it means.&apos;
          </p>
          <p
            style={{
              fontFamily: "Georgia, serif",
              fontSize: "1.05rem",
              fontStyle: "italic",
              color: "var(--dark-brown)",
              borderLeft: "3px solid #4A6B8A",
              paddingLeft: "1.25rem",
              marginTop: "1.5rem",
            }}
          >
            The signage assumed literacy in English — not visual logic. Those are two very different
            design assumptions.
          </p>
        </div>

        {/* Intercept interviews */}
        <div style={{ ...sectionStyle, marginBottom: "4rem" }}>
          <p className="eyebrow" style={{ marginBottom: "0.5rem" }}>03 · Intercept Interviews</p>
          <h2 style={h2Style}>Three stations accounted for most of the confusion.</h2>
          <p style={bodyText}>
            Post-journey intercept interviews with 34 riders (recruited at platform exits and
            transferred to a brief structured conversation with translation assistance where needed)
            confirmed and expanded the eye-tracking findings.
          </p>
          <p style={bodyText}>
            Reported confusion clustered tightly around 3 stations: International District/Chinatown
            (a major transfer hub), Westlake (downtown surface-level entry), and Stadium Station
            (event-day crowding compounded wayfinding problems). At each, a specific signage
            failure created the confusion — not a general legibility issue, but a specific missing
            or misleading element.
          </p>
          <p style={bodyText}>
            One finding that surprised me: riders who asked other riders for help reported
            significantly higher satisfaction with their journey — even when the rider they asked
            was wrong. The social act of asking reduced anxiety more than the information itself.
            This has design implications: passive wayfinding solutions (better signs) may be
            insufficient without ambient affordances for social navigation assistance.
          </p>
        </div>

        {/* Wayfinding audit */}
        <div style={{ ...sectionStyle, marginBottom: "4rem" }}>
          <p className="eyebrow" style={{ marginBottom: "0.5rem" }}>04 · Wayfinding Audit</p>
          <h2 style={h2Style}>Cross-referenced against international accessibility standards.</h2>
          <p style={bodyText}>
            I conducted a systematic wayfinding audit of the three highest-confusion stations,
            cross-referencing observed failure points against international transit accessibility
            standards — specifically the ISO 3864 safety sign standards and Transport for London&apos;s
            internationally-regarded wayfinding guidelines.
          </p>
          <p style={bodyText}>
            Key gaps identified: directional icons at transfer points lacked universal
            pictographic consistency (they mixed text-dependent and icon-only formats without a
            clear logic); platform number identifiers were placed below eye level on crowded
            platforms; and the &apos;direction of travel&apos; indicator (northbound / southbound)
            had no geographic anchor available at platform level.
          </p>
        </div>

        {/* Outcomes */}
        <div style={{ ...sectionStyle, marginBottom: "4rem" }}>
          <p className="eyebrow" style={{ marginBottom: "0.5rem" }}>Outcomes</p>
          <h2 style={h2Style}>Redesign brief delivered. Two prototypes already in testing.</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            {[
              "A detailed redesign brief was delivered to Sound Transit's wayfinding team specifying 12 targeted interventions — prioritized by impact-to-cost ratio and indexed against the 3 highest-confusion stations.",
              "Two redesigns — the transfer platform directional system and the endpoint destination indicator — were prototyped and are currently in user testing with the next round of field participants.",
              "The research methodology (mobile eye-tracking + intercept) has been adopted as the standard evaluation approach for subsequent wayfinding audits ahead of FIFA 2026.",
            ].map((outcome, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  gap: "1.25rem",
                  alignItems: "flex-start",
                  padding: "1.25rem",
                  backgroundColor: "var(--warm-white)",
                  border: "1px solid var(--sand)",
                }}
              >
                <span
                  style={{
                    fontFamily: "Georgia, serif",
                    fontSize: "1.2rem",
                    color: "#4A6B8A",
                    flexShrink: 0,
                    lineHeight: "1.6",
                  }}
                >
                  {i + 1}.
                </span>
                <p
                  style={{
                    fontFamily:
                      "-apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif",
                    fontSize: "0.95rem",
                    color: "var(--text-secondary)",
                    lineHeight: "1.7",
                  }}
                >
                  {outcome}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div style={sectionStyle}>
          <CaseStudyNav
            prevHref="/work/digital-car-keys"
            prevLabel="When the Phone Becomes the Key"
            nextHref="/work/linkedin"
            nextLabel="The Algorithm Doesn't Know You Yet"
          />
        </div>
      </article>

      <style>{`
        @media (max-width: 768px) {
          .meta-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
      `}</style>
    </>
  );
}

"use client";

import { useEffect, useState } from "react";
import CaseStudyNav from "@/components/CaseStudyNav";

export default function LinkedInPage() {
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
          backgroundColor: "#9B8A5C",
          width: `${scrollProgress}%`,
          zIndex: 200,
          transition: "width 0.1s linear",
        }}
      />

      {/* Disclosure banner */}
      <div
        style={{
          backgroundColor: "#FBF6EC",
          borderBottom: "1px solid #E8D9B8",
          padding: "1rem 2rem",
          marginTop: "64px",
        }}
      >
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <p
            style={{
              fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif",
              fontSize: "0.85rem",
              color: "#6B5A38",
              lineHeight: "1.6",
            }}
          >
            <strong>Note:</strong> This is a self-initiated research project. No LinkedIn data was
            used. All participant recruiting and analysis was conducted independently. This project
            is labeled as a concept study.
          </p>
        </div>
      </div>

      {/* Hero */}
      <section
        style={{
          backgroundColor: "#4A3D20",
          color: "white",
          paddingTop: "5rem",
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
              color: "#C9B47A",
              marginBottom: "1.5rem",
            }}
          >
            Self-Initiated Concept Project · Not affiliated with LinkedIn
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
            The Algorithm Doesn&apos;t Know You Yet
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
              { label: "Type", value: "Self-initiated concept study" },
              { label: "Timeline", value: "3 months" },
              { label: "Participants", value: "15 JTBD interviews" },
              { label: "Methods", value: "JTBD · Concept Testing · Behavioral Analysis" },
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
        {/* Why I did it */}
        <div style={{ ...sectionStyle, marginBottom: "4rem" }}>
          <p className="eyebrow" style={{ marginBottom: "0.5rem" }}>01 · Why I Did This</p>
          <h2 style={h2Style}>I noticed a pattern. Then I heard it from everyone.</h2>
          <p style={bodyText}>
            Over several months, I kept having the same conversation — with colleagues, peers, and
            people I&apos;d meet at industry events who were in a job search. The LinkedIn job
            recommendations were plausible. They weren&apos;t obviously wrong. But they were
            consistently, specifically wrong in the same way: they surfaced roles that matched
            keywords and title patterns, but missed something essential about what the person was
            actually trying to do next.
          </p>
          <p style={bodyText}>
            I&apos;m a researcher. When I notice a pattern that strong, I want to study it. I
            designed an independent research program to understand the gap — not to critique
            LinkedIn&apos;s engineering, but to understand what was happening on the user side that
            the algorithm couldn&apos;t see.
          </p>
        </div>

        {/* JTBD */}
        <div style={{ ...sectionStyle, marginBottom: "4rem" }}>
          <p className="eyebrow" style={{ marginBottom: "0.5rem" }}>02 · JTBD Interviews</p>
          <h2 style={h2Style}>People use job recommendations to calibrate, not just to apply.</h2>
          <p style={bodyText}>
            I conducted 15 Jobs-to-be-Done interviews with job seekers — a mix of actively searching
            (n=9) and passively open (n=6). Participants ranged from early-career to senior
            individual contributors and managers.
          </p>
          <p style={bodyText}>
            The central finding: people use job recommendation feeds for more than finding jobs to
            apply to. A significant secondary job — often the primary job for passive searchers —
            was market calibration. &apos;Am I being paid competitively? What are peers in adjacent
            roles doing? Am I growing in the direction the market values?&apos;
          </p>
          <p style={bodyText}>
            The algorithm optimizes for apply rate. But that misses the calibration job entirely.
            Worse: recommendations that are relevant to a job-seeking job (click and apply) can be
            deeply irrelevant to the calibration job (understand the market)— and vice versa.
          </p>
          <p
            style={{
              fontFamily: "Georgia, serif",
              fontSize: "1.05rem",
              fontStyle: "italic",
              color: "var(--dark-brown)",
              borderLeft: "3px solid #9B8A5C",
              paddingLeft: "1.25rem",
              marginTop: "1.5rem",
            }}
          >
            &ldquo;I don&apos;t want LinkedIn to send me jobs I&apos;d apply to. I want it to
            show me what my career could look like in 3 years.&rdquo;
            <br />
            <span
              style={{
                fontStyle: "normal",
                fontSize: "0.85rem",
                color: "var(--text-muted)",
                fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif",
              }}
            >
              — Research participant, Senior UX Designer
            </span>
          </p>
        </div>

        {/* Behavioral analysis */}
        <div style={{ ...sectionStyle, marginBottom: "4rem" }}>
          <p className="eyebrow" style={{ marginBottom: "0.5rem" }}>03 · Behavioral Analysis</p>
          <h2 style={h2Style}>The first mismatch poisons the well.</h2>
          <p style={bodyText}>
            Participants maintained self-reported usage logs for 2 weeks, supplemented by think-aloud
            sessions where they reviewed their actual recommendation feeds with me. The behavioral
            pattern was consistent enough to describe as a rule.
          </p>
          <p style={bodyText}>
            When the first recommendation in a session was clearly irrelevant, participants stopped
            engaging with the rest — not because the subsequent recommendations were bad, but because
            the first mismatch triggered &apos;is this even for me?&apos; doubt. This doubt
            persisted across subsequent sessions, gradually shifting participants from casual
            browsing to active avoidance.
          </p>
          <p style={bodyText}>
            This is a trust calibration problem. The opening recommendation functions as a signal
            about system competence. A visible mismatch doesn&apos;t just fail to help — it
            actively degrades trust in the recommendations that follow.
          </p>
        </div>

        {/* Concept testing */}
        <div style={{ ...sectionStyle, marginBottom: "4rem" }}>
          <p className="eyebrow" style={{ marginBottom: "0.5rem" }}>04 · Concept Testing</p>
          <h2 style={h2Style}>One framing change. Meaningfully different engagement.</h2>
          <p style={bodyText}>
            I prototyped 3 alternative recommendation frame designs and tested them with 20
            participants using a simulated recommendation feed (no real LinkedIn data — prototyped
            with realistic but fabricated job listings matched to participant profiles).
          </p>
          <div style={{ marginBottom: "1.5rem" }}>
            {[
              {
                label: 'Frame A: "Recommended for you"',
                desc: "Baseline — matches current LinkedIn pattern. Implies system confidence and personalization.",
              },
              {
                label: 'Frame B: "Similar to roles you\'ve viewed"',
                desc: "Transparent algorithm — tells the user what signal drove the recommendation.",
              },
              {
                label: 'Frame C: "Based on your career trajectory"',
                desc: "Forward-looking frame — orients toward growth rather than match.",
              },
            ].map((frame) => (
              <div
                key={frame.label}
                style={{
                  borderLeft: "2px solid #9B8A5C",
                  paddingLeft: "1rem",
                  marginBottom: "1.25rem",
                }}
              >
                <p
                  style={{
                    fontFamily: "Georgia, serif",
                    fontSize: "1rem",
                    color: "var(--dark-brown)",
                    marginBottom: "0.25rem",
                  }}
                >
                  {frame.label}
                </p>
                <p
                  style={{
                    fontFamily:
                      "-apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif",
                    fontSize: "0.88rem",
                    color: "var(--text-muted)",
                  }}
                >
                  {frame.desc}
                </p>
              </div>
            ))}
          </div>
          <p style={bodyText}>
            Frame B — the transparent algorithm frame — produced significantly higher sustained
            engagement across the session, including higher engagement with recommendations that
            participants ultimately decided not to pursue. Why: the transparent framing set
            calibrated expectations. Participants knew why they were seeing what they were seeing,
            so a mismatch didn&apos;t become a signal of system failure — it became a signal of
            their own browsing history. Agency restored.
          </p>
        </div>

        {/* Broader implications */}
        <div style={{ ...sectionStyle, marginBottom: "4rem" }}>
          <p className="eyebrow" style={{ marginBottom: "0.5rem" }}>05 · Broader Implications</p>
          <h2 style={h2Style}>Certainty framing vs. discovery framing.</h2>
          <p style={bodyText}>
            The deepest finding here isn&apos;t about LinkedIn specifically — it&apos;s about how
            the framing of AI recommendation certainty shapes trust calibration. &apos;Recommended
            for you&apos; implies the system knows. &apos;Based on what you&apos;ve viewed&apos;
            implies the system is learning.
          </p>
          <p style={bodyText}>
            When a system that claims to know produces a mismatch, it&apos;s a system failure. When
            a system that claims to be learning produces a mismatch, it&apos;s information. The
            same underlying recommendation, framed differently, produces radically different
            responses to error.
          </p>
          <p style={bodyText}>
            This has implications for any AI feature that surfaces personalized content — from job
            recommendations to product suggestions to AI-drafted summaries. The framing of
            certainty changes how users calibrate trust, and how they respond when that trust is
            challenged.
          </p>
        </div>

        <div style={sectionStyle}>
          <CaseStudyNav
            prevHref="/work/sound-transit"
            prevLabel="Finding Your Way in a New City"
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

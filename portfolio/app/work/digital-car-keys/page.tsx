"use client";

import { useEffect, useState } from "react";
import CaseStudyNav from "@/components/CaseStudyNav";

export default function DigitalCarKeysPage() {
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
          backgroundColor: "var(--accent)",
          width: `${scrollProgress}%`,
          zIndex: 200,
          transition: "width 0.1s linear",
        }}
      />

      {/* Hero */}
      <section
        style={{
          backgroundColor: "#3A4A35",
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
              color: "#A8C49A",
              marginBottom: "1.5rem",
            }}
          >
            Digital Car Keys · Google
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
            When the Phone Becomes the Key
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
              { label: "Role", value: "Research Lead" },
              { label: "Timeline", value: "8 months" },
              { label: "Scope", value: "Cross-industry ecosystem" },
              { label: "Methods", value: "Diary Study · Expert Interviews · Concept Testing" },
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
        {/* Exec summary */}
        <div
          style={{
            ...sectionStyle,
            backgroundColor: "var(--warm-white)",
            border: "1px solid var(--sand)",
            borderLeft: "4px solid #6B7C5C",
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
              color: "#6B7C5C",
              marginBottom: "0.75rem",
            }}
          >
            Executive Summary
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
            The digital car key feature would enable smartphones to replace physical car keys across
            Android Auto, Apple CarPlay, and major automotive OEMs. Before engineering started, we
            needed to understand a complex cross-industry ecosystem — and the mental models users
            would bring to it. What we found changed the product architecture.
          </p>
        </div>

        {/* The Brief */}
        <div style={{ ...sectionStyle, marginBottom: "4rem" }}>
          <p className="eyebrow" style={{ marginBottom: "0.5rem" }}>01 · The Brief</p>
          <h2 style={h2Style}>A feature that crosses four industries at once.</h2>
          <p style={bodyText}>
            Digital car keys involve automotive OEMs, OS-level platform integrations (Android,
            iOS), hardware (NFC chips, UWB), and financial liability frameworks. The feature had
            significant engineering investment behind it. My job: understand whether the user mental
            models and ecosystem dynamics were aligned with how we were building it — before a line
            of code was committed.
          </p>
          <p style={bodyText}>
            The specific questions: How do users think about a phone-as-key vs. a key-as-app? What
            does &apos;failure&apos; look like, and how do users expect to recover? What were OEM
            partners most anxious about — and was that anxiety about UX or liability?
          </p>
        </div>

        {/* Expert interviews */}
        <div style={{ ...sectionStyle, marginBottom: "4rem" }}>
          <p className="eyebrow" style={{ marginBottom: "0.5rem" }}>02 · Expert Interviews</p>
          <h2 style={h2Style}>The OEMs weren&apos;t worried about UX. They were worried about liability.</h2>
          <p style={bodyText}>
            I conducted in-depth interviews with 8 automotive security engineers and 4 UX leads from
            partner OEM companies (anonymized per NDA). The conversations surfaced something the
            product team had underweighted: OEM hesitation wasn&apos;t primarily about user
            experience quality — it was about who owned the liability when a digital key failed and
            a driver was locked out of their vehicle.
          </p>
          <p style={bodyText}>
            This reframed the product conversation. The onboarding flow wasn&apos;t just a UX
            question — it was a liability handoff question. Who was the user interacting with when
            they enrolled their phone as a key? The OEM? Google? The answer had legal implications
            that weren&apos;t in the product brief.
          </p>
          <p
            style={{
              fontFamily: "Georgia, serif",
              fontSize: "1.05rem",
              fontStyle: "italic",
              color: "var(--dark-brown)",
              borderLeft: "3px solid #6B7C5C",
              paddingLeft: "1.25rem",
              marginTop: "1.5rem",
            }}
          >
            The most useful finding from the expert interviews wasn&apos;t about users at all —
            it was about the institutional context the feature would land in.
          </p>
        </div>

        {/* Diary study */}
        <div style={{ ...sectionStyle, marginBottom: "4rem" }}>
          <p className="eyebrow" style={{ marginBottom: "0.5rem" }}>03 · Diary Study</p>
          <h2 style={h2Style}>Keys aren&apos;t apps. Failure means something different.</h2>
          <p style={bodyText}>
            I ran a 3-week diary study with 24 participants who were early adopters of NFC-based car
            features (hotel keys, office access, transit). The study tracked naturally-occurring
            moments of failure and recovery — not just feature satisfaction.
          </p>
          <p style={bodyText}>
            The key insight: the mental model of &apos;key&apos; creates a qualitatively different
            error recovery expectation than the mental model of &apos;app.&apos; When an app
            fails, users troubleshoot. When a key fails, users panic. The emotional stakes of being
            locked out of a vehicle — especially at night, in an unfamiliar location — created
            anxiety patterns that were discontinuous with normal app failure tolerance.
          </p>
          <p style={bodyText}>
            Participants described digital key failures with language like &apos;stranded,&apos;
            &apos;stuck,&apos; and &apos;exposed.&apos; None of them used that language when
            describing app crashes. This told us that the fallback and recovery architecture was not
            a secondary concern — it was load-bearing for trust.
          </p>
        </div>

        {/* Concept testing */}
        <div style={{ ...sectionStyle, marginBottom: "4rem" }}>
          <p className="eyebrow" style={{ marginBottom: "0.5rem" }}>04 · Concept Testing</p>
          <h2 style={h2Style}>Preference ≠ performance.</h2>
          <p style={bodyText}>
            I tested 3 onboarding flow concepts with 40 participants, measuring both preference
            (which flow they liked) and performance (whether they could complete key enrollment
            successfully, and what errors they made).
          </p>
          <p style={bodyText}>
            The finding that changed the product direction: the flow that tested lowest on preference
            tested highest on successful task completion. The &apos;preferred&apos; flow — which
            was more visually polished and had more step-by-step guidance — created a false sense of
            confidence that caused participants to skip confirmation steps. The plainer flow made
            them work harder, which meant they attended more carefully to the confirmation steps
            that mattered for security.
          </p>
          <p style={bodyText}>
            This is a pattern that shows up in security-critical onboarding more broadly: polish can
            be a liability when the task requires active user attention rather than passive guided
            completion.
          </p>
        </div>

        {/* Outcome */}
        <div style={{ ...sectionStyle, marginBottom: "4rem" }}>
          <p className="eyebrow" style={{ marginBottom: "0.5rem" }}>Outcomes</p>
          <h2 style={h2Style}>Architecture changed before engineering started.</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            {[
              "The fallback and recovery architecture was redesigned before engineering began — moving from a single fallback state to a tiered recovery system that accounts for connectivity, battery, and proximity edge cases.",
              "The onboarding flow was rebuilt around the lower-preference, higher-performance design, with modifications to address the visual roughness without reintroducing the attention-drift problem.",
              "The feature shipped without encountering the most-feared error scenarios in production — the ones the expert interviews had flagged as OEM liability flashpoints.",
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
                    color: "#6B7C5C",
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
            prevHref="/work/android-auto"
            prevLabel="From Chaos to Clarity"
            nextHref="/work/sound-transit"
            nextLabel="Finding Your Way in a New City"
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

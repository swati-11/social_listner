"use client";

import { useEffect, useState } from "react";
import CaseStudyNav from "@/components/CaseStudyNav";

export default function AndroidAutoPage() {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(total > 0 ? (window.scrollY / total) * 100 : 0);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const sectionStyle = {
    maxWidth: "680px",
    margin: "0 auto",
  };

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
          backgroundColor: "#3D2B1F",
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
              color: "var(--accent-light)",
              marginBottom: "1.5rem",
            }}
          >
            Android Auto · Google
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
            From Chaos to Clarity: Designing the Research Architecture for Android Auto&apos;s
            Biggest Rehaul
          </h1>

          {/* Metadata bar */}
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
              { label: "Timeline", value: "18 months" },
              { label: "Scope", value: "100M users, 58 countries" },
              { label: "Methods", value: "Factor Analysis · MaxDiff/TURF · Co-design · Simulator Testing" },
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
        {/* Executive summary */}
        <div
          style={{
            ...sectionStyle,
            backgroundColor: "var(--warm-white)",
            border: "1px solid var(--sand)",
            borderLeft: "4px solid var(--accent)",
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
              color: "var(--accent)",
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
            The short version: Android Auto&apos;s visual and interaction system had accumulated
            years of inconsistency. I designed a 4-phase research program to answer one question
            with confidence: what does &apos;premium&apos; mean to drivers, and how do we build
            toward it?
          </p>
        </div>

        {/* Section 1 */}
        <div style={{ ...sectionStyle, marginBottom: "4rem" }}>
          <p className="eyebrow" style={{ marginBottom: "0.5rem" }}>
            01 · The Setup
          </p>
          <h2 style={h2Style}>The team had strong opinions and weak alignment.</h2>
          <p style={bodyText}>
            Android Auto operates across head units embedded in vehicle dashboards and phone
            mirroring on 100 million devices across 58 countries. Over years of iteration, the
            interaction model had drifted. Different surfaces had different conventions. The design
            team had strong opinions about what &apos;premium&apos; should feel like — but no shared
            language for it, and no data to arbitrate.
          </p>
          <p style={bodyText}>
            The brief was ambitious: define a new design language and interaction system from the
            ground up. The unstated problem underneath that brief: everyone had a theory about what
            premium meant. No one had data. And the team was about to make multi-year architectural
            decisions based on preference.
          </p>
          <p style={bodyText}>
            My job was to change that — not by running one study, but by designing a research
            program that could move the team through ambiguity, validate direction, and give
            leadership the evidence they needed to commit.
          </p>
        </div>

        {/* Section 2 */}
        <div style={{ ...sectionStyle, marginBottom: "4rem" }}>
          <p className="eyebrow" style={{ marginBottom: "0.5rem" }}>
            02 · Phase 1
          </p>
          <h2 style={h2Style}>Defining Premiumness — Factor Analysis</h2>
          <p style={bodyText}>
            The word &apos;premium&apos; was doing a lot of work in team conversations — and meaning
            very different things to different people. Before we could design toward it, we needed to
            operationalize it.
          </p>
          <p style={bodyText}>
            I designed a large-scale survey with 40+ attributes drawn from competitive analysis,
            expert interviews, and internal stakeholder sessions. The survey ran with n=800 drivers
            across the US, Germany, and Japan — markets with meaningfully different in-vehicle
            experience expectations.
          </p>
          <p style={bodyText}>
            Factor analysis on the response data revealed a clean 3-factor model:
          </p>
          <div
            style={{
              backgroundColor: "var(--warm-white)",
              border: "1px solid var(--sand)",
              padding: "1.75rem 2rem",
              marginBottom: "1.5rem",
            }}
          >
            {[
              {
                name: "Visual Coherence",
                desc: "Predictability of UI state, consistent iconography, legible hierarchy at a glance.",
              },
              {
                name: "Predictive Intelligence",
                desc: "The system anticipates context — route, time of day, recurring behavior — before the driver asks.",
              },
              {
                name: "Haptic Responsiveness",
                desc: "Physical and audio feedback that confirms action without requiring eyes-off-road.",
              },
            ].map((factor) => (
              <div
                key={factor.name}
                style={{
                  borderLeft: "2px solid var(--accent)",
                  paddingLeft: "1rem",
                  marginBottom: "1.25rem",
                }}
              >
                <p
                  style={{
                    fontFamily: "Georgia, serif",
                    fontSize: "1rem",
                    fontWeight: "400",
                    color: "var(--dark-brown)",
                    marginBottom: "0.25rem",
                  }}
                >
                  {factor.name}
                </p>
                <p
                  style={{
                    fontFamily:
                      "-apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif",
                    fontSize: "0.88rem",
                    color: "var(--text-muted)",
                  }}
                >
                  {factor.desc}
                </p>
              </div>
            ))}
          </div>
          <p style={bodyText}>
            This 3-factor model became the evaluation rubric for every subsequent decision in the
            program. It gave the team a shared vocabulary and gave leadership a defensible framework
            for trade-offs.
          </p>
        </div>

        {/* Section 3 */}
        <div style={{ ...sectionStyle, marginBottom: "4rem" }}>
          <p className="eyebrow" style={{ marginBottom: "0.5rem" }}>
            03 · Phase 2
          </p>
          <h2 style={h2Style}>Visual Direction — Comparative Survey</h2>
          <p style={bodyText}>
            With the premiumness framework established, the design team developed 4 candidate visual
            directions. Each reflected a different interpretation of the 3-factor model. The internal
            debate about which to pursue had been running for months.
          </p>
          <p style={bodyText}>
            I designed a comparative survey with card sort, forced-choice ranking, and semantic
            differential scales. N=600 drivers were shown the 4 directions in randomized order and
            asked to evaluate them against each premiumness dimension.
          </p>
          <p style={bodyText}>
            One direction won with statistical confidence — not just on overall preference, but on
            the two dimensions that mattered most: Visual Coherence and Predictive Intelligence. The
            other two dimensions were within margin of error across candidates, which told us
            something useful: the differentiation would need to come from interaction design, not
            visual styling alone.
          </p>
          <p
            style={{
              fontFamily: "Georgia, serif",
              fontSize: "1.05rem",
              fontStyle: "italic",
              color: "var(--dark-brown)",
              borderLeft: "3px solid var(--accent)",
              paddingLeft: "1.25rem",
              marginTop: "1.5rem",
            }}
          >
            This killed 3 internal debates in one meeting. The data didn&apos;t just pick a
            direction — it closed the conversation about the other three.
          </p>
        </div>

        {/* Section 4 */}
        <div style={{ ...sectionStyle, marginBottom: "4rem" }}>
          <p className="eyebrow" style={{ marginBottom: "0.5rem" }}>
            04 · Phase 3
          </p>
          <h2 style={h2Style}>Widget System — Co-design + Simulator Testing</h2>
          <p style={bodyText}>
            The widget system was the interaction layer most likely to affect safety — it governed
            how drivers accessed apps and controls while moving. I designed a two-part phase: first,
            co-design sessions with drivers; then, prototype testing in a driving simulator.
          </p>
          <p style={bodyText}>
            12 co-design sessions with drivers (mix of daily commuters, road-trip drivers, and
            rideshare professionals) surfaced mental models around control hierarchy and the
            &apos;expected&apos; location of frequently-used actions. Participants built their ideal
            widget layouts from a component library — the clustering in their choices was a reliable
            signal for what the default hierarchy should prioritize.
          </p>
          <p style={bodyText}>
            The simulator testing phase was the one that changed the architecture. We tested 3
            widget hierarchy prototypes with 24 participants in realistic driving conditions (highway
            merging, urban stop-and-go, night driving). The key finding: cognitive load during
            app-to-app handoffs was 40% higher than our internal estimates had assumed. The
            &apos;smooth&apos; transition we&apos;d designed was cognitively expensive because it
            required sustained attention during the state change.
          </p>
          <p style={bodyText}>
            This finding directly restructured the widget hierarchy — reducing transition animation
            duration and introducing a &apos;glance-back&apos; affordance that let drivers reorient
            without losing context.
          </p>
        </div>

        {/* Section 5 */}
        <div style={{ ...sectionStyle, marginBottom: "4rem" }}>
          <p className="eyebrow" style={{ marginBottom: "0.5rem" }}>
            05 · Phase 4
          </p>
          <h2 style={h2Style}>AI Feature Prioritization — MaxDiff + TURF</h2>
          <p style={bodyText}>
            The product team had 18 candidate AI features for the next major release cycle. Each had
            internal advocates. None had user-side evidence for prioritization. My brief: determine
            which features to build for v1, which to defer, and which to kill.
          </p>
          <p style={bodyText}>
            I used MaxDiff (maximum difference scaling) with n=1,200 drivers to establish relative
            desirability across all 18 features — a method that forces honest trade-offs in a way
            that rating scales do not. The output ranked features by utility weight with confidence
            intervals.
          </p>
          <p style={bodyText}>
            TURF analysis (Total Unduplicated Reach and Frequency) then identified the minimum
            feature set that would cover 80% of user needs — the critical question for a v1 launch
            where engineering capacity was constrained.
          </p>
          <p style={bodyText}>
            Result: 5 features prioritized for v1, 4 deprioritized entirely (including two with
            strong internal advocacy but low user utility). The TURF model showed that the top 5
            alone could reach 83% of the user population — adding features 6-10 added only 4%
            incremental reach at significantly higher cost.
          </p>
        </div>

        {/* Outcomes */}
        <div style={{ ...sectionStyle, marginBottom: "4rem" }}>
          <p className="eyebrow" style={{ marginBottom: "0.5rem" }}>
            Outcomes
          </p>
          <h2 style={h2Style}>The research program shipped.</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            {[
              "The 3-factor premiumness model was adopted as the official evaluation framework for the new design system — cited in design reviews 12+ months after the program concluded.",
              "The visual direction selected by research became the foundation for Android Auto's redesigned UI, deployed across 100M+ vehicles.",
              "AI feature prioritization directly shaped the v1 roadmap: 5 of the 5 research-recommended features shipped; 3 of the 4 deprioritized features were not built.",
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
                    color: "var(--accent)",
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

        {/* What I'd do differently */}
        <div style={{ ...sectionStyle, marginBottom: "4rem" }}>
          <p className="eyebrow" style={{ marginBottom: "0.5rem" }}>
            Reflection
          </p>
          <h2 style={h2Style}>What I&apos;d do differently.</h2>
          <p style={bodyText}>
            Phase 2 (the visual direction study) moved faster than I&apos;d have liked under ideal
            conditions — the timeline compressed because design reviews were locked. If I ran this
            again, I&apos;d add a qualitative phase between the factor analysis and the visual
            testing: ethnographic sessions to understand how drivers talk about &apos;premium&apos;
            in their own language, before we operationalized it into survey attributes. The factor
            model was robust, but it was built on attributes we generated — a richer qualitative
            foundation would have made it more defensible and more legible to stakeholders who were
            skeptical of the statistical framing.
          </p>
        </div>

        {/* CaseStudy Nav */}
        <div style={sectionStyle}>
          <CaseStudyNav
            nextHref="/work/digital-car-keys"
            nextLabel="When the Phone Becomes the Key"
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

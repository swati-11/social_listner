import Link from "next/link";

interface CaseStudyNavProps {
  prevHref?: string;
  prevLabel?: string;
  nextHref?: string;
  nextLabel?: string;
}

export default function CaseStudyNav({ prevHref, prevLabel, nextHref, nextLabel }: CaseStudyNavProps) {
  return (
    <div
      style={{
        borderTop: "1px solid var(--sand)",
        paddingTop: "3rem",
        marginTop: "5rem",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        gap: "2rem",
        flexWrap: "wrap",
      }}
    >
      {prevHref ? (
        <Link
          href={prevHref}
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "0.25rem",
          }}
        >
          <span
            style={{
              fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif",
              fontSize: "0.7rem",
              fontWeight: "600",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "var(--text-muted)",
            }}
          >
            ← Previous
          </span>
          <span
            style={{
              fontFamily: "Georgia, 'Times New Roman', serif",
              fontSize: "1rem",
              color: "var(--dark-brown)",
              transition: "color 0.2s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "var(--accent)")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "var(--dark-brown)")}
          >
            {prevLabel}
          </span>
        </Link>
      ) : (
        <Link
          href="/#work"
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "0.25rem",
          }}
        >
          <span
            style={{
              fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif",
              fontSize: "0.7rem",
              fontWeight: "600",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "var(--text-muted)",
            }}
          >
            ← Back to
          </span>
          <span
            style={{
              fontFamily: "Georgia, 'Times New Roman', serif",
              fontSize: "1rem",
              color: "var(--dark-brown)",
            }}
          >
            All Work
          </span>
        </Link>
      )}

      {nextHref && (
        <Link
          href={nextHref}
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "0.25rem",
            textAlign: "right",
          }}
        >
          <span
            style={{
              fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif",
              fontSize: "0.7rem",
              fontWeight: "600",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "var(--text-muted)",
            }}
          >
            Next →
          </span>
          <span
            style={{
              fontFamily: "Georgia, 'Times New Roman', serif",
              fontSize: "1rem",
              color: "var(--dark-brown)",
              transition: "color 0.2s",
            }}
          >
            {nextLabel}
          </span>
        </Link>
      )}
    </div>
  );
}

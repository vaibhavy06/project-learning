import Link from "next/link";

export default function NotFound() {
  return (
    <main style={{ minHeight: "100vh", display: "grid", placeItems: "center", background: "#fff", color: "#0d0d0d", fontFamily: "system-ui, sans-serif", textAlign: "center", padding: "24px" }}>
      <div>
        <p style={{ color: "#ff1f1f", letterSpacing: "0.14em", textTransform: "uppercase", fontSize: 12 }}>404</p>
        <h1 style={{ fontSize: "clamp(40px, 8vw, 88px)", lineHeight: 0.95, margin: "12px 0" }}>Wrong turn.</h1>
        <p style={{ color: "#5e5e5e", maxWidth: 420, margin: "0 auto 28px" }}>This page wandered off the route. Let’s get you back to Dhruvi’s world.</p>
        <Link href="/" style={{ display: "inline-block", background: "#ff1f1f", color: "#fff", padding: "14px 28px", borderRadius: 999, textDecoration: "none", fontWeight: 600 }}>Back home</Link>
      </div>
    </main>
  );
}

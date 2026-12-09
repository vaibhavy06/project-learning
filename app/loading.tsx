export default function Loading() {
  return (
    <main style={{ minHeight: "100vh", display: "grid", placeItems: "center", background: "#fff", color: "#0d0d0d" }}>
      <div style={{ textAlign: "center" }}>
        <div style={{ fontSize: 64, fontWeight: 800, letterSpacing: "-0.02em" }}>DM<span style={{ color: "#ff1f1f" }}>.</span></div>
        <p style={{ color: "#ff1f1f", letterSpacing: "0.14em", textTransform: "uppercase", fontSize: 12, marginTop: 12 }}>Loading something meaningful</p>
      </div>
    </main>
  );
}

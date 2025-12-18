export default function Home() {
  return (
    <main style={{ padding: "40px", fontFamily: "Arial, sans-serif" }}>
      <h1>Praktik Next.js – Pertemuan 14</h1>

      <p>
        Project ini dibuat menggunakan <strong>Next.js (App Router)</strong>
        sebagai bagian dari praktikum Deployment & Next Steps.
      </p>

      <section style={{ marginTop: "20px" }}>
        <h2>Informasi Praktikum</h2>
        <ul>
          <li>Framework: Next.js</li>
          <li>Routing: App Router</li>
          <li>Deployment: Vercel</li>
        </ul>
      </section>

      <section style={{ marginTop: "20px" }}>
        <h2>Tujuan</h2>
        <p>
          Memahami dasar Next.js serta proses deployment ke lingkungan produksi.
        </p>
      </section>
    </main>
  );
}

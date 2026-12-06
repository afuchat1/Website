import Link from 'next/link';

export default function DeveloperDocsNotFound() {
  return (
    <main
      style={{
        minHeight: '100dvh',
        background: '#040c1e',
        color: '#f2f6fc',
        fontFamily: 'inherit',
      }}
    >
      <header
        style={{
          height: 68,
          display: 'flex',
          alignItems: 'center',
          padding: '0 clamp(18px, 4vw, 58px)',
          borderBottom: '1px solid rgba(163,186,221,.15)',
        }}
      >
        <Link href="/developers/docs" style={{ color: 'inherit', textDecoration: 'none', fontSize: 14 }}>
          AfuChat <span style={{ color: '#a9b7cc' }}>Developers</span>
        </Link>
      </header>
      <section style={{ maxWidth: 760, margin: '0 auto', padding: 'clamp(80px, 16vh, 150px) 24px' }}>
        <p style={{ color: '#1f95ff', fontSize: 11, fontWeight: 700, letterSpacing: '.16em' }}>404 · PAGE NOT FOUND</p>
        <h1 style={{ margin: '18px 0 12px', fontSize: 'clamp(36px, 7vw, 56px)', letterSpacing: '-.05em' }}>
          This document is unavailable.
        </h1>
        <p style={{ maxWidth: 560, color: '#a6b4c8', fontSize: 15, lineHeight: 1.7 }}>
          The link may have changed, or this reference has not been published yet.
        </p>
        <Link
          href="/developers/docs"
          style={{
            display: 'inline-flex',
            marginTop: 24,
            padding: '11px 15px',
            border: '1px solid rgba(31,149,255,.5)',
            color: '#d9eaff',
            fontSize: 13,
            textDecoration: 'none',
          }}
        >
          Back to documentation
        </Link>
      </section>
    </main>
  );
}

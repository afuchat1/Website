import Link from 'next/link';

export default function DeveloperDocsNotFound() {
  return (
    <main
      style={{
        minHeight: 'calc(100dvh - 64px)',
        background: 'var(--platform-bg)',
        color: 'var(--platform-ink)',
        fontFamily: 'inherit',
      }}
    >
      <section style={{ maxWidth: 760, margin: '0 auto', padding: 'clamp(80px, 16vh, 150px) 24px' }}>
        <h1 style={{ margin: '18px 0 12px', fontSize: 'clamp(36px, 7vw, 56px)', letterSpacing: '-.05em' }}>
          We couldn’t find that document.
        </h1>
        <p style={{ maxWidth: 560, color: 'var(--platform-muted)', fontSize: 15, lineHeight: 1.7 }}>
          The link may have changed, or this reference has not been published yet.
        </p>
        <Link
          href="/developers/docs"
          style={{
            display: 'inline-flex',
            marginTop: 24,
            padding: '8px 0',
            color: 'var(--platform-rust)',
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

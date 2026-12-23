import { useRef, useState } from 'react';

// Visual tokens per accent — kept local to this component rather than global
// CSS variables, since these two colors belong specifically to these two
// named causes (Lal Mandir red, Birds Hospital green), not the site-wide
// saffron/gold palette.
const THEME = {
  maroon: { bar: '#7A1F2B', text: '#7A1F2B', tint: 'rgba(122,31,43,0.06)', tintBorder: 'rgba(122,31,43,0.18)' },
  emerald: { bar: '#15603E', text: '#15603E', tint: 'rgba(21,96,62,0.06)', tintBorder: 'rgba(21,96,62,0.18)' },
};

const PAYMENT_APPS = ['BHIM UPI', 'Google Pay', 'PhonePe', 'Paytm', 'CRED'];

export default function DonationUpiCard({ account, highlighted = false }) {
  const [copied, setCopied] = useState(false);
  const cardRef = useRef(null);
  const theme = THEME[account.accentTheme];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(account.upiId);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard can fail (permissions, insecure context) — the UPI ID is
      // still fully visible and selectable as plain text either way.
    }
  };

  return (
    <div
      ref={cardRef}
      style={{
        position: 'relative',
        borderRadius: '14px',
        border: `1px solid ${highlighted ? theme.bar : 'rgba(181, 139, 57,0.35)'}`,
        boxShadow: highlighted ? `0 0 0 3px ${theme.tint}` : 'none',
        backgroundColor: '#FFFCF7',
        overflow: 'hidden',
        transition: 'box-shadow 0.3s',
      }}
    >
      <div style={{ height: '4px', backgroundColor: theme.bar }} />

      <div style={{ padding: '2rem 1.75rem 1.75rem', textAlign: 'center' }}>
        <span
          style={{
            display: 'block',
            fontSize: '0.78rem',
            fontWeight: 700,
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: '#8A6420',
            marginBottom: '0.75rem',
          }}
        >
          Shri Digambar Jain Panchayat · Old Delhi
        </span>

        <h3
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(1.3rem, 2.5vw, 1.65rem)',
            color: theme.text,
            lineHeight: 1.25,
            marginBottom: '0.6rem',
          }}
        >
          {account.title}
        </h3>
        <p style={{ fontSize: '0.95rem', color: '#3A241B', marginBottom: '1.5rem' }}>{account.subtitle}</p>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
          <span style={{ flex: 1, height: '1px', background: 'linear-gradient(to left, rgba(181, 139, 57,0.4), transparent)' }} />
          <span style={{ width: '6px', height: '6px', backgroundColor: '#8A6420', transform: 'rotate(45deg)', flexShrink: 0 }} />
          <span style={{ flex: 1, height: '1px', background: 'linear-gradient(to right, rgba(181, 139, 57,0.4), transparent)' }} />
        </div>

        <span
          style={{
            display: 'inline-block',
            fontSize: '0.875rem',
            fontWeight: 700,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            color: '#fff',
            backgroundColor: theme.bar,
            borderRadius: '20px',
            padding: '0.4rem 1.1rem',
            marginBottom: '1.25rem',
          }}
        >
          Scan &amp; Donate via UPI
        </span>

        <div
          style={{
            margin: '0 auto 1.25rem',
            maxWidth: '280px',
            backgroundColor: '#fff',
            border: `1.5px solid ${theme.bar}`,
            borderRadius: '14px',
            padding: '1rem',
          }}
        >
          <img
            src={account.qrImageSrc}
            alt={account.qrImageAlt}
            style={{ display: 'block', width: '100%', height: 'auto', borderRadius: '4px' }}
            loading="lazy"
          />
        </div>

        <button
          type="button"
          onClick={handleCopy}
          aria-label={`Copy UPI ID ${account.upiId}`}
          style={{
            display: 'block',
            width: '100%',
            textAlign: 'center',
            backgroundColor: theme.tint,
            border: `1px solid ${theme.tintBorder}`,
            borderRadius: '10px',
            padding: '0.8rem 1rem',
            marginBottom: '1.25rem',
            cursor: 'pointer',
          }}
        >
          <span
            style={{
              display: 'block',
              fontSize: '0.78rem',
              fontWeight: 700,
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              color: 'var(--c-muted)',
              marginBottom: '0.3rem',
            }}
          >
            {copied ? 'Copied!' : 'Official UPI ID — tap to copy'}
          </span>
          <span
            style={{
              fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
              fontSize: '1.1rem',
              fontWeight: 700,
              color: theme.text,
              wordBreak: 'break-all',
            }}
          >
            {account.upiId}
          </span>
        </button>

        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0.5rem', marginBottom: '1.25rem' }}>
          {PAYMENT_APPS.map((app, i) => (
            <span
              key={app}
              style={{
                fontSize: '0.875rem',
                fontWeight: 700,
                padding: '0.4rem 0.8rem',
                borderRadius: '6px',
                border: `1px solid ${i === 0 ? theme.bar : 'rgba(0,0,0,0.12)'}`,
                color: i === 0 ? theme.bar : '#3A241B',
              }}
            >
              {app}
            </span>
          ))}
        </div>

        <p style={{ fontSize: '0.875rem', color: 'var(--c-muted)' }}>
          Verified RBL Bank UPI Merchant · {account.merchantName}
        </p>
      </div>
    </div>
  );
}

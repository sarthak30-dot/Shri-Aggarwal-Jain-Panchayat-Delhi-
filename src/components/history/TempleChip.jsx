import { Link } from 'react-router-dom';
import { templeHref, templeName } from './templeLookup';

/** Links straight to that temple's full archival record. */
export default function TempleChip({ slug, tone = 'light' }) {
  const dark = tone === 'dark';
  return (
    <Link
      to={templeHref(slug)}
      style={{
        fontSize: '0.875rem',
        fontWeight: 600,
        color: dark ? 'var(--c-gold-light)' : '#7A5C12',
        backgroundColor: dark ? 'rgba(181, 139, 57,0.1)' : 'rgba(181, 139, 57,0.1)',
        border: `1px solid ${dark ? 'rgba(181, 139, 57,0.35)' : 'rgba(181, 139, 57,0.3)'}`,
        borderRadius: '20px',
        padding: '0.22rem 0.7rem',
        textDecoration: 'none',
        lineHeight: 1.5,
        display: 'inline-block',
      }}
    >
      {templeName(slug)}
    </Link>
  );
}

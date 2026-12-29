import type { ReactNode } from 'react';
import type { ModernReference } from '../../types/geoJson';

interface ModernReferenceListProps {
  /** Resolved modern references to render as a list. */
  references: ModernReference[];
  /** Fallback text shown when no structured references are available. */
  fallback?: string;
}

function safeReferenceUrl(value?: string | null): string | undefined {
  if (!value) return undefined;
  try {
    const url = new URL(value);
    if (url.protocol === 'https:' || url.protocol === 'http:') return url.href;
  } catch {
    // Keep legacy references readable even if their URL is invalid.
  }
}

/**
 * Renders a list of modern bibliographic references, linking each one when a
 * URL is present. Shared by the SiteInfo and RoadInfo detail pages.
 */
const ModernReferenceList = ({ references, fallback }: ModernReferenceListProps): ReactNode => {
  if (references.length === 0) {
    return <span>{fallback}</span>;
  }
  return (
    <ul>
      {references.map((ref) => {
        const href = safeReferenceUrl(ref.url);
        return href ? (
          <li key={ref.id}>
            <a className="reference-listitem__link" href={href}>
              {ref.fullRef}
            </a>
          </li>
        ) : (
          <li key={ref.id} className="reference-listitem__nolink">
            {ref.fullRef}
          </li>
        );
      })}
    </ul>
  );
};

export default ModernReferenceList;

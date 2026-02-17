'use client';

const SLUGS = {
  C: 'c',
  'C++': 'cplusplus',
  Python: 'python',
  Java: 'openjdk',
  SQL: 'mysql',
  MongoDB: 'mongodb',
  HTML: 'html5',
  CSS: 'css3',
  Javascript: 'javascript',
  AWS: 'amazonaws',
  Databricks: 'databricks',
};

const COLOR = 'a78bfa'; // accent

export function TechIcon({ name, className = 'w-7 h-7' }) {
  const slug = SLUGS[name];
  if (!slug) return null;
  return (
    <img
      src={`https://cdn.simpleicons.org/${slug}/${COLOR}`}
      alt=""
      className={className}
      width={28}
      height={28}
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      onError={(e) => {
        // If CDN blocks/fails, degrade gracefully to a readable fallback.
        const img = e.currentTarget;
        const svg = encodeURIComponent(`
          <svg xmlns="http://www.w3.org/2000/svg" width="56" height="56" viewBox="0 0 56 56">
            <defs>
              <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stop-color="#a78bfa" stop-opacity="0.9"/>
                <stop offset="1" stop-color="#818cf8" stop-opacity="0.9"/>
              </linearGradient>
            </defs>
            <rect x="4" y="4" width="48" height="48" rx="14" fill="rgba(167,139,250,0.08)" stroke="rgba(167,139,250,0.25)"/>
            <rect x="10" y="10" width="36" height="36" rx="12" fill="url(#g)" opacity="0.18"/>
            <text x="28" y="33" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="16" fill="#e4e4e7">${String(
              name
            )
              .replace(/[^A-Za-z0-9+]/g, '')
              .slice(0, 3)}</text>
          </svg>
        `);
        img.src = `data:image/svg+xml;charset=utf-8,${svg}`;
      }}
    />
  );
}

/**
 * Img — drop-in <img> replacement with:
 *  - graceful onError fallback (grey placeholder with icon)
 *  - lazy loading by default
 *  - same props as <img>
 */
import { useState } from 'react';

export default function Img({ src, alt = '', className = '', style, ...rest }) {
  const [errored, setErrored] = useState(false);

  if (errored || !src) {
    return (
      <div
        className={`flex items-center justify-center bg-gray-100 text-gray-300 ${className}`}
        style={style}
        aria-label={alt}
      >
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <circle cx="8.5" cy="8.5" r="1.5" />
          <path d="M21 15l-5-5L5 21" />
        </svg>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      className={className}
      style={style}
      onError={() => setErrored(true)}
      {...rest}
    />
  );
}

import { useState } from 'react';

/** Plain share links: nothing is loaded from the other services until a visitor clicks. */
export default function ShareButtons({ url, title }: { url: string; title: string }) {
  const [copied, setCopied] = useState(false);
  const u = encodeURIComponent(url);
  const t = encodeURIComponent(title);
  const links = [
    { name: 'WhatsApp', icon: 'ri-whatsapp-line', href: `https://wa.me/?text=${t}%20${u}` },
    { name: 'LinkedIn', icon: 'ri-linkedin-fill', href: `https://www.linkedin.com/sharing/share-offsite/?url=${u}` },
    { name: 'X', icon: 'ri-twitter-x-line', href: `https://twitter.com/intent/tweet?url=${u}&text=${t}` },
  ];

  const copy = () => navigator.clipboard?.writeText(url).then(() => setCopied(true));

  return (
    <div className="flex flex-wrap items-center gap-3">
      <span className="text-sm font-medium">Share</span>
      {links.map((link) => (
        <a key={link.name} href={link.href} target="_blank" rel="noopener noreferrer" aria-label={`Share on ${link.name}`} className="btn-round">
          <i className={link.icon} aria-hidden="true"></i>
        </a>
      ))}
      <button type="button" onClick={copy} aria-label="Copy link" className="btn-round">
        <i className="ri-links-line" aria-hidden="true"></i>
      </button>
      <span role="status" className="text-sm text-slate">
        {copied ? 'Link copied' : ''}
      </span>
    </div>
  );
}

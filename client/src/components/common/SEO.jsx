import { useEffect } from 'react';

const SITE = 'Smilux Software';
const DEFAULT_TITLE = `${SITE} — Smart Dental Practice Management System`;

function setMeta(selector, attr, value) {
  const el = document.head.querySelector(selector);
  if (el) el.setAttribute(attr, value);
}

/**
 * Drop-in SEO component for public / auth pages.
 * Sets <title>, meta description, keywords, and OG/Twitter titles.
 */
export default function SEO({ title, description, keywords }) {
  useEffect(() => {
    const fullTitle = title ? `${title} | ${SITE}` : DEFAULT_TITLE;
    document.title = fullTitle;

    setMeta('meta[name="title"]', 'content', fullTitle);
    setMeta('meta[property="og:title"]', 'content', fullTitle);
    setMeta('meta[name="twitter:title"]', 'content', fullTitle);

    if (description) {
      setMeta('meta[name="description"]', 'content', description);
      setMeta('meta[property="og:description"]', 'content', description);
      setMeta('meta[name="twitter:description"]', 'content', description);
    }

    if (keywords) {
      setMeta('meta[name="keywords"]', 'content', keywords);
    }
  }, [title, description, keywords]);

  return null;
}

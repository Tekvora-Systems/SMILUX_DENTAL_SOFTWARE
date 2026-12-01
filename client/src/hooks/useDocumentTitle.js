import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Maps dashboard routes to the human page title shown in the browser tab
 * (and in meta tags when rendered inside the app shell).
 */
const ROUTE_TITLES = {
  '/dashboard': 'Dashboard',
  '/patients': 'Patients',
  '/appointments': 'Appointments',
  '/clinical-records': 'Clinical Records',
  '/charting': 'Dental Charting',
  '/treatment-plans': 'Treatment Plans',
  '/treatments': 'Treatments & Procedures',
  '/invoices': 'Invoices',
  '/payments': 'Payments',
  '/insurance': 'Insurance & SHA',
  '/expenses': 'Expenses',
  '/inventory': 'Inventory',
  '/suppliers': 'Suppliers',
  '/purchase-orders': 'Purchase Orders',
  '/staff': 'Staff',
  '/dentists': 'Dentists',
  '/branches': 'Branches',
  '/reports': 'Reports & Analytics',
  '/messages': 'Messages & Reminders',
  '/settings': 'Clinic Settings',
  '/notifications': 'Notifications',
  '/profile': 'My Profile',
  '/getting_started': 'Getting Started',
  '/getting-started': 'Getting Started',
};

const SITE = 'Smilux Software';

function setMeta(selector, attr, value) {
  const el = document.head.querySelector(selector);
  if (el) el.setAttribute(attr, value);
}

function formatPathname(pathname) {
  const exact = ROUTE_TITLES[pathname];
  if (exact) return exact;

  // Nested workspace routes like /:workspaceId/getting_started
  const segments = pathname.split('/').filter(Boolean);
  if (segments.length > 1) {
    const last = ROUTE_TITLES[`/${segments[segments.length - 1]}`];
    if (last) return last;
  }

  return null;
}

export default function useDocumentTitle() {
  const { pathname } = useLocation();

  useEffect(() => {
    const pageTitle = formatPathname(pathname);
    if (!pageTitle) return;

    document.title = `${pageTitle} | ${SITE}`;

    // Keep meta tags in sync with the current page for crawlers/link previews
    setMeta('meta[name="title"]', 'content', `${pageTitle} | ${SITE}`);
    setMeta('meta[property="og:title"]', 'content', `${pageTitle} | ${SITE}`);
    setMeta('meta[name="twitter:title"]', 'content', `${pageTitle} | ${SITE}`);
    setMeta('meta[property="og:url"]', 'content', `https://smilux.co.ke${pathname}`);
    setMeta('link[rel="canonical"]', 'href', `https://smilux.co.ke${pathname}`);
  }, [pathname]);
}

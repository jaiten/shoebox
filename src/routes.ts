/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Route table for the single-page site.
 *
 * Every section has a real URL (/projects, /private-lending, …) so links are
 * shareable and the site reads as a multi-page site, while the page itself
 * stays a single scrolling document. See useSectionRouting.ts for the
 * history/scroll wiring and vercel.json for the server-side rewrites that let
 * these paths be loaded directly.
 */

export interface RouteDef {
  /** Clean URL for the section. */
  path: string;
  /** DOM id of the section the path scrolls to. */
  sectionId: string;
  /** Label used in the header and footer navigation. */
  label: string;
  /** Whether the route appears in the primary header nav. */
  inNav: boolean;
  /** document.title for the route. */
  title: string;
  /** meta[name=description] for the route. */
  description: string;
}

const SITE_TITLE = 'Shoebox Investments Inc.';

export const ROUTES: RouteDef[] = [
  {
    path: '/',
    sectionId: 'top',
    label: 'Home',
    inNav: false,
    title: `${SITE_TITLE} | Strategic Private Equity & Real Assets`,
    description:
      'Vancouver-based Shoebox Investments acquires MSPs and MSSPs, invests in ground-level real estate development, provides short-term real estate loans from 10–15% per annum plus fees, backs AI and early-stage technology ventures, and advises founders and business owners.',
  },
  {
    path: '/focus',
    sectionId: 'focus',
    label: 'What We Do',
    inNav: true,
    title: `What We Do | ${SITE_TITLE}`,
    description:
      'Four investment verticals: MSP and MSSP acquisitions, ground-level real estate development, private lending, and venture capital in AI and enterprise technology.',
  },
  {
    path: '/about',
    sectionId: 'about',
    label: 'Why Shoebox',
    inNav: false,
    title: `About | ${SITE_TITLE}`,
    description:
      'Shoebox Investments is a Canadian private investment firm headquartered in Vancouver, built by entrepreneurs and focused on partnership and lasting value.',
  },
  {
    path: '/projects',
    sectionId: 'projects',
    label: 'Projects',
    inNav: true,
    title: `Projects & Investments | ${SITE_TITLE}`,
    description:
      'Current Shoebox Investments projects — a North Delta townhome community and a Greater Victoria estate subdivision — alongside our MSP, AI technology, and startup investments.',
  },
  {
    path: '/investments',
    sectionId: 'investments',
    label: 'Investments',
    inNav: false,
    title: `MSP, AI & Startup Investments | ${SITE_TITLE}`,
    description:
      'Beyond real estate: Shoebox Investments acquires MSPs and MSSPs, invests in applied AI technologies, and backs early-stage startups in enterprise software and logistics automation.',
  },
  {
    path: '/private-lending',
    sectionId: 'private-lending',
    label: 'Private Lending',
    inNav: true,
    title: `Private Lending | ${SITE_TITLE}`,
    description:
      'Short-term private lending secured against real property. Rates typically 10–15% per annum plus fees, on terms from 1 to 12 months, for developers and property owners in BC, the GTA, and Miami.',
  },
  {
    path: '/apply',
    sectionId: 'apply',
    label: 'Lending Application',
    inNav: false,
    title: `Lending Application | ${SITE_TITLE}`,
    description:
      'Apply for short-term private lending from Shoebox Investments, or tell us about a project you are seeking private funding for.',
  },
  {
    path: '/advisory',
    sectionId: 'advisory',
    label: 'Advisory',
    inNav: true,
    title: `Advisory & Mentoring | ${SITE_TITLE}`,
    description:
      'Mentoring and consulting for businesses and startups: strategy, growth, and planning from operators who have built, bought, and scaled companies.',
  },
  {
    path: '/philosophy',
    sectionId: 'philosophy',
    label: 'Philosophy',
    inNav: true,
    title: `Our Philosophy | ${SITE_TITLE}`,
    description:
      'How Shoebox Investments works: long-term relationships, equity protection over speculation, hands-on partnership, and straight talk.',
  },
  {
    path: '/contact',
    sectionId: 'contact',
    label: 'Contact',
    inNav: false,
    title: `Contact | ${SITE_TITLE}`,
    description:
      'Tell Shoebox Investments about your business, project, or opportunity. Head office in Vancouver, British Columbia.',
  },
];

export const HOME_ROUTE = ROUTES[0];

export const NAV_ROUTES = ROUTES.filter((route) => route.inNav);

/**
 * Distance, in pixels, to leave above a scrolled-to section: the height of the
 * fixed header (h-20 on mobile, md:h-24 above) plus a little breathing room so
 * a section's first line never sits flush against it.
 */
export function headerOffset(): number {
  const headerHeight = window.innerWidth >= 768 ? 96 : 80;
  return headerHeight + 16;
}

/** Trailing slashes and casing are tolerated so shared links always resolve. */
export function normalizePath(pathname: string): string {
  const trimmed = pathname.replace(/\/+$/, '').toLowerCase();
  return trimmed === '' ? '/' : trimmed;
}

export function routeForPath(pathname: string): RouteDef | undefined {
  const normalized = normalizePath(pathname);
  return ROUTES.find((route) => route.path === normalized);
}

export function routeForSection(sectionId: string): RouteDef | undefined {
  return ROUTES.find((route) => route.sectionId === sectionId);
}

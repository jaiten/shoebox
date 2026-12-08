/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * The site's one repeated signature: a gold rule and a short label marking a
 * section. It earns its place because every section it sits above has its own
 * URL, so the label names a destination rather than decorating a heading —
 * sub-blocks inside a section use plain text instead.
 *
 * One component, one treatment: the rule, size, weight, and tracking are
 * defined once in index.css so a second variant cannot drift in.
 */

interface SectionLabelProps {
  children: React.ReactNode;
  /** Surface the label sits on; sets the text colour. */
  tone?: 'light' | 'dark';
  className?: string;
}

export default function SectionLabel({
  children,
  tone = 'light',
  className = '',
}: SectionLabelProps) {
  const colour = tone === 'dark' ? 'text-[#c4a25a]' : 'text-[#1a3929]';
  return <span className={`section-label ${colour} ${className}`}>{children}</span>;
}

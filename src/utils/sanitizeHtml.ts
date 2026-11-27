/**
 * MYTECH ACADEMY — XSS Prevention & HTML Sanitizer
 * Removes dangerous tags, attributes, and JavaScript execution vectors
 */

export function sanitizeHtml(rawHtml: string): string {
  if (!rawHtml) return '';

  // 1. Remove script tags and contents
  let clean = rawHtml.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '');

  // 2. Remove dangerous elements: iframe, object, embed, form, link, meta, base
  clean = clean.replace(/<\/?(iframe|object|embed|form|link|meta|base|applet)\b[^>]*>/gi, '');

  // 3. Remove inline event handlers (onclick, onerror, onload, onmouseover, etc.)
  clean = clean.replace(/\s+on[a-z]+\s*=\s*(?:'[^']*'|"[^"]*"|[^\s>]+)/gi, '');

  // 4. Remove javascript: and data: URIs in href or src
  clean = clean.replace(/\s+(href|src)\s*=\s*(?:'javascript:[^']*'|"javascript:[^"]*"|javascript:[^\s>]+)/gi, '');
  clean = clean.replace(/\s+(href|src)\s*=\s*(?:'data:text\/html[^']*'|"data:text\/html[^"]*")/gi, '');

  return clean;
}

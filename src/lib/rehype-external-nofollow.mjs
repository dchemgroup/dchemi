/**
 * rehype-external-nofollow
 * ------------------------------------------------------------------
 * Adds rel="nofollow" to outbound links in Markdown content (PepPedia
 * citations, for example) while leaving internal links and anchor text
 * untouched.
 *
 * Only links that leave the site are touched: absolute http(s) URLs whose
 * host is not in `allow` and does not belong to the site itself.
 */

const SITE_HOST = 'dchemi.com';

function isExternal(href, extraHosts) {
  if (!href || typeof href !== 'string') return false;
  if (!/^https?:\/\//i.test(href)) return false;
  let host;
  try {
    host = new URL(href).host.toLowerCase().replace(/^www\./, '');
  } catch {
    return false;
  }
  if (host === SITE_HOST || host.endsWith('.' + SITE_HOST)) return false;
  return !extraHosts.some((h) => host === h || host.endsWith('.' + h));
}

function walk(node, visit) {
  if (!node || typeof node !== 'object') return;
  visit(node);
  const children = node.children;
  if (Array.isArray(children)) {
    for (const child of children) walk(child, visit);
  }
}

export default function externalNofollow(options = {}) {
  const extraHosts = (options.allow || []).map((h) => String(h).toLowerCase());

  return (tree) => {
    walk(tree, (node) => {
      if (node.type !== 'element' || node.tagName !== 'a') return;
      const props = node.properties || (node.properties = {});
      if (!isExternal(props.href, extraHosts)) return;

      const current = props.rel;
      const tokens = Array.isArray(current)
        ? current.map(String)
        : typeof current === 'string'
          ? current.split(/\s+/).filter(Boolean)
          : [];
      if (!tokens.includes('nofollow')) tokens.push('nofollow');
      props.rel = tokens.join(' ');
    });
    return tree;
  };
}

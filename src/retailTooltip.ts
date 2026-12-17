// Extract text only; never inject remote HTML into the application DOM.
export function retailTooltip(raw: string): string[] {
  const doc = new DOMParser().parseFromString(raw, 'text/html');
  const parts: string[] = [];
  const blocks = new Set(['DIV','P','TR','TABLE','LI','UL','OL','SECTION','H1','H2','H3']);
  function visit(node: Node) {
    if (node.nodeType === Node.TEXT_NODE) { parts.push((node.textContent || '').replace(/\s+/g, ' ')); return; }
    if (!(node instanceof Element)) return;
    if (['SCRIPT','STYLE','NOSCRIPT'].includes(node.tagName)) return;
    if (node.tagName === 'BR') { parts.push('\n'); return; }
    const block = blocks.has(node.tagName);
    if (block) parts.push('\n');
    node.childNodes.forEach(visit);
    if (block) parts.push('\n');
    else if (node.tagName === 'TD') parts.push(' ');
  }
  visit(doc.body);
  return parts.join('').split('\n').map(s => s.replace(/\s+/g,' ').trim()).filter(Boolean);
}

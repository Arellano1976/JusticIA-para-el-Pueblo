/**
 * Converts basic markdown to HTML string without external dependencies.
 * Metadata lines (Meta descripción, Keyword principal) are omitted from output.
 */
export function renderMarkdown(markdown: string): string {
  const metaLinePattern = /^\*\*(Meta descripción|Keyword principal):/;

  const lines = markdown.split('\n');
  const htmlLines: string[] = [];
  let inList = false;
  let pendingParagraphLines: string[] = [];

  const flushParagraph = () => {
    if (pendingParagraphLines.length > 0) {
      const text = pendingParagraphLines.join(' ').trim();
      if (text) {
        htmlLines.push(`<p>${inlineMarkdown(text)}</p>`);
      }
      pendingParagraphLines = [];
    }
  };

  const closeList = () => {
    if (inList) {
      htmlLines.push('</ul>');
      inList = false;
    }
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    // Skip metadata lines
    if (metaLinePattern.test(line.trim())) {
      continue;
    }

    // Horizontal rule
    if (/^---+$/.test(line.trim())) {
      flushParagraph();
      closeList();
      htmlLines.push('<hr>');
      continue;
    }

    // Headings
    const h1Match = line.match(/^# (.+)/);
    const h2Match = line.match(/^## (.+)/);
    const h3Match = line.match(/^### (.+)/);
    const h4Match = line.match(/^#### (.+)/);

    if (h1Match) {
      flushParagraph();
      closeList();
      htmlLines.push(`<h1>${inlineMarkdown(h1Match[1])}</h1>`);
      continue;
    }
    if (h2Match) {
      flushParagraph();
      closeList();
      htmlLines.push(`<h2>${inlineMarkdown(h2Match[1])}</h2>`);
      continue;
    }
    if (h3Match) {
      flushParagraph();
      closeList();
      htmlLines.push(`<h3>${inlineMarkdown(h3Match[1])}</h3>`);
      continue;
    }
    if (h4Match) {
      flushParagraph();
      closeList();
      htmlLines.push(`<h3>${inlineMarkdown(h4Match[1])}</h3>`);
      continue;
    }

    // List items
    const listMatch = line.match(/^- (.+)/);
    if (listMatch) {
      flushParagraph();
      if (!inList) {
        htmlLines.push('<ul>');
        inList = true;
      }
      htmlLines.push(`<li>${inlineMarkdown(listMatch[1])}</li>`);
      continue;
    }

    // Numbered list items
    const numberedMatch = line.match(/^\d+\. (.+)/);
    if (numberedMatch) {
      flushParagraph();
      closeList();
      htmlLines.push(`<li>${inlineMarkdown(numberedMatch[1])}</li>`);
      continue;
    }

    // Empty line — flush paragraph
    if (line.trim() === '') {
      flushParagraph();
      closeList();
      continue;
    }

    // Regular text line — accumulate for paragraph
    pendingParagraphLines.push(line);
  }

  flushParagraph();
  closeList();

  return htmlLines.join('\n');
}

function inlineMarkdown(text: string): string {
  // Bold: **text**
  text = text.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  // Italic: *text* (not preceded/followed by *)
  text = text.replace(/(?<!\*)\*(?!\*)(.+?)(?<!\*)\*(?!\*)/g, '<em>$1</em>');
  // Inline code: `code`
  text = text.replace(/`([^`]+)`/g, '<code>$1</code>');
  // Links: [text](url)
  text = text.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');
  return text;
}

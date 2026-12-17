export type SceneNarrationMap = Map<string, string[]>;

function escapeHtml(text: string): string {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function formatInlineMarkdown(paragraph: string): string {
  const escaped = escapeHtml(paragraph.trim());
  return escaped
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>');
}

/**
 * Splits story Markdown body by `## scene-XX` headings into safe HTML paragraph arrays.
 */
export function parseStoryMarkdownScenes(body: string): SceneNarrationMap {
  const map: SceneNarrationMap = new Map();
  const normalized = body.replaceAll('\r\n', '\n').trim();
  if (!normalized) return map;

  const sections = normalized.split(/^##\s+/m).filter(Boolean);
  for (const section of sections) {
    const firstNewline = section.indexOf('\n');
    if (firstNewline === -1) continue;

    const sceneId = section.slice(0, firstNewline).trim();
    const content = section.slice(firstNewline + 1).trim();
    if (!sceneId || !content) continue;

    const paragraphs = content
      .split(/\n{2,}/)
      .map((block) => block.replace(/\n+/g, ' ').trim())
      .filter(Boolean)
      .map(formatInlineMarkdown);

    if (paragraphs.length > 0) {
      map.set(sceneId, paragraphs);
    }
  }

  return map;
}

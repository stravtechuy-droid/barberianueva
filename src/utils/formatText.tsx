import React from 'react';

/**
 * Formats WhatsApp style text:
 * - Replaces literal '\\n' string sequences or real newlines '\n' with break tags.
 * - Converts *text* and **text** into bold <strong> elements.
 */
export function formatWhatsAppText(text: string): React.ReactNode {
  if (!text) return null;

  // Unescape literal '\\n' string sequences if present
  const normalizedText = text.replace(/\\n/g, '\n');

  // Split text by lines
  const lines = normalizedText.split('\n');

  return lines.map((line, lineIndex) => {
    // Regex matching **bold** or *bold*
    const parts = line.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);

    const formattedParts = parts.map((part, partIndex) => {
      if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
        return (
          <strong key={partIndex} className="font-bold">
            {part.slice(2, -2)}
          </strong>
        );
      }
      if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
        return (
          <strong key={partIndex} className="font-bold">
            {part.slice(1, -1)}
          </strong>
        );
      }
      return part;
    });

    return (
      <React.Fragment key={lineIndex}>
        {formattedParts}
        {lineIndex < lines.length - 1 && <br />}
      </React.Fragment>
    );
  });
}

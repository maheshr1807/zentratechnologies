import { Fragment } from 'react';

function renderInlineBold(text) {
  const parts = String(text).split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={idx} className="font-semibold text-[#050914]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <Fragment key={idx}>{part}</Fragment>;
  });
}

export default function MarkdownRenderer({ content = '' }) {
  const blocks = String(content)
    .split(/\n{2,}/)
    .map((b) => b.trim())
    .filter(Boolean);

  return (
    <div className="space-y-5 text-[15px] leading-relaxed text-slate-700">
      {blocks.map((block, index) => {
        if (block.startsWith('### ')) {
          return (
            <h3
              key={index}
              className="pt-2 font-display text-xl font-bold text-[#050914]"
            >
              {block.slice(4)}
            </h3>
          );
        }
        if (block.startsWith('## ')) {
          return (
            <h2
              key={index}
              className="pt-3 font-display text-2xl font-bold text-[#050914]"
            >
              {block.slice(3)}
            </h2>
          );
        }

        const lines = block.split('\n').map((l) => l.trim());
        const isBulletList = lines.every((l) => l.startsWith('- '));
        const isOrderedList = lines.every((l) => /^\d+\.\s/.test(l));

        if (isBulletList) {
          return (
            <ul key={index} className="list-disc space-y-2 pl-5">
              {lines.map((line, i) => (
                <li key={i}>{renderInlineBold(line.slice(2))}</li>
              ))}
            </ul>
          );
        }

        if (isOrderedList) {
          return (
            <ol key={index} className="list-decimal space-y-2 pl-5">
              {lines.map((line, i) => (
                <li key={i}>
                  {renderInlineBold(line.replace(/^\d+\.\s/, ''))}
                </li>
              ))}
            </ol>
          );
        }

        return (
          <p key={index} className="whitespace-pre-line">
            {renderInlineBold(block)}
          </p>
        );
      })}
    </div>
  );
}


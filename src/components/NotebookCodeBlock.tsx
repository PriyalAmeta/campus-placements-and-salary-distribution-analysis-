import type { ReactNode } from 'react';

interface NotebookCodeBlockProps {
  cellLabel?: string;
  code: string;
  children?: ReactNode;
  outputLabel?: string;
}

export function NotebookCodeBlock({
  cellLabel = 'Python',
  code,
  children,
  outputLabel = 'Output',
}: NotebookCodeBlockProps) {
  return (
    <div className="border border-neutral-200 bg-white overflow-hidden">
      <div className="flex items-center justify-between px-4 py-2 bg-[#F8F7F4] border-b border-neutral-200">
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-neutral-500">
          In · {cellLabel}
        </span>
        <span className="font-mono text-[11px] text-neutral-400">.ipynb</span>
      </div>

      <pre className="p-4 overflow-x-auto bg-[#0F1115] text-[#F3F4F6] font-mono text-[12.5px] leading-[1.65]">
        <code>{code}</code>
      </pre>

      {children && (
        <div className="border-t border-neutral-200 bg-[#FAF9F6] p-4">
          <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-neutral-400 mb-2.5">
            Out · {outputLabel}
          </p>
          {children}
        </div>
      )}
    </div>
  );
}

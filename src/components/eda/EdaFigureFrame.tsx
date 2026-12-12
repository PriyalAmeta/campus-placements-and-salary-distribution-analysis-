import { useState, type ReactNode } from 'react';

interface EdaFigureFrameProps {
  title: string;
  caption?: string;
  originalImageSrc?: string;
  originalImageAlt?: string;
  children: ReactNode;
}

export function EdaFigureFrame({
  title,
  caption,
  originalImageSrc,
  originalImageAlt,
  children,
}: EdaFigureFrameProps) {
  const [showOriginalPng, setShowOriginalPng] = useState(false);

  return (
    <figure className="border border-neutral-300 bg-[#FAF9F6]">
      <div className="px-4 sm:px-5 py-3 border-b border-neutral-300 bg-white flex flex-wrap items-center justify-between gap-3">
        <span className="font-report-heading text-base sm:text-lg text-[#0B0B0B]">{title}</span>

        {originalImageSrc && (
          <div className="flex items-center border border-[#0B0B0B]">
            <button
              type="button"
              onClick={() => setShowOriginalPng(false)}
              className={`px-2.5 py-1 text-[11px] font-bold cursor-pointer transition-colors ${
                !showOriginalPng
                  ? 'bg-[#0B0B0B] text-[#E2FF00]'
                  : 'bg-white text-[#0B0B0B] hover:bg-neutral-100'
              }`}
            >
              Report Chart
            </button>
            <button
              type="button"
              onClick={() => setShowOriginalPng(true)}
              className={`px-2.5 py-1 text-[11px] font-bold border-l border-[#0B0B0B] cursor-pointer transition-colors ${
                showOriginalPng
                  ? 'bg-[#0B0B0B] text-[#E2FF00]'
                  : 'bg-white text-[#0B0B0B] hover:bg-neutral-100'
              }`}
            >
              Notebook Output
            </button>
          </div>
        )}
      </div>

      <div className="p-3 sm:p-5 bg-[#FAF9F6]">
        {showOriginalPng && originalImageSrc ? (
          <div className="bg-white border border-neutral-300 p-3 flex flex-col items-center">
            <img
              src={originalImageSrc}
              alt={originalImageAlt ?? title}
              className="max-w-full h-auto object-contain"
            />
          </div>
        ) : (
          children
        )}
      </div>

      {caption && (
        <figcaption className="px-4 sm:px-5 py-2.5 border-t border-neutral-300 bg-white text-[13.5px] font-medium text-[#1A1A1A]">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

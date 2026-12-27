import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { GalleryBoard } from '../data/bakeryData';
import { SafeImage } from './SafeImage';

interface BoardsLightboxProps {
  boards: GalleryBoard[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

export function BoardsLightbox({
  boards,
  activeIndex,
  onClose,
  onNavigate,
}: BoardsLightboxProps) {
  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate((activeIndex + 1) % boards.length);
      if (e.key === 'ArrowLeft') onNavigate((activeIndex - 1 + boards.length) % boards.length);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, boards.length, onClose, onNavigate]);

  if (activeIndex === null) return null;
  const board = boards[activeIndex];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A1B18]/85 p-4 sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={board.title}
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-lg bg-[#FAF9F6] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#E4E2DA] px-5 py-3.5">
          <div>
            <h3 className="font-display text-xl font-semibold text-[#1A1B18]">{board.title}</h3>
            <p className="text-xs text-[#585B52]">
              {activeIndex + 1} / {boards.length} · In-store board & brochure
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-[#1A1B18] hover:bg-[#F2F1EC] cursor-pointer"
            aria-label="Close gallery"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="relative flex min-h-0 flex-1 items-center justify-center bg-[#F2F1EC] p-3 sm:p-6">
          <SafeImage
            src={board.image}
            alt={board.title}
            className="max-h-[62vh] w-auto max-w-full rounded object-contain"
            containerClassName="flex items-center justify-center h-[52vh] w-full"
            loading="eager"
          />

          <button
            type="button"
            onClick={() => onNavigate((activeIndex - 1 + boards.length) % boards.length)}
            className="absolute left-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-[#FAF9F6]/95 text-[#1A1B18] shadow-md transition-colors hover:bg-white cursor-pointer"
            aria-label="Previous board"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate((activeIndex + 1) % boards.length)}
            className="absolute right-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-[#FAF9F6]/95 text-[#1A1B18] shadow-md transition-colors hover:bg-white cursor-pointer"
            aria-label="Next board"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        <div className="border-t border-[#E4E2DA] bg-[#FAF9F6] px-5 py-3.5 text-sm text-[#585B52]">
          {board.caption}
        </div>
      </div>
    </div>
  );
}

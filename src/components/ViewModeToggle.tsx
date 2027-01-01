import { useMemo } from 'react';
import { Monitor, Smartphone } from 'lucide-react';

export type ViewMode = 'mobile' | 'desktop';

export function isPhoneDevice(): boolean {
  if (typeof window === 'undefined') return false;
  const ua = navigator.userAgent || '';
  const mobileUa = /Android.*Mobile|iPhone|iPod|BlackBerry|IEMobile|Opera Mini/i.test(ua);
  const coarseTouch =
    window.matchMedia?.('(pointer: coarse) and (hover: none)').matches ?? false;
  const smallPhysicalScreen = Math.min(window.screen.width, window.screen.height) < 768;
  return mobileUa || (coarseTouch && smallPhysicalScreen);
}

interface ViewModeToggleBarProps {
  viewMode: ViewMode;
  onChange: (mode: ViewMode) => void;
  barRef?: React.Ref<HTMLDivElement>;
}

export function ViewModeToggleBar({ viewMode, onChange, barRef }: ViewModeToggleBarProps) {
  return (
    <div
      ref={barRef}
      role="region"
      aria-label="Preview layout switcher"
      className="border-b border-[#E4E2DA] bg-[#F2F1EC] px-4 py-2"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-center gap-3">
        <span className="hidden text-xs font-medium text-[#585B52] sm:inline">View</span>
        <div
          role="group"
          aria-label="Toggle between mobile and desktop view"
          className="inline-flex items-center gap-1 rounded-md border border-[#D7D4C9] bg-[#FAF9F6] p-0.5"
        >
          <button
            type="button"
            onClick={() => onChange('mobile')}
            aria-pressed={viewMode === 'mobile'}
            className={`inline-flex h-8 items-center gap-1.5 whitespace-nowrap rounded px-3 text-xs font-medium transition-colors duration-150 cursor-pointer ${
              viewMode === 'mobile'
                ? 'bg-[#183D2A] text-[#FAF9F6]'
                : 'text-[#585B52] hover:bg-[#F2F1EC] hover:text-[#1A1B18]'
            }`}
          >
            <Smartphone className="h-3.5 w-3.5" strokeWidth={1.75} />
            <span>Mobile View</span>
          </button>

          <button
            type="button"
            onClick={() => onChange('desktop')}
            aria-pressed={viewMode === 'desktop'}
            className={`inline-flex h-8 items-center gap-1.5 whitespace-nowrap rounded px-3 text-xs font-medium transition-colors duration-150 cursor-pointer ${
              viewMode === 'desktop'
                ? 'bg-[#183D2A] text-[#FAF9F6]'
                : 'text-[#585B52] hover:bg-[#F2F1EC] hover:text-[#1A1B18]'
            }`}
          >
            <Monitor className="h-3.5 w-3.5" strokeWidth={1.75} />
            <span>Desktop View</span>
          </button>
        </div>
      </div>
    </div>
  );
}

interface ViewportPreviewFrameProps {
  mode: ViewMode;
  viewportWidth: number;
  viewportHeight: number;
  topBarHeight: number;
  fullBleed?: boolean;
}

const MOBILE_PREVIEW_WIDTH = 390;
const DESKTOP_PREVIEW_WIDTH = 1280;

export function ViewportPreviewFrame({
  mode,
  viewportWidth,
  viewportHeight,
  topBarHeight,
  fullBleed = false,
}: ViewportPreviewFrameProps) {
  const frameSrc = useMemo(() => {
    const params = new URLSearchParams(window.location.search);
    params.set('preview', 'frame');
    return `${window.location.pathname}?${params.toString()}${window.location.hash}`;
  }, []);

  const availableHeight = Math.max(360, viewportHeight - topBarHeight);

  if (mode === 'mobile') {
    // On a real phone whose browser forced a wide "Desktop site" viewport,
    // scale the 390px mobile layout edge-to-edge so no pinching or zooming is needed.
    if (fullBleed) {
      const scale = Math.max(1, viewportWidth / MOBILE_PREVIEW_WIDTH);
      const scaledHeight = Math.ceil(availableHeight / scale);

      return (
        <div className="flex-1 overflow-hidden bg-[#FAF9F6]">
          <div
            className="overflow-hidden bg-[#FAF9F6]"
            style={{
              width: `${MOBILE_PREVIEW_WIDTH}px`,
              height: `${scaledHeight}px`,
              transform: `scale(${scale})`,
              transformOrigin: 'top left',
            }}
          >
            <iframe
              src={frameSrc}
              title="Ajwa Bakery Cafe — Mobile View"
              className="h-full w-full border-0 bg-[#FAF9F6]"
            />
          </div>
        </div>
      );
    }

    const frameWidth = Math.min(MOBILE_PREVIEW_WIDTH, viewportWidth);
    const outerPadding = viewportWidth >= 640 ? 32 : 0;
    return (
      <div className="flex flex-1 items-stretch justify-center overflow-hidden bg-[#ECEAE2] px-0 sm:py-4">
        <div
          className="h-full overflow-hidden border border-[#D7D4C9] bg-[#FAF9F6] shadow-md sm:rounded-2xl"
          style={{
            width: `${frameWidth}px`,
            height: `${Math.max(360, availableHeight - outerPadding)}px`,
          }}
        >
          <iframe
            src={frameSrc}
            title="Ajwa Bakery Cafe — Mobile View"
            className="h-full w-full border-0 bg-[#FAF9F6]"
          />
        </div>
      </div>
    );
  }

  const scale = Math.min(1, viewportWidth / DESKTOP_PREVIEW_WIDTH);
  const scaledHeight = Math.ceil(availableHeight / scale);

  return (
    <div className="flex-1 overflow-hidden bg-[#ECEAE2]">
      <div
        className="overflow-hidden bg-[#FAF9F6]"
        style={{
          width: `${DESKTOP_PREVIEW_WIDTH}px`,
          height: `${scaledHeight}px`,
          transform: `scale(${scale})`,
          transformOrigin: 'top left',
        }}
      >
        <iframe
          src={frameSrc}
          title="Ajwa Bakery Cafe — Desktop View"
          className="h-full w-full border-0 bg-[#FAF9F6]"
        />
      </div>
    </div>
  );
}

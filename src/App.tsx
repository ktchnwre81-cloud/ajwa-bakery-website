import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { CAFE_INFO, GALLERY_BOARDS } from './data/bakeryData';
import { Navbar } from './components/Navbar';
import { MenuSection } from './components/MenuSection';
import { SourdoughSection } from './components/SourdoughSection';
import { GatheringsSection } from './components/GatheringsSection';
import { ReviewsAndVisitSection } from './components/ReviewsAndVisitSection';
import { OrderBagDrawer, type CartEntry } from './components/OrderBagDrawer';
import { BoardsLightbox } from './components/BoardsLightbox';
import { SafeImage } from './components/SafeImage';
import {
  ViewModeToggleBar,
  ViewportPreviewFrame,
  isPhoneDevice,
  type ViewMode,
} from './components/ViewModeToggle';

const STORAGE_KEY = 'ajwa_melawati_bag_v1';

const HERO_SLIDES = [
  {
    id: 'ribbon',
    label: 'Ribbon Pastry',
    caption: 'Chocolate & raspberry laminated croissant',
    src: '/assets/aistudio/unnamed_245c4756.webp',
    alt: 'Two flaky golden ribbon pastries with crimson raspberry stripes on a wooden tray',
  },
  {
    id: 'sourdough',
    label: 'Sourdough',
    caption: '14-hour naturally fermented country loaves',
    src: '/assets/aistudio/unnamed__1__ed7b2103.webp',
    alt: 'Freshly baked golden-crusted sourdough loaves cooling on a wire rack',
  },
  {
    id: 'cakes',
    label: 'Signature Cakes',
    caption: 'Whole ganache & birthday cakes made fresh',
    src: '/assets/aistudio/unnamed__18__9d616c54.webp',
    alt: 'Ajwa Bakery baker holding a whole sliced chocolate ganache cake',
  },
];

function loadSavedBag(): CartEntry[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is CartEntry =>
        typeof item?.id === 'string' &&
        typeof item?.name === 'string' &&
        typeof item?.price === 'number' &&
        typeof item?.quantity === 'number' &&
        item.quantity > 0,
    );
  } catch {
    return [];
  }
}

export default function App() {
  const isFramePreview = useMemo(
    () => new URLSearchParams(window.location.search).get('preview') === 'frame',
    [],
  );

  const [onPhone] = useState<boolean>(() => isPhoneDevice());

  const [viewport, setViewport] = useState(() => ({
    width: window.innerWidth,
    height: window.innerHeight,
  }));

  const [viewMode, setViewMode] = useState<ViewMode>(() =>
    isPhoneDevice() || window.innerWidth < 768 ? 'mobile' : 'desktop',
  );

  const [topBarHeight, setTopBarHeight] = useState(53);
  const toggleBarRef = useRef<HTMLDivElement | null>(null);

  const [bag, setBag] = useState<CartEntry[]>(() => loadSavedBag());
  const [bagOpen, setBagOpen] = useState(false);
  const [heroIndex, setHeroIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);

  const isNarrowViewport = viewport.width < 768;
  const showPreviewFrame =
    !isFramePreview &&
    ((viewMode === 'mobile' && !isNarrowViewport) ||
      (viewMode === 'desktop' && isNarrowViewport));

  useEffect(() => {
    const handleResize = () => {
      setViewport({ width: window.innerWidth, height: window.innerHeight });
      if (toggleBarRef.current) {
        setTopBarHeight(toggleBarRef.current.getBoundingClientRect().height);
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [showPreviewFrame]);

  useEffect(() => {
    const handleStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY) {
        setBag(loadSavedBag());
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(bag));
    } catch {
      // Ignore storage quota errors
    }
  }, [bag]);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleChangeViewMode = (nextMode: ViewMode) => {
    setBag(loadSavedBag());
    setViewMode(nextMode);
  };

  const cartCount = useMemo(() => bag.reduce((sum, item) => sum + item.quantity, 0), [bag]);

  const itemQuantities = useMemo(() => {
    const map: Record<string, number> = {};
    for (const item of bag) {
      map[item.id] = item.quantity;
    }
    return map;
  }, [bag]);

  const handleAddItem = (entry: {
    id: string;
    name: string;
    price: number;
    categoryLabel: string;
  }) => {
    setBag((prev) => {
      const existing = prev.find((i) => i.id === entry.id);
      if (existing) {
        return prev.map((i) => (i.id === entry.id ? { ...i, quantity: i.quantity + 1 } : i));
      }
      return [...prev, { ...entry, quantity: 1 }];
    });

    setRecentlyAddedId(entry.id);
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setRecentlyAddedId(null);
    }, 1100);
  };

  const handleUpdateQty = (id: string, delta: number) => {
    setBag((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, quantity: item.quantity + delta } : item))
        .filter((item) => item.quantity > 0),
    );
  };

  const handleRemoveItem = (id: string) => {
    setBag((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearBag = () => {
    setBag([]);
  };

  const activeSlide = HERO_SLIDES[heroIndex];

  if (showPreviewFrame) {
    return (
      <div className="flex h-[100dvh] flex-col overflow-hidden bg-[#FAF9F6] text-[#1A1B18]">
        <ViewModeToggleBar
          barRef={toggleBarRef}
          viewMode={viewMode}
          onChange={handleChangeViewMode}
        />
        <ViewportPreviewFrame
          mode={viewMode}
          viewportWidth={viewport.width}
          viewportHeight={viewport.height}
          topBarHeight={topBarHeight}
          fullBleed={onPhone && viewMode === 'mobile'}
        />
      </div>
    );
  }

  return (
    <div id="top" className="min-h-screen overflow-x-clip bg-[#FAF9F6] text-[#1A1B18]">
      {!isFramePreview && (
        <ViewModeToggleBar
          barRef={toggleBarRef}
          viewMode={viewMode}
          onChange={handleChangeViewMode}
        />
      )}
      <Navbar cartCount={cartCount} onOpenBag={() => setBagOpen(true)} />

      <main>
        {/* Main Storefront Header Banner */}
        <section
          aria-label="Ajwa Bakery storefront signage"
          className="w-full border-b border-[#D99A32] bg-[#E5A338]"
        >
          <div className="mx-auto max-w-6xl">
            <SafeImage
              src={CAFE_INFO.signage}
              alt="Ajwa Bakery — Kafe | Pastri | Sourdough storefront signage"
              loading="eager"
              className="block max-h-[420px] w-full object-contain object-center sm:max-h-[460px] lg:max-h-[500px]"
              containerClassName="flex h-[240px] w-full items-center justify-center sm:h-[340px]"
            />
          </div>
        </section>

        {/* Hero Split */}
        <section className="mx-auto max-w-6xl px-4 pb-12 pt-10 sm:px-6 sm:pt-12 lg:px-8 lg:pb-16 lg:pt-14">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Editorial Copy */}
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-xs font-medium text-[#585B52]">
                Melawati Square, Taman Melawati · Kuala Lumpur
              </p>

              <h1
                className="font-display text-balance mt-4 font-semibold leading-[1.06] tracking-tight text-[#1A1B18]"
                style={{ fontSize: 'clamp(2.65rem, 4.8vw, 4.35rem)' }}
              >
                Artisan Pastry & Slow-Fermented Sourdough
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#585B52]">
                A women-owned neighbourhood bakery cafe crafting laminated ribbon croissants, 14-hour naturally leavened loaves, celebration cakes, hearty cafe meals, and curated gathering boxes.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#menu"
                  className="inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-md bg-[#183D2A] px-6 text-sm font-medium text-[#FAF9F6] transition-colors duration-150 hover:bg-[#112D1F]"
                >
                  <span>Explore Menu</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                </a>

                <a
                  href="#gatherings"
                  className="inline-flex h-11 items-center whitespace-nowrap border-b border-[#183D2A]/40 px-1 text-sm font-medium text-[#183D2A] transition-colors hover:border-[#183D2A]"
                >
                  Gathering Boxes & Infaq
                </a>
              </div>

              {/* Subtle slide switcher */}
              <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#E4E2DA] pt-5">
                {HERO_SLIDES.map((slide, idx) => (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setHeroIndex(idx)}
                    className={`whitespace-nowrap pb-1 text-xs font-semibold transition-colors cursor-pointer ${
                      idx === heroIndex
                        ? 'border-b-2 border-[#B87D14] text-[#1A1B18]'
                        : 'border-b-2 border-transparent text-[#585B52] hover:text-[#1A1B18]'
                    }`}
                  >
                    0{idx + 1}. {slide.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Hero Focal Photograph */}
            <div className="flex flex-col lg:col-span-6">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-[#F2F1EC] lg:h-full lg:aspect-auto lg:min-h-[440px]">
                <SafeImage
                  key={activeSlide.id}
                  src={activeSlide.src}
                  alt={activeSlide.alt}
                  loading="eager"
                  className="h-full w-full object-cover transition-opacity duration-300"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1A1B18]/75 via-[#1A1B18]/25 to-transparent p-5">
                  <p className="font-display text-xl font-medium text-[#FAF9F6]">
                    {activeSlide.label}
                  </p>
                  <p className="text-xs text-[#FAF9F6]/85">{activeSlide.caption}</p>
                </div>
              </div>
            </div>
          </div>

          {/* 4-column full-width key facts strip */}
          <dl className="mt-12 grid grid-cols-2 gap-6 border-y border-[#E4E2DA] py-6 md:grid-cols-4">
            <div>
              <dt className="text-xs font-medium text-[#585B52]">Service Options</dt>
              <dd className="mt-1 text-sm font-semibold text-[#1A1B18]">
                Dine-in · Kerbside · Delivery
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-[#585B52]">Opening Hours</dt>
              <dd className="mt-1 text-sm font-semibold text-[#1A1B18]">
                {CAFE_INFO.hoursPrimary}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-[#585B52]">Average Spend</dt>
              <dd className="tabular-nums mt-1 text-sm font-semibold text-[#1A1B18]">
                {CAFE_INFO.priceRange}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-[#585B52]">Direct Order Line</dt>
              <dd className="mt-1">
                <a
                  href={`https://wa.me/${CAFE_INFO.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 tabular-nums text-sm font-semibold text-[#183D2A] hover:underline"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  <span>{CAFE_INFO.phoneDisplay}</span>
                </a>
              </dd>
            </div>
          </dl>
        </section>

        <MenuSection
          onAddItem={handleAddItem}
          recentlyAddedId={recentlyAddedId}
          itemQuantities={itemQuantities}
        />

        <SourdoughSection />

        <GatheringsSection
          onAddPackage={handleAddItem}
          recentlyAddedId={recentlyAddedId}
          onOpenBoard={(index) => setLightboxIndex(index)}
        />

        <ReviewsAndVisitSection />
      </main>

      <footer className="border-t border-[#E4E2DA] bg-[#183D2A] text-[#FAF9F6]">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <div className="flex items-center gap-4">
                <div className="h-14 w-14 overflow-hidden rounded-full bg-[#FAF9F6] p-0.5 shrink-0">
                  <SafeImage
                    src={CAFE_INFO.logo}
                    alt="Ajwa Bakery Taman Melawati seal logo"
                    className="h-full w-full rounded-full object-cover"
                  />
                </div>
                <div>
                  <p className="font-display text-2xl font-semibold tracking-tight text-[#FAF9F6]">
                    {CAFE_INFO.name}
                  </p>
                  <p className="text-xs text-[#FAF9F6]/75">
                    {CAFE_INFO.subtitle} · {CAFE_INFO.branch}
                  </p>
                </div>
              </div>
              <p className="mt-5 max-w-sm text-xs leading-relaxed text-[#FAF9F6]/75">
                {CAFE_INFO.address}
              </p>
            </div>

            <div className="md:col-span-3">
              <p className="text-xs font-semibold text-[#F7EEDC]">Explore</p>
              <ul className="mt-3 space-y-2 text-sm text-[#FAF9F6]/80">
                <li>
                  <a href="#menu" className="hover:text-white hover:underline">
                    Daily Menu
                  </a>
                </li>
                <li>
                  <a href="#sourdough" className="hover:text-white hover:underline">
                    Sourdough Craft
                  </a>
                </li>
                <li>
                  <a href="#gatherings" className="hover:text-white hover:underline">
                    Box Gathering & Infaq
                  </a>
                </li>
                <li>
                  <a href="#reviews" className="hover:text-white hover:underline">
                    Guest Reviews
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4">
              <p className="text-xs font-semibold text-[#F7EEDC]">Order & Contact</p>
              <div className="mt-3 space-y-2 text-sm text-[#FAF9F6]/85">
                <p>
                  <a href={CAFE_INFO.phoneHref} className="tabular-nums hover:underline">
                    {CAFE_INFO.phoneDisplay} (Taman Melawati)
                  </a>
                </p>
                <p className="text-xs text-[#FAF9F6]/70">
                  {CAFE_INFO.sisterOutlet}
                </p>
                <p className="text-xs text-[#FAF9F6]/70">
                  {CAFE_INFO.instagramHandle} · {CAFE_INFO.websiteLabel}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setBagOpen(true)}
                className="mt-5 inline-flex h-9 items-center gap-2 rounded-md border border-[#FAF9F6]/30 px-4 text-xs font-medium text-[#FAF9F6] transition-colors hover:bg-[#FAF9F6]/10 cursor-pointer"
              >
                <span>Open Order Bag</span>
                {cartCount > 0 && <span className="tabular-nums">({cartCount})</span>}
              </button>
            </div>
          </div>

          <div className="mt-12 flex flex-col justify-between gap-2 border-t border-[#FAF9F6]/15 pt-6 text-xs text-[#FAF9F6]/65 sm:flex-row">
            <p>© {new Date().getFullYear()} Ajwa Bakery Cafe · Taman Melawati, Kuala Lumpur</p>
            <p>Women-owned · Dine-in, Kerbside Pickup & No-Contact Delivery</p>
          </div>
        </div>
      </footer>

      <OrderBagDrawer
        open={bagOpen}
        items={bag}
        onClose={() => setBagOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearBag={handleClearBag}
      />

      <BoardsLightbox
        boards={GALLERY_BOARDS}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(nextIndex) => setLightboxIndex(nextIndex)}
      />
    </div>
  );
}

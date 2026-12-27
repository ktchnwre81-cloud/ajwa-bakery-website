import { ArrowUpRight, Check, Plus } from 'lucide-react';
import {
  GALLERY_BOARDS,
  GATHERING_PACKAGES,
  type GatheringPackage,
} from '../data/bakeryData';
import { SafeImage } from './SafeImage';

interface GatheringsSectionProps {
  onAddPackage: (pkg: { id: string; name: string; price: number; categoryLabel: string }) => void;
  recentlyAddedId: string | null;
  onOpenBoard: (index: number) => void;
}

export function GatheringsSection({
  onAddPackage,
  recentlyAddedId,
  onOpenBoard,
}: GatheringsSectionProps) {
  const handleAdd = (pkg: GatheringPackage) => {
    onAddPackage({
      id: pkg.id,
      name: `${pkg.title} (${pkg.priceLabel})`,
      price: pkg.numericPrice,
      categoryLabel: 'Gathering & Community',
    });
  };

  return (
    <section id="gatherings" className="scroll-mt-20 border-t border-[#E4E2DA] py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-[#585B52]">
            Catering · Celebrations · Community Giving
          </p>
          <h2 className="font-display text-balance mt-2 text-4xl font-semibold tracking-tight text-[#1A1B18] sm:text-5xl">
            Boxes Made for Sharing
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#585B52]">
            Whether you are hosting an office hi-tea, gifting family hampers, or sponsoring warm buns for local welfare homes through Infaq Tulus, every box is prepared fresh to order.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
          {GATHERING_PACKAGES.map((pkg) => {
            const justAdded = recentlyAddedId === pkg.id;
            return (
              <article
                key={pkg.id}
                className="flex h-full flex-col overflow-hidden rounded-lg border border-[#E4E2DA] bg-white"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#F2F1EC]">
                  <SafeImage src={pkg.image} alt={pkg.imageAlt} />
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs text-[#585B52]">{pkg.subtitle}</p>
                  <h3 className="font-display mt-1 text-3xl font-semibold text-[#1A1B18]">
                    {pkg.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#585B52]">
                    {pkg.description}
                  </p>

                  <ul className="mt-4 flex-1 space-y-2 border-t border-[#E4E2DA] pt-4 text-xs leading-relaxed text-[#585B52]">
                    {pkg.highlights.map((line) => (
                      <li key={line} className="flex gap-2">
                        <span className="text-[#B87D14]" aria-hidden="true">
                          ·
                        </span>
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 border-t border-[#E4E2DA] pt-4">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="tabular-nums text-base font-semibold text-[#1A1B18]">
                          {pkg.priceLabel}
                        </p>
                        <p className="text-[11px] text-[#585B52]">{pkg.leadTime}</p>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleAdd(pkg)}
                        className={`inline-flex h-9 items-center gap-1.5 whitespace-nowrap shrink-0 rounded-md px-3.5 text-xs font-medium transition-colors cursor-pointer ${
                          justAdded
                            ? 'bg-[#183D2A] text-[#FAF9F6]'
                            : 'bg-[#183D2A] text-[#FAF9F6] hover:bg-[#112D1F]'
                        }`}
                      >
                        {justAdded ? (
                          <>
                            <Check className="h-3.5 w-3.5" />
                            <span>Added</span>
                          </>
                        ) : (
                          <>
                            <Plus className="h-3.5 w-3.5" />
                            <span>Add to Bag</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Authentic In-Store Flyers & Menus Gallery Strip */}
        <div className="mt-16 border-t border-[#E4E2DA] pt-12">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h3 className="font-display text-3xl font-semibold text-[#1A1B18]">
                In-Store Menu Boards & Guides
              </h3>
              <p className="mt-1 text-sm text-[#585B52]">
                Select any board below to inspect full combo platters, cookie bundles, sourdough notes, and seasonal offers.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenBoard(0)}
              className="inline-flex h-10 items-center gap-1.5 self-start whitespace-nowrap rounded-md border border-[#D7D4C9] bg-white px-4 text-xs font-medium text-[#1A1B18] transition-colors hover:bg-[#F2F1EC] sm:self-auto cursor-pointer"
            >
              <span>View Full Gallery</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {GALLERY_BOARDS.slice(0, 5).map((board, index) => (
              <button
                key={board.id}
                type="button"
                onClick={() => onOpenBoard(index)}
                className="group flex flex-col text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#183D2A] cursor-pointer"
              >
                <div className="aspect-[3/4] w-full overflow-hidden rounded-md border border-[#E4E2DA] bg-[#F2F1EC]">
                  <SafeImage
                    src={board.image}
                    alt={board.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <span className="mt-2 line-clamp-1 text-xs font-medium text-[#1A1B18] group-hover:text-[#183D2A] group-hover:underline">
                  {board.title}
                </span>
              </button>
            ))}
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#585B52]">
            <span>More flyers:</span>
            {GALLERY_BOARDS.slice(5).map((board, offset) => (
              <button
                key={board.id}
                type="button"
                onClick={() => onOpenBoard(5 + offset)}
                className="font-medium text-[#183D2A] underline-offset-4 hover:underline cursor-pointer"
              >
                {board.title}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

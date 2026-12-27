import { useState } from 'react';
import {
  SOURDOUGH_BENEFITS,
  SOURDOUGH_CARE,
  SOURDOUGH_SPREADS,
} from '../data/bakeryData';
import { SafeImage } from './SafeImage';

export function SourdoughSection() {
  const [tab, setTab] = useState<'why' | 'care'>('why');
  const activeNotes = tab === 'why' ? SOURDOUGH_BENEFITS : SOURDOUGH_CARE;

  return (
    <section
      id="sourdough"
      className="scroll-mt-20 border-t border-[#E4E2DA] bg-[#F2F1EC] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Photos */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-6 lg:flex lg:flex-col">
            <div className="aspect-[4/3] overflow-hidden rounded-lg bg-[#E7E5DC] lg:flex-1">
              <SafeImage
                src="/assets/aistudio/unnamed__1__ed7b2103.webp"
                alt="Naturally fermented artisan sourdough loaves cooling on a wire rack"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="aspect-[4/3] overflow-hidden rounded-lg bg-[#E7E5DC] sm:aspect-[4/3] lg:aspect-[16/9]">
              <SafeImage
                src="/assets/aistudio/unnamed__4__cb22467e.webp"
                alt="Warm sliced sourdough toast served alongside soft eggs, chili oil, and butter"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          {/* Craft Copy & Interactive Toggle */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="text-xs font-medium text-[#585B52]">
                Wild Yeast Craft · 14-Hour Fermentation
              </p>
              <h2 className="font-display text-balance mt-2 text-4xl font-semibold tracking-tight text-[#1A1B18] sm:text-5xl">
                Naturally Fermented Sourdough
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#585B52]">
                Every loaf begins with flour, water, salt, and patience — fermented slowly for 14 hours with zero commercial yeast or preservatives for a blistered crust, chewy crumb, and gut-friendly character.
              </p>
              <p className="mt-2 text-xs text-[#585B52]">
                Baked varieties: Country White · Wholemeal · Sweet Potato · Jalapeno Cheese · Pumpkin · Tempe (600g loaves from RM 18–28)
              </p>

              {/* Toggle tabs */}
              <div
                className="mt-7 inline-flex items-center gap-1 rounded-md bg-[#E4E2DA] p-1"
                role="tablist"
                aria-label="Sourdough guide"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={tab === 'why'}
                  onClick={() => setTab('why')}
                  className={`h-9 whitespace-nowrap rounded px-4 text-xs font-semibold transition-colors cursor-pointer ${
                    tab === 'why'
                      ? 'bg-[#FAF9F6] text-[#183D2A] shadow-xs'
                      : 'text-[#585B52] hover:text-[#1A1B18]'
                  }`}
                >
                  Why Sourdough
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={tab === 'care'}
                  onClick={() => setTab('care')}
                  className={`h-9 whitespace-nowrap rounded px-4 text-xs font-semibold transition-colors cursor-pointer ${
                    tab === 'care'
                      ? 'bg-[#FAF9F6] text-[#183D2A] shadow-xs'
                      : 'text-[#585B52] hover:text-[#1A1B18]'
                  }`}
                >
                  Storage & Reheating
                </button>
              </div>

              <div className="mt-6 divide-y divide-[#D7D4C9] border-y border-[#D7D4C9]">
                {activeNotes.map((item, idx) => (
                  <div key={item.title} className="grid grid-cols-[2rem_1fr] gap-3 py-4">
                    <span className="tabular-nums pt-0.5 text-xs font-semibold text-[#B87D14]">
                      0{idx + 1}.
                    </span>
                    <div>
                      <h3 className="font-sans text-sm font-semibold text-[#1A1B18]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-[#585B52]">{item.body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Best pairing spreads */}
            <div className="mt-8 pt-2">
              <p className="text-xs font-semibold text-[#1A1B18]">House Pairing Spreads</p>
              <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {SOURDOUGH_SPREADS.map((spread) => (
                  <div key={spread.name} className="border-t border-[#183D2A]/25 pt-2.5">
                    <p className="text-xs font-semibold text-[#183D2A]">{spread.name}</p>
                    <p className="mt-1 text-xs leading-relaxed text-[#585B52]">{spread.note}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

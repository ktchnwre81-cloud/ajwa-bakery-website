import { useMemo, useState } from 'react';
import { Check, Plus, Search, X } from 'lucide-react';
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  type MenuCategory,
  type MenuItem,
} from '../data/bakeryData';
import { SafeImage } from './SafeImage';

interface MenuSectionProps {
  onAddItem: (item: { id: string; name: string; price: number; categoryLabel: string }) => void;
  recentlyAddedId: string | null;
  itemQuantities: Record<string, number>;
}

export function MenuSection({
  onAddItem,
  recentlyAddedId,
  itemQuantities,
}: MenuSectionProps) {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
      const matchesQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, searchQuery]);

  const featuredPhotographed = useMemo(
    () => filteredItems.filter((item) => Boolean(item.image)),
    [filteredItems],
  );

  const ledgerItems = useMemo(
    () => filteredItems.filter((item) => !item.image),
    [filteredItems],
  );

  const groupedLedger = useMemo(() => {
    const groups = new Map<string, MenuItem[]>();
    for (const item of ledgerItems) {
      const list = groups.get(item.category) ?? [];
      list.push(item);
      groups.set(item.category, list);
    }
    return Array.from(groups.entries());
  }, [ledgerItems]);

  const handleAdd = (item: MenuItem) => {
    onAddItem({
      id: item.id,
      name: item.name,
      price: item.price,
      categoryLabel: item.category,
    });
  };

  return (
    <section id="menu" className="scroll-mt-20 border-t border-[#E4E2DA] py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="text-xs font-medium text-[#585B52]">Daily Menu · Taman Melawati</p>
            <h2 className="font-display text-balance mt-2 text-4xl font-semibold tracking-tight text-[#1A1B18] sm:text-5xl">
              Baked Fresh, Served Warm
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#585B52]">
              Browse laminated croissants, 14-hour sourdough loaves, prepack cakes, sharing boxes, hot cafe meals, and handcrafted beverages.
            </p>
          </div>

          <div className="relative w-full md:w-72">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#585B52]"
              strokeWidth={1.75}
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search pastry, sourdough, drinks..."
              aria-label="Search menu items"
              className="h-10 w-full rounded-md border border-[#D7D4C9] bg-white pl-9 pr-9 text-sm text-[#1A1B18] placeholder:text-[#585B52]/70 focus:border-[#183D2A] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-[#585B52] hover:text-[#1A1B18] cursor-pointer"
                aria-label="Clear search"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Category segmented control */}
        <div
          className="mt-8 flex items-center gap-1.5 overflow-x-auto pb-2"
          role="tablist"
          aria-label="Filter menu by category"
        >
          {MENU_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`h-10 whitespace-nowrap shrink-0 rounded-md px-4 text-sm font-medium transition-colors duration-150 cursor-pointer ${
                  isActive
                    ? 'bg-[#183D2A] text-[#FAF9F6]'
                    : 'bg-[#F2F1EC] text-[#585B52] hover:bg-[#E7E5DC] hover:text-[#1A1B18]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {filteredItems.length === 0 ? (
          <div className="mt-12 rounded-lg border border-[#E4E2DA] bg-white px-6 py-14 text-center">
            <p className="font-display text-2xl font-semibold text-[#1A1B18]">
              No matching menu items
            </p>
            <p className="mt-2 text-sm text-[#585B52]">
              Try searching for croissant, sourdough, brownie, lasagna, or latte.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('All');
              }}
              className="mt-5 h-10 rounded-md bg-[#183D2A] px-5 text-sm font-medium text-[#FAF9F6] hover:bg-[#112D1F] cursor-pointer"
            >
              Show Full Menu
            </button>
          </div>
        ) : (
          <>
            {/* Featured Photographed Grid */}
            {featuredPhotographed.length > 0 && (
              <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
                {featuredPhotographed.map((item) => {
                  const qty = itemQuantities[item.id] ?? 0;
                  const justAdded = recentlyAddedId === item.id;
                  return (
                    <article
                      key={item.id}
                      className="group flex h-full flex-col overflow-hidden rounded-lg border border-[#E4E2DA] bg-white transition-transform duration-200 hover:-translate-y-0.5"
                    >
                      <div className="aspect-[4/3] w-full overflow-hidden bg-[#F2F1EC]">
                        <SafeImage
                          key={item.image}
                          src={item.image!}
                          alt={item.imageAlt ?? item.name}
                          loading="eager"
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                      </div>

                      <div className="flex flex-1 flex-col p-5">
                        <div className="flex items-center gap-2 text-xs text-[#585B52]">
                          <span>{item.category}</span>
                          {item.note && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="truncate">{item.note}</span>
                            </>
                          )}
                        </div>

                        <h3 className="font-display mt-1.5 text-2xl font-semibold leading-snug text-[#1A1B18]">
                          {item.name}
                        </h3>

                        <p className="mt-2 flex-1 text-sm leading-relaxed text-[#585B52]">
                          {item.description}
                        </p>

                        <div className="mt-5 flex items-center justify-between border-t border-[#E4E2DA] pt-4">
                          <span className="tabular-nums text-base font-semibold text-[#1A1B18]">
                            RM {item.price.toFixed(2)}
                          </span>

                          <button
                            type="button"
                            onClick={() => handleAdd(item)}
                            className={`inline-flex h-9 items-center gap-1.5 whitespace-nowrap shrink-0 rounded-md px-3.5 text-xs font-medium transition-colors duration-150 cursor-pointer ${
                              justAdded
                                ? 'bg-[#183D2A] text-[#FAF9F6]'
                                : 'bg-[#F2F1EC] text-[#1A1B18] hover:bg-[#183D2A] hover:text-[#FAF9F6]'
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
                                <span>Add{qty > 0 ? ` (${qty})` : ''}</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}

            {/* Ledger List for additional items & beverages */}
            {groupedLedger.length > 0 && (
              <div className={featuredPhotographed.length > 0 ? 'mt-16' : 'mt-10'}>
                <div className="grid grid-cols-1 gap-x-12 gap-y-12 lg:grid-cols-2">
                  {groupedLedger.map(([category, items]) => (
                    <div key={category}>
                      <div className="flex items-baseline justify-between border-b border-[#1A1B18] pb-2.5">
                        <h3 className="font-display text-2xl font-semibold text-[#1A1B18]">
                          {category === 'Drinks' ? 'Coffee, Frappes & Refreshers' : `More ${category}`}
                        </h3>
                        <span className="tabular-nums text-xs text-[#585B52]">
                          {items.length} {items.length === 1 ? 'item' : 'items'}
                        </span>
                      </div>

                      <ul className="divide-y divide-[#E4E2DA]">
                        {items.map((item) => {
                          const qty = itemQuantities[item.id] ?? 0;
                          const justAdded = recentlyAddedId === item.id;
                          return (
                            <li
                              key={item.id}
                              className="flex items-start justify-between gap-4 py-4"
                            >
                              <div className="min-w-0 flex-1">
                                <p className="text-sm font-semibold text-[#1A1B18]">{item.name}</p>
                                <p className="mt-1 text-xs leading-relaxed text-[#585B52]">
                                  {item.description}
                                </p>
                              </div>

                              <div className="flex items-center gap-3 shrink-0 pt-0.5">
                                <span className="tabular-nums text-sm font-semibold text-[#1A1B18]">
                                  RM {item.price.toFixed(2)}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => handleAdd(item)}
                                  className={`inline-flex h-8 min-w-[68px] items-center justify-center gap-1 whitespace-nowrap rounded-md px-2.5 text-xs font-medium transition-colors cursor-pointer ${
                                    justAdded
                                      ? 'bg-[#183D2A] text-[#FAF9F6]'
                                      : 'border border-[#D7D4C9] bg-white text-[#1A1B18] hover:border-[#183D2A] hover:bg-[#183D2A] hover:text-[#FAF9F6]'
                                  }`}
                                  aria-label={`Add ${item.name} to order bag`}
                                >
                                  {justAdded ? (
                                    <Check className="h-3.5 w-3.5" />
                                  ) : (
                                    <>
                                      <Plus className="h-3 w-3" />
                                      <span>{qty > 0 ? qty : 'Add'}</span>
                                    </>
                                  )}
                                </button>
                              </div>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}

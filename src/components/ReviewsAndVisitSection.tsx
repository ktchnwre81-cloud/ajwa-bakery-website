import { useState } from 'react';
import { Check, Copy, ExternalLink, MapPin, Phone, Share2, Star } from 'lucide-react';
import { CAFE_AMENITIES, CAFE_INFO, REVIEWS } from '../data/bakeryData';
import { SafeImage } from './SafeImage';

export function ReviewsAndVisitSection() {
  const [copiedAddress, setCopiedAddress] = useState(false);
  const [sharedFeedback, setSharedFeedback] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(CAFE_INFO.address);
      setCopiedAddress(true);
      window.setTimeout(() => setCopiedAddress(false), 2000);
    } catch {
      setCopiedAddress(false);
    }
  };

  const handleShare = async () => {
    const shareText = `${CAFE_INFO.name} — ${CAFE_INFO.address} · Tel: ${CAFE_INFO.phoneDisplay}`;
    if (navigator.share) {
      try {
        await navigator.share({
          title: CAFE_INFO.name,
          text: shareText,
          url: window.location.href,
        });
        return;
      } catch {
        // Fallback to clipboard
      }
    }
    try {
      await navigator.clipboard.writeText(`${shareText} (${CAFE_INFO.mapsUrl})`);
      setSharedFeedback(true);
      window.setTimeout(() => setSharedFeedback(false), 2200);
    } catch {
      setSharedFeedback(false);
    }
  };

  return (
    <>
      {/* Guest Reviews */}
      <section
        id="reviews"
        className="scroll-mt-20 border-t border-[#E4E2DA] bg-[#F2F1EC] py-20 lg:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-medium text-[#585B52]">
                Guest Perspectives · Google Reviews
              </p>
              <h2 className="font-display mt-2 text-4xl font-semibold tracking-tight text-[#1A1B18] sm:text-5xl">
                Warm Tables, Returning Guests
              </h2>
            </div>
            <p className="text-sm text-[#585B52]">
              {CAFE_INFO.priceRange} · {CAFE_INFO.priceReportCount}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {REVIEWS.map((review) => (
              <figure
                key={review.id}
                className="flex h-full flex-col justify-between rounded-lg border border-[#E4E2DA] bg-[#FAF9F6] p-6"
              >
                <div>
                  <div
                    className="flex items-center gap-0.5 text-[#B87D14]"
                    aria-label={`${review.rating} out of 5 stars`}
                  >
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-4 w-4"
                        fill={i < review.rating ? 'currentColor' : 'none'}
                        strokeWidth={1.75}
                      />
                    ))}
                  </div>

                  <blockquote className="mt-4 text-sm leading-relaxed text-[#1A1B18]">
                    “{review.quote}”
                  </blockquote>
                </div>

                <figcaption className="mt-6 border-t border-[#E4E2DA] pt-4">
                  <p className="text-sm font-semibold text-[#1A1B18]">{review.author}</p>
                  <p className="mt-0.5 text-xs text-[#585B52]">
                    {review.meta} · {review.timeAgo}
                  </p>
                  <p className="mt-1 text-xs text-[#585B52]">{review.details}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Visit & Storefront */}
      <section id="visit" className="scroll-mt-20 border-t border-[#E4E2DA] py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-between lg:col-span-6">
              <div>
                <p className="text-xs font-medium text-[#585B52]">
                  Taman Melawati · Identifies as Women-Owned
                </p>
                <h2 className="font-display mt-2 text-4xl font-semibold tracking-tight text-[#1A1B18] sm:text-5xl">
                  Visit Melawati Square
                </h2>

                <dl className="mt-8 space-y-5 border-y border-[#E4E2DA] py-6 text-sm">
                  <div className="grid grid-cols-[5.5rem_1fr] gap-4">
                    <dt className="font-medium text-[#585B52]">Address</dt>
                    <dd className="leading-relaxed text-[#1A1B18]">{CAFE_INFO.address}</dd>
                  </div>

                  <div className="grid grid-cols-[5.5rem_1fr] gap-4">
                    <dt className="font-medium text-[#585B52]">Hours</dt>
                    <dd className="text-[#1A1B18]">
                      <span className="font-semibold">{CAFE_INFO.hoursPrimary}</span>
                      <p className="mt-1 text-xs leading-relaxed text-[#585B52]">
                        {CAFE_INFO.hoursNote}
                      </p>
                    </dd>
                  </div>

                  <div className="grid grid-cols-[5.5rem_1fr] gap-4">
                    <dt className="pt-1 font-medium text-[#585B52]">Phone</dt>
                    <dd>
                      <div className="grid max-w-sm grid-cols-2 gap-3">
                        <figure className="overflow-hidden rounded-md border border-[#E4E2DA] bg-white">
                          <div className="aspect-[3/4] w-full overflow-hidden bg-[#F2F1EC]">
                            <SafeImage
                              src="/assets/aistudio/melawati_21e2a2d1.webp"
                              alt="Ajwa Bakery Taman Melawati storefront with yellow signage reading Kafe, Pastri, Sourdough"
                              loading="eager"
                              className="h-full w-full object-cover object-center"
                            />
                          </div>
                          <figcaption className="border-t border-[#E4E2DA] px-2.5 py-2">
                            <a
                              href="tel:+60138040530"
                              className="flex flex-col gap-0.5 text-[#1A1B18] transition-colors hover:text-[#183D2A]"
                            >
                              <span className="text-[11px] font-semibold leading-tight">
                                Taman Melawati
                              </span>
                              <span className="inline-flex items-center gap-1 tabular-nums text-[11px] font-medium text-[#183D2A]">
                                <Phone className="h-2.5 w-2.5 shrink-0" strokeWidth={1.75} />
                                <span>013-804 0530</span>
                              </span>
                            </a>
                          </figcaption>
                        </figure>

                        <figure className="overflow-hidden rounded-md border border-[#E4E2DA] bg-white">
                          <div className="aspect-[3/4] w-full overflow-hidden bg-[#F2F1EC]">
                            <SafeImage
                              src="/assets/aistudio/k.daman_58171c78.webp"
                              alt="Ajwa Bakery Kota Damansara storefront with yellow signage reading Pastri & Kopi"
                              loading="eager"
                              className="h-full w-full object-cover object-center"
                            />
                          </div>
                          <figcaption className="border-t border-[#E4E2DA] px-2.5 py-2">
                            <a
                              href="tel:+60122340530"
                              className="flex flex-col gap-0.5 text-[#1A1B18] transition-colors hover:text-[#183D2A]"
                            >
                              <span className="text-[11px] font-semibold leading-tight">
                                Kota Damansara
                              </span>
                              <span className="inline-flex items-center gap-1 tabular-nums text-[11px] font-medium text-[#183D2A]">
                                <Phone className="h-2.5 w-2.5 shrink-0" strokeWidth={1.75} />
                                <span>012-234 0530</span>
                              </span>
                            </a>
                          </figcaption>
                        </figure>
                      </div>
                    </dd>
                  </div>

                  <div className="grid grid-cols-[5.5rem_1fr] gap-4">
                    <dt className="font-medium text-[#585B52]">Spend</dt>
                    <dd className="text-[#1A1B18]">
                      {CAFE_INFO.priceRange}{' '}
                      <span className="text-xs text-[#585B52]">
                        · {CAFE_INFO.priceReportCount}
                      </span>
                    </dd>
                  </div>
                </dl>

                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={CAFE_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center gap-2 whitespace-nowrap rounded-md bg-[#183D2A] px-5 text-sm font-medium text-[#FAF9F6] transition-colors hover:bg-[#112D1F]"
                  >
                    <MapPin className="h-4 w-4" />
                    <span>Directions</span>
                    <ExternalLink className="h-3.5 w-3.5 opacity-80" />
                  </a>

                  <a
                    href={CAFE_INFO.phoneHref}
                    className="inline-flex h-10 items-center gap-2 whitespace-nowrap rounded-md border border-[#D7D4C9] bg-white px-4 text-sm font-medium text-[#1A1B18] transition-colors hover:bg-[#F2F1EC]"
                  >
                    <Phone className="h-4 w-4" />
                    <span>Call Cafe</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyAddress}
                    className="inline-flex h-10 items-center gap-2 whitespace-nowrap rounded-md border border-[#D7D4C9] bg-white px-4 text-sm font-medium text-[#1A1B18] transition-colors hover:bg-[#F2F1EC] cursor-pointer"
                  >
                    {copiedAddress ? (
                      <Check className="h-4 w-4 text-[#183D2A]" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                    <span>{copiedAddress ? 'Copied' : 'Copy Address'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleShare}
                    className="inline-flex h-10 items-center gap-2 whitespace-nowrap rounded-md border border-[#D7D4C9] bg-white px-4 text-sm font-medium text-[#1A1B18] transition-colors hover:bg-[#F2F1EC] cursor-pointer"
                  >
                    {sharedFeedback ? (
                      <Check className="h-4 w-4 text-[#183D2A]" />
                    ) : (
                      <Share2 className="h-4 w-4" />
                    )}
                    <span>{sharedFeedback ? 'Link Copied' : 'Share'}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Storefront Signage Photo */}
            <div className="flex flex-col gap-6 lg:col-span-6">
              <div className="aspect-[16/9] overflow-hidden rounded-lg border border-[#E4E2DA] bg-[#F2F1EC]">
                <SafeImage
                  src={CAFE_INFO.signage}
                  alt="Ajwa Bakery Taman Melawati golden corrugated signage reading Kafe, Pastri, Sourdough"
                  className="h-full w-full object-cover"
                />
              </div>

              {/* Amenities & Accessibility */}
              <div className="grid grid-cols-1 gap-x-8 gap-y-6 border-t border-[#E4E2DA] pt-6 sm:grid-cols-2">
                {CAFE_AMENITIES.map((group) => (
                  <div key={group.heading}>
                    <h3 className="font-sans text-xs font-semibold text-[#1A1B18]">
                      {group.heading}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#585B52]">
                      {group.items.join(' · ')}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

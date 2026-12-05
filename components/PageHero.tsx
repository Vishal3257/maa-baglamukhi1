interface PageHeroProps {
  badge?: string;
  title: string;
  subtitle: string;
  ctaText?: string;
  ctaHref?: string;
}

export default function PageHero({
  badge = "✨ माँ बगलामुखी की कृपा से ✨",
  title,
  subtitle,
  ctaText = "Book Now →",
  ctaHref = "#booking-form",
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-amber-500/25 bg-gradient-to-b from-[#3a0505] via-[#260303] to-[#1c0202] py-12 sm:py-16 px-4 text-center">
      <div className="max-w-4xl mx-auto space-y-4">
        <p className="inline-block text-xs sm:text-sm font-semibold tracking-wide text-amber-300 bg-amber-400/10 border border-amber-400/30 px-4 py-1 rounded-full">
          {badge}
        </p>

        <h1 className="text-2xl sm:text-4xl md:text-5xl font-extrabold text-amber-300 leading-tight">
          {title}
        </h1>

        <p className="text-sm sm:text-lg text-amber-100/90 max-w-2xl mx-auto leading-relaxed">
          {subtitle}
        </p>

        {ctaText && (
          <div className="pt-3">
            <a
              href={ctaHref}
              className="inline-flex items-center justify-center bg-amber-400 hover:bg-amber-300 text-red-950 font-bold px-6 py-3 rounded-xl shadow-md transition text-sm sm:text-base"
            >
              {ctaText}
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
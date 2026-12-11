import { Link } from 'react-router-dom';
import { ExternalLink } from 'lucide-react';
import { useLang } from '@/hooks/useLang';
import { useReveal } from '@/hooks/useReveal';
import { siteImages } from '@/data/images';
import { contactInfo } from '@/data/services';
import PageHero from '@/components/PageHero';

export default function Booking() {
  const { lang, t } = useLang();
  const ref = useReveal<HTMLDivElement>();

  const openLabel =
    lang === 'fr'
      ? 'Ouvrir le moteur de réservation dans un nouvel onglet'
      : lang === 'ar'
        ? 'فتح محرك الحجز في تبويب جديد'
        : 'Open the booking engine in a new tab';

  return (
    <div ref={ref}>
      <PageHero image={siteImages.courtyard4} title={t.booking.title} subtitle={t.booking.subtitle} />

      <section className="py-16 md:py-24 bg-[#faf8f5]">
        <div className="container-max section-padding">
          <div className="reveal bg-white shadow-xl">
            <iframe
              src={contactInfo.bookingUrl}
              title="Riad Viewpoint — Booking"
              className="w-full border-0"
              style={{ height: 'min(1100px, 90vh)', minHeight: 640 }}
              loading="lazy"
              allow="payment"
            />
          </div>

          <div className="reveal mt-8 flex flex-col items-center gap-6 text-center">
            <a
              href={contactInfo.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline"
            >
              <ExternalLink className="w-4 h-4" />
              {openLabel}
            </a>
            <div className="flex flex-wrap justify-center gap-x-8 gap-y-2">
              <Link to="/rooms" className="text-sm text-[#c17b5a] hover:underline">{t.nav.rooms} →</Link>
              <Link to="/services" className="text-sm text-[#c17b5a] hover:underline">{t.nav.services} →</Link>
              <Link to="/contact" className="text-sm text-[#c17b5a] hover:underline">{t.nav.contact} →</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

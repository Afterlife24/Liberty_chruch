import MapsLink from './MapsLink';
import { GAER_MAP_QUERY } from '../data/locations';
import SectionTitle from './SectionTitle';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useSwipe } from './useSwipe';
import ChristmasLightbox from './ChristmasLightbox';

interface CardProps {
  image: string;
  label: string;
  title: string;
  lightboxKey?: string;
  externalLink?: string;
  pageLink?: string;
}

// ── Lightbox content ─────────────────────────────────────────────────────────

const lightboxContent: Record<string, React.ReactNode> = {
  'churchsuite': (
    <div className="space-y-4 text-gray-700 text-base leading-relaxed">
      <p>ChurchSuite is our church management system where you can manage your details, sign up for groups and events, and stay connected with the life of the church.</p>
      <a
        href="https://libertychurchwales.churchsuite.com"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block bg-gray-900 text-white font-condensed font-bold uppercase tracking-widest px-6 py-3 rounded-md hover:bg-black transition-colors"
      >
        Login to ChurchSuite &#x2197;
      </a>
    </div>
  ),
  'liberty-groups': (
    <div className="space-y-4 text-gray-700 text-base leading-relaxed">
      <p>Creating places and spaces to belong, grow, connect and find freedom in God.</p>
      <p>At Liberty, we believe the Church is not defined by a building or a Sunday meeting, but by people living life together on mission. Liberty Groups are how we disciple, care, and mobilise people.</p>
      <p>In a world of isolation and hurry, Liberty Groups create spaces of transformation where you are known, loved, discipled, and mobilised. Whether you are around a dinner table, opening Scripture, praying with friends, or serving your city, you are being the church.</p>
      <p>Each Liberty Group has a different focus, but all share the same purpose: to see people formed in Christ and sent with purpose.</p>
      <p className="font-semibold text-gray-900"><a href="https://libertychurchwales.churchsuite.com/-/smallgroups/3c0f6ccb-b2f2-4f2c-9598-0c30696f99e4" target="_blank" rel="noopener noreferrer" className="underline hover:text-gray-600 transition-colors">Click here to sign up to a Liberty Group!</a></p>
    </div>
  ),
  'liberty-kids': (
    <div className="space-y-4 text-gray-700 text-base leading-relaxed">
      <p>Liberty Kids runs during our Sunday morning services! Sunday mornings are action packed and full of fun! They will learn about who God is, who God says they are and how to walk with Him!</p>
      <p>During the morning we also love to break up into small groups based on their ages to connect, dive deeper into what they are learning and pray together.</p>
      <p className="font-semibold text-gray-900">Come and meet our team at the registration table on a Sunday to find out more and register your kids!</p>
      <div className="border-t border-gray-100 pt-4">
        <h4 className="font-condensed font-black text-lg uppercase text-gray-900 mb-2">Kids (Nursery – Year 6)</h4>
        <p>Liberty Kids runs for children in Nursery (not rising 3's) to Year 6. During the morning, we start our programme together and then split into age groups, where we can tailor our teaching, games etc. to their specific ages.</p>
        <p className="mt-3">Please send your kids with labelled water bottles and sunscreen on when it is sunny as we love to play games outside when we can!</p>
      </div>
      <div className="border-t border-gray-100 pt-4">
        <h4 className="font-condensed font-black text-lg uppercase text-gray-900 mb-2">Unmanned Crèche - Gaer Hub</h4>
        <p>We have a crèche room available for parents and carers who would like to take their little ones out of the service. You are free to go in and out of this space as much as you need.</p>
        <p className="mt-3">The room is positioned off of the main auditorium.</p>
      </div>
    </div>
  ),
  'prayer-teaching': (
    <div className="space-y-4 text-gray-700 text-base leading-relaxed">
      <p>Gather with us on a Tuesday evening to dig deeper into the Word of God, exploring key Biblical principles and life-giving truths. Then join us for a time of prayer, as we gather in one accord to seek His face.</p>
      <p className="font-semibold text-gray-900">Look out for dates in our upcoming events.</p>
    </div>
  ),
  'real-men': (
    <div className="space-y-4 text-gray-700 text-base leading-relaxed">
      <p>A chance to grow together as men, to encourage one another to go after all that God has for us. Build friendships, grow in faith and discover what it means to be a real man of God.</p>
      <p className="font-semibold text-gray-900">Keep an eye on our calendar to see when we are next gathering!</p>
    </div>
  ),
  'refresh-women': (
    <div className="space-y-4 text-gray-700 text-base leading-relaxed">
      <p>Join us as women as we get together, dive into the Word, worship &amp; have fun!</p>
      <p className="font-semibold text-gray-900">Keep an eye on our calendar to see when we are next gathering!</p>
    </div>
  ),
  'coffee-house': (
    <div className="space-y-4 text-gray-700 text-base leading-relaxed">
      <div>
        <h4 className="font-condensed font-black text-lg uppercase text-gray-900 mb-2">Opening Times</h4>
        <p>Monday – Friday</p>
        <p className="font-semibold text-gray-900">8:30am – 3pm</p>
      </div>
      <div className="border-t border-gray-100 pt-4">
        <p className="text-gray-600">Liberty Church, Gaer Park Drive, Newport, NP20 3NN</p>
        <MapsLink query={GAER_MAP_QUERY} />
      </div>
      <div className="border-t border-gray-100 pt-4">
        <h4 className="font-condensed font-black text-lg uppercase text-gray-900 mb-2">Follow Us</h4>
        <div className="flex flex-col gap-1">
          <a href="https://www.instagram.com/thecoffeehouse.uk" target="_blank" rel="noopener noreferrer" className="text-gray-900 underline hover:text-gray-600 transition-colors">Instagram: thecoffeehouse.uk</a>
          <a href="https://www.facebook.com/thecoffeehouse.uk" target="_blank" rel="noopener noreferrer" className="text-gray-900 underline hover:text-gray-600 transition-colors">Facebook: thecoffeehouse.uk</a>
        </div>
      </div>
    </div>
  ),
  'young-adults': (
    <div className="space-y-4 text-gray-700 text-base leading-relaxed">
      <p>Join with other young adults, aged 18-35, as we develop connections, build relationally and grow community together.</p>
      <p className="font-semibold text-gray-900">Watch out for upcoming dates for your diary.</p>
    </div>
  ),
  'youth': (
    <div className="space-y-4 text-gray-700 text-base leading-relaxed">
      <p>"We're passionate about the young people in our city and are sold out in our desire to become a group of people who 'love God &amp; love people passionately, live dangerously and are influential'."</p>
      <p>We meet every Friday during term-time from 7–9pm at our Gaer Hub and also for Girls and Boys nights across our city.</p>
      <p>We mix between gathering at our Gaer venue, in homes across the city and joining with Firestarters Wales Youth Ministry. For more information on Firestarters visit <a href="https://www.firestarterswales.org/" target="_blank" rel="noopener noreferrer" className="underline hover:text-gray-600 transition-colors">www.firestarterswales.org</a></p>
      <p className="font-semibold text-gray-900">Please see our calendar for all the dates!</p>
      <a
        href="mailto:youth@libertychurchuk.com"
        className="inline-block bg-gray-900 text-white font-condensed font-bold uppercase tracking-widest px-6 py-3 rounded-md hover:bg-black transition-colors"
      >
        youth@libertychurchuk.com
      </a>
    </div>
  ),
};

const lightboxTitles: Record<string, string> = {
  'churchsuite': 'ChurchSuite',
  'liberty-groups': 'Liberty Groups',
  'liberty-kids': 'Liberty Kids',
  'prayer-teaching': 'Prayer & Teaching',
  'real-men': 'Real Men',
  'refresh-women': 'Refresh Women',
  'coffee-house': 'The Coffee House',
  'young-adults': 'Young Adults',
  'youth': 'Youth',
};

// ── Lightbox component ────────────────────────────────────────────────────────

function Lightbox({ lightboxKey, image, onClose }: { lightboxKey: string; image: string; onClose: () => void }) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  const handleBackdrop = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4"
      onClick={handleBackdrop}
    >
      <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] shadow-2xl relative flex flex-col">
        {/* Fixed Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 z-20 bg-white/90 hover:bg-white text-gray-900 p-2 rounded-full transition-colors shadow-lg"
          aria-label="Close"
        >
          <X size={20} />
        </button>
        {/* Scrollable Content */}
        <div className="overflow-y-auto flex-1">
        {/* Banner */}
        <div className="relative w-full overflow-hidden rounded-t-lg">
          <img src={image} alt={lightboxTitles[lightboxKey]} className="w-full h-auto block" />
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8">
          <h2 className="font-condensed font-black text-2xl uppercase text-gray-900 mb-4">
            {lightboxTitles[lightboxKey]}
          </h2>
          {lightboxContent[lightboxKey]}
        </div>
        </div>
      </div>
    </div>
  );
}

// ── Card component ────────────────────────────────────────────────────────────

function StoryCard({ image, title, lightboxKey, externalLink, pageLink, onLightboxOpen }: CardProps & { onLightboxOpen?: () => void }) {
  const cardClass =
    'relative overflow-hidden rounded-md group aspect-video flex-shrink-0 cursor-pointer w-[85vw] sm:w-[calc(50%-0.375rem)] md:w-[calc(33.333%-0.5rem)]';
  const img = (
      <img
        src={image}
        alt={title}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
  );

  // Cards that go to a page or another site are real links, so search engines can follow them.
  if (pageLink) {
    return (
      <Link to={pageLink} className={cardClass} aria-label={title}>
        {img}
      </Link>
    );
  }
  if (externalLink) {
    return (
      <a href={externalLink} target="_blank" rel="noopener noreferrer" className={cardClass} aria-label={`${title} (opens in a new tab)`}>
        {img}
      </a>
    );
  }
  return (
    <button
      type="button"
      onClick={lightboxKey ? onLightboxOpen : undefined}
      className={`${cardClass} text-left`}
      aria-label={`${title}: open details`}
    >
      {img}
    </button>
  );
}

// ── Cards data ────────────────────────────────────────────────────────────────

const cards: CardProps[] = [
  {
    image: '/images/christmas/christmas-at-liberty-tile.jpg',
    label: 'Christmas',
    title: 'Christmas at Liberty',
    lightboxKey: 'christmas',
  },
  {
    image: '/images/life of liberty/Liberty Website-Growing Disciples Section-Liberty Groups.jpg',
    label: 'Community',
    title: 'Liberty Groups',
    lightboxKey: 'liberty-groups',
  },
  {
    image: '/images/life of liberty/Liberty Website-Growing Disciples Section-Liberty Kids.jpg',
    label: 'Children',
    title: 'Liberty Kids',
    pageLink: '/liberty-kids',
  },
  {
    image: '/images/life of liberty/Liberty Website-Growing Disciples Section-Liberty Youth.jpg',
    label: 'Teenagers',
    title: 'Youth',
    pageLink: '/youth',
  },
  {
    image: '/images/life of liberty/Liberty Website-Growing Disciples Section-Liberty Young Adults.jpg',
    label: '20s & 30s',
    title: 'Young Adults',
    lightboxKey: 'young-adults',
  },
  {
    image: '/images/life of liberty/Liberty Website-Growing Disciples Section-Liberty Refresh Women.jpg',
    label: "Women's Ministry",
    title: 'Refresh Women',
    lightboxKey: 'refresh-women',
  },
  {
    image: '/images/life of liberty/Liberty Website-Growing Disciples Section-Liberty Real Men.jpg',
    label: "Men's Ministry",
    title: 'Real Men',
    lightboxKey: 'real-men',
  },
  {
    image: '/images/life of liberty/Liberty Website-Growing Disciples Section-Liberty Coffee House.jpg',
    label: 'Community Space',
    title: 'The Coffee House',
    pageLink: '/coffee-house',
  },
  {
    image: '/images/life of liberty/Liberty Website-Growing Disciples Section-Liberty Prayer&Teaching.jpg',
    label: 'Spiritual Growth',
    title: 'Prayer & Teaching',
    lightboxKey: 'prayer-teaching',
  },
  {
    image: '/images/life of liberty/Liberty Website-Growing Disciples Section-ChurchSuite.jpg',
    label: 'Church Management',
    title: 'ChurchSuite',
    lightboxKey: 'churchsuite',
  },
];

const cloned = [...cards.slice(-3), ...cards, ...cards.slice(0, 3)];
const OFFSET = 3;

// ── Main component ────────────────────────────────────────────────────────────

export default function LifeOfLiberty() {
  const [index, setIndex] = useState(OFFSET);
  const [transitioning, setTransitioning] = useState(true);
  const [activeLightbox, setActiveLightbox] = useState<{ key: string; image: string } | null>(null);
  const [, setMounted] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const getCardWidth = () => {
    if (!containerRef.current) return 0;
    const card = containerRef.current.querySelector('[class*="aspect-video"]') as HTMLElement;
    if (!card) return 0;
    const gap = window.innerWidth >= 640 ? 12 : 8;
    return card.offsetWidth + gap;
  };

  const goTo = (newIndex: number, animate = true) => {
    setTransitioning(animate);
    setIndex(newIndex);
  };

  const prev = () => goTo(index - 1);
  const next = () => goTo(index + 1);

  const swipeHandlers = useSwipe(next, prev);

  useEffect(() => {
    if (!transitioning) return;
    const timeout = setTimeout(() => {
      if (index < OFFSET) {
        goTo(index + cards.length, false);
      } else if (index >= OFFSET + cards.length) {
        goTo(index - cards.length, false);
      }
    }, 350);
    return () => clearTimeout(timeout);
  }, [index, transitioning]);

  const translateX = -(index * getCardWidth());

  return (
    <section id="life-of-liberty" className="max-w-5xl mx-auto px-4 py-8 scroll-mt-32">
      <SectionTitle title="Life of Liberty" />
      <div className="relative group/section overflow-hidden">
        {/* Left Arrow */}
        <button
          onClick={prev}
          className="hidden md:flex absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-black/70 hover:bg-black/90 text-white p-2 rounded-full opacity-0 group-hover/section:opacity-100 transition-opacity"
          aria-label="Previous"
        >
          <ChevronLeft size={24} />
        </button>

        {/* Right Arrow */}
        <button
          onClick={next}
          className="hidden md:flex absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-black/70 hover:bg-black/90 text-white p-2 rounded-full opacity-0 group-hover/section:opacity-100 transition-opacity"
          aria-label="Next"
        >
          <ChevronRight size={24} />
        </button>

        {/* Track */}
        <div
          ref={containerRef}
          className="flex gap-2 sm:gap-3"
          style={{
            transform: `translateX(${translateX}px)`,
            transition: transitioning ? 'transform 0.35s ease' : 'none',
          }}
          {...swipeHandlers}
        >
          {cloned.map((card, i) => (
            <StoryCard
              key={`${card.title}-${i}`}
              {...card}
              onLightboxOpen={() =>
                card.lightboxKey && setActiveLightbox({ key: card.lightboxKey, image: card.image })
              }
            />
          ))}
        </div>
      </div>

      {activeLightbox?.key === 'christmas' && <ChristmasLightbox onClose={() => setActiveLightbox(null)} />}

      {activeLightbox && activeLightbox.key !== 'christmas' && (
        <Lightbox
          lightboxKey={activeLightbox.key}
          image={activeLightbox.image}
          onClose={() => setActiveLightbox(null)}
        />
      )}
    </section>
  );
}

import { useRef, useState } from 'react';
import SectionTitle from './SectionTitle';
import { MapPin, Clock } from 'lucide-react';

interface Location {
  id: string;
  name: string;
  address: string;
  times: string;
  /**
   * What Google Maps searches for. An address works, but an exact pin is better:
   * paste coordinates here, e.g. '51.6066,-3.0921' (right-click the spot in Google Maps to copy them).
   */
  mapQuery: string;
  mapTitle: string;
}

const locations: Location[] = [
  {
    id: 'gaer',
    name: 'Liberty Gaer Hub',
    address: 'Gaer Park Drive, Newport, NP20 3NN',
    times: 'Sundays at 9am & 10:45am',
    mapQuery: 'Gaer Park Drive, Newport, NP20 3NN',
    mapTitle: 'Map of Liberty Gaer Hub, Gaer Park Drive, Newport',
  },
  {
    id: 'risca',
    name: 'Liberty Risca',
    address: 'Risca Scouts Hall, Hafod Y Bryn, Risca, NP11 6LL',
    times: 'Sundays at 10:30am',
    mapQuery: 'Risca Scouts Hall, Hafod Y Bryn, Risca, NP11 6LL',
    mapTitle: 'Map of Liberty Risca, Risca Scouts Hall, Hafod Y Bryn, Risca',
  },
  {
    id: 'coffee',
    name: 'The Coffee House',
    address: 'Gaer Park Drive, Newport, NP20 3NN',
    times: 'Tuesday – Friday, 8:30am – 3:00pm',
    // Same building as the Gaer Hub.
    mapQuery: 'Gaer Park Drive, Newport, NP20 3NN',
    mapTitle: 'Map of The Coffee House, Gaer Park Drive, Newport',
  },
];

export default function LocationsMap() {
  const [selectedId, setSelectedId] = useState(locations[0].id);
  const mapRef = useRef<HTMLDivElement>(null);
  const selected = locations.find((l) => l.id === selectedId) ?? locations[0];

  const select = (id: string) => {
    setSelectedId(id);
    // On phones the map sits below the cards, so bring it into view.
    if (window.matchMedia('(max-width: 767px)').matches) {
      mapRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  };

  return (
    <section className="max-w-5xl mx-auto px-4 py-8">
      <SectionTitle title="Find Us" />
      <p className="text-sm text-gray-500 mb-4">Select a location to see it on the map.</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Location details: choose one to change the map */}
        <div className="space-y-6">
          {locations.map((loc) => {
            const isSelected = loc.id === selectedId;
            return (
              <div
                key={loc.id}
                className={`relative p-6 rounded-lg border-l-4 border-gray-900 transition-all cursor-pointer ${
                  isSelected ? 'bg-white shadow-md ring-2 ring-gray-900' : 'bg-gray-50 hover:bg-gray-100'
                }`}
              >
                <h3 className="font-condensed font-black text-xl uppercase text-gray-900 mb-2">
                  {/* The button stretches over the whole card, so the entire card is clickable */}
                  <button
                    type="button"
                    onClick={() => select(loc.id)}
                    aria-pressed={isSelected}
                    className="text-left uppercase after:absolute after:inset-0 after:content-['']"
                  >
                    {loc.name}
                    <span className="sr-only">: show on map</span>
                  </button>
                </h3>
                <p className="flex items-start gap-2 text-gray-700">
                  <MapPin className="w-5 h-5 mt-0.5 shrink-0 text-gray-500" />
                  {loc.address}
                </p>
                <p className="flex items-center gap-2 text-gray-700 mt-1">
                  <Clock className="w-5 h-5 shrink-0 text-gray-500" />
                  {loc.times}
                </p>
              </div>
            );
          })}
        </div>

        {/* Google Map: follows the selected location */}
        <div ref={mapRef} className="rounded-lg overflow-hidden min-h-[400px]">
          <iframe
            title={selected.mapTitle}
            src={`https://www.google.com/maps?q=${encodeURIComponent(selected.mapQuery)}&output=embed`}
            width="100%"
            height="100%"
            style={{ border: 0, minHeight: '400px' }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}

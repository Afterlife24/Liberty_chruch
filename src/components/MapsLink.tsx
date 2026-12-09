import { MapPin } from 'lucide-react';
import { googleMapsUrl } from '../data/locations';

/** "Open in Google Maps" link shown under an address. */
export default function MapsLink({ query }: { query: string }) {
  return (
    <a
      href={googleMapsUrl(query)}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1.5 mt-2 text-gray-900 font-semibold underline hover:text-gray-600 transition-colors"
    >
      <MapPin className="w-4 h-4" />
      Open in Google Maps<span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

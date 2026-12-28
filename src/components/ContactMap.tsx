import {useState} from 'react';
import {
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMapView,
  Pin,
  useAdvancedMarkerRef,
} from '@vis.gl/react-google-maps';
import {ExternalLink, MapPin} from 'lucide-react';
import {COMPANY_INFO} from '../data/catalog';

const MAPS_DIRECTIONS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  COMPANY_INFO.fullAddress
)}`;

export function ContactMap() {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
  const [infoOpen, setInfoOpen] = useState(true);
  const [markerRef, marker] = useAdvancedMarkerRef();

  if (!apiKey) {
    return (
      <div className="w-full h-full min-h-[380px] rounded-[12px] border border-[#e5e5e5] bg-[#f5f5f7] flex flex-col items-center justify-center p-8 text-center">
        <MapPin className="w-8 h-8 text-[#15803d] mb-3 stroke-[1.75]" />
        <p className="text-base font-semibold text-[#111111]">{COMPANY_INFO.name}</p>
        <p className="mt-1 text-sm text-[#525252] max-w-xs">{COMPANY_INFO.fullAddress}</p>
        <a
          href={MAPS_DIRECTIONS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-[#111111] bg-white border border-[#e5e5e5] hover:border-[#111111] rounded-[12px] transition-colors"
        >
          <span>Open in Google Maps</span>
          <ExternalLink className="w-4 h-4" />
        </a>
      </div>
    );
  }

  return (
    <div className="w-full h-full min-h-[280px] sm:min-h-[380px] rounded-[12px] overflow-hidden border border-[#e5e5e5] bg-[#f5f5f7] shadow-[0_2px_12px_rgba(0,0,0,0.04)]">
      <GoogleMapView
        mapId="DEMO_MAP_ID"
        internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
        defaultCenter={COMPANY_INFO.coordinates}
        defaultZoom={14}
        gestureHandling="cooperative"
        streetViewControl={false}
        mapTypeControl={false}
        style={{width: '100%', height: '100%', minHeight: '280px'}}
      >
        <AdvancedMarker
          ref={markerRef}
          position={COMPANY_INFO.coordinates}
          title={COMPANY_INFO.name}
          onClick={() => setInfoOpen(true)}
        >
          <Pin background="#15803d" borderColor="#166534" glyphColor="#ffffff" />
        </AdvancedMarker>

        {infoOpen && marker && (
          <InfoWindow
            anchor={marker}
            maxWidth={240}
            onCloseClick={() => setInfoOpen(false)}
          >
            <div className="p-1 text-[#111111]">
              <p className="text-sm font-semibold">{COMPANY_INFO.name}</p>
              <p className="mt-1 text-xs leading-relaxed text-[#525252]">
                {COMPANY_INFO.fullAddress}
              </p>
              <a
                href={MAPS_DIRECTIONS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-[#15803d] hover:underline"
              >
                <span>Get Directions</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </InfoWindow>
        )}
      </GoogleMapView>
    </div>
  );
}

import { useRef, useEffect } from 'react';
import { Icon, Marker } from 'leaflet';

import type { City, Location } from '../../types/types';

import useMap from '../../hooks/useMap';
import { URL_MARKER_CURRENT, URL_MARKER_DEFAULT } from '../../const';
import { isDemoMode } from '../../data-mode';
import { demoMedia } from '../../demo/media';

import 'leaflet/dist/leaflet.css';

type MapProps = {
  city: City;
  locations: (Location & { id?: number })[];
  activeOffer?: null | number;
  place?: 'cities' | 'property';
};

const defaultCustomIcon = new Icon({
  iconUrl: isDemoMode ? demoMedia.pin : URL_MARKER_DEFAULT,
  iconSize: [40, 40],
  iconAnchor: [20, 40]
});

const currentCustomIcon = new Icon({
  iconUrl: isDemoMode ? demoMedia.activePin : URL_MARKER_CURRENT,
  iconSize: [40, 40],
  iconAnchor: [20, 40]
});

const Map = ({ city, locations, activeOffer, place = 'cities' }: MapProps): JSX.Element => {
  const mapRef = useRef(null);
  const map = useMap(mapRef, city);

  useEffect(() => {
    const markers: Marker[] = [];

    if (map) {
      locations.forEach(({ id, latitude: lat, longitude: lng }) => {
        const marker = new Marker({
          lat,
          lng
        });

        marker
          .setIcon(activeOffer === id ? currentCustomIcon : defaultCustomIcon)
          .addTo(map);

        markers.push(marker);
      });

    }

    return () => {
      markers.forEach((marker) => marker.remove());
    };
  }, [map, locations, activeOffer]);

  return (
    <section className={`${place}__map map${isDemoMode ? ' map--demo' : ''}`} ref={mapRef} aria-label={`Map of ${city.name}`}>
      {isDemoMode && <span className="map__demo-note">Sample locations · map tiles off</span>}
    </section>
  );
};

export default Map;

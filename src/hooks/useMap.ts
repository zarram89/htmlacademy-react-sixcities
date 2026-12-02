import { useEffect, useState, MutableRefObject } from 'react';
import { Map, TileLayer } from 'leaflet';

import type { City } from '../types/types';
import { isDemoMode } from '../data-mode';

const MapSettings = {
  TILE_LAYER: 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png',
  ATTRIBUTION: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
};

const useMap = (
  mapRef: MutableRefObject<HTMLElement | null>,
  city: City
): Map | null => {
  const [map, setMap] = useState<Map | null>(null);
  const { latitude, longitude, zoom } = city.location;

  useEffect(() => {
    if (!mapRef.current) {
      return;
    }

    const instance = new Map(mapRef.current);

    if (isDemoMode) {
      instance.attributionControl.remove();
    } else {
      instance.addLayer(new TileLayer(MapSettings.TILE_LAYER, {
        attribution: MapSettings.ATTRIBUTION,
      }));
    }

    setMap(instance);
    return () => {
      instance.remove();
    };
  }, [mapRef]);

  useEffect(() => {
    map?.setView({ lat: latitude, lng: longitude }, zoom);
  }, [map, latitude, longitude, zoom]);

  return map;
};

export default useMap;

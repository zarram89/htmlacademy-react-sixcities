import { renderHook } from '@testing-library/react';
import { Map as LeafletMap, TileLayer } from 'leaflet';

import { CityLocation } from '../const';
import type { City } from '../types/types';
import useMap from './useMap';

jest.mock('leaflet', () => ({ Map: jest.fn(), TileLayer: jest.fn() }));

const paris: City = { name: 'Paris', location: CityLocation.Paris };
const amsterdam: City = { name: 'Amsterdam', location: CityLocation.Amsterdam };
const map = { addLayer: jest.fn(), setView: jest.fn(), remove: jest.fn() };

describe('Hook: useMap', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    (LeafletMap as unknown as jest.Mock).mockImplementation(() => map);
  });

  it('does not create a map without a container', () => {
    const { result } = renderHook(() => useMap({ current: null }, paris));

    expect(result.current).toBeNull();
    expect(LeafletMap).not.toHaveBeenCalled();
  });

  it('creates the map in the provided container, adds tiles and sets its view', () => {
    const ref = { current: document.createElement('section') };
    const { result } = renderHook(() => useMap(ref, paris));

    expect(LeafletMap).toHaveBeenCalledWith(ref.current);
    expect(TileLayer).toHaveBeenCalledWith(expect.stringContaining('cartocdn.com'), expect.objectContaining({
      attribution: expect.stringContaining('OpenStreetMap'),
    }));
    expect(map.addLayer).toHaveBeenCalledWith(expect.any(TileLayer));
    expect(map.setView).toHaveBeenCalledWith({
      lat: paris.location.latitude,
      lng: paris.location.longitude,
    }, paris.location.zoom);
    expect(result.current).toBe(map);
  });

  it('recenters the same map when the city changes and removes it on unmount', () => {
    const ref = { current: document.createElement('section') };
    const { rerender, unmount } = renderHook(({ city }) => useMap(ref, city), { initialProps: { city: paris } });

    rerender({ city: amsterdam });
    expect(LeafletMap).toHaveBeenCalledTimes(1);
    expect(map.setView).toHaveBeenLastCalledWith({
      lat: amsterdam.location.latitude,
      lng: amsterdam.location.longitude,
    }, amsterdam.location.zoom);

    unmount();
    expect(map.remove).toHaveBeenCalledTimes(1);
  });
});

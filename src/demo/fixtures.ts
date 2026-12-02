import { CityLocation } from '../const';
import type { CityName, Comment, Offer, User } from '../types/types';
import { demoMedia } from './media';

export const demoGuest: User = {
  id: 1,
  name: 'Demo Guest',
  email: 'guest@example.test',
  avatarUrl: demoMedia.guest,
  isPro: false,
};

const demoHost: User = {
  id: 2,
  name: 'Demo Host',
  email: 'host@example.test',
  avatarUrl: demoMedia.host,
  isPro: true,
};

const makeOffer = (
  id: number,
  name: CityName,
  title: string,
  price: number,
  previewImage: string,
  offset = 0
): Offer => {
  const cityCenter = CityLocation[name];

  return {
    id,
    title,
    price,
    rating: offset ? 4.3 : 4.8,
    type: 'apartment',
    bedrooms: 2,
    maxAdults: 3,
    isPremium: id === 1,
    isFavorite: false,
    city: { name, location: cityCenter },
    location: { ...cityCenter, longitude: cityCenter.longitude + offset },
    previewImage,
    images: [
      previewImage,
      ...[demoMedia.livingRoom, demoMedia.studio, demoMedia.kitchen].filter((image) => image !== previewImage),
    ],
    description: 'A furnished apartment with a small kitchen and a bright living area.',
    goods: ['Wi-Fi', 'Kitchen', 'Washer'],
    host: demoHost,
  };
};

export const demoOffers: Offer[] = [
  makeOffer(1, 'Paris', 'Sunny apartment near the canal', 145, demoMedia.livingRoom, -0.013),
  makeOffer(2, 'Paris', 'Quiet studio in the Marais', 84, demoMedia.studio, 0.011),
  makeOffer(3, 'Paris', 'Corner apartment with a balcony', 118, demoMedia.kitchen),
  makeOffer(4, 'Cologne', 'Apartment by the Rhine', 92, demoMedia.studio),
  makeOffer(5, 'Brussels', 'Bright apartment near the gardens', 105, demoMedia.kitchen),
  makeOffer(6, 'Amsterdam', 'Canal-side apartment', 132, demoMedia.livingRoom),
  makeOffer(7, 'Hamburg', 'Apartment near the harbour', 96, demoMedia.kitchen),
  makeOffer(8, 'Dusseldorf', 'Apartment in the old town', 88, demoMedia.studio),
];

export const demoComments: Record<number, Comment[]> = {
  1: [{
    id: 1,
    comment: 'The apartment was bright, quiet and easy to reach on foot.',
    date: '2026-01-10T12:00:00Z',
    rating: 5,
    user: demoGuest,
  }],
};

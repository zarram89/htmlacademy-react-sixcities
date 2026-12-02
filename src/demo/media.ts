import { isDemoMode } from '../data-mode';

export const demoMedia = {
  livingRoom: 'demo-media/living-room.svg',
  studio: 'demo-media/studio.svg',
  kitchen: 'demo-media/kitchen.svg',
  host: 'demo-media/host.svg',
  guest: 'demo-media/guest.svg',
  wordmark: 'demo-media/wordmark.svg',
  pin: 'demo-media/pin.svg',
  activePin: 'demo-media/pin-active.svg',
};

export const logoUrl = isDemoMode ? demoMedia.wordmark : 'img/logo.svg';

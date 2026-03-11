import { atom } from 'jotai';
import { Room } from 'livekit-client';

export const roomAtom = atom<Room | null>(null);
export const isMutedAtom = atom<boolean>(false);
export const isCameraOffAtom = atom<boolean>(false);

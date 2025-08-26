import React from 'react';

interface IconProps {
  size?: number;
}

export const GameIcon: React.FC<IconProps> = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <circle cx="7" cy="16" r="2" />
    <circle cx="17" cy="16" r="2" />
    <path d="M3 7V5C3 4.45 3.45 4 4 4H20C20.55 4 21 4.45 21 5V7L19 12H5L3 7Z" />
    <path d="M7 8H17" />
  </svg>
);

export const BookIcon: React.FC<IconProps> = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M18 2H6C4.9 2 4 2.9 4 4V20C4 21.1 4.9 22 6 22H18C19.1 22 20 21.1 20 20V4C20 2.9 19.1 2 18 2ZM18 20H6V4H18V20Z" />
    <path d="M8 6H16V8H8V6Z" />
    <path d="M8 10H16V12H8V10Z" />
    <path d="M8 14H13V16H8V14Z" />
  </svg>
);

export const MovieIcon: React.FC<IconProps> = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M20 4V16C20 17.1 19.1 18 18 18H6C4.9 18 4 17.1 4 16V4C4 2.9 4.9 2 6 2H18C19.1 2 20 2.9 20 4Z" />
    <polygon points="10,8 16,12 10,16" />
  </svg>
);

export const MusicIcon: React.FC<IconProps> = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 3V13.55A4 4 0 1 0 14 17V7H18V5H12V3Z" />
    <circle cx="10" cy="17" r="2" />
  </svg>
);

export const FoodIcon: React.FC<IconProps> = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M8.1 13.34L6.91 12.15C6.52 11.76 5.89 11.76 5.5 12.15L2.15 15.5C1.76 15.89 1.76 16.52 2.15 16.91L7.09 21.85C7.48 22.24 8.11 22.24 8.5 21.85L11.85 18.5C12.24 18.11 12.24 17.48 11.85 17.09L10.66 15.9L8.1 13.34Z" />
    <path d="M14.88 11.53C15.87 10.54 15.87 8.97 14.88 7.98L12.81 5.91C11.82 4.92 10.25 4.92 9.26 5.91L7.85 7.32L11.68 11.15L14.88 11.53Z" />
    <path d="M19 2H17V8H19C20.1 8 21 7.1 21 6V4C21 2.9 20.1 2 19 2Z" />
  </svg>
);

export const TravelIcon: React.FC<IconProps> = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <circle cx="12" cy="12" r="10" />
    <path d="M16 8L8 16M8 8L16 16" />
  </svg>
);

export const SportIcon: React.FC<IconProps> = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <circle cx="12" cy="12" r="9" />
    <path d="M12 3C8.69 3 6 5.69 6 9S8.69 15 12 15 18 12.31 18 9 15.31 3 12 3Z" />
    <path d="M12 21C15.31 21 18 18.31 18 15S15.31 9 12 9 6 11.69 6 15 8.69 21 12 21Z" />
  </svg>
);

export const ArtIcon: React.FC<IconProps> = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" />
    <circle cx="6" cy="18" r="2" />
    <circle cx="18" cy="18" r="2" />
    <path d="M6 16V12C6 10.9 6.9 10 8 10H16C17.1 10 18 10.9 18 12V16" />
  </svg>
);

export const TechIcon: React.FC<IconProps> = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <rect x="4" y="4" width="16" height="16" rx="2" />
    <path d="M8 8H16V10H8V8Z" />
    <path d="M8 12H16V14H8V12Z" />
    <path d="M8 16H12V18H8V16Z" />
  </svg>
);

export const FashionIcon: React.FC<IconProps> = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2L8 6V8H16V6L12 2Z" />
    <rect x="8" y="8" width="8" height="14" rx="1" />
    <circle cx="10" cy="12" r="1" />
    <circle cx="14" cy="12" r="1" />
    <circle cx="10" cy="16" r="1" />
    <circle cx="14" cy="16" r="1" />
  </svg>
);

export const NatureIcon: React.FC<IconProps> = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2C13.1 2 14 2.9 14 4C14 5.1 13.1 6 12 6C10.9 6 10 5.1 10 4C10 2.9 10.9 2 12 2Z" />
    <path d="M21 9C21 11.8 18.8 14 16 14C13.2 14 11 11.8 11 9C11 6.2 13.2 4 16 4C18.8 4 21 6.2 21 9Z" />
    <path d="M3 9C3 11.8 5.2 14 8 14C10.8 14 13 11.8 13 9C13 6.2 10.8 4 8 4C5.2 4 3 6.2 3 9Z" />
    <rect x="11" y="12" width="2" height="10" />
  </svg>
);

export const HobbyIcon: React.FC<IconProps> = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 21.35L10.55 20.03C5.4 15.36 2 12.28 2 8.5C2 5.42 4.42 3 7.5 3C9.24 3 10.91 3.81 12 5.09C13.09 3.81 14.76 3 16.5 3C19.58 3 22 5.42 22 8.5C22 12.28 18.6 15.36 13.45 20.04L12 21.35Z" />
  </svg>
);

export const topicIcons = {
  GAME: GameIcon,
  BOOK: BookIcon,
  MOVIE: MovieIcon,
  MUSIC: MusicIcon,
  FOOD: FoodIcon,
  TRAVEL: TravelIcon,
  SPORT: SportIcon,
  ART: ArtIcon,
  TECH: TechIcon,
  FASHION: FashionIcon,
  NATURE: NatureIcon,
  HOBBY: HobbyIcon,
} as const;

export type TopicType = keyof typeof topicIcons;

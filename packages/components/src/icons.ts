import { svg } from 'lit';

/**
 * Uniform 1.5px-stroke inline SVG icon primitives for consistent optical craft.
 * All icons inherit `currentColor` and are marked `aria-hidden="true"`.
 */
export const iconPlay = () => svg`
  <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
    <path d="M4.5 2.75L13 8L4.5 13.25V2.75Z"></path>
  </svg>
`;

export const iconPause = () => svg`
  <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
    <rect x="3.5" y="2.75" width="3.25" height="10.5"></rect>
    <rect x="9.25" y="2.75" width="3.25" height="10.5"></rect>
  </svg>
`;

export const iconArrowUpRight = () => svg`
  <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
    <path d="M5 4H12V11"></path>
    <path d="M12 4L4 12"></path>
  </svg>
`;

export const iconArrowUp = () => svg`
  <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
    <path d="M8 13V3.5"></path>
    <path d="M3.75 7.5L8 3.25L12.25 7.5"></path>
  </svg>
`;

export const iconArrowRight = () => svg`
  <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
    <path d="M2.5 8H12.5"></path>
    <path d="M8.75 4L12.75 8L8.75 12"></path>
  </svg>
`;

import { Color } from "three";

/**
 * Media query breakpoints
 */
export const media = {
  desktop: 1600,
  laptop: 1280,
  tablet: 1024,
  mobile: 696,
  mobileS: 320,
};

/**
 * Convert a px string to a number
 */
export const pxToNum = (px: string) => Number(px.replace('px', ''));

/**
 * Convert a number to a px string
 */
export const numToPx = (num: number) => `${num}px`;

/**
 * Convert pixel values to rem for a11y
 */
export const pxToRem = (px: number) => `${px / 16}rem`;

/**
 * Convert ms token values to a raw numbers for ReactTransitionGroup
 * Transition delay props
 */
export const msToNum = (msString: string) => Number(msString.replace('ms', ''));

/**
 * Convert a number to an ms string
 */
export const numToMs = (num: number) => `${num}ms`;

/**
 * Convert an rgb theme property (e.g. rgbBlack: '0 0 0')
 * to a ThreeJS Color class
 */
export const rgbToThreeColor = (rgb: string) => {
  const [r, g, b] = rgb.split(' ').map(value => Number(value) / 255);
  return new Color(r, g, b);
};

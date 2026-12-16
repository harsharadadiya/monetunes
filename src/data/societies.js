import prs from '../assets/societies/hub/prs.webp';
import gema from '../assets/societies/hub/gema.webp';
import sacem from '../assets/societies/hub/sacem.webp';
import ascap from '../assets/societies/hub/ascap.webp';
import jasrac from '../assets/societies/hub/jasrac.webp';

import aacimh from '../assets/societies/marquee/aacimh.webp';
import abramus from '../assets/societies/marquee/abramus.webp';
import acam from '../assets/societies/marquee/acam.webp';
import acdam from '../assets/societies/marquee/acdam.webp';
import acum from '../assets/societies/marquee/acum.webp';
import aeiGuatemala from '../assets/societies/marquee/aei-guatemala.webp';
import agadu from '../assets/societies/marquee/agadu.webp';
import akkaLaa from '../assets/societies/marquee/akka-laa.webp';
import akm from '../assets/societies/marquee/akm.webp';
import albautor from '../assets/societies/marquee/albautor.webp';
import amar from '../assets/societies/marquee/amar.webp';

export const hubSocieties = [
  {
    name: 'PRS for Music',
    logo: prs,
    size: 38,
    x: 410,
    y: 200,
    rail: [459.1, 226.8],
    from: [550, 276.5],
    duration: 2.248,
    delay: 0,
    arrive: 55,
  },
  {
    name: 'GEMA',
    logo: gema,
    size: 37,
    x: 410,
    y: 318,
    rail: [466, 318],
    from: [550, 318],
    duration: 2.784,
    delay: 0.913,
    arrive: 42,
  },
  {
    name: 'SACEM',
    logo: sacem,
    size: 50,
    x: 410,
    y: 436,
    rail: [459.1, 409.2],
    from: [550, 359.5],
    duration: 1.958,
    delay: 1.61,
    arrive: 60,
  },
  {
    name: 'ASCAP',
    logo: ascap,
    size: 56,
    x: 842,
    y: 200,
    rail: [792.9, 226.8],
    from: [702, 276.5],
    duration: 2.581,
    delay: 0.392,
    arrive: 45,
  },
  {
    name: 'JASRAC',
    logo: jasrac,
    size: 56,
    x: 842,
    y: 318,
    rail: [786, 318],
    from: [702, 318],
    duration: 2.146,
    delay: 2.088,
    arrive: 58,
  },
  {
    name: '200+ more societies',
    label: '200+',
    x: 842,
    y: 436,
    rail: [792.9, 409.2],
    from: [702, 359.5],
    duration: 3.074,
    delay: 1.232,
    arrive: 40,
  },
];

export const marqueeSocieties = [
  { name: 'AACIMH', logo: aacimh },
  { name: 'ABRAMUS', logo: abramus },
  { name: 'ACAM', logo: acam },
  { name: 'ACDAM', logo: acdam },
  { name: 'ACUM', logo: acum },
  { name: 'AEI-GUATEMALA', logo: aeiGuatemala },
  { name: 'AGADU', logo: agadu },
  { name: 'AKKA-LAA', logo: akkaLaa },
  { name: 'AKM', logo: akm },
  { name: 'ALBAUTOR', logo: albautor },
  { name: 'AMAR', logo: amar },
];

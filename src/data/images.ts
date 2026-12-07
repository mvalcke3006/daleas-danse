// Toutes les photos utilisables par clé (menus, cartes, salles, profs).
import type { ImageMetadata } from 'astro';
import yoga from '../assets/img/coursyogaannecy-marysedaleas.jpg';
import atelier from '../assets/img/espace-atelier-pinceaux.jpg';
import gala from '../assets/img/daleasdanse-slide4.jpg';
import team from '../assets/img/daleasdanse-contactdianeetdelphine.jpg';
import eveil from '../assets/img/cours-eveil.jpg';
import studioClass from '../assets/img/cours-studio-nb.jpg';
import sp2 from '../assets/img/spectacle-2.jpg';
import sp5 from '../assets/img/spectacle-5.jpg';
import alain from '../assets/img/stage-alain-gruttadauria.jpg';
import salle1 from '../assets/img/espacedaleas-salle1.jpg';
import adultes from '../assets/img/cours-adultes-nb.jpg';
import ados from '../assets/img/cours-ados-nb.jpg';
import jazz from '../assets/img/coursdansemodernjazz_daleasdanseannecy.jpg';
import ecoleAdultes from '../assets/img/cours-ecole-adultes.jpg';

export const images: Record<string, ImageMetadata> = {
  yoga, atelier, gala, team, eveil, studioClass, sp2, sp5, alain, salle1, adultes, ados, jazz, ecoleAdultes,
};

export const img = (key?: string) => images[key ?? ''] ?? images.salle1;

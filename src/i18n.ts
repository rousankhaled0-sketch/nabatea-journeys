import pt from './data/text.pt.json';
import en from './data/text.en.json';
export type Lang = 'pt' | 'en';
export const text = { pt, en };
// Portuguese lives at "/", English under "/en".
export const link = (lang: Lang, path: string) => (lang === 'en' ? (path === '/' ? '/en' : `/en${path}`) : path);
// "/en/tours.html" -> "/tours"
export const basePath = (pathname: string) =>
  pathname.replace(/\.html$/, '').replace(/\/$/, '').replace(/^\/en(?=\/|$)/, '').replace(/^\/index$/, '') || '/';

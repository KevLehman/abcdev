export function talkPath({ lang, slug }) {
  return `${lang === 'es' ? '/es' : ''}/talks/${slug}/`;
}

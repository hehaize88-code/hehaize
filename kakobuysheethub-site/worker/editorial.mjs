import content from './editorial/en.json';
import translations from './editorial/locales.json';

const entities = {'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'};
const escape = value => String(value).replace(/[&<>"']/g, char => entities[char]);
const editionFor = language => language === 'en' ? content : translations[language];

export const editions = ['en', ...Object.keys(translations)];
export const hasEdition = language => editions.includes(language);
export const articleLabel = language => editionFor(language)?.articlesLabel;

export function editorialPaths(language) {
  if (!hasEdition(language)) return [];
  return ['faq/', 'articles/', ...content.articles.map(article => 'articles/' + article.slug + '/')];
}

function structured(data) {
  const json = JSON.stringify({'@context': 'https://schema.org', ...data}).replaceAll('<', '\\u003c');
  return '<script type="application/ld+json">' + json + '</script>';
}

function link(href, label) {
  return '<a href="' + escape(href) + '">' + escape(label) + '</a>';
}

function sourceLabel(address) {
  const url = new URL(address);
  const path = url.pathname.replace(/^\/(en|de)(\/|$)/, '/').replace(/\/$/, '');
  return url.hostname.replace(/^www\./, '') + path;
}

export function editorialPage(language, path, origin) {
  const edition = editionFor(language);
  if (!edition) return null;
  const base = '/' + language + '/';
  const indexPath = base + 'articles/';
  const indexLink = link(indexPath, edition.articlesLabel);

  if (path === 'faq/') {
    const questions = edition.faq.map(([question, answer], i) =>
      '<details id="faq-' + (i+1) + '"><summary>' + escape(question) + '</summary><p>' + escape(answer) + '</p></details>'
    ).join('');
    const schema = structured({
      '@type': 'FAQPage',
      inLanguage: language,
      mainEntity: edition.faq.map(([name, answer]) => ({
        '@type': 'Question', name, acceptedAnswer: {'@type': 'Answer', text: answer}
      }))
    });
    return {
      title: edition.faqTitle,
      description: edition.faq[0][0],
      body: '<section class="guide"><h1>' + escape(edition.faqTitle) + '</h1>' +
        questions + '<script>(()=>{function show(){const entry=document.getElementById(location.hash.slice(1));if(entry?.tagName==="DETAILS"){entry.open=true;entry.scrollIntoView()}}show();addEventListener("hashchange",show)})();</script><p>'  + indexLink + '</p></section>' + schema
    };
  }

  if (path === 'articles/') {
    const cards = edition.articles.map((article, i) => {
      const href = indexPath + content.articles[i].slug + '/';
      return '<section><h2>' + link(href, article.title) + '</h2><p>' + escape(article.lead) + '</p></section>';
    }).join('');
    return {
      title: edition.indexTitle,
      description: edition.indexDescription,
      body: '<section class="editorial"><h1>' + escape(edition.indexTitle) + '</h1><p>' +
        escape(edition.indexDescription) + '</p>' + cards + '</section>'
    };
  }

  const index = content.articles.findIndex(article => path === 'articles/' + article.slug + '/');
  if (index < 0) return null;
  const article = edition.articles[index];
  const sources = content.articles[index].sources;
  const references = sources.map(source => link(source, sourceLabel(source))).join(' · ');
  const sections = article.sections.map(([heading, ...paragraphs]) =>
    '<section><h2>' + escape(heading) + '</h2>' +
    paragraphs.map(paragraph => '<p>' + escape(paragraph) + '</p>').join('') + '</section>'
  ).join('');
  const schema = structured({
    '@type': 'Article',
    headline: article.title,
    description: article.lead,
    inLanguage: language,
    mainEntityOfPage: origin + base + path,
    citation: sources
  });
  return {
    title: article.title,
    description: article.lead,
    body: '<article class="editorial"><p>' + indexLink + '</p><h1>' + escape(article.title) +
      '</h1><p>' + escape(article.lead) + '</p>' + sections + '<p>' + escape(edition.sourcesLabel) +
      ' · ' + references + '</p><p>' + link(base + 'faq/', edition.faqTitle) + '</p></article>' + schema
  };
}

export function latestEditorialCards(language) {
  const edition = editionFor(language);
  if (!edition) return '';
  const base = '/' + language + '/';
  const faqCards = edition.faq.slice(-2).reverse().map(([title], index) => ({
    href: base + 'faq/#faq-' + (edition.faq.length - index), title, label: edition.faqTitle
  }));
  const articleCards = edition.articles.slice(-3).reverse().map((article, index) => ({
    href: base + 'articles/' + content.articles[content.articles.length - 1 - index].slug + '/',
    title: article.title, label: edition.articlesLabel
  }));
  const cards = [...faqCards, ...articleCards].map(({href, title, label}) =>
    '<a class="reading-card" href="' + escape(href) + '"><small>' + escape(label) +
    '</small><strong>' + escape(title) + '</strong></a>'
  ).join('');
  return '<style>.reading-section{margin:2.5rem 0}.reading-section h2{font-size:clamp(1.4rem,3vw,2.1rem);margin:0 0 1rem}.reading-cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,13rem),1fr));gap:.7rem}.reading-card{display:flex;flex-direction:column;gap:.55rem;padding:1rem;border:1px solid #dedee2;border-radius:.65rem;background:white;line-height:1.4}.reading-card small{color:#58585d}.reading-card:hover,.reading-card:focus-visible{border-color:currentColor}.guide details[id]{scroll-margin-top:6rem}@media(max-width:650px){.reading-cards{display:flex;overflow-x:auto;padding:.2rem .2rem .65rem;scroll-snap-type:x proximity}.reading-card{min-width:70%;scroll-snap-align:start}}</style><section class="reading-section"><h2>' + escape(edition.faqTitle) + ' · ' + escape(edition.articlesLabel) + '</h2><div class="reading-cards">' + cards + '</div></section>';
}

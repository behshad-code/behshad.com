/** Static source-to-page builder. Run node build.mjs in this directory.
 * Review output uses noindex, no analytics and the stable first-party sandbox URL.
 * For approved production only: supply --production --out=PATH, datePublished in catalog.
 */
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const source=path.dirname(fileURLToPath(import.meta.url));
const args=process.argv.slice(2);
const prod=args.includes('--production') || path.basename(source)==='learning';
const outArg=args.find(a=>a.startsWith('--out='));
if(prod&&!outArg&&path.basename(source)!=='learning') throw new Error('Production output must specify a separate --out= staging directory.');
const out=outArg?path.resolve(outArg.slice(6)):source;
const base=prod?'/learning/':'/sandbox/learning-review/';
const site='https://behshad.com';
const beyond=prod?'/#beyond':'/sandbox/learning-review/beyond/#beyond';
const catalog=JSON.parse(fs.readFileSync(path.join(source,'catalog.json'),'utf8'));
const read=p=>fs.readFileSync(path.join(source,p),'utf8');
// Bust stale browser and CDN caches when shared editorial styles change.
const cssVersion=createHash('sha256').update(read('learning.css')).digest('hex').slice(0,12);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const json=v=>JSON.stringify(v).replace(/</g,'\\u003c');
const write=(file,content)=>{let p=path.join(out,file);fs.mkdirSync(path.dirname(p),{recursive:true});fs.writeFileSync(p,content)};
const articles=catalog.articles.map(item=>{
  if(!/^[a-z0-9-]+$/.test(item.slug))throw new Error('Invalid slug');
  if(prod&&!/^\d{4}-\d{2}-\d{2}$/.test(item.datePublished||''))throw new Error('Set approved publication date before building production.');
  const body=read(item.content);
  const wordCount=body.replace(/<[^>]+>/g,' ').replace(/&\w+;/g,' ').trim().split(/\s+/).length;
  return {...item,body,wordCount,time:Math.ceil(wordCount/220)};
});
if(new Set(articles.map(a=>a.slug)).size!==articles.length)throw new Error('Duplicate slug');
const header=read('templates/header.html').replace('/sandbox/learning-review/beyond/#beyond',beyond);
const footer=read('templates/footer.html');
const preview=prod?'':'<div class="preview-label">Learning review <span>Sandbox · Production unchanged</span></div>';
function schema(crumbs,article){
  const items=crumbs.map(([name,href],i)=>({'@type':'ListItem',position:i+1,name,item:site+href}));
  const data={'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:items};
  if(!article)return [data];
  const a={'@context':'https://schema.org','@type':'Article',headline:article.title,description:article.description,author:{'@type':'Person',name:article.author,url:site+'/'},image:[site+base+article.social],mainEntityOfPage:site+base+article.slug+'/',articleSection:article.category,wordCount:article.wordCount,inLanguage:'en-US'};
  if(article.datePublished)a.datePublished=article.datePublished;
  return [data,a];
}
function doc({title,description,url,social,alt,type='website',structured,body}){
  const absolute=site+url; const image=site+base+social;
  return `<!doctype html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="theme-color" content="#061724"><meta name="color-scheme" content="dark light">
<meta name="robots" content="${prod?'index,follow,max-image-preview:large':'noindex,nofollow'}">
<link rel="icon" type="image/x-icon" href="/favicon.ico"><link rel="icon" type="image/png" sizes="48x48" href="/favicon-48.png">
<title>${esc(title)}</title><meta name="description" content="${esc(description)}">
<link rel="canonical" href="${absolute}"><meta property="og:url" content="${absolute}">
<meta property="og:type" content="${type}"><meta property="og:site_name" content="Behshad Beheshti">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}">
<meta property="og:image" content="${image}"><meta property="og:image:alt" content="${esc(alt)}">
<meta property="og:image:type" content="image/jpeg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(title)}"><meta name="twitter:description" content="${esc(description)}"><meta name="twitter:image" content="${image}"><meta name="twitter:image:alt" content="${esc(alt)}">
<script type="application/ld+json">${json(structured)}</script>
<link rel="stylesheet" href="/site.css"><link rel="stylesheet" href="/footer.css"><link rel="stylesheet" href="${base}learning.css?v=${cssVersion}">
<script src="${base}learning.js" defer></script></head>
<body class="learning-page">${preview}<a class="learning-skip" href="#main-content">Skip to content</a>${header}
${body}
${footer}</body></html>
`;
}
function crumbs(article){
  return `<nav class="learning-crumbs" aria-label="Breadcrumb"><a href="${beyond}">Beyond Work</a><span aria-hidden="true">/</span>${article?`<a href="${base}">Learning</a><span aria-hidden="true">/</span><span aria-current="page">${esc(article.title.includes(' — ')?article.title.split(' — ')[0]:article.title.split(',')[0])}</span>`:'<span aria-current="page">Learning</span>'}</nav>`;
}
const categories=[...new Set(articles.map(a=>a.category))];
const filter=categories.length>1?`<div class="library-filter"><label for="category-filter">Topic</label><select id="category-filter"><option value="all">All topics</option>${categories.map(c=>`<option value="${esc(c)}">${esc(c)}</option>`).join('')}</select></div>`:'';
const cards=articles.map(a=>`<a class="lesson-card" data-lesson-category="${esc(a.category)}" href="${base+a.slug}/"><div class="lesson-card-art"><img src="${base+a.thumbnail}" width="640" height="427" alt="${esc(a.imageAlt)}" decoding="async"></div><div class="lesson-card-content"><div class="lesson-card-meta"><span>${esc(a.category)}</span><span aria-hidden="true">·</span><span>${a.time} min read</span></div><h3>${esc(a.title)}</h3><p>${esc(a.description)}</p><span class="lesson-read">Read the lesson <span aria-hidden="true">→</span></span></div></a>`).join('\n');
const libBody=`<main id="main-content"><section class="learning-hero"><div class="learning-wrap">${crumbs()}<p class="learning-kicker">Beyond Work</p><h1 class="learning-title">Learning.<br><span>Always something new.</span></h1><p class="learning-intro">${esc(catalog.description)}</p></div></section><section class="library" aria-labelledby="library-title"><div class="learning-wrap"><div class="library-heading"><h2 id="library-title">The Learning library</h2>${filter}<p>${articles.length} ${articles.length===1?'lesson':'lessons'}</p></div><div class="library-grid ${articles.length===1?'single':''}">${cards}</div></div></section></main>`;
write('index.html',doc({title:'Learning. Always something new. | Behshad Beheshti',description:catalog.description,url:base,social:articles[0].social,alt:articles[0].imageAlt,structured:schema([['Home','/'],['Beyond Work',beyond],['Learning',base]]),body:libBody}));
articles.forEach((a,i)=>{
  const toc=a.chapters.map(([id,label])=>`<li><a href="#${esc(id)}">${esc(label)}</a></li>`).join('');
  const prev=articles[i-1], next=articles[i+1];
  const navigation=`<nav class="lesson-nav" aria-label="Lesson navigation">${prev?`<a rel="prev" href="${base+prev.slug}/">← ${esc(prev.title)}</a>`:''}<a href="${base}">← Learning library</a>${next?`<a rel="next" href="${base+next.slug}/">${esc(next.title)} →</a>`:''}<a href="${beyond}">Beyond Work →</a></nav>`;
  const separator=a.title.includes(' — ')?' — ':', ';
  const [mainTitle,...rest]=a.title.split(separator);
  const heroTitle=rest.length?`${esc(mainTitle)}${separator===' — '?'&nbsp;—':separator.trimEnd()}<br><span>${esc(rest.join(separator))}</span>`:esc(a.title);
  const date=a.datePublished?`<span aria-hidden="true">·</span><time datetime="${esc(a.datePublished)}">${new Date(a.datePublished+'T12:00:00Z').toLocaleDateString('en-US',{year:'numeric',month:'long',day:'numeric',timeZone:'UTC'})}</time>`:'';
  const body=`<main id="main-content"><article><header class="lesson-hero"><div class="learning-wrap">${crumbs(a)}<div class="lesson-hero-grid"><div><p class="learning-kicker">${esc(a.category)}</p><h1>${heroTitle}</h1><p class="lesson-deck">${esc(a.description)}</p><div class="lesson-meta"><span>By ${esc(a.author)}</span><span aria-hidden="true">·</span><span>${a.time} min read</span>${date}</div></div><figure><img src="${base+a.hero}" alt="${esc(a.imageAlt)}" width="1280" height="853" fetchpriority="high" decoding="async"></figure></div></div></header><nav class="lesson-toc" aria-label="Article sections"><div class="learning-wrap"><strong>In this lesson</strong><ul>${toc}</ul></div></nav><div class="lesson-body">${a.body}${navigation}</div></article></main>`;
  write(a.slug+'/index.html',doc({title:a.title+' | Behshad Beheshti',description:a.description,url:base+a.slug+'/',social:a.social,alt:a.imageAlt,type:'article',structured:schema([['Home','/'],['Beyond Work',beyond],['Learning',base],[a.title,base+a.slug+'/']],a),body}));
});
if(out!==source){
  for(const f of ['learning.css','learning.js','catalog.json'])fs.copyFileSync(path.join(source,f),path.join(out,f));
  for(const d of ['assets','content','templates'])fs.cpSync(path.join(source,d),path.join(out,d),{recursive:true});
  fs.copyFileSync(path.join(source,'build.mjs'),path.join(out,'build.mjs'));
}
console.log('Built '+articles.length+' lesson(s) at '+base);

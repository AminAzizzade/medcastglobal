/* Paket gerektirmeyen dosya yolu ve temel sayfa yükleme kontrolü. */
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');

const root = path.resolve(__dirname, '..');
const pages = ['index.html', 'about.html', 'icerikler.html', 'egitimler.html', 'detay.html', 'ogrenme-yolu.html', 'egitmenler.html'];
const read = file => fs.readFileSync(file, 'utf8');
const pageScripts = new Map();
const styles = new Set();
const failures = [];
function checkResource(owner, reference) {
  if (!reference || /^(?:https?:|data:|mailto:|tel:|#|\/\/)/i.test(reference)) return;
  let relative = reference.split(/[?#]/)[0];
  if (!relative) return;
  try { relative = decodeURIComponent(relative); } catch { failures.push(`${owner}: geçersiz URL ${reference}`); return; }
  const target = path.resolve(path.dirname(owner), relative);
  if (!fs.existsSync(target) || !fs.statSync(target).isFile()) failures.push(`${path.relative(root, owner)}: ${reference} bulunamadı`);
  return target;
}
for (const page of pages) {
  const file = path.join(root, page);
  const html = read(file);
  const scripts = [...html.matchAll(/<script\b[^>]*\bsrc=["']([^"']+)["'][^>]*>/gi)].map(match => match[1]);
  pageScripts.set(page, scripts);
  for (const match of html.matchAll(/<(?:script|link|img|a)\b[^>]*?\b(?:src|href)=["']([^"']+)["']/gi)) {
    const target = checkResource(file, match[1]);
    if (target && /\.css$/i.test(target)) styles.add(target);
  }
  assert(html.includes('data-shared-header') && html.includes('data-shared-footer'), `${page}: ortak sayfa alanları eksik`);
  const scriptNames = scripts.map(script => script.replace(/\.caf0327(?=\.js$)/, ''));
  const before = (a, b) => scriptNames.indexOf(a) >= 0 && scriptNames.indexOf(a) < scriptNames.indexOf(b);
  assert(before('scripts/components/header.js', 'scripts/components/shell.js'), `${page}: üst menü yükleme sırası hatalı`);
  assert(before('scripts/components/footer.js', 'scripts/components/shell.js'), `${page}: footer yükleme sırası hatalı`);
  if (scripts.includes('scripts/data/site-data.js')) {
    for (const part of ['courses', 'articles', 'home']) assert(before(`scripts/data/${part}.js`, 'scripts/data/site-data.js'), `${page}: veri yükleme sırası hatalı`);
  }
  for (const script of scripts) new vm.Script(read(path.join(root, script)), { filename: script });
}
for (const style of styles) {
  for (const match of read(style).matchAll(/url\(\s*(['"]?)(.*?)\1\s*\)/gi)) checkResource(style, match[2]);
}

// İçerik dosyaları klasik script olarak yüklenir; tüm görsel yolları HTML köküne göredir.
const dataContext = vm.createContext({});
for (const file of ['courses.js', 'articles.js', 'home.js', 'site-data.js', 'about.js', 'icerikler.js']) {
  vm.runInContext(read(path.join(root, 'scripts/data', file)), dataContext, { filename: file });
}
const data = JSON.parse(vm.runInContext('JSON.stringify({siteData, aboutContent, readingData})', dataContext));
function checkAssets(value) {
  if (typeof value === 'string' && value.startsWith('assets/')) checkResource(path.join(root, 'index.html'), value);
  else if (Array.isArray(value)) value.forEach(checkAssets);
  else if (value && typeof value === 'object') Object.values(value).forEach(checkAssets);
}
checkAssets(data);
assert(data.siteData.courses.length > 0 && data.siteData.articles.length > 0, 'Eğitim veya içerik verileri boş.');
assert(data.aboutContent.principles.items.length > 0, 'Hakkımızda ilkeleri boş.');
if (failures.length) throw new Error(failures.join('\n'));

// Temel DOM taklidi, sayfa giriş kodlarının bağımlılık sırası ve temel veri akışını kontrol eder.
class Element {
  constructor() {
    this.children = []; this.dataset = {}; this.style = {}; this.attributes = {}; this.listeners = {};
    this.value = ''; this.textContent = ''; this.innerHTML = ''; this.hidden = false;
    const classes = new Set();
    this.classList = { add: (...names) => names.forEach(name => classes.add(name)), remove: (...names) => names.forEach(name => classes.delete(name)), contains: name => classes.has(name), toggle: (name, force) => { const active = force === undefined ? !classes.has(name) : force; if (active) classes.add(name); else classes.delete(name); return active; } };
  }
  append(...nodes) { this.children.push(...nodes); }
  replaceChildren(...nodes) { this.children = nodes; }
  addEventListener(type, callback) { this.listeners[type] = callback; }
  setAttribute(name, value) { this.attributes[name] = String(value); }
  getAttribute(name) { return this.attributes[name] ?? null; }
  focus() {}
  querySelectorAll() { return []; }
}
function smokePage(page, search = '') {
  const nodes = new Map();
  const get = selector => { if (!nodes.has(selector)) nodes.set(selector, new Element()); return nodes.get(selector); };
  const document = {
    body: new Element(), documentElement: new Element(), hidden: false, title: '',
    querySelector: get, getElementById: id => get('#' + id), querySelectorAll: selector => selector === '.reading-feature-image img' ? [get('slide-image-1'), get('slide-image-2')] : [], createElement: () => new Element(),
    createTextNode: text => ({ textContent: text }), addEventListener() {}
  };
  document.body.dataset.page = ({ 'about.html':'about', 'icerikler.html':'contents', 'egitimler.html':'courses', 'detay.html':'detail', 'egitmenler.html':'faculty' })[page] || '';
  document.documentElement.dataset.theme = 'v3';
  const location = new URL(`http://localhost/${page}${search}`);
  const context = vm.createContext({ document, location, URL, URLSearchParams, Intl,
    window: { addEventListener() {} }, history: { pushState() {} }, localStorage: { getItem() { return null; }, setItem() {} },
    matchMedia: () => ({ matches: false, addEventListener() {} }),
    setTimeout: () => 1, setInterval: () => 1, clearInterval() {}, requestAnimationFrame: fn => fn(),
    Image: class { constructor() { this.complete = false; } decode() { return { then: callback => callback() }; } }
  });
  for (const script of pageScripts.get(page)) vm.runInContext(read(path.join(root, script)), context, { filename: script });
  assert(get('[data-shared-header]').innerHTML.includes('alt-nav'), `${page}: menü oluşturulamadı`);
  assert(get('[data-shared-footer]').innerHTML.includes('alt-footer'), `${page}: footer oluşturulamadı`);
  return { get, document };
}
const homePage = smokePage('index.html');
assert.equal(homePage.get('#alt-course-list').children.length, Math.min(4, data.siteData.courses.length));
const homeFaculty = homePage.get('#alt-faculty-list').children;
const directoryFaculty = smokePage('egitmenler.html').get('#faculty-directory').children;
assert.equal(homeFaculty.length, 3);
assert.deepEqual(
  homeFaculty.map(card => [card.children[1].textContent, card.children[0].style.backgroundPositionX]),
  directoryFaculty.map(profile => [profile.children[1].children[1].textContent, profile.children[0].children[0].style.backgroundPositionX])
);
assert.equal(smokePage('about.html').get('#principles-list').children.length, data.aboutContent.principles.items.length);
const coursesPage = smokePage('egitimler.html');
assert.equal(coursesPage.get('#course-catalog-list').children.length, data.siteData.courses.length);
const courseQuery = coursesPage.get('#course-search');
courseQuery.value = 'SVST'; courseQuery.listeners.input();
assert.equal(coursesPage.get('#course-catalog-list').children.length, 1);
coursesPage.get('#course-reset').listeners.click();
assert.equal(coursesPage.get('#course-catalog-list').children.length, data.siteData.courses.length);
const beginnerFilter = coursesPage.get('#level-options').children[0].children[0];
beginnerFilter.checked = true;
beginnerFilter.listeners.change();
assert.equal(coursesPage.get('#course-catalog-list').children.length, 3);
coursesPage.get('#course-reset').listeners.click();
assert.equal(beginnerFilter.checked, false);
assert.equal(coursesPage.get('#course-catalog-list').children.length, data.siteData.courses.length);
const contents = smokePage('icerikler.html');
assert.equal(contents.get('#reading-list').children.length, data.siteData.articles.length);
const select = contents.get('#reading-category'); select.value = 'rehber'; select.listeners.change();
assert.equal(contents.get('#reading-list').children.length, data.siteData.articles.filter(item => item.category === 'KLİNİK REHBER').length);
function* descendants(element) {
  for (const child of element.children || []) {
    yield child;
    yield* descendants(child);
  }
}
for (const [index, course] of data.siteData.courses.entries()) {
  const detailUrl = `detay.html?tur=egitim&id=${index}`;
  const cards = [coursesPage.get('#course-catalog-list').children[index], homePage.get('#alt-course-list').children[index]];
  for (const card of cards.filter(Boolean)) {
    const links = [...descendants(card)].filter(node => node.href);
    assert(links.some(link => link.href === detailUrl && link.textContent === course.title));
    assert(links.some(link => link.href === detailUrl + '#ornek-video'));
  }
  const detail = smokePage('detay.html', '?tur=egitim&id=' + index);
  const rendered = [...descendants(detail.get('main'))];
  assert.equal(rendered.find(node => node.id === 'detail-title')?.textContent, course.title);
  assert(rendered.some(node => node.id === 'ornek-video'));
}
console.log(`${pages.length} sayfanın kaynakları ve temel yükleme kontrolleri başarılı.`);

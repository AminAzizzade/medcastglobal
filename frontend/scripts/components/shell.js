/* Ortak şablonları yerleştirir, menüyü ve etkin bağlantıyı yönetir. */
const isAboutPage = document.body.dataset.page === 'about';
const isContentsPage = document.body.dataset.page === 'contents';
const isCoursesPage = document.body.dataset.page === 'courses';
const isFacultyPage = document.body.dataset.page === 'faculty';
const isSubPage = isAboutPage || isContentsPage || isCoursesPage || isFacultyPage || document.body.dataset.page === 'detail';
function sharedLinks(markup) {
  if (!isSubPage) return markup;
  return markup.replace(/href="#(alt-[^"]+)"/g, 'href="index.html#$1"').replace('href="index.html#alt-home" class="alt-back-to-top"', 'href="#about-top" class="alt-back-to-top"');
}
document.querySelector('[data-shared-header]').innerHTML = sharedLinks(sharedHeader).replace(/href="(?:index\.html)?#alt-articles"(?=>İçerikler)/, 'href="icerikler.html"').replace(/href="(?:index\.html)?#alt-webinars"(?=>Eğitimler<)/, 'href="egitimler.html"');
const isCourseDetail = document.body.dataset.page === 'detail' && new URLSearchParams(location.search).get('tur') === 'egitim';
document.querySelector('[data-shared-footer]').innerHTML = sharedLinks(sharedFooter);
const sharedMenu = document.querySelector('.alt-menu-toggle');
sharedMenu.addEventListener('click', () => {
  const expanded = sharedMenu.getAttribute('aria-expanded') === 'true';
  sharedMenu.setAttribute('aria-expanded', String(!expanded));
  sharedMenu.setAttribute('aria-label', expanded ? 'Menüyü aç' : 'Menüyü kapat');
});
const sharedNavLinks = [...document.querySelectorAll('.alt-nav a:not(.alt-nav-cta)')];
function updateSharedNavigation() {
  const activeHref = isSubPage ? (isAboutPage ? 'about.html' : isContentsPage ? 'icerikler.html' : isFacultyPage ? 'egitmenler.html' : isCoursesPage || isCourseDetail ? 'egitimler.html' : '') : (location.hash || '#alt-home');
  const active = sharedNavLinks.find(link => link.getAttribute('href') === activeHref) || (isSubPage ? null : sharedNavLinks[0]);
  sharedNavLinks.forEach(link => { if (link === active) link.setAttribute('aria-current', 'location'); else link.removeAttribute('aria-current'); });
}
document.querySelectorAll('.alt-nav a').forEach(link => link.addEventListener('click', () => { sharedMenu.setAttribute('aria-expanded', 'false'); sharedMenu.setAttribute('aria-label', 'Menüyü aç'); }));
if (!isSubPage) {
  document.querySelectorAll('[data-shared-header] a[href="index.html"], [data-shared-footer] a[href="index.html"]').forEach(link => link.addEventListener('click', event => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (location.hash) history.replaceState(null, '', location.pathname + location.search);
    window.scrollTo({ top: 0, behavior: 'instant' });
    updateSharedNavigation();
  }));
}
window.addEventListener('hashchange', updateSharedNavigation);
updateSharedNavigation();

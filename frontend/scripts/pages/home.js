/* Ana sayfa bölümleri ortak içerik verilerinden oluşturulur. */
document.querySelector('#alt-highlights').innerHTML = siteData.highlights.map(item => `<div class="alt-highlight">${icon(item.icon)}<div><strong>${item.title}</strong><span>${item.text}</span></div></div>`).join('');
document.querySelector('#alt-article-list').innerHTML = siteData.articles.map(item => `<a href="${item.categoryKey ? `icerikler.html?kategori=${encodeURIComponent(item.categoryKey)}#yayinlar` : 'icerikler.html'}" class="alt-card alt-editorial"><div class="alt-card-image alt-article-image"><img src="${item.image}" alt="" loading="lazy"></div><div class="alt-card-body"><span class="alt-article-category">${item.shortLabel || item.category}</span><h3>${item.title}</h3><p>${item.description}</p></div></a>`).join('');
renderCourseCards(document.querySelector('#alt-course-list'), siteData.courses.slice(0, 4));
const facultyCards = document.querySelector('#alt-faculty-list');
facultyProfiles.forEach(teacher => {
  const card = document.createElement('article');
  card.className = 'alt-faculty-card';
  const portrait = document.createElement('div');
  portrait.className = 'faculty-portrait';
  portrait.style.backgroundPositionX = teacher.portraitPosition;
  portrait.setAttribute('aria-hidden', 'true');
  const name = document.createElement('h3');
  name.textContent = teacher.name;
  const specialty = document.createElement('p');
  specialty.textContent = teacher.specialty;
  card.append(portrait, name, specialty);
  facultyCards.append(card);
});
if (document.documentElement.dataset.theme === 'v3' && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.documentElement.classList.add('intro-animating');
  setTimeout(() => document.documentElement.classList.remove('intro-animating'), 4100);
}

/* Ana sayfa bölümleri ortak içerik verilerinden oluşturulur. */
document.querySelector('#alt-highlights').innerHTML = siteData.highlights.map(item => `<div class="alt-highlight">${icon(item.icon)}<div><strong>${item.title}</strong><span>${item.text}</span></div></div>`).join('');
document.querySelector('#alt-article-list').innerHTML = siteData.articles.map(item => `<a href="${item.categoryKey ? `icerikler.html?kategori=${encodeURIComponent(item.categoryKey)}#yayinlar` : 'icerikler.html'}" class="alt-card alt-editorial"><div class="alt-card-image alt-article-image"><img src="${item.image}" alt="" loading="lazy"></div><div class="alt-card-body"><span class="alt-article-category">${item.shortLabel || item.category}</span><h3>${item.title}</h3><p>${item.description}</p></div></a>`).join('');
renderCourseCards(document.querySelector('#alt-course-list'), siteData.courses.slice(0, 4));
document.querySelector('#alt-faculty-list').innerHTML = siteData.teachers.map(item => `<article class="alt-faculty-card"><span class="alt-avatar">${item.initials}</span><h3>${item.name}</h3><p>${item.description.replace('\n', '<br>')}</p></article>`).join('');
if (document.documentElement.dataset.theme === 'v3' && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.documentElement.classList.add('intro-animating');
  setTimeout(() => document.documentElement.classList.remove('intro-animating'), 4100);
}

// Bu tasarım tek sayfalı olduğundan etkin bağlantı URL'deki bölümden belirlenir.

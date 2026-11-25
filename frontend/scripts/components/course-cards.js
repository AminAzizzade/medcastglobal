/* Ana sayfa ve eğitim kataloğunun ortak kartları. */
function renderCourseCards(container, courses) {
  courses.forEach(item => {
    const card = document.createElement('article'); card.className = 'catalog-card';
    const image = document.createElement('img'); image.className = 'catalog-card-image'; image.src = item.image; image.alt = ''; image.loading = 'lazy';
    const body = document.createElement('div'); body.className = 'catalog-card-body';
    const title = document.createElement('h3'); title.textContent = item.title;
    const description = document.createElement('p'); description.className = 'catalog-card-description'; description.textContent = item.summary || 'Eğitim kapsamı yakında paylaşılacaktır.';
    const instructor = document.createElement('p'); instructor.className = 'catalog-card-instructor'; instructor.textContent = 'Eğitmen';
    const meta = document.createElement('div'); meta.className = 'catalog-card-meta';
    const duration = document.createElement('span'); duration.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>'; duration.append(document.createTextNode(item.duration)); meta.append(duration);
    const access = document.createElement('span'); access.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 2v6M17 2v6M3 10h18M7 14h2M11 14h2M15 14h2M7 18h2M11 18h2"/></svg>'; access.append(document.createTextNode(item.accessDuration || 'Erişim bilgisi yakında')); meta.append(access);
    const actions = document.createElement('div'); actions.className = 'catalog-card-actions';
    const sample = document.createElement(item.sampleUrl ? 'a' : 'span'); sample.className = 'catalog-card-sample'; sample.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="m10 8 6 4-6 4z" fill="currentColor" stroke="none"/></svg>'; sample.append(document.createTextNode('Örnek ders'));
    if (item.sampleUrl) sample.href = item.sampleUrl; else { sample.setAttribute('aria-disabled', 'true'); sample.title = 'Örnek ders bağlantısı yakında eklenecek'; }
    actions.append(sample);
    const detail = document.createElement('a'); detail.href = `detay.html?tur=egitim&id=${siteData.courses.indexOf(item)}`; detail.className = 'alt-button catalog-card-detail'; detail.textContent = 'Eğitimi incele'; actions.append(detail);
    const content = document.createElement('div'); content.className = 'catalog-card-content'; content.append(title, description);
    const footer = document.createElement('div'); footer.className = 'catalog-card-footer'; footer.append(instructor, meta, actions);
    body.append(content, footer); card.append(image, body); container.append(card);
  });

}

/* Ana sayfa ve eğitim kataloğunun ortak kartları. */
function renderCourseCards(container, courses) {
  for (const course of courses) {
    const detailUrl = `detay.html?tur=egitim&id=${siteData.courses.indexOf(course)}`;
    const card = document.createElement('article');
    card.className = 'catalog-card';

    const image = document.createElement('img');
    image.className = 'catalog-card-image';
    image.src = course.image;
    image.alt = '';
    image.loading = 'lazy';
    const sample = document.createElement('a');
    sample.className = 'catalog-card-sample';
    sample.href = detailUrl + '#ornek-video';
    sample.setAttribute('aria-label', 'Örnek dersi izle: ' + course.title);
    sample.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="m10 8 6 4-6 4z" fill="currentColor" stroke="none"/></svg>';
    sample.append(document.createTextNode('Örnek dersi izle'));
    const cover = document.createElement('div');
    cover.className = 'catalog-card-cover';
    cover.append(image, sample);

    const title = document.createElement('h3');
    const titleLink = document.createElement('a');
    titleLink.href = detailUrl;
    titleLink.textContent = course.title;
    title.append(titleLink);
    const description = document.createElement('p');
    description.className = 'catalog-card-description';
    description.textContent = course.summary || 'Eğitim kapsamı yakında paylaşılacaktır.';

    const duration = document.createElement('span');
    duration.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>';
    duration.append(document.createTextNode(course.duration));
    const access = document.createElement('span');
    access.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 2v6M17 2v6M3 10h18M7 14h2M11 14h2M15 14h2M7 18h2M11 18h2"/></svg>';
    access.append(document.createTextNode(course.accessDuration || 'Erişim bilgisi yakında'));
    const meta = document.createElement('div');
    meta.className = 'catalog-card-meta';
    meta.append(duration, access);

    const body = document.createElement('div');
    body.className = 'catalog-card-body';
    body.append(title, description, meta);
    card.append(cover, body);
    container.append(card);
  }
}

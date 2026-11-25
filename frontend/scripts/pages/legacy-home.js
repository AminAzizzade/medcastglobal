/* Ana sayfanın önceki tasarımındaki etkileşimler. */
const benefits = document.querySelector('#benefits');
benefits.innerHTML = siteData.benefits.map(item => `<div class="benefit"><span class="benefit-icon">${icon(item.icon)}</span><div><h3>${item.title}</h3><p>${item.description}</p></div></div>`).join('');
const courses = document.querySelector('#course-list');
courses.innerHTML = siteData.courses.map(item => `<article class="course-card"><div class="course-image"><img src="${item.image}" alt="" loading="lazy"><span class="course-badge">Canlı Webinar</span></div><div class="course-info"><h3>${item.title}</h3><div class="course-meta"><span>${icon('calendar')}${item.date}</span><span>${icon('clock')}${item.duration}</span></div></div></article>`).join('');
document.querySelector('#event-list').innerHTML = siteData.events.map(item => `<a class="event-row" href="#iletisim"><span><strong>${item.title}</strong><small>${item.date} <i></i> ${item.format}</small></span><span class="event-arrow">›</span></a>`).join('');
document.querySelector('#teacher-list').innerHTML = siteData.teachers.map(item => `<div class="teacher"><span class="avatar">${item.initials}</span><div><strong>${item.name}</strong><p>${item.description.replace('\n', '<br>')}</p></div></div>`).join('');
document.querySelectorAll('[data-icon]').forEach(el => el.innerHTML = icon(el.dataset.icon));
document.querySelectorAll('.slider-arrow').forEach(button => button.addEventListener('click', () => courses.scrollBy({left: button.classList.contains('next') ? 310 : -310, behavior: 'smooth'})));
const menu = document.querySelector('.menu-toggle');
menu.addEventListener('click', () => { const open = document.body.classList.toggle('menu-open'); menu.setAttribute('aria-expanded', open); menu.setAttribute('aria-label', open ? 'Menüyü kapat' : 'Menüyü aç'); });
document.querySelectorAll('.main-nav a').forEach(link => link.addEventListener('click', () => { document.body.classList.remove('menu-open'); menu.setAttribute('aria-expanded', 'false'); }));
const dialog = document.querySelector('.search-dialog');
document.querySelector('.search-toggle').addEventListener('click', () => { dialog.showModal(); document.querySelector('#site-search').focus(); });
document.querySelector('#site-search').addEventListener('input', event => { const value = event.target.value.trim().toLocaleLowerCase('tr'); const matches = value ? siteData.courses.filter(course => course.title.toLocaleLowerCase('tr').includes(value)) : []; document.querySelector('.search-results').innerHTML = matches.map(course => `<a href="#egitimler">${course.title} <span>→</span></a>`).join('') || (value ? '<p>Bu aramayla eşleşen eğitim bulunamadı.</p>' : ''); });
document.querySelector('.search-results').addEventListener('click', event => { if (event.target.closest('a')) dialog.close(); });


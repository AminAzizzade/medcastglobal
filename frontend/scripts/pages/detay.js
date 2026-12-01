const detailParams = new URLSearchParams(location.search);
const detailType = detailParams.get('tur');
const detailId = detailParams.get('id');
const detailItems = detailType === 'egitim' ? siteData.courses : detailType === 'icerik' ? siteData.articles : detailType === 'yayin' ? readingData.items : [];
const detailItem = detailType === 'yayin' && detailId === 'featured' ? readingData.featured : /^(0|[1-9]\d*)$/.test(detailId ?? '') ? detailItems[Number(detailId)] : null;
const detailBack = document.querySelector('#detail-back');
detailBack.href = detailType === 'egitim' ? 'egitimler.html' : detailType === 'yayin' ? 'icerikler.html' : 'index.html#alt-articles';
detailBack.textContent = detailType === 'egitim' ? '← Eğitimlere dön' : '← İçeriklere dön';
if (detailItem) {
  document.title = `${detailItem.title} | Medcast Global`;
}
if (detailItem && detailType === 'egitim') {
  renderCourseDetail(detailItem);
} else if (detailItem) {
  document.querySelector('#detail-title').textContent = detailItem.title;
  document.querySelector('#detail-category').textContent = detailItem.category;
  document.querySelector('#detail-description').textContent = detailItem.description;
  document.querySelector('#detail-image').src = detailItem.image;
  document.querySelector('#detail-image').alt = detailItem.alt || '';
  if (detailType === 'yayin') document.querySelector('.detail-notice').textContent = 'Tasarım örneği. Bu içerik henüz yayına hazır değildir.';
} else {
  document.querySelector('#detail-title').textContent = 'İçerik bulunamadı';
  document.querySelector('.detail-notice').hidden = true;
  document.querySelector('#detail-image').hidden = true;
}

function renderCourseDetail(course) {
  document.body.classList.add('course-detail');
  const main = document.querySelector('main');
  const layout = document.createElement('div');
  layout.className = 'course-page-grid';

  const trail = document.createElement('nav');
  trail.className = 'course-detail-trail';
  trail.setAttribute('aria-label', 'Sayfa konumu');
  const back = document.createElement('a');
  back.href = 'egitimler.html#egitim-katalog';
  back.textContent = 'Eğitimler';
  const divider = document.createElement('span');
  divider.textContent = '›';
  divider.setAttribute('aria-hidden', 'true');
  const category = document.createElement('span');
  category.textContent = course.series?.replace(/ serisi$/i, '') || course.route?.stage || 'Radyoloji';
  trail.append(back, divider, category);

  const intro = document.createElement('header');
  intro.className = 'course-introduction';
  const label = document.createElement('p');
  label.className = 'alt-kicker';
  label.textContent = 'ÇEVRİM İÇİ EĞİTİM';
  const title = document.createElement('h1');
  title.id = 'detail-title';
  title.textContent = course.title;
  const summary = document.createElement('p');
  summary.className = 'course-detail-summary';
  summary.textContent = course.summary || course.intro || '';
  const quickFacts = document.createElement('div');
  quickFacts.className = 'course-quick-facts';
  for (const [symbol, value] of [['clock', course.duration], ['calendar', course.accessDuration]]) {
    if (!value) continue;
    const fact = document.createElement('span');
    fact.innerHTML = icon(symbol);
    fact.append(document.createTextNode(value));
    quickFacts.append(fact);
  }
  const registration = document.createElement('details');
  registration.className = 'course-registration';
  const action = document.createElement('summary');
  action.className = 'alt-button';
  action.textContent = 'Eğitime kaydol';
  registration.append(action);
  for (const text of [course.audience, course.registrationProcess]) {
    if (!text) continue;
    const paragraph = document.createElement('p');
    paragraph.textContent = text;
    registration.append(paragraph);
  }
  const contact = document.createElement('a');
  contact.href = 'index.html#alt-contact';
  contact.textContent = 'Kayıt için iletişime geç';
  registration.append(contact);
  intro.append(label, title, summary, quickFacts, registration);

  const media = document.createElement('section');
  media.className = 'course-detail-media';
  media.setAttribute('aria-labelledby', 'course-samples-title');
  const player = document.createElement('div');
  player.className = 'course-player';
  player.id = 'ornek-video';
  const samplesHeading = document.createElement('h2');
  samplesHeading.id = 'course-samples-title';
  const choices = course.sampleUrl === demoSampleUrl ? demoSamples
    : course.samples?.length ? course.samples : course.sampleUrl ? [{ url: course.sampleUrl }] : [];
  samplesHeading.textContent = 'Örnek dersler (' + choices.length + ')';
  const options = document.createElement('div');
  options.className = 'course-samples';
  const sampleNames = choices.map((choice, index) => choice.title || course.sampleTitles?.[index] || 'Örnek ders ' + (index + 1));
  const buttons = choices.map((choice, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.setAttribute('aria-controls', 'ornek-video');
    const play = document.createElement('span');
    play.className = 'course-sample-icon';
    play.textContent = '▶';
    play.setAttribute('aria-hidden', 'true');
    const number = document.createElement('span');
    number.className = 'course-sample-number';
    number.textContent = String(index + 1).padStart(2, '0');
    number.setAttribute('aria-hidden', 'true');
    const name = document.createElement('span');
    name.textContent = sampleNames[index];
    const duration = document.createElement('span');
    duration.className = 'course-sample-duration';
    duration.textContent = choice.duration || '';
    button.append(play, number, name, duration);
    button.addEventListener('click', () => selectSample(index, true));
    options.append(button);
    return button;
  });
  media.append(player, samplesHeading, options);
  if (course.sampleUrl === demoSampleUrl) {
    const note = document.createElement('p');
    note.className = 'course-demo-note';
    note.textContent = 'Tasarım önizlemesi için örnek görüntüler.';
    media.append(note);
  }

  const body = document.createElement('div');
  body.className = 'course-body';
  const outline = document.createElement('section');
  const outlineTitle = document.createElement('h2');
  outlineTitle.textContent = 'Eğitim içeriği';
  outline.append(outlineTitle);
  (course.topics || []).forEach((topic, index) => {
    const [name, description] = Array.isArray(topic) ? topic : [topic];
    const row = document.createElement(description ? 'details' : 'div');
    row.className = 'course-topic';
    const heading = document.createElement(description ? 'summary' : 'div');
    heading.className = 'course-topic-heading';
    const number = document.createElement('span');
    number.textContent = String(index + 1).padStart(2, '0');
    number.setAttribute('aria-hidden', 'true');
    heading.append(number, document.createTextNode(name));
    row.append(heading);
    if (description) {
      const copy = document.createElement('p');
      copy.textContent = description;
      row.append(copy);
    }
    outline.append(row);
  });
  const outcomes = document.createElement('section');
  const outcomesTitle = document.createElement('h2');
  outcomesTitle.textContent = 'Ne öğreneceksiniz?';
  const list = document.createElement('ul');
  for (const outcome of course.outcomes || []) {
    const row = document.createElement('li');
    row.textContent = outcome;
    list.append(row);
  }
  outcomes.append(outcomesTitle, list);
  body.append(outline, outcomes);

  const furtherInfo = document.createElement('section');
  furtherInfo.className = 'course-additional-info';
  const infoTitle = document.createElement('h2');
  infoTitle.textContent = 'Eğitim hakkında';
  const description = document.createElement('p');
  description.textContent = course.description || course.intro || '';
  const details = document.createElement('p');
  details.textContent = [course.instructor, course.date].filter(Boolean).join(' · ');
  furtherInfo.append(infoTitle, description, details);
  if (course.instructorBio) {
    const bio = document.createElement('p');
    bio.textContent = course.instructorBio;
    furtherInfo.append(bio);
  }
  layout.append(trail, intro, media, body, furtherInfo);
  main.replaceChildren(layout);

  function selectSample(index, autoplay = false) {
    const choice = choices[index];
    player.replaceChildren();
    if (/\.(mp4|webm|og[gv])(?:[?#]|$)/i.test(choice.url)) {
      const video = document.createElement('video');
      video.controls = true;
      video.playsInline = true;
      video.preload = 'metadata';
      video.poster = index === 0 ? course.image : course.samplePosters?.[index] || course.image;
      video.src = choice.url;
      video.setAttribute('aria-label', sampleNames[index]);
      const start = document.createElement('button');
      start.type = 'button';
      start.className = 'course-player-start';
      start.textContent = '▶';
      start.setAttribute('aria-label', sampleNames[index] + ' videosunu oynat');
      start.addEventListener('click', () => {
        video.play().then(() => video.focus()).catch(() => {});
      });
      video.addEventListener('playing', () => { start.hidden = true; });
      video.addEventListener('ended', () => { start.hidden = false; });
      player.append(video, start);
      if (autoplay) video.play().catch(() => {});
    } else {
      const link = document.createElement('a');
      link.href = choice.url;
      link.textContent = 'Örnek dersi aç';
      player.append(link);
    }
    buttons.forEach((button, position) => button.setAttribute('aria-pressed', String(position === index)));
  }

  if (choices.length) selectSample(0);
  else {
    const cover = document.createElement('img');
    cover.src = course.image;
    cover.alt = '';
    player.append(cover);
  }
  if (location.hash === '#ornek-video') requestAnimationFrame(() => player.scrollIntoView());
}

const facultyDirectory = document.querySelector('#faculty-directory');
facultyProfiles.forEach(teacher => {
  const profile = document.createElement('article');
  profile.className = 'faculty-profile';

  const figure = document.createElement('figure');
  figure.className = 'faculty-profile-visual';
  const image = document.createElement('div');
  image.className = 'faculty-profile-image';
  image.style.backgroundPositionX = teacher.portraitPosition;
  image.setAttribute('aria-hidden', 'true');
  const caption = document.createElement('figcaption');
  caption.textContent = 'Temsili görsel';
  figure.append(image, caption);

  const content = document.createElement('div');
  const role = document.createElement('p');
  role.className = 'faculty-profile-role';
  role.textContent = teacher.specialty.toLocaleUpperCase('tr-TR');
  const name = document.createElement('h2');
  name.textContent = teacher.name;
  const information = document.createElement('dl');
  for (const [field, placeholder] of [
    ['Tıp eğitimi', 'Lorem ipsum dolor sit amet'],
    ['Uzmanlık eğitimi', 'Consectetur adipiscing elit'],
    ['Güncel görev', 'Sed do eiusmod tempor incididunt']
  ]) {
    const term = document.createElement('dt');
    term.textContent = field;
    const description = document.createElement('dd');
    description.textContent = placeholder;
    information.append(term, description);
  }
  const bio = document.createElement('p');
  bio.className = 'faculty-profile-bio';
  bio.textContent = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.';
  content.append(role, name, information, bio);

  if (siteCourses.some(course => course.instructor === teacher.name)) {
    const link = document.createElement('a');
    link.href = 'egitimler.html?egitmen=' + encodeURIComponent(teacher.name) + '#egitim-katalog';
    link.textContent = 'Eğitimlerini incele →';
    content.append(link);
  }
  profile.append(figure, content);
  facultyDirectory.append(profile);
});

/* Katalog araması, filtreleri ve sıralaması. */
const courseList = document.querySelector('#course-catalog-list');
const courseSearch = document.querySelector('#course-search');
const courseSort = document.querySelector('#course-sort');
const linkedInstructor = new URLSearchParams(location.search).get('egitmen');
const levels = { 1: 'Başlangıç', 2: 'Başlangıç', 3: 'Başlangıç', 4: 'Orta Seviye', 5: 'İleri Seviye' };
const filterFields = {
  level: course => levels[course.route?.step] || 'Diğer',
  subject: course => course.series?.replace(/ serisi$/i, '') || course.route?.stage || 'Genel radyoloji',
  type: course => course.recordingAvailable ? 'Kayıtlı eğitim' : 'Canlı eğitim',
  duration: course => course.duration || 'Süre bilgisi yok',
  instructor: course => course.instructor || 'Eğitmen bilgisi yok'
};
const filters = Object.entries(filterFields).map(([field, getValue]) => {
  const container = document.querySelector('#' + field + '-options');
  const counts = new Map();
  siteData.courses.forEach(course => {
    const value = getValue(course);
    counts.set(value, (counts.get(value) || 0) + 1);
  });
  const inputs = [...counts.entries()].map(([value, count]) => {
    const label = document.createElement('label');
    label.className = 'catalog-filter-option';
    const input = document.createElement('input');
    input.type = 'checkbox';
    input.value = value;
    if (field === 'instructor' && value === linkedInstructor) {
      input.checked = true;
      document.querySelector('#catalog-instructor-filter').open = true;
    }
    input.addEventListener('change', updateCourseCatalog);
    const text = document.createElement('span');
    text.textContent = value + ' (' + count + ')';
    label.append(input, text);
    container.append(label);
    return input;
  });
  return { getValue, inputs };
});

function updateCourseCatalog() {
  const term = courseSearch.value.trim().toLocaleLowerCase('tr-TR');
  const selections = filters.map(({ getValue, inputs }) => ({
    getValue, selected: inputs.filter(input => input.checked).map(input => input.value)
  }));
  const courses = siteData.courses.filter(course => {
    const searchable = [course.title, course.summary, course.instructor, course.route?.focus, ...Object.values(filterFields).map(getValue => getValue(course))];
    const matchesSearch = !term || searchable.some(value => value?.toLocaleLowerCase('tr-TR').includes(term));
    return matchesSearch && selections.every(({ getValue, selected }) => !selected.length || selected.includes(getValue(course)));
  });
  if (courseSort.value === 'title') {
    courses.sort((first, second) => first.title.localeCompare(second.title, 'tr'));
  } else if (courseSort.value.startsWith('duration')) {
    const hours = course => Number.parseFloat((course.duration || '').replace(',', '.'));
    const direction = courseSort.value === 'duration-desc' ? -1 : 1;
    courses.sort((first, second) => {
      const a = hours(first);
      const b = hours(second);
      if (!Number.isFinite(a)) return Number.isFinite(b) ? 1 : 0;
      if (!Number.isFinite(b)) return -1;
      return direction * (a - b);
    });
  }
  courseList.replaceChildren();
  renderCourseCards(courseList, courses);
  document.querySelector('#course-count').textContent = courses.length + ' eğitim listelendi.';
  document.querySelector('#course-empty').hidden = courses.length > 0;
}

courseSearch.addEventListener('input', updateCourseCatalog);
courseSort.addEventListener('change', updateCourseCatalog);
document.querySelector('#course-reset').addEventListener('click', () => {
  filters.forEach(({ inputs }) => inputs.forEach(input => { input.checked = false; }));
  courseSearch.value = '';
  courseSort.value = 'recommended';
  updateCourseCatalog();
});
updateCourseCatalog();

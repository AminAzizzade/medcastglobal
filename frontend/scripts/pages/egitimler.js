/* Eğitim kataloğunun başlangıç kodu. */
const courseList = document.querySelector('#course-catalog-list');
const courseSearch = document.querySelector('#course-search');
function updateCourseCatalog() {
  const term = courseSearch.value.trim().toLocaleLowerCase('tr-TR');
  const courses = siteData.courses.filter(item => [item.title, item.summary, item.instructor].some(value => (value || '').toLocaleLowerCase('tr-TR').includes(term)));
  courseList.replaceChildren();
  renderCourseCards(courseList, courses);  document.querySelector('#course-count').textContent = `Nöroradyoloji Eğitim Serisi · ${courses.length} eğitim`;
  document.querySelector('#course-empty').hidden = courses.length > 0;
}
courseSearch.addEventListener('input', updateCourseCatalog);
updateCourseCatalog();

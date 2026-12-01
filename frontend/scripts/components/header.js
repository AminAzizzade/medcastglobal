/* Ortak üst menü şablonu. */
const sharedHeader = `
  <header class="alt-header">
    <div class="alt-container alt-header-inner">
      <a class="alt-brand" href="index.html">
        <span class="alt-brand-mark" aria-hidden="true">◎</span>
        <span>MEDCAST<br> GLOBAL<small>ACADEMIC RADIOLOGY EDUCATION</small></span>
      </a>
      <button class="alt-menu-toggle" type="button" aria-expanded="false" aria-controls="alt-nav" aria-label="Menüyü aç">☰</button>
      <nav class="alt-nav" id="alt-nav" aria-label="Alternatif ana menü">
        <a href="index.html" aria-current="location">Ana Sayfa</a>
        <a href="about.html">Hakkımızda</a>
        <a href="#alt-articles">İçerikler</a>
        <a href="#alt-webinars">Eğitimler</a>
        <a href="egitmenler.html">Eğitmenler</a>
        <a href="#alt-contact">İletişim</a>
        <a class="alt-nav-cta" href="#alt-webinars">Eğitimleri incele</a>
      </nav>
    </div>
  </header>`;

/* Ortak bülten ve alt bilgi şablonu. */
const sharedFooter = `
  <section class="alt-newsletter" aria-labelledby="newsletter-title">
    <div class="alt-container alt-newsletter-inner">
      <div class="alt-newsletter-intro">
        <span class="alt-newsletter-icon" aria-hidden="true">
          <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.4">
            <rect x="3" y="7" width="26" height="18" rx="2"/><path d="m4 9 12 9L28 9"/>
          </svg>
        </span>
        <div><h2 id="newsletter-title">Gelişmelerden Haberdar Olun</h2><p>Radyoloji eğitimleri ve bilimsel içeriklerden haberdar olun.</p></div>
      </div>
      <div class="alt-newsletter-signup" aria-describedby="newsletter-status">
        <div class="alt-newsletter-fields">
          <label class="visually-hidden" for="newsletter-email">E-posta adresiniz</label>
          <input id="newsletter-email" type="email" placeholder="E-posta adresiniz" disabled>
          <button type="button" disabled>Abone Ol</button>
        </div>
        <p id="newsletter-status">Bülten aboneliği yakında hizmetinizde.</p>
      </div>
    </div>
  </section>
  <footer class="alt-footer" id="alt-contact">
    <div class="alt-container">
      <div class="alt-footer-grid">
        <div class="alt-footer-brand">
          <a class="alt-brand" href="index.html"><span class="alt-brand-mark" aria-hidden="true">◎</span><span>MEDCAST<br>GLOBAL<small>ACADEMIC RADIOLOGY EDUCATION</small></span></a>
          <p>Bilgiyle gelişen bir radyoloji topluluğu.</p>
        </div>
        <nav class="alt-footer-column" aria-label="Hızlı bağlantılar">
          <h2>Hızlı Bağlantılar</h2>
          <a href="index.html">Ana Sayfa</a>
          <a href="about.html">Hakkımızda</a>
          <a href="egitmenler.html">Eğitmenler</a>
          <a href="#alt-contact">İletişim</a>
        </nav>
        <nav class="alt-footer-column" aria-label="İçerikler">
          <h2>İçerikler</h2>
          <a href="#alt-articles">Bilimsel İçerikler</a>
          <a href="#alt-articles">Makale Özetleri</a>
          <a href="#alt-articles">Klinik Rehberler</a>
          <a href="#alt-articles">Vaka Temelli Öğrenme</a>
        </nav>
        <nav class="alt-footer-column" aria-label="Eğitimler">
          <h2>Eğitimler</h2>
          <a href="#alt-webinars">Online Eğitimler</a>
          <a href="#alt-webinars">Canlı Webinarlar</a>
          <a href="egitmenler.html">Eğitmenlerimiz</a>
        </nav>
        <div class="alt-footer-column"><h2>İletişim</h2><p>İletişim bilgilerimiz yakında paylaşılacaktır.</p></div>
      </div>
      <div class="alt-footer-bottom">
        <small>© Medcast Global. Tüm hakları saklıdır.</small>
        <span>Radyoloji alanında birlikte öğrenmek için.</span>
        <a href="#alt-home" class="alt-back-to-top" aria-label="Sayfanın başına dön">↑</a>
      </div>
    </div>
  </footer>`;

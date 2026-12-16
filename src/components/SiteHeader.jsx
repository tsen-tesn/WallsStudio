import './SiteHeader.css';

function SiteHeader() {
  return (
    <header className="site-header">
      <a className="site-wordmark" href="#top" aria-label="Walls Studio 首頁">
        <span className="site-wordmark__name">WALLS</span>
        <span className="site-wordmark__descriptor">IMAGE STUDIO</span>
      </a>

      <nav className="site-nav" aria-label="主要導覽">
        <a href="#work">作品</a>
        <a href="#about">關於</a>
        <a href="#contact">聯絡</a>
      </nav>

      <span className="site-header__index" aria-hidden="true">
        TW — 01
      </span>
    </header>
  );
}

export default SiteHeader;

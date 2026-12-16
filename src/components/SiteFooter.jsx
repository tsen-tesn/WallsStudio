import './SiteFooter.css';

function SiteFooter() {
  return (
    <footer className="site-footer">
      <a className="site-footer__wordmark" href="#top">
        WALLS STUDIO
      </a>
      <p>© {new Date().getFullYear()} Walls Studio</p>
      <a className="site-footer__top" href="#top">
        回到頁首 ↑
      </a>
    </footer>
  );
}

export default SiteFooter;

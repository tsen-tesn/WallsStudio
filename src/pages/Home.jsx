import SiteFooter from '../components/SiteFooter.jsx';
import SiteHeader from '../components/SiteHeader.jsx';
import './Home.css';

const projectPlaceholders = ['影像企劃', '動態作品', '品牌紀錄'];

function Home() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        跳至主要內容
      </a>
      <div id="top" className="home-page">
        <SiteHeader />
        <main id="main-content">
          <section className="home-hero" aria-labelledby="hero-title">
            <div className="home-hero__eyebrow">
              <span>獨立多媒體影像工作室</span>
              <span>台灣・創作中</span>
            </div>
            <h1 id="hero-title">
              影像，是我們
              <br />
              看見世界的方式<span className="home-hero__period">.</span>
            </h1>
            <div className="home-hero__bottom">
              <p>
                從想法到畫面，這裡將成為 Walls Studio 的作品與故事入口。
              </p>
              <a className="home-hero__link" href="#work">
                探索作品 <span aria-hidden="true">↘</span>
              </a>
            </div>
            <span className="home-hero__decoration" aria-hidden="true">
              W—
            </span>
          </section>

          <section id="work" className="home-work" aria-labelledby="work-title">
            <div className="section-heading">
              <div>
                <span className="section-heading__eyebrow">SELECTED WORK</span>
                <h2 id="work-title">作品選輯</h2>
              </div>
              <span className="section-heading__note">作品內容待補</span>
            </div>
            <div className="home-work__grid">
              {projectPlaceholders.map((project, index) => (
                <article className="project-card" key={project}>
                  <div
                    className={`project-card__visual project-card__visual--${index + 1}`}
                    aria-label={`${project}作品圖片預留區`}
                    role="img"
                  >
                    <span>影像預留區</span>
                    <span className="project-card__number">
                      0{index + 1}
                    </span>
                  </div>
                  <div className="project-card__caption">
                    <h3>{project}</h3>
                    <span>詳細資訊待補</span>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section id="about" className="home-about" aria-labelledby="about-title">
            <span className="section-heading__eyebrow">ABOUT THE STUDIO</span>
            <div className="home-about__content">
              <h2 id="about-title">關於工作室</h2>
              <p>
                這個區塊可以放入工作室介紹、創作理念與服務內容；待收到正式資料後再補上。
              </p>
            </div>
          </section>

          <section
            id="contact"
            className="home-contact"
            aria-labelledby="contact-title"
          >
            <span className="section-heading__eyebrow">START A CONVERSATION</span>
            <div className="home-contact__content">
              <h2 id="contact-title">有想法，歡迎聊聊。</h2>
              <p>聯絡方式待補</p>
            </div>
          </section>
        </main>
        <SiteFooter />
      </div>
    </>
  );
}

export default Home;

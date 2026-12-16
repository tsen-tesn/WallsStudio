import './LoaderPage.css';

function LoaderPage() {
  return (
    <main className="loader-page" aria-label="網站載入中" aria-live="polite">
      <div className="loader-page__content">
        <span className="loader-page__wordmark">WALLS</span>
        <span className="loader-page__caption">IMAGE STUDIO</span>
        <span className="loader-page__track" aria-hidden="true">
          <span className="loader-page__progress" />
        </span>
      </div>
      <span className="loader-page__status">正在進入工作室</span>
    </main>
  );
}

export default LoaderPage;

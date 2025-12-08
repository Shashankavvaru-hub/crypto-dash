const AboutPage = () => {
  return (
    <main className="about" aria-labelledby="about-title">
      <header className="about-hero">
        <h1 id="about-title">Crypto Dash</h1>
        <p className="about-subtitle">
          A fast, elegant cryptocurrency dashboard — real-time prices, market
          data, and powerful filters to help you explore the market.
        </p>
        <div className="about-hero-actions">
          <a className="btn primary" href="/" title="Go to dashboard">
            Open Dashboard
          </a>
          <a
            className="btn outline"
            href="https://www.coingecko.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            Data Provider
          </a>
        </div>
      </header>

      <section className="about-features" aria-labelledby="features-title">
        <h2 id="features-title">What you get</h2>
        <div className="features-grid">
          <article className="feature-card">
            <h3>Live Prices</h3>
            <p>
              Up-to-date pricing and market cap data across top
              cryptocurrencies.
            </p>
          </article>
          <article className="feature-card">
            <h3>Flexible Filters</h3>
            <p>
              Search, sort and limit results to focus on the coins that matter
              to you.
            </p>
          </article>
          <article className="feature-card">
            <h3>Detailed Insights</h3>
            <p>
              View 24h change, volume, ATH, and historical charts for each
              asset.
            </p>
          </article>
          <article className="feature-card">
            <h3>Light & Fast</h3>
            <p>
              Built with Vite & React for instant navigation and snappy
              interactions.
            </p>
          </article>
        </div>
      </section>

      <section className="about-info" aria-labelledby="info-title">
        <h2 id="info-title">About this project</h2>
        <p>
          Crypto Dash is an open-source demo dashboard built to showcase a clean
          UI and practical data visualizations for cryptocurrency markets. It
          uses the CoinGecko public API for data and leverages Chart.js for
          interactive price charts.
        </p>
        <p>
          Interested in contributing? Check out the repository, file issues, or
          open a pull request to help improve the app.
        </p>

        <div className="about-meta">
          <div>
            <strong>Tech:</strong> React, Vite, Chart.js, CoinGecko API
          </div>
        </div>
      </section>

      <footer className="about-footer">
        <p>Built by Shashank. Data provided by CoinGecko.</p>
        <p>
          <a
            href="https://github.com/Shashankavvaru-hub/crypto-dash"
            target="_blank"
            rel="noopener noreferrer"
          >
            View source on GitHub
          </a>
        </p>
      </footer>
    </main>
  );
};

export default AboutPage;

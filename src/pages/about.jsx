const AboutPage = () => {
  return (
    <div>
      <h1>About Crypto Dash</h1>
      <p>
        Crypto Dash is a modern cryptocurrency dashboard built with React and Vite.
        It provides real-time data on various cryptocurrencies, allowing users to filter,
        sort, and limit the displayed coins.
      </p>
      <p>
        Features include:
      </p>
      <ul>
        <li>Real-time cryptocurrency prices</li>
        <li>Market cap information</li>
        <li>24-hour price change percentages</li>
        <li>Filtering by name or symbol</li>
        <li>Sorting by market cap, price, or change</li>
        <li>Adjustable display limits</li>
      </ul>
      <p>
        Data is sourced from the CoinGecko API.
      </p>
    </div>
  );
};

export default AboutPage;
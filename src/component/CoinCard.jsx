import { Link } from "react-router-dom";
import CoinDetails from "../pages/CoinDetails";
const CoinCard = ({ coin }) => {
  const id = coin?.id || "";
  const name = coin?.name || "Unknown";
  const image = coin?.image || "";
  const symbol = coin?.symbol?.toUpperCase() || "";
  const currentPrice = coin?.current_price;
  const priceChange = coin?.price_change_percentage_24h;
  const marketCap = coin?.market_cap;

  const priceDisplay =
    currentPrice != null ? `$${currentPrice.toLocaleString()}` : "Price: N/A";
  const priceChangeClass =
    priceChange != null ? (priceChange >= 0 ? "positive" : "negative") : "";
  const priceChangeDisplay =
    priceChange != null ? `${priceChange.toFixed(2)}%` : "N/A";
  const marketCapDisplay =
    marketCap != null ? marketCap.toLocaleString() : "N/A";

  return (
    <Link to={`/CoinDetails/${id}`}>
      <div className="coin-card">
        <div className="coin-header">
          <img src={image} alt={name} className="coin-image" />
        </div>
        <div>
          <h2>{name}</h2>
          <p className="symbol">{symbol}</p>
        </div>
        <p>{priceDisplay}</p>
        <p className={priceChangeClass}>{priceChangeDisplay}</p>
        <p>Market Cap: {marketCapDisplay}</p>
      </div>
    </Link>
  );
};

export default CoinCard;

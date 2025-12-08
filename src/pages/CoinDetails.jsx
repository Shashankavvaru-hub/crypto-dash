import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Spinner from "../component/Spinner";
import CoinChart from "../component/Coinchart";
import { useParams } from "react-router-dom";
const API_URL = import.meta.env.VITE_COIN_API_URL;
const CoinDetails = () => {
  const { id } = useParams();
  const [coin, setCoin] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  useEffect(() => {
    const fetchcoin = async () => {
      try {
        const res = await fetch(`${API_URL}/${id}`);
        if (!res.ok) throw new Error("FAILED TO FETCH DATA");
        const data = await res.json();
        setCoin(data);
        console.log(data);
      } catch (error) {
        console.log(error);
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };
    fetchcoin();
  }, [id]);
  return (
    <div className="coin-details-container">
      <h1 className="coin-details-title">
        {coin
          ? `${coin.name} (${coin.symbol?.toUpperCase() || ""})`
          : "Coin Details"}
      </h1>
      {loading && <Spinner />}
      {error && <div className="error">{error}</div>}
      {!loading && !error && coin && (
        <>
          <img
            src={coin.image?.large || ""}
            alt={coin.name || "coin"}
            className="coin-details-image"
          />
          <p>
            {coin.description?.en
              ? coin.description.en.split(".")[0] + "."
              : ""}
          </p>
          <h3>Rank : # {coin.market_cap_rank ?? "N/A"}</h3>
          <h3>
            Current Market Price : $
            {coin.market_data?.current_price?.usd != null
              ? coin.market_data.current_price.usd.toLocaleString()
              : "N/A"}
          </h3>
          <h3>
            Market Cap : $
            {coin.market_data?.market_cap?.usd != null
              ? coin.market_data.market_cap.usd.toLocaleString()
              : "N/A"}
          </h3>
          <h3>
            24h Price Change : $
            {coin.market_data?.price_change_24h != null
              ? coin.market_data.price_change_24h.toLocaleString()
              : "N/A"}
          </h3>
          <h3>
            24h Price Change Percentage :{" "}
            {coin.market_data?.price_change_percentage_24h != null
              ? coin.market_data.price_change_percentage_24h.toFixed(2) + "%"
              : "N/A"}
          </h3>
          <h3>
            24h High : $
            {coin.market_data?.high_24h?.usd != null
              ? coin.market_data.high_24h.usd.toLocaleString()
              : "N/A"}
          </h3>
          <h3>
            24h Low : $
            {coin.market_data?.low_24h?.usd != null
              ? coin.market_data.low_24h.usd.toLocaleString()
              : "N/A"}
          </h3>
          <h3>
            Total Volume : $
            {coin.market_data?.total_volume?.usd != null
              ? coin.market_data.total_volume.usd.toLocaleString()
              : "N/A"}
          </h3>
          <h3>
            Total Supply : $
            {coin.market_data?.total_supply != null
              ? coin.market_data.total_supply.toLocaleString()
              : "N/A"}
          </h3>
          <h3>
            Circulating Supply : $
            {coin.market_data?.circulating_supply != null
              ? coin.market_data.circulating_supply.toLocaleString()
              : "N/A"}
          </h3>
          <h3>
            All Time High : $
            {coin.market_data?.ath?.usd != null
              ? coin.market_data.ath.usd.toLocaleString()
              : "N/A"}{" "}
            (on{" "}
            {coin.market_data?.ath_date?.usd
              ? new Date(coin.market_data.ath_date.usd).toLocaleDateString()
              : "N/A"}
            )
          </h3>
          <CoinChart coinID={coin.id} />
          <div className="coin-details-links">
            {coin.links?.homepage?.[0] && (
              <p>
                <a
                  href={coin.links.homepage[0]}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  🌐 Website
                </a>
              </p>
            )}
            {coin.links?.blockchain_site?.[0] && (
              <p>
                <a
                  href={coin.links.blockchain_site[0]}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Blockchain Explorer
                </a>
              </p>
            )}
            {coin.links?.official_forum_url?.[0] && (
              <p>
                <a
                  href={coin.links.official_forum_url[0]}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Forum
                </a>
              </p>
            )}
            {coin.categories?.length > 0 && (
              <p>Category: {coin.categories.join(",")}</p>
            )}
          </div>
        </>
      )}
      {!loading && !error && !coin && <p>No coin data found.</p>}
    </div>
  );
};

export default CoinDetails;

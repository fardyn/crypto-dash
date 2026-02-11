import { Link } from "react-router";

const CoinCard = ({coin}) => {
  return (
    <Link to={`/coin/${coin.id}`}>
      <div className="coin-card" key={coin.id}>
        <div className="coin-header">
          <img className="coin-image" src={coin.image} alt={coin.name}></img>
          <h2 className="">{coin.name}</h2>
          <p className="symbol">{coin.name.toUpperCase()}</p>
        </div>
        <p>Price: ${coin.current_price.toLocaleString()}</p>
        <p
          className={
            coin.price_change_percentage_24h >= 0 ? "positive" : "negative"
          }
        >
          {coin.price_change_percentage_24h != null
            ? `${coin.price_change_percentage_24h.toFixed(2)} %`
            : "N/A"}
        </p>
        <p>Market Cap: {coin.market_cap.toLocaleString()}</p>
      </div>
    </Link>
  );
};

export default CoinCard;

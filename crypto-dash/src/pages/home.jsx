import CoinCard from "../components/CoinCard";
import SelectInput from "../components/SelectInput";
import FilterInput from "../components/FilterInput";
import SortSelector from "../components/SortSelector";
import Spinner from "../components/Spinner";

const HomePage = ({
  coins,
  filtered,
  setFiltered,
  sortBy,
  setSortBy,
  limit,
  setLimit,
  loading,
  error,
}) => {
  const filteredCoins = coins
    .filter((coin) => {
      return (
        coin.name.toLowerCase().includes(filtered.toLowerCase()) ||
        coin.symbol.toLowerCase().includes(filtered.toLowerCase())
      );
    })
    .slice()
    .sort((a, b) => {
      switch (sortBy) {
        case "market_cap_desc":
          return b.market_cap - a.market_cap;
        case "market_cap_desc":
          return a.market_cap - b.market_cap;
        case "price_desc":
          return b.current_price - a.current_price;
        case "price_asc":
          return a.current_price - b.current_price;
        case "change_desc":
          return b.price_change_24h - a.price_change_24h;
        case "change_asc":
          return a.price_change_24h - b.price_change_24h;
      }
    });
  return (
    <div>
      <h1>🚀 Crypto Dash</h1>
      <div className="top-controls">
        <FilterInput onFilterChange={setFiltered} filter={filtered} />
        <SelectInput setLimit={setLimit} limit={limit} />
        <SortSelector sortBy={sortBy} onSortChange={setSortBy} />
      </div>
      {loading && <Spinner/>}
      {error && <div className="error">{error}</div>}
      {!loading && !error && (
        <main className="grid">
          {filteredCoins.map((coin) => (
            <CoinCard key={coin.id} coin={coin} />
          ))}
          {filteredCoins.length <= 0 && <p>No Match</p>}
        </main>
      )}
    </div>
  );
};

export default HomePage;

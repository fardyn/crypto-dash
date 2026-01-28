import { useParams } from "react-router";

const CoinDetailPage = () => {
  const { id } = useParams();
  return <div>Coin Details {id}</div>;
};

export default CoinDetailPage;

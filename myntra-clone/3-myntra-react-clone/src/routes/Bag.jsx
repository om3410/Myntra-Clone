import BagItems from "../components/BagItems";
import BagSummary from "../components/BagSummary";
import { useSelector } from "react-redux";

const Bag = () => {
  const bagItems = useSelector((state) => state.bag);
  const items = useSelector((state) => state.items);
  const FinalItems = items.filter((item) => {
    const itemIndex = bagItems.indexOf(item.id);
    return itemIndex >= 0;
  });

  return (
    <main>
      <div className="bag-page">
        <div className="bag-items-container">
          {FinalItems.map((item) => (
            <BagItems item={item}></BagItems>
          ))}
        </div>
        <BagSummary />
        <div className="bag-summary"></div>
      </div>
    </main>
  );
};

export default Bag;

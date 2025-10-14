import { useDispatch, useSelector } from "react-redux";
import { hideBalance } from "./accountSlice";
function formatCurrency(value) {
  return new Intl.NumberFormat("en", {
    style: "currency",
    currency: "USD",
  }).format(value);
}

function BalanceDisplay() {
  const dispatch = useDispatch();
  const isHideBalance = useSelector((store) => store.account.hideBalance);
  const balance = useSelector((store) => store.account.balance);
  function handleClick() {
    dispatch(hideBalance());
  }
  return (
    <>
      <div className="balance">
        {isHideBalance && formatCurrency(balance)}
        <button onClick={handleClick}>
          {isHideBalance ? "hide" : "showbalance"}
        </button>
      </div>
    </>
  );
}

export default BalanceDisplay;

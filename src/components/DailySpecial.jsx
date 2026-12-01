import { useEffect, useState } from "react";
import { Link } from "react-router";
import { useDailySpecialSchedule } from "../hooks/useDailySpecialSchedule.js";

function DailySpecial({
  item,
  onAdd,
  vendorId,
  vendorName,
  showVendorLink = false,
}) {
  const { isAvailable } = useDailySpecialSchedule();
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    const timer = setInterval(() => {
      setNow(Date.now());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  if (!item) return null;

  const expiryTime = item.specialEndsAt?.toMillis?.() ?? 0;
  const timeLeft = Math.max(0, expiryTime - now);

  const isExpired = timeLeft <= 0;
  const isUnavailable =
    !isAvailable || item.available === false || !item.special || isExpired;

  const hours = Math.floor(timeLeft / 3600000);
  const minutes = Math.floor((timeLeft % 3600000) / 60000);
  const seconds = Math.floor((timeLeft % 60000) / 1000);

  return (
    <div className="card menu-item">
      <div className="thumb" aria-hidden="true">
        {item.name.charAt(0)}
      </div>

      <div className="menu-badges">
        <span className="tag">{item.category}</span>
        <span className="special-tag">Daily Special</span>
      </div>

      <h3>{item.name}</h3>
      <p className="muted">{item.description}</p>
      <p className="price">RM {Number(item.price).toFixed(2)}</p>

      <p className="countdown">
        {isExpired ? (
          "Special expired"
        ) : (
          <>
            Ends in:{" "}
            <strong>
              {String(hours).padStart(2, "0")}:
              {String(minutes).padStart(2, "0")}:
              {String(seconds).padStart(2, "0")}
            </strong>
          </>
        )}
      </p>
      {showVendorLink && vendorId && (
        <p>
          <Link to={`/vendor/${vendorId}`}>
            View {vendorName || "vendor"}'s menu
          </Link>
        </p>
      )}
      <button
        className="btn"
        disabled={isUnavailable || !onAdd}
        onClick={() => onAdd(item)}
      >
        {isUnavailable ? "Unavailable" : "Add to cart"}
      </button>
    </div>
  );
}

export default DailySpecial;

import { useEffect, useState } from "react";
import { useDailySpecialSchedule } from "../hooks/useDailySpecialSchedule.js";
import { memo } from "react";
function MenuItemCard({ item, onAdd }) {
  const { isAvailable: isSpecialDay } = useDailySpecialSchedule();
  const [now, setNow] = useState(Date.now());

  const isDailySpecial = item.special === true;
  const endTime = item.specialEndsAt?.toDate
    ? item.specialEndsAt.toDate().getTime()
    : item.specialEndsAt
      ? new Date(item.specialEndsAt).getTime()
      : null;

  useEffect(() => {
    if (!isDailySpecial || !endTime) return;

    const interval = setInterval(() => {
      setNow(Date.now());
    }, 1000);

    return () => clearInterval(interval);
  }, [isDailySpecial, endTime]);

  const isExpired = isDailySpecial && endTime && endTime <= now;
  const isUnavailable =
    !item.available || isExpired || (isDailySpecial && !isSpecialDay);

  const remaining = endTime ? Math.max(0, endTime - now) : 0;
  const hours = Math.floor(remaining / 3600000);
  const minutes = Math.floor((remaining % 3600000) / 60000);
  const seconds = Math.floor((remaining % 60000) / 1000);

  return (
    <article className="card menu-card">
      <div className="thumb" aria-hidden="true">
        {item.name.charAt(0)}
      </div>

      <div className="menu-badges">
        <span className="tag">{item.category}</span>

        {isDailySpecial && <span className="special-tag">Daily Special</span>}
      </div>

      <h3>{item.name}</h3>
      <p className="muted">{item.description}</p>
      <p className="price">RM {Number(item.price).toFixed(2)}</p>

      {isDailySpecial && endTime && (
        <p className="muted">
          {isExpired
            ? "Special expired"
            : `Ends in: ${hours}h ${minutes}m ${seconds}s`}
        </p>
      )}

      <button
        className="btn"
        disabled={isUnavailable}
        onClick={() => onAdd(item)}
      >
        {isExpired
          ? "Unavailable"
          : item.available
            ? "Add to cart"
            : "Sold out"}
      </button>
    </article>
  );
}

export default memo(MenuItemCard);

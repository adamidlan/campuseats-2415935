import { useState } from "react";
import { useSubscription } from "../hooks/useSubscription.js";
import {
  subscribeToMenu,
  addMenuItem,
  setItemAvailable,
  deleteMenuItem,
  setDailySpecial,
} from "../services/vendors.js";
const EMPTY = {
  name: "",
  description: "",
  price: "",
  category: "",
  photoUrl: "",
};
function MenuManager({ vendorId }) {
  const { data: menu } = useSubscription(subscribeToMenu, [vendorId], []);
  const [values, setValues] = useState(EMPTY);
  const [error, setError] = useState("");
  const [specialItemId, setSpecialItemId] = useState("");
  const [specialEndsAt, setSpecialEndsAt] = useState("");
  const [specialError, setSpecialError] = useState("");
  const handleChange = (e) =>
    setValues((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  async function handleAdd(e) {
    e.preventDefault();
    const price = Number(values.price);
    if (!values.name.trim() || !(price > 0))
      return setError("Name and a price above 0 are required.");
    setError("");
    try {
      await addMenuItem(vendorId, {
        ...values,
        name: values.name.trim(),
        price,
      });
      setValues(EMPTY);
    } catch (err) {
      setError(err.message);
    }
  }
  async function handleSetSpecial(e) {
    e.preventDefault();

    if (!specialItemId || !specialEndsAt) {
      return setSpecialError("Please select an item and expiry time.");
    }

    if (new Date(specialEndsAt).getTime() <= Date.now()) {
      return setSpecialError("Expiry time must be in the future.");
    }

    setSpecialError("");

    try {
      await setDailySpecial(vendorId, specialItemId, specialEndsAt);
      setSpecialItemId("");
      setSpecialEndsAt("");
    } catch (err) {
      setSpecialError(err.message);
    }
  }
  return (
    <div className="dash-grid">
      <ul className="card cart-list">
        {menu.map((item) => (
          <li key={item.id} className="cart-line">
            <p className="cart-name">
              {item.name} · RM
              {Number(item.price).toFixed(2)}
            </p>
            <label>
              <input
                type="checkbox"
                checked={item.available}
                onChange={(e) =>
                  setItemAvailable(vendorId, item.id, e.target.checked)
                }
              />{" "}
              Available
            </label>
            <button
              type="button"
              className="link danger"
              onClick={() => deleteMenuItem(vendorId, item.id)}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
      <form className="card form" onSubmit={handleAdd}>
        <h3>Add an item</h3>
        {["name", "description", "price", "category", "photoUrl"].map((f) => (
          <input
            key={f}
            name={f}
            placeholder={f === "photoUrl" ? "Photo link (optional)" : f}
            type={f === "price" ? "number" : "text"}
            value={values[f]}
            onChange={handleChange}
          />
        ))}
        {error && (
          <p className="field-error" role="alert">
            {error}
          </p>
        )}
        <button type="submit" className="btn">
          Add item
        </button>
      </form>
      <form className="card form" onSubmit={handleSetSpecial}>
        <h3>Set Daily Special</h3>

        <label>
          Select menu item
          <select
            value={specialItemId}
            onChange={(e) => setSpecialItemId(e.target.value)}
          >
            <option value="">Choose an item</option>
            {menu.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name}
              </option>
            ))}
          </select>
        </label>

        <label>
          Special expiry time
          <input
            type="datetime-local"
            value={specialEndsAt}
            onChange={(e) => setSpecialEndsAt(e.target.value)}
          />
        </label>
        {specialError && (
          <p className="field-error" role="alert">
            {specialError}
          </p>
        )}
        <button type="submit" className="btn">
          Set Daily Special
        </button>
      </form>
    </div>
  );
}
export default MenuManager;

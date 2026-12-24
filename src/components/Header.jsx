import { NavLink } from "react-router";
import { useCart } from "../hooks/useCart.js";
import { useNavigate } from "react-router";
import { useAuth } from "../hooks/useAuth.js";
import { useInstallPrompt } from "../hooks/useInstallPrompt.js";

function Header() {
  const { count } = useCart();
  const { user, role, logout } = useAuth();
  const { canInstall, install } = useInstallPrompt();
  const navigate = useNavigate();

  async function handleLogout() {
    await logout();
    navigate("/");
  }

  return (
    <header className="header">
      <NavLink to="/" className="logo-link">
        <img
          src="/icons/pwa-192x192.png"
          alt="CampusEats"
          className="header-logo"
        />
        <h1 className="logo">CampusEats</h1>
      </NavLink>
      <nav className="nav">
        <NavLink to="/" end>
          Vendors
        </NavLink>
        <NavLink to="/orders">My Orders</NavLink>
        <NavLink to="/cart" className="cart">
          Cart <span className="badge">{count}</span>
        </NavLink>
        {user ? (
          <>
            <span className="user-name">
              Hi, {user.displayName || user.email}
            </span>
            <button type="button" className="link" onClick={handleLogout}>
              Log out
            </button>
          </>
        ) : (
          <NavLink to="/login">Log in</NavLink>
        )}
        {role === "vendor" && <NavLink to="/dashboard">Dashboard</NavLink>}
        {role === "admin" && <NavLink to="/admin">Admin</NavLink>}
        {role === "student" && <NavLink to="/become-vendor">Sell food</NavLink>}

        {canInstall && (
          <button type="button" className="link" onClick={install}>
            Install App
          </button>
        )}
      </nav>
    </header>
  );
}
export default Header;

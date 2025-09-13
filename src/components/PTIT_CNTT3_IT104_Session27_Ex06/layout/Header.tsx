import { NavLink, Outlet } from "react-router-dom";

const Header = () => {
  const linkStyle = ({ isActive }: { isActive: boolean }) => ({
    marginRight: "15px",
    textDecoration: "none",
    fontWeight: isActive ? "bold" : "normal",
    color: isActive ? "blue" : "black",
  });

  return (
    <div>
      <nav style={{ padding: "10px", borderBottom: "1px solid #ddd" }}>
        <NavLink to="/" style={linkStyle}>
          Home
        </NavLink>
        <NavLink to="/product" style={linkStyle}>
          Product
        </NavLink>
        <NavLink to="/detail" style={linkStyle}>
          Detail
        </NavLink>
      </nav>
      <Outlet />
    </div>
  );
};

export default Header;

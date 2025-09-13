import { Link, Outlet } from "react-router-dom";

const Navbar = () => {
    return (
        <div>
            <nav
                style={{
                    display: "flex",
                    justifyContent: "center",
                    gap: "20px",
                    padding: "15px",
                    backgroundColor: "#f5f5f5",
                    borderBottom: "1px solid #ddd",
                    position: "sticky",
                    top: 0,
                    zIndex: 100,
                }}
            >
                <Link to="/">Home</Link>
                <Link to="/about">About</Link>
                <Link to="/contact">Contact</Link>
            </nav>
            <Outlet />
        </div>
    );
};

export default Navbar;

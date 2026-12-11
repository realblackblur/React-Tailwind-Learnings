import { NavLink, Outlet } from "react-router";

const navStyle = ({ isActive }: { isActive: boolean }) => ({
  fontWeight: isActive ? "bold" : "normal",
  textDecoration: isActive ? "underline" : "none",
});

const Layout = () => {
  return (
    <>
      <nav>
        <NavLink to="/" style={navStyle}>
          Home
        </NavLink>
        <NavLink to="/posts" style={navStyle}>
          Posts
        </NavLink>
        <NavLink to="/about" style={navStyle}>
          About
        </NavLink>
        <NavLink to="/contact" style={navStyle}>
          Contact
        </NavLink>
      </nav>
      <Outlet />
    </>
  );
};

export default Layout;

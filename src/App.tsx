import { NavLink, Route, Routes } from "react-router";
import ThemeProvider from "./context/ThemeProvider";
import About from "./pages/About";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import PostDetail from "./pages/PostDetail";
import Posts from "./pages/Posts";

const navStyle = ({ isActive }: { isActive: boolean }) => ({
  fontWeight: isActive ? "bold" : "normal",
  textDecoration: isActive ? "underline" : "none",
});

const App = () => {
  return (
    <ThemeProvider>
      {/* Navigation Links */}
      <nav>
        <NavLink to="/" style={navStyle}>
          Home
        </NavLink>
        <NavLink to="/about" style={navStyle}>
          About
        </NavLink>
        <NavLink to="/posts" style={navStyle}>
          Posts
        </NavLink>
      </nav>

      {/* Page Routing */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/posts/:id" element={<PostDetail />} />
        <Route path="/posts" element={<Posts />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </ThemeProvider>
  );
};

export default App;

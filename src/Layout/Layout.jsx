import { Link, Outlet } from "react-router-dom";

const Layout = () => {
  return (
    <>
      <header style={{ padding: 20, background: "#f0f0f0" }}>
        <nav style={{ display: "flex", gap: 20 }}>
          <Link to="/">Главная</Link>
          <Link to="/about">О нас</Link>
          <Link to="/posts">Посты</Link>
        </nav>
      </header>

      <main style={{ padding: 20 }}>
        <Outlet />
      </main>

      <footer style={{ padding: 20, background: "#f0f0f0" }}>
        © 2025
      </footer>
    </>
  );
};

export default Layout;

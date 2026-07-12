import { NavLink, Route, Routes } from "react-router-dom";
import CatalogPage from "./pages/CatalogPage.jsx";
import RoomsPage from "./pages/RoomsPage.jsx";
import TryOnPage from "./pages/TryOnPage.jsx";
import "./styles.css";

export default function App() {
  return <div className="app">
    <header><h1>Furniture AR</h1><nav>
      <NavLink to="/">Catalog</NavLink><NavLink to="/rooms">Rooms</NavLink><NavLink to="/try-on">Live try-on</NavLink>
    </nav></header>
    <main><Routes><Route path="/" element={<CatalogPage/>}/><Route path="/rooms" element={<RoomsPage/>}/><Route path="/try-on" element={<TryOnPage/>}/></Routes></main>
  </div>;
}

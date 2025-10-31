import { Route, Routes } from "react-router-dom";

import IndexPage from "@/pages/index";
import { MoviePage } from "./pages/MoviePage";
import { GenrePage } from "./pages/GenrePage";
import { CategoryPage } from "./pages/CategoryPage";

function App() {
  return (
    <Routes>
      <Route element={<IndexPage />} path="/" />
      <Route element={<MoviePage />} path="/movie/:id" />
      <Route element={<CategoryPage />} path="/categorias/:id" />
      <Route element={<GenrePage />} path="/generos/:id" />
    </Routes>
  );
}

export default App;

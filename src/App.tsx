import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import { FavoritosProvider } from "./contexts/FavoritosContext";
import Animais from "./components/Animais";
import Livros from "./components/Livros";
import Pessoas from "./components/Pessoas";
import Favoritos from "./components/Favoritos";

function App() {
  return (
    <FavoritosProvider>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/animais" element={<Animais />} />
          <Route path="/livros" element={<Livros />} />
          <Route path="/pessoas" element={<Pessoas />} />
          <Route path="/favoritos" element={<Favoritos />} />
        </Routes>
      </Router>
    </FavoritosProvider>
  );
}

export default App;

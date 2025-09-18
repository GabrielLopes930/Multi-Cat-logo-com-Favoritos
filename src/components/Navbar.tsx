import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav>
      <ul>
        <li><Link to="/animais">Animais</Link></li>
        <li><Link to="/livros">Livros</Link></li>
        <li><Link to="/pessoas">Pessoas</Link></li>
        <li><Link to="/favoritos">Favoritos</Link></li>
      </ul>
    </nav>
  );
};

export default Navbar;

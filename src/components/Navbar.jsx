import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <div>
      <Link to="/"> Git </Link>
      <Link to="/Cinema"> Cinema </Link>
      <Link to="/University"> University </Link>
      <Link to="/Weather"> Weather </Link>
    </div>
  );
};

export default Navbar;

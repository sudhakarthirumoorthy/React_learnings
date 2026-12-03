
import Navbar from "./Navbar";

function Header(props) {
  return (
    <header>
      <div>
        <h1>{props.title}</h1>
        <p>{props.subtitle}</p>
      </div>

      <Navbar />

    </header>
  );
}

export default Header;

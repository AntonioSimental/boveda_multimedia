import "../styles/navbar.css";
import NavLink from "./navLink";
import logo from "../assets/logoApp.png";
import {
  faHouse,
  faImage,
  faVideo,
  faBars,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useState } from "react";

export default function Navbar() {
  const [show, setShow] = useState(false);

  return (
    <div className="nav__container">
      <nav className="navbar">
        <img className="nav__logo" src={logo} alt="logo" />
        <button
          onClick={() => setShow(!show)}
          className={`burger__button ${show ? "--extended" : "--normal"}`}
        >
          <FontAwesomeIcon icon={faBars} />
          {show && <span>Menu</span>}
        </button>

        <NavLink link="/">
          <FontAwesomeIcon icon={faHouse} />
          {show && <span>Inicio</span>}
        </NavLink>

        <NavLink link="/images">
          <FontAwesomeIcon icon={faImage} />
          {show && <span>Imagenes</span>}
        </NavLink>

        <NavLink link="/videos">
          <FontAwesomeIcon icon={faVideo} />
          {show && <span>Archivos</span>}
        </NavLink>
      </nav>

      {show && <div className="backdrop" onClick={() => setShow(!show)}></div>}
    </div>
  );
}

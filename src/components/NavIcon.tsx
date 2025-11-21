import { useState } from "react";
import navIcon from "../assets/navIcon.svg";
import NavOverlay from "./NavOverlay";

function NavIcon() {
  const [isNavOpen, setIsNavOpen] = useState<boolean>(false);
  const [isClosing, setIsClosing] = useState<boolean>(false);

  function toggleNav() {
    if (isNavOpen) {
      setIsClosing(true);
      setIsNavOpen(false);
      setTimeout(() => {
        setIsClosing(false);
      }, 500);
    } else {
      setIsNavOpen(true);
    }
  }

  return (
    <>
      <NavOverlay
        isOpen={isNavOpen}
        isClosing={isClosing}
        onClose={toggleNav}
      />
      <button
        onClick={toggleNav}
        className="absolute top-6 left-6 cursor-pointer hover:opacity-75 transition z-20"
        aria-label="Toggle navigation menu"
        type="button"
      >
        <img src={navIcon} alt="hamburger menu icon" />
      </button>
    </>
  );
}

export default NavIcon;

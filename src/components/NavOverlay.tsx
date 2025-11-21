import { Link } from "react-router-dom";
import type { NavOverlayProps } from "../interfaces";

function NavOverlay({ isOpen, isClosing, onClose }: NavOverlayProps) {
  if (!isOpen && !isClosing) return null;

  return (
    <div
      className={`nav-overlay fixed h-screen inset-0 bg-black z-10 flex flex-col items-center justify-center ${
        isClosing ? "closing" : ""
      }`}
    >
      <nav className="flex flex-col font-bebas text-[48px] text-red text-center gap-8">
        <Link to="/booking" onClick={onClose}>
          BOOKING
        </Link>
        <Link to="/confirmation" onClick={onClose}>
          CONFIRMATION
        </Link>
      </nav>
    </div>
  );
}

export default NavOverlay;

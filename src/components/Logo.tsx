import logo from "../assets/logo.svg";
import type { LogoProps, LogoSize } from "../interfaces";

const logoSizes: Record<LogoSize, string> = {
  big: "w-[136px] h-[196px]",
  small: "w-[76px] h-[110px]",
};

function Logo({ size }: LogoProps) {
  return <img src={logo} alt="Strajk logo" className={logoSizes[size]} />;
}

export default Logo;

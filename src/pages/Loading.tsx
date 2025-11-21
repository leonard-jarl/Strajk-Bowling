import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Logo from "../components/Logo";

function Loading() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate("/booking");
    }, 1500);

    return () => clearTimeout(timer);
  }, [navigate]);
  return (
    <main className="flex flex-col w-full h-screen items-center justify-center">
      <Logo size="big" />
      <h1 className="text-[80px]">STRAJK</h1>
      <h3>BOWLING</h3>
    </main>
  );
}

export default Loading;

import NavIcon from "../components/NavIcon";

function NotFound() {
  return (
    <main className="flex flex-col w-full h-screen items-center justify-center gap-6">
      <NavIcon />
      <h4 className="text-3xl">This page doesn't exist</h4>
      <span className="text-8xl">😢</span>
    </main>
  );
}

export default NotFound;

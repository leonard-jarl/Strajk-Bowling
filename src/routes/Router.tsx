import {
  BrowserRouter as RouterProvider,
  Routes,
  Route,
} from "react-router-dom";
import Loading from "../pages/Loading";
import Booking from "../pages/Booking";
import Confirmation from "../pages/Confirmation";
import NotFound from "../pages/NotFound";

function Router() {
  return (
    <RouterProvider>
      <Routes>
        <Route path="/" element={<Loading />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/confirmation" element={<Confirmation />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </RouterProvider>
  );
}

export default Router;

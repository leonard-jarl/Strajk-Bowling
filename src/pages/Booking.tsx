import NavIcon from "../components/NavIcon";
import PageHeader from "../components/PageHeader";
import BookingForm from "../components/BookingForm";

function Booking() {
  return (
    <main className="fade-in flex flex-col p-6 gap-6">
      <NavIcon />
      <PageHeader title="Booking" />
      <BookingForm />
    </main>
  );
}

export default Booking;

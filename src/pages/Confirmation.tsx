import { useLocation, useNavigate } from "react-router-dom";
import NavIcon from "../components/NavIcon";
import PageHeader from "../components/PageHeader";
import ConfirmationForm from "../components/ConfirmationForm";
import type { ConfirmationState } from "../interfaces";

function Confirmation() {
  const navigate = useNavigate();
  const { state } = useLocation();

  const confirmationState = state as ConfirmationState | null;

  let bookingDetails = null;

  if (confirmationState?.success) {
    bookingDetails = confirmationState.bookingResponse.bookingDetails;
  }

  const error =
    confirmationState?.success === false
      ? confirmationState.error || null
      : null;

  return (
    <main className="flex fade-in flex flex-col p-6 gap-6">
      <NavIcon />
      <PageHeader title={error ? "Booking Failed" : "Confirmation"} />

      {error ? (
        <section className="flex flex-col self-center items-center justify-center gap-6 h-100">
          <div className="text-center">
            <h2 className="text-[24px] font-bold mb-4">Server Error</h2>
            <p className="text-lg mb-6">
              Something went wrong when making your booking. Please try again.
            </p>
          </div>
          <button
            onClick={() => navigate("/booking")}
            className="bg-purple text-white px-6 py-3 text-[18px] font-bold tracking-wider hover:opacity-80 transition-opacity"
            type="button"
          >
            REMAKE BOOKING
          </button>
        </section>
      ) : !bookingDetails ? (
        <section className="flex flex-col self-center items-center justify-center gap-6 h-100">
          <div className="text-center">
            <h2 className="text-[24px] font-bold mb-4">No Booking Found</h2>
            <p className="text-lg mb-6">Please make a booking first!</p>
          </div>
          <button
            onClick={() => navigate("/booking")}
            className="bg-purple text-white px-6 py-3 text-[18px] font-bold tracking-wider hover:opacity-80 transition-opacity"
            type="button"
          >
            MAKE A BOOKING
          </button>
        </section>
      ) : (
        <>
          <ConfirmationForm
            when={bookingDetails.when}
            who={bookingDetails.people}
            lanes={bookingDetails.lanes}
            bookingNumber={bookingDetails.bookingId}
            total={bookingDetails.price}
          />
          <button
            className="bg-red text-white w-full h-[68px] text-[24px] font-bold tracking-wider hover:opacity-80 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
            onClick={() => navigate("/booking")}
            type="button"
          >
            SWEET, LET'S GO!
          </button>
        </>
      )}
    </main>
  );
}

export default Confirmation;

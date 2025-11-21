import { formatConfirmationDateAndTime } from "../utils.js";
import type { BookingDetailsFormProps } from "../interfaces";

function ConfirmationDetails({
  when,
  who,
  lanes,
  bookingNumber,
  total,
}: BookingDetailsFormProps) {
  const formattedDateAndTime = formatConfirmationDateAndTime(when);
  const formattedBookingNumber = `STR${bookingNumber
    .toUpperCase()
    .slice(0, 6)}`;

  return (
    <section className="grid grid-cols-2 gap-6 mb-12">
      <h2 className="col-span-2 flex items-center">
        <span className="flex-grow border-t border-1 border-purple"></span>
        <span className="mx-2">BOOKING DETAILS</span>
        <span className="flex-grow border-t border-1 border-purple"></span>
      </h2>
      <div className="col-span-2 relative">
        <span className="absolute left-2 -top-2 bg-pink px-2 text-[12px] text-purple">
          WHEN
        </span>
        <p className="border border-[var(--color-purple)] rounded p-3 text-2xl w-full">
          {formattedDateAndTime}
        </p>
      </div>
      <div className="col-span-2 relative">
        <span className="absolute left-2 -top-2 bg-pink px-2 text-[12px] text-purple">
          WHO
        </span>
        <p className="border border-[var(--color-purple)] rounded p-3 text-2xl w-full">
          {who} {who === 1 ? "person" : "people"}
        </p>
      </div>
      <div className="col-span-2 relative">
        <span className="absolute left-2 -top-2 bg-pink px-2 text-[12px] text-purple">
          LANES
        </span>
        <p className="border border-[var(--color-purple)] rounded p-3 text-2xl w-full">
          {lanes} {lanes === 1 ? "lane" : "lanes"}
        </p>
      </div>
      <div className="col-span-2 relative">
        <span className="absolute left-2 -top-2 bg-pink px-2 text-[12px] text-purple">
          BOOKING NUMBER
        </span>
        <p className="border border-[var(--color-purple)] rounded p-3 text-2xl w-full">
          {formattedBookingNumber}
        </p>
      </div>

      <div className="col-span-2 flex justify-between mt-8 border border-[var(--color-red)] text-red rounded p-3 text-2xl w-full">
        <p className="font-bold">total</p>
        <p>{total}sek</p>
      </div>
    </section>
  );
}

export default ConfirmationDetails;

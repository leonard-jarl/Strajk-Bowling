import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { postBooking } from "../services";
import {
  calculateLaneOptions,
  getAvailableDates,
  getAvailableTimes,
  getInitialDate,
} from "../utils.js";
import type { BookingRequest, BookingResponse } from "../interfaces";

function BookingForm() {
  const dateOptions = getAvailableDates();
  const [timeOptions, setTimeOptions] = useState<string[]>(
    getAvailableTimes("")
  );
  const partySizeOptions: number[] = Array.from(
    { length: 20 },
    (_, i) => i + 1
  );
  const [laneOptions, setLaneOptions] = useState<number[]>([1]);
  const shoeSizeOptions: number[] = Array.from(
    { length: 50 - 34 + 1 },
    (_, i) => 34 + i
  );

  const [selectedDate, setSelectedDate] = useState<string>("");
  const [selectedTime, setSelectedTime] = useState<string>("");
  const [partySize, setPartySize] = useState<number>(1);
  const [lanes, setLanes] = useState<number>(1);
  const [shoeSizes, setShoeSizes] = useState<number[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [hasInteractedWithPartySize, setHasInteractedWithPartySize] =
    useState<boolean>(false);
  const canAddMore = shoeSizes.length < partySize;

  const navigate = useNavigate();

  useEffect(() => {
    const { date, time } = getInitialDate();
    setSelectedDate(date);
    setSelectedTime(time);
  }, []);

  useEffect(() => {
    setTimeOptions(getAvailableTimes(selectedDate));
  }, [selectedDate]);

  useEffect(() => {
    setLaneOptions(calculateLaneOptions(partySize));

    setShoeSizes((prev) => {
      const newSizes = [...prev];

      if (partySize > prev.length) {
        for (let i = prev.length; i < partySize; i++) {
          newSizes.push(34);
        }
      } else if (partySize < prev.length) {
        newSizes.splice(partySize);
      }

      return newSizes;
    });
  }, [partySize]);

  async function handleFormSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsLoading(true);
    const formattedBookingRequest: BookingRequest = {
      when: `${selectedDate}T${selectedTime}`,
      lanes: lanes,
      people: partySize,
      shoes: shoeSizes,
    };

    try {
      const bookingResponse: BookingResponse = await postBooking(
        formattedBookingRequest
      );
      navigate("/confirmation", { state: { success: true, bookingResponse } });
    } catch (error) {
      navigate("/confirmation", {
        state: { success: false, error: String(error) },
      });
    } finally {
      setIsLoading(false);
    }
  }
  return (
    <form className="flex flex-col p-6" onSubmit={handleFormSubmit}>
      <section className="grid grid-cols-4 gap-6 mb-12">
        <h2 className="col-span-4 flex items-center">
          <span className="flex-grow border-t border-1 border-purple"></span>
          <span className="mx-2">WHEN, WHAT & WHO</span>
          <span className="flex-grow border-t border-1 border-purple"></span>
        </h2>

        <div className="col-span-2 relative group focus-within:text-red">
          <span className="absolute left-2 -top-2 bg-pink px-2 text-[12px] text-purple group-focus-within:text-red">
            DATE
          </span>
          <select
            id="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
          >
            {dateOptions.map((date, i) => (
              <option key={i} value={date.value}>
                {date.label}
              </option>
            ))}
          </select>
        </div>

        <div className="col-span-2 relative group focus-within:text-red">
          <span className="absolute left-2 -top-2 bg-pink px-2 text-[12px] text-purple group-focus-within:text-red">
            TIME
          </span>
          <select
            id="time"
            value={selectedTime}
            onChange={(e) => setSelectedTime(e.target.value)}
          >
            {timeOptions.map((time, i) => (
              <option key={i} value={time}>
                {time}
              </option>
            ))}
          </select>
        </div>

        <div className="col-span-4 relative group focus-within:text-red">
          <span className="absolute left-2 -top-2 bg-pink px-2 text-[12px] text-purple group-focus-within:text-red">
            NUMBER OF AWESOME BOWLERS
          </span>
          <select
            id="partySize"
            value={partySize}
            onChange={(e) => setPartySize(Number(e.target.value))}
            onFocus={() => setHasInteractedWithPartySize(true)}
          >
            {partySizeOptions.map((partySize, i) => (
              <option key={i} value={partySize}>
                {partySize}
              </option>
            ))}
          </select>
        </div>

        <div className="col-span-4 relative group focus-within:text-red">
          <span className="absolute left-2 -top-2 bg-pink px-2 text-[12px] text-purple group-focus-within:text-red">
            NUMBER OF LANES
          </span>
          <select
            id="lanes"
            value={lanes}
            onChange={(e) => setLanes(Number(e.target.value))}
          >
            {laneOptions.map((lane, i) => (
              <option key={i} value={lane}>
                {lane}
              </option>
            ))}
          </select>
        </div>
      </section>

      {hasInteractedWithPartySize && (
        <section className="grid grid-cols-4 gap-6 mb-6">
          <h2 className="col-span-4 flex items-center">
            <span className="flex-grow border-t border-1 border-purple"></span>
            <span className="mx-2">SHOES</span>
            <span className="flex-grow border-t border-1 border-purple"></span>
          </h2>

          {shoeSizes.map((size, i) => (
            <div key={`shoe-pair-${i}`} className="contents">
              <div className="col-span-3">
                <div className="col-span-4 relative group focus-within:text-red">
                  <span className="absolute left-2 -top-2 bg-pink px-2 text-[12px] text-purple group-focus-within:text-red">
                    SHOE SIZE / PERSON {i + 1}
                  </span>
                  <select
                    id="shoeSizeOptions"
                    value={size}
                    onChange={(e) =>
                      setShoeSizes((prev) =>
                        prev.map((s, index) =>
                          index === i ? Number(e.target.value) : s
                        )
                      )
                    }
                  >
                    {shoeSizeOptions.map((sizeOption, i) => (
                      <option key={i} value={sizeOption}>
                        {sizeOption}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="col-span-1 flex items-center justify-center">
                <button
                  type="button"
                  className="removeButton"
                  onClick={() =>
                    setShoeSizes((prev) =>
                      prev.filter((_, index) => index !== i)
                    )
                  }
                  aria-label="Remove"
                />
              </div>
            </div>
          ))}

          {canAddMore && (
            <div className="col-span-4 flex items-center justify-center">
              <button
                type="button"
                className="addButton"
                onClick={() => setShoeSizes((prev) => [...prev, 32])}
                aria-label="Add"
              />
            </div>
          )}
        </section>
      )}

      {hasInteractedWithPartySize && (
        <button
          className="bg-red text-white w-full h-[68px] text-[24px] font-bold tracking-wider disabled:opacity-50 disabled:cursor-not-allowed"
          type="submit"
          disabled={isLoading}
        >
          {isLoading ? "LOADING..." : "STRIIIIIIKE!"}
        </button>
      )}
    </form>
  );
}

export default BookingForm;

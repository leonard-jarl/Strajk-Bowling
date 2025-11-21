import type { BookingRequest, BookingResponse } from "../interfaces";

export async function postBooking(
  bookingData: BookingRequest
): Promise<BookingResponse> {
  try {
    const apiKey = await getApiKey();

    const response = await fetch(
      "https://731xy9c2ak.execute-api.eu-north-1.amazonaws.com/booking",
      {
        method: "POST",
        headers: {
          "x-api-key": apiKey,
        },
        body: JSON.stringify(bookingData),
      }
    );

    if (!response.ok) {
      throw new Error(`Booking failed: ${response.statusText}`);
    }

    const data = (await response.json()) as BookingResponse;
    return data;
  } catch (error) {
    console.error("Error submitting booking:", error);
    throw error;
  }
}

async function getApiKey(): Promise<string> {
  try {
    const response = await fetch(
      "https://731xy9c2ak.execute-api.eu-north-1.amazonaws.com/key"
    );
    if (!response.ok) {
      throw new Error("Failed to get API key");
    }
    const data = (await response.json()) as { key: string };
    return data.key;
  } catch (error) {
    console.error("Error fetching API key:", error);
    throw error;
  }
}

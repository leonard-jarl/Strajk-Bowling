export function getInitialDate(): { date: string; time: string } {
  const today: Date = new Date();
  const todaysDate: string = today.toISOString().split("T")[0];
  const time: string = getInitialTime(today);

  if (time === "11:00" && new Date().getHours() > 23) {
    const tomorrow: Date = new Date();
    tomorrow.setDate(today.getDate() + 1);
    return {
      date: tomorrow.toISOString().split("T")[0],
      time: "10:00",
    };
  }

  return { date: todaysDate, time };
}

function getInitialTime(date: Date): string {
  const currentMinutes: number = date.getMinutes();
  const nextHalfHour: number = currentMinutes < 30 ? 30 : 0;
  let nextHour: number = currentMinutes < 30 ? date.getHours() : date.getHours() + 1;

  if (nextHour < 10) nextHour = 10;

  if (nextHour > 23) {
    return "10:00";
  }

  return `${nextHour.toString().padStart(2, "0")}:${nextHalfHour
    .toString()
    .padStart(2, "0")}`;
}

export function getAvailableDates(): { label: string; value: string }[] {
  const availableDates: { label: string; value: string }[] = [];

  for (let i: number = 0; i < 30; i++) {
    const date: Date = new Date();
    date.setDate(date.getDate() + i);

    const value: string = date.toISOString().split("T")[0];
    let label: string = date.toLocaleDateString("sv-SE", { day: "numeric", month: "short" });
    label = label.replace(".", "");

    availableDates.push({ label, value });
  }

  return availableDates;
}

export function getAvailableTimes(selectedDate: string): string[] {
  const availableTimes: string[] = [];
  const now: Date = new Date();
  const date: Date = new Date(selectedDate);
  const isToday: boolean = date.toDateString() === now.toDateString();

  for (let hour: number = 10; hour <= 22; hour++) {
    for (const minute of [0, 30]) {
      if (hour === 22 && minute > 0) continue;

      const timeOption: Date = new Date(date);
      timeOption.setHours(hour, minute, 0, 0);

      if (isToday && timeOption <= now) continue;

      const formattedTime: string = `${hour.toString().padStart(2, "0")}:${minute
        .toString()
        .padStart(2, "0")}`;

      availableTimes.push(formattedTime);
    }
  }

  return availableTimes;
}

export function calculateLaneOptions(partySize: number): number[] {
  const minLanes: number = Math.ceil(partySize / 4);
  const maxLanes: number = partySize;
  return Array.from(
    { length: maxLanes - minLanes + 1 },
    (_, i) => minLanes + i
  );
}

export function formatConfirmationDateAndTime(when: string): string {
  const date: Date = new Date(when);
  const time: string = date.toLocaleTimeString("sv-SE", {
    hour: "2-digit",
    minute: "2-digit",
  });
  const day: string = date.toLocaleString("sv-SE", { day: "numeric" });
  const month: string = date
    .toLocaleString("sv-SE", { month: "short" })
    .toLowerCase()
    .replace(".", "");

  return `${time}, ${day} ${month}`;
}

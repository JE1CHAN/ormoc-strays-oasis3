// FIX 2 (edit event): builds the same text style as the starting events, like
// "Dec 21, 2026 • 08:00–11:00 AM • 6 of 10 spots open"
export function formatSlots({ date, startTime, endTime, capacity, spotsTaken }) {
  const day = new Date(`${date}T00:00`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
  const [start, end] = [startTime, endTime].map((time) =>
    new Date(`${date}T${time}`)
      .toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" })
      .split(/\s/)
  );
  const from = start[1] === end[1] ? start[0] : start.join(" ");
  const open = Math.max(0, capacity - spotsTaken);
  return `${day} • ${from}–${end.join(" ")} • ${open} of ${capacity} spots open`;
}

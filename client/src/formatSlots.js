// "Dec 21, 2026 • 08:00–11:00 AM"
export function formatWhen({ date, startTime, endTime }) {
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
  return `${day} • ${from}–${end.join(" ")}`;
}

// "Dec 21, 2026 • 08:00–11:00 AM • 6 of 10 spots open"
export function formatSlots(event) {
  const open = Math.max(0, event.capacity - event.spotsTaken);
  return `${formatWhen(event)} • ${open} of ${event.capacity} spots open`;
}

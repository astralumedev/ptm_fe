/**
 * Live Nepal Standard Time (UTC+05:45) open/closed status for Pokhara Trade Mall.
 * Standard mall hours: 10:00 AM – 8:00 PM (Sun–Fri) / 10:00 AM – 10:00 PM (Sat).
 */
export function getMallLiveStatus(): { isOpen: boolean; label: string } {
  const nptMs = Date.now() + 345 * 60 * 1000;
  const npt = new Date(nptMs);
  const hour = npt.getUTCHours() + npt.getUTCMinutes() / 60;
  const day = npt.getUTCDay(); // 6 = Saturday in Nepal weekend
  const closeHour = day === 6 ? 22 : 20;
  const isOpen = hour >= 10 && hour < closeHour;
  return {
    isOpen,
    label: isOpen ? 'Open Now' : 'Closed · Opens 10 AM',
  };
}

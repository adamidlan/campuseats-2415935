export function formatCountdown(endTime, currentTime) {
  const timeLeft = Math.max(0, endTime - currentTime);

  if (timeLeft <= 0) {
    return "Ended";
  }

  if (timeLeft < 60000) {
    return "Under 1 min";
  }

  const hours = Math.floor(timeLeft / 3600000);
  const minutes = Math.floor((timeLeft % 3600000) / 60000);

  return `${hours}h ${minutes}m`;
}

export function getTodayFormatted(): string {
  const today = new Date();

  // Adjust for local timezone (Excel Online uses local system time)
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  // Excel typically shows as MM/DD/YYYY (for en-US locale)
  return `${month}/${day}/${year}`;
}
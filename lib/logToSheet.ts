/** Fire-and-forget client helper — logs a row to Google Sheets via API route */
export function logToSheet(sheetName: string, rowData: string[]) {
  fetch("/api/log-to-sheet", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ sheetName, rowData }),
  }).catch(() => {
    // Silently ignore — demo works without Sheets integration
  });
}

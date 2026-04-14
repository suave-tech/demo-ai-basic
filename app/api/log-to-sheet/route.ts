import { NextResponse } from "next/server";
import { appendToSheet } from "@/lib/googleSheets";

export async function POST(request: Request) {
  const { sheetName, rowData } = (await request.json()) as {
    sheetName: string;
    rowData: string[];
  };

  if (!sheetName || !Array.isArray(rowData)) {
    return NextResponse.json({ error: "Missing sheetName or rowData" }, { status: 400 });
  }

  const success = await appendToSheet(sheetName, rowData);
  return NextResponse.json({ success });
}

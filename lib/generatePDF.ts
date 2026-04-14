import jsPDF from "jspdf";
import type { EligibilityResult, Form1040, ProspectData, ScheduleFlags, W2Data } from "./mockAI";

function addHeader(doc: jsPDF) {
  doc.setFontSize(20);
  doc.setTextColor(59, 130, 246);
  doc.text("Suave Tech Solutions", 20, 20);
  doc.setFontSize(8);
  doc.setTextColor(150, 150, 150);
  doc.text(`Generated ${new Date().toLocaleString()}`, 20, 26);
  doc.setDrawColor(220, 220, 220);
  doc.line(20, 30, 190, 30);
}

function addSection(doc: jsPDF, title: string, y: number): number {
  doc.setFontSize(12);
  doc.setTextColor(30, 30, 30);
  doc.text(title, 20, y);
  doc.setDrawColor(230, 230, 230);
  doc.line(20, y + 2, 190, y + 2);
  return y + 10;
}

function addField(doc: jsPDF, label: string, value: string, x: number, y: number): number {
  doc.setFontSize(8);
  doc.setTextColor(120, 120, 120);
  doc.text(label, x, y);
  doc.setFontSize(10);
  doc.setTextColor(30, 30, 30);
  doc.text(value, x, y + 5);
  return y + 12;
}

export function generateIntakePDF(data: ProspectData, eligibility: EligibilityResult): Blob {
  const doc = new jsPDF();
  addHeader(doc);

  let y = addSection(doc, "Senior Living Intake Report", 40);

  y = addField(doc, "Full Name", data.name, 20, y);
  y = addField(doc, "Date of Birth", data.dob, 20, y);
  y = addField(doc, "Email", data.email, 20, y);
  y = addField(doc, "Phone", data.phone, 20, y);
  y = addField(doc, "Care Level", data.careLevel, 20, y);
  y = addField(doc, "Monthly Income", `$${data.monthlyIncome.toLocaleString()}`, 20, y);
  y = addField(doc, "Move-in Timeline", data.moveInTimeline, 20, y);
  y = addField(doc, "Emergency Contact", data.emergencyContact, 20, y);

  y = addSection(doc, "Eligibility Check", y + 5);

  const statusText = eligibility.status.charAt(0).toUpperCase() + eligibility.status.slice(1);
  doc.setFontSize(14);
  doc.setTextColor(
    eligibility.status === "approved" ? 34 : eligibility.status === "rejected" ? 220 : 180,
    eligibility.status === "approved" ? 139 : eligibility.status === "rejected" ? 38 : 150,
    eligibility.status === "approved" ? 34 : eligibility.status === "rejected" ? 38 : 0
  );
  doc.text(`Status: ${statusText}`, 20, y);
  y += 8;

  doc.setFontSize(9);
  doc.setTextColor(80, 80, 80);
  doc.text(`Income Check: ${eligibility.incomeCheck ? "Passed" : "Failed"}`, 20, y);
  y += 6;
  doc.text(
    `Bed Availability: ${eligibility.availabilityCheck ? "Confirmed" : "Not available"}`,
    20,
    y
  );
  y += 6;
  doc.text(`Reason: ${eligibility.reason}`, 20, y);

  return doc.output("blob");
}

export function generateTaxSummaryPDF(
  w2: W2Data,
  form1040: Form1040,
  schedules: ScheduleFlags | null,
  state: string
): Blob {
  const doc = new jsPDF();
  addHeader(doc);

  let y = addSection(doc, "Tax Return Summary — Form 1040", 40);

  addField(doc, "Employer", w2.employerName, 20, y);
  addField(doc, "EIN", w2.employerEIN, 110, y);
  y += 12;
  addField(doc, "Wages (Box 1)", `$${w2.wages.toLocaleString()}`, 20, y);
  addField(doc, "Federal Withheld (Box 2)", `$${w2.federalWithheld.toLocaleString()}`, 110, y);
  y += 12;
  addField(doc, "SS Withheld (Box 4)", `$${w2.socialSecurityWithheld.toLocaleString()}`, 20, y);
  addField(doc, "Medicare (Box 6)", `$${w2.medicareWithheld.toLocaleString()}`, 110, y);
  y += 12;
  addField(doc, "State", `${state} — $${w2.stateWages.toLocaleString()}`, 20, y);
  addField(doc, "State Withheld", `$${w2.stateWithheld.toLocaleString()}`, 110, y);
  y += 16;

  y = addSection(doc, "Form 1040 Calculation", y);

  const rows = [
    ["Wages (Line 1a)", `$${form1040.wages.toLocaleString()}`],
    ["Standard Deduction", `-$${form1040.standardDeduction.toLocaleString()}`],
    ["Taxable Income (Line 15)", `$${form1040.taxableIncome.toLocaleString()}`],
    ["Estimated Tax", `$${form1040.estimatedTax.toLocaleString()}`],
    ["Federal Tax Withheld", `-$${form1040.totalWithheld.toLocaleString()}`],
    [
      form1040.refundOrOwed >= 0 ? "Estimated Refund" : "Amount Owed",
      `$${Math.abs(form1040.refundOrOwed).toLocaleString()}`,
    ],
  ];

  for (const [label, value] of rows) {
    doc.setFontSize(10);
    doc.setTextColor(80, 80, 80);
    doc.text(label, 20, y);
    doc.setTextColor(30, 30, 30);
    doc.text(value, 150, y, { align: "right" });
    y += 7;
  }

  if (schedules) {
    y += 5;
    y = addSection(doc, "Schedules", y);

    doc.setFontSize(10);
    doc.setTextColor(80, 80, 80);
    doc.text(
      `Schedule A (Itemized Deductions): ${schedules.scheduleA ? "Required" : "N/A"}`,
      20,
      y
    );
    y += 7;
    doc.text(
      `Schedule B (Interest & Dividends): ${schedules.scheduleB ? "Required" : "N/A"}`,
      20,
      y
    );
    y += 7;
    doc.text(`Schedule D (Capital Gains): ${schedules.scheduleD ? "Required" : "N/A"}`, 20, y);
  }

  return doc.output("blob");
}

export function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

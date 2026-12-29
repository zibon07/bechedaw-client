import { formatDateTime } from "./format";
import { getOrderNumber } from "./order-options";

const GREEN = "#1d4d3a";
const AMBER = "#f2b13a";
const TEXT = "#1c2a23";
const MUTED = "#5b6860";
const LEFT = 20;
const RIGHT = 190;

// The PDF's built-in fonts only know Latin letters. Anything else, such as
// Bangla, is drawn by the browser and placed in the PDF as a picture.
function drawUnicode(doc, text, x, y, { size, color, maxWidth, align }) {
  const scale = 4;
  const pxPerMm = 96 / 25.4;
  const fontPx = (size * 96) / 72;
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d");
  const font = `${fontPx * scale}px sans-serif`;
  context.font = font;

  let shown = text;
  const fits = () => context.measureText(shown).width <= maxWidth * pxPerMm * scale;
  while (shown.length > 1 && !fits()) shown = `${shown.replace(/…$/, "").slice(0, -1)}…`;

  canvas.width = Math.ceil(context.measureText(shown).width);
  canvas.height = Math.ceil(fontPx * scale * 1.6);
  context.font = font;
  context.fillStyle = color;
  context.textBaseline = "alphabetic";
  context.fillText(shown, 0, fontPx * scale * 1.15);

  const width = canvas.width / scale / pxPerMm;
  const height = canvas.height / scale / pxPerMm;
  const top = y - (fontPx * 1.15) / pxPerMm;
  doc.addImage(canvas, "PNG", align === "right" ? x - width : x, top, width, height);
}

// Returns the height used, so that long text pushes the next row down.
function drawText(doc, value, x, y, options = {}) {
  const { size = 11, color = TEXT, style = "normal", align = "left", maxWidth = 110 } = options;
  const text = String(value);
  if (/[^\x20-\xff]/.test(text)) {
    drawUnicode(doc, text, x, y, { size, color, maxWidth, align });
    return 0;
  }
  doc.setFont("helvetica", style);
  doc.setFontSize(size);
  doc.setTextColor(color);
  const lines = doc.splitTextToSize(text, maxWidth);
  doc.text(lines, x, y, { align });
  return (lines.length - 1) * size * 0.4;
}

export async function downloadReceipt(order) {
  const { jsPDF } = await import("jspdf");
  const doc = new jsPDF();
  const number = getOrderNumber(order._id);
  // The fonts have no taka sign, so the currency code is used.
  const total = `BDT ${order.amount.toLocaleString("en-IN")}`;

  doc.setFillColor(GREEN);
  doc.rect(0, 0, 210, 34, "F");
  doc.setFillColor(AMBER);
  doc.rect(0, 34, 210, 1.5, "F");
  drawText(doc, "Bechedaw.com", LEFT, 21, { size: 20, style: "bold", color: "#ffffff" });
  drawText(doc, "Payment receipt", RIGHT, 21, { size: 13, color: "#ffffff", align: "right" });

  let y = 52;
  const { shippingAddress: address, seller, payment } = order;
  const rows = [
    ["Order", number],
    ["Transaction ID", payment?.transactionId ?? "-"],
    ["Paid on", formatDateTime(order.paidAt)],
    ["Payment method", "Card (Stripe)"],
    ["Payment status", order.paymentStatus === "refunded" ? "Refunded" : "Paid"],
    ["Buyer", address.fullName],
    ["Phone", address.phone],
    ["Delivery address", `${address.address}, ${address.city}`],
    ["Seller", seller?.businessName || seller?.name || "-"],
  ];
  for (const [label, value] of rows) {
    drawText(doc, label, LEFT, y, { color: MUTED });
    y += drawText(doc, value, 70, y, { maxWidth: 120 }) + 9;
  }

  y += 4;
  doc.setDrawColor("#ddd3bf");
  doc.line(LEFT, y, RIGHT, y);
  y += 10;
  drawText(doc, "Item", LEFT, y, { color: MUTED });
  drawText(doc, "Price", RIGHT, y, { color: MUTED, align: "right" });
  y += 9;
  const extra = drawText(doc, order.listing.title, LEFT, y, { maxWidth: 120 });
  drawText(doc, total, RIGHT, y, { align: "right" });
  y += extra + 8;
  doc.line(LEFT, y, RIGHT, y);
  y += 11;
  drawText(doc, "Total", LEFT, y, { size: 14, style: "bold" });
  drawText(doc, total, RIGHT, y, { size: 14, style: "bold", align: "right" });

  drawText(doc, "Thank you for giving a pre-owned item a second home.", LEFT, 280, {
    size: 10,
    color: MUTED,
    maxWidth: 170,
  });
  doc.save(`bechedaw-receipt-${number.slice(1)}.pdf`);
}

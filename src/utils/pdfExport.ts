import html2canvas from "html2canvas";
import { jsPDF } from "jspdf";

export async function exportDashboardToPdf(
  element: HTMLElement,
  filename: string,
): Promise<void> {
  const canvas = await html2canvas(element, {
    scale: 2,
    useCORS: true,
    logging: false,
    backgroundColor: "#f3f4f6",
  });

  const imgData = canvas.toDataURL("image/png");
  const pdf = new jsPDF({
    orientation: "landscape",
    unit: "mm",
    format: "a4",
  });

  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();
  const margin = 8;
  const availableWidth = pageWidth - margin * 2;
  const availableHeight = pageHeight - margin * 2;

  const imgWidth = canvas.width;
  const imgHeight = canvas.height;
  const ratio = Math.min(
    availableWidth / imgWidth,
    availableHeight / imgHeight,
  );
  const renderWidth = imgWidth * ratio;
  const renderHeight = imgHeight * ratio;
  const offsetX = margin + (availableWidth - renderWidth) / 2;
  const offsetY = margin;

  pdf.addImage(imgData, "PNG", offsetX, offsetY, renderWidth, renderHeight);
  pdf.save(filename);
}

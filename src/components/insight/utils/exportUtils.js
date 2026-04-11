import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

export async function exportAsImage(elementId, filename = 'graph.png') {
  const el = document.getElementById(elementId);
  if (!el) {
    console.warn('Export target not found:', elementId);
    return;
  }
  try {
    const canvas = await html2canvas(el, {
      backgroundColor: '#0a0e27',
      scale: 2,
      useCORS: true,
      logging: false,
    });
    const link = document.createElement('a');
    link.download = filename;
    link.href = canvas.toDataURL('image/png');
    link.click();
  } catch (err) {
    console.error('Export as image failed:', err);
  }
}

export async function exportAsPDF(elementId, filename = 'graph.pdf') {
  const el = document.getElementById(elementId);
  if (!el) {
    console.warn('Export target not found:', elementId);
    return;
  }
  try {
    const canvas = await html2canvas(el, {
      backgroundColor: '#0a0e27',
      scale: 2,
      useCORS: true,
      logging: false,
    });
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF({
      orientation: canvas.width > canvas.height ? 'landscape' : 'portrait',
      unit: 'px',
      format: [canvas.width, canvas.height],
    });
    pdf.addImage(imgData, 'PNG', 0, 0, canvas.width, canvas.height);
    pdf.save(filename);
  } catch (err) {
    console.error('Export as PDF failed:', err);
  }
}

export function exportAsJSON(data, filename = 'data.json') {
  try {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.download = filename;
    link.href = url;
    link.click();
    URL.revokeObjectURL(url);
  } catch (err) {
    console.error('Export as JSON failed:', err);
  }
}

export function printGraph(elementId) {
  const el = document.getElementById(elementId);
  if (!el) {
    console.warn('Print target not found:', elementId);
    return;
  }
  const printWindow = window.open('', '_blank');
  if (!printWindow) return;
  printWindow.document.write(`
    <html>
      <head>
        <title>Niriksana Graph Export</title>
        <style>
          body { background: #0a0e27; color: #e2e8f0; font-family: monospace; padding: 2rem; }
        </style>
      </head>
      <body>${el.innerHTML}</body>
    </html>
  `);
  printWindow.document.close();
  printWindow.focus();
  printWindow.print();
  printWindow.close();
}

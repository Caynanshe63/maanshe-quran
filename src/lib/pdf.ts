import * as pdfjs from 'pdfjs-dist';
import workerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
pdfjs.GlobalWorkerOptions.workerSrc = workerUrl;
export const PDF_URL = './quran/as-susi.pdf';
let doc: Promise<pdfjs.PDFDocumentProxy> | null = null;
// Range/stream disabled so the whole file is read from the service-worker cache (works offline).
export const loadPdf = () => (doc ??= pdfjs.getDocument({ url: PDF_URL, disableRange: true, disableStream: true }).promise);
export async function renderPage(canvas: HTMLCanvasElement, n: number, cssWidth: number) {
  const pdf = await loadPdf(); const page = await pdf.getPage(n);
  const base = page.getViewport({ scale: 1 }); const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
  const vp = page.getViewport({ scale: (cssWidth / base.width) * dpr });
  canvas.width = vp.width; canvas.height = vp.height;
  canvas.style.width = cssWidth + 'px'; canvas.style.height = vp.height / dpr + 'px';
  const task = page.render({ canvasContext: canvas.getContext('2d')!, viewport: vp });
  return task;
}

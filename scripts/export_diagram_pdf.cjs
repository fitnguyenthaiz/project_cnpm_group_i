/**
 * Export the ten integrated SVG diagrams to a searchable vector PDF.
 *
 * Dependencies are playwright and pdf-lib. A Chromium browser is required.
 * On Windows the default browser channel is msedge. Other platforms use the
 * Chromium installation managed by Playwright. Set STUDIO_PDF_BROWSER_CHANNEL
 * to select an installed channel. Sources are read without modification.
 *
 * Run with node scripts/export_diagram_pdf.cjs from any working directory.
 * An optional first argument selects a different output PDF path.
 * Page dimensions follow the diagrams to retain readable type sizes.
 */

const fs = require('node:fs/promises');
const path = require('node:path');
const crypto = require('node:crypto');
const { chromium } = require('playwright');
const { PDFDocument } = require('pdf-lib');

const root = path.resolve(__dirname, '..');
const diagrams = [
  'docs/SRS/diagrams/BFD-02.svg',
  'docs/SRS/diagrams/CTX-02.svg',
  'docs/SRS/diagrams/UC-02.svg',
  'docs/SRS/diagrams/ACT-02.svg',
  'docs/SRS/diagrams/FLOW-02.svg',
  'docs/SWD/diagrams/PKG-02.svg',
  'docs/SWD/diagrams/CLASS-02.svg',
  'docs/SWD/diagrams/ERD-02.svg',
  'docs/SWD/diagrams/SEQ-Preview.svg',
  'docs/SWD/diagrams/SEQ-Save.svg',
];

const sha256 = (data) => crypto.createHash('sha256').update(data).digest('hex');

async function main() {
  const output = process.argv[2]
    ? path.resolve(process.argv[2])
    : path.join(root, 'docs/reports/So-do-STD-MF-02.pdf');
  const browserChannel = process.env.STUDIO_PDF_BROWSER_CHANNEL
    || (process.platform === 'win32' ? 'msedge' : undefined);
  const browser = await chromium.launch({ headless: true, channel: browserChannel });
  try {
    const page = await browser.newPage();
    const combined = await PDFDocument.create();
    const manifest = [];
    const sourceHashes = new Map();
    for (const [index, relative] of diagrams.entries()) {
      const file = path.join(root, relative);
      const original = await fs.readFile(file);
      sourceHashes.set(file, sha256(original));
      const svg = original.toString('utf8').replace(/<\?xml[^>]*>/, '');
      const bounds = svg.match(/viewBox="([\d.]+) ([\d.]+) ([\d.]+) ([\d.]+)"/);
      if (!bounds) throw new Error(`Missing SVG viewBox in ${relative}`);
      const width = Number(bounds[3]);
      const height = Number(bounds[4]);
      const pageWidth = width + 64;
      const pageHeight = height + 96;
      const name = path.basename(relative, '.svg');
      const markup = `<!doctype html><html><head><meta charset="utf-8">
        <style>
          @page { size: ${pageWidth}px ${pageHeight}px; margin: 0; }
          html, body { margin: 0; padding: 0; width: ${pageWidth}px;
            height: ${pageHeight}px; overflow: hidden; background: white; }
          svg { position: absolute; left: 32px; top: 32px;
            width: ${width}px; height: ${height}px; display: block; }
          footer { position: absolute; left: 32px; bottom: 24px;
            font: 12px Arial, sans-serif; color: black; }
        </style></head><body>${svg}
        <footer>STD-MF-02 | ${name} | ${index + 1} / ${diagrams.length}</footer>
        </body></html>`;
      await page.setContent(markup, { waitUntil: 'load' });
      await page.evaluate(() => document.fonts.ready);
      const bytes = await page.pdf({
        width: `${pageWidth}px`, height: `${pageHeight}px`,
        margin: { top: 0, right: 0, bottom: 0, left: 0 },
        preferCSSPageSize: true, printBackground: true,
      });
      const individual = await PDFDocument.load(bytes);
      if (individual.getPageCount() !== 1) {
        throw new Error(`Unexpected page count for ${relative}`);
      }
      const [copied] = await combined.copyPages(individual, [0]);
      combined.addPage(copied);
      manifest.push({
        diagram: name, page: index + 1,
        width_pt: copied.getWidth(), height_pt: copied.getHeight(),
      });
    }
    for (const [file, hash] of sourceHashes) {
      if (sha256(await fs.readFile(file)) !== hash) {
        throw new Error(`Source changed during export ${path.relative(root, file)}`);
      }
    }
    combined.setTitle('Sơ đồ tổng hợp STD-MF-02');
    combined.setAuthor('Nhóm I CNPM');
    combined.setSubject('Bố cục biểu mẫu và xem trước');
    combined.setCreator('scripts/export_diagram_pdf.cjs');
    await fs.mkdir(path.dirname(output), { recursive: true });
    await fs.writeFile(output, await combined.save());
    console.log(JSON.stringify({ output, pages: manifest, sources_unchanged: true }, null, 2));
  } finally {
    await browser.close();
  }
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});

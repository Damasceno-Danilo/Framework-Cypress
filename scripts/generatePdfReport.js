/**
 * generatePdfReport.js
 * -----------------------------------------------------------------------
 * Gera um PDF de evidências a partir de:
 *   - evidences/screenshots/**  (screenshots por step, criados em e2e.js)
 *   - evidences/cucumber-report/cucumber-report.json (resultado dos cenários)
 *
 * Uso: node scripts/generatePdfReport.js
 * (o script "test:evidence" do package.json já executa isso após o cy:run)
 * -----------------------------------------------------------------------
 */
const fs = require('fs');
const path = require('path');
const PDFDocument = require('pdfkit');

const SCREENSHOTS_DIR = path.join(__dirname, '..', 'evidences', 'screenshots');
const REPORT_JSON = path.join(__dirname, '..', 'evidences', 'cucumber-report', 'cucumber-report.json');
const OUTPUT_DIR = path.join(__dirname, '..', 'evidences', 'pdf');
const OUTPUT_FILE = path.join(OUTPUT_DIR, `evidencias_${Date.now()}.pdf`);

function ensureDir(dir) {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
}

function loadCucumberReport() {
  if (!fs.existsSync(REPORT_JSON)) return [];
  try {
    return JSON.parse(fs.readFileSync(REPORT_JSON, 'utf-8'));
  } catch (err) {
    console.warn('Não foi possível ler o cucumber-report.json:', err.message);
    return [];
  }
}

function listScenarioFolders() {
  if (!fs.existsSync(SCREENSHOTS_DIR)) return [];
  return fs
    .readdirSync(SCREENSHOTS_DIR, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name);
}

function buildStatusSummary(features) {
  let passed = 0;
  let failed = 0;
  let total = 0;
  features.forEach((feature) => {
    (feature.elements || []).forEach((scenario) => {
      total += 1;
      const hasFailed = (scenario.steps || []).some(
        (step) => step.result && step.result.status === 'failed'
      );
      if (hasFailed) failed += 1;
      else passed += 1;
    });
  });
  return { total, passed, failed };
}

function generate() {
  ensureDir(OUTPUT_DIR);

  const features = loadCucumberReport();
  const summary = buildStatusSummary(features);
  const scenarioFolders = listScenarioFolders();

  const doc = new PDFDocument({ margin: 40, size: 'A4' });
  doc.pipe(fs.createWriteStream(OUTPUT_FILE));

  // Capa
  doc.fontSize(22).text('Relatório de Evidências de Testes Automatizados', { align: 'center' });
  doc.moveDown();
  doc.fontSize(12).text(`Gerado em: ${new Date().toLocaleString('pt-BR')}`, { align: 'center' });
  doc.moveDown(2);
  doc.fontSize(14).text('Resumo da execução:', { underline: true });
  doc.fontSize(12).text(`Total de cenários: ${summary.total}`);
  doc.fillColor('green').text(`Aprovados: ${summary.passed}`);
  doc.fillColor('red').text(`Falharam: ${summary.failed}`);
  doc.fillColor('black');

  // Detalhe por feature/cenário
  features.forEach((feature) => {
    doc.addPage();
    doc.fontSize(16).text(`Funcionalidade: ${feature.name || feature.uri}`, { underline: true });
    (feature.elements || []).forEach((scenario) => {
      doc.moveDown();
      doc.fontSize(13).fillColor('black').text(`Cenário: ${scenario.name}`);
      (scenario.steps || []).forEach((step) => {
        const status = step.result ? step.result.status : 'unknown';
        const color = status === 'passed' ? 'green' : status === 'failed' ? 'red' : 'gray';
        doc.fontSize(10).fillColor(color).text(`  [${status.toUpperCase()}] ${step.keyword}${step.name || ''}`);
      });
      doc.fillColor('black');
    });
  });

  // Anexa screenshots agrupados por cenário
  if (scenarioFolders.length > 0) {
    doc.addPage();
    doc.fontSize(16).text('Evidências (Screenshots)', { underline: true });
  }

  scenarioFolders.forEach((folder) => {
    const folderPath = path.join(SCREENSHOTS_DIR, folder);
    const images = fs
      .readdirSync(folderPath)
      .filter((f) => f.toLowerCase().endsWith('.png'))
      .sort();

    if (images.length === 0) return;

    doc.addPage();
    doc.fontSize(14).text(`Cenário: ${folder}`, { underline: true });

    images.forEach((image) => {
      const imagePath = path.join(folderPath, image);
      doc.moveDown(0.5);
      doc.fontSize(9).fillColor('gray').text(image);
      try {
        doc.image(imagePath, { fit: [480, 320], align: 'center' });
      } catch (err) {
        doc.fontSize(9).fillColor('red').text(`Falha ao carregar imagem: ${err.message}`);
      }
      doc.addPage();
    });
  });

  doc.end();
  console.log(`PDF de evidências gerado em: ${OUTPUT_FILE}`);
}

generate();

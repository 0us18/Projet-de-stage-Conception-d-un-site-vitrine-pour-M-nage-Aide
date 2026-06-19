import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import {
  Document, Packer, Paragraph, TextRun, HeadingLevel, Table, TableRow, TableCell,
  WidthType, AlignmentType, BorderStyle, PageBreak, LevelFormat
} from 'docx';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const mdPath = path.join(__dirname, 'rapport-de-stage.md');
const outPath = path.join(__dirname, 'Rapport-de-stage-Menage-Aide.docx');

function parseInline(text) {
  const runs = [];
  const regex = /(\*\*[^*]+\*\*|`[^`]+`|\*[^*]+\*)/g;
  let last = 0;
  let match;
  while ((match = regex.exec(text)) !== null) {
    if (match.index > last) runs.push(new TextRun({ text: text.slice(last, match.index), size: 22, font: 'Calibri' }));
    const token = match[0];
    if (token.startsWith('**')) {
      runs.push(new TextRun({ text: token.slice(2, -2), bold: true, size: 22, font: 'Calibri' }));
    } else if (token.startsWith('`')) {
      runs.push(new TextRun({ text: token.slice(1, -1), font: 'Consolas', size: 20 }));
    } else if (token.startsWith('*')) {
      runs.push(new TextRun({ text: token.slice(1, -1), italics: true, size: 22, font: 'Calibri' }));
    }
    last = match.index + token.length;
  }
  if (last < text.length) runs.push(new TextRun({ text: text.slice(last), size: 22, font: 'Calibri' }));
  if (!runs.length) runs.push(new TextRun({ text: text || '', size: 22, font: 'Calibri' }));
  return runs;
}

function cellParagraph(text, bold = false, header = false) {
  return new Paragraph({
    children: [new TextRun({
      text: text || '',
      bold,
      size: 20,
      font: 'Calibri',
      color: header ? 'FFFFFF' : undefined
    })],
    spacing: { before: 60, after: 60 }
  });
}

function parseTableRow(line) {
  return line.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map(c => c.trim());
}

function isTableSeparator(line) {
  return /^\|?[\s\-:|]+\|?$/.test(line.trim()) && line.includes('-');
}

function buildFromMarkdown(md) {
  const lines = md.split(/\r?\n/);
  const children = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) { i++; continue; }

    if (trimmed === '---') {
      children.push(new Paragraph({ children: [new PageBreak()] }));
      i++; continue;
    }

    if (trimmed.startsWith('# ')) {
      children.push(new Paragraph({
        heading: HeadingLevel.HEADING_1,
        spacing: { before: 360, after: 200 },
        children: parseInline(trimmed.slice(2))
      }));
      i++; continue;
    }

    if (trimmed.startsWith('## ')) {
      children.push(new Paragraph({
        heading: HeadingLevel.HEADING_2,
        spacing: { before: 280, after: 160 },
        children: parseInline(trimmed.slice(3))
      }));
      i++; continue;
    }

    if (trimmed.startsWith('### ')) {
      children.push(new Paragraph({
        heading: HeadingLevel.HEADING_3,
        spacing: { before: 200, after: 120 },
        children: parseInline(trimmed.slice(4))
      }));
      i++; continue;
    }

    if (trimmed.startsWith('```')) {
      const codeLines = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        codeLines.push(lines[i]);
        i++;
      }
      i++;
      codeLines.forEach(cl => {
        children.push(new Paragraph({
          spacing: { before: 40, after: 40 },
          indent: { left: 360 },
          children: [new TextRun({ text: cl, font: 'Consolas', size: 18 })]
        }));
      });
      continue;
    }

    if (trimmed.startsWith('|') && i + 1 < lines.length && isTableSeparator(lines[i + 1])) {
      const header = parseTableRow(line);
      i += 2;
      const rows = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        rows.push(parseTableRow(lines[i]));
        i++;
      }
      const tableRows = [
        new TableRow({
          children: header.map(h => new TableCell({
            width: { size: Math.floor(9000 / header.length), type: WidthType.DXA },
            shading: { fill: '0A3D62' },
            children: [cellParagraph(h, true, true)]
          }))
        })
      ];
      rows.forEach(row => {
        tableRows.push(new TableRow({
          children: row.map((cell, idx) => new TableCell({
            width: { size: Math.floor(9000 / header.length), type: WidthType.DXA },
            children: [new Paragraph({ children: parseInline(cell), spacing: { before: 60, after: 60 } })]
          }))
        }));
      });
      children.push(new Table({
        width: { size: 100, type: WidthType.PERCENTAGE },
        rows: tableRows,
        margins: { top: 80, bottom: 80 }
      }));
      children.push(new Paragraph({ spacing: { after: 120 }, children: [] }));
      continue;
    }

    if (/^-\s+\[ \]/.test(trimmed)) {
      children.push(new Paragraph({
        bullet: { level: 0 },
        spacing: { after: 80 },
        children: parseInline(trimmed.replace(/^-\s+\[ \]\s*/, '☐ '))
      }));
      i++; continue;
    }

    if (/^-\s+/.test(trimmed)) {
      children.push(new Paragraph({
        bullet: { level: 0 },
        spacing: { after: 80 },
        children: parseInline(trimmed.replace(/^-\s+/, ''))
      }));
      i++; continue;
    }

    if (/^\d+\.\s+/.test(trimmed)) {
      children.push(new Paragraph({
        numbering: { reference: 'numbers', level: 0 },
        spacing: { after: 80 },
        children: parseInline(trimmed.replace(/^\d+\.\s+/, ''))
      }));
      i++; continue;
    }

    children.push(new Paragraph({
      spacing: { after: 120, line: 276 },
      alignment: AlignmentType.JUSTIFIED,
      children: parseInline(trimmed)
    }));
    i++;
  }

  return children;
}

const md = fs.readFileSync(mdPath, 'utf8');
const content = buildFromMarkdown(md);

const doc = new Document({
  creator: 'Menage Aide',
  title: 'Rapport de stage — Site web Menage Aide',
  description: 'Rapport de stage sur la création du site vitrine Menage Aide',
  styles: {
    default: {
      document: {
        run: { font: 'Calibri', size: 22 }
      }
    },
    paragraphStyles: [
      {
        id: 'Heading1', name: 'Heading 1', basedOn: 'Normal', next: 'Normal', quickFormat: true,
        run: { size: 36, bold: true, color: '0A3D62', font: 'Calibri' },
        paragraph: { spacing: { before: 360, after: 200 }, outlineLevel: 0 }
      },
      {
        id: 'Heading2', name: 'Heading 2', basedOn: 'Normal', next: 'Normal', quickFormat: true,
        run: { size: 28, bold: true, color: '186839', font: 'Calibri' },
        paragraph: { spacing: { before: 280, after: 160 }, outlineLevel: 1 }
      },
      {
        id: 'Heading3', name: 'Heading 3', basedOn: 'Normal', next: 'Normal', quickFormat: true,
        run: { size: 24, bold: true, color: '374151', font: 'Calibri' },
        paragraph: { spacing: { before: 200, after: 120 }, outlineLevel: 2 }
      }
    ]
  },
  numbering: {
    config: [{
      reference: 'numbers',
      levels: [{ level: 0, format: LevelFormat.DECIMAL, text: '%1.', alignment: AlignmentType.START }]
    }]
  },
  sections: [{
    properties: {
      page: {
        margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 }
      }
    },
    children: [
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { before: 1600, after: 200 },
        children: [new TextRun({ text: 'RAPPORT DE STAGE DE FIN D\'ÉTUDES', bold: true, size: 44, color: '0A3D62', font: 'Calibri' })]
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { after: 120 },
        children: [new TextRun({ text: 'Conception, développement et mise en ligne', size: 24, font: 'Calibri' })]
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { after: 120 },
        children: [new TextRun({ text: 'du site web vitrine de', size: 24, font: 'Calibri' })]
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { after: 400 },
        children: [new TextRun({ text: 'Menage Aide', bold: true, size: 44, color: '27AE60', font: 'Calibri' })]
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { after: 120 },
        children: [new TextRun({ text: 'Présenté par : [Prénom NOM]', size: 22, font: 'Calibri' })]
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { after: 120 },
        children: [new TextRun({ text: '[Programme d\'études] — [Établissement]', size: 22, font: 'Calibri' })]
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { after: 120 },
        children: [new TextRun({ text: 'Stage du [date début] au [date fin]', size: 22, font: 'Calibri' })]
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { after: 600 },
        children: [new TextRun({ text: 'Mai 2026', size: 22, italics: true, font: 'Calibri' })]
      }),
      new Paragraph({ children: [new PageBreak()] }),
      ...content
    ]
  }]
});

const buffer = await Packer.toBuffer(doc);
fs.writeFileSync(outPath, buffer);
console.log('Fichier créé :', outPath);

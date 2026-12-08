import { writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (s) =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[s]);
const json = (value) => escapeHtml(JSON.stringify(value, null, 2));

export async function saveReport(output, report) {
  await writeFile(join(output, 'summary.json'), JSON.stringify(report, null, 2) + '\n');
  const cards = report.cases.map(({ id, status, steps, events }) => `
    <section><h2>${id} · ${status}</h2>
    <p><a href="${id}/backend.log">Backend log</a></p>
    <table><thead><tr><th>Checkpoint</th><th>Expected</th><th>Actual</th><th>Evidence</th></tr></thead>
    <tbody>${steps.map((step) => `<tr><td><strong class="${step.status}">${step.status}</strong> ${escapeHtml(step.id)}<br>${escapeHtml(step.title)}<br>${escapeHtml(step.requirement ?? '')} ${escapeHtml(step.category ?? '')}</td>
    <td><pre>${json(step.expected)}</pre></td><td><pre>${json(step.actual)}</pre></td>
    <td>${step.image ? `<a href="${id}/${step.image}">Ảnh UI</a>` : ''}</td></tr>`).join('')}</tbody></table>
    <details><summary>Nhật ký thao tác và API</summary><pre>${json(events)}</pre></details></section>`).join('');
  await writeFile(join(output, 'report.html'), `<!doctype html><html lang="vi"><meta charset="utf-8">
    <title>${report.tool} · EShop Checkout</title><style>
    body{font:20px/1.5 system-ui;color:#16233b;background:#f5f8fc;max-width:1300px;margin:36px auto;padding:0 24px}
    section{background:white;border:1px solid #c9d6e6;border-radius:12px;padding:24px;margin:24px 0}
    table{width:100%;border-collapse:collapse}th,td{text-align:left;vertical-align:top;border-bottom:1px solid #c9d6e6;padding:12px}
    pre{font:16px/1.4 ui-monospace,monospace;white-space:pre-wrap;margin:0}.PASS{color:#107543}.FAIL{color:#b01826}.ERROR{color:#9e4904}
    </style><h1>${report.tool} · EShop Complex Checkout</h1>
    <p>${report.started} · ${report.mode} · <a href="run.log">Run log</a> · <a href="summary.json">JSON</a></p>
    ${report.error ? `<pre>${escapeHtml(report.error)}</pre>` : ''}${cards}</html>`);
}

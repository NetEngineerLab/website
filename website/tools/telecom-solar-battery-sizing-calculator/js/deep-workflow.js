(() => {
  'use strict';
  if (document.getElementById('nelDeepWorkflow')) return;
  const nelLoc=(en,idText,ptText)=>{const l=(document.documentElement.lang||'').toLowerCase();return l.startsWith('id')?idText:l.startsWith('pt')?ptText:en};
  const zh = (document.documentElement.lang || '').toLowerCase().startsWith('zh');
  const engine = window.NELSolarEngine;
  if (!engine || typeof engine.calculate !== 'function') return;
  const style = document.createElement('link');
  style.rel = 'stylesheet';
  const scriptSrc = (document.currentScript && document.currentScript.src) || new URL('/tools/telecom-solar-battery-sizing-calculator/js/deep-workflow.js', location.href).href;
  style.href = new URL('../css/deep-workflow.css', scriptSrc).href;
  document.head.appendChild(style);

  const fields = [...document.querySelectorAll('main input, main select, main textarea')].filter((field) => field.id);
  const read = () => Object.fromEntries(fields.map((field) => [field.id, field.value]));
  const toInput = (values) => Object.fromEntries(Object.entries(values).map(([key, value]) => {
    if (key === 'scenario') return [key, value];
    const parsed = Number(value);
    return [key, value === '' || !Number.isFinite(parsed) ? value : parsed];
  }));
  const scaleLoads = (values, factor) => {
    const scaled = { ...values };
    ['telecomKW', 'transportKW', 'coolingKW', 'auxKW'].forEach((key) => {
      const parsed = Number(scaled[key]);
      if (Number.isFinite(parsed) && parsed >= 0) scaled[key] = String(parsed * factor);
    });
    return scaled;
  };
  const format = (value, digits = 2) => Number.isFinite(value) ? Number(value.toFixed(digits)).toLocaleString() : '—';
  const escape = (value) => String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const website = `https://netengineerlab.com${location.pathname}`;
  const scenarioSet = () => {
    const base = read();
    return [
      { name: zh ? '当前基线' : (document.documentElement.lang.startsWith('es')?'Base':nelLoc('Baseline','Dasar','Base')), factor: 1, inputs: base },
      { name: zh ? '增长场景 +10%' : (document.documentElement.lang.startsWith('es')?'Crecimiento +10%':nelLoc('Growth +10%','Pertumbuhan +10%','Crescimento +10%')), factor: 1.1, inputs: scaleLoads(base, 1.1) },
      { name: zh ? '保守场景 +20%' : (document.documentElement.lang.startsWith('es')?'Conservador +20%':nelLoc('Conservative +20%','Konservatif +20%','Conservador +20%')), factor: 1.2, inputs: scaleLoads(base, 1.2) }
    ].map((scenario) => ({ ...scenario, result: engine.calculate(toInput(scenario.inputs)) }));
  };
  const summary = (result) => {
    if (!result.ok) {
      const errs=(result.errors || []).join(', ');
      if (zh) return `输入无效：${(result.errors || []).join('、')}`;
      return nelLoc(`Invalid input: ${errs}`, `Masukan tidak valid: ${errs}`, `Entrada inválida: ${errs}`);
    }
    const supplement = result.gridSupplement || result.generatorSupplement || 0;
    if(document.documentElement.lang.startsWith('es')) return `Carga ${format(result.dailyLoad)} kWh/día; FV ${format(result.requiredPV)} kWp; batería ${format(result.batteryNominal)} kWh; cobertura ${format(result.coverage,1)}%; suplemento ${format(supplement)} kWh/día`;
    if (zh) return `日耗电 ${format(result.dailyLoad)} kWh；所需光伏 ${format(result.requiredPV)} kWp；储能 ${format(result.batteryNominal)} kWh；覆盖率 ${format(result.coverage, 1)}%；补能 ${format(supplement)} kWh/日`;
    return nelLoc(`Load ${format(result.dailyLoad)} kWh/day; PV ${format(result.requiredPV)} kWp; battery ${format(result.batteryNominal)} kWh; coverage ${format(result.coverage, 1)}%; supplement ${format(supplement)} kWh/day`, `Beban ${format(result.dailyLoad)} kWh/hari; PV ${format(result.requiredPV)} kWp; baterai ${format(result.batteryNominal)} kWh; cakupan ${format(result.coverage, 1)}%; tambahan ${format(supplement)} kWh/hari`, `Carga ${format(result.dailyLoad)} kWh/dia; PV ${format(result.requiredPV)} kWp; bateria ${format(result.batteryNominal)} kWh; cobertura ${format(result.coverage, 1)}%; suplemento ${format(supplement)} kWh/dia`);
  };
  const download = (name, body, type) => {
    const link = document.createElement('a');
    link.href = URL.createObjectURL(new Blob([body], { type }));
    link.download = name;
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  };
  const csv = (rows) => rows.map((row) => row.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(',')).join('\n');

  const section = document.createElement('section');
  section.id = 'nelDeepWorkflow';
  section.className = 'content-section nel-tool-supporting-section';
  section.innerHTML = `<h2>${zh ? '深度场景与工程输出' : (document.documentElement.lang.startsWith('es')?'Escenarios y resultados de ingeniería':nelLoc('Deep scenarios & engineering outputs','Skenario mendalam dan keluaran rekayasa','Cenários aprofundados e saídas de engenharia'))}</h2><p>${zh ? '基于当前输入重新计算基线、增长和保守场景，并导出可追溯结果。' : (document.documentElement.lang.startsWith('es')?'Recalcule los escenarios base, de crecimiento y conservador con las entradas actuales y exporte resultados trazables.':nelLoc('Recalculate baseline, growth and conservative scenarios from the current inputs, then export traceable results.','Hitung ulang skenario dasar, pertumbuhan, dan konservatif dari masukan saat ini, lalu ekspor hasil yang dapat ditelusuri.','Recalcule os cenários de base, de crescimento e conservador com as entradas atuais e exporte resultados rastreáveis.'))}</p><p class="deep-source">${zh ? '网站地址' : (document.documentElement.lang.startsWith('es')?'Sitio web':nelLoc('Website','Situs','Site'))}：<a href="${website}">${website}</a></p><div class="deep-actions"><button type="button" data-action="compare">${zh ? '比较场景' : (document.documentElement.lang.startsWith('es')?'Comparar escenarios':nelLoc('Compare scenarios','Bandingkan skenario','Comparar cenários'))}</button><button type="button" data-action="print">${zh ? '打印工程报告' : (document.documentElement.lang.startsWith('es')?'Imprimir informe técnico':nelLoc('Print engineering report','Cetak laporan rekayasa','Imprimir relatório de engenharia'))}</button><button type="button" data-action="report">${zh ? '导出工程报告' : (document.documentElement.lang.startsWith('es')?'Exportar informe técnico':nelLoc('Export engineering report','Ekspor laporan rekayasa','Exportar relatório de engenharia'))}</button><button type="button" data-action="bom">${zh ? '导出 BOM' : (document.documentElement.lang.startsWith('es')?'Exportar BOM':nelLoc('Export BOM','Ekspor BOM','Exportar BOM'))}</button></div><p class="deep-feedback" role="status" aria-live="polite"></p><div class="table-wrap"><table><thead><tr><th>${zh ? '场景' : (document.documentElement.lang.startsWith('es')?'Escenario':nelLoc('Scenario','Skenario','Cenário'))}</th><th>${zh ? '输入摘要' : (document.documentElement.lang.startsWith('es')?'Resumen de entradas':nelLoc('Input summary','Ringkasan masukan','Resumo das entradas'))}</th><th>${zh ? '计算结论' : (document.documentElement.lang.startsWith('es')?'Conclusión calculada':nelLoc('Calculated conclusion','Kesimpulan perhitungan','Conclusão calculada'))}</th></tr></thead><tbody></tbody></table></div>`;
  const main = document.querySelector('main');
  if (document.querySelector('.below>.prose')) document.querySelector('.below>.prose').appendChild(section); else if (main?.parentNode) main.parentNode.insertBefore(section, main.nextSibling);
  else document.body.appendChild(section);

  const body = section.querySelector('tbody');
  const feedback = section.querySelector('.deep-feedback');
  const render = () => {
    body.innerHTML = scenarioSet().map(({ name, inputs, result, factor }) => {
      const inputSummary = ['telecomKW', 'transportKW', 'coolingKW', 'auxKW'].map((key) => `${key}=${escape(format(Number(inputs[key]), 4))}`).join(', ');
      return `<tr><td>${escape(name)}</td><td>${inputSummary}${factor === 1 ? '' : ` (${Math.round((factor - 1) * 100)}%)`}</td><td>${escape(summary(result))}</td></tr>`;
    }).join('');
  };
  section.querySelector('[data-action="compare"]').onclick = () => { render(); feedback.textContent = zh ? '场景比较已更新。' : (document.documentElement.lang.startsWith('es')?'Comparación actualizada.':nelLoc('Scenario comparison updated.','Perbandingan skenario diperbarui.','Comparação de cenários atualizada.')); };
  section.querySelector('[data-action="print"]').onclick = () => { window.print(); feedback.textContent = zh ? '已打开打印预览。' : (document.documentElement.lang.startsWith('es')?'Vista de impresión abierta.':nelLoc('Print preview opened.','Pratinjau cetak dibuka.','Pré-visualização de impressão aberta.')); };
  section.querySelector('[data-action="report"]').onclick = () => {
    const scenarios = scenarioSet();
    download('netengineerlab-telecom-solar-scenarios.json', JSON.stringify({ tool: document.title, website, locale: document.documentElement.lang || 'en', generatedAt: new Date().toISOString(), scenarios }, null, 2), 'application/json;charset=utf-8');
    feedback.textContent = zh ? '工程报告已开始下载。' : (document.documentElement.lang.startsWith('es')?'Descarga del informe iniciada.':nelLoc('Engineering report download started.','Unduhan laporan rekayasa dimulai.','Download do relatório de engenharia iniciado.'));
  };
  section.querySelector('[data-action="bom"]').onclick = () => {
    const rows = [[(document.documentElement.lang.startsWith('es')?'Escenario':nelLoc('Scenario','Skenario','Cenário')), 'Factor', 'Required PV (kWp)', 'Installed PV (kWp)', 'Modules', 'Strings', 'Battery (kWh)', 'Battery (Ah)', 'PV gap (kWp)', 'Battery gap (kWh)']];
    scenarioSet().forEach(({ name, factor, result }) => {
      rows.push([name, factor, result.ok ? result.requiredPV : '', result.ok ? result.installedPV : '', result.ok ? result.installedModules : '', result.ok ? result.strings : '', result.ok ? result.batteryNominal : '', result.ok ? result.batteryAh : '', result.ok ? result.pvGap : '', result.ok ? result.battGap : '']);
    });
    download('netengineerlab-telecom-solar-bom.csv', csv(rows), 'text/csv;charset=utf-8');
    feedback.textContent = zh ? 'BOM 已开始下载。' : (document.documentElement.lang.startsWith('es')?'Descarga de BOM iniciada.':nelLoc('BOM download started.','Unduhan BOM dimulai.','Download do BOM iniciado.'));
  };
  render();
})();

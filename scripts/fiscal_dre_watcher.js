const fs = require("fs");
const path = require("path");

async function main() {
  const docsJsonPath = path.join(__dirname, "..", "docs", "fiscal_params.json");
  const incomingDir = path.join(__dirname, "..", "fiscal_incoming");
  let current = fs.existsSync(docsJsonPath) ? JSON.parse(fs.readFileSync(docsJsonPath, "utf8")) : {};

  const csvFiles = fs.existsSync(incomingDir)
    ? fs.readdirSync(incomingDir).filter((f) => f.toLowerCase().endsWith(".csv"))
    : [];
  let updatedFromCsv = false;

  for (const file of csvFiles) {
    const raw = fs.readFileSync(path.join(incomingDir, file), "utf8");
    const year = file.match(/20\d{2}/)?.[0] || String(new Date().getFullYear());
    const tables = {};
    for (const rawLine of raw.split(/\r?\n/)) {
      const line = rawLine.trim();
      if (!line || line.toLowerCase().startsWith("tabela")) continue;
      const cols = line.includes(";") ? line.split(";") : line.split(",");
      if (cols.length < 4) continue;
      const tab = cols[0].trim().toUpperCase();
      const ate = parseFloat(cols[1].replace(",", ".").trim()) || 0;
      let taxa = parseFloat(cols[2].replace("%", "").replace(",", ".").trim()) || 0;
      if (taxa > 1) taxa = Number((taxa / 100).toFixed(4));
      const abater = parseFloat(cols[3].replace(",", ".").trim()) || 0;
      const dep = cols.length > 4 ? parseFloat(cols[4].replace(",", ".").trim()) || 0 : 0;
      if (!tab || ate <= 0) continue;
      if (!tables[tab]) tables[tab] = [];
      tables[tab].push({ ate, taxa, abater, dep });
    }
    let validTable = Object.keys(tables).length > 0;
    for (const [tabName, rows] of Object.entries(tables)) {
      let prevAte = 0;
      for (const r of rows) {
        if (r.ate <= prevAte || r.taxa < 0 || r.taxa > 0.60 || r.abater < 0 || r.dep < 0) {
          console.error(`CSV rejeitado (${file} - Tabela ${tabName}): linha inválida ou fora de ordem`, r);
          validTable = false;
          break;
        }
        prevAte = r.ate;
      }
    }
    if (validTable) {
      current.published_at = new Date().toISOString().slice(0, 10);
      current.source_diploma = `Tabela AT convertida (${file})`;
      current[year] = {
        meal_cash: current[year]?.meal_cash ?? 6.15,
        meal_card: current[year]?.meal_card ?? 10.46,
        tsu_employee: 0.11,
        tsu_employer: 0.2375,
        irs: tables,
      };
      updatedFromCsv = true;
      fs.unlinkSync(path.join(incomingDir, file));
    }
  }

  const dreAlerts = [];
  const kw = ["retenção na fonte", "irs", "subsídio de refeição", "salário mínimo", "segurança social", "saf-t", "orçamento do estado"];
  try {
    const res = await fetch("https://diariodarepublica.pt", {
      headers: { "User-Agent": "Mozilla/5.0 QuadroGovBot/1.0" },
    });
    if (res.ok) {
      const xml = await res.text();
      for (const m of xml.matchAll(/<item>([\s\S]*?)<\/item>/g)) {
        const block = m[1];
        const title = (block.match(/<title>(?:<!\[CDATA\[)?([\s\S]*?)(?:\]\]>)?<\/title>/)?.[1] || "").trim();
        const link = (block.match(/<link>([\s\S]*?)<\/link>/)?.[1] || "").trim();
        const pubDate = (block.match(/<pubDate>([\s\S]*?)<\/pubDate>/)?.[1] || "").trim();
        if (title && kw.some((k) => title.toLowerCase().includes(k))) {
          dreAlerts.push({ title, link, pubDate });
        }
      }
    }
  } catch (_) {}

  if (dreAlerts.length > 0) {
    current.latest_dre_alerts = dreAlerts.slice(0, 10);
    current.last_dre_check_utc = new Date().toISOString();
    fs.writeFileSync(
      path.join(__dirname, "..", "dre_alert_summary.md"),
      dreAlerts.map((a) => `- **[${a.pubDate}]** ${a.title} ([Abrir](${a.link}))`).join("\n")
    );
  }

  if (updatedFromCsv || dreAlerts.length > 0) {
    fs.writeFileSync(docsJsonPath, JSON.stringify(current, null, 2));
    console.log(`Atualizado: ${dreAlerts.length} alerta(s).`);
  } else {
    console.log("Verificacao concluida: sem alteracoes pendentes.");
  }
}

main();
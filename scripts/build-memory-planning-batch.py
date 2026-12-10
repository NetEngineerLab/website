#!/usr/bin/env python3
"""Write the five locale pages for VM, server, and cluster memory calculators."""
import html
import importlib.util
import json
import shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
spec = importlib.util.spec_from_file_location("memory_pages", ROOT / "scripts/build-memory-tool-pages.py")
mem = importlib.util.module_from_spec(spec)
spec.loader.exec_module(mem)

SITE = ROOT / "website" / "tools"
FLOWS = json.loads((ROOT / "src/registry/workflow-registry.json").read_text())
FLOW = next(item for item in FLOWS if item["id"] == "vm-server-cluster-memory")
ORDER = ["vm-memory-planner", "server-memory-planner", "memory-utilization-calculator"]
TOOLS = mem.TOOLS
LOCALES = mem.LOCALES
SHELL = mem.SHELL
e = mem.e
field = mem.field
num = mem.num
sel = mem.sel
card = mem.card
UNITS = mem.UNITS
CHANNELS = mem.CHANNELS

ADS = (
    '<meta name="google-adsense-account" content="ca-pub-9550555712788565">'
    '<script data-nel-ads-consent>window.dataLayer=window.dataLayer||[];window.gtag=window.gtag||function(){window.dataLayer.push(arguments)};'
    'window.gtag("consent","default",{analytics_storage:"denied",ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied",wait_for_update:500});</script>'
    '<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9550555712788565" crossorigin="anonymous"></script>'
)
FAQ_TITLE = {"en": "FAQ", "zh": "常见问题", "es": "Preguntas frecuentes", "id": "Tanya jawab", "ptBR": "Perguntas frequentes"}
ABOUT_TITLE = {"en": "What this calculator covers", "zh": "本计算器覆盖什么", "es": "Qué cubre esta calculadora", "id": "Cakupan kalkulator ini", "ptBR": "O que esta calculadora cobre"}
REF_TITLE = {"en": "Engineering references", "zh": "工程参考", "es": "Referencias de ingeniería", "id": "Referensi rekayasa", "ptBR": "Referências de engenharia"}
REF = {
    "en": '<p><a class="std-chip" href="https://www.iso.org/standard/31897.html" rel="noopener">ISO/IEC 80000-13 — binary prefixes</a></p><p>Content reviewed: 2026-12-10. Decimal GB, MB and TB are powers of 10. Binary GiB, MiB and TiB are powers of 2. Reserves are the numbers you enter. This page does not apply a vendor default.</p>',
    "zh": '<p><a class="std-chip" href="https://www.iso.org/standard/31897.html" rel="noopener">ISO/IEC 80000-13 — 二进制词头</a></p><p>内容复核：2026-12-10。十进制 GB、MB、TB 是 10 的幂。二进制 GiB、MiB、TiB 是 2 的幂。预留用你填入的数。本页不套用厂商默认值。</p>',
    "es": '<p><a class="std-chip" href="https://www.iso.org/standard/31897.html" rel="noopener">ISO/IEC 80000-13 — prefijos binarios</a></p><p>Contenido revisado: 2026-12-10. GB, MB y TB decimales son potencias de 10. GiB, MiB y TiB binarios son potencias de 2. Las reservas son los números que usted introduce. Esta página no aplica un valor predeterminado de un fabricante.</p>',
    "id": '<p><a class="std-chip" href="https://www.iso.org/standard/31897.html" rel="noopener">ISO/IEC 80000-13 — prefiks biner</a></p><p>Konten ditinjau: 2026-12-10. GB, MB, dan TB desimal adalah pangkat 10. GiB, MiB, dan TiB biner adalah pangkat 2. Cadangan adalah angka yang Anda isi. Halaman ini tidak memakai bawaan vendor.</p>',
    "ptBR": '<p><a class="std-chip" href="https://www.iso.org/standard/31897.html" rel="noopener">ISO/IEC 80000-13 — prefixos binários</a></p><p>Conteúdo revisado: 2026-12-10. GB, MB e TB decimais são potências de 10. GiB, MiB e TiB binários são potências de 2. As reservas são os números que você informa. Esta página não aplica um padrão de fabricante.</p>',
}


def L(en, zh, es, id_, pt):
    return {"en": en, "zh": zh, "es": es, "id": id_, "ptBR": pt}


def absolute_tool(slug, locale):
    folder = locale["folder"]
    return f"/tools/{slug}/" + (f"{folder}/" if folder else "")


def href_for(slug, locale):
    folder = locale["folder"]
    if folder:
        return f"../../{slug}/{folder}/"
    return f"../{slug}/"


def unit_select(selected="gb"):
    return lambda key: sel("capacityUnit", UNITS[key], selected)


def graph_html(slug, locale, key, shell):
    index = ORDER.index(slug)
    step = index + 1
    names = {item: TOOLS[item]["translations"][key]["name"] for item in ORDER}
    descs = {item: TOOLS[item]["translations"][key]["description"] for item in ORDER}
    flow = FLOW["translations"][key]
    prev = ORDER[index - 1] if index else None
    nxt = ORDER[index + 1] if index < len(ORDER) - 1 else None
    if prev:
        prev_card = f'<a class="nel-tool-graph-card" href="{absolute_tool(prev, locale)}"><span class="nel-tool-graph-label">{e(shell["prev"])}</span><strong>{e(names[prev])}</strong><span class="nel-tool-graph-description">{e(descs[prev])}</span></a>'
    else:
        prev_card = f'<div class="nel-tool-graph-card is-muted"><span class="nel-tool-graph-label">{e(shell["prev"])}</span><strong>{e(shell["startFlow"])}</strong></div>'
    if nxt:
        next_card = f'<a class="nel-tool-graph-card" href="{absolute_tool(nxt, locale)}"><span class="nel-tool-graph-label">{e(shell["next"])}</span><strong>{e(names[nxt])}</strong><span class="nel-tool-graph-description">{e(descs[nxt])}</span></a>'
    else:
        next_card = f'<div class="nel-tool-graph-card is-muted"><span class="nel-tool-graph-label">{e(shell["next"])}</span><strong>{e(shell["endFlow"])}</strong></div>'
    related = "".join(
        f'<a class="nel-tool-graph-card" href="{absolute_tool(item, locale)}"><strong>{e(TOOLS[item]["translations"][key]["name"])}</strong><span class="nel-tool-graph-description">{e(TOOLS[item]["translations"][key]["description"])}</span></a>'
        for item in TOOLS[slug]["relationships"]["related"]
    )
    width = round(step / 3 * 100)
    step_label = f'{shell["step"]} {step} {shell["of"]} 3'
    return f'''<!-- NEL_TOOL_GRAPH_START -->
<section class="content-section nel-tool-graph" id="nel-tool-graph" aria-labelledby="nel-tool-graph-title" data-tool-id="{slug}" data-primary-workflow="vm-server-cluster-memory">
<div class="section-heading"><div><p class="eyebrow">{e(shell["eyebrowFlow"])}</p><h2 id="nel-tool-graph-title">{e(shell["flowTitle"])}</h2></div></div>
<div class="nel-workflow-context"><div><span class="nel-workflow-kicker">{e(shell["position"])}</span><strong>{e(flow["name"])}</strong><p>{e(flow["description"])}</p></div><div class="nel-workflow-step"><strong>{e(step_label)}</strong><div class="nel-workflow-progress" role="progressbar" aria-valuemin="1" aria-valuemax="3" aria-valuenow="{step}" aria-valuetext="{e(step_label)}" aria-label="{e(step_label)}"><span style="width:{width}%"></span></div></div></div>
<div class="nel-tool-graph-nav">{prev_card}{next_card}</div>
<h3 class="nel-tool-graph-subtitle">{e(shell["related"])}</h3><div class="nel-tool-graph-related">{related}</div>
</section>
<!-- NEL_TOOL_GRAPH_END -->'''


def result_block(spec, key, ids, shell):
    articles = []
    for index, (mid, label) in enumerate(zip(ids, spec["metrics"][key])):
        cls = "metric hero" if index == 0 else "metric"
        articles.append(f'<article class="{cls}"><small>{e(label)}</small><strong id="{mid}">—</strong></article>')
    extra = ""
    if spec.get("nodeMetrics"):
        extra = '<div id="nodeMetrics"></div>'
    return (
        '<section class="result-panel card nel-tool-result readout" aria-live="polite">'
        f'<h2 class="ro-h">{e(shell["result"])}</h2>'
        '<p class="formula-line" id="formulaLine"></p>'
        f'<div class="metric-grid">{"".join(articles)}{extra}</div>'
        '<p class="status-line"><span class="status-badge" id="statusBadge">—</span></p>'
        '<div class="flag-list" id="flagList"></div></section>'
    )


def faq_html(pairs, key):
    blocks = "".join(f"<details><summary>{e(q)}</summary><p>{e(a)}</p></details>" for q, a in pairs)
    return f'<div class="blk faq" id="faq"><h2>{e(FAQ_TITLE[key])}</h2>{blocks}</div>'


def render_page(slug, spec, form_fn, ids, locale):
    key = locale["copy"]
    shell = SHELL[key]
    folder = locale["folder"]
    up_site = "../../../" if folder else "../../"
    up_tool = "../" if folder else ""
    home = f"{up_site}{folder}/" if folder else f"{up_site}"
    tools = f"../../{folder}/" if folder else "../"
    style = f"{up_tool}css/style.css"
    script = f"{up_tool}js/"
    manifest = f"{up_tool}manifest.webmanifest" if not folder else f"../manifest-{folder}.webmanifest"
    canonical = "https://netengineerlab.com" + absolute_tool(slug, locale)
    alternates = "".join(
        f'<link rel="alternate" hreflang="{item["hreflang"]}" href="https://netengineerlab.com{absolute_tool(slug, item)}">'
        for item in LOCALES
    )
    title = spec["title"][key]
    description = spec["description"][key]
    name = spec["h1"][key]
    tool_name = TOOLS[slug]["translations"][key]["name"]
    crumbs_tools = shell.get("toolsCrumb", shell["tools"])
    presets_html = "".join(
        f'<button type="button" data-preset="{e(pid)}">{e(label)}</button>' for pid, label in spec["presets"][key]
    )
    actions = (
        f'<p class="form-error" id="formError" role="status"></p><div class="input-actions">'
        f'<button class="btn btn-primary" id="calculate" type="button">{e(shell["calculate"])}</button>'
        f'<button class="btn btn-ghost" id="resetBtn" type="button">{e(shell["reset"])}</button></div>'
    )
    input_panel = (
        f'<section class="input-panel card nel-tool-input fb-panel"><h2 class="panel-h">{e(shell["inputs"])}</h2>'
        f'<div class="preset-row">{presets_html}</div>{form_fn(key)}{actions}</section>'
    )
    links = "".join(f'<li><a href="{href_for(target, locale)}">{e(label)}</a></li>' for target, label in spec["links"][key])
    hub = f'{e(shell["hub"])} <a href="{href_for("datacenter-power-calculators", locale)}">{e(shell["hubName"])}</a> {e(shell["hubTail"])}'
    faq_schema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
            {"@type": "Question", "name": question, "acceptedAnswer": {"@type": "Answer", "text": answer}}
            for question, answer in spec["faqs"][key]
        ],
    }
    webpage = {
        "@context": "https://schema.org", "@type": "WebPage", "name": title, "url": canonical,
        "description": description, "inLanguage": locale["html"],
        "isPartOf": {"@type": "WebSite", "name": "NetEngineerLab", "url": "https://netengineerlab.com/" + (f"{folder}/" if folder else "")},
    }
    breadcrumb = {
        "@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [
            {"@type": "ListItem", "position": 1, "name": shell["home"], "item": "https://netengineerlab.com/" + (f"{folder}/" if folder else "")},
            {"@type": "ListItem", "position": 2, "name": crumbs_tools, "item": "https://netengineerlab.com/tools/" + (f"{folder}/" if folder else "")},
            {"@type": "ListItem", "position": 3, "name": tool_name, "item": canonical},
        ],
    }
    app = {
        "@context": "https://schema.org", "@type": "WebApplication", "name": tool_name, "url": canonical,
        "description": description, "applicationCategory": "UtilitiesApplication",
        "applicationSubCategory": "Network Engineering Calculator", "operatingSystem": "Any",
        "inLanguage": locale["html"], "isAccessibleForFree": True,
        "offers": {"@type": "Offer", "price": "0", "priceCurrency": "USD"},
        "publisher": {"@type": "Organization", "name": "NetEngineerLab", "url": "https://netengineerlab.com/" + (f"{folder}/" if folder else "")},
    }

    def ld(obj, extra=""):
        return f'<script type="application/ld+json"{extra}>{json.dumps(obj, ensure_ascii=False, separators=(",", ":"))}</script>'

    return f'''<!DOCTYPE html>
<html lang="{locale["html"]}" dir="ltr" data-nel-locale="{locale["id"]}" data-nel-route="tools/{slug}/">
<head>
<meta charset="utf-8">{ADS}
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{e(title)}</title>
<meta name="description" content="{e(description)}">
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website">
<meta property="og:site_name" content="NetEngineerLab">
<meta property="og:title" content="{e(title)}">
<meta property="og:description" content="{e(description)}">
<meta property="og:url" content="{canonical}">
<meta property="og:image" content="https://netengineerlab.com/assets/images/og-netengineerlab.png">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="{e(title)}">
<meta name="twitter:description" content="{e(description)}">
<meta name="twitter:image" content="https://netengineerlab.com/assets/images/og-netengineerlab.png">
<meta name="theme-color" content="#176ff2">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="{mem.FONTS}" rel="stylesheet">
<link rel="stylesheet" href="/assets/css/fb-v3.css">
<link rel="stylesheet" href="/assets/css/fb-v3-prod.css">
<link rel="stylesheet" href="/assets/css/tool-workflow.css" data-nel-workflow-style>
<link rel="stylesheet" href="/assets/css/cookie-consent.css">
<link rel="stylesheet" href="/assets/css/mobile-branding.css">
<link rel="stylesheet" href="{style}">
<link rel="stylesheet" href="/assets/css/result-workspace.css">
{ld(webpage)}
{ld(breadcrumb)}
{ld(app)}
<script defer src="/assets/js/tool-v3-navigation.js"></script>
{ld(webpage, ' data-nel-schema="webpage"')}
<meta name="nel-framework" content="NetEngineerLab Config-Driven Multilingual V1.9.9-04-p0-p1-correctness-consent-offline">
<meta name="nel-locale" content="{locale["id"]}">
<meta name="nel-route" content="tools/{slug}/">
<meta name="nel-available-locales" content="en,zh,es,id,pt-BR">
<link rel="canonical" href="{canonical}">
{alternates}
<link rel="alternate" hreflang="x-default" href="https://netengineerlab.com/tools/{slug}/">
{ld(faq_schema, ' data-nel-schema="faq"')}
<link rel="stylesheet" href="{up_site}assets/css/locale-menu.css">
<link rel="stylesheet" href="{up_site}assets/css/design-tokens.css">
<link rel="stylesheet" href="{up_site}assets/css/tool-design-system.css">
<link rel="stylesheet" href="{up_site}assets/css/site-shell.css">
<script defer src="{up_site}data/locales.js"></script>
<script defer src="{up_site}data/site-config.js"></script>
<script defer src="{up_site}assets/js/analytics.js"></script>
<script defer src="{up_site}assets/js/adsense.js"></script>
<script defer src="{up_site}assets/js/site.js"></script>
<link rel="stylesheet" href="{up_site}assets/css/tool-layout.css">
<link rel="stylesheet" href="{up_site}assets/css/mobile-field-ops.css">
<link rel="manifest" href="{manifest}">
</head>
<body class="nel-tool-detail-page nel-tool-v3 has-mbar v3 mem-page" data-nel-offline-worker="1" data-nel-template="tool-detail-v1.3.1" data-nel-v3-migrated="1">
<!-- NEL_HEADER_START -->
<header class="site-header site-shell-header" data-nav-open="false">
  <div class="site-shell-header-inner">
    <a class="site-shell-brand brand" href="{home}">
      <img src="{up_site}assets/images/logo.svg" alt="" width="42" height="42">
      <span><strong>NetEngineerLab</strong><small>{e(shell["tagline"])}</small></span>
    </a>
    <button class="site-shell-menu-toggle" type="button" aria-controls="site-shell-nav" aria-expanded="false" aria-label="{e(shell["openNav"])}"><span aria-hidden="true"></span></button>
    <nav id="site-shell-nav" class="site-shell-nav nel-global-nav" aria-label="{e(shell["nav"])}">
      <a href="{home}">{e(shell["home"])}</a>
      <a href="{tools}" aria-current="page">{e(shell["tools"])}</a>
      <a href="{up_site}{folder + "/" if folder else ""}guides/">{e(shell["guides"])}</a>
      <a href="{up_site}{folder + "/" if folder else ""}topics/">{e(shell["topics"])}</a>
    </nav>
    <div class="site-shell-actions">
      {mem.language_menu(slug, locale, shell)}
      <div class="site-shell-context-action"><a href="#calculator">{e(shell["start"])}</a></div>
    </div>
  </div>
</header>
<!-- NEL_HEADER_END -->
<!-- NEL_TOOL_RETURN_START -->
<nav class="breadcrumbs tool-return-nav" aria-label="Breadcrumb">
  <a href="{home}">{e(shell["home"])}</a>
  <span aria-hidden="true">/</span>
  <a class="tool-return-link" href="{tools}">{e(crumbs_tools)}</a>
  <span aria-hidden="true">/</span>
  <span aria-current="page">{e(tool_name)}</span>
</nav>
<!-- NEL_TOOL_RETURN_END -->
<section class="hero nel-tool-hero" aria-hidden="true"><div class="hero-inner"><p class="eyebrow">{e(spec["eyebrow"][key])}</p><h1>{e(name)}</h1><p>{e(spec["lede"][key])}</p></div></section>
<main id="calculator" class="tool-shell nel-tool-main nel-tool-grid nel-tool-primary-grid mem-tool" data-nel-readout-rows=".result-box%2C.metric-card%20%3E%20div%2C.metric%2C.kv">
<div class="tool-head">
<nav class="crumbs" aria-label="Breadcrumb"><a href="{home}">{e(shell["home"])}</a> <span aria-hidden="true">/</span> <a class="tool-return-link" href="{tools}">{e(crumbs_tools)}</a> <span aria-hidden="true">/</span> <span aria-current="page">{e(tool_name)}</span></nav>
<p aria-level="1" class="tool-page-label" role="heading">{e(name)}</p>
<p class="tool-lede">{e(spec["lede"][key])}</p>
</div>
<div class="workspace">
{input_panel}
{result_block(spec, key, ids, shell)}
</div>
<div class="below">
<nav class="toc" aria-label="{e(shell["toc"])}"><h4>{e(shell["toc"])}</h4><a href="#about-scope">{e(ABOUT_TITLE[key])}</a><a href="#methodology">{e(spec["methodTitle"][key])}</a><a href="#faq">{e(FAQ_TITLE[key])}</a><a href="#references">{e(REF_TITLE[key])}</a><a href="#nel-tool-graph">{e(shell["flowTitle"])}</a></nav>
<div class="prose">
<details class="fb-fold blk" id="about-scope"><summary class="fb-fold-sum"><span class="fb-fold-title">{e(ABOUT_TITLE[key])}</span></summary><div class="fb-fold-body">{spec["about"][key]}</div></details>
<details class="fb-fold blk" id="methodology"><summary class="fb-fold-sum"><span class="fb-fold-title">{e(spec["methodTitle"][key])}</span></summary><div class="fb-fold-body">{spec["method"][key]}</div></details>
{faq_html(spec["faqs"][key], key)}
<section class="blk" id="references"><h2>{e(REF_TITLE[key])}</h2>{REF[key]}</section>
<nav class="nel-content-associations" aria-label="{e(shell["assoc"])}"><h2>{e(shell["assoc"])}</h2><ul>{links}</ul></nav>
<p class="hub-return">{hub}</p>
{graph_html(slug, locale, key, shell)}
</div>
</div>
</main>
<!-- NEL_FOOTER_START -->
<footer class="site-shell-footer">
  <div class="site-shell-footer-inner">
    <div class="site-shell-footer-brand"><strong>NetEngineerLab</strong><p>{e(shell["footer"])}</p></div>
    <nav class="site-shell-footer-links" aria-label="{e(shell["footerNav"])}">
      <a href="{up_site}{folder + "/" if folder else ""}about/">{e(shell["about"])}</a><a href="{up_site}{folder + "/" if folder else ""}contact/">{e(shell["contact"])}</a><a href="{up_site}{folder + "/" if folder else ""}privacy/">{e(shell["privacy"])}</a><a href="{up_site}{folder + "/" if folder else ""}terms/">{e(shell["terms"])}</a>
    </nav>
    <p class="site-shell-copyright">© 2026 NetEngineerLab.com</p>
  </div>
</footer>
<!-- NEL_FOOTER_END -->
<script src="{script}engine.js"></script>
<script src="{script}app.js"></script>
<script src="{script}pwa.js"></script>
<script src="/assets/js/cookie-consent.js"></script>
<script defer src="/assets/js/tool-shell-v1.9.9-04.js"></script>
<script defer src="/assets/js/result-workspace.js"></script>
</body>
</html>
'''


def vm_form(key):
    labels = VM["labels"][key]
    groups = VM["groups"][key]
    return "".join([
        card(groups[0], "".join([
            field("physical", labels[0], num("physical", "256", 'min="0.01" max="1000000" step="0.01" inputmode="decimal"')),
            field("capacityUnit", labels[1], sel("capacityUnit", UNITS[key], "gb"), True),
            field("systemReserve", labels[2], num("systemReserve", "8", 'min="0" max="1000000" step="0.01" inputmode="decimal"')),
            field("workloadReserve", labels[3], num("workloadReserve", "16", 'min="0" max="1000000" step="0.01" inputmode="decimal"')),
        ])),
        card(groups[1], "".join([
            field("vmCount", labels[4], num("vmCount", "20", 'min="0" max="10000" step="1" inputmode="numeric"')),
            field("vmMemory", labels[5], num("vmMemory", "16", 'min="0.01" max="1000000" step="0.01" inputmode="decimal"')),
        ])),
    ])


def server_form(key):
    labels = SERVER["labels"][key]
    groups = SERVER["groups"][key]
    return "".join([
        card(groups[0], "".join([
            field("slotCount", labels[0], num("slotCount", "16", 'min="1" max="64" step="1" inputmode="numeric"')),
            field("moduleCount", labels[1], num("moduleCount", "12", 'min="0" max="64" step="1" inputmode="numeric"')),
            field("moduleCapacity", labels[2], num("moduleCapacity", "32", 'min="0.01" max="4096" step="0.01" inputmode="decimal"')),
            field("capacityUnit", labels[3], sel("capacityUnit", UNITS[key], "gb"), True),
        ])),
        card(groups[1], "".join([
            field("channels", labels[4], sel("channels", CHANNELS, "8")),
            field("systemReserve", labels[5], num("systemReserve", "16", 'min="0" max="1000000" step="0.01" inputmode="decimal"')),
            field("workloadReserve", labels[6], num("workloadReserve", "32", 'min="0" max="1000000" step="0.01" inputmode="decimal"')),
        ])),
    ])


def util_form(key):
    labels = UTIL["labels"][key]
    groups = UTIL["groups"][key]
    defaults = [
        ("Node 1", "256", "180"),
        ("Node 2", "512", "400"),
        ("Node 3", "128", "96"),
        ("", "", ""),
        ("", "", ""),
        ("", "", ""),
    ]
    rows = []
    for index, (name, total, used) in enumerate(defaults, start=1):
        rows.append("".join([
            field(f"node{index}Name", f"{labels[1]} {index}", f'<input id="node{index}Name" type="text" maxlength="40" value="{html.escape(name, quote=True)}">', True),
            field(f"node{index}Total", labels[2], num(f"node{index}Total", total, 'min="0" max="1000000" step="0.01" inputmode="decimal"')),
            field(f"node{index}Used", labels[3], num(f"node{index}Used", used, 'min="0" max="1000000" step="0.01" inputmode="decimal"')),
        ]))
    return "".join([
        card(groups[0], field("capacityUnit", labels[0], sel("capacityUnit", UNITS[key], "gb"), True)),
        card(groups[1], "".join(rows)),
    ])


VM = {
    "title": L(
        "VM Memory Planner | Overcommit Ratio and Density",
        "虚拟机内存规划 | 超分比与密度",
        "Planificador de memoria de VM | Sobreasignación y densidad",
        "Perencana memori VM | Rasio overcommit dan kepadatan",
        "Planejador de memória de VM | Overcommit e densidade",
    ),
    "description": L(
        "Plan VM memory from physical capacity and the reserves you enter. Read usable memory, allocated memory, the overcommit ratio against physical memory, and how many VMs fit without overcommit.",
        "用物理内存和你填写的预留规划虚拟机内存。查看可用内存、已分配内存、相对物理内存的超分比，以及不超分时能放进多少台。",
        "Planifique la memoria de VM a partir de la capacidad física y las reservas que introduzca. Lea la usable, la asignada, la relación de sobreasignación frente a la física y cuántas VM caben sin sobreasignación.",
        "Rencanakan memori VM dari kapasitas fisik dan cadangan yang Anda isi. Baca memori yang dapat dipakai, memori teralokasi, rasio overcommit terhadap memori fisik, dan berapa VM yang muat tanpa overcommit.",
        "Planeje a memória de VM a partir da capacidade física e das reservas que você informa. Leia a utilizável, a alocada, a razão de overcommit contra a memória física e quantas VMs cabem sem overcommit.",
    ),
    "eyebrow": L("MEMORY", "内存", "MEMORIA", "MEMORI", "MEMÓRIA"),
    "h1": L("VM Memory Planner", "虚拟机内存规划", "Planificador de memoria de VM", "Perencana memori VM", "Planejador de memória de VM"),
    "lede": L(
        "Enter physical memory and both reserves, then see whether the VM allocation fits without overcommit. The overcommit ratio divides allocated VM memory by physical memory.",
        "填入物理内存和两项预留，再看虚拟机分配在不超分时是否放得下。超分比用已分配的虚拟机内存除以物理内存。",
        "Introduzca la memoria física y las dos reservas, y vea si la asignación de VM cabe sin sobreasignación. La relación divide la memoria asignada entre la memoria física.",
        "Isi memori fisik dan kedua cadangan, lalu lihat apakah alokasi VM muat tanpa overcommit. Rasio membagi memori VM yang dialokasikan dengan memori fisik.",
        "Informe a memória física e as duas reservas e veja se a alocação de VM cabe sem overcommit. A razão divide a memória alocada pela memória física.",
    ),
    "presets": L(
        [("overcommit", "20 VMs on 256 GB"), ("fits", "12 VMs that fit")],
        [("overcommit", "256 GB 上的 20 台虚拟机"), ("fits", "放得下的 12 台")],
        [("overcommit", "20 VM en 256 GB"), ("fits", "12 VM que caben")],
        [("overcommit", "20 VM pada 256 GB"), ("fits", "12 VM yang muat")],
        [("overcommit", "20 VMs em 256 GB"), ("fits", "12 VMs que cabem")],
    ),
    "groups": L(
        ["Physical memory and reserves", "Virtual machines"],
        ["物理内存和预留", "虚拟机"],
        ["Memoria física y reservas", "Máquinas virtuales"],
        ["Memori fisik dan cadangan", "Mesin virtual"],
        ["Memória física e reservas", "Máquinas virtuais"],
    ),
    "labels": L(
        ["Physical memory", "Capacity unit", "System reserve", "Workload or hypervisor reserve", "VM count", "Memory per VM"],
        ["物理内存", "容量单位", "系统预留", "业务或虚拟化预留", "虚拟机数量", "每台虚拟机内存"],
        ["Memoria física", "Unidad de capacidad", "Reserva del sistema", "Reserva de carga o hipervisor", "Número de VM", "Memoria por VM"],
        ["Memori fisik", "Satuan kapasitas", "Cadangan sistem", "Cadangan beban atau hypervisor", "Jumlah VM", "Memori per VM"],
        ["Memória física", "Unidade de capacidade", "Reserva do sistema", "Reserva de carga ou hipervisor", "Quantidade de VMs", "Memória por VM"],
    ),
    "metrics": L(
        ["Overcommit ratio · allocated / physical", "Usable after reserves", "Allocated VM memory", "Density without overcommit", "Fit without overcommit"],
        ["超分比 · 已分配 / 物理内存", "扣除预留后的可用", "已分配的虚拟机内存", "不超分时的密度", "不超分是否放得下"],
        ["Relación · asignada / física", "Usable tras las reservas", "Memoria de VM asignada", "Densidad sin sobreasignación", "Cabe sin sobreasignación"],
        ["Rasio · teralokasi / fisik", "Dapat dipakai setelah cadangan", "Memori VM teralokasi", "Kepadatan tanpa overcommit", "Muat tanpa overcommit"],
        ["Razão · alocada / física", "Utilizável após as reservas", "Memória de VM alocada", "Densidade sem overcommit", "Cabe sem overcommit"],
    ),
    "about": L(
        "<p>This page plans virtual-machine memory with overcommit and density. Usable memory is physical memory minus the system reserve and the workload or hypervisor reserve. Both reserves are numbers you type. The page does not invent a hypervisor overhead.</p><p>Allocated VM memory is the VM count times memory per VM. The overcommit ratio divides that allocation by physical memory, not by usable memory. A ratio above 1 means more memory is promised to VMs than the physical memory. That is a risk. It is not automatically a failure. Density is how many VMs of the entered size fit in usable memory without overcommit.</p><p>The RAM Capacity Calculator multiplies modules by capacity and compares a simple VM demand with usable RAM. It does not model overcommit. This page does not count DIMMs, and it does not read Kubernetes requests.</p>",
        "<p>本页用超分和密度规划虚拟机内存。可用内存是物理内存减去系统预留，再减去业务或虚拟化预留。两项预留都是你填入的数。本页不编造虚拟化开销。</p><p>已分配的虚拟机内存是数量乘以每台内存。超分比用这份分配除以物理内存，不除以可用内存。比值大于 1 表示承诺给虚拟机的内存多于物理内存。这是风险，不是自动判定失败。密度是这种容量的虚拟机在不超分时，可用内存里能放进多少台。</p><p>内存容量计算器是条数乘以单条容量，再把简单的虚拟机需求和可用内存比较。它不做超分。本页不数内存条，也不读取 Kubernetes 请求。</p>",
        "<p>Esta página planifica la memoria de las máquinas virtuales con sobreasignación y densidad. La usable es la memoria física menos la reserva del sistema y la reserva de carga o del hipervisor. Las dos reservas son números que usted escribe. La página no inventa una sobrecarga del hipervisor.</p><p>La memoria asignada es el número de VM por la memoria de cada una. La relación de sobreasignación divide esa asignación entre la memoria física, no entre la usable. Una relación mayor que 1 significa que se promete a las VM más memoria que la física. Es un riesgo. No es un fallo automático. La densidad es cuántas VM de ese tamaño caben en la usable sin sobreasignación.</p><p>La calculadora de capacidad de RAM multiplica módulos por capacidad y compara una demanda simple de VM con la RAM usable. No modela la sobreasignación. Esta página no cuenta DIMM ni lee solicitudes de Kubernetes.</p>",
        "<p>Halaman ini merencanakan memori mesin virtual dengan overcommit dan kepadatan. Memori yang dapat dipakai adalah memori fisik dikurangi cadangan sistem dan cadangan beban atau hypervisor. Kedua cadangan adalah angka yang Anda ketik. Halaman ini tidak mengarang overhead hypervisor.</p><p>Memori VM yang dialokasikan adalah jumlah VM kali memori per VM. Rasio overcommit membagi alokasi itu dengan memori fisik, bukan dengan memori yang dapat dipakai. Rasio di atas 1 berarti memori yang dijanjikan ke VM lebih besar daripada memori fisik. Itu risiko. Itu bukan kegagalan otomatis. Kepadatan adalah berapa VM ukuran itu yang muat di memori yang dapat dipakai tanpa overcommit.</p><p>Kalkulator kapasitas RAM mengalikan modul dengan kapasitas dan membandingkan kebutuhan VM sederhana dengan RAM yang dapat dipakai. Kalkulator itu tidak memodelkan overcommit. Halaman ini tidak menghitung DIMM dan tidak membaca request Kubernetes.</p>",
        "<p>Esta página planeja a memória das máquinas virtuais com overcommit e densidade. A utilizável é a memória física menos a reserva do sistema e a reserva de carga ou do hipervisor. As duas reservas são números que você digita. A página não inventa uma sobrecarga de hipervisor.</p><p>A memória alocada é a quantidade de VMs vezes a memória de cada uma. A razão de overcommit divide essa alocação pela memória física, não pela utilizável. Uma razão acima de 1 significa que se promete às VMs mais memória do que a física. Isso é um risco. Não é uma falha automática. A densidade é quantas VMs desse tamanho cabem na utilizável sem overcommit.</p><p>A calculadora de capacidade de RAM multiplica módulos pela capacidade e compara uma demanda simples de VM com a RAM utilizável. Ela não modela overcommit. Esta página não conta DIMMs e não lê requests de Kubernetes.</p>",
    ),
    "methodTitle": L("Overcommit and density method", "超分与密度算法", "Método de sobreasignación y densidad", "Metode overcommit dan kepadatan", "Método de overcommit e densidade"),
    "method": L(
        '<p>Every capacity uses the unit you select. A result that is a capacity prints decimal GB and binary GiB for the same byte count.</p><div class="eq">usable = physical − system reserve − workload reserve<br>allocated = VM count × memory per VM<br>overcommit ratio = allocated / physical memory<br>density = floor(usable / memory per VM)<br>fits without overcommit when allocated ≤ usable</div><p>The denominator of the overcommit ratio is physical memory. Usable memory is a separate result. A ratio above 1 is reported as a risk, together with whether the allocation fits in usable memory.</p>',
        '<p>所有容量都用你选的单位。容量结果对同一个字节数同时给出十进制 GB 和二进制 GiB。</p><div class="eq">可用 = 物理内存 − 系统预留 − 业务或虚拟化预留<br>已分配 = 虚拟机数量 × 每台内存<br>超分比 = 已分配 / 物理内存<br>密度 = floor(可用 / 每台内存)<br>已分配 ≤ 可用时，不超分放得下</div><p>超分比的分母是物理内存。可用内存是另一个结果。比值大于 1 时记为风险，并同时说明这份分配在可用内存里是否放得下。</p>',
        '<p>Toda capacidad usa la unidad elegida. Un resultado de capacidad imprime GB decimales y GiB binarios para el mismo número de bytes.</p><div class="eq">usable = física − reserva del sistema − reserva de carga<br>asignada = número de VM × memoria por VM<br>relación de sobreasignación = asignada / memoria física<br>densidad = floor(usable / memoria por VM)<br>cabe sin sobreasignación cuando asignada ≤ usable</div><p>El denominador de la relación es la memoria física. La usable es otro resultado. Una relación mayor que 1 se informa como riesgo, junto con si la asignación cabe en la usable.</p>',
        '<p>Semua kapasitas memakai satuan yang dipilih. Hasil kapasitas mencetak GB desimal dan GiB biner untuk jumlah byte yang sama.</p><div class="eq">dapat dipakai = fisik − cadangan sistem − cadangan beban<br>teralokasi = jumlah VM × memori per VM<br>rasio overcommit = teralokasi / memori fisik<br>kepadatan = floor(dapat dipakai / memori per VM)<br>muat tanpa overcommit bila teralokasi ≤ dapat dipakai</div><p>Penyebut rasio overcommit adalah memori fisik. Memori yang dapat dipakai adalah hasil terpisah. Rasio di atas 1 dilaporkan sebagai risiko, bersama dengan apakah alokasi muat di memori yang dapat dipakai.</p>',
        '<p>Toda capacidade usa a unidade escolhida. Um resultado de capacidade imprime GB decimais e GiB binários para a mesma quantidade de bytes.</p><div class="eq">utilizável = física − reserva do sistema − reserva de carga<br>alocada = quantidade de VMs × memória por VM<br>razão de overcommit = alocada / memória física<br>densidade = floor(utilizável / memória por VM)<br>cabe sem overcommit quando alocada ≤ utilizável</div><p>O denominador da razão é a memória física. A utilizável é outro resultado. Uma razão acima de 1 é informada como risco, junto com o fato de a alocação caber ou não na utilizável.</p>',
    ),
    "faqs": L(
        [
            ("Which number is the denominator of the overcommit ratio?", "Physical memory. Allocated VM memory divided by usable memory is not the ratio on this page."),
            ("Does a ratio above 1 mean the plan failed?", "No. It means more memory is promised to VMs than the physical memory. Treat that as a risk. The fit line separately says whether the allocation is within usable memory."),
            ("Where do the reserves come from?", "You enter them. Use 0 for a reserve you are not keeping. The page has no hypervisor or guest default."),
            ("How is density different from the VM count?", "Density is how many VMs of the entered size fit in usable memory without overcommit. The VM count is the allocation you are planning."),
        ],
        [
            ("超分比的分母是哪一个数？", "物理内存。本页的超分比不是已分配内存除以可用内存。"),
            ("比值大于 1 是不是规划失败？", "不是。它表示承诺给虚拟机的内存多于物理内存。把这当成风险。另一行单独说明这份分配是否落在可用内存以内。"),
            ("预留从哪里来？", "由你填写。不保留的预留填 0。本页没有虚拟化层或客户机的默认值。"),
            ("密度和虚拟机数量有什么不同？", "密度是这种容量的虚拟机在不超分时，可用内存里能放进多少台。虚拟机数量是你正在规划的分配。"),
        ],
        [
            ("¿Cuál es el denominador de la relación de sobreasignación?", "La memoria física. La asignada dividida por la usable no es la relación de esta página."),
            ("¿Una relación mayor que 1 significa que el plan falló?", "No. Significa que se promete a las VM más memoria que la física. Trátelo como un riesgo. La línea de ajuste dice por separado si la asignación cabe en la usable."),
            ("¿De dónde salen las reservas?", "Usted las introduce. Use 0 para una reserva que no va a dejar. La página no tiene un valor predeterminado de hipervisor o de invitado."),
            ("¿En qué se diferencia la densidad del número de VM?", "La densidad es cuántas VM de ese tamaño caben en la usable sin sobreasignación. El número de VM es la asignación que está planificando."),
        ],
        [
            ("Penyebut rasio overcommit adalah angka yang mana?", "Memori fisik. Memori teralokasi dibagi memori yang dapat dipakai bukan rasio di halaman ini."),
            ("Apakah rasio di atas 1 berarti rencana gagal?", "Tidak. Itu berarti memori yang dijanjikan ke VM lebih besar daripada memori fisik. Anggap itu risiko. Baris kecocokan secara terpisah menyatakan apakah alokasi masih di dalam memori yang dapat dipakai."),
            ("Cadangan berasal dari mana?", "Anda yang mengisi. Gunakan 0 untuk cadangan yang tidak disisihkan. Halaman ini tidak punya bawaan hypervisor atau guest."),
            ("Apa beda kepadatan dan jumlah VM?", "Kepadatan adalah berapa VM ukuran itu yang muat di memori yang dapat dipakai tanpa overcommit. Jumlah VM adalah alokasi yang sedang direncanakan."),
        ],
        [
            ("Qual número é o denominador da razão de overcommit?", "A memória física. A alocada dividida pela utilizável não é a razão desta página."),
            ("Uma razão acima de 1 significa que o plano falhou?", "Não. Significa que se promete às VMs mais memória do que a física. Trate isso como um risco. A linha de encaixe diz separadamente se a alocação cabe na utilizável."),
            ("De onde vêm as reservas?", "Você as informa. Use 0 para uma reserva que não será mantida. A página não tem um padrão de hipervisor ou de convidado."),
            ("Em que a densidade difere da quantidade de VMs?", "A densidade é quantas VMs desse tamanho cabem na utilizável sem overcommit. A quantidade de VMs é a alocação que está sendo planejada."),
        ],
    ),
    "links": L(
        [
            ("server-memory-planner", "Plan the DIMM population that supplies this physical memory."),
            ("memory-utilization-calculator", "Read cluster utilization of memory that is already in use."),
            ("ram-capacity-calculator", "Size modules and a simple VM demand. That page does not model overcommit."),
        ],
        [
            ("server-memory-planner", "规划提供这份物理内存的内存条插法。"),
            ("memory-utilization-calculator", "查看已经在用的内存的集群利用率。"),
            ("ram-capacity-calculator", "计算内存条和简单的虚拟机需求。那一页不做超分。"),
        ],
        [
            ("server-memory-planner", "Planifique la población DIMM que aporta esta memoria física."),
            ("memory-utilization-calculator", "Lea la utilización del clúster de la memoria que ya está en uso."),
            ("ram-capacity-calculator", "Dimensione módulos y una demanda simple de VM. Esa página no modela la sobreasignación."),
        ],
        [
            ("server-memory-planner", "Rencanakan populasi DIMM yang menyediakan memori fisik ini."),
            ("memory-utilization-calculator", "Baca utilisasi klaster dari memori yang sudah terpakai."),
            ("ram-capacity-calculator", "Ukur modul dan kebutuhan VM sederhana. Halaman itu tidak memodelkan overcommit."),
        ],
        [
            ("server-memory-planner", "Planeje a população de DIMM que fornece esta memória física."),
            ("memory-utilization-calculator", "Leia a utilização do cluster da memória que já está em uso."),
            ("ram-capacity-calculator", "Dimensione os módulos e uma demanda simples de VM. Essa página não modela overcommit."),
        ],
    ),
}

SERVER = {
    "title": L(
        "Server Memory Planner | DIMM Population and Reserves",
        "服务器内存规划 | 内存条插法与预留",
        "Planificador de memoria de servidor | DIMM y reservas",
        "Perencana memori server | Populasi DIMM dan cadangan",
        "Planejador de memória de servidor | DIMM e reservas",
    ),
    "description": L(
        "Plan one server's DIMM population from slots, installed modules, channels and the reserves you enter. Read installed capacity, the full-slot ceiling, free slots and usable memory. No ECC overhead is subtracted.",
        "用插槽、已装内存条、通道和你填写的预留，规划一台服务器的内存插法。查看已装容量、插满上限、空闲插槽和可用内存。不扣 ECC 开销。",
        "Planifique la población DIMM de un servidor a partir de ranuras, módulos, canales y las reservas que introduzca. Lea la instalada, el techo con ranuras llenas, las libres y la usable. No se resta sobrecarga ECC.",
        "Rencanakan populasi DIMM satu server dari slot, modul terpasang, kanal, dan cadangan yang Anda isi. Baca kapasitas terpasang, batas slot penuh, slot kosong, dan memori yang dapat dipakai. Overhead ECC tidak dikurangi.",
        "Planeje a população de DIMM de um servidor a partir de soquetes, módulos, canais e das reservas que você informa. Leia a instalada, o teto com soquetes cheios, os livres e a utilizável. Nenhuma sobrecarga de ECC é subtraída.",
    ),
    "eyebrow": L("MEMORY", "内存", "MEMORIA", "MEMORI", "MEMÓRIA"),
    "h1": L("Server Memory Planner", "服务器内存规划", "Planificador de memoria de servidor", "Perencana memori server", "Planejador de memória de servidor"),
    "lede": L(
        "Size one server's memory population and the two reserves you keep. The full-slot ceiling uses the same module size in every slot.",
        "计算一台服务器的内存插法和你保留的两项预留。插满上限按每个插槽都用同一单条容量。",
        "Dimensione la población de memoria de un servidor y las dos reservas que deja. El techo con ranuras llenas usa el mismo tamaño de módulo en cada ranura.",
        "Ukur populasi memori satu server dan dua cadangan yang disisihkan. Batas slot penuh memakai ukuran modul yang sama di setiap slot.",
        "Dimensione a população de memória de um servidor e as duas reservas que você mantém. O teto com soquetes cheios usa o mesmo tamanho de módulo em cada soquete.",
    ),
    "presets": L(
        [("partial", "12 of 16 slots"), ("balanced", "Full 8-channel population")],
        [("partial", "16 插槽里的 12 条"), ("balanced", "8 通道插满")],
        [("partial", "12 de 16 ranuras"), ("balanced", "Población completa de 8 canales")],
        [("partial", "12 dari 16 slot"), ("balanced", "Populasi penuh 8 kanal")],
        [("partial", "12 de 16 soquetes"), ("balanced", "População cheia de 8 canais")],
    ),
    "groups": L(
        ["Slots and modules", "Channels and reserves"],
        ["插槽和内存条", "通道和预留"],
        ["Ranuras y módulos", "Canales y reservas"],
        ["Slot dan modul", "Kanal dan cadangan"],
        ["Soquetes e módulos", "Canais e reservas"],
    ),
    "labels": L(
        ["DIMM slots", "Installed modules", "Capacity per module", "Capacity unit", "Memory channels", "System reserve", "Business or workload reserve"],
        ["DIMM 插槽数", "已装内存条", "单条容量", "容量单位", "内存通道", "系统预留", "业务预留"],
        ["Ranuras DIMM", "Módulos instalados", "Capacidad por módulo", "Unidad de capacidad", "Canales de memoria", "Reserva del sistema", "Reserva de negocio o de carga"],
        ["Slot DIMM", "Modul terpasang", "Kapasitas per modul", "Satuan kapasitas", "Kanal memori", "Cadangan sistem", "Cadangan bisnis atau beban"],
        ["Soquetes DIMM", "Módulos instalados", "Capacidade por módulo", "Unidade de capacidade", "Canais de memória", "Reserva do sistema", "Reserva de negócio ou de carga"],
    ),
    "metrics": L(
        ["Installed capacity", "Full-slot maximum", "Free slots", "Usable after reserves", "Modules per channel"],
        ["已装容量", "插满上限", "空闲插槽", "扣除预留后的可用", "每通道内存条"],
        ["Capacidad instalada", "Máximo con ranuras llenas", "Ranuras libres", "Usable tras las reservas", "Módulos por canal"],
        ["Kapasitas terpasang", "Maksimum slot penuh", "Slot kosong", "Dapat dipakai setelah cadangan", "Modul per kanal"],
        ["Capacidade instalada", "Máximo com soquetes cheios", "Soquetes livres", "Utilizável após as reservas", "Módulos por canal"],
    ),
    "about": L(
        "<p>This page plans the memory population of one server. Installed capacity is the module count times the capacity printed on the module. The full-slot maximum fills every DIMM slot with that same module size. Free slots are the slot count minus the installed module count.</p><p>Usable memory subtracts the system reserve and the business or workload reserve you enter. The labeled capacity is not reduced by an ECC overhead. A warning appears when the installed count does not divide by the channel count, or when it is higher than the slot count. The warning does not change the byte total.</p><p>This is not a server bill of materials. CPU sockets, disks, RAID and power stay off this page. The RAM Capacity Calculator also sizes modules, and it adds board maximum, used capacity, a fleet sum and a simple VM demand. The Server Hardware Planner adds those other parts. Use this page when the question is the DIMM population and the two reserves.</p>",
        "<p>本页规划一台服务器的内存插法。已装容量是条数乘以内存条上标注的容量。插满上限是每个 DIMM 插槽都用这一条的容量。空闲插槽是插槽数减去已装条数。</p><p>可用内存再减去你填入的系统预留和业务预留。不从标称容量里扣 ECC 开销。已装条数不能被通道数整除，或者高于插槽数时，会出现提示。提示不改变字节数。</p><p>这不是一份服务器物料清单。CPU 插槽、硬盘、RAID 和电力都不在本页。内存容量计算器也算内存条，另外还有主板上限、已用容量、多服务器合计和简单的虚拟机需求。服务器硬件规划把那些部分放在一起。问题只是内存条插法和两项预留时，用本页。</p>",
        "<p>Esta página planifica la población de memoria de un servidor. La capacidad instalada es el número de módulos por la capacidad impresa en el módulo. El máximo con ranuras llenas ocupa cada ranura DIMM con ese mismo tamaño. Las ranuras libres son el número de ranuras menos los módulos instalados.</p><p>La usable resta la reserva del sistema y la reserva de negocio o de carga que usted introduce. La capacidad rotulada no se reduce por una sobrecarga ECC. Aparece un aviso cuando el número instalado no se divide entre los canales, o cuando supera las ranuras. El aviso no cambia el total de bytes.</p><p>No es una lista de materiales del servidor. Los zócalos de CPU, los discos, el RAID y la potencia quedan fuera. La calculadora de capacidad de RAM también dimensiona módulos y añade el máximo de la placa, la usada, una suma de flota y una demanda simple de VM. El planificador de hardware de servidor reúne esas otras partes. Use esta página cuando la pregunta sea la población DIMM y las dos reservas.</p>",
        "<p>Halaman ini merencanakan populasi memori satu server. Kapasitas terpasang adalah jumlah modul kali kapasitas yang tercetak pada modul. Maksimum slot penuh mengisi setiap slot DIMM dengan ukuran modul yang sama. Slot kosong adalah jumlah slot dikurangi modul terpasang.</p><p>Memori yang dapat dipakai mengurangi cadangan sistem dan cadangan bisnis atau beban yang Anda isi. Kapasitas pada label tidak dikurangi overhead ECC. Peringatan muncul ketika jumlah terpasang tidak habis dibagi kanal, atau ketika jumlah itu lebih tinggi daripada jumlah slot. Peringatan itu tidak mengubah jumlah byte.</p><p>Ini bukan daftar bahan satu server. Soket CPU, disk, RAID, dan daya tidak ada di halaman ini. Kalkulator kapasitas RAM juga mengukur modul, lalu menambahkan batas papan, kapasitas terpakai, jumlah armada, dan kebutuhan VM sederhana. Perencana perangkat keras server menggabungkan bagian-bagian itu. Gunakan halaman ini ketika pertanyaannya adalah populasi DIMM dan dua cadangan.</p>",
        "<p>Esta página planeja a população de memória de um servidor. A capacidade instalada é a quantidade de módulos vezes a capacidade impressa no módulo. O máximo com soquetes cheios preenche cada soquete DIMM com esse mesmo tamanho. Os soquetes livres são a quantidade de soquetes menos os módulos instalados.</p><p>A utilizável subtrai a reserva do sistema e a reserva de negócio ou de carga que você informa. A capacidade do rótulo não é reduzida por uma sobrecarga de ECC. Um aviso aparece quando a quantidade instalada não se divide pelos canais, ou quando passa dos soquetes. O aviso não muda o total de bytes.</p><p>Não é uma lista de materiais do servidor. Soquetes de CPU, discos, RAID e potência ficam de fora. A calculadora de capacidade de RAM também dimensiona módulos e acrescenta o máximo da placa, a usada, uma soma da frota e uma demanda simples de VM. O planejador de hardware de servidor reúne essas outras partes. Use esta página quando a pergunta for a população de DIMM e as duas reservas.</p>",
    ),
    "methodTitle": L("Population and reserve method", "插法与预留算法", "Método de población y reserva", "Metode populasi dan cadangan", "Método de população e reserva"),
    "method": L(
        '<p>Capacity results print decimal GB and binary GiB for the same byte count. Free slots and modules per channel are counts, not capacities.</p><div class="eq">installed = module count × capacity per module<br>full-slot maximum = slot count × capacity per module<br>free slots = slot count − module count<br>usable = installed − system reserve − business reserve</div><p>The maximum assumes every slot takes the module size you entered. It is not a second, larger module. No ECC overhead is subtracted from the labeled capacity. A module count that does not divide by the channel count is flagged and still counted in full.</p>',
        '<p>容量结果对同一个字节数同时给出十进制 GB 和二进制 GiB。空闲插槽和每通道条数是个数，不是容量。</p><div class="eq">已装 = 条数 × 单条容量<br>插满上限 = 插槽数 × 单条容量<br>空闲插槽 = 插槽数 − 条数<br>可用 = 已装 − 系统预留 − 业务预留</div><p>上限假定每个插槽都用你填入的单条容量。它不是另一种更大的内存条。不从标称容量里扣 ECC 开销。条数不能被通道数整除时会提示，字节数仍然全部计入。</p>',
        '<p>Los resultados de capacidad imprimen GB decimales y GiB binarios para el mismo número de bytes. Las ranuras libres y los módulos por canal son cuentas, no capacidades.</p><div class="eq">instalada = módulos × capacidad por módulo<br>máximo con ranuras llenas = ranuras × capacidad por módulo<br>ranuras libres = ranuras − módulos<br>usable = instalada − reserva del sistema − reserva de negocio</div><p>El máximo supone que cada ranura lleva el tamaño de módulo que introdujo. No es un segundo módulo más grande. No se resta sobrecarga ECC de la capacidad rotulada. Si el número de módulos no se divide entre los canales, se avisa y el total de bytes se cuenta entero.</p>',
        '<p>Hasil kapasitas mencetak GB desimal dan GiB biner untuk jumlah byte yang sama. Slot kosong dan modul per kanal adalah hitungan, bukan kapasitas.</p><div class="eq">terpasang = jumlah modul × kapasitas per modul<br>maksimum slot penuh = jumlah slot × kapasitas per modul<br>slot kosong = jumlah slot − jumlah modul<br>dapat dipakai = terpasang − cadangan sistem − cadangan bisnis</div><p>Maksimum menganggap setiap slot memakai ukuran modul yang diisi. Itu bukan modul lain yang lebih besar. Overhead ECC tidak dikurangi dari kapasitas pada label. Jika jumlah modul tidak habis dibagi kanal, muncul tanda dan jumlah byte tetap dihitung utuh.</p>',
        '<p>Os resultados de capacidade imprimem GB decimais e GiB binários para a mesma quantidade de bytes. Soquetes livres e módulos por canal são contagens, não capacidades.</p><div class="eq">instalada = módulos × capacidade por módulo<br>máximo com soquetes cheios = soquetes × capacidade por módulo<br>soquetes livres = soquetes − módulos<br>utilizável = instalada − reserva do sistema − reserva de negócio</div><p>O máximo supõe que cada soquete recebe o tamanho de módulo informado. Não é um segundo módulo maior. Nenhuma sobrecarga de ECC sai da capacidade do rótulo. Se a quantidade de módulos não se divide pelos canais, surge um aviso e o total de bytes continua inteiro.</p>',
    ),
    "faqs": L(
        [
            ("Does ECC reduce the capacity shown here?", "No. A module labeled 32 GB is counted as 32 GB in the unit you selected. This page does not subtract an ECC overhead."),
            ("What does the full-slot maximum assume?", "Every slot is filled with the capacity per module you entered. It is not the largest module the board might accept."),
            ("When does the channel warning appear?", "When the installed module count does not divide evenly by the selected channel count. The byte total stays the same."),
            ("Why are CPU, disks and power absent?", "Those belong on the Server Hardware Planner. This page is only the memory population and the two reserves."),
        ],
        [
            ("ECC 会减少这里显示的容量吗？", "不会。标成 32 GB 的内存条，按你选的单位计为 32 GB。本页不扣 ECC 开销。"),
            ("插满上限假设了什么？", "每个插槽都用你填入的单条容量。它不是主板也许能接受的更大内存条。"),
            ("通道提示什么时候出现？", "已装条数不能被所选通道数整除时。字节数不变。"),
            ("为什么没有 CPU、硬盘和电力？", "那些在服务器硬件规划里。本页只做内存插法和两项预留。"),
        ],
        [
            ("¿ECC reduce la capacidad que se muestra?", "No. Un módulo rotulado de 32 GB cuenta como 32 GB en la unidad elegida. Esta página no resta una sobrecarga ECC."),
            ("¿Qué supone el máximo con ranuras llenas?", "Que cada ranura lleva la capacidad por módulo que introdujo. No es el módulo más grande que la placa podría aceptar."),
            ("¿Cuándo aparece el aviso de canales?", "Cuando el número de módulos instalados no se divide en partes iguales entre los canales. El total de bytes no cambia."),
            ("¿Por qué no están la CPU, los discos y la potencia?", "Eso corresponde al planificador de hardware de servidor. Esta página es solo la población de memoria y las dos reservas."),
        ],
        [
            ("Apakah ECC mengurangi kapasitas yang ditampilkan?", "Tidak. Modul berlabel 32 GB dihitung 32 GB pada satuan yang dipilih. Halaman ini tidak mengurangi overhead ECC."),
            ("Apa yang diasumsikan maksimum slot penuh?", "Setiap slot diisi kapasitas per modul yang Anda masukkan. Itu bukan modul terbesar yang mungkin diterima papan."),
            ("Kapan peringatan kanal muncul?", "Ketika jumlah modul terpasang tidak habis dibagi jumlah kanal. Jumlah byte tetap sama."),
            ("Mengapa CPU, disk, dan daya tidak ada?", "Bagian itu ada di perencana perangkat keras server. Halaman ini hanya populasi memori dan dua cadangan."),
        ],
        [
            ("O ECC reduz a capacidade mostrada?", "Não. Um módulo rotulado de 32 GB conta como 32 GB na unidade escolhida. Esta página não subtrai uma sobrecarga de ECC."),
            ("O que o máximo com soquetes cheios supõe?", "Que cada soquete recebe a capacidade por módulo informada. Não é o maior módulo que a placa poderia aceitar."),
            ("Quando o aviso de canais aparece?", "Quando a quantidade de módulos instalados não se divide por igual entre os canais. O total de bytes não muda."),
            ("Por que CPU, discos e potência não aparecem?", "Isso fica no planejador de hardware de servidor. Esta página é só a população de memória e as duas reservas."),
        ],
    ),
    "links": L(
        [
            ("vm-memory-planner", "Take this physical memory into the VM overcommit plan."),
            ("memory-utilization-calculator", "Compare used and total memory across nodes."),
            ("ram-capacity-calculator", "Open the module, board-limit and simple VM-demand calculator."),
        ],
        [
            ("vm-memory-planner", "把这份物理内存送进虚拟机超分规划。"),
            ("memory-utilization-calculator", "比较各节点的已用内存和总内存。"),
            ("ram-capacity-calculator", "打开内存条、主板上限和简单虚拟机需求计算器。"),
        ],
        [
            ("vm-memory-planner", "Lleve esta memoria física al plan de sobreasignación de VM."),
            ("memory-utilization-calculator", "Compare la memoria usada y la total de los nodos."),
            ("ram-capacity-calculator", "Abra la calculadora de módulos, límite de placa y demanda simple de VM."),
        ],
        [
            ("vm-memory-planner", "Bawa memori fisik ini ke rencana overcommit VM."),
            ("memory-utilization-calculator", "Bandingkan memori terpakai dan total di beberapa node."),
            ("ram-capacity-calculator", "Buka kalkulator modul, batas papan, dan kebutuhan VM sederhana."),
        ],
        [
            ("vm-memory-planner", "Leve esta memória física ao plano de overcommit de VM."),
            ("memory-utilization-calculator", "Compare a memória usada e a total dos nós."),
            ("ram-capacity-calculator", "Abra a calculadora de módulos, limite da placa e demanda simples de VM."),
        ],
    ),
}

UTIL = {
    "title": L(
        "Memory Utilization Calculator | Cluster Nodes",
        "内存利用率计算器 | 集群节点",
        "Calculadora de utilización de memoria | Nodos del clúster",
        "Kalkulator utilisasi memori | Node klaster",
        "Calculadora de utilização de memória | Nós do cluster",
    ),
    "description": L(
        "Enter total and used memory for several nodes. Read each node's utilization, then cluster used, cluster total, cluster utilization and the memory still remaining.",
        "填入多台节点的总内存和已用内存。查看每台利用率，以及集群已用、集群总量、集群利用率和剩余内存。",
        "Introduzca la memoria total y la usada de varios nodos. Lea la utilización de cada nodo y después la usada, el total, la utilización y el resto del clúster.",
        "Isi memori total dan terpakai untuk beberapa node. Baca utilisasi tiap node, lalu terpakai klaster, total klaster, utilisasi klaster, dan memori yang masih tersisa.",
        "Informe a memória total e a usada de vários nós. Leia a utilização de cada nó e depois a usada, o total, a utilização e o restante do cluster.",
    ),
    "eyebrow": L("MEMORY", "内存", "MEMORIA", "MEMORI", "MEMÓRIA"),
    "h1": L("Memory Utilization Calculator", "内存利用率计算器", "Calculadora de utilización de memoria", "Kalkulator utilisasi memori", "Calculadora de utilização de memória"),
    "lede": L(
        "Add the memory already in use on each node. Cluster utilization is the sum of used divided by the sum of total.",
        "把每台节点已经在用的内存加起来。集群利用率是已用合计除以总量合计。",
        "Sume la memoria que ya está en uso en cada nodo. La utilización del clúster es la suma de la usada dividida por la suma del total.",
        "Jumlahkan memori yang sudah terpakai di tiap node. Utilisasi klaster adalah jumlah terpakai dibagi jumlah total.",
        "Some a memória que já está em uso em cada nó. A utilização do cluster é a soma da usada dividida pela soma do total.",
    ),
    "presets": L(
        [("cluster", "Three-node cluster"), ("full", "One node at 100%")],
        [("cluster", "三节点集群"), ("full", "一台用到 100%")],
        [("cluster", "Clúster de tres nodos"), ("full", "Un nodo al 100%")],
        [("cluster", "Klaster tiga node"), ("full", "Satu node di 100%")],
        [("cluster", "Cluster de três nós"), ("full", "Um nó a 100%")],
    ),
    "groups": L(
        ["Capacity unit", "Nodes"],
        ["容量单位", "节点"],
        ["Unidad de capacidad", "Nodos"],
        ["Satuan kapasitas", "Node"],
        ["Unidade de capacidade", "Nós"],
    ),
    "labels": L(
        ["Capacity unit", "Node name", "Total memory", "Used memory"],
        ["容量单位", "节点名称", "总内存", "已用内存"],
        ["Unidad de capacidad", "Nombre del nodo", "Memoria total", "Memoria usada"],
        ["Satuan kapasitas", "Nama node", "Memori total", "Memori terpakai"],
        ["Unidade de capacidade", "Nome do nó", "Memória total", "Memória usada"],
    ),
    "metrics": L(
        ["Cluster utilization", "Cluster used", "Cluster total", "Remaining cluster memory"],
        ["集群利用率", "集群已用", "集群总量", "集群剩余内存"],
        ["Utilización del clúster", "Usada del clúster", "Total del clúster", "Memoria restante del clúster"],
        ["Utilisasi klaster", "Terpakai klaster", "Total klaster", "Sisa memori klaster"],
        ["Utilização do cluster", "Usada do cluster", "Total do cluster", "Memória restante do cluster"],
    ),
    "nodeMetrics": True,
    "about": L(
        "<p>This page adds memory that is already in use. Each node has a total and a used figure in the same unit. A blank row is left out. A row with only one of those two figures is incomplete.</p><p>Per-node utilization is that node's used memory divided by its total. Cluster utilization is the sum of used divided by the sum of total. It is not an average of the node percentages. Remaining cluster memory is the sum of total minus the sum of used.</p><p>This is not a VM overcommit ratio, and it is not a Kubernetes request or limit. The VM Memory Planner divides allocated VM memory by physical memory. The RAM Capacity Calculator can add a few extra servers as installed capacity. This page compares used with total on each node.</p>",
        "<p>本页把已经在用的内存加起来。每台节点用同一个单位填写总量和已用。空白行不计入。两个数只填了一个的行是不完整的。</p><p>单台利用率是这台的已用除以这台的总量。集群利用率是已用合计除以总量合计。它不是各台百分比的平均值。集群剩余是总量合计减去已用合计。</p><p>这不是虚拟机超分比，也不是 Kubernetes 的请求或限制。虚拟机内存规划用已分配的虚拟机内存除以物理内存。内存容量计算器可以把另外几台服务器的已装容量加进去。本页比较的是每台的已用和总量。</p>",
        "<p>Esta página suma memoria que ya está en uso. Cada nodo tiene un total y una usada en la misma unidad. Una fila en blanco no entra. Una fila con solo una de las dos cifras está incompleta.</p><p>La utilización de un nodo es su usada dividida por su total. La utilización del clúster es la suma de la usada dividida por la suma del total. No es el promedio de los porcentajes de los nodos. El resto del clúster es la suma del total menos la suma de la usada.</p><p>No es una relación de sobreasignación de VM ni una solicitud o un límite de Kubernetes. El planificador de memoria de VM divide la memoria asignada entre la física. La calculadora de capacidad de RAM puede sumar unos servidores extra como capacidad instalada. Esta página compara usada y total en cada nodo.</p>",
        "<p>Halaman ini menjumlahkan memori yang sudah terpakai. Setiap node punya total dan terpakai pada satuan yang sama. Baris kosong tidak dihitung. Baris yang hanya mengisi salah satu dari dua angka itu belum lengkap.</p><p>Utilisasi satu node adalah terpakai node itu dibagi totalnya. Utilisasi klaster adalah jumlah terpakai dibagi jumlah total. Itu bukan rata-rata persentase node. Sisa memori klaster adalah jumlah total dikurangi jumlah terpakai.</p><p>Ini bukan rasio overcommit VM, dan bukan request atau limit Kubernetes. Perencana memori VM membagi memori VM yang dialokasikan dengan memori fisik. Kalkulator kapasitas RAM dapat menambahkan beberapa server lain sebagai kapasitas terpasang. Halaman ini membandingkan terpakai dan total di tiap node.</p>",
        "<p>Esta página soma memória que já está em uso. Cada nó tem um total e uma usada na mesma unidade. Uma linha em branco fica de fora. Uma linha com só um dos dois números está incompleta.</p><p>A utilização de um nó é a usada dele dividida pelo total dele. A utilização do cluster é a soma da usada dividida pela soma do total. Não é a média das porcentagens dos nós. O restante do cluster é a soma do total menos a soma da usada.</p><p>Não é uma razão de overcommit de VM nem um request ou limit de Kubernetes. O planejador de memória de VM divide a memória alocada pela física. A calculadora de capacidade de RAM pode somar alguns servidores extras como capacidade instalada. Esta página compara usada e total em cada nó.</p>",
    ),
    "methodTitle": L("Node and cluster utilization method", "节点与集群利用率算法", "Método de utilización de nodo y clúster", "Metode utilisasi node dan klaster", "Método de utilização de nó e cluster"),
    "method": L(
        '<p>Capacity results print decimal GB and binary GiB for the same byte count. Utilization is a percentage of the bytes you entered.</p><div class="eq">node utilization = used / total<br>cluster used = sum of used<br>cluster total = sum of total<br>cluster utilization = cluster used / cluster total<br>remaining = cluster total − cluster used</div><p>Blank rows are left out. A node that reports used above total is still included, and the page says so. Up to six nodes fit on the form.</p>',
        '<p>容量结果对同一个字节数同时给出十进制 GB 和二进制 GiB。利用率是你填入的字节数的百分比。</p><div class="eq">单台利用率 = 已用 / 总量<br>集群已用 = 已用之和<br>集群总量 = 总量之和<br>集群利用率 = 集群已用 / 集群总量<br>剩余 = 集群总量 − 集群已用</div><p>空白行不计入。某台已用高于总量时仍然计入，并在页面上说明。表单最多六台。</p>',
        '<p>Los resultados de capacidad imprimen GB decimales y GiB binarios para el mismo número de bytes. La utilización es un porcentaje de los bytes que introdujo.</p><div class="eq">utilización del nodo = usada / total<br>usada del clúster = suma de usada<br>total del clúster = suma de total<br>utilización del clúster = usada del clúster / total del clúster<br>resto = total del clúster − usada del clúster</div><p>Las filas en blanco no entran. Un nodo que declara usada por encima del total sigue incluido, y la página lo dice. El formulario admite hasta seis nodos.</p>',
        '<p>Hasil kapasitas mencetak GB desimal dan GiB biner untuk jumlah byte yang sama. Utilisasi adalah persentase dari byte yang diisi.</p><div class="eq">utilisasi node = terpakai / total<br>terpakai klaster = jumlah terpakai<br>total klaster = jumlah total<br>utilisasi klaster = terpakai klaster / total klaster<br>sisa = total klaster − terpakai klaster</div><p>Baris kosong tidak dihitung. Node yang melaporkan terpakai di atas total tetap dihitung, dan halaman menyatakannya. Formulir memuat sampai enam node.</p>',
        '<p>Os resultados de capacidade imprimem GB decimais e GiB binários para a mesma quantidade de bytes. A utilização é uma porcentagem dos bytes informados.</p><div class="eq">utilização do nó = usada / total<br>usada do cluster = soma da usada<br>total do cluster = soma do total<br>utilização do cluster = usada do cluster / total do cluster<br>restante = total do cluster − usada do cluster</div><p>Linhas em branco ficam de fora. Um nó que informa usada acima do total continua incluído, e a página diz isso. O formulário aceita até seis nós.</p>',
    ),
    "faqs": L(
        [
            ("Is cluster utilization the average of the node percentages?", "No. It is the sum of used memory divided by the sum of total memory. A large node weighs more than a small one."),
            ("What happens to a blank row?", "A row with no name, no total and no used value is left out. A row that has only one of total or used is incomplete."),
            ("Is this an overcommit ratio?", "No. Overcommit on the VM Memory Planner is allocated VM memory divided by physical memory. This page is used memory divided by total memory."),
            ("Why can utilization go above 100%?", "If a node reports used memory above its total, that node's percentage and the cluster percentage can exceed 100%. The page keeps the numbers and flags the node."),
        ],
        [
            ("集群利用率是各台百分比的平均吗？", "不是。它是已用内存之和除以总内存之和。大节点比小节点权重大。"),
            ("空白行怎么处理？", "名称、总量、已用都空的行不计入。总量和已用只填了一个的行是不完整的。"),
            ("这是超分比吗？", "不是。虚拟机内存规划里的超分是已分配的虚拟机内存除以物理内存。本页是已用内存除以总内存。"),
            ("利用率为什么会超过 100%？", "如果某台报告的已用内存高于总量，这台的百分比和集群百分比都可以超过 100%。页面保留这些数，并标出这台。"),
        ],
        [
            ("¿La utilización del clúster es el promedio de los porcentajes?", "No. Es la suma de la memoria usada dividida por la suma de la memoria total. Un nodo grande pesa más que uno pequeño."),
            ("¿Qué pasa con una fila en blanco?", "Una fila sin nombre, sin total y sin usada no entra. Una fila con solo el total o solo la usada está incompleta."),
            ("¿Esto es una relación de sobreasignación?", "No. La sobreasignación del planificador de VM es la memoria asignada dividida por la física. Esta página es memoria usada dividida por memoria total."),
            ("¿Por qué la utilización puede pasar de 100%?", "Si un nodo declara usada por encima de su total, su porcentaje y el del clúster pueden superar el 100%. La página conserva las cifras y marca el nodo."),
        ],
        [
            ("Apakah utilisasi klaster rata-rata persentase node?", "Tidak. Itu jumlah memori terpakai dibagi jumlah memori total. Node besar berbobot lebih daripada node kecil."),
            ("Apa yang terjadi pada baris kosong?", "Baris tanpa nama, tanpa total, dan tanpa terpakai tidak dihitung. Baris yang hanya punya total atau hanya terpakai belum lengkap."),
            ("Apakah ini rasio overcommit?", "Tidak. Overcommit di perencana memori VM adalah memori VM yang dialokasikan dibagi memori fisik. Halaman ini adalah memori terpakai dibagi memori total."),
            ("Mengapa utilisasi bisa di atas 100%?", "Jika satu node melaporkan terpakai di atas totalnya, persentase node itu dan persentase klaster dapat melebihi 100%. Halaman menyimpan angkanya dan menandai node itu."),
        ],
        [
            ("A utilização do cluster é a média das porcentagens?", "Não. É a soma da memória usada dividida pela soma da memória total. Um nó grande pesa mais que um pequeno."),
            ("O que acontece com uma linha em branco?", "Uma linha sem nome, sem total e sem usada fica de fora. Uma linha com só o total ou só a usada está incompleta."),
            ("Isto é uma razão de overcommit?", "Não. O overcommit no planejador de VM é a memória alocada dividida pela física. Esta página é memória usada dividida pela memória total."),
            ("Por que a utilização pode passar de 100%?", "Se um nó informa usada acima do próprio total, a porcentagem dele e a do cluster podem passar de 100%. A página mantém os números e marca o nó."),
        ],
    ),
    "links": L(
        [
            ("vm-memory-planner", "Plan overcommit against physical memory. That ratio is not this utilization."),
            ("server-memory-planner", "Plan one server's DIMM population and reserves."),
            ("ram-capacity-calculator", "Size installed modules, the board limit and a simple VM demand."),
        ],
        [
            ("vm-memory-planner", "按物理内存规划超分。那个比值不是这里的利用率。"),
            ("server-memory-planner", "规划一台服务器的内存条插法和预留。"),
            ("ram-capacity-calculator", "计算已装内存条、主板上限和简单的虚拟机需求。"),
        ],
        [
            ("vm-memory-planner", "Planifique la sobreasignación frente a la memoria física. Esa relación no es esta utilización."),
            ("server-memory-planner", "Planifique la población DIMM y las reservas de un servidor."),
            ("ram-capacity-calculator", "Dimensione los módulos instalados, el límite de la placa y una demanda simple de VM."),
        ],
        [
            ("vm-memory-planner", "Rencanakan overcommit terhadap memori fisik. Rasio itu bukan utilisasi ini."),
            ("server-memory-planner", "Rencanakan populasi DIMM dan cadangan satu server."),
            ("ram-capacity-calculator", "Ukur modul terpasang, batas papan, dan kebutuhan VM sederhana."),
        ],
        [
            ("vm-memory-planner", "Planeje o overcommit contra a memória física. Essa razão não é esta utilização."),
            ("server-memory-planner", "Planeje a população de DIMM e as reservas de um servidor."),
            ("ram-capacity-calculator", "Dimensione os módulos instalados, o limite da placa e uma demanda simples de VM."),
        ],
    ),
}


def copy_static(slug, offline_title):
    src = SITE / "ram-capacity-calculator"
    dest = SITE / slug
    (dest / "css").mkdir(parents=True, exist_ok=True)
    (dest / "js").mkdir(parents=True, exist_ok=True)
    shutil.copyfile(src / "css/style.css", dest / "css/style.css")
    shutil.copyfile(src / "js/pwa.js", dest / "js/pwa.js")
    shutil.copyfile(src / "sw.js", dest / "sw.js")
    manifest = {
        "id": f"/tools/{slug}/",
        "scope": f"/tools/{slug}/",
        "display": "standalone",
        "background_color": "#f3f8fe",
        "theme_color": "#176ff2",
        "name": f"NetEngineerLab {TOOLS[slug]['translations']['en']['name']}",
        "short_name": TOOLS[slug]["translations"]["en"]["name"],
        "description": TOOLS[slug]["translations"]["en"]["description"],
        "lang": "en",
        "start_url": f"/tools/{slug}/",
    }
    (dest / "manifest.webmanifest").write_text(json.dumps(manifest, indent=2) + "\n")
    (dest / "offline.html").write_text(
        "<!doctype html><html lang=\"en\"><head><meta charset=\"utf-8\">"
        '<meta name="google-adsense-account" content="ca-pub-9550555712788565">'
        '<script data-nel-ads-consent>window.dataLayer=window.dataLayer||[];window.gtag=window.gtag||function(){window.dataLayer.push(arguments)};window.gtag("consent","default",{analytics_storage:"denied",ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied",wait_for_update:500});</script>'
        '<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9550555712788565" crossorigin="anonymous"></script>'
        '<meta name="robots" content="noindex,follow"><meta name="viewport" content="width=device-width,initial-scale=1">'
        f"<title>Offline | {html.escape(offline_title)}</title>"
        "<style>body{font-family:system-ui;margin:0;display:grid;place-items:center;min-height:100vh;background:#eef5ff;color:#102040}.box{max-width:560px;background:#fff;padding:36px;border-radius:20px;box-shadow:0 15px 40px #1233;text-align:center}a{color:#176ff2}</style>"
        f"</head><body><main class=\"box\"><h1>You are offline</h1><p>Restore the network connection and try again.</p><a href=\"./\">Return to the {html.escape(offline_title)}</a></main></body></html>\n"
    )


def main():
    jobs = [
        ("vm-memory-planner", VM, vm_form, ["overcommitRatio", "usable", "allocated", "density", "fitLine"], "VM Memory Planner"),
        ("server-memory-planner", SERVER, server_form, ["installed", "maximum", "freeSlots", "usable", "perChannel"], "Server Memory Planner"),
        ("memory-utilization-calculator", UTIL, util_form, ["clusterUtilization", "clusterUsed", "clusterTotal", "remaining"], "Memory Utilization Calculator"),
    ]
    for slug, spec, form_fn, ids, offline in jobs:
        copy_static(slug, offline)
        if slug == "memory-utilization-calculator":
            css = SITE / slug / "css/style.css"
            css.write_text(css.read_text() + "\nhtml body.nel-tool-v3 #calculator.mem-tool #nodeMetrics { display: contents; }\n")
        for locale in LOCALES:
            page = render_page(slug, spec, form_fn, ids, locale)
            folder = SITE / slug / locale["folder"] if locale["folder"] else SITE / slug
            folder.mkdir(parents=True, exist_ok=True)
            (folder / "index.html").write_text(page)
            print(slug, locale["id"], len(page))


if __name__ == "__main__":
    main()

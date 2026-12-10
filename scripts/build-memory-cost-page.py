#!/usr/bin/env python3
"""Write the five locale pages for the memory cost calculator."""
import html
import importlib.util
import json
import shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
spec = importlib.util.spec_from_file_location("memory_batch", ROOT / "scripts/build-memory-planning-batch.py")
batch = importlib.util.module_from_spec(spec)
spec.loader.exec_module(batch)
mem = batch.mem

SLUG = "memory-cost-calculator"
FLOW_ID = "memory-capacity-cost"
SITE = ROOT / "website" / "tools"
FLOWS = json.loads((ROOT / "src/registry/workflow-registry.json").read_text())
FLOW = next(item for item in FLOWS if item["id"] == FLOW_ID)
PREV = "ram-capacity-calculator"
e = mem.e


def L(en, zh, es, id_, pt):
    return {"en": en, "zh": zh, "es": es, "id": id_, "ptBR": pt}


MODES = L(
    [("modules", "Module count × capacity per module"), ("total", "Total capacity")],
    [("modules", "条数 × 单条容量"), ("total", "总容量")],
    [("modules", "Número de módulos × capacidad por módulo"), ("total", "Capacidad total")],
    [("modules", "Jumlah modul × kapasitas per modul"), ("total", "Kapasitas total")],
    [("modules", "Quantidade de módulos × capacidade por módulo"), ("total", "Capacidade total")],
)
BASIS = L(
    [("unit", "Per selected capacity unit"), ("module", "Per module")],
    [("unit", "按所选容量单位"), ("module", "按内存条")],
    [("unit", "Por la unidad de capacidad elegida"), ("module", "Por módulo")],
    [("unit", "Per satuan kapasitas yang dipilih"), ("module", "Per modul")],
    [("unit", "Por unidade de capacidade escolhida"), ("module", "Por módulo")],
)


def graph_html(slug, locale, key, shell):
    names = mem.TOOLS
    prev_name = names[PREV]["translations"][key]["name"]
    prev_desc = names[PREV]["translations"][key]["description"]
    flow = FLOW["translations"][key]
    prev_card = (
        f'<a class="nel-tool-graph-card" href="{batch.absolute_tool(PREV, locale)}">'
        f'<span class="nel-tool-graph-label">{e(shell["prev"])}</span><strong>{e(prev_name)}</strong>'
        f'<span class="nel-tool-graph-description">{e(prev_desc)}</span></a>'
    )
    next_card = (
        f'<div class="nel-tool-graph-card is-muted"><span class="nel-tool-graph-label">{e(shell["next"])}</span>'
        f'<strong>{e(shell["endFlow"])}</strong></div>'
    )
    related = "".join(
        f'<a class="nel-tool-graph-card" href="{batch.absolute_tool(item, locale)}">'
        f'<strong>{e(names[item]["translations"][key]["name"])}</strong>'
        f'<span class="nel-tool-graph-description">{e(names[item]["translations"][key]["description"])}</span></a>'
        for item in names[slug]["relationships"]["related"]
    )
    step_label = f'{shell["step"]} 2 {shell["of"]} 2'
    return f'''<!-- NEL_TOOL_GRAPH_START -->
<section class="content-section nel-tool-graph" id="nel-tool-graph" aria-labelledby="nel-tool-graph-title" data-tool-id="{slug}" data-primary-workflow="{FLOW_ID}">
<div class="section-heading"><div><p class="eyebrow">{e(shell["eyebrowFlow"])}</p><h2 id="nel-tool-graph-title">{e(shell["flowTitle"])}</h2></div></div>
<div class="nel-workflow-context"><div><span class="nel-workflow-kicker">{e(shell["position"])}</span><strong>{e(flow["name"])}</strong><p>{e(flow["description"])}</p></div><div class="nel-workflow-step"><strong>{e(step_label)}</strong><div class="nel-workflow-progress" role="progressbar" aria-valuemin="1" aria-valuemax="2" aria-valuenow="2" aria-valuetext="{e(step_label)}" aria-label="{e(step_label)}"><span style="width:100%"></span></div></div></div>
<div class="nel-tool-graph-nav">{prev_card}{next_card}</div>
<h3 class="nel-tool-graph-subtitle">{e(shell["related"])}</h3><div class="nel-tool-graph-related">{related}</div>
</section>
<!-- NEL_TOOL_GRAPH_END -->'''


def field(fid, label, control, wide=False, when="", side="a"):
    cls = "field span-2 f" if wide else "field f"
    hidden = " hidden" if when == "total" else ""
    when_attr = f' data-when="{when}"' if when else ""
    return f'<div class="{cls}" data-side="{side}"{when_attr}{hidden}><label for="{fid}">{e(label)}</label><div class="inp">{control}</div></div>'


def text_input(fid, value=""):
    return f'<input id="{fid}" type="text" maxlength="16" value="{html.escape(value, quote=True)}">'


def check(fid):
    return f'<input id="{fid}" type="checkbox">'


def cost_form(key):
    labels = COST["labels"][key]
    groups = COST["groups"][key]
    note = COST["note"][key]
    a = "".join([
        mem.card(groups[0], "".join([
            field("capacityMode", labels[0], mem.sel("capacityMode", MODES[key], "modules"), True),
            field("moduleCount", labels[1], mem.num("moduleCount", "12", 'min="1" max="1000000" step="1" inputmode="numeric"'), when="modules"),
            field("moduleCapacity", labels[2], mem.num("moduleCapacity", "32", 'min="0.01" max="1000000" step="0.01" inputmode="decimal"'), when="modules"),
            field("totalCapacity", labels[3], mem.num("totalCapacity", "", 'min="0.01" max="1000000000" step="0.01" inputmode="decimal"'), when="total"),
            field("capacityUnit", labels[4], mem.sel("capacityUnit", mem.UNITS[key], "gb"), True),
        ])),
        mem.card(groups[1], "".join([
            field("priceBasis", labels[5], mem.sel("priceBasis", BASIS[key], "unit"), True),
            field("unitPrice", labels[6], mem.num("unitPrice", "25", 'min="0" max="1000000000000" step="0.0001" inputmode="decimal"')),
            field("priceLabel", labels[7], text_input("priceLabel"), True),
            field("compareOn", labels[8], check("compareOn"), True),
        ])),
        f'<p class="field-note">{e(note)}</p>',
        f'<div class="input-card nel-tool-input fb-panel" id="compareCard" hidden data-side="b"><h3>{e(groups[2])}</h3><div class="raid-fields mem-fields">'
        + "".join([
            field("bCapacityMode", labels[0], mem.sel("bCapacityMode", MODES[key], "modules"), True, side="b"),
            field("bModuleCount", labels[1], mem.num("bModuleCount", "", 'min="1" max="1000000" step="1" inputmode="numeric"'), when="modules", side="b"),
            field("bModuleCapacity", labels[2], mem.num("bModuleCapacity", "", 'min="0.01" max="1000000" step="0.01" inputmode="decimal"'), when="modules", side="b"),
            field("bTotalCapacity", labels[3], mem.num("bTotalCapacity", "", 'min="0.01" max="1000000000" step="0.01" inputmode="decimal"'), when="total", side="b"),
            field("bCapacityUnit", labels[4], mem.sel("bCapacityUnit", mem.UNITS[key], "gb"), True, side="b"),
            field("bPriceBasis", labels[5], mem.sel("bPriceBasis", BASIS[key], "unit"), True, side="b"),
            field("bUnitPrice", labels[6], mem.num("bUnitPrice", "", 'min="0" max="1000000000000" step="0.0001" inputmode="decimal"'), side="b"),
            field("bPriceLabel", labels[7], text_input("bPriceLabel"), True, side="b"),
        ])
        + "</div></div>",
    ])
    return a


COST = {
    "title": L(
        "Memory Cost Calculator | Capacity × Unit Price",
        "内存成本计算器 | 总容量 × 单价",
        "Calculadora de coste de memoria | Capacidad × precio",
        "Kalkulator biaya memori | Kapasitas × harga satuan",
        "Calculadora de custo de memória | Capacidade × preço",
    ),
    "description": L(
        "Enter memory as module count times capacity per module, or as one total, then multiply by the unit price you type. Decimal GB and binary GiB stay distinct. No tax, discount, market price, or currency conversion.",
        "容量可以按条数乘以单条容量填写，也可以直接填总量，再乘以你输入的单价。十进制 GB 和二进制 GiB 分开。不含税、折扣、市场价或货币换算。",
        "Introduzca la memoria como número de módulos por capacidad, o como un total, y multiplíquelo por el precio unitario que escriba. GB decimal y GiB binario siguen distintos. Sin impuesto, descuento, precio de mercado ni conversión de moneda.",
        "Isi memori sebagai jumlah modul kali kapasitas per modul, atau sebagai satu total, lalu kalikan dengan harga satuan yang Anda ketik. GB desimal dan GiB biner tetap berbeda. Tanpa pajak, diskon, harga pasar, atau konversi mata uang.",
        "Informe a memória como quantidade de módulos vezes a capacidade de cada um, ou como um total, e multiplique pelo preço unitário que você digitar. GB decimal e GiB binário continuam distintos. Sem imposto, desconto, preço de mercado ou conversão de moeda.",
    ),
    "eyebrow": L("MEMORY", "内存", "MEMORIA", "MEMORI", "MEMÓRIA"),
    "h1": L(
        "Memory Cost Calculator",
        "内存成本计算器",
        "Calculadora de coste de memoria",
        "Kalkulator biaya memori",
        "Calculadora de custo de memória",
    ),
    "lede": L(
        "Cost equals total capacity times the unit price you enter. A module kit is count times capacity per module. A second configuration is optional.",
        "成本等于总容量乘以你填入的单价。套条用条数乘以单条容量。第二套配置可选。",
        "El coste es la capacidad total por el precio unitario que usted introduce. Un kit es el número de módulos por la capacidad de cada uno. La segunda configuración es opcional.",
        "Biaya sama dengan kapasitas total kali harga satuan yang Anda isi. Satu kit adalah jumlah modul kali kapasitas per modul. Konfigurasi kedua bersifat opsional.",
        "O custo é a capacidade total vezes o preço unitário que você informa. Um kit é a quantidade de módulos vezes a capacidade de cada um. A segunda configuração é opcional.",
    ),
    "heroTags": L(
        ["Total capacity", "Unit price", "GB and GiB", "No tax"],
        ["总容量", "单价", "GB 与 GiB", "不含税"],
        ["Capacidad total", "Precio unitario", "GB y GiB", "Sin impuesto"],
        ["Kapasitas total", "Harga satuan", "GB dan GiB", "Tanpa pajak"],
        ["Capacidade total", "Preço unitário", "GB e GiB", "Sem imposto"],
    ),
    "presets": L(
        [("kit", "12 × 32 GB at 25 per GB"), ("perModule", "12 modules at 800 each"), ("totalGib", "256 GiB at 4 per GiB"), ("compare", "Compare 384 GB with 256 GB")],
        [("kit", "12 条 32 GB，每 GB 25"), ("perModule", "12 条，每条 800"), ("totalGib", "256 GiB，每 GiB 4"), ("compare", "比较 384 GB 与 256 GB")],
        [("kit", "12 × 32 GB a 25 por GB"), ("perModule", "12 módulos a 800"), ("totalGib", "256 GiB a 4 por GiB"), ("compare", "Comparar 384 GB con 256 GB")],
        [("kit", "12 × 32 GB pada 25 per GB"), ("perModule", "12 modul pada 800"), ("totalGib", "256 GiB pada 4 per GiB"), ("compare", "Bandingkan 384 GB dengan 256 GB")],
        [("kit", "12 × 32 GB a 25 por GB"), ("perModule", "12 módulos a 800"), ("totalGib", "256 GiB a 4 por GiB"), ("compare", "Comparar 384 GB com 256 GB")],
    ),
    "groups": L(
        ["Capacity", "Unit price", "Configuration B"],
        ["容量", "单价", "配置 B"],
        ["Capacidad", "Precio unitario", "Configuración B"],
        ["Kapasitas", "Harga satuan", "Konfigurasi B"],
        ["Capacidade", "Preço unitário", "Configuração B"],
    ),
    "labels": L(
        ["How capacity is entered", "Module count", "Capacity per module", "Total capacity", "Capacity unit", "Price basis", "Unit price", "Price label, optional", "Compare a second configuration"],
        ["容量怎么填", "内存条数量", "单条容量", "总容量", "容量单位", "计价方式", "单价", "价格标签，可选", "比较第二套配置"],
        ["Cómo se introduce la capacidad", "Número de módulos", "Capacidad por módulo", "Capacidad total", "Unidad de capacidad", "Base del precio", "Precio unitario", "Etiqueta de precio, opcional", "Comparar una segunda configuración"],
        ["Cara mengisi kapasitas", "Jumlah modul", "Kapasitas per modul", "Kapasitas total", "Satuan kapasitas", "Dasar harga", "Harga satuan", "Label harga, opsional", "Bandingkan konfigurasi kedua"],
        ["Como a capacidade é informada", "Quantidade de módulos", "Capacidade por módulo", "Capacidade total", "Unidade de capacidade", "Base do preço", "Preço unitário", "Rótulo do preço, opcional", "Comparar uma segunda configuração"],
    ),
    "note": L(
        "The price label is printed next to the cost. It is not a conversion rate. This page does not look up a market price.",
        "价格标签只印在成本旁边。它不是汇率。本页不查询市场价。",
        "La etiqueta se imprime junto al coste. No es un tipo de cambio. Esta página no consulta un precio de mercado.",
        "Label harga hanya dicetak di samping biaya. Itu bukan kurs. Halaman ini tidak mencari harga pasar.",
        "O rótulo é impresso ao lado do custo. Não é uma taxa de câmbio. Esta página não consulta um preço de mercado.",
    ),
    "metrics": L(
        ["Cost", "Total capacity", "Price per decimal GB", "Price per binary GiB", "Configuration B cost", "Difference, A − B"],
        ["成本", "总容量", "每十进制 GB 的价格", "每二进制 GiB 的价格", "配置 B 的成本", "差额，A − B"],
        ["Coste", "Capacidad total", "Precio por GB decimal", "Precio por GiB binario", "Coste de la configuración B", "Diferencia, A − B"],
        ["Biaya", "Kapasitas total", "Harga per GB desimal", "Harga per GiB biner", "Biaya konfigurasi B", "Selisih, A − B"],
        ["Custo", "Capacidade total", "Preço por GB decimal", "Preço por GiB binário", "Custo da configuração B", "Diferença, A − B"],
    ),
    "methodTitle": L(
        "Capacity times unit price",
        "总容量乘以单价",
        "Capacidad por precio unitario",
        "Kapasitas kali harga satuan",
        "Capacidade vezes o preço unitário",
    ),
    "about": L(
        "<p>This page prices memory you already quantified. Enter a kit as module count times capacity per module, or enter one total. The unit price is the number you type, either per the capacity unit you selected or per module. Cost is that quantity times that price.</p><p>Decimal GB, MB and TB are powers of 10. Binary GiB, MiB and TiB are powers of 2. A price per GB is not a price per GiB. The result prints both for the same byte count, and it also prints the price per decimal GB and the price per binary GiB that follow from the price you entered.</p><p>There is no built-in market price, vendor quote, tax, discount, or currency conversion. The optional second configuration uses the same arithmetic. The difference is configuration A minus configuration B. It is not a discount.</p>",
        "<p>本页给已经量化的内存计价。套条按条数乘以单条容量填写，也可以直接填一个总量。单价是你输入的数，可以按所选容量单位，也可以按内存条。成本是这个数量乘以这个价格。</p><p>十进制 GB、MB、TB 是 10 的幂。二进制 GiB、MiB、TiB 是 2 的幂。每 GB 的价格不是每 GiB 的价格。结果对同一个字节数同时给出两种写法，并根据你填入的价格给出每十进制 GB 和每二进制 GiB 的价格。</p><p>没有内置市场价、厂商报价、税、折扣或货币换算。可选的第二套配置用同一套算法。差额是配置 A 减去配置 B。它不是折扣。</p>",
        "<p>Esta página pone precio a una memoria que ya cuantificó. Un kit se introduce como número de módulos por capacidad de cada módulo, o se introduce un total. El precio unitario es el número que usted escribe, por la unidad de capacidad elegida o por módulo. El coste es esa cantidad por ese precio.</p><p>GB, MB y TB decimales son potencias de 10. GiB, MiB y TiB binarios son potencias de 2. Un precio por GB no es un precio por GiB. El resultado imprime ambos para el mismo número de bytes, y también el precio por GB decimal y por GiB binario que salen del precio introducido.</p><p>No hay un precio de mercado, una cotización de fabricante, un impuesto, un descuento ni una conversión de moneda incorporados. La segunda configuración, opcional, usa la misma aritmética. La diferencia es la configuración A menos la configuración B. No es un descuento.</p>",
        "<p>Halaman ini memberi harga pada memori yang sudah diukur. Satu kit diisi sebagai jumlah modul kali kapasitas per modul, atau sebagai satu total. Harga satuan adalah angka yang Anda ketik, per satuan kapasitas yang dipilih atau per modul. Biaya adalah jumlah itu kali harga itu.</p><p>GB, MB, dan TB desimal adalah pangkat 10. GiB, MiB, dan TiB biner adalah pangkat 2. Harga per GB bukan harga per GiB. Hasil mencetak keduanya untuk jumlah byte yang sama, serta harga per GB desimal dan per GiB biner yang mengikuti harga yang Anda isi.</p><p>Tidak ada harga pasar, penawaran vendor, pajak, diskon, atau konversi mata uang bawaan. Konfigurasi kedua bersifat opsional dan memakai aritmetika yang sama. Selisih adalah konfigurasi A dikurangi konfigurasi B. Itu bukan diskon.</p>",
        "<p>Esta página dá preço a uma memória que você já quantificou. Um kit entra como quantidade de módulos vezes a capacidade de cada módulo, ou como um total. O preço unitário é o número que você digita, por unidade de capacidade escolhida ou por módulo. O custo é essa quantidade vezes esse preço.</p><p>GB, MB e TB decimais são potências de 10. GiB, MiB e TiB binários são potências de 2. Um preço por GB não é um preço por GiB. O resultado imprime os dois para a mesma quantidade de bytes, e também o preço por GB decimal e por GiB binário que seguem do preço informado.</p><p>Não há preço de mercado, cotação de fabricante, imposto, desconto nem conversão de moeda embutidos. A segunda configuração é opcional e usa a mesma aritmética. A diferença é a configuração A menos a configuração B. Não é um desconto.</p>",
    ),
    "method": L(
        '<p>The multiplication uses the quantity in the unit you selected. It does not convert the price into another currency, and it does not substitute a catalog price.</p><div class="eq">total capacity = module count × capacity per module<br>or total capacity = the total you enter<br>cost = total capacity × price per selected unit<br>or cost = module count × price per module<br>price per decimal GB = cost / bytes × 10^9<br>price per binary GiB = cost / bytes × 2^30<br>difference = cost A − cost B</div><p>A blank second configuration is left out. A price of zero is kept: the cost is then zero. A price per module is only available when capacity is entered as modules.</p>',
        '<p>乘法用的是你所选单位下的数量。它不把价格换成另一种货币，也不替换成目录价。</p><div class="eq">总容量 = 条数 × 单条容量<br>或 总容量 = 你填入的总量<br>成本 = 总容量 × 所选单位的单价<br>或 成本 = 条数 × 每条单价<br>每十进制 GB 的价格 = 成本 / 字节数 × 10^9<br>每二进制 GiB 的价格 = 成本 / 字节数 × 2^30<br>差额 = 成本 A − 成本 B</div><p>留空的第二套配置不计入。单价为 0 时保留：成本就是 0。只有容量按内存条填写时，才能按条计价。</p>',
        '<p>La multiplicación usa la cantidad en la unidad elegida. No convierte el precio a otra moneda y no sustituye un precio de catálogo.</p><div class="eq">capacidad total = número de módulos × capacidad por módulo<br>o capacidad total = el total que usted introduce<br>coste = capacidad total × precio por la unidad elegida<br>o coste = número de módulos × precio por módulo<br>precio por GB decimal = coste / bytes × 10^9<br>precio por GiB binario = coste / bytes × 2^30<br>diferencia = coste A − coste B</div><p>Una segunda configuración en blanco queda fuera. Un precio de cero se conserva: el coste es entonces cero. El precio por módulo solo está disponible cuando la capacidad se introduce como módulos.</p>',
        '<p>Perkalian memakai jumlah pada satuan yang dipilih. Halaman ini tidak menukar harga ke mata uang lain dan tidak mengganti harga katalog.</p><div class="eq">kapasitas total = jumlah modul × kapasitas per modul<br>atau kapasitas total = total yang Anda isi<br>biaya = kapasitas total × harga per satuan yang dipilih<br>atau biaya = jumlah modul × harga per modul<br>harga per GB desimal = biaya / byte × 10^9<br>harga per GiB biner = biaya / byte × 2^30<br>selisih = biaya A − biaya B</div><p>Konfigurasi kedua yang kosong tidak dihitung. Harga nol dipertahankan: biayanya kemudian nol. Harga per modul hanya tersedia bila kapasitas diisi sebagai modul.</p>',
        '<p>A multiplicação usa a quantidade na unidade escolhida. Ela não converte o preço para outra moeda e não substitui um preço de catálogo.</p><div class="eq">capacidade total = quantidade de módulos × capacidade por módulo<br>ou capacidade total = o total que você informa<br>custo = capacidade total × preço por unidade escolhida<br>ou custo = quantidade de módulos × preço por módulo<br>preço por GB decimal = custo / bytes × 10^9<br>preço por GiB binário = custo / bytes × 2^30<br>diferença = custo A − custo B</div><p>Uma segunda configuração em branco fica de fora. Um preço zero é mantido: o custo é então zero. O preço por módulo só fica disponível quando a capacidade é informada como módulos.</p>',
    ),
    "faqs": L(
        [
            ("Is the cost total capacity times the unit price?", "Yes. With a price per selected unit, cost equals the total capacity in that unit times the price. With a price per module, cost equals the module count times that price, and the page still shows the total capacity."),
            ("Does this page add tax, a discount, or a currency conversion?", "No. The price you type is used as entered. The optional label is printed beside the cost and is not an exchange rate."),
            ("Why are GB and GiB both on the result?", "A decimal GB is 10^9 bytes. A binary GiB is 2^30 bytes. The same purchase can be labeled either way. The page prints both, and it prints the price per GB and the price per GiB that follow from your price."),
            ("Can the price be per module instead of per GB?", "Yes, when capacity is module count times capacity per module. A total with no module count cannot take a per-module price."),
            ("What does the second configuration change?", "Nothing in the first cost. It prices a second kit with the same rules and subtracts that cost from the first. The difference is not a discount."),
        ],
        [
            ("成本是总容量乘以单价吗？", "是。按所选单位计价时，成本等于该单位下的总容量乘以单价。按内存条计价时，成本等于条数乘以每条价格，页面仍会给出总容量。"),
            ("本页会加税、折扣或货币换算吗？", "不会。你输入的价格按原数使用。可选的标签印在成本旁边，它不是汇率。"),
            ("为什么结果里同时有 GB 和 GiB？", "十进制 GB 是 10^9 字节。二进制 GiB 是 2^30 字节。同一笔容量可以用两种写法。页面对同一字节数同时给出两种单位，并给出由你的价格推出的每 GB 和每 GiB 价格。"),
            ("单价可以按内存条，而不是按 GB 吗？", "可以，但容量必须是条数乘以单条容量。只填总量、没有条数时，不能按条计价。"),
            ("第二套配置会改第一套的成本吗？", "不会。它用同一套规则给第二套计价，再用第一套成本减去第二套。这个差额不是折扣。"),
        ],
        [
            ("¿El coste es la capacidad total por el precio unitario?", "Sí. Con un precio por la unidad elegida, el coste es la capacidad total en esa unidad por el precio. Con un precio por módulo, el coste es el número de módulos por ese precio, y la página sigue mostrando la capacidad total."),
            ("¿Esta página añade impuesto, descuento o conversión de moneda?", "No. El precio que usted escribe se usa tal cual. La etiqueta opcional se imprime junto al coste y no es un tipo de cambio."),
            ("¿Por qué el resultado muestra GB y GiB?", "Un GB decimal es 10^9 bytes. Un GiB binario es 2^30 bytes. La misma compra puede rotularse de las dos formas. La página imprime ambas y el precio por GB y por GiB que salen de su precio."),
            ("¿El precio puede ser por módulo en lugar de por GB?", "Sí, cuando la capacidad es el número de módulos por la capacidad de cada uno. Un total sin número de módulos no admite un precio por módulo."),
            ("¿Qué cambia la segunda configuración?", "Nada del primer coste. Pone precio a un segundo kit con las mismas reglas y resta ese coste del primero. La diferencia no es un descuento."),
        ],
        [
            ("Apakah biaya adalah kapasitas total kali harga satuan?", "Ya. Dengan harga per satuan yang dipilih, biaya sama dengan kapasitas total pada satuan itu kali harga. Dengan harga per modul, biaya sama dengan jumlah modul kali harga itu, dan halaman tetap menampilkan kapasitas total."),
            ("Apakah halaman ini menambah pajak, diskon, atau konversi mata uang?", "Tidak. Harga yang Anda ketik dipakai apa adanya. Label opsional dicetak di samping biaya dan bukan kurs."),
            ("Mengapa hasil menampilkan GB dan GiB?", "GB desimal adalah 10^9 byte. GiB biner adalah 2^30 byte. Pembelian yang sama dapat ditulis dengan kedua cara. Halaman mencetak keduanya, serta harga per GB dan per GiB yang mengikuti harga Anda."),
            ("Bisakah harga per modul, bukan per GB?", "Ya, bila kapasitas adalah jumlah modul kali kapasitas per modul. Total tanpa jumlah modul tidak dapat memakai harga per modul."),
            ("Apa yang diubah konfigurasi kedua?", "Tidak ada pada biaya pertama. Konfigurasi itu memberi harga kit kedua dengan aturan yang sama, lalu mengurangi biaya itu dari biaya pertama. Selisihnya bukan diskon."),
        ],
        [
            ("O custo é a capacidade total vezes o preço unitário?", "Sim. Com um preço por unidade escolhida, o custo é a capacidade total nessa unidade vezes o preço. Com um preço por módulo, o custo é a quantidade de módulos vezes esse preço, e a página continua mostrando a capacidade total."),
            ("Esta página acrescenta imposto, desconto ou conversão de moeda?", "Não. O preço que você digita é usado como foi informado. O rótulo opcional é impresso ao lado do custo e não é uma taxa de câmbio."),
            ("Por que o resultado mostra GB e GiB?", "Um GB decimal é 10^9 bytes. Um GiB binário é 2^30 bytes. A mesma compra pode ser rotulada das duas formas. A página imprime as duas e o preço por GB e por GiB que seguem do seu preço."),
            ("O preço pode ser por módulo em vez de por GB?", "Sim, quando a capacidade é a quantidade de módulos vezes a capacidade de cada um. Um total sem quantidade de módulos não aceita preço por módulo."),
            ("O que a segunda configuração muda?", "Nada do primeiro custo. Ela dá preço a um segundo kit com as mesmas regras e subtrai esse custo do primeiro. A diferença não é um desconto."),
        ],
    ),
    "links": L(
        [
            ("ram-capacity-calculator", "Size installed modules before pricing this capacity."),
            ("server-memory-planner", "Plan one server's DIMM population, then price the installed capacity."),
            ("memory-utilization-calculator", "Read utilization of memory already in use. That percentage is not a price."),
        ],
        [
            ("ram-capacity-calculator", "先算已装内存条，再给这份容量计价。"),
            ("server-memory-planner", "先规划一台服务器的内存条插法，再给已装容量计价。"),
            ("memory-utilization-calculator", "查看已经在用的内存的利用率。那个百分比不是价格。"),
        ],
        [
            ("ram-capacity-calculator", "Dimensione los módulos instalados antes de poner precio a esta capacidad."),
            ("server-memory-planner", "Planifique la población DIMM de un servidor y después ponga precio a la capacidad instalada."),
            ("memory-utilization-calculator", "Lea la utilización de la memoria ya en uso. Ese porcentaje no es un precio."),
        ],
        [
            ("ram-capacity-calculator", "Ukur modul terpasang sebelum memberi harga kapasitas ini."),
            ("server-memory-planner", "Rencanakan populasi DIMM satu server, lalu beri harga kapasitas yang terpasang."),
            ("memory-utilization-calculator", "Baca utilisasi memori yang sudah terpakai. Persentase itu bukan harga."),
        ],
        [
            ("ram-capacity-calculator", "Dimensione os módulos instalados antes de dar preço a esta capacidade."),
            ("server-memory-planner", "Planeje a população de DIMM de um servidor e depois dê preço à capacidade instalada."),
            ("memory-utilization-calculator", "Leia a utilização da memória já em uso. Essa porcentagem não é um preço."),
        ],
    ),
}

REF = {
    "en": '<p><a class="std-chip" href="https://www.iso.org/standard/31897.html" rel="noopener">ISO/IEC 80000-13 — binary prefixes</a></p><p><a class="std-chip" href="https://www.bipm.org/en/publications/si-brochure" rel="noopener">BIPM SI Brochure — decimal prefixes</a></p><p><a class="std-chip" href="https://www.nist.gov/pml/owm/metric-si-prefixes" rel="noopener">NIST — SI prefixes</a></p><p>Content reviewed: 2026-12-10. Decimal GB, MB and TB are powers of 10. Binary GiB, MiB and TiB are powers of 2. The unit price is the number you enter. This page does not apply a market price, a tax, a discount, or a currency conversion.</p>',
    "zh": '<p><a class="std-chip" href="https://www.iso.org/standard/31897.html" rel="noopener">ISO/IEC 80000-13 — 二进制词头</a></p><p><a class="std-chip" href="https://www.bipm.org/en/publications/si-brochure" rel="noopener">BIPM SI 手册 — 十进制词头</a></p><p><a class="std-chip" href="https://www.nist.gov/pml/owm/metric-si-prefixes" rel="noopener">NIST — SI 词头</a></p><p>内容复核：2026-12-10。十进制 GB、MB、TB 是 10 的幂。二进制 GiB、MiB、TiB 是 2 的幂。单价是你填入的数。本页不套用市场价、税、折扣或货币换算。</p>',
    "es": '<p><a class="std-chip" href="https://www.iso.org/standard/31897.html" rel="noopener">ISO/IEC 80000-13 — prefijos binarios</a></p><p><a class="std-chip" href="https://www.bipm.org/en/publications/si-brochure" rel="noopener">Folleto del SI del BIPM — prefijos decimales</a></p><p><a class="std-chip" href="https://www.nist.gov/pml/owm/metric-si-prefixes" rel="noopener">NIST — prefijos del SI</a></p><p>Contenido revisado: 2026-12-10. GB, MB y TB decimales son potencias de 10. GiB, MiB y TiB binarios son potencias de 2. El precio unitario es el número que usted introduce. Esta página no aplica un precio de mercado, un impuesto, un descuento ni una conversión de moneda.</p>',
    "id": '<p><a class="std-chip" href="https://www.iso.org/standard/31897.html" rel="noopener">ISO/IEC 80000-13 — prefiks biner</a></p><p><a class="std-chip" href="https://www.bipm.org/en/publications/si-brochure" rel="noopener">Brosur SI BIPM — prefiks desimal</a></p><p><a class="std-chip" href="https://www.nist.gov/pml/owm/metric-si-prefixes" rel="noopener">NIST — prefiks SI</a></p><p>Konten ditinjau: 2026-12-10. GB, MB, dan TB desimal adalah pangkat 10. GiB, MiB, dan TiB biner adalah pangkat 2. Harga satuan adalah angka yang Anda isi. Halaman ini tidak memakai harga pasar, pajak, diskon, atau konversi mata uang.</p>',
    "ptBR": '<p><a class="std-chip" href="https://www.iso.org/standard/31897.html" rel="noopener">ISO/IEC 80000-13 — prefixos binários</a></p><p><a class="std-chip" href="https://www.bipm.org/en/publications/si-brochure" rel="noopener">Brochura do SI do BIPM — prefixos decimais</a></p><p><a class="std-chip" href="https://www.nist.gov/pml/owm/metric-si-prefixes" rel="noopener">NIST — prefixos do SI</a></p><p>Conteúdo revisado: 2026-12-10. GB, MB e TB decimais são potências de 10. GiB, MiB e TiB binários são potências de 2. O preço unitário é o número que você informa. Esta página não aplica preço de mercado, imposto, desconto nem conversão de moeda.</p>',
}


def stamp(page, spec, key):
    lede = e(spec["lede"][key])
    tags = "".join(f"<span>{e(tag)}</span>" for tag in spec["heroTags"][key])
    needle = f"<p>{lede}</p></div></section>"
    if needle not in page:
        raise SystemExit(f"hero lede missing for {key}")
    page = page.replace(needle, f'<p>{lede}</p><div class="hero-tags">{tags}</div></div></section>', 1)
    page = page.replace(
        'data-nel-template="tool-detail-v1.3.1" data-nel-v3-migrated="1"',
        'data-nel-template="tool-detail-v1.3.1" data-nel-visual="network-change-planner-reference" data-nel-v3-migrated="1"',
        1,
    )
    page = page.replace('<details class="fb-fold blk"', '<details class="fb-fold blk" data-nel-v3-title-normalized="1"')
    return page


def copy_static():
    src = SITE / "memory-utilization-calculator"
    dest = SITE / SLUG
    (dest / "css").mkdir(parents=True, exist_ok=True)
    (dest / "js").mkdir(parents=True, exist_ok=True)
    css = (src / "css/style.css").read_text()
    extra = "\n.mem-tool .field-note{margin:0 0 12px;color:#334155;font-size:0.92rem;line-height:1.45}\n"
    if ".field-note" not in css:
        css += extra
    (dest / "css/style.css").write_text(css)
    sw = (src / "sw.js").read_text()
    sw = sw.replace("memory-utilization-calculator", SLUG)
    sw = sw.replace("nel-ram-capacity-calculator-", "nel-memory-cost-calculator-")
    (dest / "sw.js").write_text(sw)
    name = mem.TOOLS[SLUG]["translations"]["en"]["name"]
    description = mem.TOOLS[SLUG]["translations"]["en"]["description"]
    manifest = {
        "id": f"/tools/{SLUG}/",
        "scope": f"/tools/{SLUG}/",
        "display": "standalone",
        "background_color": "#f3f8fe",
        "theme_color": "#176ff2",
        "name": f"NetEngineerLab {name}",
        "short_name": name,
        "description": description,
        "lang": "en",
        "start_url": f"/tools/{SLUG}/",
    }
    (dest / "manifest.webmanifest").write_text(json.dumps(manifest, indent=2) + "\n")
    (dest / "offline.html").write_text(
        "<!doctype html><html lang=\"en\"><head><meta charset=\"utf-8\">"
        '<meta name="google-adsense-account" content="ca-pub-9550555712788565">'
        '<script data-nel-ads-consent>window.dataLayer=window.dataLayer||[];window.gtag=window.gtag||function(){window.dataLayer.push(arguments)};window.gtag("consent","default",{analytics_storage:"denied",ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied",wait_for_update:500});</script>'
        '<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9550555712788565" crossorigin="anonymous"></script>'
        '<meta name="robots" content="noindex,follow"><meta name="viewport" content="width=device-width,initial-scale=1">'
        "<title>Offline | Memory Cost Calculator</title>"
        "<style>body{font-family:system-ui;margin:0;display:grid;place-items:center;min-height:100vh;background:#eef5ff;color:#102040}.box{max-width:560px;background:#fff;padding:36px;border-radius:20px;box-shadow:0 15px 40px #1233;text-align:center}a{color:#176ff2}</style>"
        "</head><body><main class=\"box\"><h1>You are offline</h1><p>Restore the network connection and try again.</p><a href=\"./\">Return to the Memory Cost Calculator</a></main></body></html>\n"
    )


def main():
    batch.graph_html = graph_html
    batch.REF = REF
    copy_static()
    ids = ["cost", "capacityReadout", "pricePerGb", "pricePerGib", "costB", "difference"]
    for locale in batch.LOCALES:
        page = stamp(batch.render_page(SLUG, COST, cost_form, ids, locale), COST, locale["copy"])
        folder = SITE / SLUG / locale["folder"] if locale["folder"] else SITE / SLUG
        folder.mkdir(parents=True, exist_ok=True)
        (folder / "index.html").write_text(page)
        print(locale["id"], len(page))


if __name__ == "__main__":
    main()

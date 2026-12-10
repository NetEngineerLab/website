#!/usr/bin/env python3
"""Write the five locale pages for the database memory planner and the rank configuration tool."""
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

SITE = ROOT / "website" / "tools"
FLOWS = json.loads((ROOT / "src/registry/workflow-registry.json").read_text())
FLOW_ID = "database-memory-and-rank-population"
FLOW = next(item for item in FLOWS if item["id"] == FLOW_ID)
ORDER = ["database-memory-planner", "memory-rank-configuration"]
e = mem.e


def L(en, zh, es, id_, pt):
    return {"en": en, "zh": zh, "es": es, "id": id_, "ptBR": pt}


def graph_html(slug, locale, key, shell):
    index = ORDER.index(slug)
    step = index + 1
    names = mem.TOOLS
    flow = FLOW["translations"][key]
    prev = ORDER[index - 1] if index else None
    nxt = ORDER[index + 1] if index < len(ORDER) - 1 else None
    if prev:
        prev_card = (
            f'<a class="nel-tool-graph-card" href="{batch.absolute_tool(prev, locale)}">'
            f'<span class="nel-tool-graph-label">{e(shell["prev"])}</span><strong>{e(names[prev]["translations"][key]["name"])}</strong>'
            f'<span class="nel-tool-graph-description">{e(names[prev]["translations"][key]["description"])}</span></a>'
        )
    else:
        prev_card = (
            f'<div class="nel-tool-graph-card is-muted"><span class="nel-tool-graph-label">{e(shell["prev"])}</span>'
            f'<strong>{e(shell["startFlow"])}</strong></div>'
        )
    if nxt:
        next_card = (
            f'<a class="nel-tool-graph-card" href="{batch.absolute_tool(nxt, locale)}">'
            f'<span class="nel-tool-graph-label">{e(shell["next"])}</span><strong>{e(names[nxt]["translations"][key]["name"])}</strong>'
            f'<span class="nel-tool-graph-description">{e(names[nxt]["translations"][key]["description"])}</span></a>'
        )
    else:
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
    width = round(step / 2 * 100)
    step_label = f'{shell["step"]} {step} {shell["of"]} 2'
    return f'''<!-- NEL_TOOL_GRAPH_START -->
<section class="content-section nel-tool-graph" id="nel-tool-graph" aria-labelledby="nel-tool-graph-title" data-tool-id="{slug}" data-primary-workflow="{FLOW_ID}">
<div class="section-heading"><div><p class="eyebrow">{e(shell["eyebrowFlow"])}</p><h2 id="nel-tool-graph-title">{e(shell["flowTitle"])}</h2></div></div>
<div class="nel-workflow-context"><div><span class="nel-workflow-kicker">{e(shell["position"])}</span><strong>{e(flow["name"])}</strong><p>{e(flow["description"])}</p></div><div class="nel-workflow-step"><strong>{e(step_label)}</strong><div class="nel-workflow-progress" role="progressbar" aria-valuemin="1" aria-valuemax="2" aria-valuenow="{step}" aria-valuetext="{e(step_label)}" aria-label="{e(step_label)}"><span style="width:{width}%"></span></div></div></div>
<div class="nel-tool-graph-nav">{prev_card}{next_card}</div>
<h3 class="nel-tool-graph-subtitle">{e(shell["related"])}</h3><div class="nel-tool-graph-related">{related}</div>
</section>
<!-- NEL_TOOL_GRAPH_END -->'''


def field(fid, label, control, wide=False, side="a"):
    cls = "field span-2 f" if wide else "field f"
    return f'<div class="{cls}" data-side="{side}"><label for="{fid}">{e(label)}</label><div class="inp">{control}</div></div>'


def check(fid):
    return f'<input id="{fid}" type="checkbox">'


def db_form(key):
    labels = DB["labels"][key]
    groups = DB["groups"][key]
    units = mem.UNITS[key]
    a = "".join([
        mem.card(groups[0], "".join([
            field("bufferPool", labels[0], mem.num("bufferPool", "16", 'min="0.01" max="1000000000" step="0.01" inputmode="decimal"')),
            field("bufferUnit", labels[1], mem.sel("bufferUnit", units, "gb")),
            field("otherCache", labels[2], mem.num("otherCache", "2", 'min="0" max="1000000000" step="0.01" inputmode="decimal"')),
            field("cacheUnit", labels[3], mem.sel("cacheUnit", units, "gb")),
            field("connectionCount", labels[4], mem.num("connectionCount", "200", 'min="0" max="1000000" step="1" inputmode="numeric"')),
            field("perConnection", labels[5], mem.num("perConnection", "4", 'min="0.01" max="1000000000" step="0.01" inputmode="decimal"')),
            field("connectionUnit", labels[6], mem.sel("connectionUnit", units, "mb"), True),
        ])),
        mem.card(groups[1], "".join([
            field("userReserve", labels[7], mem.num("userReserve", "4", 'min="0" max="1000000000" step="0.01" inputmode="decimal"')),
            field("reserveUnit", labels[8], mem.sel("reserveUnit", units, "gb")),
            field("available", labels[9], mem.num("available", "32", 'min="0" max="1000000000" step="0.01" inputmode="decimal"')),
            field("availableUnit", labels[10], mem.sel("availableUnit", units, "gb")),
            field("compareOn", labels[11], check("compareOn"), True),
        ])),
        f'<p class="field-note">{e(DB["note"][key])}</p>',
        f'<div class="input-card nel-tool-input fb-panel" id="compareCard" hidden data-side="b"><h3>{e(groups[2])}</h3><div class="raid-fields mem-fields">'
        + "".join([
            field("bBufferPool", labels[0], mem.num("bBufferPool", "", 'min="0.01" max="1000000000" step="0.01" inputmode="decimal"'), side="b"),
            field("bBufferUnit", labels[1], mem.sel("bBufferUnit", units, "gb"), side="b"),
            field("bOtherCache", labels[2], mem.num("bOtherCache", "", 'min="0" max="1000000000" step="0.01" inputmode="decimal"'), side="b"),
            field("bCacheUnit", labels[3], mem.sel("bCacheUnit", units, "gb"), side="b"),
            field("bConnectionCount", labels[4], mem.num("bConnectionCount", "", 'min="0" max="1000000" step="1" inputmode="numeric"'), side="b"),
            field("bPerConnection", labels[5], mem.num("bPerConnection", "", 'min="0.01" max="1000000000" step="0.01" inputmode="decimal"'), side="b"),
            field("bConnectionUnit", labels[6], mem.sel("bConnectionUnit", units, "mb"), True, side="b"),
            field("bUserReserve", labels[7], mem.num("bUserReserve", "", 'min="0" max="1000000000" step="0.01" inputmode="decimal"'), side="b"),
            field("bReserveUnit", labels[8], mem.sel("bReserveUnit", units, "gb"), side="b"),
            field("bAvailable", labels[9], mem.num("bAvailable", "", 'min="0" max="1000000000" step="0.01" inputmode="decimal"'), side="b"),
            field("bAvailableUnit", labels[10], mem.sel("bAvailableUnit", units, "gb"), side="b"),
        ])
        + "</div></div>",
    ])
    return a


def rank_form(key):
    labels = RANK["labels"][key]
    groups = RANK["groups"][key]
    count = 'min="1" max="64" step="1" inputmode="numeric"'
    modules = 'min="0" max="64" step="1" inputmode="numeric"'
    ranks = 'min="1" max="8" step="1" inputmode="numeric"'
    a = "".join([
        mem.card(groups[0], "".join([
            field("slotCount", labels[0], mem.num("slotCount", "16", count)),
            field("moduleCount", labels[1], mem.num("moduleCount", "12", modules)),
            field("ranksPerModule", labels[2], mem.num("ranksPerModule", "2", ranks)),
            field("channelCount", labels[3], mem.num("channelCount", "8", count)),
            field("compareOn", labels[4], check("compareOn"), True),
        ])),
        f'<p class="field-note">{e(RANK["note"][key])}</p>',
        f'<div class="input-card nel-tool-input fb-panel" id="compareCard" hidden data-side="b"><h3>{e(groups[1])}</h3><div class="raid-fields mem-fields">'
        + "".join([
            field("bSlotCount", labels[0], mem.num("bSlotCount", "", count), side="b"),
            field("bModuleCount", labels[1], mem.num("bModuleCount", "", modules), side="b"),
            field("bRanksPerModule", labels[2], mem.num("bRanksPerModule", "", ranks), side="b"),
            field("bChannelCount", labels[3], mem.num("bChannelCount", "", count), side="b"),
        ])
        + "</div></div>",
    ])
    return a


DB = {
    "title": L(
        "Database Memory Planner | Buffer Pool, Cache and Connections",
        "数据库内存规划 | 缓冲池、缓存与连接",
        "Planificador de memoria de base de datos | Búfer, caché y conexiones",
        "Perencana memori basis data | Buffer pool, cache, dan koneksi",
        "Planejador de memória de banco de dados | Buffer pool, cache e conexões",
    ),
    "description": L(
        "Add the buffer pool, other cache, connection count times memory per connection, and a reserve you type. If you enter available server memory, see the remainder and whether the demand fits. Decimal GB and binary GiB stay distinct. No database-engine preset.",
        "把缓冲池、其他缓存、连接数乘以每条连接内存，以及你填入的预留加在一起。如果填写可用服务器内存，可以看到剩余以及需求是否放得下。十进制 GB 和二进制 GiB 分开。没有数据库引擎预设。",
        "Sume el grupo de búferes, la otra caché, las conexiones por la memoria de cada una y una reserva que usted escribe. Si introduce la memoria de servidor disponible, vea el resto y si la demanda cabe. GB decimal y GiB binario siguen distintos. Sin preset de motor.",
        "Jumlahkan buffer pool, cache lain, jumlah koneksi kali memori per koneksi, dan cadangan yang Anda ketik. Jika Anda mengisi memori server yang tersedia, lihat sisa dan apakah kebutuhan itu muat. GB desimal dan GiB biner tetap berbeda. Tanpa preset mesin.",
        "Some o buffer pool, o outro cache, a quantidade de conexões vezes a memória de cada uma e uma reserva que você digita. Se informar a memória de servidor disponível, veja o restante e se a demanda cabe. GB decimal e GiB binário continuam distintos. Sem preset de mecanismo.",
    ),
    "eyebrow": L("MEMORY", "内存", "MEMORIA", "MEMORI", "MEMÓRIA"),
    "h1": L(
        "Database Memory Planner",
        "数据库内存规划",
        "Planificador de memoria de base de datos",
        "Perencana memori basis data",
        "Planejador de memória de banco de dados",
    ),
    "lede": L(
        "Total demand is the buffer pool plus the other cache plus connection memory plus a reserve you type. Available server memory is optional and shows whether that sum fits.",
        "总需求等于缓冲池加上其他缓存、连接内存，以及你填入的预留。可用服务器内存可选，用来看这个和是否放得下。",
        "La demanda total es el grupo de búferes más la otra caché, más la memoria de conexiones, más una reserva que usted escribe. La memoria de servidor disponible es opcional y dice si esa suma cabe.",
        "Total kebutuhan adalah buffer pool ditambah cache lain, ditambah memori koneksi, ditambah cadangan yang Anda ketik. Memori server yang tersedia bersifat opsional dan menunjukkan apakah jumlah itu muat.",
        "A demanda total é o buffer pool mais o outro cache, mais a memória de conexões, mais uma reserva que você digita. A memória de servidor disponível é opcional e mostra se essa soma cabe.",
    ),
    "heroTags": L(
        ["Buffer pool", "Connections", "User-entered reserve", "GB and GiB"],
        ["缓冲池", "连接", "你填入的预留", "GB 与 GiB"],
        ["Grupo de búferes", "Conexiones", "Reserva introducida", "GB y GiB"],
        ["Buffer pool", "Koneksi", "Cadangan yang diisi", "GB dan GiB"],
        ["Buffer pool", "Conexões", "Reserva informada", "GB e GiB"],
    ),
    "presets": L(
        [("example", "16 GB pool, 200 × 4 MB, 32 GB available"), ("demandOnly", "Same pieces, no available memory"), ("over", "40 GB demand against 32 GB"), ("compare", "Compare 22.8 GB with 40 GB")],
        [("example", "16 GB 缓冲池，200 × 4 MB，可用 32 GB"), ("demandOnly", "同样的各项，不填可用内存"), ("over", "40 GB 需求对照 32 GB"), ("compare", "比较 22.8 GB 与 40 GB")],
        [("example", "Búfer de 16 GB, 200 × 4 MB, 32 GB disponibles"), ("demandOnly", "Las mismas piezas, sin memoria disponible"), ("over", "Demanda de 40 GB frente a 32 GB"), ("compare", "Comparar 22,8 GB con 40 GB")],
        [("example", "Buffer pool 16 GB, 200 × 4 MB, tersedia 32 GB"), ("demandOnly", "Bagian yang sama, tanpa memori tersedia"), ("over", "Kebutuhan 40 GB terhadap 32 GB"), ("compare", "Bandingkan 22,8 GB dengan 40 GB")],
        [("example", "Buffer pool de 16 GB, 200 × 4 MB, 32 GB disponíveis"), ("demandOnly", "As mesmas partes, sem memória disponível"), ("over", "Demanda de 40 GB contra 32 GB"), ("compare", "Comparar 22,8 GB com 40 GB")],
    ),
    "groups": L(
        ["Database memory pieces", "Reserve and available memory", "Configuration B"],
        ["数据库内存各项", "预留与可用内存", "配置 B"],
        ["Piezas de memoria de la base de datos", "Reserva y memoria disponible", "Configuración B"],
        ["Bagian memori basis data", "Cadangan dan memori tersedia", "Konfigurasi B"],
        ["Partes da memória do banco", "Reserva e memória disponível", "Configuração B"],
    ),
    "labels": L(
        ["Buffer pool", "Buffer pool unit", "Other cache, optional", "Other cache unit", "Connection count", "Memory per connection", "Memory per connection unit", "User-entered reserve, optional", "Reserve unit", "Available server memory, optional", "Available memory unit", "Compare a second configuration"],
        ["缓冲池", "缓冲池单位", "其他缓存，可选", "其他缓存单位", "连接数", "每条连接内存", "每条连接内存单位", "你填入的预留，可选", "预留单位", "可用服务器内存，可选", "可用内存单位", "比较第二套配置"],
        ["Grupo de búferes", "Unidad del grupo de búferes", "Otra caché, opcional", "Unidad de la otra caché", "Número de conexiones", "Memoria por conexión", "Unidad de la memoria por conexión", "Reserva introducida por usted, opcional", "Unidad de la reserva", "Memoria de servidor disponible, opcional", "Unidad de la memoria disponible", "Comparar una segunda configuración"],
        ["Buffer pool", "Satuan buffer pool", "Cache lain, opsional", "Satuan cache lain", "Jumlah koneksi", "Memori per koneksi", "Satuan memori per koneksi", "Cadangan yang Anda isi, opsional", "Satuan cadangan", "Memori server yang tersedia, opsional", "Satuan memori tersedia", "Bandingkan konfigurasi kedua"],
        ["Buffer pool", "Unidade do buffer pool", "Outro cache, opcional", "Unidade do outro cache", "Quantidade de conexões", "Memória por conexão", "Unidade da memória por conexão", "Reserva informada por você, opcional", "Unidade da reserva", "Memória de servidor disponível, opcional", "Unidade da memória disponível", "Comparar uma segunda configuração"],
    ),
    "note": L(
        "The reserve is a number you type, for example memory you want left for the operating system. This page does not add a database-engine preset or an overhead percentage.",
        "预留是你输入的数，例如你想留给操作系统的内存。本页不套用数据库引擎预设，也不另加开销百分比。",
        "La reserva es un número que usted escribe, por ejemplo memoria que quiere dejar al sistema operativo. Esta página no añade un preset de motor ni un porcentaje de sobrecarga.",
        "Cadangan adalah angka yang Anda ketik, misalnya memori yang ingin disisakan untuk sistem operasi. Halaman ini tidak menambah preset mesin basis data atau persentase overhead.",
        "A reserva é um número que você digita, por exemplo memória que quer deixar para o sistema operacional. Esta página não acrescenta um preset de mecanismo nem um percentual de overhead.",
    ),
    "metrics": L(
        ["Total database memory demand", "Buffer pool", "Other cache", "Connection demand", "User-entered reserve", "Remaining memory", "Configuration B demand", "Difference, A − B"],
        ["数据库内存总需求", "缓冲池", "其他缓存", "连接内存", "你填入的预留", "剩余内存", "配置 B 的需求", "差额，A − B"],
        ["Demanda total de memoria de la base de datos", "Grupo de búferes", "Otra caché", "Demanda de conexiones", "Reserva introducida", "Memoria restante", "Demanda de la configuración B", "Diferencia, A − B"],
        ["Total kebutuhan memori basis data", "Buffer pool", "Cache lain", "Kebutuhan koneksi", "Cadangan yang diisi", "Sisa memori", "Kebutuhan konfigurasi B", "Selisih, A − B"],
        ["Demanda total de memória do banco", "Buffer pool", "Outro cache", "Demanda de conexões", "Reserva informada", "Memória restante", "Demanda da configuração B", "Diferença, A − B"],
    ),
    "methodTitle": L(
        "Sum of the pieces you enter",
        "把你填入的各项相加",
        "Suma de las piezas que usted introduce",
        "Jumlah bagian yang Anda isi",
        "Soma das partes que você informa",
    ),
    "about": L(
        "<p>This page adds database memory you already know. The buffer pool, the other cache, the connection count and the memory per connection are separate pieces. Connection demand is the count times the memory per connection. A reserve, such as memory you want left for the operating system, is included only when you type it. Total demand is the sum of those pieces.</p><p>Decimal GB, MB and TB are powers of 10. Binary GiB, MiB and TiB are powers of 2. Each piece keeps the unit you select. The result prints decimal GB and binary GiB for the same byte count, and the line says which is which.</p><p>Available server memory is optional. When you enter it, remaining memory is that capacity minus the demand, and the page says whether the demand fits. There is no database-engine preset, no vendor default, and no overhead percentage. This is not the Server Memory Planner, which counts DIMM slots, and it is not the VM Memory Planner, which divides allocated VM memory by physical memory.</p>",
        "<p>本页把你已经知道的数据库内存加起来。缓冲池、其他缓存、连接数和每条连接内存是分开的项。连接内存等于连接数乘以每条连接内存。预留（例如你想留给操作系统的内存）只有在你填入时才计入。总需求是这些项的和。</p><p>十进制 GB、MB、TB 是 10 的幂。二进制 GiB、MiB、TiB 是 2 的幂。每一项用你选的单位。结果对同一个字节数同时给出十进制 GB 和二进制 GiB，并写明哪一个是哪一个。</p><p>可用服务器内存可选。填入之后，剩余内存等于这份容量减去需求，页面会说明需求是否放得下。没有数据库引擎预设、厂商默认值或开销百分比。这不是按 DIMM 插槽规划的服务器内存规划，也不是把已分配虚拟机内存除以物理内存的虚拟机内存规划。</p>",
        "<p>Esta página suma la memoria de base de datos que ya conoce. El grupo de búferes, la otra caché, el número de conexiones y la memoria por conexión son piezas distintas. La demanda de conexiones es el número por la memoria de cada una. Una reserva, como la memoria que quiere dejar al sistema operativo, entra solo si usted la escribe. La demanda total es la suma de esas piezas.</p><p>GB, MB y TB decimales son potencias de 10. GiB, MiB y TiB binarios son potencias de 2. Cada pieza conserva la unidad que usted elige. El resultado imprime GB decimal y GiB binario para el mismo número de bytes, y la línea dice cuál es cuál.</p><p>La memoria de servidor disponible es opcional. Si la introduce, el resto es esa capacidad menos la demanda, y la página dice si la demanda cabe. No hay un preset de motor, un valor predeterminado de fabricante ni un porcentaje de sobrecarga. No es el planificador de memoria de servidor, que cuenta ranuras DIMM, ni el de VM, que divide la memoria asignada entre la física.</p>",
        "<p>Halaman ini menjumlahkan memori basis data yang sudah Anda ketahui. Buffer pool, cache lain, jumlah koneksi, dan memori per koneksi adalah bagian yang terpisah. Kebutuhan koneksi adalah jumlah kali memori per koneksi. Cadangan, misalnya memori yang ingin disisakan untuk sistem operasi, masuk hanya bila Anda mengetiknya. Total kebutuhan adalah jumlah bagian itu.</p><p>GB, MB, dan TB desimal adalah pangkat 10. GiB, MiB, dan TiB biner adalah pangkat 2. Setiap bagian memakai satuan yang Anda pilih. Hasil mencetak GB desimal dan GiB biner untuk jumlah byte yang sama, dan baris itu menyatakan yang mana.</p><p>Memori server yang tersedia bersifat opsional. Jika diisi, sisa memori adalah kapasitas itu dikurangi kebutuhan, dan halaman menyatakan apakah kebutuhan muat. Tidak ada preset mesin basis data, nilai bawaan vendor, atau persentase overhead. Ini bukan perencana memori server yang menghitung slot DIMM, dan bukan perencana VM yang membagi memori VM teralokasi dengan memori fisik.</p>",
        "<p>Esta página soma a memória de banco que você já conhece. O buffer pool, o outro cache, a quantidade de conexões e a memória por conexão são partes separadas. A demanda de conexões é a quantidade vezes a memória de cada uma. Uma reserva, como a memória que você quer deixar para o sistema operacional, entra só quando você a digita. A demanda total é a soma dessas partes.</p><p>GB, MB e TB decimais são potências de 10. GiB, MiB e TiB binários são potências de 2. Cada parte fica na unidade que você escolhe. O resultado imprime GB decimal e GiB binário para a mesma quantidade de bytes, e a linha diz qual é qual.</p><p>A memória de servidor disponível é opcional. Quando você a informa, a memória restante é essa capacidade menos a demanda, e a página diz se a demanda cabe. Não há preset de mecanismo, padrão de fabricante nem percentual de overhead. Não é o planejador de memória de servidor, que conta soquetes DIMM, nem o de VM, que divide a memória alocada pela física.</p>",
    ),
    "method": L(
        '<p>Blank optional pieces add zero. A connection count of zero makes the connection demand zero. The multiplication and the sum use bytes, then the page prints decimal GB and binary GiB for that byte count.</p><div class="eq">connection demand = connection count × memory per connection<br>total demand = buffer pool + other cache + connection demand + user-entered reserve<br>remaining = available server memory − total demand<br>the demand fits when total demand ≤ available server memory<br>difference = demand A − demand B</div><p>Available server memory is left out when the field is blank. A second configuration uses the same sum. The difference is not a discount and not an overhead.</p>',
        '<p>留空的可选项按 0 计入。连接数为 0 时，连接内存为 0。乘法和加法先按字节计算，再把这个字节数印成十进制 GB 和二进制 GiB。</p><div class="eq">连接内存 = 连接数 × 每条连接内存<br>总需求 = 缓冲池 + 其他缓存 + 连接内存 + 你填入的预留<br>剩余 = 可用服务器内存 − 总需求<br>当总需求 ≤ 可用服务器内存时，需求放得下<br>差额 = 需求 A − 需求 B</div><p>可用服务器内存留空时不计算剩余。第二套配置用同一套加法。差额不是折扣，也不是开销。</p>',
        '<p>Las piezas opcionales en blanco suman cero. Un número de conexiones de cero hace que la demanda de conexiones sea cero. La multiplicación y la suma usan bytes, y después la página imprime GB decimal y GiB binario para ese número de bytes.</p><div class="eq">demanda de conexiones = número de conexiones × memoria por conexión<br>demanda total = grupo de búferes + otra caché + demanda de conexiones + reserva introducida<br>resto = memoria de servidor disponible − demanda total<br>la demanda cabe cuando demanda total ≤ memoria de servidor disponible<br>diferencia = demanda A − demanda B</div><p>La memoria disponible queda fuera cuando el campo está en blanco. Una segunda configuración usa la misma suma. La diferencia no es un descuento ni una sobrecarga.</p>',
        '<p>Bagian opsional yang kosong dihitung nol. Jumlah koneksi nol membuat kebutuhan koneksi nol. Perkalian dan penjumlahan memakai byte, lalu halaman mencetak GB desimal dan GiB biner untuk jumlah byte itu.</p><div class="eq">kebutuhan koneksi = jumlah koneksi × memori per koneksi<br>total kebutuhan = buffer pool + cache lain + kebutuhan koneksi + cadangan yang diisi<br>sisa = memori server yang tersedia − total kebutuhan<br>kebutuhan muat bila total kebutuhan ≤ memori server yang tersedia<br>selisih = kebutuhan A − kebutuhan B</div><p>Memori yang tersedia tidak dihitung bila kolomnya kosong. Konfigurasi kedua memakai penjumlahan yang sama. Selisih bukan diskon dan bukan overhead.</p>',
        '<p>Partes opcionais em branco somam zero. Uma quantidade de conexões igual a zero faz a demanda de conexões ser zero. A multiplicação e a soma usam bytes, e a página imprime GB decimal e GiB binário para essa quantidade de bytes.</p><div class="eq">demanda de conexões = quantidade de conexões × memória por conexão<br>demanda total = buffer pool + outro cache + demanda de conexões + reserva informada<br>restante = memória de servidor disponível − demanda total<br>a demanda cabe quando demanda total ≤ memória de servidor disponível<br>diferença = demanda A − demanda B</div><p>A memória disponível fica de fora quando o campo está em branco. Uma segunda configuração usa a mesma soma. A diferença não é um desconto nem um overhead.</p>',
    ),
    "faqs": L(
        [
            ("What is included in the total demand?", "The buffer pool, the other cache, the connection count times memory per connection, and the reserve you type. A blank optional piece adds zero."),
            ("Does this page pick a buffer pool for a database engine?", "No. You enter the buffer pool, the cache and the memory per connection. There is no MySQL, PostgreSQL, Oracle or SQL Server preset and no overhead percentage."),
            ("What does the reserve mean?", "It is a number you type, for example memory you want left for the operating system. The page does not invent that number."),
            ("When does the page say the demand fits?", "Only after you enter available server memory. It fits when the total demand is less than or equal to that capacity. Remaining memory is available minus demand."),
            ("Why are GB and GiB both shown?", "A decimal GB is 10^9 bytes. A binary GiB is 2^30 bytes. The same demand can be written either way. The result names both."),
        ],
        [
            ("总需求包含哪些项？", "缓冲池、其他缓存、连接数乘以每条连接内存，以及你填入的预留。留空的可选项按 0 计入。"),
            ("本页会为某种数据库选缓冲池吗？", "不会。缓冲池、缓存和每条连接内存都由你填写。没有 MySQL、PostgreSQL、Oracle 或 SQL Server 预设，也没有开销百分比。"),
            ("预留是什么？", "它是你输入的数，例如你想留给操作系统的内存。页面不会替你编这个数。"),
            ("页面什么时候说需求放得下？", "只有在你填写可用服务器内存之后。总需求小于或等于这份容量时放得下。剩余内存等于可用减去需求。"),
            ("为什么同时给出 GB 和 GiB？", "十进制 GB 是 10^9 字节。二进制 GiB 是 2^30 字节。同一份需求可以写成两种单位。结果会标明哪一个是哪一个。"),
        ],
        [
            ("¿Qué entra en la demanda total?", "El grupo de búferes, la otra caché, el número de conexiones por la memoria de cada una y la reserva que usted escribe. Una pieza opcional en blanco suma cero."),
            ("¿Esta página elige un grupo de búferes para un motor?", "No. Usted introduce el grupo de búferes, la caché y la memoria por conexión. No hay un preset de MySQL, PostgreSQL, Oracle o SQL Server ni un porcentaje de sobrecarga."),
            ("¿Qué es la reserva?", "Es un número que usted escribe, por ejemplo memoria que quiere dejar al sistema operativo. La página no inventa ese número."),
            ("¿Cuándo dice la página que la demanda cabe?", "Solo después de que usted introduce la memoria de servidor disponible. Cabe cuando la demanda total es menor o igual que esa capacidad. El resto es disponible menos demanda."),
            ("¿Por qué se muestran GB y GiB?", "Un GB decimal es 10^9 bytes. Un GiB binario es 2^30 bytes. La misma demanda puede escribirse de las dos formas. El resultado nombra ambas."),
        ],
        [
            ("Apa yang masuk ke total kebutuhan?", "Buffer pool, cache lain, jumlah koneksi kali memori per koneksi, dan cadangan yang Anda ketik. Bagian opsional yang kosong dihitung nol."),
            ("Apakah halaman ini memilih buffer pool untuk sebuah mesin basis data?", "Tidak. Anda mengisi buffer pool, cache, dan memori per koneksi. Tidak ada preset MySQL, PostgreSQL, Oracle, atau SQL Server, dan tidak ada persentase overhead."),
            ("Apa arti cadangan?", "Itu angka yang Anda ketik, misalnya memori yang ingin disisakan untuk sistem operasi. Halaman ini tidak mengarang angka itu."),
            ("Kapan halaman menyatakan kebutuhan muat?", "Hanya setelah Anda mengisi memori server yang tersedia. Kebutuhan muat bila total kurang dari atau sama dengan kapasitas itu. Sisa memori adalah tersedia dikurangi kebutuhan."),
            ("Mengapa GB dan GiB sama-sama ditampilkan?", "GB desimal adalah 10^9 byte. GiB biner adalah 2^30 byte. Kebutuhan yang sama dapat ditulis dengan kedua cara. Hasil menyebut keduanya."),
        ],
        [
            ("O que entra na demanda total?", "O buffer pool, o outro cache, a quantidade de conexões vezes a memória de cada uma e a reserva que você digita. Uma parte opcional em branco soma zero."),
            ("Esta página escolhe um buffer pool para um mecanismo?", "Não. Você informa o buffer pool, o cache e a memória por conexão. Não há preset de MySQL, PostgreSQL, Oracle ou SQL Server nem percentual de overhead."),
            ("O que é a reserva?", "É um número que você digita, por exemplo memória que quer deixar para o sistema operacional. A página não inventa esse número."),
            ("Quando a página diz que a demanda cabe?", "Só depois que você informa a memória de servidor disponível. Ela cabe quando a demanda total é menor ou igual a essa capacidade. A memória restante é a disponível menos a demanda."),
            ("Por que GB e GiB aparecem juntos?", "Um GB decimal é 10^9 bytes. Um GiB binário é 2^30 bytes. A mesma demanda pode ser escrita das duas formas. O resultado nomeia as duas."),
        ],
    ),
    "links": L(
        [
            ("server-memory-planner", "Plan DIMM slots and the reserves on one server. That page is not this database sum."),
            ("vm-memory-planner", "Read VM overcommit against physical memory. That ratio is not database demand."),
            ("memory-utilization-calculator", "Add used and total memory that is already in use across nodes."),
        ],
        [
            ("server-memory-planner", "规划一台服务器的 DIMM 插槽和预留。那一页不是这里的数据库求和。"),
            ("vm-memory-planner", "按物理内存查看虚拟机超分。那个比值不是数据库需求。"),
            ("memory-utilization-calculator", "把各节点已经在用的内存和总内存加起来。"),
        ],
        [
            ("server-memory-planner", "Planifique las ranuras DIMM y las reservas de un servidor. Esa página no es esta suma de la base de datos."),
            ("vm-memory-planner", "Lea la sobreasignación de VM frente a la memoria física. Esa relación no es la demanda de la base de datos."),
            ("memory-utilization-calculator", "Sume la memoria usada y la total que ya está en uso en los nodos."),
        ],
        [
            ("server-memory-planner", "Rencanakan slot DIMM dan cadangan satu server. Halaman itu bukan penjumlahan basis data ini."),
            ("vm-memory-planner", "Baca overcommit VM terhadap memori fisik. Rasio itu bukan kebutuhan basis data."),
            ("memory-utilization-calculator", "Jumlahkan memori terpakai dan total yang sudah dipakai di beberapa node."),
        ],
        [
            ("server-memory-planner", "Planeje os soquetes DIMM e as reservas de um servidor. Essa página não é esta soma do banco."),
            ("vm-memory-planner", "Leia o overcommit de VM contra a memória física. Essa razão não é a demanda do banco."),
            ("memory-utilization-calculator", "Some a memória usada e a total que já está em uso nos nós."),
        ],
    ),
}

RANK = {
    "title": L(
        "Memory Rank, DIMM, and Channel Configuration",
        "内存 Rank、DIMM 与通道配置",
        "Configuración de rank, DIMM y canales de memoria",
        "Konfigurasi rank, DIMM, dan kanal memori",
        "Configuração de rank, DIMM e canais de memória",
    ),
    "description": L(
        "Enter DIMM slots, installed modules, ranks per module and channels. Read free slots, and modules per channel or ranks per channel when the counts divide evenly. A warning appears when installed modules are not balanced across the channels. No vendor population rule.",
        "填写 DIMM 插槽、已装内存条、每条 rank 和通道数。可以看出空闲插槽；数量能整除时给出每通道内存条和每通道 rank。已装内存条在通道上不均匀时给出提示。没有厂商插法规则。",
        "Introduzca ranuras DIMM, módulos instalados, ranks por módulo y canales. Lea las ranuras libres y los módulos o ranks por canal cuando los recuentos se dividen de forma exacta. Hay un aviso si los módulos no están equilibrados. Sin regla de población del fabricante.",
        "Isi slot DIMM, modul terpasang, rank per modul, dan kanal. Baca slot kosong, serta modul per kanal atau rank per kanal bila jumlahnya habis dibagi. Peringatan muncul bila modul terpasang tidak seimbang di kanal. Tanpa aturan populasi vendor.",
        "Informe soquetes DIMM, módulos instalados, ranks por módulo e canais. Leia os soquetes livres e os módulos ou ranks por canal quando as quantidades dividem exatamente. Um aviso aparece se os módulos não estão equilibrados. Sem regra de população do fabricante.",
    ),
    "eyebrow": L("MEMORY", "内存", "MEMORIA", "MEMORI", "MEMÓRIA"),
    "h1": L(
        "Memory Rank, DIMM, and Channel Configuration",
        "内存 Rank、DIMM 与通道配置",
        "Configuración de rank, DIMM y canales de memoria",
        "Konfigurasi rank, DIMM, dan kanal memori",
        "Configuração de rank, DIMM e canais de memória",
    ),
    "lede": L(
        "Free slots are the slot count minus the installed modules. Modules per channel and ranks per channel appear when those counts divide evenly.",
        "空闲插槽等于插槽数减去已装内存条。每通道内存条和每通道 rank 只在数量能整除时给出。",
        "Las ranuras libres son las ranuras menos los módulos instalados. Los módulos por canal y los ranks por canal aparecen cuando esos recuentos se dividen de forma exacta.",
        "Slot kosong adalah jumlah slot dikurangi modul terpasang. Modul per kanal dan rank per kanal muncul bila jumlah itu habis dibagi.",
        "Soquetes livres são os soquetes menos os módulos instalados. Módulos por canal e ranks por canal aparecem quando essas quantidades dividem exatamente.",
    ),
    "heroTags": L(
        ["Free slots", "Ranks per channel", "Balance warning", "Counts only"],
        ["空闲插槽", "每通道 rank", "不均匀提示", "只计数量"],
        ["Ranuras libres", "Ranks por canal", "Aviso de equilibrio", "Solo recuentos"],
        ["Slot kosong", "Rank per kanal", "Peringatan keseimbangan", "Hanya hitungan"],
        ["Soquetes livres", "Ranks por canal", "Aviso de equilíbrio", "Só contagens"],
    ),
    "presets": L(
        [("uneven", "12 modules, 2 ranks, 8 channels"), ("balanced", "16 modules, 1 rank, 8 channels"), ("ranksOnly", "3 modules, 2 ranks, 2 channels"), ("compare", "Compare 12 modules with 16")],
        [("uneven", "12 条、每条 2 rank、8 通道"), ("balanced", "16 条、每条 1 rank、8 通道"), ("ranksOnly", "3 条、每条 2 rank、2 通道"), ("compare", "比较 12 条与 16 条")],
        [("uneven", "12 módulos, 2 ranks, 8 canales"), ("balanced", "16 módulos, 1 rank, 8 canales"), ("ranksOnly", "3 módulos, 2 ranks, 2 canales"), ("compare", "Comparar 12 módulos con 16")],
        [("uneven", "12 modul, 2 rank, 8 kanal"), ("balanced", "16 modul, 1 rank, 8 kanal"), ("ranksOnly", "3 modul, 2 rank, 2 kanal"), ("compare", "Bandingkan 12 modul dengan 16")],
        [("uneven", "12 módulos, 2 ranks, 8 canais"), ("balanced", "16 módulos, 1 rank, 8 canais"), ("ranksOnly", "3 módulos, 2 ranks, 2 canais"), ("compare", "Comparar 12 módulos com 16")],
    ),
    "groups": L(
        ["Population counts", "Configuration B"],
        ["插法数量", "配置 B"],
        ["Recuentos de población", "Configuración B"],
        ["Jumlah populasi", "Konfigurasi B"],
        ["Contagens da população", "Configuração B"],
    ),
    "labels": L(
        ["DIMM slot count", "Installed module count", "Ranks per module", "Channel count", "Compare a second population"],
        ["DIMM 插槽数", "已装内存条数", "每条 rank 数", "通道数", "比较第二套插法"],
        ["Número de ranuras DIMM", "Módulos instalados", "Ranks por módulo", "Número de canales", "Comparar una segunda población"],
        ["Jumlah slot DIMM", "Jumlah modul terpasang", "Rank per modul", "Jumlah kanal", "Bandingkan populasi kedua"],
        ["Quantidade de soquetes DIMM", "Módulos instalados", "Ranks por módulo", "Quantidade de canais", "Comparar uma segunda população"],
    ),
    "note": L(
        "These are counts you enter. The page divides them. It does not apply a vendor rank-population rule, a speed downgrade, or an unsupported-configuration list, and it does not calculate capacity.",
        "这些是你填入的数量。本页只做除法。它不套用厂商的 rank 插法规则、降速表或不支持配置清单，也不计算容量。",
        "Son recuentos que usted introduce. La página los divide. No aplica una regla de población del fabricante, una tabla de bajada de velocidad ni una lista de configuraciones no admitidas, y no calcula capacidad.",
        "Ini jumlah yang Anda isi. Halaman ini membaginya. Halaman ini tidak memakai aturan populasi rank vendor, tabel penurunan kecepatan, atau daftar konfigurasi yang tidak didukung, dan tidak menghitung kapasitas.",
        "São quantidades que você informa. A página as divide. Ela não aplica uma regra de população do fabricante, uma tabela de redução de velocidade nem uma lista de configurações não suportadas, e não calcula capacidade.",
    ),
    "metrics": L(
        ["Free slots", "Modules per channel", "Ranks per channel", "Slots per channel", "Total ranks", "Configuration B free slots", "Free-slot difference, A − B"],
        ["空闲插槽", "每通道内存条", "每通道 rank", "每通道插槽", "总 rank", "配置 B 的空闲插槽", "空闲插槽差额，A − B"],
        ["Ranuras libres", "Módulos por canal", "Ranks por canal", "Ranuras por canal", "Ranks totales", "Ranuras libres de la configuración B", "Diferencia de ranuras libres, A − B"],
        ["Slot kosong", "Modul per kanal", "Rank per kanal", "Slot per kanal", "Total rank", "Slot kosong konfigurasi B", "Selisih slot kosong, A − B"],
        ["Soquetes livres", "Módulos por canal", "Ranks por canal", "Soquetes por canal", "Ranks totais", "Soquetes livres da configuração B", "Diferença de soquetes livres, A − B"],
    ),
    "methodTitle": L(
        "Integer division of the counts",
        "对数量做整除",
        "División entera de los recuentos",
        "Pembagian bulat dari jumlah",
        "Divisão inteira das quantidades",
    ),
    "about": L(
        "<p>This page describes how modules, ranks and channels are populated. Free slots are the DIMM slot count minus the installed module count. Total ranks are the installed modules times the ranks per module. Modules per channel, ranks per channel and slots per channel are shown when the count divides evenly by the channel count. Otherwise the result stays blank and the formula says the quotient is not a whole number.</p><p>A warning appears when the installed module count does not divide evenly by the channel count. That warning does not change the counts. A second warning appears when the installed modules are more than the slots. The page does not look up a vendor population rule, a speed downgrade or a list of unsupported configurations.</p><p>Capacity stays on the Server Memory Planner and the RAM Capacity Calculator. This page uses a module count only to describe the population. CPU, disks, RAID and power stay off this page.</p>",
        "<p>本页说明内存条、rank 和通道怎么排布。空闲插槽等于 DIMM 插槽数减去已装内存条数。总 rank 等于已装内存条乘以每条 rank。每通道内存条、每通道 rank 和每通道插槽只在数量能被通道数整除时给出。否则结果留空，算式会写明商不是整数。</p><p>已装内存条不能被通道数整除时给出提示。这个提示不改变数量。已装内存条多于插槽时再给出一条提示。本页不查询厂商插法规则、降速表或不支持配置清单。</p><p>容量留在服务器内存规划和内存容量计算器。本页使用内存条数量，只是为了描述插法。CPU、硬盘、RAID 和电力不在本页。</p>",
        "<p>Esta página describe cómo se pueblan módulos, ranks y canales. Las ranuras libres son las ranuras DIMM menos los módulos instalados. Los ranks totales son los módulos instalados por los ranks de cada módulo. Los módulos por canal, los ranks por canal y las ranuras por canal se muestran cuando el recuento se divide de forma exacta entre los canales. Si no, el resultado queda en blanco y la fórmula dice que el cociente no es un entero.</p><p>Aparece un aviso cuando los módulos instalados no se dividen de forma exacta entre los canales. Ese aviso no cambia los recuentos. Un segundo aviso aparece cuando hay más módulos que ranuras. La página no consulta una regla de población del fabricante, una bajada de velocidad ni una lista de configuraciones no admitidas.</p><p>La capacidad queda en el planificador de memoria de servidor y en la calculadora de capacidad de RAM. Esta página usa el número de módulos solo para describir la población. CPU, discos, RAID y energía quedan fuera.</p>",
        "<p>Halaman ini menjelaskan bagaimana modul, rank, dan kanal terisi. Slot kosong adalah jumlah slot DIMM dikurangi jumlah modul terpasang. Total rank adalah modul terpasang kali rank per modul. Modul per kanal, rank per kanal, dan slot per kanal ditampilkan bila jumlahnya habis dibagi jumlah kanal. Jika tidak, hasil tetap kosong dan rumus menyatakan hasil bagi bukan bilangan bulat.</p><p>Peringatan muncul bila jumlah modul terpasang tidak habis dibagi jumlah kanal. Peringatan itu tidak mengubah jumlah. Peringatan kedua muncul bila modul terpasang lebih banyak daripada slot. Halaman ini tidak mencari aturan populasi vendor, penurunan kecepatan, atau daftar konfigurasi yang tidak didukung.</p><p>Kapasitas tetap di perencana memori server dan kalkulator kapasitas RAM. Halaman ini memakai jumlah modul hanya untuk menjelaskan populasi. CPU, disk, RAID, dan daya tidak ada di halaman ini.</p>",
        "<p>Esta página descreve como módulos, ranks e canais estão povoados. Soquetes livres são a quantidade de soquetes DIMM menos os módulos instalados. Os ranks totais são os módulos instalados vezes os ranks de cada módulo. Módulos por canal, ranks por canal e soquetes por canal aparecem quando a quantidade divide exatamente pelos canais. Caso contrário, o resultado fica em branco e a fórmula diz que o quociente não é inteiro.</p><p>Um aviso aparece quando os módulos instalados não dividem exatamente pela quantidade de canais. Esse aviso não muda as quantidades. Um segundo aviso aparece quando há mais módulos do que soquetes. A página não consulta uma regra de população do fabricante, uma redução de velocidade nem uma lista de configurações não suportadas.</p><p>A capacidade fica no planejador de memória de servidor e na calculadora de capacidade de RAM. Esta página usa a quantidade de módulos só para descrever a população. CPU, discos, RAID e energia ficam de fora.</p>",
    ),
    "method": L(
        '<p>Every result is integer arithmetic on the four counts. A quotient is shown only when the remainder is zero.</p><div class="eq">free slots = DIMM slots − installed modules<br>total ranks = installed modules × ranks per module<br>modules per channel = installed modules / channels, when the division is exact<br>ranks per channel = total ranks / channels, when the division is exact<br>slots per channel = DIMM slots / channels, when the division is exact<br>not balanced when installed modules mod channels ≠ 0</div><p>The warning does not replace a count with another number. A second population uses the same division. The free-slot difference is configuration A minus configuration B.</p>',
        '<p>每个结果都是这四个数量的整数运算。只有余数为 0 时才给出商。</p><div class="eq">空闲插槽 = DIMM 插槽 − 已装内存条<br>总 rank = 已装内存条 × 每条 rank<br>每通道内存条 = 已装内存条 / 通道数，仅当能整除<br>每通道 rank = 总 rank / 通道数，仅当能整除<br>每通道插槽 = DIMM 插槽 / 通道数，仅当能整除<br>已装内存条 mod 通道数 ≠ 0 时不均匀</div><p>提示不会把一个数量换成另一个数。第二套插法用同一套除法。空闲插槽差额是配置 A 减去配置 B。</p>',
        '<p>Cada resultado es aritmética entera sobre los cuatro recuentos. Un cociente se muestra solo cuando el resto es cero.</p><div class="eq">ranuras libres = ranuras DIMM − módulos instalados<br>ranks totales = módulos instalados × ranks por módulo<br>módulos por canal = módulos instalados / canales, cuando la división es exacta<br>ranks por canal = ranks totales / canales, cuando la división es exacta<br>ranuras por canal = ranuras DIMM / canales, cuando la división es exacta<br>no equilibrado cuando módulos instalados mod canales ≠ 0</div><p>El aviso no sustituye un recuento por otro número. Una segunda población usa la misma división. La diferencia de ranuras libres es la configuración A menos la configuración B.</p>',
        '<p>Setiap hasil adalah aritmetika bulat pada empat jumlah. Hasil bagi ditampilkan hanya bila sisanya nol.</p><div class="eq">slot kosong = slot DIMM − modul terpasang<br>total rank = modul terpasang × rank per modul<br>modul per kanal = modul terpasang / kanal, bila pembagian habis<br>rank per kanal = total rank / kanal, bila pembagian habis<br>slot per kanal = slot DIMM / kanal, bila pembagian habis<br>tidak seimbang bila modul terpasang mod kanal ≠ 0</div><p>Peringatan tidak mengganti satu jumlah dengan angka lain. Populasi kedua memakai pembagian yang sama. Selisih slot kosong adalah konfigurasi A dikurangi konfigurasi B.</p>',
        '<p>Cada resultado é aritmética inteira sobre as quatro quantidades. Um quociente aparece só quando o resto é zero.</p><div class="eq">soquetes livres = soquetes DIMM − módulos instalados<br>ranks totais = módulos instalados × ranks por módulo<br>módulos por canal = módulos instalados / canais, quando a divisão é exata<br>ranks por canal = ranks totais / canais, quando a divisão é exata<br>soquetes por canal = soquetes DIMM / canais, quando a divisão é exata<br>não equilibrado quando módulos instalados mod canais ≠ 0</div><p>O aviso não troca uma quantidade por outro número. Uma segunda população usa a mesma divisão. A diferença de soquetes livres é a configuração A menos a configuração B.</p>',
    ),
    "faqs": L(
        [
            ("When is modules per channel shown?", "When the installed module count divides evenly by the channel count. Otherwise the metric stays blank and the formula says the quotient is not a whole number."),
            ("Can ranks per channel be a whole number when the modules are not balanced?", "Yes. Total ranks are modules times ranks per module. That product can divide by the channel count even when the module count does not. The balance warning still appears."),
            ("Does a warning change the free-slot count?", "No. Free slots stay slot count minus installed modules, including a negative result when more modules are entered than slots."),
            ("Does this page tell me which rank population a vendor supports?", "No. It only divides the counts you enter. It does not include a speed downgrade or an unsupported-configuration list."),
            ("Where is the capacity?", "On the Server Memory Planner and the RAM Capacity Calculator. This page does not multiply a module size by the module count."),
        ],
        [
            ("什么时候给出每通道内存条？", "已装内存条数能被通道数整除时。否则这项留空，算式会写明商不是整数。"),
            ("内存条不均匀时，每通道 rank 仍可能是整数吗？", "可以。总 rank 等于内存条数乘以每条 rank。这个乘积有时能被通道数整除，即使条数本身不能。不均匀提示仍然会出现。"),
            ("提示会改变空闲插槽吗？", "不会。空闲插槽始终是插槽数减去已装内存条。已装条数多于插槽时，结果可以是负数。"),
            ("本页会告诉我厂商支持哪种 rank 插法吗？", "不会。它只对你填入的数量做除法。没有降速表，也没有不支持配置清单。"),
            ("容量在哪里算？", "在服务器内存规划和内存容量计算器。本页不用单条容量乘以条数。"),
        ],
        [
            ("¿Cuándo se muestran los módulos por canal?", "Cuando el número de módulos instalados se divide de forma exacta entre los canales. Si no, la cifra queda en blanco y la fórmula dice que el cociente no es un entero."),
            ("¿Los ranks por canal pueden ser un entero aunque los módulos no estén equilibrados?", "Sí. Los ranks totales son los módulos por los ranks de cada módulo. Ese producto puede dividirse entre los canales aunque el número de módulos no. El aviso de equilibrio sigue apareciendo."),
            ("¿Un aviso cambia las ranuras libres?", "No. Las ranuras libres siguen siendo las ranuras menos los módulos instalados, incluido un resultado negativo si hay más módulos que ranuras."),
            ("¿Esta página dice qué población de ranks admite un fabricante?", "No. Solo divide los recuentos que usted introduce. No incluye una bajada de velocidad ni una lista de configuraciones no admitidas."),
            ("¿Dónde está la capacidad?", "En el planificador de memoria de servidor y en la calculadora de capacidad de RAM. Esta página no multiplica el tamaño del módulo por el número de módulos."),
        ],
        [
            ("Kapan modul per kanal ditampilkan?", "Bila jumlah modul terpasang habis dibagi jumlah kanal. Jika tidak, angka itu tetap kosong dan rumus menyatakan hasil bagi bukan bilangan bulat."),
            ("Bisakah rank per kanal berupa bilangan bulat meskipun modul tidak seimbang?", "Ya. Total rank adalah modul kali rank per modul. Hasil kali itu dapat habis dibagi jumlah kanal meskipun jumlah modul tidak. Peringatan keseimbangan tetap muncul."),
            ("Apakah peringatan mengubah jumlah slot kosong?", "Tidak. Slot kosong tetap jumlah slot dikurangi modul terpasang, termasuk hasil negatif bila modul lebih banyak daripada slot."),
            ("Apakah halaman ini memberi tahu populasi rank yang didukung vendor?", "Tidak. Halaman ini hanya membagi jumlah yang Anda isi. Tidak ada penurunan kecepatan atau daftar konfigurasi yang tidak didukung."),
            ("Di mana kapasitas dihitung?", "Di perencana memori server dan kalkulator kapasitas RAM. Halaman ini tidak mengalikan ukuran modul dengan jumlah modul."),
        ],
        [
            ("Quando os módulos por canal aparecem?", "Quando a quantidade de módulos instalados divide exatamente pela quantidade de canais. Caso contrário, o número fica em branco e a fórmula diz que o quociente não é inteiro."),
            ("Os ranks por canal podem ser inteiros mesmo quando os módulos não estão equilibrados?", "Sim. Os ranks totais são os módulos vezes os ranks de cada módulo. Esse produto pode dividir pelos canais mesmo quando a quantidade de módulos não divide. O aviso de equilíbrio continua aparecendo."),
            ("Um aviso muda os soquetes livres?", "Não. Os soquetes livres continuam sendo os soquetes menos os módulos instalados, inclusive um resultado negativo quando há mais módulos do que soquetes."),
            ("Esta página diz qual população de ranks um fabricante aceita?", "Não. Ela só divide as quantidades que você informa. Não inclui redução de velocidade nem uma lista de configurações não suportadas."),
            ("Onde fica a capacidade?", "No planejador de memória de servidor e na calculadora de capacidade de RAM. Esta página não multiplica o tamanho do módulo pela quantidade de módulos."),
        ],
    ),
    "links": L(
        [
            ("server-memory-planner", "Read installed capacity and the reserves for one server. This page only counts the population."),
            ("memory-bandwidth-calculator", "Take a channel count into theoretical bandwidth. That page does not count ranks."),
            ("ram-capacity-calculator", "Multiply module count by capacity. This page does not."),
        ],
        [
            ("server-memory-planner", "查看一台服务器的已装容量和预留。本页只数插法。"),
            ("memory-bandwidth-calculator", "把通道数送进理论带宽。那一页不数 rank。"),
            ("ram-capacity-calculator", "用条数乘以容量。本页不做这一步。"),
        ],
        [
            ("server-memory-planner", "Lea la capacidad instalada y las reservas de un servidor. Esta página solo cuenta la población."),
            ("memory-bandwidth-calculator", "Lleve el número de canales al ancho de banda teórico. Esa página no cuenta ranks."),
            ("ram-capacity-calculator", "Multiplique el número de módulos por la capacidad. Esta página no lo hace."),
        ],
        [
            ("server-memory-planner", "Baca kapasitas terpasang dan cadangan satu server. Halaman ini hanya menghitung populasi."),
            ("memory-bandwidth-calculator", "Bawa jumlah kanal ke bandwidth teoretis. Halaman itu tidak menghitung rank."),
            ("ram-capacity-calculator", "Kalikan jumlah modul dengan kapasitas. Halaman ini tidak melakukan itu."),
        ],
        [
            ("server-memory-planner", "Leia a capacidade instalada e as reservas de um servidor. Esta página só conta a população."),
            ("memory-bandwidth-calculator", "Leve a quantidade de canais à largura de banda teórica. Essa página não conta ranks."),
            ("ram-capacity-calculator", "Multiplique a quantidade de módulos pela capacidade. Esta página não faz isso."),
        ],
    ),
}

DB_REF = {
    "en": '<p><a class="std-chip" href="https://www.iso.org/standard/31897.html" rel="noopener">ISO/IEC 80000-13 — binary prefixes</a></p><p><a class="std-chip" href="https://www.bipm.org/en/publications/si-brochure" rel="noopener">BIPM SI Brochure — decimal prefixes</a></p><p><a class="std-chip" href="https://www.nist.gov/pml/owm/metric-si-prefixes" rel="noopener">NIST — SI prefixes</a></p><p>Content reviewed: 2026-12-10. Decimal GB, MB and TB are powers of 10. Binary GiB, MiB and TiB are powers of 2. The reserve and the available server memory are numbers you enter. This page does not apply a database-engine preset or an overhead percentage.</p>',
    "zh": '<p><a class="std-chip" href="https://www.iso.org/standard/31897.html" rel="noopener">ISO/IEC 80000-13 — 二进制词头</a></p><p><a class="std-chip" href="https://www.bipm.org/en/publications/si-brochure" rel="noopener">BIPM SI 手册 — 十进制词头</a></p><p><a class="std-chip" href="https://www.nist.gov/pml/owm/metric-si-prefixes" rel="noopener">NIST — SI 词头</a></p><p>内容复核：2026-12-10。十进制 GB、MB、TB 是 10 的幂。二进制 GiB、MiB、TiB 是 2 的幂。预留和可用服务器内存是你填入的数。本页不套用数据库引擎预设或开销百分比。</p>',
    "es": '<p><a class="std-chip" href="https://www.iso.org/standard/31897.html" rel="noopener">ISO/IEC 80000-13 — prefijos binarios</a></p><p><a class="std-chip" href="https://www.bipm.org/en/publications/si-brochure" rel="noopener">Folleto del SI del BIPM — prefijos decimales</a></p><p><a class="std-chip" href="https://www.nist.gov/pml/owm/metric-si-prefixes" rel="noopener">NIST — prefijos del SI</a></p><p>Contenido revisado: 2026-12-10. GB, MB y TB decimales son potencias de 10. GiB, MiB y TiB binarios son potencias de 2. La reserva y la memoria de servidor disponible son números que usted introduce. Esta página no aplica un preset de motor ni un porcentaje de sobrecarga.</p>',
    "id": '<p><a class="std-chip" href="https://www.iso.org/standard/31897.html" rel="noopener">ISO/IEC 80000-13 — prefiks biner</a></p><p><a class="std-chip" href="https://www.bipm.org/en/publications/si-brochure" rel="noopener">Brosur SI BIPM — prefiks desimal</a></p><p><a class="std-chip" href="https://www.nist.gov/pml/owm/metric-si-prefixes" rel="noopener">NIST — prefiks SI</a></p><p>Konten ditinjau: 2026-12-10. GB, MB, dan TB desimal adalah pangkat 10. GiB, MiB, dan TiB biner adalah pangkat 2. Cadangan dan memori server yang tersedia adalah angka yang Anda isi. Halaman ini tidak memakai preset mesin atau persentase overhead.</p>',
    "ptBR": '<p><a class="std-chip" href="https://www.iso.org/standard/31897.html" rel="noopener">ISO/IEC 80000-13 — prefixos binários</a></p><p><a class="std-chip" href="https://www.bipm.org/en/publications/si-brochure" rel="noopener">Brochura do SI do BIPM — prefixos decimais</a></p><p><a class="std-chip" href="https://www.nist.gov/pml/owm/metric-si-prefixes" rel="noopener">NIST — prefixos do SI</a></p><p>Conteúdo revisado: 2026-12-10. GB, MB e TB decimais são potências de 10. GiB, MiB e TiB binários são potências de 2. A reserva e a memória de servidor disponível são números que você informa. Esta página não aplica um preset de mecanismo nem um percentual de overhead.</p>',
}

RANK_REF = {
    "en": '<p><a class="std-chip" href="https://www.iso.org/standard/31897.html" rel="noopener">ISO/IEC 80000-13 — binary prefixes</a></p><p>Content reviewed: 2026-12-10. This page divides slot, module, rank and channel counts. It does not convert those counts into bytes, so decimal GB and binary GiB are not results here. Capacity prefixes are used by the capacity calculators. This page does not apply a vendor rank-population rule, a speed downgrade, or an unsupported-configuration list.</p>',
    "zh": '<p><a class="std-chip" href="https://www.iso.org/standard/31897.html" rel="noopener">ISO/IEC 80000-13 — 二进制词头</a></p><p>内容复核：2026-12-10。本页对插槽、内存条、rank 和通道的数量做除法。它不把这些数量换成字节，所以十进制 GB 和二进制 GiB 不是这里的结果。容量词头用在容量计算器上。本页不套用厂商 rank 插法规则、降速表或不支持配置清单。</p>',
    "es": '<p><a class="std-chip" href="https://www.iso.org/standard/31897.html" rel="noopener">ISO/IEC 80000-13 — prefijos binarios</a></p><p>Contenido revisado: 2026-12-10. Esta página divide recuentos de ranuras, módulos, ranks y canales. No convierte esos recuentos en bytes, así que GB decimal y GiB binario no son resultados aquí. Los prefijos de capacidad se usan en las calculadoras de capacidad. Esta página no aplica una regla de población del fabricante, una bajada de velocidad ni una lista de configuraciones no admitidas.</p>',
    "id": '<p><a class="std-chip" href="https://www.iso.org/standard/31897.html" rel="noopener">ISO/IEC 80000-13 — prefiks biner</a></p><p>Konten ditinjau: 2026-12-10. Halaman ini membagi jumlah slot, modul, rank, dan kanal. Halaman ini tidak mengubah jumlah itu menjadi byte, jadi GB desimal dan GiB biner bukan hasil di sini. Prefiks kapasitas dipakai kalkulator kapasitas. Halaman ini tidak memakai aturan populasi rank vendor, penurunan kecepatan, atau daftar konfigurasi yang tidak didukung.</p>',
    "ptBR": '<p><a class="std-chip" href="https://www.iso.org/standard/31897.html" rel="noopener">ISO/IEC 80000-13 — prefixos binários</a></p><p>Conteúdo revisado: 2026-12-10. Esta página divide quantidades de soquetes, módulos, ranks e canais. Ela não converte essas quantidades em bytes, então GB decimal e GiB binário não são resultados aqui. Os prefixos de capacidade são usados nas calculadoras de capacidade. Esta página não aplica uma regra de população do fabricante, uma redução de velocidade nem uma lista de configurações não suportadas.</p>',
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


def copy_static(slug, offline_title, cache_token):
    src = SITE / "memory-cost-calculator"
    dest = SITE / slug
    (dest / "css").mkdir(parents=True, exist_ok=True)
    (dest / "js").mkdir(parents=True, exist_ok=True)
    shutil.copyfile(src / "css/style.css", dest / "css/style.css")
    shutil.copyfile(src / "js/pwa.js", dest / "js/pwa.js")
    sw = (src / "sw.js").read_text().replace("memory-cost-calculator", slug)
    sw = sw.replace("nel-memory-cost-calculator-", cache_token)
    (dest / "sw.js").write_text(sw)
    name = mem.TOOLS[slug]["translations"]["en"]["name"]
    description = mem.TOOLS[slug]["translations"]["en"]["description"]
    manifest = {
        "id": f"/tools/{slug}/",
        "scope": f"/tools/{slug}/",
        "display": "standalone",
        "background_color": "#f3f8fe",
        "theme_color": "#176ff2",
        "name": f"NetEngineerLab {name}",
        "short_name": name,
        "description": description,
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
    batch.graph_html = graph_html
    jobs = [
        ("database-memory-planner", DB, db_form, ["demand", "bufferOut", "cacheOut", "connectionDemand", "reserveOut", "remaining", "demandB", "difference"], DB_REF, "Database Memory Planner", "nel-database-memory-planner-"),
        ("memory-rank-configuration", RANK, rank_form, ["freeSlots", "modulesPerChannel", "ranksPerChannel", "slotsPerChannel", "totalRanks", "freeSlotsB", "freeSlotDifference"], RANK_REF, "Memory Rank Configuration", "nel-memory-rank-configuration-"),
    ]
    for slug, spec, form_fn, ids, ref, offline, token in jobs:
        batch.REF = ref
        copy_static(slug, offline, token)
        for locale in batch.LOCALES:
            page = stamp(batch.render_page(slug, spec, form_fn, ids, locale), spec, locale["copy"])
            folder = SITE / slug / locale["folder"] if locale["folder"] else SITE / slug
            folder.mkdir(parents=True, exist_ok=True)
            (folder / "index.html").write_text(page)
            print(slug, locale["id"], len(page))


if __name__ == "__main__":
    main()

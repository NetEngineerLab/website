#!/usr/bin/env python3
"""Write the five locale pages for the three memory calculators."""
import html
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SITE = ROOT / "website" / "tools"
REGISTRY = json.loads((ROOT / "src/registry/tool-registry.json").read_text())
FLOWS = json.loads((ROOT / "src/registry/workflow-registry.json").read_text())
TOOLS = {item["id"]: item for item in REGISTRY}
FLOW = next(item for item in FLOWS if item["id"] == "memory-planning")
ORDER = ["ram-capacity-calculator", "memory-bandwidth-calculator", "ram-latency-calculator"]
LOCALES = [
    {"id": "en", "folder": "", "html": "en", "hreflang": "en", "copy": "en"},
    {"id": "zh", "folder": "zh", "html": "zh-CN", "hreflang": "zh-CN", "copy": "zh"},
    {"id": "es", "folder": "es", "html": "es", "hreflang": "es", "copy": "es"},
    {"id": "id", "folder": "id", "html": "id", "hreflang": "id", "copy": "id"},
    {"id": "pt-BR", "folder": "pt-br", "html": "pt-BR", "hreflang": "pt-BR", "copy": "ptBR"},
]
GLOBE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm6.9 6h-3.1a15.7 15.7 0 0 0-1.4-3.4A8.1 8.1 0 0 1 18.9 8ZM12 4c.9 1.1 1.6 2.4 2 4h-4c.4-1.6 1.1-2.9 2-4ZM4.3 14a8.4 8.4 0 0 1 0-4h3.4a16 16 0 0 0 0 4H4.3Zm.8 2h3.1a15.7 15.7 0 0 0 1.4 3.4A8.1 8.1 0 0 1 5.1 16Zm3.1-8H5.1a8.1 8.1 0 0 1 4.5-3.4A15.7 15.7 0 0 0 8.2 8ZM12 20c-.9-1.1-1.6-2.4-2-4h4c-.4 1.6-1.1 2.9-2 4Zm2.4-.6a15.7 15.7 0 0 0 1.4-3.4h3.1a8.1 8.1 0 0 1-4.5 3.4ZM16.3 14a14 14 0 0 0 0-4h3.4a8.4 8.4 0 0 1 0 4h-3.4ZM9.7 10h4.6a12 12 0 0 1 0 4H9.7a12 12 0 0 1 0-4Z"/></svg>'
FONTS = "https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600&amp;family=Geist+Mono:wght@400;500&amp;family=Instrument+Serif:ital@1&amp;display=swap"

SHELL = {
    "en": {"tagline": "Network Engineering Intelligence Platform", "openNav": "Open navigation", "nav": "Primary navigation", "home": "Home", "tools": "Tools", "guides": "Guides", "topics": "Topics", "start": "Start calculating", "footer": "Professional online tools for telecom and network engineers.", "footerNav": "Footer navigation", "about": "About", "contact": "Contact", "privacy": "Privacy", "terms": "Terms", "toc": "On this page", "inputs": "Engineering inputs", "calculate": "Calculate", "reset": "Reset", "result": "Result", "assoc": "Verified Engineering Connections", "hub": "Part of the", "hubName": "server and memory planning", "hubTail": "topic.", "prev": "Previous", "next": "Next", "related": "Related tools", "startFlow": "Workflow start", "endFlow": "Workflow complete", "step": "Step", "of": "of", "position": "Current workflow", "eyebrowFlow": "ENGINEERING WORKFLOW", "flowTitle": "Continue the engineering workflow", "small": ["English", "Chinese", "Spanish", "Indonesian", "Brazilian Portuguese"], "lang": "Language: English", "current": "English"},
    "zh": {"tagline": "网络工程师智能工具平台", "openNav": "打开导航菜单", "nav": "主导航", "home": "首页", "tools": "工具中心", "guides": "工程指南", "topics": "专题", "start": "开始计算", "footer": "面向通信与网络工程师的专业在线工具平台。", "footerNav": "页脚导航", "about": "关于", "contact": "联系", "privacy": "隐私政策", "terms": "使用条款", "toc": "本页导航", "inputs": "工程输入", "calculate": "计算", "reset": "重置", "result": "计算结果", "assoc": "已核实的工程衔接", "hub": "属于", "hubName": "服务器与内存规划", "hubTail": "专题。", "prev": "上一步", "next": "下一步", "related": "相关工具", "startFlow": "流程起点", "endFlow": "流程终点", "step": "步骤", "of": "/", "position": "当前流程", "eyebrowFlow": "工程工作流", "flowTitle": "继续下一步工程任务", "small": ["英语", "简体中文", "西班牙语", "印尼语", "巴西葡萄牙语"], "lang": "语言: 简体中文", "current": "简体中文", "toolsCrumb": "工具"},
    "es": {"tagline": "Plataforma de inteligencia para ingeniería de redes", "openNav": "Abrir navegación", "nav": "Navegación principal", "home": "Inicio", "tools": "Herramientas", "guides": "Guías", "topics": "Temas", "start": "Empezar a calcular", "footer": "Herramientas en línea para ingenieros de telecomunicaciones y redes.", "footerNav": "Navegación del pie", "about": "Acerca de", "contact": "Contacto", "privacy": "Privacidad", "terms": "Términos", "toc": "En esta página", "inputs": "Datos de ingeniería", "calculate": "Calcular", "reset": "Restablecer", "result": "Resultado", "assoc": "Conexiones de ingeniería verificadas", "hub": "Forma parte del tema de", "hubName": "planificación de servidores y memoria", "hubTail": ".", "prev": "Anterior", "next": "Siguiente", "related": "Herramientas relacionadas", "startFlow": "Inicio del flujo", "endFlow": "Fin del flujo", "step": "Paso", "of": "de", "position": "Flujo actual", "eyebrowFlow": "FLUJO DE INGENIERÍA", "flowTitle": "Continuar el flujo de ingeniería", "small": ["Inglés", "Chino simplificado", "Español", "Indonesio", "Portugués de Brasil"], "lang": "Idioma: Español", "current": "Español"},
    "id": {"tagline": "Platform kecerdasan untuk rekayasa jaringan", "openNav": "Buka navigasi", "nav": "Navigasi utama", "home": "Beranda", "tools": "Alat", "guides": "Panduan", "topics": "Topik", "start": "Mulai menghitung", "footer": "Alat daring profesional untuk insinyur telekomunikasi dan jaringan.", "footerNav": "Navigasi kaki halaman", "about": "Tentang", "contact": "Kontak", "privacy": "Privasi", "terms": "Ketentuan", "toc": "Di halaman ini", "inputs": "Masukan rekayasa", "calculate": "Hitung", "reset": "Atur ulang", "result": "Hasil", "assoc": "Koneksi rekayasa yang diverifikasi", "hub": "Bagian dari topik", "hubName": "perencanaan memori dan server", "hubTail": ".", "prev": "Sebelumnya", "next": "Berikutnya", "related": "Alat terkait", "startFlow": "Awal alur", "endFlow": "Akhir alur", "step": "Langkah", "of": "dari", "position": "Alur saat ini", "eyebrowFlow": "ALUR REKAYASA", "flowTitle": "Lanjutkan alur rekayasa", "small": ["Inggris", "Tionghoa Sederhana", "Spanyol", "Bahasa Indonesia", "Portugis Brasil"], "lang": "Bahasa: Bahasa Indonesia", "current": "Bahasa Indonesia"},
    "ptBR": {"tagline": "Plataforma de inteligência para engenharia de redes", "openNav": "Abrir navegação", "nav": "Navegação principal", "home": "Início", "tools": "Ferramentas", "guides": "Guias", "topics": "Tópicos", "start": "Começar a calcular", "footer": "Ferramentas online para engenheiros de telecomunicações e redes.", "footerNav": "Navegação do rodapé", "about": "Sobre", "contact": "Contato", "privacy": "Privacidade", "terms": "Termos", "toc": "Nesta página", "inputs": "Dados de engenharia", "calculate": "Calcular", "reset": "Redefinir", "result": "Resultado", "assoc": "Conexões de engenharia verificadas", "hub": "Parte do tópico de", "hubName": "planejamento de memória e servidores", "hubTail": ".", "prev": "Anterior", "next": "Próxima", "related": "Ferramentas relacionadas", "startFlow": "Início do fluxo", "endFlow": "Fim do fluxo", "step": "Etapa", "of": "de", "position": "Fluxo atual", "eyebrowFlow": "FLUXO DE ENGENHARIA", "flowTitle": "Continuar o fluxo de engenharia", "small": ["Inglês", "Chinês simplificado", "Espanhol", "Indonésio", "Português do Brasil"], "lang": "Idioma: Português do Brasil", "current": "Português do Brasil"},
}

# Per-tool, per-copy-key page content. copy keys: en zh es id ptBR
def L(en, zh, es, id_, pt):
    return {"en": en, "zh": zh, "es": es, "id": id_, "ptBR": pt}

PAGES = {}

def field(fid, label, control, wide=False):
    cls = "field span-2 f" if wide else "field f"
    return f'<div class="{cls}"><label for="{fid}">{label}</label><div class="inp">{control}</div></div>'

def num(fid, value, attrs):
    return f'<input id="{fid}" type="number" {attrs} value="{html.escape(value, quote=True)}">'

def sel(fid, options, selected):
    opts = []
    for value, label in options:
        mark = " selected" if value == selected else ""
        opts.append(f'<option value="{html.escape(value, quote=True)}"{mark}>{html.escape(label)}</option>')
    return f'<select id="{fid}">{"".join(opts)}</select>'

UNITS = {
    "en": [("gb", "GB (decimal)"), ("gib", "GiB (binary)"), ("mb", "MB (decimal)"), ("mib", "MiB (binary)"), ("tb", "TB (decimal)"), ("tib", "TiB (binary)")],
    "zh": [("gb", "GB（十进制）"), ("gib", "GiB（二进制）"), ("mb", "MB（十进制）"), ("mib", "MiB（二进制）"), ("tb", "TB（十进制）"), ("tib", "TiB（二进制）")],
    "es": [("gb", "GB (decimal)"), ("gib", "GiB (binario)"), ("mb", "MB (decimal)"), ("mib", "MiB (binario)"), ("tb", "TB (decimal)"), ("tib", "TiB (binario)")],
    "id": [("gb", "GB (desimal)"), ("gib", "GiB (biner)"), ("mb", "MB (desimal)"), ("mib", "MiB (biner)"), ("tb", "TB (desimal)"), ("tib", "TiB (biner)")],
    "ptBR": [("gb", "GB (decimal)"), ("gib", "GiB (binário)"), ("mb", "MB (decimal)"), ("mib", "MiB (binário)"), ("tb", "TB (decimal)"), ("tib", "TiB (binário)")],
}
CHANNELS = [("1", "1"), ("2", "2"), ("4", "4"), ("8", "8"), ("12", "12")]
DATA_UNITS = {
    "en": [("b", "B"), ("kb", "KB"), ("mb", "MB"), ("gb", "GB"), ("kib", "KiB"), ("mib", "MiB"), ("gib", "GiB")],
    "zh": [("b", "B"), ("kb", "KB"), ("mb", "MB"), ("gb", "GB"), ("kib", "KiB"), ("mib", "MiB"), ("gib", "GiB")],
    "es": [("b", "B"), ("kb", "KB"), ("mb", "MB"), ("gb", "GB"), ("kib", "KiB"), ("mib", "MiB"), ("gib", "GiB")],
    "id": [("b", "B"), ("kb", "KB"), ("mb", "MB"), ("gb", "GB"), ("kib", "KiB"), ("mib", "MiB"), ("gib", "GiB")],
    "ptBR": [("b", "B"), ("kb", "KB"), ("mb", "MB"), ("gb", "GB"), ("kib", "KiB"), ("mib", "MiB"), ("gib", "GiB")],
}

def card(title, inner):
    return f'<div class="input-card nel-tool-input fb-panel"><h3>{title}</h3><div class="raid-fields mem-fields">{inner}</div></div>'

# --- capacity ---
CAP = {
    "title": L("RAM Capacity Calculator | Modules, Board Limit and VMs", "内存容量计算器 | 内存条、主板上限与虚拟机", "Calculadora de capacidad de RAM | Módulos, placa y VM", "Kalkulator kapasitas RAM | Modul, batas papan, dan VM", "Calculadora de capacidade de RAM | Módulos, placa e VMs"),
    "description": L(
        "Plan desktop, NAS and server memory from module count times capacity. Compare GB with GiB, the board maximum, utilization, remaining capacity, a multi-server sum and basic VM demand.",
        "用内存条数量乘以单条容量，规划台式机、NAS 和服务器内存。对照 GB 与 GiB、主板上限、利用率、剩余容量、多服务器合计和基本虚拟机需求。",
        "Planifique la memoria de un escritorio, un NAS o un servidor: módulos por capacidad. Compare GB y GiB, el máximo de la placa, la utilización, el resto, la suma de varios servidores y la demanda básica de VM.",
        "Rencanakan memori desktop, NAS, dan server dari jumlah modul kali kapasitas. Bandingkan GB dengan GiB, batas papan, utilisasi, sisa, jumlah beberapa server, dan kebutuhan VM dasar.",
        "Planeje a memória de desktop, NAS e servidor pela quantidade de módulos vezes a capacidade. Compare GB e GiB, o máximo da placa, a utilização, o restante, a soma de vários servidores e a demanda básica de VM.",
    ),
    "eyebrow": L("MEMORY", "内存", "MEMORIA", "MEMORI", "MEMÓRIA"),
    "h1": L("RAM Capacity Calculator", "内存容量计算器", "Calculadora de capacidad de RAM", "Kalkulator kapasitas RAM", "Calculadora de capacidade de RAM"),
    "lede": L(
        "Multiply modules by capacity, then read the board ceiling, what is still free, and whether a simple VM plan fits in usable RAM.",
        "用条数乘以单条容量，再看主板上限、还剩多少，以及一套简单的虚拟机规划是否放得进可用内存。",
        "Multiplique los módulos por su capacidad y lea el techo de la placa, lo que queda libre y si un plan simple de VM cabe en la RAM usable.",
        "Kalikan jumlah modul dengan kapasitas, lalu baca batas papan, sisa yang bebas, dan apakah rencana VM sederhana muat di RAM yang dapat dipakai.",
        "Multiplique os módulos pela capacidade e leia o teto da placa, o que ainda está livre e se um plano simples de VM cabe na RAM utilizável.",
    ),
    "presets": L(
        [("desktop", "2×16 GB desktop kit"), ("workstation", "4-DIMM workstation"), ("server", "Dual-socket RDIMM server")],
        [("desktop", "2×16 GB 台式机套条"), ("workstation", "4 插槽工作站"), ("server", "双路 RDIMM 服务器")],
        [("desktop", "Kit de escritorio 2×16 GB"), ("workstation", "Estación de 4 DIMM"), ("server", "Servidor RDIMM de dos zócalos")],
        [("desktop", "Kit desktop 2×16 GB"), ("workstation", "Workstation 4 DIMM"), ("server", "Server RDIMM dua soket")],
        [("desktop", "Kit desktop 2×16 GB"), ("workstation", "Workstation de 4 DIMM"), ("server", "Servidor RDIMM de dois soquetes")],
    ),
    "groups": L(
        ["Installed modules", "Board limit and use", "Channels and virtual machines", "Other servers in the fleet"],
        ["已装内存条", "主板上限与已用", "通道和虚拟机", "集群里的其他服务器"],
        ["Módulos instalados", "Límite de la placa y uso", "Canales y máquinas virtuales", "Otros servidores de la flota"],
        ["Modul terpasang", "Batas papan dan pemakaian", "Kanal dan mesin virtual", "Server lain dalam armada"],
        ["Módulos instalados", "Limite da placa e uso", "Canais e máquinas virtuais", "Outros servidores da frota"],
    ),
    "labels": L(
        ["Module count", "Capacity per module", "Capacity unit", "DIMM slots", "Max module size", "Used capacity", "Reserved or unusable", "Memory channels", "VM count", "Memory per VM", "Server 2", "Server 3", "Server 4"],
        ["内存条数量", "单条容量", "容量单位", "DIMM 插槽数", "最大单条容量", "已用容量", "预留或不可用", "内存通道", "虚拟机数量", "每台虚拟机内存", "服务器 2", "服务器 3", "服务器 4"],
        ["Número de módulos", "Capacidad por módulo", "Unidad de capacidad", "Ranuras DIMM", "Tamaño máximo de módulo", "Capacidad usada", "Reservada o no usable", "Canales de memoria", "Número de VM", "Memoria por VM", "Servidor 2", "Servidor 3", "Servidor 4"],
        ["Jumlah modul", "Kapasitas per modul", "Satuan kapasitas", "Slot DIMM", "Ukuran modul maksimum", "Kapasitas terpakai", "Cadangan atau tidak terpakai", "Kanal memori", "Jumlah VM", "Memori per VM", "Server 2", "Server 3", "Server 4"],
        ["Quantidade de módulos", "Capacidade por módulo", "Unidade de capacidade", "Soquetes DIMM", "Tamanho máximo do módulo", "Capacidade usada", "Reservada ou inutilizável", "Canais de memória", "Quantidade de VMs", "Memória por VM", "Servidor 2", "Servidor 3", "Servidor 4"],
    ),
    "metrics": L(
        ["Installed capacity", "Board maximum", "Used", "Utilization", "Remaining", "Usable after reserve", "Fleet sum", "VM demand", "VM headroom"],
        ["已装容量", "主板上限", "已用", "利用率", "剩余", "扣除预留后的可用", "集群合计", "虚拟机需求", "虚拟机余量"],
        ["Capacidad instalada", "Máximo de la placa", "Usada", "Utilización", "Restante", "Usable tras la reserva", "Suma de la flota", "Demanda de VM", "Margen de VM"],
        ["Kapasitas terpasang", "Batas papan", "Terpakai", "Utilisasi", "Sisa", "Dapat dipakai setelah cadangan", "Jumlah armada", "Kebutuhan VM", "Cadangan VM"],
        ["Capacidade instalada", "Máximo da placa", "Usada", "Utilização", "Restante", "Utilizável após a reserva", "Soma da frota", "Demanda de VM", "Margem de VM"],
    ),
    "about": L(
        ["<p>This page sizes one server or workstation from the modules you install: count times capacity per module. The board maximum is the slot count times the largest module that board accepts. Those two numbers are not the same. A 4-slot board that accepts 32 GB modules can hold 128 GB even when you only buy a 2×16 GB kit.</p><p>Used divided by installed is the utilization. Remaining is installed minus used. A reserve, such as hypervisor overhead you choose to keep free, is subtracted before the usable figure. The VM row is count times memory per VM, compared with that usable figure. It does not model overcommit, ballooning or Kubernetes requests.</p>"],
        ["<p>本页按实际安装的内存条计算一台服务器或工作站：条数乘以单条容量。主板上限是插槽数乘以这块板接受的最大单条容量。这两个数不是一回事。一块接受 32 GB 内存条的 4 插槽主板，上限是 128 GB，即使你现在只买了 2×16 GB。</p><p>利用率是已用除以已装。剩余是已装减去已用。预留（例如你打算留给虚拟化层的开销）先从可用容量里扣掉。虚拟机一行是数量乘以每台内存，再和可用容量比较。这里不做超分、气球驱动或 Kubernetes 请求规划。</p>"],
        ["<p>Esta página dimensiona un servidor o una estación a partir de los módulos instalados: cantidad por capacidad de cada módulo. El máximo de la placa es el número de ranuras por el módulo más grande que esa placa acepta. No son el mismo número. Una placa de 4 ranuras que acepta módulos de 32 GB puede llegar a 128 GB aunque hoy solo compre un kit de 2×16 GB.</p><p>La utilización es usada dividida por instalada. El resto es instalada menos usada. Una reserva, como la sobrecarga del hipervisor que decida dejar libre, se resta antes de la cifra usable. La fila de VM es cantidad por memoria de cada VM, comparada con esa cifra. No modela sobreasignación, ballooning ni solicitudes de Kubernetes.</p>"],
        ["<p>Halaman ini mengukur satu server atau workstation dari modul yang dipasang: jumlah kali kapasitas per modul. Batas papan adalah jumlah slot kali modul terbesar yang diterima papan itu. Keduanya tidak sama. Papan 4 slot yang menerima modul 32 GB dapat menampung 128 GB meskipun yang dibeli hari ini hanya kit 2×16 GB.</p><p>Utilisasi adalah terpakai dibagi terpasang. Sisa adalah terpasang dikurangi terpakai. Cadangan, misalnya overhead hypervisor yang sengaja disisakan, dikurangi sebelum angka yang dapat dipakai. Baris VM adalah jumlah kali memori per VM, dibandingkan dengan angka itu. Halaman ini tidak memodelkan overcommit, ballooning, atau request Kubernetes.</p>"],
        ["<p>Esta página dimensiona um servidor ou uma estação a partir dos módulos instalados: quantidade vezes a capacidade de cada módulo. O máximo da placa é o número de soquetes vezes o maior módulo que essa placa aceita. Não são o mesmo número. Uma placa de 4 soquetes que aceita módulos de 32 GB pode chegar a 128 GB mesmo que hoje só se compre um kit de 2×16 GB.</p><p>A utilização é usada dividida pela instalada. O restante é instalada menos usada. Uma reserva, como a sobrecarga do hipervisor que se decide deixar livre, sai antes do valor utilizável. A linha de VM é quantidade vezes a memória de cada VM, comparada com esse valor. Não modela overcommit, ballooning nem requests de Kubernetes.</p>"],
    ),
    "methodTitle": L("Capacity, utilization and VM method", "容量、利用率与虚拟机算法", "Método de capacidad, utilización y VM", "Metode kapasitas, utilisasi, dan VM", "Método de capacidade, utilização e VM"),
    "method": L(
        ["<p>Every capacity on this page uses the unit you select. Decimal GB, MB and TB are powers of 10. Binary GiB, MiB and TiB are powers of 2. The result prints both so a 16 GB label and a 14.90 GiB operating-system report can be matched.</p><div class=\"eq\">installed = module count × capacity per module<br>board maximum = DIMM slots × maximum module size<br>utilization = used / installed × 100%<br>remaining = installed − used<br>usable = installed − reserved<br>fleet = installed + server 2 + server 3 + server 4<br>VM demand = VM count × memory per VM</div><p>Blank extra servers are left out of the sum. A module count that does not divide by the channel count is flagged. That flag does not change the byte total. It only says the population is uneven.</p>"],
        ["<p>本页所有容量都用你选的单位。十进制 GB、MB、TB 是 10 的幂。二进制 GiB、MiB、TiB 是 2 的幂。结果同时给出两种单位，方便把标称 16 GB 和操作系统里大约 14.90 GiB 的报告对上。</p><div class=\"eq\">已装 = 条数 × 单条容量<br>主板上限 = DIMM 插槽数 × 最大单条容量<br>利用率 = 已用 / 已装 × 100%<br>剩余 = 已装 − 已用<br>可用 = 已装 − 预留<br>集群 = 已装 + 服务器 2 + 服务器 3 + 服务器 4<br>虚拟机需求 = 虚拟机数量 × 每台内存</div><p>留空的额外服务器不计入合计。条数不能被通道数整除时会提示。这个提示不改变字节数，只说明插法不均匀。</p>"],
        ["<p>Toda capacidad de esta página usa la unidad elegida. GB, MB y TB decimales son potencias de 10. GiB, MiB y TiB binarios son potencias de 2. El resultado imprime ambas para poder casar una etiqueta de 16 GB con un informe del sistema de unos 14,90 GiB.</p><div class=\"eq\">instalada = número de módulos × capacidad por módulo<br>máximo de placa = ranuras DIMM × tamaño máximo de módulo<br>utilización = usada / instalada × 100%<br>resto = instalada − usada<br>usable = instalada − reservada<br>flota = instalada + servidor 2 + servidor 3 + servidor 4<br>demanda de VM = número de VM × memoria por VM</div><p>Los servidores extra en blanco no entran en la suma. Si el número de módulos no se divide entre los canales, aparece un aviso. Ese aviso no cambia el total de bytes. Solo indica que la población no es uniforme.</p>"],
        ["<p>Semua kapasitas di halaman ini memakai satuan yang dipilih. GB, MB, dan TB desimal adalah pangkat 10. GiB, MiB, dan TiB biner adalah pangkat 2. Hasil mencetak keduanya supaya label 16 GB dapat dicocokkan dengan laporan sistem sekitar 14,90 GiB.</p><div class=\"eq\">terpasang = jumlah modul × kapasitas per modul<br>batas papan = slot DIMM × ukuran modul maksimum<br>utilisasi = terpakai / terpasang × 100%<br>sisa = terpasang − terpakai<br>dapat dipakai = terpasang − cadangan<br>armada = terpasang + server 2 + server 3 + server 4<br>kebutuhan VM = jumlah VM × memori per VM</div><p>Server tambahan yang kosong tidak masuk jumlah. Jika jumlah modul tidak habis dibagi kanal, muncul tanda. Tanda itu tidak mengubah jumlah byte. Tanda itu hanya menyatakan populasi tidak rata.</p>"],
        ["<p>Toda capacidade nesta página usa a unidade escolhida. GB, MB e TB decimais são potências de 10. GiB, MiB e TiB binários são potências de 2. O resultado imprime os dois para casar um rótulo de 16 GB com um relatório do sistema de cerca de 14,90 GiB.</p><div class=\"eq\">instalada = quantidade de módulos × capacidade por módulo<br>máximo da placa = soquetes DIMM × tamanho máximo do módulo<br>utilização = usada / instalada × 100%<br>restante = instalada − usada<br>utilizável = instalada − reservada<br>frota = instalada + servidor 2 + servidor 3 + servidor 4<br>demanda de VM = quantidade de VMs × memória por VM</div><p>Servidores extras em branco ficam fora da soma. Se a quantidade de módulos não se divide pelos canais, surge um aviso. Esse aviso não muda o total de bytes. Ele só diz que a população não é uniforme.</p>"],
    ),
    "faqs": L(
        [
            ("Why do 16 GB on the label and the operating system disagree?", "A decimal 16 GB module is 16×10^9 bytes, about 14.90 GiB. A binary 16 GiB module is 16×2^30 bytes, about 17.18 GB. This page prints both for the same byte count."),
            ("Does the board maximum assume every slot is full?", "Yes. It is slot count times the maximum module size, whether or not those slots have a module today. Installed capacity only counts the modules you entered."),
            ("When does the VM row become a warning?", "When VM count times memory per VM is larger than installed minus the reserve. The warning means the simple plan does not fit. It is not a hypervisor overcommit calculation."),
            ("Do the extra server fields change this motherboard?", "No. Server 2, 3 and 4 are other nodes. The fleet sum adds them to this server. Slot count, module size and the VM comparison stay on this server."),
            ("What does an uneven channel population change?", "Nothing in the byte total. Memory controllers prefer the same number of modules on each channel. The flag appears when the module count does not divide by the channel count."),
        ],
        [
            ("标称 16 GB 和操作系统里的数字为什么对不上？", "十进制 16 GB 是 16×10^9 字节，大约 14.90 GiB。二进制 16 GiB 是 16×2^30 字节，大约 17.18 GB。本页对同一个字节数同时打印两种单位。"),
            ("主板上限是不是假设每个插槽都插满？", "是的。它等于插槽数乘以最大单条容量，不管这些插槽今天有没有内存条。已装容量只计算你填入的内存条。"),
            ("虚拟机一行什么时候会报警？", "当虚拟机数量乘以每台内存大于已装容量减去预留时。这个提示表示简单规划放不下，不是虚拟化超分计算。"),
            ("额外的服务器会改变这块主板吗？", "不会。服务器 2、3、4 是其他节点。集群合计把它们加到本机上。插槽、单条容量和虚拟机比较仍然只针对本机。"),
            ("通道插得不均匀会改变容量吗？", "不改变字节数。内存控制器更希望每个通道上的内存条数量相同。条数不能被通道数整除时才会出现提示。"),
        ],
        [
            ("¿Por qué 16 GB de la etiqueta no coinciden con el sistema?", "Un módulo de 16 GB decimales son 16×10^9 bytes, unos 14,90 GiB. Un módulo de 16 GiB binarios son 16×2^30 bytes, unos 17,18 GB. Esta página imprime ambos para el mismo número de bytes."),
            ("¿El máximo de la placa supone que todas las ranuras están llenas?", "Sí. Es el número de ranuras por el tamaño máximo de módulo, haya o no un módulo hoy. La capacidad instalada solo cuenta los módulos que introdujo."),
            ("¿Cuándo avisa la fila de máquinas virtuales?", "Cuando el número de VM por la memoria de cada una supera la instalada menos la reserva. El aviso dice que el plan simple no cabe. No es un cálculo de sobreasignación del hipervisor."),
            ("¿Los servidores extra cambian esta placa?", "No. Los servidores 2, 3 y 4 son otros nodos. La suma de la flota los añade a este servidor. Las ranuras, el tamaño del módulo y la comparación de VM siguen en este servidor."),
            ("¿Qué cambia una población de canales desigual?", "Nada en el total de bytes. Los controladores prefieren el mismo número de módulos en cada canal. El aviso aparece cuando el número de módulos no se divide entre los canales."),
        ],
        [
            ("Mengapa 16 GB di label tidak sama dengan angka sistem operasi?", "Modul 16 GB desimal adalah 16×10^9 byte, sekitar 14,90 GiB. Modul 16 GiB biner adalah 16×2^30 byte, sekitar 17,18 GB. Halaman ini mencetak keduanya untuk jumlah byte yang sama."),
            ("Apakah batas papan menganggap setiap slot terisi?", "Ya. Batas itu jumlah slot kali ukuran modul maksimum, baik slot itu berisi modul hari ini maupun tidak. Kapasitas terpasang hanya menghitung modul yang diisi."),
            ("Kapan baris VM memberi peringatan?", "Ketika jumlah VM kali memori per VM lebih besar daripada terpasang dikurangi cadangan. Peringatan itu berarti rencana sederhana tidak muat. Ini bukan hitungan overcommit hypervisor."),
            ("Apakah server tambahan mengubah papan ini?", "Tidak. Server 2, 3, dan 4 adalah simpul lain. Jumlah armada menambahkan mereka ke server ini. Slot, ukuran modul, dan perbandingan VM tetap pada server ini."),
            ("Apa yang berubah jika populasi kanal tidak rata?", "Tidak ada pada jumlah byte. Pengontrol memori lebih suka jumlah modul yang sama di setiap kanal. Tanda muncul ketika jumlah modul tidak habis dibagi jumlah kanal."),
        ],
        [
            ("Por que 16 GB do rótulo não batem com o sistema?", "Um módulo de 16 GB decimais tem 16×10^9 bytes, cerca de 14,90 GiB. Um módulo de 16 GiB binários tem 16×2^30 bytes, cerca de 17,18 GB. Esta página imprime os dois para a mesma quantidade de bytes."),
            ("O máximo da placa supõe que todos os soquetes estão cheios?", "Sim. É o número de soquetes vezes o tamanho máximo do módulo, com ou sem módulo hoje. A capacidade instalada só conta os módulos informados."),
            ("Quando a linha de VM vira um aviso?", "Quando a quantidade de VMs vezes a memória de cada uma passa da instalada menos a reserva. O aviso diz que o plano simples não cabe. Não é um cálculo de overcommit do hipervisor."),
            ("Os servidores extras mudam esta placa?", "Não. Os servidores 2, 3 e 4 são outros nós. A soma da frota os adiciona a este servidor. Soquetes, tamanho do módulo e a comparação de VM continuam neste servidor."),
            ("O que muda uma população de canais desigual?", "Nada no total de bytes. Os controladores preferem o mesmo número de módulos em cada canal. O aviso aparece quando a quantidade de módulos não se divide pelos canais."),
        ],
    ),
    "links": L(
        [
            ("memory-bandwidth-calculator", "Send the channel count into the memory bandwidth calculator."),
            ("ram-latency-calculator", "Open the DDR latency calculator for the kit you are comparing."),
            ("raid-storage-capacity-calculator", "Size the disks that sit beside this RAM."),
            ("network-rack-power-cooling-calculator", "Turn the server count into rack power and cooling once the watts are known."),
        ],
        [
            ("memory-bandwidth-calculator", "把通道数送入内存带宽计算器。"),
            ("ram-latency-calculator", "打开 DDR 延迟计算器，比较手头的套条。"),
            ("raid-storage-capacity-calculator", "计算和这组内存放在一起的硬盘容量。"),
            ("network-rack-power-cooling-calculator", "功耗确定之后，把服务器数量换成机柜电力与制冷。"),
        ],
        [
            ("memory-bandwidth-calculator", "Envíe el número de canales a la calculadora de ancho de banda."),
            ("ram-latency-calculator", "Abra la calculadora de latencia DDR para el kit que está comparando."),
            ("raid-storage-capacity-calculator", "Dimensione los discos que acompañan a esta RAM."),
            ("network-rack-power-cooling-calculator", "Convierta el número de servidores en energía y refrigeración del rack cuando ya conozca los vatios."),
        ],
        [
            ("memory-bandwidth-calculator", "Kirim jumlah kanal ke kalkulator bandwidth memori."),
            ("ram-latency-calculator", "Buka kalkulator latensi DDR untuk kit yang sedang dibandingkan."),
            ("raid-storage-capacity-calculator", "Ukur disk yang berada di samping RAM ini."),
            ("network-rack-power-cooling-calculator", "Ubah jumlah server menjadi daya dan pendinginan rak setelah watt diketahui."),
        ],
        [
            ("memory-bandwidth-calculator", "Envie a quantidade de canais para a calculadora de largura de banda."),
            ("ram-latency-calculator", "Abra a calculadora de latência DDR do kit que está comparando."),
            ("raid-storage-capacity-calculator", "Dimensione os discos que ficam ao lado desta RAM."),
            ("network-rack-power-cooling-calculator", "Converta a quantidade de servidores em energia e resfriamento do rack quando os watts forem conhecidos."),
        ],
    ),
}

BW = {
    "title": L("Memory Bandwidth Calculator | DDR MT/s and Channels", "内存带宽计算器 | DDR 的 MT/s 与通道", "Calculadora de ancho de banda de memoria | MT/s y canales DDR", "Kalkulator bandwidth memori | MT/s dan kanal DDR", "Calculadora de largura de banda de memória | MT/s e canais DDR"),
    "description": L(
        "Theoretical DDR bandwidth is transfer rate times bus width times channels, divided by 8. DDR5-5600 dual channel on a 64-bit bus is 89.60 GB/s.",
        "DDR 理论带宽等于传输速率乘以总线位宽再乘以通道数，然后除以 8。64 位总线、双通道的 DDR5-5600 是 89.60 GB/s。",
        "El ancho de banda teórico DDR es la tasa por el ancho del bus por los canales, dividido entre 8. DDR5-5600 de doble canal y bus de 64 bits son 89,60 GB/s.",
        "Bandwidth DDR teoretis adalah laju transfer kali lebar bus kali kanal, dibagi 8. DDR5-5600 kanal ganda pada bus 64-bit adalah 89,60 GB/s.",
        "A largura de banda teórica DDR é a taxa vezes a largura do barramento vezes os canais, dividida por 8. DDR5-5600 de canal duplo em barramento de 64 bits é 89,60 GB/s.",
    ),
    "eyebrow": L("MEMORY", "内存", "MEMORIA", "MEMORI", "MEMÓRIA"),
    "h1": L("Memory Bandwidth & Channel Calculator", "内存带宽与通道计算器", "Calculadora de ancho de banda y canales de memoria", "Kalkulator bandwidth dan kanal memori", "Calculadora de largura de banda e canais de memória"),
    "lede": L(
        "Read the theoretical bytes per second for DDR4 or DDR5, then the time to move a data size at that rate.",
        "读取 DDR4 或 DDR5 的理论每秒字节数，再看按这个速率搬完一份数据要多久。",
        "Lea los bytes teóricos por segundo de DDR4 o DDR5 y el tiempo para mover un tamaño de datos a esa tasa.",
        "Baca byte teoretis per detik untuk DDR4 atau DDR5, lalu waktu untuk memindahkan suatu ukuran data pada laju itu.",
        "Leia os bytes teóricos por segundo de DDR4 ou DDR5 e o tempo para mover um tamanho de dados nessa taxa.",
    ),
    "presets": L(
        [("ddr4-3200", "DDR4-3200 dual"), ("ddr4-3600", "DDR4-3600 dual"), ("ddr5-4800", "DDR5-4800 dual"), ("ddr5-5600", "DDR5-5600 dual"), ("ddr5-6000", "DDR5-6000 dual"), ("ddr5-6400", "DDR5-6400 dual"), ("ddr5-8000", "DDR5-8000 dual"), ("server-8ch", "DDR5-4800 eight-channel")],
        [("ddr4-3200", "DDR4-3200 双通道"), ("ddr4-3600", "DDR4-3600 双通道"), ("ddr5-4800", "DDR5-4800 双通道"), ("ddr5-5600", "DDR5-5600 双通道"), ("ddr5-6000", "DDR5-6000 双通道"), ("ddr5-6400", "DDR5-6400 双通道"), ("ddr5-8000", "DDR5-8000 双通道"), ("server-8ch", "DDR5-4800 八通道")],
        [("ddr4-3200", "DDR4-3200 doble"), ("ddr4-3600", "DDR4-3600 doble"), ("ddr5-4800", "DDR5-4800 doble"), ("ddr5-5600", "DDR5-5600 doble"), ("ddr5-6000", "DDR5-6000 doble"), ("ddr5-6400", "DDR5-6400 doble"), ("ddr5-8000", "DDR5-8000 doble"), ("server-8ch", "DDR5-4800 ocho canales")],
        [("ddr4-3200", "DDR4-3200 ganda"), ("ddr4-3600", "DDR4-3600 ganda"), ("ddr5-4800", "DDR5-4800 ganda"), ("ddr5-5600", "DDR5-5600 ganda"), ("ddr5-6000", "DDR5-6000 ganda"), ("ddr5-6400", "DDR5-6400 ganda"), ("ddr5-8000", "DDR5-8000 ganda"), ("server-8ch", "DDR5-4800 delapan kanal")],
        [("ddr4-3200", "DDR4-3200 duplo"), ("ddr4-3600", "DDR4-3600 duplo"), ("ddr5-4800", "DDR5-4800 duplo"), ("ddr5-5600", "DDR5-5600 duplo"), ("ddr5-6000", "DDR5-6000 duplo"), ("ddr5-6400", "DDR5-6400 duplo"), ("ddr5-8000", "DDR5-8000 duplo"), ("server-8ch", "DDR5-4800 oito canais")],
    ),
    "groups": L(
        ["Transfer rate and bus", "Data to move"],
        ["传输速率和总线", "要搬运的数据"],
        ["Tasa de transferencia y bus", "Datos a mover"],
        ["Laju transfer dan bus", "Data yang dipindahkan"],
        ["Taxa de transferência e barramento", "Dados a mover"],
    ),
    "labels": L(
        ["Transfer rate", "Bus width", "Channels", "Data size", "Data unit", "Actual bandwidth, optional"],
        ["传输速率", "总线位宽", "通道数", "数据量", "数据单位", "实际带宽（可选）"],
        ["Tasa de transferencia", "Ancho del bus", "Canales", "Tamaño de datos", "Unidad de datos", "Ancho real, opcional"],
        ["Laju transfer", "Lebar bus", "Kanal", "Ukuran data", "Satuan data", "Bandwidth aktual, opsional"],
        ["Taxa de transferência", "Largura do barramento", "Canais", "Tamanho dos dados", "Unidade dos dados", "Largura real, opcional"],
    ),
    "metrics": L(
        ["Theoretical bandwidth", "Decimal megabytes per second", "Binary gibibytes per second", "Time at the theoretical rate", "Utilization", "Time at the actual rate"],
        ["理论带宽", "十进制 MB/s", "二进制 GiB/s", "按理论速率的时间", "利用率", "按实际速率的时间"],
        ["Ancho de banda teórico", "Megabytes decimales por segundo", "Gibibytes binarios por segundo", "Tiempo a la tasa teórica", "Utilización", "Tiempo a la tasa real"],
        ["Bandwidth teoretis", "Megabyte desimal per detik", "Gibibyte biner per detik", "Waktu pada laju teoretis", "Utilisasi", "Waktu pada laju aktual"],
        ["Largura de banda teórica", "Megabytes decimais por segundo", "Gibibytes binários por segundo", "Tempo na taxa teórica", "Utilização", "Tempo na taxa real"],
    ),
    "about": L(
        ["<p>The headline number is theoretical peak bandwidth. A DDR5-5600 dual-channel kit on a 64-bit bus moves 5600 million transfers per second, 8 bytes per transfer, on two channels: 89.60 decimal GB/s. A running system is lower because the controller, the protocol and the access pattern do not keep the bus full.</p><p>Channel count is 1, 2, 4, 8 or 12. Twelve-channel is included for platforms that publish that width. The calculator multiplies by the count you select. It does not know whether those channels are populated.</p>"],
        ["<p>主结果是理论峰值带宽。64 位总线上的双通道 DDR5-5600，每秒 5600 百万次传输，每次 8 字节，两条通道，得到十进制 89.60 GB/s。真实系统会更低，因为控制器、协议和访问方式不会让总线一直占满。</p><p>通道数可以是 1、2、4、8 或 12。十二通道留给公布了这个宽度的平台。计算器只按你选的通道数相乘，并不知道这些通道是否真的插满。</p>"],
        ["<p>La cifra principal es el pico teórico. Un kit DDR5-5600 de doble canal en un bus de 64 bits hace 5600 millones de transferencias por segundo, 8 bytes por transferencia, en dos canales: 89,60 GB/s decimales. Un sistema en marcha queda por debajo porque el controlador, el protocolo y el patrón de acceso no mantienen el bus lleno.</p><p>Los canales son 1, 2, 4, 8 o 12. Doce canales cubre plataformas que publican esa anchura. La calculadora multiplica por el número elegido. No sabe si esos canales están poblados.</p>"],
        ["<p>Angka utama adalah puncak teoretis. Kit DDR5-5600 kanal ganda pada bus 64-bit memindahkan 5600 juta transfer per detik, 8 byte tiap transfer, pada dua kanal: 89,60 GB/s desimal. Sistem yang sedang berjalan lebih rendah karena pengontrol, protokol, dan pola akses tidak membuat bus selalu penuh.</p><p>Jumlah kanal adalah 1, 2, 4, 8, atau 12. Dua belas kanal disediakan untuk platform yang menerbitkan lebar itu. Kalkulator mengalikan jumlah yang dipilih. Kalkulator tidak mengetahui apakah kanal itu terisi.</p>"],
        ["<p>O número principal é o pico teórico. Um kit DDR5-5600 de canal duplo em barramento de 64 bits faz 5600 milhões de transferências por segundo, 8 bytes por transferência, em dois canais: 89,60 GB/s decimais. Um sistema em uso fica abaixo disso porque o controlador, o protocolo e o padrão de acesso não mantêm o barramento cheio.</p><p>Os canais são 1, 2, 4, 8 ou 12. Doze canais cobre plataformas que publicam essa largura. A calculadora multiplica pela quantidade escolhida. Ela não sabe se esses canais estão populados.</p>"],
    ),
    "methodTitle": L("Bandwidth and transfer-time method", "带宽与传输时间算法", "Método de ancho de banda y tiempo", "Metode bandwidth dan waktu transfer", "Método de largura de banda e tempo"),
    "method": L(
        ["<p>One transfer on a 64-bit bus moves 8 bytes. The formula keeps the bus width in bits and divides by 8 so a 32-bit bus is handled the same way.</p><div class=\"eq\">MB/s = transfer rate (MT/s) × bus width (bits) × channels / 8<br>GB/s = MB/s / 1000<br>GiB/s = (MB/s × 10^6) / 2^30<br>time = data bytes / bytes per second</div><p>GB/s on this page is decimal, matching the usual memory-bandwidth quote. GiB/s divides the same byte rate by 2^30. If you enter an actual MB/s, utilization is actual divided by theoretical. Transfer time then uses that actual rate. Leave it blank to stay on the theoretical line.</p>"],
        ["<p>64 位总线上一次传输搬 8 字节。公式保留位宽再除以 8，所以 32 位总线用同一条式子。</p><div class=\"eq\">MB/s = 传输速率 (MT/s) × 总线位宽 (bit) × 通道数 / 8<br>GB/s = MB/s / 1000<br>GiB/s = (MB/s × 10^6) / 2^30<br>时间 = 数据字节 / 每秒字节</div><p>本页的 GB/s 是十进制，和常见的内存带宽标称一致。GiB/s 把同一个字节速率除以 2^30。如果填了实际 MB/s，利用率就是实际除以理论，传输时间改用实际速率。留空则一直用理论值。</p>"],
        ["<p>Una transferencia en un bus de 64 bits mueve 8 bytes. La fórmula conserva el ancho en bits y divide entre 8, así que un bus de 32 bits usa la misma expresión.</p><div class=\"eq\">MB/s = tasa (MT/s) × ancho del bus (bits) × canales / 8<br>GB/s = MB/s / 1000<br>GiB/s = (MB/s × 10^6) / 2^30<br>tiempo = bytes de datos / bytes por segundo</div><p>GB/s en esta página es decimal, como la cita habitual de ancho de banda. GiB/s divide la misma tasa de bytes entre 2^30. Si introduce MB/s reales, la utilización es real dividido entre teórico y el tiempo usa esa tasa. Déjelo vacío para quedarse en la línea teórica.</p>"],
        ["<p>Satu transfer pada bus 64-bit memindahkan 8 byte. Rumus menyimpan lebar dalam bit lalu membagi 8, jadi bus 32-bit memakai rumus yang sama.</p><div class=\"eq\">MB/s = laju transfer (MT/s) × lebar bus (bit) × kanal / 8<br>GB/s = MB/s / 1000<br>GiB/s = (MB/s × 10^6) / 2^30<br>waktu = byte data / byte per detik</div><p>GB/s di halaman ini desimal, sesuai kutipan bandwidth memori yang umum. GiB/s membagi laju byte yang sama dengan 2^30. Jika MB/s aktual diisi, utilisasi adalah aktual dibagi teoretis dan waktu memakai laju itu. Kosongkan untuk tetap pada garis teoretis.</p>"],
        ["<p>Uma transferência num barramento de 64 bits move 8 bytes. A fórmula guarda a largura em bits e divide por 8, então um barramento de 32 bits usa a mesma expressão.</p><div class=\"eq\">MB/s = taxa (MT/s) × largura do barramento (bits) × canais / 8<br>GB/s = MB/s / 1000<br>GiB/s = (MB/s × 10^6) / 2^30<br>tempo = bytes de dados / bytes por segundo</div><p>GB/s nesta página é decimal, como a citação habitual de largura de banda. GiB/s divide a mesma taxa de bytes por 2^30. Se informar MB/s reais, a utilização é real dividido pelo teórico e o tempo usa essa taxa. Deixe em branco para permanecer na linha teórica.</p>"],
    ),
    "faqs": L(
        [
            ("Why is DDR5-5600 dual channel shown as 89.60 GB/s?", "5600 × 64 × 2 / 8 = 89600 decimal MB/s. Divide by 1000 and the quote is 89.60 GB/s. The binary figure for the same bytes per second is about 83.45 GiB/s."),
            ("Does this include the memory controller?", "No. The formula is the bus peak. Command overhead, refresh, a busy controller and a random access pattern all reduce what an application measures."),
            ("When is 32-bit the right bus width?", "Use 32-bit only when the channel you are counting is 32 bits wide. A normal desktop DIMM channel is 64 bits. A 32-bit selection halves the byte rate."),
            ("What does the optional actual bandwidth change?", "Utilization becomes actual MB/s divided by the theoretical MB/s. The second transfer time uses the actual rate. The headline GB/s stays theoretical."),
            ("Does an empty channel still multiply the result?", "Only if you leave it in the channel count. The calculator trusts the count you select. An unpopulated channel should be removed from that count."),
        ],
        [
            ("DDR5-5600 双通道为什么是 89.60 GB/s？", "5600 × 64 × 2 / 8 = 89600 十进制 MB/s。再除以 1000 就是 89.60 GB/s。同一每秒字节数的二进制大约是 83.45 GiB/s。"),
            ("这个数包含内存控制器吗？", "不包含。公式是总线峰值。命令开销、刷新、控制器繁忙和随机访问都会让应用程序测到的值更低。"),
            ("什么时候该选 32 位总线？", "只有你计算的那条通道本身是 32 位时才选。普通台式机 DIMM 通道是 64 位。选 32 位会把字节速率减半。"),
            ("可选的实际带宽会改变什么？", "利用率变成实际 MB/s 除以理论 MB/s。第二行传输时间改用实际速率。标题上的 GB/s 仍然是理论值。"),
            ("空着的通道还会乘进结果吗？", "只有你把它留在通道数里才会。计算器相信你选的数量。没有插内存的通道应从通道数里去掉。"),
        ],
        [
            ("¿Por qué DDR5-5600 de doble canal sale como 89,60 GB/s?", "5600 × 64 × 2 / 8 = 89600 MB/s decimales. Al dividir entre 1000 la cita es 89,60 GB/s. La cifra binaria de los mismos bytes por segundo es unos 83,45 GiB/s."),
            ("¿Esto incluye el controlador de memoria?", "No. La fórmula es el pico del bus. La sobrecarga de comandos, el refresco, un controlador ocupado y un acceso aleatorio bajan lo que mide una aplicación."),
            ("¿Cuándo corresponde un bus de 32 bits?", "Úselo solo cuando el canal que cuenta mide 32 bits. Un canal DIMM de escritorio normal es de 64 bits. Elegir 32 bits reduce la tasa de bytes a la mitad."),
            ("¿Qué cambia el ancho de banda real opcional?", "La utilización pasa a ser MB/s reales divididos entre los MB/s teóricos. El segundo tiempo usa la tasa real. El GB/s del titular sigue siendo teórico."),
            ("¿Un canal vacío sigue multiplicando el resultado?", "Solo si lo deja dentro del número de canales. La calculadora confía en el número elegido. Un canal sin módulos debe salir de esa cuenta."),
        ],
        [
            ("Mengapa DDR5-5600 kanal ganda tampil sebagai 89,60 GB/s?", "5600 × 64 × 2 / 8 = 89600 MB/s desimal. Bagi 1000 dan kutipannya 89,60 GB/s. Angka biner untuk byte per detik yang sama sekitar 83,45 GiB/s."),
            ("Apakah ini sudah termasuk pengontrol memori?", "Tidak. Rumus ini puncak bus. Overhead perintah, refresh, pengontrol yang sibuk, dan akses acak menurunkan angka yang diukur aplikasi."),
            ("Kapan lebar bus 32-bit yang tepat?", "Pakai 32-bit hanya jika kanal yang dihitung memang 32 bit. Kanal DIMM desktop biasa adalah 64 bit. Memilih 32-bit memotong laju byte menjadi setengah."),
            ("Apa yang diubah bandwidth aktual opsional?", "Utilisasi menjadi MB/s aktual dibagi MB/s teoretis. Waktu transfer kedua memakai laju aktual. GB/s utama tetap teoretis."),
            ("Apakah kanal kosong tetap mengalikan hasil?", "Hanya jika kanal itu masih masuk dalam jumlah kanal. Kalkulator percaya jumlah yang dipilih. Kanal yang tidak terisi harus dikeluarkan dari jumlah itu."),
        ],
        [
            ("Por que DDR5-5600 de canal duplo aparece como 89,60 GB/s?", "5600 × 64 × 2 / 8 = 89600 MB/s decimais. Divida por 1000 e a citação é 89,60 GB/s. O valor binário dos mesmos bytes por segundo é cerca de 83,45 GiB/s."),
            ("Isto inclui o controlador de memória?", "Não. A fórmula é o pico do barramento. Overhead de comando, refresh, um controlador ocupado e um acesso aleatório reduzem o que um aplicativo mede."),
            ("Quando a largura de 32 bits é a correta?", "Use 32 bits só quando o canal contado tem 32 bits. Um canal DIMM comum de desktop tem 64 bits. Escolher 32 bits corta a taxa de bytes pela metade."),
            ("O que a largura de banda real opcional muda?", "A utilização passa a ser MB/s reais divididos pelos MB/s teóricos. O segundo tempo usa a taxa real. O GB/s do título continua teórico."),
            ("Um canal vazio ainda multiplica o resultado?", "Só se ele continuar na quantidade de canais. A calculadora confia na quantidade escolhida. Um canal sem módulos deve sair dessa conta."),
        ],
    ),
    "links": L(
        [
            ("ram-latency-calculator", "Keep this MT/s and read the first-word latency."),
            ("ram-capacity-calculator", "Send the channel count back to the capacity plan."),
            ("raid-storage-capacity-calculator", "Size the storage that this memory will feed."),
            ("ups-capacity-battery-runtime-calculator", "Estimate UPS runtime once the server watts are known."),
        ],
        [
            ("ram-latency-calculator", "沿用这个 MT/s，读取首字延迟。"),
            ("ram-capacity-calculator", "把通道数送回容量规划。"),
            ("raid-storage-capacity-calculator", "计算这组内存要喂给的存储容量。"),
            ("ups-capacity-battery-runtime-calculator", "服务器功耗确定之后，估算 UPS 续航。"),
        ],
        [
            ("ram-latency-calculator", "Conserve estos MT/s y lea la latencia de la primera palabra."),
            ("ram-capacity-calculator", "Devuelva el número de canales al plan de capacidad."),
            ("raid-storage-capacity-calculator", "Dimensione el almacenamiento que alimentará esta memoria."),
            ("ups-capacity-battery-runtime-calculator", "Estime la autonomía del UPS cuando ya conozca los vatios del servidor."),
        ],
        [
            ("ram-latency-calculator", "Pertahankan MT/s ini dan baca latensi kata pertama."),
            ("ram-capacity-calculator", "Kembalikan jumlah kanal ke rencana kapasitas."),
            ("raid-storage-capacity-calculator", "Ukur penyimpanan yang akan diisi memori ini."),
            ("ups-capacity-battery-runtime-calculator", "Perkirakan waktu UPS setelah watt server diketahui."),
        ],
        [
            ("ram-latency-calculator", "Mantenha estes MT/s e leia a latência da primeira palavra."),
            ("ram-capacity-calculator", "Devolva a quantidade de canais ao plano de capacidade."),
            ("raid-storage-capacity-calculator", "Dimensione o armazenamento que esta memória vai alimentar."),
            ("ups-capacity-battery-runtime-calculator", "Estime a autonomia do UPS quando os watts do servidor forem conhecidos."),
        ],
    ),
}

LAT = {
    "title": L("RAM Latency Calculator | CAS Nanoseconds and DDR Clock", "内存延迟计算器 | CAS 纳秒与 DDR 时钟", "Calculadora de latencia de RAM | Nanosegundos CAS y reloj DDR", "Kalkulator latensi RAM | Nanodetik CAS dan jam DDR", "Calculadora de latência de RAM | Nanossegundos CAS e clock DDR"),
    "description": L(
        "First-word CAS latency is CL times 2000 divided by the data rate in MT/s. CL40 at DDR5-5600 is 14.29 ns, and the memory clock is 2800 MHz.",
        "首字 CAS 延迟等于 CL 乘以 2000 再除以 MT/s 数据速率。DDR5-5600 的 CL40 是 14.29 ns，内存时钟是 2800 MHz。",
        "La latencia CAS de la primera palabra es CL por 2000 dividido entre la tasa en MT/s. CL40 en DDR5-5600 son 14,29 ns, y el reloj de la memoria es 2800 MHz.",
        "Latensi CAS kata pertama adalah CL kali 2000 dibagi laju data dalam MT/s. CL40 pada DDR5-5600 adalah 14,29 ns, dan jam memorinya 2800 MHz.",
        "A latência CAS da primeira palavra é CL vezes 2000 dividido pela taxa em MT/s. CL40 em DDR5-5600 é 14,29 ns, e o clock da memória é 2800 MHz.",
    ),
    "eyebrow": L("MEMORY", "内存", "MEMORIA", "MEMORI", "MEMÓRIA"),
    "h1": L("RAM Latency & DDR Speed Calculator", "内存延迟与 DDR 速率计算器", "Calculadora de latencia de RAM y velocidad DDR", "Kalkulator latensi RAM dan kecepatan DDR", "Calculadora de latência de RAM e velocidade DDR"),
    "lede": L(
        "Turn CAS, tRCD, tRP and tRAS into nanoseconds, and read the memory clock that sits under a DDR transfer rate.",
        "把 CAS、tRCD、tRP 和 tRAS 换成纳秒，并读出 DDR 传输速率下面的内存时钟。",
        "Pase CAS, tRCD, tRP y tRAS a nanosegundos y lea el reloj de memoria que hay bajo una tasa de transferencia DDR.",
        "Ubah CAS, tRCD, tRP, dan tRAS menjadi nanodetik, lalu baca jam memori di bawah laju transfer DDR.",
        "Passe CAS, tRCD, tRP e tRAS para nanossegundos e leia o clock de memória que fica sob uma taxa de transferência DDR.",
    ),
    "presets": L(
        [("ddr4-3200-cl16", "DDR4-3200 CL16"), ("ddr4-3600-cl18", "DDR4-3600 CL18"), ("ddr5-4800-cl40", "DDR5-4800 CL40"), ("ddr5-5600-cl40", "DDR5-5600 CL40"), ("ddr5-6000-cl30", "DDR5-6000 CL30")],
        [("ddr4-3200-cl16", "DDR4-3200 CL16"), ("ddr4-3600-cl18", "DDR4-3600 CL18"), ("ddr5-4800-cl40", "DDR5-4800 CL40"), ("ddr5-5600-cl40", "DDR5-5600 CL40"), ("ddr5-6000-cl30", "DDR5-6000 CL30")],
        [("ddr4-3200-cl16", "DDR4-3200 CL16"), ("ddr4-3600-cl18", "DDR4-3600 CL18"), ("ddr5-4800-cl40", "DDR5-4800 CL40"), ("ddr5-5600-cl40", "DDR5-5600 CL40"), ("ddr5-6000-cl30", "DDR5-6000 CL30")],
        [("ddr4-3200-cl16", "DDR4-3200 CL16"), ("ddr4-3600-cl18", "DDR4-3600 CL18"), ("ddr5-4800-cl40", "DDR5-4800 CL40"), ("ddr5-5600-cl40", "DDR5-5600 CL40"), ("ddr5-6000-cl30", "DDR5-6000 CL30")],
        [("ddr4-3200-cl16", "DDR4-3200 CL16"), ("ddr4-3600-cl18", "DDR4-3600 CL18"), ("ddr5-4800-cl40", "DDR5-4800 CL40"), ("ddr5-5600-cl40", "DDR5-5600 CL40"), ("ddr5-6000-cl30", "DDR5-6000 CL30")],
    ),
    "groups": L(["Data rate", "Primary timings"], ["数据速率", "主要时序"], ["Tasa de datos", "Tiempos principales"], ["Laju data", "Timing utama"], ["Taxa de dados", "Tempos principais"]),
    "labels": L(
        ["Data rate", "CAS latency (CL)", "tRCD", "tRP", "tRAS"],
        ["数据速率", "CAS 延迟 (CL)", "tRCD", "tRP", "tRAS"],
        ["Tasa de datos", "Latencia CAS (CL)", "tRCD", "tRP", "tRAS"],
        ["Laju data", "Latensi CAS (CL)", "tRCD", "tRP", "tRAS"],
        ["Taxa de dados", "Latência CAS (CL)", "tRCD", "tRP", "tRAS"],
    ),
    "metrics": L(
        ["First-word CAS latency", "tRCD", "tRP", "tRAS", "Memory clock"],
        ["首字 CAS 延迟", "tRCD", "tRP", "tRAS", "内存时钟"],
        ["Latencia CAS de la primera palabra", "tRCD", "tRP", "tRAS", "Reloj de la memoria"],
        ["Latensi CAS kata pertama", "tRCD", "tRP", "tRAS", "Jam memori"],
        ["Latência CAS da primeira palavra", "tRCD", "tRP", "tRAS", "Clock da memória"],
    ),
    "about": L(
        ["<p>A DDR kit is sold with a transfer rate and a set of cycle counts. CL40 at DDR5-5600 is not a slower kit than CL16 at DDR4-3200 until both are converted to time. This page does that conversion with one clock: each cycle is 2000 / MT/s nanoseconds.</p><p>The comparison table keeps a few DDR4 and DDR5 kits side by side. A tighter CL at a lower MT/s can match, or beat, a looser CL at a higher MT/s on first-word latency. The higher MT/s still moves more bytes per second. Latency and bandwidth answer different questions.</p>"],
        ["<p>一套 DDR 内存同时标着传输速率和一组周期数。在都换成时间之前，不能说 DDR5-5600 的 CL40 就比 DDR4-3200 的 CL16 更慢。本页用同一个时钟做换算：每个周期是 2000 / MT/s 纳秒。</p><p>对照表把几套 DDR4 和 DDR5 放在一起。较低 MT/s 上更紧的 CL，首字延迟可以打平甚至短于较高 MT/s 上更松的 CL。更高的 MT/s 每秒仍然搬更多字节。延迟和带宽回答的是不同的问题。</p>"],
        ["<p>Un kit DDR se vende con una tasa de transferencia y unos recuentos de ciclos. CL40 en DDR5-5600 no es más lento que CL16 en DDR4-3200 hasta que ambos se pasan a tiempo. Esta página hace esa conversión con un solo reloj: cada ciclo dura 2000 / MT/s nanosegundos.</p><p>La tabla deja varios kits DDR4 y DDR5 juntos. Un CL más ajustado a menos MT/s puede igualar, o ganar, a un CL más holgado a más MT/s en la latencia de la primera palabra. La tasa más alta sigue moviendo más bytes por segundo. Latencia y ancho de banda responden preguntas distintas.</p>"],
        ["<p>Kit DDR dijual dengan laju transfer dan sejumlah hitungan siklus. CL40 pada DDR5-5600 belum tentu lebih lambat daripada CL16 pada DDR4-3200 sebelum keduanya diubah menjadi waktu. Halaman ini memakai satu jam: setiap siklus adalah 2000 / MT/s nanodetik.</p><p>Tabel perbandingan menaruh beberapa kit DDR4 dan DDR5 berdampingan. CL yang lebih ketat pada MT/s yang lebih rendah dapat menyamai, atau mengalahkan, CL yang lebih longgar pada MT/s yang lebih tinggi untuk latensi kata pertama. MT/s yang lebih tinggi tetap memindahkan lebih banyak byte per detik. Latensi dan bandwidth menjawab pertanyaan yang berbeda.</p>"],
        ["<p>Um kit DDR é vendido com uma taxa de transferência e uma série de contagens de ciclos. CL40 em DDR5-5600 não é mais lento que CL16 em DDR4-3200 até que os dois virem tempo. Esta página faz essa conversão com um único clock: cada ciclo dura 2000 / MT/s nanossegundos.</p><p>A tabela deixa alguns kits DDR4 e DDR5 lado a lado. Um CL mais apertado em um MT/s menor pode igualar, ou vencer, um CL mais folgado em um MT/s maior na latência da primeira palavra. O MT/s maior ainda move mais bytes por segundo. Latência e largura de banda respondem a perguntas diferentes.</p>"],
    ),
    "methodTitle": L("Cycle-to-nanosecond method", "周期换算成纳秒的方法", "Método de ciclos a nanosegundos", "Metode siklus ke nanodetik", "Método de ciclos para nanossegundos"),
    "method": L(
        ["<p>DDR transfers data twice per memory clock. The data rate in MT/s is therefore twice the clock in MHz. DDR5-5600 is a 2800 MHz clock. One clock cycle is 1 / 2800 µs, which is 2000 / 5600 ns.</p><div class=\"eq\">latency ns = cycles × 2000 / data rate (MT/s)<br>clock MHz = data rate (MT/s) / 2</div><p>CL, tRCD, tRP and tRAS all use that same cycle. Command rate, gear-down mode and the memory controller’s extra cycles are not in these four numbers. A datasheet that quotes those extras has to be added by hand.</p>"],
        ["<p>DDR 每个内存时钟传输两次数据。所以 MT/s 数据速率是 MHz 时钟的两倍。DDR5-5600 的时钟是 2800 MHz。一个时钟周期是 1 / 2800 微秒，也就是 2000 / 5600 纳秒。</p><div class=\"eq\">延迟 ns = 周期数 × 2000 / 数据速率 (MT/s)<br>时钟 MHz = 数据速率 (MT/s) / 2</div><p>CL、tRCD、tRP 和 tRAS 用的是同一个周期。命令速率、Gear Down 和内存控制器额外的周期不在这四个数里。规格书如果单列了这些，需要另外加上。</p>"],
        ["<p>DDR transfiere datos dos veces por cada reloj de memoria. La tasa en MT/s es, por tanto, el doble del reloj en MHz. DDR5-5600 es un reloj de 2800 MHz. Un ciclo de reloj es 1 / 2800 µs, es decir 2000 / 5600 ns.</p><div class=\"eq\">latencia ns = ciclos × 2000 / tasa de datos (MT/s)<br>reloj MHz = tasa de datos (MT/s) / 2</div><p>CL, tRCD, tRP y tRAS usan ese mismo ciclo. La tasa de comandos, el modo gear-down y los ciclos extra del controlador no están en estas cuatro cifras. Si la hoja de datos los publica aparte, hay que sumarlos a mano.</p>"],
        ["<p>DDR mentransfer data dua kali setiap jam memori. Laju dalam MT/s karena itu dua kali jam dalam MHz. DDR5-5600 adalah jam 2800 MHz. Satu siklus jam adalah 1 / 2800 µs, yaitu 2000 / 5600 ns.</p><div class=\"eq\">latensi ns = siklus × 2000 / laju data (MT/s)<br>jam MHz = laju data (MT/s) / 2</div><p>CL, tRCD, tRP, dan tRAS memakai siklus yang sama. Command rate, gear-down, dan siklus tambahan pengontrol tidak ada di keempat angka ini. Jika lembar data menuliskannya terpisah, angka itu harus ditambahkan sendiri.</p>"],
        ["<p>DDR transfere dados duas vezes por clock de memória. A taxa em MT/s é, portanto, o dobro do clock em MHz. DDR5-5600 é um clock de 2800 MHz. Um ciclo de clock é 1 / 2800 µs, ou seja, 2000 / 5600 ns.</p><div class=\"eq\">latência ns = ciclos × 2000 / taxa de dados (MT/s)<br>clock MHz = taxa de dados (MT/s) / 2</div><p>CL, tRCD, tRP e tRAS usam esse mesmo ciclo. A taxa de comando, o modo gear-down e os ciclos extras do controlador não estão nestes quatro números. Se a folha de dados os publica à parte, é preciso somá-los à mão.</p>"],
    ),
    "faqs": L(
        [
            ("Why is CL40 at DDR5-5600 equal to 14.29 ns?", "40 × 2000 / 5600 = 14.2857… ns, shown as 14.29 ns. The 2000 is two transfers per clock, converted into nanoseconds."),
            ("Why is the clock half of the MT/s number?", "MT/s counts transfers. The memory clock ticks once per two transfers on DDR. DDR5-5600 therefore runs a 2800 MHz clock."),
            ("Can a lower MT/s kit have a shorter first word?", "Yes. DDR4-3200 CL16 is 10.00 ns. DDR5-5600 CL40 is 14.29 ns. DDR5-6000 CL30 returns to 10.00 ns. The table is there so those kits can be compared directly."),
            ("Do tRCD and tRP use the same clock as CAS?", "Yes. Each published cycle count is multiplied by the same 2000 / MT/s nanoseconds. tRAS is usually much longer because it counts more cycles, not because it uses another clock."),
            ("Where are command rate and gear-down mode?", "They are outside this conversion. A 1T or 2T command rate and gear-down add controller cycles that a CAS formula does not include."),
        ],
        [
            ("DDR5-5600 的 CL40 为什么等于 14.29 ns？", "40 × 2000 / 5600 = 14.2857… ns，显示为 14.29 ns。2000 来自每个时钟两次传输，并换算成纳秒。"),
            ("时钟为什么是 MT/s 的一半？", "MT/s 数的是传输次数。DDR 的内存时钟每两次传输走一拍。所以 DDR5-5600 的时钟是 2800 MHz。"),
            ("更低的 MT/s 会不会首字更短？", "会。DDR4-3200 CL16 是 10.00 ns。DDR5-5600 CL40 是 14.29 ns。DDR5-6000 CL30 又回到 10.00 ns。对照表就是为了直接比较这些套条。"),
            ("tRCD 和 tRP 用的是和 CAS 一样的时钟吗？", "是的。每个公布的周期数都乘以同一个 2000 / MT/s 纳秒。tRAS 通常长得多，是因为它的周期数更多，不是因为换了时钟。"),
            ("命令速率和 Gear Down 在哪里？", "它们不在这次换算里。1T 或 2T 命令速率以及 Gear Down 会增加控制器周期，CAS 公式没有计入。"),
        ],
        [
            ("¿Por qué CL40 en DDR5-5600 equivale a 14,29 ns?", "40 × 2000 / 5600 = 14,2857… ns, que se muestra como 14,29 ns. El 2000 son dos transferencias por reloj, pasadas a nanosegundos."),
            ("¿Por qué el reloj es la mitad de los MT/s?", "MT/s cuenta transferencias. El reloj de la memoria avanza una vez cada dos transferencias en DDR. DDR5-5600 funciona, por tanto, a 2800 MHz."),
            ("¿Un kit de menos MT/s puede tener la primera palabra más corta?", "Sí. DDR4-3200 CL16 son 10,00 ns. DDR5-5600 CL40 son 14,29 ns. DDR5-6000 CL30 vuelve a 10,00 ns. La tabla permite comparar esos kits directamente."),
            ("¿tRCD y tRP usan el mismo reloj que CAS?", "Sí. Cada recuento de ciclos publicado se multiplica por los mismos 2000 / MT/s nanosegundos. tRAS suele ser mucho más largo porque cuenta más ciclos, no porque use otro reloj."),
            ("¿Dónde están la tasa de comandos y el gear-down?", "Fuera de esta conversión. Una tasa de comandos 1T o 2T y el gear-down añaden ciclos del controlador que la fórmula CAS no incluye."),
        ],
        [
            ("Mengapa CL40 pada DDR5-5600 sama dengan 14,29 ns?", "40 × 2000 / 5600 = 14,2857… ns, ditampilkan sebagai 14,29 ns. Angka 2000 adalah dua transfer per jam, diubah menjadi nanodetik."),
            ("Mengapa jam adalah setengah dari angka MT/s?", "MT/s menghitung transfer. Jam memori berdetak sekali setiap dua transfer pada DDR. DDR5-5600 karena itu berjalan pada jam 2800 MHz."),
            ("Bisakah kit dengan MT/s lebih rendah punya kata pertama yang lebih singkat?", "Bisa. DDR4-3200 CL16 adalah 10,00 ns. DDR5-5600 CL40 adalah 14,29 ns. DDR5-6000 CL30 kembali ke 10,00 ns. Tabel itu agar kit-kit tersebut dapat dibandingkan langsung."),
            ("Apakah tRCD dan tRP memakai jam yang sama dengan CAS?", "Ya. Setiap hitungan siklus yang diterbitkan dikalikan nanodetik 2000 / MT/s yang sama. tRAS biasanya jauh lebih panjang karena menghitung lebih banyak siklus, bukan karena memakai jam lain."),
            ("Di mana command rate dan gear-down?", "Di luar konversi ini. Command rate 1T atau 2T dan gear-down menambah siklus pengontrol yang tidak masuk rumus CAS."),
        ],
        [
            ("Por que CL40 em DDR5-5600 equivale a 14,29 ns?", "40 × 2000 / 5600 = 14,2857… ns, mostrado como 14,29 ns. O 2000 são duas transferências por clock, convertidas em nanossegundos."),
            ("Por que o clock é metade do número de MT/s?", "MT/s conta transferências. O clock da memória avança uma vez a cada duas transferências em DDR. DDR5-5600 roda, portanto, a 2800 MHz."),
            ("Um kit de MT/s menor pode ter a primeira palavra mais curta?", "Sim. DDR4-3200 CL16 é 10,00 ns. DDR5-5600 CL40 é 14,29 ns. DDR5-6000 CL30 volta a 10,00 ns. A tabela existe para comparar esses kits diretamente."),
            ("tRCD e tRP usam o mesmo clock do CAS?", "Sim. Cada contagem de ciclos publicada é multiplicada pelos mesmos 2000 / MT/s nanossegundos. tRAS costuma ser bem mais longo porque conta mais ciclos, não porque use outro clock."),
            ("Onde ficam a taxa de comando e o gear-down?", "Fora desta conversão. Uma taxa de comando 1T ou 2T e o gear-down acrescentam ciclos do controlador que a fórmula de CAS não inclui."),
        ],
    ),
    "links": L(
        [
            ("memory-bandwidth-calculator", "Keep this MT/s and read the theoretical bandwidth."),
            ("ram-capacity-calculator", "Return to the module and VM capacity plan."),
            ("raid-storage-capacity-calculator", "Size the disks next to this memory kit."),
            ("network-rack-power-cooling-calculator", "Estimate rack power after the server watts are known."),
        ],
        [
            ("memory-bandwidth-calculator", "沿用这个 MT/s，读取理论带宽。"),
            ("ram-capacity-calculator", "返回内存条和虚拟机的容量规划。"),
            ("raid-storage-capacity-calculator", "计算这套内存旁边的硬盘容量。"),
            ("network-rack-power-cooling-calculator", "服务器功耗确定之后，估算机柜电力。"),
        ],
        [
            ("memory-bandwidth-calculator", "Conserve estos MT/s y lea el ancho de banda teórico."),
            ("ram-capacity-calculator", "Vuelva al plan de capacidad de módulos y VM."),
            ("raid-storage-capacity-calculator", "Dimensione los discos que acompañan a este kit."),
            ("network-rack-power-cooling-calculator", "Estime la energía del rack cuando ya conozca los vatios del servidor."),
        ],
        [
            ("memory-bandwidth-calculator", "Pertahankan MT/s ini dan baca bandwidth teoretis."),
            ("ram-capacity-calculator", "Kembali ke rencana kapasitas modul dan VM."),
            ("raid-storage-capacity-calculator", "Ukur disk di samping kit memori ini."),
            ("network-rack-power-cooling-calculator", "Perkirakan daya rak setelah watt server diketahui."),
        ],
        [
            ("memory-bandwidth-calculator", "Mantenha estes MT/s e leia a largura de banda teórica."),
            ("ram-capacity-calculator", "Volte ao plano de capacidade de módulos e VMs."),
            ("raid-storage-capacity-calculator", "Dimensione os discos ao lado deste kit."),
            ("network-rack-power-cooling-calculator", "Estime a energia do rack quando os watts do servidor forem conhecidos."),
        ],
    ),
}

REF = L(
    '<p><a class="std-chip" href="https://www.jedec.org/standards-documents/docs/jesd79-5" rel="noopener">JEDEC JESD79-5 — DDR5 SDRAM</a> · <a class="std-chip" href="https://www.jedec.org/standards-documents/docs/jesd79-4" rel="noopener">JEDEC JESD79-4 — DDR4 SDRAM</a> · <a class="std-chip" href="https://www.iso.org/standard/31897.html" rel="noopener">ISO/IEC 80000-13 — binary prefixes</a></p><p>Content reviewed: 2026-12-06. Planning estimate only. Confirm the module label, the board maximum and the kit timings with the vendor datasheet.</p>',
    '<p><a class="std-chip" href="https://www.jedec.org/standards-documents/docs/jesd79-5" rel="noopener">JEDEC JESD79-5 — DDR5 SDRAM</a> · <a class="std-chip" href="https://www.jedec.org/standards-documents/docs/jesd79-4" rel="noopener">JEDEC JESD79-4 — DDR4 SDRAM</a> · <a class="std-chip" href="https://www.iso.org/standard/31897.html" rel="noopener">ISO/IEC 80000-13 — 二进制词头</a></p><p>内容复核：2026-12-06。这是规划估算。内存条标称、主板上限和时序以厂商规格书为准。</p>',
    '<p><a class="std-chip" href="https://www.jedec.org/standards-documents/docs/jesd79-5" rel="noopener">JEDEC JESD79-5 — DDR5 SDRAM</a> · <a class="std-chip" href="https://www.jedec.org/standards-documents/docs/jesd79-4" rel="noopener">JEDEC JESD79-4 — DDR4 SDRAM</a> · <a class="std-chip" href="https://www.iso.org/standard/31897.html" rel="noopener">ISO/IEC 80000-13 — prefijos binarios</a></p><p>Contenido revisado: 2026-12-06. Es una estimación de planificación. Confirme la etiqueta del módulo, el máximo de la placa y los tiempos con la hoja del fabricante.</p>',
    '<p><a class="std-chip" href="https://www.jedec.org/standards-documents/docs/jesd79-5" rel="noopener">JEDEC JESD79-5 — DDR5 SDRAM</a> · <a class="std-chip" href="https://www.jedec.org/standards-documents/docs/jesd79-4" rel="noopener">JEDEC JESD79-4 — DDR4 SDRAM</a> · <a class="std-chip" href="https://www.iso.org/standard/31897.html" rel="noopener">ISO/IEC 80000-13 — awalan biner</a></p><p>Konten ditinjau: 2026-12-06. Ini perkiraan perencanaan. Cocokkan label modul, batas papan, dan timing dengan lembar data vendor.</p>',
    '<p><a class="std-chip" href="https://www.jedec.org/standards-documents/docs/jesd79-5" rel="noopener">JEDEC JESD79-5 — DDR5 SDRAM</a> · <a class="std-chip" href="https://www.jedec.org/standards-documents/docs/jesd79-4" rel="noopener">JEDEC JESD79-4 — DDR4 SDRAM</a> · <a class="std-chip" href="https://www.iso.org/standard/31897.html" rel="noopener">ISO/IEC 80000-13 — prefixos binários</a></p><p>Conteúdo revisado: 2026-12-06. É uma estimativa de planejamento. Confirme o rótulo do módulo, o máximo da placa e os tempos com a folha do fabricante.</p>',
)
ABOUT_TITLE = L("What this calculator covers", "本计算器覆盖的范围", "Qué cubre esta calculadora", "Apa yang dicakup kalkulator ini", "O que esta calculadora cobre")
REF_TITLE = L("Engineering references", "工程依据", "Referencias de ingeniería", "Referensi rekayasa", "Referências de engenharia")
FAQ_TITLE = L("FAQ", "问答", "Preguntas frecuentes", "Tanya jawab", "Perguntas frequentes")
SCOPE = L("What this calculator covers", "本计算器覆盖的范围", "Qué cubre esta calculadora", "Apa yang dicakup kalkulator ini", "O que esta calculadora cobre")


def e(value):
    return html.escape(value, quote=True)


def capacity_form(key):
    labels = CAP["labels"][key]
    groups = CAP["groups"][key]
    units = sel("capacityUnit", UNITS[key], "gb")
    channels = sel("channels", CHANNELS, "2")
    return "".join([
        card(groups[0], "".join([
            field("moduleCount", labels[0], num("moduleCount", "2", 'min="1" max="64" step="1" inputmode="numeric"')),
            field("moduleCapacity", labels[1], num("moduleCapacity", "16", 'min="0.01" max="4096" step="0.01" inputmode="decimal"')),
            field("capacityUnit", labels[2], units, True),
        ])),
        card(groups[1], "".join([
            field("slotCount", labels[3], num("slotCount", "4", 'min="1" max="64" step="1" inputmode="numeric"')),
            field("maxModule", labels[4], num("maxModule", "32", 'min="0.01" max="4096" step="0.01" inputmode="decimal"')),
            field("usedCapacity", labels[5], num("usedCapacity", "11", 'min="0" max="1000000" step="0.01" inputmode="decimal"')),
            field("reservedCapacity", labels[6], num("reservedCapacity", "0", 'min="0" max="1000000" step="0.01" inputmode="decimal"')),
        ])),
        card(groups[2], "".join([
            field("channels", labels[7], channels),
            field("vmCount", labels[8], num("vmCount", "0", 'min="0" max="10000" step="1" inputmode="numeric"')),
            field("vmMemory", labels[9], num("vmMemory", "8", 'min="0" max="4096" step="0.01" inputmode="decimal"'), True),
        ])),
        card(groups[3], "".join([
            field("server2", labels[10], num("server2", "", 'min="0" max="1000000" step="0.01" inputmode="decimal"')),
            field("server3", labels[11], num("server3", "", 'min="0" max="1000000" step="0.01" inputmode="decimal"')),
            field("server4", labels[12], num("server4", "", 'min="0" max="1000000" step="0.01" inputmode="decimal"')),
        ])),
    ])


def bandwidth_form(key):
    labels = BW["labels"][key]
    groups = BW["groups"][key]
    width = sel("busWidth", [("64", "64-bit"), ("32", "32-bit")], "64")
    channels = sel("channels", CHANNELS, "2")
    return "".join([
        card(groups[0], "".join([
            field("transferRate", labels[0], num("transferRate", "5600", 'min="1" max="20000" step="1" inputmode="numeric"') + "<span>MT/s</span>"),
            field("busWidth", labels[1], width),
            field("channels", labels[2], channels),
        ])),
        card(groups[1], "".join([
            field("dataSize", labels[3], num("dataSize", "1", 'min="0.000001" max="1000000" step="0.001" inputmode="decimal"')),
            field("dataUnit", labels[4], sel("dataUnit", DATA_UNITS[key], "gib")),
            field("actualMBps", labels[5], num("actualMBps", "", 'min="0" max="10000000" step="0.01" inputmode="decimal"') + "<span>MB/s</span>", True),
        ])),
    ])


def latency_form(key):
    labels = LAT["labels"][key]
    groups = LAT["groups"][key]
    return "".join([
        card(groups[0], field("dataRate", labels[0], num("dataRate", "5600", 'min="1" max="20000" step="1" inputmode="numeric"') + "<span>MT/s</span>", True)),
        card(groups[1], "".join([
            field("cl", labels[1], num("cl", "40", 'min="1" max="200" step="1" inputmode="numeric"') + "<span>tCK</span>"),
            field("trcd", labels[2], num("trcd", "40", 'min="1" max="200" step="1" inputmode="numeric"') + "<span>tCK</span>"),
            field("trp", labels[3], num("trp", "40", 'min="1" max="200" step="1" inputmode="numeric"') + "<span>tCK</span>"),
            field("tras", labels[4], num("tras", "77", 'min="1" max="200" step="1" inputmode="numeric"') + "<span>tCK</span>"),
        ])),
    ])


def result_block(spec, key, ids):
    metrics = spec["metrics"][key]
    articles = []
    for index, (mid, label) in enumerate(zip(ids, metrics)):
        cls = "metric hero" if index == 0 else "metric"
        tag = "small" if index else "small"
        articles.append(f'<article class="{cls}"><{tag}>{e(label)}</{tag}><strong id="{mid}">—</strong></article>')
    extra = ""
    if ids[0] == "totalCapacity":
        extra = '<p class="status-line"><span class="status-badge" id="statusBadge">—</span></p><div class="flag-list" id="flagList"></div>'
    if ids[0] == "headline":
        extra = '<p class="risk-note" id="theoryNote"></p>'
    if ids[0] == "casNs":
        extra = '<p class="risk-note" id="clockNote"></p><div class="table-scroll"><table><thead><tr id="kitHead"></tr></thead><tbody id="kitBody"></tbody></table></div>'
    return (
        '<section class="result-panel card nel-tool-result readout" aria-live="polite">'
        f'<h2 class="ro-h">{e(SHELL[key if key != "ptBR" else "ptBR"]["result"] if False else SHELL[{"en":"en","zh":"zh","es":"es","id":"id","ptBR":"ptBR"}[key]]["result"])}</h2>'
        '<p class="formula-line" id="formulaLine"></p>'
        f'<div class="metric-grid">{"".join(articles)}</div>{extra}</section>'
    )


def presets(spec, key):
    buttons = "".join(f'<button type="button" data-preset="{e(pid)}">{e(label)}</button>' for pid, label in spec["presets"][key])
    return f'<div class="preset-row">{buttons}</div>'


def faq_html(pairs, key):
    blocks = []
    for question, answer in pairs:
        blocks.append(f"<details><summary>{e(question)}</summary><p>{e(answer)}</p></details>")
    return f'<div class="blk faq" id="faq"><h2>{e(FAQ_TITLE[key])}</h2>{"".join(blocks)}</div>'


def href_for(slug, locale):
    folder = locale["folder"]
    if folder:
        return f"../../{slug}/{folder}/"
    return f"../{slug}/"


def topic_hub_href(locale):
    folder = locale["folder"]
    if folder:
        return f"../../../{folder}/topics/memory-planning/"
    return "../../topics/memory-planning/"


def hub_sentence(shell, locale):
    tail = shell["hubTail"]
    gap = "" if tail[:1] in ".。" else " "
    return f'{e(shell["hub"])} <a href="{topic_hub_href(locale)}">{e(shell["hubName"])}</a>{gap}{e(tail)}'


def absolute_tool(slug, locale):
    folder = locale["folder"]
    return f"/tools/{slug}/" + (f"{folder}/" if folder else "")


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
    related_ids = [item for item in TOOLS[slug]["relationships"]["related"] if item not in {prev, nxt}][:4]
    related = "".join(
        f'<a class="nel-tool-graph-card" href="{absolute_tool(item, locale)}"><strong>{e(TOOLS[item]["translations"][key]["name"])}</strong><span class="nel-tool-graph-description">{e(TOOLS[item]["translations"][key]["description"])}</span></a>'
        for item in related_ids
    )
    width = round(step / 3 * 100)
    step_label = f'{shell["step"]} {step} {shell["of"]} 3'
    return f'''<!-- NEL_TOOL_GRAPH_START -->
<section class="content-section nel-tool-graph" id="nel-tool-graph" aria-labelledby="nel-tool-graph-title" data-tool-id="{slug}" data-primary-workflow="memory-planning">
<div class="section-heading"><div><p class="eyebrow">{e(shell["eyebrowFlow"])}</p><h2 id="nel-tool-graph-title">{e(shell["flowTitle"])}</h2></div></div>
<div class="nel-workflow-context"><div><span class="nel-workflow-kicker">{e(shell["position"])}</span><strong>{e(flow["name"])}</strong><p>{e(flow["description"])}</p></div><div class="nel-workflow-step"><strong>{e(step_label)}</strong><div class="nel-workflow-progress" role="progressbar" aria-valuemin="1" aria-valuemax="3" aria-valuenow="{step}" aria-valuetext="{e(step_label)}" aria-label="{e(step_label)}"><span style="width:{width}%"></span></div></div></div>
<div class="nel-tool-graph-nav">{prev_card}{next_card}</div>
<h3 class="nel-tool-graph-subtitle">{e(shell["related"])}</h3><div class="nel-tool-graph-related">{related}</div>
</section>
<!-- NEL_TOOL_GRAPH_END -->'''


def language_menu(slug, locale, shell):
    names = [("en", "", "en", "English", "en"), ("zh", "zh", "zh-CN", "简体中文", "zh-CN"), ("es", "es", "es", "Español", "es"), ("id", "id", "id", "Bahasa Indonesia", "id"), ("pt-BR", "pt-br", "pt-BR", "Português do Brasil", "pt-BR")]
    options = []
    for index, (loc_id, folder, lang, native, hreflang) in enumerate(names):
        href = f"/tools/{slug}/" + (f"{folder}/" if folder else "")
        current = ' aria-current="page"' if loc_id == locale["id"] else ""
        options.append(f'<a class="language-option" role="menuitem" href="{href}" lang="{lang}" hreflang="{hreflang}"{current}><span>{native}</span><small>{e(shell["small"][index])}</small></a>')
    return f'<!-- NEL_LANGUAGE_MENU_START --><div class="language-menu" data-language-menu data-open="false"><button class="language-trigger" type="button" aria-haspopup="true" aria-expanded="false" aria-label="{e(shell["lang"])}">{GLOBE}<span class="language-current">{e(shell["current"])}</span><span class="language-caret" aria-hidden="true">▾</span></button><div class="language-options" role="menu" hidden>{"".join(options)}</div></div><!-- NEL_LANGUAGE_MENU_END -->'


def render_page(slug, spec, form_fn, metric_ids, locale):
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
    alternates = []
    for item in LOCALES:
        href = "https://netengineerlab.com" + absolute_tool(slug, item)
        alternates.append(f'<link rel="alternate" hreflang="{item["hreflang"]}" href="{href}">')
    title = spec["title"][key]
    description = spec["description"][key]
    name = spec["h1"][key]
    tool_name = TOOLS[slug]["translations"][key]["name"]
    crumbs_tools = shell.get("toolsCrumb", shell["tools"])
    about_anchor = SCOPE[key]
    method_anchor = spec["methodTitle"][key]
    presets_html = presets(spec, key)
    form = form_fn(key)
    actions = f'<p class="form-error" id="formError" role="status"></p><div class="input-actions"><button class="btn btn-primary" id="calculate" type="button">{e(shell["calculate"])}</button><button class="btn btn-ghost" id="resetBtn" type="button">{e(shell["reset"])}</button></div>'
    input_panel = f'<section class="input-panel card nel-tool-input fb-panel"><h2 class="panel-h">{e(shell["inputs"])}</h2>{presets_html}{form}{actions}</section>'
    result = result_block(spec, key, metric_ids)
    links = "".join(f'<li><a href="{href_for(target, locale)}">{e(label)}</a></li>' for target, label in spec["links"][key])
    hub = hub_sentence(shell, locale)
    faq_schema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
            {"@type": "Question", "name": question, "acceptedAnswer": {"@type": "Answer", "text": answer}}
            for question, answer in spec["faqs"][key]
        ],
    }
    webpage = {"@context": "https://schema.org", "@type": "WebPage", "name": title, "url": canonical, "description": description, "inLanguage": locale["html"], "isPartOf": {"@type": "WebSite", "name": "NetEngineerLab", "url": "https://netengineerlab.com/" + (f"{folder}/" if folder else "")}}
    breadcrumb = {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [
        {"@type": "ListItem", "position": 1, "name": shell["home"], "item": "https://netengineerlab.com/" + (f"{folder}/" if folder else "")},
        {"@type": "ListItem", "position": 2, "name": crumbs_tools, "item": "https://netengineerlab.com/tools/" + (f"{folder}/" if folder else "")},
        {"@type": "ListItem", "position": 3, "name": tool_name, "item": canonical},
    ]}
    app = {"@context": "https://schema.org", "@type": "WebApplication", "name": tool_name, "url": canonical, "description": description, "applicationCategory": "UtilitiesApplication", "applicationSubCategory": "Network Engineering Calculator", "operatingSystem": "Any", "inLanguage": locale["html"], "isAccessibleForFree": True, "offers": {"@type": "Offer", "price": "0", "priceCurrency": "USD"}, "publisher": {"@type": "Organization", "name": "NetEngineerLab", "url": "https://netengineerlab.com/" + (f"{folder}/" if folder else "")}}
    def ld(obj, extra=""):
        return f'<script type="application/ld+json"{extra}>{json.dumps(obj, ensure_ascii=False, separators=(",", ":"))}</script>'
    return f'''<!DOCTYPE html>
<html lang="{locale["html"]}" dir="ltr" data-nel-locale="{locale["id"]}" data-nel-route="tools/{slug}/">
<head>
<meta charset="utf-8">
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
<link href="{FONTS}" rel="stylesheet">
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
<link rel="canonical" href="{canonical}">
{"".join(alternates)}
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
<link rel="stylesheet" href="{up_site}assets/css/tool-handoff.css">
<script defer src="{up_site}assets/js/tool-handoff.js"></script>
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
      {language_menu(slug, locale, shell)}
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
{result}
</div>
<div class="below">
<nav class="toc" aria-label="{e(shell["toc"])}"><h4>{e(shell["toc"])}</h4><a href="#about-scope">{e(about_anchor)}</a><a href="#methodology">{e(method_anchor)}</a><a href="#faq">{e(FAQ_TITLE[key])}</a><a href="#references">{e(REF_TITLE[key])}</a><a href="#nel-tool-graph">{e(shell["flowTitle"])}</a></nav>
<div class="prose">
<details class="fb-fold blk" id="about-scope"><summary class="fb-fold-sum"><span class="fb-fold-title">{e(ABOUT_TITLE[key])}</span></summary><div class="fb-fold-body">{spec["about"][key]}</div></details>
<details class="fb-fold blk" id="methodology"><summary class="fb-fold-sum"><span class="fb-fold-title">{e(method_anchor)}</span></summary><div class="fb-fold-body">{spec["method"][key]}</div></details>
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


def main():
    jobs = [
        ("ram-capacity-calculator", CAP, capacity_form, ["totalCapacity", "boardMax", "usedOut", "utilization", "remaining", "usable", "fleet", "vmDemand", "vmHeadroom"]),
        ("memory-bandwidth-calculator", BW, bandwidth_form, ["headline", "megabytes", "gibibytes", "theoryTime", "utilization", "effectiveTime"]),
        ("ram-latency-calculator", LAT, latency_form, ["casNs", "trcdNs", "trpNs", "trasNs", "clockOut"]),
    ]
    for slug, spec, form_fn, ids in jobs:
        for locale in LOCALES:
            page = render_page(slug, spec, form_fn, ids, locale)
            folder = SITE / slug / locale["folder"] if locale["folder"] else SITE / slug
            folder.mkdir(parents=True, exist_ok=True)
            (folder / "index.html").write_text(page)
            print(slug, locale["id"], len(page))


if __name__ == "__main__":
    main()

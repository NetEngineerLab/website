"use strict";

const fs = require("fs");
const path = require("path");
const root = path.resolve(__dirname, "../..");
const site = path.join(root, "website");
const registry = JSON.parse(fs.readFileSync(path.join(root, "src/registry/tool-registry.json"), "utf8"));
const byId = new Map(registry.map((tool) => [tool.id, tool]));

const LOCALES = ["en", "zh", "es", "id", "pt-br"];
const GLOBE = `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm6.9 6h-3.1a15.7 15.7 0 0 0-1.4-3.4A8.1 8.1 0 0 1 18.9 8ZM12 4c.9 1.1 1.6 2.4 2 4h-4c.4-1.6 1.1-2.9 2-4ZM4.3 14a8.4 8.4 0 0 1 0-4h3.4a16 16 0 0 0 0 4H4.3Zm.8 2h3.1a15.7 15.7 0 0 0 1.4 3.4A8.1 8.1 0 0 1 5.1 16Zm3.1-8H5.1a8.1 8.1 0 0 1 4.5-3.4A15.7 15.7 0 0 0 8.2 8ZM12 20c-.9-1.1-1.6-2.4-2-4h4c-.4 1.6-1.1 2.9-2 4Zm2.4-.6a15.7 15.7 0 0 0 1.4-3.4h3.1a8.1 8.1 0 0 1-4.5 3.4ZM16.3 14a14 14 0 0 0 0-4h3.4a8.4 8.4 0 0 1 0 4h-3.4ZM9.7 10h4.6a12 12 0 0 1 0 4H9.7a12 12 0 0 1 0-4Z"/></svg>`;

const UI = {
  en: {
    htmlLang: "en", folder: "", home: "Home", tools: "Tools", guides: "Guides", topics: "Topics",
    brand: "Network Engineering Intelligence Platform", navLabel: "Primary navigation", menuLabel: "Language: English",
    current: "English", skip: "Skip to calculator", start: "Start calculating", openNav: "Open navigation",
    footer: "Professional online tools for telecom and network engineers.",
    aboutNav: "About", contact: "Contact", privacy: "Privacy", terms: "Terms",
    inputs: "Inputs", hint: "The result follows the inputs. An invalid input explains why and clears the previous numbers.",
    calculate: "Calculate", example: "Load example", reset: "Reset", formula: "Formula",
    approx: "This is a planning estimate. It is not a measurement from the live host, line system, or test set.",
    results: "Result", ready: "Result updated from the current inputs.", invalid: "Check the highlighted limit. The previous result has been cleared.",
    copy: "Copy result", csv: "Export CSV", toc: "On this page", about: "About and applicability", method: "How it is calculated",
    faq: "FAQ", refs: "References", flow: "Engineering workflow", reviewed: "Content reviewed: 2026-12-16",
    eyebrow: "ENGINEERING WORKFLOW", flowTitle: "Continue the engineering workflow", position: "Current workflow",
    step: "Step", of: "of", previous: "Previous", next: "Next", related: "Related tools", startFlow: "Workflow start",
    langSmall: { en: "English", zh: "Chinese", es: "Spanish", id: "Indonesian", "pt-br": "Brazilian Portuguese" }
  },
  zh: {
    htmlLang: "zh-CN", folder: "zh", home: "首页", tools: "工具中心", guides: "工程指南", topics: "专题",
    brand: "网络工程师智能工具平台", navLabel: "主导航", menuLabel: "语言: 简体中文",
    current: "简体中文", skip: "跳到计算器", start: "开始计算", openNav: "打开导航菜单",
    footer: "面向通信与网络工程师的专业在线工具平台。",
    aboutNav: "关于", contact: "联系", privacy: "隐私", terms: "条款",
    inputs: "输入", hint: "结果随当前输入变化。非法输入会说明原因，并清掉上一组数字。",
    calculate: "计算", example: "载入示例", reset: "重置", formula: "公式",
    approx: "这是规划估算，不是现网主机、波分系统或仪表的实测值。",
    results: "结果", ready: "结果已按当前输入更新。", invalid: "请检查超出范围的输入。上一组结果已清除。",
    copy: "复制结果", csv: "导出 CSV", toc: "本页导航", about: "关于与适用范围", method: "计算方法",
    faq: "问答", refs: "参考", flow: "工程工作流", reviewed: "内容复核：2026-12-16",
    eyebrow: "工程工作流", flowTitle: "继续下一步工程任务", position: "当前流程",
    step: "步骤", of: "/", previous: "上一步", next: "下一步", related: "相关工具", startFlow: "流程起点",
    langSmall: { en: "英语", zh: "简体中文", es: "西班牙语", id: "印尼语", "pt-br": "巴西葡萄牙语" }
  },
  es: {
    htmlLang: "es", folder: "es", home: "Inicio", tools: "Herramientas", guides: "Guías", topics: "Temas",
    brand: "Plataforma de inteligencia para ingeniería de redes", navLabel: "Navegación principal", menuLabel: "Idioma: Español",
    current: "Español", skip: "Saltar a la calculadora", start: "Empezar a calcular", openNav: "Abrir navegación",
    footer: "Herramientas profesionales en línea para ingenieros de telecomunicaciones y redes.",
    aboutNav: "Acerca de", contact: "Contacto", privacy: "Privacidad", terms: "Términos",
    inputs: "Datos", hint: "El resultado sigue a los datos. Un dato no válido explica el motivo y borra el valor anterior.",
    calculate: "Calcular", example: "Cargar ejemplo", reset: "Restablecer", formula: "Fórmula",
    approx: "Es una estimación de planificación, no una medida del equipo, del sistema o del instrumento.",
    results: "Resultado", ready: "Resultado actualizado con los datos actuales.", invalid: "Revise el límite marcado. El resultado anterior se ha borrado.",
    copy: "Copiar resultado", csv: "Exportar CSV", toc: "En esta página", about: "Acerca de y aplicabilidad", method: "Cómo se calcula",
    faq: "Preguntas frecuentes", refs: "Referencias", flow: "Flujo de ingeniería", reviewed: "Content reviewed: 2026-12-16",
    eyebrow: "FLUJO DE INGENIERÍA", flowTitle: "Seguir el flujo de ingeniería", position: "Flujo actual",
    step: "Paso", of: "de", previous: "Anterior", next: "Siguiente", related: "Herramientas relacionadas", startFlow: "Inicio del flujo",
    langSmall: { en: "Inglés", zh: "Chino simplificado", es: "Español", id: "Indonesio", "pt-br": "Portugués de Brasil" }
  },
  id: {
    htmlLang: "id", folder: "id", home: "Beranda", tools: "Alat", guides: "Panduan", topics: "Topik",
    brand: "Platform kecerdasan untuk rekayasa jaringan", navLabel: "Navigasi utama", menuLabel: "Bahasa: Bahasa Indonesia",
    current: "Bahasa Indonesia", skip: "Lewati ke kalkulator", start: "Mulai menghitung", openNav: "Buka navigasi",
    footer: "Alat daring profesional untuk insinyur telekomunikasi dan jaringan.",
    aboutNav: "Tentang", contact: "Kontak", privacy: "Privasi", terms: "Ketentuan",
    inputs: "Masukan", hint: "Hasil mengikuti masukan. Masukan yang tidak sah menjelaskan penyebabnya dan menghapus angka sebelumnya.",
    calculate: "Hitung", example: "Muat contoh", reset: "Atur ulang", formula: "Rumus",
    approx: "Ini perkiraan perencanaan, bukan pengukuran dari perangkat, sistem, atau alat uji yang sedang berjalan.",
    results: "Hasil", ready: "Hasil diperbarui dari masukan saat ini.", invalid: "Periksa batas yang ditandai. Hasil sebelumnya telah dihapus.",
    copy: "Salin hasil", csv: "Ekspor CSV", toc: "Di halaman ini", about: "Tentang dan penerapan", method: "Cara perhitungannya",
    faq: "Tanya jawab", refs: "Referensi", flow: "Alur kerja rekayasa", reviewed: "Content reviewed: 2026-12-16",
    eyebrow: "ALUR KERJA REKAYASA", flowTitle: "Lanjutkan alur rekayasa", position: "Alur saat ini",
    step: "Langkah", of: "dari", previous: "Sebelumnya", next: "Berikutnya", related: "Alat terkait", startFlow: "Awal alur",
    langSmall: { en: "Inggris", zh: "Tionghoa Sederhana", es: "Spanyol", id: "Bahasa Indonesia", "pt-br": "Portugis Brasil" }
  },
  "pt-br": {
    htmlLang: "pt-BR", folder: "pt-br", home: "Início", tools: "Ferramentas", guides: "Guias", topics: "Tópicos",
    brand: "Plataforma de inteligência para engenharia de redes", navLabel: "Navegação principal", menuLabel: "Idioma: Português do Brasil",
    current: "Português do Brasil", skip: "Ir para a calculadora", start: "Começar a calcular", openNav: "Abrir navegação",
    footer: "Ferramentas profissionais online para engenheiros de telecomunicações e redes.",
    aboutNav: "Sobre", contact: "Contato", privacy: "Privacidade", terms: "Termos",
    inputs: "Entradas", hint: "O resultado segue as entradas. Uma entrada inválida explica o motivo e apaga o número anterior.",
    calculate: "Calcular", example: "Carregar exemplo", reset: "Redefinir", formula: "Fórmula",
    approx: "Isto é uma estimativa de planejamento, não uma medição do equipamento, do sistema ou do instrumento.",
    results: "Resultado", ready: "Resultado atualizado com as entradas atuais.", invalid: "Verifique o limite indicado. O resultado anterior foi apagado.",
    copy: "Copiar resultado", csv: "Exportar CSV", toc: "Nesta página", about: "Sobre e aplicabilidade", method: "Como é calculado",
    faq: "Perguntas frequentes", refs: "Referências", flow: "Fluxo de engenharia", reviewed: "Content reviewed: 2026-12-16",
    eyebrow: "FLUXO DE ENGENHARIA", flowTitle: "Continuar o fluxo de engenharia", position: "Fluxo atual",
    step: "Etapa", of: "de", previous: "Anterior", next: "Próxima", related: "Ferramentas relacionadas", startFlow: "Início do fluxo",
    langSmall: { en: "Inglês", zh: "Chinês simplificado", es: "Espanhol", id: "Indonésio", "pt-br": "Português do Brasil" }
  }
};

const LANG_NATIVE = { en: "English", zh: "简体中文", es: "Español", id: "Bahasa Indonesia", "pt-br": "Português do Brasil" };
const LANG_HREF = { en: "en", zh: "zh-CN", es: "es", id: "id", "pt-br": "pt-BR" };
const CATALOG = { en: "en", zh: "zh", es: "es", id: "id", "pt-br": "ptBR" };

function esc(value) {
  return String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function copyName(id, locale) {
  const tool = byId.get(id);
  const key = CATALOG[locale];
  return tool.translations[key].name;
}
function copyDesc(id, locale) {
  const tool = byId.get(id);
  return tool.translations[CATALOG[locale]].description;
}

const TOOLS = [
  {
    id: "server-vcpu-oversubscription-planner",
    order: 79,
    category: "server",
    domain: "power-datacenter",
    icon: "VC",
    engine: "NEL_ServerVcpu",
    primary: "vmCount",
    partner: "server-hardware-planner",
    related: ["server-hardware-planner", "vm-memory-planner", "raid-storage-capacity-calculator"],
    workflow: "server-vcpu-and-hardware",
    hero: { en: "SERVER CAPACITY", zh: "服务器容量", es: "CAPACIDAD DE SERVIDOR", id: "KAPASITAS SERVER", "pt-br": "CAPACIDADE DE SERVIDOR" },
    name: {
      en: "Server Virtualization CPU and vCPU Planner",
      zh: "服务器虚拟化 CPU 与 vCPU 规划计算器",
      es: "Planificador de CPU y vCPU para virtualización de servidores",
      id: "Perencana CPU dan vCPU virtualisasi server",
      "pt-br": "Planejador de CPU e vCPU para virtualização de servidores"
    },
    seo: {
      en: "Server Virtualization CPU and vCPU Planner: Logical CPUs, vCPUs, VM Count | NetEngineerLab",
      zh: "服务器虚拟化 CPU 与 vCPU 规划：逻辑 CPU、可分配 vCPU、虚拟机数量 | NetEngineerLab",
      es: "Planificador de CPU y vCPU: CPUs lógicas, vCPU y VMs | NetEngineerLab",
      id: "Perencana CPU dan vCPU server: CPU logis, vCPU, jumlah VM | NetEngineerLab",
      "pt-br": "Planejador de CPU e vCPU: CPUs lógicas, vCPU e VMs | NetEngineerLab"
    },
    description: {
      en: "See how many virtual machines one host can carry from sockets, cores, threads, a host reserve and the vCPU oversubscription ratio.",
      zh: "按插槽、核心、线程、宿主机预留和 vCPU 超分比，看一台宿主机能放多少台虚拟机。",
      es: "Vea cuántas máquinas virtuales admite un host a partir de zócalos, núcleos, hilos, una reserva del host y la relación de sobreasignación de vCPU.",
      id: "Lihat berapa mesin virtual yang dapat ditampung satu host dari soket, inti, thread, cadangan host, dan rasio oversubscription vCPU.",
      "pt-br": "Veja quantas máquinas virtuais um host comporta a partir de soquetes, núcleos, threads, uma reserva do host e a razão de oversubscription de vCPU."
    },
    tags: {
      en: ["vCPU", "Oversubscription", "VM"],
      zh: ["vCPU", "超分", "虚拟机"],
      es: ["vCPU", "Sobreasignación", "VM"],
      id: ["vCPU", "Oversubscription", "VM"],
      "pt-br": ["vCPU", "Oversubscription", "VM"]
    },
    formula: {
      en: "Physical cores = sockets × cores per socket. Logical CPUs = physical cores × threads per core. Allocatable vCPUs = (logical CPUs − reserve) × oversubscription. VM count = floor(allocatable vCPUs ÷ vCPUs per VM).",
      zh: "物理核心 = 插槽数 × 每插槽核心数。逻辑 CPU = 物理核心 × 每核线程数。可分配 vCPU =（逻辑 CPU − 预留）× 超分比。虚拟机数 = 可分配 vCPU ÷ 每台 vCPU，向下取整。",
      es: "Núcleos físicos = zócalos × núcleos por zócalo. CPUs lógicas = núcleos físicos × hilos por núcleo. vCPU asignables = (CPUs lógicas − reserva) × sobreasignación. Número de VM = parte entera de vCPU asignables ÷ vCPU por VM.",
      id: "Inti fisik = soket × inti per soket. CPU logis = inti fisik × thread per inti. vCPU yang dapat dialokasikan = (CPU logis − cadangan) × oversubscription. Jumlah VM = floor(vCPU teralokasi ÷ vCPU per VM).",
      "pt-br": "Núcleos físicos = soquetes × núcleos por soquete. CPUs lógicas = núcleos físicos × threads por núcleo. vCPUs alocáveis = (CPUs lógicas − reserva) × oversubscription. Quantidade de VMs = piso(vCPUs alocáveis ÷ vCPUs por VM)."
    },
    about: {
      en: "Use this when a hypervisor host is sized by CPU. Two sockets of 24 cores with two threads give 48 physical cores and 96 logical CPUs. Reserving 4 logical CPUs leaves 92. At 4:1 that is 368 allocatable vCPUs, and 4 vCPUs per VM gives 92 virtual machines. Memory, storage and NUMA still have to fit.",
      zh: "用 CPU 估算一台虚拟化宿主机能放多少虚拟机时用这个。2 插槽、每插槽 24 核、每核 2 线程，是 48 个物理核心、96 个逻辑 CPU。预留 4 个后剩 92。超分比 4:1 时有 368 个可分配 vCPU；每台 4 个 vCPU，可放 92 台。内存、存储和 NUMA 仍要单独核对。",
      es: "Úselo cuando el tamaño del host de virtualización se decide por CPU. Dos zócalos de 24 núcleos con dos hilos dan 48 núcleos físicos y 96 CPUs lógicas. Reservar 4 deja 92. A 4:1 hay 368 vCPU asignables y, con 4 vCPU por VM, 92 máquinas virtuales. Memoria, almacenamiento y NUMA se revisan aparte.",
      id: "Pakai ini saat host virtualisasi diukur dari CPU. Dua soket 24 inti dengan dua thread menghasilkan 48 inti fisik dan 96 CPU logis. Cadangan 4 menyisakan 92. Pada 4:1 ada 368 vCPU yang dapat dialokasikan, dan 4 vCPU per VM menghasilkan 92 mesin virtual. Memori, penyimpanan, dan NUMA tetap diperiksa terpisah.",
      "pt-br": "Use isto quando o host de virtualização for dimensionado pela CPU. Dois soquetes de 24 núcleos com duas threads dão 48 núcleos físicos e 96 CPUs lógicas. Reservar 4 deixa 92. Em 4:1 há 368 vCPUs alocáveis e, com 4 vCPUs por VM, 92 máquinas virtuais. Memória, armazenamento e NUMA continuam separados."
    },
    method: {
      en: "Hyper-threading makes one physical core report two logical CPUs, so the thread count is a multiplier, not extra cores. The reserve stays with the hypervisor and management and is not given to guests. Leftover vCPUs that do not fill another VM are dropped by the floor.",
      zh: "超线程让一个物理核心呈现两个逻辑 CPU，线程数是乘数，不是额外的核心。预留留给虚拟化层和管理，不分配给虚拟机。不够再开一台的零头 vCPU 会被向下取整丢掉。",
      es: "Hyper-threading hace que un núcleo físico presente dos CPUs lógicas, así que los hilos multiplican y no añaden núcleos. La reserva queda en el hipervisor y la gestión. Los vCPU que no completan otra VM se descartan al redondear hacia abajo.",
      id: "Hyper-threading membuat satu inti fisik tampil sebagai dua CPU logis, jadi jumlah thread adalah pengali, bukan inti tambahan. Cadangan tetap untuk hypervisor dan manajemen. Sisa vCPU yang tidak cukup untuk satu VM lagi dibuang oleh pembulatan ke bawah.",
      "pt-br": "Hyper-threading faz um núcleo físico aparecer como duas CPUs lógicas, então as threads multiplicam e não criam núcleos extras. A reserva fica com o hipervisor e a gestão. vCPUs que não completam outra VM são descartadas pelo piso."
    },
    fields: [
      { id: "sockets", label: { en: "CPU sockets", zh: "CPU 插槽数", es: "Zócalos de CPU", id: "Soket CPU", "pt-br": "Soquetes de CPU" }, value: "2", example: "2", unit: { en: "sockets", zh: "个", es: "zócalos", id: "soket", "pt-br": "soquetes" } },
      { id: "coresPerSocket", label: { en: "Cores per socket", zh: "每插槽核心数", es: "Núcleos por zócalo", id: "Inti per soket", "pt-br": "Núcleos por soquete" }, value: "24", example: "24", unit: { en: "cores", zh: "核", es: "núcleos", id: "inti", "pt-br": "núcleos" } },
      { id: "threadsPerCore", label: { en: "Threads per core", zh: "每核线程数", es: "Hilos por núcleo", id: "Thread per inti", "pt-br": "Threads por núcleo" }, value: "2", example: "2", unit: { en: "threads", zh: "线程", es: "hilos", id: "thread", "pt-br": "threads" } },
      { id: "reservedLogical", label: { en: "Logical CPUs reserved for the host", zh: "留给宿主机和管理的逻辑 CPU", es: "CPUs lógicas reservadas para el host", id: "CPU logis yang dicadangkan untuk host", "pt-br": "CPUs lógicas reservadas para o host" }, value: "4", example: "4", unit: { en: "logical", zh: "个", es: "lógicas", id: "logis", "pt-br": "lógicas" } },
      { id: "oversubscription", label: { en: "vCPU oversubscription ratio", zh: "vCPU 超分比", es: "Relación de sobreasignación de vCPU", id: "Rasio oversubscription vCPU", "pt-br": "Razão de oversubscription de vCPU" }, value: "4", example: "4", step: "0.1", unit: { en: ": 1", zh: ": 1", es: ": 1", id: ": 1", "pt-br": ": 1" } },
      { id: "vcpuPerVm", label: { en: "vCPUs per virtual machine", zh: "每台虚拟机的 vCPU", es: "vCPU por máquina virtual", id: "vCPU per mesin virtual", "pt-br": "vCPUs por máquina virtual" }, value: "4", example: "4", unit: { en: "vCPU", zh: "个", es: "vCPU", id: "vCPU", "pt-br": "vCPU" } }
    ],
    outputs: [
      { id: "physicalCores", label: { en: "Physical cores", zh: "物理核心数", es: "Núcleos físicos", id: "Inti fisik", "pt-br": "Núcleos físicos" }, unit: { en: "cores", zh: "核", es: "núcleos", id: "inti", "pt-br": "núcleos" } },
      { id: "logicalCpus", label: { en: "Logical CPUs", zh: "逻辑 CPU 数", es: "CPUs lógicas", id: "CPU logis", "pt-br": "CPUs lógicas" }, unit: { en: "logical", zh: "个", es: "lógicas", id: "logis", "pt-br": "lógicas" } },
      { id: "availableLogical", label: { en: "Logical CPUs left for VMs", zh: "可用于虚拟机的逻辑 CPU", es: "CPUs lógicas disponibles para VM", id: "CPU logis yang tersisa untuk VM", "pt-br": "CPUs lógicas restantes para VMs" }, unit: { en: "logical", zh: "个", es: "lógicas", id: "logis", "pt-br": "lógicas" } },
      { id: "allocatableVcpu", label: { en: "Allocatable vCPUs", zh: "可分配 vCPU 总数", es: "vCPU asignables", id: "vCPU yang dapat dialokasikan", "pt-br": "vCPUs alocáveis" }, unit: { en: "vCPU", zh: "个", es: "vCPU", id: "vCPU", "pt-br": "vCPU" } },
      { id: "vmCount", label: { en: "Virtual machines that fit", zh: "可承载虚拟机数", es: "Máquinas virtuales que caben", id: "Mesin virtual yang muat", "pt-br": "Máquinas virtuais que cabem" }, unit: { en: "VMs", zh: "台", es: "VM", id: "VM", "pt-br": "VMs" } }
    ],
    faq: {
      en: [["Does 2×24×2 mean 96 cores?", "No. That product is 96 logical CPUs. The physical core count is 2×24 = 48."], ["Where does the reserve go?", "It stays with the hypervisor and management and is subtracted before oversubscription."], ["Why is the VM count rounded down?", "A partial last VM is not counted. 368 ÷ 4 is exact in the default example, so the floor does not change it."], ["Does this include memory?", "No. Fit the CPU plan here, then check memory, disks and power for the same server."]],
      zh: [["2×24×2 是 96 个核心吗？", "不是。这个乘积是 96 个逻辑 CPU。物理核心是 2×24 = 48。"], ["预留扣在哪里？", "留给虚拟化层和管理，在乘超分比之前减掉。"], ["虚拟机数为什么向下取整？", "不够再开一台的零头不算。默认例子里 368÷4 正好整除，取整不改变结果。"], ["这里包含内存吗？", "不包含。先在这里看 CPU，再核对同一台服务器的内存、硬盘和电力。"]],
      es: [["¿2×24×2 son 96 núcleos?", "No. Ese producto son 96 CPUs lógicas. Los núcleos físicos son 2×24 = 48."], ["¿Dónde se resta la reserva?", "Queda en el hipervisor y la gestión, antes de aplicar la sobreasignación."], ["¿Por qué se redondea hacia abajo?", "Una VM incompleta no cuenta. En el ejemplo, 368 ÷ 4 es exacto."], ["¿Incluye la memoria?", "No. Revise aquí el CPU y después la memoria, los discos y la potencia del mismo servidor."]],
      id: [["Apakah 2×24×2 berarti 96 inti?", "Tidak. Hasil itu adalah 96 CPU logis. Inti fisik adalah 2×24 = 48."], ["Cadangan dikurangkan di mana?", "Tetap untuk hypervisor dan manajemen, sebelum oversubscription."], ["Mengapa jumlah VM dibulatkan ke bawah?", "VM yang tidak penuh tidak dihitung. Pada contoh, 368 ÷ 4 habis."], ["Apakah memori ikut dihitung?", "Tidak. Hitung CPU di sini, lalu periksa memori, disk, dan daya server yang sama."]],
      "pt-br": [["2×24×2 são 96 núcleos?", "Não. Esse produto são 96 CPUs lógicas. Os núcleos físicos são 2×24 = 48."], ["Onde a reserva é descontada?", "Fica com o hipervisor e a gestão, antes da oversubscription."], ["Por que a quantidade de VMs arredonda para baixo?", "Uma VM incompleta não entra. No exemplo, 368 ÷ 4 é exato."], ["Isto inclui memória?", "Não. Feche o plano de CPU aqui e depois confira memória, discos e energia do mesmo servidor."]]
    },
    errors: {
      en: { "socket-range": "Enter 1 to 64 sockets.", "core-range": "Enter 1 to 256 cores per socket.", "thread-range": "Enter 1 to 16 threads per core.", "reserved-range": "The reserve must be a whole number from 0 up to the logical CPU count.", "ratio-range": "Oversubscription must be greater than 0 and at most 64.", "vcpu-range": "Enter 1 to 1024 vCPUs per VM." },
      zh: { "socket-range": "插槽数请填 1 到 64 的整数。", "core-range": "每插槽核心数请填 1 到 256 的整数。", "thread-range": "每核线程数请填 1 到 16 的整数。", "reserved-range": "预留必须是 0 到逻辑 CPU 数之间的整数。", "ratio-range": "超分比要大于 0，并且不超过 64。", "vcpu-range": "每台 vCPU 请填 1 到 1024 的整数。" },
      es: { "socket-range": "Indique de 1 a 64 zócalos.", "core-range": "Indique de 1 a 256 núcleos por zócalo.", "thread-range": "Indique de 1 a 16 hilos por núcleo.", "reserved-range": "La reserva debe ser un entero entre 0 y las CPUs lógicas.", "ratio-range": "La sobreasignación debe ser mayor que 0 y como máximo 64.", "vcpu-range": "Indique de 1 a 1024 vCPU por VM." },
      id: { "socket-range": "Isi 1 sampai 64 soket.", "core-range": "Isi 1 sampai 256 inti per soket.", "thread-range": "Isi 1 sampai 16 thread per inti.", "reserved-range": "Cadangan harus bilangan bulat dari 0 sampai jumlah CPU logis.", "ratio-range": "Oversubscription harus lebih dari 0 dan paling banyak 64.", "vcpu-range": "Isi 1 sampai 1024 vCPU per VM." },
      "pt-br": { "socket-range": "Informe de 1 a 64 soquetes.", "core-range": "Informe de 1 a 256 núcleos por soquete.", "thread-range": "Informe de 1 a 16 threads por núcleo.", "reserved-range": "A reserva deve ser um inteiro de 0 até as CPUs lógicas.", "ratio-range": "A oversubscription deve ser maior que 0 e no máximo 64.", "vcpu-range": "Informe de 1 a 1024 vCPUs por VM." }
    },
    sources: ["https://www.intel.com/content/www/us/en/developer/articles/technical/intel-hyper-threading-technology.html", "https://www.kernel.org/doc/html/latest/admin-guide/kernel-parameters.html"],
    flowName: {
      en: "Host CPU plan, then the rest of the server",
      zh: "先排宿主机 CPU，再看这台服务器的其余资源",
      es: "Primero el CPU del host y después el resto del servidor",
      id: "Rencana CPU host, lalu sisa server",
      "pt-br": "Primeiro a CPU do host e depois o restante do servidor"
    },
    flowDesc: {
      en: "Count the virtual machines the CPU can carry, then open the same server's memory, RAID and load estimate.",
      zh: "先算 CPU 能放多少台虚拟机，再打开同一台服务器的内存、RAID 和负载估算。",
      es: "Cuente las VM que admite el CPU y abra la memoria, el RAID y la carga estimada del mismo servidor.",
      id: "Hitung VM yang dapat ditampung CPU, lalu buka memori, RAID, dan perkiraan beban server yang sama.",
      "pt-br": "Conte as VMs que a CPU comporta e abra a memória, o RAID e a carga estimada do mesmo servidor."
    },
    stepAction: {
      en: "Count logical CPUs, allocatable vCPUs and VM slots",
      zh: "算出逻辑 CPU、可分配 vCPU 和虚拟机台数",
      es: "Cuente CPUs lógicas, vCPU asignables y VM",
      id: "Hitung CPU logis, vCPU teralokasi, dan slot VM",
      "pt-br": "Conte CPUs lógicas, vCPUs alocáveis e VMs"
    },
    partnerAction: {
      en: "Read usable memory, RAID capacity and estimated load for that server",
      zh: "查看这台服务器的可用内存、RAID 容量和估算负载",
      es: "Lea la memoria útil, la capacidad RAID y la carga estimada de ese servidor",
      id: "Baca memori yang dapat dipakai, kapasitas RAID, dan beban perkiraan server itu",
      "pt-br": "Leia a memória útil, a capacidade de RAID e a carga estimada desse servidor"
    }
  }
];

TOOLS.push(...require("./tools-extra"));
TOOLS.push(...require("./tools-pon-ran"));
if (require.main === module) {
  require("./render-pages").render({
    root,
    site,
    tools: TOOLS,
    esc,
    uiFor: (locale) => UI[locale],
    copyName,
    copyDesc
  });
}
module.exports = { UI, esc };

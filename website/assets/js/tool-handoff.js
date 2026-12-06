/* One-click parameter handoff between related calculators.
   Values travel in the URL hash (#nel-next=) so the canonical URL stays clean
   and #nel= share links from the result workspace keep working. */
(function (root) {
  "use strict";

  var PREFIX = "nel-next=";

  var STRINGS = {
    en: {
      title: "Continue workflow",
      lead: "Send the current parameters into the next calculator.",
      imported: "Imported from {tool}.",
      prefilled: "Prefilled: {params}.",
      dismiss: "Dismiss",
      join: ", ",
      tools: {
        "pon-splitter-loss": "PON splitter loss",
        "onu-rx-power": "ONU receive power",
        "optical-power-budget": "Optical power budget",
        "fiber-loss": "Fiber loss",
        "fiber-latency-calculator": "Fiber latency",
        "pon-distance": "PON distance",
        "poe-power-budget-calculator": "PoE power budget",
        "poe-voltage-drop-calculator": "PoE voltage drop",
        "ups-capacity-battery-runtime-calculator": "UPS capacity and runtime",
        "data-center-cooling-load-calculator": "Cooling load",
        "network-rack-power-cooling-calculator": "Rack power and cooling",
        "ftth-cascade-splitter-topology-calculator": "FTTH cascade topology",
        "ip-camera-network-planner": "IP camera planner",
        "pue-data-center-energy-efficiency": "PUE and energy",
        "raid-storage-capacity-calculator": "RAID storage capacity",
        "ram-capacity-calculator": "RAM capacity",
        "memory-bandwidth-calculator": "Memory bandwidth",
        "ram-latency-calculator": "RAM latency",
        "server-hardware-planner": "Server hardware planner",
        "48v-battery-runtime": "48 V battery runtime",
        "telecom-rectifier-dc-power-sizing": "Telecom rectifier sizing",
        "telecom-ac-dc-breaker-sizing": "AC/DC breaker sizing",
        "dc-feeder-voltage-drop-calculator": "DC feeder voltage drop",
        "subnet-calculator": "Subnet calculator",
        "vlan-ip-capacity-planner": "VLAN and IP capacity",
        "switch-uplink-oversubscription-calculator": "Switch uplink oversubscription",
        "wifi-coverage-capacity-planner": "Wi-Fi coverage and capacity",
        "chromatic-dispersion-calculator": "Chromatic dispersion",
        "pmd-budget-calculator": "PMD budget"
      },
      params: {
        distance: "Fiber distance",
        wavelength: "Wavelength",
        attenuation: "Attenuation",
        spliceCount: "Splice count",
        spliceLoss: "Loss per splice",
        connectorCount: "Connector count",
        connectorLoss: "Loss per connector",
        splitter1: "Primary splitter",
        splitter2: "Secondary splitter",
        splitter3: "Third splitter",
        otherLoss: "Other passive loss",
        txPower: "Transmit power",
        txMaxPower: "Maximum transmit power",
        rxSensitivity: "Receiver sensitivity",
        rxOverload: "Overload threshold",
        opticalPenalty: "Optical path penalty",
        engineeringMargin: "Engineering margin",
        margin: "Engineering margin",
        measuredRx: "Estimated receive power",
        plannedDistance: "Planned distance",
        systemReach: "System reach",
        groupIndex: "Group index",
        distanceUnit: "Distance unit",
        loadW: "Device load",
        loadKW: "Critical load",
        qty: "Equipment count",
        util: "Utilization",
        standard: "PoE class",
        itKW: "IT equipment heat",
        cameraCount: "Camera count",
        bitrateMbps: "Camera bitrate",
        retentionDays: "Retention days",
        dutyHours: "Recording hours",
        raidLevel: "RAID level",
        driveCapacity: "Drive capacity",
        hotSpares: "Hot spares",
        requiredTb: "Required storage",
        calcMode: "Calculation mode",
        channels: "Memory channels",
        transferRate: "Transfer rate",
        dataRate: "Data rate",
        loadA: "Telecom load",
        dcVoltage: "DC bus voltage",
        headroom: "Engineering headroom",
        acV: "AC voltage",
        pf: "Power factor",
        phase: "AC phase",
        eff: "Conversion efficiency",
        dcV: "DC voltage",
        dcA: "DC load current",
        head: "Design headroom",
        dcHead: "DC branch headroom",
        growthPct: "Load growth",
        conservativePct: "Conservative reserve",
        ambientC: "Ambient temperature",
        altitudeM: "Altitude",
        voltage: "Source voltage",
        current: "Load current",
        length: "One-way length",
        area: "Conductor area",
        maxHosts: "Hosts per VLAN",
        ports: "Access ports",
        lengthKm: "Span length",
        deviceCount: "Device count"
      }
    },
    zh: {
      title: "继续工作流",
      lead: "将当前参数送入下一步计算器。",
      imported: "已从{tool}导入。",
      prefilled: "已预填：{params}。",
      dismiss: "关闭",
      join: "、",
      tools: {
        "pon-splitter-loss": "PON 分光损耗",
        "onu-rx-power": "ONU 接收光功率",
        "optical-power-budget": "光功率预算",
        "fiber-loss": "光纤损耗",
        "fiber-latency-calculator": "光纤时延",
        "pon-distance": "PON 距离",
        "poe-power-budget-calculator": "PoE 功率预算",
        "poe-voltage-drop-calculator": "PoE 线路压降",
        "ups-capacity-battery-runtime-calculator": "UPS 容量与续航",
        "data-center-cooling-load-calculator": "制冷负荷",
        "network-rack-power-cooling-calculator": "机柜电力与制冷",
        "ftth-cascade-splitter-topology-calculator": "FTTH 级联拓扑",
        "ip-camera-network-planner": "IP 摄像头规划",
        "pue-data-center-energy-efficiency": "PUE 与能效",
        "raid-storage-capacity-calculator": "RAID 存储容量",
        "ram-capacity-calculator": "内存容量",
        "memory-bandwidth-calculator": "内存带宽",
        "ram-latency-calculator": "内存延迟",
        "server-hardware-planner": "服务器硬件规划",
        "48v-battery-runtime": "48 V 电池续航",
        "telecom-rectifier-dc-power-sizing": "通信整流容量",
        "telecom-ac-dc-breaker-sizing": "交直流断路器",
        "dc-feeder-voltage-drop-calculator": "直流馈线压降",
        "subnet-calculator": "子网划分",
        "vlan-ip-capacity-planner": "VLAN 与 IP 容量",
        "switch-uplink-oversubscription-calculator": "交换机上联超售",
        "wifi-coverage-capacity-planner": "Wi-Fi 覆盖与容量",
        "chromatic-dispersion-calculator": "色度色散",
        "pmd-budget-calculator": "PMD 预算"
      },
      params: {
        distance: "光纤距离",
        wavelength: "波长",
        attenuation: "衰减系数",
        spliceCount: "熔接点数量",
        spliceLoss: "每个熔接点损耗",
        connectorCount: "连接器数量",
        connectorLoss: "每个连接器损耗",
        splitter1: "一级分光器",
        splitter2: "二级分光器",
        splitter3: "三级分光器",
        otherLoss: "其他无源损耗",
        txPower: "发送功率",
        txMaxPower: "最大发送功率",
        rxSensitivity: "接收灵敏度",
        rxOverload: "过载门限",
        opticalPenalty: "光路代价",
        engineeringMargin: "工程余量",
        margin: "工程余量",
        measuredRx: "预计接收光功率",
        plannedDistance: "规划距离",
        systemReach: "系统可达距离",
        groupIndex: "群折射率",
        distanceUnit: "距离单位",
        loadW: "设备负载",
        loadKW: "关键负载",
        qty: "设备数量",
        util: "利用率",
        standard: "PoE 等级",
        itKW: "IT 设备热量",
        cameraCount: "摄像机数量",
        bitrateMbps: "摄像机码率",
        retentionDays: "保留天数",
        dutyHours: "每天录像小时",
        raidLevel: "RAID 级别",
        driveCapacity: "单盘容量",
        hotSpares: "热备盘",
        requiredTb: "所需容量",
        calcMode: "计算模式",
        channels: "内存通道",
        transferRate: "传输速率",
        dataRate: "数据速率",
        loadA: "通信负载",
        dcVoltage: "直流母线电压",
        headroom: "工程余量",
        acV: "交流电压",
        pf: "功率因数",
        phase: "交流相制",
        eff: "转换效率",
        dcV: "直流电压",
        dcA: "直流负载电流",
        head: "设计余量",
        dcHead: "直流支路余量",
        growthPct: "负载增长",
        conservativePct: "保守余量",
        ambientC: "环境温度",
        altitudeM: "海拔",
        voltage: "源电压",
        current: "负载电流",
        length: "单程长度",
        area: "导体截面积",
        maxHosts: "每 VLAN 主机数",
        ports: "接入端口",
        lengthKm: "跨段长度",
        deviceCount: "设备数量"
      }
    },
    es: {
      title: "Continuar el flujo",
      lead: "Envíe los parámetros actuales a la siguiente calculadora.",
      imported: "Importado desde {tool}.",
      prefilled: "Valores precargados: {params}.",
      dismiss: "Cerrar",
      join: ", ",
      tools: {
        "pon-splitter-loss": "Pérdida del divisor PON",
        "onu-rx-power": "Potencia de recepción de la ONU",
        "optical-power-budget": "Presupuesto de potencia óptica",
        "fiber-loss": "Pérdida de fibra",
        "fiber-latency-calculator": "Latencia de fibra",
        "pon-distance": "Distancia PON",
        "poe-power-budget-calculator": "Presupuesto de potencia PoE",
        "poe-voltage-drop-calculator": "Caída de tensión PoE",
        "ups-capacity-battery-runtime-calculator": "Capacidad y autonomía del UPS",
        "data-center-cooling-load-calculator": "Carga de refrigeración",
        "network-rack-power-cooling-calculator": "Energía y refrigeración del rack",
        "ftth-cascade-splitter-topology-calculator": "Topología de cascada FTTH",
        "ip-camera-network-planner": "Planificador de cámaras IP",
        "pue-data-center-energy-efficiency": "PUE y energía",
        "raid-storage-capacity-calculator": "Capacidad de almacenamiento RAID",
        "ram-capacity-calculator": "Capacidad de RAM",
        "memory-bandwidth-calculator": "Ancho de banda de memoria",
        "ram-latency-calculator": "Latencia de RAM",
        "server-hardware-planner": "Planificador de hardware de servidor",
        "48v-battery-runtime": "Autonomía de batería de 48 V",
        "telecom-rectifier-dc-power-sizing": "Dimensionado del rectificador",
        "telecom-ac-dc-breaker-sizing": "Dimensionado de interruptores CA/CC",
        "dc-feeder-voltage-drop-calculator": "Caída de tensión del alimentador CC",
        "subnet-calculator": "Calculadora de subredes",
        "vlan-ip-capacity-planner": "Capacidad de VLAN e IP",
        "switch-uplink-oversubscription-calculator": "Sobresuscripción del enlace ascendente",
        "wifi-coverage-capacity-planner": "Cobertura y capacidad Wi-Fi",
        "chromatic-dispersion-calculator": "Dispersión cromática",
        "pmd-budget-calculator": "Presupuesto de PMD"
      },
      params: {
        distance: "Distancia de fibra",
        wavelength: "Longitud de onda",
        attenuation: "Atenuación",
        spliceCount: "Cantidad de empalmes",
        spliceLoss: "Pérdida por empalme",
        connectorCount: "Cantidad de conectores",
        connectorLoss: "Pérdida por conector",
        splitter1: "Divisor primario",
        splitter2: "Divisor secundario",
        splitter3: "Tercer divisor",
        otherLoss: "Otra pérdida pasiva",
        txPower: "Potencia de transmisión",
        txMaxPower: "Potencia máxima de transmisión",
        rxSensitivity: "Sensibilidad del receptor",
        rxOverload: "Umbral de sobrecarga",
        opticalPenalty: "Penalización de ruta óptica",
        engineeringMargin: "Margen de ingeniería",
        margin: "Margen de ingeniería",
        measuredRx: "Potencia de recepción estimada",
        plannedDistance: "Distancia planificada",
        systemReach: "Alcance del sistema",
        groupIndex: "Índice de grupo",
        distanceUnit: "Unidad de distancia",
        loadW: "Carga del dispositivo",
        loadKW: "Carga crítica",
        qty: "Cantidad de equipos",
        util: "Utilización",
        standard: "Clase PoE",
        itKW: "Calor de los equipos TI",
        cameraCount: "Cantidad de cámaras",
        bitrateMbps: "Bitrate de la cámara",
        retentionDays: "Días de retención",
        dutyHours: "Horas de grabación",
        raidLevel: "Nivel RAID",
        driveCapacity: "Capacidad del disco",
        hotSpares: "Discos de repuesto",
        requiredTb: "Almacenamiento requerido",
        calcMode: "Modo de cálculo",
        channels: "Canales de memoria",
        transferRate: "Tasa de transferencia",
        dataRate: "Tasa de datos",
        loadA: "Carga de telecomunicaciones",
        dcVoltage: "Tensión del bus CC",
        headroom: "Margen de ingeniería",
        acV: "Tensión de CA",
        pf: "Factor de potencia",
        phase: "Fase de CA",
        eff: "Eficiencia de conversión",
        dcV: "Tensión de CC",
        dcA: "Corriente de carga CC",
        head: "Margen de diseño",
        dcHead: "Margen de la rama CC",
        growthPct: "Crecimiento de la carga",
        conservativePct: "Reserva conservadora",
        ambientC: "Temperatura ambiente",
        altitudeM: "Altitud",
        voltage: "Tensión de origen",
        current: "Corriente de carga",
        length: "Longitud de ida",
        area: "Sección del conductor",
        maxHosts: "Hosts por VLAN",
        ports: "Puertos de acceso",
        lengthKm: "Longitud del vano",
        deviceCount: "Cantidad de dispositivos"
      }
    },
    id: {
      title: "Lanjutkan alur kerja",
      lead: "Kirim parameter saat ini ke kalkulator berikutnya.",
      imported: "Diimpor dari {tool}.",
      prefilled: "Parameter terisi: {params}.",
      dismiss: "Tutup",
      join: ", ",
      tools: {
        "pon-splitter-loss": "Rugi splitter PON",
        "onu-rx-power": "Daya terima ONU",
        "optical-power-budget": "Anggaran daya optik",
        "fiber-loss": "Rugi serat",
        "fiber-latency-calculator": "Latensi serat",
        "pon-distance": "Jarak PON",
        "poe-power-budget-calculator": "Anggaran daya PoE",
        "poe-voltage-drop-calculator": "Jatuh tegangan PoE",
        "ups-capacity-battery-runtime-calculator": "Kapasitas dan runtime UPS",
        "data-center-cooling-load-calculator": "Beban pendinginan",
        "network-rack-power-cooling-calculator": "Daya dan pendinginan rak",
        "ftth-cascade-splitter-topology-calculator": "Topologi kaskade FTTH",
        "ip-camera-network-planner": "Perencana kamera IP",
        "pue-data-center-energy-efficiency": "PUE dan energi",
        "raid-storage-capacity-calculator": "Kapasitas penyimpanan RAID",
        "ram-capacity-calculator": "Kapasitas RAM",
        "memory-bandwidth-calculator": "Bandwidth memori",
        "ram-latency-calculator": "Latensi RAM",
        "server-hardware-planner": "Perencana perangkat keras server",
        "48v-battery-runtime": "Runtime baterai 48 V",
        "telecom-rectifier-dc-power-sizing": "Ukuran penyearah telekomunikasi",
        "telecom-ac-dc-breaker-sizing": "Ukuran pemutus AC/DC",
        "dc-feeder-voltage-drop-calculator": "Jatuh tegangan penyulang DC",
        "subnet-calculator": "Kalkulator subnet",
        "vlan-ip-capacity-planner": "Kapasitas VLAN dan IP",
        "switch-uplink-oversubscription-calculator": "Oversubscription uplink switch",
        "wifi-coverage-capacity-planner": "Cakupan dan kapasitas Wi-Fi",
        "chromatic-dispersion-calculator": "Dispersi kromatik",
        "pmd-budget-calculator": "Anggaran PMD"
      },
      params: {
        distance: "Jarak serat",
        wavelength: "Panjang gelombang",
        attenuation: "Redaman",
        spliceCount: "Jumlah sambungan",
        spliceLoss: "Rugi per sambungan",
        connectorCount: "Jumlah konektor",
        connectorLoss: "Rugi per konektor",
        splitter1: "Splitter primer",
        splitter2: "Splitter sekunder",
        splitter3: "Splitter ketiga",
        otherLoss: "Rugi pasif lain",
        txPower: "Daya pancar",
        txMaxPower: "Daya pancar maksimum",
        rxSensitivity: "Sensitivitas penerima",
        rxOverload: "Ambang beban lebih",
        opticalPenalty: "Penalti jalur optik",
        engineeringMargin: "Margin rekayasa",
        margin: "Margin rekayasa",
        measuredRx: "Daya terima perkiraan",
        plannedDistance: "Jarak rencana",
        systemReach: "Jangkauan sistem",
        groupIndex: "Indeks grup",
        distanceUnit: "Satuan jarak",
        loadW: "Beban perangkat",
        loadKW: "Beban kritis",
        qty: "Jumlah perangkat",
        util: "Utilisasi",
        standard: "Kelas PoE",
        itKW: "Panas peralatan IT",
        cameraCount: "Jumlah kamera",
        bitrateMbps: "Bitrate kamera",
        retentionDays: "Hari retensi",
        dutyHours: "Jam perekaman",
        raidLevel: "Level RAID",
        driveCapacity: "Kapasitas drive",
        hotSpares: "Hot spare",
        requiredTb: "Penyimpanan yang dibutuhkan",
        calcMode: "Mode perhitungan",
        channels: "Kanal memori",
        transferRate: "Laju transfer",
        dataRate: "Laju data",
        loadA: "Beban telekomunikasi",
        dcVoltage: "Tegangan bus DC",
        headroom: "Cadangan rekayasa",
        acV: "Tegangan AC",
        pf: "Faktor daya",
        phase: "Fase AC",
        eff: "Efisiensi konversi",
        dcV: "Tegangan DC",
        dcA: "Arus beban DC",
        head: "Cadangan desain",
        dcHead: "Cadangan cabang DC",
        growthPct: "Pertumbuhan beban",
        conservativePct: "Cadangan konservatif",
        ambientC: "Suhu lingkungan",
        altitudeM: "Ketinggian",
        voltage: "Tegangan sumber",
        current: "Arus beban",
        length: "Panjang satu arah",
        area: "Luas penghantar",
        maxHosts: "Host per VLAN",
        ports: "Port akses",
        lengthKm: "Panjang span",
        deviceCount: "Jumlah perangkat"
      }
    },
    "pt-BR": {
      title: "Continuar o fluxo",
      lead: "Envie os parâmetros atuais para a próxima calculadora.",
      imported: "Importado de {tool}.",
      prefilled: "Valores preenchidos: {params}.",
      dismiss: "Fechar",
      join: ", ",
      tools: {
        "pon-splitter-loss": "Perda do divisor PON",
        "onu-rx-power": "Potência de recepção da ONU",
        "optical-power-budget": "Orçamento de potência óptica",
        "fiber-loss": "Perda de fibra",
        "fiber-latency-calculator": "Latência da fibra",
        "pon-distance": "Distância PON",
        "poe-power-budget-calculator": "Orçamento de potência PoE",
        "poe-voltage-drop-calculator": "Queda de tensão PoE",
        "ups-capacity-battery-runtime-calculator": "Capacidade e autonomia do UPS",
        "data-center-cooling-load-calculator": "Carga de refrigeração",
        "network-rack-power-cooling-calculator": "Energia e refrigeração do rack",
        "ftth-cascade-splitter-topology-calculator": "Topologia de cascata FTTH",
        "ip-camera-network-planner": "Planejador de câmeras IP",
        "pue-data-center-energy-efficiency": "PUE e energia",
        "raid-storage-capacity-calculator": "Capacidade de armazenamento RAID",
        "ram-capacity-calculator": "Capacidade de RAM",
        "memory-bandwidth-calculator": "Largura de banda de memória",
        "ram-latency-calculator": "Latência de RAM",
        "server-hardware-planner": "Planejador de hardware de servidor",
        "48v-battery-runtime": "Autonomia da bateria de 48 V",
        "telecom-rectifier-dc-power-sizing": "Dimensionamento do retificador",
        "telecom-ac-dc-breaker-sizing": "Dimensionamento de disjuntores CA/CC",
        "dc-feeder-voltage-drop-calculator": "Queda de tensão do alimentador CC",
        "subnet-calculator": "Calculadora de sub-redes",
        "vlan-ip-capacity-planner": "Capacidade de VLAN e IP",
        "switch-uplink-oversubscription-calculator": "Superassinatura do uplink do switch",
        "wifi-coverage-capacity-planner": "Cobertura e capacidade Wi-Fi",
        "chromatic-dispersion-calculator": "Dispersão cromática",
        "pmd-budget-calculator": "Orçamento de PMD"
      },
      params: {
        distance: "Distância da fibra",
        wavelength: "Comprimento de onda",
        attenuation: "Atenuação",
        spliceCount: "Quantidade de emendas",
        spliceLoss: "Perda por emenda",
        connectorCount: "Quantidade de conectores",
        connectorLoss: "Perda por conector",
        splitter1: "Divisor primário",
        splitter2: "Divisor secundário",
        splitter3: "Terceiro divisor",
        otherLoss: "Outra perda passiva",
        txPower: "Potência de transmissão",
        txMaxPower: "Potência máxima de transmissão",
        rxSensitivity: "Sensibilidade do receptor",
        rxOverload: "Limite de sobrecarga",
        opticalPenalty: "Penalidade do percurso óptico",
        engineeringMargin: "Margem de engenharia",
        margin: "Margem de engenharia",
        measuredRx: "Potência de recepção estimada",
        plannedDistance: "Distância planejada",
        systemReach: "Alcance do sistema",
        groupIndex: "Índice de grupo",
        distanceUnit: "Unidade de distância",
        loadW: "Carga do dispositivo",
        loadKW: "Carga crítica",
        qty: "Quantidade de equipamentos",
        util: "Utilização",
        standard: "Classe PoE",
        itKW: "Calor dos equipamentos de TI",
        cameraCount: "Quantidade de câmeras",
        bitrateMbps: "Taxa da câmera",
        retentionDays: "Dias de retenção",
        dutyHours: "Horas de gravação",
        raidLevel: "Nível RAID",
        driveCapacity: "Capacidade do disco",
        hotSpares: "Discos sobressalentes",
        requiredTb: "Armazenamento exigido",
        calcMode: "Modo de cálculo",
        channels: "Canais de memória",
        transferRate: "Taxa de transferência",
        dataRate: "Taxa de dados",
        loadA: "Carga de telecomunicações",
        dcVoltage: "Tensão do barramento CC",
        headroom: "Folga de engenharia",
        acV: "Tensão CA",
        pf: "Fator de potência",
        phase: "Fase CA",
        eff: "Eficiência de conversão",
        dcV: "Tensão CC",
        dcA: "Corrente de carga CC",
        head: "Folga de projeto",
        dcHead: "Folga do ramo CC",
        growthPct: "Crescimento da carga",
        conservativePct: "Reserva conservadora",
        ambientC: "Temperatura ambiente",
        altitudeM: "Altitude",
        voltage: "Tensão da fonte",
        current: "Corrente de carga",
        length: "Comprimento de ida",
        area: "Seção do condutor",
        maxHosts: "Hosts por VLAN",
        ports: "Portas de acesso",
        lengthKm: "Comprimento do vão",
        deviceCount: "Quantidade de dispositivos"
      }
    }
  };

  var OPTIONS = {
    "onu-rx-power": {
      wavelength: ["1310", "1490", "1550", "custom"],
      splitter1: ["0", "3.7", "7.2", "10.5", "13.8", "17", "20.5"],
      splitter2: ["0", "3.7", "7.2", "10.5", "13.8"]
    },
    "optical-power-budget": {
      wavelength: ["1310", "1490", "1550", "1625"],
      splitter1: ["0", "3.5", "7.0", "10.5", "13.8", "17.0", "20.5"],
      splitter2: ["0", "3.5", "7.0", "10.5", "13.8", "17.0", "20.5"],
      splitter3: ["0", "3.5", "7.0", "10.5", "13.8", "17.0", "20.5"]
    },
    "fiber-loss": {
      wavelength: ["1310", "1490", "1550", "custom"],
      splitter1: ["0", "3.7", "7.2", "10.5", "13.8", "17", "20.5"],
      splitter2: ["0", "3.7", "7.2", "10.5", "13.8", "17", "20.5"]
    },
    "pon-distance": {
      wavelength: ["1310", "1490", "1550", "custom"],
      splitter1: ["0", "3.7", "7.2", "10.5", "13.8", "17", "20.5"],
      splitter2: ["0", "3.7", "7.2", "10.5", "13.8"]
    },
    "fiber-latency-calculator": {
      distanceUnit: ["km", "mi", "m"]
    },
    "poe-voltage-drop-calculator": {
      standard: ["", "802.3af", "802.3at", "802.3bt-60", "802.3bt-90"]
    }
  };

  var GROUP_INDEX = { "1310": "1.4677", "1550": "1.4682" };
  var POE_CLASS = { af: "802.3af", at: "802.3at", bt3: "802.3bt-60", bt4: "802.3bt-90" };

  var CHAINS = [
    { from: "pon-splitter-loss", to: "onu-rx-power", kind: "optical-rx" },
    { from: "pon-splitter-loss", to: "optical-power-budget", kind: "optical-budget" },
    { from: "fiber-loss", to: "optical-power-budget", kind: "fiber-budget" },
    { from: "fiber-loss", to: "fiber-latency-calculator", kind: "latency" },
    { from: "optical-power-budget", to: "onu-rx-power", kind: "optical-rx" },
    { from: "optical-power-budget", to: "pon-distance", kind: "pon-distance" },
    { from: "poe-power-budget-calculator", to: "poe-voltage-drop-calculator", kind: "poe-drop" },
    { from: "poe-power-budget-calculator", to: "ups-capacity-battery-runtime-calculator", kind: "poe-ups" },
    { from: "data-center-cooling-load-calculator", to: "network-rack-power-cooling-calculator", kind: "cooling-rack" },
    { from: "data-center-cooling-load-calculator", to: "ups-capacity-battery-runtime-calculator", kind: "cooling-ups" },
    { from: "ftth-cascade-splitter-topology-calculator", to: "onu-rx-power", kind: "optical-rx" },
    { from: "ftth-cascade-splitter-topology-calculator", to: "optical-power-budget", kind: "optical-budget" },
    { from: "ip-camera-network-planner", to: "poe-power-budget-calculator", kind: "camera-poe" },
    { from: "ip-camera-network-planner", to: "ups-capacity-battery-runtime-calculator", kind: "camera-ups" },
    { from: "pue-data-center-energy-efficiency", to: "data-center-cooling-load-calculator", kind: "pue-cooling" },
    { from: "pue-data-center-energy-efficiency", to: "ups-capacity-battery-runtime-calculator", kind: "pue-ups" },
    { from: "ip-camera-network-planner", to: "raid-storage-capacity-calculator", kind: "camera-raid" },
    { from: "raid-storage-capacity-calculator", to: "ip-camera-network-planner", kind: "raid-camera" },
    { from: "raid-storage-capacity-calculator", to: "ups-capacity-battery-runtime-calculator", kind: "raid-ups" },
    { from: "raid-storage-capacity-calculator", to: "network-rack-power-cooling-calculator", kind: "raid-rack" },
    { from: "ram-capacity-calculator", to: "memory-bandwidth-calculator", kind: "memory-channels" },
    { from: "memory-bandwidth-calculator", to: "ram-capacity-calculator", kind: "memory-channels" },
    { from: "memory-bandwidth-calculator", to: "ram-latency-calculator", kind: "memory-rate" },
    { from: "ram-latency-calculator", to: "memory-bandwidth-calculator", kind: "memory-rate" },
    { from: "server-hardware-planner", to: "ram-capacity-calculator", kind: "server-ram" },
    { from: "server-hardware-planner", to: "memory-bandwidth-calculator", kind: "server-bandwidth" },
    { from: "server-hardware-planner", to: "ram-latency-calculator", kind: "memory-rate" },
    { from: "server-hardware-planner", to: "raid-storage-capacity-calculator", kind: "server-raid" },
    { from: "server-hardware-planner", to: "network-rack-power-cooling-calculator", kind: "server-power" },
    { from: "server-hardware-planner", to: "ups-capacity-battery-runtime-calculator", kind: "server-power" },
    { from: "48v-battery-runtime", to: "telecom-rectifier-dc-power-sizing", kind: "battery-rectifier" },
    { from: "telecom-rectifier-dc-power-sizing", to: "telecom-ac-dc-breaker-sizing", kind: "rectifier-breaker" },
    { from: "telecom-ac-dc-breaker-sizing", to: "dc-feeder-voltage-drop-calculator", kind: "breaker-feeder" },
    { from: "subnet-calculator", to: "vlan-ip-capacity-planner", kind: "subnet-vlan" },
    { from: "vlan-ip-capacity-planner", to: "switch-uplink-oversubscription-calculator", kind: "vlan-switch" },
    { from: "wifi-coverage-capacity-planner", to: "poe-power-budget-calculator", kind: "wifi-poe" },
    { from: "poe-voltage-drop-calculator", to: "ups-capacity-battery-runtime-calculator", kind: "drop-ups" },
    { from: "fiber-loss", to: "chromatic-dispersion-calculator", kind: "span-cd" },
    { from: "optical-power-budget", to: "chromatic-dispersion-calculator", kind: "span-cd" },
    { from: "chromatic-dispersion-calculator", to: "pmd-budget-calculator", kind: "cd-pmd" }
  ];

  function localeId(doc) {
    var lang = ((doc && doc.documentElement && doc.documentElement.lang) || "").toLowerCase();
    var marker = doc && doc.documentElement && doc.documentElement.getAttribute("data-nel-locale");
    if (marker === "zh" || lang.indexOf("zh") === 0) return "zh";
    if (marker === "es" || lang.indexOf("es") === 0) return "es";
    if (marker === "id" || lang === "id" || lang.indexOf("id-") === 0) return "id";
    if (marker === "pt-BR" || lang.indexOf("pt") === 0) return "pt-BR";
    return "en";
  }

  function copyFor(id) {
    return STRINGS[id] || STRINGS.en;
  }

  function fill(template, values) {
    return String(template || "").replace(/\{(\w+)\}/g, function (_, key) {
      return values[key] == null ? "" : String(values[key]);
    });
  }

  function n(value, fallback) {
    var number = Number(value);
    return Number.isFinite(number) ? number : fallback;
  }

  function fmt(value, digits) {
    if (!Number.isFinite(value)) return "";
    var factor = Math.pow(10, digits);
    var rounded = Math.round((value + Number.EPSILON) * factor) / factor;
    var text = rounded.toFixed(digits);
    if (digits > 0) text = text.replace(/(\.\d*?)0+$/, "$1").replace(/\.$/, "");
    return text;
  }

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
  }

  function snap(value, options) {
    if (!options || !options.length) return null;
    var text = String(value);
    for (var i = 0; i < options.length; i++) if (options[i] === text) return options[i];
    var number = Number(value);
    if (!Number.isFinite(number)) return null;
    var best = null;
    var bestDist = Infinity;
    options.forEach(function (option) {
      if (option === "") return;
      var optionNumber = Number(option);
      if (!Number.isFinite(optionNumber)) return;
      var dist = Math.abs(optionNumber - number);
      if (dist < bestDist - 1e-9) {
        best = option;
        bestDist = dist;
      }
    });
    return best;
  }

  function hashParts(hash) {
    var raw = String(hash || "");
    if (raw.charAt(0) === "#") raw = raw.slice(1);
    return raw.split("&").filter(Boolean);
  }

  function encodeHandoff(payload) {
    var json = JSON.stringify({ v: 1, from: payload.from, to: payload.to, f: payload.f });
    var b64 = btoa(unescape(encodeURIComponent(json))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
    return PREFIX + b64;
  }

  function decodeHandoff(hash) {
    var token = "";
    hashParts(hash).some(function (part) {
      if (part.indexOf(PREFIX) !== 0) return false;
      token = part.slice(PREFIX.length);
      return true;
    });
    if (!token) return null;
    try {
      var pad = token.length % 4 ? "=".repeat(4 - (token.length % 4)) : "";
      var b64 = token.replace(/-/g, "+").replace(/_/g, "/") + pad;
      var parsed = JSON.parse(decodeURIComponent(escape(atob(b64))));
      if (!parsed || parsed.v !== 1 || typeof parsed.from !== "string" || typeof parsed.to !== "string" || !Array.isArray(parsed.f)) return null;
      var fields = {};
      var keys = [];
      parsed.f.forEach(function (pair) {
        if (!Array.isArray(pair) || typeof pair[0] !== "string" || pair.length < 2) return;
        fields[pair[0]] = String(pair[1]);
        keys.push(pair[0]);
      });
      if (!keys.length) return null;
      return { from: parsed.from, to: parsed.to, fields: fields, keys: keys };
    } catch (error) {
      return null;
    }
  }

  function localeFolder(id) {
    if (id === "pt-BR") return "pt-br";
    if (id === "en") return "";
    return id;
  }

  function toolUrl(slug, locale) {
    var folder = localeFolder(locale);
    return "/tools/" + slug + "/" + (folder ? folder + "/" : "");
  }

  function handoffUrl(locale, payload) {
    return toolUrl(payload.to, locale) + "#" + encodeHandoff(payload);
  }

  function opticalModel(values) {
    var margin = n(values.engineeringMargin != null && values.engineeringMargin !== "" ? values.engineeringMargin : values.margin, 0);
    margin += n(values.aging, 0) + n(values.temperature, 0) + n(values.maintenance, 0) + n(values.protection, 0);
    return {
      distance: n(values.distance, NaN),
      wavelength: values.wavelength == null ? "" : String(values.wavelength),
      attenuation: n(values.attenuation, NaN),
      spliceCount: n(values.spliceCount, 0),
      spliceLoss: n(values.spliceLoss, 0),
      connectorCount: n(values.connectorCount, 0),
      connectorLoss: n(values.connectorLoss, 0),
      splitter1: values.splitter1,
      splitter2: values.splitter2,
      splitter3: values.splitter3,
      otherLoss: n(values.otherLoss, 0),
      tx: n(values.txPower, NaN),
      txMax: values.txMaxPower,
      sens: values.rxSensitivity != null && values.rxSensitivity !== "" ? values.rxSensitivity : values.rxThreshold,
      over: values.rxOverload,
      penalty: values.opticalPenalty,
      margin: margin,
      systemReach: values.systemReach
    };
  }

  function assignSplitters(fields, model, target) {
    var options = OPTIONS[target] || {};
    var other = model.otherLoss;
    ["splitter1", "splitter2", "splitter3"].forEach(function (key) {
      if (model[key] == null || model[key] === "") return;
      if (options[key]) {
        var snapped = snap(model[key], options[key]);
        if (snapped != null) fields[key] = snapped;
      } else if (key === "splitter3" && n(model[key], 0) > 0) {
        other += n(model[key], 0);
      }
    });
    fields.otherLoss = fmt(other, 4);
  }

  function assignPlant(fields, highlights, model, target) {
    if (Number.isFinite(model.distance)) {
      fields.distance = fmt(model.distance, 4);
      highlights.push({ key: "distance", text: fields.distance + " km" });
    }
    var waves = (OPTIONS[target] || {}).wavelength;
    if (waves && waves.indexOf(model.wavelength) >= 0) fields.wavelength = model.wavelength;
    if (Number.isFinite(model.attenuation)) {
      fields.attenuation = fmt(model.attenuation, 4);
      highlights.push({ key: "attenuation", text: fields.attenuation + " dB/km" });
    }
    fields.spliceCount = fmt(model.spliceCount, 0);
    fields.spliceLoss = fmt(model.spliceLoss, 4);
    fields.connectorCount = fmt(model.connectorCount, 0);
    fields.connectorLoss = fmt(model.connectorLoss, 4);
    assignSplitters(fields, model, target);
    if (Number.isFinite(model.tx)) fields.txPower = fmt(model.tx, 4);
    if (model.sens != null && model.sens !== "" && Number.isFinite(n(model.sens, NaN))) fields.rxSensitivity = fmt(n(model.sens, NaN), 4);
    if (model.over != null && model.over !== "" && Number.isFinite(n(model.over, NaN))) fields.rxOverload = fmt(n(model.over, NaN), 4);
    if (model.txMax != null && model.txMax !== "" && Number.isFinite(n(model.txMax, NaN)) && target === "optical-power-budget") {
      fields.txMaxPower = fmt(n(model.txMax, NaN), 4);
    }
    if (model.penalty != null && model.penalty !== "" && Number.isFinite(n(model.penalty, NaN)) && target === "optical-power-budget") {
      fields.opticalPenalty = fmt(n(model.penalty, NaN), 4);
    }
  }

  function sourceReceive(model) {
    if (!Number.isFinite(model.distance) || !Number.isFinite(model.attenuation) || !Number.isFinite(model.tx)) return NaN;
    return model.tx - (
      model.distance * model.attenuation +
      model.spliceCount * model.spliceLoss +
      model.connectorCount * model.connectorLoss +
      n(model.splitter1, 0) + n(model.splitter2, 0) + n(model.splitter3, 0) +
      model.otherLoss
    );
  }

  function optionalEngine(globalName, relativePath) {
    if (root[globalName]) return root[globalName];
    if (typeof require !== "function") return null;
    try { return require(relativePath); } catch (error) { return null; }
  }

  function copyValues(values) {
    var input = {};
    Object.keys(values || {}).forEach(function (key) { input[key] = values[key]; });
    return input;
  }

  function passNumber(fields, values, sourceKey, targetKey, min, max) {
    if (values[sourceKey] == null || values[sourceKey] === "" || !Number.isFinite(n(values[sourceKey], NaN))) return false;
    var number = n(values[sourceKey], 0);
    if (min != null && number < min) number = min;
    if (max != null && number > max) number = max;
    fields[targetKey] = fmt(number, 4);
    return true;
  }

  function batteryLoadA(values) {
    if (values.loadMode === "current") return Math.max(0, n(values.loadCurrentA, NaN));
    if (values.equipmentCurrentA != null && values.equipmentCurrentA !== "") return Math.max(0, n(values.equipmentCurrentA, NaN));
    return NaN;
  }

  function poeRequiredKw(values) {
    var device = Math.max(0, n(values.deviceWatts, 0));
    var loss = clamp(n(values.cableLoss, 0), 0, 40) / 100;
    var head = clamp(n(values.headroom, 0), 0, 80) / 100;
    var count = Math.max(1, Math.floor(n(values.deviceCount, 1)));
    var source = loss >= 1 ? device : device / (1 - loss);
    return source * count * (1 + head) / 1000;
  }

  function project(from, to, values) {
    var chain = null;
    for (var i = 0; i < CHAINS.length; i++) {
      if (CHAINS[i].from === from && CHAINS[i].to === to) chain = CHAINS[i];
    }
    if (!chain) return null;
    var fields = {};
    var highlights = [];
    var model = opticalModel(values || {});
    if (chain.kind === "optical-rx" || chain.kind === "optical-budget" || chain.kind === "fiber-budget") {
      assignPlant(fields, highlights, model, to);
      if (chain.kind === "optical-rx") {
        var rx = sourceReceive(model);
        if (Number.isFinite(rx)) {
          fields.measuredRx = fmt(rx, 2);
          highlights.unshift({ key: "measuredRx", text: fields.measuredRx + " dBm" });
        }
      } else {
        fields.engineeringMargin = fmt(model.margin, 4);
        highlights.push({ key: "engineeringMargin", text: fields.engineeringMargin + " dB" });
      }
    } else if (chain.kind === "pon-distance") {
      assignPlant(fields, highlights, model, to);
      highlights = highlights.filter(function (item) { return item.key !== "distance"; });
      if (Number.isFinite(model.distance)) {
        fields.plannedDistance = fmt(model.distance, 4);
        highlights.unshift({ key: "plannedDistance", text: fields.plannedDistance + " km" });
        delete fields.distance;
      }
      fields.margin = fmt(model.margin, 4);
      highlights.push({ key: "margin", text: fields.margin + " dB" });
      if (model.systemReach != null && model.systemReach !== "" && Number.isFinite(n(model.systemReach, NaN))) {
        fields.systemReach = fmt(n(model.systemReach, NaN), 4);
      }
    } else if (chain.kind === "latency") {
      if (Number.isFinite(model.distance)) {
        fields.distance = fmt(model.distance, 4);
        fields.distanceUnit = "km";
        highlights.push({ key: "distance", text: fields.distance + " km" });
      }
      var group = GROUP_INDEX[model.wavelength];
      if (group) {
        fields.groupIndexPreset = group;
        fields.groupIndex = group;
        highlights.push({ key: "groupIndex", text: group });
      }
    } else if (chain.kind === "poe-drop") {
      var watts = n(values.deviceWatts, NaN);
      if (Number.isFinite(watts)) {
        fields.loadW = fmt(Math.max(0, watts), 4);
        highlights.push({ key: "loadW", text: fields.loadW + " W" });
      }
      if (POE_CLASS[values.standard]) fields.standard = POE_CLASS[values.standard];
    } else if (chain.kind === "poe-ups") {
      var kw = poeRequiredKw(values || {});
      fields.loadKW = fmt(kw, 4);
      highlights.push({ key: "loadKW", text: fields.loadKW + " kW" });
    } else if (chain.kind === "cooling-rack") {
      var it = n(values.itKW, NaN);
      if (Number.isFinite(it)) {
        fields.loadW = fmt(Math.max(0, it) * 1000, 4);
        fields.qty = "1";
        fields.util = "100";
        highlights.push({ key: "loadW", text: fields.loadW + " W" });
        highlights.push({ key: "util", text: "100%" });
      }
    } else if (chain.kind === "cooling-ups") {
      var load = n(values.itKW, NaN);
      if (Number.isFinite(load)) {
        fields.loadKW = fmt(Math.max(0, load), 4);
        highlights.push({ key: "loadKW", text: fields.loadKW + " kW" });
      }
    } else if (chain.kind === "camera-poe") {
      var cameraWatts = Math.max(0, n(values.poe, 0));
      var cameraCount = Math.max(1, Math.floor(n(values.count, 1)));
      fields.deviceWatts = fmt(cameraWatts, 4);
      fields.deviceCount = fmt(cameraCount, 0);
      fields.standard = cameraWatts <= 15.4 ? "af" : cameraWatts <= 30 ? "at" : cameraWatts <= 60 ? "bt3" : "bt4";
      highlights.push({ key: "loadW", text: fields.deviceWatts + " W" });
      highlights.push({ key: "qty", text: fields.deviceCount });
    } else if (chain.kind === "camera-ups") {
      var cameraKw = Math.max(0, n(values.count, 0)) * Math.max(0, n(values.poe, 0)) * 1.25 / 1000;
      fields.loadKW = fmt(cameraKw, 4);
      highlights.push({ key: "loadKW", text: fields.loadKW + " kW" });
    } else if (chain.kind === "camera-raid") {
      var codecFactor = { h264: 0.075, h265: 0.045, h265plus: 0.0315, mjpeg: 0.24 }[values.encoding];
      var megapixels = n(values.resolution, NaN);
      var frames = n(values.fps, NaN);
      var bitrate = codecFactor && Number.isFinite(megapixels) && Number.isFinite(frames)
        ? megapixels * codecFactor * (frames / 15) * 8
        : 4;
      var cameraRaid = { none: "raid0", raid0: "raid0", raid1: "raid1", raid5: "raid5", raid6: "raid6", raid10: "raid10", raid50: "raid50", raid60: "raid60" };
      fields.calcMode = "reverse";
      fields.cameraCount = fmt(Math.max(1, Math.floor(n(values.count, 1))), 0);
      fields.bitrateMbps = fmt(bitrate, 4);
      fields.retentionDays = fmt(Math.max(1, n(values.days, 30)), 0);
      fields.dutyHours = fmt(clamp(n(values.duty, 100), 1, 100) / 100 * 24, 4);
      fields.raidLevel = cameraRaid[values.raid] || "raid5";
      fields.driveCapacity = fmt(Math.max(0.1, n(values.driveTb, n(values.driveCapacity, 8))), 4);
      fields.capacityUnit = "tb";
      fields.hotSpares = fmt(Math.max(0, Math.floor(n(values.hotSpares, 0))), 0);
      highlights.push({ key: "cameraCount", text: fields.cameraCount });
      highlights.push({ key: "bitrateMbps", text: fields.bitrateMbps + " Mbps" });
      highlights.push({ key: "raidLevel", text: fields.raidLevel });
    } else if (chain.kind === "raid-camera") {
      var backToCamera = { raid0: "none", raid1: "raid10", raid5: "raid5", raid6: "raid6", raid10: "raid10", raid50: "raid5", raid60: "raid6" };
      fields.count = fmt(Math.max(1, Math.floor(n(values.cameraCount, 1))), 0);
      fields.days = fmt(Math.max(1, n(values.retentionDays, 30)), 0);
      fields.duty = fmt(clamp(n(values.dutyHours, 24) / 24 * 100, 1, 100), 4);
      fields.driveTb = fmt(Math.max(0.1, n(values.driveCapacity, 8)), 4);
      fields.raid = backToCamera[values.raidLevel] || "raid5";
      highlights.push({ key: "cameraCount", text: fields.count });
      highlights.push({ key: "retentionDays", text: fields.days });
    } else if (chain.kind === "raid-ups" || chain.kind === "raid-rack") {
      var driveWatts = { "sata-7200": 8, "sas-10k": 10, "sas-15k": 12, "sata-ssd": 5, "sas-ssd": 6, nvme: 8 };
      var members = Math.max(0, Math.floor(n(values.driveCount, 4))) + Math.max(0, Math.floor(n(values.hotSpares, 0)));
      if (!members) members = 4;
      var eachWatt = driveWatts[values.driveType] || 8;
      if (chain.kind === "raid-ups") {
        fields.loadKW = fmt(members * eachWatt / 1000, 4);
        highlights.push({ key: "loadKW", text: fields.loadKW + " kW" });
      } else {
        fields.loadW = fmt(eachWatt, 4);
        fields.qty = fmt(members, 0);
        fields.util = "100";
        highlights.push({ key: "loadW", text: fields.loadW + " W" });
        highlights.push({ key: "qty", text: fields.qty });
      }
    } else if (chain.kind === "memory-channels") {
      var allowedChannels = { "1": "1", "2": "2", "4": "4", "8": "8", "12": "12" };
      fields.channels = allowedChannels[String(values.channels)] || "2";
      highlights.push({ key: "channels", text: fields.channels });
    } else if (chain.kind === "memory-rate") {
      var memoryRate = fmt(Math.max(1, n(values.transferRate, n(values.dataRate, 5600))), 0);
      if (to === "ram-latency-calculator") fields.dataRate = memoryRate;
      else fields.transferRate = memoryRate;
      highlights.push({ key: to === "ram-latency-calculator" ? "dataRate" : "transferRate", text: memoryRate + " MT/s" });
    } else if (chain.kind === "server-ram") {
      var ramChannels = { "1": "1", "2": "2", "4": "4", "8": "8", "12": "12" };
      fields.moduleCount = fmt(Math.max(1, Math.floor(n(values.moduleCount, 2))), 0);
      fields.moduleCapacity = fmt(Math.max(0.01, n(values.moduleCapacity, 16)), 4);
      fields.capacityUnit = { mb: "mb", gb: "gb", tb: "tb", mib: "mib", gib: "gib", tib: "tib" }[values.ramUnit] || "gb";
      fields.slotCount = fmt(Math.max(1, Math.floor(n(values.slotCount, 4))), 0);
      fields.maxModule = fields.moduleCapacity;
      fields.usedCapacity = "0";
      fields.reservedCapacity = fmt(Math.max(0, n(values.reservedRam, 0)), 4);
      fields.channels = ramChannels[String(values.channels)] || "2";
      fields.vmCount = fmt(Math.max(0, Math.floor(n(values.vmCount, 0))), 0);
      fields.vmMemory = fmt(Math.max(0, n(values.vmMemory, 8)), 4);
      highlights.push({ key: "channels", text: fields.channels });
    } else if (chain.kind === "server-bandwidth") {
      var bandwidthChannels = { "1": "1", "2": "2", "4": "4", "8": "8", "12": "12" };
      fields.channels = bandwidthChannels[String(values.channels)] || "2";
      fields.transferRate = fmt(Math.max(1, n(values.transferRate, 3200)), 0);
      fields.busWidth = values.busWidth === "32" ? "32" : "64";
      highlights.push({ key: "channels", text: fields.channels });
      highlights.push({ key: "transferRate", text: fields.transferRate + " MT/s" });
    } else if (chain.kind === "server-raid") {
      var raidLevels = { raid0: "raid0", raid1: "raid1", raid5: "raid5", raid6: "raid6", raid10: "raid10", raid50: "raid50", raid60: "raid60" };
      var raidUnits = { tb: "tb", gb: "gb", tib: "tib" };
      var raidDrives = { "sata-7200": "sata-7200", "sas-10k": "sas-10k", "sas-15k": "sas-15k", "sata-ssd": "sata-ssd", "sas-ssd": "sas-ssd", nvme: "nvme" };
      var filesystems = { ext4: "ext4", xfs: "xfs", zfs: "zfs", ntfs: "ntfs", vmfs: "vmfs", custom: "custom" };
      fields.calcMode = "forward";
      fields.raidLevel = raidLevels[values.raidLevel] || "raid5";
      fields.driveCount = fmt(Math.max(1, Math.floor(n(values.driveCount, 4))), 0);
      fields.hotSpares = fmt(Math.max(0, Math.floor(n(values.hotSpares, 0))), 0);
      fields.driveCapacity = fmt(Math.max(0.01, n(values.driveCapacity, 8)), 4);
      fields.capacityUnit = raidUnits[values.driveUnit] || "tb";
      fields.driveType = raidDrives[values.driveType] || "sata-7200";
      fields.fsPreset = filesystems[values.fsPreset] || "ext4";
      fields.spanCount = fmt(Math.max(2, Math.floor(n(values.spanCount, 2))), 0);
      fields.fsCustom = fmt(Math.max(0, n(values.fsCustom, 5)), 4);
      fields.zfsHeadroom = values.zfsHeadroom === "1" ? "1" : "0";
      highlights.push({ key: "raidLevel", text: fields.raidLevel });
      highlights.push({ key: "driveCapacity", text: fields.driveCapacity });
    } else if (chain.kind === "server-power") {
      var serverDriveWatts = { "sata-7200": 8, "sas-10k": 10, "sas-15k": 12, "sata-ssd": 5, "sas-ssd": 6, nvme: 8 };
      var serverSockets = Math.max(1, Math.floor(n(values.socketCount, 1)));
      var serverModules = Math.max(0, Math.floor(n(values.moduleCount, 0)));
      var serverDisks = Math.max(0, Math.floor(n(values.driveCount, 0))) + Math.max(0, Math.floor(n(values.hotSpares, 0)));
      var serverEach = String(values.driveWatts || "").trim() === "" ? (serverDriveWatts[values.driveType] || 8) : Math.max(0, n(values.driveWatts, 0));
      var serverWatts = serverSockets * Math.max(0, n(values.cpuTdp, 0)) + serverModules * Math.max(0, n(values.moduleWatts, 3)) + serverDisks * serverEach + Math.max(0, n(values.boardWatts, 0));
      if (to === "ups-capacity-battery-runtime-calculator") {
        fields.loadKW = fmt(serverWatts / 1000, 4);
        highlights.push({ key: "loadKW", text: fields.loadKW + " kW" });
      } else {
        fields.loadW = fmt(serverWatts, 4);
        fields.qty = "1";
        fields.util = "100";
        highlights.push({ key: "loadW", text: fields.loadW + " W" });
      }
    } else if (chain.kind === "pue-cooling" || chain.kind === "pue-ups") {
      var itPower = n(values.it, NaN);
      if (values.mode === "energy" && Number.isFinite(itPower)) itPower = itPower / (Math.max(1, n(values.periodDays, 30)) * 24);
      if (!Number.isFinite(itPower)) itPower = 0;
      if (chain.kind === "pue-cooling") {
        fields.itKW = fmt(Math.max(0, itPower), 4);
        highlights.push({ key: "itKW", text: fields.itKW + " kW" });
      } else {
        fields.loadKW = fmt(Math.max(0, itPower), 4);
        highlights.push({ key: "loadKW", text: fields.loadKW + " kW" });
      }
    } else if (chain.kind === "battery-rectifier") {
      var bus = n(values.floatCellV, NaN) * n(values.seriesCells, NaN);
      if (!Number.isFinite(bus) || bus <= 0) bus = n(values.nominalCellV, NaN) * n(values.seriesCells, NaN);
      if (Number.isFinite(bus) && bus > 0) {
        fields.dcVoltage = fmt(clamp(bus, 1, 1000), 4);
        highlights.push({ key: "dcVoltage", text: fields.dcVoltage + " V" });
      }
      var telecomA = batteryLoadA(values);
      if (Number.isFinite(telecomA)) {
        fields.loadA = fmt(telecomA, 4);
        highlights.unshift({ key: "loadA", text: fields.loadA + " A" });
      }
      if (passNumber(fields, values, "loadMarginPct", "headroom", 0, 100)) {
        highlights.push({ key: "headroom", text: fields.headroom + "%" });
      }
    } else if (chain.kind === "rectifier-breaker") {
      var rectifierLoad = n(values.loadA, NaN);
      var rectifierCharge = Math.max(0, n(values.chargeA, 0));
      var rectifierBus = n(values.dcVoltage, NaN);
      if (Number.isFinite(rectifierLoad) && Number.isFinite(rectifierBus) && rectifierBus > 0) {
        var dcKw = (Math.max(0, rectifierLoad) + rectifierCharge) * rectifierBus / 1000;
        fields.loadKW = fmt(dcKw, 4);
        fields.dcV = fmt(clamp(rectifierBus, 1, 1000), 4);
        fields.dcA = fmt(Math.max(0, rectifierLoad) + rectifierCharge, 4);
        highlights.push({ key: "loadKW", text: fields.loadKW + " kW" });
        highlights.push({ key: "dcA", text: fields.dcA + " A" });
      }
      passNumber(fields, values, "eff", "eff", 1, 100);
      passNumber(fields, values, "acV", "acV", 1, null);
      passNumber(fields, values, "pf", "pf", 0.1, 1);
      if (values.phase === "1p" || values.phase === "3p") fields.phase = values.phase;
      if (passNumber(fields, values, "headroom", "head", 0, 200)) fields.dcHead = fields.head;
      passNumber(fields, values, "growthPct", "growthPct", 0, 300);
      passNumber(fields, values, "conservativePct", "conservativePct", 0, 400);
      passNumber(fields, values, "ambientTempC", "ambientC", null, null);
      passNumber(fields, values, "altitudeM", "altitudeM", 0, null);
    } else if (chain.kind === "breaker-feeder") {
      if (passNumber(fields, values, "dcV", "voltage", 0.0001, 2000)) {
        highlights.push({ key: "voltage", text: fields.voltage + " V" });
      }
      if (values.dcA != null && values.dcA !== "" && Number.isFinite(n(values.dcA, NaN)) && n(values.dcA, 0) >= 0) {
        fields.current = fmt(n(values.dcA, 0), 4);
        highlights.unshift({ key: "current", text: fields.current + " A" });
      }
      var feederLength = n(values.lengthM, NaN);
      if (Number.isFinite(feederLength) && feederLength > 0) {
        fields.length = fmt(feederLength, 4);
        fields.lengthUnit = "m";
        highlights.push({ key: "length", text: fields.length + " m" });
      }
      var feederArea = n(values.areaMm2, NaN);
      if (Number.isFinite(feederArea) && feederArea > 0) {
        fields.area = fmt(feederArea, 4);
        fields.areaUnit = "mm2";
      }
    } else if (chain.kind === "subnet-vlan") {
      var subnet = optionalEngine("SubnetEngine", "../../tools/subnet-calculator/js/engine.js");
      var prefix = values.ipv4PrefixMode === "mask" && subnet ? subnet.prefixFromMask(values.ipv4Mask) : n(values.ipv4Prefix, NaN);
      if (subnet && Number.isFinite(prefix)) {
        var hosts = subnet.usableHosts(prefix);
        if (hosts >= 2 && hosts <= 65534) {
          fields.maxHosts = fmt(hosts, 0);
          highlights.push({ key: "maxHosts", text: fields.maxHosts });
        }
      }
    } else if (chain.kind === "vlan-switch") {
      var vlan = optionalEngine("NELVlanIpCapacityEngine", "../../tools/vlan-ip-capacity-planner/js/engine.js");
      var vlanPlan = vlan && vlan.calculate(values);
      if (vlanPlan && vlanPlan.ok && vlanPlan.plannedHosts >= 1) {
        fields.ports = fmt(vlanPlan.plannedHosts, 0);
        highlights.push({ key: "ports", text: fields.ports });
      }
    } else if (chain.kind === "wifi-poe") {
      var wifi = optionalEngine("NELWiFiPlannerEngine", "../../tools/wifi-coverage-capacity-planner/js/engine.js");
      if (wifi) {
        var wifiInput = copyValues(values);
        wifiInput.useCustomPhyRate = values.useCustomPhyRate === "1" || values.useCustomPhyRate === true;
        var wifiPlan = wifi.combinedPlan({ coverage: wifi.coveragePlan(wifiInput), capacity: wifi.capacityPlan(wifiInput) });
        if (wifiPlan && wifiPlan.ok && wifiPlan.finalApCount >= 1) {
          fields.deviceCount = fmt(wifiPlan.finalApCount, 0);
          highlights.push({ key: "deviceCount", text: fields.deviceCount });
        }
      }
    } else if (chain.kind === "drop-ups") {
      var dropWatts = n(values.loadW, NaN);
      if (Number.isFinite(dropWatts) && dropWatts >= 0) {
        fields.loadKW = fmt(dropWatts / 1000, 4);
        highlights.push({ key: "loadKW", text: fields.loadKW + " kW" });
      }
    } else if (chain.kind === "span-cd") {
      if (Number.isFinite(model.distance) && model.distance > 0) {
        fields.lengthKm = fmt(model.distance, 4);
        highlights.push({ key: "lengthKm", text: fields.lengthKm + " km" });
      }
      var wave = n(model.wavelength, NaN);
      if (model.wavelength !== "custom" && Number.isFinite(wave) && wave >= 1200 && wave <= 1700) {
        fields.wavelength = fmt(wave, 4);
        highlights.push({ key: "wavelength", text: fields.wavelength + " nm" });
      }
    } else if (chain.kind === "cd-pmd") {
      var spanKm = n(values.lengthKm, NaN);
      if (Number.isFinite(spanKm) && spanKm > 0) {
        fields.lengthKm = fmt(spanKm, 4);
        highlights.push({ key: "lengthKm", text: fields.lengthKm + " km" });
      }
    }
    var pairs = Object.keys(fields).map(function (key) { return [key, fields[key]]; });
    return { from: from, to: to, fields: fields, f: pairs, highlights: highlights.slice(0, 3) };
  }

  function summaryText(copy, highlights) {
    return (highlights || []).map(function (item) {
      var label = copy.params[item.key] || STRINGS.en.params[item.key] || item.key;
      return label + " " + item.text;
    }).join(" · ");
  }

  function toolSlug(pathname) {
    var parts = String(pathname || "").split("/").filter(Boolean);
    var at = parts.indexOf("tools");
    return at >= 0 ? parts[at + 1] || "" : "";
  }

  function readValues(doc) {
    var values = {};
    var scope = doc.querySelector("#calculator") || doc;
    Array.prototype.forEach.call(scope.querySelectorAll("input, select, textarea"), function (control) {
      if (!control.id || control.closest(".nel-tool-handoff, .nel-result-workspace, .nel-th-import")) return;
      var type = (control.type || "").toLowerCase();
      if (type === "hidden" && control.id !== "groupIndexPreset") return;
      if (type === "button" || type === "submit" || type === "reset" || type === "file" || type === "image") return;
      values[control.id] = type === "checkbox" ? (control.checked ? "1" : "0") : control.value;
    });
    var equipmentRows = scope.querySelectorAll("#equipmentBody tr");
    if (equipmentRows.length) {
      var equipmentA = 0;
      Array.prototype.forEach.call(equipmentRows, function (row) {
        var qty = row.querySelector(".eq-qty");
        var amps = row.querySelector(".eq-amps");
        if (!qty || !amps) return;
        equipmentA += Math.max(0, n(qty.value, 0)) * Math.max(0, n(amps.value, 0));
      });
      values.equipmentCurrentA = fmt(equipmentA, 4);
    }
    return values;
  }

  function calculateNow() {
    var controller = root.NELToolInputController;
    var button = document.querySelector("#calculateBtn, #calculate, [data-nel-action='calculate'], [data-action='calculate']");
    try {
      if (controller && typeof controller.calculate === "function") controller.calculate();
      else if (button) button.click();
    } catch (error) { /* The calculator reports its own validation. */ }
  }

  function quantizeNumber(value, spec) {
    var number = Number(value);
    if (!Number.isFinite(number)) return String(value);
    var minText = spec && spec.min != null ? String(spec.min) : "";
    var maxText = spec && spec.max != null ? String(spec.max) : "";
    var min = minText !== "" && Number.isFinite(Number(minText)) ? Number(minText) : null;
    var max = maxText !== "" && Number.isFinite(Number(maxText)) ? Number(maxText) : null;
    if (min != null && number < min) number = min;
    if (max != null && number > max) number = max;
    var stepText = spec && spec.step != null ? String(spec.step) : "";
    if (stepText && stepText !== "any") {
      var step = Number(stepText);
      if (Number.isFinite(step) && step > 0) {
        var base = min != null ? min : 0;
        var steps = Math.round((number - base) / step);
        var decimals = 0;
        [stepText, min != null ? minText : "0"].forEach(function (text) {
          var fraction = String(text).split(".")[1];
          if (fraction) decimals = Math.max(decimals, fraction.length);
        });
        number = base + steps * step;
        if (decimals) number = Math.round(number * Math.pow(10, decimals)) / Math.pow(10, decimals);
      }
    }
    return fmt(number, 8);
  }

  function clampControl(control, value) {
    if ((control.type || "").toLowerCase() !== "number") return value;
    return quantizeNumber(value, { min: control.min, max: control.max, step: control.step });
  }

  function writeControl(control, value) {
    var type = (control.type || "").toLowerCase();
    if (control.tagName === "SELECT") {
      var options = Array.prototype.map.call(control.options, function (option) { return option.value; });
      var next = options.indexOf(String(value)) >= 0 ? String(value) : snap(value, options);
      if (next == null) return false;
      control.value = next;
    } else if (type === "checkbox") {
      control.checked = value === "1" || value === "true";
    } else {
      control.value = clampControl(control, value);
    }
    control.dispatchEvent(new Event("input", { bubbles: true }));
    control.dispatchEvent(new Event("change", { bubbles: true }));
    return true;
  }

  function applyFields(fields) {
    var mode = document.querySelector("#calculator .mode-tab[data-mode='model']");
    if (mode && fields.measuredRx != null) mode.click();
    var late = { attenuation: 1, groupIndex: 1, measuredRx: 1 };
    var keys = Object.keys(fields);
    keys.filter(function (key) { return !late[key]; }).concat(keys.filter(function (key) { return late[key]; })).forEach(function (key) {
      var control = document.getElementById(key);
      if (!control || control.closest(".nel-tool-handoff")) return;
      writeControl(control, fields[key]);
      if (key === "attenuation") control.readOnly = false;
    });
    calculateNow();
  }

  function place(section) {
    var main = document.querySelector("#calculator") || document.querySelector("main");
    if (!main) return;
    var result = main.querySelector(":scope > .nel-result-workspace");
    var workspace = main.querySelector(":scope > .workspace, :scope > .ws");
    var below = main.querySelector(":scope > .below");
    if (result) result.insertAdjacentElement("afterend", section);
    else if (workspace) workspace.insertAdjacentElement("afterend", section);
    else if (below) main.insertBefore(section, below);
    else main.appendChild(section);
  }

  function showImport(section, imported, copy) {
    if (!imported || section.querySelector(".nel-th-import")) return;
    var banner = document.createElement("div");
    banner.className = "nel-th-import";
    banner.dataset.nelHandoffFrom = imported.from;
    banner.setAttribute("role", "status");
    var message = document.createElement("p");
    var strong = document.createElement("strong");
    strong.textContent = fill(copy.imported, { tool: copy.tools[imported.from] || imported.from });
    var detail = document.createElement("span");
    var names = imported.keys.map(function (key) { return copy.params[key] || ""; }).filter(Boolean);
    detail.textContent = " " + fill(copy.prefilled, { params: names.join(copy.join || ", ") });
    message.append(strong, detail);
    var dismiss = document.createElement("button");
    dismiss.type = "button";
    dismiss.className = "nel-th-dismiss";
    dismiss.textContent = copy.dismiss;
    dismiss.addEventListener("click", function () {
      banner.remove();
      if (!section.querySelector(".nel-th-bar")) section.remove();
      var url = new URL(location.href);
      url.hash = hashParts(url.hash).filter(function (part) { return part.indexOf(PREFIX) !== 0; }).join("&");
      if (history.replaceState) history.replaceState(null, "", url);
    });
    banner.append(message, dismiss);
    section.insertBefore(banner, section.firstChild);
    var touched = false;
    var mark = function () { touched = true; };
    document.addEventListener("pointerdown", mark, { capture: true, once: true });
    applyFields(imported.fields);
    // Result-workspace restores a share snapshot immediately and again 220ms
    // after its own mount. That timer starts later than this script, so the
    // mapped handoff fields are written again after the share pass.
    setTimeout(function () {
      document.removeEventListener("pointerdown", mark, { capture: true });
      if (!touched) applyFields(imported.fields);
    }, 800);
  }

  var refreshLinks = null;

  function mount() {
    if (!document.body) return;
    var slug = toolSlug(location.pathname);
    var locale = localeId(document);
    var copy = copyFor(locale);
    var chains = CHAINS.filter(function (chain) { return chain.from === slug; });
    var imported = decodeHandoff(location.hash);
    if (imported && imported.to !== slug) imported = null;
    var existing = document.querySelector(".nel-tool-handoff");
    if (existing) {
      if (imported) showImport(existing, imported, copy);
      // Later calculator scripts can define the engine this projection calls.
      if (refreshLinks) refreshLinks();
      return;
    }
    if (!chains.length && !imported) return;

    var section = document.createElement("section");
    section.className = "nel-tool-handoff";
    if (chains.length) {
      section.setAttribute("aria-labelledby", "nel-tool-handoff-title");
      var bar = document.createElement("div");
      bar.className = "nel-th-bar";
      var headingWrap = document.createElement("div");
      headingWrap.className = "nel-th-copy";
      var heading = document.createElement("h2");
      heading.id = "nel-tool-handoff-title";
      heading.textContent = copy.title;
      var lead = document.createElement("p");
      lead.className = "nel-th-lead";
      lead.textContent = copy.lead;
      headingWrap.append(heading, lead);
      var actions = document.createElement("div");
      actions.className = "nel-th-actions";
      chains.forEach(function (chain) {
        var link = document.createElement("a");
        link.className = "nel-th-link";
        link.dataset.nelHandoffTarget = chain.to;
        var name = document.createElement("span");
        name.className = "nel-th-name";
        name.textContent = copy.tools[chain.to] || chain.to;
        var carry = document.createElement("span");
        carry.className = "nel-th-carry";
        link.append(name, carry);
        actions.appendChild(link);
      });
      bar.append(headingWrap, actions);
      section.appendChild(bar);
    }

    function refresh() {
      var values = readValues(document);
      Array.prototype.forEach.call(section.querySelectorAll(".nel-th-link"), function (link) {
        var target = link.dataset.nelHandoffTarget;
        var payload = project(slug, target, values);
        if (!payload || !payload.f.length) {
          link.removeAttribute("href");
          link.setAttribute("aria-disabled", "true");
          link.querySelector(".nel-th-carry").textContent = "";
          return;
        }
        link.href = handoffUrl(locale, payload);
        link.removeAttribute("aria-disabled");
        link.querySelector(".nel-th-carry").textContent = summaryText(copy, payload.highlights);
      });
    }

    place(section);
    if (chains.length) {
      refreshLinks = refresh;
      refresh();
      document.addEventListener("input", refresh, true);
      document.addEventListener("change", refresh, true);
    }
    if (imported) showImport(section, imported, copy);
  }

  var api = {
    PREFIX: PREFIX,
    STRINGS: STRINGS,
    OPTIONS: OPTIONS,
    CHAINS: CHAINS,
    GROUP_INDEX: GROUP_INDEX,
    POE_CLASS: POE_CLASS,
    localeId: localeId,
    encodeHandoff: encodeHandoff,
    decodeHandoff: decodeHandoff,
    project: project,
    summaryText: summaryText,
    toolUrl: toolUrl,
    handoffUrl: handoffUrl,
    poeRequiredKw: poeRequiredKw,
    snap: snap,
    fmt: fmt,
    quantizeNumber: quantizeNumber,
    mount: mount
  };
  root.NELToolHandoff = api;
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root.document) {
    // A service worker can run this deferred script before the browser
    // attaches the URL fragment. Mount on the next turn so #nel-next= is visible.
    // Service workers can attach a multi-part fragment after load. Retry
    // until #nel-next= is visible, then stop.
    var tries = 0;
    var boot = function () {
      mount();
      if (location.hash.indexOf(PREFIX) === -1 && tries < 20) {
        tries += 1;
        setTimeout(boot, 50);
      }
    };
    boot();
    window.addEventListener("hashchange", function () { setTimeout(mount, 0); });
  }
})(typeof globalThis !== "undefined" ? globalThis : this);

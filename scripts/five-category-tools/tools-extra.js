"use strict";

module.exports = [
  {
    id: "dwdm-channel-capacity-planner",
    order: 80,
    category: "transport",
    domain: "transport",
    icon: "DW",
    engine: "NEL_DwdmCapacity",
    primary: "neededChannels",
    partner: "itu-dwdm-grid-calculator",
    related: ["itu-dwdm-grid-calculator", "olt-dual-uplink-transport-mse-planner", "edfa-ase-osnr-estimator"],
    workflow: "dwdm-capacity-and-grid",
    hero: { en: "OPTICAL TRANSPORT", zh: "传输网络", es: "TRANSPORTE ÓPTICO", id: "TRANSPORT OPTIK", "pt-br": "TRANSPORTE ÓPTICO" },
    name: {
      en: "DWDM Channel Capacity Planner",
      zh: "DWDM 波道容量规划器",
      es: "Planificador de capacidad de canales DWDM",
      id: "Perencana kapasitas kanal DWDM",
      "pt-br": "Planejador de capacidade de canais DWDM"
    },
    seo: {
      en: "DWDM Channel Capacity Planner: Usable Capacity and Channels | NetEngineerLab",
      zh: "DWDM 波道容量规划：可用容量与所需波道 | NetEngineerLab",
      es: "Planificador de capacidad DWDM: capacidad útil y canales | NetEngineerLab",
      id: "Perencana kapasitas kanal DWDM: kapasitas terpakai dan kanal | NetEngineerLab",
      "pt-br": "Planejador de capacidade DWDM: capacidade útil e canais | NetEngineerLab"
    },
    description: {
      en: "Turn a DWDM line system into total capacity, usable capacity at your fill limit, and the channel count a traffic demand needs.",
      zh: "把一套 DWDM 系统算成总容量、按利用率上限的可用容量，以及给定业务需要打开的波道数。",
      es: "Convierta un sistema DWDM en capacidad total, capacidad útil al límite de llenado y los canales que pide una demanda.",
      id: "Ubah sistem DWDM menjadi kapasitas total, kapasitas terpakai pada batas pengisian, dan jumlah kanal yang diminta trafik.",
      "pt-br": "Transforme um sistema DWDM em capacidade total, capacidade útil no limite de ocupação e os canais que uma demanda pede."
    },
    tags: {
      en: ["DWDM", "Channel", "Capacity"],
      zh: ["DWDM", "波道", "容量"],
      es: ["DWDM", "Canal", "Capacidad"],
      id: ["DWDM", "Kanal", "Kapasitas"],
      "pt-br": ["DWDM", "Canal", "Capacidade"]
    },
    formula: {
      en: "Total capacity = channels × rate per channel. Usable capacity = total × utilization limit. Channels required = ceil(demand ÷ (rate × utilization limit)). Remaining usable capacity = usable capacity − demand.",
      zh: "总容量 = 波道数 × 单波道速率。可用容量 = 总容量 × 利用率上限。所需波道数 = 需求 ÷（单波道速率 × 利用率上限），向上取整。剩余容量 = 可用容量 − 需求。",
      es: "Capacidad total = canales × tasa por canal. Capacidad útil = total × límite de utilización. Canales necesarios = techo(demanda ÷ (tasa × límite)). Capacidad útil restante = capacidad útil − demanda.",
      id: "Kapasitas total = kanal × laju per kanal. Kapasitas terpakai = total × batas utilisasi. Kanal yang diperlukan = ceil(kebutuhan ÷ (laju × batas)). Sisa kapasitas terpakai = kapasitas terpakai − kebutuhan.",
      "pt-br": "Capacidade total = canais × taxa por canal. Capacidade útil = total × limite de utilização. Canais necessários = teto(demanda ÷ (taxa × limite)). Capacidade útil restante = capacidade útil − demanda."
    },
    about: {
      en: "An 80-channel system at 100 Gbps per wave is 8000 Gbps. A 70% planning fill leaves 5600 Gbps usable. A 4000 Gbps demand needs 57.14 waves, which rounds up to 58, and 1600 Gbps of usable capacity remains. The page also says when that channel count is past the system.",
      zh: "80 波、单波 100 Gbps 的系统总容量是 8000 Gbps。利用率上限 70% 时可用 5600 Gbps。4000 Gbps 的需求要 57.14 个波道，向上取整为 58，可用容量还剩 1600 Gbps。如果所需波道超过系统波道数，结果里会标出来。",
      es: "Un sistema de 80 canales a 100 Gbps por onda suma 8000 Gbps. Un llenado de planificación del 70% deja 5600 Gbps útiles. Una demanda de 4000 Gbps pide 57,14 ondas, que suben a 58, y quedan 1600 Gbps de capacidad útil. La página marca si ese número supera los canales del sistema.",
      id: "Sistem 80 kanal pada 100 Gbps per gelombang adalah 8000 Gbps. Batas pengisian 70% menyisakan 5600 Gbps yang terpakai. Kebutuhan 4000 Gbps meminta 57,14 gelombang, dibulatkan ke atas menjadi 58, dan tersisa 1600 Gbps. Halaman ini juga menandai jika jumlah kanal itu melewati sistem.",
      "pt-br": "Um sistema de 80 canais a 100 Gbps por onda soma 8000 Gbps. Um enchimento de planejamento de 70% deixa 5600 Gbps úteis. Uma demanda de 4000 Gbps pede 57,14 ondas, que sobem para 58, e restam 1600 Gbps de capacidade útil. A página marca se essa contagem passa dos canais do sistema."
    },
    method: {
      en: "The utilization limit is a planning cap, not the modulation format. Required channels round up so a fractional wave still occupies a full channel. Remaining capacity is usable capacity minus demand, before that rounding adds a little extra on the last channel.",
      zh: "利用率上限是规划封顶，不是调制格式。所需波道向上取整，因为不满一波也要占一个波道。剩余容量是可用容量减去需求，还没有把向上取整多开的那一点算进去。",
      es: "El límite de utilización es un tope de planificación, no el formato de modulación. Los canales se redondean hacia arriba porque una fracción sigue ocupando un canal. La capacidad restante es la útil menos la demanda, antes de ese redondeo.",
      id: "Batas utilisasi adalah batas perencanaan, bukan format modulasi. Kanal dibulatkan ke atas karena pecahan tetap memakai satu kanal penuh. Sisa kapasitas adalah kapasitas terpakai dikurangi kebutuhan, sebelum pembulatan itu.",
      "pt-br": "O limite de utilização é um teto de planejamento, não o formato de modulação. Os canais arredondam para cima porque uma fração ainda ocupa um canal. A capacidade restante é a útil menos a demanda, antes desse arredondamento."
    },
    fields: [
      { id: "channels", label: { en: "Available channels", zh: "可用波道数", es: "Canales disponibles", id: "Kanal yang tersedia", "pt-br": "Canais disponíveis" }, value: "80", example: "80", unit: { en: "waves", zh: "波", es: "ondas", id: "gelombang", "pt-br": "ondas" } },
      { id: "rateGbps", label: { en: "Client rate per channel", zh: "单波道客户侧速率", es: "Tasa de cliente por canal", id: "Laju klien per kanal", "pt-br": "Taxa de cliente por canal" }, value: "100", example: "100", step: "0.01", unit: { en: "Gbps", zh: "Gbps", es: "Gbps", id: "Gbps", "pt-br": "Gbps" } },
      { id: "utilizationPercent", label: { en: "Planning utilization limit", zh: "规划利用率上限", es: "Límite de utilización de planificación", id: "Batas utilisasi perencanaan", "pt-br": "Limite de utilização de planejamento" }, value: "70", example: "70", step: "0.1", unit: { en: "%", zh: "%", es: "%", id: "%", "pt-br": "%" } },
      { id: "demandGbps", label: { en: "Traffic demand", zh: "业务需求", es: "Demanda de tráfico", id: "Kebutuhan trafik", "pt-br": "Demanda de tráfego" }, value: "4000", example: "4000", step: "0.01", unit: { en: "Gbps", zh: "Gbps", es: "Gbps", id: "Gbps", "pt-br": "Gbps" } }
    ],
    outputs: [
      { id: "totalGbps", label: { en: "System capacity", zh: "系统总容量", es: "Capacidad del sistema", id: "Kapasitas sistem", "pt-br": "Capacidade do sistema" }, unit: { en: "Gbps", zh: "Gbps", es: "Gbps", id: "Gbps", "pt-br": "Gbps" } },
      { id: "usableGbps", label: { en: "Usable capacity at the fill limit", zh: "按利用率上限的可用容量", es: "Capacidad útil al límite", id: "Kapasitas terpakai pada batas", "pt-br": "Capacidade útil no limite" }, unit: { en: "Gbps", zh: "Gbps", es: "Gbps", id: "Gbps", "pt-br": "Gbps" } },
      { id: "neededChannels", label: { en: "Channels required", zh: "满足需求所需波道数", es: "Canales necesarios", id: "Kanal yang diperlukan", "pt-br": "Canais necessários" }, unit: { en: "waves", zh: "波", es: "ondas", id: "gelombang", "pt-br": "ondas" } },
      { id: "remainingGbps", label: { en: "Remaining usable capacity", zh: "剩余可用容量", es: "Capacidad útil restante", id: "Sisa kapasitas terpakai", "pt-br": "Capacidade útil restante" }, unit: { en: "Gbps", zh: "Gbps", es: "Gbps", id: "Gbps", "pt-br": "Gbps" } },
      { id: "channelFit", label: { en: "Against the available channels", zh: "是否超过可用波道数", es: "Frente a los canales disponibles", id: "Terhadap kanal yang tersedia", "pt-br": "Diante dos canais disponíveis" }, unit: { en: "", zh: "", es: "", id: "", "pt-br": "" } }
    ],
    status: {
      en: { within: "Within the available channels", exceeds: "Needs more channels than the system has" },
      zh: { within: "未超过可用波道数", exceeds: "所需波道超过系统可用波道" },
      es: { within: "Dentro de los canales disponibles", exceeds: "Pide más canales de los que tiene el sistema" },
      id: { within: "Masih di dalam kanal yang tersedia", exceeds: "Meminta lebih banyak kanal daripada yang dimiliki sistem" },
      "pt-br": { within: "Dentro dos canais disponíveis", exceeds: "Pede mais canais do que o sistema tem" }
    },
    faq: {
      en: [["Is 8000 Gbps the usable figure?", "No. 80 × 100 Gbps is the system total. At 70% the usable figure is 5600 Gbps."], ["Why 58 channels and not 57?", "4000 ÷ 70 is 57.14. A fractional channel still takes a whole wave, so the count rounds up."], ["What is the 1600 Gbps remainder?", "It is usable capacity minus the 4000 Gbps demand, before the round-up on the last channel."], ["Does this assign wavelengths?", "No. It counts waves. Use the ITU grid calculator when you need a frequency."]],
      zh: [["8000 Gbps 就是可用容量吗？", "不是。80×100 Gbps 是系统总容量。70% 时可用容量是 5600 Gbps。"], ["为什么是 58 波而不是 57？", "4000÷70 是 57.14。不满一波也要占一个波道，所以向上取整。"], ["1600 Gbps 是什么？", "它是可用容量减去 4000 Gbps 需求，还没有把最后一波向上取整多出来的容量算进去。"], ["这里会指定波长吗？", "不会。这里只数波道。需要频率时用 ITU 栅格计算器。"]],
      es: [["¿8000 Gbps es la cifra útil?", "No. 80 × 100 Gbps es el total del sistema. Al 70% lo útil son 5600 Gbps."], ["¿Por qué 58 canales y no 57?", "4000 ÷ 70 es 57,14. Una fracción ocupa un canal entero, así que se redondea hacia arriba."], ["¿Qué son los 1600 Gbps?", "Es la capacidad útil menos la demanda de 4000 Gbps, antes del redondeo del último canal."], ["¿Asigna longitudes de onda?", "No. Cuenta ondas. Use la calculadora de la rejilla ITU cuando necesite una frecuencia."]],
      id: [["Apakah 8000 Gbps angka yang terpakai?", "Bukan. 80 × 100 Gbps adalah total sistem. Pada 70% angka terpakainya 5600 Gbps."], ["Mengapa 58 kanal, bukan 57?", "4000 ÷ 70 adalah 57,14. Pecahan tetap memakai satu kanal, jadi dibulatkan ke atas."], ["Apa arti sisa 1600 Gbps?", "Itu kapasitas terpakai dikurangi kebutuhan 4000 Gbps, sebelum pembulatan kanal terakhir."], ["Apakah ini menetapkan panjang gelombang?", "Tidak. Ini menghitung gelombang. Pakai kalkulator grid ITU jika Anda perlu frekuensi."]],
      "pt-br": [["8000 Gbps é o valor útil?", "Não. 80 × 100 Gbps é o total do sistema. A 70% o valor útil é 5600 Gbps."], ["Por que 58 canais e não 57?", "4000 ÷ 70 é 57,14. Uma fração ocupa um canal inteiro, então arredonda para cima."], ["O que são os 1600 Gbps?", "É a capacidade útil menos a demanda de 4000 Gbps, antes do arredondamento do último canal."], ["Isto atribui comprimentos de onda?", "Não. Conta ondas. Use a calculadora da grade ITU quando precisar de uma frequência."]]
    },
    errors: {
      en: { "channel-range": "Enter 1 to 1000 channels.", "rate-range": "Channel rate must be greater than 0 and at most 1600 Gbps.", "util-range": "Utilization must be greater than 0 and at most 100%.", "demand-range": "Demand must be 0 or a positive rate up to 100000000 Gbps." },
      zh: { "channel-range": "波道数请填 1 到 1000 的整数。", "rate-range": "单波速率要大于 0，并且不超过 1600 Gbps。", "util-range": "利用率要大于 0，并且不超过 100%。", "demand-range": "业务需求从 0 起，不超过 100000000 Gbps。" },
      es: { "channel-range": "Indique de 1 a 1000 canales.", "rate-range": "La tasa por canal debe ser mayor que 0 y como máximo 1600 Gbps.", "util-range": "La utilización debe ser mayor que 0 y como máximo 100%.", "demand-range": "La demanda va de 0 a 100000000 Gbps." },
      id: { "channel-range": "Isi 1 sampai 1000 kanal.", "rate-range": "Laju per kanal harus lebih dari 0 dan paling banyak 1600 Gbps.", "util-range": "Utilisasi harus lebih dari 0 dan paling banyak 100%.", "demand-range": "Kebutuhan mulai dari 0 sampai 100000000 Gbps." },
      "pt-br": { "channel-range": "Informe de 1 a 1000 canais.", "rate-range": "A taxa por canal deve ser maior que 0 e no máximo 1600 Gbps.", "util-range": "A utilização deve ser maior que 0 e no máximo 100%.", "demand-range": "A demanda vai de 0 até 100000000 Gbps." }
    },
    sources: ["https://www.itu.int/rec/T-REC-G.694.1", "https://www.itu.int/rec/T-REC-G.709"],
    flowName: {
      en: "DWDM fill, then the ITU grid",
      zh: "先算波道容量，再查 ITU 栅格",
      es: "Primero el llenado DWDM y después la rejilla ITU",
      id: "Isi DWDM, lalu grid ITU",
      "pt-br": "Primeiro o enchimento DWDM e depois a grade ITU"
    },
    flowDesc: {
      en: "Count the waves a demand needs, then read the ITU frequency of a selected channel.",
      zh: "先算业务要开多少波，再查看选中波道的 ITU 频率。",
      es: "Cuente las ondas que pide una demanda y lea la frecuencia ITU de un canal elegido.",
      id: "Hitung gelombang yang diminta kebutuhan, lalu baca frekuensi ITU kanal yang dipilih.",
      "pt-br": "Conte as ondas que uma demanda pede e leia a frequência ITU de um canal escolhido."
    },
    stepAction: {
      en: "Read total capacity, usable capacity and the channel count",
      zh: "查看总容量、可用容量和所需波道数",
      es: "Lea la capacidad total, la útil y el número de canales",
      id: "Baca kapasitas total, kapasitas terpakai, dan jumlah kanal",
      "pt-br": "Leia a capacidade total, a útil e a quantidade de canais"
    },
    partnerAction: {
      en: "Read the ITU frequency and wavelength of a channel",
      zh: "查看一个波道的 ITU 频率和波长",
      es: "Lea la frecuencia y la longitud de onda ITU de un canal",
      id: "Baca frekuensi dan panjang gelombang ITU sebuah kanal",
      "pt-br": "Leia a frequência e o comprimento de onda ITU de um canal"
    }
  },
  {
    id: "ethernet-ber-test-time-calculator",
    order: 81,
    category: "maintenance",
    domain: "ip-networking",
    icon: "BR",
    engine: "NEL_EthernetBer",
    primary: "measuredBer",
    partner: "ethernet-line-coding-calculator",
    related: ["ethernet-line-coding-calculator", "ethernet-serialization-delay-calculator", "bandwidth-calculator"],
    workflow: "ethernet-ber-and-line-code",
    hero: { en: "MAINTENANCE TEST", zh: "维护诊断", es: "PRUEBA DE MANTENIMIENTO", id: "UJI PEMELIHARAAN", "pt-br": "TESTE DE MANUTENÇÃO" },
    name: {
      en: "Ethernet BER and Test Duration Calculator",
      zh: "以太网误码率与测试时长计算器",
      es: "Calculadora de BER Ethernet y duración de prueba",
      id: "Kalkulator BER Ethernet dan durasi uji",
      "pt-br": "Calculadora de BER Ethernet e duração de teste"
    },
    seo: {
      en: "Ethernet BER and Test Duration Calculator: Bits, BER, Test Time | NetEngineerLab",
      zh: "以太网误码率与测试时长：比特数、BER、零误码时长 | NetEngineerLab",
      es: "Calculadora de BER Ethernet: bits, BER y tiempo de prueba | NetEngineerLab",
      id: "Kalkulator BER Ethernet: bit, BER, dan waktu uji | NetEngineerLab",
      "pt-br": "Calculadora de BER Ethernet: bits, BER e tempo de teste | NetEngineerLab"
    },
    description: {
      en: "Turn a line rate, a test duration and an error count into BER, and find how long a zero-error run must last to claim a target BER.",
      zh: "用线路速率、测试时长和误码数得到误码率，并算出零误码时要测多久，才能在给定置信度下说明 BER 低于目标值。",
      es: "Pase una tasa, una duración y un recuento de errores a BER, y calcule cuánto debe durar una prueba sin errores para afirmar un BER objetivo.",
      id: "Ubah laju saluran, durasi uji, dan jumlah galat menjadi BER, lalu hitung berapa lama uji tanpa galat harus berjalan untuk menyatakan BER target.",
      "pt-br": "Transforme uma taxa, uma duração e uma contagem de erros em BER, e calcule quanto tempo um ensaio sem erros deve durar para sustentar um BER alvo."
    },
    tags: {
      en: ["BER", "Ethernet", "Test time"],
      zh: ["误码率", "以太网", "测试时长"],
      es: ["BER", "Ethernet", "Duración"],
      id: ["BER", "Ethernet", "Durasi"],
      "pt-br": ["BER", "Ethernet", "Duração"]
    },
    formula: {
      en: "Bits = line rate × duration. Measured BER = errors ÷ bits. Zero-error bits = −ln(1 − confidence) ÷ target BER. Zero-error duration = those bits ÷ line rate.",
      zh: "总比特数 = 线路速率 × 测试时长。实测 BER = 误码数 ÷ 总比特数。零误码所需比特数 = −ln(1 − 置信度) ÷ 目标 BER。所需时长 = 所需比特数 ÷ 线路速率。",
      es: "Bits = tasa × duración. BER medido = errores ÷ bits. Bits sin error = −ln(1 − confianza) ÷ BER objetivo. Duración sin error = esos bits ÷ tasa.",
      id: "Bit = laju × durasi. BER terukur = galat ÷ bit. Bit tanpa galat = −ln(1 − keyakinan) ÷ BER target. Durasi tanpa galat = bit itu ÷ laju.",
      "pt-br": "Bits = taxa × duração. BER medido = erros ÷ bits. Bits sem erro = −ln(1 − confiança) ÷ BER alvo. Duração sem erro = esses bits ÷ taxa."
    },
    about: {
      en: "Ten gigabits per second for 100 seconds moves 10^12 bits. Three errors on that run are a BER of 3×10^−12. With zero errors, a 95% confidence claim that the BER is below 10^−12 needs about 2.996×10^12 bits, or about 299.6 seconds at 10 Gbps.",
      zh: "10 Gbps 测 100 秒，一共 10^12 个比特。3 个误码对应 BER = 3×10^−12。零误码、目标 BER 10^−12、置信度 95% 时，大约需要 2.996×10^12 个比特；10 Gbps 下大约 299.6 秒。",
      es: "Diez gigabits por segundo durante 100 segundos mueven 10^12 bits. Tres errores en esa prueba son un BER de 3×10^−12. Sin errores, afirmar con un 95% de confianza que el BER está por debajo de 10^−12 pide unos 2,996×10^12 bits, o unos 299,6 segundos a 10 Gbps.",
      id: "Sepuluh gigabit per detik selama 100 detik memindahkan 10^12 bit. Tiga galat pada uji itu adalah BER 3×10^−12. Tanpa galat, klaim keyakinan 95% bahwa BER di bawah 10^−12 membutuhkan sekitar 2,996×10^12 bit, atau sekitar 299,6 detik pada 10 Gbps.",
      "pt-br": "Dez gigabits por segundo durante 100 segundos movem 10^12 bits. Três erros nessa prova são um BER de 3×10^−12. Sem erros, afirmar com 95% de confiança que o BER está abaixo de 10^−12 pede cerca de 2,996×10^12 bits, ou cerca de 299,6 segundos a 10 Gbps."
    },
    method: {
      en: "The measured BER uses the errors you actually saw. The zero-error time is a separate bound: if no errors arrive, the test length −ln(1 − confidence) ÷ target BER is what you need before saying the BER is below the target at that confidence. It does not use the observed error count.",
      zh: "实测 BER 用的是你看到的误码数。零误码时长是另一条界限：如果一个误码都没有，测试长度 −ln(1 − 置信度) ÷ 目标 BER 才够在该置信度下说明 BER 低于目标。它不用观测到的误码数。",
      es: "El BER medido usa los errores que vio. El tiempo sin errores es otro límite: si no llega ningún error, la duración −ln(1 − confianza) ÷ BER objetivo es la que hace falta para decir que el BER está por debajo del objetivo. No usa el recuento observado.",
      id: "BER terukur memakai galat yang benar-benar terlihat. Waktu tanpa galat adalah batas terpisah: jika tidak ada galat, durasi −ln(1 − keyakinan) ÷ BER target adalah yang diperlukan sebelum menyatakan BER di bawah target. Angka itu tidak memakai jumlah galat yang teramati.",
      "pt-br": "O BER medido usa os erros que você viu. O tempo sem erros é outro limite: se nenhum erro chega, a duração −ln(1 − confiança) ÷ BER alvo é a necessária para dizer que o BER está abaixo do alvo. Ela não usa a contagem observada."
    },
    fields: [
      { id: "lineRate", label: { en: "Line rate", zh: "线路速率", es: "Tasa de línea", id: "Laju saluran", "pt-br": "Taxa de linha" }, value: "10", example: "10", step: "any" },
      { id: "lineRateUnit", label: { en: "Line-rate unit", zh: "线路速率单位", es: "Unidad de tasa", id: "Satuan laju", "pt-br": "Unidade da taxa" }, select: true, value: "Gbps", example: "Gbps", options: ["bps", "Mbps", "Gbps"] },
      { id: "duration", label: { en: "Test duration", zh: "测试时长", es: "Duración de la prueba", id: "Durasi uji", "pt-br": "Duração do teste" }, value: "100", example: "100", step: "any" },
      { id: "durationUnit", label: { en: "Duration unit", zh: "时长单位", es: "Unidad de duración", id: "Satuan durasi", "pt-br": "Unidade de duração" }, select: true, value: "s", example: "s", options: ["s", "min", "h"] },
      { id: "errors", label: { en: "Observed errors", zh: "观测到的误码数", es: "Errores observados", id: "Galat yang teramati", "pt-br": "Erros observados" }, value: "3", example: "3", unit: { en: "errors", zh: "个", es: "errores", id: "galat", "pt-br": "erros" } },
      { id: "targetBer", label: { en: "Target BER", zh: "目标 BER", es: "BER objetivo", id: "BER target", "pt-br": "BER alvo" }, value: "1e-12", example: "1e-12" },
      { id: "confidencePercent", label: { en: "Confidence", zh: "置信度", es: "Confianza", id: "Keyakinan", "pt-br": "Confiança" }, value: "95", example: "95", step: "0.1", unit: { en: "%", zh: "%", es: "%", id: "%", "pt-br": "%" } }
    ],
    outputs: [
      { id: "bits", label: { en: "Bits transmitted", zh: "传输的总比特数", es: "Bits transmitidos", id: "Bit yang dikirim", "pt-br": "Bits transmitidos" }, unit: { en: "bit", zh: "bit", es: "bit", id: "bit", "pt-br": "bit" } },
      { id: "measuredBer", label: { en: "Measured BER", zh: "实测 BER", es: "BER medido", id: "BER terukur", "pt-br": "BER medido" }, unit: { en: "", zh: "", es: "", id: "", "pt-br": "" } },
      { id: "zeroErrorBits", label: { en: "Bits for a zero-error claim", zh: "零误码所需比特数", es: "Bits para una prueba sin errores", id: "Bit untuk klaim tanpa galat", "pt-br": "Bits para um ensaio sem erros" }, unit: { en: "bit", zh: "bit", es: "bit", id: "bit", "pt-br": "bit" } },
      { id: "zeroErrorSeconds", label: { en: "Zero-error test duration", zh: "零误码所需测试时长", es: "Duración de la prueba sin errores", id: "Durasi uji tanpa galat", "pt-br": "Duração do teste sem erros" }, unit: { en: "s", zh: "秒", es: "s", id: "d", "pt-br": "s" } }
    ],
    faq: {
      en: [["Why is 100 seconds at 10 Gbps equal to 10^12 bits?", "10×10^9 bit/s × 100 s = 10^12 bits."], ["What does 3 errors mean?", "BER = 3 ÷ 10^12 = 3×10^−12 on that run."], ["Does the zero-error time use the 3 errors?", "No. It answers a different question: how long a clean run must last at the target BER and confidence."], ["Can confidence be 100%?", "No. A certainty of 100% would ask for an unbounded test."]],
      zh: [["为什么 10 Gbps 测 100 秒是 10^12 比特？", "10×10^9 bit/s × 100 秒 = 10^12 比特。"], ["3 个误码代表什么？", "这次测试的 BER = 3 ÷ 10^12 = 3×10^−12。"], ["零误码时长会用到这 3 个误码吗？", "不会。它回答的是另一个问题：在目标 BER 和置信度下，一次干净的测试要跑多久。"], ["置信度可以是 100% 吗？", "不可以。100% 的把握会让测试时长没有上限。"]],
      es: [["¿Por qué 100 segundos a 10 Gbps son 10^12 bits?", "10×10^9 bit/s × 100 s = 10^12 bits."], ["¿Qué significan 3 errores?", "BER = 3 ÷ 10^12 = 3×10^−12 en esa prueba."], ["¿El tiempo sin errores usa esos 3 errores?", "No. Responde otra pregunta: cuánto debe durar una prueba limpia al BER y la confianza indicados."], ["¿La confianza puede ser 100%?", "No. Una certeza del 100% pediría una prueba sin límite."]],
      id: [["Mengapa 100 detik pada 10 Gbps sama dengan 10^12 bit?", "10×10^9 bit/s × 100 d = 10^12 bit."], ["Apa arti 3 galat?", "BER = 3 ÷ 10^12 = 3×10^−12 pada uji itu."], ["Apakah waktu tanpa galat memakai 3 galat itu?", "Tidak. Itu menjawab pertanyaan lain: berapa lama uji yang bersih harus berjalan pada BER dan keyakinan yang dimasukkan."], ["Bisakah keyakinan 100%?", "Tidak. Kepastian 100% meminta uji yang tidak terbatas."]],
      "pt-br": [["Por que 100 segundos a 10 Gbps são 10^12 bits?", "10×10^9 bit/s × 100 s = 10^12 bits."], ["O que significam 3 erros?", "BER = 3 ÷ 10^12 = 3×10^−12 nessa prova."], ["O tempo sem erros usa esses 3 erros?", "Não. Ele responde outra pergunta: quanto uma prova limpa deve durar no BER e na confiança informados."], ["A confiança pode ser 100%?", "Não. Uma certeza de 100% pediria uma prova sem limite."]]
    },
    errors: {
      en: { "rate-range": "Line rate must be greater than 0 and at most 1000 Tbps.", "duration-range": "Duration must be greater than 0 and at most 100000000 seconds.", "error-range": "Error count must be a whole number from 0 to 1000000000000.", "ber-range": "Target BER must be greater than 0 and less than 1.", "confidence-range": "Confidence must be greater than 0% and less than 100%." },
      zh: { "rate-range": "线路速率要大于 0，并且不超过 1000 Tbps。", "duration-range": "测试时长要大于 0，并且不超过 100000000 秒。", "error-range": "误码数必须是 0 到 1000000000000 的整数。", "ber-range": "目标 BER 要大于 0 并且小于 1。", "confidence-range": "置信度要大于 0% 并且小于 100%。" },
      es: { "rate-range": "La tasa debe ser mayor que 0 y como máximo 1000 Tbps.", "duration-range": "La duración debe ser mayor que 0 y como máximo 100000000 segundos.", "error-range": "Los errores deben ser un entero de 0 a 1000000000000.", "ber-range": "El BER objetivo debe ser mayor que 0 y menor que 1.", "confidence-range": "La confianza debe ser mayor que 0% y menor que 100%." },
      id: { "rate-range": "Laju harus lebih dari 0 dan paling banyak 1000 Tbps.", "duration-range": "Durasi harus lebih dari 0 dan paling banyak 100000000 detik.", "error-range": "Jumlah galat harus bilangan bulat dari 0 sampai 1000000000000.", "ber-range": "BER target harus lebih dari 0 dan kurang dari 1.", "confidence-range": "Keyakinan harus lebih dari 0% dan kurang dari 100%." },
      "pt-br": { "rate-range": "A taxa deve ser maior que 0 e no máximo 1000 Tbps.", "duration-range": "A duração deve ser maior que 0 e no máximo 100000000 segundos.", "error-range": "A contagem de erros deve ser um inteiro de 0 a 1000000000000.", "ber-range": "O BER alvo deve ser maior que 0 e menor que 1.", "confidence-range": "A confiança deve ser maior que 0% e menor que 100%." }
    },
    sources: ["https://www.itu.int/rec/T-REC-O.150", "https://www.itu.int/rec/T-REC-G.Sup39"],
    flowName: {
      en: "BER test time, then the line code",
      zh: "先算误码测试时长，再看线路编码",
      es: "Primero el tiempo de BER y después el código de línea",
      id: "Waktu uji BER, lalu kode saluran",
      "pt-br": "Primeiro o tempo de BER e depois o código de linha"
    },
    flowDesc: {
      en: "Convert the error count and the zero-error test time, then expand the payload rate by the Ethernet line code.",
      zh: "先换算误码率和零误码测试时长，再按以太网线路编码把净荷速率展开。",
      es: "Convierta el recuento de errores y el tiempo sin errores, y después expanda la tasa útil con el código de línea Ethernet.",
      id: "Ubah jumlah galat dan waktu uji tanpa galat, lalu kembangkan laju muatan dengan kode saluran Ethernet.",
      "pt-br": "Converta a contagem de erros e o tempo sem erros e depois expanda a taxa útil com o código de linha Ethernet."
    },
    stepAction: {
      en: "Read transmitted bits, measured BER and the zero-error duration",
      zh: "查看总比特数、实测 BER 和零误码时长",
      es: "Lea los bits, el BER medido y la duración sin errores",
      id: "Baca bit terkirim, BER terukur, dan durasi tanpa galat",
      "pt-br": "Leia os bits, o BER medido e a duração sem erros"
    },
    partnerAction: {
      en: "Expand the payload rate by the published line code",
      zh: "按公开的线路编码把净荷速率展开",
      es: "Expanda la tasa útil con el código de línea publicado",
      id: "Kembangkan laju muatan dengan kode saluran yang diterbitkan",
      "pt-br": "Expanda a taxa útil com o código de linha publicado"
    }
  }
];

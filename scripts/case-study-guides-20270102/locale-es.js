"use strict";

module.exports = {
  "gpon-1x32-splitter-20km-optical-budget-case": {
    title: "GPON 1:32 a 20 km: presupuesto óptico | NetEngineerLab",
    description: "El presupuesto C+ al abrir da 25.8 dB físicos y 3.2 dB restantes. A 20 km y 1:32 el resto es 3.4 dB; la cascada 1:4+1:8 baja a 2.9 dB.",
    h1: "Presupuesto óptico GPON: de 1:8+1:8 a 20 km con divisor 1:32",
    eyebrow: "CASO GPON",
    lead: "Tres calculadoras separan el presupuesto de potencia, la inserción del divisor y la recepción de la ONU. Los números de apertura y los de cada cambio se leen por separado.",
    meta: ["C+ 32 dB", "1:32 a 20 km", "Cascada 1:4+1:8", "ONU medida"],
    toolName: "Calculadora de presupuesto de potencia óptica",
    toolLead: "Abra el presupuesto C+ con los valores de fábrica y compare después el tramo de 20 km y 1:32. El divisor y la ONU tienen páginas propias.",
    toolCta: "Abrir el presupuesto óptico",
    tools: [
      { id: "optical-power-budget", label: "Presupuesto de potencia óptica" },
      { id: "pon-splitter-loss", label: "Pérdida del divisor PON" },
      { id: "onu-rx-power", label: "Potencia de recepción de la ONU" }
    ],
    toc: [
      ["#overview", "Números del predeterminado al abrir"],
      ["#formula", "Derivación del predeterminado al abrir"],
      ["#case", "Escenario trabajado a 20 km"],
      ["#results", "Tabla de resultados"],
      ["#status", "Estado de cada fila"],
      ["#standards", "Normas y referencias"],
      ["#boundary", "Límite de estas calculadoras"]
    ],
    sections: [
      {
        id: "overview",
        h2: "Números del predeterminado al abrir",
        html: "<p>El presupuesto óptico abre en clase C+, 10 km, 0.30 dB/km y cascada 1:8+1:8. Ese predeterminado al abrir imprime pérdida física 25.8 dB, pérdida de diseño 28.8 dB, resto 3.2 dB y recepción −22.8 dBm, con estado saludable.</p><p>La comprobación de la ONU abre en modo medido: −18 dBm frente a sensibilidad −27 dBm. El margen es 9 dB y el estado es saludable. Esos dos formularios no comparten entradas.</p>"
      },
      {
        id: "formula",
        h2: "Derivación del predeterminado al abrir",
        html: "<div class=\"guide-formula\"><strong>Pérdida física = fibra + empalmes + conectores + inserción del divisor</strong><br><strong>Pérdida de diseño = pérdida física + margen de ingeniería</strong><br><strong>Resto = presupuesto de clase − pérdida de diseño</strong><br><strong>Recepción estimada = Tx mínima − pérdida física</strong></div><p>En el predeterminado al abrir, 10 km a 0.30 dB/km son 3.0 dB de fibra. Seis empalmes a 0.1 dB son 0.6 dB y cuatro conectores a 0.3 dB son 1.2 dB. La cascada 1:8+1:8 usa 10.5 + 10.5 = 21.0 dB. La suma física es 25.8 dB. Con 3 dB de margen, el diseño es 28.8 dB. Frente a 32 dB de C+, el resto es 3.2 dB. Con Tx mínima 3 dBm, la recepción es 3 − 25.8 = −22.8 dBm.</p>"
      },
      {
        id: "case",
        h2: "Escenario trabajado a 20 km",
        html: "<p>Las entradas modificadas del tramo de 20 km y divisor 1:32, con 8 empalmes y 6 conectores, dan fibra 6.0 dB, empalmes 0.8 dB, conectores 1.8 dB e inserción 17.0 dB. La pérdida física es 25.6 dB, el diseño 28.6 dB, el resto 3.4 dB y la recepción −22.6 dBm, estado saludable. ITU-T G.984 C+ sigue en 32 dB.</p><p>Otras entradas modificadas cambian solo una pieza. La cascada del presupuesto con 1:4 a 7.0 dB y 1:8 a 10.5 dB imprime física 26.1 dB, diseño 29.1 dB y resto 2.9 dB, con aviso. La calculadora del divisor usa 7.2 dB para 1:4; esa cascada modificada da física 26.3 dB, diseño 29.3 dB y resto 2.7 dB, también con aviso.</p><p>Si se cambia a clase B+ con Tx 1.5 dBm, sensibilidad −28 dBm y penalización 0.5 dB, sobre el mismo 20 km y 1:32, el resto baja a 0.4 dB y aparece aviso. En la ONU, el modelo con medida −24.6 dBm es una entrada modificada: pérdida modelada 25.6 dB, recepción esperada −22.6 dBm, desviación −2 dB, extra 2 dB y margen 3.4 dB, estado saludable.</p>"
      },
      {
        id: "results",
        h2: "Tabla de resultados",
        html: "<table><thead><tr><th>Fila</th><th>Entradas</th><th>Resultado impreso</th></tr></thead><tbody><tr><td>Predeterminado al abrir, presupuesto C+</td><td>10 km, 0.30 dB/km, 1:8+1:8</td><td>Física 25.8 dB, diseño 28.8 dB, resto 3.2 dB, Rx −22.8 dBm, saludable</td></tr><tr><td>Predeterminado al abrir, ONU</td><td>Medida −18 dBm, sensibilidad −27 dBm</td><td>Margen 9 dB, saludable</td></tr><tr><td>Entradas modificadas, 1:32</td><td>20 km, 8 empalmes, 6 conectores</td><td>Fibra 6.0, empalme 0.8, conector 1.8, divisor 17.0; física 25.6, diseño 28.6, resto 3.4, Rx −22.6, saludable</td></tr><tr><td>Entradas modificadas, cascada del presupuesto</td><td>1:4 a 7.0 dB + 1:8 a 10.5 dB</td><td>Física 26.1, diseño 29.1, resto 2.9, aviso</td></tr><tr><td>Entradas modificadas, cascada del divisor</td><td>1:4 a 7.2 dB + 1:8</td><td>Física 26.3, diseño 29.3, resto 2.7, aviso</td></tr><tr><td>Entradas modificadas, B+</td><td>Tx 1.5, sensibilidad −28, penalización 0.5, 20 km 1:32</td><td>Resto 0.4 dB, aviso</td></tr><tr><td>Entradas modificadas, ONU en modelo</td><td>Medida −24.6 dBm</td><td>Pérdida 25.6, Rx esperada −22.6, desviación −2, extra 2, margen 3.4, saludable</td></tr></tbody></table>"
      },
      {
        id: "status",
        h2: "Estado de cada fila",
        html: "<p>El predeterminado C+ y el tramo 1:32 a 20 km quedan saludables: el resto supera el margen de 3 dB. Las dos cascadas 1:4+1:8 bajan el resto por debajo de 3 dB y marcan aviso, aunque la recepción sigue por encima de la sensibilidad. B+ con 0.4 dB de resto también avisa. La ONU medida al abrir y el modelo a −24.6 dBm quedan saludables; el margen 3.4 dB del modelo es más estrecho que los 9 dB de apertura.</p>"
      },
      {
        id: "standards",
        h2: "Normas y referencias",
        html: "<p>ITU-T G.984 fija la clase C+ en 32 dB de presupuesto. Esa cifra es el techo de comparación, no la pérdida física de este tramo. La inserción 17.0 dB de 1:32 y 7.2 dB de 1:4 son valores de planificación de la calculadora del divisor. Sustituya la hoja de datos del componente antes de aceptar un diseño de campo.</p>"
      },
      {
        id: "boundary",
        h2: "Límite de estas calculadoras",
        html: "<p>Un resto positivo no mide reflectancia, PMD ni el nivel real en el conector de la ONU. El presupuesto, el divisor y la recepción son tres lecturas. Copiar 3.2 dB de apertura al caso 1:32, o 7.0 dB de cascada al 7.2 dB del divisor, mezcla filas distintas. XGS-PON no hereda estos números GPON.</p>"
      }
    ],
    afterTable: "Repita el predeterminado al abrir y, en otra pasada, las entradas modificadas de 20 km. Compare el resto C+ con el de B+ antes de cerrar el ODN.",
    faq: [
      ["¿Qué imprime el presupuesto óptico al abrirse?", "Clase C+, 10 km, 0.30 dB/km y 1:8+1:8. Pérdida física 25.8 dB, diseño 28.8 dB, resto 3.2 dB, recepción −22.8 dBm, estado saludable."],
      ["¿El tramo de 20 km y 1:32 empeora el resto frente a la apertura?", "No en esta hoja. Las entradas modificadas dan física 25.6 dB, diseño 28.6 dB, resto 3.4 dB y recepción −22.6 dBm, estado saludable."],
      ["¿Por qué 7.0 dB y 7.2 dB no son el mismo 1:4?", "7.0 dB es la entrada modificada del presupuesto en cascada. 7.2 dB es la inserción de planificación de la calculadora del divisor. Los restos quedan en 2.9 dB y 2.7 dB, ambos con aviso."],
      ["¿Una ONU a −24.6 dBm sigue saludable en el modelo?", "Sí en esta fila. La pérdida modelada es 25.6 dB, la recepción esperada −22.6 dBm, la desviación −2 dB, el extra 2 dB y el margen 3.4 dB."]
    ],
    hubReturn: "Forma parte del tema <a href=\"../../topics/ftth-xgs-pon-upgrade/\">Coexistencia y actualización FTTH de gigabit a 10G</a>.",
    cardTitle: "GPON 1:32 a 20 km",
    cardBlurb: "C+ al abrir deja 3.2 dB. El 1:32 a 20 km deja 3.4 dB; la cascada y B+ avisan.",
    searchIntent: "presupuesto óptico GPON 1:32 20 km margen C+",
    topicAnchor: "Caso GPON 1:32 a 20 km y presupuesto óptico"
  },

  "dns-ttl-300-3600-14400-migration-case": {
    title: "TTL DNS 300, 3600 y 14400 al migrar | NetEngineerLab",
    description: "Al abrir, TTL 3600 a 300 deja 60 min restantes, 31 típicos y 61 en el peor caso. 14400 s son 4 h; bajarlo solo 2 h antes avisa.",
    h1: "Migración DNS: TTL 300, 3600 y 14400 antes del corte",
    eyebrow: "CASO DNS",
    lead: "El TTL se cuenta en segundos. Esta hoja convierte 300, 3600 y 14400 y lee la ventana de la calculadora cuando se baja el TTL antes de un cambio.",
    meta: ["300 s = 5 min", "3600 s = 1 h", "14400 s = 4 h", "RFC 1035"],
    toolName: "Calculadora de TTL DNS y tiempo de propagación",
    toolLead: "Deje el predeterminado al abrir y anote resto, típico y peor caso. Después cambie el TTL antiguo a 300 o a 14400.",
    toolCta: "Abrir la calculadora de TTL DNS",
    tools: [
      { id: "dns-ttl-propagation-calculator", label: "TTL DNS y propagación" }
    ],
    toc: [
      ["#overview", "Números del predeterminado al abrir"],
      ["#formula", "Derivación del predeterminado al abrir"],
      ["#case", "Escenario trabajado de migración"],
      ["#results", "Tabla de resultados"],
      ["#status", "Estado de cada fila"],
      ["#standards", "Normas y referencias"],
      ["#boundary", "Límite de estas calculadoras"]
    ],
    sections: [
      {
        id: "overview",
        h2: "Números del predeterminado al abrir",
        html: "<p>La calculadora abre con TTL antiguo 3600, TTL nuevo 300 y bajada 24 h antes. El predeterminado al abrir imprime resto 60 min, típico 31 min, peor caso 61 min, consultas de 24 a 288 (factor ×12) y estado aprobado.</p>"
      },
      {
        id: "formula",
        h2: "Derivación del predeterminado al abrir",
        html: "<div class=\"guide-formula\"><strong>Minutos = segundos / 60</strong><br><strong>300 s = 5 min; 3600 s = 60 min = 1 h; 14400 s = 240 min = 4 h</strong><br><strong>Factor de consultas ≈ TTL antiguo / TTL nuevo</strong></div><p>En el predeterminado al abrir, el TTL antiguo 3600 s equivale a 60 min, que es el resto impreso si la caché acaba de guardar el registro. El TTL nuevo 300 s son 5 min. El factor 3600 / 300 = 12 coincide con el paso de 24 a 288 consultas. El típico 31 min y el peor 61 min son la ventana de planificación de esa misma fila, no una medición de todos los resolvers.</p>"
      },
      {
        id: "case",
        h2: "Escenario trabajado de migración",
        html: "<p>Si el TTL antiguo ya era 300, esa entrada modificada deja resto 5 min, típico 3.5 min y peor caso 6 min, estado aprobado. No hay salto de consultas porque el valor no baja.</p><p>Si el TTL antiguo es 14400 y se baja 24 h antes, las entradas modificadas imprimen resto 240 min, típico 121 min, peor caso 241 min y factor ×48, estado aprobado. 14400 s son 240 min, es decir 4 h: ese es el tiempo que una caché puede seguir sirviendo el registro viejo si lo guardó justo antes de la bajada.</p><p>Si el mismo 14400 se baja solo 2 h antes, la entrada modificada mantiene resto 240 min y marca aviso: 2 h no cubren las 4 h del TTL antiguo.</p>"
      },
      {
        id: "results",
        h2: "Tabla de resultados",
        html: "<table><thead><tr><th>Fila</th><th>TTL antiguo</th><th>Bajada</th><th>Resto / típico / peor</th><th>Consultas</th><th>Estado</th></tr></thead><tbody><tr><td>Predeterminado al abrir</td><td>3600 s (60 min)</td><td>24 h</td><td>60 / 31 / 61 min</td><td>24 a 288, ×12</td><td>Aprobado</td></tr><tr><td>Entradas modificadas</td><td>300 s (5 min)</td><td>24 h</td><td>5 / 3.5 / 6 min</td><td>Sin salto</td><td>Aprobado</td></tr><tr><td>Entradas modificadas</td><td>14400 s (240 min, 4 h)</td><td>24 h</td><td>240 / 121 / 241 min</td><td>×48</td><td>Aprobado</td></tr><tr><td>Entradas modificadas</td><td>14400 s</td><td>2 h</td><td>240 min de resto</td><td>×48</td><td>Aviso</td></tr></tbody></table>"
      },
      {
        id: "status",
        h2: "Estado de cada fila",
        html: "<p>Bajar 24 h antes cubre 3600 s y 14400 s, y la calculadora aprueba. Dejar el TTL ya en 300 también aprueba, con una ventana de minutos. Bajar 14400 solo 2 h antes avisa porque el resto de 240 min es mayor que esas 2 h.</p>"
      },
      {
        id: "standards",
        h2: "Normas y referencias",
        html: "<p>El RFC 1035 define el TTL como un entero en segundos. 300, 3600 y 14400 son conversiones de esa unidad. El RFC no fija 3600 como valor de migración ni garantiza que todos los resolvers cambien al vencer el peor caso impreso.</p>"
      },
      {
        id: "boundary",
        h2: "Límite de estas calculadoras",
        html: "<p>La ventana típica y el peor caso son una heurística de planificación. Cachés negativas, TTL recortados por el resolver y respuestas obsoletas pueden alargar el corte. Un estado aprobado no demuestra que cada cliente ya vea el registro nuevo.</p>"
      }
    ],
    afterTable: "Anote el TTL antiguo real de la zona, bájelo con antelación mayor que ese TTL y vuelva a leer resto y peor caso.",
    faq: [
      ["¿Qué imprime la calculadora de TTL al abrirse?", "TTL antiguo 3600, nuevo 300 y bajada 24 h antes. Resto 60 min, típico 31 min, peor caso 61 min, consultas de 24 a 288, factor ×12, aprobado."],
      ["¿Cuántos minutos son 300, 3600 y 14400 segundos?", "300 s son 5 min. 3600 s son 60 min, es decir 1 h. 14400 s son 240 min, es decir 4 h."],
      ["¿Qué cambia si el TTL antiguo ya es 300?", "Las entradas modificadas dejan resto 5 min, típico 3.5 min y peor caso 6 min, con estado aprobado."],
      ["¿Por qué avisa bajar 14400 solo 2 h antes?", "El resto sigue en 240 min, es decir 4 h. Dos horas no cubren ese TTL antiguo, y la calculadora marca aviso."]
    ],
    hubReturn: "Forma parte del tema <a href=\"../../topics/enterprise-dhcp-dns-ipam/\">Ámbitos DHCP empresariales, TTL DNS y planificación IPv6/NAT</a>.",
    cardTitle: "TTL 300, 3600 y 14400",
    cardBlurb: "Al abrir, 3600 a 300 deja 61 min en el peor caso. 14400 bajado 2 h antes avisa.",
    searchIntent: "migración TTL DNS 300 3600 14400 ventana de caché",
    topicAnchor: "Caso de migración TTL DNS 300, 3600 y 14400"
  },

  "5g-nr-n78-100mhz-throughput-coverage-case": {
    title: "5G n78 a 100 MHz: caudal y cobertura | NetEngineerLab",
    description: "Al abrir, 100 MHz, 30 kHz y 4 capas dan 273 PRB y 1635.9 Mbps netos de bajada. El enlace UMa NLOS deja radio 0.226 km y cuello de subida.",
    h1: "n78 a 100 MHz: caudal TS 38.306, MAPL y radio de celda",
    eyebrow: "CASO 5G NR",
    lead: "El caudal pico, el presupuesto de enlace y la inclinación de antena responden preguntas distintas. Cada cifra de esta hoja lleva la etiqueta de apertura o de entrada modificada.",
    meta: ["273 PRB", "1635.9 Mbps netos", "MAPL UL 116.5 dB", "Radio 0.226 km"],
    toolName: "Calculadora de caudal pico 5G NR",
    toolLead: "Lea primero el caudal con el formulario abierto. El MAPL y la inclinación se calculan en las otras dos páginas.",
    toolCta: "Abrir el caudal 5G NR",
    tools: [
      { id: "5g-nr-throughput-calculator", label: "Caudal pico 5G NR" },
      { id: "5g-nr-link-budget-coverage-calculator", label: "Presupuesto y cobertura 5G NR" },
      { id: "antenna-downtilt-coverage-calculator", label: "Inclinación y cobertura de antena" }
    ],
    toc: [
      ["#overview", "Números del predeterminado al abrir"],
      ["#formula", "Derivación del predeterminado al abrir"],
      ["#case", "Escenario trabajado n78"],
      ["#results", "Tabla de resultados"],
      ["#status", "Estado de cada fila"],
      ["#standards", "Normas y referencias"],
      ["#boundary", "Límite de estas calculadoras"]
    ],
    sections: [
      {
        id: "overview",
        h2: "Números del predeterminado al abrir",
        html: "<p>El caudal abre en FR1, 100 MHz, SCS 30 kHz, 4 capas, 256QAM, TDD 70 %. El predeterminado al abrir imprime 273 PRB, pico de bajada 2337 Mbps, pico de subida 2500.05 Mbps, neto de bajada 1635.9 Mbps, neto de subida 750.01 Mbps y estado aprobado.</p><p>El enlace abre en 3.5 GHz, UMa NLOS. Ese predeterminado al abrir imprime MAPL de bajada 136 dB, MAPL de subida 116.5 dB, radio 0.226 km y aviso por cuello de subida.</p><p>La inclinación abre con total 4 grados y haz principal a 407.6 m, estado aprobado.</p>"
      },
      {
        id: "formula",
        h2: "Derivación del predeterminado al abrir",
        html: "<div class=\"guide-formula\"><strong>Caudal pico ≈ f(PRB, SCS, capas, modulación, factor de escala)</strong><br><strong>Caudal neto = pico × (1 − sobrecarga) × parte TDD</strong><br><strong>Radio de celda = distancia donde la pérdida de trayecto alcanza el MAPL limitante</strong><br><strong>Inclinación total = inclinación mecánica + eléctrica</strong></div><p>En el caudal de apertura, 100 MHz y 30 kHz producen 273 PRB. El pico 2337 / 2500.05 Mbps y el neto 1635.9 / 750.01 Mbps salen de TS 38.306 con TDD 70 %. En el enlace, el MAPL de subida 116.5 dB es menor que el de bajada 136 dB, así que limita el radio a 0.226 km. En la inclinación, el total de 4 grados coloca el haz principal a 407.6 m.</p>"
      },
      {
        id: "case",
        h2: "Escenario trabajado n78",
        html: "<p>Las entradas modificadas del enlace suben Tx a 49 dBm y la altura a 30 m. El MAPL de bajada pasa a 139 dB; el de subida sigue en 116.5 dB. El radio queda en 0.225 km y el aviso de cuello de subida se mantiene: más potencia de bajada no agranda la celda si limita el UE.</p><p>Las entradas modificadas de inclinación usan mecánica 2 grados, eléctrica 4 grados y objetivo 500 m. El total es 6 grados, el haz principal cae a 271.2 m y el ajuste es undershoot con aviso. Esos 271.2 m no cubren el objetivo de 500 m.</p>"
      },
      {
        id: "results",
        h2: "Tabla de resultados",
        html: "<table><thead><tr><th>Fila</th><th>Entradas</th><th>Resultado impreso</th></tr></thead><tbody><tr><td>Predeterminado al abrir, caudal</td><td>FR1 100 MHz, 30 kHz, 4 capas, 256QAM, TDD 70 %</td><td>273 PRB; pico DL 2337, UL 2500.05; neto DL 1635.9, UL 750.01; aprobado</td></tr><tr><td>Predeterminado al abrir, enlace</td><td>3.5 GHz, UMa NLOS</td><td>MAPL DL 136, UL 116.5; radio 0.226 km; aviso, cuello UL</td></tr><tr><td>Predeterminado al abrir, inclinación</td><td>Total 4 grados</td><td>Haz principal 407.6 m; aprobado</td></tr><tr><td>Entradas modificadas, enlace</td><td>Tx 49 dBm, altura 30 m</td><td>MAPL DL 139, UL 116.5; radio 0.225 km; aviso</td></tr><tr><td>Entradas modificadas, inclinación</td><td>Mecánica 2, eléctrica 4, objetivo 500 m</td><td>Total 6 grados, haz 271.2 m, undershoot, aviso</td></tr></tbody></table>"
      },
      {
        id: "status",
        h2: "Estado de cada fila",
        html: "<p>El caudal de apertura aprueba. El enlace de apertura y el de Tx 49 dBm avisan porque limita la subida. La inclinación de 4 grados aprueba frente a su objetivo de apertura. La inclinación de 6 grados avisa por undershoot respecto a 500 m.</p>"
      },
      {
        id: "standards",
        h2: "Normas y referencias",
        html: "<p>3GPP TS 38.306 describe el caudal pico a partir de PRB, capas y modulación. El MAPL y el radio de esta hoja usan el modelo UMa NLOS de la calculadora de enlace. n78 a 3.5 GHz es la banda de este caso; no convierte el radio en un plano de cobertura medido.</p>"
      },
      {
        id: "boundary",
        h2: "Límite de estas calculadoras",
        html: "<p>Un caudal aprobado no demuestra cobertura, y un radio de 0.226 km no dimensiona el fronthaul. La inclinación no sustituye el MAPL. No copie el neto 1635.9 Mbps al radio de celda ni el haz de 407.6 m al objetivo de 500 m.</p>"
      }
    ],
    afterTable: "Cierre primero el caudal, después el MAPL limitante y al final la inclinación frente al radio objetivo.",
    faq: [
      ["¿Qué imprime el caudal 5G NR al abrirse?", "FR1 100 MHz, 30 kHz, 4 capas, 256QAM y TDD 70 %. 273 PRB, pico DL 2337 Mbps, pico UL 2500.05 Mbps, neto DL 1635.9 Mbps, neto UL 750.01 Mbps, aprobado."],
      ["¿Por qué el enlace de apertura avisa?", "MAPL de bajada 136 dB y de subida 116.5 dB. El radio es 0.226 km y el cuello es la subida."],
      ["¿Subir Tx a 49 dBm agranda la celda?", "No en esta fila. Las entradas modificadas dejan MAPL DL 139 dB, UL 116.5 dB y radio 0.225 km, con el mismo aviso de subida."],
      ["¿Qué ocurre con 6 grados y objetivo 500 m?", "Las entradas modificadas imprimen haz principal 271.2 m, undershoot y aviso."]
    ],
    hubReturn: "Forma parte del tema <a href=\"../../topics/5g-wireless-radio-planning/\">Acceso radio 5G NR y planificación de celdas</a>.",
    cardTitle: "n78 100 MHz: caudal y celda",
    cardBlurb: "Al abrir: 1635.9 Mbps netos y radio 0.226 km con cuello de subida.",
    searchIntent: "caudal 5G NR n78 100 MHz MAPL radio de celda",
    topicAnchor: "Caso 5G n78 100 MHz de caudal y cobertura"
  },

  "10tb-backup-1gbps-10gbps-transfer-time-case": {
    title: "Copia de 10 TB: tiempo a 1 y 10 Gbps | NetEngineerLab",
    description: "Al abrir, 10 GB a 100 Mbps tardan 15 min 35.67 s. 10 TB a 1 Gbps piden 1 d 1 h 59 min 27.25 s; a 10 Gbps, 2 h 35 min 56.73 s.",
    h1: "Ventana de copia: 10 TB a 1 Gbps, 10 Gbps y plazo de 8 h",
    eyebrow: "CASO DE CAUDAL",
    lead: "El tiempo de transferencia depende del tamaño, la tasa de enlace y la eficiencia combinada. Esta hoja separa el predeterminado al abrir de las copias de 10 TB.",
    meta: ["85.5 % combinado", "10 TB a 1 Gbps", "10 TB a 10 Gbps", "Plazo de 8 h"],
    toolName: "Calculadora de ancho de banda y tiempo de transferencia",
    toolLead: "Deje 10 GB a 100 Mbps para leer el tiempo de apertura. Después cambie a 10 TB y a 1 Gbps o 10 Gbps.",
    toolCta: "Abrir la calculadora de ancho de banda",
    tools: [
      { id: "bandwidth-calculator", label: "Ancho de banda y tiempo de transferencia" }
    ],
    toc: [
      ["#overview", "Números del predeterminado al abrir"],
      ["#formula", "Derivación del predeterminado al abrir"],
      ["#case", "Escenario trabajado de 10 TB"],
      ["#results", "Tabla de resultados"],
      ["#status", "Estado de cada fila"],
      ["#standards", "Normas y referencias"],
      ["#boundary", "Límite de estas calculadoras"]
    ],
    sections: [
      {
        id: "overview",
        h2: "Números del predeterminado al abrir",
        html: "<p>La calculadora abre con 10 GB a 100 Mbps y eficiencia combinada 85.5 %. El predeterminado al abrir imprime 935.67 s, es decir 15 min 35.67 s.</p>"
      },
      {
        id: "formula",
        h2: "Derivación del predeterminado al abrir",
        html: "<div class=\"guide-formula\"><strong>Eficiencia combinada = eficiencia × utilización</strong><br><strong>Tasa útil = tasa de enlace × eficiencia combinada</strong><br><strong>Tiempo = bits del archivo / tasa útil</strong></div><p>En el predeterminado al abrir, 95 % × 90 % = 85.5 %. Sobre 100 Mbps, la tasa útil es 85.5 Mbps. 10 GB son 80 000 millones de bits; 80e9 / 85.5e6 ≈ 935.67 s, que la página muestra como 15 min 35.67 s.</p>"
      },
      {
        id: "case",
        h2: "Escenario trabajado de 10 TB",
        html: "<p>Las entradas modificadas de 10 TB a 1 Gbps, con la misma eficiencia combinada, imprimen 1 d 1 h 59 min 27.25 s. Un enlace de 1 Gbps no cierra una copia de 10 TB en una noche corta.</p><p>Las entradas modificadas de 10 TB a 10 Gbps imprimen 2 h 35 min 56.73 s. El salto de 1 Gbps a 10 Gbps reduce el tiempo en el mismo factor, porque la eficiencia no cambia.</p><p>Si el plazo se fija en 8 h para 10 TB, las entradas modificadas de tasa necesaria imprimen carga útil 2777.78 Mbps y enlace 3248.86 Mbps. Ese enlace ya supera 1 Gbps y cabe en 10 Gbps con holgura de tasa, no de tiempo de serialización extra.</p>"
      },
      {
        id: "results",
        h2: "Tabla de resultados",
        html: "<table><thead><tr><th>Fila</th><th>Entradas</th><th>Resultado impreso</th></tr></thead><tbody><tr><td>Predeterminado al abrir</td><td>10 GB a 100 Mbps, 85.5 % combinado</td><td>935.67 s, 15 min 35.67 s</td></tr><tr><td>Entradas modificadas</td><td>10 TB a 1 Gbps</td><td>1 d 1 h 59 min 27.25 s</td></tr><tr><td>Entradas modificadas</td><td>10 TB a 10 Gbps</td><td>2 h 35 min 56.73 s</td></tr><tr><td>Entradas modificadas</td><td>10 TB en 8 h</td><td>Carga útil 2777.78 Mbps, enlace 3248.86 Mbps</td></tr></tbody></table>"
      },
      {
        id: "status",
        h2: "Estado de cada fila",
        html: "<p>Las cuatro filas son tiempos o tasas calculadas, no un aprobado de ventana de backup. 1 Gbps deja la copia de 10 TB en más de un día. 10 Gbps la deja en menos de 3 h. El plazo de 8 h pide 3248.86 Mbps de enlace.</p>"
      },
      {
        id: "standards",
        h2: "Normas y referencias",
        html: "<p>Las tasas 1 Gbps y 10 Gbps son las de Ethernet habituales en el planificador. El 85.5 % combinado es el producto de los factores de apertura, no un rendimiento medido de TCP en la WAN. Ajuste eficiencia y utilización al circuito real.</p>"
      },
      {
        id: "boundary",
        h2: "Límite de estas calculadoras",
        html: "<p>El tiempo no incluye cifrado, deduplicación, snapshots ni pausas del agente de copia. Un enlace de 10 Gbps en el papel puede ser un agregado con otros flujos. No use 15 min 35.67 s de apertura para dimensionar 10 TB.</p>"
      }
    ],
    afterTable: "Calcule el tiempo a la tasa disponible y, si hay un plazo fijo, lea la tasa de enlace necesaria para ese plazo.",
    faq: [
      ["¿Qué imprime la calculadora de ancho de banda al abrirse?", "10 GB a 100 Mbps con 85.5 % combinado. El tiempo es 935.67 s, es decir 15 min 35.67 s."],
      ["¿Cuánto tardan 10 TB a 1 Gbps?", "Las entradas modificadas imprimen 1 d 1 h 59 min 27.25 s."],
      ["¿Cuánto tardan 10 TB a 10 Gbps?", "Las entradas modificadas imprimen 2 h 35 min 56.73 s."],
      ["¿Qué tasa hace falta para 10 TB en 8 h?", "Las entradas modificadas imprimen carga útil 2777.78 Mbps y enlace 3248.86 Mbps."]
    ],
    hubReturn: "Forma parte del tema <a href=\"../../topics/throughput-channel-capacity/\">Caudal y capacidad de canal</a>.",
    cardTitle: "Copia de 10 TB a 1 y 10 Gbps",
    cardBlurb: "1 Gbps deja 10 TB en más de un día. 10 Gbps cierra en 2 h 35 min 56.73 s.",
    searchIntent: "tiempo de transferencia 10 TB 1 Gbps 10 Gbps ventana de backup",
    topicAnchor: "Caso de copia de 10 TB a 1 Gbps y 10 Gbps"
  },

  "server-ddr5-memory-bandwidth-latency-case": {
    title: "DDR5 de servidor: ancho y latencia | NetEngineerLab",
    description: "DDR5-5600 dual al abrir da 89.6 GB/s. Ocho canales a 5600 dan 358.4 GB/s. CL40 a 5600 son 14.285714 ns; a 4800, 16.666667 ns.",
    h1: "Memoria DDR5 de servidor: ancho de banda, CAS y coste",
    eyebrow: "CASO DE MEMORIA",
    lead: "El ancho teórico, la latencia CAS y el coste del kit son tres lecturas. 1R frente a 2R es una nota de población; esta hoja no inventa un ancho por rango.",
    meta: ["89.6 GB/s dual", "358.4 GB/s 8 canales", "CAS 14.285714 ns", "Coste 9600"],
    toolName: "Calculadora de ancho de banda y canales de memoria",
    toolLead: "Lea el ancho dual de apertura. La latencia y el coste se calculan en sus propias páginas.",
    toolCta: "Abrir el ancho de banda de memoria",
    tools: [
      { id: "memory-bandwidth-calculator", label: "Ancho de banda de memoria" },
      { id: "ram-latency-calculator", label: "Latencia de RAM" },
      { id: "memory-cost-calculator", label: "Coste de memoria" }
    ],
    toc: [
      ["#overview", "Números del predeterminado al abrir"],
      ["#formula", "Derivación del predeterminado al abrir"],
      ["#case", "Escenario trabajado de servidor"],
      ["#results", "Tabla de resultados"],
      ["#status", "Estado de cada fila"],
      ["#standards", "Normas y referencias"],
      ["#boundary", "Límite de estas calculadoras"]
    ],
    sections: [
      {
        id: "overview",
        h2: "Números del predeterminado al abrir",
        html: "<p>El ancho de banda abre en DDR5-5600 de doble canal. El predeterminado al abrir imprime 89.6 GB/s.</p><p>La latencia abre en DDR5-5600 CL40. El predeterminado al abrir imprime CAS 14.285714 ns y tRAS 27.5 ns.</p><p>El coste abre con 12 módulos de 32 GB a 25. El predeterminado al abrir imprime 9600, unos 26.84 por GiB.</p>"
      },
      {
        id: "formula",
        h2: "Derivación del predeterminado al abrir",
        html: "<div class=\"guide-formula\"><strong>Ancho (GB/s) = MT/s × 8 bytes × canales / 1000</strong><br><strong>CAS (ns) = CL × 2000 / MT/s</strong><br><strong>Coste = módulos × precio unitario</strong></div><p>En el ancho de apertura, 5600 × 8 × 2 / 1000 = 89.6 GB/s. En la latencia de apertura, 40 × 2000 / 5600 = 14.285714 ns. En el coste de apertura, 12 × 25 = 9600.</p>"
      },
      {
        id: "case",
        h2: "Escenario trabajado de servidor",
        html: "<p>Las entradas modificadas de 8 canales a 4800 imprimen 307.2 GB/s. Las de 8 canales a 5600 imprimen 358.4 GB/s. Si se informa un ancho usable de 180000 MB/s sobre la fila de 8 canales a 4800, la utilización impresa es 58.59375 %.</p><p>Las entradas modificadas de latencia DDR5-4800 CL40 imprimen CAS 16.666667 ns y tRAS 32.083333 ns. El mismo CL tarda más nanosegundos cuando baja la tasa.</p><p>Las entradas modificadas de coste comparan 16 módulos de 32 GB a 18 frente a 22: 9216 frente a 11264, diferencia −2048. Un kit 1R o 2R se anota en la población de DIMM; la calculadora de ancho no imprime un GB/s distinto por rango.</p>"
      },
      {
        id: "results",
        h2: "Tabla de resultados",
        html: "<table><thead><tr><th>Fila</th><th>Entradas</th><th>Resultado impreso</th></tr></thead><tbody><tr><td>Predeterminado al abrir, ancho</td><td>DDR5-5600, 2 canales</td><td>89.6 GB/s</td></tr><tr><td>Predeterminado al abrir, latencia</td><td>DDR5-5600 CL40</td><td>CAS 14.285714 ns, tRAS 27.5 ns</td></tr><tr><td>Predeterminado al abrir, coste</td><td>12 × 32 GB a 25</td><td>9600, unos 26.84 por GiB</td></tr><tr><td>Entradas modificadas, ancho</td><td>8 canales a 4800</td><td>307.2 GB/s</td></tr><tr><td>Entradas modificadas, ancho</td><td>8 canales a 5600</td><td>358.4 GB/s</td></tr><tr><td>Entradas modificadas, usable</td><td>180000 MB/s sobre 8 × 4800</td><td>58.59375 %</td></tr><tr><td>Entradas modificadas, latencia</td><td>DDR5-4800 CL40</td><td>CAS 16.666667 ns, tRAS 32.083333 ns</td></tr><tr><td>Entradas modificadas, coste</td><td>16 × 32 GB a 18 frente a 22</td><td>9216 frente a 11264, diferencia −2048</td></tr></tbody></table>"
      },
      {
        id: "status",
        h2: "Estado de cada fila",
        html: "<p>Estas calculadoras imprimen magnitudes, no un aprobado de plataforma. 89.6 GB/s es el techo teórico dual de apertura. 358.4 GB/s es el techo de 8 canales a 5600. El 58.59375 % compara un usable informado con el teórico de 8 canales a 4800. El coste más bajo de la comparación es 9216.</p>"
      },
      {
        id: "standards",
        h2: "Normas y referencias",
        html: "<p>DDR5-5600 y DDR5-4800 nombran la tasa de transferencia. JEDEC describe el dispositivo; el ancho de canal y el número de canales los fija la CPU y la placa. CL40 es el recuento de ciclos de esta hoja, no una garantía de latencia de aplicación.</p>"
      },
      {
        id: "boundary",
        h2: "Límite de estas calculadoras",
        html: "<p>El ancho teórico no es STREAM ni el ancho usable de un NUMA concreto. 1R y 2R cambian carga eléctrica y, a veces, la tasa máxima admitida; no se traduce aquí a un GB/s que la calculadora no imprime. El coste no incluye disipación ni canales vacíos.</p>"
      }
    ],
    afterTable: "Cierre canales y tasa, después CAS en nanosegundos, y al final el coste del kit que realmente cabe en la placa.",
    faq: [
      ["¿Qué imprime el ancho de memoria al abrirse?", "DDR5-5600 de doble canal. El resultado es 89.6 GB/s."],
      ["¿Cuánto dan 8 canales a 4800 y a 5600?", "Las entradas modificadas imprimen 307.2 GB/s a 4800 y 358.4 GB/s a 5600."],
      ["¿CL40 vale lo mismo en nanosegundos a 5600 y a 4800?", "No. Al abrir, DDR5-5600 CL40 da CAS 14.285714 ns. Las entradas modificadas DDR5-4800 CL40 dan 16.666667 ns."],
      ["¿La calculadora imprime un ancho distinto para 1R y 2R?", "No. 1R frente a 2R es una nota de población. El ancho impreso depende de MT/s, bus y canales."]
    ],
    hubReturn: "Forma parte del tema <a href=\"../../topics/memory-planning/\">Planificación de servidores y memoria</a>.",
    cardTitle: "DDR5: ancho, CAS y coste",
    cardBlurb: "Dual 5600 al abrir: 89.6 GB/s. Ocho canales a 5600: 358.4 GB/s.",
    searchIntent: "ancho de banda DDR5 servidor latencia CAS coste de memoria",
    topicAnchor: "Caso DDR5 de ancho de banda, latencia y coste"
  },

  "firewall-10gbps-ipsec-nat-port-sizing-case": {
    title: "Cortafuegos 10 Gbps, IPsec, NAT y puertos | NetEngineerLab",
    description: "Al abrir, el pico de 10 Gbps pide 13 Gbps y 4.3919 Mpps. El caso de 4 Gbps pide 5.2 Gbps. NAT modificado usa 79.3651 % del pool.",
    h1: "Cortafuegos de borde: 10 Gbps, sesiones, NAT y failover WAN",
    eyebrow: "CASO DE BORDE",
    lead: "El dimensionado del cortafuegos, el pool de puertos NAT y el margen de failover WAN se leen en tres calculadoras. IPsec entra como carga de inspección, no como un túnel medido.",
    meta: ["13 Gbps requeridos", "4.3919 Mpps", "NAT 39.6825 %", "Failover 50 Mbps"],
    toolName: "Calculadora de rendimiento y sesiones de cortafuegos",
    toolLead: "Anote Gbps, Mpps, sesiones y CPS del formulario abierto. NAT y WAN tienen páginas propias.",
    toolCta: "Abrir el dimensionado del cortafuegos",
    tools: [
      { id: "firewall-throughput-sizing-calculator", label: "Rendimiento y sesiones de cortafuegos" },
      { id: "cloud-nat-port-capacity-calculator", label: "Capacidad de puertos NAT" },
      { id: "wan-failover-capacity-planner", label: "Capacidad de conmutación WAN" }
    ],
    toc: [
      ["#overview", "Números del predeterminado al abrir"],
      ["#formula", "Derivación del predeterminado al abrir"],
      ["#case", "Escenario trabajado de 4 Gbps y failover"],
      ["#results", "Tabla de resultados"],
      ["#status", "Estado de cada fila"],
      ["#standards", "Normas y referencias"],
      ["#boundary", "Límite de estas calculadoras"]
    ],
    sections: [
      {
        id: "overview",
        h2: "Números del predeterminado al abrir",
        html: "<p>El cortafuegos abre con pico 10 Gbps. El predeterminado al abrir imprime 13 Gbps requeridos, 3.3784 Mpps, 4.3919 Mpps requeridos, 650000 sesiones y 65000 CPS.</p><p>NAT abre con utilización 39.6825 % y estado aprobado.</p><p>WAN abre aprobado con holgura 50.</p>"
      },
      {
        id: "formula",
        h2: "Derivación del predeterminado al abrir",
        html: "<div class=\"guide-formula\"><strong>Caudal requerido = pico × (1 + holgura)</strong><br><strong>Mpps ≈ caudal / tamaño medio en el cable</strong><br><strong>Sesiones y CPS requeridos = demanda × (1 + holgura)</strong><br><strong>Utilización NAT = puertos asignados / pool</strong></div><p>En el cortafuegos de apertura, el pico 10 Gbps con 30 % de holgura da 13 Gbps. El tamaño medio produce 3.3784 Mpps y, con holgura, 4.3919 Mpps. Sesiones 500000 y CPS 50000, con la misma holgura, dan 650000 y 65000. En NAT de apertura, la utilización 39.6825 % queda por debajo del umbral de agotamiento. En WAN de apertura, la holgura 50 Mbps deja el failover aprobado.</p>"
      },
      {
        id: "case",
        h2: "Escenario trabajado de 4 Gbps y failover",
        html: "<p>Las entradas modificadas del caso de 4 Gbps imprimen 5.2 Gbps requeridos, 1.3514 Mpps, 1.7568 Mpps requeridos, 260000 sesiones y 26000 CPS. Un equipo que cubre 13 Gbps de apertura cubre también esta fila; el inverso no vale.</p><p>Las entradas modificadas de NAT suben la utilización a 79.3651 %, aún aprobado. El pool es 258048 y lo asignado 204800.</p><p>Las entradas modificadas de WAN ponen demanda 1000. En failover, todo el tráfico al 100 % deja holgura −200 y aviso. El respaldo ya no cubre la demanda completa.</p>"
      },
      {
        id: "results",
        h2: "Tabla de resultados",
        html: "<table><thead><tr><th>Fila</th><th>Entradas</th><th>Resultado impreso</th></tr></thead><tbody><tr><td>Predeterminado al abrir, cortafuegos</td><td>Pico 10 Gbps</td><td>13 Gbps, 3.3784 Mpps, 4.3919 Mpps req., 650000 sesiones, 65000 CPS</td></tr><tr><td>Predeterminado al abrir, NAT</td><td>Pool de apertura</td><td>Utilización 39.6825 %, aprobado</td></tr><tr><td>Predeterminado al abrir, WAN</td><td>Demanda de apertura</td><td>Aprobado, holgura 50</td></tr><tr><td>Entradas modificadas, cortafuegos</td><td>Caso 4 Gbps</td><td>5.2 Gbps, 1.3514 Mpps, 1.7568 Mpps req., 260000 sesiones, 26000 CPS</td></tr><tr><td>Entradas modificadas, NAT</td><td>Pool 258048, asignado 204800</td><td>Utilización 79.3651 %, aprobado</td></tr><tr><td>Entradas modificadas, WAN</td><td>Demanda 1000, failover al 100 %</td><td>Holgura −200, aviso</td></tr></tbody></table>"
      },
      {
        id: "status",
        h2: "Estado de cada fila",
        html: "<p>NAT de apertura y NAT al 79.3651 % aprueban. WAN de apertura aprueba con holgura 50. WAN con demanda 1000 avisa: holgura −200. El cortafuegos imprime requisitos; el estado depende de compararlos con la ficha del equipo, incluida la inspección IPsec si está activa.</p>"
      },
      {
        id: "standards",
        h2: "Normas y referencias",
        html: "<p>Los 20 bytes de sobrecarga L1 de la calculadora convierten el tamaño medio en tasa de paquetes. NAT usa el pool de puertos por IP pública. El failover compara demanda y caudal de respaldo. Ninguna de estas hojas sustituye un informe de throughput IMIX del fabricante con IPsec activo.</p>"
      },
      {
        id: "boundary",
        h2: "Límite de estas calculadoras",
        html: "<p>13 Gbps con holgura no es el caudal IPsec medido. Un NAT al 79.3651 % puede agotarse si cada instancia abre más conexiones de las previstas. Holgura −200 en failover obliga a recortar tráfico masivo o a subir el respaldo. No copie 650000 sesiones al pool de puertos.</p>"
      }
    ],
    afterTable: "Dimensione el cortafuegos con holgura, compruebe el pool NAT en el pico de conexiones y cierre el failover con la demanda real.",
    faq: [
      ["¿Qué imprime el cortafuegos al abrirse?", "Pico 10 Gbps. Requiere 13 Gbps, 3.3784 Mpps, 4.3919 Mpps requeridos, 650000 sesiones y 65000 CPS."],
      ["¿Qué pide el caso modificado de 4 Gbps?", "5.2 Gbps, 1.3514 Mpps, 1.7568 Mpps requeridos, 260000 sesiones y 26000 CPS."],
      ["¿El NAT modificado sigue aprobado al 79.3651 %?", "Sí. El pool es 258048 y lo asignado 204800. La utilización 79.3651 % queda aprobada."],
      ["¿Qué ocurre si la demanda WAN pasa a 1000?", "En failover al 100 % la holgura es −200 y el estado es aviso."]
    ],
    hubReturn: "Forma parte del tema <a href=\"../../topics/edge-firewall-nat-wan-failover/\">Dimensionado de firewall de borde, puertos NAT en la nube y capacidad de failover WAN</a>.",
    cardTitle: "Cortafuegos 10 Gbps, NAT y WAN",
    cardBlurb: "Al abrir pide 13 Gbps y 4.3919 Mpps. Failover con demanda 1000 deja holgura −200.",
    searchIntent: "dimensionado cortafuegos 10 Gbps IPsec NAT puertos failover WAN",
    topicAnchor: "Caso de cortafuegos 10 Gbps, NAT y failover WAN"
  },

  "office-vlan-slash24-dhcp-scope-capacity-case": {
    title: "VLAN /24 de oficina y capacidad DHCP | NetEngineerLab",
    description: "VLAN al abrir: 335 hosts, 2×/24, 65.9 %. DHCP al abrir: pool 244, 73.7705 %. El VLSM /22 deja servidores y gestión sin espacio.",
    h1: "Oficina: subred /24, VLAN, VLSM y ámbito DHCP",
    eyebrow: "CASO DE SUBRED",
    lead: "La calculadora de subred, el planificador VLAN y el ámbito DHCP responden recuentos distintos. Un /24 de oficina no sustituye el plan VLSM ni el pool.",
    meta: ["192.168.10.130/24", "335 hosts, 2×/24", "Pool DHCP 244", "VLSM /22 y /21"],
    toolName: "Calculadora de subredes IP",
    toolLead: "La subred abre en 192.168.10.130/24 y el VLSM en 10.10.0.0/20. VLAN y DHCP se abren en sus propias páginas.",
    toolCta: "Abrir la calculadora de subred",
    tools: [
      { id: "subnet-calculator", label: "Calculadora de subredes IP" },
      { id: "vlan-ip-capacity-planner", label: "Capacidad VLAN y subredes IP" },
      { id: "dhcp-scope-capacity-calculator", label: "Capacidad de ámbito DHCP" }
    ],
    toc: [
      ["#overview", "Números del predeterminado al abrir"],
      ["#formula", "Derivación del predeterminado al abrir"],
      ["#case", "Escenario trabajado de oficina"],
      ["#results", "Tabla de resultados"],
      ["#status", "Estado de cada fila"],
      ["#standards", "Normas y referencias"],
      ["#boundary", "Límite de estas calculadoras"]
    ],
    sections: [
      {
        id: "overview",
        h2: "Números del predeterminado al abrir",
        html: "<p>La calculadora de subred abre en 192.168.10.130/24. El VLSM abre en 10.10.0.0/20. Esos son los prefijos del predeterminado al abrir; no son el plan de la oficina de este caso.</p><p>VLAN abre con 335 hosts, 2×/24, utilización 65.9 % y estado aprobado.</p><p>DHCP abre con pool 244, utilización 73.7705 % y estado aprobado.</p>"
      },
      {
        id: "formula",
        h2: "Derivación del predeterminado al abrir",
        html: "<div class=\"guide-formula\"><strong>Hosts útiles de un prefijo = 2^(32 − prefijo) − 2</strong><br><strong>Hosts VLAN planificados = usuarios × (1 + extras) + infraestructura, más crecimiento</strong><br><strong>Pool DHCP = hosts útiles − reservas</strong><br><strong>Utilización = clientes pico / pool</strong></div><p>Un /24 tiene 254 hosts útiles. VLAN de apertura llega a 335 hosts y necesita 2×/24, con 65.9 %. DHCP de apertura reserva direcciones sobre el /24 y deja pool 244; 180 clientes pico sobre 244 dan 73.7705 %.</p>"
      },
      {
        id: "case",
        h2: "Escenario trabajado de oficina",
        html: "<p>Las entradas modificadas de VLSM usan 10.20.0.0/22 con usuarios 500, wifi 250, voip 200, servidores 60 y gestión 30. El resultado asigna usuarios /23, wifi /24 y voip /24. Servidores y gestión quedan en insufficient_space y el restante es 0.</p><p>Las entradas modificadas que pasan el bloque a /21 sí caben: servidores /26 y gestión /27, usadas 1120, restantes 928, utilización 54.69 %.</p><p>Las entradas modificadas de VLAN con 500 usuarios, 0.2 por usuario, infraestructura 40, crecimiento 15 % y máximo 200 hosts por VLAN imprimen 736 hosts, 4×/24 y 72.4 %, aprobado.</p><p>Las entradas modificadas de DHCP a /23 imprimen utilización 85.7143 % y aviso. El ámbito VoIP con lease 24 h imprime 73.1707 % y aprobado.</p>"
      },
      {
        id: "results",
        h2: "Tabla de resultados",
        html: "<table><thead><tr><th>Fila</th><th>Entradas</th><th>Resultado impreso</th></tr></thead><tbody><tr><td>Predeterminado al abrir, subred</td><td>192.168.10.130/24</td><td>Prefijo de apertura /24</td></tr><tr><td>Predeterminado al abrir, VLSM</td><td>10.10.0.0/20</td><td>Bloque de apertura /20</td></tr><tr><td>Predeterminado al abrir, VLAN</td><td>Formulario de apertura</td><td>335 hosts, 2×/24, 65.9 %, aprobado</td></tr><tr><td>Predeterminado al abrir, DHCP</td><td>Ámbito de apertura</td><td>Pool 244, 73.7705 %, aprobado</td></tr><tr><td>Entradas modificadas, VLSM /22</td><td>10.20.0.0/22, 500/250/200/60/30</td><td>Usuarios /23, wifi /24, voip /24; servidores y gestión insufficient_space; restante 0</td></tr><tr><td>Entradas modificadas, VLSM /21</td><td>Mismos recuentos sobre /21</td><td>Servidores /26, gestión /27; usadas 1120, restantes 928, 54.69 %</td></tr><tr><td>Entradas modificadas, VLAN</td><td>500 usuarios, 0.2, infra 40, 15 %, máx. 200</td><td>736 hosts, 4×/24, 72.4 %, aprobado</td></tr><tr><td>Entradas modificadas, DHCP /23</td><td>Prefijo /23</td><td>Utilización 85.7143 %, aviso</td></tr><tr><td>Entradas modificadas, DHCP VoIP</td><td>Lease 24 h</td><td>Utilización 73.1707 %, aprobado</td></tr></tbody></table>"
      },
      {
        id: "status",
        h2: "Estado de cada fila",
        html: "<p>VLAN y DHCP de apertura aprueban. El VLSM /22 no cierra servidores ni gestión. El /21 sí cierra las cinco VLAN. VLAN modificada a 736 hosts aprueba. DHCP /23 avisa al 85.7143 %. VoIP a 24 h aprueba al 73.1707 %.</p>"
      },
      {
        id: "standards",
        h2: "Normas y referencias",
        html: "<p>RFC 4632 describe el prefijo CIDR. El /24 de oficina es una convención de tamaño, no un requisito. DHCP y VLAN usan recuentos de hosts útiles; las reservas y el crecimiento se escriben en cada formulario.</p>"
      },
      {
        id: "boundary",
        h2: "Límite de estas calculadoras",
        html: "<p>Un /24 con 254 hosts no dice cuántas VLAN hacen falta. El VLSM no dimensiona el pool DHCP. Un aviso DHCP no es una ACL. No copie 10.10.0.0/20 de apertura al plan 10.20.0.0 de la oficina.</p>"
      }
    ],
    afterTable: "Cierre el prefijo de cada VLAN, compruebe que el bloque padre cabe y deje el pool DHCP por debajo del umbral.",
    faq: [
      ["¿En qué dirección abre la calculadora de subred?", "Abre en 192.168.10.130/24. El VLSM abre en 10.10.0.0/20."],
      ["¿Qué imprime VLAN y DHCP al abrirse?", "VLAN: 335 hosts, 2×/24, 65.9 %, aprobado. DHCP: pool 244, utilización 73.7705 %, aprobado."],
      ["¿Cabe el plan de oficina en 10.20.0.0/22?", "No del todo. Usuarios /23, wifi /24 y voip /24 caben; servidores y gestión quedan insufficient_space y el restante es 0."],
      ["¿Qué cambia al pasar el mismo plan a /21?", "Caben servidores /26 y gestión /27. Usadas 1120, restantes 928, utilización 54.69 %."]
    ],
    hubReturn: "Forma parte del tema <a href=\"../../topics/ip-subnet-planning/\">Planificación de IP y subredes</a>.",
    cardTitle: "VLAN /24, VLSM y DHCP",
    cardBlurb: "VLAN al abrir: 335 hosts en 2×/24. El VLSM /22 deja servidores sin espacio.",
    searchIntent: "capacidad VLAN /24 oficina VLSM ámbito DHCP pool",
    topicAnchor: "Caso de VLAN /24 de oficina y capacidad DHCP"
  },

  "poe-plus-24-ap-camera-switch-budget-case": {
    title: "PoE+ de 24 AP y cámaras en el switch | NetEngineerLab",
    description: "El preajuste de cámaras al abrir pide 138.13 W, 86.33 %, aviso. 24 AP de 18 W en 740 W piden 576 W y aprueban. 36×16 W en 740 W fallan.",
    h1: "Presupuesto PoE+: 24 puntos de acceso, cámaras y vatios del switch",
    eyebrow: "CASO POE",
    lead: "Los vatios del switch y el almacenamiento de cámaras son comprobaciones distintas. La tensión en el extremo es otra calculadora, con su propio predeterminado.",
    meta: ["IEEE 802.3at", "24 AP a 18 W", "740 W y 1000 W", "12 cámaras 4 MP"],
    toolName: "Calculadora de presupuesto de energía PoE",
    toolLead: "El preajuste de cámaras abre con aviso de utilización. Después cambie a 24 AP o a 36 cargas de 16 W.",
    toolCta: "Abrir el presupuesto PoE",
    tools: [
      { id: "poe-power-budget-calculator", label: "Presupuesto de energía PoE" },
      { id: "ip-camera-network-planner", label: "Caudal y almacenamiento de cámaras IP" }
    ],
    toc: [
      ["#overview", "Números del predeterminado al abrir"],
      ["#formula", "Derivación del predeterminado al abrir"],
      ["#case", "Escenario trabajado de AP y cámaras"],
      ["#results", "Tabla de resultados"],
      ["#status", "Estado de cada fila"],
      ["#standards", "Normas y referencias"],
      ["#boundary", "Límite de estas calculadoras"]
    ],
    sections: [
      {
        id: "overview",
        h2: "Números del predeterminado al abrir",
        html: "<p>El presupuesto PoE abre en el preajuste de cámaras. El predeterminado al abrir pide 138.13 W, utilización 86.33 % y aviso.</p><p>El planificador de cámaras abre sin RAID. El predeterminado al abrir imprime 0.72 Mbps por cámara, 933.12 GB diarios, 27.9936 TB y 4 bahías.</p><p>La calculadora de caída de tensión, en su propio predeterminado de 90 m, 24 AWG, 2 pares, 12 W y 48 V, devuelve 45.64 V. Esa lectura no forma parte del presupuesto de vatios.</p>"
      },
      {
        id: "formula",
        h2: "Derivación del predeterminado al abrir",
        html: "<div class=\"guide-formula\"><strong>Vatios de fuente = vatios del PD / (1 − pérdida de cable)</strong><br><strong>Presupuesto requerido = vatios de fuente × cantidad × (1 + holgura)</strong><br><strong>Utilización = presupuesto requerido / presupuesto del switch</strong></div><p>En el preajuste de cámaras al abrir, la pérdida del 10 % y la holgura del 20 % elevan la carga hasta 138.13 W. Sobre el presupuesto de ese preajuste, la utilización es 86.33 %, por encima del umbral de aviso. El planificador de cámaras convierte resolución, códec y días en 0.72 Mbps, 933.12 GB/día y 27.9936 TB, y cuenta 4 bahías sin RAID.</p>"
      },
      {
        id: "case",
        h2: "Escenario trabajado de AP y cámaras",
        html: "<p>Las entradas modificadas de 24 AP a 18 W sobre 740 W piden 576 W, dejan 164 W restantes, utilización 77.84 % y máximo 30, estado aprobado. IEEE 802.3at cubre esos 18 W por PD.</p><p>Las entradas modificadas de 36 cargas a 16 W sobre 740 W piden 768 W y fallan. Las mismas 36 cargas sobre 1000 W imprimen utilización 76.8 % y aprueban.</p><p>Las entradas modificadas de 12 cámaras 4 MP con RAID 6 imprimen 1.44 Mbps por cámara, 223.9488 GB diarios, 6.718 TB y 16 TB útiles de array.</p>"
      },
      {
        id: "results",
        h2: "Tabla de resultados",
        html: "<table><thead><tr><th>Fila</th><th>Entradas</th><th>Resultado impreso</th></tr></thead><tbody><tr><td>Predeterminado al abrir, PoE</td><td>Preajuste de cámaras</td><td>138.13 W, 86.33 %, aviso</td></tr><tr><td>Predeterminado al abrir, cámaras</td><td>RAID ninguno</td><td>0.72 Mbps, 933.12 GB/día, 27.9936 TB, 4 bahías</td></tr><tr><td>Predeterminado al abrir, tensión</td><td>90 m, 24 AWG, 2 pares, 12 W, 48 V</td><td>45.64 V</td></tr><tr><td>Entradas modificadas, 24 AP</td><td>18 W, switch 740 W</td><td>576 W, resto 164 W, 77.84 %, máx. 30, aprobado</td></tr><tr><td>Entradas modificadas, 36 × 16 W</td><td>Switch 740 W</td><td>768 W requeridos, fallo</td></tr><tr><td>Entradas modificadas, 36 × 16 W</td><td>Switch 1000 W</td><td>Utilización 76.8 %, aprobado</td></tr><tr><td>Entradas modificadas, 12 × 4 MP</td><td>RAID 6</td><td>1.44 Mbps, 223.9488 GB/día, 6.718 TB, array 16 TB</td></tr></tbody></table>"
      },
      {
        id: "status",
        h2: "Estado de cada fila",
        html: "<p>El preajuste de cámaras avisa al 86.33 % aunque el presupuesto aún cubre 138.13 W. 24 AP en 740 W aprueban. 36 × 16 W en 740 W fallan; en 1000 W aprueban. La tensión 45.64 V es un aprobado de otra página, no de vatios.</p>"
      },
      {
        id: "standards",
        h2: "Normas y referencias",
        html: "<p>IEEE 802.3at (PoE+) entrega hasta 30 W en el PSE y 25.5 W en el PD. Los 18 W de los AP y los 16 W de las cargas de este caso caben en esa clase. 802.3af no cubre un PD de 18 W. El presupuesto del switch se lee en la ficha, no en el nombre comercial PoE+.</p>"
      },
      {
        id: "boundary",
        h2: "Límite de estas calculadoras",
        html: "<p>Un aprobado de vatios no garantiza 45.64 V en un tendido distinto, ni el bitrate de 1.44 Mbps. 4 bahías sin RAID no son las 16 TB útiles de RAID 6. No sume el aviso de 86.33 % al caso de 24 AP.</p>"
      }
    ],
    afterTable: "Cierre vatios y puertos, después bitrate y bahías, y deje la tensión del cable en su propia calculadora.",
    faq: [
      ["¿Qué imprime el presupuesto PoE al abrirse?", "El preajuste de cámaras pide 138.13 W, utilización 86.33 % y aviso."],
      ["¿Caben 24 AP de 18 W en 740 W?", "Sí. Las entradas modificadas piden 576 W, dejan 164 W, utilización 77.84 % y máximo 30, con estado aprobado."],
      ["¿36 cargas de 16 W caben en 740 W?", "No. Piden 768 W y fallan. Sobre 1000 W la utilización es 76.8 % y aprueban."],
      ["¿Qué imprime el planificador de cámaras al abrirse?", "RAID ninguno: 0.72 Mbps, 933.12 GB diarios, 27.9936 TB y 4 bahías."]
    ],
    hubReturn: "Forma parte del tema <a href=\"../../topics/ip-camera-network-bandwidth-poe/\">Ancho de banda de cámaras y presupuesto PoE del switch</a>.",
    cardTitle: "PoE+ de 24 AP y cámaras",
    cardBlurb: "24 AP en 740 W piden 576 W. 36 × 16 W en 740 W fallan; en 1000 W aprueban.",
    searchIntent: "presupuesto PoE+ 24 AP cámaras vatios del switch",
    topicAnchor: "Caso PoE+ de 24 AP y presupuesto de cámaras"
  },

  "microwave-15km-18ghz-rain-fade-fresnel-case": {
    title: "Microondas 15 km a 18 GHz: lluvia y Fresnel | NetEngineerLab",
    description: "Fresnel al abrir: FSPL 126.42 dB y holgura 18.53 m. A 18 GHz y 15 km, FSPL 141.07 dB. Lluvia con margen 32 dB: 99.9936 %; con 22 dB falla.",
    h1: "Vano de 15 km a 18 GHz: Fresnel, FSPL y desvanecimiento por lluvia",
    eyebrow: "CASO MICROONDAS",
    lead: "La holgura de Fresnel y la disponibilidad por lluvia son dos lecturas. Un vano despejado puede fallar el objetivo de minutos al año si el margen de lluvia es corto.",
    meta: ["FSPL 141.07 dB", "F1 7.91 m", "A0.01 27.16 dB", "99.9936 %"],
    toolName: "Calculadora de zona de Fresnel y FSPL",
    toolLead: "Lea FSPL y holgura con el formulario abierto. La lluvia y la disponibilidad se calculan en la otra página.",
    toolCta: "Abrir Fresnel y FSPL",
    tools: [
      { id: "rf-fresnel-zone-fspl-calculator", label: "Zona de Fresnel y FSPL" },
      { id: "microwave-rain-fade-availability-calculator", label: "Lluvia y disponibilidad de microondas" }
    ],
    toc: [
      ["#overview", "Números del predeterminado al abrir"],
      ["#formula", "Derivación del predeterminado al abrir"],
      ["#case", "Escenario trabajado de 15 km"],
      ["#results", "Tabla de resultados"],
      ["#status", "Estado de cada fila"],
      ["#standards", "Normas y referencias"],
      ["#boundary", "Límite de estas calculadoras"]
    ],
    sections: [
      {
        id: "overview",
        h2: "Números del predeterminado al abrir",
        html: "<p>Fresnel, en el predeterminado al abrir, imprime FSPL 126.42 dB, holgura 18.53 m y estado aprobado.</p><p>Lluvia, en el predeterminado al abrir, imprime A0.01 12.88 dB, disponibilidad 99.999 % y estado aprobado.</p>"
      },
      {
        id: "formula",
        h2: "Derivación del predeterminado al abrir",
        html: "<div class=\"guide-formula\"><strong>FSPL (dB) = 92.45 + 20 log10(km) + 20 log10(GHz)</strong><br><strong>Radio F1 en el punto = función de frecuencia, distancias y vano</strong><br><strong>Holgura neta = altura de LOS − obstáculo − abultamiento</strong><br><strong>A0.01 = atenuación específica × trayecto efectivo</strong></div><p>En Fresnel de apertura, 5 GHz y 10 km producen FSPL 126.42 dB. La holgura neta 18.53 m supera el 60 % de F1 y la fila aprueba. En lluvia de apertura, el vano más corto deja A0.01 en 12.88 dB y disponibilidad 99.999 %.</p>"
      },
      {
        id: "case",
        h2: "Escenario trabajado de 15 km",
        html: "<p>Las entradas modificadas de 18 GHz y 15 km imprimen FSPL 141.07 dB, F1 7.91 m, abultamiento 3.31 m y holgura 24.69 m, estado aprobado. El vano de este caso queda despejado en Fresnel.</p><p>Las entradas modificadas de lluvia a 15 km con margen 32 dB imprimen A0.01 27.16 dB, disponibilidad 99.9936 % y 33.4 min, estado aprobado frente al objetivo de la hoja.</p><p>Si el margen baja a 22 dB, las entradas modificadas dejan disponibilidad 99.9828 % y fallo. El mismo A0.01 no basta cuando el margen de desvanecimiento es 22 dB.</p>"
      },
      {
        id: "results",
        h2: "Tabla de resultados",
        html: "<table><thead><tr><th>Fila</th><th>Entradas</th><th>Resultado impreso</th></tr></thead><tbody><tr><td>Predeterminado al abrir, Fresnel</td><td>Formulario de apertura</td><td>FSPL 126.42 dB, holgura 18.53 m, aprobado</td></tr><tr><td>Predeterminado al abrir, lluvia</td><td>Formulario de apertura</td><td>A0.01 12.88 dB, 99.999 %, aprobado</td></tr><tr><td>Entradas modificadas, Fresnel</td><td>18 GHz, 15 km</td><td>FSPL 141.07 dB, F1 7.91 m, abultamiento 3.31 m, holgura 24.69 m, aprobado</td></tr><tr><td>Entradas modificadas, lluvia</td><td>15 km, margen 32 dB</td><td>A0.01 27.16 dB, 99.9936 %, 33.4 min, aprobado</td></tr><tr><td>Entradas modificadas, lluvia</td><td>Margen 22 dB</td><td>Disponibilidad 99.9828 %, fallo</td></tr></tbody></table>"
      },
      {
        id: "status",
        h2: "Estado de cada fila",
        html: "<p>Fresnel de apertura y el vano de 15 km a 18 GHz aprueban. Lluvia de apertura y el margen 32 dB a 15 km aprueban. El margen 22 dB falla el objetivo de disponibilidad aunque Fresnel siga aprobado.</p>"
      },
      {
        id: "standards",
        h2: "Normas y referencias",
        html: "<p>ITU-R P.525 describe la pérdida en espacio libre. ITU-R P.530 trata vanos con desvanecimiento, incluida la lluvia. ITU-R P.838 da la atenuación específica por lluvia. Los 141.07 dB y 27.16 dB son las salidas de estas calculadoras con las entradas del caso.</p>"
      },
      {
        id: "boundary",
        h2: "Límite de estas calculadoras",
        html: "<p>Una holgura de 24.69 m no incluye multitrayecto, desvanecimiento plano ni interferencia. 33.4 min al año dependen de la tasa de lluvia y de la polarización escritas. No use el 99.999 % de apertura para aceptar el vano de 15 km.</p>"
      }
    ],
    afterTable: "Cierre primero Fresnel y FSPL; después compare A0.01 con el margen de lluvia y el objetivo de disponibilidad.",
    faq: [
      ["¿Qué imprime Fresnel al abrirse?", "FSPL 126.42 dB, holgura 18.53 m y estado aprobado."],
      ["¿Qué cambia a 18 GHz y 15 km?", "Las entradas modificadas imprimen FSPL 141.07 dB, F1 7.91 m, abultamiento 3.31 m y holgura 24.69 m, aprobado."],
      ["¿El vano de 15 km cumple lluvia con margen 32 dB?", "Sí en esta hoja. A0.01 27.16 dB, disponibilidad 99.9936 %, 33.4 min, aprobado."],
      ["¿Qué ocurre si el margen de lluvia es 22 dB?", "Las entradas modificadas dejan disponibilidad 99.9828 % y fallo."]
    ],
    hubReturn: "Forma parte del tema <a href=\"../../topics/microwave-point-to-point-links/\">Microondas y backhaul inalámbrico punto a punto</a>.",
    cardTitle: "Microondas 15 km a 18 GHz",
    cardBlurb: "Fresnel a 15 km aprueba. Lluvia con margen 32 dB aprueba; con 22 dB falla.",
    searchIntent: "microondas 15 km 18 GHz lluvia Fresnel disponibilidad",
    topicAnchor: "Caso de microondas 15 km a 18 GHz con lluvia y Fresnel"
  },

  "siem-500-devices-syslog-netflow-storage-case": {
    title: "SIEM de 500 equipos: syslog y NetFlow | NetEngineerLab",
    description: "Syslog al abrir: 1000 EPS, 1.6 Mbps, 0.7776 TB. Con 500 equipos: 4000 EPS, 7.04 Mbps, 3.4214 TB. NetFlow del caso: 12.8 Mbps y 6.2208 TB.",
    h1: "SIEM de 500 equipos: syslog, NetFlow y sondeo SNMP",
    eyebrow: "CASO SIEM",
    lead: "Syslog, NetFlow y SNMP llenan disco y enlace por caminos distintos. El sondeo de apertura ya es el caso de 500 equipos; syslog y NetFlow cambian de volumen al pasar a esa escala.",
    meta: ["4000 EPS", "7.04 Mbps syslog", "12.8 Mbps NetFlow", "500 equipos SNMP"],
    toolName: "Calculadora de EPS syslog y retención de registros",
    toolLead: "Lea EPS, Mbps y TB de syslog al abrir. NetFlow y SNMP tienen calculadoras propias.",
    toolCta: "Abrir syslog EPS",
    tools: [
      { id: "syslog-eps-storage-calculator", label: "EPS syslog y retención" },
      { id: "netflow-ipfix-storage-calculator", label: "Almacenamiento NetFlow e IPFIX" },
      { id: "snmp-polling-capacity-calculator", label: "Capacidad de sondeo SNMP" }
    ],
    toc: [
      ["#overview", "Números del predeterminado al abrir"],
      ["#formula", "Derivación del predeterminado al abrir"],
      ["#case", "Escenario trabajado de 500 equipos"],
      ["#results", "Tabla de resultados"],
      ["#status", "Estado de cada fila"],
      ["#standards", "Normas y referencias"],
      ["#boundary", "Límite de estas calculadoras"]
    ],
    sections: [
      {
        id: "overview",
        h2: "Números del predeterminado al abrir",
        html: "<p>Syslog abre con 1000 EPS, 1.6 Mbps y 0.7776 TB de retención. Ese es el predeterminado al abrir.</p><p>NetFlow abre con 3.84 Mbps y 0.62208 TB.</p><p>SNMP abre ya en el caso de 500 equipos: 96000 OID, 1600 OID/s, 2285.7143 OID/s requeridos, 1.024 Mbps y 11.0592 GB/día.</p>"
      },
      {
        id: "formula",
        h2: "Derivación del predeterminado al abrir",
        html: "<div class=\"guide-formula\"><strong>EPS total = equipos × EPS por equipo</strong><br><strong>Mbps de ingesta = EPS × bytes × 8 / 1e6</strong><br><strong>TB de retención = volumen diario comprimido × días</strong><br><strong>OID/s medios = OID totales / intervalo</strong></div><p>En syslog de apertura, 1000 EPS a 200 bytes dan 1.6 Mbps. Con compresión 2 y 90 días, la retención es 0.7776 TB. En NetFlow de apertura, 10000 flujos/s a 48 bytes dan 3.84 Mbps y 0.62208 TB en 30 días. En SNMP de apertura, 500 × 24 × 8 = 96000 OID; en 60 s son 1600 OID/s. Para cerrar el ciclo al 70 % hacen falta 2285.7143 OID/s. El volumen es 1.024 Mbps y 11.0592 GB/día.</p>"
      },
      {
        id: "case",
        h2: "Escenario trabajado de 500 equipos",
        html: "<p>Las entradas modificadas de syslog para 500 equipos imprimen 4000 EPS, 7.04 Mbps y 3.4214 TB. El SIEM debe absorber esa ingesta y guardar esa retención, además del resto de fuentes.</p><p>Las entradas modificadas de NetFlow imprimen 12.8 Mbps y 6.2208 TB. Ese disco es mayor que el de syslog del mismo parque.</p><p>SNMP no cambia en este caso: el predeterminado al abrir ya es 500 equipos, con 96000 OID, 1600 OID/s, 2285.7143 requeridos, 1.024 Mbps y 11.0592 GB/día.</p>"
      },
      {
        id: "results",
        h2: "Tabla de resultados",
        html: "<table><thead><tr><th>Fila</th><th>Entradas</th><th>Resultado impreso</th></tr></thead><tbody><tr><td>Predeterminado al abrir, syslog</td><td>1000 EPS</td><td>1.6 Mbps, 0.7776 TB</td></tr><tr><td>Predeterminado al abrir, NetFlow</td><td>Formulario de apertura</td><td>3.84 Mbps, 0.62208 TB</td></tr><tr><td>Predeterminado al abrir, SNMP</td><td>500 equipos</td><td>96000 OID, 1600 OID/s, 2285.7143 req., 1.024 Mbps, 11.0592 GB/día</td></tr><tr><td>Entradas modificadas, syslog</td><td>500 equipos, 4000 EPS</td><td>7.04 Mbps, 3.4214 TB</td></tr><tr><td>Entradas modificadas, NetFlow</td><td>Caso de 500 equipos</td><td>12.8 Mbps, 6.2208 TB</td></tr></tbody></table>"
      },
      {
        id: "status",
        h2: "Estado de cada fila",
        html: "<p>Estas calculadoras imprimen volumen y tasa, no un aprobado de SIEM. El caso de 500 equipos sube syslog a 7.04 Mbps y 3.4214 TB, y NetFlow a 12.8 Mbps y 6.2208 TB. SNMP permanece en 1.024 Mbps y 11.0592 GB/día. El disco útil debe cubrir la suma de retenciones, no una sola fila.</p>"
      },
      {
        id: "standards",
        h2: "Normas y referencias",
        html: "<p>Syslog se describe en RFC 5424. NetFlow e IPFIX, en RFC 7011 y documentos de exportación de flujos. SNMP, en RFC 3411 y siguientes. Los EPS, bytes por mensaje y días de retención de esta hoja son entradas de planificación, no un perfil obligatorio de esas RFC.</p>"
      },
      {
        id: "boundary",
        h2: "Límite de estas calculadoras",
        html: "<p>La compresión 2 es un factor de apertura, no una medida del SIEM. Indexación, réplicas y búsqueda en caliente piden más disco que la retención bruta. 4000 EPS no incluyen picos de autenticación. No sume 0.7776 TB de apertura al caso de 500 equipos.</p>"
      }
    ],
    afterTable: "Sume syslog, NetFlow y SNMP del mismo parque, y dimensione disco e ingesta con la retención real.",
    faq: [
      ["¿Qué imprime syslog al abrirse?", "1000 EPS, 1.6 Mbps y 0.7776 TB de retención."],
      ["¿Qué imprime syslog con 500 equipos?", "Las entradas modificadas dan 4000 EPS, 7.04 Mbps y 3.4214 TB."],
      ["¿Cuánto ocupan NetFlow de apertura y del caso?", "Al abrir: 3.84 Mbps y 0.62208 TB. Entradas modificadas: 12.8 Mbps y 6.2208 TB."],
      ["¿SNMP de apertura es ya el caso de 500 equipos?", "Sí. 96000 OID, 1600 OID/s, 2285.7143 OID/s requeridos, 1.024 Mbps y 11.0592 GB/día."]
    ],
    hubReturn: "Forma parte del tema <a href=\"../../topics/storage-iops-raid-performance/\">Penalización de escritura RAID, IOPS de almacenamiento y retención de logs/NetFlow</a>.",
    cardTitle: "SIEM 500 equipos: syslog y NetFlow",
    cardBlurb: "500 equipos: syslog 3.4214 TB y NetFlow 6.2208 TB. SNMP ya abre en 500 equipos.",
    searchIntent: "almacenamiento SIEM 500 equipos syslog EPS NetFlow SNMP",
    topicAnchor: "Caso SIEM de 500 equipos con syslog, NetFlow y SNMP"
  }
};

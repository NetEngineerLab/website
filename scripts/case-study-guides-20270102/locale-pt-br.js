"use strict";

module.exports = {
  "gpon-1x32-splitter-20km-optical-budget-case": {
    title: "Orçamento óptico GPON 1:32 em 20 km | NetEngineerLab",
    description: "Padrão C+ em 10 km: perda física 25,8 dB, sobra 3,2 dB e Rx −22,8 dBm. O caso 20 km com splitter 1:32 fica saudável, com sobra 3,4 dB.",
    h1: "Orçamento óptico GPON com splitter 1:32 em 20 km",
    eyebrow: "ÓPTICA PON",
    lead: "A calculadora de orçamento óptico abre no padrão C+ de 10 km, com cascata 1:8 + 1:8. Esse padrão imprime perda física 25,8 dB, perda de projeto 28,8 dB, sobra 3,2 dB, Rx −22,8 dBm e estado saudável. O caso de 20 km com um splitter 1:32 é uma entrada alterada.",
    meta: ["Padrão C+ 10 km", "Sobra 3,2 dB", "Rx −22,8 dBm", "Caso 20 km 1:32"],
    toolName: "Calculadora de orçamento óptico GPON",
    toolLead: "O padrão aberto é C+, 10 km, 0,30 dB/km, 6 emendas, 4 conectores e dois splitters 1:8 de 10,5 dB. Troque distância e split só depois de anotar essa linha.",
    toolCta: "Abrir a calculadora de orçamento óptico",
    tools: [
      { id: "optical-power-budget", label: "Calculadora de orçamento óptico GPON" },
      { id: "pon-splitter-loss", label: "Calculadora de perda do splitter PON" },
      { id: "onu-rx-power", label: "Calculadora de potência Rx da ONU" }
    ],
    toc: [
      ["#overview", "Números do padrão aberto"],
      ["#formula", "Fórmula do padrão aberto"],
      ["#case", "Cenário de 20 km com splitter 1:32"],
      ["#results", "Tabela de resultados"],
      ["#status", "Estado, aviso e risco"],
      ["#standards", "Normas e limiares"],
      ["#boundary", "Limite e comparação"]
    ],
    sections: [
      {
        id: "overview",
        h2: "Números do padrão aberto",
        html: `<p>O padrão aberto da calculadora de orçamento óptico é GPON C+, 10 km, atenuação 0,30 dB/km, 6 emendas de 0,1 dB, 4 conectores de 0,3 dB e cascata 1:8 + 1:8 de 10,5 dB cada. Tx mínima +3 dBm, sensibilidade −30 dBm, penalidade 1 dB e margem de engenharia 3 dB.</p>
<p>Essa linha imprime fibra 3,0 dB, emendas 0,6 dB, conectores 1,2 dB e split 21 dB. A perda física fica em 25,8 dB, a perda de projeto em 28,8 dB, a sobra em 3,2 dB e o Rx estimado em −22,8 dBm. O estado é saudável.</p>
<p>A calculadora de potência Rx da ONU, no padrão medido de −18 dBm, imprime margem 9 dB e estado saudável. Esses números são o padrão aberto, não o caso de 20 km.</p>`
      },
      {
        id: "formula",
        h2: "Fórmula do padrão aberto",
        html: `<p>A perda física soma fibra, emendas, conectores e splitters. A perda de projeto soma a margem de engenharia. A sobra compara o orçamento de classe C+ com essa perda de projeto. O Rx estimado usa só a perda física.</p>
<div class="guide-formula"><p>Fibra = 10 km × 0,30 dB/km = 3,0 dB</p></div>
<div class="guide-formula"><p>Emendas = 6 × 0,1 = 0,6 dB; conectores = 4 × 0,3 = 1,2 dB; split = 10,5 + 10,5 = 21 dB</p></div>
<div class="guide-formula"><p>Perda física = 3,0 + 0,6 + 1,2 + 21 = 25,8 dB</p></div>
<div class="guide-formula"><p>Perda de projeto = 25,8 + 3 = 28,8 dB</p></div>
<div class="guide-formula"><p>Orçamento C+ = +3 − (−30) − 1 = 32 dB; sobra = 32 − 28,8 = 3,2 dB</p></div>
<div class="guide-formula"><p>Rx estimado = +3 − 25,8 = −22,8 dBm</p></div>
<p>A G.984 trata a classe C+ com 32 dB. A calculadora marca saudável quando a sobra fica em pelo menos 3 dB.</p>`
      },
      {
        id: "case",
        h2: "Cenário de 20 km com splitter 1:32",
        html: `<p>O cenário trabalhado altera a distância para 20 km, as emendas para 8, os conectores para 6 e o split para um único 1:32 de 17 dB. Essa é uma entrada alterada, não o padrão aberto.</p>
<div class="guide-formula"><p>Fibra = 20 × 0,30 = 6,0 dB; emendas = 0,8 dB; conectores = 1,8 dB; split = 17 dB</p></div>
<div class="guide-formula"><p>Perda física = 6,0 + 0,8 + 1,8 + 17 = 25,6 dB; projeto = 28,6 dB; sobra = 3,4 dB; Rx = −22,6 dBm</p></div>
<p>O estado continua saudável. A cascata 1:4 + 1:8 na calculadora de orçamento usa 7,0 + 10,5 dB: perda física 26,1 dB, sobra 2,9 dB e aviso. Na calculadora de perda do splitter, o 1:4 vale 7,2 dB; a cascata alterada imprime perda física 26,3 dB, sobra 2,7 dB e aviso.</p>
<p>Com classe B+ no mesmo caminho de 20 km e 1:32, a sobra cai para 0,4 dB e o estado vira aviso. Na ONU, o modelo alterado com medida −24,6 dBm espera −22,6 dBm, aponta 2 dB extras e margem 3,4 dB, ainda saudável.</p>`
      },
      {
        id: "results",
        h2: "Tabela de resultados",
        html: `<table><thead><tr><th>Linha</th><th>Entrada</th><th>Resultado impresso</th></tr></thead><tbody>
<tr><td>Orçamento óptico, padrão aberto</td><td>C+, 10 km, 1:8 + 1:8</td><td>Física 25,8 dB; projeto 28,8 dB; sobra 3,2 dB; Rx −22,8 dBm; saudável</td></tr>
<tr><td>Orçamento óptico, entrada alterada</td><td>C+, 20 km, 1:32</td><td>Fibra 6,0; emenda 0,8; conector 1,8; split 17; física 25,6; projeto 28,6; sobra 3,4; Rx −22,6; saudável</td></tr>
<tr><td>Cascata no orçamento, alterada</td><td>1:4 = 7,0 + 10,5</td><td>Física 26,1 dB; sobra 2,9 dB; aviso</td></tr>
<tr><td>Cascata no splitter, alterada</td><td>1:4 = 7,2 dB</td><td>Física 26,3 dB; sobra 2,7 dB; aviso</td></tr>
<tr><td>Classe B+, alterada</td><td>20 km, 1:32</td><td>Sobra 0,4 dB; aviso</td></tr>
<tr><td>ONU, padrão aberto</td><td>Medida −18 dBm</td><td>Margem 9 dB; saudável</td></tr>
<tr><td>ONU, modelo alterado</td><td>Medida −24,6 dBm</td><td>Esperado −22,6; extra 2 dB; margem 3,4 dB; saudável</td></tr>
</tbody></table>`
      },
      {
        id: "status",
        h2: "Estado, aviso e risco",
        html: `<p>O padrão aberto e o caso 20 km com 1:32 ficam saudáveis, com sobra acima de 3 dB. A cascata 1:4 + 1:8 cai abaixo de 3 dB e a calculadora avisa, mesmo com o Rx ainda acima da sensibilidade.</p>
<p>A classe B+ no mesmo ODN de 20 km deixa só 0,4 dB de sobra. Esse aviso pede revisão de classe, split ou comprimento, não um novo número de Rx inventado.</p>
<p>A ONU com −24,6 dBm ainda marca saudável porque a margem até a sensibilidade é 3,4 dB. Os 2 dB extras em relação ao modelo merecem inspeção de conector e emenda.</p>`
      },
      {
        id: "standards",
        h2: "Normas e limiares",
        html: `<p>A ITU-T G.984 define a classe C+ com orçamento de 32 dB. A página usa esse teto no padrão aberto e no caso de 20 km. A classe B+ entra só como comparação alterada.</p>
<p>A perda de 17 dB do 1:32 e os 10,5 dB do 1:8 são valores de planejamento da calculadora. A folha do splitter instalado substitui esses números quando o fabricante publica outra perda de inserção.</p>`
      },
      {
        id: "boundary",
        h2: "Limite e comparação",
        html: `<p>O orçamento óptico não mede a potência que a ONU está lendo agora. A calculadora de Rx da ONU faz essa conferência à parte: padrão com margem 9 dB, modelo alterado com margem 3,4 dB.</p>
<p>A calculadora de perda do splitter usa 7,2 dB no 1:4, enquanto o orçamento óptico usa 7,0 dB. Por isso a cascata imprime sobra 2,7 dB numa página e 2,9 dB na outra. As duas linhas são avisos.</p>`
      }
    ],
    afterTable: "Recalcule o ODN com o comprimento, o split e a classe do seu projeto. Confira o Rx da ONU na calculadora própria.",
    faq: [
      ["O que o padrão aberto da calculadora de orçamento óptico imprime?", "O padrão C+ de 10 km com cascata 1:8 + 1:8 imprime perda física 25,8 dB, perda de projeto 28,8 dB, sobra 3,2 dB, Rx −22,8 dBm e estado saudável."],
      ["O caso de 20 km com splitter 1:32 ainda fecha em C+?", "Sim. A entrada alterada imprime fibra 6,0 dB, emenda 0,8 dB, conector 1,8 dB, split 17 dB, física 25,6 dB, projeto 28,6 dB, sobra 3,4 dB, Rx −22,6 dBm e estado saudável."],
      ["Por que a cascata 1:4 + 1:8 gera aviso?", "No orçamento óptico a cascata usa 7,0 + 10,5 dB, física 26,1 dB e sobra 2,9 dB. Na calculadora de splitter o 1:4 vale 7,2 dB, a física vai a 26,3 dB e a sobra a 2,7 dB. As duas sobras ficam abaixo de 3 dB."],
      ["A medida de −24,6 dBm na ONU ainda é saudável?", "No modelo alterado o Rx esperado é −22,6 dBm, o extra é 2 dB e a margem fica em 3,4 dB, com estado saudável. O padrão aberto da ONU, com −18 dBm, imprime margem 9 dB."]
    ],
    hubReturn: `Parte do tópico de <a href="../../topics/ftth-xgs-pon-upgrade/">atualização FTTH e XGS-PON</a>.`,
    cardTitle: "GPON 1:32 em 20 km: orçamento óptico e Rx da ONU",
    cardBlurb: "Padrão C+ em 10 km: física 25,8 dB e sobra 3,2 dB. O caso 20 km com 1:32 fica saudável, com sobra 3,4 dB.",
    searchIntent: "calcular orçamento óptico GPON C+ com splitter 1:32 em 20 km e conferir o Rx da ONU",
    topicAnchor: "Caso de orçamento óptico GPON 1:32 em 20 km"
  },

  "dns-ttl-300-3600-14400-migration-case": {
    title: "TTL DNS 300, 3600 e 14400 na migração | NetEngineerLab",
    description: "Padrão TTL 3600: restante 60 min, pior caso 61 min e aumento de consultas ×12. TTL 300 são 5 min; 14400 são 4 h. Baixar 14400 com 2 h gera aviso.",
    h1: "Migração de TTL DNS: 300, 3600 e 14400 segundos",
    eyebrow: "DNS",
    lead: "A calculadora de TTL DNS abre com TTL antigo 3600 s, TTL novo 300 s, atraso autoritativo 60 s e redução 24 h antes da troca. Esse padrão imprime restante 60 min, típico 31 min, pior caso 61 min, aumento de consultas ×12 e estado aprovado.",
    meta: ["TTL 3600 = 1 h", "Pior caso 61 min", "Consultas ×12", "RFC 1035"],
    toolName: "Calculadora de TTL e janela de DNS",
    toolLead: "O padrão aberto usa TTL 3600, novo TTL 300, idade 0, atraso 60 s, redução 24 h antes e TTL negativo 300. Anote restante, pior caso e o fator de consultas antes de mudar o TTL.",
    toolCta: "Abrir a calculadora de TTL DNS",
    tools: [
      { id: "dns-ttl-propagation-calculator", label: "Calculadora de TTL DNS" }
    ],
    toc: [
      ["#overview", "Números do padrão aberto"],
      ["#formula", "Fórmula do padrão aberto"],
      ["#case", "Cenário de migração com 300 e 14400"],
      ["#results", "Tabela de resultados"],
      ["#status", "Estado, aviso e risco"],
      ["#standards", "Normas e limiares"],
      ["#boundary", "Limite e comparação"]
    ],
    sections: [
      {
        id: "overview",
        h2: "Números do padrão aberto",
        html: `<p>O padrão aberto usa TTL antigo 3600 s, que equivale a 1 h, TTL novo 300 s, idade do cache 0, atraso autoritativo 60 s, redução 24 h antes da troca e TTL negativo 300 s.</p>
<p>A página imprime restante 60 min, janela típica 31 min, pior caso 61 min, aumento de consultas ×12 e estado aprovado. TTL 300 s são 5 min. TTL 3600 s é 1 h. TTL 14400 s são 4 h.</p>`
      },
      {
        id: "formula",
        h2: "Fórmula do padrão aberto",
        html: `<p>Com idade 0, o restante é o próprio TTL antigo. A janela típica soma metade desse restante ao atraso autoritativo. O pior caso soma o maior valor entre o restante e o TTL negativo, mais o mesmo atraso. O fator de consultas compara 86400 / TTL novo com 86400 / TTL antigo.</p>
<div class="guide-formula"><p>Restante = 3600 / 60 = 60 min</p></div>
<div class="guide-formula"><p>Típico = 60 × 0,5 + 60/60 = 30 + 1 = 31 min</p></div>
<div class="guide-formula"><p>Pior caso = max(60, 5) + 1 = 61 min</p></div>
<div class="guide-formula"><p>Consultas antigas = 86400 / 3600 = 24 por dia; novas = 86400 / 300 = 288 por dia; fator = 288 / 24 = 12</p></div>
<p>A redução 24 h antes cobre o TTL de 3600 s, então o estado fica aprovado.</p>`
      },
      {
        id: "case",
        h2: "Cenário de migração com 300 e 14400",
        html: `<p>A primeira entrada alterada baixa o TTL antigo para 300 s e mantém o TTL novo em 300 s. O restante cai para 5 min, o pior caso para 6 min e o estado continua aprovado.</p>
<p>A segunda entrada alterada sobe o TTL antigo para 14400 s, ainda com redução 24 h antes. O restante vai a 240 min, o pior caso a 241 min, o fator de consultas a ×48 e o estado continua aprovado, porque 24 h cobrem as 4 h do TTL.</p>
<p>A terceira entrada alterada mantém 14400 s, mas reduz o TTL só 2 h antes da troca. O restante continua 240 min e o pior caso 241 min, porém o estado vira aviso: 2 h não cobrem um cache de 4 h.</p>`
      },
      {
        id: "results",
        h2: "Tabela de resultados",
        html: `<table><thead><tr><th>Linha</th><th>TTL antigo</th><th>Restante</th><th>Pior caso</th><th>Consultas</th><th>Estado</th></tr></thead><tbody>
<tr><td>Padrão aberto</td><td>3600 s = 1 h</td><td>60 min</td><td>61 min</td><td>×12</td><td>aprovado</td></tr>
<tr><td>Entrada alterada</td><td>300 s = 5 min</td><td>5 min</td><td>6 min</td><td>—</td><td>aprovado</td></tr>
<tr><td>Entrada alterada, redução 24 h</td><td>14400 s = 4 h</td><td>240 min</td><td>241 min</td><td>×48</td><td>aprovado</td></tr>
<tr><td>Entrada alterada, redução 2 h</td><td>14400 s = 4 h</td><td>240 min</td><td>241 min</td><td>×48</td><td>aviso</td></tr>
</tbody></table>`
      },
      {
        id: "status",
        h2: "Estado, aviso e risco",
        html: `<p>O padrão aberto e as linhas de 300 s e 14400 s com redução 24 h antes ficam aprovados. O aviso aparece quando 14400 s é reduzido só 2 h antes: caches antigos ainda podem servir o registro velho na janela da troca.</p>
<p>O fator ×12 no padrão e ×48 no TTL 14400 descrevem a carga autoritativa depois que o TTL novo de 300 s entra em vigor. Esse fator não encurta o restante do cache antigo.</p>`
      },
      {
        id: "standards",
        h2: "Normas e limiares",
        html: `<p>A RFC 1035 define o TTL como um inteiro de 32 bits em segundos. 300 s = 5 min, 3600 s = 1 h e 14400 s = 4 h são só conversão de unidade.</p>
<p>A calculadora trata a redução antecipada como regra de planejamento: se as horas informadas forem menores que o TTL antigo, o estado vira aviso. Isso não é um temporizador de sincronismo global.</p>`
      },
      {
        id: "boundary",
        h2: "Limite e comparação",
        html: `<p>O restante de 60 min no padrão aberto é o TTL que ainda pode viver num resolver que acabou de gravar o registro. Não é o tempo até o último resolver da Internet atualizar.</p>
<p>Baixar o TTL para 300 s encurta a janela seguinte. Não apaga um cache de 14400 s que já estava gravado. Por isso a redução precisa começar antes, com folga maior que o TTL antigo.</p>`
      }
    ],
    afterTable: "Informe o TTL antigo real, o TTL novo e quantas horas antes a redução começa. A janela impressa vale para essas entradas.",
    faq: [
      ["O que o padrão aberto da calculadora de TTL imprime?", "Com TTL antigo 3600 s e TTL novo 300 s, a página imprime restante 60 min, típico 31 min, pior caso 61 min, consultas ×12 e estado aprovado."],
      ["Quanto tempo são os TTL 300, 3600 e 14400?", "TTL 300 s são 5 min, TTL 3600 s é 1 h e TTL 14400 s são 4 h. A RFC 1035 conta o TTL em segundos."],
      ["O que muda se o TTL antigo já for 300 s?", "Na entrada alterada o restante cai para 5 min e o pior caso para 6 min. O estado continua aprovado."],
      ["Por que 14400 s com redução de 2 h gera aviso?", "O restante continua 240 min e o pior caso 241 min, com consultas ×48. Duas horas não cobrem um cache de 4 h, então o estado vira aviso. Com redução 24 h antes, a mesma linha 14400 fica aprovada."]
    ],
    hubReturn: `Parte do tópico de <a href="../../topics/enterprise-dhcp-dns-ipam/">DHCP, DNS e IPAM corporativo</a>.`,
    cardTitle: "TTL DNS 300, 3600 e 14400: janela de migração",
    cardBlurb: "Padrão 3600 s: restante 60 min, pior caso 61 min e consultas ×12. TTL 14400 com redução de 2 h gera aviso.",
    searchIntent: "planejar migração de TTL DNS 300 3600 e 14400 com janela restante e pior caso",
    topicAnchor: "Caso de migração de TTL DNS 300, 3600 e 14400"
  },

  "5g-nr-n78-100mhz-throughput-coverage-case": {
    title: "5G NR n78 100 MHz: vazão e cobertura | NetEngineerLab",
    description: "Padrão FR1 100 MHz: pico DL 2337 Mbps, líquido 1635,9 Mbps e 273 PRB. O raio padrão é 0,226 km com MAPL UL 116,5 dB. Downtilt 4 graus cobre 407,6 m.",
    h1: "Vazão e cobertura 5G NR n78 em 100 MHz",
    eyebrow: "5G NR",
    lead: "A calculadora de vazão 5G NR abre em FR1, 100 MHz, SCS 30 kHz, 4 camadas, 256QAM e TDD com 70% de downlink. Esse padrão imprime 273 PRB, pico DL 2337 Mbps, líquido DL 1635,9 Mbps e estado aprovado. Cobertura e downtilt ficam em calculadoras próprias.",
    meta: ["273 PRB", "Pico DL 2337 Mbps", "Líquido 1635,9 Mbps", "Raio 0,226 km"],
    toolName: "Calculadora de vazão de pico 5G NR",
    toolLead: "O padrão aberto é FR1, 100 MHz, 30 kHz, 4 camadas, 256QAM, escala 1, uma portadora e TDD 70% downlink. Overhead em branco usa 0,14 no DL e 0,08 no UL.",
    toolCta: "Abrir a calculadora de vazão 5G NR",
    tools: [
      { id: "5g-nr-throughput-calculator", label: "Calculadora de vazão de pico 5G NR" },
      { id: "5g-nr-link-budget-coverage-calculator", label: "Calculadora de cobertura e MAPL 5G NR" },
      { id: "antenna-downtilt-coverage-calculator", label: "Calculadora de downtilt da antena" }
    ],
    toc: [
      ["#overview", "Números do padrão aberto"],
      ["#formula", "Fórmula do padrão aberto"],
      ["#case", "Cenário n78 com Tx, altura e downtilt"],
      ["#results", "Tabela de resultados"],
      ["#status", "Estado, aviso e risco"],
      ["#standards", "Normas e limiares"],
      ["#boundary", "Limite e comparação"]
    ],
    sections: [
      {
        id: "overview",
        h2: "Números do padrão aberto",
        html: `<p>O padrão aberto da vazão é FR1, 100 MHz, SCS 30 kHz, 4 camadas, 256QAM, escala 1, TDD 70% downlink e uma portadora. A página imprime 273 PRB, pico DL 2337 Mbps, líquido DL 1635,9 Mbps e estado aprovado.</p>
<p>O padrão aberto da cobertura usa banda 3500 MHz, UMa NLOS, Tx 46 dBm, altura 25 m e 100 MHz. Imprime raio 0,226 km, MAPL UL 116,5 dB e aviso, porque o uplink limita o enlace.</p>
<p>O padrão aberto do downtilt soma 4 graus e imprime feixe principal a 407,6 m, com estado aprovado para o alvo de 400 m.</p>`
      },
      {
        id: "formula",
        h2: "Fórmula do padrão aberto",
        html: `<p>A TS 38.306 estima o pico com camadas, ordem de modulação, escala, taxa de código 948/1024, PRB, numerologia e overhead. O líquido aplica a fatia TDD.</p>
<div class="guide-formula"><p>NPRB = 273; μ = 1; SCS 30 kHz em 100 MHz</p></div>
<div class="guide-formula"><p>Pico DL = 2337 Mbps com overhead FR1 0,14</p></div>
<div class="guide-formula"><p>Líquido DL = 2337 × 0,70 = 1635,9 Mbps</p></div>
<p>Na cobertura, o MAPL limitante do padrão é o uplink, 116,5 dB, e o raio correspondente é 0,226 km. No downtilt, 1 grau mecânico + 3 graus elétricos = 4 graus, e o feixe principal cai a 407,6 m.</p>`
      },
      {
        id: "case",
        h2: "Cenário n78 com Tx, altura e downtilt",
        html: `<p>O cenário de cobertura altera a Tx para 49 dBm e a altura para 30 m. Essa entrada alterada imprime raio 0,225 km. O MAPL UL continua 116,5 dB e o estado continua em aviso, porque o uplink não ganhou potência.</p>
<p>O cenário de downtilt altera o total para 6 graus. O feixe principal recua para 271,2 m. Com alvo maior, o encaixe vira undershoot e a página avisa.</p>
<p>A vazão de pico do padrão aberto permanece 2337 Mbps DL e 1635,9 Mbps líquidos. Cobertura e downtilt não reescrevem essa conta de PRB.</p>`
      },
      {
        id: "results",
        h2: "Tabela de resultados",
        html: `<table><thead><tr><th>Linha</th><th>Entrada</th><th>Resultado impresso</th></tr></thead><tbody>
<tr><td>Vazão, padrão aberto</td><td>FR1 100 MHz, 4 camadas, 256QAM, TDD 70%</td><td>273 PRB; pico DL 2337 Mbps; líquido DL 1635,9 Mbps; aprovado</td></tr>
<tr><td>Cobertura, padrão aberto</td><td>Tx 46 dBm, altura 25 m</td><td>Raio 0,226 km; MAPL UL 116,5 dB; aviso</td></tr>
<tr><td>Cobertura, entrada alterada</td><td>Tx 49 dBm, altura 30 m</td><td>Raio 0,225 km; MAPL UL 116,5 dB; aviso</td></tr>
<tr><td>Downtilt, padrão aberto</td><td>4 graus, alvo 400 m</td><td>Feixe 407,6 m; aprovado</td></tr>
<tr><td>Downtilt, entrada alterada</td><td>6 graus, alvo 500 m</td><td>Feixe 271,2 m; undershoot; aviso</td></tr>
</tbody></table>`
      },
      {
        id: "status",
        h2: "Estado, aviso e risco",
        html: `<p>A vazão padrão fica aprovada. A cobertura padrão e a cobertura alterada ficam em aviso porque o MAPL UL 116,5 dB limita o raio perto de 0,226 km. Subir a Tx da gNB para 49 dBm não muda o MAPL de uplink.</p>
<p>O downtilt padrão de 4 graus aprova o alvo de 400 m. Com 6 graus o feixe cai a 271,2 m e o undershoot avisa que a célula alvo ficou além do feixe principal.</p>`
      },
      {
        id: "standards",
        h2: "Normas e limiares",
        html: `<p>A 3GPP TS 38.306 define a aproximação de pico usada na calculadora de vazão. 100 MHz com SCS 30 kHz corresponde a 273 PRB na tabela FR1.</p>
<p>O overhead 0,14 / 0,08 é o padrão FR1 da página, não uma medida de célula. MAPL e raio seguem o modelo de cobertura da outra calculadora. Downtilt usa geometria de altura e abertura vertical.</p>`
      },
      {
        id: "boundary",
        h2: "Limite e comparação",
        html: `<p>Pico de 2337 Mbps não prova raio de célula. O padrão de cobertura entrega 0,226 km com aviso de uplink. Os dois números convivem no mesmo sítio n78 e respondem perguntas diferentes.</p>
<p>Downtilt também não altera o pico TS 38.306. Ele só desloca o feixe: 407,6 m no padrão de 4 graus e 271,2 m na entrada alterada de 6 graus.</p>`
      }
    ],
    afterTable: "Calcule o pico na primeira página, o MAPL na segunda e o downtilt na terceira. Não misture raio com Mbps.",
    faq: [
      ["O que o padrão aberto da vazão 5G NR imprime?", "FR1, 100 MHz, 30 kHz, 4 camadas, 256QAM e TDD 70% imprimem 273 PRB, pico DL 2337 Mbps, líquido DL 1635,9 Mbps e estado aprovado."],
      ["Qual é o raio do padrão aberto de cobertura?", "O padrão imprime raio 0,226 km, MAPL UL 116,5 dB e aviso, porque o uplink limita o enlace."],
      ["Subir Tx para 49 dBm e altura para 30 m aumenta o raio?", "A entrada alterada imprime raio 0,225 km. O MAPL UL continua 116,5 dB e o aviso permanece."],
      ["O que o downtilt de 6 graus faz com o feixe?", "O padrão de 4 graus imprime 407,6 m e aprova. A entrada alterada de 6 graus imprime 271,2 m, undershoot e aviso."]
    ],
    hubReturn: `Parte do tópico de <a href="../../topics/5g-wireless-radio-planning/">planejamento de rádio 5G</a>.`,
    cardTitle: "5G NR n78 100 MHz: vazão, MAPL e downtilt",
    cardBlurb: "Padrão: pico DL 2337 Mbps e líquido 1635,9 Mbps. Raio 0,226 km com MAPL UL 116,5 dB. Downtilt 4 graus cobre 407,6 m.",
    searchIntent: "calcular vazão 5G NR n78 100 MHz e conferir cobertura MAPL e downtilt",
    topicAnchor: "Caso 5G NR n78 100 MHz de vazão e cobertura"
  },

  "10tb-backup-1gbps-10gbps-transfer-time-case": {
    title: "Backup de 10 TB em 1 Gbps e 10 Gbps | NetEngineerLab",
    description: "Padrão 10 GB em 100 Mbps: 15 min 35,67 s. 10 TB em 1 Gbps levam 1 d 1 h 59 min 27,25 s; em 10 Gbps, 2 h 35 min 56,73 s. Em 8 h o enlace pede 3248,86 Mbps.",
    h1: "Tempo de backup de 10 TB em 1 Gbps e 10 Gbps",
    eyebrow: "LARGURA DE BANDA",
    lead: "A calculadora de largura de banda abre em tempo de transferência: 10 GB, enlace de 100 Mbps, eficiência 95% e utilização 90%. Esse padrão imprime 15 min 35,67 s. Os casos de 10 TB são entradas alteradas.",
    meta: ["Padrão 15 min 35,67 s", "10 TB em 1 Gbps", "10 TB em 10 Gbps", "Janela de 8 h"],
    toolName: "Calculadora de largura de banda",
    toolLead: "O padrão aberto é 10 GB, 100 Mbps, 1 fluxo, eficiência 95%, utilização 90%, RTT 1 ms e 1 RTT de preparação. Troque tamanho e taxa só depois de anotar os 15 min 35,67 s.",
    toolCta: "Abrir a calculadora de largura de banda",
    tools: [
      { id: "bandwidth-calculator", label: "Calculadora de largura de banda" }
    ],
    toc: [
      ["#overview", "Números do padrão aberto"],
      ["#formula", "Fórmula do padrão aberto"],
      ["#case", "Cenário de 10 TB em 1 Gbps, 10 Gbps e 8 h"],
      ["#results", "Tabela de resultados"],
      ["#status", "Estado, aviso e risco"],
      ["#standards", "Normas e limiares"],
      ["#boundary", "Limite e comparação"]
    ],
    sections: [
      {
        id: "overview",
        h2: "Números do padrão aberto",
        html: `<p>O padrão aberto transfere 10 GB num enlace de 100 Mbps, com 1 fluxo, eficiência de carga 95%, utilização permitida 90%, RTT 1 ms e 1 RTT de preparação. O fator combinado é 95% × 90% = 85,5%.</p>
<p>A página imprime 15 min 35,67 s. Esse é o único resultado do padrão aberto. Os tempos de 10 TB entram só quando o tamanho e a taxa são alterados.</p>`
      },
      {
        id: "formula",
        h2: "Fórmula do padrão aberto",
        html: `<p>O tempo de serialização usa os bits do arquivo divididos pela taxa de carga útil. A taxa de carga útil é a taxa do enlace vezes o fator combinado.</p>
<div class="guide-formula"><p>Bits = 10 GB × 8 = 80 × 10^9 bits</p></div>
<div class="guide-formula"><p>Carga útil = 100 Mbps × 0,855 = 85,5 Mbps</p></div>
<div class="guide-formula"><p>Tempo ≈ 80 × 10^9 / 85,5 × 10^6 s, mais 0,001 s de preparação</p></div>
<div class="guide-formula"><p>Resultado impresso = 15 min 35,67 s</p></div>
<p>A preparação de 1 ms quase não mexe no total. O que alonga o tempo é a eficiência 95% e o teto de utilização 90%.</p>`
      },
      {
        id: "case",
        h2: "Cenário de 10 TB em 1 Gbps, 10 Gbps e 8 h",
        html: `<p>A primeira entrada alterada sobe o arquivo para 10 TB e o enlace para 1 Gbps, com a mesma eficiência e utilização. O tempo impresso é 1 d 1 h 59 min 27,25 s.</p>
<p>A segunda entrada alterada mantém 10 TB e sobe o enlace para 10 Gbps. O tempo cai para 2 h 35 min 56,73 s.</p>
<p>A terceira entrada alterada troca o modo para largura de banda necessária: 10 TB em 8 h. A carga útil pedida é 2777,78 Mbps e o enlace físico pedido é 3248,86 Mbps, porque a carga útil continua sendo 85,5% da taxa de linha.</p>`
      },
      {
        id: "results",
        h2: "Tabela de resultados",
        html: `<table><thead><tr><th>Linha</th><th>Entrada</th><th>Resultado impresso</th></tr></thead><tbody>
<tr><td>Padrão aberto</td><td>10 GB, 100 Mbps</td><td>15 min 35,67 s</td></tr>
<tr><td>Entrada alterada</td><td>10 TB, 1 Gbps</td><td>1 d 1 h 59 min 27,25 s</td></tr>
<tr><td>Entrada alterada</td><td>10 TB, 10 Gbps</td><td>2 h 35 min 56,73 s</td></tr>
<tr><td>Entrada alterada, janela</td><td>10 TB em 8 h</td><td>Carga 2777,78 Mbps; enlace 3248,86 Mbps</td></tr>
</tbody></table>`
      },
      {
        id: "status",
        h2: "Estado, aviso e risco",
        html: `<p>O padrão aberto e os três casos de 10 TB fecham a conta com as premissas de 95% e 90%. O risco prático é ler a taxa de carga útil como se fosse a taxa do circuito.</p>
<p>Em 1 Gbps, 10 TB passam de um dia. Em 10 Gbps, o mesmo volume cabe em menos de 3 h. A janela de 8 h pede 3248,86 Mbps de enlace, acima de 3 Gbps, justamente por causa do fator 85,5%.</p>`
      },
      {
        id: "standards",
        h2: "Normas e limiares",
        html: `<p>A calculadora usa GB e TB decimais e Mbps / Gbps em bits por segundo. 10 TB são 80 × 10^12 bits. Essa convenção precisa bater com o tamanho informado pelo sistema de backup.</p>
<p>Eficiência 95% e utilização 90% são entradas do padrão aberto, não um teto normativo. Se o backup real tiver outra sobrecarga, altere esses campos.</p>`
      },
      {
        id: "boundary",
        h2: "Limite e comparação",
        html: `<p>O tempo de 15 min 35,67 s responde só ao padrão 10 GB em 100 Mbps. Não use esse tempo para um volume de 10 TB.</p>
<p>A janela de 8 h responde outra pergunta: qual taxa fecha 10 TB nesse prazo. 2777,78 Mbps de carga útil não são o circuito a contratar; o enlace impresso é 3248,86 Mbps.</p>`
      }
    ],
    afterTable: "Informe o volume real, a taxa do enlace ou a janela. Mantenha eficiência e utilização explícitas.",
    faq: [
      ["O que o padrão aberto da calculadora de largura de banda imprime?", "Com 10 GB e 100 Mbps, eficiência 95% e utilização 90%, a página imprime 15 min 35,67 s."],
      ["Quanto tempo levam 10 TB em 1 Gbps?", "Na entrada alterada, 10 TB em 1 Gbps imprimem 1 d 1 h 59 min 27,25 s, com o mesmo fator 85,5%."],
      ["Quanto tempo levam 10 TB em 10 Gbps?", "Na entrada alterada, 10 TB em 10 Gbps imprimem 2 h 35 min 56,73 s."],
      ["Qual largura de banda fecha 10 TB em 8 h?", "A carga útil pedida é 2777,78 Mbps e o enlace físico pedido é 3248,86 Mbps."]
    ],
    hubReturn: `Parte do tópico de <a href="../../topics/throughput-channel-capacity/">vazão e capacidade do canal</a>.`,
    cardTitle: "Backup de 10 TB: tempo em 1 Gbps e 10 Gbps",
    cardBlurb: "Padrão 10 GB em 100 Mbps: 15 min 35,67 s. 10 TB em 1 Gbps passam de um dia; em 10 Gbps cabem em 2 h 35 min 56,73 s.",
    searchIntent: "calcular tempo de transferência de backup de 10 TB em 1 Gbps e 10 Gbps",
    topicAnchor: "Caso de backup de 10 TB em 1 Gbps e 10 Gbps"
  },

  "server-ddr5-memory-bandwidth-latency-case": {
    title: "DDR5 de servidor: banda, latência e custo | NetEngineerLab",
    description: "Padrão DDR5-5600 dual channel: 89,6 GB/s, CAS 14,285714 ns e tRAS 27,5 ns. Oito canais a 4800 imprimem 307,2 GB/s. Custo padrão cerca de 26,84 por GiB.",
    h1: "Largura de banda, latência e custo de DDR5 no servidor",
    eyebrow: "MEMÓRIA",
    lead: "A calculadora de largura de banda de memória abre em 5600 MT/s, barramento de 64 bits e 2 canais. Esse padrão imprime 89,6 GB/s. Latência e custo ficam em calculadoras próprias, cada uma com o seu padrão aberto.",
    meta: ["89,6 GB/s", "CAS 14,285714 ns", "tRAS 27,5 ns", "Custo 9600"],
    toolName: "Calculadora de largura de banda de memória",
    toolLead: "O padrão aberto é 5600 MT/s, 64 bits e 2 canais, o que imprime 89,6 GB/s. Oito canais e a vazão útil medida são entradas alteradas.",
    toolCta: "Abrir a calculadora de largura de banda de memória",
    tools: [
      { id: "memory-bandwidth-calculator", label: "Calculadora de largura de banda de memória" },
      { id: "ram-latency-calculator", label: "Calculadora de latência de RAM" },
      { id: "memory-cost-calculator", label: "Calculadora de custo de memória" }
    ],
    toc: [
      ["#overview", "Números do padrão aberto"],
      ["#formula", "Fórmula do padrão aberto"],
      ["#case", "Cenário de 8 canais, 4800 MT/s e custo"],
      ["#results", "Tabela de resultados"],
      ["#status", "Estado, aviso e risco"],
      ["#standards", "Normas e limiares"],
      ["#boundary", "Limite e comparação"]
    ],
    sections: [
      {
        id: "overview",
        h2: "Números do padrão aberto",
        html: `<p>O padrão aberto da largura de banda usa 5600 MT/s, barramento de 64 bits e 2 canais. A página imprime 89,6 GB/s.</p>
<p>O padrão aberto da latência usa DDR5-5600 com CL 40, tRCD 40, tRP 40 e tRAS 77. Imprime CAS 14,285714 ns e tRAS 27,5 ns.</p>
<p>O padrão aberto do custo usa 12 módulos de 32 GB a 25 cada. Imprime custo 9600 e cerca de 26,84 por GiB.</p>`
      },
      {
        id: "formula",
        h2: "Fórmula do padrão aberto",
        html: `<p>A largura de banda teórica multiplica a taxa em MT/s pela largura do barramento em bytes e pelo número de canais.</p>
<div class="guide-formula"><p>Bytes por transferência = 64 / 8 = 8</p></div>
<div class="guide-formula"><p>Banda = 5600 × 8 × 2 / 1000 = 89,6 GB/s</p></div>
<div class="guide-formula"><p>Relógio DDR5-5600 = 2800 MHz; CAS = 40 / 2800 × 1000 = 14,285714 ns</p></div>
<div class="guide-formula"><p>tRAS = 77 / 2800 × 1000 = 27,5 ns</p></div>
<div class="guide-formula"><p>Custo = 12 × 25 = 9600; cerca de 26,84 por GiB</p></div>`
      },
      {
        id: "case",
        h2: "Cenário de 8 canais, 4800 MT/s e custo",
        html: `<p>A primeira entrada alterada de banda usa 8 canais a 4800 MT/s e imprime 307,2 GB/s. A segunda mantém 8 canais e sobe para 5600 MT/s, imprimindo 358,4 GB/s.</p>
<p>Com 8 canais a 4800 MT/s e vazão útil medida de 180000 MB/s, a utilização impressa é 58,59375% do teto teórico de 307,2 GB/s.</p>
<p>Na latência, a entrada alterada baixa a taxa para 4800 MT/s e mantém CL 40 e tRAS 77. CAS passa a 16,666667 ns e tRAS a 32,083333 ns.</p>
<p>No custo, a comparação alterada coloca 9216 contra 11264. A diferença impressa é −2048.</p>`
      },
      {
        id: "results",
        h2: "Tabela de resultados",
        html: `<table><thead><tr><th>Linha</th><th>Entrada</th><th>Resultado impresso</th></tr></thead><tbody>
<tr><td>Banda, padrão aberto</td><td>5600 MT/s, 2 canais</td><td>89,6 GB/s</td></tr>
<tr><td>Banda, entrada alterada</td><td>4800 MT/s, 8 canais</td><td>307,2 GB/s</td></tr>
<tr><td>Banda, entrada alterada</td><td>5600 MT/s, 8 canais</td><td>358,4 GB/s</td></tr>
<tr><td>Banda útil, entrada alterada</td><td>180000 MB/s sobre 307,2 GB/s</td><td>58,59375%</td></tr>
<tr><td>Latência, padrão aberto</td><td>DDR5-5600 CL40 tRAS 77</td><td>CAS 14,285714 ns; tRAS 27,5 ns</td></tr>
<tr><td>Latência, entrada alterada</td><td>DDR5-4800 CL40 tRAS 77</td><td>CAS 16,666667 ns; tRAS 32,083333 ns</td></tr>
<tr><td>Custo, padrão aberto</td><td>12 × 32 GB a 25</td><td>9600; cerca de 26,84 por GiB</td></tr>
<tr><td>Custo, comparação alterada</td><td>9216 contra 11264</td><td>Diferença −2048</td></tr>
</tbody></table>`
      },
      {
        id: "status",
        h2: "Estado, aviso e risco",
        html: `<p>As três calculadoras imprimem contas fechadas, sem um selo de aprovado ou aviso neste recorte. O risco é tratar 89,6 GB/s do padrão dual channel como se fosse a banda de um servidor de 8 canais.</p>
<p>A utilização 58,59375% só existe depois que a vazão útil 180000 MB/s é informada. Sem essa medida, a página fica no teto teórico.</p>`
      },
      {
        id: "standards",
        h2: "Normas e limiares",
        html: `<p>DDR5-5600 opera a 2800 MHz de relógio, metade da taxa em MT/s. CAS e tRAS em nanossegundos saem dos ciclos divididos por esse relógio.</p>
<p>O custo por GiB usa 1 GiB = 2^30 bytes. Por isso 9600 sobre 12 × 32 GB decimais imprime cerca de 26,84 por GiB, e não 25.</p>`
      },
      {
        id: "boundary",
        h2: "Limite e comparação",
        html: `<p>A largura de banda teórica não descreve ranks, bancos ou eficiência do controlador. Esta página não inventa banda por rank.</p>
<p>Latência em nanossegundos e custo em moeda não entram na conta de GB/s. Um kit mais barato pode ter a mesma taxa e outro CL; cada calculadora responde a sua pergunta.</p>`
      }
    ],
    afterTable: "Informe MT/s, canais e, se tiver, a vazão útil medida. Latência e custo ficam nas calculadoras próprias.",
    faq: [
      ["O que o padrão aberto da largura de banda de memória imprime?", "Com 5600 MT/s, 64 bits e 2 canais, a página imprime 89,6 GB/s."],
      ["Quanto imprimem 8 canais a 4800 e a 5600 MT/s?", "A entrada alterada de 8 canais a 4800 MT/s imprime 307,2 GB/s. A 5600 MT/s imprime 358,4 GB/s. Com 180000 MB/s úteis, a utilização é 58,59375%."],
      ["Quais são CAS e tRAS no padrão e em 4800 MT/s?", "O padrão DDR5-5600 imprime CAS 14,285714 ns e tRAS 27,5 ns. A entrada alterada de 4800 MT/s imprime CAS 16,666667 ns e tRAS 32,083333 ns."],
      ["Qual é o custo padrão e a diferença da comparação?", "O padrão imprime 9600, cerca de 26,84 por GiB. A comparação alterada 9216 contra 11264 imprime diferença −2048."]
    ],
    hubReturn: `Parte do tópico de <a href="../../topics/memory-planning/">planejamento de memória</a>.`,
    cardTitle: "DDR5 de servidor: 89,6 GB/s, latência e custo",
    cardBlurb: "Padrão dual channel: 89,6 GB/s, CAS 14,285714 ns e tRAS 27,5 ns. Oito canais a 4800 MT/s imprimem 307,2 GB/s.",
    searchIntent: "calcular largura de banda DDR5 de servidor, latência CAS e custo por GiB",
    topicAnchor: "Caso de DDR5 de servidor: banda, latência e custo"
  },

  "firewall-10gbps-ipsec-nat-port-sizing-case": {
    title: "Firewall 10 Gbps: IPsec, NAT e portas | NetEngineerLab",
    description: "Padrão: 13 Gbps, 3,3784 Mpps e 650000 sessões. NAT padrão 39,6825% aprovado. Failover WAN padrão aprovado; o caso alterado deixa folga −200.",
    h1: "Dimensionamento de firewall 10 Gbps, NAT e failover WAN",
    eyebrow: "FIREWALL",
    lead: "A calculadora de firewall abre com pico 10 Gbps, pacote médio 350 bytes, 500000 sessões, 50000 cps e folga 30%. Esse padrão imprime 13 Gbps exigidos, 3,3784 Mpps, 4,3919 Mpps exigidos, 650000 sessões e 65000 cps. NAT e WAN ficam em páginas próprias.",
    meta: ["13 Gbps exigidos", "3,3784 Mpps", "NAT 39,6825%", "WAN aprovado"],
    toolName: "Calculadora de dimensionamento de firewall",
    toolLead: "O padrão aberto é 10 Gbps, 350 bytes, 500000 sessões, 50000 cps e 30% de folga. Anote Gbps, Mpps, sessões e cps antes de reduzir o pico.",
    toolCta: "Abrir a calculadora de firewall",
    tools: [
      { id: "firewall-throughput-sizing-calculator", label: "Calculadora de dimensionamento de firewall" },
      { id: "cloud-nat-port-capacity-calculator", label: "Calculadora de capacidade de portas NAT" },
      { id: "wan-failover-capacity-planner", label: "Planejador de capacidade de failover WAN" }
    ],
    toc: [
      ["#overview", "Números do padrão aberto"],
      ["#formula", "Fórmula do padrão aberto"],
      ["#case", "Cenário de 4 Gbps, NAT e failover"],
      ["#results", "Tabela de resultados"],
      ["#status", "Estado, aviso e risco"],
      ["#standards", "Normas e limiares"],
      ["#boundary", "Limite e comparação"]
    ],
    sections: [
      {
        id: "overview",
        h2: "Números do padrão aberto",
        html: `<p>O padrão aberto do firewall usa pico 10 Gbps, pacote médio 350 bytes, 500000 sessões simultâneas, 50000 conexões por segundo e 30% de folga. A página imprime 13 Gbps exigidos, 3,3784 Mpps, 4,3919 Mpps exigidos, 650000 sessões e 65000 cps.</p>
<p>O padrão aberto do NAT imprime utilização 39,6825% e estado aprovado. O padrão aberto do failover WAN imprime estado aprovado.</p>`
      },
      {
        id: "formula",
        h2: "Fórmula do padrão aberto",
        html: `<p>A taxa de pacotes divide o pico em bits pelo tamanho no fio. A página soma 20 bytes de overhead L1 aos 350 bytes, então o quadro no fio tem 370 bytes. A folga de 30% escala throughput, Mpps, sessões e cps.</p>
<div class="guide-formula"><p>Mpps = 10 × 10^9 / (370 × 8) / 10^6 = 3,3784 Mpps</p></div>
<div class="guide-formula"><p>Throughput exigido = 10 × 1,30 = 13 Gbps</p></div>
<div class="guide-formula"><p>Mpps exigidos = 3,3784 × 1,30 = 4,3919 Mpps</p></div>
<div class="guide-formula"><p>Sessões exigidas = 500000 × 1,30 = 650000; cps exigidos = 50000 × 1,30 = 65000</p></div>
<p>O NAT padrão usa 2 IPs, 64512 portas por IP, 256 portas por instância, 200 instâncias e pico 128. A utilização impressa é 39,6825%.</p>`
      },
      {
        id: "case",
        h2: "Cenário de 4 Gbps, NAT e failover",
        html: `<p>A entrada alterada do firewall baixa o pico para 4 Gbps, as sessões para 200000 e os cps para 20000, com o mesmo pacote e a mesma folga. Imprime 5,2 Gbps exigidos, 1,3514 Mpps, 1,7568 Mpps exigidos, 260000 sessões e 26000 cps.</p>
<p>A entrada alterada do NAT sobe IPs, portas por instância, instâncias e pico. A utilização impressa é 79,3651%, ainda aprovada.</p>
<p>A entrada alterada do failover WAN sobe demanda e enlaces. A folga impressa é −200 e o estado vira aviso.</p>`
      },
      {
        id: "results",
        h2: "Tabela de resultados",
        html: `<table><thead><tr><th>Linha</th><th>Entrada</th><th>Resultado impresso</th></tr></thead><tbody>
<tr><td>Firewall, padrão aberto</td><td>10 Gbps, 350 B, 500000 sessões, 50000 cps, 30%</td><td>13 Gbps; 3,3784 Mpps; 4,3919 Mpps; 650000 sessões; 65000 cps</td></tr>
<tr><td>Firewall, entrada alterada</td><td>4 Gbps, 200000 sessões, 20000 cps</td><td>5,2 Gbps; 1,3514 / 1,7568 Mpps; 260000 / 26000</td></tr>
<tr><td>NAT, padrão aberto</td><td>2 IPs, 200 instâncias</td><td>39,6825%; aprovado</td></tr>
<tr><td>NAT, entrada alterada</td><td>4 IPs, 400 instâncias</td><td>79,3651%; aprovado</td></tr>
<tr><td>WAN, padrão aberto</td><td>Primário 1000, backup 500</td><td>Aprovado</td></tr>
<tr><td>WAN, entrada alterada</td><td>Demanda 1000 no backup 1000 com limiar</td><td>Folga −200; aviso</td></tr>
</tbody></table>`
      },
      {
        id: "status",
        h2: "Estado, aviso e risco",
        html: `<p>O firewall padrão e o firewall alterado só dimensionam o que o equipamento precisa entregar. A página não escolhe o modelo; ela imprime Gbps, Mpps, sessões e cps com a folga.</p>
<p>O NAT padrão e o NAT alterado ficam aprovados, mesmo com 79,3651% no caso maior. O failover WAN padrão aprova. O caso alterado avisa porque a folga fica em −200: o backup não cobre a demanda com o limiar informado.</p>`
      },
      {
        id: "standards",
        h2: "Normas e limiares",
        html: `<p>O overhead de 20 bytes cobre preâmbulo e intervalo entre quadros no cálculo de Mpps. IPsec e inspeção profunda não entram como um fator extra neste padrão; se o perfil real for menor, a folha do firewall substitui o pico informado.</p>
<p>O pool NAT usa 64512 portas por IP, valor de planejamento da calculadora. O limiar WAN de 80% é entrada do padrão aberto.</p>`
      },
      {
        id: "boundary",
        h2: "Limite e comparação",
        html: `<p>13 Gbps de firewall não dizem se o pool NAT aguenta as sessões de saída. O NAT padrão está em 39,6825%. As duas contas ficam em páginas diferentes.</p>
<p>Failover WAN também é outra pergunta: o padrão aprova, e a entrada alterada com folga −200 avisa. Um firewall folgado não salva um backup curto.</p>`
      }
    ],
    afterTable: "Dimensione o firewall com pico, pacote, sessões e cps. Confira portas NAT e folga do backup nas outras duas páginas.",
    faq: [
      ["O que o padrão aberto do firewall imprime?", "Com 10 Gbps, 350 bytes, 500000 sessões, 50000 cps e 30% de folga, a página imprime 13 Gbps, 3,3784 Mpps, 4,3919 Mpps exigidos, 650000 sessões e 65000 cps."],
      ["O que muda no caso de 4 Gbps?", "A entrada alterada imprime 5,2 Gbps, 1,3514 Mpps, 1,7568 Mpps exigidos, 260000 sessões e 26000 cps."],
      ["O NAT padrão e o NAT alterado esgotam o pool?", "Não. O padrão imprime 39,6825% e aprovado. A entrada alterada imprime 79,3651% e continua aprovada."],
      ["Quando o failover WAN gera aviso?", "O padrão fica aprovado. A entrada alterada imprime folga −200 e aviso."]
    ],
    hubReturn: `Parte do tópico de <a href="../../topics/edge-firewall-nat-wan-failover/">firewall de borda, NAT e failover WAN</a>.`,
    cardTitle: "Firewall 10 Gbps: Mpps, NAT e failover WAN",
    cardBlurb: "Padrão: 13 Gbps, 3,3784 Mpps e 650000 sessões. NAT 39,6825% aprovado. Failover alterado deixa folga −200.",
    searchIntent: "dimensionar firewall 10 Gbps com Mpps sessões NAT e failover WAN",
    topicAnchor: "Caso de firewall 10 Gbps, NAT e failover WAN"
  },

  "office-vlan-slash24-dhcp-scope-capacity-case": {
    title: "VLAN /24 no escritório: DHCP e VLSM | NetEngineerLab",
    description: "VLAN padrão 65,9% aprovado. DHCP 73,7705% aprovado. No VLSM /22, users fica /23 e servers e mgmt ficam sem espaço. O /21 usa 1120 e sobram 928.",
    h1: "Capacidade de VLAN /24, VLSM e escopo DHCP no escritório",
    eyebrow: "SUB-REDE",
    lead: "O planejador de VLAN abre com 180 usuários, 0,35 dispositivo extra por usuário, 25 de infraestrutura, 25% de crescimento e teto de 200 hosts. Esse padrão imprime utilização 65,9% e estado aprovado. VLSM e DHCP entram nas calculadoras próprias.",
    meta: ["VLAN 65,9%", "DHCP 73,7705%", "VLSM /22 sem espaço", "/21 com 54,69%"],
    toolName: "Planejador de capacidade de VLAN e IP",
    toolLead: "O padrão aberto da VLAN imprime 65,9% e aprovado. O VLSM /22 e o escopo DHCP são contas separadas, com os próprios padrões.",
    toolCta: "Abrir o planejador de VLAN e IP",
    tools: [
      { id: "subnet-calculator", label: "Calculadora de sub-rede IPv4" },
      { id: "vlan-ip-capacity-planner", label: "Planejador de capacidade de VLAN e IP" },
      { id: "dhcp-scope-capacity-calculator", label: "Calculadora de capacidade de escopo DHCP" }
    ],
    toc: [
      ["#overview", "Números do padrão aberto"],
      ["#formula", "Fórmula do padrão aberto"],
      ["#case", "Cenário VLSM /22, VLAN maior e DHCP /23"],
      ["#results", "Tabela de resultados"],
      ["#status", "Estado, aviso e risco"],
      ["#standards", "Normas e limiares"],
      ["#boundary", "Limite e comparação"]
    ],
    sections: [
      {
        id: "overview",
        h2: "Números do padrão aberto",
        html: `<p>O padrão aberto da VLAN usa 180 usuários, 0,35 extra por usuário, 25 de infraestrutura, 25% de crescimento, máximo 200 hosts por VLAN e VLAN inicial 100. A página imprime 335 hosts planejados, 2 VLANs /24 e utilização 65,9%, com estado aprovado.</p>
<p>O padrão aberto do DHCP usa prefixo /24, 10 reservas, 180 clientes no pico, lease de 8 h e limiar 80%. Imprime pool 244, utilização 73,7705%, 64 livres e estado aprovado.</p>
<p>A calculadora de sub-rede abre no modo IPv4. O VLSM do escritório é um cenário trabalhado, não o padrão aberto dessa página.</p>`
      },
      {
        id: "formula",
        h2: "Fórmula do padrão aberto",
        html: `<p>Os hosts planejados somam usuários, extras e infraestrutura, depois aplicam o crescimento. A quantidade de VLANs sobe até caber no teto de hosts. A utilização divide os hosts planejados pelos endereços úteis.</p>
<div class="guide-formula"><p>Hosts = teto de (180 × 1,35 + 25) × 1,25 = 335</p></div>
<div class="guide-formula"><p>2 VLANs /24 oferecem 254 × 2 = 508 úteis; utilização = 335 / 508 = 65,9%</p></div>
<div class="guide-formula"><p>DHCP /24: 254 úteis − 10 reservas = pool 244; 180 / 244 = 73,7705%</p></div>
<p>65,9% e 73,7705% ficam abaixo do limiar de 80% usado nessas páginas, então o padrão aberto aprova as duas contas.</p>`
      },
      {
        id: "case",
        h2: "Cenário VLSM /22, VLAN maior e DHCP /23",
        html: `<p>O VLSM alterado parte de um /22 de escritório com users, wifi, voip, servers e mgmt. Users recebe /23, wifi /24 e voip /24. Servers e mgmt ficam insufficient_space e o restante é 0.</p>
<p>O mesmo pedido num /21 cabe: usados 1120, restantes 928, utilização 54,69%.</p>
<p>A VLAN alterada planeja 736 hosts em 4 × /24 e imprime utilização 72,4%, ainda aprovada. O DHCP alterado em /23 imprime 85,7143% e aviso. O escopo VoIP alterado, /24 com lease de 24 h, imprime 73,1707% e aprovado.</p>`
      },
      {
        id: "results",
        h2: "Tabela de resultados",
        html: `<table><thead><tr><th>Linha</th><th>Entrada</th><th>Resultado impresso</th></tr></thead><tbody>
<tr><td>VLAN, padrão aberto</td><td>180 usuários, 25% crescimento, teto 200</td><td>335 hosts; 2 × /24; 65,9%; aprovado</td></tr>
<tr><td>VLAN, entrada alterada</td><td>736 hosts</td><td>4 × /24; 72,4%; aprovado</td></tr>
<tr><td>DHCP, padrão aberto</td><td>/24, 10 reservas, 180 clientes, 8 h</td><td>73,7705%; aprovado</td></tr>
<tr><td>DHCP, entrada alterada</td><td>/23, 20 reservas, 420 clientes</td><td>85,7143%; aviso</td></tr>
<tr><td>DHCP VoIP, entrada alterada</td><td>/24, lease 24 h</td><td>73,1707%; aprovado</td></tr>
<tr><td>VLSM, entrada alterada</td><td>Base /22</td><td>users /23; wifi /24; voip /24; servers e mgmt insufficient_space; restante 0</td></tr>
<tr><td>VLSM, entrada alterada</td><td>Base /21</td><td>Usados 1120; restantes 928; 54,69%</td></tr>
</tbody></table>`
      },
      {
        id: "status",
        h2: "Estado, aviso e risco",
        html: `<p>VLAN padrão 65,9% e VLAN alterada 72,4% ficam aprovadas. DHCP padrão 73,7705% e VoIP 73,1707% também. O /23 com 85,7143% passa do limiar 80% e gera aviso, mesmo com 70 endereços livres.</p>
<p>No /22 o risco é de espaço, não de percentual: servers e mgmt nem entram, e o restante fica 0. O /21 resolve o mesmo pedido com 54,69%.</p>`
      },
      {
        id: "standards",
        h2: "Normas e limiares",
        html: `<p>Um /24 tem 256 endereços e 254 hosts úteis depois de rede e broadcast. Um /23 tem 512 e 510 úteis. Um /22 tem 1024 endereços; um /21 tem 2048.</p>
<p>O limiar 80% do DHCP e o teto de hosts da VLAN são entradas de planejamento. Troque o prefixo ou o pool quando a utilização passar desse teto.</p>`
      },
      {
        id: "boundary",
        h2: "Limite e comparação",
        html: `<p>A utilização 65,9% da VLAN não substitui o VLSM. Um escritório pode caber em 2 × /24 no planejador e ainda assim estourar um /22 quando users, wifi, voip, servers e mgmt pedem blocos alinhados.</p>
<p>O DHCP /24 padrão aprova com 73,7705%. Isso não prova que o /23 do caso alterado cabe no mesmo limiar: 85,7143% gera aviso.</p>`
      }
    ],
    afterTable: "Feche o prefixo no VLSM, a quantidade de VLANs no planejador e o pool no escopo DHCP. As três contas usam o mesmo escritório e perguntas diferentes.",
    faq: [
      ["O que o padrão aberto da VLAN imprime?", "Com 180 usuários, 0,35 extra, 25 de infraestrutura e 25% de crescimento, a página imprime 335 hosts, 2 VLANs /24, utilização 65,9% e estado aprovado."],
      ["O /22 do escritório comporta servers e mgmt?", "Não. No VLSM /22, users fica /23, wifi /24 e voip /24. Servers e mgmt ficam insufficient_space e o restante é 0."],
      ["O /21 resolve o mesmo VLSM?", "Sim. A base /21 usa 1120 endereços, deixa 928 restantes e imprime utilização 54,69%."],
      ["Quando o DHCP gera aviso?", "O padrão /24 imprime 73,7705% e aprovado. O /23 alterado imprime 85,7143% e aviso. O VoIP com lease de 24 h imprime 73,1707% e aprovado."]
    ],
    hubReturn: `Parte do tópico de <a href="../../topics/ip-subnet-planning/">planejamento de sub-redes IP</a>.`,
    cardTitle: "VLAN /24, VLSM /22 e escopo DHCP do escritório",
    cardBlurb: "VLAN padrão 65,9% e DHCP 73,7705% aprovados. O /22 deixa servers e mgmt sem espaço; o /21 usa 54,69%.",
    searchIntent: "planejar VLAN /24, VLSM de escritório e capacidade de escopo DHCP",
    topicAnchor: "Caso de VLAN /24, VLSM e DHCP no escritório"
  },

  "poe-plus-24-ap-camera-switch-budget-case": {
    title: "PoE+ 24 APs e câmeras: orçamento do switch | NetEngineerLab",
    description: "Padrão PoE: 138,13 W e 86,33%, com aviso. 24 APs pedem 576 W, sobram 164 W e 77,84%. 36 câmeras de 16 W falham em 740 W e passam em 1000 W.",
    h1: "Orçamento PoE+ para 24 APs e câmeras no switch",
    eyebrow: "POE",
    lead: "A calculadora de orçamento PoE abre no preset de 8 câmeras: 160 W, 8 portas, 12,95 W, perda 10%, folga 20% e 802.3af. Esse padrão imprime 138,13 W exigidos, utilização 86,33% e aviso. Os 24 APs e as 36 câmeras são entradas alteradas.",
    meta: ["Padrão 138,13 W", "86,33% aviso", "24 APs 576 W", "802.3at"],
    toolName: "Calculadora de orçamento PoE",
    toolLead: "O padrão aberto é 8 câmeras em 160 W, 12,95 W cada, 802.3af. A página imprime 138,13 W e 86,33%, com aviso porque a utilização passa de 80%.",
    toolCta: "Abrir a calculadora de orçamento PoE",
    tools: [
      { id: "poe-power-budget-calculator", label: "Calculadora de orçamento PoE" },
      { id: "ip-camera-network-planner", label: "Planejador de rede de câmeras IP" },
      { id: "poe-voltage-drop-calculator", label: "Calculadora de queda de tensão PoE" }
    ],
    toc: [
      ["#overview", "Números do padrão aberto"],
      ["#formula", "Fórmula do padrão aberto"],
      ["#case", "Cenário de 24 APs e 36 câmeras"],
      ["#results", "Tabela de resultados"],
      ["#status", "Estado, aviso e risco"],
      ["#standards", "Normas e limiares"],
      ["#boundary", "Limite e comparação"]
    ],
    sections: [
      {
        id: "overview",
        h2: "Números do padrão aberto",
        html: `<p>O padrão aberto do orçamento PoE é o preset de 8 câmeras fixas: orçamento 160 W, 8 portas, 8 dispositivos, 12,95 W, perda de cabo 10%, folga 20% e norma 802.3af. A página imprime 138,13 W exigidos, utilização 86,33% e aviso.</p>
<p>O padrão aberto do planejador de câmeras usa 2 MP, 15 fps, 100 câmeras, H.265, 30 dias e RAID nenhum. Imprime 0,72 Mbps por câmera, 933,12 GB/dia e 27,9936 TB.</p>
<p>A queda de tensão é outra página. O padrão aberto dessa calculadora imprime 45,64 V na ponta.</p>`
      },
      {
        id: "formula",
        h2: "Fórmula do padrão aberto",
        html: `<p>A potência na fonte divide os watts do PD por 1 menos a perda do cabo. O orçamento exigido multiplica essa fonte pela quantidade e pela folga.</p>
<div class="guide-formula"><p>Fonte por câmera = 12,95 / (1 − 0,10) = 14,3889 W</p></div>
<div class="guide-formula"><p>Carga = 14,3889 × 8 = 115,11 W</p></div>
<div class="guide-formula"><p>Orçamento exigido = 115,11 × 1,20 = 138,13 W</p></div>
<div class="guide-formula"><p>Utilização = 138,13 / 160 = 86,33%</p></div>
<p>Como 86,33% passa de 80%, o padrão aberto avisa, mesmo com portas, orçamento e classe 802.3af ainda válidos.</p>`
      },
      {
        id: "case",
        h2: "Cenário de 24 APs e 36 câmeras",
        html: `<p>A entrada alterada de 24 APs usa switch de 740 W, 18 W por AP, perda 10%, folga 20% e 802.3at. Imprime 576 W exigidos, 164 W restantes, utilização 77,84%, máximo 30 dispositivos e estado aprovado.</p>
<p>Outra entrada alterada coloca 36 câmeras de 16 W no mesmo 740 W: o orçamento exigido é 768 W e o estado falha. No switch de 1000 W, as mesmas 36 câmeras imprimem 76,8% e aprovado.</p>
<p>No planejador de câmeras, a entrada alterada usa 12 câmeras de 4 MP, RAID 6 e discos de 8 TB. Imprime 1,44 Mbps, 223,9488 GB/dia, 6,718 TB úteis e array de 16 TB.</p>`
      },
      {
        id: "results",
        h2: "Tabela de resultados",
        html: `<table><thead><tr><th>Linha</th><th>Entrada</th><th>Resultado impresso</th></tr></thead><tbody>
<tr><td>PoE, padrão aberto</td><td>8 × 12,95 W, 160 W, 802.3af</td><td>138,13 W; 86,33%; aviso</td></tr>
<tr><td>PoE, entrada alterada</td><td>24 APs, 740 W, 802.3at</td><td>576 W; restam 164 W; 77,84%; máximo 30; aprovado</td></tr>
<tr><td>PoE, entrada alterada</td><td>36 × 16 W em 740 W</td><td>Exigido 768 W; falha</td></tr>
<tr><td>PoE, entrada alterada</td><td>36 × 16 W em 1000 W</td><td>76,8%; aprovado</td></tr>
<tr><td>Câmeras, padrão aberto</td><td>100 × 2 MP, RAID nenhum</td><td>0,72 Mbps; 933,12 GB/dia; 27,9936 TB</td></tr>
<tr><td>Câmeras, entrada alterada</td><td>12 × 4 MP, RAID 6</td><td>1,44 Mbps; 223,9488 GB/dia; 6,718 TB; array 16 TB</td></tr>
<tr><td>Tensão, padrão aberto</td><td>Página separada</td><td>45,64 V</td></tr>
</tbody></table>`
      },
      {
        id: "status",
        h2: "Estado, aviso e risco",
        html: `<p>O padrão de 8 câmeras avisa porque 86,33% passa de 80%, embora 138,13 W ainda caibam em 160 W. Os 24 APs em 740 W aprovam com 77,84% e folga de 164 W.</p>
<p>36 × 16 W pedem 768 W. Em 740 W a conta falha. Em 1000 W a utilização cai para 76,8% e aprova. Watts do switch não substituem a tensão na ponta: o padrão da outra página é 45,64 V.</p>`
      },
      {
        id: "standards",
        h2: "Normas e limiares",
        html: `<p>IEEE 802.3af entrega até 15,4 W na porta e 12,95 W no PD. IEEE 802.3at, o PoE+, entrega até 30 W na porta e 25,5 W no PD. Os 24 APs deste caso usam 802.3at.</p>
<p>A perda de 10% e a folga de 20% são entradas de planejamento. A utilização acima de 80% gera aviso mesmo quando o orçamento ainda fecha.</p>`
      },
      {
        id: "boundary",
        h2: "Limite e comparação",
        html: `<p>O orçamento PoE não imprime bitrate. O planejador de câmeras imprime 0,72 Mbps no padrão e 1,44 Mbps no caso de 4 MP. Os dois números convivem no mesmo switch e respondem perguntas diferentes.</p>
<p>A tensão de 45,64 V também fica fora do orçamento de watts. Um switch com 164 W livres ainda pode ter cabo longo demais; essa conferência é da calculadora de queda de tensão.</p>`
      }
    ],
    afterTable: "Feche watts no orçamento PoE, bitrate e disco no planejador de câmeras e tensão na ponta na calculadora de queda.",
    faq: [
      ["O que o padrão aberto do orçamento PoE imprime?", "O preset de 8 câmeras imprime 138,13 W exigidos, utilização 86,33% e aviso."],
      ["Os 24 APs cabem no switch de 740 W?", "Sim. A entrada alterada imprime 576 W exigidos, 164 W restantes, 77,84%, máximo 30 e estado aprovado, em 802.3at."],
      ["36 câmeras de 16 W cabem em 740 W?", "Não. O orçamento exigido é 768 W e o estado falha. No switch de 1000 W a utilização é 76,8% e o estado aprova."],
      ["O que o planejador de câmeras imprime no padrão e no caso de 4 MP?", "O padrão imprime 0,72 Mbps, 933,12 GB/dia, 27,9936 TB e RAID nenhum. O caso alterado de 12 × 4 MP em RAID 6 imprime 1,44 Mbps, 223,9488 GB/dia, 6,718 TB e array de 16 TB. A tensão padrão, em outra página, é 45,64 V."]
    ],
    hubReturn: `Parte do tópico de <a href="../../topics/ip-camera-network-bandwidth-poe/">largura de banda e PoE de câmeras IP</a>.`,
    cardTitle: "PoE+ para 24 APs e câmeras: 576 W e 768 W",
    cardBlurb: "Padrão: 138,13 W e 86,33% com aviso. 24 APs pedem 576 W e aprovam. 36 × 16 W falham em 740 W e passam em 1000 W.",
    searchIntent: "dimensionar orçamento PoE+ para 24 access points e câmeras no switch",
    topicAnchor: "Caso de orçamento PoE+ para 24 APs e câmeras"
  },

  "microwave-15km-18ghz-rain-fade-fresnel-case": {
    title: "Micro-ondas 15 km 18 GHz: chuva e Fresnel | NetEngineerLab",
    description: "Padrão Fresnel: FSPL 126,42 dB e folga 18,53 m. Em 18 GHz e 15 km, FSPL 141,07 dB. Margem 32 dB: 99,9936%. Margem 22 dB: 99,9828% e falha.",
    h1: "Enlace de micro-ondas 15 km em 18 GHz: Fresnel e chuva",
    eyebrow: "MICRO-ONDAS",
    lead: "A calculadora de Fresnel e FSPL abre em 5 GHz, 10 km, antenas a 30 m e obstáculo de 10 m no meio. Esse padrão imprime FSPL 126,42 dB, folga 18,53 m e estado aprovado. O salto de 15 km em 18 GHz e a chuva são entradas e páginas à parte.",
    meta: ["FSPL 126,42 dB", "Folga 18,53 m", "15 km FSPL 141,07 dB", "Chuva 99,999%"],
    toolName: "Calculadora de zona de Fresnel e FSPL",
    toolLead: "O padrão aberto é 5 GHz, 10 km, 30 m / 30 m, obstáculo a 5 km com 10 m e fator k 1,333. Anote FSPL e folga antes de mudar frequência e distância.",
    toolCta: "Abrir a calculadora de Fresnel e FSPL",
    tools: [
      { id: "rf-fresnel-zone-fspl-calculator", label: "Calculadora de Fresnel e FSPL" },
      { id: "microwave-rain-fade-availability-calculator", label: "Calculadora de chuva em micro-ondas" }
    ],
    toc: [
      ["#overview", "Números do padrão aberto"],
      ["#formula", "Fórmula do padrão aberto"],
      ["#case", "Cenário de 15 km em 18 GHz com chuva"],
      ["#results", "Tabela de resultados"],
      ["#status", "Estado, aviso e risco"],
      ["#standards", "Normas e limiares"],
      ["#boundary", "Limite e comparação"]
    ],
    sections: [
      {
        id: "overview",
        h2: "Números do padrão aberto",
        html: `<p>O padrão aberto da Fresnel usa 5 GHz, 10 km, Tx e Rx a 30 m, obstáculo a 5 km com 10 m de altura e k = 1,333. A página imprime FSPL 126,42 dB, folga líquida 18,53 m e estado aprovado.</p>
<p>O padrão aberto da chuva usa 18 GHz, 5 km, polarização vertical, 42 mm/h, margem 28 dB e alvo 99,99%. Imprime disponibilidade 99,999% e estado aprovado.</p>`
      },
      {
        id: "formula",
        h2: "Fórmula do padrão aberto",
        html: `<p>A FSPL cresce com frequência e distância. A folga líquida desconta o obstáculo, o bojo da Terra e a fração de 60% da primeira zona de Fresnel.</p>
<div class="guide-formula"><p>FSPL padrão = 126,42 dB em 5 GHz e 10 km</p></div>
<div class="guide-formula"><p>Folga líquida padrão = 18,53 m, acima da clearance de 60%</p></div>
<p>Na chuva, a disponibilidade sai da atenuação específica, do caminho efetivo e da margem de fading. O padrão de 5 km com margem 28 dB imprime 99,999%.</p>`
      },
      {
        id: "case",
        h2: "Cenário de 15 km em 18 GHz com chuva",
        html: `<p>A entrada alterada da Fresnel sobe para 18 GHz e 15 km, com antenas a 40 m e obstáculo de 12 m no meio. Imprime FSPL 141,07 dB, folga 24,69 m e estado aprovado.</p>
<p>A entrada alterada da chuva alonga o salto para 15 km e sobe a margem para 32 dB. Imprime 99,9936% e aprovado, ainda acima do alvo 99,99%.</p>
<p>Se a margem cair para 22 dB no mesmo salto de 15 km, a disponibilidade cai para 99,9828% e o estado falha, porque fica abaixo de 99,99%.</p>`
      },
      {
        id: "results",
        h2: "Tabela de resultados",
        html: `<table><thead><tr><th>Linha</th><th>Entrada</th><th>Resultado impresso</th></tr></thead><tbody>
<tr><td>Fresnel, padrão aberto</td><td>5 GHz, 10 km</td><td>FSPL 126,42 dB; folga 18,53 m; aprovado</td></tr>
<tr><td>Fresnel, entrada alterada</td><td>18 GHz, 15 km</td><td>FSPL 141,07 dB; folga 24,69 m; aprovado</td></tr>
<tr><td>Chuva, padrão aberto</td><td>18 GHz, 5 km, margem 28 dB</td><td>99,999%; aprovado</td></tr>
<tr><td>Chuva, entrada alterada</td><td>15 km, margem 32 dB</td><td>99,9936%; aprovado</td></tr>
<tr><td>Chuva, entrada alterada</td><td>15 km, margem 22 dB</td><td>99,9828%; falha</td></tr>
</tbody></table>`
      },
      {
        id: "status",
        h2: "Estado, aviso e risco",
        html: `<p>Fresnel padrão e Fresnel de 15 km ficam aprovados: a folga 18,53 m e a folga 24,69 m cobrem o critério da página. FSPL maior no salto longo não reprova a clearance.</p>
<p>A chuva padrão 99,999% e o caso de 15 km com margem 32 dB, 99,9936%, ficam aprovados contra 99,99%. Margem 22 dB no mesmo 15 km imprime 99,9828% e falha. O risco é tratar clearance óptica como se fosse margem de chuva.</p>`
      },
      {
        id: "standards",
        h2: "Normas e limiares",
        html: `<p>A clearance de 60% da primeira zona de Fresnel é o critério de planejamento da calculadora. O fator k 1,333 representa o raio efetivo usual da Terra.</p>
<p>A disponibilidade de chuva segue o modelo ITU usado pela página, com taxa 42 mm/h no padrão. O alvo 99,99% é a entrada de comparação: abaixo disso a página falha.</p>`
      },
      {
        id: "boundary",
        h2: "Limite e comparação",
        html: `<p>FSPL 141,07 dB e folga 24,69 m descrevem o salto de 15 km em espaço livre e clearance. Não incluem atenuação de chuva.</p>
<p>A chuva no mesmo 15 km depende da margem: 32 dB imprime 99,9936% e aprova; 22 dB imprime 99,9828% e falha. As duas calculadoras fecham o enlace juntas.</p>`
      }
    ],
    afterTable: "Confira FSPL e Fresnel na primeira página e a disponibilidade de chuva na segunda. Margem de fading e clearance são contas diferentes.",
    faq: [
      ["O que o padrão aberto da Fresnel imprime?", "Com 5 GHz e 10 km, a página imprime FSPL 126,42 dB, folga 18,53 m e estado aprovado."],
      ["O salto de 15 km em 18 GHz ainda tem clearance?", "Sim. A entrada alterada imprime FSPL 141,07 dB, folga 24,69 m e estado aprovado."],
      ["Qual é a disponibilidade de chuva no padrão e em 15 km?", "O padrão imprime 99,999% e aprovado. Em 15 km com margem 32 dB, a página imprime 99,9936% e aprovado."],
      ["Quando a chuva em 15 km falha?", "Com margem 22 dB, a disponibilidade cai para 99,9828% e o estado falha, abaixo do alvo 99,99%."]
    ],
    hubReturn: `Parte do tópico de <a href="../../topics/microwave-point-to-point-links/">enlaces de micro-ondas ponto a ponto</a>.`,
    cardTitle: "Micro-ondas 15 km em 18 GHz: Fresnel e chuva",
    cardBlurb: "Padrão: FSPL 126,42 dB e folga 18,53 m. Em 15 km, FSPL 141,07 dB. Chuva com margem 32 dB: 99,9936%; com 22 dB: falha.",
    searchIntent: "calcular Fresnel FSPL e disponibilidade de chuva em micro-ondas 15 km 18 GHz",
    topicAnchor: "Caso de micro-ondas 15 km em 18 GHz com chuva e Fresnel"
  },

  "siem-500-devices-syslog-netflow-storage-case": {
    title: "SIEM 500 dispositivos: syslog, NetFlow, SNMP | NetEngineerLab",
    description: "Syslog padrão: 1000 EPS, 1,6 Mbps e 0,7776 TB. Caso 4000 EPS: 7,04 Mbps e 3,4214 TB. NetFlow padrão 3,84 Mbps. SNMP de 500 dispositivos: 96000 OID.",
    h1: "Armazenamento SIEM para 500 dispositivos: syslog, NetFlow e SNMP",
    eyebrow: "SIEM",
    lead: "A calculadora de syslog abre com 50 dispositivos, 20 EPS cada, 200 bytes, compressão 2 e retenção 90 dias. Esse padrão imprime 1000 EPS, 1,6 Mbps e 0,7776 TB. O caso de 500 dispositivos é uma entrada alterada. NetFlow e SNMP ficam em páginas próprias.",
    meta: ["1000 EPS", "1,6 Mbps", "0,7776 TB", "SNMP 500 dispositivos"],
    toolName: "Calculadora de armazenamento EPS de syslog",
    toolLead: "O padrão aberto é 50 dispositivos, 20 EPS, 200 bytes, compressão 2 e 90 dias. Anote EPS, Mbps e TB antes de subir para 500 dispositivos.",
    toolCta: "Abrir a calculadora de syslog",
    tools: [
      { id: "syslog-eps-storage-calculator", label: "Calculadora de armazenamento EPS de syslog" },
      { id: "netflow-ipfix-storage-calculator", label: "Calculadora de armazenamento NetFlow e IPFIX" },
      { id: "snmp-polling-capacity-calculator", label: "Calculadora de capacidade de polling SNMP" }
    ],
    toc: [
      ["#overview", "Números do padrão aberto"],
      ["#formula", "Fórmula do padrão aberto"],
      ["#case", "Cenário de 500 dispositivos"],
      ["#results", "Tabela de resultados"],
      ["#status", "Estado, aviso e risco"],
      ["#standards", "Normas e limiares"],
      ["#boundary", "Limite e comparação"]
    ],
    sections: [
      {
        id: "overview",
        h2: "Números do padrão aberto",
        html: `<p>O padrão aberto do syslog usa 50 dispositivos, 20 EPS por dispositivo, mensagem de 200 bytes, compressão 2 e retenção 90 dias. A página imprime 1000 EPS, ingestão 1,6 Mbps e 0,7776 TB.</p>
<p>O padrão aberto do NetFlow usa 10000 fluxos/s, 48 bytes, compressão 2 e 30 dias. Imprime 3,84 Mbps e 0,62208 TB.</p>
<p>O padrão aberto do SNMP já é o caso de 500 dispositivos: 96000 OID, 1600 OID/s, 2285,7143 OID/s exigidos, 1,024 Mbps e 11,0592 GB/dia.</p>`
      },
      {
        id: "formula",
        h2: "Fórmula do padrão aberto",
        html: `<p>O EPS total multiplica dispositivos por EPS unitário. A ingestão converte EPS × bytes × 8 em Mbps. O disco aplica compressão e retenção.</p>
<div class="guide-formula"><p>EPS = 50 × 20 = 1000</p></div>
<div class="guide-formula"><p>Ingestão = 1000 × 200 × 8 / 10^6 = 1,6 Mbps</p></div>
<div class="guide-formula"><p>Bruto diário = 1000 × 200 × 86400 / 10^9 = 17,28 GB; comprimido = 8,64 GB</p></div>
<div class="guide-formula"><p>Retenção = 8,64 × 90 = 777,6 GB = 0,7776 TB</p></div>
<p>O NetFlow padrão segue a mesma ideia com 10000 × 48 × 8 = 3,84 Mbps e 0,62208 TB em 30 dias. O SNMP padrão soma 500 × 24 × 8 = 96000 OID.</p>`
      },
      {
        id: "case",
        h2: "Cenário de 500 dispositivos",
        html: `<p>A entrada alterada do syslog sobe para 500 dispositivos, 8 EPS, 220 bytes, compressão 2 e 90 dias. Imprime 4000 EPS, 7,04 Mbps e 3,4214 TB.</p>
<p>A entrada alterada do NetFlow sobe para 25000 fluxos/s, 64 bytes, compressão 2 e 90 dias. Imprime 12,8 Mbps e 6,2208 TB.</p>
<p>O SNMP permanece no padrão de 500 dispositivos: 96000 OID por ciclo, 1600 OID/s médios, 2285,7143 OID/s exigidos com janela de 70%, 1,024 Mbps e 11,0592 GB/dia.</p>`
      },
      {
        id: "results",
        h2: "Tabela de resultados",
        html: `<table><thead><tr><th>Linha</th><th>Entrada</th><th>Resultado impresso</th></tr></thead><tbody>
<tr><td>Syslog, padrão aberto</td><td>50 × 20 EPS, 200 B, 90 dias</td><td>1000 EPS; 1,6 Mbps; 0,7776 TB</td></tr>
<tr><td>Syslog, entrada alterada</td><td>500 dispositivos, 8 EPS, 220 B, 90 dias</td><td>4000 EPS; 7,04 Mbps; 3,4214 TB</td></tr>
<tr><td>NetFlow, padrão aberto</td><td>10000 fluxos/s, 48 B, 30 dias</td><td>3,84 Mbps; 0,62208 TB</td></tr>
<tr><td>NetFlow, entrada alterada</td><td>25000 fluxos/s, 64 B, 90 dias</td><td>12,8 Mbps; 6,2208 TB</td></tr>
<tr><td>SNMP, padrão aberto</td><td>500 dispositivos</td><td>96000 OID; 1600 OID/s; 2285,7143 exigidos; 1,024 Mbps; 11,0592 GB/dia</td></tr>
</tbody></table>`
      },
      {
        id: "status",
        h2: "Estado, aviso e risco",
        html: `<p>As três calculadoras imprimem volume e taxa. O risco é somar syslog, NetFlow e SNMP como se fossem o mesmo disco e o mesmo coletor.</p>
<p>No caso de 500 dispositivos, o syslog sozinho pede 3,4214 TB em 90 dias e o NetFlow pede 6,2208 TB. O SNMP acrescenta 11,0592 GB/dia de polling, uma ordem de grandeza menor, mas com taxa de OID que o coletor precisa sustentar.</p>`
      },
      {
        id: "standards",
        h2: "Normas e limiares",
        html: `<p>Syslog, NetFlow / IPFIX e SNMP são fontes distintas. A compressão 2 e as retenções de 90 ou 30 dias são entradas das calculadoras, não um prazo normativo único.</p>
<p>O SNMP padrão usa intervalo de 60 s, 24 itens, 8 OID por item e janela alvo de 70%. Por isso 1600 OID/s médios pedem 2285,7143 OID/s de capacidade.</p>`
      },
      {
        id: "boundary",
        h2: "Limite e comparação",
        html: `<p>1000 EPS e 0,7776 TB descrevem só o padrão de syslog. Não cubra 500 dispositivos com esse disco: a entrada alterada imprime 4000 EPS e 3,4214 TB.</p>
<p>NetFlow e SNMP não saem da calculadora de syslog. Some as três retenções depois de ler cada página: 3,4214 TB, 6,2208 TB e o volume diário SNMP de 11,0592 GB.</p>`
      }
    ],
    afterTable: "Dimensione syslog, NetFlow e SNMP em páginas separadas e só então some disco e banda do coletor.",
    faq: [
      ["O que o padrão aberto do syslog imprime?", "Com 50 dispositivos e 20 EPS, a página imprime 1000 EPS, 1,6 Mbps e 0,7776 TB em 90 dias."],
      ["O que muda com 500 dispositivos no syslog?", "A entrada alterada imprime 4000 EPS, 7,04 Mbps e 3,4214 TB."],
      ["Quais são os números de NetFlow no padrão e no caso alterado?", "O padrão imprime 3,84 Mbps e 0,62208 TB. A entrada alterada imprime 12,8 Mbps e 6,2208 TB."],
      ["O que o SNMP padrão de 500 dispositivos imprime?", "96000 OID, 1600 OID/s, 2285,7143 OID/s exigidos, 1,024 Mbps e 11,0592 GB/dia."]
    ],
    hubReturn: `Parte do tópico de <a href="../../topics/network-monitoring-observability/">monitoramento e observabilidade de rede</a>.`,
    cardTitle: "SIEM 500 dispositivos: syslog, NetFlow e SNMP",
    cardBlurb: "Syslog padrão: 1000 EPS e 0,7776 TB. Com 500 dispositivos: 4000 EPS e 3,4214 TB. NetFlow alterado: 6,2208 TB.",
    searchIntent: "dimensionar armazenamento SIEM de 500 dispositivos para syslog NetFlow e SNMP",
    topicAnchor: "Caso SIEM de 500 dispositivos com syslog, NetFlow e SNMP"
  }
};

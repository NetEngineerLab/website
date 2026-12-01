window.NEL_BATTERY_PRESETS={
  version:"1.1.1",
  note:"Editable engineering presets. Final design must use the selected battery manufacturer's discharge tables, end voltage, temperature data and BMS limits.",
  batteries:{
    vrla2v:{
      label:{en:"2 V VRLA telecom cells",zh:"2V通信型VRLA电池",id:"Sel VRLA telekomunikasi 2 V",pt:"Células VRLA de telecom de 2 V"},
      chemistry:"lead-acid",
      nominalCellV:2.00,floatCellV:2.23,startCellV:2.10,cutoffCellV:1.80,
      seriesCells:24,capacityAh:300,ratedHours:10,peukertExponent:1.12,
      dodPct:80,agePct:80,tempPct:90,curvePct:100,pathEfficiencyPct:98
    },
    flooded2v:{
      label:{en:"2 V vented lead-acid cells",zh:"2V固定型开口铅酸电池",id:"Sel timbal-asam terbuka 2 V",pt:"Células chumbo-ácido ventiladas de 2 V"},
      chemistry:"lead-acid",
      nominalCellV:2.00,floatCellV:2.23,startCellV:2.10,cutoffCellV:1.80,
      seriesCells:24,capacityAh:500,ratedHours:10,peukertExponent:1.10,
      dodPct:80,agePct:80,tempPct:95,curvePct:100,pathEfficiencyPct:98
    },
    lifepo4_15s:{
      label:{en:"48 V-class LiFePO₄ module (15S reference)",zh:"48V级磷酸铁锂模块（15串参考）",id:"Modul LiFePO₄ kelas 48 V (acuan 15 seri)",pt:"Módulo LiFePO₄ classe 48 V (referência 15S)"},
      chemistry:"lifepo4",
      nominalCellV:3.20,floatCellV:3.50,startCellV:3.35,cutoffCellV:2.80,
      seriesCells:15,capacityAh:100,ratedHours:1,peukertExponent:1.03,
      dodPct:90,agePct:80,tempPct:95,curvePct:100,pathEfficiencyPct:97
    },
    custom:{
      label:{en:"Custom battery bank",zh:"自定义电池组",id:"Bank baterai kustom",pt:"Banco de baterias personalizado"},
      chemistry:"custom",
      nominalCellV:2.00,floatCellV:2.23,startCellV:2.10,cutoffCellV:1.80,
      seriesCells:24,capacityAh:300,ratedHours:10,peukertExponent:1.10,
      dodPct:80,agePct:80,tempPct:90,curvePct:100,pathEfficiencyPct:98
    }
  },
  equipment:[
    {id:"olt-small",label:{en:"Compact OLT / access shelf",zh:"小型OLT/接入机框",id:"OLT ringkas / rak akses",pt:"OLT compacta / prateleira de acesso"},amps:5.2},
    {id:"olt-chassis",label:{en:"OLT chassis",zh:"OLT主机框",id:"Sasis OLT",pt:"Chassi de OLT"},amps:16.7},
    {id:"bbu",label:{en:"BBU / baseband unit",zh:"BBU/基带单元",id:"BBU / unit baseband",pt:"BBU / unidade de banda base"},amps:25.0},
    {id:"transport",label:{en:"Optical transport shelf",zh:"光传输设备机框",id:"Rak transport optik",pt:"Prateleira de transporte óptico"},amps:6.3},
    {id:"core-switch",label:{en:"Core switch / router",zh:"核心交换机/路由器",id:"Switch / router inti",pt:"Switch / roteador de núcleo"},amps:37.5},
    {id:"mse-bng",label:{en:"MSE / BNG / BRAS",zh:"MSE/BNG/BRAS",id:"MSE / BNG / BRAS",pt:"MSE / BNG / BRAS"},amps:6.30},
    {id:"monitor",label:{en:"Environment monitoring and auxiliaries",zh:"动环监控及辅助负载",id:"Pemantauan lingkungan dan beban bantu",pt:"Monitoramento ambiental e cargas auxiliares"},amps:2.1},
    {id:"custom",label:{en:"Custom equipment",zh:"自定义设备",id:"Peralatan kustom",pt:"Equipamento personalizado"},amps:0}
  ]
};
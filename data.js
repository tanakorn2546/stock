window.WAREHOUSE_DATA = {
  KEY: "wh-stock-v4-qty",
  LEGACY_KEYS: ["wh-stock-v3-nosn", "wh-stock-v2"],
  FIELDS: ["wh", "block", "shelf", "grp", "type", "brand", "model", "prod"],

  // 1. โกดัง
  WAREHOUSES: ["WAREHOUSE 1", "WAREHOUSE 2"],

  // โครงสร้างโซนสำหรับวาดผัง 3 มิติให้ตรงพื้นที่จริง
  ZONES: {
    "WAREHOUSE 1": [
      {
        id: "wh1-std",
        label: "โซนล็อคมาตรฐาน (A – L)",
        gridClass: "",
        blocks: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L"]
      },
      {
        id: "wh1-solar",
        label: "โซน Solar Cell",
        gridClass: "solar-grid",
        blocks: ["Solar A", "Solar Aiko", "Solar B", "Solar C", "Solar D", "Solar Jinko"]
      }
    ],
    "WAREHOUSE 2": [
      {
        id: "wh2-upper",
        label: "ชั้น 2 (2A – 2N)",
        gridClass: "upper-grid",
        isUpperDeck: true,
        blocks: ["2A", "2B", "2C", "2D", "2E", "2F", "2G", "2H", "2I", "2J", "2K", "2L", "2M", "2N"]
      },
      {
        id: "wh2-center",
        label: "โซนตรงกลาง (AA – HH)",
        gridClass: "center-grid",
        isCenterZone: true,
        blocks: ["AA", "BB", "CC", "DD", "EE", "FF", "GG", "HH"]
      },
      {
        id: "wh2-ground",
        label: "ชั้นล่าง (A – O)",
        gridClass: "ground-grid",
        blocks: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O"]
      }
    ]
  },

  // 2. ล็อค / Block ชั้นวางทั้งหมด (สำหรับช่องตัวเลือก Datalist)
  BLOCKS: {
    "WAREHOUSE 1": [
      "A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L",
      "Solar A", "Solar Aiko", "Solar B", "Solar C", "Solar D", "Solar Jinko"
    ],
    "WAREHOUSE 2": [
      // ชั้นล่าง
      "A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O",
      // ตรงกลาง
      "AA", "BB", "CC", "DD", "EE", "FF", "GG", "HH",
      // ชั้น 2
      "2A", "2B", "2C", "2D", "2E", "2F", "2G", "2H", "2I", "2J", "2K", "2L", "2M", "2N"
    ]
  },

  // 3. ชั้นวาง
  SHELVES: ["L1", "L2", "L3", "R1", "R2", "R3", "1", "2", "3"],

  // 4. กลุ่ม
  GROUPS: [
    "แอร์",
    "Solar cell Klink",
    "Solar Cell Solartouch",
    "กล่องวงจรปิด",
    "งานบริการ",
    "ประกอบตู้",
    "สายไฟ",
    "อุปกรณ์ติดตั้งแอร์",
    "เครื่องทำน้ำอุ่น",
    "เครื่องมือช่าง+อะไหล่",
    "แอร์ Ship to",
    "โซล่าเซลล์"
  ],

  // 5. ประเภท
  TYPES: [
    "แอร์ติดผนัง (Wall Type)",
    "งานโปรเจค",
    "แอร์ฝังในฝ้า (Cassette Type)",
    "แอร์แขวนใต้ฝ้า (Ceiling Type)",
    "แอร์ตู้ตั้งพื้น (Floor Standing Type)",
    "แอร์เปลือยท่อลม (Duct Type)"
  ],

  // 6. ยี่ห้อ
  BRANDS: [
    "Aufit by Aux", "AUX", "Candy", "Carrier", "Central", "Daikin",
    "Haier", "Hisense", "LG", "Midea", "Mitsubishi Electric",
    "Mitsubishi Heavy Duty", "Saijo Denki", "Samsung", "TCL", "Toshiba"
  ],

  // 7. รุ่น (ผูกตามยี่ห้อ)
  MODELS: {
    "Toshiba": ["Inverter", "Magic Cool Plus (Fix Speed)"],
    "TCL": [
      "BreezeIN (Inverter WiFi)", "BreezeIN Premium (Inverter WiFi)", "F1 (Inverter)",
      "Fresh in 2.0 (Inverter WiFi)", "iFFALCON (Inverter)", "MFS Series Miracle (Fix Speed)",
      "SaveIN (Inverter)", "T-PRO S (Inverter WiFi)", "T-PRO WD ★ (Inverter WiFi)",
      "VoxIN Series (Inverter WiFi)", "WDX Series Elite AI (Inverter)", "XAL (Inverter)"
    ],
    "Samsung": ["Eco (Inverter)"],
    "Saijo Denki": [
      "PM 2.5 Killer (FixSpeed)", "PM 2.5 Killer (Inverter)",
      "Smart Cool SWG (FixSpeed)", "Sure (Inverter)", "Turbo A.P.S. (Fix Speed)"
    ],
    "Mitsubishi Heavy Duty": [
      "CXV (Fix Speed)", "CYV (Fix Speed)", "YA-W1 Series FUYU (Inverter)",
      "YYM Series HARU (Inverter)", "YYP Series HOSHI (Inverter)", "YYS Series YUKI (Inverter)"
    ],
    "Mitsubishi Electric": [
      "GZ Series (Inverter)", "JY Series (Inverter)", "KA Series (Inverter)",
      "KY Series HAPPY (Inverter)", "XY Series (Inverter)"
    ],
    "Midea": [
      "All EASY Pro (Inverter)", "Celest Series (Inverter)", "ECO EASY 2 (Inverter)",
      "ICY EASY (Inverter)", "mPro EASY (Inverter)", "NUMEN Series (Inverter)",
      "Storm Easy (Fix Speed)", "TORNADO EASY (Fix Speed)"
    ],
    "LG": ["IKR Series (Inverter)", "ISB Series (Inverter)", "ISC Series (Inverter)", "S Series (Inverter)"],
    "Haier": ["CQ Series (Fix Speed)", "QEM Series (Fix Speed)", "VQ Series (Inverter)", "VRWA Series (Inverter)"],
    "Daikin": [
      "FAVF (Inverter)", "FTKB-AV2S (Inverter)", "FTKB-ZV2S (Inverter)",
      "FTKE (Inverter)", "FTKF (Inverter)", "FTKM (Inverter WiFi)",
      "FTKQ (Inverter)", "FTKZ (Inverter WiFi)", "FTM Smash II (Fix Speed)"
    ],
    "Central": ["IVJS Series (Inverter)", "IVM Series (Inverter)", "JSFE Series (Fix Speed)", "MFE Series (Fix Speed)"],
    "Carrier": [
      "Copper 10 (Inverter)", "Copper 11 (Inverter WiFi)", "Copper 7 (Fix Speed)",
      "Copper 8 (Fix Speed)", "COPPER ION (Inverter WiFi)", "I on 10 (Inverter)",
      "I on 7 (Fix Speed)", "ION Strike (Inverter)", "TECH S (Fix Speed)", "TECH V (Inverter)",
      "X-Inverter Plus (ขาว)", "X-Inverter Plus (ชมพู)", "X-Inverter Plus (ดำ)",
      "X-Inverter Plus (ส้ม)", "X-Inverter Plus (เขียว)"
    ],
    "Candy": ["Fix Speed", "Inverter"],
    "AUX": ["MA , C Series (Inverter)", "MA-3S Series (Inverter) ★★★", "ME Series (Inverter) ★", "CA Series (Inverter)"],
    "Aufit by Aux": ["NEO COOL (Inverter)"],
    "Hisense": [
      "CE Series (Inverter)", "DJ Series (Fix Speed)", "KC Series (Inverter)",
      "KD Series (Inverter)", "LB Series (Inverter)", "TG Series (Inverter)",
      "UA series (Inverter)", "X6 Series (Inverter WiFi)"
    ]
  },

  // 8. สินค้า (ผูกตาม ยี่ห้อ|รุ่น)
  PRODUCTS: {
    "Toshiba|Inverter": [
      "RAS-10B2KCVG-T 9200 BTU (ท่อ 2/3)",
      "RAS-13B2KCVG-T 12000 BTU (ท่อ 2/3)",
      "RAS-16B2KCVG-T 15000 BTU (ท่อ 2/4)",
      "RAS-18B2KCVG-T 18000 BTU (ท่อ 2/4)",
      "RAS-24B2KCVG-T 20400 BTU (ท่อ 2/4)"
    ],
    "Toshiba|Magic Cool Plus (Fix Speed)": [
      "RAS-10S4KG-T 9000 BTU (ท่อ Carrier 2/3)",
      "RAS-13S4KG-T 12000 BTU (ท่อ Carrier 2/3)",
      "RAS-18S4KG-T 18000 BTU (ท่อ Carrier 2/4)",
      "RAS-24S4KG-T 24000 BTU (ท่อ Carrier 2/5)"
    ],
    "TCL|WDX Series Elite AI (Inverter)": [
      "T-WDX10 9500 BTU",
      "T-WDX13 12510 BTU",
      "T-WDX19 18940 BTU",
      "T-WDX25 24200 BTU"
    ],
    "TCL|XAL (Inverter)": [
      "WDP 19 17212 BTU",
      "XA 13 12000 BTU",
      "XA 19 17757 BTU",
      "XAL 09 9000 BTU",
      "XAL 12 12000 BTU",
      "XAL 18 17810 BTU",
      "XAL 19 18000 BTU",
      "XAL24CH2 24200 BTU"
    ],
    "TCL|BreezeIN (Inverter WiFi)": [
      "TAC-BR19CSV/TB 18400 BTU"
    ],
    "TCL|BreezeIN Premium (Inverter WiFi)": [
      "TAC-PRO09PE 9895 BTU",
      "TAC-PRO12PE 12283 BTU",
      "TAC-PRO18PE 18425 BTU",
      "TAC-PRO24PE 23884 BTU"
    ],
    "TCL|F1 (Inverter)": [
      "T-F1R30C 30926 BTU",
      "TAC-SA30CSV/ZB 30000 BTU"
    ],
    "TCL|Fresh in 2.0 (Inverter WiFi)": [
      "TAC-09CSD2 10000 BTU",
      "TAC-12CSD2 12200 BTU ไม่มีกล่องคอยล์ร้อน"
    ],
    "TCL|iFFALCON (Inverter)": [
      "IFAC-EL09CSV/EB 9200 BTU",
      "IFAC-EL12CSV/EB 12300 BTU",
      "IFAC-EL18CSV/EB 18106 BTU",
      "IFAC-EL24CSV/EB 23900 BTU"
    ],
    "TCL|MFS Series Miracle (Fix Speed)": [
      "MFS10 9000 BTU",
      "MFS13 12520 BTU",
      "MFS19 18603 BTU",
      "MFS26 25350 BTU"
    ],
    "TCL|SaveIN (Inverter)": [
      "TAC-SA13CSV/ZB 12300 BTU"
    ],
    "TCL|T-PRO S (Inverter WiFi)": [
      "T-PROS10 10350 BTU",
      "T-PROS13 12410 BTU",
      "T-PROS19 18500 BTU",
      "T-PROS25 24010 BTU"
    ],
    "TCL|T-PRO WD ★ (Inverter WiFi)": [
      "T-PRO WD10 9530 BTU",
      "T-PRO WD13 12560 BTU",
      "T-PRO WD19 19050 BTU",
      "T-PRO WD25 24230 BTU",
      "TAC-PRO19PI 17438 BTU"
    ],
    "TCL|VoxIN Series (Inverter WiFi)": [
      "T-VOXIN10S 9212 BTU",
      "T-VOXIN13S 12283 BTU",
      "T-VOXIN19S 18425 BTU",
      "T-VOXIN25S 24225 BTU"
    ],
    "Samsung|Eco (Inverter)": [
      "AR10 9000 BTU",
      "AR13 12000 BTU",
      "AR15 15000 BTU",
      "AR18 18000 BTU",
      "AR24 24000 BTU"
    ],
    "Saijo Denki|PM 2.5 Killer (FixSpeed)": [
      "PM 2.5 Killer FixSpeed-12 12770 BTU",
      "PM 2.5 Killer FixSpeed-18 19075 BTU",
      "PM 2.5 Killer FixSpeed-25 25498 BTU"
    ],
    "Saijo Denki|PM 2.5 Killer (Inverter)": [
      "PM2.5 KILLER INVERTER -12 12744 BTU",
      "PM2.5 KILLER INVERTER -18 19474 BTU",
      "PM2.5 KILLER INVERTER -25 25425 BTU"
    ],
    "Saijo Denki|Smart Cool SWG (FixSpeed)": [
      "SWG12 12000 BTU",
      "SWG18 18000 BTU",
      "SWG25 25000 BTU"
    ],
    "Saijo Denki|Turbo A.P.S. (Fix Speed)": [
      "Turbo APS30 30000 BTU",
      "Turbo APS36 36000 BTU"
    ],
    "Mitsubishi Heavy Duty|CXV (Fix Speed)": [
      "SRK10 CXV 9175 BTU (ท่อ 2/3)",
      "SRK13 CXV 12262 BTU (ท่อ 2/4)",
      "SRK15 CXV 14457 BTU (ท่อ 2/4)",
      "SRK18 CXV 18447 BTU (ท่อ 2/5)",
      "SRK24 CXV 25249 BTU (ท่อ 2/5)"
    ],
    "Mitsubishi Heavy Duty|CYV (Fix Speed)": [
      "DXK24CYV 25350 BTU (ท่อนอก 2/5)",
      "SRK10CYV 9200 BTU (ท่อนอก 2/3)",
      "SRK13CYV 12350 BTU (ท่อนอก 2/4)",
      "SRK15CYV 14580 BTU (ท่อนอก 2/4)",
      "SRK18CYV 18600 BTU (ท่อนอก 2/5)",
      "SRK24CYV 25300 BTU (ท่อนอก 2/5)"
    ],
    "Mitsubishi Heavy Duty|YA-W1 Series FUYU (Inverter)": [
      "SRK 100 YA-W1 35211 BTU (ท่อนอก 2/5)"
    ],
    "Mitsubishi Heavy Duty|YYM Series HARU (Inverter)": [
      "SRK10 YYM 9575 BTU (ท่อนอก 2/3)",
      "SRK13 YYM 12171 BTU (ท่อนอก 2/3)",
      "SRK15 YYM 15385 BTU (ท่อนอก 2/4)",
      "SRK18 YYM 18086 BTU (ท่อนอก 2/4)",
      "SRK24 YYM 24225 BTU (ท่อนอก 2/4)"
    ],
    "Mitsubishi Heavy Duty|YYP Series HOSHI (Inverter)": [
      "SRK10YYP-W1 9492 BTU (ท่อนอก 2/3)",
      "SRK13YYP-W1 12369 BTU (ท่อนอก 2/3)",
      "SRK15YYP-W1 15297 BTU (ท่อนอก 2/4)"
    ],
    "Mitsubishi Heavy Duty|YYS Series YUKI (Inverter)": [
      "SRK10YYS 9633 BTU (ท่อนอก 2/3)",
      "SRK13YYS 12406 BTU (ท่อนอก 2/3)",
      "SRK15YYS 15640 BTU (ท่อนอก 2/4)",
      "SRK18YYS 18244 BTU (ท่อนอก 2/4)",
      "SRK24YYS 24215 BTU (ท่อนอก 2/4)"
    ],
    "Mitsubishi Electric|GZ Series (Inverter)": [
      "MSY-GZ09VF 9554 BTU",
      "MSY-GZ13 12624 BTU",
      "MSY-GZ15VF 14330 BTU",
      "MSY-GZ18VF 17742 BTU",
      "MSY-GZ24VF 22519 BTU",
      "MSY-GZ30VF 27978 BTU"
    ],
    "Mitsubishi Electric|JY Series (Inverter)": [
      "MSY-JY36VF 36167 BTU",
      "MSY-JZ24VF 22519 BTU"
    ],
    "Mitsubishi Electric|KA Series (Inverter)": [
      "MSY-KA09VF 9212 BTU (ท่อนอก 2/3)",
      "MSY-KA13VF 12283 BTU (ท่อนอก 2/3)",
      "MSY-KA15VF 15013 BTU (ท่อนอก 2/3)",
      "MSY-KA18VF 17742 BTU (ท่อนอก 2/4)",
      "MSY-KA24VF 21154 BTU (ท่อนอก 2/4)"
    ],
    "Mitsubishi Electric|KY Series HAPPY (Inverter)": [
      "MSY-KY09 9200 BTU (ท่อ 2/3)",
      "MSY-KY13 12283 BTU (ท่อ 2/3)",
      "MSY-KY15 15013 BTU (ท่อ 2/3)",
      "MSY-KY18 17742 BTU (ท่อ 2/4)",
      "MSY-KY24 22519 BTU (ท่อ 2/4)"
    ],
    "Mitsubishi Electric|XY Series (Inverter)": [
      "MSY-XY13VF 12624 BTU (ท่อ 2/3)"
    ],
    "Midea|Celest Series (Inverter)": [
      "MSCE-10CRFN8 9360 BTU",
      "MSCE-13CRFN8 12000 BTU",
      "MSCE-19CRFN8 18000 BTU",
      "MSCE-25CRFN8 24000 BTU"
    ],
    "Midea|ECO EASY 2 (Inverter)": [
      "MSAF09 CRDN 9040 BTU",
      "MSAF12 CRDN 12350 BTU",
      "MSAF18 CRDN 17500 BTU",
      "MSAF24 CRDN 22000 BTU (ท่อ2/4)"
    ],
    "Midea|ICY EASY (Inverter)": [
      "MSEPC-18CRF-F1 18000 BTU (ท่อ2/3)"
    ],
    "Midea|mPro EASY (Inverter)": [
      "MSEPB-09CRFN8 8800 BTU (ท่อ2/3)",
      "MSEPB-12CRFN8-QD3W 12000 BTU"
    ],
    "Midea|NUMEN Series (Inverter)": [
      "MSNE-10CRFN8 9360 BTU(ท่อ2/3)",
      "MSNE-13CRFN8 12000 BTU(ท่อ2/3)",
      "MSNE-19CRFN8 18000 BTU(2/4)",
      "MSNE-22CRFN8 22000 BTU(2/4)",
      "MSNE-25CRFN8 24566 BTU(ท่อ2/4)"
    ],
    "Midea|Storm Easy (Fix Speed)": [
      "MSVG09 9500 BTU",
      "MSVG12 126000 BTU",
      "MSVG18 183000 BTU",
      "MSVG24 24700 BTU"
    ],
    "Midea|TORNADO EASY (Fix Speed)": [
      "MSAG 09 CRN8 9300 BTU (ท่อ2/3)",
      "MSAG 12 CRN8 12300 BTU(2/4)",
      "MSAG 18 CRN8 18200 BTU(2/4)",
      "MSAG 24 CRN8 25000 BTU(2/4)"
    ],
    "LG|IKR Series (Inverter)": [
      "IKR11 9200 BTU",
      "IKR13 12000 BTU",
      "IKR18 18000 BTU",
      "IKR24 21200 BTU"
    ],
    "LG|ISB Series (Inverter)": [
      "ISB13 11942 BTU",
      "ISB18 18084 BTU",
      "ISB24 23885 BTU"
    ],
    "LG|ISC Series (Inverter)": [
      "ISC10 9000 BTU",
      "ISC18 18000 BTU",
      "ISC24 24000 BTU"
    ],
    "LG|S Series (Inverter)": [
      "S3NQ12SJ310 11942 BTU",
      "S3NQ18SJ510 18084 BTU"
    ],
    "Haier|CQ Series (Fix Speed)": [
      "10CQRC 9200 BTU",
      "10CQRD 9200 BTU",
      "13CQRC 12000 BTU (ท่อ 6.35 / 9.52)",
      "13CQRD 12000 BTU",
      "18CQRC 18000 BTU (ท่อ 6.35 / 12.7)",
      "18CQRD 17000 BTU (ท่อ 6.35 / 12.7)",
      "24CQRC 24200 BTU",
      "24CQRD 24200 BTU (ท่อ 6.35 / 15.88)"
    ],
    "Haier|QEM Series (Fix Speed)": [
      "EH-09QEM 9200 BTU (ท่อ 6.35 / 9.52)",
      "EH-12QEM 12000 BTU (ท่อ 6.35 / 9.52)"
    ],
    "Haier|VQ Series (Inverter)": [
      "09VQAC 9200 BTU",
      "12VQAC 12300 BTU (ท่อ 6.35 / 9.52)",
      "12VQEC 12000 BTU",
      "15VQAC 14700 BTU (ท่อ6.35 / 9.52)",
      "18VQAC 18000 BTU (ท่อ 6.35 / 12.7)",
      "18VQEC 18000 BTU",
      "18VQMC 18000 BTU",
      "24VQAC 23200 BTU (ท่อ 6.35 / 12.7)",
      "30VQAC 30000 BTU (ท่อ 6.35 / 15.88)",
      "36VQAC 36000 BTU (ท่อ 9.52 / 15.88)"
    ],
    "Haier|VRWA Series (Inverter)": [],
    "Daikin|FAVF (Inverter)": [
      "FAVF30 XV2S 30000BTU (ไม่แถมท่อ)",
      "FAVF36 UV2S 36000 BTU",
      "FAVF36 XV2S 36000BTU (ไม่แถมท่อ)"
    ],
    "Daikin|FTKB-AV2S (Inverter)": [
      "FTKB09 AV2S 9200 BTU (ท่อนอก2/3)",
      "FTKB12 AV2S 12300 BTU (ท่อนอก2/3)"
    ],
    "Daikin|FTKB-ZV2S (Inverter)": [
      "FTKB09 ZV2S 9200 BTU (ท่อนอก 2/3)",
      "FTKB12 ZV2S 12300 BTU (ท่อนอก2/3)",
      "FTKB15 ZV2S 15000 BTU (ท่อนอก2/4)",
      "FTKB18 ZV2S 18100 BTU (ท่อนอก2/4)",
      "FTKB24 ZV2S 20500 BTU (ท่อนอก 2/4)"
    ],
    "Daikin|FTKE (Inverter)": [
      "FTKE09 YV 9000 BTU (ท่อ 2/3)"
    ],
    "Daikin|FTKF (Inverter)": [
      "FTKF09 XV2S 9200 BTU (ท่อ 2/3)",
      "FTKF15 XV2S 15000 BTU (ท่อ 2/4)",
      "FTKF24 YV2S 24200 BTU (ท่อ 2/4)"
    ],
    "Daikin|FTKM (Inverter WiFi)": [
      "FTKM24YV2S 24200 BTU (ท่อนอก 2/4) ★★"
    ],
    "Daikin|FTKZ (Inverter WiFi)": [
      "FTKZ18YV2S 18100 BTU",
      "FTKZ24YV2S 24200 BTU"
    ],
    "Daikin|FTM Smash II (Fix Speed)": [
      "FTM09 9000BTU (ท่อ 2/3)",
      "FTM13 12000BTU (ท่อ 2/4)",
      "FTM18 18000 BTU (ท่อ 2/5)"
    ],
    "Central|MFE Series (Fix Speed)": [
      "CFW-MFE18-1 18250 BTU"
    ],
    "Central|JSFE Series (Fix Speed)": [
      "CFW-2JSFE09 9600 BTU",
      "CFW-2JSFE13 12300 BTU",
      "CFW-2JSFE18 18300 BTU",
      "CFW-2JSFE25 25100 BTU"
    ],
    "Central|IVM Series (Inverter)": [
      "CFW-IVM09 9300 BTU",
      "CFW-IVM13 12100 BTU",
      "CFW-IVM18 18400 BTU",
      "CFW-IVM25 25000 BTU"
    ],
    "Central|IVJS Series (Inverter)": [
      "CFW-IVJS09-1 9500 BTU (ท่อนอก 2/3)",
      "CFW-2IVJS13-1 13000 BTU",
      "CFW-IVJS18-1 18500 BTU",
      "CFW-2IVJS25-1 25100 BTU"
    ],
    "Carrier|X-Inverter Plus (เขียว)": [
      "TVAB013A-G-I 12200 BTU (ท่อ2/3)",
      "TVAB030-G-I 27300 BTU (ท่อ 3/5)"
    ],
    "Carrier|X-Inverter Plus (ส้ม)": [
      "TVAB010-O-I 9200 BTU (ท่อ 2/3)",
      "TVAB013A-O-I 12200 BTU (ท่อ2/3)",
      "TVAB018-O-I 18000 BTU (ท่อ 2/4)",
      "TVAB030-O-I 27300 BTU (ท่อ 3/5)"
    ],
    "Carrier|X-Inverter Plus (ดำ)": [
      "TVAB010A-B-I 9200 BTU (ท่อ 2/3)",
      "TVAB013A-B-I 12200 BTU (ท่อ 2/3)",
      "TVAB016-B-I 15000 BTU (ท่อ 2/4)",
      "TVAB018-B-I 18000 BTU (ท่อ 2/4)",
      "TVAB024-B-I 20400 BTU (ท่อ 2/4)",
      "TVAB028A-B-I 25200 BTU (ท่อ 2/4)",
      "TVAB030B-B-I 27300 BTU (ท่อ 3/5)",
      "TVAB033B-B-I 30000 BTU (ท่อ 3/5)"
    ],
    "Carrier|X-Inverter Plus (ชมพู)": ["TVAB030-P-I 27300 BTU (ท่อ 3/5)"],
    "Carrier|X-Inverter Plus (ขาว)": [
      "TVAB010A-W-I 9200 BTU (ท่อ 2/3)", "TVAB013A-W-I 12200 BTU (ท่อ 2/3)",
      "TVAB016-W-I 15000 BTU (ท่อ 2/4)", "TVAB018-W-I 18000 BTU (ท่อ 2/4)",
      "TVAB024-W-I 20400 BTU (ท่อ 2/4)", "TVAB028A-W-I 25200 BTU (ท่อ 2/4)",
      "TVAB030A-W-I 27300 BTU (ท่อ 3/5)", "TVAB033B-W-I 30000 BTU (ท่อ 3/5)",
      "TVAB036B-I 36000 BTU (ท่อ 3/5)"
    ],
    "Carrier|TECH V (Inverter)": [
      "NVAA010 9000 BTU (ท่อ 2/3)", "NVAA013 12000 BTU (ท่อ 2/3)",
      "NVAA018 18000 BTU (ท่อ 2/4)", "NVAA024 24500 BTU (ท่อ 3/5)"
    ],
    "Carrier|TECH S (Fix Speed)": [
      "NSAA010 9000 BTU (2/3)", "NSAA013 12000 BTU (2/4)",
      "NSAA018 18000 BTU (2/4)", "NSAA024 24500 BTU (3/5)"
    ],
    "Carrier|ION Strike (Inverter)": [
      "TVBA010 9200 BTU (ท่อ 2/3)", "TVBA013 12200 BTU (ท่อ 2/3)",
      "TVBA016 15000 BTU (ท่อ 2/4)", "TVBA018 18000 BTU (ท่อ 2/4)",
      "TVBA024 20400 BTU (ท่อ 2/4)"
    ],
    "Carrier|I on 7 (Fix Speed)": [
      "CSSA010 9200 BTU (ท่อ 2/3)", "CSSA013 12200 BTU (ท่อ 2/4)",
      "CSSA018 18400 BTU (ท่อ 2/4)", "CSSA025 24500 BTU (ท่อ 3/5)"
    ],
    "Carrier|I on 10 (Inverter)": [
      "CVFA010 9200 BTU (ท่อ 2/3)", "CVFA013 12500 BTU (ท่อ 2/3)",
      "CVFA018 17500 BTU (ท่อ 2/4)", "CVFA024 22000 BTU (ท่อ 2/4)",
      "CVFA030 25500 BTU (ท่อ 3/5)"
    ],
    "Carrier|COPPER ION (Inverter WiFi)": [
      "TVEB010 9200 BTU (ท่อ 2/3)", "TVEB013 12100 BTU (ท่อ 2/3)",
      "TVEB016 15000 BTU (ท่อ 2/4)", "TVEB018 18000 BTU (ท่อ 2/4)",
      "TVEB022 20400 BTU (ท่อ 2/4)", "TVEB026 24000 BTU (ท่อ 2/4)"
    ],
    "Carrier|Copper 8 (Fix Speed)": [
      "TSAB10 9000 BTU (ท่อ 2/3)", "TSAB13 12000 BTU (ท่อ 2/3)",
      "TSAB18 18000 BTU (ท่อ 2/4)", "TSAB24 24000 BTU (ท่อ 2/5)"
    ],
    "Carrier|Copper 7 (Fix Speed)": [
      "TSAA10 9200 BTU (ท่อ 2/3)", "TSAA13 12200 BTU (ท่อ 2/4)",
      "TSAA18 A 18000 BTU (ท่อ 2/4)", "TSAA25 25200 BTU (ท่อ 2/5)"
    ],
    "Carrier|Copper 11 (Inverter WiFi)": [
      "TVEA10B 9200 BTU (ท่อ 2/3)", "TVEA13B 12100 BTU (ท่อ 2/3)",
      "TVEA16B 15000 BTU (ท่อ 2/4)", "TVEA18B 18000 BTU (ท่อ 2/4)",
      "TVEA24A 20400 BTU (ท่อ 2/4)", "TVEA28B 25200 BTU (ท่อ 2/4)"
    ],
    "Carrier|Copper 10 (Inverter)": [
      "TVDA10 9200 BTU (ท่อ 2/3)", "TVDA13 12100 BTU (ท่อ 2/3)",
      "TVDA16 15000 BTU (ท่อ 2/4)", "TVDA18 18000 BTU (ท่อ 2/4)",
      "TVDA24 20400 BTU (ท่อ 2/4)", "TVDA28 25200 BTU (ท่อ 2/4)"
    ],
    "Candy|Inverter": ["CE-09VPCT 9000 BTU (ท่อ 2/3)", "CE-24VPGT 24000 BTU"],
    "Candy|Fix Speed": ["CE-09 9000 BTU (ท่อ 2/3)", "CE-12 12000 BTU (ท่อ 2/3)", "CE-18 18000 BTU (ท่อ 2/4)"],
    "AUX|CA Series (Inverter)": ["AW30CAA4DI-2 30300 BTU"],
    "AUX|ME Series (Inverter) ★": [
      "ASW-09/DIM-1S 9500 BTU", "ASW-13/DIM-1S 12400 BTU",
      "ASW-18/DIM-1S 18700 BTU", "ASW-24/DIM-1S 24600 BTU"
    ],
    "AUX|MA-3S Series (Inverter) ★★★": [
      "ASW-09/DIMA-3S 9000 BTU", "ASW-13/DIMA-3S 12000 BTU",
      "ASW-18/DIMA-3S 18000 BTU", "ASW-24/DIMA-3S 23900 BTU"
    ],
    "AUX|MA , C Series (Inverter)": [
      "ASW-09 9000 BTU", "ASW-13/DIMA 12000 BTU",
      "ASW-18 18000 BTU กล่องปลวกกิน", "ASW-24 24000 BTU"
    ],
    "Aufit by Aux|NEO COOL (Inverter)": [
      "FW09QHB4DI-0 / F09QHB4DI-0 9000 BTU (ท่อนอก 2/3)",
      "FW12QHB4DI-0 / F12QHB4DI-0 12300 BTU",
      "FW18QHE4DI-1 / F18QHE4DI-1 18900 BTU",
      "FW24QHA4DI-1 / F24QHA4DI-1 25900 BTU"
    ],
    "Hisense|CE Series (Inverter)": [
      "AS10TRCE2T 9500 BTU",
      "AS13TRCE2T0 12100 BTU",
      "AS18TRCE2T 18000 BTU",
      "AS24TRCE2T 23500 BTU"
    ],
    "Hisense|DJ Series (Fix Speed)": [
      "AS-10CR DJ 2T 9500 BTU",
      "AS-12CR DJ 2T 12500 BTU"
    ],
    "Hisense|KC Series (Inverter)": [
      "KC10 9500 BTU",
      "KC13 12000 BTU",
      "KC18 18000 BTU",
      "KC24 23500 BTU"
    ],
    "Hisense|KD Series (Inverter)": [
      "AS10TRKD2T 9500 BTU",
      "AS13TRKD2T0 12010 BTU",
      "AS18TRKD2T 18000 BTU",
      "AS24TRKD2T 23500 BTU"
    ],
    "Hisense|LB Series (Inverter)": [
      "AS10TRLB2T 9500 BTU",
      "AS13TRLB2T 12000 BTU",
      "AS18TRLB2T 18300 BTU",
      "AS24TRLB2T 22860 BTU"
    ],
    "Hisense|TG Series (Inverter)": [
      "AS18TRTG2T 18000 BTU (มี WIFI) ★★★★"
    ],
    "Hisense|UA series (Inverter)": [
      "AS10TR UA 2T 10000 BTU ★★"
    ],
    "Hisense|X6 Series (Inverter WiFi)": [
      "AS10X6HBA 9200 BTU",
      "AS13X6HBA 12500 BTU",
      "AS18X6HBA 18000 BTU",
      "AS24X6HBA 23200 BTU",
      "AS30X6HBA 30700 BTU"
    ]
  },

  // ข้อมูลสต็อกตัวอย่างเริ่มต้น
  SAMPLE: [
    ["WAREHOUSE 1", "A", "1", "แอร์", "แอร์ติดผนัง (Wall Type)", "Hisense", "X6 Series (Inverter WiFi)", "AS24X6HBA 23200 BTU", 2],
    ["WAREHOUSE 1", "A", "2", "แอร์", "แอร์ติดผนัง (Wall Type)", "Hisense", "X6 Series (Inverter WiFi)", "AS18X6HBA 18000 BTU", 1],
    ["WAREHOUSE 1", "B", "R1", "แอร์", "แอร์ติดผนัง (Wall Type)", "Hisense", "X6 Series (Inverter WiFi)", "AS24X6HBA 23200 BTU", 1],
    ["WAREHOUSE 2", "AA", "1", "แอร์", "แอร์ติดผนัง (Wall Type)", "Hisense", "X6 Series (Inverter WiFi)", "AS24X6HBA 23200 BTU", 2],
    ["WAREHOUSE 2", "2A", "L1", "แอร์", "แอร์ติดผนัง (Wall Type)", "Hisense", "X6 Series (Inverter WiFi)", "AS18X6HBA 18000 BTU", 1],
    ["WAREHOUSE 2", "C", "3", "แอร์", "แอร์ติดผนัง (Wall Type)", "Hisense", "X6 Series (Inverter WiFi)", "AS24X6HBA 23200 BTU", 1]
  ]
};

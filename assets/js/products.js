/* ==========================================================================
   产品数据 — 源图智能 ATSU
   数据来源：《源图智能 产品选型手册 2026》/ 上海炫移在售机型资料
   ========================================================================== */

const CATEGORIES = [
  { id: "com6", name: "COM Express Type 6", short: "Type 6 核心模块", desc: "高性能、高扩展的 Compact / Basic 标准模块" },
  { id: "com10", name: "COM Express Type 10", short: "Type 10 核心模块", desc: "84×55mm Mini 尺寸，低功耗与宽压输入" },
  { id: "sbc", name: "嵌入式单板", short: "3.5\" 单板", desc: "集成显示、网络与串口的行业单板" },
  { id: "board", name: "工业主板", short: "Micro ATX / 国产化", desc: "面向网安、视觉与边缘服务器的标准主板" },
  { id: "system", name: "工控整机", short: "4U / 壁挂机箱", desc: "标准上架与壁挂式工业计算机整机" },
  { id: "box", name: "嵌入式 Box PC", short: "小型整机", desc: "无风扇铝合金机身，壁挂 / 导轨安装" }
];

const PRODUCTS = [
  {
    id: "s201",
    datasheet: "assets/download/ATSU-S201-datasheet.pdf",
    name: "ATSU-S201",
    cat: "com6",
    tagline: "Intel Alder Lake-P / Raptor Lake-P 高性能核心模块",
    desc: "面向视觉检测、边缘 AI 与多屏控制的高性能 COM Express Compact 模块，兼顾算力、接口密度与长期供货。",
    image: "assets/img/product-s201.webp?v=2",
    badges: ["Type 6", "95 × 95 mm", "28W"],
    form: "COM Express Compact Type 6",
    size: "95 × 95 mm",
    cpuShort: "Intel Core i5-1340P",
    memShort: "2 × DDR5 / 64GB",
    tempShort: "0 ~ 60℃",
    featured: true,
    isNew: true,
    highlights: [
      "第 13 代 Intel Core i5-1340P，4P+8E 共 16 线程",
      "2 × DDR5 SO-DIMM 5200MT/s，最高支持 64GB",
      "3 路 DDI（HDMI/DP）+ LVDS/eDP，最多三显",
      "2 × PCIe Gen4 x4 + 6 × PCIe Gen3 x1 扩展",
      "4 × USB 3.1、8 × USB 2.0、2 × SATA 3.0",
      "标准 95 × 95mm Compact 尺寸，-40~80℃ 存储"
    ],
    specs: [
      {
        group: "处理器系统",
        icon: "cpu",
        rows: [
          ["CPU Type", "Intel Core i5-1340P"],
          ["性能核最大睿频", "4.6GHz"],
          ["能效核最大睿频", "3.4GHz"],
          ["Core / Thread", "4P + 8E / 16T"],
          ["Graphic", "Intel Iris Xe Graphics eligible"],
          ["CPU TDP", "28W"]
        ]
      },
      {
        group: "内存",
        icon: "chip",
        rows: [
          ["插槽", "2 × DDR5 SO-DIMM"],
          ["速率", "5200MT/s"],
          ["最大容量", "64GB"],
          ["ECC", "Non-ECC"]
        ]
      },
      {
        group: "显示",
        icon: "monitor",
        rows: [
          ["DDI", "3 × DDI（HDMI / DP）4096 × 2160 @60Hz"],
          ["LCD", "LVDS 18/24bit（eDP 可选）"],
          ["显示数量", "最多 3 路同时显示"]
        ]
      },
      {
        group: "扩展与 I/O",
        icon: "expand",
        rows: [
          ["PCIe", "2 × PCIe Gen4 x4；6 × PCIe Gen3 x1（1 路与 I210 复用）"],
          ["USB", "4 × USB 3.1，8 × USB 2.0"],
          ["SATA", "2 × SATA 3.0"],
          ["串口", "2 × 2-Wire UART"],
          ["CAN", "1 × CAN 2.0（可选，与 1 路 UART 复用）"],
          ["GPIO", "8-bit"]
        ]
      },
      {
        group: "网络与音频",
        icon: "network",
        rows: [
          ["LAN", "1 × Intel I210-AT GbE（可选）"],
          ["Audio", "HDA"]
        ]
      },
      {
        group: "电源与环境",
        icon: "power",
        rows: [
          ["电源", "AT/ATX 上电，VIN 12–20V，VSB 4.75–5.25V"],
          ["工作温度", "0 ~ 60℃"],
          ["存储温度", "-40 ~ 80℃"],
          ["操作系统", "WIN10 / WIN11 / Linux"],
          ["BIOS", "AMI UEFI 256Mbit"],
          ["尺寸", "95 × 95 mm"]
        ]
      }
    ]
  },
  {
    id: "s301",
    name: "ATSU-S301",
    cat: "com6",
    tagline: "海光 4 号 34XX 系列国产化高性能核心模块",
    desc: "面向信息安全、轨道交通与工业控制的高可靠国产化平台，采用海光 4 号 34XX 系列，支持 8 核 3450E 与 16 核 3490 两档处理器。",
    image: "assets/img/product-s301.webp?v=2",
    badges: ["Type 6", "125 × 95 mm", "国产化"],
    form: "COM Express 3.0 Type 6",
    size: "125 × 95 mm",
    cpuShort: "海光 3450E / 3490",
    memShort: "2 × DDR5 / 64GB",
    tempShort: "0 ~ 60℃",
    datasheet: "assets/download/ATSU-S301-datasheet.pdf",
    featured: true,
    highlights: [
      "海光 34XX 系列：3450E 8 核 16 线程 3.6GHz / 3490 16 核 32 线程 2.8GHz",
      "2 × DDR5 SO-DIMM 5200MT/s，最高支持 64GB",
      "C/D：1 × PCIe x16 / 2 × PCIe x8；A/B 支持 x8 / x4 / x2 / x1 组合",
      "4 × SATA 3.0，8 × USB 2.0 + 4 × USB 3.0，2 × 2-Wire UART",
      "SM768 显示，DP + VGA 双显；1 × Intel I210-AT 千兆网口",
      "12V ±5% 单电源，125 × 95mm，支持麒麟 / UOS / Windows / Ubuntu"
    ],
    specs: [
      {
        group: "处理器系统",
        icon: "cpu",
        rows: [
          ["CPU Type", "海光 3450E / 3490"],
          ["频率", "3.6GHz / 2.8GHz"],
          ["Core / Thread", "8 核 16 线程 / 16 核 32 线程"],
          ["CPU TDP", "75W / 135W"],
          ["Graphic", "SM768，DP + VGA"]
        ]
      },
      {
        group: "LPC / 音频",
        icon: "power",
        rows: [
          ["LPC", "FAN / WDT"],
          ["Audio", "HDA"]
        ]
      },
      {
        group: "内存",
        icon: "chip",
        rows: [
          ["插槽", "2 × DDR5 SO-DIMM"],
          ["速率", "5200MT/s"],
          ["最大容量", "64GB"]
        ]
      },
      {
        group: "显示",
        icon: "monitor",
        rows: [
          ["DDI", "DP + VGA"],
          ["显示数量", "双显"]
        ]
      },
      {
        group: "扩展与 I/O",
        icon: "expand",
        rows: [
          ["PCIe（A/B）", "x8×1 / x4×2 / x2×4 / x1×6（带 LAN/DP+VGA）；x1×6（不带 LAN/DP+VGA）"],
          ["PCIe（C/D）", "x16×1 / x8×2"],
          ["USB", "8 × USB 2.0 + 4 × USB 3.0"],
          ["SATA", "4 × SATA 3.0"],
          ["串口", "2 × 2-Wire UART"],
          ["GPIO / I2C", "GPIO ×8 / I2C ×2"]
        ]
      },
      {
        group: "网络",
        icon: "network",
        rows: [
          ["LAN", "1 × Intel I210-AT GbE"]
        ]
      },
      {
        group: "电源与环境",
        icon: "power",
        rows: [
          ["电源", "12V ±5%"],
          ["工作温度", "0 ~ 60℃"],
          ["存储温度", "-40 ~ 80℃"],
          ["操作系统", "WIN10 64bit / Ubuntu / 麒麟 / UOS"],
          ["BIOS", "昆仑"],
          ["尺寸", "125 × 95 mm"]
        ]
      }
    ]
  },
  {
    id: "s203",
    datasheet: "assets/download/ATSU-S203-datasheet.pdf",
    name: "ATSU-S203",
    cat: "com6",
    tagline: "Intel Alder Lake-N / Amston Lake 高集成核心模块",
    desc: "以单芯片平台实现低功耗与高集成，覆盖 N50 到 i3-N305 多档算力，适合网关、HMI 与瘦终端。",
    image: "assets/img/product-s203.webp?v=2",
    badges: ["Type 6", "95 × 95 mm", "6–15W"],
    form: "COM Express Type 6",
    size: "95 × 95 mm",
    cpuShort: "N50 ~ i3-N305",
    memShort: "LPDDR5 / 16GB",
    tempShort: "0 ~ 60℃",
    isNew: true,
    highlights: [
      "8 款处理器可选，TDP 6–15W，无风扇设计友好",
      "板载 LPDDR5，最高 16GB，4000MT/s",
      "2.5G / 1000M / 100M 自适应网口（Intel I210）",
      "2 × USB 3.2 + 8 × USB 2.0，2 × SATA Gen3",
      "默认 4 × PCIe Gen3 x1，可选 x4 / x2 组合",
      "95 × 95mm，支持 -40~85℃ 扩展温度"
    ],
    specs: [
      {
        group: "处理器系统",
        icon: "cpu",
        rows: [
          ["CPU Type", "N50 / N97 / N200 / i3-N305 / X7425E / X7835RE / X7433RE / X7211RE"],
          ["主频", "1.0 ~ 3.4GHz"],
          ["核心数", "2 / 4 / 8"],
          ["LLC", "6MB"],
          ["CPU TDP", "6 ~ 15W"]
        ]
      },
      {
        group: "内存",
        icon: "chip",
        rows: [
          ["类型", "板载 LPDDR5"],
          ["最大容量", "16GB"],
          ["速率", "4000MT/s"]
        ]
      },
      {
        group: "显示",
        icon: "monitor",
        rows: [
          ["LVDS", "1366 × 768 @60Hz"],
          ["eDP", "1920 × 1080 @60Hz（最高 4096 × 2304）"],
          ["DDI", "1 路 DDI 支持 HDMI / DP"],
          ["HDMI", "2.0b，4096 × 2034 @60Hz"],
          ["DP", "1.4，4096 × 2034 @60Hz"],
          ["显示数量", "最多 2 路同时显示"]
        ]
      },
      {
        group: "网络与存储",
        icon: "network",
        rows: [
          ["LAN", "1 路 2.5G / 1000M / 100M 网口（I210）"],
          ["存储", "N/A（无板载存储）"]
        ]
      },
      {
        group: "扩展与 I/O",
        icon: "expand",
        rows: [
          ["USB", "2 × USB 3.1，8 × USB 2.0"],
          ["SATA", "2 × SATA Gen3（6Gb/s）"],
          ["PCIe", "默认 4 × PCIe Gen3 x1；可选 1 × x4 / 2 × x2"],
          ["GPIO", "8-bit"],
          ["UART", "2 ports"],
          ["LPC / eSPI", "支持 LPC，板载 SPI FLASH 启动"]
        ]
      },
      {
        group: "电源与环境",
        icon: "power",
        rows: [
          ["电源", "AT/ATX，VIN 4.75–20V，5VSB（仅 ATX）"],
          ["工作温度", "0 ~ 60℃（扩展 -40 ~ 85℃）"],
          ["存储温度", "-40 ~ 85℃"],
          ["操作系统", "WIN10 / WIN11"],
          ["BIOS", "AMI UEFI 256Mbit"],
          ["尺寸", "95 × 95 mm"]
        ]
      }
    ]
  },
  {
    "id": "s101",
    "name": "ATSU-S101",
    "cat": "com10",
    "tagline": "Intel Elkhart Lake 低功耗 Mini 核心模块",
    "desc": "84×55mm COM Express Mini Type 10，板载 LPDDR4 与 eMMC，适合手持设备、网关与便携式工业终端。",
    "image": "assets/img/product-s101.webp?v=2",
    "badges": [
      "Type 10",
      "84 × 55 mm",
      "6–12W"
    ],
    "form": "COM Express Mini Type 10",
    "size": "84 × 55 mm",
    "cpuShort": "J6412 / X6413E / X6425E",
    "memShort": "LPDDR4 / 16GB",
    "tempShort": "0 ~ 60℃",
    "datasheet": "assets/download/ATSU-S101-datasheet.pdf",
    "featured": true,
    "highlights": [
      "J6412 / X6413E / X6425E 三档，TDP 9–12W",
      "板载 LPDDR4 3200MHz，最高 16GB",
      "板载 eMMC，最高 64GB",
      "6 × USB 2.0 + 2 × USB 3.1（10Gbps）",
      "4 × PCIe Gen3 x1，2 × SATA 3.0",
      "LVDS 18/24bit + DDI（HDMI/DP），84 × 55mm"
    ],
    "specs": [
      {
        "group": "处理器系统",
        "icon": "cpu",
        "rows": [
          [
            "CPU Type",
            "J6412 / X6413E / X6425E"
          ],
          [
            "主频 / 超频",
            "2.0/2.6GHz / 1.5/3.0GHz / 2.0/3.0GHz"
          ],
          [
            "Core / Thread",
            "4 核 4 线程"
          ],
          [
            "Graphic",
            "Intel UHD Graphics 16EU"
          ],
          [
            "CPU TDP",
            "10W / 9W / 12W"
          ]
        ]
      },
      {
        "group": "内存与存储",
        "icon": "chip",
        "rows": [
          [
            "内存",
            "板载 LPDDR4 3200MHz，最高 16GB"
          ],
          [
            "存储",
            "板载 eMMC，最高 64GB"
          ]
        ]
      },
      {
        "group": "显示",
        "icon": "monitor",
        "rows": [
          [
            "LVDS",
            "18/24bit（eDP 可选）"
          ],
          [
            "DDI",
            "HDMI + DP，4096×2160 @60Hz"
          ]
        ]
      },
      {
        "group": "I/O 接口",
        "icon": "expand",
        "rows": [
          [
            "USB",
            "6 × USB 2.0 + 2 × USB 3.1"
          ],
          [
            "SATA",
            "2 × SATA 3.0"
          ],
          [
            "PCIe",
            "4 × PCIe Gen3 x1"
          ],
          [
            "串口",
            "2 × 2-Wire UART"
          ],
          [
            "GPIO",
            "8-bit"
          ]
        ]
      },
      {
        "group": "网络与音频",
        "icon": "network",
        "rows": [
          [
            "LAN",
            "1 × Intel I210-AT GbE"
          ],
          [
            "Audio",
            "HDA"
          ]
        ]
      },
      {
        "group": "电源与环境",
        "icon": "power",
        "rows": [
          [
            "电源",
            "VIN 12–20V，VSB 4.75–5.25V"
          ],
          [
            "操作系统",
            "WIN10 / WIN11 / Linux"
          ],
          [
            "BIOS",
            "AMI UEFI 256Mbit"
          ],
          [
            "尺寸",
            "84 × 55 mm"
          ]
        ]
      },
      {
        "group": "订购信息",
        "icon": "box",
        "rows": [
          [
            "ATSU-S101-00-S08-A064",
            "J6412 / 8G / 64G"
          ],
          [
            "ATSU-S101-01-S08-A064",
            "X6413E / 8G / 64G"
          ],
          [
            "ATSU-S101-02-S08-A064",
            "X6425E / 8G / 64G"
          ]
        ]
      }
    ]
  },
  {
    "id": "s102",
    "name": "ATSU-S102",
    "cat": "com10",
    "tagline": "Intel Alder Lake-N / Amston Lake Mini 核心模块",
    "desc": "84×55mm Type 10，板载 LPDDR5 与 eMMC，覆盖 N50 到 i3-N305 及 X7000RE 系列，适合网关与紧凑型终端。",
    "image": "assets/img/product-s102.webp?v=2",
    "badges": [
      "Type 10",
      "84 × 55 mm",
      "6–15W"
    ],
    "form": "COM Express Mini Type 10",
    "size": "84 × 55 mm",
    "cpuShort": "N50 ~ i3-N305 / X7000RE",
    "memShort": "LPDDR5 / 16GB",
    "tempShort": "0 ~ 60℃",
    "datasheet": "assets/download/ATSU-S102-datasheet.pdf",
    "highlights": [
      "N50 / N97 / N200 / i3-N305 / X7425E 等 8 款处理器",
      "板载 LPDDR5 4000MT/s，最高 16GB",
      "板载 eMMC，最高 64GB",
      "2 × USB 3.1 + 8 × USB 2.0，2 × SATA Gen3",
      "默认 4 × PCIe Gen3 x1，可选 x4 / x2 组合",
      "LVDS / eDP + DDI（HDMI/DP），84 × 55mm"
    ],
    "specs": [
      {
        "group": "处理器系统",
        "icon": "cpu",
        "rows": [
          [
            "CPU Type",
            "N50 / N97 / N200 / i3-N305 / X7425E / X7835RE / X7433RE / X7211RE"
          ],
          [
            "核心数",
            "2 / 4 / 4 / 8 / 4 / 8 / 4 / 2"
          ],
          [
            "CPU TDP",
            "6W / 12W / 6W / 9–15W / 12W / 12W / 9W / 6W"
          ],
          [
            "LLC",
            "6MB"
          ]
        ]
      },
      {
        "group": "内存与存储",
        "icon": "chip",
        "rows": [
          [
            "内存",
            "板载 LPDDR5 4000MT/s，最高 16GB"
          ],
          [
            "存储",
            "板载 eMMC，最高 64GB"
          ]
        ]
      },
      {
        "group": "显示",
        "icon": "monitor",
        "rows": [
          [
            "LVDS / eDP",
            "1366×768 @60Hz / eDP 最高 4096×2304"
          ],
          [
            "DDI",
            "HDMI 2.0b / DP 1.4，4096×2034 @60Hz"
          ],
          [
            "显示数量",
            "最多 2 路同时显示"
          ]
        ]
      },
      {
        "group": "I/O 接口",
        "icon": "expand",
        "rows": [
          [
            "USB",
            "2 × USB 3.1 + 8 × USB 2.0"
          ],
          [
            "SATA",
            "2 × SATA Gen3（与 PCIe x4 复用）"
          ],
          [
            "PCIe",
            "默认 4 × Gen3 x1；可选 1 × x4 / 2 × x2"
          ],
          [
            "UART",
            "2 路"
          ],
          [
            "GPIO",
            "8-bit"
          ]
        ]
      },
      {
        "group": "网络与音频",
        "icon": "network",
        "rows": [
          [
            "LAN",
            "1 路 2.5G / 1000M / 100M / 10M"
          ]
        ]
      },
      {
        "group": "电源与环境",
        "icon": "power",
        "rows": [
          [
            "电源",
            "VIN 4.75–20V，5VSB（仅 ATX）"
          ],
          [
            "工作温度",
            "0 ~ 60℃（扩展 -40 ~ 85℃）"
          ],
          [
            "存储温度",
            "-40 ~ 85℃"
          ],
          [
            "操作系统",
            "WIN10 / WIN11"
          ],
          [
            "BIOS",
            "AMI UEFI 256Mbit"
          ],
          [
            "尺寸",
            "84 × 55 mm"
          ]
        ]
      },
      {
        "group": "订购信息",
        "icon": "box",
        "rows": [
          [
            "ATSU-S102-01",
            "N50"
          ],
          [
            "ATSU-S102-02",
            "N97"
          ],
          [
            "ATSU-S102-03",
            "N200"
          ],
          [
            "ATSU-S102-04",
            "i3-N305"
          ],
          [
            "ATSU-S102-05",
            "X7425E"
          ],
          [
            "ATSU-S102-06",
            "X7835RE"
          ],
          [
            "ATSU-S102-07",
            "X7433RE"
          ],
          [
            "ATSU-S102-08",
            "X7211RE"
          ]
        ]
      }
    ]
  },
  {
    id: "s103",
    datasheet: "assets/download/ATSU-S103-datasheet.pdf",
    name: "ATSU-S103",
    cat: "com10",
    tagline: "Intel Skylake-U 成熟平台核心模块",
    desc: "面向长期供货与存量平台升级，兼容 Win7 系统，适合医疗、金融与工业终端。",
    image: "assets/img/product-s103.webp?v=7",
    badges: ["Type 10 Mini", "84 × 55 mm", "Win7"],
    form: "COM Express Mini Type 10",
    size: "84 × 55 mm",
    cpuShort: "i7-6500U / i5-6300U / i3-6100U",
    memShort: "LPDDR4 / 32GB",
    tempShort: "0 ~ 60℃",
    highlights: [
      "Skylake-U 平台，i7 / i5 / i3 三档可选",
      "板载 LPDDR4，最高 32GB",
      "板载 eMMC，最高 64GB",
      "2 × USB 3.0、8 × USB 2.0、2 × SATA Gen3",
      "PCIe Gen3 x8、I219LM 千兆网口",
      "84 × 55mm，支持 WIN7 / WIN10 / Linux"
    ],
    specs: [
      {
        group: "处理器系统",
        icon: "cpu",
        rows: [
          ["CPU", "i7-6500U / i5-6300U / i3-6100U"],
          ["主频 / 超频", "2.5–3.1GHz / 2.4–3.0GHz / 2.3GHz"],
          ["核心数", "2 核 4 线程"],
          ["三级缓存", "4MB / 3MB / 3MB"],
          ["CPU TDP", "15W"]
        ]
      },
      {
        group: "内存与存储",
        icon: "chip",
        rows: [
          ["内存", "板载 LPDDR4，最高 32GB，4000MT/s"],
          ["存储", "板载 eMMC，最高 64GB"]
        ]
      },
      {
        group: "显示",
        icon: "monitor",
        rows: [
          ["LVDS", "1920 × 1080 @60Hz（eDP 可选）"],
          ["DDI", "3 路 DDI，支持 HDMI / DP，3840 × 2400"]
        ]
      },
      {
        group: "扩展与 I/O",
        icon: "expand",
        rows: [
          ["USB", "2 × USB 3.0，8 × USB 2.0"],
          ["SATA", "2 × SATA Gen3（6Gb/s）"],
          ["PCIe", "PCIe Gen3 x8；PCIe 0–3 / 4–7"],
          ["GPIO", "8-bit"],
          ["UART", "2 ports"]
        ]
      },
      {
        group: "网络与音频",
        icon: "network",
        rows: [
          ["LAN", "1 × 1000M / 100M / 10M 网口（I219LM）"],
          ["Audio", "HDA"]
        ]
      },
      {
        group: "电源与环境",
        icon: "power",
        rows: [
          ["电源", "AT/ATX，VIN 4.75–20V，5VSB（仅 ATX）"],
          ["工作温度", "0 ~ 60℃（扩展 -40 ~ 85℃）"],
          ["存储温度", "-40 ~ 85℃"],
          ["操作系统", "WIN7 / WIN10 / WIN11"],
          ["BIOS", "AMI UEFI 256Mbit"],
          ["尺寸", "84 × 55 mm"]
        ]
      }
    ]
  },
  {
    "id": "b201",
    "name": "ATSU-B201",
    "cat": "sbc",
    "tagline": "Intel X7425E 3.5 英寸嵌入式单板",
    "desc": "146×102mm 3.5 英寸单板，X7425E + DDR5，双网口与 6 路串口，适合自助终端、视觉与边缘控制。",
    "image": "assets/img/product-b201.webp?v=4",
    "badges": [
      "3.5\"",
      "146 × 102 mm",
      "12W"
    ],
    "form": "3.5 英寸嵌入式单板",
    "size": "146 × 102 mm",
    "cpuShort": "Intel X7425E",
    "memShort": "DDR5 / 16GB",
    "tempShort": "-20 ~ 60℃",
    "datasheet": "assets/download/ATSU-B201-B202-datasheet.pdf",
    "highlights": [
      "Intel X7425E，4 核 4 线程，1.5–3.4GHz，TDP 12W",
      "1 × DDR5 4800 SO-DIMM，最高 16GB",
      "2 × Intel I210 GbE，支持网络唤醒",
      "6 × RS232（可选 3×RS232+3×RS485，隔离可选）",
      "HDMI 2.0 / DP 1.4 / VGA / LVDS 四选三",
      "9–36V 宽压，UPS 10 秒备电可选，146×102mm"
    ],
    "specs": [
      {
        "group": "处理器系统",
        "icon": "cpu",
        "rows": [
          [
            "CPU",
            "Intel X7425E"
          ],
          [
            "内核",
            "4 核 4 线程"
          ],
          [
            "频率",
            "1.5–3.4GHz"
          ],
          [
            "TDP",
            "12W"
          ]
        ]
      },
      {
        "group": "内存与存储",
        "icon": "chip",
        "rows": [
          [
            "内存",
            "1 × DDR5 4800 SO-DIMM，最高 16GB"
          ],
          [
            "M.2",
            "1 × M.2 2242 SATA（PCIe x1/x4 BOM 可选）"
          ],
          [
            "SATA",
            "1 × SATA 7pin"
          ]
        ]
      },
      {
        "group": "显示",
        "icon": "monitor",
        "rows": [
          [
            "HDMI",
            "2.0，最高 4K @60Hz"
          ],
          [
            "DP",
            "1.4a，最高 4K @60Hz"
          ],
          [
            "VGA",
            "最高 2048×1536 @75Hz"
          ],
          [
            "LVDS",
            "24-bit 双通道，最高 1920×1080 @120Hz（eDP 可选）"
          ],
          [
            "显示数量",
            "四选三"
          ]
        ]
      },
      {
        "group": "I/O 接口",
        "icon": "expand",
        "rows": [
          [
            "USB",
            "2 × USB 3.2 + 2 × USB 2.0 + 2 × USB 2.0（排针）"
          ],
          [
            "串口",
            "6 × RS232 或 3 × RS232 + 3 × RS485"
          ],
          [
            "GPIO",
            "8-bit DIO（4 GPI + 4 GPO）"
          ],
          [
            "扩展",
            "M.2 2230 WiFi、M.2 3052 5G"
          ]
        ]
      },
      {
        "group": "网络与音频",
        "icon": "network",
        "rows": [
          [
            "LAN",
            "2 × RJ45 Intel I210-AT GbE"
          ],
          [
            "Audio",
            "Line out + MIC（排针）"
          ]
        ]
      },
      {
        "group": "电源与环境",
        "icon": "power",
        "rows": [
          [
            "电源",
            "9–36V，AT/ATX"
          ],
          [
            "UPS",
            "10 秒（12–36V），选配"
          ],
          [
            "工作温度",
            "-20 ~ 60℃"
          ],
          [
            "存储温度",
            "-40 ~ 85℃"
          ],
          [
            "认证",
            "CE / FCC，ESD 4 级、浪涌 4 级、雷击 4 级"
          ],
          [
            "操作系统",
            "Ubuntu 20.04+ / WIN10 / WIN11"
          ],
          [
            "尺寸",
            "146 × 102 mm"
          ]
        ]
      },
      {
        "group": "订购信息",
        "icon": "box",
        "rows": [
          [
            "ATSU-B201",
            "X7425E / DDR5 / 2 × LAN"
          ]
        ]
      }
    ]
  },
  {
    "id": "b202",
    "name": "ATSU-B202",
    "cat": "sbc",
    "tagline": "Intel N97 3.5 英寸嵌入式单板",
    "desc": "146×102mm 3.5 英寸单板，N97 + DDR4，5 网口与 6 路串口，适合零售、网关与多网口边缘设备。",
    "image": "assets/img/product-b202.webp?v=4",
    "badges": [
      "3.5\"",
      "146 × 102 mm",
      "5 × LAN"
    ],
    "form": "3.5 英寸嵌入式单板",
    "size": "146 × 102 mm",
    "cpuShort": "Intel N97",
    "memShort": "DDR4 / 16GB",
    "tempShort": "-20 ~ 60℃",
    "datasheet": "assets/download/ATSU-B201-B202-datasheet.pdf",
    "highlights": [
      "Intel N97，4 核 4 线程，2.0–3.6GHz，TDP 12W",
      "1 × DDR4 3200 SO-DIMM，最高 16GB",
      "5 × Intel I210 GbE，支持网络唤醒",
      "6 × RS232（可选 3×RS232+3×RS485，隔离可选）",
      "HDMI 2.0 / DP 1.4 / VGA / LVDS 四选三",
      "9–36V 宽压，UPS 10 秒备电可选，146×102mm"
    ],
    "specs": [
      {
        "group": "处理器系统",
        "icon": "cpu",
        "rows": [
          [
            "CPU",
            "Intel N97（X7211E 可选）"
          ],
          [
            "内核",
            "4 核 4 线程（X7211E 2 核 4 线程）"
          ],
          [
            "频率",
            "2.0–3.6GHz（X7211E 1.0–3.2GHz）"
          ],
          [
            "TDP",
            "12W（X7211E 6W）"
          ]
        ]
      },
      {
        "group": "内存与存储",
        "icon": "chip",
        "rows": [
          [
            "内存",
            "1 × DDR4 3200 SO-DIMM，最高 16GB"
          ],
          [
            "M.2",
            "1 × M.2 2242 SATA（PCIe x1/x4 BOM 可选）"
          ],
          [
            "SATA",
            "1 × SATA 7pin"
          ]
        ]
      },
      {
        "group": "显示",
        "icon": "monitor",
        "rows": [
          [
            "HDMI",
            "2.0，最高 4K @60Hz"
          ],
          [
            "DP",
            "1.4a，最高 4K @60Hz"
          ],
          [
            "VGA",
            "最高 2048×1536 @75Hz"
          ],
          [
            "LVDS",
            "24-bit 双通道，最高 1920×1080 @120Hz（eDP 可选）"
          ],
          [
            "显示数量",
            "四选三"
          ]
        ]
      },
      {
        "group": "I/O 接口",
        "icon": "expand",
        "rows": [
          [
            "USB",
            "2 × USB 3.2 + 2 × USB 2.0 + 2 × USB 2.0（排针）"
          ],
          [
            "串口",
            "6 × RS232 或 3 × RS232 + 3 × RS485"
          ],
          [
            "GPIO",
            "8-bit DIO（4 GPI + 4 GPO）"
          ],
          [
            "扩展",
            "M.2 2230 WiFi、M.2 3052 5G"
          ]
        ]
      },
      {
        "group": "网络与音频",
        "icon": "network",
        "rows": [
          [
            "LAN",
            "5 × RJ45 Intel I210-AT GbE"
          ],
          [
            "Audio",
            "Line out + MIC（排针）"
          ]
        ]
      },
      {
        "group": "电源与环境",
        "icon": "power",
        "rows": [
          [
            "电源",
            "9–36V，AT/ATX"
          ],
          [
            "UPS",
            "10 秒（12–36V），选配"
          ],
          [
            "工作温度",
            "-20 ~ 60℃"
          ],
          [
            "存储温度",
            "-40 ~ 85℃"
          ],
          [
            "认证",
            "CE / FCC，ESD 4 级、浪涌 4 级、雷击 4 级"
          ],
          [
            "操作系统",
            "Ubuntu 20.04+ / WIN10 / WIN11"
          ],
          [
            "尺寸",
            "146 × 102 mm"
          ]
        ]
      },
      {
        "group": "订购信息",
        "icon": "box",
        "rows": [
          [
            "ATSU-B202",
            "N97 / DDR4 / 5 × LAN"
          ],
          [
            "ATSU-B202-X7211E",
            "X7211E / 6W / 可选"
          ]
        ]
      }
    ]
  },
  {
    "id": "b501",
    "name": "ATSU-B501",
    "cat": "board",
    "tagline": "海光 34XX 系列 Micro ATX 国产化主板",
    "desc": "240×240mm Micro ATX 主板，海光 3450E / 3490，4 通道 DDR5 与 4 网口，面向网安、视觉与边缘服务器。",
    "image": "assets/img/product-b501.webp?v=3",
    "badges": [
      "Micro ATX",
      "240 × 240 mm",
      "国产化"
    ],
    "form": "Micro ATX 工业主板",
    "size": "240 × 240 mm",
    "cpuShort": "海光 3450E / 3490",
    "memShort": "4 × DDR5 / 128GB",
    "tempShort": "0 ~ 60℃",
    "datasheet": "assets/download/ATSU-B501-datasheet.pdf",
    "featured": true,
    "highlights": [
      "海光 3450E（8 核）/ 3490（16 核），TDP 75W / 135W",
      "4 × DDR5 5600 U-DIMM，ECC / Non-ECC，最高 128GB",
      "4 × Intel I350AM4 千兆网口",
      "1 × PCIe Gen4 x16（可拆 2 × x8）+ 2 × PCIe Gen4 x4",
      "4 × SATA 3.0，支持 RAID 0/1/5",
      "240×240mm，ATX3.1 / 12–28V DCIN，双显 HDMI + VGA"
    ],
    "specs": [
      {
        "group": "处理器系统",
        "icon": "cpu",
        "rows": [
          [
            "CPU",
            "海光 3450E / 3490"
          ],
          [
            "内核",
            "8 / 16"
          ],
          [
            "频率",
            "3.6GHz / 2.8GHz"
          ],
          [
            "TDP",
            "75W / 135W"
          ]
        ]
      },
      {
        "group": "内存",
        "icon": "chip",
        "rows": [
          [
            "类型",
            "ECC / Non-ECC"
          ],
          [
            "速率",
            "DDR5 5600MHz"
          ],
          [
            "插槽",
            "4 × DDR5 U-DIMM"
          ],
          [
            "最大容量",
            "128GB（4 × 32GB）"
          ]
        ]
      },
      {
        "group": "显示",
        "icon": "monitor",
        "rows": [
          [
            "HDMI",
            "4K @30Hz"
          ],
          [
            "VGA",
            "4K @30Hz"
          ],
          [
            "显示数量",
            "双独立显示"
          ]
        ]
      },
      {
        "group": "网络与音频",
        "icon": "network",
        "rows": [
          [
            "LAN",
            "4 × RJ45 Intel I350AM4，10/100/1000Mbps"
          ],
          [
            "Audio",
            "Line-in / Line-out / Mic-in"
          ]
        ]
      },
      {
        "group": "存储与扩展",
        "icon": "expand",
        "rows": [
          [
            "M.2",
            "1 × M.2 2280 NVMe（PCIe x1）"
          ],
          [
            "SATA",
            "4 × SATA 3.0，RAID 0/1/5"
          ],
          [
            "PCIe",
            "1 × PCIe x16 Gen4（2 × x8 可选）+ 2 × PCIe x4 Gen4"
          ],
          [
            "Mini PCIe",
            "1 × Full-size，带 SIM 卡槽"
          ],
          [
            "USB",
            "4 × USB 3.0 + 4 × USB 3.0 排针 + 2 × USB 2.0"
          ],
          [
            "串口",
            "2 × RS232/422/485 + 8 × RS232 排针"
          ],
          [
            "GPIO",
            "8 × GPIO 排针"
          ]
        ]
      },
      {
        "group": "电源与环境",
        "icon": "power",
        "rows": [
          [
            "电源",
            "ATX3.1 或 12–28V DCIN，ATX/AT"
          ],
          [
            "工作温度",
            "0 ~ 60℃"
          ],
          [
            "存储温度",
            "-40 ~ 85℃"
          ],
          [
            "操作系统",
            "Ubuntu / 麒麟 / UOS / WIN10 64bit"
          ],
          [
            "尺寸",
            "240 × 240 mm"
          ]
        ]
      },
      {
        "group": "订购信息",
        "icon": "box",
        "rows": [
          [
            "ATSU-B501",
            "3450E / 3490，按项目配置"
          ]
        ]
      }
    ]
  },
  {
    "id": "c201",
    "name": "ATSU-C201",
    "cat": "box",
    "tagline": "Intel Tiger Lake 小型无风扇 Box PC",
    "desc": "159.6×110.9×46.9mm 铝合金无风扇整机，11 代 i3/i5/i7，4 网口与 2 路 CAN，适合视觉、机器人与边缘网关。",
    "image": "assets/img/product-c201.webp?v=8",
    "badges": [
      "Box PC",
      "4 × LAN",
      "2 × CAN"
    ],
    "form": "小型无风扇 Box PC",
    "size": "159.6 × 110.9 × 46.9 mm",
    "cpuShort": "i3-1115G4 / i5-1135G7 / i7-1165G7",
    "memShort": "DDR4 / 32GB",
    "tempShort": "-20 ~ 60℃",
    "datasheet": "assets/download/ATSU-C201-datasheet.pdf",
    "isNew": true,
    "highlights": [
      "11 代 Tiger Lake i3-1115G4 / i5-1135G7 / i7-1165G7，28W",
      "1 × DDR4 2666/3200 SO-DIMM，最高 32GB",
      "4 × Intel I210 GbE，支持网络唤醒",
      "2~4 × RS232/422/485 + 2 × CANBUS 2.0",
      "HDMI + DP 双独立 4K 显示",
      "12–24V 输入，铝合金机身，壁挂 / 导轨安装"
    ],
    "specs": [
      {
        "group": "处理器系统",
        "icon": "cpu",
        "rows": [
          [
            "CPU",
            "i3-1115G4 / i5-1135G7 / i7-1165G7"
          ],
          [
            "内核",
            "2C/4T / 4C/8T / 4C/8T"
          ],
          [
            "频率",
            "3.0–4.1GHz / 2.4–4.2GHz / 2.8–4.7GHz"
          ],
          [
            "TDP",
            "28W"
          ]
        ]
      },
      {
        "group": "内存与存储",
        "icon": "chip",
        "rows": [
          [
            "内存",
            "1 × DDR4 2666/3200 SO-DIMM，最高 32GB"
          ],
          [
            "M.2",
            "1 × M.2 2242 SATA"
          ]
        ]
      },
      {
        "group": "显示",
        "icon": "monitor",
        "rows": [
          [
            "HDMI",
            "4096×2160 @60Hz"
          ],
          [
            "DP",
            "4096×2160 @60Hz"
          ],
          [
            "显示数量",
            "双独立显示"
          ]
        ]
      },
      {
        "group": "I/O 接口",
        "icon": "expand",
        "rows": [
          [
            "USB",
            "4 × USB 3.1"
          ],
          [
            "串口",
            "2~4 × RS232/422/485"
          ],
          [
            "CAN",
            "2 × CANBUS 2.0（DB9）"
          ],
          [
            "GPIO",
            "8-bit DIO"
          ],
          [
            "扩展",
            "1 × Full-size Mini PCIe + 1 × M.2 2230 WiFi"
          ]
        ]
      },
      {
        "group": "网络",
        "icon": "network",
        "rows": [
          [
            "LAN",
            "4 × RJ45 Intel I210-AT GbE"
          ]
        ]
      },
      {
        "group": "电源与环境",
        "icon": "power",
        "rows": [
          [
            "电源",
            "12–24V，AT/ATX，60W 适配器选配"
          ],
          [
            "工作温度",
            "-20 ~ 60℃"
          ],
          [
            "存储温度",
            "-40 ~ 85℃"
          ],
          [
            "认证",
            "CE / FCC"
          ],
          [
            "操作系统",
            "Ubuntu 20.04+ / WIN10 / WIN11"
          ],
          [
            "尺寸",
            "159.6 × 110.9 × 46.9 mm"
          ],
          [
            "材质",
            "铝合金，壁挂 / 导轨"
          ]
        ]
      },
      {
        "group": "订购信息",
        "icon": "box",
        "rows": [
          [
            "ATSU-C201-01-S04A1",
            "i3-1115G4 / 4G / 128G"
          ],
          [
            "ATSU-C201-02-S08A2",
            "i5-1135G7 / 8G / 256G"
          ],
          [
            "ATSU-C201-03-S16A5",
            "i7-1165G7 / 16G / 512G"
          ]
        ]
      }
    ]
  },
  {
    "id": "c202",
    "name": "ATSU-C202",
    "cat": "box",
    "tagline": "Intel Alder Lake-N 小型无风扇 Box PC",
    "desc": "172×150×60mm 铝合金无风扇整机，X7425E / N97 / X7211E，2~5 网口与 6 路串口，IO 模块可定制。",
    "image": "assets/img/product-c202.webp?v=5",
    "badges": [
      "Box PC",
      "2~5 × LAN",
      "6 × COM"
    ],
    "form": "小型无风扇 Box PC",
    "size": "172 × 150 × 60 mm",
    "cpuShort": "X7425E / N97 / X7211E",
    "memShort": "DDR4/DDR5 / 16GB",
    "tempShort": "-20 ~ 60℃",
    "datasheet": "assets/download/ATSU-C202-datasheet.pdf",
    "isNew": true,
    "highlights": [
      "X7425E / N97 / X7211E，TDP 6–12W",
      "DDR4 / DDR5 SO-DIMM 可选，最高 16GB",
      "2~5 × Intel I210 GbE，6 路串口 IO 模块可定制",
      "HDMI + DP + VGA 三显示，LVDS / eDP 可选",
      "M.2 2242 + 2.5 英寸 SATA，WiFi / 5G 扩展",
      "9–36V 宽压，UPS 可选，壁挂 / 导轨安装"
    ],
    "specs": [
      {
        "group": "处理器系统",
        "icon": "cpu",
        "rows": [
          [
            "CPU",
            "X7425E / N97 / X7211E"
          ],
          [
            "内核",
            "4C/4T / 4C/4T / 2C/2T"
          ],
          [
            "频率",
            "1.5–3.4GHz / 2.0–3.6GHz / 1.0–3.2GHz"
          ],
          [
            "TDP",
            "12W / 12W / 6W"
          ]
        ]
      },
      {
        "group": "内存与存储",
        "icon": "chip",
        "rows": [
          [
            "内存",
            "1 × DDR4/DDR5 SO-DIMM，最高 16GB"
          ],
          [
            "M.2",
            "1 × M.2 2242 SATA（PCIe 可选）"
          ],
          [
            "SATA",
            "1 × 2.5 英寸 SATA 3.0，选配"
          ]
        ]
      },
      {
        "group": "显示",
        "icon": "monitor",
        "rows": [
          [
            "HDMI",
            "2.0，4K @60Hz"
          ],
          [
            "DP",
            "1.4a，4K @60Hz"
          ],
          [
            "VGA",
            "2048×1536 @75Hz"
          ],
          [
            "LVDS",
            "24-bit 双通道（eDP 可选）"
          ],
          [
            "显示数量",
            "三显示 HDMI + DP + VGA"
          ]
        ]
      },
      {
        "group": "I/O 接口",
        "icon": "expand",
        "rows": [
          [
            "USB",
            "2 × USB 3.2 + 2 × USB 2.0 + 2 × USB 2.0 排针"
          ],
          [
            "串口",
            "6 × RS232 或 3 × RS232 + 3 × RS485"
          ],
          [
            "GPIO",
            "8-bit DIO（4 GPI + 4 GPO）"
          ],
          [
            "扩展",
            "M.2 2230 WiFi、M.2 3052 5G"
          ]
        ]
      },
      {
        "group": "网络",
        "icon": "network",
        "rows": [
          [
            "LAN",
            "2~5 × RJ45 Intel I210-AT GbE"
          ]
        ]
      },
      {
        "group": "电源与环境",
        "icon": "power",
        "rows": [
          [
            "电源",
            "9–36V，AT/ATX，UPS 10 秒选配"
          ],
          [
            "工作温度",
            "-20 ~ 60℃"
          ],
          [
            "存储温度",
            "-40 ~ 85℃"
          ],
          [
            "认证",
            "CE / FCC，ESD 4 级 / EFT 4 级 / Surge 4 级"
          ],
          [
            "操作系统",
            "Ubuntu 20.04+ / WIN10 / WIN11"
          ],
          [
            "尺寸",
            "172 × 150 × 60 mm"
          ],
          [
            "材质",
            "铝合金，壁挂 / 导轨"
          ]
        ]
      },
      {
        "group": "订购信息",
        "icon": "box",
        "rows": [
          [
            "ATSU-C202-00-SXXAX",
            "X7425E / DDR5 / 5 LAN"
          ],
          [
            "ATSU-C202-01-SXXAX",
            "X7425E / DDR4 / 5 LAN"
          ]
        ]
      }
    ]
  },
  {
    "id": "c206",
    "name": "ATSU-C206",
    "cat": "box",
    "tagline": "Intel Elkhart Lake 小型无风扇 Box PC",
    "desc": "159.6×110.9×46.9mm 铝合金无风扇整机，J6412 四核，4 网口与 2 路 CAN，适合视觉、机器人与边缘采集。",
    "image": "assets/img/product-c206.webp?v=5",
    "badges": [
      "Box PC",
      "4 × LAN",
      "2 × CAN"
    ],
    "form": "小型无风扇 Box PC",
    "size": "159.6 × 110.9 × 46.9 mm",
    "cpuShort": "Intel Celeron J6412",
    "memShort": "DDR4 / 16GB",
    "tempShort": "-20 ~ 60℃",
    "datasheet": "assets/download/ATSU-C206-datasheet.pdf",
    "isNew": true,
    "highlights": [
      "Intel Celeron J6412 四核 2.0–2.6GHz",
      "1 × DDR4 2666/3200 SO-DIMM，最高 16GB",
      "4 × Intel I210 GbE，支持网络唤醒",
      "2~4 × RS232/422/485 + 2 × CANBUS 2.0",
      "HDMI + DP 双独立 4K 显示",
      "12–24V 输入，铝合金机身，壁挂 / 导轨安装"
    ],
    "specs": [
      {
        "group": "处理器系统",
        "icon": "cpu",
        "rows": [
          [
            "CPU",
            "Intel Celeron J6412"
          ],
          [
            "内核",
            "4 核"
          ],
          [
            "频率",
            "2.0GHz，Turbo 2.6GHz"
          ],
          [
            "TDP",
            "10W"
          ]
        ]
      },
      {
        "group": "内存与存储",
        "icon": "chip",
        "rows": [
          [
            "内存",
            "1 × DDR4 2666/3200 SO-DIMM，最高 16GB"
          ],
          [
            "M.2",
            "1 × M.2 2242 SATA"
          ]
        ]
      },
      {
        "group": "显示",
        "icon": "monitor",
        "rows": [
          [
            "HDMI",
            "4096×2160 @60Hz"
          ],
          [
            "DP",
            "4096×2160 @60Hz"
          ],
          [
            "显示数量",
            "双独立显示"
          ]
        ]
      },
      {
        "group": "I/O 接口",
        "icon": "expand",
        "rows": [
          [
            "USB",
            "4 × USB 3.1"
          ],
          [
            "串口",
            "2~4 × RS232/422/485"
          ],
          [
            "CAN",
            "2 × CANBUS 2.0（DB9）"
          ],
          [
            "GPIO",
            "8-bit DIO"
          ],
          [
            "扩展",
            "1 × Full-size Mini PCIe + 1 × M.2 2230 WiFi"
          ]
        ]
      },
      {
        "group": "网络",
        "icon": "network",
        "rows": [
          [
            "LAN",
            "4 × RJ45 Intel I210-AT GbE"
          ]
        ]
      },
      {
        "group": "电源与环境",
        "icon": "power",
        "rows": [
          [
            "电源",
            "12–24V，AT/ATX，60W 适配器选配"
          ],
          [
            "工作温度",
            "-20 ~ 60℃"
          ],
          [
            "存储温度",
            "-40 ~ 85℃"
          ],
          [
            "认证",
            "CE / FCC"
          ],
          [
            "操作系统",
            "Ubuntu 20.04+ / WIN10 / WIN11"
          ],
          [
            "尺寸",
            "159.6 × 110.9 × 46.9 mm"
          ],
          [
            "材质",
            "铝合金，壁挂 / 导轨"
          ]
        ]
      },
      {
        "group": "订购信息",
        "icon": "box",
        "rows": [
          [
            "ATSU-C206-00-S04A1",
            "J6412 / 4G / 128G"
          ],
          [
            "ATSU-C206-00-S08A2",
            "J6412 / 8G / 256G"
          ],
          [
            "ATSU-C206-00-S16A5",
            "J6412 / 16G / 512G"
          ]
        ]
      }
    ]
  },
  {
    "id": "ipc450",
    "name": "ATSU-IPC-450",
    "cat": "system",
    "tagline": "4U 上架式工控机箱",
    "desc": "标准 4U 19 英寸机箱，支持 ATX / Micro-ATX 主板，8 个 3.5 英寸硬盘位与 7 个全高扩展槽。",
    "image": "assets/img/product-ipc450.webp?v=2",
    "badges": [
      "4U",
      "450 × 427 × 177 mm",
      "7 槽"
    ],
    "form": "4U 上架式工控机箱",
    "size": "450 × 427 × 177 mm",
    "cpuShort": "ATX / Micro-ATX",
    "memShort": "8 × 3.5\" 硬盘位",
    "tempShort": "—",
    "datasheet": "assets/download/ATSU-IPC-450-datasheet.pdf",
    "highlights": [
      "4U 19 英寸标准上架，深 450 × 宽 427 × 高 177mm",
      "8 × 3.5\" 硬盘位，另配 1 × 3.5\" 软驱位与 2 × 5.25\" 光驱位",
      "7 × 全高 PCI/PCIe 扩展槽",
      "前置 1 × 12025 风扇 + 后置 2 × 8025 风扇",
      "1.2mm SGCC 耐指纹钢板，外表面电脑白喷涂",
      "支持标准 ATX / Micro-ATX 主板与 ATX 电源"
    ],
    "specs": [
      {
        "group": "结构与主板",
        "icon": "box",
        "rows": [
          [
            "尺寸",
            "深 450 × 宽 427 × 高 177 mm"
          ],
          [
            "材质",
            "1.2mm SGCC 环保耐指纹钢板"
          ],
          [
            "表面处理",
            "外表面电脑白喷涂"
          ],
          [
            "适用主板",
            "标准 ATX / Micro-ATX，12\" × 9.6\" 及以下"
          ],
          [
            "电源",
            "标准 ATX 电源"
          ]
        ]
      },
      {
        "group": "存储与扩展",
        "icon": "expand",
        "rows": [
          [
            "硬盘位",
            "8 × 3.5\""
          ],
          [
            "软驱位",
            "1 × 3.5\"（兼容 3.5\" 硬盘）"
          ],
          [
            "光驱位",
            "2 × 5.25\""
          ],
          [
            "扩展槽",
            "7 × PCI/PCIe 全高"
          ],
          [
            "USB",
            "2 × 前置 USB"
          ]
        ]
      },
      {
        "group": "散热",
        "icon": "power",
        "rows": [
          [
            "风扇",
            "前面板 1 × 12025 + 后窗 2 × 8025"
          ]
        ]
      },
      {
        "group": "应用领域",
        "icon": "network",
        "rows": [
          [
            "典型场景",
            "工业控制、智能交通、机械自动化、物联网、安防监控"
          ]
        ]
      }
    ]
  },
  {
    "id": "ipc718",
    "name": "ATSU-IPC-718",
    "cat": "system",
    "tagline": "七槽加固式壁挂机箱",
    "desc": "330 × 330 × 180mm 加固壁挂机箱，支持标准 ATX 主板、7 个全高扩展槽，可装长度 ≤275mm 的扩展卡。",
    "image": "assets/img/product-ipc718.webp?v=2",
    "badges": [
      "壁挂式",
      "330 × 330 × 180 mm",
      "7 槽"
    ],
    "form": "七槽加固式壁挂机箱",
    "size": "330 × 330 × 180 mm",
    "cpuShort": "标准 ATX",
    "memShort": "4 盘位",
    "tempShort": "—",
    "datasheet": "assets/download/ATSU-IPC-718-datasheet.pdf",
    "highlights": [
      "330 × 330 × 180mm，1.0mm SGCC 加固结构",
      "7 × 全高 PCI/PCIe 扩展槽，支持长度 ≤275mm 的扩展卡",
      "1 × 3.5\" + 2 × 2.5\" + 1 × 2.5\"/3.5\" 盘位",
      "2 个 9cm 风扇位，标配 1 × 9025B 风扇",
      "支持标准 ATX 主板与 ATX 电源，CPU 散热器 ≤70mm",
      "后窗 8 × DB9、1 × DB37、1 × 4Pin 凤凰端子"
    ],
    "specs": [
      {
        "group": "结构与主板",
        "icon": "box",
        "rows": [
          [
            "尺寸",
            "330 × 330 × 180 mm"
          ],
          [
            "材质",
            "1.0mm SGCC 环保耐指纹钢板"
          ],
          [
            "表面处理",
            "外表面喷涂，内部配件不喷"
          ],
          [
            "适用主板",
            "标准 ATX，12\" × 9.6\" 及以下"
          ],
          [
            "电源",
            "标准 ATX 电源"
          ],
          [
            "CPU 散热器",
            "高度 ≤70mm"
          ]
        ]
      },
      {
        "group": "存储与扩展",
        "icon": "expand",
        "rows": [
          [
            "硬盘位",
            "1 × 3.5\"、2 × 2.5\"、1 × 2.5\"/3.5\""
          ],
          [
            "扩展槽",
            "7 × 全高 PCI/PCIe，支持 ≤275mm 扩展卡"
          ],
          [
            "前置接口",
            "2 × USB 2.0（可选 USB 3.0）"
          ],
          [
            "后窗接口",
            "8 × DB9、1 × DB37、1 × 4Pin 凤凰端子"
          ]
        ]
      },
      {
        "group": "散热与控制",
        "icon": "power",
        "rows": [
          [
            "风扇",
            "2 × 9cm 风扇位，标配 1 × 9025B"
          ],
          [
            "系统控制",
            "POWER LED、HDD LED、RESET SW、POWER SW"
          ]
        ]
      },
      {
        "group": "应用领域",
        "icon": "network",
        "rows": [
          [
            "典型场景",
            "机器视觉、AI、工业控制、智能交通、机械自动化、物联网"
          ]
        ]
      }
    ]
  }
];

/* 在售的其他机型（来自原厂产品线） */
const LEGACY = [
  { name: "HY-2303", cat: "工业主板", note: "飞腾腾锐 E2000-Q" },
  { name: "HY-2117", cat: "工业主板", note: "飞腾 FT-2000/4" },
  { name: "HY-2022", cat: "工业主板", note: "Intel Atom C3000" },
  { name: "HY-1704", cat: "工业主板", note: "Intel 6/7 代 Core" },
  { name: "HY-IQ67-XA01", cat: "工业主板", note: "ATX 工业主板" },
  { name: "HY-PELK-LW01", cat: "无风扇工控机", note: "Elkhart Lake BOX" },
  { name: "HY-RTLU-LW01", cat: "无风扇工控机", note: "紧凑型 BOX PC" },
  { name: "HY-W21R-LD01", cat: "平板电脑", note: "21.5\" 工业平板" },
  { name: "HY-4LAN-350A", cat: "网安设备", note: "4 网口网安平台" }
];

const HOME = {
  phone: "189 3063 3465",
  phoneRaw: "18930633465",
  tel: "0512-57567108",
  email: "blue.wang@hip-hytech.com",
  address: "江苏省昆山市吴淞江南路 888 号 8 楼",
  addressShort: "昆山 · 吴淞江南路 888 号"
};

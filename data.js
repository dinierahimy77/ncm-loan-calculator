// Prices, deposits, rates and models. Edit here, then re-upload this file.
// harga = cash price, loan = loan price, deposit = minimum deposit, kadar = flat rate % per month, tahun = max years
const DATA = {
  "motor": [
    {
      "id": "yamaha-135lc-fi-v8",
      "jenama": "Yamaha",
      "model": "135LC FI V8",
      "harga": 9850,
      "nota": "",
      "loan": 10835,
      "deposit": 800,
      "kadar": 0.833,
      "tahun": 5,
      "hadap": "kanan",
      "warna": [
        {
          "nama": "Matador Red",
          "img": "img/motor/yamaha-135lc-fi-v8-matador-red.webp"
        },
        {
          "nama": "Samba Green",
          "img": "img/motor/yamaha-135lc-fi-v8-samba-green.webp"
        },
        {
          "nama": "Tank White",
          "img": "img/motor/yamaha-135lc-fi-v8-tank-white.webp"
        }
      ],
      "logoModel": "135lc",
      "akhirLogo": "V8"
    },
    {
      "id": "yamaha-135lc-fi-v8-se",
      "jenama": "Yamaha",
      "model": "135LC FI V8 SE",
      "harga": 10550,
      "nota": "",
      "loan": 11650,
      "deposit": 1165,
      "kadar": 0.833,
      "tahun": 5,
      "hadap": "kanan",
      "warna": [
        {
          "nama": "Red Titan",
          "img": "img/motor/yamaha-135lc-fi-v8-se-red-titan.webp"
        }
      ],
      "logoModel": "135lc",
      "akhirLogo": "V8 SE"
    },
    {
      "id": "yamaha-135lc-fi-v8-le",
      "jenama": "Yamaha",
      "model": "135LC FI V8 LE",
      "harga": 11100,
      "nota": "",
      "loan": 12650,
      "deposit": 1265,
      "kadar": 0.833,
      "tahun": 5,
      "hadap": "kanan",
      "warna": [
        {
          "nama": "Celeste",
          "img": "img/motor/yamaha-135lc-fi-v8-le-celeste.webp"
        }
      ],
      "logoModel": "135lc",
      "akhirLogo": "V8 LE"
    },
    {
      "id": "yamaha-y15zr",
      "jenama": "Yamaha",
      "model": "Y15ZR",
      "harga": 9700,
      "nota": "",
      "loan": 11585,
      "deposit": 200,
      "kadar": 0.833,
      "tahun": 5,
      "hadap": "kanan",
      "warna": [
        {
          "nama": "Cyan Jade",
          "img": "img/motor/yamaha-y15zr-cyan-jade.webp"
        },
        {
          "nama": "Aqua Violet",
          "img": "img/motor/yamaha-y15zr-aqua-violet.webp"
        },
        {
          "nama": "Blue Spark",
          "img": "img/motor/yamaha-y15zr-blue-spark.webp"
        }
      ],
      "logoModel": "y15zr",
      "akhirLogo": ""
    },
    {
      "id": "yamaha-y15zr-se",
      "jenama": "Yamaha",
      "model": "Y15ZR SE",
      "harga": 10200,
      "nota": "",
      "loan": 12075,
      "deposit": 150,
      "kadar": 0.833,
      "tahun": 5,
      "hadap": "kanan",
      "warna": [
        {
          "nama": "Royal Maroon",
          "img": "img/motor/yamaha-y15zr-se-royal-maroon.webp"
        }
      ],
      "logoModel": "y15zr",
      "akhirLogo": "SE"
    },
    {
      "id": "yamaha-y16zr-r",
      "jenama": "Yamaha",
      "model": "Y16ZR-R",
      "harga": 11950,
      "nota": "",
      "loan": 13150,
      "deposit": 1000,
      "kadar": 0.833,
      "tahun": 5,
      "hadap": "kanan",
      "warna": [
        {
          "nama": "Kouka Grey",
          "img": "img/motor/yamaha-y16zr-r-kouka-grey.webp"
        },
        {
          "nama": "Raijin Green",
          "img": "img/motor/yamaha-y16zr-r-raijin-green.webp"
        },
        {
          "nama": "Yoru Black",
          "img": "img/motor/yamaha-y16zr-r-yoru-black.webp"
        }
      ],
      "logoModel": "y16zr-r",
      "akhirLogo": "",
      "logoSkala": 1.6
    },
    {
      "id": "yamaha-y16zr-r-prima-pramac",
      "jenama": "Yamaha",
      "model": "Y16ZR-R PRIMA PRAMAC",
      "harga": 15880,
      "nota": "",
      "loan": 17100,
      "deposit": 1710,
      "kadar": 0.833,
      "tahun": 5,
      "hadap": "kanan",
      "warna": [
        {
          "nama": "Pramac",
          "img": "img/motor/yamaha-y16zr-r-prima-pramac-pramac.webp"
        }
      ],
      "logoModel": "y16zr-r-pramac",
      "akhirLogo": "",
      "logoSkala": 1.3
    },
    {
      "id": "yamaha-xsr-155",
      "jenama": "Yamaha",
      "model": "XSR-155",
      "harga": 13950,
      "nota": "",
      "loan": 15500,
      "deposit": 1550,
      "kadar": 0.833,
      "tahun": 5,
      "hadap": "kiri",
      "warna": [
        {
          "nama": "Royale Hitam",
          "img": "img/motor/yamaha-xsr-155-royale-hitam.webp"
        },
        {
          "nama": "Perak Klasik",
          "img": "img/motor/yamaha-xsr-155-perak-klasik.webp"
        },
        {
          "nama": "Malar Hijau",
          "img": "img/motor/yamaha-xsr-155-malar-hijau.webp"
        }
      ],
      "logoModel": "xsr155",
      "akhirLogo": ""
    },
    {
      "id": "yamaha-mt-15",
      "jenama": "Yamaha",
      "model": "MT-15",
      "harga": 13300,
      "nota": "",
      "loan": 13950,
      "deposit": 0,
      "kadar": 0.833,
      "tahun": 5,
      "hadap": "kiri",
      "warna": [
        {
          "nama": "Ice Storm",
          "img": "img/motor/yamaha-mt-15-ice-storm.webp"
        },
        {
          "nama": "Midnight Black",
          "img": "img/motor/yamaha-mt-15-midnight-black.webp"
        }
      ],
      "logoModel": "mt-15",
      "akhirLogo": ""
    },
    {
      "id": "yamaha-r15-m",
      "jenama": "Yamaha",
      "model": "R15-M",
      "harga": 15500,
      "nota": "",
      "loan": 16250,
      "deposit": 500,
      "kadar": 0.833,
      "tahun": 5,
      "hadap": "kanan",
      "warna": [
        {
          "nama": "Signature Black",
          "img": "img/motor/yamaha-r15-m-signature-black.webp"
        }
      ],
      "logoModel": "r15",
      "akhirLogo": "M"
    },
    {
      "id": "yamaha-ez115",
      "jenama": "Yamaha",
      "model": "EZ115",
      "harga": 6210,
      "nota": "",
      "loan": 6975,
      "deposit": 0,
      "kadar": 0.833,
      "tahun": 5,
      "hadap": "kiri",
      "warna": [
        {
          "nama": "Green",
          "img": "img/motor/yamaha-ez115-green.webp"
        },
        {
          "nama": "Blue",
          "img": "img/motor/yamaha-ez115-blue.webp"
        },
        {
          "nama": "Grey",
          "img": "img/motor/yamaha-ez115-grey.webp"
        }
      ],
      "logoModel": "ez115",
      "akhirLogo": ""
    },
    {
      "id": "yamaha-pg-1",
      "jenama": "Yamaha",
      "model": "PG-1",
      "harga": 7650,
      "nota": "",
      "loan": 8155,
      "deposit": 100,
      "kadar": 0.833,
      "tahun": 5,
      "hadap": "kanan",
      "warna": [
        {
          "nama": "Classic Black",
          "img": "img/motor/yamaha-pg-1-classic-black.webp"
        },
        {
          "nama": "Sky Blue",
          "img": "img/motor/yamaha-pg-1-sky-blue.webp"
        }
      ],
      "logoModel": "pg-1",
      "akhirLogo": "",
      "logoSkala": 0.78
    },
    {
      "id": "yamaha-ego-gear-pro",
      "jenama": "Yamaha",
      "model": "EGO GEAR PRO",
      "harga": 6750,
      "nota": "",
      "loan": 7245,
      "deposit": 0,
      "kadar": 0.833,
      "tahun": 5,
      "hadap": "kanan",
      "warna": [
        {
          "nama": "Cosmic Blu",
          "img": "img/motor/yamaha-ego-gear-pro-cosmic-blu.webp"
        },
        {
          "nama": "Navy Green",
          "img": "img/motor/yamaha-ego-gear-pro-navy-green.webp"
        },
        {
          "nama": "Stellar White",
          "img": "img/motor/yamaha-ego-gear-pro-stellar-white.webp"
        }
      ],
      "logoModel": "ego-gear-pro",
      "akhirLogo": ""
    },
    {
      "id": "yamaha-ego-avantiz",
      "jenama": "Yamaha",
      "model": "EGO AVANTIZ",
      "harga": 6650,
      "nota": "",
      "loan": 7155,
      "deposit": 0,
      "kadar": 0.833,
      "tahun": 5,
      "hadap": "kanan",
      "warna": [
        {
          "nama": "Black",
          "img": "img/motor/yamaha-ego-avantiz-black.webp"
        },
        {
          "nama": "Blue",
          "img": "img/motor/yamaha-ego-avantiz-blue.webp"
        },
        {
          "nama": "Green",
          "img": "img/motor/yamaha-ego-avantiz-green.webp"
        }
      ],
      "logoModel": "ego-avantiz",
      "akhirLogo": ""
    },
    {
      "id": "yamaha-nmax-abs",
      "jenama": "Yamaha",
      "model": "NMAX ABS",
      "harga": 13450,
      "nota": "",
      "loan": 14620,
      "deposit": 850,
      "kadar": 0.833,
      "tahun": 5,
      "hadap": "kiri",
      "warna": [
        {
          "nama": "Crystal Graphite",
          "img": "img/motor/yamaha-nmax-abs-crystal-graphite.webp"
        },
        {
          "nama": "Icon Blue",
          "img": "img/motor/yamaha-nmax-abs-icon-blue.webp"
        }
      ],
      "logoModel": "nmax",
      "akhirLogo": "ABS"
    },
    {
      "id": "yamaha-nvx-sp",
      "jenama": "Yamaha",
      "model": "NVX SP",
      "harga": 15950,
      "nota": "",
      "loan": 17660,
      "deposit": 650,
      "kadar": 0.833,
      "tahun": 5,
      "hadap": "kanan",
      "warna": [
        {
          "nama": "Cyber Blu",
          "img": "img/motor/yamaha-nvx-sp-cyber-blu.webp"
        },
        {
          "nama": "Gunmetal Grey",
          "img": "img/motor/yamaha-nvx-sp-gunmetal-grey.webp"
        }
      ],
      "logoModel": "nvx",
      "akhirLogo": "SP"
    },
    {
      "id": "yamaha-nvx-abs",
      "jenama": "Yamaha",
      "model": "NVX ABS",
      "harga": 13800,
      "nota": "",
      "loan": 14895,
      "deposit": 450,
      "kadar": 0.833,
      "tahun": 5,
      "hadap": "kanan",
      "warna": [
        {
          "nama": "Electric Yellow",
          "img": "img/motor/yamaha-nvx-abs-electric-yellow.webp"
        },
        {
          "nama": "Violet Rush",
          "img": "img/motor/yamaha-nvx-abs-violet-rush.webp"
        }
      ],
      "logoModel": "nvx",
      "akhirLogo": "ABS"
    },
    {
      "id": "yamaha-nvx-std",
      "jenama": "Yamaha",
      "model": "NVX STD",
      "harga": 11850,
      "nota": "",
      "loan": 13170,
      "deposit": 300,
      "kadar": 0.833,
      "tahun": 5,
      "hadap": "kanan",
      "warna": [
        {
          "nama": "Blue",
          "img": "img/motor/yamaha-nvx-std-blue.webp"
        },
        {
          "nama": "Bronze",
          "img": "img/motor/yamaha-nvx-std-bronze.webp"
        }
      ],
      "logoModel": "nvx",
      "akhirLogo": "STD"
    },
    {
      "id": "yamaha-xmax-250",
      "jenama": "Yamaha",
      "model": "XMAX 250",
      "harga": 28000,
      "nota": "",
      "loan": 29800,
      "deposit": 2980,
      "kadar": 0.5,
      "tahun": 7,
      "hadap": "kiri",
      "warna": [
        {
          "nama": "Ceramic Grey",
          "img": "img/motor/yamaha-xmax-250-ceramic-grey.webp"
        },
        {
          "nama": "Icon Red",
          "img": "img/motor/yamaha-xmax-250-icon-red.webp"
        }
      ],
      "logoModel": "xmax",
      "akhirLogo": "250"
    },
    {
      "id": "yamaha-xmax-300",
      "jenama": "Yamaha",
      "model": "XMAX 300",
      "harga": 32500,
      "nota": "",
      "loan": 33500,
      "deposit": 3350,
      "kadar": 0.5,
      "tahun": 7,
      "hadap": "kanan",
      "warna": [
        {
          "nama": "Crystal Graphite",
          "img": "img/motor/yamaha-xmax-300-crystal-graphite.webp"
        }
      ],
      "logoModel": "xmax",
      "akhirLogo": "300"
    },
    {
      "id": "yamaha-tmax",
      "jenama": "Yamaha",
      "model": "TMAX",
      "harga": 78500,
      "nota": "",
      "loan": 80130,
      "deposit": 7500,
      "kadar": 0.38,
      "tahun": 7,
      "hadap": "kanan",
      "warna": [
        {
          "nama": "Crystal Graphite",
          "img": "img/motor/yamaha-tmax-crystal-graphite.webp"
        },
        {
          "nama": "Ceramic Grey",
          "img": "img/motor/yamaha-tmax-ceramic-grey.webp"
        }
      ],
      "logoModel": "tmax",
      "akhirLogo": ""
    },
    {
      "id": "yamaha-mt-25",
      "jenama": "Yamaha",
      "model": "MT-25",
      "harga": 24900,
      "nota": "",
      "loan": 25850,
      "deposit": 2000,
      "kadar": 0.5,
      "tahun": 7,
      "hadap": "kanan",
      "warna": [
        {
          "nama": "Midnight Cyan",
          "img": "img/motor/yamaha-mt-25-midnight-cyan.webp"
        },
        {
          "nama": "Midnight Black",
          "img": "img/motor/yamaha-mt-25-midnight-black.webp"
        }
      ],
      "logoModel": "mt-25",
      "akhirLogo": ""
    },
    {
      "id": "yamaha-yzf-r25",
      "jenama": "Yamaha",
      "model": "YZF-R25",
      "harga": 23900,
      "nota": "",
      "loan": 24770,
      "deposit": 1900,
      "kadar": 0.5,
      "tahun": 7,
      "hadap": "kanan",
      "warna": [
        {
          "nama": "Icon Blue",
          "img": "img/motor/yamaha-yzf-r25-icon-blue.webp"
        },
        {
          "nama": "Mint Green",
          "img": "img/motor/yamaha-yzf-r25-mint-green.webp"
        }
      ],
      "logoModel": "r25",
      "akhirLogo": ""
    },
    {
      "id": "yamaha-mt-09-v4",
      "jenama": "Yamaha",
      "model": "MT-09 V4",
      "harga": 59650,
      "nota": "",
      "loan": 61100,
      "deposit": 6110,
      "kadar": 0.38,
      "tahun": 7,
      "hadap": "kanan",
      "warna": [
        {
          "nama": "Lightning Blue",
          "img": "img/motor/yamaha-mt-09-v4-lightning-blue.webp"
        },
        {
          "nama": "Tech Black",
          "img": "img/motor/yamaha-mt-09-v4-tech-black.webp"
        }
      ],
      "logoModel": "mt-09",
      "akhirLogo": "V4"
    },
    {
      "id": "yamaha-tracer-9gt-2026",
      "jenama": "Yamaha",
      "model": "TRACER 9GT (2026)",
      "harga": 74200,
      "nota": "",
      "loan": 76600,
      "deposit": 7660,
      "kadar": 0.38,
      "tahun": 7,
      "hadap": "kiri",
      "warna": [
        {
          "nama": "Ceramic Ice",
          "img": "img/motor/yamaha-tracer-9gt-2026-ceramic-ice.webp"
        },
        {
          "nama": "Tech Black",
          "img": "img/motor/yamaha-tracer-9gt-2026-tech-black.webp"
        }
      ],
      "logoModel": "tracer-9-gt",
      "akhirLogo": ""
    },
    {
      "id": "yamaha-tenere-700-2026",
      "jenama": "Yamaha",
      "model": "TENERE 700 (2026)",
      "harga": 61098,
      "nota": "",
      "loan": 63100,
      "deposit": 6310,
      "kadar": 0.38,
      "tahun": 7,
      "hadap": null,
      "warna": [
        {
          "nama": "",
          "img": "img/motor/yamaha-tenere-700-2026-1.webp"
        }
      ],
      "logoModel": "tenere",
      "akhirLogo": "700"
    },
    {
      "id": "modenas-z15gt",
      "jenama": "Modenas",
      "model": "Z15GT",
      "harga": 9000,
      "nota": "",
      "loan": 10070,
      "deposit": 800,
      "kadar": 0.833,
      "tahun": 5,
      "hadap": "kiri",
      "warna": [
        {
          "nama": "Graphite Grey",
          "img": "img/motor/modenas-z15gt-graphite-grey.webp"
        },
        {
          "nama": "Rosso Red",
          "img": "img/motor/modenas-z15gt-rosso-red.webp"
        },
        {
          "nama": "Nardo Grey",
          "img": "img/motor/modenas-z15gt-nardo-grey.webp"
        },
        {
          "nama": "Lime Green",
          "img": "img/motor/modenas-z15gt-lime-green.webp"
        },
        {
          "nama": "Amazon Green",
          "img": "img/motor/modenas-z15gt-amazon-green.webp"
        }
      ],
      "logoModel": "z15gt",
      "akhirLogo": ""
    },
    {
      "id": "modenas-elit-150s",
      "jenama": "Modenas",
      "model": "ELIT 150S",
      "harga": 8200,
      "nota": "",
      "loan": 8960,
      "deposit": 500,
      "kadar": 0.833,
      "tahun": 5,
      "hadap": "kanan",
      "warna": [
        {
          "nama": "Amazon Green",
          "img": "img/motor/modenas-elit-150s-amazon-green.webp"
        },
        {
          "nama": "Glorious Black",
          "img": "img/motor/modenas-elit-150s-glorious-black.webp"
        },
        {
          "nama": "Nardo Grey",
          "img": "img/motor/modenas-elit-150s-nardo-grey.webp"
        }
      ],
      "logoModel": "elit-150s",
      "akhirLogo": ""
    },
    {
      "id": "modenas-elegan",
      "jenama": "Modenas",
      "model": "ELEGAN",
      "harga": 18350,
      "nota": "",
      "loan": 19150,
      "deposit": 1600,
      "kadar": 0.833,
      "tahun": 5,
      "hadap": "kanan",
      "warna": [
        {
          "nama": "Light Sage Green",
          "img": "img/motor/modenas-elegan-light-sage-green.webp"
        },
        {
          "nama": "Matte Brown",
          "img": "img/motor/modenas-elegan-matte-brown.webp"
        },
        {
          "nama": "Bright Grey Blue",
          "img": "img/motor/modenas-elegan-bright-grey-blue.webp"
        }
      ],
      "logoModel": "elegan",
      "akhirLogo": ""
    },
    {
      "id": "modenas-kriss-125-fi",
      "jenama": "Modenas",
      "model": "KRISS 125 FI",
      "harga": 5950,
      "nota": "",
      "loan": 6555,
      "deposit": 300,
      "kadar": 0.833,
      "tahun": 5,
      "hadap": "kanan",
      "warna": [
        {
          "nama": "Glacier Emerald Green",
          "img": "img/motor/modenas-kriss-125-fi-glacier-emerald-green.webp"
        },
        {
          "nama": "Graphite Grey",
          "img": "img/motor/modenas-kriss-125-fi-graphite-grey.webp"
        }
      ],
      "logoModel": "kriss-125-fi",
      "akhirLogo": ""
    },
    {
      "id": "yamaha-yzf-r9",
      "jenama": "Yamaha",
      "model": "YZF-R9",
      "harga": 68000,
      "nota": "Sebelum OTR",
      "loan": 70000,
      "deposit": 7000,
      "kadar": 0.375,
      "tahun": 7,
      "hadap": "kanan",
      "warna": [
        {
          "nama": "Icon Blue",
          "img": "img/motor/yamaha-yzf-r9-icon-blue.webp"
        }
      ],
      "logoModel": "r9",
      "akhirLogo": ""
    },
    {
      "id": "yamaha-mt-09-y-amt",
      "jenama": "Yamaha",
      "model": "MT-09 Y-AMT",
      "booking": true,
      "julat": [
        67000,
        72000
      ],
      "nota": "Sebelum OTR",
      "spec": [
        [
          "Enjin",
          "890cc",
          "3 silinder CP3"
        ],
        [
          "Kuasa",
          "119 PS",
          "@ 10,000 rpm"
        ],
        [
          "Tork",
          "93 Nm",
          "@ 7,000 rpm"
        ],
        [
          "Transmisi",
          "Y-AMT",
          "6 gear auto / manual"
        ],
        [
          "Berat",
          "196 kg",
          "berat basah"
        ],
        [
          "Tangki",
          "14 L",
          ""
        ]
      ],
      "hadap": "kiri",
      "warna": [
        {
          "nama": "Red Metallic",
          "img": "img/motor/yamaha-mt-09-y-amt-red-metallic.webp"
        }
      ],
      "logoModel": "mt-09",
      "akhirLogo": "Y-AMT"
    },
    {
      "id": "yamaha-tracer-9gt-y-amt",
      "jenama": "Yamaha",
      "model": "TRACER 9GT Y-AMT",
      "booking": true,
      "julat": [
        83000,
        88000
      ],
      "nota": "Sebelum OTR",
      "spec": [
        [
          "Enjin",
          "890cc",
          "3 silinder CP3"
        ],
        [
          "Kuasa",
          "119 PS",
          "@ 10,000 rpm"
        ],
        [
          "Tork",
          "93 Nm",
          "@ 7,000 rpm"
        ],
        [
          "Transmisi",
          "Y-AMT",
          "6 gear auto / manual"
        ],
        [
          "Berat",
          "231 kg",
          "berat basah"
        ],
        [
          "Tangki",
          "19 L",
          ""
        ]
      ],
      "hadap": "kiri",
      "warna": [
        {
          "nama": "Bluish Gray Cocktail",
          "img": "img/motor/yamaha-tracer-9gt-y-amt-bluish-gray-cocktail.webp"
        }
      ],
      "logoModel": "tracer-9-gt",
      "akhirLogo": "Y-AMT"
    },
    {
      "id": "yamaha-xsr900",
      "jenama": "Yamaha",
      "model": "XSR900",
      "booking": true,
      "julat": [
        65000,
        70000
      ],
      "nota": "Sebelum OTR",
      "spec": [
        [
          "Enjin",
          "890cc",
          "3 silinder CP3"
        ],
        [
          "Kuasa",
          "119 PS",
          "@ 10,000 rpm"
        ],
        [
          "Tork",
          "93 Nm",
          "@ 7,000 rpm"
        ],
        [
          "Transmisi",
          "6 gear",
          "quickshifter atas / bawah"
        ],
        [
          "Berat",
          "193 kg",
          "berat basah"
        ],
        [
          "Tangki",
          "14 L",
          ""
        ]
      ],
      "hadap": "kiri",
      "warna": [
        {
          "nama": "Black Metallic",
          "img": "img/motor/yamaha-xsr900-black-metallic.webp"
        }
      ],
      "logoModel": "xsr900",
      "akhirLogo": "",
      "logoSkala": 1.2
    },
    {
      "id": "yamaha-mt-07-y-amt",
      "jenama": "Yamaha",
      "model": "MT-07 Y-AMT",
      "booking": true,
      "julat": [
        53000,
        58000
      ],
      "nota": "Sebelum OTR",
      "spec": [
        [
          "Enjin",
          "689cc",
          "2 silinder CP2"
        ],
        [
          "Kuasa",
          "73.4 PS",
          "@ 8,750 rpm"
        ],
        [
          "Tork",
          "68 Nm",
          "@ 6,500 rpm"
        ],
        [
          "Transmisi",
          "Y-AMT",
          "6 gear auto / manual"
        ],
        [
          "Berat",
          "186 kg",
          "berat basah"
        ],
        [
          "Tangki",
          "14 L",
          ""
        ]
      ],
      "hadap": "kiri",
      "warna": [
        {
          "nama": "Matte Dark Gray",
          "img": "img/motor/yamaha-mt-07-y-amt-matte-dark-gray.webp"
        },
        {
          "nama": "Red Solid",
          "img": "img/motor/yamaha-mt-07-y-amt-red-solid.webp"
        }
      ],
      "logoModel": "mt-07",
      "akhirLogo": "Y-AMT"
    },
    {
      "id": "yamaha-rw350",
      "jenama": "Yamaha",
      "model": "RW350",
      "booking": true,
      "julat": [
        32000,
        37000
      ],
      "nota": "Sebelum OTR",
      "spec": [
        [
          "Enjin",
          "327cc",
          "1 silinder, sejukan cecair"
        ],
        [
          "Kuasa",
          "29.2 PS",
          "@ 7,000 rpm"
        ],
        [
          "Tork",
          "31.5 Nm",
          "@ 5,750 rpm"
        ],
        [
          "Transmisi",
          "CVT",
          "automatik"
        ],
        [
          "Mod",
          "3 mod",
          "Street / Explore / Eco"
        ]
      ],
      "hadap": "kanan",
      "warna": [
        {
          "nama": "Sage Blue",
          "img": "img/motor/yamaha-rw350-sage-blue.webp"
        },
        {
          "nama": "Arashi Sand",
          "img": "img/motor/yamaha-rw350-arashi-sand.webp"
        }
      ],
      "logoModel": "rw350",
      "akhirLogo": ""
    },
    {
      "id": "yamaha-rw700",
      "jenama": "Yamaha",
      "model": "RW700",
      "booking": true,
      "julat": [
        60000,
        65000
      ],
      "nota": "Sebelum OTR",
      "spec": [
        [
          "Enjin",
          "689cc",
          "2 silinder CP2"
        ],
        [
          "Kuasa",
          "69.3 PS",
          "@ 8,250 rpm"
        ],
        [
          "Tork",
          "65 Nm",
          "@ 6,500 rpm"
        ],
        [
          "Transmisi",
          "Y-AMT",
          "6 gear auto / manual"
        ],
        [
          "Berat",
          "221 kg",
          "berat basah"
        ],
        [
          "Tangki",
          "14 L",
          ""
        ]
      ],
      "hadap": "kanan",
      "warna": [
        {
          "nama": "Forest Green",
          "img": "img/motor/yamaha-rw700-forest-green.webp"
        },
        {
          "nama": "Midnight Black",
          "img": "img/motor/yamaha-rw700-midnight-black.webp"
        }
      ],
      "logoModel": "rw700",
      "akhirLogo": ""
    }
  ],
  "logo": {
    "ncm": "img/logo/ncm.webp",
    "rakan": "img/logo/rakan.webp",
    "jenama": {
      "Yamaha": "img/logo/jenama-yamaha.webp"
    },
    "model": {
      "135lc": "img/logo/model-135lc.png",
      "ego-avantiz": "img/logo/model-ego-avantiz.png",
      "ego-gear-pro": "img/logo/model-ego-gear-pro.png",
      "elegan": "img/logo/model-elegan.png",
      "elit-150s": "img/logo/model-elit-150s.png",
      "ez115": "img/logo/model-ez115.png",
      "kriss-125-fi": "img/logo/model-kriss-125-fi.png",
      "mt-07": "img/logo/model-mt-07.png",
      "mt-09": "img/logo/model-mt-09.png",
      "mt-15": "img/logo/model-mt-15.png",
      "mt-25": "img/logo/model-mt-25.png",
      "nmax": "img/logo/model-nmax.png",
      "nvx": "img/logo/model-nvx.png",
      "pg-1": "img/logo/model-pg-1.png",
      "r15": "img/logo/model-r15.png",
      "r25": "img/logo/model-r25.png",
      "r9": "img/logo/model-r9.png",
      "rw350": "img/logo/model-rw350.png",
      "rw700": "img/logo/model-rw700.png",
      "tenere": "img/logo/model-tenere.png",
      "tmax": "img/logo/model-tmax.png",
      "tracer-9-gt": "img/logo/model-tracer-9-gt.png",
      "xmax": "img/logo/model-xmax.png",
      "xsr155": "img/logo/model-xsr155.png",
      "xsr900": "img/logo/model-xsr900.png",
      "y15zr": "img/logo/model-y15zr.png",
      "y16zr-r": "img/logo/model-y16zr-r.png",
      "y16zr-r-pramac": "img/logo/model-y16zr-r-pramac.png",
      "z15gt": "img/logo/model-z15gt.png"
    }
  },
  "kedai": {
    "nama": "NEW CHEN MOTOR",
    "web": "www.newchen.com.my",
    "fb": "newchenmotor",
    "tiktok": "newchenmotor",
    "ig": "newchenmotorofficial",
    "nota": "Termasuk insurans & roadtax"
  }
};

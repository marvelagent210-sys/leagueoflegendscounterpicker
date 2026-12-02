# Counters to Rek'Sai (patch 26.21)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Rek'Sai: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Rek'Sai wins every time) to +1 (the champion does). Run `npm run duel -- <champion> RekSai --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Ashe | +0.89 | +1.00 | +1.00 | +1.00 | +0.56 | +1.00 | +0.05 |
| 2 | Corki | +0.87 | +1.00 | +1.00 | +1.00 | +0.45 | +1.00 | −0.03 |
| 3 | Ambessa | +0.85 | +1.00 | +1.00 | +1.00 | +0.33 | – | +0.38 |
| 4 | Milio | +0.85 | +0.96 | +1.00 | +1.00 | +0.43 | +0.98 | −0.06 |
| 5 | Aphelios | +0.84 | +1.00 | +1.00 | +1.00 | +0.42 | +1.00 | −0.41 |
| 6 | Neeko | +0.84 | +1.00 | +1.00 | +1.00 | +0.30 | +1.00 | −0.03 |
| 7 | Fiora | +0.84 | +1.00 | +1.00 | +1.00 | +0.18 | – | +0.61 |
| 8 | Malzahar | +0.84 | +1.00 | +1.00 | +1.00 | +0.38 | +1.00 | −0.30 |
| 9 | Kog'Maw | +0.84 | +1.00 | +1.00 | +1.00 | +0.37 | +1.00 | −0.29 |
| 10 | Vayne | +0.84 | +1.00 | +1.00 | +1.00 | +0.28 | +1.00 | −0.03 |
| 11 | Yone | +0.84 | +1.00 | +1.00 | +1.00 | +0.14 | – | +0.70 |
| 12 | Kayle | +0.83 | +1.00 | +1.00 | +1.00 | +0.22 | +1.00 | −0.03 |
| 13 | Bel'Veth | +0.83 | +1.00 | +1.00 | +1.00 | +0.32 | – | −0.04 |
| 14 | Trundle | +0.83 | +1.00 | +1.00 | +1.00 | −0.02 | – | +0.97 |
| 15 | Master Yi | +0.82 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | +0.72 |
| 16 | Warwick | +0.82 | +1.00 | +1.00 | +1.00 | −0.03 | – | +0.92 |
| 17 | Nasus | +0.82 | +1.00 | +1.00 | +1.00 | +0.12 | – | +0.41 |
| 18 | Rakan | +0.82 | +1.00 | +1.00 | +1.00 | +0.13 | +1.00 | +0.00 |
| 19 | Sivir | +0.82 | +1.00 | +1.00 | +1.00 | +0.26 | +1.00 | −0.41 |
| 20 | Graves | +0.82 | +1.00 | +1.00 | +1.00 | +0.27 | +1.00 | −0.49 |
| 21 | Xayah | +0.82 | +1.00 | +1.00 | +1.00 | +0.23 | +1.00 | −0.37 |
| 22 | Darius | +0.82 | +1.00 | +1.00 | +1.00 | +0.23 | – | −0.02 |
| 23 | Nilah | +0.81 | +1.00 | +1.00 | +1.00 | +0.26 | – | −0.16 |
| 24 | Orianna | +0.81 | +1.00 | +1.00 | +1.00 | +0.09 | +1.00 | −0.03 |
| 25 | Ivern | +0.81 | +1.00 | +1.00 | +1.00 | +0.07 | +1.00 | −0.03 |
| 26 | Malphite | +0.81 | +1.00 | +1.00 | +1.00 | +0.04 | – | +0.44 |
| 27 | Nocturne | +0.81 | +1.00 | +1.00 | +1.00 | −0.09 | – | +0.77 |
| 28 | Karma | +0.81 | +1.00 | +0.98 | +0.99 | +0.16 | +1.00 | −0.28 |
| 29 | Poppy | +0.80 | +1.00 | +1.00 | +1.00 | +0.06 | – | +0.32 |
| 30 | Shyvana | +0.80 | +1.00 | +1.00 | +1.00 | +0.09 | – | +0.21 |
| 31 | Kalista | +0.80 | +1.00 | +1.00 | +1.00 | +0.10 | +1.00 | −0.28 |
| 32 | Wukong | +0.80 | +1.00 | +1.00 | +1.00 | +0.13 | – | +0.00 |
| 33 | Bard | +0.80 | +0.99 | +1.00 | +0.95 | +0.14 | +0.91 | −0.03 |
| 34 | Varus | +0.79 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | −0.01 |
| 35 | Teemo | +0.79 | +1.00 | +1.00 | +1.00 | +0.05 | +1.00 | −0.29 |
| 36 | Ezreal | +0.79 | +1.00 | +0.98 | +0.99 | +0.01 | +1.00 | −0.03 |
| 37 | Cho'Gath | +0.79 | +1.00 | +1.00 | +1.00 | +0.16 | – | −0.28 |
| 38 | Zaahen | +0.79 | +1.00 | +1.00 | +1.00 | +0.07 | – | −0.03 |
| 39 | Lulu | +0.79 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | −0.27 |
| 40 | Olaf | +0.78 | +1.00 | +1.00 | +1.00 | +0.04 | – | +0.01 |
| 41 | Zeri | +0.78 | +1.00 | +1.00 | +1.00 | +0.02 | +1.00 | −0.39 |
| 42 | Sett | +0.78 | +1.00 | +1.00 | +1.00 | +0.01 | – | +0.07 |
| 43 | Aatrox | +0.78 | +1.00 | +1.00 | +1.00 | +0.04 | – | −0.00 |
| 44 | Camille | +0.78 | +1.00 | +1.00 | +1.00 | +0.07 | – | −0.15 |
| 45 | Dr. Mundo | +0.78 | +1.00 | +1.00 | +1.00 | −0.04 | – | +0.18 |
| 46 | Kled | +0.78 | +1.00 | +1.00 | +1.00 | −0.08 | – | +0.28 |
| 47 | Aurora | +0.78 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | −0.36 |
| 48 | Mordekaiser | +0.78 | +1.00 | +1.00 | +1.00 | −0.03 | – | +0.15 |
| 49 | Tryndamere | +0.78 | +1.00 | +1.00 | +1.00 | −0.03 | – | +0.13 |
| 50 | Gangplank | +0.78 | +1.00 | +1.00 | +1.00 | +0.10 | – | −0.26 |
| 51 | Illaoi | +0.78 | +1.00 | +1.00 | +1.00 | +0.05 | – | −0.14 |
| 52 | Udyr | +0.78 | +1.00 | +1.00 | +1.00 | −0.01 | – | +0.00 |
| 53 | Yasuo | +0.78 | +1.00 | +1.00 | +1.00 | −0.03 | – | +0.06 |
| 54 | Yorick | +0.77 | +1.00 | +1.00 | +1.00 | +0.01 | – | −0.12 |
| 55 | Volibear | +0.77 | +1.00 | +1.00 | +1.00 | −0.04 | – | +0.02 |
| 56 | Vi | +0.77 | +1.00 | +1.00 | +1.00 | +0.04 | – | −0.25 |
| 57 | Jax | +0.77 | +1.00 | +1.00 | +1.00 | −0.06 | – | +0.05 |
| 58 | Quinn | +0.77 | +1.00 | +1.00 | +1.00 | +0.22 | +0.60 | −0.48 |
| 59 | Xin Zhao | +0.77 | +1.00 | +1.00 | +1.00 | −0.00 | – | −0.16 |
| 60 | Braum | +0.77 | +1.00 | +1.00 | +1.00 | −0.03 | – | −0.08 |
| 61 | Lee Sin | +0.77 | +1.00 | +1.00 | +1.00 | +0.01 | – | −0.23 |
| 62 | Viego | +0.77 | +1.00 | +1.00 | +1.00 | +0.04 | – | −0.35 |
| 63 | Garen | +0.76 | +1.00 | +1.00 | +1.00 | +0.02 | – | −0.31 |
| 64 | K'Sante | +0.75 | +1.00 | +1.00 | +1.00 | +0.05 | – | −0.73 |
| 65 | Jinx | +0.74 | +0.88 | +0.96 | +0.93 | +0.06 | +0.97 | −0.32 |
| 66 | Zac | +0.66 | +0.83 | +0.84 | +0.84 | +0.01 | – | +0.17 |
| 67 | Elise | +0.61 | +1.00 | +1.00 | +1.00 | +0.07 | −1.00 | +0.01 |
| 68 | Tahm Kench | +0.52 | +0.10 | +1.00 | +1.00 | −0.04 | – | −0.02 |
| 69 | Zilean | +0.43 | +1.00 | +1.00 | −1.00 | +0.31 | +1.00 | −0.27 |
| 70 | Taric | +0.41 | +0.39 | +0.74 | +0.39 | +0.04 | – | −0.01 |
| 71 | Irelia | +0.39 | −0.27 | +1.00 | +1.00 | −0.07 | – | −0.34 |
| 72 | Jayce | +0.37 | +1.00 | +1.00 | −1.00 | +0.18 | – | +0.05 |
| 73 | Kennen | +0.33 | −1.00 | +1.00 | +1.00 | +0.20 | +1.00 | −0.03 |
| 74 | Gwen | +0.32 | −0.77 | +1.00 | +1.00 | −0.02 | – | +0.62 |
| 75 | Syndra | +0.26 | +1.00 | +0.01 | −0.05 | +0.12 | −0.03 | −0.03 |
| 76 | Maokai | +0.25 | +0.00 | +1.00 | +0.00 | −0.05 | – | −0.32 |
| 77 | Sion | +0.24 | +0.00 | +0.00 | +1.00 | +0.09 | – | −0.03 |
| 78 | Rammus | +0.22 | +1.00 | −1.00 | +1.00 | −0.13 | – | +0.32 |
| 79 | Pantheon | +0.19 | −1.00 | +1.00 | +1.00 | −0.08 | – | −0.36 |
| 80 | Yunara | +0.18 | −1.00 | +0.78 | +0.59 | +0.13 | +1.00 | −0.06 |
| 81 | Lillia | +0.11 | −0.05 | +0.01 | +0.01 | +0.01 | +0.97 | +0.33 |
| 82 | Anivia | +0.10 | +0.17 | +0.22 | −0.02 | −0.13 | +0.27 | −0.03 |
| 83 | Singed | +0.09 | +0.11 | +0.13 | +0.11 | −0.01 | – | +0.00 |
| 84 | Gnar | −0.06 | +1.00 | −0.95 | −1.00 | +0.20 | +1.00 | −0.02 |
| 85 | Heimerdinger | −0.06 | +0.91 | −0.94 | −0.32 | +0.13 | −0.04 | −0.07 |
| 86 | Hwei | −0.06 | −0.14 | −0.00 | −0.15 | +0.05 | −0.06 | +0.01 |
| 87 | Morgana | −0.08 | +1.00 | −1.00 | −1.00 | +0.17 | +0.99 | −0.03 |
| 88 | Janna | −0.09 | +1.00 | −1.00 | −1.00 | +0.10 | +1.00 | −0.02 |
| 89 | Draven | −0.09 | +1.00 | −1.00 | −1.00 | +0.12 | +0.87 | +0.10 |
| 90 | Tristana | −0.10 | −1.00 | +1.00 | −1.00 | +0.14 | +1.00 | −0.43 |
| 91 | Twisted Fate | −0.11 | +1.00 | −1.00 | −1.00 | +0.03 | +1.00 | −0.29 |
| 92 | Soraka | −0.14 | −0.13 | −0.19 | −0.19 | +0.05 | −0.20 | −0.22 |
| 93 | Lux | −0.16 | −0.86 | +0.09 | +0.15 | +0.13 | −0.02 | −0.24 |
| 94 | Swain | −0.16 | −0.22 | −0.17 | −0.17 | +0.02 | −0.22 | −0.16 |
| 95 | Zyra | −0.18 | −0.15 | −0.20 | −0.31 | +0.12 | −0.50 | +0.00 |
| 96 | Naafiri | −0.23 | −1.00 | +1.00 | −1.00 | −0.01 | – | −0.20 |
| 97 | Senna | −0.24 | +0.21 | −1.00 | −0.13 | −0.01 | −0.01 | −0.35 |
| 98 | Miss Fortune | −0.28 | +1.00 | −1.00 | −1.00 | +0.12 | −1.00 | −0.03 |
| 99 | Caitlyn | −0.30 | +0.20 | −1.00 | −1.00 | +0.13 | +1.00 | −0.37 |
| 100 | Sona | −0.31 | −1.00 | +1.00 | −1.00 | +0.00 | −1.00 | −0.17 |
| 101 | Samira | −0.32 | +1.00 | −1.00 | −1.00 | −0.11 | −1.00 | −0.16 |
| 102 | Rumble | −0.34 | +0.70 | −1.00 | −1.00 | −0.07 | – | −0.33 |
| 103 | Brand | −0.34 | +0.21 | −1.00 | −1.00 | −0.03 | +0.72 | −0.29 |
| 104 | Vex | −0.35 | −0.29 | −0.21 | −0.61 | +0.00 | −1.00 | +0.00 |
| 105 | Zoe | −0.38 | −0.58 | −0.37 | −0.37 | −0.02 | −0.58 | −0.23 |
| 106 | Vel'Koz | −0.39 | +0.28 | −1.00 | −1.00 | +0.21 | −0.26 | −0.22 |
| 107 | Annie | −0.39 | −0.61 | −0.56 | −0.58 | +0.11 | +0.02 | +0.05 |
| 108 | Mel | −0.42 | +0.51 | −1.00 | −1.00 | +0.05 | −1.00 | −0.02 |
| 109 | Lissandra | −0.43 | −0.27 | −1.00 | −0.57 | +0.06 | −0.04 | −0.03 |
| 110 | Seraphine | −0.49 | −0.59 | −1.00 | −1.00 | +0.13 | +0.88 | −0.03 |
| 111 | Karthus | −0.52 | −0.44 | −0.46 | −1.00 | +0.07 | −1.00 | −0.02 |
| 112 | Riven | −0.54 | −1.00 | −1.00 | +0.00 | +0.03 | – | +0.23 |
| 113 | Nami | −0.54 | −0.04 | −1.00 | −0.98 | +0.00 | −0.66 | −0.36 |
| 114 | Twitch | −0.54 | +0.00 | −1.00 | −1.00 | +0.09 | −1.00 | −0.05 |
| 115 | Ornn | −0.58 | −0.34 | −1.00 | −1.00 | +0.10 | – | +0.01 |
| 116 | Lucian | −0.60 | −1.00 | −1.00 | −1.00 | +0.03 | +1.00 | −0.03 |
| 117 | Urgot | −0.62 | −1.00 | −1.00 | −0.04 | +0.07 | −1.00 | −0.51 |
| 118 | Kai'Sa | −0.63 | −1.00 | −1.00 | −1.00 | −0.10 | +0.97 | −0.33 |
| 119 | Rengar | −0.66 | −1.00 | −1.00 | −1.00 | +0.44 | – | +0.78 |
| 120 | Nautilus | −0.67 | −1.00 | −1.00 | −1.00 | −0.02 | +0.29 | +0.07 |
| 121 | Rell | −0.70 | −1.00 | −1.00 | −1.00 | +0.11 | +0.00 | −0.35 |
| 122 | Blitzcrank | −0.71 | −1.00 | −1.00 | −1.00 | −0.03 | +0.00 | −0.19 |
| 123 | Sylas | −0.74 | −1.00 | −1.00 | −1.00 | +0.30 | – | −0.15 |
| 124 | Aurelion Sol | −0.74 | −1.00 | −1.00 | −1.00 | +0.42 | −1.00 | −0.03 |
| 125 | Fizz | −0.75 | −1.00 | −1.00 | −1.00 | +0.21 | – | −0.10 |
| 126 | Zed | −0.75 | −1.00 | −1.00 | −1.00 | −0.07 | – | +0.71 |
| 127 | Hecarim | −0.75 | −1.00 | −1.00 | −1.00 | −0.04 | – | +0.54 |
| 128 | Diana | −0.76 | −1.00 | −1.00 | −1.00 | +0.00 | – | +0.38 |
| 129 | Kayn | −0.76 | −1.00 | −1.00 | −1.00 | −0.03 | – | +0.42 |
| 130 | Skarner | −0.76 | −1.00 | −1.00 | −1.00 | +0.05 | – | +0.14 |
| 131 | Jarvan IV | −0.76 | −1.00 | −1.00 | −1.00 | −0.06 | – | +0.45 |
| 132 | Kassadin | −0.77 | −1.00 | −1.00 | −1.00 | −0.03 | – | +0.30 |
| 133 | Jhin | −0.77 | −1.00 | −0.94 | −0.94 | +0.11 | −0.95 | −0.32 |
| 134 | Gragas | −0.77 | −1.00 | −1.00 | −1.00 | +0.04 | – | +0.07 |
| 135 | Amumu | −0.77 | −1.00 | −1.00 | −1.00 | −0.04 | – | +0.21 |
| 136 | Kha'Zix | −0.77 | −1.00 | −1.00 | −1.00 | −0.09 | – | +0.33 |
| 137 | Nunu & Willump | −0.78 | −1.00 | −1.00 | −1.00 | +0.05 | – | −0.21 |
| 138 | Sejuani | −0.78 | −1.00 | −1.00 | −1.00 | −0.04 | – | +0.05 |
| 139 | Alistar | −0.78 | −1.00 | −1.00 | −1.00 | −0.05 | – | +0.04 |
| 140 | Renekton | −0.79 | −1.00 | −1.00 | −1.00 | −0.04 | – | +0.00 |
| 141 | Evelynn | −0.79 | −1.00 | −1.00 | −1.00 | +0.07 | – | −0.34 |
| 142 | Akali | −0.79 | −1.00 | −1.00 | −1.00 | +0.03 | – | −0.25 |
| 143 | Leona | −0.79 | −1.00 | −1.00 | −1.00 | −0.04 | – | −0.04 |
| 144 | Taliyah | −0.79 | −1.00 | −1.00 | −1.00 | +0.09 | −0.89 | −0.25 |
| 145 | Smolder | −0.79 | −1.00 | −1.00 | −1.00 | +0.21 | −1.00 | −0.42 |
| 146 | Ziggs | −0.79 | −1.00 | −1.00 | −1.00 | +0.08 | −1.00 | −0.02 |
| 147 | Shen | −0.79 | −1.00 | −1.00 | −1.00 | −0.03 | – | −0.18 |
| 148 | Ahri | −0.79 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | +0.09 |
| 149 | Fiddlesticks | −0.80 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.03 |
| 150 | Pyke | −0.80 | −1.00 | −1.00 | −1.00 | −0.11 | – | −0.03 |
| 151 | Xerath | −0.80 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −0.03 |
| 152 | Yuumi | −0.80 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | +0.02 |
| 153 | Shaco | −0.80 | −1.00 | −1.00 | −1.00 | −0.06 | – | −0.22 |
| 154 | Akshan | −0.80 | −1.00 | −1.00 | −1.00 | +0.08 | −1.00 | −0.24 |
| 155 | Locke | −0.80 | −1.00 | −1.00 | −1.00 | −0.03 | – | −0.34 |
| 156 | Qiyana | −0.80 | −1.00 | −1.00 | −1.00 | −0.17 | – | +0.06 |
| 157 | Katarina | −0.80 | −1.00 | −1.00 | −1.00 | −0.07 | – | −0.25 |
| 158 | Thresh | −0.80 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | −0.03 |
| 159 | Ekko | −0.81 | −1.00 | −1.00 | −1.00 | −0.08 | – | −0.28 |
| 160 | Galio | −0.81 | −1.00 | −1.00 | −1.00 | −0.10 | – | −0.22 |
| 161 | Cassiopeia | −0.81 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.36 |
| 162 | Veigar | −0.81 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | −0.16 |
| 163 | Talon | −0.82 | −1.00 | −1.00 | −1.00 | −0.07 | – | −0.45 |
| 164 | Ryze | −0.82 | −1.00 | −1.00 | −1.00 | +0.09 | −1.00 | −0.56 |
| 165 | Kindred | −0.82 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | −0.37 |
| 166 | Vladimir | −0.82 | −1.00 | −1.00 | −1.00 | −0.05 | −1.00 | −0.20 |
| 167 | Azir | −0.82 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | −0.31 |
| 168 | Viktor | −0.82 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −0.39 |
| 169 | LeBlanc | −0.82 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | −0.29 |
| 170 | Briar | −0.82 | −1.00 | −1.00 | −1.00 | −0.17 | – | −0.25 |
| 171 | Nidalee | −0.82 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | −0.35 |
| 172 | Renata Glasc | −0.84 | −1.00 | −1.00 | −1.00 | +0.00 | −1.00 | −0.81 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Rek'Sai's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Rek'Sai's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> RekSai` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Sivir (net +1.41)

- **0.90** spell shield: Spell Shield's spell shield blocks Rek'Sai's Void Rush. Spell shield for 1.5 s, long enough to use ahead of Void Rush. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Rek'Sai R Void Rush)
- **0.35** spell shield: Spell Shield's spell shield blocks Rek'Sai's Unburrow. Spell shield for 1.5 s, long enough to use ahead of Unburrow. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Rek'Sai W Unburrow)
- **0.27** range: Sivir's basic attacks reach 325 units farther than Rek'Sai's (500 vs 175 attack range). Rek'Sai closes the gap with Tunnel, Void Rush. (Sivir basic attacks → Rek'Sai basic attacks)

#### 2. Fiora (net +0.82)

- **0.90** parry: Riposte parries Rek'Sai's Void Rush. Parry for 0.75 s; Void Rush takes 1.32 s to land, enough to react. (Fiora W Riposte → Rek'Sai R Void Rush)
- **0.31** parry: Riposte parries Rek'Sai's Unburrow and stuns back. Parry for 0.75 s; Unburrow lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. Negating Unburrow's immobilizing effect turns Riposte's slow into a stun (2 s). (Fiora W Riposte → Rek'Sai W Unburrow)
- **0.28** parry: Riposte parries Rek'Sai's Furious Bite. Parry for 0.75 s; Furious Bite takes 0.25 s to land, enough to react. (Fiora W Riposte → Rek'Sai E Furious Bite)
- Watch out: Void Rush makes Rek'Sai untargetable, dodging Fiora's Riposte.

#### 3. Kayle (net +0.68)

- **0.45** invulnerable: Divine Judgment makes Kayle invulnerable to Rek'Sai's Void Rush (its crowd control still applies). Invulnerable for 2.5 s, long enough to use ahead of Void Rush. (Kayle R Divine Judgment → Rek'Sai R Void Rush)
- **0.24** range: Kayle's basic attacks reach 450 units farther than Rek'Sai's (625 vs 175 attack range). Rek'Sai closes the gap with Tunnel, Void Rush. (Kayle basic attacks → Rek'Sai basic attacks)
- **0.23** invulnerable: Divine Judgment makes Kayle invulnerable to Rek'Sai's Queen's Wrath. Invulnerable for 2.5 s, long enough to use ahead of Queen's Wrath. (Kayle R Divine Judgment → Rek'Sai Q Queen's Wrath)
- Watch out: Void Rush makes Rek'Sai untargetable, dodging Kayle's Starfire Spellblade.

#### 4. Gwen (net +0.56)

- **0.90** untargetable: Hallowed Mist makes Gwen untargetable, dodging Rek'Sai's Void Rush. Untargetable for ?; Void Rush takes 1.32 s to land, enough to react. Does not destroy inbound projectiles for non-champion missiles but does so for champion missiles that attempt to pass through the mist, special cased to be targetable to turrets and monsters as well as enemies inside the mist. (Gwen W Hallowed Mist → Rek'Sai R Void Rush)
- **0.27** untargetable: Hallowed Mist makes Gwen untargetable, dodging Rek'Sai's Furious Bite. Untargetable for ?; Furious Bite takes 0.25 s to land, enough to react. Does not destroy inbound projectiles for non-champion missiles but does so for champion missiles that attempt to pass through the mist, special cased to be targetable to turrets and monsters as well as enemies inside the mist. (Gwen W Hallowed Mist → Rek'Sai E Furious Bite)
- **0.21** untargetable: Hallowed Mist makes Gwen untargetable, dodging Rek'Sai's Unburrow. Untargetable for ?; Unburrow lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. Does not destroy inbound projectiles for non-champion missiles but does so for champion missiles that attempt to pass through the mist, special cased to be targetable to turrets and monsters as well as enemies inside the mist. (Gwen W Hallowed Mist → Rek'Sai W Unburrow)
- Watch out: Void Rush makes Rek'Sai untargetable, dodging Gwen's Needlework.

#### 5. Xayah (net +0.54)

- **0.79** untargetable: Featherstorm makes Xayah untargetable, dodging Rek'Sai's Void Rush. Untargetable for 1.5 s, long enough to use ahead of Void Rush. (Xayah R Featherstorm → Rek'Sai R Void Rush)
- **0.32** untargetable: Featherstorm makes Xayah untargetable, dodging Rek'Sai's Unburrow. Untargetable for 1.5 s, long enough to use ahead of Unburrow. (Xayah R Featherstorm → Rek'Sai W Unburrow)
- **0.23** untargetable: Featherstorm makes Xayah untargetable, dodging Rek'Sai's Queen's Wrath. Untargetable for 1.5 s, long enough to use ahead of Queen's Wrath. (Xayah R Featherstorm → Rek'Sai Q Queen's Wrath)
- Watch out: Void Rush makes Rek'Sai untargetable, dodging Xayah's Featherstorm.

#### 6. Vladimir (net +0.52)

- **0.90** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Rek'Sai's Void Rush. Untargetable for 2 s, long enough to use ahead of Void Rush. (Vladimir W Sanguine Pool → Rek'Sai R Void Rush)
- **0.35** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Rek'Sai's Unburrow. Untargetable for 2 s, long enough to use ahead of Unburrow. (Vladimir W Sanguine Pool → Rek'Sai W Unburrow)
- **0.28** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Rek'Sai's Furious Bite. Untargetable for 2 s, long enough to use ahead of Furious Bite. (Vladimir W Sanguine Pool → Rek'Sai E Furious Bite)
- Watch out: Void Rush makes Rek'Sai untargetable, dodging Vladimir's Hemoplague.

#### 7. Yuumi (net +0.49)

- **0.90** untargetable: You and Me! makes Yuumi untargetable, dodging Rek'Sai's Void Rush. Untargetable for ?; Void Rush takes 1.32 s to land, enough to react. Does not destroy inbound projectiles, special cased to be targetable to turrets. (Yuumi W You and Me! → Rek'Sai R Void Rush)
- **0.48** untargetable: You and Me! makes Yuumi untargetable, dodging Rek'Sai's Unburrow. Untargetable for ?; Unburrow lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. Does not destroy inbound projectiles, special cased to be targetable to turrets. (Yuumi W You and Me! → Rek'Sai W Unburrow)
- **0.45** untargetable: You and Me! makes Yuumi untargetable, dodging Rek'Sai's Furious Bite. Untargetable for ?; Furious Bite takes 0.25 s to land, enough to react. Does not destroy inbound projectiles, special cased to be targetable to turrets. (Yuumi W You and Me! → Rek'Sai E Furious Bite)
- Watch out: Void Rush makes Rek'Sai untargetable, dodging Yuumi's Final Chapter.

#### 8. Bard (net +0.49)

- **0.90** untargetable: Tempered Fate makes Bard untargetable, dodging Rek'Sai's Void Rush. Untargetable for 2.5 s, long enough to use ahead of Void Rush. (Bard R Tempered Fate → Rek'Sai R Void Rush)
- **0.33** untargetable: Tempered Fate makes Bard untargetable, dodging Rek'Sai's Unburrow. Untargetable for 2.5 s, long enough to use ahead of Unburrow. (Bard R Tempered Fate → Rek'Sai W Unburrow)
- **0.23** untargetable: Tempered Fate makes Bard untargetable, dodging Rek'Sai's Queen's Wrath. Untargetable for 2.5 s, long enough to use ahead of Queen's Wrath. (Bard R Tempered Fate → Rek'Sai Q Queen's Wrath)
- Watch out: Void Rush makes Rek'Sai untargetable, dodging Bard's Tempered Fate.

#### 9. Master Yi (net +0.45)

- **0.90** untargetable: Alpha Strike makes Master Yi untargetable, dodging Rek'Sai's Void Rush. Untargetable for ?; Void Rush takes 1.32 s to land, enough to react. (Master Yi Q Alpha Strike → Rek'Sai R Void Rush)
- **0.27** untargetable: Alpha Strike makes Master Yi untargetable, dodging Rek'Sai's Furious Bite. Untargetable for ?; Furious Bite takes 0.25 s to land, enough to react. (Master Yi Q Alpha Strike → Rek'Sai E Furious Bite)
- **0.21** untargetable: Alpha Strike makes Master Yi untargetable, dodging Rek'Sai's Unburrow. Untargetable for ?; Unburrow lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. (Master Yi Q Alpha Strike → Rek'Sai W Unburrow)
- Watch out: Void Rush makes Rek'Sai untargetable, dodging Master Yi's Alpha Strike.

#### 10. Shaco (net +0.42)

- **0.90** untargetable: Hallucinate makes Shaco untargetable, dodging Rek'Sai's Void Rush. Untargetable for 0.5 s; Void Rush takes 1.32 s to land, enough to react. (Shaco R Hallucinate → Rek'Sai R Void Rush)
- **0.20** untargetable: Hallucinate makes Shaco untargetable, dodging Rek'Sai's Furious Bite. Untargetable for 0.5 s; Furious Bite takes 0.25 s to land, enough to react. (Shaco R Hallucinate → Rek'Sai E Furious Bite)
- **0.20** untargetable: Hallucinate makes Shaco untargetable, dodging Rek'Sai's Unburrow. Untargetable for 0.5 s; Unburrow lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. (Shaco R Hallucinate → Rek'Sai W Unburrow)
- Watch out: Void Rush makes Rek'Sai untargetable, dodging Shaco's Deceive.

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Sivir | +1.41 | 1.41 | 0.00 |  |
| 2 | Fiora | +0.82 | 1.15 | 0.33 |  |
| 3 | Kayle | +0.68 | 0.88 | 0.20 |  |
| 4 | Gwen | +0.56 | 1.11 | 0.55 |  |
| 5 | Xayah | +0.54 | 1.25 | 0.71 |  |
| 6 | Vladimir | +0.52 | 1.28 | 0.76 |  |
| 7 | Yuumi | +0.49 | 1.47 | 0.98 |  |
| 8 | Bard | +0.49 | 1.36 | 0.87 |  |
| 9 | Master Yi | +0.45 | 1.11 | 0.66 |  |
| 10 | Shaco | +0.42 | 1.07 | 0.65 |  |
| 11 | Aurora | +0.38 | 1.15 | 0.77 |  |
| 12 | Singed | +0.37 | 0.82 | 0.45 | grounding (Mega Adhesive) |
| 13 | Lissandra | +0.33 | 1.30 | 0.97 |  |
| 14 | Nocturne | +0.25 | 1.32 | 1.07 |  |
| 15 | Yunara | +0.24 | 0.24 | 0.00 |  |
| 16 | Teemo | +0.23 | 0.67 | 0.44 |  |
| 17 | Twitch | +0.16 | 0.27 | 0.11 |  |
| 18 | Olaf | +0.13 | 0.33 | 0.20 |  |
| 19 | Fizz | +0.12 | 1.17 | 1.05 |  |
| 20 | Kai'Sa | +0.11 | 0.22 | 0.11 |  |
| 21 | Zed | +0.06 | 0.96 | 0.90 |  |
| 22 | Kindred | +0.06 | 0.27 | 0.21 |  |
| 23 | Samira | +0.05 | 0.48 | 0.43 |  |
| 24 | Maokai | +0.02 | 1.15 | 1.13 |  |
| 25 | Tryndamere | 0.00 | 0.00 | 0.00 |  |
| 26 | Kayn | -0.01 | 1.07 | 1.08 |  |
| 27 | Vex | -0.02 | 0.70 | 0.72 |  |
| 28 | Jinx | -0.02 | 0.57 | 0.59 | dash stop (Flame Chompers!) |
| 29 | Nasus | -0.04 | 0.30 | 0.34 |  |
| 30 | Corki | -0.10 | 0.20 | 0.30 |  |
| 31 | Kog'Maw | -0.10 | 0.16 | 0.26 |  |
| 32 | Veigar | -0.11 | 0.55 | 0.66 | dash stop (Event Horizon) |
| 33 | Zilean | -0.11 | 0.20 | 0.31 |  |
| 34 | Evelynn | -0.14 | 1.07 | 1.21 |  |
| 35 | Milio | -0.15 | 0.22 | 0.37 |  |
| 36 | Udyr | -0.17 | 0.40 | 0.57 |  |
| 37 | Viktor | -0.19 | 0.59 | 0.78 | dash stop (Gravity Field) |
| 38 | Zoe | -0.19 | 0.20 | 0.39 |  |
| 39 | Nidalee | -0.19 | 0.18 | 0.37 |  |
| 40 | Soraka | -0.19 | 0.17 | 0.36 |  |
| 41 | Dr. Mundo | -0.20 | 0.00 | 0.20 |  |
| 42 | Cassiopeia | -0.21 | 0.76 | 0.97 | grounding (Miasma) |
| 43 | LeBlanc | -0.21 | 0.13 | 0.34 |  |
| 44 | Zeri | -0.23 | 0.28 | 0.51 |  |
| 45 | Camille | -0.26 | 1.02 | 1.28 |  |
| 46 | Morgana | -0.26 | 0.46 | 0.72 |  |
| 47 | Vayne | -0.26 | 0.27 | 0.53 |  |
| 48 | Mel | -0.27 | 0.45 | 0.72 |  |
| 49 | Hwei | -0.30 | 0.54 | 0.84 | dash stop (Grim Visage) |
| 50 | Karma | -0.31 | 0.13 | 0.44 |  |
| 51 | Elise | -0.32 | 0.20 | 0.52 |  |
| 52 | Ahri | -0.34 | 0.54 | 0.88 | dash stop (Charm) |
| 53 | Jayce | -0.34 | 0.18 | 0.52 |  |
| 54 | Taric | -0.34 | 0.00 | 0.34 |  |
| 55 | Gangplank | -0.37 | 0.28 | 0.65 |  |
| 56 | Alistar | -0.38 | 0.26 | 0.64 |  |
| 57 | Lux | -0.38 | 0.18 | 0.56 |  |
| 58 | Braum | -0.39 | 0.45 | 0.84 | projectile block (Unbreakable) |
| 59 | Heimerdinger | -0.39 | 0.12 | 0.51 |  |
| 60 | Kha'Zix | -0.40 | 0.00 | 0.40 |  |
| 61 | Twisted Fate | -0.41 | 0.25 | 0.66 |  |
| 62 | Shyvana | -0.42 | 0.16 | 0.58 |  |
| 63 | Jax | -0.44 | 0.40 | 0.84 |  |
| 64 | Ashe | -0.44 | 0.24 | 0.68 |  |
| 65 | Rengar | -0.46 | 0.29 | 0.75 |  |
| 66 | Ezreal | -0.46 | 0.20 | 0.66 |  |
| 67 | Graves | -0.46 | 0.14 | 0.60 |  |
| 68 | Aatrox | -0.46 | 0.00 | 0.46 |  |
| 69 | Smolder | -0.47 | 0.20 | 0.67 |  |
| 70 | Lulu | -0.48 | 0.50 | 0.98 |  |
| 71 | Anivia | -0.48 | 0.16 | 0.64 |  |
| 72 | Varus | -0.49 | 0.30 | 0.79 |  |
| 73 | Gnar | -0.49 | 0.19 | 0.68 |  |
| 74 | Kennen | -0.50 | 0.18 | 0.68 |  |
| 75 | Yorick | -0.50 | 0.00 | 0.50 |  |
| 76 | Xin Zhao | -0.51 | 0.59 | 1.10 |  |
| 77 | Sylas | -0.51 | 0.00 | 0.51 |  |
| 78 | Ivern | -0.54 | 0.11 | 0.65 |  |
| 79 | Illaoi | -0.55 | 0.16 | 0.71 |  |
| 80 | Rumble | -0.55 | 0.00 | 0.55 |  |
| 81 | Draven | -0.56 | 0.22 | 0.78 |  |
| 82 | Blitzcrank | -0.57 | 0.00 | 0.57 |  |
| 83 | Kassadin | -0.57 | 0.00 | 0.57 |  |
| 84 | Senna | -0.58 | 0.22 | 0.80 |  |
| 85 | Yasuo | -0.59 | 0.34 | 0.93 |  |
| 86 | Ziggs | -0.59 | 0.17 | 0.76 |  |
| 87 | Bel'Veth | -0.59 | 0.00 | 0.59 |  |
| 88 | Annie | -0.62 | 0.15 | 0.77 |  |
| 89 | Brand | -0.62 | 0.14 | 0.76 |  |
| 90 | Malzahar | -0.64 | 0.72 | 1.36 |  |
| 91 | Kalista | -0.64 | 0.45 | 1.09 |  |
| 92 | Tristana | -0.64 | 0.24 | 0.88 |  |
| 93 | Sona | -0.65 | 0.26 | 0.91 |  |
| 94 | Quinn | -0.65 | 0.22 | 0.87 |  |
| 95 | Ryze | -0.65 | 0.15 | 0.80 |  |
| 96 | Syndra | -0.65 | 0.14 | 0.79 |  |
| 97 | Garen | -0.65 | 0.00 | 0.65 |  |
| 98 | Shen | -0.66 | 0.37 | 1.03 |  |
| 99 | Poppy | -0.67 | 0.57 | 1.24 | dash stop (Steadfast Presence) |
| 100 | Nilah | -0.67 | 0.35 | 1.02 |  |
| 101 | Akshan | -0.67 | 0.19 | 0.86 |  |
| 102 | Katarina | -0.67 | 0.12 | 0.79 |  |
| 103 | Swain | -0.67 | 0.12 | 0.79 |  |
| 104 | Mordekaiser | -0.68 | 0.07 | 0.75 |  |
| 105 | Talon | -0.69 | 0.00 | 0.69 |  |
| 106 | Sion | -0.71 | 0.33 | 1.04 |  |
| 107 | Renekton | -0.71 | 0.00 | 0.71 |  |
| 108 | Lucian | -0.72 | 0.21 | 0.93 |  |
| 109 | Karthus | -0.72 | 0.11 | 0.83 |  |
| 110 | Cho'Gath | -0.72 | 0.00 | 0.72 |  |
| 111 | Lee Sin | -0.72 | 0.00 | 0.72 |  |
| 112 | Thresh | -0.74 | 0.11 | 0.85 |  |
| 113 | Locke | -0.74 | 0.00 | 0.74 |  |
| 114 | Miss Fortune | -0.75 | 0.20 | 0.95 |  |
| 115 | Riven | -0.75 | 0.00 | 0.75 |  |
| 116 | Aphelios | -0.76 | 0.24 | 1.00 |  |
| 117 | Caitlyn | -0.76 | 0.24 | 1.00 |  |
| 118 | Renata Glasc | -0.76 | 0.24 | 1.00 |  |
| 119 | Irelia | -0.76 | 0.00 | 0.76 |  |
| 120 | Orianna | -0.77 | 0.16 | 0.93 |  |
| 121 | Lillia | -0.79 | 0.05 | 0.84 |  |
| 122 | Darius | -0.79 | 0.00 | 0.79 |  |
| 123 | Seraphine | -0.80 | 0.17 | 0.97 |  |
| 124 | Trundle | -0.80 | 0.00 | 0.80 |  |
| 125 | Malphite | -0.82 | 0.36 | 1.18 |  |
| 126 | Akali | -0.83 | 0.00 | 0.83 |  |
| 127 | Azir | -0.84 | 0.16 | 1.00 |  |
| 128 | Vel'Koz | -0.85 | 0.16 | 1.01 |  |
| 129 | Zyra | -0.85 | 0.16 | 1.01 |  |
| 130 | Neeko | -0.86 | 0.14 | 1.00 |  |
| 131 | Amumu | -0.87 | 0.19 | 1.06 |  |
| 132 | Jhin | -0.90 | 0.17 | 1.07 |  |
| 133 | Xerath | -0.90 | 0.16 | 1.06 |  |
| 134 | Nami | -0.90 | 0.14 | 1.04 |  |
| 135 | Urgot | -0.90 | 0.08 | 0.98 |  |
| 136 | Pantheon | -0.92 | 0.67 | 1.59 |  |
| 137 | Yone | -0.92 | 0.36 | 1.28 |  |
| 138 | Diana | -0.92 | 0.00 | 0.92 |  |
| 139 | Skarner | -0.92 | 0.00 | 0.92 |  |
| 140 | Ekko | -0.94 | 0.00 | 0.94 |  |
| 141 | Zaahen | -0.97 | 0.20 | 1.17 |  |
| 142 | Kled | -0.98 | 0.24 | 1.22 |  |
| 143 | Leona | -0.98 | 0.00 | 0.98 |  |
| 144 | Ambessa | -1.00 | 0.00 | 1.00 |  |
| 145 | Nautilus | -1.02 | 0.00 | 1.02 |  |
| 146 | K'Sante | -1.03 | 0.32 | 1.35 |  |
| 147 | Volibear | -1.03 | 0.16 | 1.19 |  |
| 148 | Rakan | -1.03 | 0.06 | 1.09 |  |
| 149 | Hecarim | -1.06 | 0.17 | 1.23 |  |
| 150 | Sett | -1.06 | 0.16 | 1.22 |  |
| 151 | Aurelion Sol | -1.06 | 0.14 | 1.20 |  |
| 152 | Wukong | -1.07 | 0.00 | 1.07 |  |
| 153 | Jarvan IV | -1.09 | 0.16 | 1.25 |  |
| 154 | Qiyana | -1.09 | 0.00 | 1.09 |  |
| 155 | Ornn | -1.13 | 0.16 | 1.29 |  |
| 156 | Sejuani | -1.16 | 0.00 | 1.16 |  |
| 157 | Rammus | -1.21 | 0.30 | 1.51 |  |
| 158 | Zac | -1.23 | 0.40 | 1.63 | dash stop (Stretching Strikes) |
| 159 | Janna | -1.23 | 0.22 | 1.45 |  |
| 160 | Rell | -1.23 | 0.00 | 1.23 |  |
| 161 | Briar | -1.27 | 0.00 | 1.27 |  |
| 162 | Gragas | -1.29 | 0.00 | 1.29 |  |
| 163 | Fiddlesticks | -1.30 | 0.11 | 1.41 |  |
| 164 | Nunu & Willump | -1.33 | 0.00 | 1.33 |  |
| 165 | Naafiri | -1.35 | 0.00 | 1.35 |  |
| 166 | Pyke | -1.35 | 0.00 | 1.35 |  |
| 167 | Viego | -1.36 | 0.16 | 1.52 |  |
| 168 | Warwick | -1.43 | 0.47 | 1.90 |  |
| 169 | Taliyah | -1.56 | 0.16 | 1.72 |  |
| 170 | Tahm Kench | -1.59 | 0.00 | 1.59 |  |
| 171 | Vi | -1.65 | 0.16 | 1.81 |  |
| 172 | Galio | -1.94 | 0.00 | 1.94 |  |

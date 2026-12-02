# Counters to Nilah (patch 26.23)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Nilah: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Nilah wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Nilah --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Poppy | +0.89 | +1.00 | +1.00 | +1.00 | +0.38 | +1.00 | +0.69 |
| 2 | Nocturne | +0.86 | +1.00 | +1.00 | +1.00 | +0.08 | +1.00 | +0.86 |
| 3 | Malphite | +0.85 | +1.00 | +1.00 | +1.00 | +0.19 | +1.00 | +0.51 |
| 4 | Urgot | +0.85 | +1.00 | +1.00 | +1.00 | +0.34 | +0.92 | +0.12 |
| 5 | K'Sante | +0.85 | +1.00 | +1.00 | +1.00 | +0.41 | – | +0.00 |
| 6 | Yorick | +0.84 | +1.00 | +1.00 | +1.00 | +0.10 | – | +0.75 |
| 7 | Nasus | +0.83 | +1.00 | +1.00 | +1.00 | +0.03 | +1.00 | +0.44 |
| 8 | Cassiopeia | +0.82 | +1.00 | +1.00 | +1.00 | +0.18 | +1.00 | −0.16 |
| 9 | Kayle | +0.81 | +1.00 | +1.00 | +1.00 | +0.32 | +1.00 | −0.74 |
| 10 | Sion | +0.81 | +0.95 | +0.99 | +1.00 | −0.00 | – | +0.83 |
| 11 | Garen | +0.80 | +1.00 | +1.00 | +1.00 | +0.10 | – | +0.18 |
| 12 | Sett | +0.80 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | +0.17 |
| 13 | Sivir | +0.80 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | +0.02 |
| 14 | Teemo | +0.80 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | −0.13 |
| 15 | Gangplank | +0.79 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | −0.01 |
| 16 | Morgana | +0.79 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | −0.09 |
| 17 | Singed | +0.79 | +1.00 | +1.00 | +1.00 | −0.10 | +1.00 | +0.05 |
| 18 | Jax | +0.79 | +1.00 | +1.00 | +1.00 | −0.22 | +1.00 | +0.38 |
| 19 | Dr. Mundo | +0.79 | +1.00 | +1.00 | +1.00 | −0.10 | +1.00 | −0.01 |
| 20 | Aphelios | +0.78 | +1.00 | +1.00 | +1.00 | +0.12 | +1.00 | −0.73 |
| 21 | Lulu | +0.78 | +1.00 | +0.94 | +1.00 | +0.08 | +1.00 | −0.36 |
| 22 | Braum | +0.77 | +1.00 | +1.00 | +1.00 | −0.13 | +1.00 | −0.14 |
| 23 | Lee Sin | +0.77 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | −0.40 |
| 24 | Trundle | +0.77 | +1.00 | +1.00 | +1.00 | −0.32 | – | +0.76 |
| 25 | Alistar | +0.76 | +1.00 | +1.00 | +1.00 | −0.33 | +1.00 | +0.16 |
| 26 | Aatrox | +0.73 | +1.00 | +1.00 | +1.00 | −0.13 | – | −0.53 |
| 27 | Annie | +0.72 | +1.00 | +1.00 | +1.00 | +0.08 | +0.00 | +0.20 |
| 28 | Wukong | +0.72 | +1.00 | +1.00 | +1.00 | −0.53 | – | +0.49 |
| 29 | Tryndamere | +0.71 | +1.00 | +1.00 | +1.00 | −0.53 | – | +0.42 |
| 30 | Tristana | +0.70 | +1.00 | +1.00 | +0.50 | +0.15 | +1.00 | −0.46 |
| 31 | Quinn | +0.69 | +1.00 | +1.00 | +1.00 | −0.07 | +0.42 | −0.82 |
| 32 | Udyr | +0.61 | +1.00 | +1.00 | +0.00 | −0.23 | +1.00 | +0.83 |
| 33 | Malzahar | +0.59 | +1.00 | +1.00 | +1.00 | +0.03 | −1.00 | −0.30 |
| 34 | Jhin | +0.58 | +1.00 | +1.00 | +1.00 | −0.02 | −0.97 | −0.46 |
| 35 | Karma | +0.57 | +0.16 | +0.94 | +1.00 | +0.07 | +0.94 | −0.16 |
| 36 | Ashe | +0.57 | +0.99 | +0.03 | +1.00 | +0.17 | +1.00 | −0.22 |
| 37 | Rammus | +0.56 | +1.00 | +1.00 | +0.00 | −0.26 | +1.00 | +0.04 |
| 38 | Ambessa | +0.56 | +1.00 | +0.00 | +1.00 | −0.15 | +1.00 | +0.57 |
| 39 | Diana | +0.55 | +1.00 | +0.50 | +1.00 | −0.49 | – | −0.18 |
| 40 | Darius | +0.54 | +1.00 | +1.00 | +0.00 | −0.09 | – | +0.04 |
| 41 | Renekton | +0.54 | +1.00 | +1.00 | +1.00 | −0.33 | −1.00 | −0.30 |
| 42 | Shyvana | +0.53 | +1.00 | +1.00 | +0.00 | −0.12 | – | −0.04 |
| 43 | Gnar | +0.53 | +0.84 | +0.61 | +1.00 | −0.03 | −0.10 | −0.31 |
| 44 | Riven | +0.53 | +1.00 | +0.00 | +1.00 | −0.09 | +1.00 | −0.14 |
| 45 | Illaoi | +0.53 | +0.48 | +0.43 | +1.00 | +0.18 | +0.89 | −0.36 |
| 46 | Brand | +0.50 | +0.83 | +0.52 | +0.57 | +0.07 | +0.60 | −0.39 |
| 47 | Olaf | +0.44 | +0.35 | +1.00 | +1.00 | −0.20 | −1.00 | +0.70 |
| 48 | Fiora | +0.44 | +0.67 | +0.49 | +0.76 | −0.29 | – | −0.03 |
| 49 | Anivia | +0.42 | +1.00 | +0.70 | +0.14 | −0.39 | +0.16 | +0.31 |
| 50 | Neeko | +0.42 | +1.00 | +1.00 | −1.00 | +0.13 | +1.00 | +0.01 |
| 51 | Elise | +0.41 | +1.00 | +1.00 | −1.00 | +0.04 | +1.00 | +0.03 |
| 52 | Milio | +0.40 | +1.00 | +1.00 | −1.00 | +0.07 | +0.96 | −0.06 |
| 53 | Miss Fortune | +0.40 | +1.00 | +1.00 | −1.00 | +0.06 | +1.00 | −0.17 |
| 54 | Vayne | +0.39 | +1.00 | +0.00 | +0.00 | +0.04 | +1.00 | +0.65 |
| 55 | Xin Zhao | +0.35 | +0.55 | +0.10 | +1.00 | −0.25 | – | −0.17 |
| 56 | Kog'Maw | +0.31 | +1.00 | +0.00 | +0.00 | +0.14 | +0.50 | −0.18 |
| 57 | Twitch | +0.31 | +1.00 | +0.00 | +0.00 | −0.00 | +1.00 | −0.88 |
| 58 | Viego | +0.29 | +1.00 | +1.00 | −1.00 | −0.30 | – | +0.04 |
| 59 | Ivern | +0.27 | +1.00 | +1.00 | −1.00 | −0.19 | +0.34 | −0.65 |
| 60 | Camille | +0.27 | +1.00 | −1.00 | +1.00 | −0.37 | +1.00 | +0.49 |
| 61 | Vi | +0.26 | +1.00 | −1.00 | +1.00 | −0.13 | +1.00 | −0.36 |
| 62 | Xayah | +0.22 | +1.00 | −1.00 | +1.00 | +0.14 | +0.00 | +0.03 |
| 63 | Bel'Veth | +0.18 | +1.00 | −1.00 | +1.00 | −0.05 | – | −0.54 |
| 64 | Pantheon | +0.17 | −1.00 | +1.00 | +1.00 | −0.35 | – | +0.06 |
| 65 | Varus | +0.10 | +0.21 | +0.71 | −1.00 | +0.03 | +0.95 | −0.59 |
| 66 | Samira | +0.10 | +0.17 | −0.06 | +1.00 | −0.04 | −1.00 | −0.46 |
| 67 | Kled | +0.07 | +0.00 | +0.00 | +1.00 | −0.26 | −1.00 | +0.15 |
| 68 | Corki | +0.07 | +0.03 | +0.01 | +0.00 | +0.08 | +0.50 | −0.13 |
| 69 | Kennen | −0.02 | −1.00 | +0.82 | +0.00 | −0.56 | +1.00 | +0.29 |
| 70 | Cho'Gath | −0.03 | −1.00 | +1.00 | +0.00 | −0.06 | – | −0.35 |
| 71 | Yunara | −0.04 | −0.18 | +0.50 | −1.00 | +0.09 | +1.00 | −0.61 |
| 72 | Warwick | −0.08 | +0.00 | −1.00 | +1.00 | −0.18 | +0.00 | +0.02 |
| 73 | Fiddlesticks | −0.12 | +1.00 | −1.00 | −1.00 | −0.22 | +1.00 | +0.27 |
| 74 | Bard | −0.23 | −1.00 | −0.65 | +1.00 | −0.02 | −0.11 | −0.01 |
| 75 | Yone | −0.25 | +1.00 | −1.00 | −1.00 | −0.07 | – | −0.32 |
| 76 | Kalista | −0.26 | −1.00 | −1.00 | +1.00 | −0.25 | +1.00 | −0.51 |
| 77 | Heimerdinger | −0.28 | −1.00 | −0.14 | +0.22 | +0.05 | −0.26 | −0.34 |
| 78 | Graves | −0.28 | −1.00 | −1.00 | +1.00 | +0.09 | +0.50 | −0.88 |
| 79 | Kai'Sa | −0.29 | −1.00 | +0.10 | +0.00 | −0.53 | +0.57 | −0.77 |
| 80 | Zed | −0.31 | +0.00 | −1.00 | +0.00 | −0.01 | −1.00 | +0.82 |
| 81 | Jarvan IV | −0.31 | +0.00 | −1.00 | +0.00 | −0.51 | – | +0.87 |
| 82 | Ornn | −0.33 | −1.00 | −1.00 | +0.96 | +0.18 | – | −0.26 |
| 83 | Draven | −0.34 | −0.68 | −1.00 | +1.00 | +0.05 | −1.00 | −0.50 |
| 84 | Rek'Sai | −0.34 | +0.00 | −1.00 | +0.00 | −0.42 | – | +0.14 |
| 85 | Hwei | −0.35 | +0.00 | −1.00 | +0.00 | +0.01 | −1.00 | +0.02 |
| 86 | Veigar | −0.35 | +0.89 | −1.00 | −1.00 | −0.04 | −1.00 | −0.32 |
| 87 | Karthus | −0.39 | +0.00 | −1.00 | −0.50 | −0.15 | +0.00 | −0.37 |
| 88 | Jinx | −0.41 | +0.76 | −1.00 | −1.00 | −0.03 | −1.00 | −0.93 |
| 89 | Orianna | −0.42 | −1.00 | −1.00 | +1.00 | +0.03 | −1.00 | −0.43 |
| 90 | Leona | −0.44 | +0.66 | −1.00 | −1.00 | −0.35 | −1.00 | +0.00 |
| 91 | Azir | −0.45 | −1.00 | +0.00 | −1.00 | −0.01 | +0.00 | −0.07 |
| 92 | Lucian | −0.46 | +0.00 | −1.00 | −1.00 | −0.31 | +0.00 | +0.69 |
| 93 | Syndra | −0.52 | −1.00 | +0.00 | −1.00 | +0.14 | −1.00 | +0.20 |
| 94 | Caitlyn | −0.53 | +0.16 | −1.00 | −1.00 | −0.04 | −1.00 | −0.34 |
| 95 | Mel | −0.55 | −0.50 | −0.35 | −1.00 | −0.01 | −1.00 | −0.66 |
| 96 | Zeri | −0.57 | −1.00 | −1.00 | −1.00 | +0.09 | +1.00 | +0.32 |
| 97 | Nami | −0.58 | −1.00 | +0.07 | −1.00 | −0.02 | −1.00 | −0.90 |
| 98 | Kayn | −0.59 | −1.00 | −1.00 | +0.00 | −0.03 | – | −0.46 |
| 99 | Soraka | −0.59 | −1.00 | −0.35 | −0.56 | −0.01 | −1.00 | −0.71 |
| 100 | Jayce | −0.59 | −1.00 | −1.00 | −1.00 | +0.06 | +1.00 | +0.04 |
| 101 | Maokai | −0.59 | −1.00 | +0.00 | −1.00 | −0.19 | −1.00 | −0.25 |
| 102 | Vex | −0.59 | −1.00 | −1.00 | +0.00 | −0.02 | −1.00 | +0.22 |
| 103 | Vel'Koz | −0.59 | −0.27 | −1.00 | −1.00 | +0.27 | −1.00 | −0.31 |
| 104 | Senna | −0.59 | −1.00 | −1.00 | −0.02 | +0.12 | −1.00 | −0.16 |
| 105 | Nidalee | −0.60 | −1.00 | −0.19 | −1.00 | −0.06 | −0.60 | −0.64 |
| 106 | Shaco | −0.60 | −1.00 | −1.00 | +0.00 | −0.05 | −1.00 | +0.08 |
| 107 | Rumble | −0.62 | −1.00 | −1.00 | −1.00 | −0.15 | +0.93 | +0.23 |
| 108 | Ezreal | −0.62 | −1.00 | −0.25 | −1.00 | −0.06 | −1.00 | −0.03 |
| 109 | Zaahen | −0.66 | −1.00 | −1.00 | +0.00 | −0.56 | – | −0.23 |
| 110 | Akshan | −0.69 | −0.50 | −1.00 | −1.00 | +0.01 | −1.00 | −0.34 |
| 111 | Ahri | −0.71 | −1.00 | −1.00 | −1.00 | +0.00 | −0.14 | +0.18 |
| 112 | Shen | −0.72 | −1.00 | −1.00 | −1.00 | −0.14 | +0.00 | −0.00 |
| 113 | Aurelion Sol | −0.73 | −1.00 | −1.00 | −1.00 | +0.60 | −1.00 | −0.40 |
| 114 | Janna | −0.74 | −1.00 | −1.00 | −1.00 | +0.08 | −0.22 | −0.57 |
| 115 | Briar | −0.74 | −1.00 | −1.00 | +0.00 | −0.89 | −1.00 | −0.13 |
| 116 | Evelynn | −0.76 | −1.00 | −1.00 | −1.00 | +0.25 | −1.00 | +0.08 |
| 117 | Nunu & Willump | −0.78 | −1.00 | −1.00 | −1.00 | +0.18 | −1.00 | −0.10 |
| 118 | Irelia | −0.78 | −1.00 | −1.00 | −0.93 | −0.01 | – | −0.34 |
| 119 | Ziggs | −0.78 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | +0.22 |
| 120 | Kassadin | −0.79 | −1.00 | −1.00 | −1.00 | −0.22 | – | +0.52 |
| 121 | Aurora | −0.79 | −1.00 | −1.00 | −1.00 | +0.08 | −1.00 | +0.03 |
| 122 | Lissandra | −0.79 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | +0.21 |
| 123 | Yasuo | −0.79 | −1.00 | −1.00 | −1.00 | −0.24 | – | +0.50 |
| 124 | Sylas | −0.80 | −1.00 | −1.00 | −1.00 | −0.08 | – | −0.08 |
| 125 | Kha'Zix | −0.80 | −1.00 | −1.00 | −1.00 | −0.32 | – | +0.58 |
| 126 | Taric | −0.80 | −1.00 | −1.00 | −1.00 | −0.16 | – | +0.09 |
| 127 | Rengar | −0.80 | −1.00 | −1.00 | −1.00 | −0.09 | −1.00 | +0.24 |
| 128 | Sejuani | −0.81 | −1.00 | −1.00 | −1.00 | −0.20 | – | +0.07 |
| 129 | Tahm Kench | −0.81 | −1.00 | −1.00 | −1.00 | −0.22 | – | +0.11 |
| 130 | Viktor | −0.81 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | −0.24 |
| 131 | Xerath | −0.81 | −1.00 | −1.00 | −1.00 | −0.05 | −1.00 | −0.04 |
| 132 | Swain | −0.81 | −1.00 | −1.00 | −1.00 | +0.09 | −1.00 | −0.46 |
| 133 | Zoe | −0.81 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.29 |
| 134 | Nautilus | −0.81 | −1.00 | −1.00 | −1.00 | −0.18 | −1.00 | +0.34 |
| 135 | Hecarim | −0.81 | −1.00 | −1.00 | −1.00 | −0.12 | – | −0.23 |
| 136 | Sona | −0.81 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | −0.18 |
| 137 | Mordekaiser | −0.81 | −1.00 | −1.00 | −1.00 | −0.17 | – | −0.12 |
| 138 | LeBlanc | −0.81 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | −0.25 |
| 139 | Taliyah | −0.81 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | −0.24 |
| 140 | Zilean | −0.81 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | −0.24 |
| 141 | Seraphine | −0.82 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | −0.12 |
| 142 | Ryze | −0.82 | −1.00 | −1.00 | −1.00 | +0.13 | −1.00 | −0.80 |
| 143 | Zyra | −0.82 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.55 |
| 144 | Galio | −0.82 | −1.00 | −1.00 | −1.00 | −0.16 | – | −0.33 |
| 145 | Lillia | −0.83 | −1.00 | −1.00 | −1.00 | −0.24 | −1.00 | +0.17 |
| 146 | Smolder | −0.83 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | −0.55 |
| 147 | Rakan | −0.83 | −1.00 | −1.00 | −1.00 | −0.44 | – | +0.38 |
| 148 | Renata Glasc | −0.83 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.71 |
| 149 | Gragas | −0.83 | −1.00 | −1.00 | −1.00 | −0.42 | −1.00 | +0.61 |
| 150 | Qiyana | −0.83 | −1.00 | −1.00 | −1.00 | −0.48 | – | +0.42 |
| 151 | Vladimir | −0.84 | −1.00 | −1.00 | −1.00 | −0.17 | −1.00 | −0.19 |
| 152 | Skarner | −0.84 | −1.00 | −1.00 | −1.00 | −0.24 | – | −0.36 |
| 153 | Master Yi | −0.84 | −1.00 | −1.00 | −1.00 | −0.47 | −1.00 | +0.61 |
| 154 | Blitzcrank | −0.84 | −1.00 | −1.00 | −1.00 | −0.16 | −1.00 | −0.33 |
| 155 | Akali | −0.84 | −1.00 | −1.00 | −1.00 | −0.30 | −1.00 | +0.09 |
| 156 | Naafiri | −0.84 | −1.00 | −1.00 | −1.00 | −0.35 | −1.00 | +0.20 |
| 157 | Locke | −0.84 | −1.00 | −1.00 | −1.00 | −0.27 | −1.00 | −0.06 |
| 158 | Talon | −0.84 | −1.00 | −1.00 | −1.00 | −0.28 | −1.00 | −0.05 |
| 159 | Lux | −0.84 | −1.00 | −1.00 | −1.00 | −0.05 | −1.00 | −0.73 |
| 160 | Amumu | −0.85 | −1.00 | −1.00 | −1.00 | −0.37 | −1.00 | +0.19 |
| 161 | Zac | −0.85 | −1.00 | −1.00 | −1.00 | −0.50 | – | +0.24 |
| 162 | Thresh | −0.85 | −1.00 | −1.00 | −1.00 | −0.18 | −1.00 | −0.45 |
| 163 | Yuumi | −0.85 | −1.00 | −1.00 | −1.00 | −0.06 | −1.00 | −0.84 |
| 164 | Twisted Fate | −0.85 | −1.00 | −1.00 | −1.00 | −0.09 | −1.00 | −0.75 |
| 165 | Kindred | −0.86 | −1.00 | −1.00 | −1.00 | −0.24 | −1.00 | −0.50 |
| 166 | Fizz | −0.86 | −1.00 | −1.00 | −1.00 | −0.43 | – | −0.20 |
| 167 | Katarina | −0.86 | −1.00 | −1.00 | −1.00 | −0.32 | −1.00 | −0.32 |
| 168 | Volibear | −0.86 | −1.00 | −1.00 | −1.00 | −0.48 | – | −0.12 |
| 169 | Gwen | −0.87 | −1.00 | −1.00 | −1.00 | −0.51 | – | −0.12 |
| 170 | Ekko | −0.87 | −1.00 | −1.00 | −1.00 | −0.37 | −1.00 | −0.32 |
| 171 | Rell | −0.88 | −1.00 | −1.00 | −1.00 | −0.42 | −1.00 | −0.30 |
| 172 | Pyke | −0.90 | −1.00 | −1.00 | −1.00 | −0.74 | – | +0.05 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Nilah's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Nilah's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Nilah` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Lissandra (net +1.03)

- **0.80** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Nilah's Apotheosis. Untargetable for 2.5 s, long enough to use ahead of Apotheosis. (Lissandra R Frozen Tomb → Nilah R Apotheosis)
- **0.39** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Nilah's Slipstream. Untargetable for 2.5 s, long enough to use ahead of Slipstream. (Lissandra R Frozen Tomb → Nilah E Slipstream)
- **0.20** dash stop: Frozen Tomb's knockdown can stop Nilah's Slipstream mid-dash. Must land during the dash. Fails if the dashing unit is crowd control immune, displacement immune, untargetable or spell shielded. (Lissandra R Frozen Tomb → Nilah E Slipstream)
- Watch out: Jubilant Veil dodges Lissandra's basic attacks.

#### 2. Vladimir (net +1.01)

- **0.80** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Nilah's Apotheosis. Untargetable for 2 s, long enough to use ahead of Apotheosis. (Vladimir W Sanguine Pool → Nilah R Apotheosis)
- **0.68** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Nilah's Slipstream. Untargetable for 2 s, long enough to use ahead of Slipstream. (Vladimir W Sanguine Pool → Nilah E Slipstream)
- **0.12** range: Vladimir's basic attacks reach 225 units farther than Nilah's (450 vs 225 attack range). Nilah closes the gap with Slipstream. (Vladimir basic attacks → Nilah basic attacks)
- Watch out: Jubilant Veil dodges Vladimir's basic attacks.

#### 3. Bard (net +0.91)

- **0.80** untargetable: Tempered Fate makes Bard untargetable, dodging Nilah's Apotheosis. Untargetable for 2.5 s, long enough to use ahead of Apotheosis. (Bard R Tempered Fate → Nilah R Apotheosis)
- **0.39** untargetable: Tempered Fate makes Bard untargetable, dodging Nilah's Slipstream. Untargetable for 2.5 s, long enough to use ahead of Slipstream. (Bard R Tempered Fate → Nilah E Slipstream)
- **0.26** range: Bard's basic attacks reach 275 units farther than Nilah's (500 vs 225 attack range). Nilah closes the gap with Slipstream. (Bard basic attacks → Nilah basic attacks)
- Watch out: Jubilant Veil dodges Bard's basic attacks (with Traveler's Call).

#### 4. Xayah (net +0.83)

- **0.70** untargetable: Featherstorm makes Xayah untargetable, dodging Nilah's Apotheosis. Untargetable for 1.5 s, long enough to use ahead of Apotheosis. (Xayah R Featherstorm → Nilah R Apotheosis)
- **0.38** untargetable: Featherstorm makes Xayah untargetable, dodging Nilah's Slipstream. Untargetable for 1.5 s, long enough to use ahead of Slipstream. (Xayah R Featherstorm → Nilah E Slipstream)
- **0.29** range: Xayah's basic attacks reach 300 units farther than Nilah's (525 vs 225 attack range). Nilah closes the gap with Slipstream. (Xayah basic attacks → Nilah basic attacks)
- Watch out: Jubilant Veil dodges Xayah's basic attacks (with Clean Cuts).

#### 5. Sivir (net +0.72)

- **0.64** spell shield: Spell Shield's spell shield blocks Nilah's Slipstream. Spell shield for 1.5 s, long enough to use ahead of Slipstream. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Nilah E Slipstream)
- **0.40** spell shield: Spell Shield's spell shield blocks part of Nilah's Apotheosis. Spell shield for 1.5 s, long enough to use ahead of Apotheosis. A spell shield blocks only the first enemy ability that reaches it. Spell shield will only block the burst damage. (Sivir E Spell Shield → Nilah R Apotheosis)
- **0.34** range: Sivir's basic attacks reach 275 units farther than Nilah's (500 vs 225 attack range). Nilah closes the gap with Slipstream. (Sivir basic attacks → Nilah basic attacks)
- Watch out: Jubilant Veil dodges Sivir's basic attacks (with Fleet of Foot).

#### 6. Morgana (net +0.71)

- **0.80** cc immunity: Black Shield makes Morgana immune to Nilah's Apotheosis (airborne, slow). Immune for 5 s, long enough to use ahead of Apotheosis. (Morgana E Black Shield → Nilah R Apotheosis)
- **0.13** range: Morgana's basic attacks reach 225 units farther than Nilah's (450 vs 225 attack range). Nilah closes the gap with Slipstream. (Morgana basic attacks → Nilah basic attacks)
- Watch out: Jubilant Veil dodges Morgana's basic attacks.

#### 7. Rek'Sai (net +0.67)

- **0.80** untargetable: Void Rush makes Rek'Sai untargetable, dodging Nilah's Apotheosis. Untargetable for 1.5 s, long enough to use ahead of Apotheosis. (Rek'Sai R Void Rush → Nilah R Apotheosis)
- **0.39** untargetable: Void Rush makes Rek'Sai untargetable, dodging Nilah's Slipstream. Untargetable for 1.5 s, long enough to use ahead of Slipstream. (Rek'Sai R Void Rush → Nilah E Slipstream)
- **0.08** cc immunity: Void Rush is displacement immune, ignoring Nilah's Apotheosis (airborne) during it. Only during Void Rush (1.5 s). (Rek'Sai R Void Rush → Nilah R Apotheosis)
- Watch out: Jubilant Veil dodges Rek'Sai's basic attacks (with Fury of the Xer'Sai).

#### 8. Maokai (net +0.66)

- **0.80** untargetable: Twisted Advance makes Maokai untargetable, dodging Nilah's Slipstream. Untargetable for 1.4 s; Slipstream takes 0.25 s to land, enough to react. (Maokai W Twisted Advance → Nilah E Slipstream)
- **0.48** untargetable: Twisted Advance makes Maokai untargetable, dodging Nilah's Apotheosis. Untargetable for 1.4 s; Apotheosis lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. (Maokai W Twisted Advance → Nilah R Apotheosis)
- Watch out: Jubilant Veil dodges Maokai's basic attacks (with Sap Magic).

#### 9. Nocturne (net +0.60)

- **0.80** spell shield: Shroud of Darkness's spell shield blocks Nilah's Slipstream. Spell shield for 1.5 s, long enough to use ahead of Slipstream. A spell shield blocks only the first enemy ability that reaches it. (Nocturne W Shroud of Darkness → Nilah E Slipstream)
- **0.40** spell shield: Shroud of Darkness's spell shield blocks part of Nilah's Apotheosis. Spell shield for 1.5 s, long enough to use ahead of Apotheosis. A spell shield blocks only the first enemy ability that reaches it. Spell shield will only block the burst damage. (Nocturne W Shroud of Darkness → Nilah R Apotheosis)
- **0.08** cc immunity: Paranoia is displacement immune, ignoring Nilah's Apotheosis (airborne) during it. Only during Paranoia. (Nocturne R Paranoia → Nilah R Apotheosis)
- Watch out: Jubilant Veil dodges Nocturne's basic attacks (with Umbra Blades).

#### 10. Aurora (net +0.60)

- **0.42** untargetable: Between Worlds makes Aurora untargetable, dodging Nilah's Apotheosis. Untargetable for 0.4 s; Apotheosis lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. Does not destroy inbound projectiles. (Aurora R Between Worlds → Nilah R Apotheosis)
- **0.38** untargetable: Between Worlds makes Aurora untargetable, dodging Nilah's Slipstream. Untargetable for 0.4 s; Slipstream takes 0.25 s to land, enough to react. Does not destroy inbound projectiles. (Aurora R Between Worlds → Nilah E Slipstream)
- **0.24** range: Aurora's basic attacks reach 325 units farther than Nilah's (550 vs 225 attack range). Nilah closes the gap with Slipstream. (Aurora basic attacks → Nilah basic attacks)
- Watch out: Jubilant Veil dodges Aurora's basic attacks (with Spirit Abjuration).

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Lissandra | +1.03 | 1.23 | 0.20 |  |
| 2 | Vladimir | +1.01 | 1.26 | 0.25 |  |
| 3 | Bard | +0.91 | 1.26 | 0.35 |  |
| 4 | Xayah | +0.83 | 1.18 | 0.35 |  |
| 5 | Sivir | +0.72 | 1.18 | 0.46 |  |
| 6 | Morgana | +0.71 | 0.93 | 0.22 |  |
| 7 | Rek'Sai | +0.67 | 1.02 | 0.35 |  |
| 8 | Maokai | +0.66 | 1.04 | 0.38 |  |
| 9 | Nocturne | +0.60 | 1.08 | 0.48 |  |
| 10 | Aurora | +0.60 | 0.87 | 0.27 |  |
| 11 | Singed | +0.58 | 1.08 | 0.50 |  |
| 12 | Teemo | +0.58 | 0.91 | 0.33 | blind (Blinding Dart) |
| 13 | Kayle | +0.56 | 0.96 | 0.40 |  |
| 14 | Yuumi | +0.47 | 1.25 | 0.78 |  |
| 15 | Sion | +0.47 | 0.80 | 0.33 |  |
| 16 | Fiora | +0.46 | 1.00 | 0.54 |  |
| 17 | Gwen | +0.46 | 0.88 | 0.42 |  |
| 18 | Master Yi | +0.44 | 1.08 | 0.64 |  |
| 19 | Fizz | +0.43 | 1.04 | 0.61 |  |
| 20 | Lulu | +0.43 | 0.76 | 0.33 | disarm (Whimsy) |
| 21 | Vex | +0.39 | 0.64 | 0.25 |  |
| 22 | Kalista | +0.38 | 0.75 | 0.37 |  |
| 23 | Hwei | +0.38 | 0.59 | 0.21 | dash stop (Grim Visage) |
| 24 | Ahri | +0.38 | 0.58 | 0.20 | dash stop (Charm) |
| 25 | Cassiopeia | +0.36 | 0.56 | 0.20 |  |
| 26 | Jinx | +0.35 | 0.62 | 0.27 | dash stop (Flame Chompers!) |
| 27 | Veigar | +0.34 | 0.56 | 0.22 |  |
| 28 | Evelynn | +0.28 | 0.68 | 0.40 |  |
| 29 | Zed | +0.26 | 0.61 | 0.35 |  |
| 30 | Olaf | +0.20 | 0.80 | 0.60 |  |
| 31 | Viktor | +0.20 | 0.62 | 0.42 |  |
| 32 | Malzahar | +0.15 | 0.75 | 0.60 |  |
| 33 | Camille | +0.13 | 0.66 | 0.53 |  |
| 34 | Alistar | +0.09 | 0.64 | 0.55 |  |
| 35 | Milio | +0.09 | 0.44 | 0.35 |  |
| 36 | Udyr | +0.07 | 0.80 | 0.73 |  |
| 37 | Heimerdinger | +0.06 | 0.24 | 0.18 |  |
| 38 | Varus | +0.05 | 0.69 | 0.64 |  |
| 39 | Kled | +0.02 | 0.40 | 0.38 |  |
| 40 | Annie | +0.02 | 0.22 | 0.20 |  |
| 41 | Kayn | +0.01 | 0.68 | 0.67 |  |
| 42 | Ashe | +0.01 | 0.34 | 0.33 |  |
| 43 | Gangplank | 0.00 | 0.64 | 0.64 |  |
| 44 | Senna | 0.00 | 0.30 | 0.30 |  |
| 45 | Anivia | 0.00 | 0.22 | 0.22 |  |
| 46 | Yunara | -0.01 | 0.32 | 0.33 |  |
| 47 | Zyra | -0.01 | 0.21 | 0.22 |  |
| 48 | Jax | -0.02 | 0.62 | 0.64 | attack dodge (Counter Strike) |
| 49 | Brand | -0.02 | 0.18 | 0.20 |  |
| 50 | Nami | -0.02 | 0.18 | 0.20 |  |
| 51 | Neeko | -0.02 | 0.18 | 0.20 |  |
| 52 | Syndra | -0.02 | 0.18 | 0.20 |  |
| 53 | Kennen | -0.03 | 0.24 | 0.27 |  |
| 54 | Lux | -0.03 | 0.24 | 0.27 |  |
| 55 | Mel | -0.03 | 0.22 | 0.25 |  |
| 56 | Soraka | -0.03 | 0.22 | 0.25 |  |
| 57 | Ziggs | -0.03 | 0.22 | 0.25 |  |
| 58 | Swain | -0.03 | 0.16 | 0.19 |  |
| 59 | Sona | -0.04 | 0.34 | 0.38 |  |
| 60 | Renata Glasc | -0.04 | 0.31 | 0.35 |  |
| 61 | Corki | -0.04 | 0.26 | 0.30 |  |
| 62 | Zilean | -0.04 | 0.26 | 0.30 |  |
| 63 | Zoe | -0.04 | 0.26 | 0.30 |  |
| 64 | Karma | -0.04 | 0.16 | 0.20 |  |
| 65 | LeBlanc | -0.04 | 0.16 | 0.20 |  |
| 66 | Xin Zhao | -0.05 | 0.55 | 0.60 |  |
| 67 | Twitch | -0.05 | 0.35 | 0.40 |  |
| 68 | Seraphine | -0.05 | 0.22 | 0.27 |  |
| 69 | Orianna | -0.05 | 0.20 | 0.25 |  |
| 70 | Rammus | -0.06 | 0.50 | 0.56 | attack reflect (Defensive Ball Curl) |
| 71 | Zaahen | -0.06 | 0.48 | 0.54 |  |
| 72 | Tristana | -0.06 | 0.36 | 0.42 |  |
| 73 | Kai'Sa | -0.06 | 0.29 | 0.35 |  |
| 74 | Nidalee | -0.06 | 0.22 | 0.28 |  |
| 75 | Gnar | -0.07 | 0.24 | 0.31 |  |
| 76 | Poppy | -0.08 | 0.50 | 0.58 | dash stop (Steadfast Presence) |
| 77 | Samira | -0.08 | 0.22 | 0.30 |  |
| 78 | Aurelion Sol | -0.08 | 0.18 | 0.26 |  |
| 79 | Thresh | -0.09 | 0.13 | 0.22 |  |
| 80 | Yone | -0.10 | 0.28 | 0.38 |  |
| 81 | Shaco | -0.11 | 0.68 | 0.79 |  |
| 82 | Smolder | -0.11 | 0.26 | 0.37 |  |
| 83 | Kindred | -0.12 | 0.34 | 0.46 |  |
| 84 | Elise | -0.13 | 0.26 | 0.39 |  |
| 85 | Ivern | -0.13 | 0.14 | 0.27 |  |
| 86 | Malphite | -0.14 | 0.41 | 0.55 |  |
| 87 | Graves | -0.14 | 0.16 | 0.30 |  |
| 88 | Lillia | -0.15 | 0.05 | 0.20 |  |
| 89 | Ornn | -0.17 | 0.08 | 0.25 |  |
| 90 | Draven | -0.18 | 0.29 | 0.47 |  |
| 91 | Mordekaiser | -0.18 | 0.12 | 0.30 |  |
| 92 | Nasus | -0.19 | 0.50 | 0.69 | attack speed slow (Wither) |
| 93 | Ezreal | -0.19 | 0.26 | 0.45 |  |
| 94 | Amumu | -0.19 | 0.19 | 0.38 |  |
| 95 | Quinn | -0.20 | 0.29 | 0.49 |  |
| 96 | Jayce | -0.20 | 0.22 | 0.42 |  |
| 97 | Vayne | -0.21 | 0.35 | 0.56 |  |
| 98 | Rakan | -0.22 | 0.05 | 0.27 |  |
| 99 | Caitlyn | -0.25 | 0.36 | 0.61 |  |
| 100 | Azir | -0.25 | 0.22 | 0.47 |  |
| 101 | Jarvan IV | -0.25 | 0.08 | 0.33 |  |
| 102 | Sylas | -0.27 | 0.00 | 0.27 |  |
| 103 | Shyvana | -0.28 | 0.08 | 0.36 |  |
| 104 | Urgot | -0.28 | 0.08 | 0.36 |  |
| 105 | Aphelios | -0.29 | 0.39 | 0.68 |  |
| 106 | K'Sante | -0.29 | 0.16 | 0.45 |  |
| 107 | Nautilus | -0.30 | 0.00 | 0.30 |  |
| 108 | Pantheon | -0.31 | 0.84 | 1.15 |  |
| 109 | Jhin | -0.31 | 0.22 | 0.53 |  |
| 110 | Ambessa | -0.31 | 0.00 | 0.31 |  |
| 111 | Katarina | -0.32 | 0.46 | 0.78 |  |
| 112 | Garen | -0.33 | 0.21 | 0.54 |  |
| 113 | Kog'Maw | -0.33 | 0.20 | 0.53 |  |
| 114 | Vel'Koz | -0.33 | 0.20 | 0.53 |  |
| 115 | Lee Sin | -0.33 | 0.00 | 0.33 |  |
| 116 | Rengar | -0.34 | 0.64 | 0.98 |  |
| 117 | Diana | -0.34 | 0.00 | 0.34 |  |
| 118 | Qiyana | -0.34 | 0.00 | 0.34 |  |
| 119 | Aatrox | -0.35 | 0.00 | 0.35 |  |
| 120 | Akali | -0.35 | 0.00 | 0.35 |  |
| 121 | Kha'Zix | -0.35 | 0.00 | 0.35 |  |
| 122 | Xerath | -0.36 | 0.20 | 0.56 |  |
| 123 | Lucian | -0.37 | 0.26 | 0.63 |  |
| 124 | Karthus | -0.37 | 0.13 | 0.50 |  |
| 125 | Yasuo | -0.37 | 0.00 | 0.37 |  |
| 126 | Ryze | -0.38 | 0.19 | 0.57 |  |
| 127 | Skarner | -0.39 | 0.10 | 0.49 |  |
| 128 | Sejuani | -0.39 | 0.00 | 0.39 |  |
| 129 | Shen | -0.40 | 0.60 | 1.00 | attack block (Spirit's Refuge) |
| 130 | Zac | -0.40 | 0.40 | 0.80 | dash stop (Stretching Strikes) |
| 131 | Hecarim | -0.40 | 0.08 | 0.48 |  |
| 132 | Leona | -0.40 | 0.00 | 0.40 |  |
| 133 | Tryndamere | -0.40 | 0.00 | 0.40 |  |
| 134 | Zeri | -0.41 | 0.36 | 0.77 |  |
| 135 | Sett | -0.41 | 0.08 | 0.49 |  |
| 136 | Pyke | -0.41 | 0.00 | 0.41 |  |
| 137 | Talon | -0.41 | 0.00 | 0.41 |  |
| 138 | Braum | -0.43 | 0.00 | 0.43 |  |
| 139 | Kassadin | -0.43 | 0.00 | 0.43 |  |
| 140 | Riven | -0.43 | 0.00 | 0.43 |  |
| 141 | Janna | -0.44 | 0.29 | 0.73 |  |
| 142 | Illaoi | -0.44 | 0.08 | 0.52 |  |
| 143 | Darius | -0.45 | 0.00 | 0.45 |  |
| 144 | Trundle | -0.45 | 0.00 | 0.45 |  |
| 145 | Miss Fortune | -0.46 | 0.26 | 0.72 |  |
| 146 | Fiddlesticks | -0.46 | 0.14 | 0.60 |  |
| 147 | Yorick | -0.49 | 0.00 | 0.49 |  |
| 148 | Cho'Gath | -0.52 | 0.00 | 0.52 |  |
| 149 | Rumble | -0.52 | 0.00 | 0.52 |  |
| 150 | Taliyah | -0.53 | 0.20 | 0.73 |  |
| 151 | Tahm Kench | -0.53 | 0.00 | 0.53 |  |
| 152 | Taric | -0.54 | 0.00 | 0.54 |  |
| 153 | Irelia | -0.57 | 0.00 | 0.57 |  |
| 154 | Briar | -0.58 | 0.00 | 0.58 |  |
| 155 | Wukong | -0.59 | 0.00 | 0.59 |  |
| 156 | Akshan | -0.61 | 0.25 | 0.86 |  |
| 157 | Nunu & Willump | -0.62 | 0.25 | 0.87 |  |
| 158 | Bel'Veth | -0.62 | 0.00 | 0.62 |  |
| 159 | Gragas | -0.62 | 0.00 | 0.62 |  |
| 160 | Locke | -0.62 | 0.00 | 0.62 |  |
| 161 | Twisted Fate | -0.63 | 0.32 | 0.95 |  |
| 162 | Dr. Mundo | -0.68 | 0.00 | 0.68 |  |
| 163 | Vi | -0.69 | 0.08 | 0.77 |  |
| 164 | Ekko | -0.70 | 0.00 | 0.70 |  |
| 165 | Renekton | -0.71 | 0.00 | 0.71 |  |
| 166 | Naafiri | -0.78 | 0.00 | 0.78 |  |
| 167 | Viego | -0.80 | 0.08 | 0.88 |  |
| 168 | Volibear | -0.83 | 0.08 | 0.91 |  |
| 169 | Rell | -0.83 | 0.00 | 0.83 |  |
| 170 | Blitzcrank | -0.86 | 0.00 | 0.86 |  |
| 171 | Galio | -0.86 | 0.00 | 0.86 |  |
| 172 | Warwick | -1.28 | 0.66 | 1.94 |  |

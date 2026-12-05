# Counters to Nasus (patch 26.23)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Nasus: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Nasus wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Nasus --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Vayne | +0.42 | +1.00 | +1.00 | −1.00 | +0.09 | +1.00 | +0.14 |
| 2 | Yorick | +0.37 | +1.00 | +1.00 | −1.00 | +0.00 | – | +0.70 |
| 3 | Ivern | +0.28 | +0.89 | +0.89 | −1.00 | +0.03 | +0.71 | −0.80 |
| 4 | Ashe | +0.09 | +0.15 | +0.60 | −1.00 | +0.13 | +1.00 | −0.28 |
| 5 | Anivia | −0.06 | +0.13 | −0.09 | −0.23 | −0.11 | −0.12 | +0.13 |
| 6 | Fiora | −0.16 | +1.00 | −1.00 | −1.00 | +0.28 | – | +0.23 |
| 7 | Kayle | −0.25 | +0.94 | −1.00 | −1.00 | +0.16 | −0.06 | −1.00 |
| 8 | Aurelion Sol | −0.73 | −1.00 | −1.00 | −1.00 | +0.50 | −1.00 | −0.00 |
| 9 | Udyr | −0.75 | −1.00 | −1.00 | −1.00 | +0.04 | – | +0.42 |
| 10 | Gwen | −0.75 | −1.00 | −1.00 | −1.00 | +0.12 | – | +0.11 |
| 11 | Ambessa | −0.76 | −1.00 | −1.00 | −1.00 | +0.27 | −1.00 | +0.07 |
| 12 | Trundle | −0.76 | −1.00 | −1.00 | −1.00 | −0.01 | – | +0.36 |
| 13 | Sion | −0.76 | −1.00 | −1.00 | −1.00 | +0.04 | – | +0.23 |
| 14 | Rengar | −0.76 | −1.00 | −1.00 | −1.00 | +0.24 | – | −0.43 |
| 15 | Poppy | −0.77 | −1.00 | −1.00 | −1.00 | +0.02 | – | +0.15 |
| 16 | Nocturne | −0.77 | −1.00 | −1.00 | −1.00 | +0.03 | – | +0.13 |
| 17 | Yasuo | −0.77 | −1.00 | −1.00 | −1.00 | +0.01 | – | +0.15 |
| 18 | Sejuani | −0.77 | −1.00 | −1.00 | −1.00 | −0.04 | – | +0.29 |
| 19 | Kassadin | −0.78 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | +0.30 |
| 20 | Dr. Mundo | −0.78 | −1.00 | −1.00 | −1.00 | +0.02 | – | −0.09 |
| 21 | K'Sante | −0.78 | −1.00 | −1.00 | −1.00 | +0.13 | −1.00 | +0.00 |
| 22 | Senna | −0.78 | −1.00 | −1.00 | −1.00 | +0.11 | −1.00 | +0.05 |
| 23 | Heimerdinger | −0.78 | −1.00 | −1.00 | −1.00 | +0.16 | −1.00 | −0.10 |
| 24 | Lissandra | −0.78 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | +0.19 |
| 25 | Karthus | −0.78 | −1.00 | −1.00 | −1.00 | +0.13 | −1.00 | −0.03 |
| 26 | Morgana | −0.78 | −1.00 | −1.00 | −1.00 | +0.10 | −1.00 | +0.04 |
| 27 | Fiddlesticks | −0.78 | −1.00 | −1.00 | −1.00 | +0.10 | −1.00 | +0.04 |
| 28 | Ziggs | −0.78 | −1.00 | −1.00 | −1.00 | +0.12 | −1.00 | −0.03 |
| 29 | Milio | −0.78 | −1.00 | −1.00 | −1.00 | +0.20 | −1.00 | −0.26 |
| 30 | Annie | −0.79 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | +0.13 |
| 31 | Taliyah | −0.79 | −1.00 | −1.00 | −1.00 | +0.16 | −1.00 | −0.23 |
| 32 | Azir | −0.79 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | +0.10 |
| 33 | Camille | −0.79 | −1.00 | −1.00 | −1.00 | +0.05 | – | −0.35 |
| 34 | Jax | −0.79 | −1.00 | −1.00 | −1.00 | +0.01 | – | −0.21 |
| 35 | Kennen | −0.79 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | +0.04 |
| 36 | Lillia | −0.79 | −1.00 | −1.00 | −1.00 | −0.10 | −1.00 | +0.48 |
| 37 | Rakan | −0.79 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | +0.11 |
| 38 | Sylas | −0.79 | −1.00 | −1.00 | −1.00 | +0.13 | – | −0.62 |
| 39 | Pantheon | −0.79 | −1.00 | −1.00 | −1.00 | +0.10 | – | −0.56 |
| 40 | Karma | −0.79 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | −0.03 |
| 41 | Zilean | −0.79 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | −0.06 |
| 42 | Taric | −0.79 | −1.00 | −1.00 | −1.00 | +0.03 | – | −0.35 |
| 43 | Malphite | −0.79 | −1.00 | −1.00 | −1.00 | +0.09 | −1.00 | −0.11 |
| 44 | Evelynn | −0.79 | −1.00 | −1.00 | −1.00 | +0.15 | −1.00 | −0.33 |
| 45 | Master Yi | −0.79 | −1.00 | −1.00 | −1.00 | −0.10 | – | +0.00 |
| 46 | Varus | −0.80 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.05 |
| 47 | Elise | −0.80 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.04 |
| 48 | Riven | −0.80 | −1.00 | −1.00 | −1.00 | +0.12 | – | −0.70 |
| 49 | Ahri | −0.80 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | +0.00 |
| 50 | Shyvana | −0.80 | −1.00 | −1.00 | −1.00 | +0.06 | – | −0.55 |
| 51 | Vex | −0.80 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | +0.09 |
| 52 | Darius | −0.80 | −1.00 | −1.00 | −1.00 | +0.14 | – | −0.84 |
| 53 | Gragas | −0.80 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.17 |
| 54 | Gangplank | −0.80 | −1.00 | −1.00 | −1.00 | +0.13 | – | −0.84 |
| 55 | Kayn | −0.81 | −1.00 | −1.00 | −1.00 | +0.07 | – | −0.71 |
| 56 | Vel'Koz | −0.81 | −1.00 | −1.00 | −1.00 | +0.20 | −1.00 | −0.70 |
| 57 | Aatrox | −0.81 | −1.00 | −1.00 | −1.00 | +0.15 | – | −0.95 |
| 58 | Tryndamere | −0.81 | −1.00 | −1.00 | −1.00 | −0.04 | – | −0.40 |
| 59 | Jarvan IV | −0.81 | −1.00 | −1.00 | −1.00 | −0.17 | – | −0.00 |
| 60 | Neeko | −0.81 | −1.00 | −1.00 | −1.00 | +0.08 | −1.00 | −0.40 |
| 61 | Viktor | −0.81 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | −0.30 |
| 62 | Hwei | −0.81 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | −0.38 |
| 63 | Ryze | −0.81 | −1.00 | −1.00 | −1.00 | +0.09 | −1.00 | −0.47 |
| 64 | Yone | −0.81 | −1.00 | −1.00 | −1.00 | +0.05 | – | −0.72 |
| 65 | Volibear | −0.81 | −1.00 | −1.00 | −1.00 | +0.06 | – | −0.77 |
| 66 | Shen | −0.81 | −1.00 | −1.00 | −1.00 | +0.03 | – | −0.66 |
| 67 | Rek'Sai | −0.81 | −1.00 | −1.00 | −1.00 | −0.15 | – | −0.15 |
| 68 | Ornn | −0.81 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.41 |
| 69 | Singed | −0.81 | −1.00 | −1.00 | −1.00 | −0.10 | – | −0.33 |
| 70 | Urgot | −0.81 | −1.00 | −1.00 | −1.00 | +0.18 | −1.00 | −0.80 |
| 71 | Tahm Kench | −0.81 | −1.00 | −1.00 | −1.00 | +0.13 | −1.00 | −0.64 |
| 72 | Hecarim | −0.81 | −1.00 | −1.00 | −1.00 | +0.06 | – | −0.84 |
| 73 | Kha'Zix | −0.81 | −1.00 | −1.00 | −1.00 | −0.28 | – | +0.19 |
| 74 | Naafiri | −0.81 | −1.00 | −1.00 | −1.00 | +0.06 | – | −0.85 |
| 75 | Zaahen | −0.81 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.65 |
| 76 | Aphelios | −0.82 | −1.00 | −1.00 | −1.00 | +0.20 | −1.00 | −0.94 |
| 77 | Twitch | −0.82 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.53 |
| 78 | Sett | −0.82 | −1.00 | −1.00 | −1.00 | +0.04 | – | −0.82 |
| 79 | Jhin | −0.82 | −1.00 | −1.00 | −1.00 | +0.11 | −1.00 | −0.72 |
| 80 | Mordekaiser | −0.82 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | −0.60 |
| 81 | Aurora | −0.82 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.57 |
| 82 | Smolder | −0.82 | −1.00 | −1.00 | −1.00 | +0.13 | −1.00 | −0.80 |
| 83 | Zyra | −0.82 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | −0.47 |
| 84 | Gnar | −0.82 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.58 |
| 85 | Alistar | −0.82 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.53 |
| 86 | Twisted Fate | −0.82 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.58 |
| 87 | Akali | −0.82 | −1.00 | −1.00 | −1.00 | +0.03 | – | −0.86 |
| 88 | Miss Fortune | −0.82 | −1.00 | −1.00 | −1.00 | +0.11 | −1.00 | −0.73 |
| 89 | Yunara | −0.82 | −1.00 | −1.00 | −1.00 | +0.15 | −1.00 | −0.88 |
| 90 | Kog'Maw | −0.82 | −1.00 | −1.00 | −1.00 | +0.12 | −1.00 | −0.79 |
| 91 | Thresh | −0.82 | −1.00 | −1.00 | −1.00 | +0.15 | −1.00 | −0.90 |
| 92 | Mel | −0.82 | −1.00 | −1.00 | −1.00 | +0.09 | −1.00 | −0.70 |
| 93 | Graves | −0.82 | −1.00 | −1.00 | −1.00 | +0.16 | −1.00 | −0.93 |
| 94 | Lucian | −0.82 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.56 |
| 95 | Cho'Gath | −0.82 | −1.00 | −1.00 | −1.00 | +0.02 | – | −0.88 |
| 96 | Lulu | −0.83 | −1.00 | −1.00 | −1.00 | +0.08 | −1.00 | −0.76 |
| 97 | Jayce | −0.83 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | −0.38 |
| 98 | Ezreal | −0.83 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.64 |
| 99 | Kindred | −0.83 | −1.00 | −1.00 | −1.00 | +0.11 | −1.00 | −0.85 |
| 100 | Teemo | −0.83 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.69 |
| 101 | Rammus | −0.83 | −1.00 | −1.00 | −1.00 | −0.20 | −1.00 | +0.06 |
| 102 | Xayah | −0.83 | −1.00 | −1.00 | −1.00 | +0.14 | −1.00 | −0.94 |
| 103 | Cassiopeia | −0.83 | −1.00 | −1.00 | −1.00 | +0.12 | −1.00 | −0.91 |
| 104 | Jinx | −0.83 | −1.00 | −1.00 | −1.00 | +0.08 | −1.00 | −0.78 |
| 105 | Fizz | −0.83 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | −0.71 |
| 106 | Skarner | −0.83 | −1.00 | −1.00 | −1.00 | −0.18 | −1.00 | −0.01 |
| 107 | Illaoi | −0.83 | −1.00 | −1.00 | −1.00 | −0.02 | – | −0.88 |
| 108 | Swain | −0.83 | −1.00 | −1.00 | −1.00 | +0.10 | −1.00 | −0.88 |
| 109 | Kalista | −0.83 | −1.00 | −1.00 | −1.00 | +0.11 | −1.00 | −0.94 |
| 110 | Orianna | −0.83 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | −0.77 |
| 111 | Lux | −0.83 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | −0.84 |
| 112 | Xerath | −0.83 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.75 |
| 113 | Draven | −0.83 | −1.00 | −1.00 | −1.00 | +0.10 | −1.00 | −0.94 |
| 114 | Zeri | −0.83 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −0.65 |
| 115 | Corki | −0.83 | −1.00 | −1.00 | −1.00 | +0.10 | −1.00 | −0.94 |
| 116 | Syndra | −0.83 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | −0.82 |
| 117 | Maokai | −0.83 | −1.00 | −1.00 | −1.00 | +0.09 | −1.00 | −0.94 |
| 118 | Wukong | −0.83 | −1.00 | −1.00 | −1.00 | −0.10 | – | −0.70 |
| 119 | Akshan | −0.84 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | −0.86 |
| 120 | Tristana | −0.84 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.82 |
| 121 | Amumu | −0.84 | −1.00 | −1.00 | −1.00 | −0.12 | −1.00 | −0.38 |
| 122 | Nautilus | −0.84 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −0.77 |
| 123 | Vladimir | −0.84 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | −0.64 |
| 124 | Janna | −0.84 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | −0.96 |
| 125 | Malzahar | −0.84 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −0.78 |
| 126 | Renata Glasc | −0.84 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | −0.98 |
| 127 | Zoe | −0.84 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | −0.93 |
| 128 | Quinn | −0.84 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | −0.99 |
| 129 | Sivir | −0.84 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.97 |
| 130 | Sona | −0.84 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | −0.93 |
| 131 | Caitlyn | −0.84 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | −1.00 |
| 132 | Diana | −0.84 | −1.00 | −1.00 | −1.00 | −0.09 | – | −0.85 |
| 133 | Seraphine | −0.84 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | −0.94 |
| 134 | Kai'Sa | −0.84 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.98 |
| 135 | Veigar | −0.84 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.95 |
| 136 | Nilah | −0.84 | −1.00 | −1.00 | −1.00 | −0.13 | −1.00 | −0.45 |
| 137 | Nunu & Willump | −0.84 | −1.00 | −1.00 | −1.00 | −0.14 | – | −0.74 |
| 138 | Rumble | −0.84 | −1.00 | −1.00 | −1.00 | −0.16 | – | −0.68 |
| 139 | Yuumi | −0.84 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.95 |
| 140 | Renekton | −0.84 | −1.00 | −1.00 | −1.00 | −0.14 | – | −0.76 |
| 141 | Bard | −0.84 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.97 |
| 142 | Zed | −0.84 | −1.00 | −1.00 | −1.00 | −0.26 | – | −0.41 |
| 143 | Kled | −0.84 | −1.00 | −1.00 | −1.00 | −0.15 | – | −0.74 |
| 144 | Nami | −0.84 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −1.00 |
| 145 | LeBlanc | −0.85 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | −0.97 |
| 146 | Brand | −0.85 | −1.00 | −1.00 | −1.00 | +0.00 | −1.00 | −0.95 |
| 147 | Garen | −0.85 | −1.00 | −1.00 | −1.00 | −0.12 | – | −0.92 |
| 148 | Blitzcrank | −0.85 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | −0.85 |
| 149 | Warwick | −0.85 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | −0.76 |
| 150 | Nidalee | −0.85 | −1.00 | −1.00 | −1.00 | −0.00 | −1.00 | −1.00 |
| 151 | Soraka | −0.85 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | −0.98 |
| 152 | Samira | −0.85 | −1.00 | −1.00 | −1.00 | −0.02 | −1.00 | −0.96 |
| 153 | Rell | −0.85 | −1.00 | −1.00 | −1.00 | −0.05 | −1.00 | −0.87 |
| 154 | Viego | −0.85 | −1.00 | −1.00 | −1.00 | −0.16 | – | −0.86 |
| 155 | Leona | −0.85 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | −0.85 |
| 156 | Shaco | −0.86 | −1.00 | −1.00 | −1.00 | −0.17 | – | −0.89 |
| 157 | Bel'Veth | −0.86 | −1.00 | −1.00 | −1.00 | −0.16 | – | −0.93 |
| 158 | Galio | −0.86 | −1.00 | −1.00 | −1.00 | −0.18 | – | −0.92 |
| 159 | Pyke | −0.86 | −1.00 | −1.00 | −1.00 | −0.09 | −1.00 | −0.91 |
| 160 | Xin Zhao | −0.86 | −1.00 | −1.00 | −1.00 | −0.22 | – | −0.84 |
| 161 | Locke | −0.86 | −1.00 | −1.00 | −1.00 | −0.22 | – | −0.91 |
| 162 | Irelia | −0.86 | −1.00 | −1.00 | −1.00 | −0.20 | −1.00 | −0.70 |
| 163 | Braum | −0.87 | −1.00 | −1.00 | −1.00 | −0.13 | −1.00 | −0.94 |
| 164 | Vi | −0.87 | −1.00 | −1.00 | −1.00 | −0.27 | – | −0.78 |
| 165 | Lee Sin | −0.87 | −1.00 | −1.00 | −1.00 | −0.23 | – | −0.91 |
| 166 | Katarina | −0.87 | −1.00 | −1.00 | −1.00 | −0.21 | −1.00 | −0.80 |
| 167 | Ekko | −0.88 | −1.00 | −1.00 | −1.00 | −0.26 | – | −0.98 |
| 168 | Olaf | −0.88 | −1.00 | −1.00 | −1.00 | −0.31 | – | −0.90 |
| 169 | Talon | −0.88 | −1.00 | −1.00 | −1.00 | −0.26 | −1.00 | −0.85 |
| 170 | Zac | −0.88 | −1.00 | −1.00 | −1.00 | −0.40 | – | −0.69 |
| 171 | Briar | −0.89 | −1.00 | −1.00 | −1.00 | −0.38 | – | −0.82 |
| 172 | Qiyana | −0.89 | −1.00 | −1.00 | −1.00 | −0.31 | −1.00 | −0.88 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Nasus's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Nasus's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Nasus` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Teemo (net +0.93)

- **0.68** range: Teemo's basic attacks reach 375 units farther than Nasus's (500 vs 125 attack range). Nasus has no dash or blink to close the gap. (Teemo basic attacks → Nasus basic attacks)
- **0.43** blind: Blinding Dart's blind makes Nasus's basic attacks miss for 3 s. Blind for 3 s on a 7 s cooldown. (Teemo Q Blinding Dart → Nasus basic attacks)
- **0.36** blind: Blinding Dart's blind makes Nasus's Siphoning Strike, an empowered attack, miss. Blind for 3 s. (Teemo Q Blinding Dart → Nasus Q Siphoning Strike)
- Watch out: Wither cuts Teemo's attack speed by 75% for 5 s.

#### 2. Yuumi (net +0.83)

- **0.64** range: Yuumi's basic attacks reach 300 units farther than Nasus's (425 vs 125 attack range). Nasus has no dash or blink to close the gap. (Yuumi basic attacks → Nasus basic attacks)
- **0.45** untargetable: You and Me! makes Yuumi untargetable, dodging Nasus's Wither. Untargetable for ?; Wither takes 0.25 s to land, enough to react. Does not destroy inbound projectiles, special cased to be targetable to turrets. (Yuumi W You and Me! → Nasus W Wither)
- **0.33** untargetable: You and Me! makes Yuumi untargetable, dodging Nasus's Siphoning Strike. Untargetable for ?; Siphoning Strike lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. Does not destroy inbound projectiles, special cased to be targetable to turrets. (Yuumi W You and Me! → Nasus Q Siphoning Strike)
- Watch out: Wither cuts Yuumi's attack speed by 75% for 5 s.

#### 3. Sivir (net +0.79)

- **0.94** range: Sivir's basic attacks reach 375 units farther than Nasus's (500 vs 125 attack range). Nasus has no dash or blink to close the gap. (Sivir basic attacks → Nasus basic attacks)
- **0.35** spell shield: Spell Shield's spell shield blocks Nasus's Wither. Spell shield for 1.5 s, long enough to use ahead of Wither. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Nasus W Wither)
- Watch out: Wither cuts Sivir's attack speed by 75% for 5 s.

#### 4. Xayah (net +0.72)

- **0.77** range: Xayah's basic attacks reach 400 units farther than Nasus's (525 vs 125 attack range). Nasus has no dash or blink to close the gap. (Xayah basic attacks → Nasus basic attacks)
- **0.23** untargetable: Featherstorm makes Xayah untargetable, dodging Nasus's Siphoning Strike. Untargetable for 1.5 s, long enough to use ahead of Siphoning Strike. (Xayah R Featherstorm → Nasus Q Siphoning Strike)
- **0.21** untargetable: Featherstorm makes Xayah untargetable, dodging Nasus's Wither. Untargetable for 1.5 s, long enough to use ahead of Wither. (Xayah R Featherstorm → Nasus W Wither)
- Watch out: Wither cuts Xayah's attack speed by 75% for 5 s.

#### 5. Bard (net +0.67)

- **0.72** range: Bard's basic attacks reach 375 units farther than Nasus's (500 vs 125 attack range). Nasus has no dash or blink to close the gap. (Bard basic attacks → Nasus basic attacks)
- **0.23** untargetable: Tempered Fate makes Bard untargetable, dodging Nasus's Siphoning Strike. Untargetable for 2.5 s, long enough to use ahead of Siphoning Strike. (Bard R Tempered Fate → Nasus Q Siphoning Strike)
- **0.22** untargetable: Tempered Fate makes Bard untargetable, dodging Nasus's Wither. Untargetable for 2.5 s, long enough to use ahead of Wither. (Bard R Tempered Fate → Nasus W Wither)
- Watch out: Wither cuts Bard's attack speed by 75% for 5 s.

#### 6. Lulu (net +0.66)

- **0.72** range: Lulu's basic attacks reach 425 units farther than Nasus's (550 vs 125 attack range). Nasus has no dash or blink to close the gap. (Lulu basic attacks → Nasus basic attacks)
- **0.30** disarm: Whimsy disarms Nasus for 2 s: no basic attacks. Disarm for 2 s on a 18 s cooldown. (Lulu W Whimsy → Nasus basic attacks)
- Watch out: Wither cuts Lulu's attack speed by 75% for 5 s.

#### 7. Vladimir (net +0.66)

- **0.37** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Nasus's Wither. Untargetable for 2 s, long enough to use ahead of Wither. (Vladimir W Sanguine Pool → Nasus W Wither)
- **0.36** range: Vladimir's basic attacks reach 325 units farther than Nasus's (450 vs 125 attack range). Nasus has no dash or blink to close the gap. (Vladimir basic attacks → Nasus basic attacks)
- **0.29** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Nasus's Siphoning Strike. Untargetable for 2 s, long enough to use ahead of Siphoning Strike. (Vladimir W Sanguine Pool → Nasus Q Siphoning Strike)
- Watch out: Wither cuts Vladimir's attack speed by 75% for 5 s.

#### 8. Kayle (net +0.59)

- **0.72** range: Kayle's basic attacks reach 500 units farther than Nasus's (625 vs 125 attack range). Nasus has no dash or blink to close the gap. (Kayle basic attacks → Nasus basic attacks)
- **0.23** invulnerable: Divine Judgment makes Kayle invulnerable to Nasus's Siphoning Strike. Invulnerable for 2.5 s, long enough to use ahead of Siphoning Strike. (Kayle R Divine Judgment → Nasus Q Siphoning Strike)
- Watch out: Wither cuts Kayle's attack speed by 75% for 5 s.

#### 9. Aurora (net +0.57)

- **0.58** range: Aurora's basic attacks reach 425 units farther than Nasus's (550 vs 125 attack range). Nasus has no dash or blink to close the gap. (Aurora basic attacks → Nasus basic attacks)
- **0.21** untargetable: Between Worlds makes Aurora untargetable, dodging Nasus's Wither. Untargetable for 0.4 s; Wither takes 0.25 s to land, enough to react. Does not destroy inbound projectiles. (Aurora R Between Worlds → Nasus W Wither)
- **0.14** untargetable: Between Worlds makes Aurora untargetable, dodging Nasus's Siphoning Strike. Untargetable for 0.4 s; Siphoning Strike lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. Does not destroy inbound projectiles. (Aurora R Between Worlds → Nasus Q Siphoning Strike)
- Watch out: Wither cuts Aurora's attack speed by 75% for 5 s.

#### 10. Lissandra (net +0.56)

- **0.44** range: Lissandra's basic attacks reach 425 units farther than Nasus's (550 vs 125 attack range). Nasus has no dash or blink to close the gap. (Lissandra basic attacks → Nasus basic attacks)
- **0.23** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Nasus's Siphoning Strike. Untargetable for 2.5 s, long enough to use ahead of Siphoning Strike. (Lissandra R Frozen Tomb → Nasus Q Siphoning Strike)
- **0.22** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Nasus's Wither. Untargetable for 2.5 s, long enough to use ahead of Wither. (Lissandra R Frozen Tomb → Nasus W Wither)
- Watch out: Wither cuts Lissandra's attack speed by 75% for 5 s.

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Teemo | +0.93 | 1.29 | 0.36 | range (attacks), blind (Blinding Dart) |
| 2 | Yuumi | +0.83 | 1.26 | 0.43 | range (attacks) |
| 3 | Sivir | +0.79 | 1.29 | 0.50 | range (attacks) |
| 4 | Xayah | +0.72 | 1.11 | 0.39 | range (attacks) |
| 5 | Bard | +0.67 | 1.06 | 0.39 | range (attacks) |
| 6 | Lulu | +0.66 | 1.02 | 0.36 | range (attacks) |
| 7 | Vladimir | +0.66 | 0.88 | 0.22 |  |
| 8 | Kayle | +0.59 | 0.95 | 0.36 | range (attacks) |
| 9 | Aurora | +0.57 | 0.86 | 0.29 | range (attacks) |
| 10 | Lissandra | +0.56 | 0.78 | 0.22 |  |
| 11 | Kindred | +0.44 | 0.94 | 0.50 | range (attacks) |
| 12 | Milio | +0.44 | 0.83 | 0.39 | range (attacks) |
| 13 | Zeri | +0.43 | 0.88 | 0.45 | range (attacks) |
| 14 | Twisted Fate | +0.43 | 0.86 | 0.43 | range (attacks) |
| 15 | Twitch | +0.43 | 0.86 | 0.43 | range (attacks) |
| 16 | Vayne | +0.43 | 0.86 | 0.43 | range (attacks) |
| 17 | Aphelios | +0.43 | 0.82 | 0.39 | range (attacks) |
| 18 | Sona | +0.41 | 0.83 | 0.42 | range (attacks) |
| 19 | Kai'Sa | +0.38 | 0.77 | 0.39 | range (attacks) |
| 20 | Quinn | +0.38 | 0.77 | 0.39 | range (attacks) |
| 21 | Renata Glasc | +0.38 | 0.77 | 0.39 | range (attacks) |
| 22 | Varus | +0.38 | 0.65 | 0.27 | range (attacks) |
| 23 | Ashe | +0.36 | 0.72 | 0.36 | range (attacks) |
| 24 | Caitlyn | +0.36 | 0.72 | 0.36 | range (attacks) |
| 25 | Draven | +0.36 | 0.72 | 0.36 | range (attacks) |
| 26 | Janna | +0.36 | 0.72 | 0.36 | range (attacks) |
| 27 | Tristana | +0.36 | 0.72 | 0.36 | range (attacks) |
| 28 | Yunara | +0.36 | 0.72 | 0.36 | range (attacks) |
| 29 | Kalista | +0.36 | 0.69 | 0.33 | range (attacks) |
| 30 | Lucian | +0.33 | 0.72 | 0.39 | range (attacks) |
| 31 | Akshan | +0.32 | 0.68 | 0.36 | range (attacks) |
| 32 | Gnar | +0.32 | 0.66 | 0.34 | range (attacks) |
| 33 | Corki | +0.32 | 0.65 | 0.33 | range (attacks) |
| 34 | Elise | +0.32 | 0.65 | 0.33 | range (attacks) |
| 35 | Ezreal | +0.32 | 0.65 | 0.33 | range (attacks) |
| 36 | Miss Fortune | +0.32 | 0.65 | 0.33 | range (attacks) |
| 37 | Senna | +0.32 | 0.65 | 0.33 | range (attacks) |
| 38 | Smolder | +0.32 | 0.65 | 0.33 | range (attacks) |
| 39 | Viktor | +0.32 | 0.65 | 0.33 | range (attacks) |
| 40 | Zilean | +0.32 | 0.65 | 0.33 | range (attacks) |
| 41 | Zoe | +0.32 | 0.65 | 0.33 | range (attacks) |
| 42 | Nidalee | +0.30 | 0.60 | 0.30 | range (attacks) |
| 43 | Jinx | +0.29 | 0.58 | 0.29 | range (attacks) |
| 44 | Kennen | +0.29 | 0.58 | 0.29 | range (attacks) |
| 45 | Lux | +0.29 | 0.58 | 0.29 | range (attacks) |
| 46 | Seraphine | +0.29 | 0.58 | 0.29 | range (attacks) |
| 47 | Fizz | +0.29 | 0.56 | 0.27 |  |
| 48 | Jayce | +0.28 | 0.61 | 0.33 | range (attacks) |
| 49 | Samira | +0.28 | 0.61 | 0.33 | range (attacks) |
| 50 | Maokai | +0.28 | 0.55 | 0.27 |  |
| 51 | Azir | +0.26 | 0.53 | 0.27 | range (attacks) |
| 52 | Jhin | +0.26 | 0.53 | 0.27 | range (attacks) |
| 53 | Mel | +0.26 | 0.53 | 0.27 | range (attacks) |
| 54 | Orianna | +0.26 | 0.53 | 0.27 | range (attacks) |
| 55 | Soraka | +0.26 | 0.53 | 0.27 | range (attacks) |
| 56 | Taliyah | +0.26 | 0.53 | 0.27 | range (attacks) |
| 57 | Vel'Koz | +0.26 | 0.53 | 0.27 | range (attacks) |
| 58 | Vex | +0.26 | 0.53 | 0.27 | range (attacks) |
| 59 | Xerath | +0.26 | 0.53 | 0.27 | range (attacks) |
| 60 | Ziggs | +0.26 | 0.53 | 0.27 | range (attacks) |
| 61 | Kog'Maw | +0.25 | 0.54 | 0.29 | range (attacks) |
| 62 | Malzahar | +0.25 | 0.47 | 0.22 |  |
| 63 | Heimerdinger | +0.25 | 0.45 | 0.20 |  |
| 64 | Anivia | +0.24 | 0.48 | 0.24 |  |
| 65 | Morgana | +0.24 | 0.48 | 0.24 |  |
| 66 | Ryze | +0.24 | 0.48 | 0.24 |  |
| 67 | Veigar | +0.24 | 0.48 | 0.24 |  |
| 68 | Zyra | +0.24 | 0.48 | 0.24 |  |
| 69 | Hwei | +0.23 | 0.46 | 0.23 |  |
| 70 | Ahri | +0.22 | 0.44 | 0.22 |  |
| 71 | Annie | +0.22 | 0.44 | 0.22 |  |
| 72 | Aurelion Sol | +0.22 | 0.44 | 0.22 |  |
| 73 | Brand | +0.22 | 0.44 | 0.22 |  |
| 74 | Cassiopeia | +0.22 | 0.44 | 0.22 |  |
| 75 | Karma | +0.22 | 0.44 | 0.22 |  |
| 76 | LeBlanc | +0.22 | 0.44 | 0.22 |  |
| 77 | Nami | +0.22 | 0.44 | 0.22 |  |
| 78 | Neeko | +0.22 | 0.44 | 0.22 |  |
| 79 | Syndra | +0.22 | 0.44 | 0.22 |  |
| 80 | Swain | +0.21 | 0.42 | 0.21 |  |
| 81 | Nilah | +0.19 | 0.69 | 0.50 |  |
| 82 | Jax | +0.19 | 0.52 | 0.33 |  |
| 83 | Fiddlesticks | +0.17 | 0.39 | 0.22 |  |
| 84 | Graves | +0.16 | 0.49 | 0.33 |  |
| 85 | Ivern | +0.16 | 0.38 | 0.22 |  |
| 86 | Fiora | +0.15 | 0.48 | 0.33 |  |
| 87 | Karthus | +0.15 | 0.39 | 0.24 |  |
| 88 | Thresh | +0.15 | 0.39 | 0.24 |  |
| 89 | Master Yi | +0.12 | 0.51 | 0.39 |  |
| 90 | Shen | +0.12 | 0.51 | 0.39 |  |
| 91 | Gwen | +0.08 | 0.44 | 0.36 |  |
| 92 | Kayn | +0.05 | 0.29 | 0.24 |  |
| 93 | Nocturne | +0.04 | 0.43 | 0.39 |  |
| 94 | Rek'Sai | +0.04 | 0.34 | 0.30 |  |
| 95 | Rammus | +0.03 | 0.32 | 0.29 |  |
| 96 | Urgot | +0.03 | 0.30 | 0.27 |  |
| 97 | Evelynn | +0.02 | 0.29 | 0.27 |  |
| 98 | Lillia | 0.00 | 0.22 | 0.22 |  |
| 99 | Zed | -0.01 | 0.28 | 0.29 |  |
| 100 | Shaco | -0.04 | 0.29 | 0.33 |  |
| 101 | Rakan | -0.04 | 0.25 | 0.29 |  |
| 102 | Pantheon | -0.05 | 0.28 | 0.33 |  |
| 103 | Malphite | -0.08 | 0.21 | 0.29 |  |
| 104 | Singed | -0.09 | 0.18 | 0.27 |  |
| 105 | Kled | -0.11 | 0.31 | 0.42 |  |
| 106 | Camille | -0.11 | 0.28 | 0.39 |  |
| 107 | Nunu & Willump | -0.14 | 0.13 | 0.27 |  |
| 108 | Irelia | -0.17 | 0.10 | 0.27 |  |
| 109 | Katarina | -0.21 | 0.12 | 0.33 |  |
| 110 | Gangplank | -0.21 | 0.08 | 0.29 |  |
| 111 | Sion | -0.21 | 0.06 | 0.27 |  |
| 112 | Xin Zhao | -0.22 | 0.23 | 0.45 |  |
| 113 | Kha'Zix | -0.24 | 0.00 | 0.24 |  |
| 114 | Mordekaiser | -0.25 | 0.08 | 0.33 |  |
| 115 | Ambessa | -0.25 | 0.00 | 0.25 |  |
| 116 | Skarner | -0.27 | 0.06 | 0.33 |  |
| 117 | Amumu | -0.27 | 0.00 | 0.27 |  |
| 118 | Diana | -0.27 | 0.00 | 0.27 |  |
| 119 | Galio | -0.27 | 0.00 | 0.27 |  |
| 120 | Lee Sin | -0.27 | 0.00 | 0.27 |  |
| 121 | Ornn | -0.27 | 0.00 | 0.27 |  |
| 122 | Poppy | -0.27 | 0.00 | 0.27 |  |
| 123 | Yone | -0.27 | 0.00 | 0.27 |  |
| 124 | Zaahen | -0.28 | 0.05 | 0.33 |  |
| 125 | Alistar | -0.29 | 0.04 | 0.33 |  |
| 126 | Akali | -0.29 | 0.00 | 0.29 |  |
| 127 | Cho'Gath | -0.29 | 0.00 | 0.29 |  |
| 128 | Gragas | -0.29 | 0.00 | 0.29 |  |
| 129 | Illaoi | -0.29 | 0.00 | 0.29 |  |
| 130 | Kassadin | -0.29 | 0.00 | 0.29 |  |
| 131 | Leona | -0.29 | 0.00 | 0.29 |  |
| 132 | Naafiri | -0.29 | 0.00 | 0.29 |  |
| 133 | Pyke | -0.29 | 0.00 | 0.29 |  |
| 134 | Rumble | -0.29 | 0.00 | 0.29 |  |
| 135 | Shyvana | -0.29 | 0.00 | 0.29 |  |
| 136 | Sylas | -0.29 | 0.00 | 0.29 |  |
| 137 | Tahm Kench | -0.29 | 0.00 | 0.29 |  |
| 138 | Yasuo | -0.29 | 0.00 | 0.29 |  |
| 139 | Zac | -0.29 | 0.00 | 0.29 |  |
| 140 | Rengar | -0.30 | 0.09 | 0.39 |  |
| 141 | Warwick | -0.30 | 0.06 | 0.36 |  |
| 142 | Qiyana | -0.30 | 0.00 | 0.30 |  |
| 143 | Viego | -0.31 | 0.19 | 0.50 |  |
| 144 | Garen | -0.31 | 0.12 | 0.43 |  |
| 145 | Udyr | -0.31 | 0.11 | 0.42 |  |
| 146 | Braum | -0.33 | 0.00 | 0.33 |  |
| 147 | Dr. Mundo | -0.33 | 0.00 | 0.33 |  |
| 148 | Ekko | -0.33 | 0.00 | 0.33 |  |
| 149 | Hecarim | -0.33 | 0.00 | 0.33 |  |
| 150 | Nautilus | -0.33 | 0.00 | 0.33 |  |
| 151 | Renekton | -0.33 | 0.00 | 0.33 |  |
| 152 | Sejuani | -0.33 | 0.00 | 0.33 |  |
| 153 | Sett | -0.33 | 0.00 | 0.33 |  |
| 154 | Volibear | -0.33 | 0.00 | 0.33 |  |
| 155 | Olaf | -0.34 | 0.05 | 0.39 |  |
| 156 | Rell | -0.35 | 0.00 | 0.35 |  |
| 157 | Blitzcrank | -0.36 | 0.00 | 0.36 |  |
| 158 | Darius | -0.36 | 0.00 | 0.36 |  |
| 159 | Jarvan IV | -0.36 | 0.00 | 0.36 |  |
| 160 | Talon | -0.36 | 0.00 | 0.36 |  |
| 161 | Vi | -0.36 | 0.00 | 0.36 |  |
| 162 | Aatrox | -0.39 | 0.00 | 0.39 |  |
| 163 | Bel'Veth | -0.39 | 0.00 | 0.39 |  |
| 164 | Locke | -0.39 | 0.00 | 0.39 |  |
| 165 | Riven | -0.39 | 0.00 | 0.39 |  |
| 166 | Taric | -0.39 | 0.00 | 0.39 |  |
| 167 | Yorick | -0.39 | 0.00 | 0.39 |  |
| 168 | Briar | -0.40 | 0.00 | 0.40 |  |
| 169 | Trundle | -0.42 | 0.00 | 0.42 |  |
| 170 | K'Sante | -0.43 | 0.00 | 0.43 |  |
| 171 | Tryndamere | -0.43 | 0.00 | 0.43 |  |
| 172 | Wukong | -0.50 | 0.00 | 0.50 |  |

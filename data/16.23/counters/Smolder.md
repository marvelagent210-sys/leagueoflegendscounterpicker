# Counters to Smolder (patch 26.23)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Smolder: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Smolder wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Smolder --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Yorick | +0.85 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | +0.99 |
| 2 | K'Sante | +0.84 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.84 |
| 3 | Vayne | +0.84 | +1.00 | +1.00 | +1.00 | +0.03 | – | +0.95 |
| 4 | Jax | +0.84 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | +0.69 |
| 5 | Malphite | +0.84 | +1.00 | +1.00 | +1.00 | −0.00 | +1.00 | +0.72 |
| 6 | Poppy | +0.83 | +1.00 | +1.00 | +1.00 | +0.10 | +1.00 | +0.40 |
| 7 | Nilah | +0.83 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | +0.64 |
| 8 | Kayle | +0.83 | +1.00 | +1.00 | +1.00 | +0.23 | – | +0.25 |
| 9 | Nasus | +0.83 | +1.00 | +1.00 | +1.00 | −0.10 | +1.00 | +0.87 |
| 10 | Kindred | +0.83 | +1.00 | +1.00 | +1.00 | +0.18 | – | +0.32 |
| 11 | Fiora | +0.82 | +1.00 | +1.00 | +1.00 | −0.13 | +1.00 | +0.88 |
| 12 | Tryndamere | +0.82 | +1.00 | +1.00 | +1.00 | −0.15 | +1.00 | +0.92 |
| 13 | Master Yi | +0.82 | +1.00 | +1.00 | +1.00 | −0.19 | +1.00 | +1.00 |
| 14 | Dr. Mundo | +0.82 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | +0.59 |
| 15 | Gangplank | +0.82 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | +0.68 |
| 16 | Shyvana | +0.82 | +1.00 | +1.00 | +1.00 | −0.11 | +1.00 | +0.72 |
| 17 | Annie | +0.81 | +1.00 | +1.00 | +1.00 | +0.15 | – | +0.16 |
| 18 | Udyr | +0.81 | +1.00 | +1.00 | +1.00 | −0.27 | +1.00 | +1.00 |
| 19 | Riven | +0.81 | +1.00 | +1.00 | +1.00 | −0.19 | +1.00 | +0.74 |
| 20 | Camille | +0.81 | +1.00 | +1.00 | +1.00 | −0.21 | +1.00 | +0.77 |
| 21 | Nocturne | +0.81 | +1.00 | +1.00 | +1.00 | −0.20 | +1.00 | +0.74 |
| 22 | Senna | +0.81 | +1.00 | +1.00 | +1.00 | +0.18 | – | −0.01 |
| 23 | Ashe | +0.80 | +1.00 | +1.00 | +1.00 | −0.02 | – | +0.53 |
| 24 | Zaahen | +0.80 | +1.00 | +1.00 | +1.00 | −0.18 | +1.00 | +0.59 |
| 25 | Trundle | +0.80 | +1.00 | +1.00 | +1.00 | −0.27 | +1.00 | +0.82 |
| 26 | Heimerdinger | +0.80 | +1.00 | +1.00 | +1.00 | +0.13 | – | −0.07 |
| 27 | Warwick | +0.80 | +1.00 | +1.00 | +1.00 | −0.19 | +1.00 | +0.49 |
| 28 | Yunara | +0.80 | +1.00 | +1.00 | +1.00 | +0.09 | – | +0.05 |
| 29 | Cassiopeia | +0.79 | +1.00 | +1.00 | +1.00 | +0.09 | – | −0.05 |
| 30 | Samira | +0.79 | +1.00 | +1.00 | +1.00 | +0.02 | – | +0.10 |
| 31 | Aphelios | +0.78 | +1.00 | +1.00 | +1.00 | +0.16 | – | −0.37 |
| 32 | Kog'Maw | +0.78 | +1.00 | +1.00 | +1.00 | −0.07 | – | +0.26 |
| 33 | Teemo | +0.78 | +1.00 | +1.00 | +1.00 | −0.07 | – | +0.16 |
| 34 | Bel'Veth | +0.78 | +1.00 | +1.00 | +1.00 | −0.14 | +1.00 | −0.08 |
| 35 | Kalista | +0.77 | +1.00 | +1.00 | +1.00 | −0.18 | – | +0.43 |
| 36 | Draven | +0.77 | +1.00 | +1.00 | +1.00 | −0.01 | – | −0.09 |
| 37 | Viego | +0.77 | +1.00 | +1.00 | +1.00 | −0.18 | +0.72 | +0.46 |
| 38 | Orianna | +0.76 | +1.00 | +1.00 | +1.00 | −0.12 | – | +0.03 |
| 39 | Lulu | +0.76 | +0.97 | +1.00 | +1.00 | −0.03 | – | −0.10 |
| 40 | Gwen | +0.75 | +1.00 | +1.00 | +1.00 | −0.46 | +0.77 | +0.84 |
| 41 | Twisted Fate | +0.75 | +1.00 | +1.00 | +1.00 | −0.11 | – | −0.18 |
| 42 | Milio | +0.74 | +1.00 | +1.00 | +0.88 | +0.03 | – | −0.21 |
| 43 | Xin Zhao | +0.73 | +0.84 | +1.00 | +1.00 | +0.03 | +0.55 | +0.16 |
| 44 | Aatrox | +0.72 | +1.00 | +1.00 | +1.00 | −0.35 | +1.00 | −0.47 |
| 45 | Mordekaiser | +0.71 | +0.97 | +0.74 | +0.89 | −0.12 | +0.99 | +0.59 |
| 46 | Quinn | +0.71 | +0.88 | +0.88 | +1.00 | −0.03 | – | +0.19 |
| 47 | Yasuo | +0.69 | +0.81 | +0.95 | +0.51 | +0.11 | +0.80 | +0.92 |
| 48 | Wukong | +0.68 | +1.00 | +1.00 | +1.00 | −0.42 | +0.00 | +0.94 |
| 49 | Zac | +0.66 | +0.76 | +0.76 | +0.92 | +0.10 | +0.92 | −0.18 |
| 50 | Tristana | +0.63 | +1.00 | +1.00 | +0.00 | +0.08 | +1.00 | +0.41 |
| 51 | Sett | +0.59 | +1.00 | +1.00 | +1.00 | −0.19 | −1.00 | +0.40 |
| 52 | Volibear | +0.57 | +1.00 | +0.86 | +1.00 | −0.35 | −0.78 | +0.73 |
| 53 | Darius | +0.57 | +1.00 | +1.00 | +1.00 | −0.28 | −1.00 | +0.18 |
| 54 | Corki | +0.56 | +0.22 | +1.00 | +0.93 | +0.07 | – | +0.07 |
| 55 | Jhin | +0.50 | +0.50 | +0.50 | +1.00 | +0.04 | – | −0.18 |
| 56 | Zed | +0.43 | +1.00 | −0.50 | +1.00 | −0.28 | +1.00 | +0.91 |
| 57 | Renekton | +0.40 | +1.00 | +1.00 | +0.00 | −0.12 | −1.00 | +0.26 |
| 58 | Gnar | +0.38 | +1.00 | +0.09 | +1.00 | −0.16 | −1.00 | +0.54 |
| 59 | Sion | +0.37 | +0.07 | +1.00 | +0.43 | −0.07 | +0.00 | +0.58 |
| 60 | Pantheon | +0.37 | +0.00 | +1.00 | +1.00 | +0.05 | −1.00 | +0.30 |
| 61 | Miss Fortune | +0.34 | +1.00 | +1.00 | −1.00 | +0.03 | – | +0.05 |
| 62 | Varus | +0.33 | +0.96 | +0.96 | −1.00 | +0.09 | – | +0.11 |
| 63 | Irelia | +0.33 | +1.00 | +0.06 | +0.66 | +0.12 | −1.00 | +0.29 |
| 64 | Jinx | +0.32 | +1.00 | +1.00 | −1.00 | +0.01 | – | −0.32 |
| 65 | Braum | +0.32 | +0.31 | +0.43 | +0.95 | −0.14 | −0.57 | +0.32 |
| 66 | Rengar | +0.27 | +1.00 | +1.00 | −1.00 | +0.34 | −1.00 | +0.37 |
| 67 | Neeko | +0.24 | +0.00 | +1.00 | +0.00 | −0.11 | – | −0.27 |
| 68 | Xayah | +0.22 | +0.00 | +0.00 | +1.00 | −0.14 | – | +0.37 |
| 69 | Urgot | +0.20 | +0.97 | +0.97 | −1.00 | +0.05 | −1.00 | +0.13 |
| 70 | Kai'Sa | +0.15 | +0.00 | +0.00 | +1.00 | −0.27 | – | −0.45 |
| 71 | Diana | +0.12 | +1.00 | −1.00 | +1.00 | +0.07 | −1.00 | +0.17 |
| 72 | Taric | +0.11 | +1.00 | −1.00 | +1.00 | −0.00 | −1.00 | +0.20 |
| 73 | Anivia | +0.09 | −0.24 | −0.20 | +1.00 | −0.13 | – | +0.25 |
| 74 | Azir | +0.03 | +0.00 | +1.00 | −1.00 | −0.14 | – | +0.02 |
| 75 | Elise | +0.03 | +1.00 | −0.04 | −1.00 | −0.00 | – | −0.22 |
| 76 | Caitlyn | +0.01 | −0.35 | +1.00 | −1.00 | −0.00 | +0.65 | −0.42 |
| 77 | Twitch | −0.02 | +0.00 | +0.00 | +0.00 | −0.03 | – | −0.24 |
| 78 | Kassadin | −0.04 | +0.00 | +1.00 | −1.00 | −0.13 | −1.00 | +0.55 |
| 79 | Graves | −0.06 | +0.00 | +1.00 | −1.00 | +0.03 | −1.00 | −0.31 |
| 80 | Yone | −0.07 | −0.82 | +0.17 | +1.00 | −0.18 | −0.90 | +0.14 |
| 81 | Kennen | −0.09 | −1.00 | −0.12 | +0.84 | +0.03 | – | +0.54 |
| 82 | Garen | −0.09 | −1.00 | +1.00 | −1.00 | −0.09 | +1.00 | +0.45 |
| 83 | Alistar | −0.12 | −1.00 | +1.00 | −1.00 | −0.16 | +1.00 | +0.07 |
| 84 | Swain | −0.14 | −0.78 | +1.00 | −0.84 | −0.06 | – | −0.10 |
| 85 | Ambessa | −0.16 | −1.00 | −1.00 | +1.00 | −0.05 | +1.00 | +0.88 |
| 86 | Zeri | −0.20 | −1.00 | +1.00 | −1.00 | −0.06 | – | +0.55 |
| 87 | Zilean | −0.22 | −1.00 | +1.00 | −1.00 | −0.03 | – | +0.06 |
| 88 | Illaoi | −0.22 | −0.21 | −1.00 | +0.00 | −0.15 | +1.00 | +0.01 |
| 89 | Jayce | −0.23 | +0.00 | −1.00 | +0.46 | −0.07 | −1.00 | +0.78 |
| 90 | Tahm Kench | −0.30 | −0.12 | −0.12 | −1.00 | +0.04 | −0.56 | +0.13 |
| 91 | Cho'Gath | −0.32 | −0.88 | −0.88 | +0.94 | −0.13 | −0.43 | −0.21 |
| 92 | Vi | −0.33 | −1.00 | +1.00 | −1.00 | −0.18 | −1.00 | −0.06 |
| 93 | Fizz | −0.39 | −1.00 | −1.00 | +0.00 | −0.08 | +1.00 | +0.37 |
| 94 | Lee Sin | −0.42 | −1.00 | −1.00 | +0.00 | −0.28 | +1.00 | +0.45 |
| 95 | Rek'Sai | −0.44 | −1.00 | −1.00 | +1.00 | −0.41 | −1.00 | +0.36 |
| 96 | Briar | −0.46 | −1.00 | −1.00 | +0.59 | +0.01 | −1.00 | +0.47 |
| 97 | Olaf | −0.47 | −1.00 | −1.00 | +0.85 | −0.33 | −1.00 | +0.15 |
| 98 | Rakan | −0.50 | −1.00 | −1.00 | +0.50 | −0.17 | −1.00 | +0.49 |
| 99 | Ivern | −0.53 | −0.03 | −1.00 | −1.00 | −0.10 | – | −0.02 |
| 100 | Hwei | −0.55 | −1.00 | −1.00 | +0.15 | −0.10 | – | −0.26 |
| 101 | Brand | −0.55 | −0.30 | −0.82 | −1.00 | −0.06 | – | −0.17 |
| 102 | Sona | −0.61 | −0.42 | −1.00 | −1.00 | −0.07 | – | +0.33 |
| 103 | Jarvan IV | −0.66 | −1.00 | −1.00 | −1.00 | +0.04 | +0.00 | +0.71 |
| 104 | Kayn | −0.71 | −1.00 | −1.00 | −1.00 | −0.19 | +0.09 | +0.14 |
| 105 | Rammus | −0.72 | −1.00 | −1.00 | −1.00 | −0.31 | +0.00 | +0.59 |
| 106 | Rumble | −0.72 | −0.95 | −0.95 | −1.00 | −0.20 | −0.54 | +0.66 |
| 107 | Mel | −0.74 | −1.00 | −1.00 | −1.00 | +0.17 | – | +0.17 |
| 108 | Vel'Koz | −0.74 | −1.00 | −1.00 | −1.00 | +0.19 | – | +0.09 |
| 109 | Ziggs | −0.75 | −1.00 | −1.00 | −1.00 | +0.18 | – | +0.05 |
| 110 | Syndra | −0.76 | −1.00 | −1.00 | −1.00 | +0.08 | – | +0.15 |
| 111 | Aurora | −0.76 | −1.00 | −1.00 | −1.00 | −0.03 | – | +0.36 |
| 112 | Shen | −0.76 | −1.00 | −1.00 | −1.00 | +0.10 | −1.00 | +0.42 |
| 113 | Lux | −0.77 | −1.00 | −1.00 | −1.00 | +0.07 | – | −0.11 |
| 114 | Veigar | −0.78 | −0.94 | −1.00 | −1.00 | −0.03 | – | −0.15 |
| 115 | Ahri | −0.78 | −1.00 | −1.00 | −1.00 | −0.07 | – | +0.25 |
| 116 | Rell | −0.78 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | +0.30 |
| 117 | Aurelion Sol | −0.78 | −1.00 | −1.00 | −1.00 | −0.02 | – | +0.07 |
| 118 | Sylas | −0.78 | −1.00 | −1.00 | −1.00 | +0.13 | −1.00 | +0.04 |
| 119 | Kled | −0.78 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | +0.56 |
| 120 | Taliyah | −0.78 | −1.00 | −1.00 | −1.00 | +0.02 | – | −0.09 |
| 121 | Lucian | −0.78 | −1.00 | −1.00 | −1.00 | −0.17 | – | +0.49 |
| 122 | Lissandra | −0.78 | −1.00 | −1.00 | −1.00 | −0.16 | – | +0.43 |
| 123 | Gragas | −0.78 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | +0.17 |
| 124 | Amumu | −0.78 | −1.00 | −1.00 | −1.00 | −0.02 | −1.00 | +0.40 |
| 125 | Xerath | −0.78 | −1.00 | −1.00 | −1.00 | −0.03 | – | −0.01 |
| 126 | Nunu & Willump | −0.79 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | +0.17 |
| 127 | Naafiri | −0.79 | −1.00 | −1.00 | −1.00 | −0.12 | −1.00 | +0.63 |
| 128 | Janna | −0.79 | −1.00 | −1.00 | −1.00 | +0.01 | – | −0.21 |
| 129 | Hecarim | −0.79 | −1.00 | −1.00 | −1.00 | −0.20 | −1.00 | +0.85 |
| 130 | Akali | −0.79 | −1.00 | −1.00 | −1.00 | −0.08 | −1.00 | +0.48 |
| 131 | Skarner | −0.79 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | −0.02 |
| 132 | Ezreal | −0.79 | −1.00 | −1.00 | −1.00 | −0.04 | – | −0.12 |
| 133 | Malzahar | −0.79 | −1.00 | −1.00 | −1.00 | −0.07 | – | −0.04 |
| 134 | Lillia | −0.79 | −1.00 | −1.00 | −1.00 | −0.11 | −1.00 | +0.49 |
| 135 | Bard | −0.79 | −1.00 | −1.00 | −1.00 | −0.10 | – | +0.01 |
| 136 | Zoe | −0.79 | −1.00 | −1.00 | −1.00 | −0.05 | – | −0.14 |
| 137 | Akshan | −0.79 | −1.00 | −1.00 | −1.00 | −0.06 | – | −0.12 |
| 138 | Karma | −0.80 | −1.00 | −1.00 | −1.00 | −0.11 | – | +0.01 |
| 139 | Sejuani | −0.80 | −1.00 | −1.00 | −1.00 | −0.13 | −1.00 | +0.46 |
| 140 | Zyra | −0.80 | −1.00 | −1.00 | −1.00 | −0.05 | – | −0.19 |
| 141 | Ryze | −0.80 | −1.00 | −1.00 | −1.00 | −0.06 | – | −0.17 |
| 142 | Seraphine | −0.80 | −1.00 | −1.00 | −1.00 | −0.11 | – | −0.04 |
| 143 | Ornn | −0.80 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | +0.08 |
| 144 | Vex | −0.80 | −1.00 | −1.00 | −1.00 | −0.07 | – | −0.16 |
| 145 | LeBlanc | −0.80 | −1.00 | −1.00 | −1.00 | −0.10 | – | −0.10 |
| 146 | Renata Glasc | −0.80 | −1.00 | −1.00 | −1.00 | −0.09 | – | −0.19 |
| 147 | Soraka | −0.80 | −1.00 | −1.00 | −1.00 | +0.05 | – | −0.62 |
| 148 | Nautilus | −0.80 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | +0.05 |
| 149 | Blitzcrank | −0.80 | −1.00 | −1.00 | −1.00 | −0.08 | −1.00 | +0.15 |
| 150 | Kha'Zix | −0.81 | −1.00 | −1.00 | −1.00 | −0.30 | −1.00 | +0.77 |
| 151 | Fiddlesticks | −0.81 | −1.00 | −1.00 | −1.00 | −0.23 | – | +0.18 |
| 152 | Maokai | −0.81 | −1.00 | −1.00 | −1.00 | −0.10 | −1.00 | +0.14 |
| 153 | Leona | −0.81 | −1.00 | −1.00 | −1.00 | −0.12 | −1.00 | +0.20 |
| 154 | Shaco | −0.81 | −1.00 | −1.00 | −1.00 | −0.13 | −1.00 | +0.18 |
| 155 | Sivir | −0.81 | −1.00 | −1.00 | −1.00 | −0.25 | – | +0.12 |
| 156 | Nami | −0.81 | −1.00 | −1.00 | −1.00 | −0.05 | – | −0.50 |
| 157 | Thresh | −0.81 | −1.00 | −1.00 | −1.00 | −0.08 | −1.00 | −0.02 |
| 158 | Qiyana | −0.81 | −1.00 | −1.00 | −1.00 | −0.12 | −1.00 | +0.08 |
| 159 | Vladimir | −0.81 | −1.00 | −1.00 | −1.00 | −0.12 | −1.00 | +0.08 |
| 160 | Evelynn | −0.82 | −1.00 | −1.00 | −1.00 | −0.05 | −1.00 | −0.19 |
| 161 | Galio | −0.82 | −1.00 | −1.00 | −1.00 | −0.18 | −1.00 | +0.17 |
| 162 | Locke | −0.82 | −1.00 | −1.00 | −1.00 | −0.20 | −1.00 | +0.20 |
| 163 | Viktor | −0.82 | −1.00 | −1.00 | −1.00 | −0.13 | – | −0.37 |
| 164 | Karthus | −0.82 | −1.00 | −1.00 | −1.00 | −0.10 | −1.00 | −0.12 |
| 165 | Katarina | −0.82 | −1.00 | −1.00 | −1.00 | −0.19 | −1.00 | +0.13 |
| 166 | Morgana | −0.82 | −1.00 | −1.00 | −1.00 | −0.14 | −1.00 | −0.02 |
| 167 | Nidalee | −0.83 | −1.00 | −1.00 | −1.00 | −0.18 | – | −0.35 |
| 168 | Yuumi | −0.84 | −1.00 | −1.00 | −1.00 | −0.20 | −1.00 | −0.17 |
| 169 | Ekko | −0.84 | −1.00 | −1.00 | −1.00 | −0.33 | −1.00 | +0.19 |
| 170 | Talon | −0.84 | −1.00 | −1.00 | −1.00 | −0.29 | −1.00 | +0.02 |
| 171 | Singed | −0.87 | −1.00 | −1.00 | −1.00 | −0.46 | −1.00 | +0.05 |
| 172 | Pyke | −0.87 | −1.00 | −1.00 | −1.00 | −0.44 | −1.00 | −0.03 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Smolder's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Smolder's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Smolder` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Mel (net +0.80)

- **0.55** projectile block: Rebuttal blocks Smolder's MMOOOMMMM!, a projectile. Rebuttal for ?; MMOOOMMMM! takes 3.25 s to land, enough to react. (Mel W Rebuttal → Smolder R MMOOOMMMM!)
- **0.29** projectile block: Rebuttal blocks Smolder's Achooo!, a projectile. Rebuttal for ?; Achooo! takes 1.1 s to land, enough to react. (Mel W Rebuttal → Smolder W Achooo!)
- **0.27** projectile block: Rebuttal blocks Smolder's Super Scorcher Breath, a projectile. Rebuttal for ?; Super Scorcher Breath takes 0.57 s to land, enough to react. (Mel W Rebuttal → Smolder Q Super Scorcher Breath)

#### 2. Samira (net +0.80)

- **0.55** projectile block: Blade Whirl blocks Smolder's MMOOOMMMM!, a projectile. Blade Whirl for 0.75 s; MMOOOMMMM! takes 3.25 s to land, enough to react. (Samira W Blade Whirl → Smolder R MMOOOMMMM!)
- **0.30** projectile block: Blade Whirl blocks Smolder's Achooo!, a projectile. Blade Whirl for 0.75 s; Achooo! takes 1.1 s to land, enough to react. (Samira W Blade Whirl → Smolder W Achooo!)
- **0.27** projectile block: Blade Whirl blocks Smolder's basic attacks, which are projectiles. Blade Whirl lasts 0.75 s on a 22 s cooldown. (Samira W Blade Whirl → Smolder basic attacks)

#### 3. Yuumi (net +0.73)

- **0.55** untargetable: You and Me! makes Yuumi untargetable, dodging Smolder's MMOOOMMMM!. Untargetable for ?; MMOOOMMMM! takes 3.25 s to land, enough to react. Does not destroy inbound projectiles, special cased to be targetable to turrets. (Yuumi W You and Me! → Smolder R MMOOOMMMM!)
- **0.55** untargetable: You and Me! makes Yuumi untargetable, dodging Smolder's Super Scorcher Breath. Untargetable for ?; Super Scorcher Breath takes 0.57 s to land, enough to react. Does not destroy inbound projectiles, special cased to be targetable to turrets. (Yuumi W You and Me! → Smolder Q Super Scorcher Breath)
- Watch out: Smolder's basic attacks reach 125 units farther than Yuumi's (550 vs 425 attack range).

#### 4. Sivir (net +0.69)

- **0.55** spell shield: Spell Shield's spell shield blocks Smolder's MMOOOMMMM!. Spell shield for 1.5 s, long enough to use ahead of MMOOOMMMM!. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Smolder R MMOOOMMMM!)
- **0.28** spell shield: Spell Shield's spell shield blocks Smolder's Super Scorcher Breath. Spell shield for 1.5 s, long enough to use ahead of Super Scorcher Breath. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Smolder Q Super Scorcher Breath)

#### 5. Aurora (net +0.67)

- **0.55** untargetable: Between Worlds makes Aurora untargetable, dodging Smolder's MMOOOMMMM!. Untargetable for 0.4 s; MMOOOMMMM! takes 3.25 s to land, enough to react. Does not destroy inbound projectiles. (Aurora R Between Worlds → Smolder R MMOOOMMMM!)
- **0.23** untargetable: Between Worlds makes Aurora untargetable, dodging Smolder's Super Scorcher Breath. Untargetable for 0.4 s; Super Scorcher Breath takes 0.57 s to land, enough to react. Does not destroy inbound projectiles. (Aurora R Between Worlds → Smolder Q Super Scorcher Breath)

#### 6. Bard (net +0.67)

- **0.55** untargetable: Tempered Fate makes Bard untargetable, dodging Smolder's MMOOOMMMM!. Untargetable for 2.5 s, long enough to use ahead of MMOOOMMMM!. (Bard R Tempered Fate → Smolder R MMOOOMMMM!)
- **0.23** untargetable: Tempered Fate makes Bard untargetable, dodging Smolder's Super Scorcher Breath. Untargetable for 2.5 s, long enough to use ahead of Super Scorcher Breath. (Bard R Tempered Fate → Smolder Q Super Scorcher Breath)

#### 7. Lissandra (net +0.67)

- **0.55** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Smolder's MMOOOMMMM!. Untargetable for 2.5 s, long enough to use ahead of MMOOOMMMM!. (Lissandra R Frozen Tomb → Smolder R MMOOOMMMM!)
- **0.23** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Smolder's Super Scorcher Breath. Untargetable for 2.5 s, long enough to use ahead of Super Scorcher Breath. (Lissandra R Frozen Tomb → Smolder Q Super Scorcher Breath)

#### 8. Xayah (net +0.67)

- **0.55** untargetable: Featherstorm makes Xayah untargetable, dodging Smolder's MMOOOMMMM!. Untargetable for 1.5 s, long enough to use ahead of MMOOOMMMM!. (Xayah R Featherstorm → Smolder R MMOOOMMMM!)
- **0.23** untargetable: Featherstorm makes Xayah untargetable, dodging Smolder's Super Scorcher Breath. Untargetable for 1.5 s, long enough to use ahead of Super Scorcher Breath. (Xayah R Featherstorm → Smolder Q Super Scorcher Breath)

#### 9. Yasuo (net +0.65)

- **0.55** projectile block: Wind Wall blocks Smolder's MMOOOMMMM!, a projectile. Wind Wall for 4 s, long enough to use ahead of MMOOOMMMM!. (Yasuo W Wind Wall → Smolder R MMOOOMMMM!)
- **0.35** projectile block: Wind Wall blocks Smolder's basic attacks, which are projectiles. Wind Wall lasts 4 s on a 17 s cooldown. (Yasuo W Wind Wall → Smolder basic attacks)
- **0.34** projectile block: Wind Wall blocks Smolder's Achooo!, a projectile. Wind Wall for 4 s, long enough to use ahead of Achooo!. (Yasuo W Wind Wall → Smolder W Achooo!)
- Watch out: Smolder's basic attacks reach 375 units farther than Yasuo's (550 vs 175 attack range).

#### 10. Braum (net +0.61)

- **0.55** projectile block: Unbreakable blocks Smolder's MMOOOMMMM!, a projectile. Unbreakable for 4 s, long enough to use ahead of MMOOOMMMM!. (Braum E Unbreakable → Smolder R MMOOOMMMM!)
- **0.45** projectile block: Unbreakable blocks Smolder's Achooo!, a projectile. Unbreakable for 4 s, long enough to use ahead of Achooo!. (Braum E Unbreakable → Smolder W Achooo!)
- **0.45** projectile block: Unbreakable blocks Smolder's basic attacks, which are projectiles. Unbreakable lasts 4 s on a 8 s cooldown. (Braum E Unbreakable → Smolder basic attacks)
- Watch out: Smolder's basic attacks reach 425 units farther than Braum's (550 vs 125 attack range).

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Mel | +0.80 | 0.80 | 0.00 | projectile block (Rebuttal) |
| 2 | Samira | +0.80 | 0.80 | 0.00 | projectile block (Blade Whirl) |
| 3 | Yuumi | +0.73 | 0.83 | 0.10 |  |
| 4 | Sivir | +0.69 | 0.69 | 0.00 |  |
| 5 | Aurora | +0.67 | 0.67 | 0.00 |  |
| 6 | Bard | +0.67 | 0.67 | 0.00 |  |
| 7 | Lissandra | +0.67 | 0.67 | 0.00 |  |
| 8 | Xayah | +0.67 | 0.67 | 0.00 |  |
| 9 | Yasuo | +0.65 | 0.85 | 0.20 | projectile block (Wind Wall) |
| 10 | Braum | +0.61 | 0.93 | 0.32 | projectile block (Unbreakable), projectile block (Unbreakable), projectile block (Unbreakable) |
| 11 | Fizz | +0.58 | 0.73 | 0.15 |  |
| 12 | Kayle | +0.58 | 0.58 | 0.00 |  |
| 13 | Master Yi | +0.55 | 0.85 | 0.30 |  |
| 14 | Vladimir | +0.54 | 0.70 | 0.16 |  |
| 15 | Camille | +0.51 | 0.67 | 0.16 |  |
| 16 | Kayn | +0.47 | 0.67 | 0.20 |  |
| 17 | Rek'Sai | +0.47 | 0.67 | 0.20 |  |
| 18 | Evelynn | +0.45 | 0.67 | 0.22 |  |
| 19 | Shaco | +0.45 | 0.67 | 0.22 |  |
| 20 | Zed | +0.45 | 0.67 | 0.22 |  |
| 21 | Teemo | +0.43 | 0.43 | 0.00 | blind (Blinding Dart) |
| 22 | Fiora | +0.40 | 0.72 | 0.32 |  |
| 23 | Maokai | +0.40 | 0.72 | 0.32 |  |
| 24 | Nocturne | +0.39 | 0.71 | 0.32 |  |
| 25 | Gwen | +0.37 | 0.69 | 0.32 |  |
| 26 | Varus | +0.33 | 0.33 | 0.00 |  |
| 27 | Lulu | +0.30 | 0.30 | 0.00 |  |
| 28 | Pantheon | +0.28 | 0.48 | 0.20 |  |
| 29 | Tristana | +0.27 | 0.27 | 0.00 |  |
| 30 | Zaahen | +0.24 | 0.44 | 0.20 |  |
| 31 | Shen | +0.20 | 0.42 | 0.22 |  |
| 32 | Zilean | +0.19 | 0.19 | 0.00 |  |
| 33 | Anivia | +0.18 | 0.18 | 0.00 |  |
| 34 | Caitlyn | +0.18 | 0.18 | 0.00 |  |
| 35 | Kindred | +0.18 | 0.18 | 0.00 |  |
| 36 | Xin Zhao | +0.14 | 0.44 | 0.30 |  |
| 37 | Jax | +0.12 | 0.44 | 0.32 |  |
| 38 | Kalista | +0.12 | 0.12 | 0.00 |  |
| 39 | Milio | +0.12 | 0.12 | 0.00 |  |
| 40 | Nilah | +0.11 | 0.37 | 0.26 |  |
| 41 | Malzahar | +0.10 | 0.10 | 0.00 |  |
| 42 | Aphelios | +0.09 | 0.09 | 0.00 |  |
| 43 | Heimerdinger | +0.09 | 0.09 | 0.00 |  |
| 44 | Annie | +0.08 | 0.08 | 0.00 |  |
| 45 | Kled | +0.04 | 0.16 | 0.12 |  |
| 46 | Morgana | +0.03 | 0.19 | 0.16 |  |
| 47 | Katarina | +0.01 | 0.33 | 0.32 |  |
| 48 | Rammus | 0.00 | 0.32 | 0.32 |  |
| 49 | Ahri | 0.00 | 0.00 | 0.00 |  |
| 50 | Akshan | 0.00 | 0.00 | 0.00 |  |
| 51 | Ashe | 0.00 | 0.00 | 0.00 |  |
| 52 | Aurelion Sol | 0.00 | 0.00 | 0.00 |  |
| 53 | Azir | 0.00 | 0.00 | 0.00 |  |
| 54 | Brand | 0.00 | 0.00 | 0.00 |  |
| 55 | Cassiopeia | 0.00 | 0.00 | 0.00 |  |
| 56 | Corki | 0.00 | 0.00 | 0.00 |  |
| 57 | Draven | 0.00 | 0.00 | 0.00 |  |
| 58 | Elise | 0.00 | 0.00 | 0.00 |  |
| 59 | Ezreal | 0.00 | 0.00 | 0.00 |  |
| 60 | Fiddlesticks | 0.00 | 0.00 | 0.00 |  |
| 61 | Gnar | 0.00 | 0.00 | 0.00 |  |
| 62 | Hwei | 0.00 | 0.00 | 0.00 |  |
| 63 | Janna | 0.00 | 0.00 | 0.00 |  |
| 64 | Jayce | 0.00 | 0.00 | 0.00 |  |
| 65 | Jhin | 0.00 | 0.00 | 0.00 |  |
| 66 | Jinx | 0.00 | 0.00 | 0.00 |  |
| 67 | Kai'Sa | 0.00 | 0.00 | 0.00 |  |
| 68 | Karma | 0.00 | 0.00 | 0.00 |  |
| 69 | Kennen | 0.00 | 0.00 | 0.00 |  |
| 70 | Kog'Maw | 0.00 | 0.00 | 0.00 |  |
| 71 | LeBlanc | 0.00 | 0.00 | 0.00 |  |
| 72 | Lucian | 0.00 | 0.00 | 0.00 |  |
| 73 | Lux | 0.00 | 0.00 | 0.00 |  |
| 74 | Miss Fortune | 0.00 | 0.00 | 0.00 |  |
| 75 | Nami | 0.00 | 0.00 | 0.00 |  |
| 76 | Neeko | 0.00 | 0.00 | 0.00 |  |
| 77 | Nidalee | 0.00 | 0.00 | 0.00 |  |
| 78 | Orianna | 0.00 | 0.00 | 0.00 |  |
| 79 | Quinn | 0.00 | 0.00 | 0.00 |  |
| 80 | Renata Glasc | 0.00 | 0.00 | 0.00 |  |
| 81 | Ryze | 0.00 | 0.00 | 0.00 |  |
| 82 | Senna | 0.00 | 0.00 | 0.00 |  |
| 83 | Seraphine | 0.00 | 0.00 | 0.00 |  |
| 84 | Sona | 0.00 | 0.00 | 0.00 |  |
| 85 | Soraka | 0.00 | 0.00 | 0.00 |  |
| 86 | Swain | 0.00 | 0.00 | 0.00 |  |
| 87 | Syndra | 0.00 | 0.00 | 0.00 |  |
| 88 | Taliyah | 0.00 | 0.00 | 0.00 |  |
| 89 | Twisted Fate | 0.00 | 0.00 | 0.00 |  |
| 90 | Twitch | 0.00 | 0.00 | 0.00 |  |
| 91 | Vayne | 0.00 | 0.00 | 0.00 |  |
| 92 | Veigar | 0.00 | 0.00 | 0.00 |  |
| 93 | Vel'Koz | 0.00 | 0.00 | 0.00 |  |
| 94 | Vex | 0.00 | 0.00 | 0.00 |  |
| 95 | Viktor | 0.00 | 0.00 | 0.00 |  |
| 96 | Xerath | 0.00 | 0.00 | 0.00 |  |
| 97 | Yunara | 0.00 | 0.00 | 0.00 |  |
| 98 | Zeri | 0.00 | 0.00 | 0.00 |  |
| 99 | Ziggs | 0.00 | 0.00 | 0.00 |  |
| 100 | Zoe | 0.00 | 0.00 | 0.00 |  |
| 101 | Zyra | 0.00 | 0.00 | 0.00 |  |
| 102 | Warwick | -0.05 | 0.17 | 0.22 |  |
| 103 | Thresh | -0.05 | 0.00 | 0.05 |  |
| 104 | Ivern | -0.06 | 0.00 | 0.06 |  |
| 105 | Graves | -0.07 | 0.00 | 0.07 |  |
| 106 | Malphite | -0.11 | 0.21 | 0.32 |  |
| 107 | Tryndamere | -0.11 | 0.19 | 0.30 |  |
| 108 | Udyr | -0.12 | 0.20 | 0.32 |  |
| 109 | Zac | -0.12 | 0.18 | 0.30 |  |
| 110 | Rakan | -0.14 | 0.00 | 0.14 |  |
| 111 | Viego | -0.14 | 0.00 | 0.14 |  |
| 112 | Singed | -0.15 | 0.50 | 0.65 |  |
| 113 | Jarvan IV | -0.15 | 0.00 | 0.15 |  |
| 114 | Sylas | -0.15 | 0.00 | 0.15 |  |
| 115 | Yone | -0.15 | 0.00 | 0.15 |  |
| 116 | Briar | -0.16 | 0.00 | 0.16 |  |
| 117 | Karthus | -0.16 | 0.00 | 0.16 |  |
| 118 | K'Sante | -0.16 | 0.00 | 0.16 |  |
| 119 | Naafiri | -0.16 | 0.00 | 0.16 |  |
| 120 | Urgot | -0.16 | 0.00 | 0.16 |  |
| 121 | Lillia | -0.18 | 0.00 | 0.18 |  |
| 122 | Alistar | -0.19 | 0.13 | 0.32 |  |
| 123 | Hecarim | -0.20 | 0.00 | 0.20 |  |
| 124 | Wukong | -0.20 | 0.00 | 0.20 |  |
| 125 | Ornn | -0.20 | 0.00 | 0.20 |  |
| 126 | Rell | -0.20 | 0.00 | 0.20 |  |
| 127 | Akali | -0.22 | 0.00 | 0.22 |  |
| 128 | Ambessa | -0.22 | 0.00 | 0.22 |  |
| 129 | Bel'Veth | -0.22 | 0.00 | 0.22 |  |
| 130 | Ekko | -0.22 | 0.00 | 0.22 |  |
| 131 | Galio | -0.22 | 0.00 | 0.22 |  |
| 132 | Lee Sin | -0.22 | 0.00 | 0.22 |  |
| 133 | Pyke | -0.22 | 0.00 | 0.22 |  |
| 134 | Qiyana | -0.22 | 0.00 | 0.22 |  |
| 135 | Riven | -0.22 | 0.00 | 0.22 |  |
| 136 | Talon | -0.22 | 0.00 | 0.22 |  |
| 137 | Vi | -0.22 | 0.00 | 0.22 |  |
| 138 | Volibear | -0.22 | 0.00 | 0.22 |  |
| 139 | Irelia | -0.28 | 0.00 | 0.28 |  |
| 140 | Aatrox | -0.30 | 0.00 | 0.30 |  |
| 141 | Nautilus | -0.30 | 0.00 | 0.30 |  |
| 142 | Tahm Kench | -0.30 | 0.00 | 0.30 |  |
| 143 | Nasus | -0.32 | 0.33 | 0.65 |  |
| 144 | Amumu | -0.32 | 0.00 | 0.32 |  |
| 145 | Diana | -0.32 | 0.00 | 0.32 |  |
| 146 | Gragas | -0.32 | 0.00 | 0.32 |  |
| 147 | Illaoi | -0.32 | 0.00 | 0.32 |  |
| 148 | Kassadin | -0.32 | 0.00 | 0.32 |  |
| 149 | Kha'Zix | -0.32 | 0.00 | 0.32 |  |
| 150 | Leona | -0.32 | 0.00 | 0.32 |  |
| 151 | Locke | -0.32 | 0.00 | 0.32 |  |
| 152 | Poppy | -0.32 | 0.00 | 0.32 |  |
| 153 | Renekton | -0.32 | 0.00 | 0.32 |  |
| 154 | Sejuani | -0.32 | 0.00 | 0.32 |  |
| 155 | Sett | -0.32 | 0.00 | 0.32 |  |
| 156 | Shyvana | -0.32 | 0.00 | 0.32 |  |
| 157 | Garen | -0.40 | 0.21 | 0.61 |  |
| 158 | Sion | -0.44 | 0.17 | 0.61 |  |
| 159 | Nunu & Willump | -0.45 | 0.20 | 0.65 |  |
| 160 | Olaf | -0.48 | 0.17 | 0.65 |  |
| 161 | Rengar | -0.49 | 0.16 | 0.65 |  |
| 162 | Gangplank | -0.50 | 0.15 | 0.65 |  |
| 163 | Mordekaiser | -0.53 | 0.08 | 0.61 |  |
| 164 | Skarner | -0.55 | 0.10 | 0.65 |  |
| 165 | Darius | -0.61 | 0.00 | 0.61 |  |
| 166 | Trundle | -0.61 | 0.00 | 0.61 |  |
| 167 | Yorick | -0.61 | 0.00 | 0.61 |  |
| 168 | Blitzcrank | -0.65 | 0.00 | 0.65 |  |
| 169 | Cho'Gath | -0.65 | 0.00 | 0.65 |  |
| 170 | Dr. Mundo | -0.65 | 0.00 | 0.65 |  |
| 171 | Rumble | -0.65 | 0.00 | 0.65 |  |
| 172 | Taric | -0.65 | 0.00 | 0.65 |  |

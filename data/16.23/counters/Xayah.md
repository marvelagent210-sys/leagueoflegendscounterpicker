# Counters to Xayah (patch 26.23)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Xayah: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Xayah wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Xayah --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Kayle | +0.84 | +1.00 | +1.00 | +1.00 | +0.19 | +1.00 | +0.23 |
| 2 | Udyr | +0.84 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | +0.99 |
| 3 | Jax | +0.83 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.77 |
| 4 | Poppy | +0.83 | +1.00 | +1.00 | +1.00 | +0.20 | +1.00 | −0.03 |
| 5 | Yorick | +0.82 | +1.00 | +1.00 | +1.00 | −0.16 | +1.00 | +0.93 |
| 6 | Annie | +0.82 | +1.00 | +1.00 | +1.00 | +0.14 | +1.00 | −0.05 |
| 7 | Gangplank | +0.81 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | +0.40 |
| 8 | Trundle | +0.81 | +1.00 | +1.00 | +1.00 | −0.23 | +1.00 | +0.91 |
| 9 | Nasus | +0.81 | +1.00 | +1.00 | +1.00 | −0.16 | +1.00 | +0.66 |
| 10 | Malphite | +0.80 | +1.00 | +1.00 | +1.00 | −0.12 | +1.00 | +0.45 |
| 11 | K'Sante | +0.80 | +1.00 | +1.00 | +1.00 | −0.08 | +1.00 | +0.31 |
| 12 | Teemo | +0.80 | +1.00 | +1.00 | +1.00 | −0.01 | – | +0.48 |
| 13 | Dr. Mundo | +0.79 | +1.00 | +1.00 | +1.00 | −0.11 | +1.00 | +0.23 |
| 14 | Vayne | +0.79 | +1.00 | +1.00 | +1.00 | −0.18 | – | +0.74 |
| 15 | Kog'Maw | +0.79 | +1.00 | +1.00 | +1.00 | −0.06 | – | +0.37 |
| 16 | Heimerdinger | +0.78 | +1.00 | +1.00 | +1.00 | +0.01 | – | +0.07 |
| 17 | Yasuo | +0.78 | +0.95 | +1.00 | +0.95 | −0.07 | +0.96 | +0.28 |
| 18 | Shyvana | +0.75 | +1.00 | +1.00 | +1.00 | −0.22 | +1.00 | −0.30 |
| 19 | Braum | +0.72 | +0.69 | +1.00 | +1.00 | −0.07 | +1.00 | +0.09 |
| 20 | Olaf | +0.71 | +0.90 | +0.81 | +1.00 | −0.38 | +1.00 | +0.72 |
| 21 | Volibear | +0.69 | +1.00 | +0.92 | +1.00 | −0.17 | +0.63 | −0.56 |
| 22 | Corki | +0.67 | +1.00 | +1.00 | +0.51 | −0.00 | – | +0.06 |
| 23 | Fiora | +0.60 | +1.00 | +1.00 | +1.00 | −0.30 | −1.00 | +0.87 |
| 24 | Anivia | +0.57 | +1.00 | +0.39 | +1.00 | −0.19 | – | −0.07 |
| 25 | Tahm Kench | +0.57 | +1.00 | +0.80 | +0.48 | −0.07 | +0.46 | −0.31 |
| 26 | Kai'Sa | +0.54 | +1.00 | +1.00 | +0.00 | −0.03 | – | −0.11 |
| 27 | Rammus | +0.39 | +1.00 | +1.00 | −1.00 | −0.26 | +1.00 | +0.53 |
| 28 | Azir | +0.34 | +1.00 | +1.00 | −1.00 | −0.01 | – | +0.09 |
| 29 | Ivern | +0.33 | +0.18 | +0.36 | +1.00 | −0.13 | – | −0.42 |
| 30 | Cassiopeia | +0.33 | +1.00 | +1.00 | −1.00 | +0.05 | – | −0.27 |
| 31 | Ashe | +0.31 | +1.00 | +1.00 | −1.00 | +0.16 | – | −0.94 |
| 32 | Wukong | +0.26 | +1.00 | −1.00 | +1.00 | −0.45 | +1.00 | +0.57 |
| 33 | Yunara | +0.26 | +0.94 | +0.94 | −1.00 | +0.00 | – | −0.73 |
| 34 | Aphelios | +0.24 | +1.00 | −1.00 | +1.00 | +0.13 | – | −0.11 |
| 35 | Jhin | +0.22 | +1.00 | −1.00 | +1.00 | +0.05 | – | −0.15 |
| 36 | Tryndamere | +0.20 | +1.00 | +1.00 | −1.00 | −0.18 | −1.00 | +0.59 |
| 37 | Nocturne | +0.09 | +1.00 | −1.00 | +1.00 | −0.30 | −1.00 | +0.74 |
| 38 | Camille | +0.09 | −1.00 | +1.00 | +1.00 | −0.12 | −1.00 | +0.17 |
| 39 | Sion | +0.09 | −1.00 | +1.00 | +1.00 | −0.17 | −1.00 | +0.31 |
| 40 | Shaco | +0.08 | +1.00 | −1.00 | +0.00 | −0.18 | +1.00 | +0.04 |
| 41 | Bel'Veth | −0.01 | −1.00 | +0.81 | +1.00 | −0.17 | −1.00 | −0.75 |
| 42 | Sylas | −0.11 | +0.95 | −1.00 | −1.00 | −0.07 | +0.98 | +0.20 |
| 43 | Twisted Fate | −0.22 | −0.50 | −1.00 | +1.00 | −0.06 | – | −0.28 |
| 44 | Nilah | −0.22 | +1.00 | −1.00 | −1.00 | −0.14 | +0.00 | −0.03 |
| 45 | Darius | −0.23 | −1.00 | +1.00 | −1.00 | −0.24 | +0.00 | +0.19 |
| 46 | Twitch | −0.24 | +1.00 | −1.00 | −1.00 | +0.14 | – | −0.73 |
| 47 | Master Yi | −0.26 | −1.00 | +1.00 | −1.00 | −0.06 | −1.00 | +0.98 |
| 48 | Shen | −0.28 | −1.00 | +1.00 | −1.00 | +0.03 | −1.00 | +0.37 |
| 49 | Lulu | −0.29 | −0.71 | −0.23 | +0.00 | +0.02 | – | −0.54 |
| 50 | Mordekaiser | −0.30 | −0.65 | −0.45 | +0.36 | −0.21 | −0.65 | −0.10 |
| 51 | Vi | −0.31 | +0.50 | −1.00 | −1.00 | −0.07 | +0.50 | −0.42 |
| 52 | Tristana | −0.34 | +0.00 | −1.00 | −1.00 | +0.04 | +1.00 | +0.05 |
| 53 | Samira | −0.34 | −1.00 | −1.00 | +0.95 | −0.01 | – | +0.04 |
| 54 | Gwen | −0.34 | −1.00 | +1.00 | −1.00 | −0.36 | −1.00 | +0.17 |
| 55 | Pantheon | −0.35 | +1.00 | −1.00 | −1.00 | −0.41 | −1.00 | +0.30 |
| 56 | Jayce | −0.42 | −0.19 | −1.00 | −0.19 | +0.00 | −1.00 | +0.21 |
| 57 | Kayn | −0.43 | −1.00 | +0.69 | −1.00 | −0.18 | −1.00 | −0.42 |
| 58 | Amumu | −0.43 | +0.24 | −1.00 | −1.00 | −0.19 | −0.04 | −0.16 |
| 59 | Renekton | −0.44 | −1.00 | −1.00 | +1.00 | −0.21 | −1.00 | −0.26 |
| 60 | Riven | −0.50 | −1.00 | −1.00 | +0.00 | −0.17 | +0.00 | +0.56 |
| 61 | Kled | −0.52 | +0.00 | −1.00 | −1.00 | +0.01 | −1.00 | +0.56 |
| 62 | Karthus | −0.52 | +0.00 | −1.00 | −1.00 | −0.02 | – | −0.35 |
| 63 | Vel'Koz | −0.53 | +0.00 | −1.00 | −1.00 | −0.07 | – | −0.29 |
| 64 | Zaahen | −0.53 | −1.00 | −1.00 | +0.06 | −0.38 | +0.06 | +0.07 |
| 65 | Irelia | −0.56 | −1.00 | −0.18 | −1.00 | +0.09 | −1.00 | +0.37 |
| 66 | Gnar | −0.58 | −1.00 | −1.00 | +0.07 | −0.07 | −1.00 | +0.35 |
| 67 | Leona | −0.59 | −1.00 | −1.00 | +0.18 | −0.11 | −1.00 | −0.11 |
| 68 | Yone | −0.60 | −1.00 | +0.17 | −1.00 | −0.35 | −1.00 | −0.79 |
| 69 | Fizz | −0.61 | −1.00 | −1.00 | +0.00 | −0.24 | −1.00 | +0.44 |
| 70 | Maokai | −0.62 | −1.00 | −1.00 | −1.00 | +0.00 | +1.00 | −0.42 |
| 71 | Xin Zhao | −0.65 | −1.00 | −0.51 | −0.77 | +0.01 | −1.00 | −0.43 |
| 72 | Aurelion Sol | −0.70 | −1.00 | −1.00 | −1.00 | +0.47 | – | −0.02 |
| 73 | Kennen | −0.71 | −1.00 | −0.90 | −1.00 | +0.07 | – | +0.57 |
| 74 | Rengar | −0.73 | −1.00 | −1.00 | −1.00 | +0.43 | −1.00 | +0.13 |
| 75 | Viego | −0.73 | −1.00 | −1.00 | −1.00 | −0.19 | +0.00 | −0.08 |
| 76 | Zeri | −0.73 | −1.00 | −1.00 | −1.00 | +0.08 | – | +0.56 |
| 77 | Akali | −0.74 | −1.00 | −0.76 | −1.00 | −0.11 | −1.00 | +0.34 |
| 78 | Ziggs | −0.74 | −1.00 | −1.00 | −1.00 | +0.19 | – | +0.05 |
| 79 | Jarvan IV | −0.75 | −1.00 | −1.00 | −1.00 | +0.09 | −1.00 | +0.79 |
| 80 | Orianna | −0.75 | −1.00 | −1.00 | −1.00 | −0.00 | – | +0.48 |
| 81 | Mel | −0.75 | −1.00 | −1.00 | −1.00 | +0.11 | – | +0.11 |
| 82 | Aurora | −0.76 | −1.00 | −1.00 | −1.00 | +0.00 | – | +0.27 |
| 83 | Milio | −0.77 | −1.00 | −1.00 | −1.00 | +0.11 | – | −0.16 |
| 84 | Lucian | −0.77 | −1.00 | −1.00 | −1.00 | −0.10 | – | +0.43 |
| 85 | Zilean | −0.78 | −1.00 | −1.00 | −1.00 | −0.10 | – | +0.34 |
| 86 | Ryze | −0.78 | −1.00 | −1.00 | −1.00 | +0.07 | – | −0.18 |
| 87 | Zoe | −0.78 | −1.00 | −1.00 | −1.00 | +0.01 | – | +0.00 |
| 88 | Akshan | −0.78 | −1.00 | −1.00 | −1.00 | −0.06 | – | +0.20 |
| 89 | Naafiri | −0.78 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | +0.57 |
| 90 | Lissandra | −0.78 | −1.00 | −1.00 | −1.00 | −0.09 | – | +0.30 |
| 91 | Janna | −0.78 | −1.00 | −1.00 | −1.00 | +0.03 | – | −0.07 |
| 92 | Karma | −0.78 | −1.00 | −1.00 | −1.00 | −0.01 | – | +0.02 |
| 93 | LeBlanc | −0.78 | −1.00 | −1.00 | −1.00 | −0.01 | – | +0.04 |
| 94 | Sona | −0.78 | −1.00 | −1.00 | −1.00 | +0.00 | – | −0.01 |
| 95 | Sivir | −0.78 | −1.00 | −1.00 | −1.00 | −0.14 | – | +0.41 |
| 96 | Jinx | −0.78 | −1.00 | −1.00 | −1.00 | +0.02 | – | −0.08 |
| 97 | Nunu & Willump | −0.78 | −1.00 | −1.00 | −1.00 | +0.12 | −1.00 | +0.06 |
| 98 | Kindred | −0.78 | −1.00 | −1.00 | −1.00 | −0.08 | – | +0.17 |
| 99 | Rakan | −0.78 | −1.00 | −1.00 | −1.00 | −0.09 | −1.00 | +0.63 |
| 100 | Swain | −0.78 | −1.00 | −1.00 | −1.00 | +0.09 | – | −0.37 |
| 101 | Graves | −0.78 | −1.00 | −1.00 | −1.00 | +0.16 | −1.00 | −0.15 |
| 102 | Zyra | −0.78 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.08 |
| 103 | Ezreal | −0.79 | −1.00 | −1.00 | −1.00 | −0.05 | – | +0.01 |
| 104 | Neeko | −0.79 | −1.00 | −1.00 | −1.00 | +0.02 | – | −0.23 |
| 105 | Taliyah | −0.79 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.23 |
| 106 | Xerath | −0.79 | −1.00 | −1.00 | −1.00 | −0.03 | – | −0.16 |
| 107 | Smolder | −0.79 | −1.00 | −1.00 | −1.00 | +0.12 | – | −0.62 |
| 108 | Hecarim | −0.79 | −1.00 | −1.00 | −1.00 | −0.14 | −1.00 | +0.55 |
| 109 | Katarina | −0.79 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | +0.33 |
| 110 | Diana | −0.79 | −1.00 | −1.00 | −1.00 | +0.10 | −1.00 | −0.17 |
| 111 | Sejuani | −0.80 | −1.00 | −1.00 | −1.00 | −0.10 | −1.00 | +0.37 |
| 112 | Lux | −0.80 | −1.00 | −1.00 | −1.00 | +0.02 | – | −0.41 |
| 113 | Veigar | −0.80 | −1.00 | −1.00 | −1.00 | −0.05 | – | −0.21 |
| 114 | Ahri | −0.80 | −1.00 | −1.00 | −1.00 | −0.13 | – | +0.02 |
| 115 | Caitlyn | −0.80 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.07 |
| 116 | Cho'Gath | −0.80 | −0.99 | −1.00 | −0.76 | −0.22 | −0.96 | −0.42 |
| 117 | Zed | −0.80 | −1.00 | −1.00 | −1.00 | −0.24 | −1.00 | +0.73 |
| 118 | Vex | −0.80 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.36 |
| 119 | Garen | −0.80 | −1.00 | −1.00 | −1.00 | −0.08 | −1.00 | +0.26 |
| 120 | Miss Fortune | −0.80 | −1.00 | −1.00 | −1.00 | +0.01 | – | −0.41 |
| 121 | Alistar | −0.80 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | +0.20 |
| 122 | Rell | −0.80 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | −0.22 |
| 123 | Kassadin | −0.80 | −1.00 | −1.00 | −1.00 | −0.19 | −1.00 | +0.55 |
| 124 | Singed | −0.80 | −1.00 | −1.00 | −1.00 | −0.12 | −1.00 | +0.31 |
| 125 | Lee Sin | −0.80 | −1.00 | −1.00 | −1.00 | −0.21 | −1.00 | +0.57 |
| 126 | Brand | −0.80 | −1.00 | −1.00 | −1.00 | −0.02 | – | −0.41 |
| 127 | Malzahar | −0.80 | −1.00 | −1.00 | −1.00 | −0.07 | – | −0.26 |
| 128 | Kalista | −0.80 | −1.00 | −1.00 | −1.00 | −0.12 | – | −0.12 |
| 129 | Skarner | −0.81 | −1.00 | −1.00 | −1.00 | −0.06 | −1.00 | +0.06 |
| 130 | Yuumi | −0.81 | −1.00 | −1.00 | −1.00 | −0.10 | −1.00 | +0.16 |
| 131 | Viktor | −0.81 | −1.00 | −1.00 | −1.00 | −0.06 | – | −0.35 |
| 132 | Hwei | −0.81 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.48 |
| 133 | Vladimir | −0.81 | −1.00 | −1.00 | −1.00 | −0.18 | – | +0.01 |
| 134 | Nami | −0.81 | −1.00 | −1.00 | −1.00 | −0.03 | – | −0.47 |
| 135 | Thresh | −0.81 | −1.00 | −1.00 | −1.00 | −0.20 | – | −0.04 |
| 136 | Senna | −0.81 | −1.00 | −1.00 | −1.00 | +0.05 | – | −0.78 |
| 137 | Taric | −0.81 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | −0.06 |
| 138 | Rek'Sai | −0.81 | −1.00 | −1.00 | −1.00 | −0.21 | −1.00 | +0.36 |
| 139 | Lillia | −0.81 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −0.32 |
| 140 | Zac | −0.82 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.40 |
| 141 | Blitzcrank | −0.82 | −1.00 | −1.00 | −1.00 | −0.06 | −1.00 | −0.15 |
| 142 | Sett | −0.82 | −1.00 | −1.00 | −1.00 | −0.25 | −1.00 | +0.41 |
| 143 | Syndra | −0.82 | −1.00 | −1.00 | −1.00 | −0.08 | – | −0.48 |
| 144 | Soraka | −0.82 | −1.00 | −1.00 | −1.00 | −0.06 | – | −0.57 |
| 145 | Evelynn | −0.82 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | −0.31 |
| 146 | Morgana | −0.82 | −1.00 | −1.00 | −1.00 | −0.22 | – | −0.11 |
| 147 | Locke | −0.82 | −1.00 | −1.00 | −1.00 | −0.15 | −1.00 | −0.01 |
| 148 | Nidalee | −0.82 | −1.00 | −1.00 | −1.00 | −0.08 | – | −0.58 |
| 149 | Varus | −0.82 | −1.00 | −1.00 | −1.00 | −0.07 | – | −0.62 |
| 150 | Kha'Zix | −0.82 | −1.00 | −1.00 | −1.00 | −0.18 | −1.00 | +0.04 |
| 151 | Fiddlesticks | −0.83 | −1.00 | −1.00 | −1.00 | −0.09 | – | −0.58 |
| 152 | Nautilus | −0.83 | −1.00 | −1.00 | −1.00 | −0.10 | −1.00 | −0.21 |
| 153 | Elise | −0.83 | −1.00 | −1.00 | −1.00 | −0.12 | – | −0.52 |
| 154 | Draven | −0.83 | −1.00 | −1.00 | −1.00 | −0.08 | – | −0.65 |
| 155 | Rumble | −0.83 | −1.00 | −1.00 | −1.00 | −0.18 | −1.00 | −0.02 |
| 156 | Ekko | −0.83 | −1.00 | −1.00 | −1.00 | −0.17 | −1.00 | −0.08 |
| 157 | Ornn | −0.83 | −1.00 | −1.00 | −1.00 | −0.12 | −1.00 | −0.24 |
| 158 | Talon | −0.83 | −1.00 | −1.00 | −1.00 | −0.13 | −1.00 | −0.24 |
| 159 | Gragas | −0.83 | −1.00 | −1.00 | −1.00 | −0.17 | −1.00 | −0.17 |
| 160 | Illaoi | −0.84 | −1.00 | −1.00 | −1.00 | −0.16 | −1.00 | −0.24 |
| 161 | Seraphine | −0.84 | −1.00 | −1.00 | −1.00 | −0.14 | – | −0.65 |
| 162 | Urgot | −0.84 | −1.00 | −1.00 | −1.00 | −0.09 | −1.00 | −0.46 |
| 163 | Galio | −0.84 | −1.00 | −1.00 | −1.00 | −0.14 | −1.00 | −0.37 |
| 164 | Renata Glasc | −0.84 | −1.00 | −1.00 | −1.00 | −0.12 | – | −0.76 |
| 165 | Quinn | −0.84 | −1.00 | −1.00 | −1.00 | −0.14 | – | −0.80 |
| 166 | Pyke | −0.85 | −1.00 | −1.00 | −1.00 | −0.33 | −1.00 | +0.05 |
| 167 | Qiyana | −0.85 | −1.00 | −1.00 | −1.00 | −0.19 | −1.00 | −0.50 |
| 168 | Bard | −0.86 | −1.00 | −1.00 | −1.00 | −0.18 | – | −0.88 |
| 169 | Ambessa | −0.87 | −1.00 | −1.00 | −1.00 | −0.50 | −1.00 | +0.19 |
| 170 | Briar | −0.87 | −1.00 | −0.87 | −1.00 | −0.64 | −1.00 | −0.14 |
| 171 | Aatrox | −0.88 | −1.00 | −1.00 | −1.00 | −0.25 | −1.00 | −0.91 |
| 172 | Warwick | −0.93 | −1.00 | −1.00 | −1.00 | −0.60 | −1.00 | −0.77 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Xayah's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Xayah's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Xayah` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Sivir (net +0.67)

- **0.55** spell shield: Spell Shield's spell shield blocks Xayah's Featherstorm. Spell shield for 1.5 s, long enough to use ahead of Featherstorm. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Xayah R Featherstorm)
- **0.23** spell shield: Spell Shield's spell shield blocks part of Xayah's Bladecaller. Spell shield for 1.5 s, long enough to use ahead of Bladecaller. A spell shield blocks only the first enemy ability that reaches it. Spell shield will only block a single instance of damage. (Sivir E Spell Shield → Xayah E Bladecaller)

#### 2. Kayle (net +0.61)

- **0.55** invulnerable: Divine Judgment makes Kayle invulnerable to Xayah's Featherstorm. Invulnerable for 2.5 s, long enough to use ahead of Featherstorm. (Kayle R Divine Judgment → Xayah R Featherstorm)
- **0.18** range: Kayle's basic attacks reach 100 units farther than Xayah's (625 vs 525 attack range). Xayah has no dash or blink to close the gap. (Kayle basic attacks → Xayah basic attacks)
- **0.16** invulnerable: Divine Judgment makes Kayle invulnerable to Xayah's Bladecaller (its crowd control still applies). Invulnerable for 2.5 s, long enough to use ahead of Bladecaller. (Kayle R Divine Judgment → Xayah E Bladecaller)
- Watch out: Featherstorm makes Xayah untargetable, dodging Kayle's Starfire Spellblade.

#### 3. Samira (net +0.11)

- **0.32** projectile block: Blade Whirl blocks Xayah's basic attacks, which are projectiles. Blade Whirl lasts 0.75 s on a 22 s cooldown. (Samira W Blade Whirl → Xayah basic attacks)
- **0.26** projectile block: Blade Whirl blocks Xayah's Bladecaller, a projectile. Blade Whirl for 0.75 s; Bladecaller lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. (Samira W Blade Whirl → Xayah E Bladecaller)
- **0.17** projectile block: Blade Whirl blocks part of Xayah's Featherstorm, a projectile. Blade Whirl for 0.75 s; Featherstorm lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. Only part of the ability is a projectile. The individual missiles have 1100 range but start slightly behind Xayah, reducing their total range. (Samira W Blade Whirl → Xayah R Featherstorm)
- Watch out: Featherstorm makes Xayah untargetable, dodging Samira's Wild Rush.

#### 4. Teemo (net +0.10)

- **0.50** blind: Blinding Dart's blind makes Xayah's basic attacks miss for 3 s. Blind for 3 s on a 7 s cooldown. (Teemo Q Blinding Dart → Xayah basic attacks)
- Watch out: Featherstorm makes Xayah untargetable, dodging Teemo's Noxious Trap.

#### 5. Milio (net +0.02)

- **0.24** cleanse: Breath of Life cleanses Xayah's Bladecaller (root) after it lands. 130 s cooldown; usable while crowd controlled. (Milio R Breath of Life → Xayah E Bladecaller)
- **0.19** tenacity: Breath of Life's 65% tenacity shortens Xayah's Bladecaller (root). Breath of Life lasts 3 s on a 130 s cooldown. (Milio R Breath of Life → Xayah E Bladecaller)
- Watch out: Featherstorm makes Xayah untargetable, dodging Milio's Ultra Mega Fire Kick.

#### 6. Vladimir (net +0.01)

- **0.55** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Xayah's Featherstorm. Untargetable for 2 s, long enough to use ahead of Featherstorm. (Vladimir W Sanguine Pool → Xayah R Featherstorm)
- **0.49** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Xayah's Bladecaller. Untargetable for 2 s, long enough to use ahead of Bladecaller. (Vladimir W Sanguine Pool → Xayah E Bladecaller)
- Watch out: Featherstorm makes Xayah untargetable, dodging Vladimir's Hemoplague.

#### 7. Kai'Sa (net 0.00)

- No interaction in Kai'Sa's favor.

#### 8. Twitch (net 0.00)

- No interaction in Twitch's favor.

#### 9. Yunara (net 0.00)

- No interaction in Yunara's favor.

#### 10. Bard (net -0.04)

- **0.55** untargetable: Tempered Fate makes Bard untargetable, dodging Xayah's Featherstorm. Untargetable for 2.5 s, long enough to use ahead of Featherstorm. (Bard R Tempered Fate → Xayah R Featherstorm)
- **0.32** untargetable: Tempered Fate makes Bard untargetable, dodging Xayah's Bladecaller. Untargetable for 2.5 s, long enough to use ahead of Bladecaller. (Bard R Tempered Fate → Xayah E Bladecaller)
- Watch out: Featherstorm makes Xayah untargetable, dodging Bard's Tempered Fate.

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Sivir | +0.67 | 0.67 | 0.00 |  |
| 2 | Kayle | +0.61 | 0.81 | 0.20 |  |
| 3 | Samira | +0.11 | 0.51 | 0.40 |  |
| 4 | Teemo | +0.10 | 0.50 | 0.40 | blind (Blinding Dart) |
| 5 | Milio | +0.02 | 0.34 | 0.32 |  |
| 6 | Vladimir | +0.01 | 0.80 | 0.79 |  |
| 7 | Kai'Sa | 0.00 | 0.00 | 0.00 |  |
| 8 | Twitch | 0.00 | 0.00 | 0.00 |  |
| 9 | Yunara | 0.00 | 0.00 | 0.00 |  |
| 10 | Bard | -0.04 | 0.71 | 0.75 |  |
| 11 | Yuumi | -0.06 | 0.59 | 0.65 |  |
| 12 | Mel | -0.08 | 0.50 | 0.58 |  |
| 13 | Fiora | -0.10 | 0.58 | 0.68 |  |
| 14 | Braum | -0.11 | 1.07 | 1.18 | projectile block (Unbreakable), projectile block (Unbreakable) |
| 15 | Lissandra | -0.15 | 0.71 | 0.86 |  |
| 16 | Kindred | -0.20 | 0.00 | 0.20 |  |
| 17 | Udyr | -0.24 | 0.70 | 0.94 |  |
| 18 | Kog'Maw | -0.26 | 0.00 | 0.26 |  |
| 19 | Aurora | -0.27 | 0.43 | 0.70 |  |
| 20 | Master Yi | -0.28 | 0.47 | 0.75 |  |
| 21 | Corki | -0.29 | 0.00 | 0.29 |  |
| 22 | Yasuo | -0.30 | 0.77 | 1.07 | projectile block (Wind Wall), projectile block (Wind Wall) |
| 23 | Zilean | -0.30 | 0.00 | 0.30 |  |
| 24 | LeBlanc | -0.31 | 0.00 | 0.31 |  |
| 25 | Twisted Fate | -0.31 | 0.00 | 0.31 |  |
| 26 | Tryndamere | -0.34 | 0.00 | 0.34 |  |
| 27 | Zoe | -0.34 | 0.00 | 0.34 |  |
| 28 | Kayn | -0.35 | 0.43 | 0.78 |  |
| 29 | Soraka | -0.35 | 0.00 | 0.35 |  |
| 30 | Morgana | -0.36 | 0.49 | 0.85 |  |
| 31 | Nidalee | -0.36 | 0.00 | 0.36 |  |
| 32 | Gwen | -0.37 | 0.47 | 0.84 |  |
| 33 | Shaco | -0.42 | 0.43 | 0.85 |  |
| 34 | Shen | -0.43 | 0.39 | 0.82 |  |
| 35 | Karma | -0.43 | 0.00 | 0.43 |  |
| 36 | Ryze | -0.44 | 0.00 | 0.44 |  |
| 37 | Akshan | -0.45 | 0.00 | 0.45 |  |
| 38 | Zeri | -0.45 | 0.00 | 0.45 |  |
| 39 | Caitlyn | -0.46 | 0.22 | 0.68 |  |
| 40 | Ashe | -0.47 | 0.14 | 0.61 |  |
| 41 | Vayne | -0.48 | 0.00 | 0.48 |  |
| 42 | Ivern | -0.49 | 0.00 | 0.49 |  |
| 43 | Malzahar | -0.50 | 0.35 | 0.85 |  |
| 44 | Elise | -0.50 | 0.00 | 0.50 |  |
| 45 | Heimerdinger | -0.50 | 0.00 | 0.50 |  |
| 46 | Jayce | -0.50 | 0.00 | 0.50 |  |
| 47 | Fizz | -0.51 | 0.59 | 1.10 |  |
| 48 | Lulu | -0.51 | 0.36 | 0.87 |  |
| 49 | Anivia | -0.51 | 0.09 | 0.60 |  |
| 50 | Lux | -0.51 | 0.00 | 0.51 |  |
| 51 | Quinn | -0.51 | 0.00 | 0.51 |  |
| 52 | Jinx | -0.53 | 0.00 | 0.53 |  |
| 53 | Rek'Sai | -0.54 | 0.71 | 1.25 |  |
| 54 | Tristana | -0.54 | 0.32 | 0.86 |  |
| 55 | Graves | -0.59 | 0.00 | 0.59 |  |
| 56 | Veigar | -0.59 | 0.00 | 0.59 |  |
| 57 | Varus | -0.61 | 0.00 | 0.61 |  |
| 58 | Ezreal | -0.62 | 0.00 | 0.62 |  |
| 59 | Gnar | -0.62 | 0.00 | 0.62 |  |
| 60 | Lucian | -0.62 | 0.00 | 0.62 |  |
| 61 | Pantheon | -0.63 | 0.67 | 1.30 |  |
| 62 | Sylas | -0.64 | 0.00 | 0.64 |  |
| 63 | Vel'Koz | -0.64 | 0.00 | 0.64 |  |
| 64 | Olaf | -0.65 | 0.32 | 0.97 |  |
| 65 | Annie | -0.65 | 0.11 | 0.76 |  |
| 66 | Ziggs | -0.65 | 0.00 | 0.65 |  |
| 67 | Senna | -0.67 | 0.12 | 0.79 |  |
| 68 | Miss Fortune | -0.67 | 0.00 | 0.67 |  |
| 69 | Smolder | -0.67 | 0.00 | 0.67 |  |
| 70 | Kennen | -0.68 | 0.00 | 0.68 |  |
| 71 | Brand | -0.69 | 0.00 | 0.69 |  |
| 72 | Karthus | -0.69 | 0.00 | 0.69 |  |
| 73 | Viktor | -0.69 | 0.00 | 0.69 |  |
| 74 | Draven | -0.70 | 0.00 | 0.70 |  |
| 75 | Syndra | -0.70 | 0.00 | 0.70 |  |
| 76 | Vex | -0.70 | 0.00 | 0.70 |  |
| 77 | Nasus | -0.72 | 0.39 | 1.11 |  |
| 78 | Kha'Zix | -0.72 | 0.00 | 0.72 |  |
| 79 | Xerath | -0.72 | 0.00 | 0.72 |  |
| 80 | Zed | -0.73 | 0.43 | 1.16 |  |
| 81 | Alistar | -0.73 | 0.26 | 0.99 |  |
| 82 | Nocturne | -0.75 | 0.69 | 1.44 |  |
| 83 | Jhin | -0.75 | 0.00 | 0.75 |  |
| 84 | Aatrox | -0.76 | 0.00 | 0.76 |  |
| 85 | Hwei | -0.76 | 0.00 | 0.76 |  |
| 86 | Xin Zhao | -0.77 | 0.63 | 1.40 |  |
| 87 | Jax | -0.77 | 0.41 | 1.18 | attack dodge (Counter Strike) |
| 88 | Kalista | -0.77 | 0.25 | 1.02 |  |
| 89 | Swain | -0.77 | 0.00 | 0.77 |  |
| 90 | Orianna | -0.80 | 0.00 | 0.80 |  |
| 91 | Bel'Veth | -0.81 | 0.00 | 0.81 |  |
| 92 | Thresh | -0.81 | 0.00 | 0.81 |  |
| 93 | Nilah | -0.83 | 0.35 | 1.18 |  |
| 94 | Fiddlesticks | -0.85 | 0.00 | 0.85 |  |
| 95 | Katarina | -0.85 | 0.00 | 0.85 |  |
| 96 | Talon | -0.86 | 0.00 | 0.86 |  |
| 97 | Ahri | -0.87 | 0.00 | 0.87 |  |
| 98 | Cassiopeia | -0.87 | 0.00 | 0.87 |  |
| 99 | Lee Sin | -0.87 | 0.00 | 0.87 |  |
| 100 | Maokai | -0.90 | 0.54 | 1.44 |  |
| 101 | Azir | -0.90 | 0.00 | 0.90 |  |
| 102 | Sona | -0.90 | 0.00 | 0.90 |  |
| 103 | Evelynn | -0.91 | 0.43 | 1.34 |  |
| 104 | Neeko | -0.91 | 0.00 | 0.91 |  |
| 105 | Rengar | -0.92 | 0.49 | 1.41 |  |
| 106 | Kassadin | -0.92 | 0.00 | 0.92 |  |
| 107 | Shyvana | -0.92 | 0.00 | 0.92 |  |
| 108 | Zyra | -0.92 | 0.00 | 0.92 |  |
| 109 | Akali | -0.94 | 0.00 | 0.94 |  |
| 110 | Camille | -0.95 | 0.43 | 1.38 |  |
| 111 | Riven | -0.96 | 0.00 | 0.96 |  |
| 112 | Dr. Mundo | -0.97 | 0.00 | 0.97 |  |
| 113 | Seraphine | -0.97 | 0.00 | 0.97 |  |
| 114 | Naafiri | -0.98 | 0.00 | 0.98 |  |
| 115 | Renata Glasc | -0.98 | 0.00 | 0.98 |  |
| 116 | Lillia | -0.99 | 0.00 | 0.99 |  |
| 117 | Gangplank | -1.00 | 0.42 | 1.42 |  |
| 118 | Aphelios | -1.00 | 0.00 | 1.00 |  |
| 119 | Irelia | -1.01 | 0.00 | 1.01 |  |
| 120 | Nami | -1.01 | 0.00 | 1.01 |  |
| 121 | Illaoi | -1.02 | 0.00 | 1.02 |  |
| 122 | Janna | -1.02 | 0.00 | 1.02 |  |
| 123 | Renekton | -1.02 | 0.00 | 1.02 |  |
| 124 | Urgot | -1.03 | 0.00 | 1.03 |  |
| 125 | Aurelion Sol | -1.04 | 0.00 | 1.04 |  |
| 126 | Locke | -1.05 | 0.00 | 1.05 |  |
| 127 | Taric | -1.05 | 0.00 | 1.05 |  |
| 128 | Zaahen | -1.06 | 0.19 | 1.25 |  |
| 129 | Garen | -1.06 | 0.18 | 1.24 |  |
| 130 | Rammus | -1.09 | 0.38 | 1.47 |  |
| 131 | Sion | -1.10 | 0.34 | 1.44 |  |
| 132 | Kled | -1.10 | 0.19 | 1.29 |  |
| 133 | Ekko | -1.12 | 0.00 | 1.12 |  |
| 134 | Rakan | -1.12 | 0.00 | 1.12 |  |
| 135 | Yorick | -1.12 | 0.00 | 1.12 |  |
| 136 | Warwick | -1.14 | 0.20 | 1.34 |  |
| 137 | Diana | -1.15 | 0.00 | 1.15 |  |
| 138 | Singed | -1.19 | 0.00 | 1.19 |  |
| 139 | Wukong | -1.20 | 0.00 | 1.20 |  |
| 140 | Taliyah | -1.20 | 0.00 | 1.20 |  |
| 141 | Nautilus | -1.23 | 0.00 | 1.23 |  |
| 142 | Rumble | -1.25 | 0.00 | 1.25 |  |
| 143 | Ambessa | -1.26 | 0.00 | 1.26 |  |
| 144 | Viego | -1.26 | 0.00 | 1.26 |  |
| 145 | Yone | -1.26 | 0.00 | 1.26 |  |
| 146 | Malphite | -1.28 | 0.25 | 1.53 |  |
| 147 | Mordekaiser | -1.29 | 0.09 | 1.38 |  |
| 148 | Jarvan IV | -1.29 | 0.00 | 1.29 |  |
| 149 | Leona | -1.29 | 0.00 | 1.29 |  |
| 150 | Pyke | -1.29 | 0.00 | 1.29 |  |
| 151 | Blitzcrank | -1.30 | 0.00 | 1.30 |  |
| 152 | Qiyana | -1.30 | 0.00 | 1.30 |  |
| 153 | Tahm Kench | -1.30 | 0.00 | 1.30 |  |
| 154 | Gragas | -1.32 | 0.00 | 1.32 |  |
| 155 | Briar | -1.33 | 0.00 | 1.33 |  |
| 156 | Rell | -1.33 | 0.00 | 1.33 |  |
| 157 | Darius | -1.37 | 0.00 | 1.37 |  |
| 158 | Poppy | -1.37 | 0.00 | 1.37 |  |
| 159 | K'Sante | -1.38 | 0.00 | 1.38 |  |
| 160 | Trundle | -1.38 | 0.00 | 1.38 |  |
| 161 | Zac | -1.39 | 0.00 | 1.39 |  |
| 162 | Amumu | -1.42 | 0.00 | 1.42 |  |
| 163 | Hecarim | -1.42 | 0.00 | 1.42 |  |
| 164 | Volibear | -1.42 | 0.00 | 1.42 |  |
| 165 | Cho'Gath | -1.43 | 0.00 | 1.43 |  |
| 166 | Sejuani | -1.43 | 0.00 | 1.43 |  |
| 167 | Sett | -1.47 | 0.00 | 1.47 |  |
| 168 | Vi | -1.47 | 0.00 | 1.47 |  |
| 169 | Ornn | -1.49 | 0.00 | 1.49 |  |
| 170 | Galio | -1.55 | 0.00 | 1.55 |  |
| 171 | Nunu & Willump | -1.57 | 0.00 | 1.57 |  |
| 172 | Skarner | -1.59 | 0.00 | 1.59 |  |

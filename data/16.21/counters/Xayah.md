# Counters to Xayah (patch 26.21)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Xayah: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Xayah wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Xayah --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Rengar | +0.88 | +1.00 | +1.00 | +1.00 | +0.43 | +1.00 | +0.31 |
| 2 | Kled | +0.84 | +1.00 | +1.00 | +1.00 | +0.06 | +1.00 | +0.68 |
| 3 | Udyr | +0.84 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | +0.99 |
| 4 | Kayle | +0.84 | +1.00 | +1.00 | +1.00 | +0.15 | +1.00 | +0.31 |
| 5 | Jax | +0.84 | +1.00 | +1.00 | +1.00 | +0.05 | +1.00 | +0.59 |
| 6 | Yorick | +0.83 | +1.00 | +1.00 | +1.00 | −0.12 | +1.00 | +0.93 |
| 7 | Poppy | +0.83 | +1.00 | +1.00 | +1.00 | +0.21 | +1.00 | −0.07 |
| 8 | Malphite | +0.82 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | +0.56 |
| 9 | Annie | +0.82 | +1.00 | +1.00 | +1.00 | +0.14 | +1.00 | −0.10 |
| 10 | Trundle | +0.81 | +1.00 | +1.00 | +1.00 | −0.21 | +1.00 | +0.92 |
| 11 | Nasus | +0.81 | +1.00 | +1.00 | +1.00 | −0.14 | +1.00 | +0.61 |
| 12 | Camille | +0.81 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | +0.31 |
| 13 | Teemo | +0.81 | +1.00 | +1.00 | +1.00 | +0.01 | – | +0.49 |
| 14 | Tryndamere | +0.81 | +1.00 | +1.00 | +1.00 | −0.16 | +1.00 | +0.60 |
| 15 | Orianna | +0.80 | +1.00 | +1.00 | +1.00 | +0.00 | – | +0.44 |
| 16 | Vayne | +0.80 | +1.00 | +1.00 | +1.00 | −0.14 | – | +0.84 |
| 17 | Sylas | +0.80 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | +0.17 |
| 18 | Tristana | +0.80 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.05 |
| 19 | Dr. Mundo | +0.80 | +1.00 | +1.00 | +1.00 | −0.11 | +1.00 | +0.25 |
| 20 | Fizz | +0.80 | +1.00 | +1.00 | +1.00 | −0.20 | +1.00 | +0.50 |
| 21 | Fiora | +0.79 | +1.00 | +1.00 | +1.00 | −0.37 | +1.00 | +0.91 |
| 22 | K'Sante | +0.79 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | +0.07 |
| 23 | Yasuo | +0.79 | +0.96 | +1.00 | +0.97 | −0.02 | +0.96 | +0.24 |
| 24 | Kog'Maw | +0.79 | +1.00 | +1.00 | +1.00 | −0.07 | – | +0.39 |
| 25 | Azir | +0.78 | +1.00 | +1.00 | +1.00 | +0.00 | – | +0.10 |
| 26 | Kalista | +0.78 | +1.00 | +1.00 | +1.00 | −0.06 | – | +0.27 |
| 27 | Corki | +0.78 | +1.00 | +1.00 | +1.00 | +0.01 | – | +0.07 |
| 28 | Heimerdinger | +0.78 | +1.00 | +1.00 | +1.00 | −0.01 | – | +0.09 |
| 29 | Jhin | +0.78 | +1.00 | +1.00 | +1.00 | +0.05 | – | −0.11 |
| 30 | Akshan | +0.78 | +1.00 | +1.00 | +1.00 | −0.06 | – | +0.21 |
| 31 | Cassiopeia | +0.78 | +1.00 | +1.00 | +1.00 | +0.08 | – | −0.24 |
| 32 | Braum | +0.77 | +0.96 | +0.99 | +1.00 | −0.04 | +0.87 | +0.11 |
| 33 | Lulu | +0.77 | +1.00 | +1.00 | +1.00 | +0.03 | – | −0.31 |
| 34 | Renekton | +0.77 | +1.00 | +1.00 | +1.00 | −0.16 | +1.00 | −0.23 |
| 35 | Zac | +0.76 | +1.00 | +1.00 | +0.97 | −0.08 | +1.00 | −0.33 |
| 36 | Ashe | +0.76 | +1.00 | +1.00 | +1.00 | +0.15 | – | −0.79 |
| 37 | Twisted Fate | +0.76 | +1.00 | +1.00 | +1.00 | −0.04 | – | −0.24 |
| 38 | Shyvana | +0.76 | +1.00 | +1.00 | +1.00 | −0.20 | +1.00 | −0.23 |
| 39 | Volibear | +0.75 | +1.00 | +1.00 | +1.00 | −0.15 | +1.00 | −0.46 |
| 40 | Ivern | +0.75 | +1.00 | +1.00 | +1.00 | −0.10 | – | −0.24 |
| 41 | Fiddlesticks | +0.74 | +1.00 | +1.00 | +1.00 | −0.09 | – | −0.38 |
| 42 | Tahm Kench | +0.74 | +0.92 | +0.99 | +0.94 | −0.03 | +0.94 | −0.27 |
| 43 | Anivia | +0.74 | +1.00 | +0.96 | +1.00 | −0.16 | – | −0.06 |
| 44 | Gragas | +0.73 | +1.00 | +0.75 | +1.00 | −0.03 | +1.00 | −0.07 |
| 45 | Warwick | +0.69 | +1.00 | +1.00 | +1.00 | −0.53 | +1.00 | −0.57 |
| 46 | Jayce | +0.65 | +1.00 | +1.00 | +1.00 | −0.00 | −0.63 | +0.19 |
| 47 | Kayn | +0.63 | +0.84 | +0.84 | +0.84 | −0.17 | +0.84 | −0.35 |
| 48 | Gangplank | +0.61 | +1.00 | +1.00 | +1.00 | −0.03 | −1.00 | +0.34 |
| 49 | Riven | +0.61 | +1.00 | +1.00 | +0.00 | −0.14 | +1.00 | +0.59 |
| 50 | Shaco | +0.58 | +1.00 | +1.00 | +0.00 | −0.19 | +1.00 | +0.11 |
| 51 | Maokai | +0.54 | +0.00 | +1.00 | +1.00 | +0.04 | +1.00 | −0.26 |
| 52 | Rammus | +0.49 | +1.00 | +1.00 | −0.50 | −0.19 | +1.00 | +0.48 |
| 53 | Viego | +0.44 | +1.00 | +0.54 | +1.00 | −0.26 | −1.00 | −0.06 |
| 54 | Kennen | +0.37 | +1.00 | +1.00 | −1.00 | +0.07 | – | +0.54 |
| 55 | Vi | +0.37 | +1.00 | +1.00 | −1.00 | −0.08 | +1.00 | −0.42 |
| 56 | Jinx | +0.34 | +1.00 | +1.00 | −1.00 | +0.06 | – | +0.01 |
| 57 | Irelia | +0.34 | −0.18 | +1.00 | +0.41 | −0.02 | +0.41 | +0.31 |
| 58 | Graves | +0.33 | +1.00 | −1.00 | +1.00 | +0.22 | +1.00 | −0.10 |
| 59 | Wukong | +0.28 | +1.00 | −1.00 | +1.00 | −0.34 | +1.00 | +0.60 |
| 60 | Aphelios | +0.24 | +1.00 | −1.00 | +1.00 | +0.10 | – | −0.07 |
| 61 | Zilean | +0.23 | −1.00 | +1.00 | +1.00 | −0.10 | – | +0.39 |
| 62 | Sion | +0.19 | −1.00 | +1.00 | +1.00 | −0.14 | +0.00 | +0.30 |
| 63 | Master Yi | +0.19 | +0.00 | +1.00 | +0.00 | −0.07 | −1.00 | +0.98 |
| 64 | Garen | +0.11 | +1.00 | −1.00 | +1.00 | −0.05 | −1.00 | +0.26 |
| 65 | Lee Sin | +0.10 | +1.00 | −1.00 | +1.00 | −0.15 | −1.00 | +0.46 |
| 66 | Zaahen | +0.06 | −0.14 | −0.61 | +1.00 | −0.33 | +1.00 | +0.07 |
| 67 | Pantheon | +0.06 | +1.00 | −1.00 | +1.00 | −0.35 | −1.00 | +0.32 |
| 68 | Bel'Veth | −0.00 | −1.00 | +0.81 | +1.00 | −0.14 | −1.00 | −0.67 |
| 69 | Yunara | −0.00 | +1.00 | −0.06 | −1.00 | +0.02 | – | −0.79 |
| 70 | Ziggs | −0.02 | +0.00 | −1.00 | +1.00 | +0.18 | – | +0.06 |
| 71 | Gwen | −0.03 | −0.51 | +1.00 | −1.00 | −0.36 | +0.94 | +0.23 |
| 72 | Taric | −0.04 | −0.11 | −0.10 | +0.17 | −0.05 | −0.09 | −0.15 |
| 73 | Caitlyn | −0.07 | −0.10 | +1.00 | −1.00 | +0.03 | −1.00 | −0.05 |
| 74 | Vel'Koz | −0.09 | +0.00 | −1.00 | +0.94 | −0.06 | – | −0.22 |
| 75 | Zed | −0.09 | −1.00 | +1.00 | −1.00 | −0.24 | +1.00 | +0.84 |
| 76 | Sett | −0.12 | −1.00 | +1.00 | −1.00 | −0.24 | +1.00 | +0.38 |
| 77 | Gnar | −0.16 | +0.41 | −1.00 | +0.41 | −0.07 | −1.00 | +0.37 |
| 78 | Ornn | −0.17 | −0.12 | −0.26 | −0.13 | −0.09 | −0.27 | −0.21 |
| 79 | Sejuani | −0.19 | −1.00 | −1.00 | +1.00 | −0.10 | +1.00 | +0.41 |
| 80 | Senna | −0.20 | +0.12 | +0.08 | −1.00 | +0.04 | – | −0.74 |
| 81 | Swain | −0.22 | −0.77 | −0.78 | +1.00 | +0.08 | – | −0.35 |
| 82 | Darius | −0.23 | −1.00 | +1.00 | −1.00 | −0.24 | +0.00 | +0.22 |
| 83 | Kai'Sa | −0.23 | +1.00 | −1.00 | −1.00 | −0.05 | – | −0.08 |
| 84 | Brand | −0.24 | −0.66 | −0.90 | +1.00 | −0.02 | – | −0.39 |
| 85 | Twitch | −0.24 | +1.00 | −1.00 | −1.00 | +0.10 | – | −0.64 |
| 86 | Xin Zhao | −0.24 | −1.00 | +1.00 | −0.63 | +0.02 | −1.00 | −0.39 |
| 87 | Nilah | −0.32 | −1.00 | +1.00 | −1.00 | −0.14 | −1.00 | −0.01 |
| 88 | Samira | −0.33 | −1.00 | −1.00 | +1.00 | −0.01 | – | +0.06 |
| 89 | Kindred | −0.34 | −1.00 | −1.00 | +1.00 | −0.08 | – | +0.21 |
| 90 | Nautilus | −0.35 | +0.90 | −1.00 | −1.00 | −0.08 | −1.00 | −0.17 |
| 91 | Rell | −0.35 | +0.00 | −1.00 | +0.00 | +0.06 | −1.00 | −0.24 |
| 92 | Elise | −0.37 | −1.00 | −1.00 | +0.98 | −0.09 | – | −0.38 |
| 93 | Nidalee | −0.38 | −0.99 | −1.00 | +0.92 | −0.07 | – | −0.46 |
| 94 | Singed | −0.40 | −1.00 | −1.00 | +1.00 | −0.10 | −1.00 | +0.36 |
| 95 | Nocturne | −0.40 | −1.00 | −1.00 | +1.00 | −0.28 | −1.00 | +0.86 |
| 96 | Akali | −0.44 | −0.18 | −0.75 | −1.00 | −0.09 | −0.19 | +0.43 |
| 97 | Leona | −0.45 | −1.00 | −1.00 | +0.28 | −0.10 | +0.15 | −0.07 |
| 98 | Mordekaiser | −0.45 | −1.00 | −0.32 | +0.04 | −0.18 | −1.00 | −0.06 |
| 99 | Olaf | −0.47 | −1.00 | −1.00 | +0.78 | −0.29 | −1.00 | +0.43 |
| 100 | Miss Fortune | −0.52 | +0.00 | −1.00 | −1.00 | +0.00 | – | −0.38 |
| 101 | Skarner | −0.56 | +0.00 | −1.00 | −1.00 | −0.10 | −1.00 | +0.04 |
| 102 | Shen | −0.58 | −1.00 | −1.00 | +0.00 | +0.00 | −1.00 | +0.38 |
| 103 | Yone | −0.58 | −1.00 | +0.17 | −1.00 | −0.30 | −1.00 | −0.62 |
| 104 | Locke | −0.58 | −0.06 | −1.00 | −1.00 | −0.13 | −1.00 | +0.05 |
| 105 | Illaoi | −0.62 | −1.00 | −1.00 | +0.05 | −0.11 | −1.00 | −0.25 |
| 106 | Ambessa | −0.62 | +0.00 | −1.00 | −1.00 | −0.46 | −1.00 | +0.00 |
| 107 | Bard | −0.63 | −0.65 | −0.62 | −1.00 | −0.13 | – | −0.70 |
| 108 | Varus | −0.66 | −0.45 | −1.00 | −1.00 | −0.07 | – | −0.48 |
| 109 | Amumu | −0.66 | −1.00 | −0.37 | −1.00 | −0.13 | −1.00 | −0.04 |
| 110 | Aurelion Sol | −0.71 | −1.00 | −1.00 | −1.00 | +0.41 | – | −0.02 |
| 111 | Hwei | −0.71 | −0.89 | −1.00 | −0.79 | +0.01 | – | −0.26 |
| 112 | Zeri | −0.74 | −1.00 | −1.00 | −1.00 | +0.07 | – | +0.53 |
| 113 | Jarvan IV | −0.75 | −1.00 | −1.00 | −1.00 | +0.10 | −1.00 | +0.70 |
| 114 | Mel | −0.76 | −1.00 | −1.00 | −1.00 | +0.08 | – | +0.06 |
| 115 | Milio | −0.76 | −1.00 | −1.00 | −1.00 | +0.13 | – | −0.12 |
| 116 | Aurora | −0.76 | −1.00 | −1.00 | −1.00 | −0.01 | – | +0.26 |
| 117 | Karma | −0.77 | −1.00 | −1.00 | −1.00 | −0.00 | – | +0.18 |
| 118 | Lucian | −0.77 | −1.00 | −1.00 | −1.00 | −0.10 | – | +0.42 |
| 119 | Neeko | −0.77 | −1.00 | −1.00 | −1.00 | +0.03 | – | +0.01 |
| 120 | Sivir | −0.77 | −1.00 | −1.00 | −1.00 | −0.11 | – | +0.41 |
| 121 | Zoe | −0.77 | −1.00 | −1.00 | −1.00 | +0.01 | – | +0.02 |
| 122 | Sona | −0.78 | −1.00 | −1.00 | −1.00 | +0.01 | – | +0.01 |
| 123 | Naafiri | −0.78 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | +0.56 |
| 124 | Janna | −0.78 | −1.00 | −1.00 | −1.00 | +0.02 | – | −0.03 |
| 125 | Diana | −0.78 | −1.00 | −1.00 | −1.00 | +0.11 | −1.00 | +0.15 |
| 126 | Ryze | −0.78 | −1.00 | −1.00 | −1.00 | +0.06 | – | −0.21 |
| 127 | Lissandra | −0.78 | −1.00 | −1.00 | −1.00 | −0.10 | – | +0.28 |
| 128 | Hecarim | −0.78 | −1.00 | −1.00 | −1.00 | −0.13 | −1.00 | +0.75 |
| 129 | Ezreal | −0.78 | −1.00 | −1.00 | −1.00 | −0.04 | – | +0.01 |
| 130 | Nunu & Willump | −0.78 | −1.00 | −1.00 | −1.00 | +0.08 | −1.00 | +0.08 |
| 131 | LeBlanc | −0.78 | −1.00 | −1.00 | −1.00 | −0.05 | – | +0.03 |
| 132 | Zyra | −0.78 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.07 |
| 133 | Smolder | −0.79 | −1.00 | −1.00 | −1.00 | +0.11 | – | −0.46 |
| 134 | Rakan | −0.79 | −1.00 | −1.00 | −1.00 | −0.09 | −1.00 | +0.53 |
| 135 | Katarina | −0.79 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | +0.30 |
| 136 | Vex | −0.79 | −1.00 | −1.00 | −1.00 | +0.01 | – | −0.29 |
| 137 | Ahri | −0.79 | −1.00 | −1.00 | −1.00 | −0.10 | – | +0.02 |
| 138 | Kassadin | −0.79 | −1.00 | −1.00 | −1.00 | −0.13 | −1.00 | +0.52 |
| 139 | Lux | −0.79 | −1.00 | −1.00 | −1.00 | +0.01 | – | −0.33 |
| 140 | Xerath | −0.79 | −1.00 | −1.00 | −1.00 | −0.03 | – | −0.21 |
| 141 | Veigar | −0.80 | −1.00 | −1.00 | −1.00 | −0.05 | – | −0.19 |
| 142 | Alistar | −0.80 | −1.00 | −1.00 | −1.00 | −0.06 | −1.00 | +0.25 |
| 143 | Taliyah | −0.80 | −1.00 | −1.00 | −1.00 | −0.04 | – | −0.24 |
| 144 | Karthus | −0.80 | −1.00 | −1.00 | −1.00 | −0.04 | – | −0.29 |
| 145 | Malzahar | −0.80 | −1.00 | −1.00 | −1.00 | −0.05 | – | −0.26 |
| 146 | Yuumi | −0.80 | −1.00 | −1.00 | −1.00 | −0.06 | −1.00 | +0.16 |
| 147 | Vladimir | −0.80 | −1.00 | −1.00 | −1.00 | −0.17 | – | +0.02 |
| 148 | Lillia | −0.81 | −1.00 | −1.00 | −1.00 | −0.02 | −1.00 | −0.07 |
| 149 | Nami | −0.81 | −1.00 | −1.00 | −1.00 | −0.03 | – | −0.44 |
| 150 | Blitzcrank | −0.81 | −1.00 | −1.00 | −1.00 | −0.05 | −1.00 | −0.08 |
| 151 | Viktor | −0.81 | −1.00 | −1.00 | −1.00 | −0.08 | – | −0.39 |
| 152 | Thresh | −0.81 | −1.00 | −1.00 | −1.00 | −0.21 | – | −0.02 |
| 153 | Rek'Sai | −0.82 | −1.00 | −1.00 | −1.00 | −0.23 | −1.00 | +0.37 |
| 154 | Evelynn | −0.82 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | −0.30 |
| 155 | Galio | −0.82 | −1.00 | −1.00 | −1.00 | −0.11 | −1.00 | −0.01 |
| 156 | Soraka | −0.82 | −1.00 | −1.00 | −1.00 | −0.07 | – | −0.52 |
| 157 | Syndra | −0.82 | −1.00 | −1.00 | −1.00 | −0.10 | – | −0.45 |
| 158 | Rumble | −0.82 | −1.00 | −1.00 | −1.00 | −0.13 | −1.00 | +0.03 |
| 159 | Morgana | −0.82 | −1.00 | −1.00 | −1.00 | −0.23 | – | −0.08 |
| 160 | Kha'Zix | −0.82 | −1.00 | −1.00 | −1.00 | −0.18 | −1.00 | +0.04 |
| 161 | Urgot | −0.83 | −1.00 | −1.00 | −1.00 | −0.05 | −1.00 | −0.41 |
| 162 | Draven | −0.83 | −1.00 | −1.00 | −1.00 | −0.08 | – | −0.68 |
| 163 | Talon | −0.83 | −1.00 | −1.00 | −1.00 | −0.14 | −1.00 | −0.18 |
| 164 | Seraphine | −0.83 | −1.00 | −1.00 | −1.00 | −0.13 | – | −0.59 |
| 165 | Ekko | −0.83 | −1.00 | −1.00 | −1.00 | −0.20 | −1.00 | −0.06 |
| 166 | Cho'Gath | −0.84 | −1.00 | −1.00 | −1.00 | −0.15 | −1.00 | −0.30 |
| 167 | Pyke | −0.84 | −1.00 | −1.00 | −1.00 | −0.29 | −1.00 | +0.04 |
| 168 | Quinn | −0.84 | −1.00 | −1.00 | −1.00 | −0.14 | – | −0.73 |
| 169 | Renata Glasc | −0.84 | −1.00 | −1.00 | −1.00 | −0.13 | – | −0.78 |
| 170 | Briar | −0.84 | −0.96 | −0.87 | −1.00 | −0.53 | −1.00 | −0.10 |
| 171 | Qiyana | −0.85 | −1.00 | −1.00 | −1.00 | −0.17 | −1.00 | −0.43 |
| 172 | Aatrox | −0.89 | −1.00 | −1.00 | −1.00 | −0.28 | −1.00 | −0.88 |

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
| 12 | Fiora | -0.10 | 0.58 | 0.68 |  |
| 13 | Braum | -0.11 | 1.07 | 1.18 | projectile block (Unbreakable), projectile block (Unbreakable) |
| 14 | Mel | -0.14 | 0.50 | 0.64 |  |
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

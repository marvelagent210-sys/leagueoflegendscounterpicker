# Counters to Zed (patch 26.23)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Zed: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Zed wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Zed --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Nasus | +0.86 | +1.00 | +1.00 | +1.00 | +0.27 | – | +0.71 |
| 2 | Udyr | +0.85 | +1.00 | +1.00 | +1.00 | +0.20 | – | +0.76 |
| 3 | Kayle | +0.84 | +1.00 | +1.00 | +1.00 | +0.56 | +1.00 | −0.93 |
| 4 | Master Yi | +0.83 | +1.00 | +1.00 | +1.00 | +0.08 | – | +0.80 |
| 5 | Malphite | +0.83 | +1.00 | +1.00 | +1.00 | +0.19 | – | +0.29 |
| 6 | Kog'Maw | +0.82 | +1.00 | +1.00 | +1.00 | +0.35 | +1.00 | −0.64 |
| 7 | Poppy | +0.82 | +1.00 | +1.00 | +1.00 | +0.25 | – | −0.07 |
| 8 | Teemo | +0.82 | +1.00 | +1.00 | +1.00 | +0.22 | +1.00 | −0.35 |
| 9 | Cassiopeia | +0.81 | +1.00 | +1.00 | +1.00 | +0.26 | +1.00 | −0.51 |
| 10 | Nocturne | +0.81 | +1.00 | +1.00 | +1.00 | +0.02 | – | +0.56 |
| 11 | Neeko | +0.81 | +1.00 | +1.00 | +1.00 | +0.20 | +1.00 | −0.36 |
| 12 | Twisted Fate | +0.81 | +1.00 | +1.00 | +1.00 | +0.19 | +1.00 | −0.33 |
| 13 | Vayne | +0.81 | +1.00 | +1.00 | +1.00 | +0.23 | +1.00 | −0.47 |
| 14 | Gwen | +0.81 | +1.00 | +1.00 | +1.00 | +0.17 | – | +0.05 |
| 15 | Trundle | +0.81 | +1.00 | +1.00 | +1.00 | −0.01 | – | +0.52 |
| 16 | Ornn | +0.80 | +1.00 | +1.00 | +1.00 | +0.25 | – | −0.26 |
| 17 | Heimerdinger | +0.80 | +1.00 | +1.00 | +1.00 | +0.20 | +1.00 | −0.58 |
| 18 | Fiora | +0.80 | +1.00 | +1.00 | +1.00 | +0.14 | – | +0.00 |
| 19 | Swain | +0.80 | +1.00 | +1.00 | +1.00 | +0.14 | +1.00 | −0.46 |
| 20 | Orianna | +0.80 | +1.00 | +1.00 | +1.00 | +0.19 | +1.00 | −0.62 |
| 21 | Rakan | +0.80 | +1.00 | +1.00 | +1.00 | +0.03 | +1.00 | −0.13 |
| 22 | Tahm Kench | +0.80 | +1.00 | +1.00 | +1.00 | +0.22 | – | −0.31 |
| 23 | Maokai | +0.80 | +1.00 | +1.00 | +1.00 | +0.21 | – | −0.30 |
| 24 | Yasuo | +0.79 | +1.00 | +1.00 | +1.00 | +0.10 | – | +0.01 |
| 25 | Kalista | +0.79 | +1.00 | +1.00 | +1.00 | +0.19 | +1.00 | −0.70 |
| 26 | Lee Sin | +0.79 | +1.00 | +1.00 | +1.00 | +0.10 | – | −0.06 |
| 27 | Gnar | +0.79 | +1.00 | +1.00 | +1.00 | +0.21 | +1.00 | −0.78 |
| 28 | Sejuani | +0.79 | +1.00 | +1.00 | +1.00 | +0.07 | – | +0.00 |
| 29 | Karma | +0.79 | +1.00 | +1.00 | +0.95 | +0.12 | +1.00 | −0.36 |
| 30 | Urgot | +0.79 | +1.00 | +1.00 | +1.00 | +0.22 | +0.91 | −0.69 |
| 31 | Volibear | +0.79 | +1.00 | +1.00 | +1.00 | +0.10 | – | −0.09 |
| 32 | Kennen | +0.79 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | −0.21 |
| 33 | Shen | +0.79 | +1.00 | +1.00 | +1.00 | +0.10 | – | −0.14 |
| 34 | Garen | +0.79 | +1.00 | +1.00 | +1.00 | +0.30 | – | −0.73 |
| 35 | Renekton | +0.79 | +1.00 | +1.00 | +1.00 | +0.07 | – | −0.07 |
| 36 | Brand | +0.79 | +1.00 | +1.00 | +1.00 | +0.11 | +1.00 | −0.63 |
| 37 | Fizz | +0.78 | +1.00 | +1.00 | +1.00 | +0.12 | – | −0.24 |
| 38 | Rell | +0.78 | +1.00 | +1.00 | +1.00 | +0.14 | +1.00 | −0.75 |
| 39 | Mordekaiser | +0.78 | +1.00 | +1.00 | +1.00 | +0.09 | – | −0.15 |
| 40 | Taric | +0.78 | +1.00 | +1.00 | +1.00 | +0.10 | – | −0.19 |
| 41 | Warwick | +0.78 | +1.00 | +1.00 | +1.00 | +0.13 | – | −0.42 |
| 42 | Aphelios | +0.78 | +1.00 | +1.00 | +1.00 | +0.16 | +1.00 | −0.96 |
| 43 | Yorick | +0.78 | +1.00 | +1.00 | +1.00 | +0.10 | – | −0.33 |
| 44 | Sion | +0.78 | +1.00 | +1.00 | +1.00 | +0.04 | – | −0.17 |
| 45 | Singed | +0.77 | +1.00 | +1.00 | +1.00 | +0.01 | – | −0.07 |
| 46 | Sivir | +0.77 | +1.00 | +1.00 | +1.00 | +0.09 | +1.00 | −0.81 |
| 47 | Samira | +0.77 | +1.00 | +1.00 | +1.00 | +0.00 | +1.00 | −0.56 |
| 48 | Amumu | +0.77 | +1.00 | +1.00 | +1.00 | +0.04 | – | −0.24 |
| 49 | Skarner | +0.77 | +1.00 | +1.00 | +1.00 | −0.02 | – | −0.04 |
| 50 | Shyvana | +0.77 | +1.00 | +1.00 | +1.00 | +0.16 | – | −0.61 |
| 51 | Ivern | +0.77 | +1.00 | +1.00 | +1.00 | +0.10 | +1.00 | −0.93 |
| 52 | Kled | +0.77 | +1.00 | +1.00 | +1.00 | −0.03 | – | −0.06 |
| 53 | Graves | +0.77 | +1.00 | +1.00 | +1.00 | +0.10 | +1.00 | −0.94 |
| 54 | Irelia | +0.77 | +1.00 | +1.00 | +1.00 | +0.17 | – | −0.68 |
| 55 | Darius | +0.77 | +1.00 | +1.00 | +1.00 | +0.19 | – | −0.76 |
| 56 | Riven | +0.76 | +1.00 | +1.00 | +1.00 | +0.18 | – | −0.79 |
| 57 | Illaoi | +0.76 | +1.00 | +1.00 | +1.00 | +0.06 | – | −0.41 |
| 58 | Sett | +0.76 | +1.00 | +1.00 | +1.00 | +0.07 | – | −0.47 |
| 59 | Zac | +0.76 | +1.00 | +1.00 | +1.00 | −0.07 | – | −0.06 |
| 60 | Lillia | +0.76 | +1.00 | +0.95 | +0.95 | +0.10 | +1.00 | −0.58 |
| 61 | Aatrox | +0.76 | +1.00 | +1.00 | +1.00 | +0.24 | – | −1.00 |
| 62 | Dr. Mundo | +0.76 | +1.00 | +1.00 | +1.00 | +0.03 | – | −0.41 |
| 63 | Jax | +0.76 | +1.00 | +1.00 | +1.00 | −0.04 | – | −0.21 |
| 64 | Kai'Sa | +0.76 | +1.00 | +1.00 | +1.00 | +0.05 | +1.00 | −1.00 |
| 65 | Gangplank | +0.76 | +1.00 | +1.00 | +1.00 | +0.04 | – | −0.48 |
| 66 | Camille | +0.76 | +1.00 | +1.00 | +1.00 | +0.05 | – | −0.52 |
| 67 | Viego | +0.76 | +1.00 | +1.00 | +1.00 | +0.15 | – | −0.84 |
| 68 | Diana | +0.75 | +1.00 | +1.00 | +1.00 | +0.06 | – | −0.58 |
| 69 | Cho'Gath | +0.75 | +1.00 | +1.00 | +1.00 | +0.03 | – | −0.52 |
| 70 | Bel'Veth | +0.75 | +1.00 | +1.00 | +1.00 | +0.15 | – | −0.91 |
| 71 | Zaahen | +0.75 | +1.00 | +1.00 | +1.00 | +0.13 | – | −0.90 |
| 72 | Rek'Sai | +0.75 | +1.00 | +1.00 | +1.00 | +0.08 | – | −0.77 |
| 73 | Braum | +0.75 | +1.00 | +1.00 | +1.00 | −0.00 | – | −0.55 |
| 74 | Alistar | +0.75 | +1.00 | +1.00 | +1.00 | −0.01 | – | −0.55 |
| 75 | Tristana | +0.74 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | −0.99 |
| 76 | Wukong | +0.74 | +1.00 | +1.00 | +1.00 | +0.09 | – | −0.95 |
| 77 | Tryndamere | +0.74 | +1.00 | +1.00 | +1.00 | −0.06 | – | −0.56 |
| 78 | Leona | +0.74 | +1.00 | +1.00 | +1.00 | −0.03 | – | −0.65 |
| 79 | Kayn | +0.73 | +1.00 | +1.00 | +1.00 | +0.07 | – | −1.00 |
| 80 | Olaf | +0.73 | +1.00 | +1.00 | +1.00 | +0.01 | – | −0.85 |
| 81 | Ekko | +0.73 | +1.00 | +1.00 | +1.00 | −0.03 | – | −0.75 |
| 82 | Xin Zhao | +0.73 | +1.00 | +1.00 | +1.00 | −0.06 | – | −0.72 |
| 83 | Nautilus | +0.70 | +1.00 | +1.00 | +1.00 | +0.12 | +0.00 | −0.28 |
| 84 | Lulu | +0.70 | +1.00 | +1.00 | +1.00 | +0.18 | +0.00 | −0.49 |
| 85 | Thresh | +0.69 | +1.00 | +0.72 | +1.00 | +0.10 | +0.86 | −0.80 |
| 86 | Kindred | +0.68 | +1.00 | +1.00 | +1.00 | +0.15 | +0.00 | −0.77 |
| 87 | Xayah | +0.59 | +1.00 | +1.00 | +1.00 | +0.25 | −1.00 | −0.93 |
| 88 | Quinn | +0.59 | +1.00 | +1.00 | +0.00 | +0.23 | +1.00 | −0.92 |
| 89 | Elise | +0.59 | +1.00 | +1.00 | +1.00 | +0.11 | −1.00 | −0.63 |
| 90 | Fiddlesticks | +0.58 | +1.00 | +1.00 | +1.00 | +0.14 | −1.00 | −0.73 |
| 91 | Nilah | +0.55 | +1.00 | +1.00 | +0.00 | +0.03 | +1.00 | −1.00 |
| 92 | Jayce | +0.51 | +1.00 | +0.00 | +1.00 | +0.28 | – | −0.58 |
| 93 | Akali | +0.48 | +0.31 | +0.68 | +1.00 | +0.08 | – | −0.50 |
| 94 | Gragas | +0.47 | +1.00 | −0.31 | +1.00 | −0.00 | +1.00 | −0.14 |
| 95 | Rumble | +0.46 | +1.00 | +0.00 | +1.00 | +0.01 | – | −0.81 |
| 96 | Azir | +0.39 | +1.00 | +1.00 | −1.00 | +0.09 | +1.00 | −0.49 |
| 97 | Anivia | +0.38 | +0.73 | +0.31 | +0.63 | +0.02 | +0.22 | −0.52 |
| 98 | K'Sante | +0.36 | +1.00 | +0.00 | +0.00 | +0.30 | +1.00 | −0.70 |
| 99 | Ashe | +0.35 | +1.00 | +0.00 | +0.00 | +0.25 | +1.00 | −0.77 |
| 100 | Ambessa | +0.35 | −1.00 | +1.00 | +1.00 | +0.51 | – | +0.73 |
| 101 | Hwei | +0.34 | +1.00 | +0.00 | +1.00 | +0.06 | −1.00 | −0.43 |
| 102 | Rammus | +0.32 | +1.00 | +1.00 | −1.00 | +0.04 | – | −0.41 |
| 103 | Bard | +0.28 | +1.00 | −1.00 | +1.00 | +0.15 | +1.00 | −0.92 |
| 104 | Yone | +0.24 | +1.00 | +0.00 | +0.00 | +0.06 | – | −0.79 |
| 105 | Pantheon | +0.16 | +0.50 | +0.00 | +0.00 | +0.18 | – | −0.20 |
| 106 | Zilean | +0.12 | +1.00 | +0.00 | −1.00 | +0.09 | +1.00 | −0.82 |
| 107 | Aurora | +0.10 | +1.00 | −1.00 | +0.00 | +0.12 | +1.00 | −0.29 |
| 108 | Ziggs | +0.10 | +1.00 | −1.00 | +0.00 | +0.12 | +1.00 | −0.43 |
| 109 | Annie | +0.09 | −1.00 | +1.00 | +1.00 | +0.16 | −1.00 | −0.64 |
| 110 | Lissandra | +0.08 | +1.00 | −1.00 | +0.00 | +0.09 | +1.00 | −0.72 |
| 111 | Veigar | +0.06 | −0.31 | −0.66 | +1.00 | +0.10 | +1.00 | −0.32 |
| 112 | Ezreal | +0.01 | +0.96 | −0.69 | −0.69 | +0.09 | +1.00 | −0.60 |
| 113 | Karthus | +0.01 | +0.00 | +0.00 | +0.00 | +0.20 | +0.00 | −0.45 |
| 114 | Locke | −0.04 | +1.00 | −1.00 | +0.00 | −0.02 | – | −0.67 |
| 115 | Naafiri | −0.04 | +0.00 | +0.00 | +0.00 | +0.04 | – | −0.87 |
| 116 | Zoe | −0.10 | +1.00 | −1.00 | −1.00 | +0.11 | +1.00 | −0.40 |
| 117 | Milio | −0.12 | +1.00 | −1.00 | −1.00 | +0.14 | +1.00 | −0.93 |
| 118 | Zeri | −0.14 | +1.00 | −1.00 | −1.00 | +0.07 | +1.00 | −0.92 |
| 119 | Rengar | −0.14 | +1.00 | −1.00 | −1.00 | +0.48 | – | +0.06 |
| 120 | Jinx | −0.18 | +0.23 | −1.00 | −0.20 | +0.11 | +0.61 | −0.41 |
| 121 | Kassadin | −0.22 | +1.00 | −1.00 | −1.00 | +0.12 | – | −0.22 |
| 122 | Soraka | −0.22 | −1.00 | −1.00 | +1.00 | +0.01 | +0.96 | −0.29 |
| 123 | Jhin | −0.22 | −1.00 | −0.94 | +1.00 | −0.03 | +1.00 | −0.60 |
| 124 | Briar | −0.25 | −0.13 | −0.34 | −0.34 | −0.08 | – | −0.59 |
| 125 | Mel | −0.30 | +0.95 | −1.00 | −1.00 | +0.19 | −1.00 | −0.43 |
| 126 | Viktor | −0.30 | +1.00 | −1.00 | −1.00 | +0.08 | −1.00 | −0.33 |
| 127 | Caitlyn | −0.31 | +1.00 | −1.00 | −1.00 | +0.14 | −1.00 | −0.67 |
| 128 | Morgana | −0.42 | −1.00 | −1.00 | +0.00 | +0.17 | +1.00 | −0.88 |
| 129 | Varus | −0.42 | −1.00 | −1.00 | +0.00 | +0.06 | +1.00 | −0.66 |
| 130 | Smolder | −0.43 | +0.50 | −1.00 | −1.00 | +0.28 | −1.00 | −0.91 |
| 131 | Lux | −0.51 | −1.00 | −1.00 | +0.00 | +0.16 | +0.00 | −0.76 |
| 132 | Vi | −0.52 | +0.00 | −1.00 | −1.00 | +0.02 | – | −0.43 |
| 133 | Sona | −0.57 | −1.00 | +0.00 | −1.00 | +0.10 | −1.00 | −0.66 |
| 134 | Yunara | −0.57 | −0.08 | −1.00 | −1.00 | +0.28 | −1.00 | −0.86 |
| 135 | Vel'Koz | −0.59 | −1.00 | −1.00 | −0.04 | +0.32 | −1.00 | −0.61 |
| 136 | Malzahar | −0.61 | −1.00 | −1.00 | −1.00 | +0.08 | +1.00 | −0.45 |
| 137 | Lucian | −0.62 | −1.00 | −1.00 | −1.00 | +0.15 | +1.00 | −0.95 |
| 138 | Vex | −0.63 | −1.00 | −1.00 | −0.06 | +0.06 | −1.00 | −0.62 |
| 139 | Nami | −0.66 | −0.38 | −1.00 | −1.00 | +0.10 | −0.99 | −0.72 |
| 140 | Corki | −0.72 | −1.00 | −1.00 | −1.00 | +0.17 | +0.00 | −0.85 |
| 141 | Aurelion Sol | −0.72 | −1.00 | −1.00 | −1.00 | +0.55 | −1.00 | −0.12 |
| 142 | Jarvan IV | −0.77 | −1.00 | −1.00 | −1.00 | +0.13 | – | −0.21 |
| 143 | Kha'Zix | −0.78 | −1.00 | −1.00 | −1.00 | −0.09 | – | +0.27 |
| 144 | Hecarim | −0.78 | −1.00 | −1.00 | −1.00 | +0.11 | – | −0.37 |
| 145 | Shaco | −0.78 | −1.00 | −1.00 | −1.00 | +0.07 | – | −0.25 |
| 146 | Taliyah | −0.79 | −1.00 | −1.00 | −1.00 | +0.12 | −1.00 | −0.14 |
| 147 | Ryze | −0.79 | −1.00 | −1.00 | −1.00 | +0.16 | −1.00 | −0.27 |
| 148 | Ahri | −0.80 | −1.00 | −1.00 | −1.00 | +0.09 | −1.00 | −0.18 |
| 149 | Sylas | −0.80 | −1.00 | −1.00 | −1.00 | +0.16 | – | −0.84 |
| 150 | Nunu & Willump | −0.80 | −1.00 | −1.00 | −1.00 | +0.02 | – | −0.43 |
| 151 | Galio | −0.80 | −1.00 | −1.00 | −1.00 | +0.07 | – | −0.60 |
| 152 | Akshan | −0.80 | −1.00 | −1.00 | −1.00 | +0.17 | −1.00 | −0.58 |
| 153 | Senna | −0.81 | −1.00 | −1.00 | −1.00 | +0.20 | −1.00 | −0.73 |
| 154 | Zyra | −0.81 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.25 |
| 155 | Miss Fortune | −0.81 | −1.00 | −1.00 | −1.00 | +0.22 | −1.00 | −0.91 |
| 156 | Yuumi | −0.81 | −1.00 | −1.00 | −1.00 | +0.17 | −1.00 | −0.73 |
| 157 | Janna | −0.81 | −1.00 | −1.00 | −1.00 | +0.17 | −1.00 | −0.78 |
| 158 | Evelynn | −0.81 | −1.00 | −1.00 | −1.00 | +0.05 | – | −0.81 |
| 159 | Blitzcrank | −0.82 | −1.00 | −1.00 | −1.00 | +0.09 | −1.00 | −0.57 |
| 160 | Renata Glasc | −0.82 | −1.00 | −1.00 | −1.00 | +0.21 | −1.00 | −1.00 |
| 161 | Twitch | −0.82 | −1.00 | −1.00 | −1.00 | +0.10 | −1.00 | −0.67 |
| 162 | Draven | −0.82 | −1.00 | −1.00 | −1.00 | +0.13 | −1.00 | −0.79 |
| 163 | Syndra | −0.82 | −1.00 | −1.00 | −1.00 | +0.12 | −1.00 | −0.81 |
| 164 | Vladimir | −0.82 | −1.00 | −1.00 | −1.00 | −0.02 | −1.00 | −0.39 |
| 165 | Nidalee | −0.82 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.67 |
| 166 | Xerath | −0.82 | −1.00 | −1.00 | −1.00 | +0.10 | −1.00 | −0.77 |
| 167 | Seraphine | −0.83 | −1.00 | −1.00 | −1.00 | +0.12 | −1.00 | −0.91 |
| 168 | Katarina | −0.83 | −1.00 | −1.00 | −1.00 | −0.05 | – | −0.75 |
| 169 | Qiyana | −0.83 | −1.00 | −1.00 | −1.00 | −0.03 | – | −0.87 |
| 170 | Talon | −0.84 | −1.00 | −1.00 | −1.00 | −0.09 | – | −0.78 |
| 171 | LeBlanc | −0.84 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | −0.68 |
| 172 | Pyke | −0.86 | −1.00 | −1.00 | −1.00 | −0.09 | −1.00 | −0.94 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Zed's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Zed's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Zed` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Kayle (net +1.02)

- **0.90** invulnerable: Divine Judgment makes Kayle invulnerable to Zed's Death Mark. Invulnerable for 2.5 s, long enough to use ahead of Death Mark. (Kayle R Divine Judgment → Zed R Death Mark)
- **0.24** range: Kayle's basic attacks reach 500 units farther than Zed's (625 vs 125 attack range). Zed closes the gap with Death Mark, Living Shadow. (Kayle basic attacks → Zed basic attacks)
- Watch out: Death Mark makes Zed untargetable, dodging Kayle's Starfire Spellblade.

#### 2. Sivir (net +0.76)

- **0.45** spell shield: Spell Shield's spell shield blocks part of Zed's Death Mark. Spell shield for 1.5 s, long enough to use ahead of Death Mark. A spell shield blocks only the first enemy ability that reaches it. Spell shield will only block the mark's application. They will not prevent Zed from initiating Death Mark against the target nor block the detonation from a mark that is already applied. (Sivir E Spell Shield → Zed R Death Mark)
- **0.31** range: Sivir's basic attacks reach 375 units farther than Zed's (500 vs 125 attack range). Zed closes the gap with Death Mark, Living Shadow. (Sivir basic attacks → Zed basic attacks)

#### 3. Xayah (net +0.73)

- **0.90** untargetable: Featherstorm makes Xayah untargetable, dodging Zed's Death Mark. Untargetable for 1.5 s, long enough to use ahead of Death Mark. (Xayah R Featherstorm → Zed R Death Mark)
- **0.26** range: Xayah's basic attacks reach 400 units farther than Zed's (525 vs 125 attack range). Zed closes the gap with Death Mark, Living Shadow. (Xayah basic attacks → Zed basic attacks)
- Watch out: Death Mark makes Zed untargetable, dodging Xayah's Featherstorm.

#### 4. Vladimir (net +0.59)

- **0.90** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Zed's Death Mark. Untargetable for 2 s, long enough to use ahead of Death Mark. (Vladimir W Sanguine Pool → Zed R Death Mark)
- **0.12** range: Vladimir's basic attacks reach 325 units farther than Zed's (450 vs 125 attack range). Zed closes the gap with Death Mark, Living Shadow. (Vladimir basic attacks → Zed basic attacks)
- Watch out: Death Mark makes Zed untargetable, dodging Vladimir's Hemoplague.

#### 5. Bard (net +0.39)

- **0.90** untargetable: Tempered Fate makes Bard untargetable, dodging Zed's Death Mark. Untargetable for 2.5 s, long enough to use ahead of Death Mark. (Bard R Tempered Fate → Zed R Death Mark)
- **0.24** range: Bard's basic attacks reach 375 units farther than Zed's (500 vs 125 attack range). Zed closes the gap with Death Mark, Living Shadow. (Bard basic attacks → Zed basic attacks)
- Watch out: Death Mark makes Zed untargetable, dodging Bard's Tempered Fate.

#### 6. Master Yi (net +0.39)

- **0.54** untargetable: Alpha Strike makes Master Yi untargetable, dodging Zed's Death Mark. Untargetable for ?; Death Mark lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. (Master Yi Q Alpha Strike → Zed R Death Mark)
- **0.06** cc immunity: Highlander makes Master Yi immune to Zed's Shadow Slash (slow). Highlander lasts 7 s on a 85 s cooldown. (Master Yi R Highlander → Zed E Shadow Slash)
- **0.05** cleanse: Highlander cleanses Zed's Shadow Slash (slow) after it lands. 85 s cooldown; usable while crowd controlled. (Master Yi R Highlander → Zed E Shadow Slash)
- Watch out: Death Mark makes Zed untargetable, dodging Master Yi's Alpha Strike.

#### 7. Aurora (net +0.31)

- **0.54** untargetable: Between Worlds makes Aurora untargetable, dodging Zed's Death Mark. Untargetable for 0.4 s; Death Mark lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. Does not destroy inbound projectiles. (Aurora R Between Worlds → Zed R Death Mark)
- **0.19** range: Aurora's basic attacks reach 425 units farther than Zed's (550 vs 125 attack range). Zed closes the gap with Death Mark, Living Shadow. (Aurora basic attacks → Zed basic attacks)
- Watch out: Death Mark makes Zed untargetable, dodging Aurora's Between Worlds.

#### 8. Fiora (net +0.30)

- **0.54** parry: Riposte parries Zed's Death Mark. Parry for 0.75 s; Death Mark lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. (Fiora W Riposte → Zed R Death Mark)
- **0.07** attack speed slow: Riposte cuts Zed's attack speed by 25% for 2 s. 2 s on a 16 s cooldown. (Fiora W Riposte → Zed basic attacks)
- Watch out: Death Mark makes Zed untargetable, dodging Fiora's Riposte.

#### 9. Twitch (net +0.29)

- **0.29** range: Twitch's basic attacks reach 425 units farther than Zed's (550 vs 125 attack range). Zed closes the gap with Death Mark, Living Shadow. (Twitch basic attacks → Zed basic attacks)

#### 10. Kai'Sa (net +0.26)

- **0.26** range: Kai'Sa's basic attacks reach 400 units farther than Zed's (525 vs 125 attack range). Zed closes the gap with Death Mark, Living Shadow. (Kai'Sa basic attacks → Zed basic attacks)

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Kayle | +1.02 | 1.14 | 0.12 |  |
| 2 | Sivir | +0.76 | 0.76 | 0.00 |  |
| 3 | Xayah | +0.73 | 1.16 | 0.43 |  |
| 4 | Vladimir | +0.59 | 1.02 | 0.43 |  |
| 5 | Bard | +0.39 | 1.14 | 0.75 |  |
| 6 | Master Yi | +0.39 | 0.63 | 0.24 |  |
| 7 | Aurora | +0.31 | 0.73 | 0.42 |  |
| 8 | Fiora | +0.30 | 0.58 | 0.28 |  |
| 9 | Twitch | +0.29 | 0.29 | 0.00 |  |
| 10 | Kai'Sa | +0.26 | 0.26 | 0.00 |  |
| 11 | Lissandra | +0.25 | 1.05 | 0.80 |  |
| 12 | Pantheon | +0.25 | 0.90 | 0.65 |  |
| 13 | Yunara | +0.24 | 0.24 | 0.00 |  |
| 14 | Yuumi | +0.20 | 0.75 | 0.55 |  |
| 15 | Teemo | +0.20 | 0.60 | 0.40 |  |
| 16 | Singed | +0.12 | 0.54 | 0.42 | grounding (Mega Adhesive) |
| 17 | Kindred | +0.11 | 0.31 | 0.20 |  |
| 18 | Twisted Fate | +0.11 | 0.29 | 0.18 |  |
| 19 | Kayn | +0.10 | 0.54 | 0.44 |  |
| 20 | Samira | +0.10 | 0.45 | 0.35 |  |
| 21 | Gwen | +0.06 | 0.54 | 0.48 |  |
| 22 | Shaco | +0.04 | 0.54 | 0.50 |  |
| 23 | Milio | +0.01 | 0.33 | 0.32 |  |
| 24 | Nasus | +0.01 | 0.29 | 0.28 |  |
| 25 | Tryndamere | 0.00 | 0.00 | 0.00 |  |
| 26 | Zilean | -0.01 | 0.22 | 0.23 |  |
| 27 | Nidalee | -0.02 | 0.20 | 0.22 |  |
| 28 | Quinn | -0.05 | 0.26 | 0.31 |  |
| 29 | Rek'Sai | -0.06 | 0.90 | 0.96 |  |
| 30 | Lulu | -0.06 | 0.51 | 0.57 |  |
| 31 | Corki | -0.07 | 0.22 | 0.29 |  |
| 32 | Kog'Maw | -0.08 | 0.18 | 0.26 |  |
| 33 | Zoe | -0.12 | 0.22 | 0.34 |  |
| 34 | Dr. Mundo | -0.12 | 0.00 | 0.12 |  |
| 35 | Xin Zhao | -0.13 | 0.90 | 1.03 |  |
| 36 | Olaf | -0.14 | 0.06 | 0.20 |  |
| 37 | Mel | -0.15 | 0.43 | 0.58 |  |
| 38 | Zeri | -0.16 | 0.29 | 0.45 |  |
| 39 | LeBlanc | -0.16 | 0.15 | 0.31 |  |
| 40 | Soraka | -0.17 | 0.18 | 0.35 |  |
| 41 | Cassiopeia | -0.19 | 0.68 | 0.87 | grounding (Miasma) |
| 42 | Vayne | -0.19 | 0.29 | 0.48 |  |
| 43 | Taric | -0.20 | 0.00 | 0.20 |  |
| 44 | Shen | -0.23 | 0.29 | 0.52 |  |
| 45 | Akshan | -0.23 | 0.22 | 0.45 |  |
| 46 | Miss Fortune | -0.23 | 0.22 | 0.45 |  |
| 47 | Jayce | -0.23 | 0.20 | 0.43 |  |
| 48 | Udyr | -0.23 | 0.10 | 0.33 |  |
| 49 | Nilah | -0.26 | 0.35 | 0.61 |  |
| 50 | Camille | -0.27 | 0.54 | 0.81 |  |
| 51 | Yorick | -0.27 | 0.00 | 0.27 |  |
| 52 | Elise | -0.28 | 0.22 | 0.50 |  |
| 53 | Jinx | -0.28 | 0.19 | 0.47 |  |
| 54 | Ryze | -0.28 | 0.16 | 0.44 |  |
| 55 | Karma | -0.28 | 0.15 | 0.43 |  |
| 56 | Vel'Koz | -0.29 | 0.18 | 0.47 |  |
| 57 | Fizz | -0.30 | 0.54 | 0.84 |  |
| 58 | Heimerdinger | -0.31 | 0.19 | 0.50 |  |
| 59 | Lux | -0.32 | 0.19 | 0.51 |  |
| 60 | Xerath | -0.32 | 0.18 | 0.50 |  |
| 61 | Ivern | -0.32 | 0.13 | 0.45 |  |
| 62 | Katarina | -0.32 | 0.00 | 0.32 |  |
| 63 | Yasuo | -0.34 | 0.28 | 0.62 |  |
| 64 | Kha'Zix | -0.34 | 0.00 | 0.34 |  |
| 65 | Sylas | -0.34 | 0.00 | 0.34 |  |
| 66 | Malzahar | -0.36 | 0.21 | 0.57 |  |
| 67 | Kalista | -0.37 | 0.27 | 0.64 |  |
| 68 | Ashe | -0.37 | 0.24 | 0.61 |  |
| 69 | Graves | -0.37 | 0.16 | 0.53 |  |
| 70 | Lucian | -0.38 | 0.24 | 0.62 |  |
| 71 | Sion | -0.39 | 0.06 | 0.45 |  |
| 72 | Ezreal | -0.40 | 0.22 | 0.62 |  |
| 73 | Gnar | -0.40 | 0.22 | 0.62 |  |
| 74 | Rengar | -0.41 | 0.06 | 0.47 |  |
| 75 | Braum | -0.42 | 0.38 | 0.80 |  |
| 76 | Anivia | -0.42 | 0.16 | 0.58 |  |
| 77 | Karthus | -0.42 | 0.13 | 0.55 |  |
| 78 | Aatrox | -0.42 | 0.00 | 0.42 |  |
| 79 | Varus | -0.43 | 0.18 | 0.61 |  |
| 80 | Veigar | -0.43 | 0.16 | 0.59 |  |
| 81 | Caitlyn | -0.44 | 0.24 | 0.68 |  |
| 82 | Draven | -0.44 | 0.24 | 0.68 |  |
| 83 | Jax | -0.45 | 0.31 | 0.76 |  |
| 84 | Smolder | -0.45 | 0.22 | 0.67 |  |
| 85 | Janna | -0.46 | 0.24 | 0.70 |  |
| 86 | Nunu & Willump | -0.46 | 0.14 | 0.60 |  |
| 87 | Garen | -0.46 | 0.11 | 0.57 |  |
| 88 | Viktor | -0.47 | 0.22 | 0.69 |  |
| 89 | Ziggs | -0.47 | 0.18 | 0.65 |  |
| 90 | Fiddlesticks | -0.47 | 0.13 | 0.60 |  |
| 91 | Rumble | -0.48 | 0.00 | 0.48 |  |
| 92 | Talon | -0.48 | 0.00 | 0.48 |  |
| 93 | Kennen | -0.49 | 0.19 | 0.68 |  |
| 94 | Morgana | -0.51 | 0.20 | 0.71 |  |
| 95 | Maokai | -0.52 | 0.54 | 1.06 |  |
| 96 | Vex | -0.52 | 0.18 | 0.70 |  |
| 97 | Blitzcrank | -0.52 | 0.00 | 0.52 |  |
| 98 | Riven | -0.52 | 0.00 | 0.52 |  |
| 99 | Shyvana | -0.52 | 0.00 | 0.52 |  |
| 100 | Syndra | -0.53 | 0.15 | 0.68 |  |
| 101 | Alistar | -0.53 | 0.05 | 0.58 |  |
| 102 | Evelynn | -0.54 | 0.54 | 1.08 |  |
| 103 | Brand | -0.54 | 0.15 | 0.69 |  |
| 104 | Kassadin | -0.54 | 0.00 | 0.54 |  |
| 105 | Nocturne | -0.55 | 0.45 | 1.00 |  |
| 106 | Aurelion Sol | -0.55 | 0.15 | 0.70 |  |
| 107 | Bel'Veth | -0.56 | 0.00 | 0.56 |  |
| 108 | Senna | -0.57 | 0.22 | 0.79 |  |
| 109 | Jhin | -0.57 | 0.18 | 0.75 |  |
| 110 | Illaoi | -0.57 | 0.00 | 0.57 |  |
| 111 | Renekton | -0.57 | 0.00 | 0.57 |  |
| 112 | Sona | -0.59 | 0.27 | 0.86 |  |
| 113 | Gangplank | -0.59 | 0.06 | 0.65 |  |
| 114 | Wukong | -0.59 | 0.00 | 0.59 |  |
| 115 | Annie | -0.60 | 0.15 | 0.75 |  |
| 116 | Hwei | -0.60 | 0.15 | 0.75 |  |
| 117 | Warwick | -0.61 | 0.04 | 0.65 |  |
| 118 | Lee Sin | -0.61 | 0.00 | 0.61 |  |
| 119 | Tristana | -0.62 | 0.24 | 0.86 |  |
| 120 | Orianna | -0.62 | 0.18 | 0.80 |  |
| 121 | Swain | -0.63 | 0.14 | 0.77 |  |
| 122 | Thresh | -0.63 | 0.13 | 0.76 |  |
| 123 | Mordekaiser | -0.64 | 0.07 | 0.71 |  |
| 124 | Azir | -0.66 | 0.18 | 0.84 |  |
| 125 | Cho'Gath | -0.66 | 0.00 | 0.66 |  |
| 126 | Irelia | -0.67 | 0.03 | 0.70 |  |
| 127 | Locke | -0.67 | 0.00 | 0.67 |  |
| 128 | Aphelios | -0.68 | 0.32 | 1.00 |  |
| 129 | Akali | -0.68 | 0.00 | 0.68 |  |
| 130 | Darius | -0.69 | 0.00 | 0.69 |  |
| 131 | Trundle | -0.69 | 0.00 | 0.69 |  |
| 132 | Renata Glasc | -0.72 | 0.26 | 0.98 |  |
| 133 | Ahri | -0.72 | 0.15 | 0.87 |  |
| 134 | Sett | -0.72 | 0.00 | 0.72 |  |
| 135 | Lillia | -0.73 | 0.07 | 0.80 |  |
| 136 | Skarner | -0.75 | 0.07 | 0.82 |  |
| 137 | Zyra | -0.76 | 0.16 | 0.92 |  |
| 138 | Neeko | -0.76 | 0.15 | 0.91 |  |
| 139 | Diana | -0.76 | 0.00 | 0.76 |  |
| 140 | Rammus | -0.77 | 0.29 | 1.06 |  |
| 141 | Urgot | -0.77 | 0.10 | 0.87 |  |
| 142 | Seraphine | -0.78 | 0.19 | 0.97 |  |
| 143 | Ekko | -0.79 | 0.00 | 0.79 |  |
| 144 | Naafiri | -0.79 | 0.00 | 0.79 |  |
| 145 | Nami | -0.86 | 0.15 | 1.01 |  |
| 146 | Galio | -0.87 | 0.00 | 0.87 |  |
| 147 | Leona | -0.88 | 0.00 | 0.88 |  |
| 148 | Nautilus | -0.89 | 0.00 | 0.89 |  |
| 149 | Rakan | -0.90 | 0.08 | 0.98 |  |
| 150 | Gragas | -0.93 | 0.00 | 0.93 |  |
| 151 | Malphite | -0.94 | 0.19 | 1.13 |  |
| 152 | Tahm Kench | -0.96 | 0.00 | 0.96 |  |
| 153 | Zaahen | -0.97 | 0.03 | 1.00 |  |
| 154 | Pyke | -0.97 | 0.00 | 0.97 |  |
| 155 | Poppy | -0.99 | 0.00 | 0.99 |  |
| 156 | Ambessa | -1.00 | 0.00 | 1.00 |  |
| 157 | Taliyah | -1.02 | 0.18 | 1.20 |  |
| 158 | Kled | -1.04 | 0.12 | 1.16 |  |
| 159 | Amumu | -1.04 | 0.00 | 1.04 |  |
| 160 | Viego | -1.05 | 0.06 | 1.11 |  |
| 161 | Zac | -1.05 | 0.00 | 1.05 |  |
| 162 | Qiyana | -1.06 | 0.00 | 1.06 |  |
| 163 | Rell | -1.06 | 0.00 | 1.06 |  |
| 164 | Sejuani | -1.07 | 0.00 | 1.07 |  |
| 165 | Volibear | -1.09 | 0.00 | 1.09 |  |
| 166 | Yone | -1.09 | 0.00 | 1.09 |  |
| 167 | Vi | -1.10 | 0.00 | 1.10 |  |
| 168 | Briar | -1.11 | 0.00 | 1.11 |  |
| 169 | Hecarim | -1.12 | 0.00 | 1.12 |  |
| 170 | Jarvan IV | -1.12 | 0.00 | 1.12 |  |
| 171 | K'Sante | -1.20 | 0.00 | 1.20 |  |
| 172 | Ornn | -1.27 | 0.00 | 1.27 |  |

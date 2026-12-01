# Counters to Lux (patch 26.21)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Lux: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Lux wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Lux --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Rengar | +0.89 | +1.00 | +1.00 | +1.00 | +0.43 | +1.00 | +0.51 |
| 2 | Gangplank | +0.86 | +1.00 | +1.00 | +1.00 | +0.11 | +1.00 | +0.93 |
| 3 | Poppy | +0.86 | +1.00 | +1.00 | +1.00 | +0.26 | +1.00 | +0.39 |
| 4 | Master Yi | +0.85 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | +0.96 |
| 5 | Fiora | +0.85 | +1.00 | +1.00 | +1.00 | +0.12 | +1.00 | +0.56 |
| 6 | Sylas | +0.84 | +1.00 | +1.00 | +1.00 | +0.18 | +1.00 | +0.33 |
| 7 | Gragas | +0.84 | +1.00 | +1.00 | +1.00 | +0.09 | +1.00 | +0.46 |
| 8 | Yorick | +0.83 | +1.00 | +1.00 | +1.00 | −0.08 | +1.00 | +0.95 |
| 9 | Shyvana | +0.83 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.80 |
| 10 | Zeri | +0.83 | +1.00 | +1.00 | +1.00 | +0.07 | – | +0.80 |
| 11 | Riven | +0.83 | +1.00 | +1.00 | +1.00 | +0.05 | +1.00 | +0.50 |
| 12 | Diana | +0.83 | +1.00 | +1.00 | +1.00 | +0.15 | +1.00 | +0.13 |
| 13 | Nocturne | +0.83 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | +0.76 |
| 14 | Volibear | +0.83 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | +0.72 |
| 15 | Kassadin | +0.83 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | +0.41 |
| 16 | Olaf | +0.83 | +1.00 | +1.00 | +1.00 | −0.14 | +1.00 | +0.93 |
| 17 | K'Sante | +0.83 | +1.00 | +1.00 | +1.00 | −0.08 | +1.00 | +0.75 |
| 18 | Bel'Veth | +0.83 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | +0.56 |
| 19 | Vel'Koz | +0.83 | +1.00 | +1.00 | +1.00 | +0.27 | – | +0.05 |
| 20 | Tristana | +0.82 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | +0.48 |
| 21 | Nasus | +0.82 | +1.00 | +1.00 | +1.00 | −0.08 | +1.00 | +0.65 |
| 22 | Yasuo | +0.82 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | +0.36 |
| 23 | Irelia | +0.82 | +1.00 | +1.00 | +1.00 | +0.07 | +0.90 | +0.36 |
| 24 | Jax | +0.82 | +1.00 | +1.00 | +1.00 | −0.00 | +1.00 | +0.39 |
| 25 | Graves | +0.82 | +1.00 | +1.00 | +1.00 | +0.18 | +1.00 | −0.16 |
| 26 | Pantheon | +0.82 | +1.00 | +1.00 | +1.00 | +0.10 | +1.00 | +0.06 |
| 27 | Wukong | +0.82 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | +0.50 |
| 28 | Jayce | +0.81 | +1.00 | +1.00 | +1.00 | −0.02 | +0.95 | +0.46 |
| 29 | Udyr | +0.81 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | +0.47 |
| 30 | Trundle | +0.81 | +1.00 | +1.00 | +1.00 | −0.23 | +1.00 | +0.95 |
| 31 | Dr. Mundo | +0.81 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | +0.42 |
| 32 | Ashe | +0.81 | +1.00 | +1.00 | +1.00 | +0.04 | – | +0.49 |
| 33 | Rakan | +0.81 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | +0.35 |
| 34 | Gwen | +0.81 | +1.00 | +1.00 | +1.00 | −0.17 | +1.00 | +0.65 |
| 35 | Zed | +0.81 | +1.00 | +1.00 | +1.00 | −0.15 | +1.00 | +0.59 |
| 36 | Galio | +0.81 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | +0.17 |
| 37 | Fizz | +0.80 | +1.00 | +1.00 | +1.00 | −0.10 | +1.00 | +0.41 |
| 38 | Renekton | +0.80 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | +0.10 |
| 39 | Miss Fortune | +0.80 | +1.00 | +1.00 | +1.00 | +0.06 | – | +0.28 |
| 40 | Orianna | +0.80 | +1.00 | +1.00 | +1.00 | −0.01 | – | +0.47 |
| 41 | Tryndamere | +0.80 | +1.00 | +1.00 | +1.00 | −0.14 | +1.00 | +0.44 |
| 42 | Vayne | +0.80 | +1.00 | +1.00 | +1.00 | −0.02 | – | +0.49 |
| 43 | Xin Zhao | +0.80 | +1.00 | +1.00 | +1.00 | +0.02 | +1.00 | −0.05 |
| 44 | Twitch | +0.80 | +1.00 | +1.00 | +1.00 | +0.04 | – | +0.28 |
| 45 | Gnar | +0.80 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.09 |
| 46 | Yunara | +0.80 | +1.00 | +1.00 | +1.00 | +0.04 | – | +0.23 |
| 47 | Tahm Kench | +0.80 | +0.98 | +0.98 | +1.00 | +0.07 | +0.99 | −0.03 |
| 48 | Kayle | +0.79 | +1.00 | +1.00 | +1.00 | +0.06 | – | +0.14 |
| 49 | Annie | +0.79 | +1.00 | +1.00 | +1.00 | +0.03 | – | +0.22 |
| 50 | Xayah | +0.79 | +1.00 | +1.00 | +1.00 | −0.01 | – | +0.33 |
| 51 | Singed | +0.79 | +1.00 | +1.00 | +1.00 | −0.14 | +1.00 | +0.29 |
| 52 | Varus | +0.79 | +1.00 | +1.00 | +1.00 | +0.01 | – | +0.22 |
| 53 | Heimerdinger | +0.79 | +1.00 | +1.00 | +1.00 | +0.04 | – | +0.15 |
| 54 | Ziggs | +0.79 | +1.00 | +1.00 | +1.00 | +0.08 | – | +0.00 |
| 55 | Briar | +0.79 | +1.00 | +1.00 | +1.00 | −0.18 | +1.00 | +0.35 |
| 56 | Sejuani | +0.79 | +1.00 | +1.00 | +1.00 | −0.12 | +1.00 | +0.18 |
| 57 | Corki | +0.79 | +1.00 | +1.00 | +1.00 | +0.06 | – | +0.03 |
| 58 | Zaahen | +0.79 | +1.00 | +0.72 | +1.00 | +0.15 | +1.00 | +0.73 |
| 59 | Sona | +0.79 | +1.00 | +1.00 | +1.00 | −0.01 | – | +0.24 |
| 60 | Lillia | +0.79 | +0.98 | +0.98 | +1.00 | −0.04 | +0.89 | +0.30 |
| 61 | Teemo | +0.79 | +1.00 | +1.00 | +1.00 | +0.01 | – | +0.16 |
| 62 | Azir | +0.79 | +1.00 | +1.00 | +1.00 | −0.02 | – | +0.22 |
| 63 | Jhin | +0.79 | +1.00 | +1.00 | +1.00 | +0.08 | – | −0.09 |
| 64 | Fiddlesticks | +0.79 | +1.00 | +1.00 | +1.00 | −0.01 | – | +0.19 |
| 65 | Lulu | +0.79 | +1.00 | +1.00 | +1.00 | +0.02 | – | +0.08 |
| 66 | Aphelios | +0.78 | +1.00 | +1.00 | +1.00 | +0.04 | – | +0.01 |
| 67 | Kog'Maw | +0.78 | +1.00 | +1.00 | +1.00 | −0.01 | – | +0.12 |
| 68 | Kennen | +0.78 | +1.00 | +1.00 | +1.00 | −0.16 | – | +0.57 |
| 69 | Hwei | +0.78 | +1.00 | +1.00 | +1.00 | +0.00 | – | +0.05 |
| 70 | Swain | +0.78 | +1.00 | +1.00 | +1.00 | +0.01 | – | +0.03 |
| 71 | Jinx | +0.78 | +1.00 | +1.00 | +1.00 | +0.02 | – | −0.10 |
| 72 | Smolder | +0.78 | +1.00 | +1.00 | +1.00 | −0.05 | – | +0.12 |
| 73 | Draven | +0.77 | +1.00 | +1.00 | +1.00 | −0.03 | – | +0.01 |
| 74 | Lucian | +0.77 | +1.00 | +1.00 | +1.00 | −0.07 | – | +0.11 |
| 75 | Zoe | +0.77 | +1.00 | +1.00 | +1.00 | −0.05 | – | +0.06 |
| 76 | Anivia | +0.77 | +1.00 | +1.00 | +1.00 | −0.12 | – | +0.21 |
| 77 | Akshan | +0.77 | +1.00 | +1.00 | +1.00 | −0.04 | – | −0.04 |
| 78 | Ivern | +0.77 | +1.00 | +1.00 | +1.00 | −0.08 | – | +0.04 |
| 79 | Kalista | +0.76 | +1.00 | +1.00 | +1.00 | −0.02 | – | −0.17 |
| 80 | Kindred | +0.76 | +1.00 | +1.00 | +1.00 | −0.09 | – | −0.00 |
| 81 | Neeko | +0.76 | +1.00 | +1.00 | +1.00 | −0.08 | – | −0.10 |
| 82 | Twisted Fate | +0.75 | +1.00 | +1.00 | +1.00 | −0.02 | – | −0.36 |
| 83 | Zac | +0.75 | +1.00 | +1.00 | +1.00 | −0.23 | +0.98 | −0.18 |
| 84 | Caitlyn | +0.75 | +0.91 | +0.92 | +1.00 | +0.01 | +0.99 | −0.08 |
| 85 | Kai'Sa | +0.75 | +1.00 | +1.00 | +1.00 | −0.14 | – | −0.10 |
| 86 | Quinn | +0.75 | +1.00 | +1.00 | +1.00 | −0.07 | – | −0.32 |
| 87 | Samira | +0.73 | +0.88 | +0.89 | +1.00 | +0.01 | – | +0.27 |
| 88 | Rumble | +0.72 | +0.99 | +0.99 | +1.00 | −0.10 | +0.26 | +0.33 |
| 89 | Cassiopeia | +0.71 | +0.69 | +1.00 | +1.00 | −0.00 | – | +0.31 |
| 90 | Maokai | +0.69 | +1.00 | +1.00 | +1.00 | −0.04 | +0.06 | −0.13 |
| 91 | Alistar | +0.68 | +1.00 | +0.48 | +1.00 | +0.02 | +1.00 | +0.05 |
| 92 | Bard | +0.66 | +0.70 | +1.00 | +1.00 | −0.15 | – | −0.15 |
| 93 | Malphite | +0.65 | +1.00 | +1.00 | +0.15 | +0.05 | +1.00 | +0.30 |
| 94 | Viego | +0.64 | +0.46 | +1.00 | +1.00 | −0.14 | +0.82 | +0.30 |
| 95 | Sion | +0.62 | +0.41 | +0.86 | +1.00 | −0.11 | +0.91 | +0.46 |
| 96 | Kled | +0.61 | +1.00 | +1.00 | +0.08 | −0.03 | +1.00 | +0.08 |
| 97 | Lee Sin | +0.60 | +1.00 | +1.00 | +1.00 | −0.07 | −0.93 | +0.13 |
| 98 | Milio | +0.59 | +0.76 | +1.00 | +0.40 | +0.06 | – | +0.01 |
| 99 | Braum | +0.58 | +0.34 | +0.80 | +1.00 | −0.05 | +0.92 | +0.24 |
| 100 | Soraka | +0.57 | +1.00 | +0.31 | +1.00 | +0.03 | – | −0.36 |
| 101 | Mordekaiser | +0.56 | +0.30 | +0.79 | +1.00 | −0.12 | +0.93 | +0.23 |
| 102 | Brand | +0.53 | +0.75 | +0.40 | +1.00 | −0.02 | – | −0.21 |
| 103 | Sett | +0.51 | +0.84 | +0.16 | +1.00 | −0.15 | +0.72 | +0.14 |
| 104 | Vladimir | +0.50 | +0.01 | +1.00 | +1.00 | −0.16 | +0.73 | +0.03 |
| 105 | Ryze | +0.50 | +0.02 | +1.00 | +1.00 | −0.03 | – | +0.01 |
| 106 | Rammus | +0.49 | +1.00 | +1.00 | −0.58 | −0.12 | +1.00 | +0.42 |
| 107 | Aurora | +0.47 | +1.00 | +1.00 | −0.36 | −0.00 | – | −0.03 |
| 108 | Darius | +0.44 | +1.00 | +0.33 | +0.06 | −0.16 | +1.00 | +0.38 |
| 109 | Cho'Gath | +0.41 | +0.97 | +0.04 | +0.96 | −0.13 | −0.07 | −0.18 |
| 110 | Leona | +0.40 | +0.30 | +0.30 | +1.00 | −0.05 | +0.62 | −0.01 |
| 111 | Nilah | +0.39 | +0.04 | +1.00 | +1.00 | −0.05 | −0.92 | +0.62 |
| 112 | Ambessa | +0.37 | +1.00 | −0.65 | +1.00 | −0.20 | +1.00 | +0.32 |
| 113 | Morgana | +0.37 | +0.35 | +0.36 | +0.96 | +0.01 | −0.01 | +0.02 |
| 114 | Warwick | +0.34 | +0.00 | +0.07 | +1.00 | +0.02 | +1.00 | +0.46 |
| 115 | Malzahar | +0.33 | +1.00 | +1.00 | −1.00 | −0.01 | – | −0.00 |
| 116 | Yone | +0.31 | +0.14 | +0.22 | +1.00 | −0.07 | +0.08 | +0.37 |
| 117 | Nidalee | +0.30 | +0.87 | +0.87 | −0.76 | −0.01 | – | −0.32 |
| 118 | Skarner | +0.28 | +0.82 | +0.82 | −0.97 | −0.12 | +0.98 | −0.27 |
| 119 | Camille | +0.26 | −0.94 | +1.00 | +1.00 | −0.13 | +0.31 | +0.73 |
| 120 | Ezreal | +0.22 | +0.21 | +0.21 | +0.47 | +0.00 | – | +0.01 |
| 121 | Illaoi | +0.17 | +0.03 | +0.33 | +1.00 | −0.08 | −0.96 | −0.17 |
| 122 | Rek'Sai | +0.16 | −0.09 | +0.86 | −0.15 | −0.13 | +0.02 | +0.24 |
| 123 | Karma | +0.15 | +0.29 | −0.55 | +1.00 | −0.04 | – | +0.19 |
| 124 | Taric | +0.15 | +0.27 | +0.18 | +0.20 | −0.01 | −0.03 | +0.04 |
| 125 | Urgot | +0.13 | −0.14 | −0.14 | +0.96 | +0.04 | −0.04 | +0.10 |
| 126 | Shen | +0.11 | +0.09 | +0.12 | +0.20 | +0.04 | +0.07 | +0.15 |
| 127 | Vi | +0.09 | +1.00 | +0.34 | −0.72 | −0.05 | −1.00 | +0.17 |
| 128 | Locke | +0.09 | +0.12 | +0.32 | +0.03 | −0.11 | −0.05 | −0.00 |
| 129 | Amumu | +0.08 | +0.21 | −0.83 | +0.86 | −0.08 | +0.59 | +0.28 |
| 130 | Shaco | +0.07 | −0.45 | +1.00 | +0.03 | −0.17 | −0.47 | −0.00 |
| 131 | Nautilus | +0.06 | −0.99 | +0.88 | +0.90 | +0.01 | −0.96 | +0.02 |
| 132 | Jarvan IV | +0.06 | +1.00 | −0.92 | +0.05 | +0.12 | −0.35 | +0.88 |
| 133 | Rell | +0.00 | +0.12 | +0.46 | −0.84 | +0.11 | +0.11 | +0.01 |
| 134 | Seraphine | −0.03 | −0.46 | −0.42 | +1.00 | −0.07 | – | +0.16 |
| 135 | Ornn | −0.03 | −0.09 | −0.13 | −0.01 | −0.10 | +0.30 | +0.28 |
| 136 | Akali | −0.04 | −0.27 | +0.54 | −0.86 | −0.01 | +0.63 | +0.10 |
| 137 | Janna | −0.09 | +0.12 | −0.39 | −0.08 | +0.00 | – | +0.01 |
| 138 | Veigar | −0.11 | +0.20 | −0.24 | −0.37 | −0.03 | – | −0.14 |
| 139 | Nunu & Willump | −0.12 | −0.08 | −0.15 | −0.02 | +0.08 | −0.70 | +0.01 |
| 140 | Zilean | −0.12 | −0.67 | +1.00 | −1.00 | −0.03 | – | +0.23 |
| 141 | Aurelion Sol | −0.13 | +0.16 | +0.15 | −1.00 | +0.05 | – | −0.08 |
| 142 | Xerath | −0.14 | −0.73 | +0.98 | −1.00 | −0.01 | – | +0.18 |
| 143 | Ekko | −0.15 | +0.05 | −0.93 | +1.00 | −0.13 | −1.00 | −0.14 |
| 144 | Karthus | −0.15 | −0.19 | −0.16 | −0.16 | −0.05 | −0.19 | +0.01 |
| 145 | Garen | −0.15 | +0.97 | −0.40 | −0.94 | −0.04 | −0.92 | −0.07 |
| 146 | Zyra | −0.18 | −0.83 | +1.00 | −1.00 | −0.04 | – | +0.05 |
| 147 | Mel | −0.27 | −0.94 | −0.10 | +0.00 | +0.02 | – | +0.29 |
| 148 | Renata Glasc | −0.27 | −0.06 | −0.06 | −1.00 | +0.01 | – | −0.34 |
| 149 | Kayn | −0.29 | −1.00 | +1.00 | −1.00 | −0.08 | −0.87 | +0.15 |
| 150 | Aatrox | −0.30 | −0.64 | −0.23 | +0.06 | −0.25 | −0.53 | −0.09 |
| 151 | Vex | −0.34 | −1.00 | −1.00 | +0.95 | −0.03 | – | +0.11 |
| 152 | Viktor | −0.34 | −1.00 | −0.99 | +1.00 | −0.07 | – | −0.03 |
| 153 | Elise | −0.35 | −0.96 | −1.00 | +1.00 | −0.10 | – | −0.12 |
| 154 | Sivir | −0.50 | −0.73 | −0.36 | −0.92 | −0.04 | – | +0.29 |
| 155 | Nami | −0.51 | −0.52 | −0.52 | −1.00 | +0.01 | – | −0.10 |
| 156 | Syndra | −0.52 | −0.60 | −0.85 | −0.53 | −0.01 | – | +0.06 |
| 157 | Evelynn | −0.74 | −1.00 | −1.00 | −0.85 | +0.14 | −0.90 | +0.03 |
| 158 | Hecarim | −0.74 | −0.96 | −1.00 | −0.78 | −0.08 | −0.95 | +0.22 |
| 159 | Taliyah | −0.74 | −1.00 | −1.00 | −1.00 | +0.16 | – | +0.14 |
| 160 | Ahri | −0.75 | −1.00 | −1.00 | −0.94 | −0.02 | – | +0.26 |
| 161 | Lissandra | −0.76 | −1.00 | −1.00 | −1.00 | +0.02 | – | +0.29 |
| 162 | LeBlanc | −0.78 | −1.00 | −0.94 | −1.00 | −0.12 | – | +0.02 |
| 163 | Senna | −0.78 | −1.00 | −1.00 | −1.00 | +0.02 | – | −0.17 |
| 164 | Kha'Zix | −0.80 | −1.00 | −1.00 | −1.00 | −0.11 | −1.00 | +0.39 |
| 165 | Naafiri | −0.80 | −1.00 | −0.98 | −1.00 | +0.02 | −1.00 | −0.12 |
| 166 | Katarina | −0.80 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | +0.14 |
| 167 | Yuumi | −0.80 | −1.00 | −0.99 | −1.00 | −0.04 | −1.00 | +0.05 |
| 168 | Blitzcrank | −0.80 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | +0.01 |
| 169 | Talon | −0.80 | −1.00 | −1.00 | −1.00 | −0.06 | −1.00 | +0.09 |
| 170 | Qiyana | −0.81 | −1.00 | −1.00 | −0.98 | −0.18 | −1.00 | +0.22 |
| 171 | Thresh | −0.83 | −1.00 | −1.00 | −1.00 | −0.17 | −1.00 | −0.12 |
| 172 | Pyke | −0.84 | −1.00 | −1.00 | −1.00 | −0.23 | −1.00 | −0.04 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Lux's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Lux's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Lux` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Yuumi (net +0.89)

- **0.70** untargetable: You and Me! makes Yuumi untargetable, dodging Lux's Light Binding. Untargetable for ?; Light Binding takes 1.33 s to land, enough to react. Does not destroy inbound projectiles, special cased to be targetable to turrets. (Yuumi W You and Me! → Lux Q Light Binding)
- **0.55** untargetable: You and Me! makes Yuumi untargetable, dodging Lux's Final Spark. Untargetable for ?; Final Spark takes 1 s to land, enough to react. Does not destroy inbound projectiles, special cased to be targetable to turrets. (Yuumi W You and Me! → Lux R Final Spark)
- Watch out: Lux's basic attacks reach 125 units farther than Yuumi's (550 vs 425 attack range).

#### 2. Fizz (net +0.84)

- **0.70** untargetable: Playful makes Fizz untargetable, dodging Lux's Light Binding. Untargetable for 0.75 s; Light Binding takes 1.33 s to land, enough to react. (Fizz E Playful → Lux Q Light Binding)
- **0.55** untargetable: Playful makes Fizz untargetable, dodging Lux's Final Spark. Untargetable for 0.75 s; Final Spark takes 1 s to land, enough to react. (Fizz E Playful → Lux R Final Spark)
- Watch out: Lux's basic attacks reach 375 units farther than Fizz's (550 vs 175 attack range).

#### 3. Sivir (net +0.81)

- **0.55** spell shield: Spell Shield's spell shield blocks Lux's Final Spark. Spell shield for 1.5 s, long enough to use ahead of Final Spark. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Lux R Final Spark)
- **0.51** spell shield: Spell Shield's spell shield blocks Lux's Light Binding. Spell shield for 1.5 s, long enough to use ahead of Light Binding. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Lux Q Light Binding)

#### 4. Braum (net +0.74)

- **0.70** projectile block: Unbreakable blocks Lux's Light Binding, a projectile. Unbreakable for 4 s, long enough to use ahead of Light Binding. (Braum E Unbreakable → Lux Q Light Binding)
- **0.45** projectile block: Unbreakable blocks Lux's Lucent Singularity, a projectile. Unbreakable for 4 s, long enough to use ahead of Lucent Singularity. (Braum E Unbreakable → Lux E Lucent Singularity)
- **0.41** projectile block: Unbreakable blocks Lux's basic attacks, which are projectiles. Unbreakable lasts 4 s on a 8 s cooldown. (Braum E Unbreakable → Lux basic attacks)
- Watch out: Lux's basic attacks reach 425 units farther than Braum's (550 vs 125 attack range).

#### 5. Maokai (net +0.69)

- **0.70** untargetable: Twisted Advance makes Maokai untargetable, dodging Lux's Light Binding. Untargetable for 1.4 s; Light Binding takes 1.33 s to land, enough to react. (Maokai W Twisted Advance → Lux Q Light Binding)
- **0.55** untargetable: Twisted Advance makes Maokai untargetable, dodging Lux's Final Spark. Untargetable for 1.4 s; Final Spark takes 1 s to land, enough to react. (Maokai W Twisted Advance → Lux R Final Spark)
- Watch out: Lux's basic attacks reach 425 units farther than Maokai's (550 vs 125 attack range).

#### 6. Vladimir (net +0.68)

- **0.55** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Lux's Final Spark. Untargetable for 2 s, long enough to use ahead of Final Spark. (Vladimir W Sanguine Pool → Lux R Final Spark)
- **0.54** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Lux's Light Binding. Untargetable for 2 s, long enough to use ahead of Light Binding. (Vladimir W Sanguine Pool → Lux Q Light Binding)
- Watch out: Lux's basic attacks reach 100 units farther than Vladimir's (550 vs 450 attack range).

#### 7. Samira (net +0.67)

- **0.47** projectile block: Blade Whirl blocks Lux's Light Binding, a projectile. Blade Whirl for 0.75 s; Light Binding takes 1.33 s to land, enough to react. (Samira W Blade Whirl → Lux Q Light Binding)
- **0.28** projectile block: Blade Whirl blocks Lux's Lucent Singularity, a projectile. Blade Whirl for 0.75 s; Lucent Singularity takes 1.17 s to land, enough to react. (Samira W Blade Whirl → Lux E Lucent Singularity)
- **0.24** projectile block: Blade Whirl blocks Lux's basic attacks, which are projectiles. Blade Whirl lasts 0.75 s on a 22 s cooldown. (Samira W Blade Whirl → Lux basic attacks)

#### 8. Fiora (net +0.64)

- **0.64** parry: Riposte parries Lux's Light Binding and stuns back. Parry for 0.75 s; Light Binding takes 1.33 s to land, enough to react. Negating Light Binding's immobilizing effect turns Riposte's slow into a stun (2 s). (Fiora W Riposte → Lux Q Light Binding)
- **0.55** parry: Riposte parries Lux's Final Spark. Parry for 0.75 s; Final Spark takes 1 s to land, enough to react. (Fiora W Riposte → Lux R Final Spark)
- **0.07** attack speed slow: Riposte cuts Lux's attack speed by 25% for 2 s. 2 s on a 16 s cooldown. (Fiora W Riposte → Lux basic attacks)
- Watch out: Lux's basic attacks reach 400 units farther than Fiora's (550 vs 150 attack range).

#### 9. Mel (net +0.63)

- **0.44** projectile block: Rebuttal blocks Lux's Light Binding, a projectile. Rebuttal for 0.75 s; Light Binding takes 1.33 s to land, enough to react. (Mel W Rebuttal → Lux Q Light Binding)
- **0.26** projectile block: Rebuttal blocks Lux's Lucent Singularity, a projectile. Rebuttal for 0.75 s; Lucent Singularity takes 1.17 s to land, enough to react. (Mel W Rebuttal → Lux E Lucent Singularity)
- **0.24** projectile block: Rebuttal blocks Lux's basic attacks, which are projectiles. Rebuttal lasts 0.75 s on a 26 s cooldown. (Mel W Rebuttal → Lux basic attacks)

#### 10. Nocturne (net +0.62)

- **0.63** spell shield: Shroud of Darkness's spell shield blocks Lux's Light Binding. Spell shield for 1.5 s, long enough to use ahead of Light Binding. A spell shield blocks only the first enemy ability that reaches it. (Nocturne W Shroud of Darkness → Lux Q Light Binding)
- **0.55** spell shield: Shroud of Darkness's spell shield blocks Lux's Final Spark. Spell shield for 1.5 s, long enough to use ahead of Final Spark. A spell shield blocks only the first enemy ability that reaches it. (Nocturne W Shroud of Darkness → Lux R Final Spark)
- Watch out: Lux's basic attacks reach 425 units farther than Nocturne's (550 vs 125 attack range).

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Yuumi | +0.89 | 0.98 | 0.09 |  |
| 2 | Fizz | +0.84 | 0.98 | 0.14 |  |
| 3 | Sivir | +0.81 | 0.81 | 0.00 |  |
| 4 | Braum | +0.74 | 1.03 | 0.29 | projectile block (Unbreakable), projectile block (Unbreakable), projectile block (Unbreakable) |
| 5 | Maokai | +0.69 | 0.98 | 0.29 |  |
| 6 | Vladimir | +0.68 | 0.82 | 0.14 |  |
| 7 | Samira | +0.67 | 0.67 | 0.00 | projectile block (Blade Whirl) |
| 8 | Fiora | +0.64 | 0.93 | 0.29 |  |
| 9 | Mel | +0.63 | 0.63 | 0.00 | projectile block (Rebuttal) |
| 10 | Nocturne | +0.62 | 0.91 | 0.29 |  |
| 11 | Kayle | +0.62 | 0.62 | 0.00 |  |
| 12 | Master Yi | +0.61 | 0.88 | 0.27 |  |
| 13 | Yasuo | +0.58 | 0.76 | 0.18 | projectile block (Wind Wall) |
| 14 | Bard | +0.56 | 0.56 | 0.00 |  |
| 15 | Lissandra | +0.56 | 0.56 | 0.00 |  |
| 16 | Gwen | +0.52 | 0.81 | 0.29 |  |
| 17 | Aurora | +0.51 | 0.51 | 0.00 |  |
| 18 | Xayah | +0.51 | 0.51 | 0.00 |  |
| 19 | Pantheon | +0.50 | 0.68 | 0.18 |  |
| 20 | Udyr | +0.47 | 0.76 | 0.29 |  |
| 21 | Morgana | +0.44 | 0.58 | 0.14 |  |
| 22 | Camille | +0.40 | 0.54 | 0.14 |  |
| 23 | Kayn | +0.38 | 0.56 | 0.18 |  |
| 24 | Rek'Sai | +0.38 | 0.56 | 0.18 |  |
| 25 | Malzahar | +0.38 | 0.38 | 0.00 |  |
| 26 | Teemo | +0.38 | 0.38 | 0.00 |  |
| 27 | Evelynn | +0.37 | 0.56 | 0.19 |  |
| 28 | Shaco | +0.37 | 0.56 | 0.19 |  |
| 29 | Milio | +0.36 | 0.36 | 0.00 |  |
| 30 | Zed | +0.32 | 0.51 | 0.19 |  |
| 31 | Kalista | +0.27 | 0.27 | 0.00 |  |
| 32 | Lulu | +0.27 | 0.27 | 0.00 |  |
| 33 | Tristana | +0.27 | 0.27 | 0.00 |  |
| 34 | Kled | +0.24 | 0.35 | 0.11 |  |
| 35 | Warwick | +0.18 | 0.37 | 0.19 |  |
| 36 | Zaahen | +0.18 | 0.36 | 0.18 |  |
| 37 | Caitlyn | +0.18 | 0.18 | 0.00 |  |
| 38 | Xin Zhao | +0.16 | 0.43 | 0.27 |  |
| 39 | Shen | +0.10 | 0.29 | 0.19 |  |
| 40 | Annie | +0.08 | 0.08 | 0.00 |  |
| 41 | Aphelios | +0.05 | 0.05 | 0.00 |  |
| 42 | Heimerdinger | +0.05 | 0.05 | 0.00 |  |
| 43 | Nilah | +0.03 | 0.27 | 0.24 |  |
| 44 | Rengar | +0.02 | 0.60 | 0.58 |  |
| 45 | Jax | +0.02 | 0.31 | 0.29 |  |
| 46 | Alistar | 0.00 | 0.29 | 0.29 |  |
| 47 | Rammus | 0.00 | 0.29 | 0.29 |  |
| 48 | Ahri | 0.00 | 0.00 | 0.00 |  |
| 49 | Akshan | 0.00 | 0.00 | 0.00 |  |
| 50 | Anivia | 0.00 | 0.00 | 0.00 |  |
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
| 70 | Kindred | 0.00 | 0.00 | 0.00 |  |
| 71 | Kog'Maw | 0.00 | 0.00 | 0.00 |  |
| 72 | LeBlanc | 0.00 | 0.00 | 0.00 |  |
| 73 | Lucian | 0.00 | 0.00 | 0.00 |  |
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
| 84 | Smolder | 0.00 | 0.00 | 0.00 |  |
| 85 | Sona | 0.00 | 0.00 | 0.00 |  |
| 86 | Soraka | 0.00 | 0.00 | 0.00 |  |
| 87 | Swain | 0.00 | 0.00 | 0.00 |  |
| 88 | Syndra | 0.00 | 0.00 | 0.00 |  |
| 89 | Taliyah | 0.00 | 0.00 | 0.00 |  |
| 90 | Twisted Fate | 0.00 | 0.00 | 0.00 |  |
| 91 | Twitch | 0.00 | 0.00 | 0.00 |  |
| 92 | Varus | 0.00 | 0.00 | 0.00 |  |
| 93 | Vayne | 0.00 | 0.00 | 0.00 |  |
| 94 | Veigar | 0.00 | 0.00 | 0.00 |  |
| 95 | Vel'Koz | 0.00 | 0.00 | 0.00 |  |
| 96 | Vex | 0.00 | 0.00 | 0.00 |  |
| 97 | Viktor | 0.00 | 0.00 | 0.00 |  |
| 98 | Xerath | 0.00 | 0.00 | 0.00 |  |
| 99 | Yunara | 0.00 | 0.00 | 0.00 |  |
| 100 | Zeri | 0.00 | 0.00 | 0.00 |  |
| 101 | Ziggs | 0.00 | 0.00 | 0.00 |  |
| 102 | Zilean | 0.00 | 0.00 | 0.00 |  |
| 103 | Zoe | 0.00 | 0.00 | 0.00 |  |
| 104 | Zyra | 0.00 | 0.00 | 0.00 |  |
| 105 | Ivern | -0.05 | 0.00 | 0.05 |  |
| 106 | Thresh | -0.05 | 0.00 | 0.05 |  |
| 107 | Graves | -0.06 | 0.00 | 0.06 |  |
| 108 | Gangplank | -0.08 | 0.50 | 0.58 |  |
| 109 | Malphite | -0.10 | 0.19 | 0.29 |  |
| 110 | Rakan | -0.12 | 0.00 | 0.12 |  |
| 111 | Viego | -0.13 | 0.00 | 0.13 |  |
| 112 | Briar | -0.14 | 0.00 | 0.14 |  |
| 113 | Jarvan IV | -0.14 | 0.00 | 0.14 |  |
| 114 | Karthus | -0.14 | 0.00 | 0.14 |  |
| 115 | K'Sante | -0.14 | 0.00 | 0.14 |  |
| 116 | Naafiri | -0.14 | 0.00 | 0.14 |  |
| 117 | Sylas | -0.14 | 0.00 | 0.14 |  |
| 118 | Urgot | -0.14 | 0.00 | 0.14 |  |
| 119 | Yone | -0.14 | 0.00 | 0.14 |  |
| 120 | Sion | -0.16 | 0.38 | 0.54 |  |
| 121 | Lillia | -0.16 | 0.00 | 0.16 |  |
| 122 | Hecarim | -0.18 | 0.00 | 0.18 |  |
| 123 | Wukong | -0.18 | 0.00 | 0.18 |  |
| 124 | Ornn | -0.18 | 0.00 | 0.18 |  |
| 125 | Rell | -0.18 | 0.00 | 0.18 |  |
| 126 | Akali | -0.19 | 0.00 | 0.19 |  |
| 127 | Ambessa | -0.19 | 0.00 | 0.19 |  |
| 128 | Bel'Veth | -0.19 | 0.00 | 0.19 |  |
| 129 | Ekko | -0.19 | 0.00 | 0.19 |  |
| 130 | Galio | -0.19 | 0.00 | 0.19 |  |
| 131 | Lee Sin | -0.19 | 0.00 | 0.19 |  |
| 132 | Pyke | -0.19 | 0.00 | 0.19 |  |
| 133 | Qiyana | -0.19 | 0.00 | 0.19 |  |
| 134 | Riven | -0.19 | 0.00 | 0.19 |  |
| 135 | Talon | -0.19 | 0.00 | 0.19 |  |
| 136 | Vi | -0.19 | 0.00 | 0.19 |  |
| 137 | Volibear | -0.19 | 0.00 | 0.19 |  |
| 138 | Olaf | -0.22 | 0.36 | 0.58 |  |
| 139 | Garen | -0.25 | 0.29 | 0.54 |  |
| 140 | Irelia | -0.25 | 0.00 | 0.25 |  |
| 141 | Aatrox | -0.27 | 0.00 | 0.27 |  |
| 142 | Nautilus | -0.27 | 0.00 | 0.27 |  |
| 143 | Tahm Kench | -0.27 | 0.00 | 0.27 |  |
| 144 | Tryndamere | -0.27 | 0.00 | 0.27 |  |
| 145 | Zac | -0.27 | 0.00 | 0.27 |  |
| 146 | Nasus | -0.29 | 0.29 | 0.58 |  |
| 147 | Amumu | -0.29 | 0.00 | 0.29 |  |
| 148 | Diana | -0.29 | 0.00 | 0.29 |  |
| 149 | Gragas | -0.29 | 0.00 | 0.29 |  |
| 150 | Illaoi | -0.29 | 0.00 | 0.29 |  |
| 151 | Kassadin | -0.29 | 0.00 | 0.29 |  |
| 152 | Katarina | -0.29 | 0.00 | 0.29 |  |
| 153 | Kha'Zix | -0.29 | 0.00 | 0.29 |  |
| 154 | Leona | -0.29 | 0.00 | 0.29 |  |
| 155 | Locke | -0.29 | 0.00 | 0.29 |  |
| 156 | Poppy | -0.29 | 0.00 | 0.29 |  |
| 157 | Renekton | -0.29 | 0.00 | 0.29 |  |
| 158 | Sejuani | -0.29 | 0.00 | 0.29 |  |
| 159 | Sett | -0.29 | 0.00 | 0.29 |  |
| 160 | Shyvana | -0.29 | 0.00 | 0.29 |  |
| 161 | Nunu & Willump | -0.45 | 0.13 | 0.58 |  |
| 162 | Mordekaiser | -0.47 | 0.07 | 0.54 |  |
| 163 | Skarner | -0.52 | 0.06 | 0.58 |  |
| 164 | Darius | -0.54 | 0.00 | 0.54 |  |
| 165 | Trundle | -0.54 | 0.00 | 0.54 |  |
| 166 | Yorick | -0.54 | 0.00 | 0.54 |  |
| 167 | Blitzcrank | -0.58 | 0.00 | 0.58 |  |
| 168 | Cho'Gath | -0.58 | 0.00 | 0.58 |  |
| 169 | Dr. Mundo | -0.58 | 0.00 | 0.58 |  |
| 170 | Rumble | -0.58 | 0.00 | 0.58 |  |
| 171 | Singed | -0.58 | 0.00 | 0.58 |  |
| 172 | Taric | -0.58 | 0.00 | 0.58 |  |

# Counters to Volibear (patch 26.23)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Volibear: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Volibear wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Volibear --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Vayne | +0.87 | +1.00 | +1.00 | +1.00 | +0.21 | +1.00 | +0.83 |
| 2 | Nilah | +0.86 | +1.00 | +1.00 | +1.00 | +0.48 | – | +0.12 |
| 3 | Teemo | +0.85 | +1.00 | +1.00 | +1.00 | +0.21 | +1.00 | +0.34 |
| 4 | Yorick | +0.83 | +1.00 | +1.00 | +1.00 | +0.03 | – | +0.91 |
| 5 | K'Sante | +0.82 | +1.00 | +1.00 | +1.00 | +0.19 | – | +0.28 |
| 6 | Jax | +0.82 | +1.00 | +1.00 | +1.00 | +0.17 | – | +0.31 |
| 7 | Ashe | +0.82 | +1.00 | +1.00 | +1.00 | +0.11 | +1.00 | +0.11 |
| 8 | Trundle | +0.81 | +1.00 | +1.00 | +1.00 | +0.09 | – | +0.23 |
| 9 | Nasus | +0.80 | +1.00 | +1.00 | +1.00 | −0.11 | – | +0.75 |
| 10 | Yasuo | +0.80 | +1.00 | +0.97 | +0.97 | +0.05 | – | +0.53 |
| 11 | Darius | +0.80 | +1.00 | +1.00 | +1.00 | +0.15 | – | −0.08 |
| 12 | Shyvana | +0.80 | +1.00 | +1.00 | +1.00 | +0.11 | – | −0.01 |
| 13 | Ivern | +0.79 | +1.00 | +1.00 | +1.00 | +0.13 | +1.00 | −0.52 |
| 14 | Kalista | +0.79 | +1.00 | +1.00 | +1.00 | +0.14 | +1.00 | −0.54 |
| 15 | Sivir | +0.79 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | −0.16 |
| 16 | Dr. Mundo | +0.79 | +1.00 | +1.00 | +1.00 | −0.02 | – | +0.32 |
| 17 | Tryndamere | +0.79 | +1.00 | +1.00 | +1.00 | −0.04 | – | +0.30 |
| 18 | Aphelios | +0.79 | +1.00 | +1.00 | +1.00 | +0.20 | +1.00 | −0.87 |
| 19 | Morgana | +0.78 | +0.94 | +0.95 | +0.95 | +0.19 | +0.96 | −0.04 |
| 20 | Aatrox | +0.78 | +1.00 | +1.00 | +1.00 | +0.11 | – | −0.37 |
| 21 | Olaf | +0.77 | +1.00 | +1.00 | +0.93 | −0.08 | – | +0.49 |
| 22 | Fiora | +0.77 | +1.00 | +1.00 | +1.00 | −0.03 | – | +0.01 |
| 23 | Zaahen | +0.76 | +1.00 | +1.00 | +1.00 | +0.01 | – | −0.31 |
| 24 | Poppy | +0.75 | +0.93 | +0.93 | +0.93 | +0.18 | – | −0.05 |
| 25 | Bel'Veth | +0.75 | +1.00 | +1.00 | +1.00 | −0.04 | – | −0.41 |
| 26 | Xin Zhao | +0.73 | +1.00 | +1.00 | +1.00 | −0.24 | – | −0.06 |
| 27 | Udyr | +0.68 | +0.82 | +0.84 | +0.79 | −0.08 | – | +0.95 |
| 28 | Wukong | +0.67 | +1.00 | +0.59 | +1.00 | +0.05 | – | −0.06 |
| 29 | Yone | +0.66 | +0.56 | +1.00 | +1.00 | −0.00 | – | +0.13 |
| 30 | Zeri | +0.66 | +0.78 | +0.78 | +0.78 | +0.06 | +1.00 | +0.07 |
| 31 | Lulu | +0.62 | +1.00 | +1.00 | +1.00 | +0.17 | −1.00 | −0.10 |
| 32 | Taric | +0.54 | +0.52 | +1.00 | +0.52 | +0.04 | – | +0.02 |
| 33 | Karma | +0.49 | +0.15 | +0.78 | +0.77 | +0.11 | +0.90 | +0.01 |
| 34 | Annie | +0.48 | +0.29 | +1.00 | +0.60 | +0.13 | +0.13 | +0.16 |
| 35 | Zilean | +0.35 | −0.57 | +1.00 | +1.00 | +0.26 | +0.21 | −0.27 |
| 36 | Yunara | +0.33 | −0.82 | +1.00 | +1.00 | +0.14 | +1.00 | −0.68 |
| 37 | Kled | +0.24 | −0.90 | +1.00 | +1.00 | −0.01 | – | −0.15 |
| 38 | Kayle | +0.05 | +1.00 | −0.75 | −0.75 | +0.40 | +0.98 | −0.32 |
| 39 | Quinn | +0.05 | +0.10 | −1.00 | +0.89 | +0.09 | +0.99 | −0.21 |
| 40 | Kennen | +0.05 | −1.00 | +0.70 | +0.90 | −0.03 | −0.47 | −0.11 |
| 41 | Kog'Maw | −0.00 | +1.00 | −0.86 | −0.86 | +0.33 | +1.00 | −0.30 |
| 42 | Gwen | −0.02 | −0.39 | +0.48 | −0.39 | +0.10 | – | +0.48 |
| 43 | Diana | −0.05 | −0.47 | −0.47 | +1.00 | +0.05 | – | −0.26 |
| 44 | Zac | −0.06 | −0.06 | −0.02 | −0.02 | −0.18 | – | −0.08 |
| 45 | Twisted Fate | −0.06 | +1.00 | −0.85 | −0.85 | −0.03 | +1.00 | −0.43 |
| 46 | Anivia | −0.07 | +0.04 | −0.05 | −0.29 | −0.10 | +0.04 | +0.03 |
| 47 | Corki | −0.10 | +1.00 | −1.00 | −1.00 | +0.16 | +1.00 | −0.51 |
| 48 | Tahm Kench | −0.15 | −0.15 | −0.19 | −0.19 | −0.10 | – | +0.00 |
| 49 | Camille | −0.18 | +1.00 | −1.00 | −1.00 | +0.22 | – | +0.07 |
| 50 | Hwei | −0.19 | −1.00 | +0.89 | −0.29 | +0.07 | −1.00 | −0.25 |
| 51 | Sion | −0.24 | +0.00 | −0.50 | −0.50 | −0.05 | – | +0.37 |
| 52 | Aurelion Sol | −0.26 | −0.36 | −0.30 | −0.29 | +0.01 | −0.32 | −0.07 |
| 53 | Nocturne | −0.27 | +0.86 | −1.00 | −1.00 | −0.11 | – | +0.20 |
| 54 | Neeko | −0.28 | +0.96 | −1.00 | −1.00 | +0.25 | −1.00 | −0.05 |
| 55 | Singed | −0.31 | −1.00 | −0.06 | −0.09 | −0.02 | – | +0.12 |
| 56 | Draven | −0.32 | +0.41 | −1.00 | −1.00 | +0.10 | +0.41 | −0.50 |
| 57 | Braum | −0.38 | −0.49 | −0.41 | −0.56 | −0.05 | – | +0.03 |
| 58 | Garen | −0.40 | −0.55 | −0.55 | −0.55 | +0.14 | – | +0.03 |
| 59 | Gangplank | −0.41 | +0.15 | −1.00 | −1.00 | +0.10 | – | +0.47 |
| 60 | Jinx | −0.46 | −0.90 | −0.24 | −0.23 | +0.03 | −0.95 | −0.83 |
| 61 | Viego | −0.51 | −0.75 | −0.76 | −0.47 | +0.10 | – | −0.10 |
| 62 | Milio | −0.57 | −0.66 | −1.00 | −1.00 | +0.31 | +0.37 | −0.70 |
| 63 | Brand | −0.59 | −0.19 | −1.00 | −1.00 | +0.04 | −0.79 | −0.42 |
| 64 | Lucian | −0.60 | −1.00 | −1.00 | −1.00 | +0.07 | +1.00 | −0.30 |
| 65 | Zyra | −0.61 | −0.19 | −1.00 | −1.00 | +0.01 | −1.00 | −0.35 |
| 66 | Lillia | −0.61 | −1.00 | −1.00 | −1.00 | −0.00 | +0.74 | +0.23 |
| 67 | Cho'Gath | −0.62 | −0.63 | −0.91 | −0.91 | −0.00 | – | +0.16 |
| 68 | Bard | −0.64 | −1.00 | −0.99 | −0.99 | +0.09 | +0.56 | −0.21 |
| 69 | Pantheon | −0.64 | −0.81 | −0.81 | −0.89 | +0.08 | – | −0.16 |
| 70 | Xayah | −0.69 | −0.92 | −1.00 | −1.00 | +0.17 | −0.63 | +0.56 |
| 71 | Gnar | −0.69 | −1.00 | −1.00 | −1.00 | +0.21 | −0.13 | −0.25 |
| 72 | Irelia | −0.70 | −1.00 | −0.81 | −0.81 | −0.00 | – | −0.20 |
| 73 | Elise | −0.71 | −0.68 | −1.00 | −1.00 | +0.14 | −1.00 | −0.25 |
| 74 | Ambessa | −0.72 | −1.00 | −1.00 | −1.00 | +0.26 | – | +0.28 |
| 75 | Rengar | −0.73 | −1.00 | −1.00 | −1.00 | +0.33 | – | −0.07 |
| 76 | Warwick | −0.73 | −1.00 | −0.92 | −0.92 | +0.23 | – | −0.51 |
| 77 | Ezreal | −0.73 | −0.89 | −1.00 | −1.00 | −0.06 | −0.20 | −0.66 |
| 78 | Jayce | −0.74 | −1.00 | −1.00 | −1.00 | +0.11 | – | +0.34 |
| 79 | Malphite | −0.75 | −1.00 | −1.00 | −1.00 | +0.05 | – | +0.40 |
| 80 | Jarvan IV | −0.75 | −1.00 | −1.00 | −1.00 | +0.03 | – | +0.37 |
| 81 | Veigar | −0.75 | −0.77 | −1.00 | −1.00 | −0.03 | −1.00 | −0.13 |
| 82 | Varus | −0.75 | −1.00 | −1.00 | −1.00 | +0.02 | −0.41 | −0.33 |
| 83 | Kai'Sa | −0.76 | −1.00 | −1.00 | −1.00 | +0.01 | −0.09 | −0.95 |
| 84 | Alistar | −0.76 | −1.00 | −1.00 | −1.00 | +0.15 | – | −0.07 |
| 85 | Kassadin | −0.76 | −1.00 | −1.00 | −1.00 | +0.02 | – | +0.31 |
| 86 | Master Yi | −0.76 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | +0.59 |
| 87 | Sylas | −0.76 | −1.00 | −1.00 | −1.00 | +0.17 | – | −0.21 |
| 88 | Mordekaiser | −0.76 | −0.99 | −1.00 | −1.00 | −0.01 | – | +0.29 |
| 89 | Sejuani | −0.76 | −1.00 | −1.00 | −1.00 | +0.06 | – | +0.10 |
| 90 | Evelynn | −0.77 | −1.00 | −1.00 | −1.00 | +0.04 | – | +0.11 |
| 91 | Heimerdinger | −0.77 | −0.95 | −1.00 | −1.00 | +0.25 | −0.97 | −0.36 |
| 92 | Ornn | −0.77 | −1.00 | −1.00 | −1.00 | +0.07 | – | +0.02 |
| 93 | Riven | −0.77 | −1.00 | −1.00 | −1.00 | +0.15 | – | −0.26 |
| 94 | Lee Sin | −0.77 | −1.00 | −1.00 | −1.00 | +0.02 | – | +0.08 |
| 95 | Lissandra | −0.77 | −1.00 | −1.00 | −1.00 | +0.09 | −1.00 | +0.31 |
| 96 | Rakan | −0.77 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | +0.46 |
| 97 | Illaoi | −0.77 | −1.00 | −1.00 | −1.00 | +0.11 | – | −0.20 |
| 98 | Kha'Zix | −0.77 | −1.00 | −1.00 | −1.00 | −0.14 | – | +0.55 |
| 99 | Shen | −0.77 | −1.00 | −1.00 | −1.00 | +0.06 | – | −0.07 |
| 100 | Sett | −0.77 | −1.00 | −1.00 | −1.00 | +0.09 | – | −0.17 |
| 101 | Vel'Koz | −0.77 | −0.99 | −1.00 | −1.00 | +0.25 | −1.00 | −0.25 |
| 102 | Ahri | −0.77 | −1.00 | −1.00 | −1.00 | +0.10 | −1.00 | +0.20 |
| 103 | Renekton | −0.77 | −1.00 | −1.00 | −1.00 | +0.01 | – | +0.02 |
| 104 | Naafiri | −0.78 | −1.00 | −1.00 | −1.00 | +0.09 | – | −0.23 |
| 105 | Gragas | −0.78 | −1.00 | −1.00 | −1.00 | +0.01 | – | −0.02 |
| 106 | Rumble | −0.78 | −1.00 | −1.00 | −0.91 | −0.06 | – | −0.21 |
| 107 | Rek'Sai | −0.78 | −1.00 | −1.00 | −1.00 | +0.00 | – | −0.07 |
| 108 | Ryze | −0.78 | −1.00 | −1.00 | −1.00 | +0.15 | −1.00 | −0.09 |
| 109 | Cassiopeia | −0.78 | −1.00 | −1.00 | −1.00 | +0.16 | −1.00 | −0.15 |
| 110 | Akali | −0.78 | −1.00 | −1.00 | −1.00 | +0.05 | – | −0.25 |
| 111 | Hecarim | −0.78 | −1.00 | −1.00 | −1.00 | −0.02 | – | −0.06 |
| 112 | Galio | −0.78 | −1.00 | −1.00 | −1.00 | +0.01 | – | −0.14 |
| 113 | Nunu & Willump | −0.79 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.10 |
| 114 | Amumu | −0.79 | −1.00 | −1.00 | −1.00 | −0.05 | – | +0.03 |
| 115 | Skarner | −0.79 | −1.00 | −1.00 | −1.00 | +0.00 | – | −0.16 |
| 116 | Kayn | −0.79 | −1.00 | −1.00 | −1.00 | +0.05 | – | −0.37 |
| 117 | Maokai | −0.79 | −1.00 | −1.00 | −1.00 | +0.02 | – | −0.27 |
| 118 | Zed | −0.79 | −1.00 | −1.00 | −1.00 | −0.14 | – | +0.18 |
| 119 | Fizz | −0.79 | −1.00 | −1.00 | −1.00 | +0.05 | – | −0.38 |
| 120 | Nautilus | −0.79 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | +0.01 |
| 121 | Rell | −0.79 | −1.00 | −1.00 | −1.00 | +0.14 | −1.00 | −0.31 |
| 122 | Leona | −0.79 | −1.00 | −1.00 | −1.00 | −0.08 | – | −0.07 |
| 123 | Aurora | −0.80 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | +0.03 |
| 124 | Orianna | −0.80 | −1.00 | −1.00 | −1.00 | +0.13 | −1.00 | −0.32 |
| 125 | Urgot | −0.80 | −1.00 | −1.00 | −1.00 | +0.12 | −1.00 | −0.30 |
| 126 | Twitch | −0.80 | −1.00 | −1.00 | −1.00 | +0.17 | −1.00 | −0.45 |
| 127 | Locke | −0.80 | −1.00 | −1.00 | −1.00 | −0.07 | – | −0.14 |
| 128 | Azir | −0.80 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | −0.04 |
| 129 | Smolder | −0.80 | −1.00 | −1.00 | −1.00 | +0.25 | −1.00 | −0.72 |
| 130 | Ziggs | −0.80 | −1.00 | −1.00 | −1.00 | +0.12 | −1.00 | −0.34 |
| 131 | Xerath | −0.80 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | −0.15 |
| 132 | Shaco | −0.80 | −1.00 | −1.00 | −1.00 | −0.11 | – | −0.06 |
| 133 | Nami | −0.80 | −0.98 | −1.00 | −1.00 | +0.04 | −1.00 | −0.23 |
| 134 | Vex | −0.80 | −1.00 | −1.00 | −1.00 | +0.00 | −1.00 | −0.03 |
| 135 | Vi | −0.80 | −1.00 | −1.00 | −1.00 | +0.00 | – | −0.44 |
| 136 | Karthus | −0.80 | −1.00 | −0.99 | −0.99 | +0.05 | −1.00 | −0.28 |
| 137 | Caitlyn | −0.80 | −0.96 | −1.00 | −1.00 | +0.17 | −0.97 | −0.85 |
| 138 | Fiddlesticks | −0.81 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | −0.16 |
| 139 | Syndra | −0.81 | −1.00 | −1.00 | −1.00 | +0.12 | −0.95 | −0.59 |
| 140 | Sona | −0.81 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −0.19 |
| 141 | Blitzcrank | −0.81 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.23 |
| 142 | Taliyah | −0.81 | −1.00 | −1.00 | −1.00 | +0.00 | −1.00 | −0.16 |
| 143 | Miss Fortune | −0.81 | −1.00 | −1.00 | −1.00 | +0.08 | −1.00 | −0.43 |
| 144 | Seraphine | −0.81 | −1.00 | −1.00 | −1.00 | +0.10 | −0.99 | −0.53 |
| 145 | Rammus | −0.81 | −1.00 | −1.00 | −1.00 | −0.20 | – | −0.02 |
| 146 | Janna | −0.81 | −1.00 | −1.00 | −1.00 | +0.14 | −1.00 | −0.66 |
| 147 | Malzahar | −0.81 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.37 |
| 148 | Swain | −0.81 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.34 |
| 149 | Qiyana | −0.81 | −1.00 | −1.00 | −1.00 | −0.03 | – | −0.55 |
| 150 | Renata Glasc | −0.81 | −1.00 | −1.00 | −1.00 | +0.10 | −1.00 | −0.61 |
| 151 | Akshan | −0.82 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | −0.46 |
| 152 | LeBlanc | −0.82 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | −0.53 |
| 153 | Zoe | −0.82 | −1.00 | −1.00 | −1.00 | +0.00 | −1.00 | −0.34 |
| 154 | Katarina | −0.82 | −1.00 | −1.00 | −1.00 | −0.09 | – | −0.45 |
| 155 | Briar | −0.82 | −1.00 | −1.00 | −1.00 | −0.20 | – | −0.12 |
| 156 | Jhin | −0.82 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.49 |
| 157 | Lux | −0.82 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | −0.50 |
| 158 | Kindred | −0.82 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.54 |
| 159 | Soraka | −0.82 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | −0.53 |
| 160 | Mel | −0.82 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | −0.54 |
| 161 | Senna | −0.82 | −1.00 | −1.00 | −1.00 | +0.00 | −1.00 | −0.51 |
| 162 | Ekko | −0.82 | −1.00 | −1.00 | −1.00 | −0.14 | – | −0.42 |
| 163 | Thresh | −0.82 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.61 |
| 164 | Graves | −0.83 | −1.00 | −1.00 | −1.00 | +0.13 | −1.00 | −0.94 |
| 165 | Tristana | −0.83 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.72 |
| 166 | Viktor | −0.83 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | −0.61 |
| 167 | Vladimir | −0.83 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | −0.35 |
| 168 | Talon | −0.83 | −1.00 | −1.00 | −1.00 | −0.18 | – | −0.39 |
| 169 | Pyke | −0.84 | −1.00 | −1.00 | −1.00 | −0.08 | – | −0.82 |
| 170 | Yuumi | −0.84 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | −0.69 |
| 171 | Nidalee | −0.84 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | −0.74 |
| 172 | Samira | −0.86 | −1.00 | −1.00 | −1.00 | −0.18 | −1.00 | −0.59 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Volibear's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Volibear's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Volibear` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Sivir (net +1.62)

- **0.90** spell shield: Spell Shield's spell shield blocks Volibear's Stormbringer. Spell shield for 1.5 s, long enough to use ahead of Stormbringer. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Volibear R Stormbringer)
- **0.73** spell shield: Spell Shield's spell shield blocks Volibear's Thundering Smash. Spell shield for 1.5 s, long enough to use ahead of Thundering Smash. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Volibear Q Thundering Smash)
- **0.29** range: Sivir's basic attacks reach 350 units farther than Volibear's (500 vs 150 attack range). Volibear closes the gap with Stormbringer, Thundering Smash. (Sivir basic attacks → Volibear basic attacks)

#### 2. Nocturne (net +1.42)

- **0.90** spell shield: Shroud of Darkness's spell shield blocks Volibear's Stormbringer. Spell shield for 1.5 s, long enough to use ahead of Stormbringer. A spell shield blocks only the first enemy ability that reaches it. (Nocturne W Shroud of Darkness → Volibear R Stormbringer)
- **0.90** spell shield: Shroud of Darkness's spell shield blocks Volibear's Thundering Smash. Spell shield for 1.5 s, long enough to use ahead of Thundering Smash. A spell shield blocks only the first enemy ability that reaches it. (Nocturne W Shroud of Darkness → Volibear Q Thundering Smash)
- **0.29** spell shield: Shroud of Darkness's spell shield blocks Volibear's Frenzied Maul. Spell shield for 1.5 s, long enough to use ahead of Frenzied Maul. A spell shield blocks only the first enemy ability that reaches it. (Nocturne W Shroud of Darkness → Volibear W Frenzied Maul)

#### 3. Xayah (net +1.42)

- **0.90** untargetable: Featherstorm makes Xayah untargetable, dodging Volibear's Stormbringer. Untargetable for 1.5 s, long enough to use ahead of Stormbringer. (Xayah R Featherstorm → Volibear R Stormbringer)
- **0.46** untargetable: Featherstorm makes Xayah untargetable, dodging Volibear's Thundering Smash. Untargetable for 1.5 s, long enough to use ahead of Thundering Smash. (Xayah R Featherstorm → Volibear Q Thundering Smash)
- **0.24** range: Xayah's basic attacks reach 375 units farther than Volibear's (525 vs 150 attack range). Volibear closes the gap with Stormbringer, Thundering Smash. (Xayah basic attacks → Volibear basic attacks)

#### 4. Vladimir (net +1.39)

- **0.90** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Volibear's Stormbringer. Untargetable for 2 s, long enough to use ahead of Stormbringer. (Vladimir W Sanguine Pool → Volibear R Stormbringer)
- **0.78** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Volibear's Thundering Smash. Untargetable for 2 s, long enough to use ahead of Thundering Smash. (Vladimir W Sanguine Pool → Volibear Q Thundering Smash)
- **0.26** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Volibear's Frenzied Maul. Untargetable for 2 s, long enough to use ahead of Frenzied Maul. (Vladimir W Sanguine Pool → Volibear W Frenzied Maul)
- Watch out: Thundering Smash's stun interrupts Vladimir's Tides of Blood (charge-up).

#### 5. Bard (net +1.33)

- **0.90** untargetable: Tempered Fate makes Bard untargetable, dodging Volibear's Stormbringer. Untargetable for 2.5 s, long enough to use ahead of Stormbringer. (Bard R Tempered Fate → Volibear R Stormbringer)
- **0.48** untargetable: Tempered Fate makes Bard untargetable, dodging Volibear's Thundering Smash. Untargetable for 2.5 s, long enough to use ahead of Thundering Smash. (Bard R Tempered Fate → Volibear Q Thundering Smash)
- **0.22** range: Bard's basic attacks reach 350 units farther than Volibear's (500 vs 150 attack range). Volibear closes the gap with Stormbringer, Thundering Smash. (Bard basic attacks → Volibear basic attacks)
- Watch out: Stormbringer is displacement immune, ignoring Bard's Tempered Fate (stasis) during it.

#### 6. Lissandra (net +1.31)

- **0.90** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Volibear's Stormbringer. Untargetable for 2.5 s, long enough to use ahead of Stormbringer. (Lissandra R Frozen Tomb → Volibear R Stormbringer)
- **0.48** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Volibear's Thundering Smash. Untargetable for 2.5 s, long enough to use ahead of Thundering Smash. (Lissandra R Frozen Tomb → Volibear Q Thundering Smash)
- **0.20** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Volibear's Frenzied Maul. Untargetable for 2.5 s, long enough to use ahead of Frenzied Maul. (Lissandra R Frozen Tomb → Volibear W Frenzied Maul)
- Watch out: Stormbringer is displacement immune, ignoring Lissandra's Frozen Tomb (knockdown) during it.

#### 7. Aurora (net +1.28)

- **0.90** untargetable: Between Worlds makes Aurora untargetable, dodging Volibear's Stormbringer. Untargetable for 0.4 s; Stormbringer takes 0.93 s to land, enough to react. Does not destroy inbound projectiles. (Aurora R Between Worlds → Volibear R Stormbringer)
- **0.28** untargetable: Between Worlds makes Aurora untargetable, dodging Volibear's Thundering Smash. Untargetable for 0.4 s; Thundering Smash lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. Does not destroy inbound projectiles. (Aurora R Between Worlds → Volibear Q Thundering Smash)
- **0.19** range: Aurora's basic attacks reach 400 units farther than Volibear's (550 vs 150 attack range). Volibear closes the gap with Stormbringer, Thundering Smash. (Aurora basic attacks → Volibear basic attacks)

#### 8. Fiora (net +1.26)

- **0.90** parry: Riposte parries Volibear's Stormbringer. Parry for 0.75 s; Stormbringer takes 0.93 s to land, enough to react. (Fiora W Riposte → Volibear R Stormbringer)
- **0.56** parry: Riposte parries Volibear's Thundering Smash and stuns back. Parry for 0.75 s; Thundering Smash lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. Negating Thundering Smash's immobilizing effect turns Riposte's slow into a stun (2 s). (Fiora W Riposte → Volibear Q Thundering Smash)
- **0.26** parry: Riposte parries Volibear's Frenzied Maul. Parry for 0.75 s; Frenzied Maul takes 0.25 s to land, enough to react. (Fiora W Riposte → Volibear W Frenzied Maul)

#### 9. Jax (net +1.22)

- **1.00** attack dodge: Counter Strike dodges Volibear's Thundering Smash, an empowered attack. Counter Strike lasts 2 s on a 9 s cooldown. (Jax E Counter Strike → Volibear Q Thundering Smash)
- **0.35** attack dodge: Counter Strike dodges Volibear's basic attacks (with The Relentless Storm). Counter Strike lasts 2 s on a 9 s cooldown. (Jax E Counter Strike → Volibear basic attacks)
- **0.17** attack dodge: Counter Strike dodges Volibear's Frenzied Maul, which applies on-hit effects. Counter Strike lasts 2 s on a 9 s cooldown. Frenzied Maul's bite heals even if it is blocked by spell shield. Frenzied Maul's strike can be dodged and blocked, but it cannot miss if Volibear is blinded. The Wound mark does not apply if dodged, but will otherwise do so regardless.
  - The bite can be blocked but Volibear still heals. It does not heal nor deal damage if the bite is dodged. The bite cannot miss if Volibear is blinded. (Jax E Counter Strike → Volibear W Frenzied Maul)

#### 10. Fizz (net +1.21)

- **0.90** untargetable: Playful makes Fizz untargetable, dodging Volibear's Stormbringer. Untargetable for 0.75 s; Stormbringer takes 0.93 s to land, enough to react. (Fizz E Playful → Volibear R Stormbringer)
- **0.60** untargetable: Playful makes Fizz untargetable, dodging Volibear's Thundering Smash. Untargetable for 0.75 s; Thundering Smash lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. (Fizz E Playful → Volibear Q Thundering Smash)
- **0.35** untargetable: Playful makes Fizz untargetable, dodging Volibear's Frenzied Maul. Untargetable for 0.75 s; Frenzied Maul takes 0.25 s to land, enough to react. (Fizz E Playful → Volibear W Frenzied Maul)
- Watch out: Stormbringer is displacement immune, ignoring Fizz's Chum the Waters (airborne) during it.

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Sivir | +1.62 | 1.62 | 0.00 |  |
| 2 | Nocturne | +1.42 | 1.42 | 0.00 |  |
| 3 | Xayah | +1.42 | 1.42 | 0.00 |  |
| 4 | Vladimir | +1.39 | 1.47 | 0.08 |  |
| 5 | Bard | +1.33 | 1.41 | 0.08 |  |
| 6 | Lissandra | +1.31 | 1.36 | 0.05 |  |
| 7 | Aurora | +1.28 | 1.28 | 0.00 |  |
| 8 | Fiora | +1.26 | 1.26 | 0.00 |  |
| 9 | Jax | +1.22 | 1.22 | 0.00 | attack dodge (Counter Strike) |
| 10 | Fizz | +1.21 | 1.29 | 0.08 |  |
| 11 | Maokai | +1.21 | 1.28 | 0.07 |  |
| 12 | Master Yi | +1.20 | 1.43 | 0.23 |  |
| 13 | Gwen | +1.19 | 1.19 | 0.00 |  |
| 14 | Udyr | +1.14 | 1.14 | 0.00 |  |
| 15 | Singed | +1.11 | 1.18 | 0.07 | grounding (Mega Adhesive) |
| 16 | Yuumi | +1.10 | 1.51 | 0.41 |  |
| 17 | Evelynn | +1.10 | 1.10 | 0.00 |  |
| 18 | Shaco | +1.10 | 1.10 | 0.00 |  |
| 19 | Teemo | +1.09 | 1.09 | 0.00 | blind (Blinding Dart), blind (Blinding Dart) |
| 20 | Zed | +1.09 | 1.09 | 0.00 |  |
| 21 | Morgana | +1.04 | 1.04 | 0.00 |  |
| 22 | Rek'Sai | +1.03 | 1.19 | 0.16 |  |
| 23 | Camille | +0.94 | 1.09 | 0.15 |  |
| 24 | Rengar | +0.91 | 0.91 | 0.00 |  |
| 25 | Kayle | +0.86 | 0.86 | 0.00 |  |
| 26 | Nilah | +0.83 | 0.91 | 0.08 | attack dodge (Jubilant Veil) |
| 27 | Gangplank | +0.77 | 0.77 | 0.00 |  |
| 28 | Shen | +0.76 | 1.21 | 0.45 | attack block (Spirit's Refuge) |
| 29 | Milio | +0.72 | 0.79 | 0.07 |  |
| 30 | Olaf | +0.61 | 0.61 | 0.00 |  |
| 31 | Kayn | +0.58 | 1.10 | 0.52 |  |
| 32 | Cassiopeia | +0.58 | 0.58 | 0.00 | grounding (Miasma) |
| 33 | Varus | +0.56 | 0.67 | 0.11 |  |
| 34 | Garen | +0.52 | 0.52 | 0.00 |  |
| 35 | Kalista | +0.47 | 0.66 | 0.19 |  |
| 36 | Lulu | +0.46 | 0.54 | 0.08 |  |
| 37 | Xin Zhao | +0.43 | 0.61 | 0.18 |  |
| 38 | Jinx | +0.39 | 0.43 | 0.04 |  |
| 39 | Sion | +0.38 | 0.63 | 0.25 |  |
| 40 | Viktor | +0.38 | 0.42 | 0.04 |  |
| 41 | Aphelios | +0.38 | 0.38 | 0.00 |  |
| 42 | Malzahar | +0.37 | 0.82 | 0.45 |  |
| 43 | Alistar | +0.36 | 0.48 | 0.12 |  |
| 44 | Ahri | +0.34 | 0.38 | 0.04 |  |
| 45 | Vex | +0.34 | 0.37 | 0.03 |  |
| 46 | Hwei | +0.33 | 0.40 | 0.07 |  |
| 47 | Veigar | +0.33 | 0.37 | 0.04 |  |
| 48 | Nasus | +0.33 | 0.33 | 0.00 |  |
| 49 | Kindred | +0.29 | 0.29 | 0.00 |  |
| 50 | Twitch | +0.29 | 0.29 | 0.00 |  |
| 51 | Zeri | +0.29 | 0.29 | 0.00 |  |
| 52 | Sona | +0.27 | 0.27 | 0.00 |  |
| 53 | Heimerdinger | +0.25 | 0.25 | 0.00 |  |
| 54 | Zaahen | +0.24 | 0.42 | 0.18 |  |
| 55 | Ashe | +0.24 | 0.24 | 0.00 |  |
| 56 | Kai'Sa | +0.24 | 0.24 | 0.00 |  |
| 57 | Yunara | +0.24 | 0.24 | 0.00 |  |
| 58 | Kled | +0.22 | 0.46 | 0.24 |  |
| 59 | Vayne | +0.22 | 0.29 | 0.07 |  |
| 60 | Corki | +0.22 | 0.22 | 0.00 |  |
| 61 | Elise | +0.22 | 0.22 | 0.00 |  |
| 62 | Ezreal | +0.22 | 0.22 | 0.00 |  |
| 63 | Senna | +0.22 | 0.22 | 0.00 |  |
| 64 | Smolder | +0.22 | 0.22 | 0.00 |  |
| 65 | Zilean | +0.22 | 0.22 | 0.00 |  |
| 66 | Katarina | +0.21 | 0.49 | 0.28 |  |
| 67 | Pantheon | +0.20 | 0.70 | 0.50 |  |
| 68 | Renata Glasc | +0.19 | 0.26 | 0.07 |  |
| 69 | Kennen | +0.19 | 0.19 | 0.00 |  |
| 70 | Lux | +0.19 | 0.19 | 0.00 |  |
| 71 | Nidalee | +0.19 | 0.19 | 0.00 |  |
| 72 | Mel | +0.18 | 0.18 | 0.00 |  |
| 73 | Seraphine | +0.18 | 0.18 | 0.00 |  |
| 74 | Soraka | +0.18 | 0.18 | 0.00 |  |
| 75 | Draven | +0.17 | 0.24 | 0.07 |  |
| 76 | Kog'Maw | +0.17 | 0.17 | 0.00 |  |
| 77 | Tristana | +0.16 | 0.24 | 0.08 |  |
| 78 | Zoe | +0.15 | 0.22 | 0.07 |  |
| 79 | Annie | +0.15 | 0.15 | 0.00 |  |
| 80 | Brand | +0.15 | 0.15 | 0.00 |  |
| 81 | Graves | +0.15 | 0.15 | 0.00 |  |
| 82 | Karma | +0.14 | 0.14 | 0.00 |  |
| 83 | LeBlanc | +0.14 | 0.14 | 0.00 |  |
| 84 | Skarner | +0.14 | 0.14 | 0.00 |  |
| 85 | Gnar | +0.13 | 0.21 | 0.08 |  |
| 86 | Jayce | +0.12 | 0.19 | 0.07 |  |
| 87 | Samira | +0.10 | 0.19 | 0.09 |  |
| 88 | Orianna | +0.09 | 0.17 | 0.08 |  |
| 89 | Syndra | +0.08 | 0.15 | 0.07 |  |
| 90 | Neeko | +0.07 | 0.15 | 0.08 |  |
| 91 | Amumu | +0.07 | 0.12 | 0.05 |  |
| 92 | Swain | +0.06 | 0.13 | 0.07 |  |
| 93 | Azir | +0.02 | 0.18 | 0.16 |  |
| 94 | Anivia | +0.02 | 0.16 | 0.14 |  |
| 95 | Malphite | +0.01 | 0.21 | 0.20 |  |
| 96 | Ziggs | +0.01 | 0.18 | 0.17 |  |
| 97 | Zyra | 0.00 | 0.16 | 0.16 |  |
| 98 | Urgot | 0.00 | 0.09 | 0.09 |  |
| 99 | Akali | 0.00 | 0.00 | 0.00 |  |
| 100 | Ambessa | 0.00 | 0.00 | 0.00 |  |
| 101 | Dr. Mundo | 0.00 | 0.00 | 0.00 |  |
| 102 | Ekko | 0.00 | 0.00 | 0.00 |  |
| 103 | Illaoi | 0.00 | 0.00 | 0.00 |  |
| 104 | Irelia | 0.00 | 0.00 | 0.00 |  |
| 105 | Kassadin | 0.00 | 0.00 | 0.00 |  |
| 106 | Kha'Zix | 0.00 | 0.00 | 0.00 |  |
| 107 | Leona | 0.00 | 0.00 | 0.00 |  |
| 108 | Locke | 0.00 | 0.00 | 0.00 |  |
| 109 | Renekton | 0.00 | 0.00 | 0.00 |  |
| 110 | Rumble | 0.00 | 0.00 | 0.00 |  |
| 111 | Shyvana | 0.00 | 0.00 | 0.00 |  |
| 112 | Talon | 0.00 | 0.00 | 0.00 |  |
| 113 | Taric | 0.00 | 0.00 | 0.00 |  |
| 114 | Tryndamere | 0.00 | 0.00 | 0.00 |  |
| 115 | Thresh | -0.01 | 0.12 | 0.13 |  |
| 116 | Aurelion Sol | -0.02 | 0.15 | 0.17 |  |
| 117 | Lillia | -0.02 | 0.06 | 0.08 |  |
| 118 | Poppy | -0.03 | 0.37 | 0.40 |  |
| 119 | Nami | -0.03 | 0.15 | 0.18 |  |
| 120 | Ivern | -0.03 | 0.12 | 0.15 |  |
| 121 | Caitlyn | -0.04 | 0.24 | 0.28 |  |
| 122 | Quinn | -0.04 | 0.24 | 0.28 |  |
| 123 | Briar | -0.05 | 0.00 | 0.05 |  |
| 124 | Lucian | -0.06 | 0.22 | 0.28 |  |
| 125 | Miss Fortune | -0.06 | 0.22 | 0.28 |  |
| 126 | Mordekaiser | -0.06 | 0.08 | 0.14 |  |
| 127 | Akshan | -0.07 | 0.21 | 0.28 |  |
| 128 | Bel'Veth | -0.07 | 0.00 | 0.07 |  |
| 129 | Cho'Gath | -0.07 | 0.00 | 0.07 |  |
| 130 | Darius | -0.07 | 0.00 | 0.07 |  |
| 131 | Sett | -0.07 | 0.00 | 0.07 |  |
| 132 | Trundle | -0.07 | 0.00 | 0.07 |  |
| 133 | Rammus | -0.08 | 0.32 | 0.40 |  |
| 134 | Twisted Fate | -0.08 | 0.27 | 0.35 |  |
| 135 | Braum | -0.08 | 0.00 | 0.08 |  |
| 136 | Diana | -0.08 | 0.00 | 0.08 |  |
| 137 | Hecarim | -0.08 | 0.00 | 0.08 |  |
| 138 | Lee Sin | -0.08 | 0.00 | 0.08 |  |
| 139 | Qiyana | -0.08 | 0.00 | 0.08 |  |
| 140 | Jhin | -0.10 | 0.18 | 0.28 |  |
| 141 | Sylas | -0.10 | 0.00 | 0.10 |  |
| 142 | Nautilus | -0.12 | 0.00 | 0.12 |  |
| 143 | Yone | -0.13 | 0.12 | 0.25 |  |
| 144 | Rakan | -0.13 | 0.07 | 0.20 |  |
| 145 | Yorick | -0.14 | 0.00 | 0.14 |  |
| 146 | Xerath | -0.15 | 0.17 | 0.32 |  |
| 147 | Karthus | -0.16 | 0.12 | 0.28 |  |
| 148 | Wukong | -0.16 | 0.00 | 0.16 |  |
| 149 | Ornn | -0.16 | 0.00 | 0.16 |  |
| 150 | Aatrox | -0.17 | 0.00 | 0.17 |  |
| 151 | K'Sante | -0.17 | 0.00 | 0.17 |  |
| 152 | Vel'Koz | -0.18 | 0.17 | 0.35 |  |
| 153 | Blitzcrank | -0.18 | 0.00 | 0.18 |  |
| 154 | Ryze | -0.19 | 0.16 | 0.35 |  |
| 155 | Riven | -0.20 | 0.00 | 0.20 |  |
| 156 | Pyke | -0.22 | 0.00 | 0.22 |  |
| 157 | Rell | -0.24 | 0.00 | 0.24 |  |
| 158 | Sejuani | -0.24 | 0.00 | 0.24 |  |
| 159 | Nunu & Willump | -0.25 | 0.31 | 0.56 |  |
| 160 | Warwick | -0.27 | 0.44 | 0.71 |  |
| 161 | Jarvan IV | -0.28 | 0.00 | 0.28 |  |
| 162 | Yasuo | -0.28 | 0.00 | 0.28 |  |
| 163 | Viego | -0.32 | 0.00 | 0.32 |  |
| 164 | Fiddlesticks | -0.33 | 0.12 | 0.45 |  |
| 165 | Gragas | -0.37 | 0.00 | 0.37 |  |
| 166 | Zac | -0.38 | 0.25 | 0.63 |  |
| 167 | Janna | -0.39 | 0.24 | 0.63 |  |
| 168 | Naafiri | -0.45 | 0.00 | 0.45 |  |
| 169 | Taliyah | -0.59 | 0.17 | 0.76 |  |
| 170 | Vi | -0.63 | 0.00 | 0.63 |  |
| 171 | Tahm Kench | -0.66 | 0.00 | 0.66 |  |
| 172 | Galio | -0.89 | 0.00 | 0.89 |  |

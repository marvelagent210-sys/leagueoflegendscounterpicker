# Counters to Lillia (patch 26.21)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Lillia: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Lillia wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Lillia --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Rengar | +0.86 | +1.00 | +1.00 | +1.00 | +0.46 | +1.00 | −0.23 |
| 2 | Poppy | +0.84 | +1.00 | +1.00 | +1.00 | +0.16 | +1.00 | +0.42 |
| 3 | K'Sante | +0.84 | +1.00 | +1.00 | +1.00 | +0.08 | +1.00 | +0.51 |
| 4 | Master Yi | +0.83 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | +0.59 |
| 5 | Kayle | +0.82 | +1.00 | +1.00 | +1.00 | +0.30 | +1.00 | −0.42 |
| 6 | Nilah | +0.82 | +1.00 | +1.00 | +1.00 | +0.22 | +1.00 | −0.19 |
| 7 | Jayce | +0.82 | +1.00 | +1.00 | +1.00 | +0.13 | +1.00 | +0.02 |
| 8 | Teemo | +0.81 | +1.00 | +1.00 | +1.00 | +0.13 | +1.00 | −0.14 |
| 9 | Zeri | +0.81 | +1.00 | +1.00 | +1.00 | +0.06 | +1.00 | +0.06 |
| 10 | Shyvana | +0.81 | +1.00 | +1.00 | +1.00 | +0.06 | +1.00 | −0.04 |
| 11 | Xayah | +0.81 | +1.00 | +1.00 | +1.00 | +0.02 | +1.00 | +0.07 |
| 12 | Zilean | +0.81 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | +0.15 |
| 13 | Twisted Fate | +0.80 | +1.00 | +1.00 | +1.00 | +0.05 | +1.00 | −0.16 |
| 14 | Yorick | +0.80 | +1.00 | +1.00 | +1.00 | −0.12 | +1.00 | +0.36 |
| 15 | Gragas | +0.80 | +1.00 | +1.00 | +1.00 | +0.07 | +1.00 | −0.25 |
| 16 | Vayne | +0.80 | +1.00 | +1.00 | +1.00 | +0.05 | +1.00 | −0.16 |
| 17 | Kog'Maw | +0.80 | +1.00 | +1.00 | +1.00 | +0.14 | +1.00 | −0.44 |
| 18 | Miss Fortune | +0.80 | +1.00 | +1.00 | +1.00 | +0.05 | +1.00 | −0.18 |
| 19 | Sylas | +0.80 | +1.00 | +1.00 | +1.00 | +0.12 | +1.00 | −0.42 |
| 20 | Samira | +0.80 | +1.00 | +1.00 | +1.00 | +0.05 | +1.00 | −0.20 |
| 21 | Yunara | +0.80 | +1.00 | +1.00 | +1.00 | +0.13 | +1.00 | −0.49 |
| 22 | Fiora | +0.79 | +1.00 | +1.00 | +1.00 | +0.02 | +1.00 | −0.17 |
| 23 | Aphelios | +0.79 | +1.00 | +1.00 | +1.00 | +0.12 | +1.00 | −0.47 |
| 24 | Darius | +0.79 | +1.00 | +1.00 | +1.00 | +0.02 | +1.00 | −0.18 |
| 25 | Lulu | +0.79 | +1.00 | +1.00 | +1.00 | +0.06 | +1.00 | −0.32 |
| 26 | Trundle | +0.79 | +1.00 | +1.00 | +1.00 | −0.12 | +1.00 | +0.23 |
| 27 | Gangplank | +0.79 | +1.00 | +1.00 | +1.00 | +0.03 | +1.00 | −0.25 |
| 28 | Riven | +0.79 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | −0.16 |
| 29 | Ashe | +0.79 | +1.00 | +1.00 | +1.00 | +0.05 | +1.00 | −0.39 |
| 30 | Bel'Veth | +0.79 | +1.00 | +1.00 | +1.00 | +0.08 | +1.00 | −0.48 |
| 31 | Orianna | +0.79 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | −0.28 |
| 32 | Urgot | +0.79 | +1.00 | +1.00 | +1.00 | +0.12 | – | −0.17 |
| 33 | Azir | +0.79 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | −0.25 |
| 34 | Kled | +0.78 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | −0.18 |
| 35 | Fizz | +0.78 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | −0.16 |
| 36 | Smolder | +0.78 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | −0.53 |
| 37 | Karma | +0.77 | +1.00 | +0.99 | +1.00 | −0.05 | +1.00 | −0.37 |
| 38 | Ivern | +0.77 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | −0.47 |
| 39 | Kalista | +0.77 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | −0.35 |
| 40 | Rakan | +0.77 | +1.00 | +1.00 | +1.00 | −0.07 | – | +0.08 |
| 41 | Kindred | +0.77 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | −0.59 |
| 42 | Nasus | +0.77 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | −0.53 |
| 43 | Graves | +0.77 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | −0.53 |
| 44 | Gwen | +0.76 | +1.00 | +1.00 | +1.00 | +0.02 | +0.78 | −0.36 |
| 45 | Corki | +0.76 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | −0.56 |
| 46 | Udyr | +0.76 | +1.00 | +1.00 | +1.00 | +0.04 | +0.48 | +0.13 |
| 47 | Gnar | +0.72 | +0.96 | +0.96 | +1.00 | +0.07 | +0.49 | −0.38 |
| 48 | Ezreal | +0.71 | +0.87 | +0.87 | +1.00 | −0.06 | +0.96 | −0.26 |
| 49 | Yasuo | +0.71 | +1.00 | +1.00 | +1.00 | +0.05 | +0.07 | −0.10 |
| 50 | Taric | +0.69 | +1.00 | +1.00 | +1.00 | +0.04 | +0.02 | −0.28 |
| 51 | Zaahen | +0.69 | +1.00 | +1.00 | +1.00 | +0.07 | +0.06 | −0.46 |
| 52 | Varus | +0.68 | +0.78 | +0.78 | +1.00 | +0.01 | +1.00 | −0.19 |
| 53 | Maokai | +0.68 | +1.00 | +1.00 | +1.00 | −0.06 | +0.08 | −0.42 |
| 54 | Sion | +0.66 | +0.94 | +1.00 | +1.00 | −0.03 | −0.40 | +0.41 |
| 55 | Nocturne | +0.64 | +1.00 | +1.00 | +1.00 | −0.12 | −0.40 | −0.03 |
| 56 | Pantheon | +0.62 | +1.00 | +1.00 | +1.00 | +0.05 | −0.88 | +0.06 |
| 57 | Kassadin | +0.62 | +1.00 | +1.00 | +1.00 | +0.06 | −1.00 | +0.23 |
| 58 | Xin Zhao | +0.61 | +1.00 | +1.00 | +1.00 | −0.03 | −0.69 | −0.32 |
| 59 | Garen | +0.61 | +1.00 | +1.00 | +1.00 | +0.14 | −0.99 | −0.31 |
| 60 | Yone | +0.61 | +1.00 | +1.00 | +1.00 | +0.03 | −0.65 | −0.65 |
| 61 | Jax | +0.60 | +1.00 | +1.00 | +1.00 | −0.02 | −0.85 | −0.13 |
| 62 | Swain | +0.60 | +1.00 | +0.29 | +1.00 | +0.02 | +1.00 | −0.40 |
| 63 | Tryndamere | +0.60 | +1.00 | +1.00 | +1.00 | −0.09 | −0.77 | −0.25 |
| 64 | Rammus | +0.59 | +1.00 | +1.00 | +1.00 | −0.04 | −1.00 | +0.03 |
| 65 | Lee Sin | +0.59 | +1.00 | +1.00 | +1.00 | +0.01 | −1.00 | −0.19 |
| 66 | Warwick | +0.59 | +1.00 | +1.00 | +1.00 | +0.04 | −1.00 | −0.38 |
| 67 | Camille | +0.59 | +1.00 | +1.00 | +1.00 | −0.08 | −0.88 | −0.29 |
| 68 | Volibear | +0.58 | +1.00 | +1.00 | +1.00 | −0.14 | −0.87 | −0.20 |
| 69 | Wukong | +0.58 | +1.00 | +1.00 | +1.00 | −0.25 | −1.00 | +0.39 |
| 70 | Sett | +0.57 | +1.00 | +1.00 | +1.00 | −0.09 | −1.00 | −0.27 |
| 71 | Cho'Gath | +0.57 | +1.00 | +1.00 | +1.00 | −0.10 | −1.00 | −0.40 |
| 72 | Olaf | +0.56 | +0.89 | +0.99 | +1.00 | −0.04 | −1.00 | −0.19 |
| 73 | Renekton | +0.54 | +1.00 | +0.59 | +1.00 | −0.07 | −0.30 | −0.29 |
| 74 | Aatrox | +0.54 | +1.00 | +1.00 | +1.00 | −0.15 | −1.00 | −0.78 |
| 75 | Neeko | +0.53 | +0.04 | +1.00 | +1.00 | +0.04 | +0.86 | −0.37 |
| 76 | Sivir | +0.49 | +0.41 | +0.40 | +1.00 | +0.00 | +1.00 | −0.18 |
| 77 | Kai'Sa | +0.49 | +0.44 | +0.44 | +1.00 | −0.05 | +1.00 | −0.53 |
| 78 | Braum | +0.48 | +1.00 | +0.83 | +0.75 | −0.05 | −1.00 | −0.35 |
| 79 | Elise | +0.46 | +0.93 | +0.56 | +0.96 | +0.12 | −1.00 | −0.41 |
| 80 | Fiddlesticks | +0.45 | +1.00 | +0.45 | +1.00 | −0.08 | −1.00 | −0.12 |
| 81 | Ziggs | +0.45 | +1.00 | +1.00 | +0.14 | +0.24 | −1.00 | −0.38 |
| 82 | Milio | +0.43 | +0.45 | +0.46 | +0.57 | +0.23 | +0.78 | −0.56 |
| 83 | Illaoi | +0.42 | +0.19 | +0.56 | +1.00 | +0.05 | +0.48 | −0.38 |
| 84 | Kennen | +0.42 | +0.81 | +0.68 | +0.84 | −0.07 | −1.00 | −0.15 |
| 85 | Viego | +0.39 | +0.65 | +0.55 | +1.00 | +0.03 | −1.00 | −0.37 |
| 86 | Mordekaiser | +0.37 | +0.31 | +0.82 | +1.00 | −0.06 | −1.00 | −0.17 |
| 87 | Malphite | +0.34 | +0.49 | +0.49 | +1.00 | +0.00 | −1.00 | −0.10 |
| 88 | Brand | +0.32 | +0.45 | +0.43 | +0.65 | +0.04 | −0.24 | −0.32 |
| 89 | Anivia | +0.31 | +0.45 | +0.36 | +0.55 | −0.10 | +0.16 | −0.06 |
| 90 | Lucian | +0.30 | −0.38 | +0.48 | +1.00 | −0.11 | +1.00 | −0.14 |
| 91 | Briar | +0.28 | +0.39 | +0.39 | +1.00 | −0.09 | −0.83 | −0.41 |
| 92 | Caitlyn | +0.28 | +0.04 | +0.09 | +0.89 | +0.07 | +0.84 | −0.56 |
| 93 | Jinx | +0.26 | −0.05 | −0.05 | +1.00 | +0.02 | +1.00 | −0.48 |
| 94 | Leona | +0.22 | +0.37 | +0.37 | +0.85 | −0.09 | −1.00 | −0.42 |
| 95 | Shaco | +0.22 | +1.00 | −0.00 | +0.00 | −0.09 | +0.00 | −0.38 |
| 96 | Ryze | +0.19 | −0.14 | −0.05 | +0.89 | −0.01 | +0.64 | −0.11 |
| 97 | Ambessa | +0.18 | +1.00 | +1.00 | −1.00 | −0.05 | −1.00 | −0.18 |
| 98 | Annie | +0.10 | −1.00 | +0.93 | +0.00 | +0.09 | +1.00 | +0.01 |
| 99 | Vi | +0.09 | −0.94 | +1.00 | +1.00 | −0.08 | −1.00 | −0.15 |
| 100 | Akshan | +0.08 | −0.05 | −0.05 | +0.18 | −0.06 | +1.00 | −0.34 |
| 101 | Dr. Mundo | +0.06 | +0.16 | +0.11 | +0.16 | −0.16 | −0.07 | −0.17 |
| 102 | Tahm Kench | +0.03 | +0.10 | +0.10 | +0.04 | +0.05 | −0.14 | −0.30 |
| 103 | Aurora | +0.02 | +0.62 | +0.66 | −1.00 | +0.04 | −0.95 | −0.32 |
| 104 | Irelia | −0.00 | −0.32 | −0.03 | +0.95 | +0.04 | −1.00 | −0.17 |
| 105 | Kayn | −0.03 | +0.01 | +0.26 | +0.13 | −0.06 | −1.00 | −0.25 |
| 106 | Galio | −0.03 | −0.04 | −0.01 | −0.04 | +0.06 | −0.17 | −0.07 |
| 107 | Zac | −0.05 | +0.03 | +0.03 | +0.02 | +0.01 | −0.44 | −0.54 |
| 108 | Singed | −0.09 | +0.06 | +0.01 | +0.02 | −0.04 | −0.94 | −0.21 |
| 109 | Rek'Sai | −0.11 | −0.01 | +0.05 | −0.01 | −0.01 | −0.97 | −0.33 |
| 110 | Draven | −0.13 | +0.36 | −0.20 | −0.77 | +0.03 | +0.01 | −0.48 |
| 111 | Quinn | −0.15 | −0.29 | −0.13 | −0.54 | −0.06 | +1.00 | −0.65 |
| 112 | Tristana | −0.18 | −0.70 | −0.70 | +1.00 | −0.01 | −0.12 | −0.34 |
| 113 | Morgana | −0.19 | −0.02 | −0.02 | −0.62 | +0.06 | −0.63 | +0.00 |
| 114 | Shen | −0.25 | −0.27 | −0.12 | −0.26 | +0.05 | −0.99 | −0.15 |
| 115 | Vel'Koz | −0.28 | −0.90 | −0.90 | +0.91 | +0.30 | −0.42 | −0.18 |
| 116 | Jhin | −0.28 | −0.87 | −0.87 | +1.00 | +0.02 | −0.25 | −0.40 |
| 117 | Jarvan IV | −0.29 | +1.00 | −0.97 | −1.00 | +0.03 | −1.00 | +0.01 |
| 118 | Ornn | −0.33 | −0.26 | −0.57 | −0.35 | +0.09 | −0.52 | −0.29 |
| 119 | Twitch | −0.33 | −0.04 | −0.12 | −1.00 | +0.08 | −0.85 | −0.36 |
| 120 | Janna | −0.33 | −0.56 | +0.09 | −0.73 | +0.06 | −0.56 | −0.39 |
| 121 | Hecarim | −0.39 | −0.95 | −0.95 | +1.00 | −0.01 | −1.00 | −0.30 |
| 122 | Sejuani | −0.43 | −1.00 | −1.00 | +1.00 | −0.12 | −1.00 | −0.23 |
| 123 | Rumble | −0.47 | −0.99 | −0.99 | +0.78 | −0.10 | −1.00 | −0.23 |
| 124 | Nunu & Willump | −0.48 | −0.25 | −1.00 | −0.26 | −0.03 | −1.00 | −0.28 |
| 125 | Thresh | −0.50 | −0.45 | −0.27 | −0.98 | −0.02 | −1.00 | −0.39 |
| 126 | Hwei | −0.53 | −0.98 | −0.96 | +0.03 | −0.09 | −0.25 | −0.25 |
| 127 | Zed | −0.54 | +0.00 | −1.00 | −0.95 | −0.15 | −1.00 | +0.48 |
| 128 | Akali | −0.54 | −0.76 | −0.08 | −0.99 | −0.10 | −1.00 | −0.37 |
| 129 | Nidalee | −0.57 | −0.71 | −0.71 | −0.39 | −0.07 | −1.00 | −0.51 |
| 130 | Vladimir | −0.58 | −0.93 | −0.14 | −0.77 | −0.26 | −1.00 | −0.42 |
| 131 | Rell | −0.69 | −1.00 | −0.50 | −1.00 | +0.04 | −1.00 | −0.43 |
| 132 | Diana | −0.73 | −0.89 | −0.89 | −0.89 | +0.02 | −1.00 | −0.27 |
| 133 | Nautilus | −0.74 | −0.73 | −0.98 | −1.00 | +0.04 | −1.00 | −0.35 |
| 134 | Mel | −0.74 | −0.90 | −0.88 | −1.00 | +0.13 | −1.00 | −0.32 |
| 135 | Bard | −0.74 | −0.96 | −0.79 | −1.00 | +0.06 | −1.00 | −0.29 |
| 136 | Aurelion Sol | −0.75 | −1.00 | −1.00 | −1.00 | +0.39 | −1.00 | −0.11 |
| 137 | Ahri | −0.78 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | +0.22 |
| 138 | Lux | −0.79 | −0.98 | −0.98 | −1.00 | +0.04 | −0.89 | −0.30 |
| 139 | Heimerdinger | −0.79 | −1.00 | −1.00 | −0.98 | +0.11 | −1.00 | −0.15 |
| 140 | Blitzcrank | −0.79 | −1.00 | −1.00 | −1.00 | +0.09 | −1.00 | −0.15 |
| 141 | Skarner | −0.80 | −1.00 | −1.00 | −0.96 | +0.03 | −1.00 | −0.24 |
| 142 | Cassiopeia | −0.80 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | −0.19 |
| 143 | Taliyah | −0.80 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | −0.20 |
| 144 | Amumu | −0.80 | −1.00 | −1.00 | −1.00 | −0.02 | −1.00 | −0.02 |
| 145 | Sona | −0.80 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | −0.07 |
| 146 | Seraphine | −0.80 | −0.97 | −0.94 | −1.00 | −0.04 | −1.00 | −0.43 |
| 147 | Syndra | −0.81 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.31 |
| 148 | Vex | −0.81 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | −0.07 |
| 149 | Lissandra | −0.81 | −1.00 | −1.00 | −1.00 | +0.00 | −1.00 | −0.18 |
| 150 | Soraka | −0.81 | −0.91 | −0.98 | −0.96 | −0.12 | −1.00 | −0.51 |
| 151 | Evelynn | −0.81 | −1.00 | −1.00 | −1.00 | +0.11 | −1.00 | −0.59 |
| 152 | Zyra | −0.81 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −0.30 |
| 153 | Renata Glasc | −0.82 | −1.00 | −1.00 | −1.00 | +0.01 | −0.88 | −0.62 |
| 154 | Kha'Zix | −0.82 | −1.00 | −1.00 | −1.00 | −0.15 | −1.00 | +0.10 |
| 155 | Malzahar | −0.82 | −1.00 | −1.00 | −1.00 | −0.02 | −1.00 | −0.33 |
| 156 | Locke | −0.82 | −0.97 | −0.97 | −1.00 | −0.10 | −1.00 | −0.40 |
| 157 | Zoe | −0.82 | −1.00 | −0.99 | −1.00 | −0.03 | −1.00 | −0.38 |
| 158 | Alistar | −0.82 | −1.00 | −1.00 | −1.00 | −0.09 | −1.00 | −0.18 |
| 159 | Naafiri | −0.82 | −1.00 | −1.00 | −1.00 | −0.08 | −1.00 | −0.20 |
| 160 | Veigar | −0.82 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −0.45 |
| 161 | Karthus | −0.82 | −0.97 | −1.00 | −1.00 | −0.08 | −1.00 | −0.37 |
| 162 | Nami | −0.82 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | −0.37 |
| 163 | Senna | −0.83 | −1.00 | −1.00 | −1.00 | −0.00 | −1.00 | −0.52 |
| 164 | Xerath | −0.83 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | −0.43 |
| 165 | Qiyana | −0.83 | −1.00 | −1.00 | −1.00 | −0.10 | −1.00 | −0.27 |
| 166 | Pyke | −0.84 | −1.00 | −1.00 | −1.00 | −0.14 | −1.00 | −0.29 |
| 167 | Katarina | −0.84 | −1.00 | −0.99 | −1.00 | −0.14 | −1.00 | −0.32 |
| 168 | LeBlanc | −0.84 | −1.00 | −0.99 | −1.00 | −0.11 | −1.00 | −0.44 |
| 169 | Talon | −0.84 | −1.00 | −0.97 | −1.00 | −0.18 | −1.00 | −0.45 |
| 170 | Viktor | −0.84 | −1.00 | −1.00 | −1.00 | −0.09 | −1.00 | −0.64 |
| 171 | Yuumi | −0.85 | −1.00 | −1.00 | −1.00 | −0.14 | −1.00 | −0.50 |
| 172 | Ekko | −0.86 | −1.00 | −1.00 | −1.00 | −0.19 | −1.00 | −0.63 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Lillia's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Lillia's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Lillia` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Mel (net +1.02)

- **0.80** projectile block: Rebuttal blocks Lillia's Lilting Lullaby, a projectile. Rebuttal for 0.75 s; Lilting Lullaby takes 0.4 s to land, enough to react. (Mel W Rebuttal → Lillia R Lilting Lullaby)
- **0.15** projectile block: Rebuttal blocks part of Lillia's Swirlseed, a projectile. Rebuttal for 0.75 s; Swirlseed takes 0.54 s to land, enough to react. Only part of the ability is a projectile. Swirlseed's origin is determined from Lillia's position at the start of cast, the rolling direction is determined from Lillia's position at the end of cast (when the projectile is created, not when the seed starts rolling). Projectile destroying effects will still make the rolling seed detonate upon colliding with them, but not when the initial arcing missile is destroyed.
  - If Unbreakable blocks the initial projectile, it is destroyed and deals 0 damage to him, as well as not triggering the cone-shaped area of effect. (Mel W Rebuttal → Lillia E Swirlseed)
- **0.15** range: Mel's basic attacks reach 225 units farther than Lillia's (550 vs 325 attack range). Lillia closes the gap with Watch Out! Eep!. (Mel basic attacks → Lillia basic attacks)

#### 2. Samira (net +1.02)

- **0.80** projectile block: Blade Whirl blocks Lillia's Lilting Lullaby, a projectile. Blade Whirl for 0.75 s; Lilting Lullaby takes 0.4 s to land, enough to react. (Samira W Blade Whirl → Lillia R Lilting Lullaby)
- **0.16** projectile block: Blade Whirl blocks part of Lillia's Swirlseed, a projectile. Blade Whirl for 0.75 s; Swirlseed takes 0.54 s to land, enough to react. Only part of the ability is a projectile. Swirlseed's origin is determined from Lillia's position at the start of cast, the rolling direction is determined from Lillia's position at the end of cast (when the projectile is created, not when the seed starts rolling). Projectile destroying effects will still make the rolling seed detonate upon colliding with them, but not when the initial arcing missile is destroyed.
  - If Unbreakable blocks the initial projectile, it is destroyed and deals 0 damage to him, as well as not triggering the cone-shaped area of effect. (Samira W Blade Whirl → Lillia E Swirlseed)
- **0.14** range: Samira's basic attacks reach 175 units farther than Lillia's (500 vs 325 attack range). Lillia closes the gap with Watch Out! Eep!. (Samira basic attacks → Lillia basic attacks)

#### 3. Aurora (net +1.00)

- **0.80** untargetable: Between Worlds makes Aurora untargetable, dodging Lillia's Lilting Lullaby. Untargetable for 0.4 s; Lilting Lullaby takes 0.4 s to land, enough to react. Does not destroy inbound projectiles. (Aurora R Between Worlds → Lillia R Lilting Lullaby)
- **0.16** range: Aurora's basic attacks reach 225 units farther than Lillia's (550 vs 325 attack range). Lillia closes the gap with Watch Out! Eep!. (Aurora basic attacks → Lillia basic attacks)
- **0.08** cc immunity: Between Worlds is displacement immune, ignoring Lillia's Lilting Lullaby (sleep) during it. Only during Between Worlds (0.4 s). (Aurora R Between Worlds → Lillia R Lilting Lullaby)

#### 4. Lissandra (net +0.99)

- **0.80** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Lillia's Lilting Lullaby. Untargetable for 2.5 s, long enough to use ahead of Lilting Lullaby. (Lissandra R Frozen Tomb → Lillia R Lilting Lullaby)
- **0.14** dash stop: Frozen Tomb's knockdown can stop Lillia's Watch Out! Eep! mid-dash. Must land during the dash. Fails if the dashing unit is crowd control immune, displacement immune, untargetable or spell shielded. (Lissandra R Frozen Tomb → Lillia W Watch Out! Eep!)
- **0.12** range: Lissandra's basic attacks reach 225 units farther than Lillia's (550 vs 325 attack range). Lillia closes the gap with Watch Out! Eep!. (Lissandra basic attacks → Lillia basic attacks)

#### 5. Xayah (net +0.99)

- **0.80** untargetable: Featherstorm makes Xayah untargetable, dodging Lillia's Lilting Lullaby. Untargetable for 1.5 s, long enough to use ahead of Lilting Lullaby. (Xayah R Featherstorm → Lillia R Lilting Lullaby)
- **0.19** range: Xayah's basic attacks reach 200 units farther than Lillia's (525 vs 325 attack range). Lillia closes the gap with Watch Out! Eep!. (Xayah basic attacks → Lillia basic attacks)

#### 6. Bard (net +0.97)

- **0.80** untargetable: Tempered Fate makes Bard untargetable, dodging Lillia's Lilting Lullaby. Untargetable for 2.5 s, long enough to use ahead of Lilting Lullaby. (Bard R Tempered Fate → Lillia R Lilting Lullaby)
- **0.17** range: Bard's basic attacks reach 175 units farther than Lillia's (500 vs 325 attack range). Lillia closes the gap with Watch Out! Eep!. (Bard basic attacks → Lillia basic attacks)

#### 7. Morgana (net +0.92)

- **0.80** cc immunity: Black Shield makes Morgana immune to Lillia's Lilting Lullaby (sleep, slow, drowsy). Immune for 5 s, long enough to use ahead of Lilting Lullaby. (Morgana E Black Shield → Lillia R Lilting Lullaby)
- **0.10** cc immunity: Black Shield makes Morgana immune to Lillia's Swirlseed (slow). Immune for 5 s, long enough to use ahead of Swirlseed. (Morgana E Black Shield → Lillia E Swirlseed)
- **0.07** range: Morgana's basic attacks reach 125 units farther than Lillia's (450 vs 325 attack range). Lillia closes the gap with Watch Out! Eep!. (Morgana basic attacks → Lillia basic attacks)

#### 8. Milio (net +0.89)

- **0.58** cleanse: Breath of Life cleanses Lillia's Lilting Lullaby (sleep, slow, drowsy) after it lands. 130 s cooldown; usable while crowd controlled. (Milio R Breath of Life → Lillia R Lilting Lullaby)
- **0.22** tenacity: Breath of Life's 65% tenacity shortens Lillia's Lilting Lullaby (sleep, slow). Breath of Life lasts 3 s on a 130 s cooldown. (Milio R Breath of Life → Lillia R Lilting Lullaby)
- **0.19** range: Milio's basic attacks reach 200 units farther than Lillia's (525 vs 325 attack range). Lillia closes the gap with Watch Out! Eep!. (Milio basic attacks → Lillia basic attacks)

#### 9. Yasuo (net +0.85)

- **0.80** projectile block: Wind Wall blocks Lillia's Lilting Lullaby, a projectile. Wind Wall for 4 s, long enough to use ahead of Lilting Lullaby. (Yasuo W Wind Wall → Lillia R Lilting Lullaby)
- **0.19** projectile block: Wind Wall blocks part of Lillia's Swirlseed, a projectile. Wind Wall for 4 s, long enough to use ahead of Swirlseed. Only part of the ability is a projectile. Swirlseed's origin is determined from Lillia's position at the start of cast, the rolling direction is determined from Lillia's position at the end of cast (when the projectile is created, not when the seed starts rolling). Projectile destroying effects will still make the rolling seed detonate upon colliding with them, but not when the initial arcing missile is destroyed.
  - If Unbreakable blocks the initial projectile, it is destroyed and deals 0 damage to him, as well as not triggering the cone-shaped area of effect. (Yasuo W Wind Wall → Lillia E Swirlseed)
- Watch out: Lillia's basic attacks reach 150 units farther than Yasuo's (325 vs 175 attack range).

#### 10. Master Yi (net +0.84)

- **0.80** untargetable: Alpha Strike makes Master Yi untargetable, dodging Lillia's Lilting Lullaby. Untargetable for ?; Lilting Lullaby takes 0.4 s to land, enough to react. (Master Yi Q Alpha Strike → Lillia R Lilting Lullaby)
- **0.16** cleanse: Highlander cleanses Lillia's Lilting Lullaby (slow) after it lands. 85 s cooldown; usable while crowd controlled. Doesn't remove sleep, drowsy. (Master Yi R Highlander → Lillia R Lilting Lullaby)
- **0.09** cc immunity: Highlander makes Master Yi immune to Lillia's Lilting Lullaby (slow). Highlander lasts 7 s on a 85 s cooldown. (Master Yi R Highlander → Lillia R Lilting Lullaby)
- Watch out: Lilting Lullaby's sleep interrupts Master Yi's Meditate (normal channel).

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Mel | +1.02 | 1.02 | 0.00 | projectile block (Rebuttal) |
| 2 | Samira | +1.02 | 1.02 | 0.00 | projectile block (Blade Whirl) |
| 3 | Aurora | +1.00 | 1.00 | 0.00 |  |
| 4 | Lissandra | +0.99 | 0.99 | 0.00 |  |
| 5 | Xayah | +0.99 | 0.99 | 0.00 |  |
| 6 | Bard | +0.97 | 0.97 | 0.00 |  |
| 7 | Morgana | +0.92 | 0.92 | 0.00 |  |
| 8 | Milio | +0.89 | 0.89 | 0.00 |  |
| 9 | Yasuo | +0.85 | 0.90 | 0.05 | projectile block (Wind Wall) |
| 10 | Master Yi | +0.84 | 1.02 | 0.18 |  |
| 11 | Fiora | +0.83 | 0.93 | 0.10 |  |
| 12 | Vladimir | +0.82 | 0.87 | 0.05 |  |
| 13 | Braum | +0.81 | 0.92 | 0.11 | projectile block (Unbreakable) |
| 14 | Kled | +0.81 | 0.83 | 0.02 |  |
| 15 | Camille | +0.79 | 0.84 | 0.05 |  |
| 16 | Rek'Sai | +0.79 | 0.84 | 0.05 |  |
| 17 | Kalista | +0.79 | 0.79 | 0.00 |  |
| 18 | Zaahen | +0.78 | 0.83 | 0.05 |  |
| 19 | Fizz | +0.76 | 0.80 | 0.04 |  |
| 20 | Udyr | +0.75 | 0.86 | 0.11 |  |
| 21 | Evelynn | +0.73 | 0.80 | 0.07 |  |
| 22 | Shaco | +0.73 | 0.80 | 0.07 |  |
| 23 | Zed | +0.73 | 0.80 | 0.07 |  |
| 24 | Gwen | +0.70 | 0.80 | 0.10 |  |
| 25 | Maokai | +0.69 | 0.80 | 0.11 |  |
| 26 | Kayle | +0.67 | 0.67 | 0.00 |  |
| 27 | Sivir | +0.62 | 0.62 | 0.00 |  |
| 28 | Olaf | +0.61 | 0.83 | 0.22 |  |
| 29 | Sion | +0.59 | 0.83 | 0.24 |  |
| 30 | Yuumi | +0.55 | 0.91 | 0.36 |  |
| 31 | Alistar | +0.55 | 0.66 | 0.11 |  |
| 32 | Rengar | +0.47 | 0.69 | 0.22 |  |
| 33 | Gangplank | +0.46 | 0.68 | 0.22 |  |
| 34 | Vex | +0.46 | 0.46 | 0.00 |  |
| 35 | Teemo | +0.45 | 0.45 | 0.00 |  |
| 36 | Jinx | +0.44 | 0.44 | 0.00 |  |
| 37 | Hwei | +0.43 | 0.43 | 0.00 |  |
| 38 | Warwick | +0.42 | 0.97 | 0.55 |  |
| 39 | Viktor | +0.42 | 0.42 | 0.00 |  |
| 40 | Cassiopeia | +0.41 | 0.41 | 0.00 |  |
| 41 | Lulu | +0.41 | 0.41 | 0.00 |  |
| 42 | Ahri | +0.39 | 0.39 | 0.00 |  |
| 43 | Veigar | +0.38 | 0.38 | 0.00 |  |
| 44 | Kayn | +0.37 | 0.80 | 0.43 |  |
| 45 | Nocturne | +0.37 | 0.48 | 0.11 |  |
| 46 | Malzahar | +0.34 | 0.67 | 0.33 |  |
| 47 | Tristana | +0.34 | 0.34 | 0.00 |  |
| 48 | Aphelios | +0.33 | 0.33 | 0.00 |  |
| 49 | Xin Zhao | +0.32 | 0.40 | 0.08 |  |
| 50 | Garen | +0.27 | 0.43 | 0.16 |  |
| 51 | Singed | +0.26 | 0.48 | 0.22 |  |
| 52 | Ashe | +0.25 | 0.25 | 0.00 |  |
| 53 | Zeri | +0.25 | 0.25 | 0.00 |  |
| 54 | Varus | +0.24 | 0.29 | 0.05 |  |
| 55 | Twitch | +0.24 | 0.24 | 0.00 |  |
| 56 | Vayne | +0.24 | 0.24 | 0.00 |  |
| 57 | Sona | +0.23 | 0.23 | 0.00 |  |
| 58 | Heimerdinger | +0.22 | 0.22 | 0.00 |  |
| 59 | Kindred | +0.22 | 0.22 | 0.00 |  |
| 60 | Renata Glasc | +0.22 | 0.22 | 0.00 |  |
| 61 | Senna | +0.22 | 0.22 | 0.00 |  |
| 62 | Yunara | +0.22 | 0.22 | 0.00 |  |
| 63 | Draven | +0.20 | 0.20 | 0.00 |  |
| 64 | Kai'Sa | +0.19 | 0.19 | 0.00 |  |
| 65 | Yone | +0.18 | 0.22 | 0.04 |  |
| 66 | Corki | +0.18 | 0.18 | 0.00 |  |
| 67 | Elise | +0.18 | 0.18 | 0.00 |  |
| 68 | Ezreal | +0.18 | 0.18 | 0.00 |  |
| 69 | Smolder | +0.18 | 0.18 | 0.00 |  |
| 70 | Zilean | +0.18 | 0.18 | 0.00 |  |
| 71 | Zoe | +0.18 | 0.18 | 0.00 |  |
| 72 | Anivia | +0.16 | 0.16 | 0.00 |  |
| 73 | Annie | +0.16 | 0.16 | 0.00 |  |
| 74 | Gnar | +0.16 | 0.16 | 0.00 |  |
| 75 | Kennen | +0.16 | 0.16 | 0.00 |  |
| 76 | Lux | +0.16 | 0.16 | 0.00 |  |
| 77 | Nilah | +0.15 | 0.20 | 0.05 |  |
| 78 | Nidalee | +0.15 | 0.15 | 0.00 |  |
| 79 | Soraka | +0.15 | 0.15 | 0.00 |  |
| 80 | Ziggs | +0.15 | 0.15 | 0.00 |  |
| 81 | Zyra | +0.15 | 0.15 | 0.00 |  |
| 82 | Jayce | +0.14 | 0.14 | 0.00 |  |
| 83 | Seraphine | +0.14 | 0.14 | 0.00 |  |
| 84 | Azir | +0.13 | 0.13 | 0.00 |  |
| 85 | Kog'Maw | +0.13 | 0.13 | 0.00 |  |
| 86 | Orianna | +0.13 | 0.13 | 0.00 |  |
| 87 | Jax | +0.12 | 0.23 | 0.11 |  |
| 88 | Brand | +0.12 | 0.12 | 0.00 |  |
| 89 | Nami | +0.12 | 0.12 | 0.00 |  |
| 90 | Neeko | +0.12 | 0.12 | 0.00 |  |
| 91 | Syndra | +0.12 | 0.12 | 0.00 |  |
| 92 | Malphite | +0.11 | 0.22 | 0.11 |  |
| 93 | K'Sante | +0.11 | 0.16 | 0.05 |  |
| 94 | Karma | +0.11 | 0.11 | 0.00 |  |
| 95 | LeBlanc | +0.11 | 0.11 | 0.00 |  |
| 96 | Swain | +0.10 | 0.10 | 0.00 |  |
| 97 | Poppy | +0.08 | 0.38 | 0.30 |  |
| 98 | Graves | +0.08 | 0.08 | 0.00 |  |
| 99 | Thresh | +0.07 | 0.07 | 0.00 |  |
| 100 | Aurelion Sol | +0.06 | 0.12 | 0.06 |  |
| 101 | Quinn | +0.05 | 0.19 | 0.14 |  |
| 102 | Caitlyn | +0.04 | 0.29 | 0.25 |  |
| 103 | Jarvan IV | +0.04 | 0.08 | 0.04 |  |
| 104 | Amumu | +0.03 | 0.14 | 0.11 |  |
| 105 | Hecarim | +0.03 | 0.08 | 0.05 |  |
| 106 | Ornn | +0.03 | 0.08 | 0.05 |  |
| 107 | Volibear | +0.02 | 0.08 | 0.06 |  |
| 108 | Ivern | +0.01 | 0.08 | 0.07 |  |
| 109 | Zac | 0.00 | 0.30 | 0.30 |  |
| 110 | Nasus | 0.00 | 0.22 | 0.22 |  |
| 111 | Rakan | 0.00 | 0.00 | 0.00 |  |
| 112 | Urgot | 0.00 | 0.00 | 0.00 |  |
| 113 | Shyvana | -0.02 | 0.08 | 0.10 |  |
| 114 | Illaoi | -0.03 | 0.08 | 0.11 |  |
| 115 | Sett | -0.03 | 0.08 | 0.11 |  |
| 116 | Rammus | -0.04 | 0.22 | 0.26 |  |
| 117 | Sylas | -0.04 | 0.00 | 0.04 |  |
| 118 | Briar | -0.05 | 0.00 | 0.05 |  |
| 119 | Wukong | -0.05 | 0.00 | 0.05 |  |
| 120 | Rell | -0.05 | 0.00 | 0.05 |  |
| 121 | Akshan | -0.06 | 0.16 | 0.22 |  |
| 122 | Skarner | -0.06 | 0.13 | 0.19 |  |
| 123 | Viego | -0.06 | 0.08 | 0.14 |  |
| 124 | Bel'Veth | -0.06 | 0.00 | 0.06 |  |
| 125 | Qiyana | -0.06 | 0.00 | 0.06 |  |
| 126 | Akali | -0.07 | 0.00 | 0.07 |  |
| 127 | Ambessa | -0.07 | 0.00 | 0.07 |  |
| 128 | Ekko | -0.07 | 0.00 | 0.07 |  |
| 129 | Irelia | -0.07 | 0.00 | 0.07 |  |
| 130 | Lee Sin | -0.07 | 0.00 | 0.07 |  |
| 131 | Riven | -0.07 | 0.00 | 0.07 |  |
| 132 | Talon | -0.07 | 0.00 | 0.07 |  |
| 133 | Miss Fortune | -0.08 | 0.18 | 0.26 |  |
| 134 | Lucian | -0.08 | 0.17 | 0.25 |  |
| 135 | Aatrox | -0.08 | 0.00 | 0.08 |  |
| 136 | Nautilus | -0.08 | 0.00 | 0.08 |  |
| 137 | Tryndamere | -0.08 | 0.00 | 0.08 |  |
| 138 | Jhin | -0.10 | 0.15 | 0.25 |  |
| 139 | Vel'Koz | -0.10 | 0.13 | 0.23 |  |
| 140 | Diana | -0.10 | 0.00 | 0.10 |  |
| 141 | Kassadin | -0.10 | 0.00 | 0.10 |  |
| 142 | Sejuani | -0.10 | 0.00 | 0.10 |  |
| 143 | Mordekaiser | -0.11 | 0.05 | 0.16 |  |
| 144 | Kha'Zix | -0.11 | 0.00 | 0.11 |  |
| 145 | Leona | -0.11 | 0.00 | 0.11 |  |
| 146 | Locke | -0.11 | 0.00 | 0.11 |  |
| 147 | Renekton | -0.11 | 0.00 | 0.11 |  |
| 148 | Pantheon | -0.13 | 0.40 | 0.53 |  |
| 149 | Twisted Fate | -0.14 | 0.21 | 0.35 |  |
| 150 | Pyke | -0.14 | 0.00 | 0.14 |  |
| 151 | Xerath | -0.16 | 0.13 | 0.29 |  |
| 152 | Darius | -0.16 | 0.00 | 0.16 |  |
| 153 | Trundle | -0.16 | 0.00 | 0.16 |  |
| 154 | Yorick | -0.16 | 0.00 | 0.16 |  |
| 155 | Katarina | -0.17 | 0.12 | 0.29 |  |
| 156 | Janna | -0.18 | 0.20 | 0.38 |  |
| 157 | Taric | -0.19 | 0.00 | 0.19 |  |
| 158 | Vi | -0.21 | 0.08 | 0.29 |  |
| 159 | Karthus | -0.21 | 0.07 | 0.28 |  |
| 160 | Gragas | -0.21 | 0.00 | 0.21 |  |
| 161 | Ryze | -0.22 | 0.13 | 0.35 |  |
| 162 | Blitzcrank | -0.22 | 0.00 | 0.22 |  |
| 163 | Cho'Gath | -0.22 | 0.00 | 0.22 |  |
| 164 | Dr. Mundo | -0.22 | 0.00 | 0.22 |  |
| 165 | Rumble | -0.22 | 0.00 | 0.22 |  |
| 166 | Fiddlesticks | -0.25 | 0.09 | 0.34 |  |
| 167 | Nunu & Willump | -0.28 | 0.28 | 0.56 |  |
| 168 | Shen | -0.30 | 0.22 | 0.52 |  |
| 169 | Tahm Kench | -0.33 | 0.00 | 0.33 |  |
| 170 | Taliyah | -0.35 | 0.13 | 0.48 |  |
| 171 | Naafiri | -0.43 | 0.00 | 0.43 |  |
| 172 | Galio | -0.60 | 0.00 | 0.60 |  |

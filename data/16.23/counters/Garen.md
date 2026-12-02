# Counters to Garen (patch 26.23)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Garen: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Garen wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Garen --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Vayne | +0.87 | +1.00 | +1.00 | +1.00 | +0.20 | +1.00 | +0.71 |
| 2 | Poppy | +0.86 | +1.00 | +1.00 | +1.00 | +0.35 | – | +0.43 |
| 3 | Udyr | +0.84 | +1.00 | +1.00 | +1.00 | +0.08 | – | +0.97 |
| 4 | Trundle | +0.84 | +1.00 | +1.00 | +1.00 | +0.07 | – | +0.92 |
| 5 | Olaf | +0.84 | +1.00 | +1.00 | +1.00 | +0.05 | – | +0.89 |
| 6 | Nasus | +0.83 | +1.00 | +1.00 | +1.00 | +0.04 | – | +0.90 |
| 7 | Yorick | +0.83 | +1.00 | +1.00 | +1.00 | +0.03 | – | +0.91 |
| 8 | Malphite | +0.83 | +1.00 | +1.00 | +1.00 | +0.15 | – | +0.54 |
| 9 | Ivern | +0.83 | +1.00 | +1.00 | +1.00 | +0.11 | +1.00 | +0.22 |
| 10 | Neeko | +0.82 | +1.00 | +0.98 | +1.00 | +0.18 | +1.00 | +0.03 |
| 11 | Ashe | +0.82 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | +0.35 |
| 12 | Morgana | +0.82 | +1.00 | +1.00 | +1.00 | +0.13 | +0.99 | −0.01 |
| 13 | Annie | +0.82 | +1.00 | +1.00 | +1.00 | +0.06 | +1.00 | +0.14 |
| 14 | Darius | +0.82 | +1.00 | +1.00 | +1.00 | +0.30 | – | −0.22 |
| 15 | Rakan | +0.82 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | +0.50 |
| 16 | Master Yi | +0.81 | +1.00 | +1.00 | +1.00 | −0.14 | +1.00 | +0.72 |
| 17 | Yasuo | +0.81 | +1.00 | +1.00 | +1.00 | +0.00 | – | +0.57 |
| 18 | Yunara | +0.81 | +1.00 | +1.00 | +1.00 | +0.10 | +1.00 | −0.16 |
| 19 | Dr. Mundo | +0.80 | +1.00 | +1.00 | +1.00 | +0.02 | – | +0.42 |
| 20 | Taric | +0.80 | +1.00 | +1.00 | +1.00 | +0.11 | – | +0.12 |
| 21 | Twisted Fate | +0.80 | +1.00 | +1.00 | +1.00 | +0.09 | +1.00 | −0.22 |
| 22 | Xayah | +0.80 | +1.00 | +1.00 | +1.00 | +0.08 | +1.00 | −0.26 |
| 23 | Maokai | +0.80 | +1.00 | +1.00 | +1.00 | +0.08 | – | +0.14 |
| 24 | Sivir | +0.79 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.00 |
| 25 | Cassiopeia | +0.79 | +1.00 | +1.00 | +0.89 | +0.07 | +1.00 | +0.08 |
| 26 | Tahm Kench | +0.79 | +1.00 | +1.00 | +1.00 | +0.08 | – | +0.02 |
| 27 | Karma | +0.79 | +1.00 | +1.00 | +0.93 | +0.03 | +1.00 | +0.04 |
| 28 | Kalista | +0.79 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | −0.20 |
| 29 | Quinn | +0.79 | +1.00 | +1.00 | +1.00 | +0.15 | +1.00 | −0.67 |
| 30 | Pantheon | +0.79 | +1.00 | +1.00 | +1.00 | −0.02 | – | +0.26 |
| 31 | Shyvana | +0.79 | +1.00 | +1.00 | +1.00 | −0.13 | – | +0.54 |
| 32 | Jax | +0.79 | +1.00 | +1.00 | +1.00 | −0.09 | – | +0.42 |
| 33 | Tryndamere | +0.78 | +1.00 | +1.00 | +1.00 | −0.12 | – | +0.48 |
| 34 | Aphelios | +0.78 | +1.00 | +1.00 | +1.00 | +0.09 | +1.00 | −0.62 |
| 35 | Zaahen | +0.78 | +1.00 | +1.00 | +1.00 | −0.10 | – | +0.30 |
| 36 | Diana | +0.77 | +1.00 | +1.00 | +1.00 | −0.02 | – | −0.06 |
| 37 | Braum | +0.77 | +1.00 | +1.00 | +1.00 | −0.09 | – | +0.14 |
| 38 | Aatrox | +0.77 | +1.00 | +1.00 | +1.00 | +0.02 | – | −0.25 |
| 39 | Fiora | +0.76 | +1.00 | +1.00 | +1.00 | −0.27 | – | +0.52 |
| 40 | Kled | +0.76 | +1.00 | +1.00 | +1.00 | −0.14 | – | +0.05 |
| 41 | Xin Zhao | +0.76 | +1.00 | +1.00 | +1.00 | −0.14 | – | +0.03 |
| 42 | Brand | +0.75 | +0.99 | +1.00 | +1.00 | −0.04 | +0.82 | −0.44 |
| 43 | Gnar | +0.75 | +1.00 | +0.80 | +0.94 | +0.16 | +0.69 | +0.30 |
| 44 | Zac | +0.73 | +0.99 | +0.95 | +0.95 | −0.16 | – | +0.17 |
| 45 | Hwei | +0.72 | +1.00 | +1.00 | +0.98 | +0.04 | +0.19 | +0.05 |
| 46 | Lulu | +0.72 | +1.00 | +1.00 | +1.00 | +0.09 | +0.20 | −0.30 |
| 47 | Vel'Koz | +0.71 | +0.97 | +0.61 | +1.00 | +0.15 | +1.00 | −0.21 |
| 48 | Jayce | +0.67 | +0.68 | +0.68 | +1.00 | +0.19 | – | +0.60 |
| 49 | Aurora | +0.58 | +1.00 | +0.89 | +0.00 | −0.03 | +1.00 | +0.23 |
| 50 | Illaoi | +0.49 | +0.33 | +0.75 | +1.00 | −0.09 | – | −0.29 |
| 51 | Draven | +0.42 | +1.00 | +1.00 | −1.00 | +0.12 | +1.00 | +0.03 |
| 52 | Kayle | +0.41 | +1.00 | +1.00 | −1.00 | +0.15 | +0.85 | −0.03 |
| 53 | Volibear | +0.40 | +0.55 | +0.55 | +0.55 | −0.14 | – | −0.03 |
| 54 | Smolder | +0.40 | +1.00 | +1.00 | −1.00 | +0.14 | +1.00 | −0.51 |
| 55 | Azir | +0.39 | +1.00 | +1.00 | −1.00 | −0.06 | +1.00 | +0.06 |
| 56 | Jinx | +0.39 | +0.82 | +0.39 | +0.24 | −0.06 | +0.76 | −0.51 |
| 57 | Bard | +0.39 | +0.35 | +0.76 | +1.00 | +0.09 | −0.91 | −0.31 |
| 58 | Tristana | +0.37 | +1.00 | +1.00 | −1.00 | −0.12 | +1.00 | −0.25 |
| 59 | Lux | +0.36 | +0.38 | +0.64 | +0.00 | +0.04 | +0.93 | +0.04 |
| 60 | Bel'Veth | +0.34 | +1.00 | +1.00 | −1.00 | +0.11 | – | −0.13 |
| 61 | Kai'Sa | +0.33 | +1.00 | +1.00 | −1.00 | −0.32 | +1.00 | −0.40 |
| 62 | Teemo | +0.32 | +1.00 | −1.00 | +1.00 | +0.08 | +1.00 | +0.16 |
| 63 | Syndra | +0.31 | +1.00 | −1.00 | +1.00 | +0.06 | +1.00 | +0.10 |
| 64 | Mordekaiser | +0.30 | +0.86 | +0.15 | +0.15 | −0.02 | – | −0.18 |
| 65 | Mel | +0.25 | +0.93 | +0.49 | −1.00 | −0.02 | +1.00 | −0.07 |
| 66 | Zilean | +0.24 | −1.00 | +1.00 | +1.00 | +0.26 | +0.00 | +0.11 |
| 67 | Milio | +0.24 | +0.48 | +0.95 | −1.00 | +0.08 | +0.79 | −0.17 |
| 68 | Camille | +0.24 | +1.00 | −1.00 | +1.00 | −0.08 | – | +0.52 |
| 69 | Nocturne | +0.23 | +0.00 | +0.00 | +1.00 | −0.12 | – | +0.51 |
| 70 | Renekton | +0.18 | −1.00 | +1.00 | +1.00 | −0.14 | – | −0.32 |
| 71 | Elise | +0.16 | +0.60 | +0.66 | −1.00 | +0.09 | +0.32 | −0.01 |
| 72 | Anivia | +0.13 | +0.17 | +0.13 | +0.20 | −0.18 | +0.35 | +0.26 |
| 73 | Kog'Maw | +0.13 | +1.00 | −1.00 | +0.00 | +0.19 | +1.00 | −0.00 |
| 74 | Heimerdinger | +0.11 | −0.96 | +0.98 | +1.00 | +0.09 | −1.00 | −0.09 |
| 75 | Lucian | +0.11 | +1.00 | −1.00 | +1.00 | −0.04 | −1.00 | +0.31 |
| 76 | Miss Fortune | +0.10 | +1.00 | −1.00 | +1.00 | +0.00 | −1.00 | −0.08 |
| 77 | Zeri | +0.09 | +1.00 | −1.00 | +0.00 | −0.18 | +1.00 | +0.42 |
| 78 | Orianna | +0.07 | +0.00 | −1.00 | +1.00 | +0.06 | +1.00 | +0.17 |
| 79 | Warwick | +0.06 | +0.00 | +1.00 | −1.00 | −0.07 | – | +0.38 |
| 80 | Sion | +0.05 | +0.00 | +0.00 | +0.00 | +0.13 | – | +0.43 |
| 81 | Singed | +0.01 | +0.06 | −0.06 | +0.06 | −0.04 | – | +0.12 |
| 82 | Lee Sin | −0.06 | +0.00 | −1.00 | +1.00 | +0.01 | – | −0.05 |
| 83 | Janna | −0.06 | +1.00 | −1.00 | +0.00 | +0.07 | −0.68 | −0.13 |
| 84 | Cho'Gath | −0.11 | +1.00 | −0.69 | −0.69 | −0.11 | – | −0.49 |
| 85 | Twitch | −0.16 | −1.00 | +0.00 | +0.00 | +0.03 | +1.00 | −0.27 |
| 86 | Ambessa | −0.16 | +1.00 | −1.00 | −1.00 | +0.23 | – | +0.43 |
| 87 | Varus | −0.17 | −1.00 | +1.00 | −1.00 | −0.11 | +0.38 | +0.10 |
| 88 | K'Sante | −0.18 | +1.00 | −1.00 | −1.00 | +0.28 | – | +0.00 |
| 89 | Kennen | −0.21 | −1.00 | −0.95 | +1.00 | −0.08 | +0.77 | +0.21 |
| 90 | Sett | −0.22 | +1.00 | −1.00 | −1.00 | +0.01 | – | +0.02 |
| 91 | Ahri | −0.23 | +0.94 | −1.00 | −1.00 | −0.03 | −0.21 | +0.19 |
| 92 | Sona | −0.23 | +0.50 | −1.00 | −1.00 | −0.07 | +1.00 | +0.11 |
| 93 | Shen | −0.23 | +0.00 | +0.00 | −1.00 | −0.03 | – | −0.08 |
| 94 | Senna | −0.24 | +0.60 | −1.00 | −1.00 | +0.17 | +0.37 | −0.01 |
| 95 | Seraphine | −0.30 | −1.00 | −1.00 | +1.00 | +0.01 | +0.00 | −0.06 |
| 96 | Urgot | −0.31 | +0.92 | −1.00 | −1.00 | +0.20 | −1.00 | −0.43 |
| 97 | Jhin | −0.31 | +1.00 | −1.00 | −1.00 | +0.05 | −1.00 | −0.41 |
| 98 | Veigar | −0.32 | −1.00 | +1.00 | −1.00 | −0.05 | −1.00 | −0.20 |
| 99 | Lillia | −0.33 | +0.10 | −1.00 | −1.00 | −0.15 | +1.00 | +0.33 |
| 100 | Kayn | −0.40 | −1.00 | +0.43 | −1.00 | −0.17 | – | +0.20 |
| 101 | Ezreal | −0.42 | +0.07 | −1.00 | −1.00 | +0.05 | +0.07 | −0.05 |
| 102 | Zyra | −0.42 | −1.00 | +0.00 | −1.00 | +0.03 | +0.25 | −0.02 |
| 103 | Wukong | −0.51 | −1.00 | +0.00 | −1.00 | −0.11 | – | +0.21 |
| 104 | Ziggs | −0.54 | +0.00 | −1.00 | −1.00 | −0.01 | −1.00 | +0.16 |
| 105 | Caitlyn | −0.56 | −0.43 | −0.78 | −1.00 | +0.10 | −0.37 | −0.68 |
| 106 | Rell | −0.62 | −1.00 | −1.00 | −1.00 | −0.04 | +1.00 | −0.34 |
| 107 | Viktor | −0.64 | −1.00 | −1.00 | +0.00 | −0.12 | −1.00 | −0.53 |
| 108 | Renata Glasc | −0.69 | −0.93 | −1.00 | −1.00 | −0.09 | +0.40 | −0.59 |
| 109 | Corki | −0.69 | −1.00 | −1.00 | −1.00 | +0.07 | +0.00 | −0.03 |
| 110 | Soraka | −0.71 | −1.00 | −0.61 | −1.00 | +0.02 | −1.00 | −0.26 |
| 111 | Rengar | −0.72 | −1.00 | −1.00 | −1.00 | +0.11 | – | +0.70 |
| 112 | Yone | −0.74 | −0.77 | −1.00 | −1.00 | −0.10 | – | −0.12 |
| 113 | Ornn | −0.74 | −1.00 | −1.00 | −1.00 | +0.22 | – | +0.02 |
| 114 | LeBlanc | −0.74 | −1.00 | −1.00 | −1.00 | −0.05 | −0.12 | −0.43 |
| 115 | Gangplank | −0.74 | −1.00 | −1.00 | −1.00 | +0.08 | – | +0.37 |
| 116 | Lissandra | −0.74 | −1.00 | −1.00 | −1.00 | −0.06 | −0.47 | +0.23 |
| 117 | Gwen | −0.75 | −1.00 | −1.00 | −1.00 | −0.01 | – | +0.51 |
| 118 | Aurelion Sol | −0.75 | −1.00 | −1.00 | −1.00 | +0.33 | −1.00 | −0.04 |
| 119 | Jarvan IV | −0.76 | −1.00 | −1.00 | −1.00 | −0.12 | – | +0.67 |
| 120 | Nami | −0.76 | −0.86 | −0.86 | −1.00 | −0.10 | −0.86 | −0.61 |
| 121 | Rammus | −0.76 | −1.00 | −1.00 | −1.00 | −0.07 | – | +0.46 |
| 122 | Zoe | −0.77 | −0.99 | −0.84 | −1.00 | −0.01 | −0.99 | −0.30 |
| 123 | Hecarim | −0.77 | −1.00 | −1.00 | −1.00 | −0.07 | – | +0.29 |
| 124 | Gragas | −0.78 | −1.00 | −1.00 | −1.00 | −0.11 | – | +0.35 |
| 125 | Sejuani | −0.78 | −1.00 | −1.00 | −1.00 | −0.03 | – | +0.12 |
| 126 | Nunu & Willump | −0.78 | −1.00 | −1.00 | −1.00 | +0.01 | – | −0.06 |
| 127 | Leona | −0.78 | −1.00 | −1.00 | −1.00 | −0.12 | – | +0.29 |
| 128 | Sylas | −0.78 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.05 |
| 129 | Nautilus | −0.78 | −1.00 | −1.00 | −1.00 | +0.11 | −1.00 | +0.03 |
| 130 | Kha'Zix | −0.79 | −1.00 | −1.00 | −1.00 | −0.26 | – | +0.64 |
| 131 | Blitzcrank | −0.79 | −1.00 | −1.00 | −1.00 | +0.13 | −1.00 | −0.11 |
| 132 | Amumu | −0.79 | −1.00 | −1.00 | −1.00 | −0.09 | – | +0.11 |
| 133 | Irelia | −0.79 | −1.00 | −1.00 | −1.00 | −0.09 | – | +0.05 |
| 134 | Kassadin | −0.79 | −1.00 | −1.00 | −1.00 | −0.20 | – | +0.37 |
| 135 | Evelynn | −0.79 | −1.00 | −1.00 | −1.00 | +0.02 | – | −0.35 |
| 136 | Fiddlesticks | −0.79 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | +0.18 |
| 137 | Skarner | −0.80 | −1.00 | −1.00 | −1.00 | −0.12 | – | +0.04 |
| 138 | Ryze | −0.80 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | −0.11 |
| 139 | Galio | −0.80 | −1.00 | −1.00 | −1.00 | −0.08 | – | −0.11 |
| 140 | Vex | −0.80 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | +0.15 |
| 141 | Zed | −0.80 | −1.00 | −1.00 | −1.00 | −0.33 | – | +0.60 |
| 142 | Taliyah | −0.80 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | +0.03 |
| 143 | Alistar | −0.80 | −1.00 | −1.00 | −1.00 | −0.15 | – | +0.02 |
| 144 | Rek'Sai | −0.80 | −1.00 | −1.00 | −1.00 | −0.24 | – | +0.31 |
| 145 | Xerath | −0.80 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | +0.10 |
| 146 | Akshan | −0.80 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | −0.25 |
| 147 | Nilah | −0.80 | −1.00 | −1.00 | −1.00 | −0.10 | – | −0.18 |
| 148 | Ekko | −0.80 | −1.00 | −1.00 | −1.00 | −0.10 | – | −0.18 |
| 149 | Qiyana | −0.80 | −1.00 | −1.00 | −1.00 | −0.25 | – | +0.27 |
| 150 | Fizz | −0.80 | −1.00 | −1.00 | −1.00 | −0.20 | – | +0.11 |
| 151 | Viego | −0.81 | −1.00 | −1.00 | −1.00 | −0.09 | – | −0.27 |
| 152 | Rumble | −0.82 | −1.00 | −1.00 | −1.00 | −0.16 | – | −0.27 |
| 153 | Karthus | −0.82 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | −0.37 |
| 154 | Riven | −0.82 | −1.00 | −1.00 | −1.00 | −0.30 | – | +0.09 |
| 155 | Kindred | −0.82 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | −0.44 |
| 156 | Akali | −0.82 | −1.00 | −1.00 | −1.00 | −0.26 | – | −0.06 |
| 157 | Swain | −0.83 | −1.00 | −1.00 | −1.00 | −0.06 | −1.00 | −0.33 |
| 158 | Naafiri | −0.83 | −1.00 | −1.00 | −1.00 | −0.28 | – | −0.07 |
| 159 | Thresh | −0.83 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | −0.51 |
| 160 | Vi | −0.83 | −1.00 | −1.00 | −1.00 | −0.09 | – | −0.69 |
| 161 | Vladimir | −0.83 | −1.00 | −1.00 | −1.00 | −0.10 | −1.00 | −0.33 |
| 162 | Yuumi | −0.83 | −1.00 | −1.00 | −1.00 | −0.20 | −1.00 | −0.05 |
| 163 | Samira | −0.83 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | −0.46 |
| 164 | Shaco | −0.83 | −1.00 | −1.00 | −1.00 | −0.26 | – | −0.24 |
| 165 | Malzahar | −0.84 | −1.00 | −1.00 | −1.00 | −0.08 | −1.00 | −0.49 |
| 166 | Locke | −0.84 | −1.00 | −1.00 | −1.00 | −0.32 | – | −0.09 |
| 167 | Katarina | −0.84 | −1.00 | −1.00 | −1.00 | −0.27 | – | −0.26 |
| 168 | Talon | −0.84 | −1.00 | −1.00 | −1.00 | −0.31 | – | −0.24 |
| 169 | Nidalee | −0.85 | −1.00 | −1.00 | −1.00 | −0.10 | −1.00 | −0.64 |
| 170 | Pyke | −0.86 | −1.00 | −1.00 | −1.00 | −0.43 | – | −0.13 |
| 171 | Briar | −0.87 | −1.00 | −1.00 | −1.00 | −0.37 | – | −0.47 |
| 172 | Graves | −0.87 | −1.00 | −1.00 | −1.00 | −0.24 | −1.00 | −0.63 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Garen's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Garen's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Garen` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Sivir (net +1.44)

- **0.81** range: Sivir's basic attacks reach 325 units farther than Garen's (500 vs 175 attack range). Garen has no dash or blink to close the gap. (Sivir basic attacks → Garen basic attacks)
- **0.55** spell shield: Spell Shield's spell shield blocks Garen's Demacian Justice. Spell shield for 1.5 s, long enough to use ahead of Demacian Justice. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Garen R Demacian Justice)
- **0.15** spell shield: Spell Shield's spell shield blocks part of Garen's Decisive Strike. Spell shield for 1.5 s, long enough to use ahead of Decisive Strike. A spell shield blocks only the first enemy ability that reaches it. Spell shield will only negate the silence. (Sivir E Spell Shield → Garen Q Decisive Strike)

#### 2. Xayah (net +1.06)

- **0.67** range: Xayah's basic attacks reach 350 units farther than Garen's (525 vs 175 attack range). Garen has no dash or blink to close the gap. (Xayah basic attacks → Garen basic attacks)
- **0.48** untargetable: Featherstorm makes Xayah untargetable, dodging Garen's Demacian Justice. Untargetable for 1.5 s, long enough to use ahead of Demacian Justice. (Xayah R Featherstorm → Garen R Demacian Justice)
- **0.14** untargetable: Featherstorm makes Xayah untargetable, dodging Garen's Basic Attack. Untargetable for 1.5 s, long enough to use ahead of Basic Attack. (Xayah R Featherstorm → Garen basic attacks)
- Watch out: Courage's 60% tenacity shortens Xayah's Bladecaller (root).

#### 3. Teemo (net +1.03)

- **0.59** range: Teemo's basic attacks reach 325 units farther than Garen's (500 vs 175 attack range). Garen has no dash or blink to close the gap. (Teemo basic attacks → Garen basic attacks)
- **0.57** blind: Blinding Dart's blind makes Garen's basic attacks miss for 3 s. Blind for 3 s on a 7 s cooldown. (Teemo Q Blinding Dart → Garen basic attacks)
- **0.30** blind: Blinding Dart's blind makes Garen's Decisive Strike, an empowered attack, miss. Blind for 3 s. (Teemo Q Blinding Dart → Garen Q Decisive Strike)
- Watch out: Decisive Strike cleanses Teemo's Noxious Trap (slow) after it lands.

#### 4. Kayle (net +0.98)

- **0.72** range: Kayle's basic attacks reach 450 units farther than Garen's (625 vs 175 attack range). Garen has no dash or blink to close the gap. (Kayle basic attacks → Garen basic attacks)
- **0.28** invulnerable: Divine Judgment makes Kayle invulnerable to Garen's Demacian Justice (its crowd control still applies). Invulnerable for 2.5 s, long enough to use ahead of Demacian Justice. (Kayle R Divine Judgment → Garen R Demacian Justice)
- **0.14** invulnerable: Divine Judgment makes Kayle invulnerable to Garen's Basic Attack. Invulnerable for 2.5 s, long enough to use ahead of Basic Attack. (Kayle R Divine Judgment → Garen basic attacks)
- Watch out: Decisive Strike cleanses Kayle's Radiant Blast (slow) after it lands.

#### 5. Bard (net +0.87)

- **0.62** range: Bard's basic attacks reach 325 units farther than Garen's (500 vs 175 attack range). Garen has no dash or blink to close the gap. (Bard basic attacks → Garen basic attacks)
- **0.55** untargetable: Tempered Fate makes Bard untargetable, dodging Garen's Demacian Justice. Untargetable for 2.5 s, long enough to use ahead of Demacian Justice. (Bard R Tempered Fate → Garen R Demacian Justice)
- **0.14** untargetable: Tempered Fate makes Bard untargetable, dodging Garen's Basic Attack. Untargetable for 2.5 s, long enough to use ahead of Basic Attack. (Bard R Tempered Fate → Garen basic attacks)
- Watch out: Courage's 60% tenacity shortens Bard's Tempered Fate (stun).

#### 6. Vladimir (net +0.81)

- **0.55** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Garen's Demacian Justice. Untargetable for 2 s, long enough to use ahead of Demacian Justice. (Vladimir W Sanguine Pool → Garen R Demacian Justice)
- **0.30** range: Vladimir's basic attacks reach 275 units farther than Garen's (450 vs 175 attack range). Garen has no dash or blink to close the gap. (Vladimir basic attacks → Garen basic attacks)
- **0.23** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Garen's Basic Attack. Untargetable for 2 s, long enough to use ahead of Basic Attack. (Vladimir W Sanguine Pool → Garen basic attacks)
- Watch out: Decisive Strike cleanses Vladimir's Sanguine Pool (slow) after it lands.

#### 7. Yuumi (net +0.79)

- **0.55** untargetable: You and Me! makes Yuumi untargetable, dodging Garen's Demacian Justice. Untargetable for ?; Demacian Justice takes 0.43 s to land, enough to react. Does not destroy inbound projectiles, special cased to be targetable to turrets. (Yuumi W You and Me! → Garen R Demacian Justice)
- **0.54** range: Yuumi's basic attacks reach 250 units farther than Garen's (425 vs 175 attack range). Garen has no dash or blink to close the gap. (Yuumi basic attacks → Garen basic attacks)
- **0.30** untargetable: You and Me! makes Yuumi untargetable, dodging Garen's Basic Attack. Untargetable for ?, timed to Basic Attack. Does not destroy inbound projectiles, special cased to be targetable to turrets. (Yuumi W You and Me! → Garen basic attacks)
- Watch out: Decisive Strike's silence interrupts Yuumi's Final Chapter (normal channel).

#### 8. Lulu (net +0.75)

- **0.68** range: Lulu's basic attacks reach 375 units farther than Garen's (550 vs 175 attack range). Garen has no dash or blink to close the gap. (Lulu basic attacks → Garen basic attacks)
- **0.40** disarm: Whimsy disarms Garen for 2 s: no basic attacks. Disarm for 2 s on a 18 s cooldown. (Lulu W Whimsy → Garen basic attacks)
- Watch out: Decisive Strike cleanses Lulu's Wild Growth (slow) after it lands.

#### 9. Zeri (net +0.71)

- **0.83** range: Zeri's basic attacks reach 375 units farther than Garen's (550 vs 175 attack range). Garen has no dash or blink to close the gap. (Zeri basic attacks → Garen basic attacks)
- Watch out: Decisive Strike cleanses Zeri's Ultrashock Laser (slow) after it lands.

#### 10. Aurora (net +0.69)

- **0.54** range: Aurora's basic attacks reach 375 units farther than Garen's (550 vs 175 attack range). Garen has no dash or blink to close the gap. (Aurora basic attacks → Garen basic attacks)
- **0.48** untargetable: Between Worlds makes Aurora untargetable, dodging Garen's Demacian Justice. Untargetable for 0.4 s; Demacian Justice takes 0.43 s to land, enough to react. Does not destroy inbound projectiles. (Aurora R Between Worlds → Garen R Demacian Justice)
- **0.14** untargetable: Between Worlds makes Aurora untargetable, dodging Garen's Basic Attack. Untargetable for 0.4 s, timed to Basic Attack. Does not destroy inbound projectiles. (Aurora R Between Worlds → Garen basic attacks)
- Watch out: Demacian Justice reveals Aurora through Across the Veil's stealth.

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Sivir | +1.44 | 1.44 | 0.00 | range (attacks) |
| 2 | Xayah | +1.06 | 1.24 | 0.18 | range (attacks) |
| 3 | Teemo | +1.03 | 1.31 | 0.28 | range (attacks), blind (Blinding Dart) |
| 4 | Kayle | +0.98 | 1.10 | 0.12 | range (attacks) |
| 5 | Bard | +0.87 | 1.26 | 0.39 | range (attacks) |
| 6 | Vladimir | +0.81 | 1.01 | 0.20 |  |
| 7 | Yuumi | +0.79 | 1.28 | 0.49 | range (attacks) |
| 8 | Lulu | +0.75 | 1.08 | 0.33 | range (attacks), disarm (Whimsy) |
| 9 | Zeri | +0.71 | 0.83 | 0.12 | range (attacks) |
| 10 | Aurora | +0.69 | 1.11 | 0.42 | range (attacks) |
| 11 | Kindred | +0.69 | 0.81 | 0.12 | range (attacks) |
| 12 | Rek'Sai | +0.65 | 0.65 | 0.00 |  |
| 13 | Corki | +0.61 | 0.61 | 0.00 | range (attacks) |
| 14 | Ezreal | +0.61 | 0.61 | 0.00 | range (attacks) |
| 15 | Twitch | +0.58 | 0.81 | 0.23 | range (attacks) |
| 16 | Sona | +0.56 | 0.77 | 0.21 | range (attacks) |
| 17 | Kai'Sa | +0.56 | 0.67 | 0.11 | range (attacks) |
| 18 | Kalista | +0.55 | 0.67 | 0.12 | range (attacks) |
| 19 | Lissandra | +0.54 | 1.06 | 0.52 |  |
| 20 | Yunara | +0.54 | 0.72 | 0.18 | range (attacks) |
| 21 | Gwen | +0.53 | 0.68 | 0.15 |  |
| 22 | Nidalee | +0.53 | 0.53 | 0.00 | range (attacks) |
| 23 | Samira | +0.53 | 0.53 | 0.00 | range (attacks) |
| 24 | Vayne | +0.49 | 0.81 | 0.32 | range (attacks) |
| 25 | Draven | +0.49 | 0.68 | 0.19 | range (attacks) |
| 26 | Jax | +0.49 | 0.67 | 0.18 | attack dodge (Counter Strike), attack dodge (Counter Strike) |
| 27 | Milio | +0.48 | 0.80 | 0.32 | range (attacks) |
| 28 | Fiora | +0.46 | 0.73 | 0.27 |  |
| 29 | Zed | +0.46 | 0.57 | 0.11 |  |
| 30 | Master Yi | +0.45 | 0.68 | 0.23 |  |
| 31 | Ashe | +0.44 | 0.72 | 0.28 | range (attacks) |
| 32 | Elise | +0.43 | 0.61 | 0.18 | range (attacks) |
| 33 | Fizz | +0.42 | 0.74 | 0.32 |  |
| 34 | Smolder | +0.40 | 0.61 | 0.21 | range (attacks) |
| 35 | Kennen | +0.40 | 0.54 | 0.14 | range (attacks) |
| 36 | Azir | +0.39 | 0.50 | 0.11 | range (attacks) |
| 37 | Ziggs | +0.38 | 0.50 | 0.12 | range (attacks) |
| 38 | Tristana | +0.37 | 0.72 | 0.35 | range (attacks) |
| 39 | Kog'Maw | +0.35 | 0.47 | 0.12 |  |
| 40 | Lucian | +0.34 | 0.62 | 0.28 | range (attacks) |
| 41 | Nilah | +0.33 | 0.54 | 0.21 | attack dodge (Jubilant Veil) |
| 42 | Renata Glasc | +0.32 | 0.72 | 0.40 | range (attacks) |
| 43 | Quinn | +0.32 | 0.67 | 0.35 | range (attacks) |
| 44 | Nocturne | +0.32 | 0.64 | 0.32 |  |
| 45 | Zilean | +0.32 | 0.61 | 0.29 | range (attacks) |
| 46 | Nasus | +0.31 | 0.43 | 0.12 | attack speed slow (Wither) |
| 47 | Zyra | +0.30 | 0.48 | 0.18 |  |
| 48 | Annie | +0.30 | 0.44 | 0.14 |  |
| 49 | Zoe | +0.29 | 0.61 | 0.32 | range (attacks) |
| 50 | Graves | +0.29 | 0.41 | 0.12 |  |
| 51 | Varus | +0.27 | 0.65 | 0.38 | range (attacks) |
| 52 | Veigar | +0.27 | 0.45 | 0.18 |  |
| 53 | Senna | +0.25 | 0.65 | 0.40 | range (attacks) |
| 54 | Miss Fortune | +0.25 | 0.61 | 0.36 | range (attacks) |
| 55 | Viktor | +0.25 | 0.57 | 0.32 | range (attacks) |
| 56 | Lux | +0.25 | 0.54 | 0.29 | range (attacks) |
| 57 | Evelynn | +0.24 | 0.64 | 0.40 |  |
| 58 | Camille | +0.23 | 0.60 | 0.37 |  |
| 59 | Jayce | +0.23 | 0.53 | 0.30 | range (attacks) |
| 60 | Jinx | +0.23 | 0.51 | 0.28 | range (attacks) |
| 61 | Soraka | +0.22 | 0.50 | 0.28 | range (attacks) |
| 62 | Janna | +0.21 | 0.68 | 0.47 | range (attacks) |
| 63 | Vex | +0.19 | 0.50 | 0.31 | range (attacks) |
| 64 | Caitlyn | +0.18 | 0.72 | 0.54 | range (attacks) |
| 65 | Mel | +0.18 | 0.50 | 0.32 | range (attacks) |
| 66 | LeBlanc | +0.18 | 0.38 | 0.20 |  |
| 67 | Aphelios | +0.17 | 0.72 | 0.55 | range (attacks) |
| 68 | Akshan | +0.17 | 0.59 | 0.42 | range (attacks) |
| 69 | Twisted Fate | +0.16 | 0.75 | 0.59 | range (attacks) |
| 70 | Maokai | +0.16 | 0.73 | 0.57 |  |
| 71 | Morgana | +0.16 | 0.52 | 0.36 |  |
| 72 | Orianna | +0.16 | 0.47 | 0.31 |  |
| 73 | Malphite | +0.14 | 0.28 | 0.14 |  |
| 74 | Anivia | +0.11 | 0.48 | 0.37 |  |
| 75 | Brand | +0.10 | 0.41 | 0.31 |  |
| 76 | Ahri | +0.09 | 0.41 | 0.32 |  |
| 77 | Kayn | +0.07 | 0.64 | 0.57 |  |
| 78 | Shaco | +0.06 | 0.64 | 0.58 |  |
| 79 | Nami | +0.04 | 0.41 | 0.37 |  |
| 80 | Kled | +0.04 | 0.22 | 0.18 |  |
| 81 | Malzahar | +0.03 | 0.50 | 0.47 |  |
| 82 | Syndra | +0.03 | 0.41 | 0.38 |  |
| 83 | Cassiopeia | 0.00 | 0.41 | 0.41 |  |
| 84 | Neeko | 0.00 | 0.41 | 0.41 |  |
| 85 | Karma | 0.00 | 0.38 | 0.38 |  |
| 86 | Swain | 0.00 | 0.36 | 0.36 |  |
| 87 | Olaf | 0.00 | 0.12 | 0.12 |  |
| 88 | Yasuo | 0.00 | 0.00 | 0.00 |  |
| 89 | Gnar | -0.01 | 0.57 | 0.58 | range (attacks) |
| 90 | Seraphine | -0.02 | 0.51 | 0.53 | range (attacks) |
| 91 | Aurelion Sol | -0.03 | 0.41 | 0.44 |  |
| 92 | Karthus | -0.03 | 0.33 | 0.36 |  |
| 93 | Singed | -0.04 | 0.18 | 0.22 |  |
| 94 | Gangplank | -0.05 | 0.16 | 0.21 |  |
| 95 | Mordekaiser | -0.05 | 0.10 | 0.15 |  |
| 96 | Jhin | -0.07 | 0.50 | 0.57 | range (attacks) |
| 97 | Xerath | -0.07 | 0.47 | 0.54 |  |
| 98 | Hwei | -0.08 | 0.43 | 0.51 |  |
| 99 | Vel'Koz | -0.09 | 0.47 | 0.56 |  |
| 100 | Ivern | -0.10 | 0.33 | 0.43 |  |
| 101 | Udyr | -0.10 | 0.27 | 0.37 |  |
| 102 | Heimerdinger | -0.11 | 0.37 | 0.48 |  |
| 103 | Xin Zhao | -0.11 | 0.34 | 0.45 |  |
| 104 | Zaahen | -0.11 | 0.07 | 0.18 |  |
| 105 | Thresh | -0.12 | 0.33 | 0.45 |  |
| 106 | Aatrox | -0.12 | 0.00 | 0.12 |  |
| 107 | Dr. Mundo | -0.12 | 0.00 | 0.12 |  |
| 108 | Illaoi | -0.12 | 0.00 | 0.12 |  |
| 109 | Jarvan IV | -0.12 | 0.00 | 0.12 |  |
| 110 | Kassadin | -0.12 | 0.00 | 0.12 |  |
| 111 | Tryndamere | -0.12 | 0.00 | 0.12 |  |
| 112 | Yorick | -0.12 | 0.00 | 0.12 |  |
| 113 | Shen | -0.13 | 0.63 | 0.76 | attack block (Spirit's Refuge), attack block (Spirit's Refuge) |
| 114 | Ryze | -0.15 | 0.45 | 0.60 |  |
| 115 | Katarina | -0.16 | 0.12 | 0.28 |  |
| 116 | Renekton | -0.18 | 0.00 | 0.18 |  |
| 117 | Riven | -0.18 | 0.00 | 0.18 |  |
| 118 | Taric | -0.18 | 0.00 | 0.18 |  |
| 119 | Rakan | -0.19 | 0.18 | 0.37 |  |
| 120 | Wukong | -0.20 | 0.00 | 0.20 |  |
| 121 | Akali | -0.21 | 0.00 | 0.21 |  |
| 122 | Diana | -0.21 | 0.00 | 0.21 |  |
| 123 | Locke | -0.21 | 0.00 | 0.21 |  |
| 124 | Rumble | -0.21 | 0.00 | 0.21 |  |
| 125 | Blitzcrank | -0.22 | 0.00 | 0.22 |  |
| 126 | Darius | -0.24 | 0.00 | 0.24 |  |
| 127 | Alistar | -0.25 | 0.10 | 0.35 |  |
| 128 | Talon | -0.25 | 0.00 | 0.25 |  |
| 129 | Trundle | -0.25 | 0.00 | 0.25 |  |
| 130 | Yone | -0.26 | 0.00 | 0.26 |  |
| 131 | Rengar | -0.27 | 0.19 | 0.46 |  |
| 132 | Lillia | -0.27 | 0.16 | 0.43 |  |
| 133 | Cho'Gath | -0.27 | 0.00 | 0.27 |  |
| 134 | Ekko | -0.27 | 0.00 | 0.27 |  |
| 135 | Rammus | -0.28 | 0.43 | 0.71 | attack reflect (Defensive Ball Curl) |
| 136 | Bel'Veth | -0.29 | 0.00 | 0.29 |  |
| 137 | Taliyah | -0.30 | 0.47 | 0.77 |  |
| 138 | Skarner | -0.30 | 0.00 | 0.30 |  |
| 139 | Urgot | -0.31 | 0.23 | 0.54 |  |
| 140 | Irelia | -0.31 | 0.00 | 0.31 |  |
| 141 | Lee Sin | -0.31 | 0.00 | 0.31 |  |
| 142 | Sylas | -0.36 | 0.00 | 0.36 |  |
| 143 | Ambessa | -0.37 | 0.00 | 0.37 |  |
| 144 | Amumu | -0.37 | 0.00 | 0.37 |  |
| 145 | Braum | -0.37 | 0.00 | 0.37 |  |
| 146 | Kha'Zix | -0.37 | 0.00 | 0.37 |  |
| 147 | Pantheon | -0.38 | 0.43 | 0.81 |  |
| 148 | Fiddlesticks | -0.39 | 0.34 | 0.73 |  |
| 149 | Nautilus | -0.42 | 0.00 | 0.42 |  |
| 150 | Sion | -0.45 | 0.13 | 0.58 |  |
| 151 | Rell | -0.46 | 0.00 | 0.46 |  |
| 152 | Poppy | -0.47 | 0.00 | 0.47 |  |
| 153 | Gragas | -0.49 | 0.00 | 0.49 |  |
| 154 | Sett | -0.49 | 0.00 | 0.49 |  |
| 155 | Sejuani | -0.52 | 0.00 | 0.52 |  |
| 156 | Shyvana | -0.52 | 0.00 | 0.52 |  |
| 157 | Volibear | -0.52 | 0.00 | 0.52 |  |
| 158 | K'Sante | -0.55 | 0.00 | 0.55 |  |
| 159 | Hecarim | -0.56 | 0.00 | 0.56 |  |
| 160 | Leona | -0.57 | 0.00 | 0.57 |  |
| 161 | Naafiri | -0.60 | 0.00 | 0.60 |  |
| 162 | Qiyana | -0.62 | 0.00 | 0.62 |  |
| 163 | Briar | -0.64 | 0.00 | 0.64 |  |
| 164 | Ornn | -0.64 | 0.00 | 0.64 |  |
| 165 | Pyke | -0.65 | 0.00 | 0.65 |  |
| 166 | Vi | -0.69 | 0.00 | 0.69 |  |
| 167 | Tahm Kench | -0.74 | 0.00 | 0.74 |  |
| 168 | Viego | -0.76 | 0.00 | 0.76 |  |
| 169 | Warwick | -0.81 | 0.08 | 0.89 |  |
| 170 | Galio | -0.81 | 0.00 | 0.81 |  |
| 171 | Nunu & Willump | -0.82 | 0.00 | 0.82 |  |
| 172 | Zac | -0.98 | 0.00 | 0.98 |  |

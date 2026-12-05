# Counters to Neeko (patch 26.23)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Neeko: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Neeko wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Neeko --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Fiora | +0.88 | +1.00 | +1.00 | +1.00 | +0.20 | +1.00 | +0.95 |
| 2 | Warwick | +0.84 | +1.00 | +1.00 | +1.00 | +0.17 | +1.00 | +0.32 |
| 3 | K'Sante | +0.84 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | +0.96 |
| 4 | Kindred | +0.84 | +1.00 | +1.00 | +1.00 | +0.17 | +1.00 | +0.27 |
| 5 | Sylas | +0.84 | +1.00 | +1.00 | +1.00 | +0.11 | +1.00 | +0.39 |
| 6 | Yorick | +0.83 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | +0.75 |
| 7 | Ashe | +0.83 | +1.00 | +1.00 | +1.00 | +0.10 | +1.00 | +0.25 |
| 8 | Poppy | +0.83 | +1.00 | +1.00 | +1.00 | +0.14 | +1.00 | +0.12 |
| 9 | Kayle | +0.82 | +1.00 | +1.00 | +1.00 | +0.26 | – | +0.01 |
| 10 | Camille | +0.82 | +1.00 | +1.00 | +1.00 | −0.10 | +1.00 | +0.70 |
| 11 | Senna | +0.81 | +1.00 | +1.00 | +1.00 | +0.20 | – | +0.04 |
| 12 | Corki | +0.81 | +1.00 | +1.00 | +1.00 | +0.07 | +1.00 | +0.05 |
| 13 | Tristana | +0.81 | +1.00 | +1.00 | +1.00 | +0.05 | +1.00 | +0.06 |
| 14 | Nasus | +0.81 | +1.00 | +1.00 | +1.00 | −0.08 | +1.00 | +0.40 |
| 15 | Vayne | +0.81 | +1.00 | +1.00 | +1.00 | +0.09 | – | +0.25 |
| 16 | Jax | +0.81 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | +0.17 |
| 17 | Dr. Mundo | +0.80 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.16 |
| 18 | Annie | +0.80 | +1.00 | +1.00 | +1.00 | +0.09 | – | +0.15 |
| 19 | Teemo | +0.80 | +1.00 | +1.00 | +1.00 | +0.02 | – | +0.32 |
| 20 | Aphelios | +0.80 | +1.00 | +1.00 | +1.00 | −0.00 | +1.00 | −0.06 |
| 21 | Heimerdinger | +0.79 | +1.00 | +1.00 | +1.00 | +0.07 | – | +0.03 |
| 22 | Lulu | +0.79 | +1.00 | +1.00 | +1.00 | +0.06 | – | +0.03 |
| 23 | Trundle | +0.79 | +1.00 | +1.00 | +1.00 | −0.25 | +1.00 | +0.46 |
| 24 | Kog'Maw | +0.78 | +1.00 | +1.00 | +1.00 | −0.03 | – | +0.18 |
| 25 | Xayah | +0.78 | +1.00 | +1.00 | +1.00 | −0.05 | – | +0.22 |
| 26 | Fizz | +0.78 | +1.00 | +1.00 | +1.00 | −0.23 | +1.00 | +0.31 |
| 27 | Jhin | +0.78 | +1.00 | +1.00 | +1.00 | +0.05 | – | −0.10 |
| 28 | Shyvana | +0.76 | +1.00 | +1.00 | +0.86 | −0.14 | +1.00 | +0.21 |
| 29 | Graves | +0.76 | +1.00 | +1.00 | +0.78 | +0.03 | +1.00 | −0.04 |
| 30 | Kalista | +0.76 | +1.00 | +1.00 | +1.00 | −0.13 | – | −0.00 |
| 31 | Varus | +0.75 | +0.95 | +0.95 | +1.00 | +0.01 | – | +0.04 |
| 32 | Twisted Fate | +0.75 | +1.00 | +1.00 | +1.00 | −0.10 | – | −0.17 |
| 33 | Swain | +0.69 | +0.77 | +1.00 | +1.00 | −0.05 | – | −0.19 |
| 34 | Wukong | +0.69 | +1.00 | +1.00 | +1.00 | −0.12 | +0.00 | +0.17 |
| 35 | Rumble | +0.64 | +0.71 | +0.95 | +0.97 | −0.06 | +0.22 | +0.32 |
| 36 | Cassiopeia | +0.59 | +0.73 | +0.73 | +0.80 | +0.09 | – | −0.04 |
| 37 | Jayce | +0.59 | +1.00 | +1.00 | +1.00 | −0.15 | −1.00 | +0.32 |
| 38 | Tahm Kench | +0.55 | +0.56 | +0.64 | +0.86 | +0.12 | +0.56 | +0.06 |
| 39 | Zaahen | +0.53 | −0.00 | +0.85 | +1.00 | +0.06 | +1.00 | +0.28 |
| 40 | Ziggs | +0.44 | +1.00 | +1.00 | −1.00 | +0.19 | +1.00 | +0.18 |
| 41 | Caitlyn | +0.43 | +1.00 | +1.00 | −0.79 | +0.05 | +0.86 | −0.06 |
| 42 | Nilah | +0.42 | +0.25 | +1.00 | +1.00 | −0.10 | −0.74 | −0.00 |
| 43 | Rammus | +0.39 | +1.00 | +1.00 | −1.00 | −0.18 | +1.00 | +0.27 |
| 44 | Vel'Koz | +0.37 | +1.00 | +1.00 | −1.00 | +0.23 | – | +0.07 |
| 45 | Zeri | +0.36 | +1.00 | +1.00 | −1.00 | +0.00 | – | +0.51 |
| 46 | Draven | +0.34 | +1.00 | +1.00 | −1.00 | +0.07 | – | −0.02 |
| 47 | Aurelion Sol | +0.34 | +1.00 | +1.00 | −1.00 | +0.04 | – | +0.00 |
| 48 | Twitch | +0.33 | +1.00 | +1.00 | −1.00 | +0.01 | – | −0.01 |
| 49 | Udyr | +0.33 | +1.00 | −0.85 | +1.00 | −0.08 | +1.00 | +0.16 |
| 50 | Miss Fortune | +0.32 | +1.00 | +1.00 | −1.00 | +0.06 | +0.00 | +0.21 |
| 51 | Malzahar | +0.32 | +1.00 | +1.00 | −1.00 | −0.09 | – | −0.05 |
| 52 | Bel'Veth | +0.31 | −0.24 | +0.71 | +1.00 | +0.00 | −0.20 | +0.37 |
| 53 | Kled | +0.31 | +0.66 | +1.00 | −0.68 | −0.10 | +0.34 | +0.35 |
| 54 | Milio | +0.31 | +0.95 | +0.94 | −1.00 | +0.05 | – | −0.02 |
| 55 | Anivia | +0.31 | +0.19 | +0.17 | +1.00 | −0.08 | +0.17 | +0.22 |
| 56 | Aurora | +0.30 | +0.88 | +0.95 | −1.00 | +0.07 | – | +0.11 |
| 57 | Zilean | +0.30 | +0.86 | +1.00 | −1.00 | −0.05 | – | +0.18 |
| 58 | Kai'Sa | +0.29 | +1.00 | +1.00 | −1.00 | −0.25 | – | −0.02 |
| 59 | Olaf | +0.28 | +0.11 | +0.33 | +1.00 | −0.23 | −0.08 | +0.29 |
| 60 | Viego | +0.27 | −1.00 | +1.00 | +1.00 | −0.29 | +1.00 | +0.22 |
| 61 | Volibear | +0.26 | +1.00 | −1.00 | +1.00 | −0.30 | +1.00 | +0.07 |
| 62 | Yasuo | +0.26 | −0.40 | +0.83 | +0.95 | −0.09 | −0.33 | +0.11 |
| 63 | Master Yi | +0.24 | −0.50 | +1.00 | +0.04 | −0.13 | +1.00 | +0.55 |
| 64 | Maokai | +0.23 | −1.00 | +1.00 | +1.00 | −0.08 | +0.33 | +0.07 |
| 65 | Azir | +0.22 | +1.00 | −1.00 | +1.00 | −0.01 | – | +0.02 |
| 66 | Orianna | +0.21 | +1.00 | +1.00 | −1.00 | +0.02 | −1.00 | +0.22 |
| 67 | Gangplank | +0.21 | +0.97 | +1.00 | −1.00 | −0.17 | −1.00 | +0.74 |
| 68 | Gwen | +0.12 | +0.58 | −0.92 | +1.00 | +0.09 | −0.17 | +0.21 |
| 69 | Quinn | +0.11 | −0.19 | −0.19 | +1.00 | +0.01 | – | −0.07 |
| 70 | Jinx | +0.10 | +1.00 | −0.19 | −1.00 | −0.00 | +1.00 | +0.03 |
| 71 | Lee Sin | +0.10 | −0.96 | +1.00 | +1.00 | −0.14 | −1.00 | +0.15 |
| 72 | Sion | +0.06 | +0.20 | +0.17 | −0.08 | −0.01 | −0.37 | +0.41 |
| 73 | Xin Zhao | −0.03 | −0.51 | −0.50 | +1.00 | −0.05 | +0.46 | −0.29 |
| 74 | Kassadin | −0.09 | +1.00 | −1.00 | −1.00 | −0.08 | +1.00 | +0.48 |
| 75 | Riven | −0.12 | +1.00 | −1.00 | +0.00 | −0.23 | −0.93 | +0.23 |
| 76 | Briar | −0.13 | +0.21 | −1.00 | +0.49 | −0.30 | +0.00 | +0.22 |
| 77 | Tryndamere | −0.16 | −0.86 | −0.91 | +1.00 | −0.17 | +1.00 | +0.20 |
| 78 | Gragas | −0.16 | −1.00 | +0.00 | +1.00 | −0.13 | −0.98 | +0.10 |
| 79 | Yunara | −0.17 | −0.28 | −0.09 | −1.00 | +0.09 | +1.00 | +0.13 |
| 80 | Smolder | −0.20 | −1.00 | +0.00 | +0.25 | +0.11 | – | +0.09 |
| 81 | Pantheon | −0.20 | −1.00 | −1.00 | +1.00 | +0.01 | +1.00 | −0.12 |
| 82 | Hecarim | −0.23 | −1.00 | +1.00 | −1.00 | −0.22 | +0.00 | +0.14 |
| 83 | Brand | −0.27 | −0.91 | −0.79 | +0.94 | −0.03 | – | −0.03 |
| 84 | Rengar | −0.27 | −1.00 | −1.00 | +1.00 | +0.32 | −0.41 | +0.47 |
| 85 | Darius | −0.28 | +1.00 | −0.87 | −0.93 | −0.24 | −1.00 | +0.18 |
| 86 | Taric | −0.30 | −0.57 | −0.41 | −0.12 | +0.00 | −0.35 | +0.00 |
| 87 | Yone | −0.33 | −0.41 | −0.58 | +0.04 | −0.22 | −0.44 | −0.18 |
| 88 | Elise | −0.34 | −1.00 | −1.00 | +1.00 | −0.06 | – | +0.04 |
| 89 | Vi | −0.34 | +1.00 | −1.00 | −1.00 | −0.26 | −1.00 | −0.10 |
| 90 | Ivern | −0.35 | −0.28 | −0.32 | −0.72 | −0.11 | – | −0.03 |
| 91 | Samira | −0.35 | −1.00 | −1.00 | +0.98 | −0.05 | – | −0.03 |
| 92 | Mordekaiser | −0.36 | −0.10 | −0.86 | −0.42 | −0.11 | −0.37 | +0.43 |
| 93 | Galio | −0.38 | −1.00 | −1.00 | +1.00 | +0.04 | −0.91 | +0.18 |
| 94 | Hwei | −0.40 | −0.81 | −0.82 | +0.26 | −0.04 | – | +0.01 |
| 95 | Kennen | −0.42 | −0.90 | −0.94 | +0.44 | −0.09 | – | +0.16 |
| 96 | Nocturne | −0.47 | −0.89 | +0.06 | −0.88 | −0.17 | −0.89 | +0.61 |
| 97 | Zac | −0.48 | −1.00 | −0.01 | −0.52 | −0.22 | −0.78 | −0.18 |
| 98 | Leona | −0.49 | +0.33 | −1.00 | −1.00 | −0.09 | −1.00 | −0.19 |
| 99 | Lillia | −0.53 | −1.00 | +0.04 | −1.00 | −0.04 | −1.00 | +0.37 |
| 100 | Kayn | −0.54 | −0.92 | −0.87 | +0.07 | −0.09 | −0.98 | +0.11 |
| 101 | Illaoi | −0.55 | −0.98 | +0.05 | −1.00 | −0.07 | −1.00 | −0.05 |
| 102 | Karthus | −0.58 | −1.00 | −0.81 | −0.12 | −0.01 | −1.00 | +0.03 |
| 103 | Gnar | −0.63 | −0.74 | −0.61 | −1.00 | −0.06 | −1.00 | +0.27 |
| 104 | Irelia | −0.64 | −0.76 | −1.00 | −0.97 | −0.01 | −0.14 | +0.13 |
| 105 | Akali | −0.71 | −0.62 | −0.98 | −1.00 | −0.07 | −1.00 | +0.11 |
| 106 | Braum | −0.71 | −0.88 | −1.00 | −0.66 | −0.04 | −1.00 | −0.01 |
| 107 | Malphite | −0.72 | −0.95 | −0.93 | −0.94 | +0.17 | −0.97 | +0.27 |
| 108 | Jarvan IV | −0.74 | −0.96 | −1.00 | −0.96 | +0.03 | −0.94 | +0.65 |
| 109 | Diana | −0.74 | −0.95 | −1.00 | −0.95 | +0.13 | −0.91 | +0.09 |
| 110 | Sett | −0.74 | −0.85 | −1.00 | −0.84 | −0.25 | −0.92 | +0.29 |
| 111 | Lux | −0.76 | −1.00 | −1.00 | −1.00 | +0.07 | – | +0.10 |
| 112 | Taliyah | −0.76 | −1.00 | −1.00 | −1.00 | +0.10 | – | −0.02 |
| 113 | Xerath | −0.76 | −1.00 | −1.00 | −1.00 | +0.01 | – | +0.21 |
| 114 | Mel | −0.76 | −1.00 | −1.00 | −1.00 | +0.04 | – | +0.12 |
| 115 | Zyra | −0.77 | −1.00 | −1.00 | −1.00 | +0.04 | – | +0.01 |
| 116 | Syndra | −0.77 | −1.00 | −1.00 | −1.00 | −0.00 | – | +0.10 |
| 117 | Ahri | −0.78 | −1.00 | −1.00 | −1.00 | −0.04 | – | +0.14 |
| 118 | Zoe | −0.78 | −1.00 | −1.00 | −1.00 | +0.01 | – | −0.01 |
| 119 | Veigar | −0.78 | −1.00 | −1.00 | −0.99 | −0.02 | – | −0.02 |
| 120 | Rakan | −0.78 | −1.00 | −1.00 | −0.92 | −0.06 | −1.00 | +0.22 |
| 121 | Fiddlesticks | −0.78 | −1.00 | −1.00 | −1.00 | −0.00 | – | −0.04 |
| 122 | Karma | −0.78 | −1.00 | −1.00 | −1.00 | −0.04 | – | +0.07 |
| 123 | LeBlanc | −0.78 | −1.00 | −1.00 | −1.00 | −0.03 | – | +0.03 |
| 124 | Sivir | −0.78 | −1.00 | −1.00 | −1.00 | −0.14 | – | +0.34 |
| 125 | Akshan | −0.78 | −1.00 | −1.00 | −1.00 | −0.07 | – | +0.14 |
| 126 | Lucian | −0.78 | −1.00 | −1.00 | −1.00 | −0.12 | – | +0.27 |
| 127 | Evelynn | −0.78 | −1.00 | −1.00 | −1.00 | +0.11 | −1.00 | +0.03 |
| 128 | Viktor | −0.78 | −1.00 | −1.00 | −1.00 | −0.04 | – | +0.04 |
| 129 | Nami | −0.78 | −1.00 | −1.00 | −1.00 | −0.02 | – | −0.02 |
| 130 | Ryze | −0.78 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.09 |
| 131 | Ekko | −0.78 | −1.00 | −1.00 | −0.74 | −0.22 | −1.00 | −0.04 |
| 132 | Lissandra | −0.79 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | +0.23 |
| 133 | Nautilus | −0.79 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | +0.10 |
| 134 | Vex | −0.79 | −1.00 | −1.00 | −1.00 | −0.07 | – | +0.04 |
| 135 | Sona | −0.79 | −1.00 | −1.00 | −1.00 | +0.00 | −1.00 | +0.22 |
| 136 | Renata Glasc | −0.79 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.16 |
| 137 | Shen | −0.79 | −1.00 | −1.00 | −0.98 | −0.01 | −1.00 | +0.15 |
| 138 | Rell | −0.79 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | +0.07 |
| 139 | Seraphine | −0.79 | −1.00 | −1.00 | −1.00 | −0.06 | – | −0.10 |
| 140 | Ezreal | −0.79 | −1.00 | −1.00 | −0.98 | +0.00 | −1.00 | +0.00 |
| 141 | Nunu & Willump | −0.80 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | +0.05 |
| 142 | Nidalee | −0.80 | −1.00 | −1.00 | −1.00 | −0.09 | – | −0.05 |
| 143 | Janna | −0.80 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | +0.07 |
| 144 | Alistar | −0.80 | −1.00 | −1.00 | −1.00 | −0.02 | −1.00 | +0.05 |
| 145 | Urgot | −0.80 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | −0.23 |
| 146 | Bard | −0.80 | −1.00 | −1.00 | −1.00 | −0.11 | – | −0.11 |
| 147 | Shaco | −0.80 | −1.00 | −1.00 | −1.00 | −0.18 | −0.73 | −0.05 |
| 148 | Amumu | −0.80 | −1.00 | −1.00 | −1.00 | −0.12 | −0.94 | +0.18 |
| 149 | Cho'Gath | −0.80 | −1.00 | −0.99 | −0.96 | −0.05 | −1.00 | −0.10 |
| 150 | Kha'Zix | −0.81 | −1.00 | −1.00 | −1.00 | −0.10 | −1.00 | +0.19 |
| 151 | Blitzcrank | −0.81 | −1.00 | −1.00 | −1.00 | +0.00 | −1.00 | −0.12 |
| 152 | Katarina | −0.81 | −1.00 | −1.00 | −1.00 | −0.08 | −1.00 | +0.11 |
| 153 | Renekton | −0.81 | −1.00 | −1.00 | −1.00 | −0.09 | −1.00 | +0.10 |
| 154 | Ornn | −0.81 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | +0.02 |
| 155 | Sejuani | −0.81 | −1.00 | −1.00 | −1.00 | −0.08 | −1.00 | +0.03 |
| 156 | Zed | −0.81 | −1.00 | −1.00 | −1.00 | −0.18 | −1.00 | +0.28 |
| 157 | Soraka | −0.81 | −1.00 | −1.00 | −1.00 | −0.05 | −1.00 | −0.10 |
| 158 | Skarner | −0.81 | −1.00 | −1.00 | −1.00 | −0.12 | −1.00 | +0.07 |
| 159 | Morgana | −0.82 | −1.00 | −1.00 | −1.00 | −0.15 | −1.00 | +0.10 |
| 160 | Yuumi | −0.82 | −1.00 | −1.00 | −1.00 | −0.15 | −1.00 | +0.03 |
| 161 | Aatrox | −0.82 | −1.00 | −0.97 | −1.00 | −0.20 | −1.00 | +0.02 |
| 162 | Qiyana | −0.82 | −1.00 | −1.00 | −1.00 | −0.18 | −1.00 | +0.10 |
| 163 | Locke | −0.82 | −1.00 | −1.00 | −1.00 | −0.21 | −1.00 | +0.18 |
| 164 | Vladimir | −0.82 | −1.00 | −1.00 | −1.00 | −0.21 | −1.00 | +0.16 |
| 165 | Garen | −0.83 | −0.99 | −1.00 | −1.00 | −0.17 | −1.00 | −0.03 |
| 166 | Naafiri | −0.83 | −1.00 | −1.00 | −1.00 | −0.21 | −1.00 | +0.03 |
| 167 | Talon | −0.83 | −1.00 | −1.00 | −1.00 | −0.21 | −1.00 | +0.02 |
| 168 | Thresh | −0.83 | −1.00 | −1.00 | −1.00 | −0.21 | −1.00 | −0.02 |
| 169 | Ambessa | −0.84 | −1.00 | −1.00 | −1.00 | −0.34 | −1.00 | +0.21 |
| 170 | Singed | −0.85 | −1.00 | −1.00 | −0.82 | −0.55 | −1.00 | +0.01 |
| 171 | Rek'Sai | −0.85 | −1.00 | −1.00 | −1.00 | −0.34 | −1.00 | +0.03 |
| 172 | Pyke | −0.86 | −1.00 | −1.00 | −1.00 | −0.43 | −1.00 | −0.02 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Neeko's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Neeko's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Neeko` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Fizz (net +1.16)

- **0.80** untargetable: Playful makes Fizz untargetable, dodging Neeko's Pop Blossom. Untargetable for 0.75 s; Pop Blossom takes 0.6 s to land, enough to react. (Fizz E Playful → Neeko R Pop Blossom)
- **0.70** untargetable: Playful makes Fizz untargetable, dodging Neeko's Tangle-Barbs. Untargetable for 0.75 s; Tangle-Barbs takes 1.02 s to land, enough to react. (Fizz E Playful → Neeko E Tangle-Barbs)
- **0.11** reveal: Chum the Waters reveals Neeko through Shapesplitter's stealth. (Fizz R Chum the Waters → Neeko W Shapesplitter)
- Watch out: Neeko's basic attacks reach 375 units farther than Fizz's (550 vs 175 attack range).

#### 2. Morgana (net +1.07)

- **0.80** cc immunity: Black Shield makes Morgana immune to Neeko's Pop Blossom (airborne, stun). Immune for 5 s, long enough to use ahead of Pop Blossom. (Morgana E Black Shield → Neeko R Pop Blossom)
- **0.54** cc immunity: Black Shield makes Morgana immune to Neeko's Tangle-Barbs (root). Immune for 5 s, long enough to use ahead of Tangle-Barbs. (Morgana E Black Shield → Neeko E Tangle-Barbs)
- **0.11** reveal: Soul Shackles reveals Neeko through Shapesplitter's stealth. (Morgana R Soul Shackles → Neeko W Shapesplitter)
- Watch out: Neeko's basic attacks reach 100 units farther than Morgana's (550 vs 450 attack range).

#### 3. Kled (net +1.04)

- **0.71** cc immunity: Chaaaaaaaarge!!! makes Kled immune to Neeko's Pop Blossom (airborne, stun). Immune for ?; Pop Blossom takes 0.6 s to land, enough to react. (Kled R Chaaaaaaaarge!!! → Neeko R Pop Blossom)
- **0.32** cc immunity: Chaaaaaaaarge!!! makes Kled immune to Neeko's Tangle-Barbs (root). Immune for ?; Tangle-Barbs takes 1.02 s to land, enough to react. (Kled R Chaaaaaaaarge!!! → Neeko E Tangle-Barbs)
- **0.11** reveal: Bear Trap on a Rope reveals Neeko through Shapesplitter's stealth. (Kled Q Bear Trap on a Rope → Neeko W Shapesplitter)
- Watch out: Neeko's basic attacks reach 300 units farther than Kled's (550 vs 250 attack range).

#### 4. Fiora (net +1.01)

- **0.90** parry: Riposte parries Neeko's Pop Blossom and stuns back. Parry for 0.75 s; Pop Blossom takes 0.6 s to land, enough to react. Negating Pop Blossom's immobilizing effect turns Riposte's slow into a stun (2 s). (Fiora W Riposte → Neeko R Pop Blossom)
- **0.64** parry: Riposte parries Neeko's Tangle-Barbs and stuns back. Parry for 0.75 s; Tangle-Barbs takes 1.02 s to land, enough to react. Negating Tangle-Barbs's immobilizing effect turns Riposte's slow into a stun (2 s). (Fiora W Riposte → Neeko E Tangle-Barbs)
- **0.05** attack speed slow: Riposte cuts Neeko's attack speed by 25% for 2 s. 2 s on a 16 s cooldown. (Fiora W Riposte → Neeko basic attacks)
- Watch out: Neeko's basic attacks reach 400 units farther than Fiora's (550 vs 150 attack range).

#### 5. Bard (net +0.97)

- **0.80** untargetable: Tempered Fate makes Bard untargetable, dodging Neeko's Pop Blossom. Untargetable for 2.5 s, long enough to use ahead of Pop Blossom. (Bard R Tempered Fate → Neeko R Pop Blossom)
- **0.33** untargetable: Tempered Fate makes Bard untargetable, dodging Neeko's Tangle-Barbs. Untargetable for 2.5 s, long enough to use ahead of Tangle-Barbs. (Bard R Tempered Fate → Neeko E Tangle-Barbs)

#### 6. Lissandra (net +0.97)

- **0.80** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Neeko's Pop Blossom. Untargetable for 2.5 s, long enough to use ahead of Pop Blossom. (Lissandra R Frozen Tomb → Neeko R Pop Blossom)
- **0.33** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Neeko's Tangle-Barbs. Untargetable for 2.5 s, long enough to use ahead of Tangle-Barbs. (Lissandra R Frozen Tomb → Neeko E Tangle-Barbs)

#### 7. Maokai (net +0.93)

- **0.80** untargetable: Twisted Advance makes Maokai untargetable, dodging Neeko's Pop Blossom. Untargetable for 1.4 s; Pop Blossom takes 0.6 s to land, enough to react. (Maokai W Twisted Advance → Neeko R Pop Blossom)
- **0.70** untargetable: Twisted Advance makes Maokai untargetable, dodging Neeko's Tangle-Barbs. Untargetable for 1.4 s; Tangle-Barbs takes 1.02 s to land, enough to react. (Maokai W Twisted Advance → Neeko E Tangle-Barbs)
- Watch out: Neeko's basic attacks reach 425 units farther than Maokai's (550 vs 125 attack range).

#### 8. Udyr (net +0.93)

- **0.80** cc immunity: Blazing Stampede makes Udyr immune to Neeko's Pop Blossom (airborne, stun). Immune for 1.5 s, long enough to use ahead of Pop Blossom. (Udyr E Blazing Stampede → Neeko R Pop Blossom)
- **0.70** cc immunity: Blazing Stampede makes Udyr immune to Neeko's Tangle-Barbs (root). Immune for 1.5 s, long enough to use ahead of Tangle-Barbs. (Udyr E Blazing Stampede → Neeko E Tangle-Barbs)
- Watch out: Neeko's basic attacks reach 425 units farther than Udyr's (550 vs 125 attack range).

#### 9. Aurora (net +0.93)

- **0.75** untargetable: Between Worlds makes Aurora untargetable, dodging Neeko's Pop Blossom. Untargetable for 0.4 s; Pop Blossom takes 0.6 s to land, enough to react. Does not destroy inbound projectiles. (Aurora R Between Worlds → Neeko R Pop Blossom)
- **0.32** untargetable: Between Worlds makes Aurora untargetable, dodging Neeko's Tangle-Barbs. Untargetable for 0.4 s; Tangle-Barbs takes 1.02 s to land, enough to react. Does not destroy inbound projectiles. (Aurora R Between Worlds → Neeko E Tangle-Barbs)
- **0.08** cc immunity: Between Worlds is displacement immune, ignoring Neeko's Pop Blossom (airborne) during it. Only during Between Worlds (0.4 s). (Aurora R Between Worlds → Neeko R Pop Blossom)

#### 10. Vladimir (net +0.91)

- **0.80** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Neeko's Pop Blossom. Untargetable for 2 s, long enough to use ahead of Pop Blossom. (Vladimir W Sanguine Pool → Neeko R Pop Blossom)
- **0.54** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Neeko's Tangle-Barbs. Untargetable for 2 s, long enough to use ahead of Tangle-Barbs. (Vladimir W Sanguine Pool → Neeko E Tangle-Barbs)
- Watch out: Neeko's basic attacks reach 100 units farther than Vladimir's (550 vs 450 attack range).

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Fizz | +1.16 | 1.26 | 0.10 |  |
| 2 | Morgana | +1.07 | 1.18 | 0.11 |  |
| 3 | Kled | +1.04 | 1.12 | 0.08 |  |
| 4 | Fiora | +1.01 | 1.23 | 0.22 |  |
| 5 | Bard | +0.97 | 0.97 | 0.00 |  |
| 6 | Lissandra | +0.97 | 0.97 | 0.00 |  |
| 7 | Maokai | +0.93 | 1.15 | 0.22 |  |
| 8 | Udyr | +0.93 | 1.15 | 0.22 |  |
| 9 | Aurora | +0.93 | 0.93 | 0.00 |  |
| 10 | Vladimir | +0.91 | 1.07 | 0.16 |  |
| 11 | Xayah | +0.91 | 0.91 | 0.00 |  |
| 12 | Camille | +0.88 | 0.99 | 0.11 |  |
| 13 | Rek'Sai | +0.86 | 1.00 | 0.14 |  |
| 14 | Gwen | +0.84 | 1.06 | 0.22 |  |
| 15 | Zaahen | +0.83 | 0.97 | 0.14 |  |
| 16 | Evelynn | +0.82 | 0.97 | 0.15 |  |
| 17 | Shaco | +0.82 | 0.97 | 0.15 |  |
| 18 | Braum | +0.77 | 0.99 | 0.22 | projectile block (Unbreakable), projectile block (Unbreakable) |
| 19 | Zed | +0.76 | 0.91 | 0.15 |  |
| 20 | Master Yi | +0.74 | 1.06 | 0.32 |  |
| 21 | Milio | +0.72 | 0.72 | 0.00 |  |
| 22 | Yasuo | +0.71 | 0.85 | 0.14 | projectile block (Wind Wall) |
| 23 | Sivir | +0.71 | 0.71 | 0.00 |  |
| 24 | Yuumi | +0.70 | 1.15 | 0.45 |  |
| 25 | Rengar | +0.70 | 1.14 | 0.44 |  |
| 26 | Nocturne | +0.69 | 0.91 | 0.22 |  |
| 27 | Kalista | +0.67 | 0.67 | 0.00 |  |
| 28 | Samira | +0.65 | 0.65 | 0.00 | projectile block (Blade Whirl) |
| 29 | Mel | +0.63 | 0.63 | 0.00 | projectile block (Rebuttal) |
| 30 | Alistar | +0.56 | 0.78 | 0.22 |  |
| 31 | Kayle | +0.56 | 0.56 | 0.00 |  |
| 32 | Olaf | +0.53 | 0.97 | 0.44 |  |
| 33 | Sion | +0.49 | 0.98 | 0.49 |  |
| 34 | Kayn | +0.43 | 0.99 | 0.56 |  |
| 35 | Gangplank | +0.43 | 0.87 | 0.44 |  |
| 36 | Warwick | +0.41 | 1.08 | 0.67 |  |
| 37 | Malzahar | +0.32 | 0.69 | 0.37 |  |
| 38 | Lulu | +0.32 | 0.32 | 0.00 |  |
| 39 | Teemo | +0.29 | 0.29 | 0.00 |  |
| 40 | Xin Zhao | +0.25 | 0.46 | 0.21 |  |
| 41 | Hwei | +0.22 | 0.22 | 0.00 |  |
| 42 | Karma | +0.22 | 0.22 | 0.00 |  |
| 43 | Vex | +0.15 | 0.15 | 0.00 |  |
| 44 | Tristana | +0.14 | 0.14 | 0.00 |  |
| 45 | Elise | +0.11 | 0.11 | 0.00 |  |
| 46 | Kai'Sa | +0.11 | 0.11 | 0.00 |  |
| 47 | LeBlanc | +0.11 | 0.11 | 0.00 |  |
| 48 | Nidalee | +0.11 | 0.11 | 0.00 |  |
| 49 | Renata Glasc | +0.11 | 0.11 | 0.00 |  |
| 50 | Zyra | +0.11 | 0.11 | 0.00 |  |
| 51 | Lee Sin | +0.07 | 0.22 | 0.15 |  |
| 52 | Thresh | +0.07 | 0.11 | 0.04 |  |
| 53 | K'Sante | +0.05 | 0.16 | 0.11 |  |
| 54 | Annie | +0.04 | 0.04 | 0.00 |  |
| 55 | Caitlyn | +0.03 | 0.31 | 0.28 |  |
| 56 | Nilah | +0.02 | 0.20 | 0.18 |  |
| 57 | Jax | +0.01 | 0.23 | 0.22 |  |
| 58 | Sylas | +0.01 | 0.11 | 0.10 |  |
| 59 | Garen | 0.00 | 0.41 | 0.41 |  |
| 60 | Malphite | 0.00 | 0.22 | 0.22 |  |
| 61 | Briar | 0.00 | 0.11 | 0.11 |  |
| 62 | Urgot | 0.00 | 0.11 | 0.11 |  |
| 63 | Ahri | 0.00 | 0.00 | 0.00 |  |
| 64 | Anivia | 0.00 | 0.00 | 0.00 |  |
| 65 | Aphelios | 0.00 | 0.00 | 0.00 |  |
| 66 | Ashe | 0.00 | 0.00 | 0.00 |  |
| 67 | Azir | 0.00 | 0.00 | 0.00 |  |
| 68 | Brand | 0.00 | 0.00 | 0.00 |  |
| 69 | Cassiopeia | 0.00 | 0.00 | 0.00 |  |
| 70 | Corki | 0.00 | 0.00 | 0.00 |  |
| 71 | Draven | 0.00 | 0.00 | 0.00 |  |
| 72 | Ezreal | 0.00 | 0.00 | 0.00 |  |
| 73 | Gnar | 0.00 | 0.00 | 0.00 |  |
| 74 | Heimerdinger | 0.00 | 0.00 | 0.00 |  |
| 75 | Jayce | 0.00 | 0.00 | 0.00 |  |
| 76 | Jinx | 0.00 | 0.00 | 0.00 |  |
| 77 | Kennen | 0.00 | 0.00 | 0.00 |  |
| 78 | Kindred | 0.00 | 0.00 | 0.00 |  |
| 79 | Kog'Maw | 0.00 | 0.00 | 0.00 |  |
| 80 | Lux | 0.00 | 0.00 | 0.00 |  |
| 81 | Nami | 0.00 | 0.00 | 0.00 |  |
| 82 | Orianna | 0.00 | 0.00 | 0.00 |  |
| 83 | Senna | 0.00 | 0.00 | 0.00 |  |
| 84 | Seraphine | 0.00 | 0.00 | 0.00 |  |
| 85 | Smolder | 0.00 | 0.00 | 0.00 |  |
| 86 | Sona | 0.00 | 0.00 | 0.00 |  |
| 87 | Soraka | 0.00 | 0.00 | 0.00 |  |
| 88 | Swain | 0.00 | 0.00 | 0.00 |  |
| 89 | Syndra | 0.00 | 0.00 | 0.00 |  |
| 90 | Twitch | 0.00 | 0.00 | 0.00 |  |
| 91 | Vayne | 0.00 | 0.00 | 0.00 |  |
| 92 | Veigar | 0.00 | 0.00 | 0.00 |  |
| 93 | Viktor | 0.00 | 0.00 | 0.00 |  |
| 94 | Yunara | 0.00 | 0.00 | 0.00 |  |
| 95 | Zeri | 0.00 | 0.00 | 0.00 |  |
| 96 | Ziggs | 0.00 | 0.00 | 0.00 |  |
| 97 | Zilean | 0.00 | 0.00 | 0.00 |  |
| 98 | Zoe | 0.00 | 0.00 | 0.00 |  |
| 99 | Jarvan IV | -0.02 | 0.08 | 0.10 |  |
| 100 | Yone | -0.02 | 0.08 | 0.10 |  |
| 101 | Illaoi | -0.03 | 0.19 | 0.22 |  |
| 102 | Akali | -0.04 | 0.11 | 0.15 |  |
| 103 | Ambessa | -0.04 | 0.11 | 0.15 |  |
| 104 | Graves | -0.05 | 0.00 | 0.05 |  |
| 105 | Varus | -0.05 | 0.00 | 0.05 |  |
| 106 | Hecarim | -0.06 | 0.08 | 0.14 |  |
| 107 | Ornn | -0.06 | 0.08 | 0.14 |  |
| 108 | Aurelion Sol | -0.06 | 0.00 | 0.06 |  |
| 109 | Sett | -0.07 | 0.15 | 0.22 |  |
| 110 | Volibear | -0.07 | 0.08 | 0.15 |  |
| 111 | Pantheon | -0.09 | 0.53 | 0.62 |  |
| 112 | Rakan | -0.09 | 0.00 | 0.09 |  |
| 113 | Aatrox | -0.10 | 0.11 | 0.21 |  |
| 114 | Ivern | -0.11 | 0.00 | 0.11 |  |
| 115 | Lillia | -0.12 | 0.00 | 0.12 |  |
| 116 | Akshan | -0.13 | 0.11 | 0.24 |  |
| 117 | Viego | -0.13 | 0.08 | 0.21 |  |
| 118 | Shyvana | -0.14 | 0.08 | 0.22 |  |
| 119 | Wukong | -0.14 | 0.00 | 0.14 |  |
| 120 | Quinn | -0.14 | 0.00 | 0.14 |  |
| 121 | Rell | -0.14 | 0.00 | 0.14 |  |
| 122 | Rammus | -0.15 | 0.22 | 0.37 |  |
| 123 | Bel'Veth | -0.15 | 0.00 | 0.15 |  |
| 124 | Ekko | -0.15 | 0.00 | 0.15 |  |
| 125 | Qiyana | -0.15 | 0.00 | 0.15 |  |
| 126 | Riven | -0.15 | 0.00 | 0.15 |  |
| 127 | Talon | -0.15 | 0.00 | 0.15 |  |
| 128 | Fiddlesticks | -0.16 | 0.22 | 0.38 |  |
| 129 | Irelia | -0.19 | 0.00 | 0.19 |  |
| 130 | Nautilus | -0.21 | 0.00 | 0.21 |  |
| 131 | Tryndamere | -0.21 | 0.00 | 0.21 |  |
| 132 | Nasus | -0.22 | 0.22 | 0.44 |  |
| 133 | Skarner | -0.22 | 0.22 | 0.44 |  |
| 134 | Vi | -0.22 | 0.15 | 0.37 |  |
| 135 | Amumu | -0.22 | 0.00 | 0.22 |  |
| 136 | Diana | -0.22 | 0.00 | 0.22 |  |
| 137 | Kassadin | -0.22 | 0.00 | 0.22 |  |
| 138 | Kha'Zix | -0.22 | 0.00 | 0.22 |  |
| 139 | Leona | -0.22 | 0.00 | 0.22 |  |
| 140 | Locke | -0.22 | 0.00 | 0.22 |  |
| 141 | Renekton | -0.22 | 0.00 | 0.22 |  |
| 142 | Sejuani | -0.22 | 0.00 | 0.22 |  |
| 143 | Pyke | -0.23 | 0.00 | 0.23 |  |
| 144 | Twisted Fate | -0.24 | 0.11 | 0.35 |  |
| 145 | Vel'Koz | -0.26 | 0.00 | 0.26 |  |
| 146 | Mordekaiser | -0.27 | 0.14 | 0.41 |  |
| 147 | Jhin | -0.28 | 0.00 | 0.28 |  |
| 148 | Lucian | -0.28 | 0.00 | 0.28 |  |
| 149 | Miss Fortune | -0.28 | 0.00 | 0.28 |  |
| 150 | Xerath | -0.31 | 0.00 | 0.31 |  |
| 151 | Gragas | -0.32 | 0.00 | 0.32 |  |
| 152 | Zac | -0.33 | 0.11 | 0.44 |  |
| 153 | Ryze | -0.35 | 0.00 | 0.35 |  |
| 154 | Shen | -0.38 | 0.22 | 0.60 |  |
| 155 | Karthus | -0.39 | 0.00 | 0.39 |  |
| 156 | Janna | -0.40 | 0.00 | 0.40 |  |
| 157 | Darius | -0.41 | 0.00 | 0.41 |  |
| 158 | Katarina | -0.41 | 0.00 | 0.41 |  |
| 159 | Trundle | -0.41 | 0.00 | 0.41 |  |
| 160 | Yorick | -0.41 | 0.00 | 0.41 |  |
| 161 | Naafiri | -0.42 | 0.11 | 0.53 |  |
| 162 | Poppy | -0.42 | 0.00 | 0.42 |  |
| 163 | Blitzcrank | -0.44 | 0.00 | 0.44 |  |
| 164 | Cho'Gath | -0.44 | 0.00 | 0.44 |  |
| 165 | Dr. Mundo | -0.44 | 0.00 | 0.44 |  |
| 166 | Rumble | -0.44 | 0.00 | 0.44 |  |
| 167 | Singed | -0.44 | 0.00 | 0.44 |  |
| 168 | Taric | -0.44 | 0.00 | 0.44 |  |
| 169 | Tahm Kench | -0.47 | 0.00 | 0.47 |  |
| 170 | Taliyah | -0.48 | 0.00 | 0.48 |  |
| 171 | Galio | -0.70 | 0.00 | 0.70 |  |
| 172 | Nunu & Willump | -0.81 | 0.00 | 0.81 |  |

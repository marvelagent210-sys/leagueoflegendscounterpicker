# Counters to Bard (patch 26.21)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Bard: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Bard wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Bard --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Rengar | +0.90 | +1.00 | +1.00 | +1.00 | +0.40 | +1.00 | +0.76 |
| 2 | Kayle | +0.87 | +1.00 | +1.00 | +1.00 | +0.42 | +1.00 | +0.14 |
| 3 | Poppy | +0.87 | +1.00 | +1.00 | +1.00 | +0.34 | +1.00 | +0.30 |
| 4 | Teemo | +0.85 | +1.00 | +1.00 | +1.00 | +0.31 | – | +0.41 |
| 5 | Kog'Maw | +0.85 | +1.00 | +1.00 | +1.00 | +0.32 | – | +0.38 |
| 6 | Irelia | +0.85 | +1.00 | +1.00 | +1.00 | +0.18 | +1.00 | +0.46 |
| 7 | Annie | +0.85 | +1.00 | +1.00 | +1.00 | +0.25 | +1.00 | +0.21 |
| 8 | Ashe | +0.85 | +1.00 | +1.00 | +1.00 | +0.32 | +1.00 | −0.02 |
| 9 | Yorick | +0.84 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | +0.99 |
| 10 | Camille | +0.84 | +1.00 | +1.00 | +1.00 | +0.00 | +1.00 | +0.76 |
| 11 | Olaf | +0.84 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.82 |
| 12 | Kassadin | +0.84 | +1.00 | +1.00 | +1.00 | +0.00 | +1.00 | +0.70 |
| 13 | Yunara | +0.83 | +0.99 | +1.00 | +1.00 | +0.31 | – | −0.01 |
| 14 | Nasus | +0.83 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.66 |
| 15 | Fiora | +0.83 | +1.00 | +1.00 | +1.00 | −0.11 | +1.00 | +0.84 |
| 16 | Aphelios | +0.82 | +1.00 | +1.00 | +1.00 | +0.23 | – | +0.15 |
| 17 | Jayce | +0.82 | +1.00 | +1.00 | +1.00 | +0.11 | +1.00 | +0.14 |
| 18 | Trundle | +0.82 | +1.00 | +1.00 | +1.00 | −0.19 | +1.00 | +1.00 |
| 19 | Ziggs | +0.82 | +1.00 | +1.00 | +1.00 | +0.22 | – | +0.10 |
| 20 | Graves | +0.82 | +1.00 | +1.00 | +1.00 | +0.20 | – | +0.16 |
| 21 | Cassiopeia | +0.82 | +1.00 | +1.00 | +1.00 | +0.18 | – | +0.18 |
| 22 | Jax | +0.82 | +1.00 | +1.00 | +1.00 | +0.05 | +1.00 | +0.19 |
| 23 | Orianna | +0.82 | +1.00 | +1.00 | +1.00 | +0.13 | – | +0.30 |
| 24 | Heimerdinger | +0.81 | +1.00 | +1.00 | +1.00 | +0.15 | – | +0.12 |
| 25 | Samira | +0.81 | +1.00 | +1.00 | +1.00 | +0.15 | – | +0.10 |
| 26 | Corki | +0.81 | +1.00 | +1.00 | +1.00 | +0.15 | – | +0.09 |
| 27 | Dr. Mundo | +0.81 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.26 |
| 28 | Akshan | +0.81 | +1.00 | +1.00 | +1.00 | +0.11 | – | +0.18 |
| 29 | Jhin | +0.80 | +1.00 | +1.00 | +1.00 | +0.17 | – | −0.04 |
| 30 | Rammus | +0.80 | +1.00 | +1.00 | +1.00 | −0.08 | +1.00 | +0.23 |
| 31 | Vayne | +0.80 | +1.00 | +1.00 | +1.00 | +0.09 | – | +0.14 |
| 32 | Shyvana | +0.80 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | +0.15 |
| 33 | Varus | +0.80 | +1.00 | +1.00 | +1.00 | +0.07 | – | +0.10 |
| 34 | K'Sante | +0.79 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | +0.09 |
| 35 | Malzahar | +0.79 | +1.00 | +1.00 | +1.00 | +0.03 | – | +0.20 |
| 36 | Tryndamere | +0.79 | +1.00 | +1.00 | +1.00 | −0.13 | +1.00 | +0.23 |
| 37 | Kalista | +0.79 | +1.00 | +1.00 | +1.00 | +0.03 | – | +0.10 |
| 38 | Riven | +0.79 | +1.00 | +0.94 | +1.00 | −0.16 | +1.00 | +0.53 |
| 39 | Ivern | +0.78 | +1.00 | +1.00 | +1.00 | +0.02 | – | −0.01 |
| 40 | Urgot | +0.78 | +0.89 | +1.00 | +1.00 | −0.02 | +1.00 | +0.21 |
| 41 | Lillia | +0.74 | +0.79 | +0.96 | +1.00 | −0.06 | +1.00 | +0.29 |
| 42 | Brand | +0.72 | +0.78 | +0.95 | +1.00 | +0.09 | – | +0.02 |
| 43 | Milio | +0.71 | +1.00 | +1.00 | +0.39 | +0.37 | – | +0.06 |
| 44 | Twisted Fate | +0.71 | +0.84 | +0.84 | +1.00 | +0.11 | – | −0.01 |
| 45 | Caitlyn | +0.70 | +1.00 | +1.00 | +0.65 | +0.23 | +0.34 | +0.00 |
| 46 | Renekton | +0.70 | +1.00 | +1.00 | +1.00 | +0.02 | −0.11 | +0.10 |
| 47 | Rakan | +0.66 | +1.00 | +1.00 | +0.18 | +0.00 | +1.00 | +0.40 |
| 48 | Azir | +0.66 | +1.00 | +1.00 | +0.34 | +0.09 | – | +0.18 |
| 49 | Lulu | +0.65 | +1.00 | +0.46 | +1.00 | +0.08 | – | +0.15 |
| 50 | Xayah | +0.63 | +0.62 | +0.65 | +1.00 | +0.13 | – | +0.70 |
| 51 | Volibear | +0.58 | +0.96 | +0.97 | +0.96 | −0.14 | −0.84 | +0.21 |
| 52 | Master Yi | +0.58 | +1.00 | +1.00 | +0.00 | −0.23 | +1.00 | +0.20 |
| 53 | Gwen | +0.53 | +0.48 | +0.61 | +1.00 | −0.30 | +1.00 | +0.13 |
| 54 | Anivia | +0.52 | +0.52 | +0.74 | +0.87 | −0.05 | +0.24 | +0.18 |
| 55 | Braum | +0.49 | +0.96 | +0.64 | +0.95 | −0.03 | −0.98 | +0.12 |
| 56 | Udyr | +0.46 | −0.43 | +1.00 | +1.00 | −0.11 | +1.00 | +0.77 |
| 57 | Kled | +0.44 | +1.00 | +1.00 | −0.91 | +0.01 | +1.00 | +0.45 |
| 58 | Warwick | +0.43 | +1.00 | +1.00 | −0.85 | −0.18 | +1.00 | +0.63 |
| 59 | Zaahen | +0.43 | −0.56 | +0.93 | +1.00 | −0.10 | +1.00 | +1.00 |
| 60 | Ezreal | +0.42 | +0.28 | +0.83 | +0.43 | +0.06 | – | +0.10 |
| 61 | Xin Zhao | +0.41 | +0.20 | +0.86 | +1.00 | −0.12 | −0.28 | −0.19 |
| 62 | Tristana | +0.41 | +1.00 | −0.69 | +1.00 | +0.09 | +1.00 | +0.26 |
| 63 | Wukong | +0.38 | +1.00 | −0.59 | +1.00 | −0.22 | +1.00 | +0.28 |
| 64 | Fizz | +0.38 | +1.00 | −0.81 | +1.00 | −0.04 | +1.00 | +0.69 |
| 65 | Miss Fortune | +0.37 | +1.00 | +1.00 | −0.98 | +0.14 | – | +0.17 |
| 66 | Jinx | +0.36 | +1.00 | +1.00 | −1.00 | +0.13 | – | +0.13 |
| 67 | Shaco | +0.36 | +0.00 | +1.00 | +0.00 | +0.00 | +1.00 | +0.11 |
| 68 | Zoe | +0.35 | +1.00 | +1.00 | −1.00 | +0.07 | – | +0.10 |
| 69 | Hwei | +0.33 | +0.44 | +0.01 | +0.84 | +0.04 | – | +0.26 |
| 70 | Vi | +0.33 | +1.00 | −0.01 | +1.00 | −0.10 | −1.00 | −0.08 |
| 71 | Yone | +0.31 | +0.45 | +0.45 | +1.00 | −0.12 | −1.00 | +0.17 |
| 72 | Swain | +0.30 | +0.68 | +1.00 | −0.82 | +0.08 | – | −0.06 |
| 73 | Aurora | +0.27 | +0.89 | +0.75 | −1.00 | +0.09 | – | +0.35 |
| 74 | Yasuo | +0.26 | +0.15 | +0.12 | +1.00 | −0.09 | +0.01 | +0.10 |
| 75 | Quinn | +0.26 | +0.34 | +0.34 | +0.30 | +0.03 | – | −0.04 |
| 76 | Neeko | +0.25 | −0.02 | +0.03 | +1.00 | +0.12 | – | +0.08 |
| 77 | Morgana | +0.23 | −0.07 | −0.05 | +1.00 | +0.09 | – | +0.39 |
| 78 | Vel'Koz | +0.23 | +0.69 | −0.86 | +1.00 | +0.32 | – | −0.06 |
| 79 | Sylas | +0.18 | −1.00 | +1.00 | +1.00 | +0.42 | −1.00 | +0.26 |
| 80 | Zeri | +0.17 | +0.51 | +0.68 | −1.00 | +0.14 | – | +0.74 |
| 81 | Rell | +0.17 | +1.00 | −0.89 | +1.00 | +0.12 | −0.73 | −0.03 |
| 82 | Rumble | +0.16 | +0.24 | +0.76 | −0.89 | −0.02 | +0.77 | +0.33 |
| 83 | Mordekaiser | +0.12 | −0.29 | +0.36 | +0.58 | +0.03 | −0.28 | +0.26 |
| 84 | Kennen | +0.08 | +0.95 | −0.97 | +0.41 | −0.04 | – | +0.10 |
| 85 | Lucian | +0.04 | +0.33 | +0.37 | −0.83 | +0.00 | – | +0.57 |
| 86 | Taric | +0.04 | +0.06 | +0.07 | +0.03 | +0.01 | −0.07 | +0.08 |
| 87 | Gangplank | +0.03 | +1.00 | +0.08 | −1.00 | +0.16 | −0.78 | +0.31 |
| 88 | Zyra | +0.03 | −0.03 | +0.37 | −0.41 | +0.08 | – | +0.16 |
| 89 | Kai'Sa | −0.07 | −0.12 | −0.95 | +1.00 | −0.07 | – | +0.28 |
| 90 | Tahm Kench | −0.09 | −0.13 | −0.09 | −0.16 | −0.01 | +0.07 | −0.13 |
| 91 | Ornn | −0.09 | −0.16 | −0.16 | −0.07 | −0.01 | −0.05 | +0.14 |
| 92 | Draven | −0.10 | −0.08 | +0.37 | −0.83 | +0.03 | – | +0.08 |
| 93 | Sion | −0.11 | +0.38 | +0.38 | −0.96 | −0.01 | −1.00 | +0.00 |
| 94 | Malphite | −0.11 | −0.17 | −0.20 | −0.18 | +0.00 | +0.05 | +0.26 |
| 95 | Gragas | −0.13 | −0.91 | −0.91 | +1.00 | +0.10 | +1.00 | +0.11 |
| 96 | Zilean | −0.16 | −0.93 | +1.00 | −1.00 | +0.12 | – | +0.38 |
| 97 | Nilah | −0.17 | +0.18 | +0.24 | −1.00 | +0.00 | −0.80 | +0.01 |
| 98 | Sejuani | −0.19 | −1.00 | −1.00 | +1.00 | −0.04 | +1.00 | +0.28 |
| 99 | Karthus | −0.21 | −0.27 | −0.53 | −0.04 | +0.09 | – | +0.05 |
| 100 | Twitch | −0.21 | −0.05 | +0.00 | −1.00 | +0.15 | – | −0.01 |
| 101 | Alistar | −0.27 | −0.94 | +1.00 | −1.00 | +0.02 | −1.00 | +0.18 |
| 102 | Elise | −0.32 | −1.00 | −1.00 | +1.00 | +0.08 | – | +0.04 |
| 103 | Darius | −0.32 | +0.06 | −0.98 | −1.00 | −0.08 | +1.00 | +0.45 |
| 104 | Lee Sin | −0.34 | −0.88 | −1.00 | +1.00 | −0.04 | −0.93 | +0.57 |
| 105 | Senna | −0.35 | −0.27 | −0.33 | −1.00 | +0.21 | −0.28 | −0.07 |
| 106 | Ryze | −0.38 | −0.33 | −0.29 | −1.00 | +0.10 | – | −0.07 |
| 107 | Sona | −0.39 | −0.33 | −0.34 | −1.00 | +0.09 | – | +0.13 |
| 108 | Zac | −0.39 | −0.41 | −0.87 | −0.60 | −0.20 | +1.00 | −0.31 |
| 109 | Gnar | −0.40 | −0.61 | −0.75 | +0.10 | +0.09 | −1.00 | +0.08 |
| 110 | Diana | −0.46 | −0.56 | −0.64 | −0.61 | +0.17 | −0.72 | +0.17 |
| 111 | Karma | −0.46 | −0.45 | −0.47 | −1.00 | +0.06 | – | +0.15 |
| 112 | Nocturne | −0.47 | −0.80 | −0.82 | −0.85 | −0.15 | +1.00 | +0.57 |
| 113 | Aatrox | −0.48 | −0.51 | −0.17 | −1.00 | −0.15 | −0.88 | +0.08 |
| 114 | Maokai | −0.49 | −1.00 | −0.53 | −1.00 | −0.05 | +1.00 | −0.02 |
| 115 | Viego | −0.50 | −1.00 | −1.00 | −0.48 | −0.14 | +1.00 | +0.26 |
| 116 | Kha'Zix | −0.53 | −0.98 | +0.02 | −0.96 | −0.04 | −0.95 | +0.13 |
| 117 | Nidalee | −0.55 | −0.60 | −0.64 | −0.92 | +0.01 | – | −0.11 |
| 118 | Zed | −0.56 | −1.00 | −0.98 | +0.00 | −0.11 | −0.95 | +1.00 |
| 119 | Garen | −0.57 | −0.78 | −0.29 | −1.00 | −0.07 | −0.98 | +0.20 |
| 120 | Mel | −0.58 | −0.41 | −1.00 | −1.00 | +0.13 | – | +0.18 |
| 121 | Pantheon | −0.59 | −0.95 | −0.94 | −1.00 | −0.07 | +1.00 | −0.15 |
| 122 | Kayn | −0.60 | −0.84 | −0.84 | −0.95 | +0.03 | −0.02 | +0.19 |
| 123 | Briar | −0.60 | −0.77 | −0.72 | −0.71 | −0.33 | −0.58 | +0.35 |
| 124 | Jarvan IV | −0.61 | −0.94 | −0.55 | −0.93 | +0.13 | −0.94 | +0.42 |
| 125 | Syndra | −0.64 | −1.00 | −0.61 | −1.00 | +0.15 | – | +0.03 |
| 126 | Akali | −0.65 | −0.71 | −0.97 | −0.70 | −0.11 | −0.89 | +0.34 |
| 127 | Lux | −0.66 | −1.00 | −0.70 | −1.00 | +0.15 | – | +0.15 |
| 128 | Smolder | −0.67 | −0.72 | −1.00 | −0.91 | +0.10 | – | −0.10 |
| 129 | Galio | −0.68 | −0.86 | −0.87 | −0.85 | +0.06 | −0.82 | +0.00 |
| 130 | Illaoi | −0.70 | −1.00 | −1.00 | −0.56 | +0.06 | −1.00 | +0.09 |
| 131 | Seraphine | −0.70 | −0.93 | −0.89 | −1.00 | +0.14 | – | +0.02 |
| 132 | Aurelion Sol | −0.70 | −1.00 | −1.00 | −1.00 | +0.42 | – | +0.07 |
| 133 | Janna | −0.71 | −0.94 | −0.91 | −1.00 | +0.16 | – | +0.07 |
| 134 | Naafiri | −0.71 | −0.88 | −0.89 | −1.00 | +0.07 | −0.88 | +0.09 |
| 135 | Xerath | −0.71 | −1.00 | −0.91 | −1.00 | +0.06 | – | +0.48 |
| 136 | Taliyah | −0.72 | −1.00 | −1.00 | −1.00 | +0.26 | – | +0.32 |
| 137 | Kindred | −0.72 | −0.86 | −0.94 | −1.00 | +0.05 | – | −0.06 |
| 138 | Sivir | −0.74 | −1.00 | −1.00 | −1.00 | +0.03 | – | +0.64 |
| 139 | Ahri | −0.75 | −1.00 | −1.00 | −1.00 | +0.05 | – | +0.38 |
| 140 | Vex | −0.75 | −1.00 | −1.00 | −1.00 | +0.07 | – | +0.29 |
| 141 | Viktor | −0.76 | −1.00 | −1.00 | −1.00 | +0.04 | – | +0.28 |
| 142 | Nami | −0.76 | −0.99 | −0.98 | −1.00 | +0.04 | – | +0.12 |
| 143 | Amumu | −0.76 | −0.95 | −0.94 | −1.00 | +0.03 | −1.00 | +0.23 |
| 144 | Locke | −0.76 | −1.00 | −0.90 | −0.88 | −0.04 | −1.00 | −0.04 |
| 145 | Shen | −0.76 | −1.00 | −1.00 | −0.91 | +0.08 | −1.00 | +0.13 |
| 146 | Nunu & Willump | −0.76 | −1.00 | −1.00 | −1.00 | +0.18 | −1.00 | +0.21 |
| 147 | Renata Glasc | −0.76 | −1.00 | −1.00 | −1.00 | +0.12 | – | −0.10 |
| 148 | Veigar | −0.76 | −0.97 | −1.00 | −1.00 | +0.03 | – | +0.05 |
| 149 | LeBlanc | −0.77 | −1.00 | −1.00 | −1.00 | −0.03 | – | +0.28 |
| 150 | Bel'Veth | −0.77 | −1.00 | −0.92 | −0.94 | +0.02 | −0.90 | −0.24 |
| 151 | Lissandra | −0.77 | −1.00 | −1.00 | −1.00 | −0.07 | – | +0.35 |
| 152 | Vladimir | −0.77 | −1.00 | −1.00 | −1.00 | −0.03 | – | +0.15 |
| 153 | Soraka | −0.78 | −1.00 | −1.00 | −1.00 | +0.04 | – | −0.06 |
| 154 | Sett | −0.78 | −0.98 | −1.00 | −0.94 | −0.03 | −1.00 | +0.13 |
| 155 | Yuumi | −0.78 | −1.00 | −1.00 | −1.00 | −0.07 | – | +0.09 |
| 156 | Katarina | −0.79 | −0.97 | −1.00 | −1.00 | −0.08 | −1.00 | +0.30 |
| 157 | Blitzcrank | −0.79 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | −0.01 |
| 158 | Evelynn | −0.80 | −1.00 | −1.00 | −1.00 | +0.00 | −1.00 | +0.09 |
| 159 | Rek'Sai | −0.80 | −1.00 | −0.99 | −0.95 | −0.14 | −0.91 | +0.03 |
| 160 | Qiyana | −0.80 | −1.00 | −0.95 | −1.00 | −0.12 | −0.98 | +0.16 |
| 161 | Hecarim | −0.80 | −1.00 | −1.00 | −1.00 | −0.06 | −1.00 | +0.25 |
| 162 | Fiddlesticks | −0.80 | −1.00 | −1.00 | −1.00 | −0.03 | – | −0.26 |
| 163 | Cho'Gath | −0.80 | −1.00 | −1.00 | −0.92 | −0.07 | −0.99 | −0.10 |
| 164 | Leona | −0.80 | −1.00 | −0.99 | −1.00 | −0.07 | −1.00 | +0.17 |
| 165 | Ambessa | −0.80 | −1.00 | −0.94 | −0.95 | −0.24 | −0.95 | +0.09 |
| 166 | Nautilus | −0.80 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | −0.16 |
| 167 | Pyke | −0.81 | −1.00 | −1.00 | −1.00 | −0.10 | −1.00 | +0.14 |
| 168 | Talon | −0.81 | −1.00 | −1.00 | −1.00 | −0.12 | −0.97 | +0.12 |
| 169 | Singed | −0.81 | −1.00 | −1.00 | −1.00 | −0.24 | −1.00 | +0.45 |
| 170 | Thresh | −0.82 | −1.00 | −1.00 | −1.00 | −0.25 | – | +0.08 |
| 171 | Ekko | −0.82 | −1.00 | −0.99 | −1.00 | −0.17 | −1.00 | +0.04 |
| 172 | Skarner | −0.82 | −1.00 | −1.00 | −1.00 | −0.09 | −1.00 | −0.20 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Bard's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Bard's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Bard` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Sivir (net +0.87)

- **0.80** spell shield: Spell Shield's spell shield blocks Bard's Tempered Fate. Spell shield for 1.5 s, long enough to use ahead of Tempered Fate. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Bard R Tempered Fate)
- **0.14** spell shield: Spell Shield's spell shield blocks part of Bard's Cosmic Binding. Spell shield for 1.5 s, long enough to use ahead of Cosmic Binding. A spell shield blocks only the first enemy ability that reaches it. Cosmic Binding's interaction with spell shields:
  - If the first target has a spell shield, they will block the damage but the bolt will still pass through them.
    - If the bolt hits a second target, only they will be stunned.
    - If the bolt hits terrain, the first target will be stunned.
  - If the second target has a spell shield, they will block the stun and damage.
    - The first target will still be stunned.
  - If the first target gains a spell shield after being hit, the stun will not be blocked. (Sivir E Spell Shield → Bard Q Cosmic Binding)

#### 2. Fiora (net +0.45)

- **0.90** parry: Riposte parries Bard's Tempered Fate and stuns back. Parry for 0.75 s; Tempered Fate takes 0.5 s to land, enough to react. Negating Tempered Fate's immobilizing effect turns Riposte's slow into a stun (2 s). (Fiora W Riposte → Bard R Tempered Fate)
- **0.40** parry: Riposte parries Bard's Cosmic Binding and stuns back. Parry for 0.75 s; Cosmic Binding takes 0.82 s to land, enough to react. Negating Cosmic Binding's immobilizing effect turns Riposte's slow into a stun (2 s). (Fiora W Riposte → Bard Q Cosmic Binding)
- **0.09** attack speed slow: Riposte cuts Bard's attack speed by 25% for 2 s. 2 s on a 16 s cooldown. (Fiora W Riposte → Bard basic attacks)
- Watch out: Bard's basic attacks reach 350 units farther than Fiora's (500 vs 150 attack range).

#### 3. Milio (net +0.33)

- **0.49** cleanse: Breath of Life cleanses Bard's Tempered Fate (stun) after it lands. 130 s cooldown; usable while crowd controlled. Doesn't remove stasis. (Milio R Breath of Life → Bard R Tempered Fate)
- **0.22** tenacity: Breath of Life's 65% tenacity shortens Bard's Tempered Fate (stun). Breath of Life lasts 3 s on a 130 s cooldown. (Milio R Breath of Life → Bard R Tempered Fate)
- **0.16** cleanse: Breath of Life cleanses Bard's Cosmic Binding (slow, stun) after it lands. 130 s cooldown; usable while crowd controlled. (Milio R Breath of Life → Bard Q Cosmic Binding)
- Watch out: Tempered Fate makes Bard untargetable, dodging Milio's Ultra Mega Fire Kick.

#### 4. Morgana (net +0.25)

- **0.80** cc immunity: Black Shield makes Morgana immune to Bard's Tempered Fate (stasis, stun). Immune for 5 s, long enough to use ahead of Tempered Fate. (Morgana E Black Shield → Bard R Tempered Fate)
- **0.30** cc immunity: Black Shield makes Morgana immune to Bard's Cosmic Binding (slow, stun). Immune for 5 s, long enough to use ahead of Cosmic Binding. (Morgana E Black Shield → Bard Q Cosmic Binding)
- **0.08** cc immunity: Black Shield makes Morgana immune to Bard's Traveler's Call (slow). Immune for 5 s, long enough to use ahead of Traveler's Call. (Morgana E Black Shield → Bard I Traveler's Call)
- Watch out: Tempered Fate makes Bard untargetable, dodging Morgana's Soul Shackles.

#### 5. Vladimir (net +0.22)

- **0.80** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Bard's Tempered Fate. Untargetable for 2 s, long enough to use ahead of Tempered Fate. (Vladimir W Sanguine Pool → Bard R Tempered Fate)
- **0.15** untargetable: Sanguine Pool can deny the initial targeting of Bard's Cosmic Binding, but untargetability does not stop its committed effect. Must be used before the enemy commits the attack, dash or mark. The stun will apply even if the first target becomes untargetable. (Vladimir W Sanguine Pool → Bard Q Cosmic Binding)
- Watch out: Tempered Fate makes Bard untargetable, dodging Vladimir's Hemoplague.

#### 6. Master Yi (net +0.16)

- **0.80** untargetable: Alpha Strike makes Master Yi untargetable, dodging Bard's Tempered Fate. Untargetable for ?; Tempered Fate takes 0.5 s to land, enough to react. (Master Yi Q Alpha Strike → Bard R Tempered Fate)
- **0.14** untargetable: Alpha Strike can deny the initial targeting of Bard's Cosmic Binding, but untargetability does not stop its committed effect. Must be used before the enemy commits the attack, dash or mark. The stun will apply even if the first target becomes untargetable. (Master Yi Q Alpha Strike → Bard Q Cosmic Binding)
- **0.05** cc immunity: Highlander makes Master Yi immune to Bard's Cosmic Binding (slow). Highlander lasts 7 s on a 85 s cooldown. (Master Yi R Highlander → Bard Q Cosmic Binding)
- Watch out: Tempered Fate makes Bard untargetable, dodging Master Yi's Alpha Strike.

#### 7. Udyr (net +0.12)

- **0.80** cc immunity: Blazing Stampede makes Udyr immune to Bard's Tempered Fate (stasis, stun). Immune for 1.5 s, long enough to use ahead of Tempered Fate. (Udyr E Blazing Stampede → Bard R Tempered Fate)
- **0.45** cc immunity: Blazing Stampede makes Udyr immune to Bard's Cosmic Binding (slow, stun). Immune for 1.5 s, long enough to use ahead of Cosmic Binding. (Udyr E Blazing Stampede → Bard Q Cosmic Binding)
- **0.08** cc immunity: Blazing Stampede makes Udyr immune to Bard's Traveler's Call (slow). Immune for 1.5 s, long enough to use ahead of Traveler's Call. (Udyr E Blazing Stampede → Bard I Traveler's Call)
- Watch out: Tempered Fate makes Bard untargetable, dodging Udyr's Blazing Stampede.

#### 8. Yuumi (net +0.11)

- **0.80** untargetable: You and Me! makes Yuumi untargetable, dodging Bard's Tempered Fate. Untargetable for ?; Tempered Fate takes 0.5 s to land, enough to react. Does not destroy inbound projectiles, special cased to be targetable to turrets. (Yuumi W You and Me! → Bard R Tempered Fate)
- **0.23** untargetable: You and Me! can deny the initial targeting of Bard's Cosmic Binding, but untargetability does not stop its committed effect. Must be used before the enemy commits the attack, dash or mark. Does not destroy inbound projectiles, special cased to be targetable to turrets. The stun will apply even if the first target becomes untargetable. (Yuumi W You and Me! → Bard Q Cosmic Binding)
- Watch out: Tempered Fate makes Bard untargetable, dodging Yuumi's Final Chapter.

#### 9. Teemo (net +0.08)

- **0.50** blind: Blinding Dart's blind makes Bard's basic attacks miss for 3 s. Blind for 3 s on a 7 s cooldown. (Teemo Q Blinding Dart → Bard basic attacks)
- Watch out: Tempered Fate makes Bard untargetable, dodging Teemo's Noxious Trap.

#### 10. Aurora (net +0.07)

- **0.70** untargetable: Between Worlds makes Aurora untargetable, dodging Bard's Tempered Fate. Untargetable for 0.4 s; Tempered Fate takes 0.5 s to land, enough to react. Does not destroy inbound projectiles. (Aurora R Between Worlds → Bard R Tempered Fate)
- **0.10** untargetable: Between Worlds can deny the initial targeting of Bard's Cosmic Binding, but untargetability does not stop its committed effect. Must be used before the enemy commits the attack, dash or mark. Does not destroy inbound projectiles. The stun will apply even if the first target becomes untargetable. (Aurora R Between Worlds → Bard Q Cosmic Binding)
- **0.08** cc immunity: Between Worlds is displacement immune, ignoring Bard's Tempered Fate (stasis) during it. Only during Between Worlds (0.4 s). (Aurora R Between Worlds → Bard R Tempered Fate)
- Watch out: Tempered Fate makes Bard untargetable, dodging Aurora's Between Worlds.

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Sivir | +0.87 | 0.87 | 0.00 |  |
| 2 | Fiora | +0.45 | 1.12 | 0.67 |  |
| 3 | Milio | +0.33 | 0.66 | 0.33 |  |
| 4 | Morgana | +0.25 | 0.97 | 0.72 |  |
| 5 | Vladimir | +0.22 | 0.88 | 0.66 |  |
| 6 | Master Yi | +0.16 | 0.96 | 0.80 |  |
| 7 | Udyr | +0.12 | 1.05 | 0.93 |  |
| 8 | Yuumi | +0.11 | 0.92 | 0.81 |  |
| 9 | Teemo | +0.08 | 0.50 | 0.42 | blind (Blinding Dart) |
| 10 | Aurora | +0.07 | 0.77 | 0.70 |  |
| 11 | Yunara | +0.07 | 0.07 | 0.00 |  |
| 12 | Samira | +0.05 | 0.46 | 0.41 |  |
| 13 | Xayah | +0.04 | 0.75 | 0.71 |  |
| 14 | Kayle | +0.01 | 0.21 | 0.20 |  |
| 15 | Olaf | 0.00 | 0.92 | 0.92 |  |
| 16 | Kai'Sa | 0.00 | 0.00 | 0.00 |  |
| 17 | Twitch | 0.00 | 0.00 | 0.00 |  |
| 18 | Shaco | -0.01 | 0.85 | 0.86 |  |
| 19 | Gwen | -0.02 | 0.87 | 0.89 |  |
| 20 | Lissandra | -0.05 | 0.91 | 0.96 |  |
| 21 | Kayn | -0.12 | 0.85 | 0.97 |  |
| 22 | Kindred | -0.21 | 0.00 | 0.21 |  |
| 23 | Alistar | -0.26 | 0.73 | 0.99 |  |
| 24 | Kog'Maw | -0.26 | 0.00 | 0.26 |  |
| 25 | Mel | -0.27 | 0.45 | 0.72 |  |
| 26 | Jinx | -0.27 | 0.30 | 0.57 |  |
| 27 | Fizz | -0.29 | 0.91 | 1.20 |  |
| 28 | Corki | -0.30 | 0.00 | 0.30 |  |
| 29 | Tryndamere | -0.31 | 0.00 | 0.31 |  |
| 30 | Zilean | -0.31 | 0.00 | 0.31 |  |
| 31 | Vex | -0.32 | 0.38 | 0.70 |  |
| 32 | LeBlanc | -0.32 | 0.00 | 0.32 |  |
| 33 | Veigar | -0.35 | 0.30 | 0.65 |  |
| 34 | Zoe | -0.35 | 0.00 | 0.35 |  |
| 35 | Soraka | -0.36 | 0.00 | 0.36 |  |
| 36 | Nidalee | -0.37 | 0.00 | 0.37 |  |
| 37 | Zed | -0.39 | 0.75 | 1.14 |  |
| 38 | Malzahar | -0.39 | 0.69 | 1.08 |  |
| 39 | Braum | -0.41 | 0.75 | 1.16 | projectile block (Unbreakable), projectile block (Unbreakable) |
| 40 | Kalista | -0.42 | 0.60 | 1.02 |  |
| 41 | Zaahen | -0.44 | 0.92 | 1.36 |  |
| 42 | Heimerdinger | -0.44 | 0.07 | 0.51 |  |
| 43 | Karma | -0.44 | 0.00 | 0.44 |  |
| 44 | Nocturne | -0.46 | 0.97 | 1.43 |  |
| 45 | Viktor | -0.48 | 0.30 | 0.78 |  |
| 46 | Varus | -0.48 | 0.23 | 0.71 |  |
| 47 | Rek'Sai | -0.49 | 0.87 | 1.36 |  |
| 48 | Vayne | -0.49 | 0.00 | 0.49 |  |
| 49 | Kled | -0.50 | 0.78 | 1.28 |  |
| 50 | Warwick | -0.51 | 1.03 | 1.54 |  |
| 51 | Twisted Fate | -0.51 | 0.00 | 0.51 |  |
| 52 | Zeri | -0.51 | 0.00 | 0.51 |  |
| 53 | Elise | -0.52 | 0.00 | 0.52 |  |
| 54 | Ivern | -0.52 | 0.00 | 0.52 |  |
| 55 | Jayce | -0.52 | 0.00 | 0.52 |  |
| 56 | Hwei | -0.54 | 0.30 | 0.84 |  |
| 57 | Sion | -0.56 | 0.92 | 1.48 |  |
| 58 | Yasuo | -0.56 | 0.55 | 1.11 | projectile block (Wind Wall) |
| 59 | Lux | -0.56 | 0.00 | 0.56 |  |
| 60 | Quinn | -0.56 | 0.00 | 0.56 |  |
| 61 | Ahri | -0.57 | 0.30 | 0.87 |  |
| 62 | Anivia | -0.57 | 0.06 | 0.63 |  |
| 63 | Ryze | -0.57 | 0.00 | 0.57 |  |
| 64 | Maokai | -0.59 | 0.89 | 1.48 |  |
| 65 | Evelynn | -0.59 | 0.85 | 1.44 |  |
| 66 | Gangplank | -0.59 | 0.78 | 1.37 |  |
| 67 | Ashe | -0.59 | 0.09 | 0.68 |  |
| 68 | Shen | -0.61 | 0.39 | 1.00 |  |
| 69 | Lulu | -0.61 | 0.36 | 0.97 |  |
| 70 | Camille | -0.62 | 0.82 | 1.44 |  |
| 71 | Rengar | -0.63 | 0.81 | 1.44 |  |
| 72 | Akshan | -0.64 | 0.00 | 0.64 |  |
| 73 | Sylas | -0.64 | 0.00 | 0.64 |  |
| 74 | Caitlyn | -0.65 | 0.14 | 0.79 |  |
| 75 | Graves | -0.65 | 0.00 | 0.65 |  |
| 76 | Ezreal | -0.66 | 0.00 | 0.66 |  |
| 77 | Gnar | -0.66 | 0.00 | 0.66 |  |
| 78 | Nasus | -0.67 | 0.39 | 1.06 |  |
| 79 | Smolder | -0.67 | 0.00 | 0.67 |  |
| 80 | Tristana | -0.68 | 0.18 | 0.86 |  |
| 81 | Kennen | -0.68 | 0.00 | 0.68 |  |
| 82 | Karthus | -0.69 | 0.00 | 0.69 |  |
| 83 | Annie | -0.70 | 0.07 | 0.77 |  |
| 84 | Kha'Zix | -0.71 | 0.00 | 0.71 |  |
| 85 | Senna | -0.72 | 0.08 | 0.80 |  |
| 86 | Ziggs | -0.72 | 0.00 | 0.72 |  |
| 87 | Singed | -0.73 | 0.42 | 1.15 |  |
| 88 | Aatrox | -0.73 | 0.00 | 0.73 |  |
| 89 | Katarina | -0.74 | 0.18 | 0.92 |  |
| 90 | Lucian | -0.74 | 0.00 | 0.74 |  |
| 91 | Miss Fortune | -0.75 | 0.00 | 0.75 |  |
| 92 | Brand | -0.76 | 0.00 | 0.76 |  |
| 93 | Draven | -0.77 | 0.00 | 0.77 |  |
| 94 | Swain | -0.78 | 0.00 | 0.78 |  |
| 95 | Syndra | -0.78 | 0.00 | 0.78 |  |
| 96 | Jax | -0.79 | 0.41 | 1.20 | attack dodge (Counter Strike) |
| 97 | Bel'Veth | -0.79 | 0.00 | 0.79 |  |
| 98 | Vel'Koz | -0.79 | 0.00 | 0.79 |  |
| 99 | Xerath | -0.80 | 0.00 | 0.80 |  |
| 100 | Jhin | -0.82 | 0.00 | 0.82 |  |
| 101 | Cassiopeia | -0.83 | 0.14 | 0.97 |  |
| 102 | Thresh | -0.83 | 0.00 | 0.83 |  |
| 103 | Shyvana | -0.84 | 0.08 | 0.92 |  |
| 104 | Garen | -0.87 | 0.39 | 1.26 |  |
| 105 | Talon | -0.89 | 0.00 | 0.89 |  |
| 106 | Nilah | -0.91 | 0.35 | 1.26 |  |
| 107 | Kassadin | -0.91 | 0.00 | 0.91 |  |
| 108 | Orianna | -0.91 | 0.00 | 0.91 |  |
| 109 | Sona | -0.91 | 0.00 | 0.91 |  |
| 110 | Dr. Mundo | -0.92 | 0.00 | 0.92 |  |
| 111 | Lee Sin | -0.92 | 0.00 | 0.92 |  |
| 112 | Aphelios | -0.93 | 0.07 | 1.00 |  |
| 113 | Zyra | -0.93 | 0.04 | 0.97 |  |
| 114 | Azir | -0.96 | 0.00 | 0.96 |  |
| 115 | Lillia | -0.97 | 0.00 | 0.97 |  |
| 116 | Neeko | -0.97 | 0.00 | 0.97 |  |
| 117 | Riven | -0.97 | 0.00 | 0.97 |  |
| 118 | Seraphine | -0.97 | 0.00 | 0.97 |  |
| 119 | Renata Glasc | -0.98 | 0.00 | 0.98 |  |
| 120 | Illaoi | -0.99 | 0.08 | 1.07 |  |
| 121 | Fiddlesticks | -1.00 | 0.00 | 1.00 |  |
| 122 | Akali | -1.01 | 0.00 | 1.01 |  |
| 123 | Nami | -1.01 | 0.00 | 1.01 |  |
| 124 | Taric | -1.01 | 0.00 | 1.01 |  |
| 125 | Aurelion Sol | -1.05 | 0.00 | 1.05 |  |
| 126 | Irelia | -1.05 | 0.00 | 1.05 |  |
| 127 | Poppy | -1.06 | 0.34 | 1.40 |  |
| 128 | Renekton | -1.07 | 0.00 | 1.07 |  |
| 129 | Yorick | -1.08 | 0.00 | 1.08 |  |
| 130 | Locke | -1.10 | 0.00 | 1.10 |  |
| 131 | Urgot | -1.10 | 0.00 | 1.10 |  |
| 132 | Janna | -1.11 | 0.00 | 1.11 |  |
| 133 | Yone | -1.14 | 0.24 | 1.38 |  |
| 134 | Rammus | -1.15 | 0.38 | 1.53 |  |
| 135 | Zac | -1.15 | 0.30 | 1.45 |  |
| 136 | Rakan | -1.17 | 0.00 | 1.17 |  |
| 137 | Ekko | -1.18 | 0.00 | 1.18 |  |
| 138 | Malphite | -1.19 | 0.33 | 1.52 |  |
| 139 | Mordekaiser | -1.24 | 0.09 | 1.33 |  |
| 140 | Ambessa | -1.24 | 0.00 | 1.24 |  |
| 141 | Diana | -1.24 | 0.00 | 1.24 |  |
| 142 | Wukong | -1.24 | 0.00 | 1.24 |  |
| 143 | Amumu | -1.25 | 0.15 | 1.40 |  |
| 144 | Jarvan IV | -1.26 | 0.08 | 1.34 |  |
| 145 | Blitzcrank | -1.27 | 0.00 | 1.27 |  |
| 146 | Rumble | -1.27 | 0.00 | 1.27 |  |
| 147 | Xin Zhao | -1.28 | 0.10 | 1.38 |  |
| 148 | Qiyana | -1.28 | 0.00 | 1.28 |  |
| 149 | Pantheon | -1.29 | 0.14 | 1.43 |  |
| 150 | Nautilus | -1.30 | 0.00 | 1.30 |  |
| 151 | Naafiri | -1.31 | 0.00 | 1.31 |  |
| 152 | Viego | -1.32 | 0.08 | 1.40 |  |
| 153 | Taliyah | -1.32 | 0.00 | 1.32 |  |
| 154 | Volibear | -1.33 | 0.08 | 1.41 |  |
| 155 | K'Sante | -1.34 | 0.16 | 1.50 |  |
| 156 | Hecarim | -1.34 | 0.08 | 1.42 |  |
| 157 | Leona | -1.34 | 0.00 | 1.34 |  |
| 158 | Pyke | -1.38 | 0.00 | 1.38 |  |
| 159 | Darius | -1.40 | 0.00 | 1.40 |  |
| 160 | Ornn | -1.41 | 0.08 | 1.49 |  |
| 161 | Gragas | -1.41 | 0.00 | 1.41 |  |
| 162 | Tahm Kench | -1.41 | 0.00 | 1.41 |  |
| 163 | Trundle | -1.41 | 0.00 | 1.41 |  |
| 164 | Cho'Gath | -1.43 | 0.00 | 1.43 |  |
| 165 | Rell | -1.43 | 0.00 | 1.43 |  |
| 166 | Nunu & Willump | -1.44 | 0.14 | 1.58 |  |
| 167 | Briar | -1.45 | 0.00 | 1.45 |  |
| 168 | Vi | -1.47 | 0.08 | 1.55 |  |
| 169 | Sejuani | -1.47 | 0.00 | 1.47 |  |
| 170 | Sett | -1.50 | 0.08 | 1.58 |  |
| 171 | Skarner | -1.51 | 0.08 | 1.59 |  |
| 172 | Galio | -1.63 | 0.00 | 1.63 |  |

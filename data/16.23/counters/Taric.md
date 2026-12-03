# Counters to Taric (patch 26.23)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Taric: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Taric wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Taric --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Vayne | +0.84 | +1.00 | +1.00 | +1.00 | +0.07 | +1.00 | +0.54 |
| 2 | Yorick | +0.82 | +1.00 | +1.00 | +1.00 | +0.09 | – | +0.47 |
| 3 | Corki | +0.82 | +1.00 | +1.00 | +1.00 | +0.10 | +1.00 | +0.00 |
| 4 | Shyvana | +0.79 | +1.00 | +1.00 | +1.00 | +0.05 | – | +0.14 |
| 5 | Nasus | +0.79 | +1.00 | +1.00 | +1.00 | −0.01 | – | +0.33 |
| 6 | Nilah | +0.79 | +1.00 | +1.00 | +1.00 | +0.08 | – | −0.07 |
| 7 | Zaahen | +0.78 | +1.00 | +1.00 | +1.00 | −0.02 | – | +0.03 |
| 8 | Gwen | +0.77 | +1.00 | +1.00 | +1.00 | −0.05 | – | −0.04 |
| 9 | Fiora | +0.75 | +0.60 | +1.00 | +0.92 | +0.33 | – | +0.88 |
| 10 | Kog'Maw | +0.72 | +1.00 | +1.00 | +0.51 | +0.03 | +1.00 | +0.19 |
| 11 | Ashe | +0.63 | +0.65 | +1.00 | +0.57 | −0.02 | +1.00 | +0.12 |
| 12 | Xayah | +0.61 | +0.21 | +1.00 | +1.00 | +0.05 | +1.00 | +0.03 |
| 13 | Orianna | +0.58 | +0.36 | +1.00 | +1.00 | +0.02 | +0.33 | +0.02 |
| 14 | Varus | +0.50 | +0.92 | +0.00 | +1.00 | −0.04 | +0.78 | −0.01 |
| 15 | Rakan | +0.38 | +0.50 | +0.64 | +0.12 | +0.03 | +0.53 | +0.20 |
| 16 | Ezreal | +0.35 | +0.65 | −0.10 | +0.62 | −0.01 | +0.95 | −0.01 |
| 17 | Aurora | +0.29 | +0.31 | +0.39 | +0.23 | +0.03 | +0.60 | +0.09 |
| 18 | Morgana | +0.26 | +0.37 | +0.35 | +0.24 | +0.04 | +0.32 | −0.02 |
| 19 | Sivir | +0.26 | +0.28 | +0.33 | +0.33 | +0.02 | +0.33 | +0.15 |
| 20 | Zeri | +0.24 | +1.00 | −0.50 | +0.00 | +0.00 | +1.00 | +0.21 |
| 21 | Kayle | +0.20 | +0.34 | +0.08 | +0.08 | +0.05 | +0.69 | +0.07 |
| 22 | Neeko | +0.18 | +0.28 | +0.21 | +0.15 | +0.01 | +0.32 | −0.00 |
| 23 | Quinn | +0.18 | +0.22 | +0.23 | +0.23 | −0.02 | +0.32 | −0.15 |
| 24 | Yunara | +0.18 | −0.09 | +0.07 | +0.93 | −0.02 | +0.04 | −0.10 |
| 25 | Karma | +0.14 | +0.24 | +0.15 | +0.14 | +0.02 | +0.15 | −0.01 |
| 26 | Lulu | +0.14 | +0.20 | +0.20 | +0.08 | +0.01 | +0.18 | +0.02 |
| 27 | Milio | +0.12 | +0.20 | +0.14 | +0.11 | +0.03 | +0.10 | −0.08 |
| 28 | Teemo | +0.12 | +0.23 | +0.12 | +0.07 | +0.01 | +0.17 | −0.04 |
| 29 | Twisted Fate | +0.09 | +0.22 | +0.12 | +0.07 | −0.04 | +0.09 | −0.14 |
| 30 | Draven | +0.06 | +0.08 | +0.10 | +0.06 | −0.03 | +0.16 | −0.10 |
| 31 | Dr. Mundo | +0.06 | +0.01 | +0.12 | +0.15 | −0.13 | – | +0.26 |
| 32 | Syndra | +0.05 | +0.07 | +0.03 | +0.06 | +0.06 | +0.05 | +0.02 |
| 33 | Singed | +0.03 | +0.22 | −0.05 | +0.04 | −0.11 | – | −0.05 |
| 34 | Ivern | +0.01 | +0.09 | −0.01 | −0.06 | −0.01 | +0.11 | −0.06 |
| 35 | Annie | +0.01 | +0.04 | +0.00 | −0.05 | +0.02 | +0.01 | +0.03 |
| 36 | Janna | +0.00 | +0.06 | −0.06 | −0.09 | +0.01 | +0.17 | +0.00 |
| 37 | Aphelios | −0.02 | +0.09 | −0.14 | −0.07 | −0.02 | +0.12 | −0.14 |
| 38 | Bard | −0.04 | −0.06 | −0.02 | −0.04 | −0.03 | −0.02 | −0.06 |
| 39 | Swain | −0.04 | +0.03 | −0.08 | −0.12 | −0.01 | +0.03 | −0.08 |
| 40 | Anivia | −0.04 | −0.03 | −0.04 | −0.15 | −0.01 | +0.03 | +0.07 |
| 41 | Viktor | −0.05 | −0.15 | −0.05 | −0.06 | +0.02 | +0.10 | −0.05 |
| 42 | Zoe | −0.05 | −0.11 | −0.03 | +0.00 | −0.02 | −0.11 | −0.07 |
| 43 | Kled | −0.06 | −0.02 | −0.07 | −0.13 | −0.03 | – | +0.06 |
| 44 | Lucian | −0.06 | −0.13 | −0.09 | −0.10 | −0.01 | +0.14 | +0.10 |
| 45 | Lux | −0.09 | −0.04 | −0.22 | −0.17 | +0.01 | +0.12 | −0.03 |
| 46 | Hwei | −0.09 | −0.17 | −0.11 | −0.08 | +0.03 | −0.14 | +0.02 |
| 47 | Senna | −0.10 | −0.01 | −0.16 | −0.24 | +0.01 | −0.11 | −0.06 |
| 48 | Gnar | −0.10 | +0.02 | −0.10 | −0.52 | +0.05 | +0.19 | −0.04 |
| 49 | Smolder | −0.11 | +1.00 | −1.00 | −1.00 | +0.00 | +1.00 | −0.20 |
| 50 | Sona | −0.12 | −0.04 | −0.19 | −0.21 | −0.00 | −0.27 | +0.02 |
| 51 | Zilean | −0.13 | −0.18 | −0.22 | −0.08 | +0.00 | −0.14 | −0.06 |
| 52 | Azir | −0.13 | −0.10 | +0.05 | −0.59 | +0.01 | −0.03 | +0.01 |
| 53 | Brand | −0.14 | −0.04 | −0.24 | −0.21 | −0.03 | −0.22 | −0.11 |
| 54 | Kennen | −0.15 | −0.28 | −0.11 | −0.16 | +0.04 | −0.23 | −0.02 |
| 55 | Miss Fortune | −0.15 | +0.06 | −0.18 | −0.48 | −0.04 | −0.08 | −0.16 |
| 56 | Vel'Koz | −0.16 | −0.06 | −0.28 | −0.33 | +0.07 | −0.17 | −0.07 |
| 57 | Nami | −0.16 | −0.13 | −0.26 | −0.19 | −0.01 | −0.22 | −0.06 |
| 58 | Zyra | −0.17 | −0.21 | −0.23 | −0.24 | −0.00 | −0.11 | −0.00 |
| 59 | Heimerdinger | −0.18 | −0.21 | −0.21 | −0.32 | +0.14 | −0.30 | −0.02 |
| 60 | Aurelion Sol | −0.18 | −0.23 | −0.32 | −0.33 | +0.32 | −0.27 | −0.02 |
| 61 | Kalista | −0.19 | −0.30 | −0.32 | −0.30 | −0.05 | +0.33 | −0.11 |
| 62 | Caitlyn | −0.21 | −0.01 | −0.41 | −0.61 | −0.04 | +0.25 | −0.02 |
| 63 | Tristana | −0.22 | +0.08 | −0.56 | −0.46 | −0.02 | −0.01 | −0.12 |
| 64 | Ahri | −0.23 | −0.33 | −0.25 | −0.25 | −0.01 | −0.34 | +0.03 |
| 65 | Tahm Kench | −0.23 | −0.32 | −0.26 | −0.26 | −0.03 | – | −0.11 |
| 66 | Maokai | −0.24 | −0.30 | −0.28 | −0.27 | −0.02 | – | −0.21 |
| 67 | Veigar | −0.24 | −0.21 | −0.20 | −0.45 | +0.00 | −0.42 | −0.11 |
| 68 | Rell | −0.26 | −0.37 | −0.35 | −0.23 | +0.06 | −0.36 | −0.17 |
| 69 | Yuumi | −0.28 | −0.26 | −0.37 | −0.36 | −0.04 | −0.31 | −0.15 |
| 70 | Soraka | −0.28 | −0.10 | −0.31 | −0.57 | +0.03 | −0.65 | −0.10 |
| 71 | Bel'Veth | −0.28 | −1.00 | +0.00 | +0.00 | +0.02 | – | −0.14 |
| 72 | Renekton | −0.29 | −0.37 | −0.35 | −0.38 | +0.01 | – | −0.06 |
| 73 | Malzahar | −0.29 | −0.23 | −0.46 | −0.47 | +0.05 | −0.31 | −0.03 |
| 74 | Braum | −0.29 | −0.38 | −0.33 | −0.41 | −0.00 | – | −0.05 |
| 75 | Shen | −0.30 | −0.36 | −0.46 | −0.37 | +0.07 | – | −0.03 |
| 76 | Ornn | −0.32 | −0.43 | −0.40 | −0.44 | +0.04 | – | −0.06 |
| 77 | Poppy | −0.32 | −0.40 | −0.27 | −0.64 | +0.01 | – | +0.05 |
| 78 | Jinx | −0.34 | −0.06 | −0.41 | −0.91 | −0.03 | −0.24 | −0.16 |
| 79 | Lissandra | −0.38 | −0.34 | −1.00 | −0.24 | +0.04 | −0.03 | +0.03 |
| 80 | Karthus | −0.39 | −0.50 | −0.50 | −0.49 | +0.02 | −0.48 | −0.06 |
| 81 | Vex | −0.43 | −0.35 | −0.71 | −0.66 | +0.00 | −0.36 | +0.00 |
| 82 | LeBlanc | −0.46 | −1.00 | −0.31 | −0.63 | −0.01 | +0.03 | −0.13 |
| 83 | Twitch | −0.46 | −0.06 | −1.00 | −1.00 | +0.04 | +0.00 | −0.01 |
| 84 | Diana | −0.47 | −0.69 | −0.69 | −0.38 | +0.03 | – | −0.07 |
| 85 | Sion | −0.50 | −0.53 | −0.43 | −1.00 | −0.07 | – | +0.03 |
| 86 | Renata Glasc | −0.50 | −0.63 | −0.17 | −1.00 | −0.03 | −0.83 | −0.34 |
| 87 | Volibear | −0.51 | −1.00 | −0.44 | −0.44 | −0.04 | – | −0.00 |
| 88 | Yasuo | −0.55 | −1.00 | −1.00 | +0.00 | +0.05 | – | −0.01 |
| 89 | Ziggs | −0.55 | −0.31 | −1.00 | −1.00 | +0.03 | −0.29 | −0.01 |
| 90 | Seraphine | −0.55 | −0.26 | −1.00 | −1.00 | −0.04 | −0.30 | −0.07 |
| 91 | Jhin | −0.61 | −0.21 | −1.00 | −1.00 | −0.00 | −0.99 | −0.08 |
| 92 | Kai'Sa | −0.62 | −1.00 | −1.00 | −1.00 | −0.08 | +1.00 | −0.23 |
| 93 | Akshan | −0.64 | −0.67 | −1.00 | −1.00 | +0.02 | −0.22 | −0.05 |
| 94 | Rek'Sai | −0.70 | −0.70 | −1.00 | −1.00 | −0.04 | – | +0.03 |
| 95 | Elise | −0.71 | −1.00 | −1.00 | −1.00 | +0.01 | −0.08 | −0.04 |
| 96 | Cassiopeia | −0.71 | −1.00 | −0.65 | −1.00 | −0.00 | −1.00 | +0.07 |
| 97 | Zac | −0.71 | −1.00 | −0.80 | −0.70 | −0.33 | – | −0.02 |
| 98 | Rengar | −0.72 | −1.00 | −1.00 | −1.00 | +0.27 | – | +0.15 |
| 99 | Master Yi | −0.72 | −1.00 | −1.00 | −1.00 | −0.19 | +0.00 | +0.07 |
| 100 | Kindred | −0.73 | −1.00 | −1.00 | −1.00 | +0.00 | −0.25 | −0.06 |
| 101 | Akali | −0.74 | −0.98 | −0.95 | −0.84 | −0.05 | – | −0.11 |
| 102 | Gangplank | −0.75 | −1.00 | −1.00 | −1.00 | +0.06 | – | +0.39 |
| 103 | Lillia | −0.76 | −1.00 | −1.00 | −1.00 | −0.06 | −0.56 | +0.19 |
| 104 | Kassadin | −0.76 | −1.00 | −1.00 | −1.00 | +0.05 | – | +0.23 |
| 105 | Nocturne | −0.76 | −1.00 | −1.00 | −1.00 | +0.01 | – | +0.34 |
| 106 | Trundle | −0.76 | −1.00 | −1.00 | −1.00 | −0.06 | – | +0.49 |
| 107 | Vladimir | −0.76 | −1.00 | −1.00 | −1.00 | −0.17 | −0.37 | −0.05 |
| 108 | K'Sante | −0.77 | −1.00 | −1.00 | −1.00 | −0.01 | – | +0.24 |
| 109 | Jayce | −0.77 | −1.00 | −1.00 | −1.00 | +0.03 | – | +0.05 |
| 110 | Nunu & Willump | −0.77 | −1.00 | −1.00 | −1.00 | +0.10 | – | −0.17 |
| 111 | Fizz | −0.77 | −1.00 | −1.00 | −1.00 | +0.03 | – | +0.02 |
| 112 | Malphite | −0.77 | −1.00 | −1.00 | −1.00 | +0.01 | – | +0.07 |
| 113 | Udyr | −0.77 | −1.00 | −1.00 | −1.00 | −0.07 | – | +0.30 |
| 114 | Viego | −0.77 | −1.00 | −1.00 | −1.00 | −0.03 | – | +0.16 |
| 115 | Rammus | −0.77 | −1.00 | −1.00 | −1.00 | +0.06 | – | −0.09 |
| 116 | Gragas | −0.78 | −1.00 | −1.00 | −1.00 | −0.02 | – | +0.09 |
| 117 | Sejuani | −0.78 | −1.00 | −1.00 | −1.00 | −0.01 | – | +0.04 |
| 118 | Amumu | −0.78 | −1.00 | −1.00 | −1.00 | −0.01 | – | +0.06 |
| 119 | Mordekaiser | −0.78 | −1.00 | −1.00 | −1.00 | −0.03 | – | +0.10 |
| 120 | Evelynn | −0.78 | −1.00 | −1.00 | −1.00 | +0.01 | – | −0.03 |
| 121 | Jax | −0.78 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.02 |
| 122 | Leona | −0.78 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.02 |
| 123 | Warwick | −0.78 | −1.00 | −1.00 | −1.00 | −0.04 | – | +0.04 |
| 124 | Alistar | −0.78 | −1.00 | −1.00 | −1.00 | −0.02 | – | −0.01 |
| 125 | Ambessa | −0.78 | −1.00 | −1.00 | −1.00 | −0.04 | – | +0.01 |
| 126 | Zed | −0.78 | −1.00 | −1.00 | −1.00 | −0.10 | – | +0.19 |
| 127 | Lee Sin | −0.78 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.09 |
| 128 | Shaco | −0.78 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.08 |
| 129 | Olaf | −0.78 | −1.00 | −1.00 | −1.00 | −0.10 | – | +0.18 |
| 130 | Riven | −0.78 | −1.00 | −1.00 | −1.00 | −0.02 | – | −0.06 |
| 131 | Camille | −0.78 | −1.00 | −1.00 | −1.00 | −0.08 | – | +0.12 |
| 132 | Galio | −0.78 | −1.00 | −1.00 | −1.00 | −0.02 | – | −0.07 |
| 133 | Tryndamere | −0.79 | −1.00 | −1.00 | −1.00 | −0.06 | – | +0.01 |
| 134 | Yone | −0.79 | −1.00 | −1.00 | −1.00 | −0.04 | – | −0.07 |
| 135 | Irelia | −0.79 | −1.00 | −1.00 | −1.00 | −0.05 | – | −0.06 |
| 136 | Kha'Zix | −0.79 | −1.00 | −1.00 | −1.00 | −0.10 | – | +0.10 |
| 137 | Skarner | −0.79 | −1.00 | −1.00 | −1.00 | −0.03 | – | −0.12 |
| 138 | Kayn | −0.79 | −1.00 | −1.00 | −1.00 | −0.07 | – | −0.03 |
| 139 | Ekko | −0.79 | −1.00 | −1.00 | −1.00 | −0.07 | – | −0.04 |
| 140 | Sylas | −0.79 | −1.00 | −1.00 | −1.00 | −0.12 | – | +0.11 |
| 141 | Pantheon | −0.79 | −1.00 | −1.00 | −1.00 | −0.02 | – | −0.16 |
| 142 | Locke | −0.79 | −1.00 | −1.00 | −1.00 | −0.07 | – | −0.03 |
| 143 | Pyke | −0.79 | −1.00 | −1.00 | −1.00 | −0.04 | – | −0.14 |
| 144 | Cho'Gath | −0.79 | −1.00 | −1.00 | −1.00 | −0.04 | – | −0.13 |
| 145 | Rumble | −0.79 | −1.00 | −1.00 | −1.00 | −0.04 | – | −0.14 |
| 146 | Hecarim | −0.79 | −1.00 | −1.00 | −1.00 | −0.06 | – | −0.11 |
| 147 | Darius | −0.79 | −1.00 | −1.00 | −1.00 | −0.03 | – | −0.19 |
| 148 | Jarvan IV | −0.79 | −1.00 | −1.00 | −1.00 | −0.14 | – | +0.11 |
| 149 | Katarina | −0.80 | −1.00 | −1.00 | −1.00 | −0.07 | – | −0.12 |
| 150 | Illaoi | −0.80 | −1.00 | −1.00 | −1.00 | −0.06 | – | −0.16 |
| 151 | Naafiri | −0.80 | −1.00 | −1.00 | −1.00 | −0.05 | – | −0.21 |
| 152 | Taliyah | −0.80 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.06 |
| 153 | Aatrox | −0.80 | −1.00 | −1.00 | −1.00 | −0.07 | – | −0.18 |
| 154 | Sett | −0.80 | −1.00 | −1.00 | −1.00 | −0.07 | – | −0.18 |
| 155 | Mel | −0.80 | −1.00 | −1.00 | −0.97 | +0.00 | −1.00 | −0.10 |
| 156 | Garen | −0.80 | −1.00 | −1.00 | −1.00 | −0.10 | – | −0.11 |
| 157 | Fiddlesticks | −0.80 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −0.02 |
| 158 | Xerath | −0.80 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | +0.07 |
| 159 | Wukong | −0.80 | −1.00 | −1.00 | −1.00 | −0.14 | – | +0.02 |
| 160 | Xin Zhao | −0.80 | −1.00 | −1.00 | −1.00 | −0.09 | – | −0.16 |
| 161 | Thresh | −0.80 | −1.00 | −1.00 | −1.00 | −0.02 | −1.00 | +0.02 |
| 162 | Vi | −0.81 | −1.00 | −1.00 | −1.00 | −0.07 | – | −0.33 |
| 163 | Nautilus | −0.81 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | −0.07 |
| 164 | Talon | −0.81 | −1.00 | −1.00 | −1.00 | −0.11 | – | −0.24 |
| 165 | Blitzcrank | −0.81 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | −0.15 |
| 166 | Nidalee | −0.81 | −1.00 | −1.00 | −1.00 | −0.03 | −0.99 | −0.19 |
| 167 | Urgot | −0.81 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.34 |
| 168 | Samira | −0.81 | −1.00 | −1.00 | −1.00 | −0.05 | −1.00 | −0.12 |
| 169 | Qiyana | −0.81 | −1.00 | −1.00 | −1.00 | −0.22 | – | +0.01 |
| 170 | Ryze | −0.81 | −1.00 | −1.00 | −1.00 | −0.01 | −0.98 | −0.30 |
| 171 | Graves | −0.83 | −1.00 | −1.00 | −1.00 | −0.11 | −1.00 | −0.22 |
| 172 | Briar | −0.87 | −1.00 | −1.00 | −1.00 | −0.48 | – | −0.27 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Taric's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Taric's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Taric` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Sivir (net +1.44)

- **0.88** range: Sivir's basic attacks reach 350 units farther than Taric's (500 vs 150 attack range). Taric has no dash or blink to close the gap. (Sivir basic attacks → Taric basic attacks)
- **0.56** spell shield: Spell Shield's spell shield blocks Taric's Dazzle. Spell shield for 1.5 s, long enough to use ahead of Dazzle. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Taric E Dazzle)

#### 2. Teemo (net +1.13)

- **0.63** range: Teemo's basic attacks reach 350 units farther than Taric's (500 vs 150 attack range). Taric has no dash or blink to close the gap. (Teemo basic attacks → Taric basic attacks)
- **0.50** blind: Blinding Dart's blind makes Taric's basic attacks miss for 3 s. Blind for 3 s on a 7 s cooldown. (Teemo Q Blinding Dart → Taric basic attacks)

#### 3. Lulu (net +1.08)

- **0.72** range: Lulu's basic attacks reach 400 units farther than Taric's (550 vs 150 attack range). Taric has no dash or blink to close the gap. (Lulu basic attacks → Taric basic attacks)
- **0.36** disarm: Whimsy disarms Taric for 2 s: no basic attacks. Disarm for 2 s on a 18 s cooldown. (Lulu W Whimsy → Taric basic attacks)

#### 4. Milio (net +1.08)

- **0.72** range: Milio's basic attacks reach 375 units farther than Taric's (525 vs 150 attack range). Taric has no dash or blink to close the gap. (Milio basic attacks → Taric basic attacks)
- **0.26** cleanse: Breath of Life cleanses Taric's Dazzle (stun) after it lands. 130 s cooldown; usable while crowd controlled. (Milio R Breath of Life → Taric E Dazzle)
- **0.19** tenacity: Breath of Life's 65% tenacity shortens Taric's Dazzle (stun). Breath of Life lasts 3 s on a 130 s cooldown. (Milio R Breath of Life → Taric E Dazzle)

#### 5. Xayah (net +1.05)

- **0.72** range: Xayah's basic attacks reach 375 units farther than Taric's (525 vs 150 attack range). Taric has no dash or blink to close the gap. (Xayah basic attacks → Taric basic attacks)
- **0.33** untargetable: Featherstorm makes Xayah untargetable, dodging Taric's Dazzle. Untargetable for 1.5 s, long enough to use ahead of Dazzle. (Xayah R Featherstorm → Taric E Dazzle)

#### 6. Bard (net +1.01)

- **0.67** range: Bard's basic attacks reach 350 units farther than Taric's (500 vs 150 attack range). Taric has no dash or blink to close the gap. (Bard basic attacks → Taric basic attacks)
- **0.34** untargetable: Tempered Fate makes Bard untargetable, dodging Taric's Dazzle. Untargetable for 2.5 s, long enough to use ahead of Dazzle. (Bard R Tempered Fate → Taric E Dazzle)

#### 7. Morgana (net +0.96)

- **0.60** cc immunity: Black Shield makes Morgana immune to Taric's Dazzle (stun). Immune for 5 s, long enough to use ahead of Dazzle. (Morgana E Black Shield → Taric E Dazzle)
- **0.36** range: Morgana's basic attacks reach 300 units farther than Taric's (450 vs 150 attack range). Taric has no dash or blink to close the gap. (Morgana basic attacks → Taric basic attacks)

#### 8. Kayle (net +0.89)

- **0.72** range: Kayle's basic attacks reach 475 units farther than Taric's (625 vs 150 attack range). Taric has no dash or blink to close the gap. (Kayle basic attacks → Taric basic attacks)
- **0.17** invulnerable: Divine Judgment makes Kayle invulnerable to Taric's Dazzle (its crowd control still applies). Invulnerable for 2.5 s, long enough to use ahead of Dazzle. (Kayle R Divine Judgment → Taric E Dazzle)

#### 9. Kindred (net +0.88)

- **0.88** range: Kindred's basic attacks reach 350 units farther than Taric's (500 vs 150 attack range). Taric has no dash or blink to close the gap. (Kindred basic attacks → Taric basic attacks)

#### 10. Zeri (net +0.88)

- **0.88** range: Zeri's basic attacks reach 400 units farther than Taric's (550 vs 150 attack range). Taric has no dash or blink to close the gap. (Zeri basic attacks → Taric basic attacks)

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Sivir | +1.44 | 1.44 | 0.00 | range (attacks) |
| 2 | Teemo | +1.13 | 1.13 | 0.00 | range (attacks), blind (Blinding Dart) |
| 3 | Lulu | +1.08 | 1.08 | 0.00 | range (attacks) |
| 4 | Milio | +1.08 | 1.08 | 0.00 | range (attacks) |
| 5 | Xayah | +1.05 | 1.05 | 0.00 | range (attacks) |
| 6 | Bard | +1.01 | 1.01 | 0.00 | range (attacks) |
| 7 | Morgana | +0.96 | 0.96 | 0.00 |  |
| 8 | Kayle | +0.89 | 0.89 | 0.00 | range (attacks) |
| 9 | Kindred | +0.88 | 0.88 | 0.00 | range (attacks) |
| 10 | Zeri | +0.88 | 0.88 | 0.00 | range (attacks) |
| 11 | Kalista | +0.87 | 0.87 | 0.00 | range (attacks) |
| 12 | Vladimir | +0.86 | 0.93 | 0.07 |  |
| 13 | Twitch | +0.86 | 0.86 | 0.00 | range (attacks) |
| 14 | Vayne | +0.86 | 0.86 | 0.00 | range (attacks) |
| 15 | Sona | +0.83 | 0.83 | 0.00 | range (attacks) |
| 16 | Aurora | +0.78 | 0.78 | 0.00 | range (attacks) |
| 17 | Lissandra | +0.78 | 0.78 | 0.00 |  |
| 18 | Aphelios | +0.77 | 0.77 | 0.00 | range (attacks) |
| 19 | Renata Glasc | +0.77 | 0.77 | 0.00 | range (attacks) |
| 20 | Ashe | +0.72 | 0.72 | 0.00 | range (attacks) |
| 21 | Draven | +0.72 | 0.72 | 0.00 | range (attacks) |
| 22 | Kai'Sa | +0.72 | 0.72 | 0.00 | range (attacks) |
| 23 | Tristana | +0.72 | 0.72 | 0.00 | range (attacks) |
| 24 | Yunara | +0.72 | 0.72 | 0.00 | range (attacks) |
| 25 | Nocturne | +0.70 | 0.70 | 0.00 |  |
| 26 | Udyr | +0.70 | 0.70 | 0.00 |  |
| 27 | Corki | +0.65 | 0.65 | 0.00 | range (attacks) |
| 28 | Elise | +0.65 | 0.65 | 0.00 | range (attacks) |
| 29 | Ezreal | +0.65 | 0.65 | 0.00 | range (attacks) |
| 30 | Senna | +0.65 | 0.65 | 0.00 | range (attacks) |
| 31 | Smolder | +0.65 | 0.65 | 0.00 | range (attacks) |
| 32 | Zilean | +0.65 | 0.65 | 0.00 | range (attacks) |
| 33 | Zoe | +0.65 | 0.65 | 0.00 | range (attacks) |
| 34 | Gnar | +0.62 | 0.62 | 0.00 | range (attacks) |
| 35 | Yuumi | +0.61 | 1.01 | 0.40 | range (attacks) |
| 36 | Viktor | +0.61 | 0.61 | 0.00 | range (attacks) |
| 37 | Varus | +0.60 | 0.71 | 0.11 | range (attacks) |
| 38 | Kennen | +0.58 | 0.58 | 0.00 | range (attacks) |
| 39 | Lux | +0.58 | 0.58 | 0.00 | range (attacks) |
| 40 | Jayce | +0.57 | 0.57 | 0.00 | range (attacks) |
| 41 | Samira | +0.57 | 0.57 | 0.00 | range (attacks) |
| 42 | Nidalee | +0.56 | 0.56 | 0.00 | range (attacks) |
| 43 | Rengar | +0.56 | 0.56 | 0.00 |  |
| 44 | Quinn | +0.54 | 0.72 | 0.18 | range (attacks) |
| 45 | Jinx | +0.54 | 0.54 | 0.00 | range (attacks) |
| 46 | Nilah | +0.54 | 0.54 | 0.00 |  |
| 47 | Seraphine | +0.54 | 0.54 | 0.00 | range (attacks) |
| 48 | Azir | +0.53 | 0.53 | 0.00 | range (attacks) |
| 49 | Mel | +0.53 | 0.53 | 0.00 | range (attacks) |
| 50 | Soraka | +0.53 | 0.53 | 0.00 | range (attacks) |
| 51 | Vex | +0.53 | 0.53 | 0.00 | range (attacks) |
| 52 | Ziggs | +0.53 | 0.53 | 0.00 | range (attacks) |
| 53 | Fiora | +0.51 | 0.51 | 0.00 |  |
| 54 | Gangplank | +0.51 | 0.51 | 0.00 |  |
| 55 | Kog'Maw | +0.51 | 0.51 | 0.00 | range (attacks) |
| 56 | Orianna | +0.50 | 0.50 | 0.00 | range (attacks) |
| 57 | Anivia | +0.48 | 0.48 | 0.00 |  |
| 58 | Veigar | +0.48 | 0.48 | 0.00 |  |
| 59 | Zyra | +0.48 | 0.48 | 0.00 |  |
| 60 | Twisted Fate | +0.46 | 0.81 | 0.35 | range (attacks) |
| 61 | Hwei | +0.46 | 0.46 | 0.00 |  |
| 62 | Graves | +0.45 | 0.45 | 0.00 |  |
| 63 | Caitlyn | +0.44 | 0.72 | 0.28 | range (attacks) |
| 64 | Ahri | +0.44 | 0.44 | 0.00 |  |
| 65 | Annie | +0.44 | 0.44 | 0.00 |  |
| 66 | Brand | +0.44 | 0.44 | 0.00 |  |
| 67 | Cassiopeia | +0.44 | 0.44 | 0.00 |  |
| 68 | Nami | +0.44 | 0.44 | 0.00 |  |
| 69 | Neeko | +0.44 | 0.44 | 0.00 |  |
| 70 | Syndra | +0.44 | 0.44 | 0.00 |  |
| 71 | Fizz | +0.42 | 0.42 | 0.00 |  |
| 72 | Maokai | +0.42 | 0.42 | 0.00 |  |
| 73 | Jax | +0.41 | 0.41 | 0.00 | attack dodge (Counter Strike) |
| 74 | Karma | +0.41 | 0.41 | 0.00 |  |
| 75 | Kled | +0.41 | 0.41 | 0.00 |  |
| 76 | LeBlanc | +0.41 | 0.41 | 0.00 |  |
| 77 | Heimerdinger | +0.40 | 0.40 | 0.00 |  |
| 78 | Lucian | +0.39 | 0.67 | 0.28 | range (attacks) |
| 79 | Nasus | +0.39 | 0.39 | 0.00 |  |
| 80 | Swain | +0.39 | 0.39 | 0.00 |  |
| 81 | Miss Fortune | +0.37 | 0.65 | 0.28 | range (attacks) |
| 82 | Aurelion Sol | +0.36 | 0.44 | 0.08 |  |
| 83 | Thresh | +0.36 | 0.36 | 0.00 |  |
| 84 | Akshan | +0.35 | 0.63 | 0.28 | range (attacks) |
| 85 | Gwen | +0.34 | 0.34 | 0.00 |  |
| 86 | Olaf | +0.34 | 0.34 | 0.00 |  |
| 87 | Rek'Sai | +0.34 | 0.34 | 0.00 |  |
| 88 | Malzahar | +0.33 | 0.73 | 0.40 |  |
| 89 | Janna | +0.32 | 0.72 | 0.40 | range (attacks) |
| 90 | Alistar | +0.27 | 0.27 | 0.00 |  |
| 91 | Singed | +0.27 | 0.27 | 0.00 |  |
| 92 | Urgot | +0.27 | 0.27 | 0.00 |  |
| 93 | Jhin | +0.25 | 0.53 | 0.28 | range (attacks) |
| 94 | Malphite | +0.25 | 0.25 | 0.00 |  |
| 95 | Sion | +0.24 | 0.36 | 0.12 |  |
| 96 | Vel'Koz | +0.22 | 0.50 | 0.28 | range (attacks) |
| 97 | Ivern | +0.22 | 0.36 | 0.14 |  |
| 98 | Rakan | +0.22 | 0.22 | 0.00 |  |
| 99 | Evelynn | +0.21 | 0.21 | 0.00 |  |
| 100 | Shaco | +0.21 | 0.21 | 0.00 |  |
| 101 | Zaahen | +0.21 | 0.21 | 0.00 |  |
| 102 | Camille | +0.20 | 0.20 | 0.00 |  |
| 103 | Zed | +0.20 | 0.20 | 0.00 |  |
| 104 | Lillia | +0.19 | 0.19 | 0.00 |  |
| 105 | Xerath | +0.18 | 0.50 | 0.32 | range (attacks) |
| 106 | Garen | +0.18 | 0.18 | 0.00 |  |
| 107 | Xin Zhao | +0.17 | 0.17 | 0.00 |  |
| 108 | Rammus | +0.14 | 0.38 | 0.24 |  |
| 109 | Master Yi | +0.14 | 0.34 | 0.20 |  |
| 110 | Ryze | +0.13 | 0.48 | 0.35 |  |
| 111 | Mordekaiser | +0.09 | 0.09 | 0.00 |  |
| 112 | Karthus | +0.08 | 0.36 | 0.28 |  |
| 113 | Taliyah | +0.02 | 0.50 | 0.48 | range (attacks) |
| 114 | Aatrox | 0.00 | 0.00 | 0.00 |  |
| 115 | Akali | 0.00 | 0.00 | 0.00 |  |
| 116 | Ambessa | 0.00 | 0.00 | 0.00 |  |
| 117 | Amumu | 0.00 | 0.00 | 0.00 |  |
| 118 | Bel'Veth | 0.00 | 0.00 | 0.00 |  |
| 119 | Blitzcrank | 0.00 | 0.00 | 0.00 |  |
| 120 | Braum | 0.00 | 0.00 | 0.00 |  |
| 121 | Briar | 0.00 | 0.00 | 0.00 |  |
| 122 | Cho'Gath | 0.00 | 0.00 | 0.00 |  |
| 123 | Darius | 0.00 | 0.00 | 0.00 |  |
| 124 | Diana | 0.00 | 0.00 | 0.00 |  |
| 125 | Dr. Mundo | 0.00 | 0.00 | 0.00 |  |
| 126 | Ekko | 0.00 | 0.00 | 0.00 |  |
| 127 | Hecarim | 0.00 | 0.00 | 0.00 |  |
| 128 | Illaoi | 0.00 | 0.00 | 0.00 |  |
| 129 | Irelia | 0.00 | 0.00 | 0.00 |  |
| 130 | Jarvan IV | 0.00 | 0.00 | 0.00 |  |
| 131 | Kassadin | 0.00 | 0.00 | 0.00 |  |
| 132 | Kha'Zix | 0.00 | 0.00 | 0.00 |  |
| 133 | K'Sante | 0.00 | 0.00 | 0.00 |  |
| 134 | Lee Sin | 0.00 | 0.00 | 0.00 |  |
| 135 | Leona | 0.00 | 0.00 | 0.00 |  |
| 136 | Locke | 0.00 | 0.00 | 0.00 |  |
| 137 | Wukong | 0.00 | 0.00 | 0.00 |  |
| 138 | Nautilus | 0.00 | 0.00 | 0.00 |  |
| 139 | Ornn | 0.00 | 0.00 | 0.00 |  |
| 140 | Qiyana | 0.00 | 0.00 | 0.00 |  |
| 141 | Rell | 0.00 | 0.00 | 0.00 |  |
| 142 | Renekton | 0.00 | 0.00 | 0.00 |  |
| 143 | Riven | 0.00 | 0.00 | 0.00 |  |
| 144 | Rumble | 0.00 | 0.00 | 0.00 |  |
| 145 | Sejuani | 0.00 | 0.00 | 0.00 |  |
| 146 | Sett | 0.00 | 0.00 | 0.00 |  |
| 147 | Shyvana | 0.00 | 0.00 | 0.00 |  |
| 148 | Skarner | 0.00 | 0.00 | 0.00 |  |
| 149 | Sylas | 0.00 | 0.00 | 0.00 |  |
| 150 | Talon | 0.00 | 0.00 | 0.00 |  |
| 151 | Trundle | 0.00 | 0.00 | 0.00 |  |
| 152 | Tryndamere | 0.00 | 0.00 | 0.00 |  |
| 153 | Volibear | 0.00 | 0.00 | 0.00 |  |
| 154 | Yasuo | 0.00 | 0.00 | 0.00 |  |
| 155 | Yone | 0.00 | 0.00 | 0.00 |  |
| 156 | Yorick | 0.00 | 0.00 | 0.00 |  |
| 157 | Shen | -0.06 | 0.39 | 0.45 |  |
| 158 | Fiddlesticks | -0.08 | 0.36 | 0.44 |  |
| 159 | Katarina | -0.10 | 0.18 | 0.28 |  |
| 160 | Pyke | -0.14 | 0.00 | 0.14 |  |
| 161 | Gragas | -0.15 | 0.00 | 0.15 |  |
| 162 | Poppy | -0.20 | 0.00 | 0.20 |  |
| 163 | Viego | -0.20 | 0.00 | 0.20 |  |
| 164 | Pantheon | -0.22 | 0.28 | 0.50 |  |
| 165 | Kayn | -0.24 | 0.21 | 0.45 |  |
| 166 | Vi | -0.35 | 0.00 | 0.35 |  |
| 167 | Warwick | -0.43 | 0.21 | 0.64 |  |
| 168 | Zac | -0.43 | 0.00 | 0.43 |  |
| 169 | Naafiri | -0.45 | 0.00 | 0.45 |  |
| 170 | Nunu & Willump | -0.49 | 0.00 | 0.49 |  |
| 171 | Tahm Kench | -0.50 | 0.00 | 0.50 |  |
| 172 | Galio | -0.59 | 0.00 | 0.59 |  |

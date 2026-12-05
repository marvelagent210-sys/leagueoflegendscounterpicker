# Counters to Morgana (patch 26.23)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Morgana: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Morgana wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Morgana --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Fiora | +0.88 | +1.00 | +1.00 | +1.00 | +0.21 | +1.00 | +0.89 |
| 2 | Kayle | +0.86 | +1.00 | +1.00 | +1.00 | +0.23 | +1.00 | +0.52 |
| 3 | Zeri | +0.86 | +1.00 | +1.00 | +1.00 | +0.13 | +1.00 | +0.83 |
| 4 | Graves | +0.85 | +1.00 | +1.00 | +1.00 | +0.44 | – | +0.03 |
| 5 | Miss Fortune | +0.85 | +1.00 | +1.00 | +1.00 | +0.19 | +1.00 | +0.45 |
| 6 | Yorick | +0.84 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | +0.94 |
| 7 | Zilean | +0.84 | +1.00 | +1.00 | +1.00 | +0.12 | +1.00 | +0.40 |
| 8 | Gnar | +0.83 | +1.00 | +1.00 | +1.00 | +0.17 | +0.97 | +0.17 |
| 9 | Smolder | +0.83 | +1.00 | +1.00 | +1.00 | +0.18 | +1.00 | +0.09 |
| 10 | Kindred | +0.83 | +1.00 | +1.00 | +1.00 | +0.24 | – | +0.19 |
| 11 | Ashe | +0.83 | +1.00 | +1.00 | +1.00 | +0.27 | +1.00 | −0.23 |
| 12 | Jax | +0.83 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | +0.43 |
| 13 | Samira | +0.83 | +1.00 | +1.00 | +0.99 | +0.28 | – | +0.09 |
| 14 | Heimerdinger | +0.83 | +1.00 | +1.00 | +1.00 | +0.19 | +1.00 | −0.03 |
| 15 | Yunara | +0.83 | +1.00 | +1.00 | +1.00 | +0.17 | +1.00 | +0.00 |
| 16 | Lucian | +0.83 | +1.00 | +1.00 | +1.00 | +0.12 | – | +0.49 |
| 17 | Corki | +0.82 | +1.00 | +1.00 | +1.00 | +0.17 | +1.00 | −0.00 |
| 18 | Sona | +0.82 | +1.00 | +1.00 | +1.00 | +0.06 | +1.00 | +0.29 |
| 19 | Aphelios | +0.82 | +1.00 | +1.00 | +1.00 | +0.18 | +1.00 | −0.09 |
| 20 | Xayah | +0.82 | +1.00 | +1.00 | +1.00 | +0.21 | – | +0.10 |
| 21 | Kog'Maw | +0.82 | +1.00 | +1.00 | +1.00 | +0.15 | – | +0.26 |
| 22 | Neeko | +0.82 | +1.00 | +1.00 | +1.00 | +0.15 | +1.00 | −0.10 |
| 23 | Draven | +0.82 | +1.00 | +1.00 | +1.00 | +0.11 | +1.00 | +0.01 |
| 24 | Twitch | +0.82 | +1.00 | +1.00 | +1.00 | +0.14 | +1.00 | −0.11 |
| 25 | Jayce | +0.82 | +1.00 | +1.00 | +1.00 | +0.00 | +1.00 | +0.29 |
| 26 | Teemo | +0.81 | +1.00 | +1.00 | +1.00 | +0.04 | – | +0.55 |
| 27 | Vayne | +0.81 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | +0.23 |
| 28 | Senna | +0.81 | +1.00 | +1.00 | +1.00 | +0.20 | +1.00 | −0.35 |
| 29 | Annie | +0.81 | +1.00 | +1.00 | +1.00 | +0.08 | +1.00 | +0.01 |
| 30 | Varus | +0.81 | +1.00 | +1.00 | +1.00 | +0.08 | +1.00 | −0.06 |
| 31 | Jhin | +0.81 | +1.00 | +1.00 | +1.00 | +0.08 | +1.00 | −0.06 |
| 32 | Nocturne | +0.81 | +1.00 | +1.00 | +1.00 | −0.13 | +1.00 | +0.55 |
| 33 | Syndra | +0.81 | +1.00 | +1.00 | +0.98 | +0.07 | +1.00 | +0.01 |
| 34 | Lulu | +0.81 | +1.00 | +1.00 | +1.00 | +0.11 | +1.00 | −0.17 |
| 35 | Nami | +0.81 | +1.00 | +1.00 | +0.98 | +0.10 | +1.00 | −0.06 |
| 36 | Ezreal | +0.81 | +1.00 | +1.00 | +0.99 | +0.04 | +1.00 | +0.03 |
| 37 | Udyr | +0.80 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | +0.24 |
| 38 | Zoe | +0.80 | +1.00 | +1.00 | +0.98 | +0.05 | +1.00 | +0.01 |
| 39 | Kayn | +0.80 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | +0.28 |
| 40 | Kalista | +0.80 | +1.00 | +1.00 | +1.00 | +0.12 | – | +0.10 |
| 41 | Cassiopeia | +0.80 | +1.00 | +0.97 | +1.00 | +0.11 | +1.00 | −0.12 |
| 42 | Orianna | +0.80 | +1.00 | +1.00 | +1.00 | +0.10 | – | +0.13 |
| 43 | Aurora | +0.80 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | −0.05 |
| 44 | Caitlyn | +0.80 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | −0.08 |
| 45 | Twisted Fate | +0.80 | +1.00 | +1.00 | +1.00 | +0.14 | – | −0.07 |
| 46 | K'Sante | +0.80 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.07 |
| 47 | Vel'Koz | +0.79 | +0.97 | +1.00 | +1.00 | +0.09 | – | +0.12 |
| 48 | Renekton | +0.79 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | +0.01 |
| 49 | Dr. Mundo | +0.79 | +1.00 | +1.00 | +1.00 | −0.12 | +1.00 | +0.15 |
| 50 | Camille | +0.79 | +1.00 | +1.00 | +1.00 | −0.08 | +1.00 | +0.03 |
| 51 | Maokai | +0.79 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | −0.03 |
| 52 | Nasus | +0.78 | +1.00 | +1.00 | +1.00 | −0.10 | +1.00 | −0.04 |
| 53 | Kennen | +0.78 | +1.00 | +1.00 | +0.99 | −0.14 | +1.00 | +0.07 |
| 54 | Swain | +0.78 | +1.00 | +1.00 | +1.00 | +0.10 | – | −0.24 |
| 55 | Karma | +0.78 | +0.98 | +1.00 | +1.00 | +0.03 | – | −0.01 |
| 56 | Ivern | +0.77 | +1.00 | +1.00 | +1.00 | −0.01 | – | −0.07 |
| 57 | Quinn | +0.76 | +1.00 | +1.00 | +1.00 | −0.06 | – | −0.07 |
| 58 | Azir | +0.76 | +1.00 | +1.00 | +1.00 | +0.00 | +0.65 | −0.03 |
| 59 | Jinx | +0.76 | +0.92 | +1.00 | +0.99 | +0.05 | – | +0.00 |
| 60 | Volibear | +0.74 | +1.00 | +1.00 | +1.00 | −0.20 | +0.62 | +0.14 |
| 61 | Tahm Kench | +0.70 | +0.91 | +0.92 | +0.91 | −0.12 | +0.87 | −0.21 |
| 62 | Mel | +0.68 | +1.00 | +0.48 | +1.00 | +0.04 | +1.00 | +0.12 |
| 63 | Brand | +0.68 | +0.93 | +0.82 | +0.94 | −0.01 | +0.58 | −0.11 |
| 64 | Anivia | +0.67 | +1.00 | +0.90 | +0.85 | −0.07 | +0.28 | +0.17 |
| 65 | Viktor | +0.65 | +1.00 | +1.00 | +0.49 | −0.03 | – | −0.21 |
| 66 | Zed | +0.63 | +1.00 | +1.00 | +1.00 | −0.14 | −1.00 | +0.96 |
| 67 | Viego | +0.53 | +0.76 | +1.00 | +0.00 | −0.20 | +1.00 | +0.41 |
| 68 | Hwei | +0.53 | +0.94 | +0.93 | −0.15 | +0.03 | +0.92 | −0.12 |
| 69 | Zyra | +0.52 | +0.69 | +0.57 | +0.90 | +0.10 | +0.08 | −0.07 |
| 70 | Master Yi | +0.50 | +0.00 | +1.00 | +1.00 | +0.15 | +0.00 | +0.60 |
| 71 | Tristana | +0.44 | +1.00 | +1.00 | −1.00 | +0.10 | +1.00 | +0.52 |
| 72 | Ziggs | +0.42 | +1.00 | +1.00 | −0.86 | +0.12 | +0.72 | +0.13 |
| 73 | Janna | +0.41 | +1.00 | +1.00 | −1.00 | +0.04 | +1.00 | −0.00 |
| 74 | Elise | +0.40 | +0.53 | +0.53 | +1.00 | +0.01 | −0.64 | −0.09 |
| 75 | Renata Glasc | +0.38 | +1.00 | +1.00 | −1.00 | +0.07 | +0.69 | −0.02 |
| 76 | Seraphine | +0.35 | +0.41 | +0.41 | +0.54 | +0.01 | – | −0.13 |
| 77 | Darius | +0.34 | +0.95 | −0.78 | +1.00 | +0.01 | +0.95 | +0.04 |
| 78 | LeBlanc | +0.33 | +0.70 | +0.76 | −0.31 | −0.00 | – | −0.06 |
| 79 | Ahri | +0.33 | −0.03 | +0.89 | +0.11 | −0.02 | +0.94 | +0.04 |
| 80 | Wukong | +0.32 | −1.00 | +1.00 | +1.00 | +0.05 | +1.00 | +0.22 |
| 81 | Thresh | +0.32 | +1.00 | +1.00 | −1.00 | −0.12 | – | +0.05 |
| 82 | Jarvan IV | +0.31 | +1.00 | −1.00 | +1.00 | +0.17 | +0.70 | +0.34 |
| 83 | Milio | +0.31 | +0.85 | +0.91 | −1.00 | +0.26 | – | −0.02 |
| 84 | Kai'Sa | +0.30 | +1.00 | +0.82 | −0.85 | −0.11 | – | +0.07 |
| 85 | Urgot | +0.29 | −1.00 | +0.87 | +1.00 | +0.15 | +1.00 | −0.04 |
| 86 | Sylas | +0.29 | +1.00 | +0.90 | −0.70 | +0.51 | −1.00 | −0.48 |
| 87 | Irelia | +0.21 | +1.00 | +1.00 | −0.93 | −0.02 | −1.00 | −0.05 |
| 88 | Vladimir | +0.21 | −1.00 | +1.00 | +1.00 | −0.15 | – | +0.19 |
| 89 | Veigar | +0.21 | +0.80 | −0.10 | −0.30 | −0.01 | +0.94 | −0.06 |
| 90 | Kled | +0.19 | +0.33 | +0.70 | −0.21 | +0.02 | −0.32 | +0.12 |
| 91 | Gragas | +0.18 | +0.95 | +0.95 | −0.93 | −0.12 | −0.91 | +0.05 |
| 92 | Shyvana | +0.06 | +0.74 | −0.70 | −0.22 | −0.16 | +1.00 | +0.35 |
| 93 | Rek'Sai | +0.06 | +0.93 | −1.00 | +1.00 | −0.17 | −0.99 | +0.03 |
| 94 | Tryndamere | +0.05 | −0.94 | +0.03 | +1.00 | −0.17 | +1.00 | +0.10 |
| 95 | Lux | +0.05 | −0.29 | +0.03 | +0.34 | −0.02 | +0.51 | −0.02 |
| 96 | Yasuo | +0.03 | +0.42 | −1.00 | +0.73 | −0.12 | +0.41 | +0.14 |
| 97 | Karthus | −0.01 | +0.00 | +0.00 | +0.00 | −0.04 | – | −0.00 |
| 98 | Naafiri | −0.03 | −1.00 | +0.03 | +1.00 | +0.09 | +0.00 | +0.10 |
| 99 | Riven | −0.05 | +1.00 | −1.00 | +0.00 | +0.25 | −1.00 | +0.24 |
| 100 | Soraka | −0.06 | +0.90 | −0.72 | −0.52 | +0.01 | +0.06 | −0.12 |
| 101 | Trundle | −0.09 | −0.56 | −0.59 | +1.00 | −0.26 | +0.16 | +0.42 |
| 102 | Nidalee | −0.12 | −0.62 | −0.62 | +1.00 | +0.08 | – | −0.11 |
| 103 | Aurelion Sol | −0.15 | +0.09 | +0.09 | −1.00 | +0.03 | +0.07 | −0.03 |
| 104 | Bel'Veth | −0.15 | −0.07 | −0.80 | +1.00 | −0.06 | −0.88 | −0.67 |
| 105 | Ornn | −0.16 | −0.19 | −0.17 | −0.23 | −0.07 | −0.15 | −0.03 |
| 106 | Zac | −0.19 | −0.15 | −0.48 | +0.14 | −0.26 | −0.04 | −0.27 |
| 107 | Poppy | −0.20 | +1.00 | −0.81 | −1.00 | +0.22 | −0.79 | −0.03 |
| 108 | Vex | −0.25 | −0.12 | −0.21 | −0.36 | +0.01 | −0.99 | +0.02 |
| 109 | Ryze | −0.26 | −0.90 | +0.31 | −1.00 | −0.03 | +1.00 | −0.19 |
| 110 | Malzahar | −0.26 | +0.97 | −1.00 | −1.00 | −0.03 | – | −0.48 |
| 111 | Fizz | −0.27 | −0.91 | +1.00 | −0.80 | −0.33 | −0.93 | +0.08 |
| 112 | Gangplank | −0.31 | −0.17 | −0.61 | −0.86 | +0.10 | +0.26 | +0.36 |
| 113 | Xin Zhao | −0.32 | −0.18 | −0.20 | −0.97 | −0.06 | −0.09 | −0.29 |
| 114 | Lillia | −0.37 | −0.52 | −0.54 | −1.00 | −0.04 | +0.95 | +0.04 |
| 115 | Gwen | −0.39 | −0.60 | −0.61 | −0.85 | −0.18 | +1.00 | +0.16 |
| 116 | Xerath | −0.39 | −0.43 | −0.21 | −1.00 | −0.02 | – | +0.16 |
| 117 | Warwick | −0.41 | −1.00 | −1.00 | +1.00 | +0.06 | −1.00 | −0.32 |
| 118 | Illaoi | −0.41 | −1.00 | −1.00 | +1.00 | −0.07 | −1.00 | +0.01 |
| 119 | Diana | −0.50 | −0.56 | −0.61 | −0.57 | +0.15 | −0.95 | −0.28 |
| 120 | Alistar | −0.54 | −0.83 | −1.00 | +0.05 | +0.04 | −1.00 | +0.14 |
| 121 | Taric | −0.55 | −0.87 | −0.60 | −0.57 | −0.05 | −0.59 | +0.01 |
| 122 | Akali | −0.58 | −0.39 | −1.00 | −1.00 | −0.04 | −0.23 | +0.04 |
| 123 | Lissandra | −0.58 | −1.00 | −1.00 | −1.00 | +0.06 | +1.00 | +0.20 |
| 124 | Sett | −0.60 | −0.67 | −0.94 | −0.46 | −0.16 | −0.90 | +0.21 |
| 125 | Lee Sin | −0.62 | −0.67 | −1.00 | −0.95 | −0.09 | −0.28 | +0.55 |
| 126 | Cho'Gath | −0.63 | −0.91 | −0.91 | −0.37 | −0.08 | −0.78 | −0.23 |
| 127 | Sion | −0.63 | −0.49 | −0.91 | −0.98 | +0.08 | −1.00 | +0.07 |
| 128 | Rengar | −0.66 | −0.69 | −0.81 | −1.00 | −0.07 | −0.98 | +0.34 |
| 129 | Rammus | −0.67 | −0.96 | −0.79 | −0.96 | −0.12 | −0.46 | +0.42 |
| 130 | Rell | −0.68 | −0.88 | −0.86 | −0.93 | +0.12 | −0.80 | +0.11 |
| 131 | Akshan | −0.68 | −0.86 | −0.95 | −1.00 | +0.14 | – | +0.32 |
| 132 | Pantheon | −0.69 | −1.00 | −1.00 | −1.00 | +0.00 | +0.00 | +0.15 |
| 133 | Mordekaiser | −0.70 | −0.94 | −0.96 | −0.66 | −0.05 | −1.00 | +0.31 |
| 134 | Nilah | −0.70 | −1.00 | −1.00 | −0.59 | +0.08 | −1.00 | +0.11 |
| 135 | Garen | −0.70 | −0.96 | −1.00 | −1.00 | −0.09 | −0.01 | +0.02 |
| 136 | Zaahen | −0.72 | −1.00 | −1.00 | −0.95 | +0.13 | −0.58 | +0.24 |
| 137 | Malphite | −0.74 | −1.00 | −0.94 | −1.00 | +0.07 | −0.82 | +0.37 |
| 138 | Sivir | −0.74 | −1.00 | −1.00 | −1.00 | −0.02 | – | +0.74 |
| 139 | Braum | −0.75 | −1.00 | −0.74 | −1.00 | −0.05 | −1.00 | −0.06 |
| 140 | Rumble | −0.75 | −1.00 | −1.00 | −1.00 | −0.13 | −0.33 | −0.01 |
| 141 | Shaco | −0.76 | −0.99 | −1.00 | −0.79 | −0.09 | −0.97 | +0.01 |
| 142 | Shen | −0.78 | −1.00 | −0.99 | −0.95 | −0.05 | −0.97 | +0.25 |
| 143 | Kassadin | −0.78 | −1.00 | −1.00 | −0.98 | +0.05 | −1.00 | +0.16 |
| 144 | Talon | −0.78 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | +0.22 |
| 145 | Sejuani | −0.78 | −1.00 | −0.97 | −1.00 | +0.02 | −0.98 | +0.14 |
| 146 | Nunu & Willump | −0.78 | −1.00 | −1.00 | −1.00 | +0.08 | −1.00 | +0.11 |
| 147 | Yuumi | −0.78 | −1.00 | −1.00 | −1.00 | −0.03 | – | −0.02 |
| 148 | Taliyah | −0.79 | −1.00 | −1.00 | −1.00 | +0.03 | – | −0.21 |
| 149 | Kha'Zix | −0.79 | −1.00 | −1.00 | −1.00 | −0.12 | −1.00 | +0.59 |
| 150 | Ambessa | −0.79 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | +0.33 |
| 151 | Galio | −0.79 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | −0.03 |
| 152 | Katarina | −0.79 | −1.00 | −1.00 | −1.00 | −0.03 | −0.98 | +0.15 |
| 153 | Evelynn | −0.80 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | +0.00 |
| 154 | Olaf | −0.81 | −1.00 | −1.00 | −1.00 | −0.13 | −1.00 | +0.28 |
| 155 | Hecarim | −0.81 | −1.00 | −1.00 | −1.00 | −0.17 | −1.00 | +0.38 |
| 156 | Vi | −0.81 | −1.00 | −1.00 | −1.00 | −0.06 | −1.00 | −0.07 |
| 157 | Rakan | −0.81 | −1.00 | −1.00 | −0.99 | −0.19 | −1.00 | +0.26 |
| 158 | Blitzcrank | −0.82 | −1.00 | −1.00 | −1.00 | −0.19 | −1.00 | +0.24 |
| 159 | Skarner | −0.82 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | −0.16 |
| 160 | Fiddlesticks | −0.82 | −1.00 | −1.00 | −1.00 | −0.12 | – | −0.38 |
| 161 | Bard | −0.82 | −1.00 | −1.00 | −1.00 | −0.07 | – | −0.57 |
| 162 | Qiyana | −0.82 | −1.00 | −1.00 | −1.00 | −0.20 | −1.00 | +0.17 |
| 163 | Locke | −0.82 | −1.00 | −1.00 | −1.00 | −0.12 | −1.00 | −0.12 |
| 164 | Ekko | −0.82 | −1.00 | −1.00 | −1.00 | −0.14 | −1.00 | −0.08 |
| 165 | Singed | −0.83 | −1.00 | −1.00 | −0.99 | −0.28 | −1.00 | +0.28 |
| 166 | Aatrox | −0.83 | −1.00 | −1.00 | −1.00 | −0.19 | −1.00 | +0.03 |
| 167 | Leona | −0.83 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | −0.38 |
| 168 | Amumu | −0.83 | −1.00 | −1.00 | −1.00 | −0.12 | −1.00 | −0.26 |
| 169 | Nautilus | −0.83 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | −0.52 |
| 170 | Pyke | −0.84 | −1.00 | −1.00 | −1.00 | −0.27 | −1.00 | +0.08 |
| 171 | Yone | −0.85 | −1.00 | −1.00 | −1.00 | −0.08 | −1.00 | −0.69 |
| 172 | Briar | −0.88 | −1.00 | −1.00 | −1.00 | −0.52 | −1.00 | −0.09 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Morgana's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Morgana's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Morgana` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Yuumi (net +0.80)

- **0.70** untargetable: You and Me! makes Yuumi untargetable, dodging Morgana's Dark Binding. Untargetable for ?; Dark Binding takes 1.33 s to land, enough to react. Does not destroy inbound projectiles, special cased to be targetable to turrets. (Yuumi W You and Me! → Morgana Q Dark Binding)
- **0.55** untargetable: You and Me! makes Yuumi untargetable, dodging Morgana's Soul Shackles. Untargetable for ?; Soul Shackles takes 0.35 s to land, enough to react. Does not destroy inbound projectiles, special cased to be targetable to turrets. (Yuumi W You and Me! → Morgana R Soul Shackles)
- Watch out: Black Shield makes Morgana immune to Yuumi's Final Chapter (slow).

#### 2. Master Yi (net +0.79)

- **0.55** untargetable: Alpha Strike makes Master Yi untargetable, dodging Morgana's Soul Shackles. Untargetable for ?; Soul Shackles takes 0.35 s to land, enough to react. (Master Yi Q Alpha Strike → Morgana R Soul Shackles)
- **0.51** untargetable: Alpha Strike makes Master Yi untargetable, dodging Morgana's Dark Binding. Untargetable for ?; Dark Binding takes 1.33 s to land, enough to react. (Master Yi Q Alpha Strike → Morgana Q Dark Binding)
- **0.11** cleanse: Highlander cleanses Morgana's Soul Shackles (slow) after it lands. 85 s cooldown; usable while crowd controlled. Doesn't remove stun. (Master Yi R Highlander → Morgana R Soul Shackles)
- Watch out: Morgana's basic attacks reach 275 units farther than Master Yi's (450 vs 175 attack range).

#### 3. Vladimir (net +0.67)

- **0.55** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Morgana's Soul Shackles. Untargetable for 2 s, long enough to use ahead of Soul Shackles. (Vladimir W Sanguine Pool → Morgana R Soul Shackles)
- **0.54** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Morgana's Dark Binding. Untargetable for 2 s, long enough to use ahead of Dark Binding. (Vladimir W Sanguine Pool → Morgana Q Dark Binding)
- Watch out: Black Shield makes Morgana immune to Vladimir's Sanguine Pool (slow).

#### 4. Sivir (net +0.65)

- **0.51** spell shield: Spell Shield's spell shield blocks Morgana's Dark Binding. Spell shield for 1.5 s, long enough to use ahead of Dark Binding. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Morgana Q Dark Binding)
- **0.28** spell shield: Spell Shield's spell shield blocks part of Morgana's Soul Shackles. Spell shield for 1.5 s, long enough to use ahead of Soul Shackles. A spell shield blocks only the first enemy ability that reaches it. Spell shield will block the tether's application and initial damage but not the aftereffects of one already applied. (Sivir E Spell Shield → Morgana R Soul Shackles)

#### 5. Kayle (net +0.61)

- **0.32** range: Kayle's basic attacks reach 175 units farther than Morgana's (625 vs 450 attack range). Morgana has no dash or blink to close the gap. (Kayle basic attacks → Morgana basic attacks)
- **0.28** invulnerable: Divine Judgment makes Kayle invulnerable to Morgana's Soul Shackles (its crowd control still applies). Invulnerable for 2.5 s, long enough to use ahead of Soul Shackles. (Kayle R Divine Judgment → Morgana R Soul Shackles)
- **0.17** invulnerable: Divine Judgment makes Kayle invulnerable to Morgana's Dark Binding (its crowd control still applies). Invulnerable for 2.5 s, long enough to use ahead of Dark Binding. (Kayle R Divine Judgment → Morgana Q Dark Binding)
- Watch out: Black Shield makes Morgana immune to Kayle's Radiant Blast (slow).

#### 6. Zed (net +0.51)

- **0.55** untargetable: Death Mark makes Zed untargetable, dodging Morgana's Soul Shackles. Untargetable for 0.6 s; Soul Shackles takes 0.35 s to land, enough to react. (Zed R Death Mark → Morgana R Soul Shackles)
- **0.32** untargetable: Death Mark makes Zed untargetable, dodging Morgana's Dark Binding. Untargetable for 0.6 s; Dark Binding takes 1.33 s to land, enough to react. (Zed R Death Mark → Morgana Q Dark Binding)
- Watch out: Morgana's basic attacks reach 325 units farther than Zed's (450 vs 125 attack range).

#### 7. Gwen (net +0.49)

- **0.55** untargetable: Hallowed Mist makes Gwen untargetable, dodging Morgana's Soul Shackles. Untargetable for ?; Soul Shackles takes 0.35 s to land, enough to react. Does not destroy inbound projectiles for non-champion missiles but does so for champion missiles that attempt to pass through the mist, special cased to be targetable to turrets and monsters as well as enemies inside the mist. (Gwen W Hallowed Mist → Morgana R Soul Shackles)
- **0.51** untargetable: Hallowed Mist makes Gwen untargetable, dodging Morgana's Dark Binding. Untargetable for ?; Dark Binding takes 1.33 s to land, enough to react. Does not destroy inbound projectiles for non-champion missiles but does so for champion missiles that attempt to pass through the mist, special cased to be targetable to turrets and monsters as well as enemies inside the mist. (Gwen W Hallowed Mist → Morgana Q Dark Binding)
- Watch out: Morgana's basic attacks reach 300 units farther than Gwen's (450 vs 150 attack range).

#### 8. Aurora (net +0.46)

- **0.55** untargetable: Between Worlds makes Aurora untargetable, dodging Morgana's Soul Shackles. Untargetable for 0.4 s; Soul Shackles takes 0.35 s to land, enough to react. Does not destroy inbound projectiles. (Aurora R Between Worlds → Morgana R Soul Shackles)
- **0.32** untargetable: Between Worlds makes Aurora untargetable, dodging Morgana's Dark Binding. Untargetable for 0.4 s; Dark Binding takes 1.33 s to land, enough to react. Does not destroy inbound projectiles. (Aurora R Between Worlds → Morgana Q Dark Binding)
- **0.14** range: Aurora's basic attacks reach 100 units farther than Morgana's (550 vs 450 attack range). Morgana has no dash or blink to close the gap. (Aurora basic attacks → Morgana basic attacks)
- Watch out: Black Shield makes Morgana immune to Aurora's Between Worlds (slow).

#### 9. Xayah (net +0.36)

- **0.55** untargetable: Featherstorm makes Xayah untargetable, dodging Morgana's Soul Shackles. Untargetable for 1.5 s, long enough to use ahead of Soul Shackles. (Xayah R Featherstorm → Morgana R Soul Shackles)
- **0.32** untargetable: Featherstorm makes Xayah untargetable, dodging Morgana's Dark Binding. Untargetable for 1.5 s, long enough to use ahead of Dark Binding. (Xayah R Featherstorm → Morgana Q Dark Binding)
- **0.14** range: Xayah's basic attacks reach 75 units farther than Morgana's (525 vs 450 attack range). Morgana has no dash or blink to close the gap. (Xayah basic attacks → Morgana basic attacks)
- Watch out: Black Shield makes Morgana immune to Xayah's Bladecaller (root).

#### 10. Fiora (net +0.32)

- **0.65** parry: Riposte parries Morgana's Soul Shackles and stuns back. Parry for 0.75 s; Soul Shackles takes 0.35 s to land, enough to react. Negating Soul Shackles's immobilizing effect turns Riposte's slow into a stun (2 s). (Fiora W Riposte → Morgana R Soul Shackles)
- **0.64** parry: Riposte parries Morgana's Dark Binding and stuns back. Parry for 0.75 s; Dark Binding takes 1.33 s to land, enough to react. Negating Dark Binding's immobilizing effect turns Riposte's slow into a stun (2 s). (Fiora W Riposte → Morgana Q Dark Binding)
- **0.06** attack speed slow: Riposte cuts Morgana's attack speed by 25% for 2 s. 2 s on a 16 s cooldown. (Fiora W Riposte → Morgana basic attacks)
- Watch out: Black Shield makes Morgana immune to Fiora's Riposte (cripple, slow, stun).

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Yuumi | +0.80 | 0.98 | 0.18 |  |
| 2 | Master Yi | +0.79 | 0.95 | 0.16 |  |
| 3 | Vladimir | +0.67 | 0.82 | 0.15 |  |
| 4 | Sivir | +0.65 | 0.65 | 0.00 |  |
| 5 | Kayle | +0.61 | 0.69 | 0.08 |  |
| 6 | Zed | +0.51 | 0.71 | 0.20 |  |
| 7 | Gwen | +0.49 | 0.81 | 0.32 |  |
| 8 | Aurora | +0.46 | 0.85 | 0.39 |  |
| 9 | Xayah | +0.36 | 0.85 | 0.49 |  |
| 10 | Fiora | +0.32 | 0.99 | 0.67 |  |
| 11 | Rek'Sai | +0.26 | 0.72 | 0.46 |  |
| 12 | Olaf | +0.25 | 0.72 | 0.47 |  |
| 13 | Samira | +0.22 | 0.57 | 0.35 | projectile block (Blade Whirl) |
| 14 | Milio | +0.17 | 0.71 | 0.54 |  |
| 15 | Mel | +0.16 | 0.68 | 0.52 | projectile block (Rebuttal) |
| 16 | Corki | +0.16 | 0.16 | 0.00 |  |
| 17 | Ezreal | +0.16 | 0.16 | 0.00 |  |
| 18 | Zeri | +0.14 | 0.22 | 0.08 |  |
| 19 | Udyr | +0.11 | 0.98 | 0.87 |  |
| 20 | Nidalee | +0.11 | 0.11 | 0.00 |  |
| 21 | Gangplank | +0.10 | 0.68 | 0.58 |  |
| 22 | Kayn | +0.09 | 0.72 | 0.63 |  |
| 23 | Yunara | +0.08 | 0.22 | 0.14 |  |
| 24 | Miss Fortune | +0.06 | 0.16 | 0.10 |  |
| 25 | Fizz | +0.03 | 0.98 | 0.95 |  |
| 26 | Kai'Sa | +0.03 | 0.14 | 0.11 |  |
| 27 | Twitch | +0.02 | 0.21 | 0.19 |  |
| 28 | Lucian | 0.00 | 0.00 | 0.00 |  |
| 29 | Teemo | -0.02 | 0.31 | 0.33 |  |
| 30 | Smolder | -0.03 | 0.16 | 0.19 |  |
| 31 | Evelynn | -0.06 | 0.72 | 0.78 |  |
| 32 | Katarina | -0.07 | 0.12 | 0.19 |  |
| 33 | Kindred | -0.08 | 0.00 | 0.08 |  |
| 34 | Kog'Maw | -0.10 | 0.00 | 0.10 |  |
| 35 | Nocturne | -0.11 | 0.77 | 0.88 |  |
| 36 | Graves | -0.11 | 0.00 | 0.11 |  |
| 37 | Karthus | -0.11 | 0.00 | 0.11 |  |
| 38 | Akshan | -0.14 | 0.00 | 0.14 |  |
| 39 | Garen | -0.16 | 0.36 | 0.52 |  |
| 40 | Zaahen | -0.21 | 0.72 | 0.93 |  |
| 41 | Lissandra | -0.24 | 0.83 | 1.07 |  |
| 42 | Caitlyn | -0.24 | 0.36 | 0.60 |  |
| 43 | Nasus | -0.24 | 0.24 | 0.48 |  |
| 44 | Annie | -0.24 | 0.19 | 0.43 |  |
| 45 | Bard | -0.25 | 0.72 | 0.97 |  |
| 46 | Tryndamere | -0.26 | 0.00 | 0.26 |  |
| 47 | Twisted Fate | -0.28 | 0.16 | 0.44 |  |
| 48 | Rengar | -0.29 | 0.78 | 1.07 |  |
| 49 | Kennen | -0.29 | 0.14 | 0.43 |  |
| 50 | Illaoi | -0.29 | 0.00 | 0.29 |  |
| 51 | Akali | -0.30 | 0.00 | 0.30 |  |
| 52 | Shaco | -0.32 | 0.72 | 1.04 |  |
| 53 | Naafiri | -0.33 | 0.00 | 0.33 |  |
| 54 | Kalista | -0.34 | 0.65 | 0.99 |  |
| 55 | Talon | -0.34 | 0.00 | 0.34 |  |
| 56 | Braum | -0.35 | 0.87 | 1.22 | projectile block (Unbreakable) |
| 57 | LeBlanc | -0.37 | 0.08 | 0.45 |  |
| 58 | Locke | -0.37 | 0.00 | 0.37 |  |
| 59 | Elise | -0.38 | 0.16 | 0.54 |  |
| 60 | Zilean | -0.39 | 0.16 | 0.55 |  |
| 61 | Malzahar | -0.40 | 0.49 | 0.89 |  |
| 62 | Ryze | -0.40 | 0.12 | 0.52 |  |
| 63 | Brand | -0.40 | 0.11 | 0.51 |  |
| 64 | Pantheon | -0.41 | 0.41 | 0.82 |  |
| 65 | Tristana | -0.42 | 0.45 | 0.87 |  |
| 66 | Draven | -0.42 | 0.18 | 0.60 |  |
| 67 | Kassadin | -0.42 | 0.00 | 0.42 |  |
| 68 | Lux | -0.44 | 0.14 | 0.58 |  |
| 69 | Jax | -0.46 | 0.25 | 0.71 |  |
| 70 | Vex | -0.47 | 0.13 | 0.60 |  |
| 71 | Jinx | -0.47 | 0.11 | 0.58 |  |
| 72 | Dr. Mundo | -0.47 | 0.00 | 0.47 |  |
| 73 | Zoe | -0.49 | 0.16 | 0.65 |  |
| 74 | Ahri | -0.49 | 0.11 | 0.60 |  |
| 75 | Senna | -0.50 | 0.24 | 0.74 |  |
| 76 | Quinn | -0.50 | 0.14 | 0.64 |  |
| 77 | Maokai | -0.52 | 0.98 | 1.50 |  |
| 78 | Xerath | -0.52 | 0.10 | 0.62 |  |
| 79 | Kha'Zix | -0.52 | 0.00 | 0.52 |  |
| 80 | Vayne | -0.53 | 0.21 | 0.74 |  |
| 81 | Veigar | -0.53 | 0.12 | 0.65 |  |
| 82 | Vel'Koz | -0.53 | 0.10 | 0.63 |  |
| 83 | Swain | -0.54 | 0.08 | 0.62 |  |
| 84 | Lulu | -0.55 | 0.40 | 0.95 |  |
| 85 | Varus | -0.56 | 0.29 | 0.85 |  |
| 86 | Ashe | -0.56 | 0.27 | 0.83 |  |
| 87 | Jhin | -0.57 | 0.13 | 0.70 |  |
| 88 | Rumble | -0.57 | 0.00 | 0.57 |  |
| 89 | Sona | -0.59 | 0.21 | 0.80 |  |
| 90 | Ekko | -0.59 | 0.00 | 0.59 |  |
| 91 | Jayce | -0.59 | 0.00 | 0.59 |  |
| 92 | Syndra | -0.60 | 0.11 | 0.71 |  |
| 93 | Kled | -0.61 | 0.68 | 1.29 |  |
| 94 | Soraka | -0.61 | 0.13 | 0.74 |  |
| 95 | Sion | -0.64 | 0.73 | 1.37 |  |
| 96 | Alistar | -0.64 | 0.57 | 1.21 |  |
| 97 | Ziggs | -0.65 | 0.13 | 0.78 |  |
| 98 | Yasuo | -0.67 | 0.66 | 1.33 | projectile block (Wind Wall) |
| 99 | Viktor | -0.67 | 0.12 | 0.79 |  |
| 100 | Bel'Veth | -0.67 | 0.00 | 0.67 |  |
| 101 | Karma | -0.68 | 0.08 | 0.76 |  |
| 102 | Renekton | -0.68 | 0.00 | 0.68 |  |
| 103 | Warwick | -0.70 | 0.72 | 1.42 |  |
| 104 | Heimerdinger | -0.70 | 0.16 | 0.86 |  |
| 105 | Ivern | -0.70 | 0.00 | 0.70 |  |
| 106 | Shen | -0.71 | 0.24 | 0.95 |  |
| 107 | Nilah | -0.71 | 0.22 | 0.93 |  |
| 108 | Azir | -0.71 | 0.13 | 0.84 |  |
| 109 | Fiddlesticks | -0.71 | 0.00 | 0.71 |  |
| 110 | Orianna | -0.74 | 0.10 | 0.84 |  |
| 111 | Irelia | -0.76 | 0.00 | 0.76 |  |
| 112 | Anivia | -0.77 | 0.18 | 0.95 |  |
| 113 | Camille | -0.79 | 0.72 | 1.51 |  |
| 114 | Aatrox | -0.79 | 0.00 | 0.79 |  |
| 115 | Hwei | -0.81 | 0.11 | 0.92 |  |
| 116 | Singed | -0.82 | 0.18 | 1.00 |  |
| 117 | Cassiopeia | -0.83 | 0.11 | 0.94 |  |
| 118 | Mordekaiser | -0.83 | 0.06 | 0.89 |  |
| 119 | Aphelios | -0.84 | 0.25 | 1.09 |  |
| 120 | Xin Zhao | -0.86 | 0.36 | 1.22 |  |
| 121 | Sylas | -0.90 | 0.00 | 0.90 |  |
| 122 | Lillia | -0.92 | 0.00 | 0.92 |  |
| 123 | Zyra | -0.94 | 0.15 | 1.09 |  |
| 124 | Nami | -0.94 | 0.11 | 1.05 |  |
| 125 | Thresh | -0.94 | 0.00 | 0.94 |  |
| 126 | Cho'Gath | -0.95 | 0.00 | 0.95 |  |
| 127 | Janna | -0.96 | 0.18 | 1.14 |  |
| 128 | Taric | -0.96 | 0.00 | 0.96 |  |
| 129 | Yorick | -0.97 | 0.00 | 0.97 |  |
| 130 | Renata Glasc | -0.98 | 0.19 | 1.17 |  |
| 131 | Seraphine | -0.98 | 0.11 | 1.09 |  |
| 132 | Diana | -0.98 | 0.00 | 0.98 |  |
| 133 | Lee Sin | -0.98 | 0.00 | 0.98 |  |
| 134 | Shyvana | -1.00 | 0.00 | 1.00 |  |
| 135 | Aurelion Sol | -1.03 | 0.11 | 1.14 |  |
| 136 | Trundle | -1.04 | 0.00 | 1.04 |  |
| 137 | Volibear | -1.04 | 0.00 | 1.04 |  |
| 138 | Neeko | -1.07 | 0.11 | 1.18 |  |
| 139 | Darius | -1.07 | 0.00 | 1.07 |  |
| 140 | Malphite | -1.09 | 0.16 | 1.25 |  |
| 141 | Gnar | -1.09 | 0.00 | 1.09 |  |
| 142 | Wukong | -1.11 | 0.00 | 1.11 |  |
| 143 | Ambessa | -1.17 | 0.00 | 1.17 |  |
| 144 | Nunu & Willump | -1.18 | 0.17 | 1.35 |  |
| 145 | Rakan | -1.25 | 0.00 | 1.25 |  |
| 146 | Riven | -1.25 | 0.00 | 1.25 |  |
| 147 | Rammus | -1.26 | 0.24 | 1.50 |  |
| 148 | Urgot | -1.28 | 0.00 | 1.28 |  |
| 149 | Pyke | -1.29 | 0.00 | 1.29 |  |
| 150 | Taliyah | -1.31 | 0.10 | 1.41 |  |
| 151 | Poppy | -1.32 | 0.00 | 1.32 |  |
| 152 | Skarner | -1.35 | 0.07 | 1.42 |  |
| 153 | Jarvan IV | -1.35 | 0.00 | 1.35 |  |
| 154 | Yone | -1.36 | 0.00 | 1.36 |  |
| 155 | Qiyana | -1.37 | 0.00 | 1.37 |  |
| 156 | Tahm Kench | -1.37 | 0.00 | 1.37 |  |
| 157 | Blitzcrank | -1.38 | 0.00 | 1.38 |  |
| 158 | Nautilus | -1.39 | 0.00 | 1.39 |  |
| 159 | Leona | -1.41 | 0.00 | 1.41 |  |
| 160 | Amumu | -1.44 | 0.00 | 1.44 |  |
| 161 | Vi | -1.44 | 0.00 | 1.44 |  |
| 162 | Zac | -1.45 | 0.00 | 1.45 |  |
| 163 | Gragas | -1.46 | 0.00 | 1.46 |  |
| 164 | Sett | -1.46 | 0.00 | 1.46 |  |
| 165 | Briar | -1.51 | 0.00 | 1.51 |  |
| 166 | Hecarim | -1.51 | 0.00 | 1.51 |  |
| 167 | Sejuani | -1.53 | 0.00 | 1.53 |  |
| 168 | Viego | -1.53 | 0.00 | 1.53 |  |
| 169 | Ornn | -1.57 | 0.00 | 1.57 |  |
| 170 | K'Sante | -1.59 | 0.00 | 1.59 |  |
| 171 | Rell | -1.60 | 0.00 | 1.60 |  |
| 172 | Galio | -1.61 | 0.00 | 1.61 |  |

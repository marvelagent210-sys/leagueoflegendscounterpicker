# Counters to Leona (patch 26.23)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Leona: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Leona wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Leona --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Nilah | +0.86 | +1.00 | +1.00 | +1.00 | +0.33 | +1.00 | +0.27 |
| 2 | Nasus | +0.85 | +1.00 | +1.00 | +1.00 | +0.08 | +1.00 | +0.85 |
| 3 | Vayne | +0.84 | +1.00 | +1.00 | +1.00 | +0.12 | +1.00 | +0.49 |
| 4 | Olaf | +0.84 | +1.00 | +1.00 | +1.00 | +0.03 | +1.00 | +0.75 |
| 5 | Poppy | +0.84 | +1.00 | +1.00 | +1.00 | +0.22 | – | +0.42 |
| 6 | Rakan | +0.83 | +1.00 | +1.00 | +1.00 | +0.05 | +1.00 | +0.45 |
| 7 | Udyr | +0.83 | +1.00 | +1.00 | +1.00 | +0.07 | +1.00 | +0.32 |
| 8 | Graves | +0.83 | +1.00 | +1.00 | +1.00 | +0.25 | +1.00 | −0.24 |
| 9 | Trundle | +0.82 | +1.00 | +1.00 | +1.00 | +0.03 | +1.00 | +0.38 |
| 10 | Aurora | +0.82 | +1.00 | +1.00 | +1.00 | +0.06 | +1.00 | +0.21 |
| 11 | Teemo | +0.82 | +1.00 | +1.00 | +1.00 | +0.12 | +1.00 | +0.01 |
| 12 | Morgana | +0.82 | +0.99 | +0.97 | +1.00 | +0.07 | +1.00 | +0.35 |
| 13 | Ashe | +0.82 | +1.00 | +1.00 | +1.00 | +0.06 | +1.00 | +0.16 |
| 14 | Heimerdinger | +0.81 | +1.00 | +1.00 | +1.00 | +0.12 | +1.00 | −0.07 |
| 15 | Riven | +0.81 | +1.00 | +1.00 | +1.00 | +0.23 | – | −0.03 |
| 16 | K'Sante | +0.81 | +1.00 | +1.00 | +1.00 | +0.14 | – | +0.23 |
| 17 | Twisted Fate | +0.81 | +1.00 | +1.00 | +1.00 | +0.09 | +1.00 | −0.01 |
| 18 | Shyvana | +0.81 | +1.00 | +1.00 | +1.00 | +0.10 | +1.00 | −0.07 |
| 19 | Nocturne | +0.81 | +1.00 | +1.00 | +1.00 | −0.01 | – | +0.63 |
| 20 | Viego | +0.81 | +1.00 | +1.00 | +1.00 | +0.13 | – | +0.20 |
| 21 | Darius | +0.81 | +1.00 | +1.00 | +1.00 | +0.17 | – | +0.06 |
| 22 | Orianna | +0.81 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | +0.06 |
| 23 | Illaoi | +0.81 | +1.00 | +1.00 | +1.00 | +0.09 | +1.00 | −0.10 |
| 24 | Aphelios | +0.81 | +1.00 | +1.00 | +1.00 | +0.07 | +1.00 | −0.05 |
| 25 | Smolder | +0.81 | +1.00 | +1.00 | +1.00 | +0.12 | +1.00 | −0.20 |
| 26 | Kalista | +0.81 | +1.00 | +1.00 | +1.00 | +0.09 | +1.00 | −0.09 |
| 27 | Kayle | +0.81 | +1.00 | +1.00 | +1.00 | +0.11 | +1.00 | −0.18 |
| 28 | Jax | +0.81 | +1.00 | +1.00 | +1.00 | +0.02 | +1.00 | +0.08 |
| 29 | Kog'Maw | +0.81 | +1.00 | +1.00 | +1.00 | +0.07 | +1.00 | −0.07 |
| 30 | Ivern | +0.80 | +1.00 | +1.00 | +1.00 | +0.06 | +1.00 | −0.07 |
| 31 | Gwen | +0.80 | +1.00 | +1.00 | +1.00 | +0.22 | – | −0.20 |
| 32 | Yasuo | +0.80 | +1.00 | +1.00 | +1.00 | +0.09 | – | +0.13 |
| 33 | Ezreal | +0.80 | +1.00 | +1.00 | +1.00 | +0.02 | +1.00 | −0.05 |
| 34 | Aatrox | +0.80 | +1.00 | +1.00 | +1.00 | +0.11 | – | +0.03 |
| 35 | Kled | +0.80 | +1.00 | +1.00 | +1.00 | +0.04 | – | +0.25 |
| 36 | Malphite | +0.80 | +1.00 | +1.00 | +1.00 | +0.07 | – | +0.15 |
| 37 | Warwick | +0.80 | +1.00 | +1.00 | +1.00 | +0.04 | – | +0.20 |
| 38 | Sivir | +0.80 | +1.00 | +1.00 | +1.00 | +0.03 | +1.00 | −0.17 |
| 39 | Renekton | +0.80 | +1.00 | +1.00 | +1.00 | +0.04 | – | +0.20 |
| 40 | Quinn | +0.79 | +1.00 | +1.00 | +1.00 | +0.06 | +1.00 | −0.28 |
| 41 | Volibear | +0.79 | +1.00 | +1.00 | +1.00 | +0.07 | – | +0.10 |
| 42 | Lee Sin | +0.79 | +1.00 | +1.00 | +1.00 | +0.07 | – | +0.10 |
| 43 | Fiora | +0.79 | +1.00 | +1.00 | +1.00 | +0.06 | – | +0.12 |
| 44 | Diana | +0.79 | +1.00 | +1.00 | +1.00 | +0.08 | – | +0.06 |
| 45 | Sion | +0.79 | +1.00 | +1.00 | +1.00 | +0.01 | – | +0.28 |
| 46 | Gangplank | +0.79 | +1.00 | +1.00 | +1.00 | +0.12 | – | −0.07 |
| 47 | Rek'Sai | +0.79 | +1.00 | +1.00 | +1.00 | +0.04 | – | +0.16 |
| 48 | Sett | +0.79 | +1.00 | +1.00 | +1.00 | +0.09 | – | −0.00 |
| 49 | Irelia | +0.79 | +1.00 | +1.00 | +1.00 | +0.06 | – | +0.02 |
| 50 | Mordekaiser | +0.79 | +1.00 | +1.00 | +1.00 | +0.03 | – | +0.07 |
| 51 | Yorick | +0.79 | +1.00 | +1.00 | +1.00 | +0.01 | – | +0.13 |
| 52 | Jayce | +0.79 | +1.00 | +0.94 | +1.00 | +0.16 | – | −0.02 |
| 53 | Gnar | +0.78 | +0.97 | +1.00 | +0.94 | +0.07 | +1.00 | −0.14 |
| 54 | Corki | +0.78 | +1.00 | +1.00 | +1.00 | +0.03 | +1.00 | −0.41 |
| 55 | Taric | +0.78 | +1.00 | +1.00 | +1.00 | +0.01 | – | +0.02 |
| 56 | Thresh | +0.78 | +1.00 | +0.98 | +1.00 | +0.09 | +0.59 | +0.30 |
| 57 | Maokai | +0.78 | +1.00 | +1.00 | +1.00 | +0.07 | – | −0.19 |
| 58 | Dr. Mundo | +0.78 | +1.00 | +1.00 | +1.00 | +0.00 | – | −0.01 |
| 59 | Garen | +0.78 | +1.00 | +1.00 | +1.00 | +0.09 | – | −0.28 |
| 60 | Zaahen | +0.78 | +1.00 | +1.00 | +1.00 | +0.03 | – | −0.15 |
| 61 | Tahm Kench | +0.78 | +0.99 | +0.99 | +1.00 | +0.11 | – | −0.26 |
| 62 | Zac | +0.77 | +1.00 | +1.00 | +1.00 | +0.02 | – | −0.19 |
| 63 | Braum | +0.77 | +1.00 | +1.00 | +1.00 | +0.00 | – | −0.12 |
| 64 | Cho'Gath | +0.77 | +1.00 | +1.00 | +1.00 | +0.02 | – | −0.25 |
| 65 | Xin Zhao | +0.77 | +1.00 | +1.00 | +1.00 | +0.01 | – | −0.26 |
| 66 | Wukong | +0.76 | +1.00 | +1.00 | +1.00 | −0.01 | – | −0.19 |
| 67 | Camille | +0.76 | +1.00 | +1.00 | +1.00 | +0.00 | – | −0.28 |
| 68 | Tryndamere | +0.76 | +1.00 | +1.00 | +1.00 | −0.05 | – | −0.22 |
| 69 | Bel'Veth | +0.75 | +1.00 | +1.00 | +1.00 | +0.01 | – | −0.49 |
| 70 | Karma | +0.67 | +0.69 | +1.00 | +1.00 | +0.05 | +0.40 | +0.09 |
| 71 | Lulu | +0.65 | +1.00 | +1.00 | +1.00 | +0.04 | −0.60 | −0.02 |
| 72 | Urgot | +0.63 | +1.00 | +1.00 | +1.00 | +0.20 | −1.00 | +0.06 |
| 73 | Kindred | +0.63 | +1.00 | +1.00 | +1.00 | +0.17 | −1.00 | +0.03 |
| 74 | Elise | +0.63 | +1.00 | +1.00 | +1.00 | +0.13 | −0.98 | +0.08 |
| 75 | Yone | +0.57 | +0.11 | +1.00 | +1.00 | +0.03 | – | +0.63 |
| 76 | Rengar | +0.55 | +0.16 | +0.98 | +0.70 | +0.39 | – | +0.17 |
| 77 | Xayah | +0.54 | +1.00 | +1.00 | −0.27 | +0.08 | +0.80 | +0.12 |
| 78 | Milio | +0.52 | +1.00 | +1.00 | −0.45 | +0.13 | +0.95 | −0.13 |
| 79 | Neeko | +0.49 | +1.00 | −0.33 | +1.00 | +0.09 | +1.00 | +0.19 |
| 80 | Ambessa | +0.43 | +1.00 | +1.00 | −0.89 | +0.23 | – | +0.62 |
| 81 | Senna | +0.36 | +0.84 | +0.84 | −0.23 | +0.08 | −0.18 | −0.06 |
| 82 | Jarvan IV | +0.36 | +1.00 | −0.66 | +1.00 | +0.16 | – | +0.27 |
| 83 | Pantheon | +0.35 | +1.00 | −0.63 | +1.00 | +0.19 | – | −0.19 |
| 84 | Master Yi | +0.31 | +1.00 | +0.49 | −1.00 | +0.07 | +1.00 | +0.59 |
| 85 | Alistar | +0.27 | +1.00 | −0.88 | +1.00 | +0.04 | – | +0.10 |
| 86 | Miss Fortune | +0.20 | +1.00 | +1.00 | −1.00 | +0.05 | −0.94 | −0.25 |
| 87 | Samira | +0.20 | +1.00 | −0.63 | +1.00 | +0.05 | −0.95 | −0.14 |
| 88 | Shen | +0.20 | +0.14 | +0.05 | +0.56 | +0.08 | – | +0.13 |
| 89 | Kennen | +0.13 | +1.00 | −0.13 | −0.94 | +0.09 | +0.74 | +0.22 |
| 90 | Kayn | +0.11 | −0.84 | +0.53 | +0.82 | +0.12 | – | −0.07 |
| 91 | Vel'Koz | +0.08 | +0.68 | +0.68 | −1.00 | +0.23 | −0.85 | −0.26 |
| 92 | Rammus | +0.07 | +1.00 | −0.00 | −1.00 | +0.04 | – | +0.18 |
| 93 | Ornn | +0.07 | +0.08 | +0.04 | +0.07 | +0.06 | – | +0.23 |
| 94 | Azir | +0.05 | +0.65 | −0.97 | +1.00 | +0.04 | −0.72 | −0.08 |
| 95 | Gragas | +0.04 | +0.04 | +0.04 | +0.02 | +0.14 | – | −0.04 |
| 96 | Singed | −0.01 | −0.06 | −0.08 | +0.10 | +0.01 | – | +0.16 |
| 97 | Bard | −0.03 | −0.01 | −0.00 | −0.09 | +0.05 | −0.05 | −0.14 |
| 98 | Ziggs | −0.04 | +0.85 | −0.01 | −1.00 | +0.18 | −0.78 | +0.02 |
| 99 | Anivia | −0.04 | −0.12 | −0.16 | +0.16 | −0.02 | −0.13 | +0.20 |
| 100 | Varus | −0.09 | +0.34 | +0.34 | −1.00 | +0.03 | −0.64 | −0.03 |
| 101 | Lucian | −0.14 | +0.23 | −0.70 | −0.61 | +0.09 | +1.00 | −0.12 |
| 102 | Jhin | −0.15 | −0.87 | −0.87 | +1.00 | −0.01 | +0.96 | −0.23 |
| 103 | Jinx | −0.15 | −0.57 | −0.57 | +0.68 | +0.02 | +0.06 | −0.21 |
| 104 | Hwei | −0.20 | −0.51 | −0.78 | +0.00 | +0.09 | +1.00 | +0.25 |
| 105 | Lillia | −0.22 | −0.56 | −0.56 | −0.37 | +0.07 | +1.00 | +0.41 |
| 106 | Veigar | −0.23 | −0.12 | −0.09 | −0.87 | +0.05 | −0.10 | +0.09 |
| 107 | Zeri | −0.23 | −0.58 | −0.31 | −0.62 | +0.06 | +1.00 | +0.20 |
| 108 | Draven | −0.23 | −0.28 | −0.56 | −0.53 | +0.04 | +0.84 | −0.16 |
| 109 | Lux | −0.26 | −0.06 | −0.06 | −0.98 | +0.07 | −0.48 | −0.00 |
| 110 | Soraka | −0.31 | −0.13 | −0.76 | −0.09 | +0.05 | −0.70 | −0.10 |
| 111 | Shaco | −0.35 | +0.47 | −1.00 | −1.00 | +0.10 | – | +0.03 |
| 112 | Briar | −0.36 | −1.00 | −1.00 | +1.00 | −0.07 | – | −0.30 |
| 113 | Zilean | −0.38 | −1.00 | −0.13 | −1.00 | +0.07 | +0.93 | −0.00 |
| 114 | Annie | −0.42 | −1.00 | −0.45 | −0.72 | +0.07 | +0.72 | +0.06 |
| 115 | Tristana | −0.43 | −0.77 | −0.77 | −0.48 | +0.24 | +0.19 | −0.07 |
| 116 | Zyra | −0.49 | −0.18 | −0.73 | −0.90 | +0.03 | −0.89 | +0.05 |
| 117 | Zoe | −0.50 | −0.64 | −0.46 | −0.85 | +0.05 | −0.64 | +0.06 |
| 118 | Ryze | −0.51 | +0.06 | −0.83 | −1.00 | +0.04 | −1.00 | −0.36 |
| 119 | Karthus | −0.54 | −1.00 | −0.60 | −0.20 | +0.03 | −0.93 | −0.13 |
| 120 | Akshan | −0.54 | −0.72 | −0.72 | −1.00 | +0.06 | +0.11 | +0.10 |
| 121 | Caitlyn | −0.59 | −0.85 | −0.56 | −0.81 | +0.05 | −0.80 | +0.01 |
| 122 | Mel | −0.59 | −1.00 | −0.72 | −0.81 | +0.12 | −0.26 | +0.11 |
| 123 | Rell | −0.60 | −1.00 | −1.00 | −1.00 | +0.08 | +1.00 | −0.20 |
| 124 | Akali | −0.60 | −0.99 | −0.41 | −1.00 | +0.03 | – | +0.08 |
| 125 | Kai'Sa | −0.60 | −0.91 | −0.91 | −0.95 | +0.05 | +0.37 | −0.07 |
| 126 | Viktor | −0.64 | −0.82 | −0.84 | −0.75 | +0.05 | −0.79 | −0.07 |
| 127 | Aurelion Sol | −0.65 | −1.00 | −1.00 | −1.00 | +0.43 | −0.26 | +0.25 |
| 128 | Nami | −0.66 | −0.77 | −0.77 | −0.90 | +0.03 | −0.98 | −0.15 |
| 129 | Vi | −0.68 | −1.00 | −0.66 | −1.00 | +0.03 | – | −0.06 |
| 130 | Sona | −0.70 | −1.00 | −0.61 | −1.00 | +0.03 | −1.00 | +0.01 |
| 131 | Yuumi | −0.70 | −0.86 | −0.92 | −0.84 | +0.04 | −0.84 | −0.18 |
| 132 | Swain | −0.71 | −0.90 | −0.78 | −1.00 | +0.05 | −0.90 | −0.06 |
| 133 | Syndra | −0.72 | −1.00 | −0.94 | −0.83 | +0.03 | −0.61 | −0.20 |
| 134 | Janna | −0.72 | −0.92 | −0.77 | −1.00 | +0.08 | −1.00 | −0.29 |
| 135 | Sylas | −0.73 | −1.00 | −1.00 | −1.00 | +0.23 | – | +0.19 |
| 136 | Amumu | −0.73 | −1.00 | −0.85 | −1.00 | −0.01 | – | +0.14 |
| 137 | Vex | −0.74 | −0.90 | −0.90 | −1.00 | +0.02 | −0.99 | +0.25 |
| 138 | Zed | −0.74 | −1.00 | −1.00 | −1.00 | +0.03 | – | +0.65 |
| 139 | Twitch | −0.74 | −0.93 | −0.84 | −1.00 | +0.12 | −0.99 | −0.31 |
| 140 | Kassadin | −0.75 | −1.00 | −1.00 | −1.00 | +0.07 | – | +0.27 |
| 141 | Brand | −0.76 | −0.94 | −0.94 | −0.93 | +0.02 | −0.96 | −0.17 |
| 142 | Nautilus | −0.76 | −1.00 | −1.00 | −1.00 | +0.08 | – | +0.01 |
| 143 | Fizz | −0.77 | −1.00 | −1.00 | −1.00 | +0.02 | – | +0.15 |
| 144 | Kha'Zix | −0.77 | −1.00 | −1.00 | −1.00 | −0.02 | – | +0.27 |
| 145 | Blitzcrank | −0.77 | −1.00 | −1.00 | −1.00 | +0.07 | – | −0.06 |
| 146 | Skarner | −0.77 | −1.00 | −1.00 | −1.00 | +0.00 | – | +0.11 |
| 147 | Ahri | −0.77 | −0.99 | −0.94 | −0.99 | +0.03 | −0.99 | +0.13 |
| 148 | Nunu & Willump | −0.77 | −1.00 | −1.00 | −1.00 | +0.07 | – | −0.10 |
| 149 | Hecarim | −0.77 | −1.00 | −1.00 | −1.00 | +0.02 | – | +0.01 |
| 150 | Evelynn | −0.78 | −1.00 | −1.00 | −1.00 | +0.18 | – | −0.49 |
| 151 | Naafiri | −0.78 | −1.00 | −1.00 | −1.00 | +0.02 | – | −0.05 |
| 152 | Sejuani | −0.78 | −1.00 | −1.00 | −1.00 | −0.00 | – | −0.01 |
| 153 | Cassiopeia | −0.78 | −1.00 | −0.98 | −1.00 | +0.06 | −1.00 | +0.13 |
| 154 | Seraphine | −0.78 | −0.97 | −0.97 | −1.00 | +0.03 | −1.00 | −0.03 |
| 155 | Taliyah | −0.78 | −1.00 | −1.00 | −1.00 | +0.10 | −1.00 | +0.04 |
| 156 | Galio | −0.78 | −1.00 | −1.00 | −1.00 | +0.06 | – | −0.28 |
| 157 | Lissandra | −0.79 | −1.00 | −1.00 | −1.00 | −0.02 | −1.00 | +0.32 |
| 158 | Rumble | −0.79 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.14 |
| 159 | LeBlanc | −0.79 | −1.00 | −0.96 | −1.00 | +0.02 | −1.00 | −0.08 |
| 160 | Locke | −0.79 | −1.00 | −1.00 | −1.00 | +0.01 | – | −0.30 |
| 161 | Malzahar | −0.80 | −1.00 | −0.96 | −1.00 | +0.01 | −0.99 | −0.20 |
| 162 | Katarina | −0.80 | −1.00 | −1.00 | −1.00 | −0.02 | – | −0.29 |
| 163 | Xerath | −0.80 | −1.00 | −0.99 | −1.00 | +0.03 | −1.00 | −0.13 |
| 164 | Qiyana | −0.80 | −1.00 | −1.00 | −1.00 | −0.06 | – | −0.22 |
| 165 | Ekko | −0.80 | −1.00 | −1.00 | −1.00 | −0.08 | – | −0.18 |
| 166 | Yunara | −0.80 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.14 |
| 167 | Talon | −0.81 | −1.00 | −1.00 | −1.00 | −0.06 | – | −0.41 |
| 168 | Nidalee | −0.81 | −1.00 | −1.00 | −1.00 | −0.02 | −1.00 | −0.18 |
| 169 | Vladimir | −0.81 | −1.00 | −1.00 | −1.00 | −0.06 | −1.00 | −0.08 |
| 170 | Fiddlesticks | −0.82 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | −0.30 |
| 171 | Pyke | −0.82 | −1.00 | −1.00 | −1.00 | −0.11 | – | −0.46 |
| 172 | Renata Glasc | −0.82 | −1.00 | −1.00 | −1.00 | +0.08 | −1.00 | −0.73 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Leona's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Leona's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Leona` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Sivir (net +1.67)

- **0.80** spell shield: Spell Shield's spell shield blocks Leona's Solar Flare. Spell shield for 1.5 s, long enough to use ahead of Solar Flare. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Leona R Solar Flare)
- **0.60** spell shield: Spell Shield's spell shield blocks Leona's Zenith Blade. Spell shield for 1.5 s, long enough to use ahead of Zenith Blade. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Leona E Zenith Blade)
- **0.47** range: Sivir's basic attacks reach 375 units farther than Leona's (500 vs 125 attack range). Leona closes the gap with Zenith Blade. (Sivir basic attacks → Leona basic attacks)

#### 2. Udyr (net +1.56)

- **1.00** cc immunity: Blazing Stampede makes Udyr immune to Leona's Zenith Blade (root). Immune for 1.5 s, long enough to use ahead of Zenith Blade. (Udyr E Blazing Stampede → Leona E Zenith Blade)
- **0.80** cc immunity: Blazing Stampede makes Udyr immune to Leona's Solar Flare (slow, stun). Immune for 1.5 s, long enough to use ahead of Solar Flare. (Udyr E Blazing Stampede → Leona R Solar Flare)
- **0.63** cc immunity: Blazing Stampede makes Udyr immune to Leona's Shield of Daybreak (stun). Immune for 1.5 s, long enough to use ahead of Shield of Daybreak. (Udyr E Blazing Stampede → Leona Q Shield of Daybreak)

#### 3. Morgana (net +1.41)

- **0.80** cc immunity: Black Shield makes Morgana immune to Leona's Solar Flare (slow, stun). Immune for 5 s, long enough to use ahead of Solar Flare. (Morgana E Black Shield → Leona R Solar Flare)
- **0.63** cc immunity: Black Shield makes Morgana immune to Leona's Zenith Blade (root). Immune for 5 s, long enough to use ahead of Zenith Blade. (Morgana E Black Shield → Leona E Zenith Blade)
- **0.41** cc immunity: Black Shield makes Morgana immune to Leona's Shield of Daybreak (stun). Immune for 5 s, long enough to use ahead of Shield of Daybreak. (Morgana E Black Shield → Leona Q Shield of Daybreak)

#### 4. Fiora (net +1.36)

- **0.90** parry: Riposte parries Leona's Solar Flare and stuns back. Parry for 0.75 s; Solar Flare takes 0.25 s to land, enough to react. Negating Solar Flare's immobilizing effect turns Riposte's slow into a stun (2 s). (Fiora W Riposte → Leona R Solar Flare)
- **0.73** parry: Riposte parries Leona's Zenith Blade and stuns back. Parry for 0.75 s; Zenith Blade takes 0.7 s to land, enough to react. Negating Zenith Blade's immobilizing effect turns Riposte's slow into a stun (2 s). (Fiora W Riposte → Leona E Zenith Blade)
- **0.35** parry: Riposte parries Leona's Shield of Daybreak and stuns back. Parry for 0.75 s; Shield of Daybreak lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. Negating Shield of Daybreak's immobilizing effect turns Riposte's slow into a stun (2 s). (Fiora W Riposte → Leona Q Shield of Daybreak)

#### 5. Bard (net +1.34)

- **0.68** untargetable: Tempered Fate makes Bard untargetable, dodging Leona's Solar Flare. Untargetable for 2.5 s, long enough to use ahead of Solar Flare. (Bard R Tempered Fate → Leona R Solar Flare)
- **0.45** untargetable: Tempered Fate makes Bard untargetable, dodging Leona's Zenith Blade. Untargetable for 2.5 s, long enough to use ahead of Zenith Blade. (Bard R Tempered Fate → Leona E Zenith Blade)
- **0.36** range: Bard's basic attacks reach 375 units farther than Leona's (500 vs 125 attack range). Leona closes the gap with Zenith Blade. (Bard basic attacks → Leona basic attacks)

#### 6. Fizz (net +1.33)

- **0.85** untargetable: Playful makes Fizz untargetable, dodging Leona's Zenith Blade. Untargetable for 0.75 s; Zenith Blade takes 0.7 s to land, enough to react. (Fizz E Playful → Leona E Zenith Blade)
- **0.80** untargetable: Playful makes Fizz untargetable, dodging Leona's Solar Flare. Untargetable for 0.75 s; Solar Flare takes 0.25 s to land, enough to react. (Fizz E Playful → Leona R Solar Flare)
- **0.33** untargetable: Playful makes Fizz untargetable, dodging Leona's Shield of Daybreak. Untargetable for 0.75 s; Shield of Daybreak lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. (Fizz E Playful → Leona Q Shield of Daybreak)

#### 7. Xayah (net +1.29)

- **0.61** untargetable: Featherstorm makes Xayah untargetable, dodging Leona's Solar Flare. Untargetable for 1.5 s, long enough to use ahead of Solar Flare. (Xayah R Featherstorm → Leona R Solar Flare)
- **0.44** untargetable: Featherstorm makes Xayah untargetable, dodging Leona's Zenith Blade. Untargetable for 1.5 s, long enough to use ahead of Zenith Blade. (Xayah R Featherstorm → Leona E Zenith Blade)
- **0.38** range: Xayah's basic attacks reach 400 units farther than Leona's (525 vs 125 attack range). Leona closes the gap with Zenith Blade. (Xayah basic attacks → Leona basic attacks)

#### 8. Nocturne (net +1.26)

- **0.80** spell shield: Shroud of Darkness's spell shield blocks Leona's Solar Flare. Spell shield for 1.5 s, long enough to use ahead of Solar Flare. A spell shield blocks only the first enemy ability that reaches it. (Nocturne W Shroud of Darkness → Leona R Solar Flare)
- **0.70** spell shield: Shroud of Darkness's spell shield blocks Leona's Zenith Blade. Spell shield for 1.5 s, long enough to use ahead of Zenith Blade. A spell shield blocks only the first enemy ability that reaches it. (Nocturne W Shroud of Darkness → Leona E Zenith Blade)
- **0.45** spell shield: Shroud of Darkness's spell shield blocks Leona's Shield of Daybreak. Spell shield for 1.5 s, long enough to use ahead of Shield of Daybreak. A spell shield blocks only the first enemy ability that reaches it. (Nocturne W Shroud of Darkness → Leona Q Shield of Daybreak)

#### 9. Maokai (net +1.25)

- **0.80** untargetable: Twisted Advance makes Maokai untargetable, dodging Leona's Solar Flare. Untargetable for 1.4 s; Solar Flare takes 0.25 s to land, enough to react. (Maokai W Twisted Advance → Leona R Solar Flare)
- **0.76** untargetable: Twisted Advance makes Maokai untargetable, dodging Leona's Zenith Blade. Untargetable for 1.4 s; Zenith Blade takes 0.7 s to land, enough to react. (Maokai W Twisted Advance → Leona E Zenith Blade)
- **0.29** untargetable: Twisted Advance makes Maokai untargetable, dodging Leona's Shield of Daybreak. Untargetable for 1.4 s; Shield of Daybreak lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. (Maokai W Twisted Advance → Leona Q Shield of Daybreak)

#### 10. Vladimir (net +1.24)

- **0.80** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Leona's Solar Flare. Untargetable for 2 s, long enough to use ahead of Solar Flare. (Vladimir W Sanguine Pool → Leona R Solar Flare)
- **0.63** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Leona's Zenith Blade. Untargetable for 2 s, long enough to use ahead of Zenith Blade. (Vladimir W Sanguine Pool → Leona E Zenith Blade)
- **0.41** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Leona's Shield of Daybreak. Untargetable for 2 s, long enough to use ahead of Shield of Daybreak. (Vladimir W Sanguine Pool → Leona Q Shield of Daybreak)
- Watch out: Shield of Daybreak's stun interrupts Vladimir's Tides of Blood (charge-up).

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Sivir | +1.67 | 1.67 | 0.00 |  |
| 2 | Udyr | +1.56 | 1.56 | 0.00 |  |
| 3 | Morgana | +1.41 | 1.41 | 0.00 |  |
| 4 | Fiora | +1.36 | 1.36 | 0.00 |  |
| 5 | Bard | +1.34 | 1.34 | 0.00 |  |
| 6 | Fizz | +1.33 | 1.33 | 0.00 |  |
| 7 | Xayah | +1.29 | 1.29 | 0.00 |  |
| 8 | Nocturne | +1.26 | 1.26 | 0.00 |  |
| 9 | Maokai | +1.25 | 1.25 | 0.00 |  |
| 10 | Vladimir | +1.24 | 1.40 | 0.16 |  |
| 11 | Lissandra | +1.23 | 1.23 | 0.00 |  |
| 12 | Aurora | +1.17 | 1.17 | 0.00 |  |
| 13 | Gwen | +1.16 | 1.16 | 0.00 |  |
| 14 | Milio | +1.10 | 1.10 | 0.00 |  |
| 15 | Rengar | +1.04 | 1.04 | 0.00 |  |
| 16 | Yuumi | +1.02 | 1.83 | 0.81 |  |
| 17 | Master Yi | +1.00 | 1.34 | 0.34 |  |
| 18 | Kalista | +1.00 | 1.00 | 0.00 |  |
| 19 | Gangplank | +0.99 | 0.99 | 0.00 |  |
| 20 | Olaf | +0.98 | 0.98 | 0.00 |  |
| 21 | Rek'Sai | +0.98 | 0.98 | 0.00 |  |
| 22 | Kled | +0.97 | 0.97 | 0.00 |  |
| 23 | Evelynn | +0.95 | 0.95 | 0.00 |  |
| 24 | Shaco | +0.95 | 0.95 | 0.00 |  |
| 25 | Zaahen | +0.95 | 0.95 | 0.00 |  |
| 26 | Camille | +0.91 | 0.91 | 0.00 |  |
| 27 | Zed | +0.88 | 0.88 | 0.00 |  |
| 28 | Samira | +0.86 | 0.86 | 0.00 | projectile block (Blade Whirl) |
| 29 | Sion | +0.85 | 1.11 | 0.26 |  |
| 30 | Braum | +0.85 | 0.85 | 0.00 | projectile block (Unbreakable) |
| 31 | Kayle | +0.85 | 0.85 | 0.00 |  |
| 32 | Mel | +0.82 | 0.82 | 0.00 | projectile block (Rebuttal) |
| 33 | Alistar | +0.78 | 0.78 | 0.00 |  |
| 34 | Teemo | +0.72 | 0.72 | 0.00 |  |
| 35 | Cassiopeia | +0.70 | 0.70 | 0.00 | grounding (Miasma) |
| 36 | Jinx | +0.67 | 0.67 | 0.00 |  |
| 37 | Viktor | +0.66 | 0.66 | 0.00 |  |
| 38 | Lulu | +0.63 | 0.63 | 0.00 |  |
| 39 | Hwei | +0.61 | 0.61 | 0.00 |  |
| 40 | Yasuo | +0.61 | 0.61 | 0.00 | projectile block (Wind Wall) |
| 41 | Vex | +0.58 | 0.58 | 0.00 |  |
| 42 | Ahri | +0.57 | 0.57 | 0.00 |  |
| 43 | Garen | +0.57 | 0.57 | 0.00 |  |
| 44 | Veigar | +0.57 | 0.57 | 0.00 |  |
| 45 | Singed | +0.49 | 0.49 | 0.00 | grounding (Mega Adhesive) |
| 46 | Kindred | +0.47 | 0.47 | 0.00 |  |
| 47 | Aphelios | +0.46 | 0.46 | 0.00 |  |
| 48 | Xin Zhao | +0.45 | 0.45 | 0.00 |  |
| 49 | Zeri | +0.44 | 0.44 | 0.00 |  |
| 50 | Twitch | +0.43 | 0.43 | 0.00 |  |
| 51 | Vayne | +0.43 | 0.43 | 0.00 |  |
| 52 | Malzahar | +0.42 | 1.22 | 0.80 |  |
| 53 | Sona | +0.41 | 0.41 | 0.00 |  |
| 54 | Nilah | +0.40 | 0.40 | 0.00 |  |
| 55 | Kai'Sa | +0.38 | 0.38 | 0.00 |  |
| 56 | Renata Glasc | +0.38 | 0.38 | 0.00 |  |
| 57 | Ashe | +0.36 | 0.36 | 0.00 |  |
| 58 | Draven | +0.36 | 0.36 | 0.00 |  |
| 59 | Tristana | +0.36 | 0.36 | 0.00 |  |
| 60 | Yunara | +0.36 | 0.36 | 0.00 |  |
| 61 | Gnar | +0.33 | 0.33 | 0.00 |  |
| 62 | Corki | +0.32 | 0.32 | 0.00 |  |
| 63 | Elise | +0.32 | 0.32 | 0.00 |  |
| 64 | Ezreal | +0.32 | 0.32 | 0.00 |  |
| 65 | Senna | +0.32 | 0.32 | 0.00 |  |
| 66 | Smolder | +0.32 | 0.32 | 0.00 |  |
| 67 | Zilean | +0.32 | 0.32 | 0.00 |  |
| 68 | Zoe | +0.32 | 0.32 | 0.00 |  |
| 69 | Jax | +0.31 | 0.31 | 0.00 |  |
| 70 | Jayce | +0.30 | 0.30 | 0.00 |  |
| 71 | Nidalee | +0.30 | 0.30 | 0.00 |  |
| 72 | Kennen | +0.29 | 0.29 | 0.00 |  |
| 73 | Lux | +0.29 | 0.29 | 0.00 |  |
| 74 | Nasus | +0.29 | 0.29 | 0.00 |  |
| 75 | Seraphine | +0.29 | 0.29 | 0.00 |  |
| 76 | Heimerdinger | +0.28 | 0.28 | 0.00 |  |
| 77 | Azir | +0.27 | 0.27 | 0.00 |  |
| 78 | Kog'Maw | +0.27 | 0.27 | 0.00 |  |
| 79 | Orianna | +0.27 | 0.27 | 0.00 |  |
| 80 | Soraka | +0.27 | 0.27 | 0.00 |  |
| 81 | Ziggs | +0.27 | 0.27 | 0.00 |  |
| 82 | Anivia | +0.24 | 0.24 | 0.00 |  |
| 83 | Graves | +0.24 | 0.24 | 0.00 |  |
| 84 | Zyra | +0.24 | 0.24 | 0.00 |  |
| 85 | Poppy | +0.23 | 0.63 | 0.40 | dash stop (Steadfast Presence) |
| 86 | Amumu | +0.22 | 0.22 | 0.00 |  |
| 87 | Annie | +0.22 | 0.22 | 0.00 |  |
| 88 | Brand | +0.22 | 0.22 | 0.00 |  |
| 89 | Karma | +0.22 | 0.22 | 0.00 |  |
| 90 | LeBlanc | +0.22 | 0.22 | 0.00 |  |
| 91 | Nami | +0.22 | 0.22 | 0.00 |  |
| 92 | Neeko | +0.22 | 0.22 | 0.00 |  |
| 93 | Syndra | +0.22 | 0.22 | 0.00 |  |
| 94 | Yone | +0.22 | 0.22 | 0.00 |  |
| 95 | Swain | +0.21 | 0.21 | 0.00 |  |
| 96 | Malphite | +0.19 | 0.19 | 0.00 |  |
| 97 | Thresh | +0.19 | 0.19 | 0.00 |  |
| 98 | Urgot | +0.15 | 0.15 | 0.00 |  |
| 99 | Rakan | +0.13 | 0.13 | 0.00 |  |
| 100 | Lillia | +0.11 | 0.11 | 0.00 |  |
| 101 | Varus | +0.10 | 0.27 | 0.17 |  |
| 102 | Skarner | +0.10 | 0.10 | 0.00 |  |
| 103 | Mordekaiser | +0.07 | 0.07 | 0.00 |  |
| 104 | Aurelion Sol | +0.06 | 0.22 | 0.16 |  |
| 105 | Kayn | +0.05 | 0.95 | 0.90 |  |
| 106 | Irelia | +0.05 | 0.05 | 0.00 |  |
| 107 | Aatrox | 0.00 | 0.00 | 0.00 |  |
| 108 | Akali | 0.00 | 0.00 | 0.00 |  |
| 109 | Ambessa | 0.00 | 0.00 | 0.00 |  |
| 110 | Bel'Veth | 0.00 | 0.00 | 0.00 |  |
| 111 | Blitzcrank | 0.00 | 0.00 | 0.00 |  |
| 112 | Briar | 0.00 | 0.00 | 0.00 |  |
| 113 | Cho'Gath | 0.00 | 0.00 | 0.00 |  |
| 114 | Darius | 0.00 | 0.00 | 0.00 |  |
| 115 | Diana | 0.00 | 0.00 | 0.00 |  |
| 116 | Dr. Mundo | 0.00 | 0.00 | 0.00 |  |
| 117 | Ekko | 0.00 | 0.00 | 0.00 |  |
| 118 | Hecarim | 0.00 | 0.00 | 0.00 |  |
| 119 | Illaoi | 0.00 | 0.00 | 0.00 |  |
| 120 | Jarvan IV | 0.00 | 0.00 | 0.00 |  |
| 121 | Kassadin | 0.00 | 0.00 | 0.00 |  |
| 122 | Kha'Zix | 0.00 | 0.00 | 0.00 |  |
| 123 | K'Sante | 0.00 | 0.00 | 0.00 |  |
| 124 | Lee Sin | 0.00 | 0.00 | 0.00 |  |
| 125 | Locke | 0.00 | 0.00 | 0.00 |  |
| 126 | Wukong | 0.00 | 0.00 | 0.00 |  |
| 127 | Nautilus | 0.00 | 0.00 | 0.00 |  |
| 128 | Ornn | 0.00 | 0.00 | 0.00 |  |
| 129 | Qiyana | 0.00 | 0.00 | 0.00 |  |
| 130 | Rell | 0.00 | 0.00 | 0.00 |  |
| 131 | Renekton | 0.00 | 0.00 | 0.00 |  |
| 132 | Riven | 0.00 | 0.00 | 0.00 |  |
| 133 | Rumble | 0.00 | 0.00 | 0.00 |  |
| 134 | Sejuani | 0.00 | 0.00 | 0.00 |  |
| 135 | Sett | 0.00 | 0.00 | 0.00 |  |
| 136 | Shyvana | 0.00 | 0.00 | 0.00 |  |
| 137 | Sylas | 0.00 | 0.00 | 0.00 |  |
| 138 | Talon | 0.00 | 0.00 | 0.00 |  |
| 139 | Taric | 0.00 | 0.00 | 0.00 |  |
| 140 | Trundle | 0.00 | 0.00 | 0.00 |  |
| 141 | Tryndamere | 0.00 | 0.00 | 0.00 |  |
| 142 | Volibear | 0.00 | 0.00 | 0.00 |  |
| 143 | Yorick | 0.00 | 0.00 | 0.00 |  |
| 144 | Quinn | -0.01 | 0.38 | 0.39 |  |
| 145 | Ivern | -0.04 | 0.19 | 0.23 |  |
| 146 | Caitlyn | -0.20 | 0.36 | 0.56 |  |
| 147 | Lucian | -0.20 | 0.36 | 0.56 |  |
| 148 | Akshan | -0.22 | 0.34 | 0.56 |  |
| 149 | Rammus | -0.22 | 0.29 | 0.51 |  |
| 150 | Miss Fortune | -0.24 | 0.32 | 0.56 |  |
| 151 | Warwick | -0.25 | 1.04 | 1.29 |  |
| 152 | Pyke | -0.26 | 0.00 | 0.26 |  |
| 153 | Twisted Fate | -0.27 | 0.43 | 0.70 |  |
| 154 | Viego | -0.28 | 0.09 | 0.37 |  |
| 155 | Jhin | -0.29 | 0.27 | 0.56 |  |
| 156 | Vel'Koz | -0.29 | 0.27 | 0.56 |  |
| 157 | Zac | -0.32 | 0.43 | 0.75 | dash stop (Stretching Strikes) |
| 158 | Gragas | -0.33 | 0.00 | 0.33 |  |
| 159 | Xerath | -0.37 | 0.27 | 0.64 |  |
| 160 | Karthus | -0.37 | 0.19 | 0.56 |  |
| 161 | Pantheon | -0.38 | 0.60 | 0.98 |  |
| 162 | Janna | -0.44 | 0.36 | 0.80 |  |
| 163 | Ryze | -0.46 | 0.24 | 0.70 |  |
| 164 | Katarina | -0.51 | 0.00 | 0.51 |  |
| 165 | Shen | -0.61 | 0.29 | 0.90 |  |
| 166 | Nunu & Willump | -0.62 | 0.25 | 0.87 |  |
| 167 | Fiddlesticks | -0.67 | 0.20 | 0.87 |  |
| 168 | Taliyah | -0.69 | 0.27 | 0.96 |  |
| 169 | Vi | -0.73 | 0.00 | 0.73 |  |
| 170 | Tahm Kench | -0.79 | 0.00 | 0.79 |  |
| 171 | Naafiri | -0.90 | 0.00 | 0.90 |  |
| 172 | Galio | -1.13 | 0.00 | 1.13 |  |

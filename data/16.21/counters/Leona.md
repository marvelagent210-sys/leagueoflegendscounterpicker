# Counters to Leona (patch 26.21)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Leona: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Leona wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Leona --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Rengar | +0.86 | +1.00 | +1.00 | +1.00 | +0.43 | – | +0.26 |
| 2 | Olaf | +0.86 | +1.00 | +1.00 | +1.00 | +0.10 | +1.00 | +0.80 |
| 3 | Gwen | +0.85 | +1.00 | +1.00 | +1.00 | +0.29 | – | +0.39 |
| 4 | Vayne | +0.84 | +1.00 | +1.00 | +1.00 | +0.12 | +1.00 | +0.52 |
| 5 | Ambessa | +0.84 | +1.00 | +1.00 | +1.00 | +0.24 | – | +0.44 |
| 6 | Udyr | +0.84 | +1.00 | +1.00 | +1.00 | +0.10 | +1.00 | +0.52 |
| 7 | Poppy | +0.84 | +1.00 | +1.00 | +1.00 | +0.22 | – | +0.44 |
| 8 | Nasus | +0.84 | +1.00 | +1.00 | +1.00 | +0.05 | +1.00 | +0.62 |
| 9 | Trundle | +0.84 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | +0.60 |
| 10 | Morgana | +0.83 | +1.00 | +1.00 | +1.00 | +0.08 | +1.00 | +0.37 |
| 11 | Teemo | +0.83 | +1.00 | +1.00 | +1.00 | +0.17 | +1.00 | +0.03 |
| 12 | Jayce | +0.82 | +1.00 | +1.00 | +1.00 | +0.18 | – | +0.27 |
| 13 | Ashe | +0.82 | +1.00 | +1.00 | +1.00 | +0.08 | +1.00 | +0.21 |
| 14 | Aphelios | +0.82 | +1.00 | +1.00 | +1.00 | +0.09 | +1.00 | +0.08 |
| 15 | Yasuo | +0.81 | +1.00 | +1.00 | +1.00 | +0.12 | – | +0.32 |
| 16 | Shyvana | +0.81 | +1.00 | +1.00 | +1.00 | +0.11 | +1.00 | −0.03 |
| 17 | Illaoi | +0.81 | +1.00 | +1.00 | +1.00 | +0.10 | +1.00 | +0.00 |
| 18 | Twisted Fate | +0.81 | +1.00 | +1.00 | +1.00 | +0.10 | +1.00 | −0.03 |
| 19 | K'Sante | +0.81 | +1.00 | +1.00 | +1.00 | +0.13 | – | +0.22 |
| 20 | Heimerdinger | +0.81 | +1.00 | +0.99 | +1.00 | +0.10 | +1.00 | −0.06 |
| 21 | Jax | +0.81 | +1.00 | +1.00 | +1.00 | +0.03 | +1.00 | +0.12 |
| 22 | Darius | +0.81 | +1.00 | +1.00 | +1.00 | +0.16 | – | +0.08 |
| 23 | Ivern | +0.81 | +1.00 | +1.00 | +1.00 | +0.06 | +1.00 | −0.01 |
| 24 | Kayle | +0.81 | +1.00 | +1.00 | +1.00 | +0.10 | +1.00 | −0.18 |
| 25 | Kalista | +0.81 | +1.00 | +1.00 | +1.00 | +0.11 | +1.00 | −0.20 |
| 26 | Nocturne | +0.80 | +1.00 | +1.00 | +1.00 | −0.03 | – | +0.55 |
| 27 | Renekton | +0.80 | +1.00 | +1.00 | +1.00 | +0.04 | – | +0.33 |
| 28 | Riven | +0.80 | +1.00 | +1.00 | +1.00 | +0.16 | – | −0.06 |
| 29 | Warwick | +0.80 | +1.00 | +1.00 | +1.00 | +0.06 | – | +0.26 |
| 30 | Bard | +0.80 | +0.99 | +1.00 | +1.00 | +0.07 | +1.00 | −0.17 |
| 31 | Ezreal | +0.80 | +1.00 | +1.00 | +1.00 | +0.03 | +1.00 | −0.11 |
| 32 | Samira | +0.80 | +1.00 | +1.00 | +1.00 | +0.05 | +1.00 | −0.22 |
| 33 | Malphite | +0.80 | +1.00 | +1.00 | +1.00 | +0.07 | – | +0.13 |
| 34 | Aatrox | +0.80 | +1.00 | +1.00 | +1.00 | +0.09 | – | +0.06 |
| 35 | Diana | +0.79 | +1.00 | +1.00 | +1.00 | +0.08 | – | +0.06 |
| 36 | Sett | +0.79 | +1.00 | +1.00 | +1.00 | +0.10 | – | −0.00 |
| 37 | Malzahar | +0.79 | +1.00 | +1.00 | +1.00 | +0.02 | +1.00 | −0.20 |
| 38 | Gangplank | +0.79 | +1.00 | +1.00 | +1.00 | +0.12 | – | −0.08 |
| 39 | Zaahen | +0.79 | +1.00 | +1.00 | +1.00 | +0.12 | – | −0.11 |
| 40 | Pantheon | +0.79 | +1.00 | +1.00 | +1.00 | +0.17 | – | −0.27 |
| 41 | Kled | +0.79 | +1.00 | +1.00 | +1.00 | +0.03 | – | +0.14 |
| 42 | Quinn | +0.79 | +1.00 | +1.00 | +1.00 | +0.05 | +1.00 | −0.35 |
| 43 | Tahm Kench | +0.79 | +1.00 | +1.00 | +1.00 | +0.15 | – | −0.25 |
| 44 | Irelia | +0.79 | +1.00 | +1.00 | +1.00 | +0.07 | – | −0.01 |
| 45 | Rammus | +0.79 | +1.00 | +1.00 | +1.00 | +0.03 | – | +0.12 |
| 46 | Fiora | +0.79 | +1.00 | +1.00 | +1.00 | +0.07 | – | −0.01 |
| 47 | Sivir | +0.79 | +1.00 | +1.00 | +1.00 | +0.05 | +1.00 | −0.37 |
| 48 | Ornn | +0.79 | +1.00 | +0.94 | +1.00 | +0.06 | – | +0.27 |
| 49 | Rek'Sai | +0.79 | +1.00 | +1.00 | +1.00 | +0.04 | – | +0.04 |
| 50 | Volibear | +0.79 | +1.00 | +1.00 | +1.00 | +0.06 | – | −0.03 |
| 51 | Mordekaiser | +0.79 | +1.00 | +1.00 | +1.00 | +0.03 | – | +0.07 |
| 52 | Yorick | +0.78 | +1.00 | +1.00 | +1.00 | +0.00 | – | +0.12 |
| 53 | Lee Sin | +0.78 | +1.00 | +1.00 | +1.00 | +0.07 | – | −0.11 |
| 54 | Cho'Gath | +0.78 | +1.00 | +1.00 | +1.00 | +0.08 | – | −0.14 |
| 55 | Viego | +0.78 | +1.00 | +1.00 | +1.00 | +0.13 | – | −0.31 |
| 56 | Maokai | +0.78 | +1.00 | +1.00 | +1.00 | +0.08 | – | −0.16 |
| 57 | Wukong | +0.78 | +1.00 | +1.00 | +1.00 | +0.08 | – | −0.16 |
| 58 | Taric | +0.78 | +1.00 | +1.00 | +1.00 | +0.01 | – | +0.04 |
| 59 | Corki | +0.78 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | −0.47 |
| 60 | Tryndamere | +0.78 | +1.00 | +1.00 | +1.00 | −0.04 | – | +0.18 |
| 61 | Garen | +0.78 | +1.00 | +1.00 | +1.00 | +0.10 | – | −0.26 |
| 62 | Dr. Mundo | +0.78 | +1.00 | +1.00 | +1.00 | +0.00 | – | −0.02 |
| 63 | Zac | +0.77 | +1.00 | +1.00 | +1.00 | +0.03 | – | −0.16 |
| 64 | Braum | +0.77 | +1.00 | +1.00 | +1.00 | +0.00 | – | −0.07 |
| 65 | Xin Zhao | +0.77 | +1.00 | +1.00 | +1.00 | +0.01 | – | −0.19 |
| 66 | Milio | +0.77 | +0.95 | +0.96 | +0.97 | +0.09 | +0.95 | −0.23 |
| 67 | Camille | +0.77 | +1.00 | +1.00 | +1.00 | +0.03 | – | −0.27 |
| 68 | Bel'Veth | +0.76 | +1.00 | +1.00 | +1.00 | +0.02 | – | −0.45 |
| 69 | Gnar | +0.75 | +0.79 | +1.00 | +1.00 | +0.06 | +1.00 | −0.09 |
| 70 | Graves | +0.71 | +1.00 | +1.00 | +1.00 | +0.30 | −0.18 | −0.25 |
| 71 | Kog'Maw | +0.71 | +1.00 | +1.00 | +1.00 | +0.07 | +0.02 | −0.11 |
| 72 | Neeko | +0.69 | +1.00 | +1.00 | +1.00 | +0.05 | −0.21 | +0.15 |
| 73 | Lulu | +0.65 | +1.00 | +1.00 | +1.00 | +0.05 | −0.48 | −0.12 |
| 74 | Urgot | +0.64 | +1.00 | +1.00 | +1.00 | +0.22 | −1.00 | +0.08 |
| 75 | Elise | +0.63 | +1.00 | +1.00 | +1.00 | +0.14 | −0.97 | +0.09 |
| 76 | Sion | +0.62 | +0.41 | +0.94 | +1.00 | −0.00 | – | +0.28 |
| 77 | Rakan | +0.60 | +1.00 | +0.05 | +1.00 | +0.06 | +1.00 | +0.48 |
| 78 | Karma | +0.58 | +1.00 | +1.00 | +0.01 | +0.05 | +0.69 | +0.11 |
| 79 | Master Yi | +0.54 | +1.00 | +1.00 | −0.50 | +0.08 | +1.00 | +0.60 |
| 80 | Shen | +0.54 | +1.00 | +0.05 | +1.00 | +0.09 | – | +0.16 |
| 81 | Zilean | +0.52 | +1.00 | +1.00 | −0.51 | +0.08 | +1.00 | +0.17 |
| 82 | Sejuani | +0.51 | +0.86 | +1.00 | +0.00 | −0.02 | – | +0.00 |
| 83 | Zeri | +0.51 | +1.00 | −0.30 | +1.00 | +0.06 | +1.00 | +0.47 |
| 84 | Aurora | +0.47 | +1.00 | +1.00 | −0.69 | +0.05 | +0.93 | +0.15 |
| 85 | Orianna | +0.47 | +1.00 | −0.38 | +1.00 | +0.07 | +1.00 | +0.10 |
| 86 | Jinx | +0.46 | +0.67 | +0.67 | +0.87 | +0.04 | −0.45 | −0.14 |
| 87 | Xayah | +0.45 | +1.00 | +1.00 | −0.28 | +0.10 | −0.15 | +0.07 |
| 88 | Nilah | +0.44 | +1.00 | −0.66 | +1.00 | +0.33 | +1.00 | +0.12 |
| 89 | Varus | +0.43 | +0.34 | +0.34 | +1.00 | +0.03 | +0.44 | +0.16 |
| 90 | Lucian | +0.43 | +1.00 | −0.55 | +1.00 | +0.10 | +1.00 | −0.02 |
| 91 | Rell | +0.42 | +1.00 | −0.56 | +1.00 | +0.08 | +1.00 | −0.06 |
| 92 | Yone | +0.42 | +0.11 | +0.44 | +1.00 | +0.07 | – | +0.51 |
| 93 | Akali | +0.38 | +0.27 | +0.28 | +1.00 | +0.04 | – | +0.09 |
| 94 | Jarvan IV | +0.36 | +1.00 | −0.66 | +1.00 | +0.17 | – | +0.31 |
| 95 | Hwei | +0.31 | −0.42 | +1.00 | +0.27 | +0.05 | +0.92 | +0.22 |
| 96 | Alistar | +0.29 | +1.00 | −0.85 | +1.00 | +0.09 | – | +0.12 |
| 97 | Draven | +0.25 | +0.39 | −0.53 | +0.98 | +0.04 | +1.00 | −0.23 |
| 98 | Kennen | +0.24 | +1.00 | +0.29 | −1.00 | +0.07 | +0.97 | +0.21 |
| 99 | Miss Fortune | +0.21 | +1.00 | +1.00 | −1.00 | +0.05 | −0.88 | −0.25 |
| 100 | Kayn | +0.19 | +0.82 | −0.71 | +0.66 | +0.09 | – | −0.08 |
| 101 | Smolder | +0.18 | +0.54 | +0.54 | −0.66 | +0.15 | +0.37 | −0.27 |
| 102 | Anivia | +0.15 | +0.18 | +0.24 | +0.23 | −0.06 | −0.00 | +0.22 |
| 103 | Vel'Koz | +0.09 | +0.73 | +0.73 | −1.00 | +0.21 | −1.00 | −0.16 |
| 104 | Sona | +0.07 | +0.91 | +0.54 | −1.00 | +0.04 | −1.00 | +0.14 |
| 105 | Fizz | +0.06 | +0.00 | +1.00 | −1.00 | +0.01 | – | +0.05 |
| 106 | Azir | +0.05 | +0.66 | −0.96 | +1.00 | +0.03 | −0.73 | −0.09 |
| 107 | Singed | +0.01 | −0.03 | −0.07 | +0.12 | −0.01 | – | +0.18 |
| 108 | Annie | −0.02 | −0.49 | −0.33 | +0.53 | +0.07 | +0.61 | +0.14 |
| 109 | Amumu | −0.04 | −1.00 | +0.81 | +0.00 | +0.01 | – | +0.29 |
| 110 | Akshan | −0.04 | −0.70 | −0.70 | +1.00 | +0.07 | +1.00 | +0.07 |
| 111 | Brand | −0.08 | −1.00 | −0.36 | +1.00 | +0.02 | +0.67 | −0.15 |
| 112 | Vi | −0.13 | −0.62 | −0.66 | +1.00 | +0.04 | – | +0.02 |
| 113 | Soraka | −0.13 | +0.00 | −0.12 | −0.15 | +0.04 | −0.74 | −0.10 |
| 114 | Ziggs | −0.14 | +0.49 | −0.06 | −0.90 | +0.20 | −0.83 | −0.23 |
| 115 | Karthus | −0.16 | −0.21 | −0.17 | −0.23 | +0.02 | −0.21 | −0.05 |
| 116 | Nami | −0.19 | −0.15 | −0.15 | −0.19 | +0.04 | −0.75 | −0.12 |
| 117 | Gragas | −0.20 | +0.00 | +0.00 | −1.00 | +0.13 | – | −0.02 |
| 118 | Veigar | −0.22 | −0.14 | −0.11 | −0.41 | +0.02 | −0.79 | +0.01 |
| 119 | Lillia | −0.22 | −0.37 | −0.37 | −0.85 | +0.09 | +1.00 | +0.42 |
| 120 | Zyra | −0.31 | −0.18 | −0.65 | −0.14 | +0.02 | −0.77 | −0.00 |
| 121 | Shaco | −0.33 | −1.00 | −1.00 | +1.00 | +0.04 | – | +0.01 |
| 122 | Briar | −0.33 | −0.96 | −0.96 | +1.00 | −0.06 | – | −0.13 |
| 123 | Zoe | −0.35 | −0.66 | −0.51 | +0.01 | +0.04 | −0.66 | +0.05 |
| 124 | Yuumi | −0.36 | +0.27 | −0.75 | −0.81 | +0.04 | −0.80 | −0.16 |
| 125 | Kai'Sa | −0.38 | −0.97 | −0.97 | +0.33 | +0.03 | +0.40 | −0.12 |
| 126 | Lux | −0.40 | −0.30 | −0.30 | −1.00 | +0.05 | −0.62 | +0.01 |
| 127 | Vex | −0.43 | −0.89 | −0.89 | +0.25 | +0.04 | −0.49 | +0.18 |
| 128 | Tristana | −0.43 | −0.76 | −0.76 | −0.55 | +0.24 | +0.28 | −0.12 |
| 129 | Syndra | −0.48 | −0.88 | −0.65 | −0.83 | +0.05 | +0.75 | −0.31 |
| 130 | Zed | −0.50 | −1.00 | −1.00 | +0.00 | +0.06 | – | +0.74 |
| 131 | Ryze | −0.54 | −0.16 | −0.86 | −0.87 | +0.02 | −0.90 | −0.35 |
| 132 | Jhin | −0.57 | −0.88 | −0.88 | −0.96 | −0.01 | +0.74 | −0.18 |
| 133 | Senna | −0.58 | −0.64 | −0.64 | −0.81 | +0.06 | −0.98 | −0.13 |
| 134 | Caitlyn | −0.60 | −0.78 | −0.53 | −0.92 | +0.04 | −0.92 | +0.00 |
| 135 | Twitch | −0.66 | −0.68 | −0.86 | −0.92 | +0.11 | −0.97 | −0.29 |
| 136 | Mel | −0.67 | −0.98 | −0.72 | −0.84 | +0.06 | −0.85 | +0.01 |
| 137 | Aurelion Sol | −0.67 | −1.00 | −1.00 | −1.00 | +0.37 | −0.28 | −0.02 |
| 138 | Janna | −0.68 | −0.52 | −0.98 | −1.00 | +0.08 | −1.00 | −0.44 |
| 139 | Viktor | −0.71 | −0.91 | −0.98 | −0.71 | +0.05 | −0.94 | −0.11 |
| 140 | Lissandra | −0.72 | −0.82 | −1.00 | −1.00 | −0.01 | −0.74 | +0.30 |
| 141 | Sylas | −0.73 | −1.00 | −1.00 | −1.00 | +0.24 | – | +0.21 |
| 142 | LeBlanc | −0.74 | −1.00 | −0.76 | −1.00 | +0.01 | −0.93 | −0.08 |
| 143 | Kassadin | −0.74 | −1.00 | −1.00 | −1.00 | +0.11 | – | +0.28 |
| 144 | Nautilus | −0.75 | −1.00 | −1.00 | −1.00 | +0.08 | – | +0.21 |
| 145 | Ahri | −0.76 | −0.96 | −0.92 | −1.00 | +0.04 | −0.98 | +0.11 |
| 146 | Swain | −0.76 | −0.94 | −0.93 | −1.00 | +0.04 | −0.94 | −0.12 |
| 147 | Naafiri | −0.76 | −1.00 | −1.00 | −1.00 | +0.03 | – | +0.20 |
| 148 | Kha'Zix | −0.77 | −1.00 | −1.00 | −1.00 | −0.02 | – | +0.28 |
| 149 | Hecarim | −0.77 | −1.00 | −1.00 | −1.00 | +0.03 | – | +0.08 |
| 150 | Blitzcrank | −0.77 | −1.00 | −1.00 | −1.00 | +0.05 | – | −0.01 |
| 151 | Evelynn | −0.77 | −1.00 | −1.00 | −1.00 | +0.20 | – | −0.49 |
| 152 | Skarner | −0.77 | −1.00 | −1.00 | −1.00 | +0.02 | – | +0.03 |
| 153 | Galio | −0.78 | −1.00 | −1.00 | −1.00 | +0.10 | – | −0.27 |
| 154 | Nunu & Willump | −0.78 | −1.00 | −1.00 | −1.00 | +0.07 | – | −0.18 |
| 155 | Taliyah | −0.78 | −1.00 | −1.00 | −1.00 | +0.14 | −1.00 | +0.02 |
| 156 | Cassiopeia | −0.78 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | +0.18 |
| 157 | Rumble | −0.78 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.12 |
| 158 | Kindred | −0.79 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | +0.03 |
| 159 | Locke | −0.79 | −1.00 | −1.00 | −1.00 | +0.02 | – | −0.28 |
| 160 | Qiyana | −0.79 | −1.00 | −1.00 | −1.00 | −0.05 | – | −0.09 |
| 161 | Yunara | −0.79 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | −0.03 |
| 162 | Katarina | −0.79 | −1.00 | −1.00 | −1.00 | +0.00 | – | −0.27 |
| 163 | Talon | −0.80 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.33 |
| 164 | Ekko | −0.80 | −1.00 | −1.00 | −1.00 | −0.06 | – | −0.19 |
| 165 | Seraphine | −0.80 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | −0.09 |
| 166 | Xerath | −0.80 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.16 |
| 167 | Nidalee | −0.81 | −0.98 | −0.98 | −1.00 | −0.00 | −1.00 | −0.31 |
| 168 | Thresh | −0.81 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −0.14 |
| 169 | Pyke | −0.81 | −1.00 | −1.00 | −1.00 | −0.05 | – | −0.41 |
| 170 | Vladimir | −0.81 | −1.00 | −1.00 | −1.00 | −0.05 | −1.00 | −0.07 |
| 171 | Fiddlesticks | −0.82 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | −0.30 |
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
| 32 | Mel | +0.81 | 0.81 | 0.00 | projectile block (Rebuttal) |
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

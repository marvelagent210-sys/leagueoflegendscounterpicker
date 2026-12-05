# Counters to Zoe (patch 26.23)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Zoe: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Zoe wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Zoe --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Fiora | +0.85 | +1.00 | +1.00 | +1.00 | +0.03 | +1.00 | +0.97 |
| 2 | Master Yi | +0.85 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | +1.00 |
| 3 | Yorick | +0.84 | +1.00 | +1.00 | +1.00 | +0.03 | +1.00 | +0.81 |
| 4 | Gwen | +0.84 | +1.00 | +1.00 | +1.00 | +0.02 | +1.00 | +0.80 |
| 5 | K'Sante | +0.84 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.91 |
| 6 | Udyr | +0.84 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | +1.00 |
| 7 | Nasus | +0.84 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | +0.93 |
| 8 | Jayce | +0.83 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | +0.55 |
| 9 | Trundle | +0.83 | +1.00 | +1.00 | +1.00 | −0.13 | +1.00 | +0.95 |
| 10 | Poppy | +0.83 | +1.00 | +1.00 | +1.00 | +0.07 | +1.00 | +0.34 |
| 11 | Camille | +0.83 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.64 |
| 12 | Sylas | +0.83 | +1.00 | +1.00 | +1.00 | +0.09 | +1.00 | +0.24 |
| 13 | Jax | +0.82 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | +0.37 |
| 14 | Shyvana | +0.82 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | +0.68 |
| 15 | Kindred | +0.82 | +1.00 | +1.00 | +1.00 | +0.06 | +1.00 | +0.26 |
| 16 | Rengar | +0.82 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | +0.47 |
| 17 | Nocturne | +0.82 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | +0.57 |
| 18 | Corki | +0.82 | +1.00 | +1.00 | +1.00 | +0.11 | +1.00 | +0.05 |
| 19 | Zeri | +0.82 | +1.00 | +1.00 | +1.00 | +0.05 | – | +0.57 |
| 20 | Diana | +0.82 | +1.00 | +1.00 | +1.00 | +0.10 | +1.00 | +0.06 |
| 21 | Fizz | +0.82 | +1.00 | +1.00 | +1.00 | +0.02 | +1.00 | +0.27 |
| 22 | Malphite | +0.82 | +1.00 | +1.00 | +1.00 | +0.00 | +1.00 | +0.33 |
| 23 | Ashe | +0.82 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | +0.29 |
| 24 | Kled | +0.82 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | +0.36 |
| 25 | Volibear | +0.82 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | +0.50 |
| 26 | Shen | +0.81 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | +0.27 |
| 27 | Riven | +0.81 | +1.00 | +1.00 | +1.00 | +0.00 | +1.00 | +0.28 |
| 28 | Rumble | +0.81 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | +0.43 |
| 29 | Tristana | +0.81 | +1.00 | +1.00 | +1.00 | +0.07 | +1.00 | +0.06 |
| 30 | Ambessa | +0.81 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | +0.28 |
| 31 | Lee Sin | +0.81 | +1.00 | +1.00 | +1.00 | −0.00 | +1.00 | +0.25 |
| 32 | Sett | +0.81 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.32 |
| 33 | Vayne | +0.81 | +1.00 | +1.00 | +1.00 | −0.01 | – | +0.65 |
| 34 | Sona | +0.81 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | +0.23 |
| 35 | Sejuani | +0.81 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.28 |
| 36 | Xin Zhao | +0.81 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | +0.07 |
| 37 | Dr. Mundo | +0.81 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | +0.39 |
| 38 | Lillia | +0.81 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.26 |
| 39 | Sion | +0.81 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | +0.38 |
| 40 | Maokai | +0.81 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.22 |
| 41 | Rammus | +0.81 | +1.00 | +1.00 | +1.00 | −0.08 | +1.00 | +0.37 |
| 42 | Kassadin | +0.81 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | +0.40 |
| 43 | Warwick | +0.80 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | +0.23 |
| 44 | Wukong | +0.80 | +1.00 | +1.00 | +1.00 | −0.11 | +1.00 | +0.42 |
| 45 | Darius | +0.80 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.14 |
| 46 | Olaf | +0.80 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | +0.25 |
| 47 | Viego | +0.80 | +1.00 | +1.00 | +1.00 | −0.08 | +1.00 | +0.29 |
| 48 | Tryndamere | +0.80 | +1.00 | +1.00 | +1.00 | −0.10 | +1.00 | +0.33 |
| 49 | Zaahen | +0.80 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | +0.25 |
| 50 | Mordekaiser | +0.80 | +1.00 | +1.00 | +1.00 | −0.13 | +1.00 | +0.38 |
| 51 | Teemo | +0.80 | +1.00 | +1.00 | +1.00 | +0.01 | – | +0.34 |
| 52 | Pantheon | +0.80 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.05 |
| 53 | Yunara | +0.80 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | −0.00 |
| 54 | Graves | +0.80 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | −0.02 |
| 55 | Gragas | +0.80 | +0.94 | +1.00 | +1.00 | −0.03 | +1.00 | +0.30 |
| 56 | Heimerdinger | +0.79 | +1.00 | +1.00 | +1.00 | +0.08 | – | +0.08 |
| 57 | Vi | +0.79 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | −0.08 |
| 58 | Aphelios | +0.79 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | −0.10 |
| 59 | Smolder | +0.79 | +1.00 | +1.00 | +1.00 | +0.07 | – | +0.02 |
| 60 | Aurora | +0.79 | +1.00 | +1.00 | +1.00 | +0.02 | – | +0.17 |
| 61 | Skarner | +0.79 | +1.00 | +1.00 | +1.00 | −0.08 | +1.00 | −0.02 |
| 62 | Shaco | +0.79 | +1.00 | +1.00 | +1.00 | −0.10 | +1.00 | +0.02 |
| 63 | Kayle | +0.78 | +1.00 | +1.00 | +1.00 | +0.06 | – | −0.06 |
| 64 | Bel'Veth | +0.78 | +1.00 | +1.00 | +1.00 | −0.08 | +1.00 | −0.07 |
| 65 | Senna | +0.78 | +1.00 | +1.00 | +1.00 | +0.03 | – | +0.00 |
| 66 | Gnar | +0.78 | +1.00 | +1.00 | +1.00 | −0.04 | +0.82 | +0.13 |
| 67 | Orianna | +0.78 | +1.00 | +1.00 | +1.00 | −0.01 | +0.71 | +0.26 |
| 68 | Lulu | +0.78 | +1.00 | +1.00 | +1.00 | +0.02 | – | −0.00 |
| 69 | Kog'Maw | +0.78 | +1.00 | +1.00 | +1.00 | −0.04 | – | +0.17 |
| 70 | Varus | +0.78 | +1.00 | +1.00 | +1.00 | +0.02 | – | −0.01 |
| 71 | Jhin | +0.78 | +1.00 | +1.00 | +1.00 | +0.03 | – | −0.07 |
| 72 | Akshan | +0.78 | +1.00 | +1.00 | +1.00 | −0.02 | – | +0.09 |
| 73 | Swain | +0.78 | +1.00 | +1.00 | +1.00 | +0.02 | – | −0.06 |
| 74 | Neeko | +0.78 | +1.00 | +1.00 | +1.00 | −0.01 | – | +0.01 |
| 75 | Xayah | +0.77 | +1.00 | +1.00 | +1.00 | −0.02 | – | −0.02 |
| 76 | Azir | +0.77 | +1.00 | +1.00 | +1.00 | −0.04 | – | +0.04 |
| 77 | Kennen | +0.77 | +0.99 | +1.00 | +1.00 | −0.08 | – | +0.19 |
| 78 | Kalista | +0.77 | +1.00 | +1.00 | +1.00 | −0.03 | – | −0.04 |
| 79 | Draven | +0.77 | +1.00 | +1.00 | +1.00 | −0.03 | – | −0.05 |
| 80 | Kai'Sa | +0.77 | +1.00 | +1.00 | +1.00 | −0.03 | – | −0.06 |
| 81 | Cho'Gath | +0.76 | +0.95 | +0.99 | +1.00 | −0.10 | +0.99 | −0.13 |
| 82 | Twisted Fate | +0.76 | +1.00 | +1.00 | +1.00 | −0.04 | – | −0.17 |
| 83 | Yasuo | +0.76 | +0.85 | +0.91 | +1.00 | +0.03 | +0.91 | +0.52 |
| 84 | Quinn | +0.76 | +0.98 | +1.00 | +0.97 | −0.02 | – | −0.06 |
| 85 | Lucian | +0.75 | +0.89 | +1.00 | +1.00 | −0.08 | – | +0.26 |
| 86 | Locke | +0.72 | +0.98 | +0.79 | +0.96 | −0.06 | +0.79 | +0.23 |
| 87 | Caitlyn | +0.70 | +1.00 | +0.98 | +0.63 | −0.09 | +1.00 | −0.09 |
| 88 | Rek'Sai | +0.66 | +1.00 | +0.55 | +1.00 | +0.01 | +0.55 | +0.22 |
| 89 | Galio | +0.66 | +1.00 | +0.55 | +1.00 | +0.03 | +0.55 | +0.18 |
| 90 | Jinx | +0.66 | +0.97 | +0.77 | +1.00 | −0.01 | +0.25 | −0.07 |
| 91 | Braum | +0.65 | +0.47 | +0.97 | +0.97 | −0.03 | +0.97 | +0.15 |
| 92 | Leona | +0.65 | +0.56 | +0.89 | +0.99 | −0.04 | +0.89 | +0.07 |
| 93 | Miss Fortune | +0.61 | +1.00 | +0.44 | +1.00 | −0.03 | +0.44 | +0.15 |
| 94 | Aatrox | +0.59 | +0.37 | +0.90 | +1.00 | −0.14 | +0.90 | −0.00 |
| 95 | Renekton | +0.58 | +0.16 | +1.00 | +1.00 | −0.04 | +1.00 | +0.02 |
| 96 | Malzahar | +0.55 | +0.16 | +1.00 | +1.00 | +0.02 | – | −0.05 |
| 97 | Gangplank | +0.54 | +1.00 | +0.15 | +1.00 | +0.08 | +0.15 | +0.59 |
| 98 | Ivern | +0.51 | +0.71 | +0.37 | +1.00 | −0.08 | – | +0.03 |
| 99 | Twitch | +0.49 | +0.00 | +1.00 | +1.00 | −0.02 | – | −0.09 |
| 100 | Mel | +0.48 | −0.15 | +1.00 | +1.00 | +0.09 | – | +0.04 |
| 101 | Nilah | +0.47 | +0.51 | +0.38 | +1.00 | −0.03 | +0.38 | +0.28 |
| 102 | Samira | +0.47 | +0.85 | +0.05 | +1.00 | −0.03 | – | −0.00 |
| 103 | Singed | +0.37 | +1.00 | −0.23 | +1.00 | −0.01 | −0.23 | +0.10 |
| 104 | Illaoi | +0.34 | −0.31 | +0.67 | +1.00 | −0.11 | +0.67 | +0.05 |
| 105 | Naafiri | +0.33 | −1.00 | +1.00 | +1.00 | +0.09 | +1.00 | +0.32 |
| 106 | Kayn | +0.33 | +1.00 | +0.78 | −0.95 | −0.08 | +0.78 | +0.14 |
| 107 | Rakan | +0.33 | −1.00 | +1.00 | +1.00 | +0.07 | +1.00 | +0.31 |
| 108 | Alistar | +0.31 | −0.98 | +1.00 | +1.00 | −0.02 | +1.00 | +0.10 |
| 109 | Ziggs | +0.31 | +0.16 | +1.00 | −0.56 | +0.13 | +1.00 | +0.16 |
| 110 | Anivia | +0.25 | +0.31 | +0.30 | +0.38 | −0.07 | +0.27 | +0.19 |
| 111 | Irelia | +0.25 | +1.00 | −0.61 | +1.00 | +0.01 | −0.61 | +0.19 |
| 112 | Amumu | +0.22 | +0.21 | −0.10 | +1.00 | −0.04 | −0.10 | +0.20 |
| 113 | Briar | +0.22 | +0.90 | −0.53 | +1.00 | −0.17 | −0.53 | +0.09 |
| 114 | Urgot | +0.21 | −0.92 | +0.68 | +0.99 | +0.03 | +0.68 | −0.13 |
| 115 | Jarvan IV | +0.19 | +1.00 | −0.83 | +1.00 | +0.07 | −0.83 | +0.45 |
| 116 | Annie | +0.19 | +0.23 | +0.28 | +0.19 | −0.02 | – | +0.15 |
| 117 | Tahm Kench | +0.17 | +0.16 | +0.23 | +0.26 | −0.06 | +0.23 | +0.08 |
| 118 | Garen | +0.14 | −0.75 | +0.35 | +1.00 | −0.01 | +0.35 | +0.26 |
| 119 | Taric | +0.13 | +0.14 | +0.15 | +0.19 | +0.02 | +0.15 | +0.10 |
| 120 | Rell | +0.07 | +0.10 | +0.03 | +0.10 | +0.10 | +0.03 | +0.07 |
| 121 | Hwei | +0.07 | −0.41 | +0.17 | +0.65 | −0.01 | – | −0.07 |
| 122 | Vel'Koz | +0.03 | −0.84 | +0.05 | +1.00 | +0.16 | – | +0.06 |
| 123 | Zac | +0.03 | +0.28 | −0.12 | +0.07 | −0.05 | −0.12 | −0.15 |
| 124 | Ornn | +0.02 | +0.02 | +0.03 | +0.08 | −0.06 | +0.03 | +0.03 |
| 125 | Karma | −0.02 | −0.99 | +0.11 | +1.00 | +0.01 | – | +0.06 |
| 126 | Zyra | −0.09 | −0.09 | −1.00 | +1.00 | −0.03 | – | −0.06 |
| 127 | Yone | −0.14 | −0.20 | −0.20 | +0.02 | −0.19 | −0.20 | +0.17 |
| 128 | Zed | −0.14 | +0.00 | −1.00 | +1.00 | −0.12 | −1.00 | +0.51 |
| 129 | Veigar | −0.30 | −0.13 | −0.13 | −1.00 | −0.00 | – | −0.02 |
| 130 | Zilean | −0.34 | −0.90 | +0.46 | −1.00 | −0.02 | – | +0.22 |
| 131 | Brand | −0.34 | −1.00 | −1.00 | +1.00 | −0.05 | – | +0.02 |
| 132 | Elise | −0.34 | −1.00 | −1.00 | +1.00 | −0.05 | – | −0.02 |
| 133 | Ryze | −0.35 | −1.00 | −1.00 | +1.00 | −0.03 | – | −0.14 |
| 134 | Karthus | −0.35 | −0.67 | −0.13 | −0.69 | −0.01 | −0.13 | −0.00 |
| 135 | Hecarim | −0.39 | −1.00 | −1.00 | +1.00 | +0.01 | −1.00 | +0.24 |
| 136 | Kha'Zix | −0.41 | −0.97 | +0.02 | −1.00 | +0.00 | +0.02 | +0.46 |
| 137 | Blitzcrank | −0.49 | −0.97 | −0.62 | −0.12 | −0.05 | −0.62 | +0.07 |
| 138 | Nautilus | −0.54 | −0.96 | −0.32 | −1.00 | +0.05 | −0.32 | +0.14 |
| 139 | Akali | −0.59 | −0.40 | −0.86 | −0.95 | −0.04 | −0.86 | +0.24 |
| 140 | Fiddlesticks | −0.60 | −0.35 | −0.93 | −1.00 | −0.09 | – | −0.07 |
| 141 | Nunu & Willump | −0.62 | −1.00 | −0.57 | −1.00 | +0.14 | −0.57 | +0.18 |
| 142 | Ezreal | −0.62 | −1.00 | −0.90 | −0.31 | +0.02 | −0.90 | +0.00 |
| 143 | Thresh | −0.74 | −0.89 | −0.93 | −0.89 | −0.07 | −0.93 | +0.04 |
| 144 | Nidalee | −0.74 | −0.99 | −0.94 | −0.85 | −0.05 | – | −0.12 |
| 145 | Vladimir | −0.76 | −0.96 | −0.86 | −1.00 | −0.16 | −0.86 | +0.02 |
| 146 | Aurelion Sol | −0.77 | −1.00 | −1.00 | −1.00 | +0.04 | – | +0.05 |
| 147 | Vex | −0.77 | −1.00 | −1.00 | −1.00 | +0.02 | – | +0.02 |
| 148 | Xerath | −0.77 | −1.00 | −1.00 | −1.00 | −0.01 | – | +0.10 |
| 149 | Lux | −0.77 | −1.00 | −1.00 | −1.00 | +0.05 | – | −0.08 |
| 150 | Sivir | −0.78 | −1.00 | −1.00 | −1.00 | −0.09 | – | +0.29 |
| 151 | Taliyah | −0.78 | −1.00 | −1.00 | −1.00 | +0.02 | – | −0.04 |
| 152 | Nami | −0.78 | −1.00 | −1.00 | −0.98 | −0.02 | – | −0.05 |
| 153 | Ahri | −0.78 | −1.00 | −1.00 | −1.00 | −0.07 | – | +0.19 |
| 154 | Syndra | −0.78 | −1.00 | −1.00 | −1.00 | +0.00 | – | −0.04 |
| 155 | Cassiopeia | −0.78 | −1.00 | −1.00 | −1.00 | −0.02 | – | +0.02 |
| 156 | LeBlanc | −0.78 | −1.00 | −1.00 | −1.00 | −0.04 | – | +0.04 |
| 157 | Janna | −0.78 | −1.00 | −1.00 | −0.93 | +0.02 | −1.00 | −0.02 |
| 158 | Viktor | −0.79 | −1.00 | −1.00 | −1.00 | −0.06 | – | +0.02 |
| 159 | Seraphine | −0.79 | −1.00 | −1.00 | −1.00 | −0.05 | – | −0.01 |
| 160 | Renata Glasc | −0.79 | −1.00 | −1.00 | −1.00 | −0.02 | – | −0.12 |
| 161 | Katarina | −0.79 | −0.98 | −1.00 | −1.00 | −0.05 | −1.00 | +0.21 |
| 162 | Milio | −0.79 | −1.00 | −1.00 | −1.00 | −0.07 | – | −0.06 |
| 163 | Bard | −0.80 | −1.00 | −1.00 | −1.00 | −0.06 | – | −0.19 |
| 164 | Evelynn | −0.80 | −0.99 | −1.00 | −1.00 | −0.06 | −1.00 | +0.10 |
| 165 | Lissandra | −0.80 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | +0.19 |
| 166 | Ekko | −0.80 | −0.99 | −1.00 | −0.99 | −0.10 | −1.00 | +0.14 |
| 167 | Yuumi | −0.80 | −1.00 | −1.00 | −1.00 | −0.05 | −1.00 | +0.09 |
| 168 | Talon | −0.80 | −1.00 | −1.00 | −1.00 | −0.05 | −1.00 | +0.08 |
| 169 | Morgana | −0.80 | −1.00 | −1.00 | −0.98 | −0.05 | −1.00 | −0.01 |
| 170 | Soraka | −0.82 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | −0.22 |
| 171 | Qiyana | −0.82 | −1.00 | −1.00 | −1.00 | −0.14 | −1.00 | +0.09 |
| 172 | Pyke | −0.83 | −1.00 | −1.00 | −1.00 | −0.16 | −1.00 | −0.02 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Zoe's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Zoe's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Zoe` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Samira (net +0.78)

- **0.55** projectile block: Blade Whirl blocks Zoe's Sleepy Trouble Bubble, a projectile. Blade Whirl for 0.75 s; Sleepy Trouble Bubble takes 0.68 s to land, enough to react. (Samira W Blade Whirl → Zoe E Sleepy Trouble Bubble)
- **0.27** projectile block: Blade Whirl blocks Zoe's basic attacks, which are projectiles. Blade Whirl lasts 0.75 s on a 22 s cooldown. (Samira W Blade Whirl → Zoe basic attacks)
- **0.26** projectile block: Blade Whirl blocks Zoe's Paddle Star!, a projectile. Blade Whirl for 0.75 s; Paddle Star! takes 0.92 s to land, enough to react. (Samira W Blade Whirl → Zoe Q Paddle Star!)

#### 2. Mel (net +0.74)

- **0.52** projectile block: Rebuttal blocks Zoe's Sleepy Trouble Bubble, a projectile. Rebuttal for ?; Sleepy Trouble Bubble takes 0.68 s to land, enough to react. (Mel W Rebuttal → Zoe E Sleepy Trouble Bubble)
- **0.26** projectile block: Rebuttal blocks Zoe's basic attacks, which are projectiles. Rebuttal lasts ? on a 24 s cooldown. (Mel W Rebuttal → Zoe basic attacks)
- **0.25** projectile block: Rebuttal blocks Zoe's Paddle Star!, a projectile. Rebuttal for ?; Paddle Star! takes 0.92 s to land, enough to react. (Mel W Rebuttal → Zoe Q Paddle Star!)

#### 3. Braum (net +0.73)

- **0.70** projectile block: Unbreakable blocks Zoe's Sleepy Trouble Bubble, a projectile. Unbreakable for 4 s, long enough to use ahead of Sleepy Trouble Bubble. (Braum E Unbreakable → Zoe E Sleepy Trouble Bubble)
- **0.45** projectile block: Unbreakable blocks Zoe's basic attacks, which are projectiles. Unbreakable lasts 4 s on a 8 s cooldown. (Braum E Unbreakable → Zoe basic attacks)
- **0.40** projectile block: Unbreakable blocks Zoe's Paddle Star!, a projectile. Unbreakable for 4 s, long enough to use ahead of Paddle Star!. (Braum E Unbreakable → Zoe Q Paddle Star!)
- Watch out: Zoe's basic attacks reach 425 units farther than Braum's (550 vs 125 attack range).

#### 4. Yasuo (net +0.70)

- **0.63** projectile block: Wind Wall blocks Zoe's Sleepy Trouble Bubble, a projectile. Wind Wall for 4 s, long enough to use ahead of Sleepy Trouble Bubble. (Yasuo W Wind Wall → Zoe E Sleepy Trouble Bubble)
- **0.35** projectile block: Wind Wall blocks Zoe's basic attacks, which are projectiles. Wind Wall lasts 4 s on a 17 s cooldown. (Yasuo W Wind Wall → Zoe basic attacks)
- **0.28** projectile block: Wind Wall blocks Zoe's Paddle Star!, a projectile. Wind Wall for 4 s, long enough to use ahead of Paddle Star!. (Yasuo W Wind Wall → Zoe Q Paddle Star!)
- Watch out: Zoe's basic attacks reach 375 units farther than Yasuo's (550 vs 175 attack range).

#### 5. Fizz (net +0.55)

- **0.70** untargetable: Playful makes Fizz untargetable, dodging Zoe's Sleepy Trouble Bubble. Untargetable for 0.75 s; Sleepy Trouble Bubble takes 0.68 s to land, enough to react. (Fizz E Playful → Zoe E Sleepy Trouble Bubble)
- Watch out: Zoe's basic attacks reach 375 units farther than Fizz's (550 vs 175 attack range).

#### 6. Morgana (net +0.49)

- **0.65** cc immunity: Black Shield makes Morgana immune to Zoe's Sleepy Trouble Bubble (sleep, slow, drowsy). Immune for 5 s, long enough to use ahead of Sleepy Trouble Bubble. (Morgana E Black Shield → Zoe E Sleepy Trouble Bubble)
- Watch out: Zoe's basic attacks reach 100 units farther than Morgana's (550 vs 450 attack range).

#### 7. Fiora (net +0.47)

- **0.75** parry: Riposte parries Zoe's Sleepy Trouble Bubble and stuns back. Parry for 0.75 s; Sleepy Trouble Bubble takes 0.68 s to land, enough to react. Negating Sleepy Trouble Bubble's immobilizing effect turns Riposte's slow into a stun (2 s). (Fiora W Riposte → Zoe E Sleepy Trouble Bubble)
- **0.08** attack speed slow: Riposte cuts Zoe's attack speed by 25% for 2 s. 2 s on a 16 s cooldown. (Fiora W Riposte → Zoe basic attacks)
- Watch out: Zoe's basic attacks reach 400 units farther than Fiora's (550 vs 150 attack range).

#### 8. Teemo (net +0.43)

- **0.43** blind: Blinding Dart's blind makes Zoe's basic attacks miss for 3 s. Blind for 3 s on a 7 s cooldown. (Teemo Q Blinding Dart → Zoe basic attacks)

#### 9. Vladimir (net +0.42)

- **0.65** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Zoe's Sleepy Trouble Bubble. Untargetable for 2 s, long enough to use ahead of Sleepy Trouble Bubble. (Vladimir W Sanguine Pool → Zoe E Sleepy Trouble Bubble)
- Watch out: Zoe's basic attacks reach 100 units farther than Vladimir's (550 vs 450 attack range).

#### 10. Maokai (net +0.38)

- **0.70** untargetable: Twisted Advance makes Maokai untargetable, dodging Zoe's Sleepy Trouble Bubble. Untargetable for 1.4 s; Sleepy Trouble Bubble takes 0.68 s to land, enough to react. (Maokai W Twisted Advance → Zoe E Sleepy Trouble Bubble)
- Watch out: Zoe's basic attacks reach 425 units farther than Maokai's (550 vs 125 attack range).

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Samira | +0.78 | 0.78 | 0.00 | projectile block (Blade Whirl) |
| 2 | Mel | +0.74 | 0.74 | 0.00 | projectile block (Rebuttal) |
| 3 | Braum | +0.73 | 1.05 | 0.32 | projectile block (Unbreakable), projectile block (Unbreakable), projectile block (Unbreakable) |
| 4 | Yasuo | +0.70 | 0.90 | 0.20 | projectile block (Wind Wall) |
| 5 | Fizz | +0.55 | 0.70 | 0.15 |  |
| 6 | Morgana | +0.49 | 0.65 | 0.16 |  |
| 7 | Fiora | +0.47 | 0.79 | 0.32 |  |
| 8 | Teemo | +0.43 | 0.43 | 0.00 | blind (Blinding Dart) |
| 9 | Vladimir | +0.42 | 0.65 | 0.23 |  |
| 10 | Maokai | +0.38 | 0.70 | 0.32 |  |
| 11 | Udyr | +0.38 | 0.70 | 0.32 |  |
| 12 | Aurora | +0.38 | 0.38 | 0.00 |  |
| 13 | Milio | +0.36 | 0.36 | 0.00 |  |
| 14 | Bard | +0.35 | 0.35 | 0.00 |  |
| 15 | Lissandra | +0.35 | 0.35 | 0.00 |  |
| 16 | Xayah | +0.34 | 0.34 | 0.00 |  |
| 17 | Cassiopeia | +0.33 | 0.33 | 0.00 |  |
| 18 | Lulu | +0.30 | 0.30 | 0.00 |  |
| 19 | Sivir | +0.30 | 0.30 | 0.00 |  |
| 20 | Gwen | +0.29 | 0.61 | 0.32 |  |
| 21 | Kalista | +0.26 | 0.26 | 0.00 |  |
| 22 | Kayle | +0.25 | 0.25 | 0.00 |  |
| 23 | Master Yi | +0.24 | 0.73 | 0.49 |  |
| 24 | Camille | +0.23 | 0.39 | 0.16 |  |
| 25 | Yuumi | +0.21 | 0.70 | 0.49 |  |
| 26 | Kled | +0.21 | 0.33 | 0.12 |  |
| 27 | Rek'Sai | +0.19 | 0.39 | 0.20 |  |
| 28 | Zaahen | +0.15 | 0.35 | 0.20 |  |
| 29 | Tristana | +0.14 | 0.14 | 0.00 |  |
| 30 | Evelynn | +0.13 | 0.35 | 0.22 |  |
| 31 | Shaco | +0.13 | 0.35 | 0.22 |  |
| 32 | Zed | +0.12 | 0.34 | 0.22 |  |
| 33 | Nocturne | +0.10 | 0.42 | 0.32 |  |
| 34 | Aphelios | +0.07 | 0.07 | 0.00 |  |
| 35 | Heimerdinger | +0.07 | 0.07 | 0.00 |  |
| 36 | Vex | +0.07 | 0.07 | 0.00 |  |
| 37 | Nilah | +0.04 | 0.30 | 0.26 |  |
| 38 | Annie | +0.04 | 0.04 | 0.00 |  |
| 39 | Jax | +0.03 | 0.35 | 0.32 |  |
| 40 | Ahri | 0.00 | 0.00 | 0.00 |  |
| 41 | Anivia | 0.00 | 0.00 | 0.00 |  |
| 42 | Ashe | 0.00 | 0.00 | 0.00 |  |
| 43 | Azir | 0.00 | 0.00 | 0.00 |  |
| 44 | Brand | 0.00 | 0.00 | 0.00 |  |
| 45 | Corki | 0.00 | 0.00 | 0.00 |  |
| 46 | Draven | 0.00 | 0.00 | 0.00 |  |
| 47 | Elise | 0.00 | 0.00 | 0.00 |  |
| 48 | Ezreal | 0.00 | 0.00 | 0.00 |  |
| 49 | Gnar | 0.00 | 0.00 | 0.00 |  |
| 50 | Hwei | 0.00 | 0.00 | 0.00 |  |
| 51 | Jayce | 0.00 | 0.00 | 0.00 |  |
| 52 | Jinx | 0.00 | 0.00 | 0.00 |  |
| 53 | Kai'Sa | 0.00 | 0.00 | 0.00 |  |
| 54 | Karma | 0.00 | 0.00 | 0.00 |  |
| 55 | Kennen | 0.00 | 0.00 | 0.00 |  |
| 56 | Kindred | 0.00 | 0.00 | 0.00 |  |
| 57 | Kog'Maw | 0.00 | 0.00 | 0.00 |  |
| 58 | LeBlanc | 0.00 | 0.00 | 0.00 |  |
| 59 | Lux | 0.00 | 0.00 | 0.00 |  |
| 60 | Nami | 0.00 | 0.00 | 0.00 |  |
| 61 | Neeko | 0.00 | 0.00 | 0.00 |  |
| 62 | Nidalee | 0.00 | 0.00 | 0.00 |  |
| 63 | Orianna | 0.00 | 0.00 | 0.00 |  |
| 64 | Renata Glasc | 0.00 | 0.00 | 0.00 |  |
| 65 | Senna | 0.00 | 0.00 | 0.00 |  |
| 66 | Seraphine | 0.00 | 0.00 | 0.00 |  |
| 67 | Smolder | 0.00 | 0.00 | 0.00 |  |
| 68 | Sona | 0.00 | 0.00 | 0.00 |  |
| 69 | Soraka | 0.00 | 0.00 | 0.00 |  |
| 70 | Swain | 0.00 | 0.00 | 0.00 |  |
| 71 | Syndra | 0.00 | 0.00 | 0.00 |  |
| 72 | Twitch | 0.00 | 0.00 | 0.00 |  |
| 73 | Vayne | 0.00 | 0.00 | 0.00 |  |
| 74 | Veigar | 0.00 | 0.00 | 0.00 |  |
| 75 | Viktor | 0.00 | 0.00 | 0.00 |  |
| 76 | Yunara | 0.00 | 0.00 | 0.00 |  |
| 77 | Zeri | 0.00 | 0.00 | 0.00 |  |
| 78 | Ziggs | 0.00 | 0.00 | 0.00 |  |
| 79 | Zilean | 0.00 | 0.00 | 0.00 |  |
| 80 | Zyra | 0.00 | 0.00 | 0.00 |  |
| 81 | K'Sante | -0.02 | 0.14 | 0.16 |  |
| 82 | Alistar | -0.04 | 0.28 | 0.32 |  |
| 83 | Malphite | -0.04 | 0.28 | 0.32 |  |
| 84 | Malzahar | -0.05 | 0.35 | 0.40 |  |
| 85 | Thresh | -0.05 | 0.00 | 0.05 |  |
| 86 | Aurelion Sol | -0.07 | 0.00 | 0.07 |  |
| 87 | Graves | -0.07 | 0.00 | 0.07 |  |
| 88 | Jarvan IV | -0.08 | 0.07 | 0.15 |  |
| 89 | Yone | -0.08 | 0.07 | 0.15 |  |
| 90 | Gangplank | -0.09 | 0.56 | 0.65 |  |
| 91 | Rengar | -0.09 | 0.56 | 0.65 |  |
| 92 | Varus | -0.10 | 0.00 | 0.10 |  |
| 93 | Xin Zhao | -0.13 | 0.17 | 0.30 |  |
| 94 | Hecarim | -0.13 | 0.07 | 0.20 |  |
| 95 | Ornn | -0.13 | 0.07 | 0.20 |  |
| 96 | Rakan | -0.14 | 0.00 | 0.14 |  |
| 97 | Volibear | -0.15 | 0.07 | 0.22 |  |
| 98 | Sylas | -0.15 | 0.00 | 0.15 |  |
| 99 | Briar | -0.16 | 0.00 | 0.16 |  |
| 100 | Urgot | -0.16 | 0.00 | 0.16 |  |
| 101 | Quinn | -0.17 | 0.00 | 0.17 |  |
| 102 | Ivern | -0.18 | 0.00 | 0.18 |  |
| 103 | Lillia | -0.18 | 0.00 | 0.18 |  |
| 104 | Caitlyn | -0.19 | 0.09 | 0.28 |  |
| 105 | Wukong | -0.20 | 0.00 | 0.20 |  |
| 106 | Rell | -0.20 | 0.00 | 0.20 |  |
| 107 | Akali | -0.22 | 0.00 | 0.22 |  |
| 108 | Ambessa | -0.22 | 0.00 | 0.22 |  |
| 109 | Bel'Veth | -0.22 | 0.00 | 0.22 |  |
| 110 | Ekko | -0.22 | 0.00 | 0.22 |  |
| 111 | Lee Sin | -0.22 | 0.00 | 0.22 |  |
| 112 | Qiyana | -0.22 | 0.00 | 0.22 |  |
| 113 | Riven | -0.22 | 0.00 | 0.22 |  |
| 114 | Talon | -0.22 | 0.00 | 0.22 |  |
| 115 | Rammus | -0.23 | 0.32 | 0.55 |  |
| 116 | Illaoi | -0.25 | 0.07 | 0.32 |  |
| 117 | Sett | -0.25 | 0.07 | 0.32 |  |
| 118 | Shyvana | -0.25 | 0.07 | 0.32 |  |
| 119 | Viego | -0.26 | 0.07 | 0.33 |  |
| 120 | Akshan | -0.28 | 0.00 | 0.28 |  |
| 121 | Irelia | -0.28 | 0.00 | 0.28 |  |
| 122 | Jhin | -0.28 | 0.00 | 0.28 |  |
| 123 | Lucian | -0.28 | 0.00 | 0.28 |  |
| 124 | Miss Fortune | -0.28 | 0.00 | 0.28 |  |
| 125 | Vel'Koz | -0.28 | 0.00 | 0.28 |  |
| 126 | Garen | -0.29 | 0.32 | 0.61 |  |
| 127 | Kayn | -0.30 | 0.35 | 0.65 |  |
| 128 | Olaf | -0.30 | 0.35 | 0.65 |  |
| 129 | Aatrox | -0.30 | 0.00 | 0.30 |  |
| 130 | Nautilus | -0.30 | 0.00 | 0.30 |  |
| 131 | Tryndamere | -0.30 | 0.00 | 0.30 |  |
| 132 | Singed | -0.31 | 0.34 | 0.65 |  |
| 133 | Nasus | -0.32 | 0.33 | 0.65 |  |
| 134 | Amumu | -0.32 | 0.00 | 0.32 |  |
| 135 | Diana | -0.32 | 0.00 | 0.32 |  |
| 136 | Kassadin | -0.32 | 0.00 | 0.32 |  |
| 137 | Kha'Zix | -0.32 | 0.00 | 0.32 |  |
| 138 | Leona | -0.32 | 0.00 | 0.32 |  |
| 139 | Locke | -0.32 | 0.00 | 0.32 |  |
| 140 | Renekton | -0.32 | 0.00 | 0.32 |  |
| 141 | Sejuani | -0.32 | 0.00 | 0.32 |  |
| 142 | Xerath | -0.32 | 0.00 | 0.32 |  |
| 143 | Shen | -0.34 | 0.33 | 0.67 |  |
| 144 | Sion | -0.35 | 0.38 | 0.73 |  |
| 145 | Pyke | -0.35 | 0.00 | 0.35 |  |
| 146 | Ryze | -0.35 | 0.00 | 0.35 |  |
| 147 | Twisted Fate | -0.35 | 0.00 | 0.35 |  |
| 148 | Pantheon | -0.39 | 0.30 | 0.69 |  |
| 149 | Janna | -0.40 | 0.00 | 0.40 |  |
| 150 | Warwick | -0.42 | 0.43 | 0.85 |  |
| 151 | Fiddlesticks | -0.44 | 0.00 | 0.44 |  |
| 152 | Karthus | -0.44 | 0.00 | 0.44 |  |
| 153 | Gragas | -0.46 | 0.00 | 0.46 |  |
| 154 | Vi | -0.48 | 0.07 | 0.55 |  |
| 155 | Taliyah | -0.48 | 0.00 | 0.48 |  |
| 156 | Poppy | -0.52 | 0.00 | 0.52 |  |
| 157 | Mordekaiser | -0.53 | 0.08 | 0.61 |  |
| 158 | Skarner | -0.56 | 0.09 | 0.65 |  |
| 159 | Katarina | -0.60 | 0.00 | 0.60 |  |
| 160 | Darius | -0.61 | 0.00 | 0.61 |  |
| 161 | Naafiri | -0.61 | 0.00 | 0.61 |  |
| 162 | Trundle | -0.61 | 0.00 | 0.61 |  |
| 163 | Yorick | -0.61 | 0.00 | 0.61 |  |
| 164 | Blitzcrank | -0.65 | 0.00 | 0.65 |  |
| 165 | Cho'Gath | -0.65 | 0.00 | 0.65 |  |
| 166 | Dr. Mundo | -0.65 | 0.00 | 0.65 |  |
| 167 | Rumble | -0.65 | 0.00 | 0.65 |  |
| 168 | Taric | -0.65 | 0.00 | 0.65 |  |
| 169 | Zac | -0.69 | 0.00 | 0.69 |  |
| 170 | Tahm Kench | -0.80 | 0.00 | 0.80 |  |
| 171 | Galio | -0.81 | 0.00 | 0.81 |  |
| 172 | Nunu & Willump | -0.93 | 0.21 | 1.14 |  |

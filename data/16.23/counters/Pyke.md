# Counters to Pyke (patch 26.23)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Pyke: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Pyke wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Pyke --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Rengar | +0.93 | +1.00 | +1.00 | +1.00 | +0.56 | +1.00 | +0.96 |
| 2 | Fiora | +0.91 | +1.00 | +1.00 | +1.00 | +0.42 | +1.00 | +1.00 |
| 3 | Nilah | +0.90 | +1.00 | +1.00 | +1.00 | +0.74 | – | −0.05 |
| 4 | Graves | +0.90 | +1.00 | +1.00 | +1.00 | +0.70 | +1.00 | −0.14 |
| 5 | Sion | +0.89 | +1.00 | +1.00 | +1.00 | +0.41 | +1.00 | +0.63 |
| 6 | Riven | +0.89 | +1.00 | +1.00 | +1.00 | +0.35 | – | +0.96 |
| 7 | Sylas | +0.89 | +1.00 | +1.00 | +1.00 | +0.41 | – | +0.77 |
| 8 | Ambessa | +0.89 | +1.00 | +1.00 | +1.00 | +0.49 | – | +0.52 |
| 9 | Vel'Koz | +0.89 | +1.00 | +1.00 | +1.00 | +0.38 | +1.00 | +0.60 |
| 10 | Jayce | +0.88 | +1.00 | +1.00 | +1.00 | +0.43 | – | +0.57 |
| 11 | Shyvana | +0.88 | +1.00 | +1.00 | +1.00 | +0.22 | +1.00 | +0.97 |
| 12 | Ashe | +0.88 | +1.00 | +1.00 | +1.00 | +0.41 | +1.00 | +0.39 |
| 13 | Kayle | +0.88 | +1.00 | +1.00 | +1.00 | +0.55 | +1.00 | −0.04 |
| 14 | Teemo | +0.88 | +1.00 | +1.00 | +1.00 | +0.38 | +1.00 | +0.46 |
| 15 | Poppy | +0.88 | +1.00 | +1.00 | +1.00 | +0.34 | +1.00 | +0.56 |
| 16 | Kled | +0.88 | +1.00 | +1.00 | +1.00 | +0.29 | +1.00 | +0.73 |
| 17 | Kog'Maw | +0.88 | +1.00 | +1.00 | +1.00 | +0.42 | +1.00 | +0.31 |
| 18 | Viego | +0.88 | +1.00 | +1.00 | +1.00 | +0.27 | +1.00 | +0.76 |
| 19 | Bel'Veth | +0.88 | +1.00 | +1.00 | +1.00 | +0.58 | – | +0.03 |
| 20 | Miss Fortune | +0.88 | +1.00 | +1.00 | +1.00 | +0.34 | +1.00 | +0.50 |
| 21 | Malphite | +0.88 | +1.00 | +1.00 | +1.00 | +0.33 | – | +0.79 |
| 22 | Jarvan IV | +0.88 | +1.00 | +1.00 | +1.00 | +0.27 | – | +0.95 |
| 23 | Master Yi | +0.87 | +1.00 | +1.00 | +1.00 | +0.17 | +1.00 | +0.90 |
| 24 | Yunara | +0.87 | +1.00 | +1.00 | +1.00 | +0.42 | +1.00 | +0.15 |
| 25 | Lucian | +0.87 | +1.00 | +1.00 | +1.00 | +0.33 | +1.00 | +0.42 |
| 26 | Heimerdinger | +0.87 | +1.00 | +1.00 | +1.00 | +0.43 | +1.00 | +0.05 |
| 27 | Gwen | +0.87 | +1.00 | +1.00 | +1.00 | +0.32 | – | +0.64 |
| 28 | Cassiopeia | +0.87 | +1.00 | +1.00 | +1.00 | +0.42 | +1.00 | +0.09 |
| 29 | Warwick | +0.87 | +1.00 | +1.00 | +1.00 | +0.32 | – | +0.65 |
| 30 | Rakan | +0.86 | +1.00 | +1.00 | +1.00 | +0.20 | +1.00 | +0.70 |
| 31 | Yorick | +0.86 | +1.00 | +1.00 | +1.00 | +0.19 | – | +0.98 |
| 32 | Tryndamere | +0.86 | +1.00 | +1.00 | +1.00 | +0.20 | +1.00 | +0.67 |
| 33 | Mel | +0.86 | +1.00 | +1.00 | +1.00 | +0.38 | +1.00 | +0.12 |
| 34 | Nasus | +0.86 | +1.00 | +1.00 | +1.00 | +0.08 | +1.00 | +0.98 |
| 35 | Aphelios | +0.86 | +1.00 | +1.00 | +1.00 | +0.42 | +1.00 | −0.03 |
| 36 | Udyr | +0.86 | +1.00 | +1.00 | +1.00 | +0.08 | +1.00 | +0.98 |
| 37 | Neeko | +0.86 | +1.00 | +1.00 | +1.00 | +0.39 | +1.00 | +0.03 |
| 38 | Akshan | +0.86 | +1.00 | +1.00 | +1.00 | +0.35 | +1.00 | +0.12 |
| 39 | Zeri | +0.86 | +1.00 | +1.00 | +1.00 | +0.08 | +1.00 | +0.93 |
| 40 | Garen | +0.86 | +1.00 | +1.00 | +1.00 | +0.43 | – | +0.13 |
| 41 | Jax | +0.86 | +1.00 | +1.00 | +1.00 | +0.14 | +1.00 | +0.72 |
| 42 | Smolder | +0.86 | +1.00 | +1.00 | +1.00 | +0.39 | +1.00 | −0.02 |
| 43 | Twitch | +0.86 | +1.00 | +1.00 | +1.00 | +0.37 | +1.00 | +0.01 |
| 44 | Ziggs | +0.86 | +1.00 | +1.00 | +1.00 | +0.29 | +1.00 | +0.25 |
| 45 | Trundle | +0.86 | +1.00 | +1.00 | +1.00 | +0.05 | +1.00 | +0.96 |
| 46 | Milio | +0.85 | +1.00 | +1.00 | +1.00 | +0.38 | +1.00 | −0.05 |
| 47 | Zed | +0.85 | +1.00 | +1.00 | +1.00 | +0.11 | +1.00 | +0.75 |
| 48 | Vayne | +0.85 | +1.00 | +1.00 | +1.00 | +0.26 | +1.00 | +0.30 |
| 49 | Yasuo | +0.85 | +1.00 | +1.00 | +1.00 | +0.19 | +1.00 | +0.49 |
| 50 | Kha'Zix | +0.85 | +1.00 | +1.00 | +1.00 | +0.06 | +1.00 | +0.90 |
| 51 | Diana | +0.85 | +1.00 | +1.00 | +1.00 | +0.22 | +1.00 | +0.40 |
| 52 | Lee Sin | +0.85 | +1.00 | +1.00 | +1.00 | +0.16 | +1.00 | +0.55 |
| 53 | Camille | +0.85 | +1.00 | +1.00 | +1.00 | +0.11 | – | +1.00 |
| 54 | Kalista | +0.85 | +1.00 | +1.00 | +1.00 | +0.35 | +1.00 | −0.04 |
| 55 | Naafiri | +0.85 | +1.00 | +1.00 | +1.00 | +0.17 | – | +0.79 |
| 56 | Sona | +0.85 | +1.00 | +1.00 | +1.00 | +0.25 | +1.00 | +0.25 |
| 57 | Gangplank | +0.85 | +1.00 | +1.00 | +1.00 | +0.26 | +1.00 | +0.23 |
| 58 | Hecarim | +0.85 | +1.00 | +1.00 | +1.00 | +0.22 | +1.00 | +0.32 |
| 59 | Pantheon | +0.85 | +1.00 | +1.00 | +1.00 | +0.23 | +1.00 | +0.30 |
| 60 | Nocturne | +0.85 | +1.00 | +1.00 | +1.00 | +0.00 | +1.00 | +0.96 |
| 61 | Tristana | +0.85 | +1.00 | +1.00 | +1.00 | +0.30 | +1.00 | +0.07 |
| 62 | Xin Zhao | +0.85 | +1.00 | +1.00 | +1.00 | +0.27 | +1.00 | +0.15 |
| 63 | Nautilus | +0.85 | +1.00 | +1.00 | +1.00 | +0.27 | – | +0.47 |
| 64 | Orianna | +0.85 | +1.00 | +1.00 | +1.00 | +0.32 | +1.00 | +0.00 |
| 65 | Xayah | +0.85 | +1.00 | +1.00 | +1.00 | +0.33 | +1.00 | −0.05 |
| 66 | Jhin | +0.85 | +1.00 | +1.00 | +1.00 | +0.31 | +1.00 | +0.01 |
| 67 | Lulu | +0.85 | +1.00 | +1.00 | +1.00 | +0.31 | +1.00 | −0.01 |
| 68 | Gnar | +0.85 | +1.00 | +1.00 | +1.00 | +0.33 | +1.00 | −0.08 |
| 69 | Zaahen | +0.84 | +1.00 | +1.00 | +1.00 | +0.25 | +1.00 | +0.14 |
| 70 | Lux | +0.84 | +1.00 | +1.00 | +1.00 | +0.26 | +1.00 | +0.10 |
| 71 | Wukong | +0.84 | +1.00 | +1.00 | +1.00 | +0.33 | – | +0.19 |
| 72 | Aurora | +0.84 | +1.00 | +1.00 | +1.00 | +0.20 | +1.00 | +0.25 |
| 73 | Morgana | +0.84 | +1.00 | +1.00 | +1.00 | +0.30 | +1.00 | −0.07 |
| 74 | Senna | +0.84 | +1.00 | +1.00 | +1.00 | +0.24 | +1.00 | +0.12 |
| 75 | Kennen | +0.84 | +1.00 | +1.00 | +1.00 | +0.19 | +1.00 | +0.26 |
| 76 | Rumble | +0.84 | +1.00 | +1.00 | +1.00 | +0.15 | +1.00 | +0.39 |
| 77 | Sivir | +0.84 | +1.00 | +1.00 | +1.00 | +0.23 | +1.00 | +0.13 |
| 78 | Dr. Mundo | +0.84 | +1.00 | +1.00 | +1.00 | +0.13 | +1.00 | +0.44 |
| 79 | Nunu & Willump | +0.84 | +1.00 | +1.00 | +1.00 | +0.24 | +1.00 | +0.09 |
| 80 | Janna | +0.84 | +1.00 | +1.00 | +1.00 | +0.28 | +1.00 | −0.03 |
| 81 | Lillia | +0.84 | +1.00 | +1.00 | +1.00 | +0.15 | +1.00 | +0.35 |
| 82 | Rell | +0.84 | +1.00 | +1.00 | +1.00 | +0.17 | +1.00 | +0.28 |
| 83 | Mordekaiser | +0.84 | +1.00 | +1.00 | +1.00 | +0.20 | – | +0.49 |
| 84 | Annie | +0.84 | +1.00 | +1.00 | +1.00 | +0.18 | +1.00 | +0.23 |
| 85 | Irelia | +0.84 | +1.00 | +1.00 | +1.00 | +0.20 | – | +0.47 |
| 86 | Kindred | +0.84 | +1.00 | +1.00 | +1.00 | +0.22 | +1.00 | +0.07 |
| 87 | K'Sante | +0.84 | +1.00 | +1.00 | +1.00 | +0.47 | – | −0.35 |
| 88 | Kayn | +0.84 | +1.00 | +1.00 | +1.00 | +0.17 | – | +0.56 |
| 89 | Volibear | +0.84 | +1.00 | +1.00 | +1.00 | +0.08 | – | +0.82 |
| 90 | Draven | +0.84 | +1.00 | +1.00 | +1.00 | +0.23 | +1.00 | +0.05 |
| 91 | Corki | +0.84 | +1.00 | +1.00 | +1.00 | +0.27 | +1.00 | −0.09 |
| 92 | Urgot | +0.84 | +1.00 | +1.00 | +1.00 | +0.30 | +1.00 | −0.18 |
| 93 | Shaco | +0.84 | +1.00 | +1.00 | +1.00 | +0.22 | +1.00 | +0.06 |
| 94 | Varus | +0.84 | +1.00 | +1.00 | +1.00 | +0.23 | +1.00 | +0.02 |
| 95 | Ryze | +0.84 | +1.00 | +1.00 | +1.00 | +0.26 | +1.00 | −0.06 |
| 96 | Maokai | +0.84 | +1.00 | +1.00 | +1.00 | +0.26 | – | +0.26 |
| 97 | Gragas | +0.84 | +1.00 | +1.00 | +1.00 | +0.13 | – | +0.64 |
| 98 | Amumu | +0.83 | +1.00 | +1.00 | +1.00 | +0.16 | – | +0.54 |
| 99 | Illaoi | +0.83 | +1.00 | +1.00 | +1.00 | +0.20 | +1.00 | +0.10 |
| 100 | Karma | +0.83 | +1.00 | +1.00 | +1.00 | +0.22 | +1.00 | +0.02 |
| 101 | Ornn | +0.83 | +1.00 | +1.00 | +1.00 | +0.33 | – | +0.03 |
| 102 | Samira | +0.83 | +1.00 | +1.00 | +1.00 | +0.23 | +1.00 | −0.01 |
| 103 | Brand | +0.83 | +1.00 | +1.00 | +1.00 | +0.22 | +1.00 | −0.01 |
| 104 | Viktor | +0.83 | +1.00 | +1.00 | +1.00 | +0.21 | +1.00 | +0.02 |
| 105 | Fizz | +0.83 | +1.00 | +1.00 | +1.00 | +0.17 | – | +0.47 |
| 106 | Swain | +0.83 | +1.00 | +1.00 | +1.00 | +0.21 | +1.00 | +0.00 |
| 107 | Kassadin | +0.83 | +1.00 | +1.00 | +1.00 | +0.10 | – | +0.64 |
| 108 | Tahm Kench | +0.83 | +1.00 | +1.00 | +1.00 | +0.31 | – | +0.02 |
| 109 | Shen | +0.83 | +1.00 | +1.00 | +1.00 | +0.17 | – | +0.44 |
| 110 | Cho'Gath | +0.83 | +1.00 | +1.00 | +1.00 | +0.23 | +1.00 | −0.11 |
| 111 | Yone | +0.83 | +1.00 | +1.00 | +1.00 | +0.18 | +1.00 | +0.04 |
| 112 | Azir | +0.83 | +1.00 | +1.00 | +1.00 | +0.17 | +1.00 | +0.06 |
| 113 | Zyra | +0.83 | +1.00 | +1.00 | +1.00 | +0.18 | +1.00 | +0.02 |
| 114 | Vex | +0.83 | +1.00 | +1.00 | +1.00 | +0.18 | +1.00 | +0.01 |
| 115 | Aatrox | +0.83 | +1.00 | +1.00 | +1.00 | +0.17 | +1.00 | +0.02 |
| 116 | Sejuani | +0.83 | +1.00 | +1.00 | +1.00 | +0.13 | – | +0.50 |
| 117 | Hwei | +0.83 | +1.00 | +1.00 | +1.00 | +0.18 | +1.00 | −0.01 |
| 118 | Lissandra | +0.83 | +1.00 | +1.00 | +1.00 | +0.20 | +1.00 | −0.06 |
| 119 | Ahri | +0.83 | +1.00 | +1.00 | +1.00 | +0.14 | +1.00 | +0.09 |
| 120 | Sett | +0.83 | +1.00 | +1.00 | +1.00 | +0.13 | – | +0.47 |
| 121 | Nami | +0.83 | +1.00 | +1.00 | +1.00 | +0.17 | +1.00 | +0.00 |
| 122 | Twisted Fate | +0.83 | +1.00 | +1.00 | +1.00 | +0.25 | +1.00 | −0.23 |
| 123 | Leona | +0.83 | +1.00 | +1.00 | +1.00 | +0.12 | – | +0.50 |
| 124 | Ezreal | +0.82 | +1.00 | +1.00 | +1.00 | +0.17 | +1.00 | +0.00 |
| 125 | Renekton | +0.82 | +1.00 | +1.00 | +1.00 | +0.14 | +1.00 | +0.09 |
| 126 | Quinn | +0.82 | +1.00 | +1.00 | +1.00 | +0.19 | +1.00 | −0.07 |
| 127 | Ivern | +0.82 | +1.00 | +1.00 | +1.00 | +0.14 | +1.00 | +0.06 |
| 128 | Veigar | +0.82 | +1.00 | +1.00 | +1.00 | +0.17 | +1.00 | −0.02 |
| 129 | Zoe | +0.82 | +1.00 | +1.00 | +1.00 | +0.14 | +1.00 | +0.02 |
| 130 | Jinx | +0.82 | +1.00 | +0.94 | +1.00 | +0.27 | +1.00 | −0.04 |
| 131 | Soraka | +0.82 | +1.00 | +1.00 | +1.00 | +0.13 | +1.00 | +0.03 |
| 132 | Olaf | +0.82 | +1.00 | +1.00 | +1.00 | +0.14 | +1.00 | +0.01 |
| 133 | Blitzcrank | +0.82 | +1.00 | +1.00 | +1.00 | +0.20 | – | +0.17 |
| 134 | Nidalee | +0.82 | +1.00 | +1.00 | +1.00 | +0.15 | +1.00 | −0.06 |
| 135 | Elise | +0.82 | +1.00 | +1.00 | +1.00 | +0.12 | +1.00 | +0.04 |
| 136 | Kai'Sa | +0.82 | +1.00 | +1.00 | +1.00 | +0.15 | +1.00 | −0.07 |
| 137 | Zilean | +0.82 | +1.00 | +1.00 | +1.00 | +0.13 | +1.00 | +0.00 |
| 138 | Syndra | +0.82 | +1.00 | +1.00 | +1.00 | +0.20 | +1.00 | −0.23 |
| 139 | LeBlanc | +0.82 | +1.00 | +1.00 | +1.00 | +0.13 | +1.00 | −0.02 |
| 140 | Zac | +0.82 | +1.00 | +1.00 | +1.00 | +0.14 | – | +0.29 |
| 141 | Rammus | +0.82 | +1.00 | +1.00 | +1.00 | +0.00 | – | +0.68 |
| 142 | Darius | +0.82 | +1.00 | +1.00 | +1.00 | +0.11 | – | +0.34 |
| 143 | Briar | +0.81 | +1.00 | +1.00 | +1.00 | +0.13 | – | +0.23 |
| 144 | Anivia | +0.81 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | +0.16 |
| 145 | Ekko | +0.81 | +1.00 | +1.00 | +1.00 | +0.18 | – | +0.00 |
| 146 | Bard | +0.81 | +0.98 | +1.00 | +1.00 | +0.12 | +1.00 | −0.10 |
| 147 | Talon | +0.81 | +1.00 | +1.00 | +1.00 | +0.06 | – | +0.34 |
| 148 | Malzahar | +0.81 | +1.00 | +1.00 | +1.00 | +0.09 | +1.00 | −0.13 |
| 149 | Galio | +0.80 | +1.00 | +1.00 | +1.00 | +0.15 | – | −0.02 |
| 150 | Akali | +0.80 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | +0.06 |
| 151 | Vladimir | +0.80 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | +0.08 |
| 152 | Rek'Sai | +0.79 | +1.00 | +1.00 | +1.00 | +0.09 | – | +0.03 |
| 153 | Taric | +0.79 | +1.00 | +1.00 | +1.00 | +0.04 | – | +0.15 |
| 154 | Alistar | +0.79 | +1.00 | +1.00 | +1.00 | +0.05 | – | +0.09 |
| 155 | Skarner | +0.79 | +1.00 | +1.00 | +1.00 | +0.05 | – | +0.02 |
| 156 | Braum | +0.79 | +1.00 | +1.00 | +1.00 | +0.03 | – | +0.09 |
| 157 | Vi | +0.78 | +1.00 | +1.00 | +1.00 | +0.05 | – | −0.04 |
| 158 | Locke | +0.78 | +1.00 | +0.85 | +1.00 | +0.08 | – | +0.57 |
| 159 | Seraphine | +0.76 | +1.00 | +1.00 | +1.00 | +0.43 | +0.00 | −0.09 |
| 160 | Caitlyn | +0.64 | +1.00 | +0.85 | +1.00 | +0.24 | −0.60 | −0.04 |
| 161 | Singed | +0.61 | +1.00 | +1.00 | +1.00 | +0.06 | −1.00 | +0.00 |
| 162 | Thresh | +0.53 | +1.00 | +1.00 | −0.26 | +0.20 | +0.48 | −0.04 |
| 163 | Xerath | +0.40 | −0.20 | +1.00 | +1.00 | +0.14 | −0.21 | −0.03 |
| 164 | Renata Glasc | +0.36 | +0.98 | −0.84 | +1.00 | +0.23 | +1.00 | −0.16 |
| 165 | Fiddlesticks | +0.34 | +1.00 | +1.00 | −1.00 | +0.17 | +0.00 | +0.19 |
| 166 | Karthus | +0.28 | +1.00 | +0.00 | +0.00 | +0.21 | +0.00 | −0.01 |
| 167 | Qiyana | +0.27 | +1.00 | −1.00 | +1.00 | +0.17 | – | +0.37 |
| 168 | Taliyah | −0.03 | +1.00 | −0.83 | −1.00 | +0.19 | +1.00 | −0.06 |
| 169 | Aurelion Sol | −0.54 | +0.00 | −1.00 | −1.00 | +0.05 | −1.00 | +0.03 |
| 170 | Evelynn | −0.74 | −1.00 | −1.00 | −1.00 | +0.13 | – | +0.29 |
| 171 | Katarina | −0.74 | −1.00 | −1.00 | −1.00 | +0.03 | – | +0.53 |
| 172 | Yuumi | −0.76 | −1.00 | −1.00 | −1.00 | +0.23 | −1.00 | +0.04 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Pyke's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Pyke's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Pyke` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Nocturne (net +1.76)

- **0.95** spell shield: Shroud of Darkness's spell shield blocks Pyke's Phantom Undertow. Spell shield for 1.5 s, long enough to use ahead of Phantom Undertow. A spell shield blocks only the first enemy ability that reaches it. (Nocturne W Shroud of Darkness → Pyke E Phantom Undertow)
- **0.90** spell shield: Shroud of Darkness's spell shield blocks Pyke's Death from Below. Spell shield for 1.5 s, long enough to use ahead of Death from Below. A spell shield blocks only the first enemy ability that reaches it. (Nocturne W Shroud of Darkness → Pyke R Death from Below)
- **0.56** spell shield: Shroud of Darkness's spell shield blocks Pyke's Bone Skewer. Spell shield for 1.5 s, long enough to use ahead of Bone Skewer. A spell shield blocks only the first enemy ability that reaches it. (Nocturne W Shroud of Darkness → Pyke Q Bone Skewer)

#### 2. Sivir (net +1.69)

- **0.90** spell shield: Spell Shield's spell shield blocks Pyke's Death from Below. Spell shield for 1.5 s, long enough to use ahead of Death from Below. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Pyke R Death from Below)
- **0.77** spell shield: Spell Shield's spell shield blocks Pyke's Phantom Undertow. Spell shield for 1.5 s, long enough to use ahead of Phantom Undertow. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Pyke E Phantom Undertow)
- **0.47** spell shield: Spell Shield's spell shield blocks Pyke's Bone Skewer. Spell shield for 1.5 s, long enough to use ahead of Bone Skewer. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Pyke Q Bone Skewer)

#### 3. Fizz (net +1.55)

- **0.90** untargetable: Playful makes Fizz untargetable, dodging Pyke's Death from Below. Untargetable for 0.75 s; Death from Below takes 0.5 s to land, enough to react. (Fizz E Playful → Pyke R Death from Below)
- **0.70** untargetable: Playful makes Fizz untargetable, dodging Pyke's Bone Skewer. Untargetable for 0.75 s; Bone Skewer takes 0.25 s to land, enough to react. (Fizz E Playful → Pyke Q Bone Skewer)
- **0.60** untargetable: Playful makes Fizz untargetable, dodging Pyke's Phantom Undertow. Untargetable for 0.75 s; Phantom Undertow lands within 0.18 s, faster than a 0.25 s reaction, so it needs prediction. (Fizz E Playful → Pyke E Phantom Undertow)

#### 4. Maokai (net +1.54)

- **0.90** untargetable: Twisted Advance makes Maokai untargetable, dodging Pyke's Death from Below. Untargetable for 1.4 s; Death from Below takes 0.5 s to land, enough to react. (Maokai W Twisted Advance → Pyke R Death from Below)
- **0.62** untargetable: Twisted Advance makes Maokai untargetable, dodging Pyke's Bone Skewer. Untargetable for 1.4 s; Bone Skewer takes 0.25 s to land, enough to react. (Maokai W Twisted Advance → Pyke Q Bone Skewer)
- **0.60** untargetable: Twisted Advance makes Maokai untargetable, dodging Pyke's Phantom Undertow. Untargetable for 1.4 s; Phantom Undertow lands within 0.18 s, faster than a 0.25 s reaction, so it needs prediction. (Maokai W Twisted Advance → Pyke E Phantom Undertow)

#### 5. Zaahen (net +1.51)

- **0.72** death prevention: Cultivation of War allows Zaahen to resurrect after fatal damage from Pyke's Death from Below. Cultivation of War lasts 4 s on a ? cooldown. Only after taking fatal damage. (Zaahen I Cultivation of War → Pyke R Death from Below)
- **0.32** cc immunity: Grim Deliverance makes Zaahen immune to Pyke's Bone Skewer (airborne, slow). Immune for ?; Bone Skewer takes 0.25 s to land, enough to react. (Zaahen R Grim Deliverance → Pyke Q Bone Skewer)
- **0.29** cc immunity: Grim Deliverance makes Zaahen immune to Pyke's Phantom Undertow (stun). Immune for ?; Phantom Undertow lands within 0.18 s, faster than a 0.25 s reaction, so it needs prediction. (Zaahen R Grim Deliverance → Pyke E Phantom Undertow)

#### 6. Kayle (net +1.49)

- **0.83** invulnerable: Divine Judgment makes Kayle invulnerable to Pyke's Death from Below. Invulnerable for 2.5 s, long enough to use ahead of Death from Below. (Kayle R Divine Judgment → Pyke R Death from Below)
- **0.67** death prevention: Pyke's Death from Below can't execute Kayle during Divine Judgment (invulnerable). Divine Judgment lasts 2.5 s on a 80 s cooldown. (Kayle R Divine Judgment → Pyke R Death from Below)
- **0.24** invulnerable: Divine Judgment makes Kayle invulnerable to Pyke's Phantom Undertow (its crowd control still applies). Invulnerable for 2.5 s, long enough to use ahead of Phantom Undertow. (Kayle R Divine Judgment → Pyke E Phantom Undertow)

#### 7. Braum (net +1.41)

- **1.00** projectile block: Unbreakable blocks Pyke's Phantom Undertow, a projectile. Unbreakable for 4 s, long enough to use ahead of Phantom Undertow. (Braum E Unbreakable → Pyke E Phantom Undertow)
- **0.35** projectile block: Unbreakable blocks part of Pyke's Bone Skewer, a projectile. Unbreakable for 4 s, long enough to use ahead of Bone Skewer. Only part of the ability is a projectile. Only the charged version of Bone Skewer will be intercepted. The following table refers for interactions while Pyke is locked out from the harpoon being in flight:
  - The lockout ends as soon as the missile fizzles from hitting a target or reaching maximum range, or being intercepted. (Braum E Unbreakable → Pyke Q Bone Skewer)
- **0.15** interrupt: Concussive Blows's stun interrupts Pyke's Bone Skewer (charge-up). Concussive Blows must land during the charge-up. Pyke can release Bone Skewer early instead of charging it fully. (Braum I Concussive Blows → Pyke Q Bone Skewer)

#### 8. Udyr (net +1.40)

- **1.00** cc immunity: Blazing Stampede makes Udyr immune to Pyke's Phantom Undertow (stun). Immune for 1.5 s, long enough to use ahead of Phantom Undertow. (Udyr E Blazing Stampede → Pyke E Phantom Undertow)
- **0.70** cc immunity: Blazing Stampede makes Udyr immune to Pyke's Bone Skewer (airborne, slow). Immune for 1.5 s, long enough to use ahead of Bone Skewer. (Udyr E Blazing Stampede → Pyke Q Bone Skewer)
- **0.18** interrupt: Blazing Stampede's stun interrupts Pyke's Bone Skewer (charge-up). Blazing Stampede must land during the charge-up. Pyke can release Bone Skewer early instead of charging it fully. (Udyr E Blazing Stampede → Pyke Q Bone Skewer)

#### 9. Bard (net +1.38)

- **0.83** untargetable: Tempered Fate makes Bard untargetable, dodging Pyke's Death from Below. Untargetable for 2.5 s, long enough to use ahead of Death from Below. (Bard R Tempered Fate → Pyke R Death from Below)
- **0.48** untargetable: Tempered Fate makes Bard untargetable, dodging Pyke's Phantom Undertow. Untargetable for 2.5 s, long enough to use ahead of Phantom Undertow. (Bard R Tempered Fate → Pyke E Phantom Undertow)
- **0.32** untargetable: Tempered Fate makes Bard untargetable, dodging Pyke's Bone Skewer. Untargetable for 2.5 s, long enough to use ahead of Bone Skewer. (Bard R Tempered Fate → Pyke Q Bone Skewer)

#### 10. Vladimir (net +1.37)

- **0.90** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Pyke's Death from Below. Untargetable for 2 s, long enough to use ahead of Death from Below. (Vladimir W Sanguine Pool → Pyke R Death from Below)
- **0.81** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Pyke's Phantom Undertow. Untargetable for 2 s, long enough to use ahead of Phantom Undertow. (Vladimir W Sanguine Pool → Pyke E Phantom Undertow)
- **0.49** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Pyke's Bone Skewer. Untargetable for 2 s, long enough to use ahead of Bone Skewer. (Vladimir W Sanguine Pool → Pyke Q Bone Skewer)
- Watch out: Bone Skewer's airborne interrupts Vladimir's Tides of Blood (charge-up).

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Nocturne | +1.76 | 1.76 | 0.00 |  |
| 2 | Sivir | +1.69 | 1.69 | 0.00 |  |
| 3 | Fizz | +1.55 | 1.55 | 0.00 |  |
| 4 | Maokai | +1.54 | 1.54 | 0.00 |  |
| 5 | Zaahen | +1.51 | 1.51 | 0.00 |  |
| 6 | Kayle | +1.49 | 1.49 | 0.00 |  |
| 7 | Braum | +1.41 | 1.41 | 0.00 | projectile block (Unbreakable) |
| 8 | Udyr | +1.40 | 1.40 | 0.00 |  |
| 9 | Bard | +1.38 | 1.38 | 0.00 |  |
| 10 | Vladimir | +1.37 | 1.54 | 0.17 |  |
| 11 | Fiora | +1.35 | 1.35 | 0.00 |  |
| 12 | Rek'Sai | +1.35 | 1.35 | 0.00 |  |
| 13 | Lissandra | +1.33 | 1.33 | 0.00 |  |
| 14 | Xin Zhao | +1.30 | 1.30 | 0.00 |  |
| 15 | Morgana | +1.29 | 1.29 | 0.00 |  |
| 16 | Xayah | +1.29 | 1.29 | 0.00 |  |
| 17 | Rengar | +1.27 | 1.27 | 0.00 |  |
| 18 | Gwen | +1.25 | 1.25 | 0.00 |  |
| 19 | Yasuo | +1.25 | 1.25 | 0.00 | projectile block (Wind Wall) |
| 20 | Evelynn | +1.21 | 1.21 | 0.00 |  |
| 21 | Shaco | +1.19 | 1.19 | 0.00 |  |
| 22 | Camille | +1.17 | 1.17 | 0.00 |  |
| 23 | Aurora | +1.16 | 1.16 | 0.00 |  |
| 24 | Zilean | +1.12 | 1.12 | 0.00 |  |
| 25 | Singed | +1.07 | 1.07 | 0.00 | grounding (Mega Adhesive), grounding (Mega Adhesive) |
| 26 | Zed | +0.97 | 0.97 | 0.00 |  |
| 27 | Hwei | +0.95 | 0.95 | 0.00 | dash stop (Grim Visage) |
| 28 | Cassiopeia | +0.93 | 0.93 | 0.00 | grounding (Miasma), grounding (Miasma) |
| 29 | Master Yi | +0.92 | 1.36 | 0.44 |  |
| 30 | Gangplank | +0.91 | 0.91 | 0.00 |  |
| 31 | Milio | +0.91 | 0.91 | 0.00 |  |
| 32 | Kled | +0.90 | 0.90 | 0.00 |  |
| 33 | Anivia | +0.87 | 0.87 | 0.00 |  |
| 34 | Kindred | +0.83 | 0.83 | 0.00 |  |
| 35 | Alistar | +0.82 | 0.82 | 0.00 |  |
| 36 | Vex | +0.80 | 0.80 | 0.00 | dash stop (Doom 'n Gloom) |
| 37 | Viktor | +0.80 | 0.80 | 0.00 | dash stop (Gravity Field) |
| 38 | Yuumi | +0.78 | 1.60 | 0.82 |  |
| 39 | Lulu | +0.76 | 0.76 | 0.00 |  |
| 40 | Samira | +0.72 | 0.72 | 0.00 | projectile block (Blade Whirl) |
| 41 | Kalista | +0.71 | 0.71 | 0.00 |  |
| 42 | Ahri | +0.70 | 0.70 | 0.00 | dash stop (Charm) |
| 43 | Mel | +0.70 | 0.70 | 0.00 | projectile block (Rebuttal) |
| 44 | Rell | +0.69 | 0.69 | 0.00 |  |
| 45 | Jinx | +0.68 | 0.68 | 0.00 | dash stop (Flame Chompers!) |
| 46 | Tryndamere | +0.67 | 0.67 | 0.00 |  |
| 47 | Veigar | +0.67 | 0.67 | 0.00 | dash stop (Event Horizon) |
| 48 | Garen | +0.65 | 0.65 | 0.00 |  |
| 49 | Olaf | +0.64 | 0.64 | 0.00 |  |
| 50 | Sion | +0.60 | 0.88 | 0.28 |  |
| 51 | Teemo | +0.59 | 0.59 | 0.00 |  |
| 52 | Yone | +0.53 | 0.53 | 0.00 |  |
| 53 | Renata Glasc | +0.52 | 0.52 | 0.00 |  |
| 54 | Malzahar | +0.50 | 1.30 | 0.80 |  |
| 55 | Heimerdinger | +0.50 | 0.50 | 0.00 |  |
| 56 | Gnar | +0.49 | 0.49 | 0.00 |  |
| 57 | Thresh | +0.49 | 0.49 | 0.00 |  |
| 58 | K'Sante | +0.48 | 0.48 | 0.00 |  |
| 59 | Elise | +0.43 | 0.43 | 0.00 |  |
| 60 | Vayne | +0.43 | 0.43 | 0.00 |  |
| 61 | Amumu | +0.41 | 0.41 | 0.00 |  |
| 62 | Blitzcrank | +0.41 | 0.41 | 0.00 |  |
| 63 | Nami | +0.41 | 0.41 | 0.00 |  |
| 64 | Nilah | +0.41 | 0.41 | 0.00 |  |
| 65 | Seraphine | +0.41 | 0.41 | 0.00 |  |
| 66 | Sejuani | +0.40 | 0.40 | 0.00 |  |
| 67 | Jax | +0.39 | 0.39 | 0.00 |  |
| 68 | Pantheon | +0.38 | 1.38 | 1.00 |  |
| 69 | Draven | +0.38 | 0.38 | 0.00 |  |
| 70 | Urgot | +0.37 | 0.37 | 0.00 |  |
| 71 | Poppy | +0.36 | 0.76 | 0.40 | dash stop (Steadfast Presence) |
| 72 | Karma | +0.36 | 0.36 | 0.00 |  |
| 73 | Kai'Sa | +0.35 | 0.35 | 0.00 |  |
| 74 | Sona | +0.35 | 0.35 | 0.00 |  |
| 75 | Zoe | +0.35 | 0.35 | 0.00 |  |
| 76 | Zyra | +0.35 | 0.35 | 0.00 |  |
| 77 | Kayn | +0.34 | 1.24 | 0.90 |  |
| 78 | Cho'Gath | +0.34 | 0.34 | 0.00 |  |
| 79 | Jayce | +0.34 | 0.34 | 0.00 |  |
| 80 | Kennen | +0.34 | 0.34 | 0.00 |  |
| 81 | Aphelios | +0.33 | 0.33 | 0.00 |  |
| 82 | Brand | +0.33 | 0.33 | 0.00 |  |
| 83 | Ornn | +0.33 | 0.33 | 0.00 |  |
| 84 | Ashe | +0.32 | 0.32 | 0.00 |  |
| 85 | Mordekaiser | +0.32 | 0.32 | 0.00 |  |
| 86 | Sett | +0.32 | 0.32 | 0.00 |  |
| 87 | Tristana | +0.32 | 0.32 | 0.00 |  |
| 88 | Ziggs | +0.32 | 0.32 | 0.00 |  |
| 89 | Malphite | +0.31 | 0.31 | 0.00 |  |
| 90 | Riven | +0.31 | 0.31 | 0.00 |  |
| 91 | Skarner | +0.31 | 0.31 | 0.00 |  |
| 92 | Zac | +0.30 | 1.25 | 0.95 | dash stop (Stretching Strikes) |
| 93 | Annie | +0.30 | 0.30 | 0.00 |  |
| 94 | Lee Sin | +0.30 | 0.30 | 0.00 |  |
| 95 | Nidalee | +0.30 | 0.30 | 0.00 |  |
| 96 | Rakan | +0.30 | 0.30 | 0.00 |  |
| 97 | Soraka | +0.30 | 0.30 | 0.00 |  |
| 98 | Aatrox | +0.29 | 0.29 | 0.00 |  |
| 99 | Nasus | +0.29 | 0.29 | 0.00 |  |
| 100 | Twitch | +0.29 | 0.29 | 0.00 |  |
| 101 | Zeri | +0.29 | 0.29 | 0.00 |  |
| 102 | Swain | +0.28 | 0.28 | 0.00 |  |
| 103 | Syndra | +0.28 | 0.28 | 0.00 |  |
| 104 | Azir | +0.26 | 0.26 | 0.00 |  |
| 105 | Leona | +0.26 | 0.26 | 0.00 |  |
| 106 | Sylas | +0.26 | 0.26 | 0.00 |  |
| 107 | LeBlanc | +0.25 | 0.25 | 0.00 |  |
| 108 | Orianna | +0.25 | 0.25 | 0.00 |  |
| 109 | Yunara | +0.24 | 0.24 | 0.00 |  |
| 110 | Neeko | +0.23 | 0.23 | 0.00 |  |
| 111 | Corki | +0.22 | 0.22 | 0.00 |  |
| 112 | Ezreal | +0.22 | 0.22 | 0.00 |  |
| 113 | Senna | +0.22 | 0.22 | 0.00 |  |
| 114 | Smolder | +0.22 | 0.22 | 0.00 |  |
| 115 | Volibear | +0.22 | 0.22 | 0.00 |  |
| 116 | Aurelion Sol | +0.21 | 0.38 | 0.17 |  |
| 117 | Lux | +0.19 | 0.19 | 0.00 |  |
| 118 | Shyvana | +0.19 | 0.19 | 0.00 |  |
| 119 | Bel'Veth | +0.18 | 0.18 | 0.00 |  |
| 120 | Illaoi | +0.18 | 0.18 | 0.00 |  |
| 121 | Kassadin | +0.18 | 0.18 | 0.00 |  |
| 122 | Renekton | +0.18 | 0.18 | 0.00 |  |
| 123 | Kog'Maw | +0.17 | 0.17 | 0.00 |  |
| 124 | Ambessa | +0.15 | 0.15 | 0.00 |  |
| 125 | Briar | +0.15 | 0.15 | 0.00 |  |
| 126 | Graves | +0.15 | 0.15 | 0.00 |  |
| 127 | Irelia | +0.15 | 0.15 | 0.00 |  |
| 128 | Lillia | +0.14 | 0.14 | 0.00 |  |
| 129 | Taric | +0.14 | 0.14 | 0.00 |  |
| 130 | Yorick | +0.14 | 0.14 | 0.00 |  |
| 131 | Trundle | +0.13 | 0.13 | 0.00 |  |
| 132 | Darius | +0.12 | 0.12 | 0.00 |  |
| 133 | Hecarim | +0.12 | 0.12 | 0.00 |  |
| 134 | Jarvan IV | +0.12 | 0.12 | 0.00 |  |
| 135 | Akali | +0.11 | 0.11 | 0.00 |  |
| 136 | Varus | +0.08 | 0.30 | 0.22 |  |
| 137 | Diana | +0.08 | 0.08 | 0.00 |  |
| 138 | Wukong | +0.08 | 0.08 | 0.00 |  |
| 139 | Nautilus | +0.08 | 0.08 | 0.00 |  |
| 140 | Qiyana | +0.08 | 0.08 | 0.00 |  |
| 141 | Rammus | +0.06 | 0.61 | 0.55 |  |
| 142 | Quinn | +0.04 | 0.42 | 0.38 |  |
| 143 | Dr. Mundo | 0.00 | 0.00 | 0.00 |  |
| 144 | Ekko | 0.00 | 0.00 | 0.00 |  |
| 145 | Kha'Zix | 0.00 | 0.00 | 0.00 |  |
| 146 | Locke | 0.00 | 0.00 | 0.00 |  |
| 147 | Rumble | 0.00 | 0.00 | 0.00 |  |
| 148 | Talon | 0.00 | 0.00 | 0.00 |  |
| 149 | Caitlyn | -0.10 | 0.46 | 0.56 |  |
| 150 | Gragas | -0.10 | 0.22 | 0.32 |  |
| 151 | Twisted Fate | -0.14 | 0.56 | 0.70 |  |
| 152 | Viego | -0.16 | 0.30 | 0.46 |  |
| 153 | Ivern | -0.17 | 0.12 | 0.29 |  |
| 154 | Akshan | -0.24 | 0.32 | 0.56 |  |
| 155 | Vel'Koz | -0.24 | 0.32 | 0.56 |  |
| 156 | Fiddlesticks | -0.26 | 0.65 | 0.91 |  |
| 157 | Xerath | -0.33 | 0.32 | 0.65 |  |
| 158 | Lucian | -0.34 | 0.22 | 0.56 |  |
| 159 | Miss Fortune | -0.34 | 0.22 | 0.56 |  |
| 160 | Janna | -0.35 | 0.45 | 0.80 |  |
| 161 | Jhin | -0.38 | 0.18 | 0.56 |  |
| 162 | Taliyah | -0.40 | 0.56 | 0.96 |  |
| 163 | Vi | -0.44 | 0.35 | 0.79 |  |
| 164 | Karthus | -0.44 | 0.12 | 0.56 |  |
| 165 | Katarina | -0.44 | 0.12 | 0.56 |  |
| 166 | Shen | -0.46 | 0.44 | 0.90 |  |
| 167 | Warwick | -0.54 | 0.78 | 1.32 |  |
| 168 | Ryze | -0.54 | 0.16 | 0.70 |  |
| 169 | Tahm Kench | -0.59 | 0.41 | 1.00 |  |
| 170 | Nunu & Willump | -0.75 | 0.23 | 0.98 |  |
| 171 | Galio | -0.79 | 0.39 | 1.18 |  |
| 172 | Naafiri | -0.79 | 0.11 | 0.90 |  |

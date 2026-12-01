# Counters to Lucian (patch 26.21)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Lucian: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Lucian wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Lucian --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Poppy | +0.86 | +1.00 | +1.00 | +1.00 | +0.24 | +1.00 | +0.48 |
| 2 | Ashe | +0.85 | +1.00 | +1.00 | +1.00 | +0.26 | +1.00 | +0.18 |
| 3 | Master Yi | +0.84 | +1.00 | +1.00 | +1.00 | +0.00 | +1.00 | +0.77 |
| 4 | Malphite | +0.84 | +1.00 | +1.00 | +1.00 | +0.05 | +1.00 | +0.61 |
| 5 | Udyr | +0.83 | +1.00 | +1.00 | +1.00 | −0.10 | +1.00 | +0.95 |
| 6 | Maokai | +0.83 | +1.00 | +1.00 | +1.00 | +0.24 | +1.00 | −0.09 |
| 7 | Pantheon | +0.82 | +1.00 | +1.00 | +1.00 | +0.12 | +1.00 | +0.11 |
| 8 | Jax | +0.82 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | +0.30 |
| 9 | Annie | +0.82 | +1.00 | +1.00 | +1.00 | +0.13 | +1.00 | −0.06 |
| 10 | Yasuo | +0.81 | +1.00 | +0.94 | +1.00 | +0.11 | +0.99 | +0.26 |
| 11 | Trundle | +0.81 | +1.00 | +1.00 | +1.00 | −0.20 | +1.00 | +0.79 |
| 12 | Fizz | +0.81 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | +0.20 |
| 13 | Teemo | +0.80 | +1.00 | +1.00 | +1.00 | +0.15 | – | +0.02 |
| 14 | Nasus | +0.80 | +1.00 | +1.00 | +1.00 | −0.08 | +1.00 | +0.31 |
| 15 | Tryndamere | +0.80 | +1.00 | +1.00 | +1.00 | −0.16 | +1.00 | +0.51 |
| 16 | Gragas | +0.80 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | +0.15 |
| 17 | Ziggs | +0.80 | +1.00 | +1.00 | +1.00 | +0.17 | – | −0.11 |
| 18 | Shyvana | +0.80 | +1.00 | +1.00 | +1.00 | −0.12 | +1.00 | +0.33 |
| 19 | Nocturne | +0.79 | +1.00 | +1.00 | +1.00 | −0.18 | +1.00 | +0.43 |
| 20 | Heimerdinger | +0.79 | +1.00 | +1.00 | +1.00 | +0.11 | – | −0.03 |
| 21 | Fiora | +0.79 | +1.00 | +1.00 | +1.00 | −0.17 | +1.00 | +0.36 |
| 22 | Gangplank | +0.79 | +1.00 | +1.00 | +1.00 | +0.05 | +1.00 | −0.30 |
| 23 | Gwen | +0.79 | +1.00 | +1.00 | +1.00 | −0.27 | +1.00 | +0.66 |
| 24 | Garen | +0.79 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | −0.29 |
| 25 | Kayle | +0.79 | +1.00 | +1.00 | +1.00 | +0.09 | +1.00 | −0.49 |
| 26 | Kog'Maw | +0.79 | +1.00 | +1.00 | +1.00 | +0.09 | – | −0.08 |
| 27 | K'Sante | +0.79 | +1.00 | +1.00 | +1.00 | +0.00 | +1.00 | −0.24 |
| 28 | Cassiopeia | +0.79 | +1.00 | +1.00 | +1.00 | +0.12 | – | −0.17 |
| 29 | Vayne | +0.79 | +1.00 | +1.00 | +1.00 | +0.08 | – | −0.09 |
| 30 | Zaahen | +0.78 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | −0.27 |
| 31 | Yorick | +0.78 | +1.00 | +1.00 | +1.00 | −0.13 | +1.00 | +0.05 |
| 32 | Lulu | +0.78 | +1.00 | +1.00 | +1.00 | +0.03 | – | −0.04 |
| 33 | Aphelios | +0.78 | +1.00 | +1.00 | +1.00 | +0.16 | – | −0.46 |
| 34 | Orianna | +0.78 | +1.00 | +1.00 | +1.00 | +0.11 | – | −0.31 |
| 35 | Twisted Fate | +0.78 | +1.00 | +1.00 | +1.00 | +0.08 | – | −0.24 |
| 36 | Azir | +0.78 | +1.00 | +1.00 | +1.00 | +0.00 | – | −0.02 |
| 37 | Tristana | +0.77 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | −0.50 |
| 38 | Xayah | +0.77 | +1.00 | +1.00 | +1.00 | +0.10 | – | −0.42 |
| 39 | Dr. Mundo | +0.77 | +0.94 | +0.94 | +1.00 | −0.08 | +0.99 | +0.30 |
| 40 | Warwick | +0.77 | +1.00 | +1.00 | +1.00 | −0.32 | +1.00 | +0.36 |
| 41 | Samira | +0.76 | +1.00 | +1.00 | +1.00 | +0.04 | – | −0.36 |
| 42 | Ivern | +0.76 | +1.00 | +1.00 | +1.00 | −0.05 | – | −0.13 |
| 43 | Malzahar | +0.76 | +1.00 | +1.00 | +1.00 | +0.03 | – | −0.35 |
| 44 | Bel'Veth | +0.76 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | −0.52 |
| 45 | Kindred | +0.76 | +1.00 | +1.00 | +1.00 | −0.00 | – | −0.39 |
| 46 | Kai'Sa | +0.75 | +1.00 | +1.00 | +1.00 | −0.01 | – | −0.49 |
| 47 | Fiddlesticks | +0.75 | +1.00 | +1.00 | +1.00 | −0.05 | – | −0.42 |
| 48 | Nilah | +0.71 | +1.00 | +1.00 | +1.00 | +0.29 | +0.00 | −0.74 |
| 49 | Anivia | +0.69 | +1.00 | +1.00 | +1.00 | −0.10 | +0.12 | −0.05 |
| 50 | Brand | +0.67 | +0.92 | +0.84 | +0.85 | +0.04 | – | −0.33 |
| 51 | Camille | +0.63 | +1.00 | +1.00 | +1.00 | +0.00 | −1.00 | +0.52 |
| 52 | Riven | +0.63 | +1.00 | +1.00 | +1.00 | +0.13 | −1.00 | +0.13 |
| 53 | Kled | +0.62 | +1.00 | +1.00 | +1.00 | +0.07 | −1.00 | +0.27 |
| 54 | Zed | +0.62 | +1.00 | +1.00 | +1.00 | −0.16 | −1.00 | +0.81 |
| 55 | Ambessa | +0.61 | +1.00 | +1.00 | +1.00 | −0.05 | −1.00 | +0.45 |
| 56 | Sejuani | +0.61 | +1.00 | +1.00 | +1.00 | −0.04 | −1.00 | +0.40 |
| 57 | Rammus | +0.60 | +1.00 | +1.00 | +1.00 | −0.10 | −1.00 | +0.34 |
| 58 | Shen | +0.60 | +1.00 | +1.00 | +1.00 | +0.00 | −1.00 | −0.04 |
| 59 | Rek'Sai | +0.60 | +1.00 | +1.00 | +1.00 | −0.03 | −1.00 | +0.03 |
| 60 | Wukong | +0.59 | +1.00 | +1.00 | +1.00 | −0.24 | −1.00 | +0.59 |
| 61 | Renekton | +0.59 | +1.00 | +1.00 | +1.00 | −0.09 | −1.00 | +0.07 |
| 62 | Sett | +0.59 | +1.00 | +1.00 | +1.00 | +0.02 | −1.00 | −0.31 |
| 63 | Xin Zhao | +0.58 | +1.00 | +1.00 | +1.00 | −0.03 | −0.82 | −0.59 |
| 64 | Volibear | +0.58 | +1.00 | +1.00 | +1.00 | −0.09 | −1.00 | −0.08 |
| 65 | Viego | +0.58 | +1.00 | +1.00 | +1.00 | −0.05 | −1.00 | −0.29 |
| 66 | Illaoi | +0.58 | +1.00 | +1.00 | +1.00 | −0.06 | −0.88 | −0.55 |
| 67 | Vi | +0.57 | +1.00 | +1.00 | +1.00 | −0.07 | −1.00 | −0.36 |
| 68 | Yone | +0.56 | +1.00 | +1.00 | +1.00 | −0.12 | −1.00 | −0.45 |
| 69 | Olaf | +0.55 | +1.00 | +1.00 | +1.00 | −0.18 | −1.00 | −0.41 |
| 70 | Kennen | +0.53 | +1.00 | +1.00 | −0.04 | −0.07 | – | −0.03 |
| 71 | Neeko | +0.51 | +1.00 | +0.00 | +1.00 | +0.13 | – | −0.29 |
| 72 | Rengar | +0.49 | +1.00 | +1.00 | −1.00 | +0.41 | +1.00 | +0.51 |
| 73 | Braum | +0.47 | +0.73 | +0.84 | +0.97 | −0.06 | −1.00 | −0.20 |
| 74 | Sylas | +0.43 | +1.00 | +1.00 | −1.00 | +0.21 | +1.00 | −0.13 |
| 75 | Urgot | +0.41 | +0.32 | +0.94 | +1.00 | +0.13 | −1.00 | −0.44 |
| 76 | Jayce | +0.36 | +1.00 | −0.85 | +1.00 | +0.11 | +1.00 | +0.19 |
| 77 | Corki | +0.34 | +1.00 | +1.00 | −1.00 | +0.07 | – | −0.03 |
| 78 | Miss Fortune | +0.33 | +1.00 | +1.00 | −1.00 | +0.08 | – | −0.28 |
| 79 | Quinn | +0.29 | +1.00 | +1.00 | −1.00 | −0.08 | – | −0.55 |
| 80 | Darius | +0.28 | +1.00 | −1.00 | +1.00 | −0.03 | +1.00 | −0.37 |
| 81 | Kalista | +0.24 | −0.89 | +1.00 | +1.00 | +0.05 | – | −0.36 |
| 82 | Varus | +0.23 | −1.00 | +1.00 | +1.00 | +0.01 | – | +0.05 |
| 83 | Swain | +0.21 | +1.00 | +0.52 | −0.90 | +0.08 | – | −0.51 |
| 84 | Rakan | +0.17 | +1.00 | +1.00 | −1.00 | −0.18 | −1.00 | +0.03 |
| 85 | Diana | +0.14 | +0.00 | +1.00 | +0.00 | +0.13 | −1.00 | −0.66 |
| 86 | Taric | +0.10 | +0.10 | +0.11 | +0.21 | +0.04 | +0.02 | −0.08 |
| 87 | Lee Sin | +0.10 | −1.00 | +1.00 | +1.00 | −0.08 | −1.00 | +0.21 |
| 88 | Shaco | +0.08 | −1.00 | +1.00 | +1.00 | −0.08 | −1.00 | −0.09 |
| 89 | Irelia | +0.07 | −1.00 | +1.00 | +0.02 | +0.20 | +0.33 | +0.06 |
| 90 | Cho'Gath | +0.06 | +1.00 | −1.00 | +1.00 | −0.12 | −1.00 | −0.35 |
| 91 | Graves | +0.06 | +0.00 | −0.50 | +1.00 | +0.01 | – | −0.41 |
| 92 | Yunara | +0.02 | +1.00 | −0.10 | −1.00 | +0.10 | – | −0.34 |
| 93 | Bard | −0.04 | −0.37 | −0.33 | +0.83 | −0.00 | – | −0.57 |
| 94 | Elise | −0.05 | −1.00 | +0.00 | +1.00 | +0.05 | – | −0.13 |
| 95 | Zilean | −0.06 | −1.00 | +0.00 | +1.00 | +0.03 | – | −0.13 |
| 96 | Kassadin | −0.11 | −1.00 | +1.00 | −1.00 | −0.11 | +1.00 | +0.14 |
| 97 | Sion | −0.16 | +0.17 | −0.68 | +0.41 | −0.06 | −1.00 | −0.09 |
| 98 | Rumble | −0.17 | −1.00 | −0.06 | +1.00 | −0.03 | −1.00 | +0.06 |
| 99 | Tahm Kench | −0.23 | +0.76 | −0.80 | −1.00 | +0.04 | −0.29 | +0.06 |
| 100 | Milio | −0.23 | +0.00 | −1.00 | +0.35 | −0.01 | – | −0.56 |
| 101 | Jarvan IV | −0.25 | −1.00 | +1.00 | −1.00 | +0.17 | −1.00 | +0.58 |
| 102 | Nidalee | −0.25 | −1.00 | +1.00 | −1.00 | −0.03 | – | −0.37 |
| 103 | Lillia | −0.30 | −0.48 | +0.38 | −1.00 | +0.11 | −1.00 | +0.14 |
| 104 | Hwei | −0.31 | −1.00 | −0.83 | +0.90 | +0.02 | – | −0.06 |
| 105 | Viktor | −0.34 | −1.00 | −1.00 | +1.00 | +0.06 | – | −0.25 |
| 106 | Skarner | −0.39 | −1.00 | −1.00 | +1.00 | +0.10 | −1.00 | −0.01 |
| 107 | Mordekaiser | −0.42 | −1.00 | −1.00 | +0.76 | +0.00 | −1.00 | +0.49 |
| 108 | Leona | −0.43 | +0.55 | −1.00 | −1.00 | −0.10 | −1.00 | +0.02 |
| 109 | Akali | −0.44 | −0.23 | −0.84 | −0.29 | −0.06 | −0.93 | −0.29 |
| 110 | Ekko | −0.44 | −1.00 | −1.00 | +1.00 | −0.14 | −1.00 | −0.44 |
| 111 | Aatrox | −0.46 | −1.00 | −1.00 | +1.00 | −0.21 | −1.00 | −0.60 |
| 112 | Karthus | −0.49 | −1.00 | +0.00 | −1.00 | +0.11 | – | −0.23 |
| 113 | Twitch | −0.50 | +0.00 | −1.00 | −1.00 | +0.11 | – | −0.36 |
| 114 | Zac | −0.52 | +0.02 | −0.96 | −0.85 | −0.19 | −0.98 | +0.16 |
| 115 | Draven | −0.56 | −1.00 | −1.00 | +0.00 | −0.01 | – | +0.03 |
| 116 | Ezreal | −0.57 | −1.00 | −0.98 | +0.04 | −0.01 | – | −0.44 |
| 117 | Jhin | −0.57 | −1.00 | −1.00 | +0.00 | +0.05 | – | −0.43 |
| 118 | Kayn | −0.58 | −1.00 | −1.00 | +0.40 | −0.17 | −1.00 | −0.62 |
| 119 | Zoe | −0.60 | −0.41 | −0.93 | −1.00 | +0.07 | – | −0.26 |
| 120 | Ornn | −0.66 | −1.00 | −0.93 | −0.35 | −0.03 | −1.00 | −0.09 |
| 121 | Briar | −0.68 | −1.00 | −1.00 | −1.00 | −0.42 | +1.00 | −0.38 |
| 122 | Aurelion Sol | −0.70 | −1.00 | −1.00 | −1.00 | +0.48 | – | −0.13 |
| 123 | Veigar | −0.73 | −1.00 | −0.77 | −1.00 | −0.04 | – | −0.05 |
| 124 | Vel'Koz | −0.76 | −1.00 | −1.00 | −1.00 | +0.08 | – | +0.09 |
| 125 | Janna | −0.77 | −1.00 | −1.00 | −1.00 | +0.08 | – | −0.06 |
| 126 | Zyra | −0.77 | −1.00 | −1.00 | −1.00 | +0.04 | – | +0.03 |
| 127 | Lux | −0.77 | −1.00 | −1.00 | −1.00 | +0.07 | – | −0.11 |
| 128 | Syndra | −0.77 | −1.00 | −1.00 | −1.00 | +0.04 | – | −0.02 |
| 129 | Kha'Zix | −0.77 | −1.00 | −1.00 | −1.00 | −0.06 | −1.00 | +0.70 |
| 130 | Xerath | −0.78 | −1.00 | −1.00 | −1.00 | +0.04 | – | −0.11 |
| 131 | Ahri | −0.78 | −1.00 | −1.00 | −1.00 | −0.04 | – | +0.12 |
| 132 | Mel | −0.78 | −1.00 | −1.00 | −1.00 | +0.07 | – | −0.22 |
| 133 | Ryze | −0.78 | −1.00 | −1.00 | −1.00 | +0.08 | – | −0.24 |
| 134 | Amumu | −0.78 | −1.00 | −1.00 | −1.00 | −0.05 | −1.00 | +0.57 |
| 135 | Jinx | −0.78 | −1.00 | −1.00 | −1.00 | +0.08 | – | −0.27 |
| 136 | Vex | −0.78 | −1.00 | −1.00 | −1.00 | −0.00 | – | −0.03 |
| 137 | Taliyah | −0.78 | −1.00 | −1.00 | −1.00 | +0.07 | – | −0.26 |
| 138 | Karma | −0.78 | −1.00 | −1.00 | −1.00 | −0.02 | – | +0.00 |
| 139 | Naafiri | −0.78 | −1.00 | −1.00 | −1.00 | +0.09 | −1.00 | +0.09 |
| 140 | Soraka | −0.78 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.08 |
| 141 | Akshan | −0.78 | −1.00 | −1.00 | −1.00 | +0.04 | – | −0.24 |
| 142 | Nunu & Willump | −0.78 | −1.00 | −1.00 | −1.00 | +0.18 | −1.00 | −0.24 |
| 143 | Nami | −0.79 | −1.00 | −1.00 | −1.00 | +0.03 | – | −0.29 |
| 144 | Smolder | −0.79 | −1.00 | −1.00 | −1.00 | +0.13 | – | −0.59 |
| 145 | Seraphine | −0.79 | −1.00 | −1.00 | −1.00 | +0.02 | – | −0.29 |
| 146 | Zeri | −0.79 | −1.00 | −1.00 | −1.00 | +0.07 | – | −0.47 |
| 147 | Sona | −0.79 | −1.00 | −1.00 | −1.00 | +0.03 | – | −0.39 |
| 148 | Vladimir | −0.79 | −1.00 | −1.00 | −1.00 | −0.04 | – | −0.17 |
| 149 | Nautilus | −0.80 | −1.00 | −1.00 | −1.00 | +0.00 | −1.00 | +0.08 |
| 150 | Hecarim | −0.80 | −1.00 | −1.00 | −1.00 | −0.13 | −1.00 | +0.46 |
| 151 | Sivir | −0.80 | −1.00 | −1.00 | −1.00 | −0.05 | – | −0.20 |
| 152 | LeBlanc | −0.80 | −1.00 | −1.00 | −1.00 | −0.04 | – | −0.28 |
| 153 | Aurora | −0.80 | −1.00 | −1.00 | −1.00 | +0.01 | – | −0.43 |
| 154 | Renata Glasc | −0.80 | −1.00 | −1.00 | −1.00 | +0.04 | – | −0.53 |
| 155 | Yuumi | −0.80 | −1.00 | −1.00 | −1.00 | −0.00 | – | −0.44 |
| 156 | Gnar | −0.81 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.24 |
| 157 | Galio | −0.81 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | −0.19 |
| 158 | Senna | −0.81 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | −0.13 |
| 159 | Katarina | −0.81 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | −0.05 |
| 160 | Blitzcrank | −0.81 | −1.00 | −1.00 | −1.00 | −0.08 | −1.00 | +0.05 |
| 161 | Rell | −0.81 | −1.00 | −1.00 | −1.00 | +0.09 | −1.00 | −0.50 |
| 162 | Evelynn | −0.81 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | −0.18 |
| 163 | Qiyana | −0.82 | −1.00 | −1.00 | −1.00 | −0.12 | −1.00 | +0.05 |
| 164 | Locke | −0.82 | −1.00 | −1.00 | −1.00 | −0.06 | −1.00 | −0.16 |
| 165 | Alistar | −0.82 | −1.00 | −1.00 | −1.00 | −0.02 | −1.00 | −0.28 |
| 166 | Lissandra | −0.82 | −1.00 | −1.00 | −1.00 | −0.08 | – | −0.47 |
| 167 | Talon | −0.82 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | −0.17 |
| 168 | Caitlyn | −0.82 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.54 |
| 169 | Singed | −0.82 | −1.00 | −1.00 | −1.00 | −0.11 | −1.00 | −0.11 |
| 170 | Morgana | −0.83 | −1.00 | −1.00 | −1.00 | −0.13 | – | −0.47 |
| 171 | Pyke | −0.87 | −1.00 | −1.00 | −1.00 | −0.32 | −1.00 | −0.40 |
| 172 | Thresh | −0.88 | −1.00 | −1.00 | −1.00 | −0.32 | – | −0.83 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Lucian's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Lucian's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Lucian` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Rell (net +1.19)

- **0.28** interrupt: Ferromancy: Crash Down's airborne interrupts Lucian's The Culling (normal channel). Ferromancy: Crash Down must land during the channel. (Rell W Ferromancy: Crash Down → Lucian R The Culling)
- **0.28** interrupt: Ferromancy: Mount Up's airborne interrupts Lucian's The Culling (normal channel). Ferromancy: Mount Up must land during the channel. (Rell W Ferromancy: Mount Up → Lucian R The Culling)
- **0.28** interrupt: Full Tilt's stun interrupts Lucian's The Culling (normal channel). Full Tilt must land during the channel. (Rell E Full Tilt → Lucian R The Culling)
- Watch out: Lucian's basic attacks reach 325 units farther than Rell's (500 vs 175 attack range).

#### 2. Yasuo (net +1.19)

- **0.55** projectile block: Wind Wall blocks Lucian's The Culling, a projectile. Wind Wall for 4 s, long enough to use ahead of The Culling. (Yasuo W Wind Wall → Lucian R The Culling)
- **0.41** projectile block: Wind Wall blocks Lucian's basic attacks, which are projectiles. Wind Wall lasts 4 s on a 17 s cooldown. (Yasuo W Wind Wall → Lucian basic attacks)
- **0.34** projectile block: Wind Wall blocks Lucian's Ardent Blaze, a projectile. Wind Wall for 4 s, long enough to use ahead of Ardent Blaze. (Yasuo W Wind Wall → Lucian W Ardent Blaze)
- Watch out: Lucian's basic attacks reach 325 units farther than Yasuo's (500 vs 175 attack range).

#### 3. Braum (net +1.11)

- **0.55** projectile block: Unbreakable blocks Lucian's The Culling, a projectile. Unbreakable for 4 s, long enough to use ahead of The Culling. (Braum E Unbreakable → Lucian R The Culling)
- **0.54** projectile block: Unbreakable blocks Lucian's basic attacks, which are projectiles. Unbreakable lasts 4 s on a 8 s cooldown. (Braum E Unbreakable → Lucian basic attacks)
- **0.45** projectile block: Unbreakable blocks Lucian's Ardent Blaze, a projectile. Unbreakable for 4 s, long enough to use ahead of Ardent Blaze. (Braum E Unbreakable → Lucian W Ardent Blaze)
- Watch out: Lucian's basic attacks reach 375 units farther than Braum's (500 vs 125 attack range).

#### 4. Fizz (net +0.85)

- **0.55** untargetable: Playful makes Fizz untargetable, dodging Lucian's The Culling. Untargetable for 0.75 s; The Culling takes 0.43 s to land, enough to react. (Fizz E Playful → Lucian R The Culling)
- **0.35** untargetable: Playful makes Fizz untargetable, dodging Lucian's Piercing Light. Untargetable for 0.75 s; Piercing Light takes 0.25 s to land, enough to react. (Fizz E Playful → Lucian Q Piercing Light)
- **0.28** interrupt: Chum the Waters's airborne interrupts Lucian's The Culling (normal channel). Chum the Waters must land during the channel. (Fizz R Chum the Waters → Lucian R The Culling)
- Watch out: Lucian's basic attacks reach 325 units farther than Fizz's (500 vs 175 attack range).

#### 5. Camille (net +0.84)

- **0.55** untargetable: The Hextech Ultimatum makes Camille untargetable, dodging Lucian's The Culling. Untargetable for 0.5 s; The Culling takes 0.43 s to land, enough to react. (Camille R The Hextech Ultimatum → Lucian R The Culling)
- **0.28** interrupt: The Hextech Ultimatum's airborne interrupts Lucian's The Culling (normal channel). The Hextech Ultimatum must land during the channel. (Camille R The Hextech Ultimatum → Lucian R The Culling)
- **0.28** interrupt: Wall Dive's airborne interrupts Lucian's The Culling (normal channel). Wall Dive must land during the channel. (Camille E Wall Dive → Lucian R The Culling)
- Watch out: Lucian's basic attacks reach 375 units farther than Camille's (500 vs 125 attack range).

#### 6. Samira (net +0.79)

- **0.55** projectile block: Blade Whirl blocks Lucian's The Culling, a projectile. Blade Whirl for 0.75 s; The Culling takes 0.43 s to land, enough to react. (Samira W Blade Whirl → Lucian R The Culling)
- **0.32** projectile block: Blade Whirl blocks Lucian's basic attacks, which are projectiles. Blade Whirl lasts 0.75 s on a 22 s cooldown. (Samira W Blade Whirl → Lucian basic attacks)
- **0.30** projectile block: Blade Whirl blocks Lucian's Ardent Blaze, a projectile. Blade Whirl for 0.75 s; Ardent Blaze takes 0.81 s to land, enough to react. (Samira W Blade Whirl → Lucian W Ardent Blaze)

#### 7. Taliyah (net +0.79)

- **0.28** interrupt: Seismic Shove's airborne interrupts Lucian's The Culling (normal channel). Seismic Shove must land during the channel. (Taliyah W Seismic Shove → Lucian R The Culling)
- **0.28** interrupt: Unraveled Earth's stun interrupts Lucian's The Culling (normal channel). Unraveled Earth must land during the channel. (Taliyah E Unraveled Earth → Lucian R The Culling)
- **0.23** interrupt: Weaver's Wall's airborne interrupts Lucian's The Culling (normal channel). Weaver's Wall must land during the channel. (Taliyah R Weaver's Wall → Lucian R The Culling)

#### 8. Lulu (net +0.78)

- **0.36** disarm: Whimsy disarms Lucian for 2 s: no basic attacks. Disarm for 2 s on a 18 s cooldown. (Lulu W Whimsy → Lucian basic attacks)
- **0.28** interrupt: Whimsy's polymorph interrupts Lucian's The Culling (normal channel). Whimsy must land during the channel. (Lulu W Whimsy → Lucian R The Culling)
- **0.28** interrupt: Wild Growth's airborne interrupts Lucian's The Culling (normal channel). Wild Growth must land during the channel. (Lulu R Wild Growth → Lucian R The Culling)

#### 9. Mel (net +0.78)

- **0.55** projectile block: Rebuttal blocks Lucian's The Culling, a projectile. Rebuttal for 0.75 s; The Culling takes 0.43 s to land, enough to react. (Mel W Rebuttal → Lucian R The Culling)
- **0.32** projectile block: Rebuttal blocks Lucian's basic attacks, which are projectiles. Rebuttal lasts 0.75 s on a 26 s cooldown. (Mel W Rebuttal → Lucian basic attacks)
- **0.28** projectile block: Rebuttal blocks Lucian's Ardent Blaze, a projectile. Rebuttal for 0.75 s; Ardent Blaze takes 0.81 s to land, enough to react. (Mel W Rebuttal → Lucian W Ardent Blaze)

#### 10. Kayle (net +0.76)

- **0.55** invulnerable: Divine Judgment makes Kayle invulnerable to Lucian's The Culling. Invulnerable for 2.5 s, long enough to use ahead of The Culling. (Kayle R Divine Judgment → Lucian R The Culling)
- **0.20** invulnerable: Divine Judgment makes Kayle invulnerable to Lucian's Piercing Light. Invulnerable for 2.5 s, long enough to use ahead of Piercing Light. (Kayle R Divine Judgment → Lucian Q Piercing Light)
- **0.11** range: Kayle's basic attacks reach 125 units farther than Lucian's (625 vs 500 attack range). Lucian closes the gap with Relentless Pursuit. (Kayle basic attacks → Lucian basic attacks)

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Rell | +1.19 | 1.40 | 0.21 |  |
| 2 | Yasuo | +1.19 | 1.40 | 0.21 | projectile block (Wind Wall), projectile block (Wind Wall) |
| 3 | Braum | +1.11 | 1.47 | 0.36 | projectile block (Unbreakable), projectile block (Unbreakable), projectile block (Unbreakable) |
| 4 | Fizz | +0.85 | 1.01 | 0.16 |  |
| 5 | Camille | +0.84 | 1.02 | 0.18 |  |
| 6 | Samira | +0.79 | 0.79 | 0.00 | projectile block (Blade Whirl) |
| 7 | Taliyah | +0.79 | 0.79 | 0.00 |  |
| 8 | Lulu | +0.78 | 0.78 | 0.00 |  |
| 9 | Mel | +0.78 | 0.78 | 0.00 | projectile block (Rebuttal) |
| 10 | Kayle | +0.76 | 0.76 | 0.00 |  |
| 11 | Lissandra | +0.76 | 0.76 | 0.00 |  |
| 12 | Bard | +0.74 | 0.74 | 0.00 |  |
| 13 | Kayn | +0.72 | 0.93 | 0.21 |  |
| 14 | Rek'Sai | +0.72 | 0.93 | 0.21 |  |
| 15 | Viktor | +0.72 | 0.72 | 0.00 |  |
| 16 | Yuumi | +0.71 | 0.78 | 0.07 |  |
| 17 | Zac | +0.69 | 1.00 | 0.31 |  |
| 18 | Evelynn | +0.69 | 0.93 | 0.24 |  |
| 19 | Shaco | +0.69 | 0.93 | 0.24 |  |
| 20 | Vladimir | +0.68 | 0.68 | 0.00 |  |
| 21 | Xin Zhao | +0.67 | 0.98 | 0.31 |  |
| 22 | K'Sante | +0.67 | 0.84 | 0.17 |  |
| 23 | Malzahar | +0.64 | 0.64 | 0.00 |  |
| 24 | Maokai | +0.63 | 0.99 | 0.36 |  |
| 25 | Anivia | +0.62 | 0.62 | 0.00 |  |
| 26 | Aurora | +0.62 | 0.62 | 0.00 |  |
| 27 | Xayah | +0.62 | 0.62 | 0.00 |  |
| 28 | Rammus | +0.58 | 0.94 | 0.36 |  |
| 29 | Cassiopeia | +0.57 | 0.57 | 0.00 |  |
| 30 | Galio | +0.56 | 0.78 | 0.22 |  |
| 31 | Fiddlesticks | +0.56 | 0.56 | 0.00 |  |
| 32 | Gnar | +0.56 | 0.56 | 0.00 |  |
| 33 | Heimerdinger | +0.56 | 0.56 | 0.00 |  |
| 34 | Thresh | +0.56 | 0.56 | 0.00 |  |
| 35 | Aurelion Sol | +0.54 | 0.54 | 0.00 |  |
| 36 | Janna | +0.54 | 0.54 | 0.00 |  |
| 37 | Nami | +0.54 | 0.54 | 0.00 |  |
| 38 | Tahm Kench | +0.53 | 0.84 | 0.31 |  |
| 39 | Renata Glasc | +0.53 | 0.53 | 0.00 |  |
| 40 | Seraphine | +0.51 | 0.51 | 0.00 |  |
| 41 | Sejuani | +0.50 | 0.84 | 0.34 |  |
| 42 | Teemo | +0.50 | 0.50 | 0.00 | blind (Blinding Dart) |
| 43 | Yone | +0.48 | 0.64 | 0.16 |  |
| 44 | Pantheon | +0.47 | 0.68 | 0.21 |  |
| 45 | Ahri | +0.44 | 0.44 | 0.00 |  |
| 46 | Hwei | +0.44 | 0.44 | 0.00 |  |
| 47 | Tristana | +0.44 | 0.44 | 0.00 |  |
| 48 | Veigar | +0.44 | 0.44 | 0.00 |  |
| 49 | Shen | +0.43 | 0.67 | 0.24 |  |
| 50 | Rakan | +0.43 | 0.56 | 0.13 |  |
| 51 | Urgot | +0.42 | 0.56 | 0.14 |  |
| 52 | Viego | +0.42 | 0.56 | 0.14 |  |
| 53 | Vex | +0.42 | 0.42 | 0.00 |  |
| 54 | Kled | +0.41 | 0.53 | 0.12 |  |
| 55 | Sivir | +0.41 | 0.41 | 0.00 |  |
| 56 | Warwick | +0.40 | 0.64 | 0.24 |  |
| 57 | Zed | +0.38 | 0.62 | 0.24 |  |
| 58 | Master Yi | +0.37 | 0.68 | 0.31 |  |
| 59 | Nilah | +0.37 | 0.63 | 0.26 |  |
| 60 | Ashe | +0.37 | 0.37 | 0.00 |  |
| 61 | Fiora | +0.36 | 0.70 | 0.34 |  |
| 62 | Nocturne | +0.35 | 0.71 | 0.36 |  |
| 63 | Zaahen | +0.35 | 0.56 | 0.21 |  |
| 64 | Annie | +0.35 | 0.35 | 0.00 |  |
| 65 | Gwen | +0.34 | 0.68 | 0.34 |  |
| 66 | Pyke | +0.34 | 0.56 | 0.22 |  |
| 67 | Ornn | +0.33 | 0.54 | 0.21 |  |
| 68 | Riven | +0.32 | 0.56 | 0.24 |  |
| 69 | Vi | +0.32 | 0.56 | 0.24 |  |
| 70 | Zyra | +0.32 | 0.32 | 0.00 |  |
| 71 | Jinx | +0.30 | 0.30 | 0.00 |  |
| 72 | Poppy | +0.28 | 0.64 | 0.36 |  |
| 73 | Azir | +0.28 | 0.28 | 0.00 |  |
| 74 | Brand | +0.28 | 0.28 | 0.00 |  |
| 75 | Draven | +0.28 | 0.28 | 0.00 |  |
| 76 | Elise | +0.28 | 0.28 | 0.00 |  |
| 77 | Jayce | +0.28 | 0.28 | 0.00 |  |
| 78 | Kennen | +0.28 | 0.28 | 0.00 |  |
| 79 | Milio | +0.28 | 0.28 | 0.00 |  |
| 80 | Neeko | +0.28 | 0.28 | 0.00 |  |
| 81 | Orianna | +0.28 | 0.28 | 0.00 |  |
| 82 | Quinn | +0.28 | 0.28 | 0.00 |  |
| 83 | Soraka | +0.28 | 0.28 | 0.00 |  |
| 84 | Swain | +0.28 | 0.28 | 0.00 |  |
| 85 | Syndra | +0.28 | 0.28 | 0.00 |  |
| 86 | Twisted Fate | +0.28 | 0.28 | 0.00 |  |
| 87 | Vayne | +0.28 | 0.28 | 0.00 |  |
| 88 | Vel'Koz | +0.28 | 0.28 | 0.00 |  |
| 89 | Xerath | +0.28 | 0.28 | 0.00 |  |
| 90 | Ziggs | +0.28 | 0.28 | 0.00 |  |
| 91 | Zilean | +0.28 | 0.28 | 0.00 |  |
| 92 | Zoe | +0.28 | 0.28 | 0.00 |  |
| 93 | Amumu | +0.26 | 0.62 | 0.36 |  |
| 94 | Sona | +0.26 | 0.26 | 0.00 |  |
| 95 | Kalista | +0.23 | 0.23 | 0.00 |  |
| 96 | Alistar | +0.20 | 0.56 | 0.36 |  |
| 97 | Gragas | +0.20 | 0.56 | 0.36 |  |
| 98 | Leona | +0.20 | 0.56 | 0.36 |  |
| 99 | Sett | +0.20 | 0.56 | 0.36 |  |
| 100 | Jax | +0.19 | 0.55 | 0.36 | attack dodge (Counter Strike) |
| 101 | Varus | +0.17 | 0.17 | 0.00 |  |
| 102 | Malphite | +0.15 | 0.51 | 0.36 |  |
| 103 | Caitlyn | +0.14 | 0.14 | 0.00 |  |
| 104 | Blitzcrank | +0.12 | 0.84 | 0.72 |  |
| 105 | Jarvan IV | +0.12 | 0.28 | 0.16 |  |
| 106 | Sylas | +0.12 | 0.28 | 0.16 |  |
| 107 | Briar | +0.10 | 0.28 | 0.18 |  |
| 108 | Lillia | +0.08 | 0.25 | 0.17 |  |
| 109 | Senna | +0.08 | 0.08 | 0.00 |  |
| 110 | Wukong | +0.07 | 0.28 | 0.21 |  |
| 111 | Yunara | +0.07 | 0.07 | 0.00 |  |
| 112 | Bel'Veth | +0.06 | 0.28 | 0.22 |  |
| 113 | Volibear | +0.06 | 0.28 | 0.22 |  |
| 114 | Hecarim | +0.05 | 0.26 | 0.21 |  |
| 115 | Singed | +0.04 | 0.76 | 0.72 |  |
| 116 | Lee Sin | +0.04 | 0.28 | 0.24 |  |
| 117 | Ambessa | +0.02 | 0.26 | 0.24 |  |
| 118 | Qiyana | +0.01 | 0.23 | 0.22 |  |
| 119 | Akshan | 0.00 | 0.00 | 0.00 |  |
| 120 | Aphelios | 0.00 | 0.00 | 0.00 |  |
| 121 | Corki | 0.00 | 0.00 | 0.00 |  |
| 122 | Ezreal | 0.00 | 0.00 | 0.00 |  |
| 123 | Ivern | 0.00 | 0.00 | 0.00 |  |
| 124 | Jhin | 0.00 | 0.00 | 0.00 |  |
| 125 | Kai'Sa | 0.00 | 0.00 | 0.00 |  |
| 126 | Karma | 0.00 | 0.00 | 0.00 |  |
| 127 | Karthus | 0.00 | 0.00 | 0.00 |  |
| 128 | Kindred | 0.00 | 0.00 | 0.00 |  |
| 129 | Kog'Maw | 0.00 | 0.00 | 0.00 |  |
| 130 | LeBlanc | 0.00 | 0.00 | 0.00 |  |
| 131 | Lux | 0.00 | 0.00 | 0.00 |  |
| 132 | Miss Fortune | 0.00 | 0.00 | 0.00 |  |
| 133 | Morgana | 0.00 | 0.00 | 0.00 |  |
| 134 | Nidalee | 0.00 | 0.00 | 0.00 |  |
| 135 | Ryze | 0.00 | 0.00 | 0.00 |  |
| 136 | Smolder | 0.00 | 0.00 | 0.00 |  |
| 137 | Twitch | 0.00 | 0.00 | 0.00 |  |
| 138 | Zeri | 0.00 | 0.00 | 0.00 |  |
| 139 | Irelia | -0.01 | 0.28 | 0.29 |  |
| 140 | Aatrox | -0.03 | 0.28 | 0.31 |  |
| 141 | Nautilus | -0.03 | 0.28 | 0.31 |  |
| 142 | Graves | -0.05 | 0.00 | 0.05 |  |
| 143 | Sion | -0.06 | 0.56 | 0.62 |  |
| 144 | Diana | -0.06 | 0.28 | 0.34 |  |
| 145 | Kassadin | -0.06 | 0.28 | 0.34 |  |
| 146 | Shyvana | -0.06 | 0.28 | 0.34 |  |
| 147 | Renekton | -0.08 | 0.28 | 0.36 |  |
| 148 | Udyr | -0.08 | 0.28 | 0.36 |  |
| 149 | Cho'Gath | -0.16 | 0.56 | 0.72 |  |
| 150 | Naafiri | -0.18 | 0.00 | 0.18 |  |
| 151 | Katarina | -0.24 | 0.12 | 0.36 |  |
| 152 | Akali | -0.24 | 0.00 | 0.24 |  |
| 153 | Ekko | -0.24 | 0.00 | 0.24 |  |
| 154 | Talon | -0.24 | 0.00 | 0.24 |  |
| 155 | Mordekaiser | -0.25 | 0.37 | 0.62 |  |
| 156 | Tryndamere | -0.31 | 0.00 | 0.31 |  |
| 157 | Nasus | -0.33 | 0.39 | 0.72 |  |
| 158 | Darius | -0.34 | 0.28 | 0.62 |  |
| 159 | Garen | -0.34 | 0.28 | 0.62 |  |
| 160 | Trundle | -0.34 | 0.28 | 0.62 |  |
| 161 | Yorick | -0.34 | 0.28 | 0.62 |  |
| 162 | Illaoi | -0.36 | 0.00 | 0.36 |  |
| 163 | Kha'Zix | -0.36 | 0.00 | 0.36 |  |
| 164 | Locke | -0.36 | 0.00 | 0.36 |  |
| 165 | Skarner | -0.39 | 0.28 | 0.67 |  |
| 166 | Taric | -0.39 | 0.28 | 0.67 |  |
| 167 | Nunu & Willump | -0.44 | 0.28 | 0.72 |  |
| 168 | Dr. Mundo | -0.72 | 0.00 | 0.72 |  |
| 169 | Gangplank | -0.72 | 0.00 | 0.72 |  |
| 170 | Olaf | -0.72 | 0.00 | 0.72 |  |
| 171 | Rengar | -0.72 | 0.00 | 0.72 |  |
| 172 | Rumble | -0.72 | 0.00 | 0.72 |  |

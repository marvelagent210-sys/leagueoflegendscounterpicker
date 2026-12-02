# Counters to Orianna (patch 26.23)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Orianna: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Orianna wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Orianna --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Yorick | +0.85 | +1.00 | +1.00 | +1.00 | +0.03 | +1.00 | +0.93 |
| 2 | Master Yi | +0.84 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | +1.00 |
| 3 | Poppy | +0.84 | +1.00 | +1.00 | +1.00 | +0.12 | +1.00 | +0.38 |
| 4 | Udyr | +0.83 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | +0.82 |
| 5 | Jax | +0.82 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | +0.39 |
| 6 | K'Sante | +0.82 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | +0.73 |
| 7 | Tryndamere | +0.82 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | +0.51 |
| 8 | Vayne | +0.82 | +1.00 | +1.00 | +1.00 | −0.05 | – | +0.89 |
| 9 | Jayce | +0.82 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | +0.41 |
| 10 | Annie | +0.82 | +1.00 | +1.00 | +1.00 | +0.03 | +1.00 | +0.27 |
| 11 | Camille | +0.82 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | +0.57 |
| 12 | Nasus | +0.81 | +1.00 | +1.00 | +1.00 | −0.08 | +1.00 | +0.53 |
| 13 | Diana | +0.81 | +1.00 | +1.00 | +1.00 | +0.10 | +1.00 | −0.14 |
| 14 | Kayle | +0.81 | +1.00 | +1.00 | +1.00 | +0.00 | +1.00 | +0.13 |
| 15 | Trundle | +0.81 | +1.00 | +1.00 | +1.00 | −0.20 | +1.00 | +0.71 |
| 16 | Dr. Mundo | +0.80 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.16 |
| 17 | Yasuo | +0.80 | +1.00 | +1.00 | +0.86 | −0.04 | +1.00 | +0.78 |
| 18 | Braum | +0.80 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.06 |
| 19 | Heimerdinger | +0.80 | +1.00 | +0.97 | +1.00 | +0.08 | +1.00 | −0.13 |
| 20 | Zaahen | +0.80 | +1.00 | +1.00 | +1.00 | −0.23 | +1.00 | +0.64 |
| 21 | Tristana | +0.80 | +1.00 | +1.00 | +1.00 | +0.12 | +1.00 | −0.42 |
| 22 | Volibear | +0.80 | +1.00 | +1.00 | +1.00 | −0.13 | +1.00 | +0.32 |
| 23 | Vi | +0.79 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | −0.14 |
| 24 | Corki | +0.79 | +1.00 | +1.00 | +1.00 | +0.04 | – | +0.07 |
| 25 | Fiora | +0.79 | +1.00 | +1.00 | +1.00 | −0.20 | +1.00 | +0.37 |
| 26 | Yunara | +0.78 | +1.00 | +1.00 | +1.00 | −0.01 | – | +0.15 |
| 27 | Ashe | +0.78 | +1.00 | +1.00 | +1.00 | −0.02 | – | +0.06 |
| 28 | Cassiopeia | +0.78 | +1.00 | +1.00 | +1.00 | +0.01 | – | −0.06 |
| 29 | Gwen | +0.78 | +1.00 | +1.00 | +0.89 | −0.20 | +1.00 | +0.56 |
| 30 | Teemo | +0.77 | +1.00 | +1.00 | +1.00 | −0.04 | – | −0.03 |
| 31 | Kog'Maw | +0.76 | +1.00 | +1.00 | +1.00 | −0.04 | – | −0.14 |
| 32 | Xayah | +0.75 | +1.00 | +1.00 | +1.00 | +0.00 | – | −0.48 |
| 33 | Lulu | +0.75 | +0.96 | +0.98 | +1.00 | +0.04 | – | −0.36 |
| 34 | Tahm Kench | +0.74 | +0.86 | +0.92 | +1.00 | −0.04 | +1.00 | +0.01 |
| 35 | Kai'Sa | +0.73 | +1.00 | +1.00 | +1.00 | −0.09 | – | −0.53 |
| 36 | Zac | +0.67 | +1.00 | +0.79 | +0.72 | −0.05 | +1.00 | −0.24 |
| 37 | Irelia | +0.60 | +0.94 | +1.00 | +0.02 | +0.02 | +1.00 | +0.26 |
| 38 | Riven | +0.57 | +1.00 | +1.00 | +1.00 | −0.25 | −1.00 | +0.05 |
| 39 | Rengar | +0.49 | +0.99 | +1.00 | −1.00 | +0.45 | +1.00 | +0.51 |
| 40 | Olaf | +0.47 | +1.00 | +0.64 | +1.00 | −0.29 | −1.00 | +0.04 |
| 41 | Xin Zhao | +0.42 | +1.00 | +1.00 | −1.00 | +0.06 | +1.00 | +0.23 |
| 42 | Nilah | +0.42 | +1.00 | +1.00 | −1.00 | −0.03 | +1.00 | +0.43 |
| 43 | Shyvana | +0.41 | +1.00 | +1.00 | −1.00 | −0.17 | +1.00 | +0.62 |
| 44 | Kassadin | +0.40 | +1.00 | +1.00 | −1.00 | −0.20 | +1.00 | +0.63 |
| 45 | Malphite | +0.39 | +1.00 | +1.00 | −1.00 | −0.14 | +1.00 | +0.21 |
| 46 | Zeri | +0.39 | +1.00 | +1.00 | −1.00 | +0.08 | – | +0.76 |
| 47 | Pantheon | +0.38 | +1.00 | +1.00 | −1.00 | −0.13 | +1.00 | +0.06 |
| 48 | Azir | +0.33 | +1.00 | +1.00 | −1.00 | −0.01 | – | +0.05 |
| 49 | Jhin | +0.28 | +1.00 | −0.72 | +1.00 | −0.05 | – | −0.26 |
| 50 | Gangplank | +0.28 | −1.00 | +1.00 | +1.00 | −0.10 | +1.00 | −0.17 |
| 51 | Sett | +0.26 | −1.00 | +1.00 | +1.00 | −0.23 | +1.00 | −0.18 |
| 52 | Sion | +0.26 | +0.37 | +1.00 | −1.00 | −0.08 | +1.00 | +0.49 |
| 53 | Warwick | +0.25 | −1.00 | +1.00 | +1.00 | −0.28 | +1.00 | −0.09 |
| 54 | Ivern | +0.23 | +0.97 | +0.74 | −1.00 | −0.08 | – | −0.11 |
| 55 | Anivia | +0.23 | +0.33 | +0.39 | +0.20 | −0.14 | – | +0.16 |
| 56 | Aphelios | +0.21 | +1.00 | −1.00 | +1.00 | −0.03 | – | −0.09 |
| 57 | Kindred | +0.21 | −1.00 | +1.00 | +1.00 | −0.02 | – | −0.23 |
| 58 | Gragas | +0.20 | +1.00 | +1.00 | −1.00 | −0.01 | −1.00 | +0.09 |
| 59 | Nocturne | +0.19 | +1.00 | +1.00 | −1.00 | −0.17 | −1.00 | +0.35 |
| 60 | Mordekaiser | +0.19 | +0.39 | +0.16 | −0.03 | −0.06 | +0.58 | +0.16 |
| 61 | Leona | +0.18 | +0.67 | +0.58 | −0.12 | −0.05 | −1.00 | −0.08 |
| 62 | Galio | +0.16 | +1.00 | +0.00 | +0.00 | −0.00 | −1.00 | +0.13 |
| 63 | Yone | +0.12 | +0.24 | +1.00 | −0.88 | −0.27 | +0.24 | +0.01 |
| 64 | Lee Sin | +0.11 | −1.00 | +1.00 | +0.00 | −0.01 | +1.00 | +0.14 |
| 65 | Rumble | +0.00 | −0.43 | +1.00 | −1.00 | −0.07 | +0.50 | +0.43 |
| 66 | Sylas | −0.06 | +1.00 | −1.00 | −1.00 | +0.28 | +1.00 | +0.03 |
| 67 | Garen | −0.07 | +1.00 | +0.00 | −1.00 | −0.06 | −1.00 | −0.17 |
| 68 | Gnar | −0.09 | +0.06 | +0.83 | −1.00 | −0.07 | −1.00 | +0.03 |
| 69 | Alistar | −0.10 | −1.00 | +1.00 | −1.00 | −0.03 | +1.00 | +0.01 |
| 70 | Wukong | −0.12 | +1.00 | −1.00 | +0.00 | −0.33 | −1.00 | +0.58 |
| 71 | Ambessa | −0.13 | −1.00 | +1.00 | −1.00 | −0.30 | +1.00 | +0.32 |
| 72 | Viego | −0.13 | −1.00 | +1.00 | −1.00 | −0.13 | +1.00 | −0.23 |
| 73 | Hwei | −0.18 | −0.40 | +0.20 | −0.52 | +0.00 | – | −0.22 |
| 74 | Ziggs | −0.20 | +1.00 | −1.00 | −1.00 | +0.14 | – | −0.04 |
| 75 | Fiddlesticks | −0.21 | +1.00 | −1.00 | −1.00 | −0.00 | – | +0.16 |
| 76 | Elise | −0.26 | +1.00 | −1.00 | −1.00 | −0.04 | – | −0.50 |
| 77 | Skarner | −0.28 | +1.00 | −1.00 | −1.00 | +0.16 | −1.00 | −0.13 |
| 78 | Sejuani | −0.29 | −1.00 | +1.00 | −1.00 | −0.04 | −1.00 | +0.35 |
| 79 | Kalista | −0.29 | +0.86 | −1.00 | −1.00 | −0.08 | – | −0.39 |
| 80 | Zed | −0.30 | +1.00 | −1.00 | −1.00 | −0.18 | −1.00 | +0.49 |
| 81 | Rammus | −0.30 | +1.00 | −1.00 | −1.00 | −0.07 | −1.00 | +0.12 |
| 82 | Aurora | −0.32 | +0.67 | −1.00 | −1.00 | −0.07 | – | +0.03 |
| 83 | Maokai | −0.33 | +1.00 | −1.00 | −1.00 | −0.07 | −1.00 | −0.31 |
| 84 | Renekton | −0.33 | +0.00 | +0.00 | −1.00 | −0.12 | −1.00 | −0.17 |
| 85 | Rell | −0.34 | −1.00 | +0.00 | −1.00 | +0.07 | +1.00 | −0.04 |
| 86 | Zilean | −0.34 | −1.00 | −1.00 | +1.00 | −0.06 | – | −0.01 |
| 87 | Twisted Fate | −0.36 | −1.00 | −1.00 | +1.00 | −0.07 | – | −0.32 |
| 88 | Shen | −0.39 | −1.00 | −1.00 | +1.00 | +0.03 | −1.00 | +0.07 |
| 89 | Draven | −0.40 | −0.41 | −1.00 | +0.00 | −0.02 | – | −0.07 |
| 90 | Samira | −0.40 | −1.00 | −1.00 | +0.80 | −0.03 | – | −0.29 |
| 91 | Urgot | −0.43 | −1.00 | −1.00 | +0.96 | −0.06 | −1.00 | −0.31 |
| 92 | Quinn | −0.44 | −1.00 | −1.00 | +0.67 | −0.05 | – | −0.45 |
| 93 | Graves | −0.45 | +0.50 | −1.00 | −1.00 | +0.01 | −1.00 | −0.44 |
| 94 | Bel'Veth | −0.45 | −1.00 | −1.00 | +0.85 | −0.11 | −1.00 | −0.02 |
| 95 | Jarvan IV | −0.50 | +0.00 | −1.00 | −1.00 | +0.12 | −1.00 | +0.67 |
| 96 | Kayn | −0.54 | −0.57 | −1.00 | −1.00 | −0.10 | +0.72 | −0.17 |
| 97 | Hecarim | −0.55 | −1.00 | +0.00 | −1.00 | −0.07 | −1.00 | +0.22 |
| 98 | Caitlyn | −0.58 | −0.37 | −1.00 | −1.00 | −0.07 | −0.17 | −0.11 |
| 99 | Fizz | −0.60 | −1.00 | −1.00 | −1.00 | +0.01 | +1.00 | +0.03 |
| 100 | Neeko | −0.72 | −1.00 | −1.00 | −1.00 | −0.01 | −0.04 | −0.25 |
| 101 | Cho'Gath | −0.72 | −0.96 | −1.00 | −0.53 | −0.10 | −0.89 | −0.40 |
| 102 | Briar | −0.73 | −0.46 | −1.00 | −1.00 | −0.34 | −1.00 | −0.25 |
| 103 | Swain | −0.74 | −0.92 | −0.92 | −1.00 | +0.05 | – | −0.31 |
| 104 | Kennen | −0.75 | −1.00 | −1.00 | −1.00 | +0.04 | – | +0.38 |
| 105 | Aurelion Sol | −0.75 | −1.00 | −1.00 | −1.00 | +0.33 | −1.00 | −0.04 |
| 106 | Smolder | −0.77 | −1.00 | −1.00 | −1.00 | +0.09 | – | −0.05 |
| 107 | Taliyah | −0.77 | −1.00 | −1.00 | −1.00 | +0.10 | – | −0.09 |
| 108 | Lucian | −0.77 | −1.00 | −1.00 | −1.00 | −0.06 | – | +0.32 |
| 109 | Kha'Zix | −0.77 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | +0.61 |
| 110 | Janna | −0.77 | −1.00 | −1.00 | −1.00 | +0.04 | – | −0.01 |
| 111 | Lissandra | −0.77 | −1.00 | −1.00 | −1.00 | −0.04 | – | +0.18 |
| 112 | Vel'Koz | −0.78 | −1.00 | −1.00 | −1.00 | +0.21 | −1.00 | −0.15 |
| 113 | Senna | −0.78 | −1.00 | −1.00 | −1.00 | +0.01 | – | −0.02 |
| 114 | Ahri | −0.78 | −1.00 | −1.00 | −1.00 | −0.03 | – | +0.08 |
| 115 | Mel | −0.78 | −1.00 | −1.00 | −1.00 | +0.03 | – | −0.12 |
| 116 | Kled | −0.78 | −1.00 | −1.00 | −1.00 | +0.09 | −1.00 | +0.14 |
| 117 | Vex | −0.78 | −1.00 | −1.00 | −1.00 | −0.03 | – | +0.06 |
| 118 | Ezreal | −0.78 | −1.00 | −1.00 | −1.00 | −0.03 | – | +0.00 |
| 119 | Nautilus | −0.78 | −1.00 | −1.00 | −1.00 | +0.11 | −1.00 | +0.02 |
| 120 | Naafiri | −0.78 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | +0.13 |
| 121 | Nunu & Willump | −0.79 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | +0.10 |
| 122 | Sona | −0.79 | −1.00 | −1.00 | −1.00 | +0.02 | – | −0.20 |
| 123 | Lillia | −0.79 | −1.00 | −1.00 | −1.00 | −0.02 | −1.00 | +0.30 |
| 124 | Brand | −0.79 | −1.00 | −1.00 | −1.00 | −0.00 | −0.77 | −0.23 |
| 125 | Milio | −0.79 | −1.00 | −1.00 | −1.00 | +0.02 | – | −0.26 |
| 126 | Xerath | −0.79 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | +0.19 |
| 127 | Rakan | −0.79 | −1.00 | −1.00 | −1.00 | −0.10 | −1.00 | +0.44 |
| 128 | Morgana | −0.79 | −1.00 | −1.00 | −1.00 | −0.07 | – | −0.07 |
| 129 | Karthus | −0.79 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.24 |
| 130 | Amumu | −0.80 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | +0.23 |
| 131 | Karma | −0.80 | −1.00 | −1.00 | −1.00 | +0.00 | – | −0.34 |
| 132 | Soraka | −0.80 | −1.00 | −1.00 | −1.00 | −0.03 | – | −0.25 |
| 133 | Viktor | −0.80 | −1.00 | −1.00 | −1.00 | −0.05 | – | −0.21 |
| 134 | Miss Fortune | −0.80 | −1.00 | −1.00 | −1.00 | +0.00 | – | −0.36 |
| 135 | Syndra | −0.80 | −1.00 | −1.00 | −1.00 | +0.05 | – | −0.50 |
| 136 | Varus | −0.80 | −1.00 | −1.00 | −1.00 | −0.06 | – | −0.20 |
| 137 | Nami | −0.80 | −1.00 | −1.00 | −1.00 | +0.02 | – | −0.45 |
| 138 | Malzahar | −0.80 | −1.00 | −1.00 | −1.00 | −0.02 | – | −0.34 |
| 139 | Akshan | −0.80 | −1.00 | −1.00 | −1.00 | −0.07 | – | −0.20 |
| 140 | Twitch | −0.80 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.42 |
| 141 | Jinx | −0.80 | −1.00 | −1.00 | −1.00 | +0.01 | – | −0.47 |
| 142 | Sivir | −0.80 | −1.00 | −1.00 | −1.00 | −0.10 | – | −0.16 |
| 143 | Lux | −0.80 | −1.00 | −1.00 | −1.00 | +0.02 | – | −0.55 |
| 144 | Ornn | −0.81 | −1.00 | −1.00 | −1.00 | −0.08 | −1.00 | +0.08 |
| 145 | LeBlanc | −0.81 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | −0.30 |
| 146 | Zoe | −0.81 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −0.20 |
| 147 | Ryze | −0.81 | −1.00 | −1.00 | −1.00 | −0.00 | −0.77 | −0.66 |
| 148 | Taric | −0.81 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | −0.13 |
| 149 | Yuumi | −0.81 | −1.00 | −1.00 | −1.00 | −0.10 | −1.00 | +0.07 |
| 150 | Blitzcrank | −0.81 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −0.29 |
| 151 | Katarina | −0.82 | −1.00 | −1.00 | −1.00 | −0.08 | −1.00 | −0.06 |
| 152 | Nidalee | −0.82 | −1.00 | −1.00 | −1.00 | −0.08 | – | −0.46 |
| 153 | Vladimir | −0.82 | −1.00 | −1.00 | −1.00 | −0.17 | – | −0.20 |
| 154 | Seraphine | −0.82 | −1.00 | −1.00 | −1.00 | −0.09 | – | −0.41 |
| 155 | Akali | −0.82 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | −0.25 |
| 156 | Locke | −0.82 | −1.00 | −1.00 | −1.00 | −0.16 | −1.00 | +0.13 |
| 157 | Bard | −0.82 | −1.00 | −1.00 | −1.00 | −0.14 | – | −0.32 |
| 158 | Zyra | −0.82 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | −0.25 |
| 159 | Veigar | −0.82 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | −0.42 |
| 160 | Thresh | −0.82 | −1.00 | −1.00 | −1.00 | −0.15 | – | −0.33 |
| 161 | Rek'Sai | −0.83 | −1.00 | −1.00 | −1.00 | −0.18 | −1.00 | +0.03 |
| 162 | Renata Glasc | −0.83 | −1.00 | −1.00 | −1.00 | −0.03 | – | −0.77 |
| 163 | Illaoi | −0.83 | −1.00 | −1.00 | −1.00 | −0.10 | −1.00 | −0.22 |
| 164 | Evelynn | −0.83 | −1.00 | −1.00 | −1.00 | −0.09 | −1.00 | −0.31 |
| 165 | Singed | −0.83 | −1.00 | −1.00 | −1.00 | −0.18 | −1.00 | −0.13 |
| 166 | Talon | −0.83 | −1.00 | −1.00 | −1.00 | −0.13 | −1.00 | −0.29 |
| 167 | Aatrox | −0.84 | −1.00 | −1.00 | −1.00 | −0.19 | −1.00 | −0.17 |
| 168 | Qiyana | −0.84 | −1.00 | −1.00 | −1.00 | −0.20 | −1.00 | −0.16 |
| 169 | Shaco | −0.84 | −1.00 | −1.00 | −1.00 | −0.21 | −1.00 | −0.21 |
| 170 | Ekko | −0.84 | −1.00 | −1.00 | −1.00 | −0.17 | −1.00 | −0.32 |
| 171 | Darius | −0.84 | −1.00 | −1.00 | −1.00 | −0.20 | −1.00 | −0.24 |
| 172 | Pyke | −0.85 | −1.00 | −1.00 | −1.00 | −0.32 | −1.00 | +0.00 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Orianna's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Orianna's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Orianna` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Sivir (net +0.96)

- **0.80** spell shield: Spell Shield's spell shield blocks Orianna's Command: Shockwave. Spell shield for 1.5 s, long enough to use ahead of Command: Shockwave. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Orianna R Command: Shockwave)
- **0.32** spell shield: Spell Shield's spell shield blocks Orianna's Command: Protect. Spell shield for 1.5 s, long enough to use ahead of Command: Protect. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Orianna E Command: Protect)

#### 2. Fizz (net +0.91)

- **0.80** untargetable: Playful makes Fizz untargetable, dodging Orianna's Command: Shockwave. Untargetable for 0.75 s; Command: Shockwave takes 0.5 s to land, enough to react. (Fizz E Playful → Orianna R Command: Shockwave)
- **0.45** untargetable: Playful makes Fizz untargetable, dodging Orianna's Command: Protect. Untargetable for 0.75 s; Command: Protect takes 0.61 s to land, enough to react. (Fizz E Playful → Orianna E Command: Protect)
- Watch out: Orianna's basic attacks reach 350 units farther than Fizz's (525 vs 175 attack range).

#### 3. Bard (net +0.91)

- **0.80** untargetable: Tempered Fate makes Bard untargetable, dodging Orianna's Command: Shockwave. Untargetable for 2.5 s, long enough to use ahead of Command: Shockwave. (Bard R Tempered Fate → Orianna R Command: Shockwave)
- **0.21** untargetable: Tempered Fate makes Bard untargetable, dodging Orianna's Command: Protect. Untargetable for 2.5 s, long enough to use ahead of Command: Protect. (Bard R Tempered Fate → Orianna E Command: Protect)

#### 4. Lissandra (net +0.91)

- **0.80** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Orianna's Command: Shockwave. Untargetable for 2.5 s, long enough to use ahead of Command: Shockwave. (Lissandra R Frozen Tomb → Orianna R Command: Shockwave)
- **0.21** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Orianna's Command: Protect. Untargetable for 2.5 s, long enough to use ahead of Command: Protect. (Lissandra R Frozen Tomb → Orianna E Command: Protect)

#### 5. Fiora (net +0.83)

- **0.90** parry: Riposte parries Orianna's Command: Shockwave and stuns back. Parry for 0.75 s; Command: Shockwave takes 0.5 s to land, enough to react. Negating Command: Shockwave's immobilizing effect turns Riposte's slow into a stun (2 s). (Fiora W Riposte → Orianna R Command: Shockwave)
- **0.33** parry: Riposte parries Orianna's Command: Protect. Parry for 0.75 s; Command: Protect takes 0.61 s to land, enough to react. (Fiora W Riposte → Orianna E Command: Protect)
- **0.06** attack speed slow: Riposte cuts Orianna's attack speed by 25% for 2 s. 2 s on a 16 s cooldown. (Fiora W Riposte → Orianna basic attacks)
- Watch out: Orianna's basic attacks reach 375 units farther than Fiora's (525 vs 150 attack range).

#### 6. Vladimir (net +0.82)

- **0.80** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Orianna's Command: Shockwave. Untargetable for 2 s, long enough to use ahead of Command: Shockwave. (Vladimir W Sanguine Pool → Orianna R Command: Shockwave)
- **0.33** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Orianna's Command: Protect. Untargetable for 2 s, long enough to use ahead of Command: Protect. (Vladimir W Sanguine Pool → Orianna E Command: Protect)
- Watch out: Orianna's basic attacks reach 75 units farther than Vladimir's (525 vs 450 attack range).

#### 7. Aurora (net +0.82)

- **0.70** untargetable: Between Worlds makes Aurora untargetable, dodging Orianna's Command: Shockwave. Untargetable for 0.4 s; Command: Shockwave takes 0.5 s to land, enough to react. Does not destroy inbound projectiles. (Aurora R Between Worlds → Orianna R Command: Shockwave)
- **0.20** untargetable: Between Worlds makes Aurora untargetable, dodging Orianna's Command: Protect. Untargetable for 0.4 s; Command: Protect takes 0.61 s to land, enough to react. Does not destroy inbound projectiles. (Aurora R Between Worlds → Orianna E Command: Protect)
- **0.08** cc immunity: Between Worlds is displacement immune, ignoring Orianna's Command: Shockwave (airborne) during it. Only during Between Worlds (0.4 s). (Aurora R Between Worlds → Orianna R Command: Shockwave)

#### 8. Nocturne (net +0.80)

- **0.80** spell shield: Shroud of Darkness's spell shield blocks Orianna's Command: Shockwave. Spell shield for 1.5 s, long enough to use ahead of Command: Shockwave. A spell shield blocks only the first enemy ability that reaches it. (Nocturne W Shroud of Darkness → Orianna R Command: Shockwave)
- **0.38** spell shield: Shroud of Darkness's spell shield blocks Orianna's Command: Protect. Spell shield for 1.5 s, long enough to use ahead of Command: Protect. A spell shield blocks only the first enemy ability that reaches it. (Nocturne W Shroud of Darkness → Orianna E Command: Protect)
- **0.08** cc immunity: Paranoia is displacement immune, ignoring Orianna's Command: Shockwave (airborne) during it. Only during Paranoia. (Nocturne R Paranoia → Orianna R Command: Shockwave)
- Watch out: Orianna's basic attacks reach 400 units farther than Nocturne's (525 vs 125 attack range).

#### 9. Xayah (net +0.80)

- **0.70** untargetable: Featherstorm makes Xayah untargetable, dodging Orianna's Command: Shockwave. Untargetable for 1.5 s, long enough to use ahead of Command: Shockwave. (Xayah R Featherstorm → Orianna R Command: Shockwave)
- **0.20** untargetable: Featherstorm makes Xayah untargetable, dodging Orianna's Command: Protect. Untargetable for 1.5 s, long enough to use ahead of Command: Protect. (Xayah R Featherstorm → Orianna E Command: Protect)

#### 10. Rek'Sai (net +0.77)

- **0.80** untargetable: Void Rush makes Rek'Sai untargetable, dodging Orianna's Command: Shockwave. Untargetable for 1.5 s, long enough to use ahead of Command: Shockwave. (Rek'Sai R Void Rush → Orianna R Command: Shockwave)
- **0.21** untargetable: Void Rush makes Rek'Sai untargetable, dodging Orianna's Command: Protect. Untargetable for 1.5 s, long enough to use ahead of Command: Protect. (Rek'Sai R Void Rush → Orianna E Command: Protect)
- **0.08** cc immunity: Void Rush is displacement immune, ignoring Orianna's Command: Shockwave (airborne) during it. Only during Void Rush (1.5 s). (Rek'Sai R Void Rush → Orianna R Command: Shockwave)
- Watch out: Orianna's basic attacks reach 350 units farther than Rek'Sai's (525 vs 175 attack range).

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Sivir | +0.96 | 0.96 | 0.00 |  |
| 2 | Fizz | +0.91 | 1.03 | 0.12 |  |
| 3 | Bard | +0.91 | 0.91 | 0.00 |  |
| 4 | Lissandra | +0.91 | 0.91 | 0.00 |  |
| 5 | Fiora | +0.83 | 1.08 | 0.25 |  |
| 6 | Vladimir | +0.82 | 0.97 | 0.15 |  |
| 7 | Aurora | +0.82 | 0.82 | 0.00 |  |
| 8 | Nocturne | +0.80 | 1.07 | 0.27 |  |
| 9 | Xayah | +0.80 | 0.80 | 0.00 |  |
| 10 | Rek'Sai | +0.77 | 0.93 | 0.16 |  |
| 11 | Camille | +0.75 | 0.88 | 0.13 |  |
| 12 | Maokai | +0.74 | 1.01 | 0.27 |  |
| 13 | Morgana | +0.74 | 0.84 | 0.10 |  |
| 14 | Evelynn | +0.73 | 0.91 | 0.18 |  |
| 15 | Shaco | +0.73 | 0.91 | 0.18 |  |
| 16 | Gwen | +0.71 | 0.96 | 0.25 |  |
| 17 | Master Yi | +0.69 | 1.03 | 0.34 |  |
| 18 | Kayle | +0.69 | 0.69 | 0.00 |  |
| 19 | Zaahen | +0.66 | 0.82 | 0.16 |  |
| 20 | Zed | +0.62 | 0.80 | 0.18 |  |
| 21 | Milio | +0.61 | 0.61 | 0.00 |  |
| 22 | Kled | +0.60 | 0.69 | 0.09 |  |
| 23 | Udyr | +0.59 | 0.86 | 0.27 |  |
| 24 | Yuumi | +0.58 | 1.03 | 0.45 |  |
| 25 | Kalista | +0.53 | 0.53 | 0.00 |  |
| 26 | Samira | +0.43 | 0.43 | 0.00 |  |
| 27 | Mel | +0.42 | 0.42 | 0.00 |  |
| 28 | Braum | +0.41 | 0.68 | 0.27 | projectile block (Unbreakable) |
| 29 | Alistar | +0.39 | 0.66 | 0.27 |  |
| 30 | Teemo | +0.35 | 0.35 | 0.00 |  |
| 31 | Yasuo | +0.34 | 0.50 | 0.16 |  |
| 32 | Tristana | +0.32 | 0.32 | 0.00 |  |
| 33 | Kayn | +0.30 | 0.91 | 0.61 |  |
| 34 | Olaf | +0.30 | 0.83 | 0.53 |  |
| 35 | Sion | +0.28 | 0.83 | 0.55 |  |
| 36 | Lulu | +0.25 | 0.25 | 0.00 |  |
| 37 | Xin Zhao | +0.22 | 0.45 | 0.23 |  |
| 38 | Warwick | +0.17 | 0.90 | 0.73 |  |
| 39 | Rengar | +0.15 | 0.68 | 0.53 |  |
| 40 | Gangplank | +0.14 | 0.67 | 0.53 |  |
| 41 | Ashe | +0.14 | 0.14 | 0.00 |  |
| 42 | Senna | +0.12 | 0.12 | 0.00 |  |
| 43 | Annie | +0.11 | 0.11 | 0.00 |  |
| 44 | Anivia | +0.09 | 0.09 | 0.00 |  |
| 45 | Vex | +0.08 | 0.08 | 0.00 |  |
| 46 | Nilah | +0.05 | 0.25 | 0.20 |  |
| 47 | Aphelios | +0.05 | 0.05 | 0.00 |  |
| 48 | Heimerdinger | +0.05 | 0.05 | 0.00 |  |
| 49 | Malzahar | +0.03 | 0.43 | 0.40 |  |
| 50 | K'Sante | +0.03 | 0.16 | 0.13 |  |
| 51 | Jax | +0.01 | 0.28 | 0.27 |  |
| 52 | Ahri | 0.00 | 0.00 | 0.00 |  |
| 53 | Azir | 0.00 | 0.00 | 0.00 |  |
| 54 | Brand | 0.00 | 0.00 | 0.00 |  |
| 55 | Cassiopeia | 0.00 | 0.00 | 0.00 |  |
| 56 | Corki | 0.00 | 0.00 | 0.00 |  |
| 57 | Draven | 0.00 | 0.00 | 0.00 |  |
| 58 | Elise | 0.00 | 0.00 | 0.00 |  |
| 59 | Ezreal | 0.00 | 0.00 | 0.00 |  |
| 60 | Gnar | 0.00 | 0.00 | 0.00 |  |
| 61 | Hwei | 0.00 | 0.00 | 0.00 |  |
| 62 | Jayce | 0.00 | 0.00 | 0.00 |  |
| 63 | Jinx | 0.00 | 0.00 | 0.00 |  |
| 64 | Kai'Sa | 0.00 | 0.00 | 0.00 |  |
| 65 | Karma | 0.00 | 0.00 | 0.00 |  |
| 66 | Kennen | 0.00 | 0.00 | 0.00 |  |
| 67 | Kindred | 0.00 | 0.00 | 0.00 |  |
| 68 | Kog'Maw | 0.00 | 0.00 | 0.00 |  |
| 69 | LeBlanc | 0.00 | 0.00 | 0.00 |  |
| 70 | Lux | 0.00 | 0.00 | 0.00 |  |
| 71 | Nami | 0.00 | 0.00 | 0.00 |  |
| 72 | Neeko | 0.00 | 0.00 | 0.00 |  |
| 73 | Nidalee | 0.00 | 0.00 | 0.00 |  |
| 74 | Renata Glasc | 0.00 | 0.00 | 0.00 |  |
| 75 | Seraphine | 0.00 | 0.00 | 0.00 |  |
| 76 | Smolder | 0.00 | 0.00 | 0.00 |  |
| 77 | Sona | 0.00 | 0.00 | 0.00 |  |
| 78 | Soraka | 0.00 | 0.00 | 0.00 |  |
| 79 | Swain | 0.00 | 0.00 | 0.00 |  |
| 80 | Syndra | 0.00 | 0.00 | 0.00 |  |
| 81 | Twitch | 0.00 | 0.00 | 0.00 |  |
| 82 | Vayne | 0.00 | 0.00 | 0.00 |  |
| 83 | Veigar | 0.00 | 0.00 | 0.00 |  |
| 84 | Viktor | 0.00 | 0.00 | 0.00 |  |
| 85 | Yunara | 0.00 | 0.00 | 0.00 |  |
| 86 | Zeri | 0.00 | 0.00 | 0.00 |  |
| 87 | Ziggs | 0.00 | 0.00 | 0.00 |  |
| 88 | Zilean | 0.00 | 0.00 | 0.00 |  |
| 89 | Zoe | 0.00 | 0.00 | 0.00 |  |
| 90 | Zyra | 0.00 | 0.00 | 0.00 |  |
| 91 | Malphite | -0.01 | 0.26 | 0.27 |  |
| 92 | Thresh | -0.03 | 0.00 | 0.03 |  |
| 93 | Jarvan IV | -0.04 | 0.08 | 0.12 |  |
| 94 | Yone | -0.04 | 0.08 | 0.12 |  |
| 95 | Graves | -0.04 | 0.00 | 0.04 |  |
| 96 | Caitlyn | -0.06 | 0.22 | 0.28 |  |
| 97 | Aurelion Sol | -0.06 | 0.00 | 0.06 |  |
| 98 | Varus | -0.06 | 0.00 | 0.06 |  |
| 99 | Ivern | -0.07 | 0.00 | 0.07 |  |
| 100 | Pantheon | -0.08 | 0.56 | 0.64 |  |
| 101 | Hecarim | -0.08 | 0.08 | 0.16 |  |
| 102 | Ornn | -0.08 | 0.08 | 0.16 |  |
| 103 | Volibear | -0.09 | 0.08 | 0.17 |  |
| 104 | Rakan | -0.10 | 0.00 | 0.10 |  |
| 105 | Sylas | -0.12 | 0.00 | 0.12 |  |
| 106 | Urgot | -0.12 | 0.00 | 0.12 |  |
| 107 | Briar | -0.13 | 0.00 | 0.13 |  |
| 108 | Lillia | -0.13 | 0.00 | 0.13 |  |
| 109 | Quinn | -0.14 | 0.00 | 0.14 |  |
| 110 | Viego | -0.15 | 0.08 | 0.23 |  |
| 111 | Garen | -0.16 | 0.31 | 0.47 |  |
| 112 | Rammus | -0.16 | 0.27 | 0.43 |  |
| 113 | Wukong | -0.16 | 0.00 | 0.16 |  |
| 114 | Rell | -0.16 | 0.00 | 0.16 |  |
| 115 | Shyvana | -0.17 | 0.08 | 0.25 |  |
| 116 | Bel'Veth | -0.17 | 0.00 | 0.17 |  |
| 117 | Qiyana | -0.17 | 0.00 | 0.17 |  |
| 118 | Akali | -0.18 | 0.00 | 0.18 |  |
| 119 | Ambessa | -0.18 | 0.00 | 0.18 |  |
| 120 | Ekko | -0.18 | 0.00 | 0.18 |  |
| 121 | Lee Sin | -0.18 | 0.00 | 0.18 |  |
| 122 | Riven | -0.18 | 0.00 | 0.18 |  |
| 123 | Talon | -0.18 | 0.00 | 0.18 |  |
| 124 | Illaoi | -0.19 | 0.08 | 0.27 |  |
| 125 | Sett | -0.19 | 0.08 | 0.27 |  |
| 126 | Irelia | -0.22 | 0.00 | 0.22 |  |
| 127 | Aatrox | -0.23 | 0.00 | 0.23 |  |
| 128 | Nautilus | -0.23 | 0.00 | 0.23 |  |
| 129 | Tryndamere | -0.23 | 0.00 | 0.23 |  |
| 130 | Akshan | -0.25 | 0.00 | 0.25 |  |
| 131 | Diana | -0.25 | 0.00 | 0.25 |  |
| 132 | Kassadin | -0.25 | 0.00 | 0.25 |  |
| 133 | Pyke | -0.25 | 0.00 | 0.25 |  |
| 134 | Sejuani | -0.25 | 0.00 | 0.25 |  |
| 135 | Nasus | -0.26 | 0.27 | 0.53 |  |
| 136 | Amumu | -0.27 | 0.00 | 0.27 |  |
| 137 | Kha'Zix | -0.27 | 0.00 | 0.27 |  |
| 138 | Leona | -0.27 | 0.00 | 0.27 |  |
| 139 | Locke | -0.27 | 0.00 | 0.27 |  |
| 140 | Renekton | -0.27 | 0.00 | 0.27 |  |
| 141 | Jhin | -0.28 | 0.00 | 0.28 |  |
| 142 | Lucian | -0.28 | 0.00 | 0.28 |  |
| 143 | Miss Fortune | -0.28 | 0.00 | 0.28 |  |
| 144 | Vel'Koz | -0.28 | 0.00 | 0.28 |  |
| 145 | Xerath | -0.31 | 0.00 | 0.31 |  |
| 146 | Vi | -0.32 | 0.08 | 0.40 |  |
| 147 | Ryze | -0.35 | 0.00 | 0.35 |  |
| 148 | Twisted Fate | -0.35 | 0.00 | 0.35 |  |
| 149 | Shen | -0.36 | 0.27 | 0.63 |  |
| 150 | Gragas | -0.37 | 0.00 | 0.37 |  |
| 151 | Karthus | -0.38 | 0.00 | 0.38 |  |
| 152 | Fiddlesticks | -0.40 | 0.00 | 0.40 |  |
| 153 | Janna | -0.40 | 0.00 | 0.40 |  |
| 154 | Mordekaiser | -0.41 | 0.06 | 0.47 |  |
| 155 | Skarner | -0.44 | 0.06 | 0.50 |  |
| 156 | Zac | -0.46 | 0.00 | 0.46 |  |
| 157 | Darius | -0.47 | 0.00 | 0.47 |  |
| 158 | Katarina | -0.47 | 0.00 | 0.47 |  |
| 159 | Poppy | -0.47 | 0.00 | 0.47 |  |
| 160 | Trundle | -0.47 | 0.00 | 0.47 |  |
| 161 | Yorick | -0.47 | 0.00 | 0.47 |  |
| 162 | Taliyah | -0.48 | 0.00 | 0.48 |  |
| 163 | Tahm Kench | -0.49 | 0.00 | 0.49 |  |
| 164 | Taric | -0.50 | 0.00 | 0.50 |  |
| 165 | Blitzcrank | -0.53 | 0.00 | 0.53 |  |
| 166 | Cho'Gath | -0.53 | 0.00 | 0.53 |  |
| 167 | Dr. Mundo | -0.53 | 0.00 | 0.53 |  |
| 168 | Rumble | -0.53 | 0.00 | 0.53 |  |
| 169 | Singed | -0.53 | 0.00 | 0.53 |  |
| 170 | Naafiri | -0.58 | 0.00 | 0.58 |  |
| 171 | Galio | -0.72 | 0.00 | 0.72 |  |
| 172 | Nunu & Willump | -0.78 | 0.12 | 0.90 |  |

# Counters to Zilean (patch 26.23)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Zilean: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Zilean wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Zilean --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Rengar | +0.91 | +1.00 | +1.00 | +1.00 | +0.54 | +1.00 | +0.58 |
| 2 | K'Sante | +0.84 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | +0.90 |
| 3 | Poppy | +0.84 | +1.00 | +1.00 | +1.00 | +0.10 | +1.00 | +0.50 |
| 4 | Vel'Koz | +0.83 | +1.00 | +1.00 | +1.00 | +0.34 | – | +0.01 |
| 5 | Zed | +0.83 | +1.00 | +1.00 | +1.00 | −0.10 | +1.00 | +0.84 |
| 6 | Yorick | +0.83 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | +0.68 |
| 7 | Kled | +0.82 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | +0.41 |
| 8 | Jax | +0.81 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | +0.30 |
| 9 | Nilah | +0.81 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | +0.24 |
| 10 | Rammus | +0.81 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | +0.42 |
| 11 | Tryndamere | +0.81 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | +0.40 |
| 12 | Tristana | +0.81 | +1.00 | +1.00 | +1.00 | +0.12 | +1.00 | −0.14 |
| 13 | Camille | +0.81 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | +0.35 |
| 14 | Graves | +0.81 | +1.00 | +1.00 | +1.00 | +0.15 | +1.00 | −0.31 |
| 15 | Teemo | +0.80 | +1.00 | +1.00 | +1.00 | +0.05 | – | +0.30 |
| 16 | Sylas | +0.80 | +0.99 | +1.00 | +1.00 | +0.05 | +1.00 | −0.05 |
| 17 | Udyr | +0.80 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | +0.12 |
| 18 | Annie | +0.80 | +1.00 | +1.00 | +1.00 | +0.04 | – | +0.25 |
| 19 | Kennen | +0.80 | +1.00 | +1.00 | +1.00 | +0.06 | – | +0.15 |
| 20 | Yunara | +0.80 | +1.00 | +1.00 | +0.99 | +0.21 | – | −0.23 |
| 21 | Dr. Mundo | +0.80 | +1.00 | +1.00 | +1.00 | −0.04 | +0.94 | +0.17 |
| 22 | Kayle | +0.79 | +1.00 | +1.00 | +1.00 | +0.23 | – | −0.39 |
| 23 | Shyvana | +0.79 | +0.98 | +1.00 | +1.00 | −0.11 | +1.00 | +0.27 |
| 24 | Sion | +0.79 | +0.96 | +0.95 | +0.96 | −0.06 | +0.98 | +0.61 |
| 25 | Nasus | +0.79 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | +0.03 |
| 26 | Malzahar | +0.79 | +1.00 | +1.00 | +1.00 | +0.02 | – | +0.13 |
| 27 | Vayne | +0.79 | +1.00 | +1.00 | +1.00 | +0.06 | – | −0.01 |
| 28 | Azir | +0.79 | +1.00 | +1.00 | +1.00 | +0.06 | – | −0.01 |
| 29 | Cassiopeia | +0.78 | +1.00 | +1.00 | +1.00 | +0.04 | – | +0.02 |
| 30 | Heimerdinger | +0.78 | +1.00 | +1.00 | +1.00 | +0.02 | – | +0.00 |
| 31 | Nocturne | +0.78 | +1.00 | +1.00 | +1.00 | −0.32 | +1.00 | +0.56 |
| 32 | Corki | +0.78 | +1.00 | +1.00 | +1.00 | +0.06 | – | −0.14 |
| 33 | Xayah | +0.78 | +1.00 | +1.00 | +1.00 | +0.10 | – | −0.34 |
| 34 | Neeko | +0.77 | +1.00 | +1.00 | +1.00 | +0.04 | – | −0.19 |
| 35 | Jhin | +0.77 | +1.00 | +1.00 | +1.00 | +0.04 | – | −0.21 |
| 36 | Draven | +0.77 | +1.00 | +1.00 | +1.00 | +0.07 | – | −0.31 |
| 37 | Kog'Maw | +0.77 | +1.00 | +1.00 | +1.00 | +0.02 | – | −0.20 |
| 38 | Akshan | +0.77 | +1.00 | +1.00 | +1.00 | −0.03 | – | −0.08 |
| 39 | Smolder | +0.77 | +1.00 | +1.00 | +1.00 | −0.01 | – | −0.13 |
| 40 | Kindred | +0.77 | +1.00 | +1.00 | +1.00 | +0.01 | – | −0.19 |
| 41 | Aphelios | +0.77 | +1.00 | +1.00 | +1.00 | +0.07 | – | −0.40 |
| 42 | Quinn | +0.76 | +1.00 | +1.00 | +1.00 | +0.03 | – | −0.41 |
| 43 | Jayce | +0.74 | +1.00 | +1.00 | +1.00 | +0.13 | +0.05 | +0.37 |
| 44 | Kai'Sa | +0.72 | +1.00 | +1.00 | +0.81 | +0.01 | – | −0.41 |
| 45 | Lulu | +0.71 | +0.73 | +1.00 | +1.00 | +0.05 | – | +0.00 |
| 46 | Yasuo | +0.71 | +0.99 | +0.58 | +0.99 | −0.01 | +1.00 | +0.34 |
| 47 | Diana | +0.62 | +1.00 | +1.00 | +1.00 | +0.11 | −1.00 | +0.09 |
| 48 | Darius | +0.59 | +1.00 | +1.00 | +1.00 | −0.17 | −1.00 | +0.37 |
| 49 | Kayn | +0.58 | +1.00 | +1.00 | +1.00 | −0.14 | −1.00 | −0.06 |
| 50 | Bel'Veth | +0.54 | +0.29 | +1.00 | +1.00 | +0.01 | +0.29 | −0.18 |
| 51 | Gangplank | +0.54 | +1.00 | +0.00 | +1.00 | +0.01 | +1.00 | −0.12 |
| 52 | Mordekaiser | +0.53 | +0.64 | +0.58 | +0.84 | −0.06 | +0.59 | +0.18 |
| 53 | Rumble | +0.49 | +0.50 | +0.89 | +1.00 | −0.07 | −0.59 | +0.18 |
| 54 | Ivern | +0.48 | +0.47 | +1.00 | +0.52 | −0.14 | – | −0.35 |
| 55 | Ashe | +0.48 | −0.09 | +1.00 | +1.00 | +0.06 | – | −0.05 |
| 56 | Fiora | +0.46 | +0.66 | +0.00 | +1.00 | −0.15 | +1.00 | +0.39 |
| 57 | Malphite | +0.42 | +0.18 | +1.00 | +0.01 | −0.05 | +1.00 | +0.52 |
| 58 | Master Yi | +0.39 | +0.00 | +1.00 | +0.00 | +0.04 | +1.00 | +0.59 |
| 59 | Miss Fortune | +0.35 | +1.00 | +1.00 | −1.00 | +0.08 | – | +0.06 |
| 60 | Orianna | +0.34 | +1.00 | +1.00 | −1.00 | +0.06 | – | +0.01 |
| 61 | Fiddlesticks | +0.33 | +1.00 | +1.00 | −1.00 | +0.06 | – | −0.23 |
| 62 | Tahm Kench | +0.31 | +0.52 | +0.73 | −0.03 | −0.03 | +0.11 | −0.17 |
| 63 | Lee Sin | +0.30 | −1.00 | +1.00 | +1.00 | +0.02 | +1.00 | +0.01 |
| 64 | Irelia | +0.30 | −0.26 | +1.00 | +1.00 | +0.00 | −0.91 | +0.14 |
| 65 | Braum | +0.30 | +0.10 | +0.79 | +0.85 | −0.03 | −0.83 | −0.21 |
| 66 | Gwen | +0.28 | −0.40 | +0.49 | +1.00 | −0.28 | +0.96 | +0.12 |
| 67 | Zac | +0.28 | +1.00 | −0.04 | −0.12 | −0.08 | +0.83 | −0.16 |
| 68 | Anivia | +0.27 | +0.35 | +0.27 | +0.47 | −0.06 | – | +0.11 |
| 69 | Ziggs | +0.25 | +1.00 | −1.00 | +1.00 | +0.18 | – | −0.06 |
| 70 | Twisted Fate | +0.21 | −1.00 | +1.00 | +1.00 | +0.01 | – | −0.28 |
| 71 | Alistar | +0.21 | +1.00 | +1.00 | −1.00 | +0.03 | −1.00 | +0.04 |
| 72 | Hwei | +0.19 | −0.86 | +0.75 | +1.00 | +0.04 | – | −0.22 |
| 73 | Taric | +0.18 | +0.26 | +0.19 | +0.22 | +0.00 | +0.24 | +0.06 |
| 74 | Briar | +0.15 | −1.00 | +1.00 | +1.00 | −0.44 | −0.04 | +0.32 |
| 75 | Ornn | +0.13 | +0.29 | +0.01 | +0.38 | −0.06 | −0.06 | −0.09 |
| 76 | Riven | +0.11 | +1.00 | −1.00 | +1.00 | +0.02 | −1.00 | +0.05 |
| 77 | Renekton | +0.10 | −1.00 | +1.00 | +1.00 | −0.10 | −1.00 | +0.30 |
| 78 | Gnar | +0.09 | −1.00 | +1.00 | +1.00 | −0.05 | −1.00 | −0.06 |
| 79 | Wukong | +0.08 | +1.00 | −1.00 | +1.00 | −0.23 | −1.00 | +0.25 |
| 80 | Sett | +0.07 | +1.00 | −1.00 | +1.00 | −0.17 | −1.00 | +0.00 |
| 81 | Warwick | +0.03 | +0.41 | +0.41 | −1.00 | −0.50 | +0.95 | +0.21 |
| 82 | Leona | −0.01 | −1.00 | +0.63 | +1.00 | −0.08 | −1.00 | −0.10 |
| 83 | Olaf | −0.04 | −1.00 | +0.54 | +1.00 | −0.31 | −0.87 | +0.16 |
| 84 | Rakan | −0.04 | +0.00 | −1.00 | +1.00 | −0.16 | +0.00 | +0.62 |
| 85 | Aurora | −0.06 | +0.28 | −0.31 | −0.29 | +0.04 | – | +0.16 |
| 86 | Karthus | −0.07 | −0.10 | −0.07 | −0.09 | +0.05 | −0.14 | −0.01 |
| 87 | Sona | −0.08 | +0.91 | −0.37 | −1.00 | +0.03 | – | −0.12 |
| 88 | Trundle | −0.11 | −1.00 | +1.00 | −1.00 | −0.24 | +1.00 | +0.58 |
| 89 | Viego | −0.11 | −1.00 | +1.00 | +0.00 | −0.09 | −1.00 | −0.04 |
| 90 | Xin Zhao | −0.12 | −1.00 | +0.93 | −1.00 | +0.02 | +1.00 | −0.01 |
| 91 | Gragas | −0.12 | +0.07 | −1.00 | +1.00 | −0.01 | −1.00 | +0.35 |
| 92 | Aurelion Sol | −0.15 | −1.00 | +1.00 | −1.00 | +0.43 | – | +0.03 |
| 93 | Akali | −0.17 | −0.93 | −0.26 | +0.71 | −0.01 | +0.05 | −0.22 |
| 94 | Jinx | −0.17 | −1.00 | +0.21 | +0.21 | +0.12 | – | −0.30 |
| 95 | Zeri | −0.19 | −1.00 | +1.00 | −1.00 | +0.16 | – | +0.02 |
| 96 | Lissandra | −0.22 | −1.00 | +1.00 | −1.00 | −0.04 | – | +0.14 |
| 97 | Lucian | −0.22 | −1.00 | +1.00 | −1.00 | −0.04 | – | +0.11 |
| 98 | Varus | −0.23 | −1.00 | +0.99 | −1.00 | +0.05 | – | −0.20 |
| 99 | Garen | −0.24 | −1.00 | +1.00 | −1.00 | −0.26 | +0.00 | −0.11 |
| 100 | Kalista | −0.25 | −1.00 | +1.00 | −1.00 | −0.09 | – | −0.31 |
| 101 | Kha'Zix | −0.27 | +1.00 | −1.00 | −1.00 | +0.02 | −1.00 | +0.64 |
| 102 | Vi | −0.29 | −1.00 | +1.00 | −1.00 | +0.07 | −1.00 | +0.07 |
| 103 | Zaahen | −0.29 | −0.42 | −0.41 | −0.30 | −0.15 | −0.08 | +0.13 |
| 104 | Ahri | −0.33 | −1.00 | −1.00 | +1.00 | −0.04 | – | +0.17 |
| 105 | Karma | −0.34 | −1.00 | −1.00 | +1.00 | +0.01 | – | −0.13 |
| 106 | Viktor | −0.34 | −1.00 | −1.00 | +1.00 | +0.05 | – | −0.26 |
| 107 | Samira | −0.34 | −1.00 | −0.98 | +1.00 | +0.01 | – | −0.25 |
| 108 | Brand | −0.34 | −0.99 | −0.96 | +1.00 | −0.05 | – | −0.25 |
| 109 | Volibear | −0.35 | −1.00 | +0.57 | −1.00 | −0.26 | −0.21 | +0.27 |
| 110 | Bard | −0.38 | −1.00 | −1.00 | +1.00 | −0.13 | – | −0.43 |
| 111 | Fizz | −0.41 | −1.00 | −1.00 | +0.00 | −0.11 | +1.00 | +0.19 |
| 112 | Pantheon | −0.42 | −1.00 | −1.00 | +1.00 | −0.15 | −1.00 | −0.04 |
| 113 | Caitlyn | −0.43 | −0.29 | −0.35 | −1.00 | −0.01 | −0.48 | −0.37 |
| 114 | Urgot | −0.45 | −1.00 | −1.00 | +0.86 | −0.05 | −1.00 | −0.26 |
| 115 | Mel | −0.49 | −1.00 | +0.00 | −1.00 | +0.08 | – | −0.06 |
| 116 | Naafiri | −0.54 | −1.00 | +0.00 | −1.00 | +0.04 | −1.00 | +0.13 |
| 117 | Vex | −0.57 | −1.00 | −1.00 | +0.00 | −0.04 | – | −0.07 |
| 118 | Zoe | −0.58 | −1.00 | −0.23 | −1.00 | +0.01 | – | −0.24 |
| 119 | Lux | −0.58 | −1.00 | −0.28 | −1.00 | +0.05 | – | −0.22 |
| 120 | Ambessa | −0.59 | −1.00 | −1.00 | −1.00 | −0.07 | +1.00 | +0.37 |
| 121 | Amumu | −0.63 | −1.00 | −0.48 | −1.00 | −0.09 | −0.73 | +0.47 |
| 122 | Kassadin | −0.70 | −1.00 | −1.00 | −1.00 | −0.12 | +0.00 | +0.26 |
| 123 | Veigar | −0.73 | −1.00 | −1.00 | −0.72 | −0.01 | – | −0.18 |
| 124 | Ryze | −0.73 | −0.87 | −0.99 | −1.00 | +0.04 | – | −0.03 |
| 125 | Swain | −0.74 | −1.00 | −0.77 | −1.00 | −0.06 | – | −0.25 |
| 126 | Jarvan IV | −0.74 | −1.00 | −1.00 | −1.00 | +0.21 | −1.00 | +0.58 |
| 127 | Nunu & Willump | −0.76 | −1.00 | −1.00 | −1.00 | +0.34 | −1.00 | −0.20 |
| 128 | Lillia | −0.76 | −0.91 | −0.91 | −1.00 | +0.02 | −1.00 | −0.14 |
| 129 | Milio | −0.76 | −1.00 | −1.00 | −1.00 | +0.20 | – | −0.33 |
| 130 | Nidalee | −0.77 | −1.00 | −0.85 | −1.00 | −0.08 | – | −0.34 |
| 131 | Morgana | −0.77 | −1.00 | −1.00 | −0.68 | −0.11 | −1.00 | −0.38 |
| 132 | Ezreal | −0.77 | −0.99 | −1.00 | −1.00 | +0.00 | – | +0.00 |
| 133 | Taliyah | −0.78 | −1.00 | −1.00 | −1.00 | +0.02 | – | −0.01 |
| 134 | Xerath | −0.78 | −1.00 | −1.00 | −1.00 | +0.08 | – | −0.21 |
| 135 | Sejuani | −0.78 | −1.00 | −1.00 | −1.00 | −0.05 | −0.78 | +0.10 |
| 136 | Zyra | −0.78 | −1.00 | −1.00 | −1.00 | +0.02 | – | −0.13 |
| 137 | Janna | −0.78 | −1.00 | −1.00 | −1.00 | +0.03 | – | −0.15 |
| 138 | Soraka | −0.78 | −1.00 | −1.00 | −1.00 | +0.09 | – | −0.35 |
| 139 | Senna | −0.78 | −1.00 | −1.00 | −1.00 | +0.10 | – | −0.43 |
| 140 | Sivir | −0.78 | −1.00 | −1.00 | −1.00 | −0.00 | – | −0.12 |
| 141 | Syndra | −0.79 | −1.00 | −1.00 | −1.00 | +0.04 | – | −0.27 |
| 142 | Rell | −0.79 | −1.00 | −1.00 | −1.00 | +0.08 | −1.00 | −0.00 |
| 143 | Elise | −0.79 | −1.00 | −1.00 | −1.00 | +0.00 | – | −0.20 |
| 144 | Renata Glasc | −0.79 | −1.00 | −1.00 | −1.00 | +0.06 | – | −0.36 |
| 145 | Nami | −0.79 | −1.00 | −1.00 | −1.00 | −0.02 | – | −0.14 |
| 146 | Twitch | −0.79 | −1.00 | −1.00 | −1.00 | −0.00 | – | −0.19 |
| 147 | LeBlanc | −0.79 | −1.00 | −1.00 | −1.00 | +0.00 | – | −0.24 |
| 148 | Hecarim | −0.79 | −1.00 | −1.00 | −1.00 | −0.02 | −1.00 | +0.24 |
| 149 | Nautilus | −0.79 | −1.00 | −1.00 | −1.00 | −0.02 | −1.00 | +0.19 |
| 150 | Skarner | −0.79 | −1.00 | −1.00 | −1.00 | −0.02 | −1.00 | +0.16 |
| 151 | Seraphine | −0.80 | −1.00 | −1.00 | −1.00 | +0.02 | – | −0.41 |
| 152 | Shen | −0.80 | −1.00 | −1.00 | −1.00 | −0.08 | −1.00 | +0.15 |
| 153 | Maokai | −0.81 | −1.00 | −1.00 | −1.00 | −0.02 | −1.00 | −0.06 |
| 154 | Katarina | −0.81 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −0.17 |
| 155 | Qiyana | −0.81 | −1.00 | −1.00 | −1.00 | −0.15 | −1.00 | +0.32 |
| 156 | Blitzcrank | −0.81 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | +0.02 |
| 157 | Talon | −0.81 | −1.00 | −1.00 | −1.00 | −0.02 | −1.00 | −0.15 |
| 158 | Galio | −0.81 | −1.00 | −1.00 | −1.00 | −0.06 | −1.00 | −0.05 |
| 159 | Cho'Gath | −0.81 | −1.00 | −0.98 | −0.98 | −0.06 | −1.00 | −0.27 |
| 160 | Ekko | −0.82 | −1.00 | −1.00 | −1.00 | −0.11 | −1.00 | −0.01 |
| 161 | Pyke | −0.82 | −1.00 | −1.00 | −1.00 | −0.13 | −1.00 | −0.00 |
| 162 | Vladimir | −0.82 | −1.00 | −1.00 | −1.00 | −0.10 | −1.00 | −0.10 |
| 163 | Illaoi | −0.82 | −1.00 | −1.00 | −1.00 | −0.09 | −1.00 | −0.13 |
| 164 | Evelynn | −0.82 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | −0.33 |
| 165 | Yuumi | −0.83 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | −0.46 |
| 166 | Locke | −0.83 | −1.00 | −1.00 | −1.00 | −0.15 | −1.00 | −0.17 |
| 167 | Shaco | −0.83 | −1.00 | −1.00 | −1.00 | −0.16 | −1.00 | −0.19 |
| 168 | Thresh | −0.84 | −1.00 | −1.00 | −1.00 | −0.11 | −1.00 | −0.46 |
| 169 | Aatrox | −0.84 | −1.00 | −1.00 | −1.00 | −0.23 | −0.92 | −0.39 |
| 170 | Yone | −0.85 | −1.00 | −1.00 | −1.00 | −0.25 | −1.00 | −0.18 |
| 171 | Rek'Sai | −0.86 | −1.00 | −1.00 | −1.00 | −0.49 | −1.00 | +0.22 |
| 172 | Singed | −0.87 | −1.00 | −1.00 | −1.00 | −0.50 | −1.00 | +0.06 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Zilean's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Zilean's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Zilean` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Sivir (net +0.68)

- **0.47** spell shield: Spell Shield's spell shield blocks Zilean's Time Bomb. Spell shield for 1.5 s, long enough to use ahead of Time Bomb. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Zilean Q Time Bomb)
- **0.41** spell shield: Spell Shield's spell shield blocks Zilean's Time Warp. Spell shield for 1.5 s, long enough to use ahead of Time Warp. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Zilean E Time Warp)

#### 2. Braum (net +0.61)

- **0.70** projectile block: Unbreakable blocks Zilean's Time Bomb, a projectile. Unbreakable for 4 s, long enough to use ahead of Time Bomb. (Braum E Unbreakable → Zilean Q Time Bomb)
- **0.45** projectile block: Unbreakable blocks Zilean's basic attacks, which are projectiles. Unbreakable lasts 4 s on a 8 s cooldown. (Braum E Unbreakable → Zilean basic attacks)
- Watch out: Zilean's basic attacks reach 425 units farther than Braum's (550 vs 125 attack range).

#### 3. Samira (net +0.56)

- **0.43** projectile block: Blade Whirl blocks Zilean's Time Bomb, a projectile. Blade Whirl for 0.75 s; Time Bomb takes 0.25 s to land, enough to react. (Samira W Blade Whirl → Zilean Q Time Bomb)
- **0.27** projectile block: Blade Whirl blocks Zilean's basic attacks, which are projectiles. Blade Whirl lasts 0.75 s on a 22 s cooldown. (Samira W Blade Whirl → Zilean basic attacks)

#### 4. Mel (net +0.55)

- **0.42** projectile block: Rebuttal blocks Zilean's Time Bomb, a projectile. Rebuttal for ?; Time Bomb takes 0.25 s to land, enough to react. (Mel W Rebuttal → Zilean Q Time Bomb)
- **0.26** projectile block: Rebuttal blocks Zilean's basic attacks, which are projectiles. Rebuttal lasts ? on a 24 s cooldown. (Mel W Rebuttal → Zilean basic attacks)

#### 5. Nocturne (net +0.47)

- **0.56** spell shield: Shroud of Darkness's spell shield blocks Zilean's Time Bomb. Spell shield for 1.5 s, long enough to use ahead of Time Bomb. A spell shield blocks only the first enemy ability that reaches it. (Nocturne W Shroud of Darkness → Zilean Q Time Bomb)
- **0.45** spell shield: Shroud of Darkness's spell shield blocks Zilean's Time Warp. Spell shield for 1.5 s, long enough to use ahead of Time Warp. A spell shield blocks only the first enemy ability that reaches it. (Nocturne W Shroud of Darkness → Zilean E Time Warp)
- Watch out: Zilean's basic attacks reach 425 units farther than Nocturne's (550 vs 125 attack range).

#### 6. Yasuo (net +0.46)

- **0.48** projectile block: Wind Wall blocks Zilean's Time Bomb, a projectile. Wind Wall for 4 s, long enough to use ahead of Time Bomb. (Yasuo W Wind Wall → Zilean Q Time Bomb)
- **0.35** projectile block: Wind Wall blocks Zilean's basic attacks, which are projectiles. Wind Wall lasts 4 s on a 17 s cooldown. (Yasuo W Wind Wall → Zilean basic attacks)
- Watch out: Zilean's basic attacks reach 375 units farther than Yasuo's (550 vs 175 attack range).

#### 7. Udyr (net +0.44)

- **0.70** cc immunity: Blazing Stampede makes Udyr immune to Zilean's Time Bomb (stun). Immune for 1.5 s, long enough to use ahead of Time Bomb. (Udyr E Blazing Stampede → Zilean Q Time Bomb)
- **0.11** cc immunity: Blazing Stampede makes Udyr immune to Zilean's Time Warp (slow). Immune for 1.5 s, long enough to use ahead of Time Warp. (Udyr E Blazing Stampede → Zilean E Time Warp)
- Watch out: Zilean's basic attacks reach 425 units farther than Udyr's (550 vs 125 attack range).

#### 8. Teemo (net +0.43)

- **0.43** blind: Blinding Dart's blind makes Zilean's basic attacks miss for 3 s. Blind for 3 s on a 7 s cooldown. (Teemo Q Blinding Dart → Zilean basic attacks)

#### 9. Fiora (net +0.42)

- **0.59** parry: Riposte parries Zilean's Time Bomb and stuns back. Parry for 0.75 s; Time Bomb takes 0.25 s to land, enough to react. Negating Time Bomb's immobilizing effect turns Riposte's slow into a stun (2 s). (Fiora W Riposte → Zilean Q Time Bomb)
- **0.26** parry: Riposte parries Zilean's Time Warp. Parry for 0.75 s; Time Warp lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. (Fiora W Riposte → Zilean E Time Warp)
- **0.08** attack speed slow: Riposte cuts Zilean's attack speed by 25% for 2 s. 2 s on a 16 s cooldown. (Fiora W Riposte → Zilean basic attacks)
- Watch out: Zilean's basic attacks reach 400 units farther than Fiora's (550 vs 150 attack range).

#### 10. Morgana (net +0.39)

- **0.49** cc immunity: Black Shield makes Morgana immune to Zilean's Time Bomb (stun). Immune for 5 s, long enough to use ahead of Time Bomb. (Morgana E Black Shield → Zilean Q Time Bomb)
- **0.11** cc immunity: Black Shield makes Morgana immune to Zilean's Time Warp (slow). Immune for 5 s, long enough to use ahead of Time Warp. (Morgana E Black Shield → Zilean E Time Warp)
- Watch out: Zilean's basic attacks reach 100 units farther than Morgana's (550 vs 450 attack range).

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Sivir | +0.68 | 0.68 | 0.00 |  |
| 2 | Braum | +0.61 | 0.93 | 0.32 | projectile block (Unbreakable), projectile block (Unbreakable) |
| 3 | Samira | +0.56 | 0.56 | 0.00 | projectile block (Blade Whirl) |
| 4 | Mel | +0.55 | 0.55 | 0.00 | projectile block (Rebuttal) |
| 5 | Nocturne | +0.47 | 0.79 | 0.32 |  |
| 6 | Yasuo | +0.46 | 0.66 | 0.20 | projectile block (Wind Wall) |
| 7 | Udyr | +0.44 | 0.76 | 0.32 |  |
| 8 | Teemo | +0.43 | 0.43 | 0.00 | blind (Blinding Dart) |
| 9 | Fiora | +0.42 | 0.74 | 0.32 |  |
| 10 | Morgana | +0.39 | 0.55 | 0.16 |  |
| 11 | Milio | +0.35 | 0.35 | 0.00 |  |
| 12 | Fizz | +0.34 | 0.49 | 0.15 |  |
| 13 | Bard | +0.31 | 0.31 | 0.00 |  |
| 14 | Lissandra | +0.31 | 0.31 | 0.00 |  |
| 15 | Vladimir | +0.30 | 0.55 | 0.25 |  |
| 16 | Kayle | +0.30 | 0.30 | 0.00 |  |
| 17 | Lulu | +0.30 | 0.30 | 0.00 |  |
| 18 | Xayah | +0.30 | 0.30 | 0.00 |  |
| 19 | Kalista | +0.27 | 0.27 | 0.00 |  |
| 20 | Tristana | +0.27 | 0.27 | 0.00 |  |
| 21 | Aurora | +0.23 | 0.23 | 0.00 |  |
| 22 | Kled | +0.21 | 0.33 | 0.12 |  |
| 23 | Zaahen | +0.14 | 0.34 | 0.20 |  |
| 24 | Maokai | +0.13 | 0.45 | 0.32 |  |
| 25 | Rek'Sai | +0.11 | 0.31 | 0.20 |  |
| 26 | Varus | +0.11 | 0.22 | 0.11 |  |
| 27 | Annie | +0.08 | 0.08 | 0.00 |  |
| 28 | Camille | +0.07 | 0.23 | 0.16 |  |
| 29 | Aphelios | +0.05 | 0.05 | 0.00 |  |
| 30 | Heimerdinger | +0.05 | 0.05 | 0.00 |  |
| 31 | Gwen | +0.04 | 0.36 | 0.32 |  |
| 32 | Nilah | +0.04 | 0.30 | 0.26 |  |
| 33 | Jax | +0.03 | 0.35 | 0.32 |  |
| 34 | Evelynn | +0.01 | 0.23 | 0.22 |  |
| 35 | Shaco | +0.01 | 0.23 | 0.22 |  |
| 36 | Zed | +0.01 | 0.23 | 0.22 |  |
| 37 | Ahri | 0.00 | 0.00 | 0.00 |  |
| 38 | Anivia | 0.00 | 0.00 | 0.00 |  |
| 39 | Ashe | 0.00 | 0.00 | 0.00 |  |
| 40 | Azir | 0.00 | 0.00 | 0.00 |  |
| 41 | Brand | 0.00 | 0.00 | 0.00 |  |
| 42 | Cassiopeia | 0.00 | 0.00 | 0.00 |  |
| 43 | Corki | 0.00 | 0.00 | 0.00 |  |
| 44 | Elise | 0.00 | 0.00 | 0.00 |  |
| 45 | Ezreal | 0.00 | 0.00 | 0.00 |  |
| 46 | Gnar | 0.00 | 0.00 | 0.00 |  |
| 47 | Hwei | 0.00 | 0.00 | 0.00 |  |
| 48 | Jayce | 0.00 | 0.00 | 0.00 |  |
| 49 | Jinx | 0.00 | 0.00 | 0.00 |  |
| 50 | Kai'Sa | 0.00 | 0.00 | 0.00 |  |
| 51 | Karma | 0.00 | 0.00 | 0.00 |  |
| 52 | Kennen | 0.00 | 0.00 | 0.00 |  |
| 53 | Kindred | 0.00 | 0.00 | 0.00 |  |
| 54 | Kog'Maw | 0.00 | 0.00 | 0.00 |  |
| 55 | LeBlanc | 0.00 | 0.00 | 0.00 |  |
| 56 | Lux | 0.00 | 0.00 | 0.00 |  |
| 57 | Nami | 0.00 | 0.00 | 0.00 |  |
| 58 | Neeko | 0.00 | 0.00 | 0.00 |  |
| 59 | Nidalee | 0.00 | 0.00 | 0.00 |  |
| 60 | Orianna | 0.00 | 0.00 | 0.00 |  |
| 61 | Renata Glasc | 0.00 | 0.00 | 0.00 |  |
| 62 | Senna | 0.00 | 0.00 | 0.00 |  |
| 63 | Seraphine | 0.00 | 0.00 | 0.00 |  |
| 64 | Sona | 0.00 | 0.00 | 0.00 |  |
| 65 | Soraka | 0.00 | 0.00 | 0.00 |  |
| 66 | Swain | 0.00 | 0.00 | 0.00 |  |
| 67 | Twitch | 0.00 | 0.00 | 0.00 |  |
| 68 | Vayne | 0.00 | 0.00 | 0.00 |  |
| 69 | Veigar | 0.00 | 0.00 | 0.00 |  |
| 70 | Vex | 0.00 | 0.00 | 0.00 |  |
| 71 | Viktor | 0.00 | 0.00 | 0.00 |  |
| 72 | Yunara | 0.00 | 0.00 | 0.00 |  |
| 73 | Zeri | 0.00 | 0.00 | 0.00 |  |
| 74 | Ziggs | 0.00 | 0.00 | 0.00 |  |
| 75 | Zoe | 0.00 | 0.00 | 0.00 |  |
| 76 | Zyra | 0.00 | 0.00 | 0.00 |  |
| 77 | Malzahar | -0.02 | 0.38 | 0.40 |  |
| 78 | Yuumi | -0.03 | 0.49 | 0.52 |  |
| 79 | Alistar | -0.03 | 0.29 | 0.32 |  |
| 80 | Thresh | -0.05 | 0.00 | 0.05 |  |
| 81 | Graves | -0.07 | 0.00 | 0.07 |  |
| 82 | Master Yi | -0.10 | 0.43 | 0.53 |  |
| 83 | Caitlyn | -0.10 | 0.18 | 0.28 |  |
| 84 | Rengar | -0.11 | 0.54 | 0.65 |  |
| 85 | Malphite | -0.11 | 0.21 | 0.32 |  |
| 86 | Xin Zhao | -0.14 | 0.16 | 0.30 |  |
| 87 | Rakan | -0.14 | 0.00 | 0.14 |  |
| 88 | Jarvan IV | -0.15 | 0.00 | 0.15 |  |
| 89 | Sylas | -0.15 | 0.00 | 0.15 |  |
| 90 | Yone | -0.15 | 0.00 | 0.15 |  |
| 91 | Briar | -0.16 | 0.00 | 0.16 |  |
| 92 | K'Sante | -0.16 | 0.00 | 0.16 |  |
| 93 | Urgot | -0.16 | 0.00 | 0.16 |  |
| 94 | Gangplank | -0.18 | 0.47 | 0.65 |  |
| 95 | Lillia | -0.18 | 0.00 | 0.18 |  |
| 96 | Smolder | -0.19 | 0.00 | 0.19 |  |
| 97 | Hecarim | -0.20 | 0.00 | 0.20 |  |
| 98 | Wukong | -0.20 | 0.00 | 0.20 |  |
| 99 | Ornn | -0.20 | 0.00 | 0.20 |  |
| 100 | Quinn | -0.20 | 0.00 | 0.20 |  |
| 101 | Rell | -0.20 | 0.00 | 0.20 |  |
| 102 | Ivern | -0.21 | 0.00 | 0.21 |  |
| 103 | Akali | -0.22 | 0.00 | 0.22 |  |
| 104 | Ambessa | -0.22 | 0.00 | 0.22 |  |
| 105 | Bel'Veth | -0.22 | 0.00 | 0.22 |  |
| 106 | Ekko | -0.22 | 0.00 | 0.22 |  |
| 107 | Lee Sin | -0.22 | 0.00 | 0.22 |  |
| 108 | Qiyana | -0.22 | 0.00 | 0.22 |  |
| 109 | Riven | -0.22 | 0.00 | 0.22 |  |
| 110 | Talon | -0.22 | 0.00 | 0.22 |  |
| 111 | Volibear | -0.22 | 0.00 | 0.22 |  |
| 112 | Akshan | -0.28 | 0.00 | 0.28 |  |
| 113 | Aurelion Sol | -0.28 | 0.00 | 0.28 |  |
| 114 | Irelia | -0.28 | 0.00 | 0.28 |  |
| 115 | Jhin | -0.28 | 0.00 | 0.28 |  |
| 116 | Lucian | -0.28 | 0.00 | 0.28 |  |
| 117 | Miss Fortune | -0.28 | 0.00 | 0.28 |  |
| 118 | Vel'Koz | -0.28 | 0.00 | 0.28 |  |
| 119 | Olaf | -0.30 | 0.35 | 0.65 |  |
| 120 | Rammus | -0.30 | 0.32 | 0.62 |  |
| 121 | Aatrox | -0.30 | 0.00 | 0.30 |  |
| 122 | Nautilus | -0.30 | 0.00 | 0.30 |  |
| 123 | Tryndamere | -0.30 | 0.00 | 0.30 |  |
| 124 | Nasus | -0.32 | 0.33 | 0.65 |  |
| 125 | Singed | -0.32 | 0.33 | 0.65 |  |
| 126 | Garen | -0.32 | 0.29 | 0.61 |  |
| 127 | Amumu | -0.32 | 0.00 | 0.32 |  |
| 128 | Diana | -0.32 | 0.00 | 0.32 |  |
| 129 | Illaoi | -0.32 | 0.00 | 0.32 |  |
| 130 | Kassadin | -0.32 | 0.00 | 0.32 |  |
| 131 | Kha'Zix | -0.32 | 0.00 | 0.32 |  |
| 132 | Leona | -0.32 | 0.00 | 0.32 |  |
| 133 | Renekton | -0.32 | 0.00 | 0.32 |  |
| 134 | Sejuani | -0.32 | 0.00 | 0.32 |  |
| 135 | Sett | -0.32 | 0.00 | 0.32 |  |
| 136 | Shyvana | -0.32 | 0.00 | 0.32 |  |
| 137 | Xerath | -0.33 | 0.00 | 0.33 |  |
| 138 | Shen | -0.34 | 0.33 | 0.67 |  |
| 139 | Ryze | -0.35 | 0.00 | 0.35 |  |
| 140 | Twisted Fate | -0.35 | 0.00 | 0.35 |  |
| 141 | Katarina | -0.38 | 0.22 | 0.60 |  |
| 142 | Sion | -0.39 | 0.37 | 0.76 |  |
| 143 | Viego | -0.39 | 0.00 | 0.39 |  |
| 144 | Janna | -0.40 | 0.00 | 0.40 |  |
| 145 | Kayn | -0.42 | 0.23 | 0.65 |  |
| 146 | Draven | -0.44 | 0.00 | 0.44 |  |
| 147 | Karthus | -0.44 | 0.00 | 0.44 |  |
| 148 | Syndra | -0.44 | 0.00 | 0.44 |  |
| 149 | Fiddlesticks | -0.47 | 0.00 | 0.47 |  |
| 150 | Pantheon | -0.48 | 0.23 | 0.71 |  |
| 151 | Taliyah | -0.48 | 0.00 | 0.48 |  |
| 152 | Gragas | -0.49 | 0.00 | 0.49 |  |
| 153 | Poppy | -0.52 | 0.00 | 0.52 |  |
| 154 | Mordekaiser | -0.53 | 0.08 | 0.61 |  |
| 155 | Warwick | -0.54 | 0.35 | 0.89 |  |
| 156 | Skarner | -0.59 | 0.06 | 0.65 |  |
| 157 | Darius | -0.61 | 0.00 | 0.61 |  |
| 158 | Naafiri | -0.61 | 0.00 | 0.61 |  |
| 159 | Trundle | -0.61 | 0.00 | 0.61 |  |
| 160 | Yorick | -0.61 | 0.00 | 0.61 |  |
| 161 | Blitzcrank | -0.65 | 0.00 | 0.65 |  |
| 162 | Cho'Gath | -0.65 | 0.00 | 0.65 |  |
| 163 | Dr. Mundo | -0.65 | 0.00 | 0.65 |  |
| 164 | Rumble | -0.65 | 0.00 | 0.65 |  |
| 165 | Taric | -0.65 | 0.00 | 0.65 |  |
| 166 | Vi | -0.65 | 0.00 | 0.65 |  |
| 167 | Locke | -0.76 | 0.00 | 0.76 |  |
| 168 | Tahm Kench | -0.80 | 0.00 | 0.80 |  |
| 169 | Zac | -0.80 | 0.00 | 0.80 |  |
| 170 | Galio | -0.81 | 0.00 | 0.81 |  |
| 171 | Nunu & Willump | -1.00 | 0.14 | 1.14 |  |
| 172 | Pyke | -1.12 | 0.00 | 1.12 |  |

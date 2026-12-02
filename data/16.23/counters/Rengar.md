# Counters to Rengar (patch 26.23)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Rengar: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Rengar wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Rengar --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Vayne | +0.88 | +1.00 | +1.00 | +1.00 | +0.29 | +1.00 | +0.75 |
| 2 | Nilah | +0.80 | +1.00 | +1.00 | +1.00 | +0.09 | +1.00 | −0.24 |
| 3 | K'Sante | +0.79 | +1.00 | +1.00 | +1.00 | −0.19 | +1.00 | +0.31 |
| 4 | Morgana | +0.79 | +0.99 | +0.97 | +1.00 | +0.09 | +1.00 | −0.32 |
| 5 | Graves | +0.79 | +1.00 | +1.00 | +1.00 | +0.14 | +1.00 | −0.68 |
| 6 | Yorick | +0.78 | +1.00 | +1.00 | +1.00 | −0.19 | – | +0.56 |
| 7 | Corki | +0.77 | +1.00 | +1.00 | +1.00 | +0.08 | +1.00 | −0.94 |
| 8 | Ornn | +0.76 | +0.99 | +1.00 | +1.00 | −0.03 | – | −0.11 |
| 9 | Tahm Kench | +0.76 | +1.00 | +1.00 | +1.00 | −0.17 | – | +0.15 |
| 10 | Poppy | +0.76 | +1.00 | +1.00 | +1.00 | −0.23 | – | +0.31 |
| 11 | Dr. Mundo | +0.75 | +1.00 | +1.00 | +1.00 | −0.11 | – | −0.10 |
| 12 | Malphite | +0.75 | +0.95 | +1.00 | +1.00 | −0.15 | – | +0.19 |
| 13 | Rammus | +0.75 | +1.00 | +1.00 | +1.00 | −0.17 | – | +0.02 |
| 14 | Nasus | +0.74 | +1.00 | +1.00 | +1.00 | −0.38 | – | +0.55 |
| 15 | Ashe | +0.74 | +1.00 | +1.00 | +1.00 | −0.36 | +1.00 | −0.07 |
| 16 | Teemo | +0.74 | +1.00 | +1.00 | +1.00 | −0.39 | +1.00 | +0.01 |
| 17 | Kog'Maw | +0.74 | +1.00 | +1.00 | +1.00 | −0.28 | +1.00 | −0.35 |
| 18 | Cassiopeia | +0.74 | +0.98 | +0.89 | +0.96 | +0.10 | +0.80 | −0.31 |
| 19 | Udyr | +0.73 | +1.00 | +1.00 | +1.00 | −0.31 | – | +0.12 |
| 20 | Nocturne | +0.73 | +1.00 | +1.00 | +1.00 | −0.50 | – | +0.65 |
| 21 | Aphelios | +0.73 | +1.00 | +1.00 | +1.00 | −0.28 | +1.00 | −0.58 |
| 22 | Kayle | +0.73 | +1.00 | +1.00 | +1.00 | −0.24 | +1.00 | −0.72 |
| 23 | Xayah | +0.73 | +1.00 | +1.00 | +1.00 | −0.43 | +1.00 | −0.13 |
| 24 | Volibear | +0.73 | +1.00 | +1.00 | +1.00 | −0.33 | – | +0.07 |
| 25 | Darius | +0.73 | +1.00 | +1.00 | +1.00 | −0.31 | – | +0.00 |
| 26 | Master Yi | +0.73 | +1.00 | +1.00 | +1.00 | −0.42 | – | +0.32 |
| 27 | Xin Zhao | +0.73 | +1.00 | +1.00 | +1.00 | −0.25 | – | −0.19 |
| 28 | Rell | +0.72 | +1.00 | +1.00 | +1.00 | −0.41 | +1.00 | −0.28 |
| 29 | Jax | +0.72 | +1.00 | +1.00 | +1.00 | −0.37 | – | +0.09 |
| 30 | Taric | +0.72 | +1.00 | +1.00 | +1.00 | −0.28 | – | −0.18 |
| 31 | Garen | +0.72 | +1.00 | +1.00 | +1.00 | −0.11 | – | −0.70 |
| 32 | Fiora | +0.72 | +1.00 | +1.00 | +1.00 | −0.38 | – | +0.10 |
| 33 | Trundle | +0.72 | +1.00 | +1.00 | +1.00 | −0.44 | – | +0.28 |
| 34 | Bel'Veth | +0.72 | +1.00 | +1.00 | +1.00 | −0.13 | – | −0.75 |
| 35 | Pantheon | +0.72 | +1.00 | +1.00 | +1.00 | −0.45 | – | +0.22 |
| 36 | Sett | +0.71 | +1.00 | +1.00 | +1.00 | −0.37 | – | −0.10 |
| 37 | Lulu | +0.71 | +1.00 | +1.00 | +1.00 | −0.44 | +1.00 | −0.49 |
| 38 | Shyvana | +0.71 | +1.00 | +1.00 | +1.00 | −0.41 | – | −0.02 |
| 39 | Wukong | +0.71 | +1.00 | +1.00 | +1.00 | −0.28 | – | −0.39 |
| 40 | Viego | +0.71 | +1.00 | +1.00 | +1.00 | −0.42 | – | −0.01 |
| 41 | Gwen | +0.71 | +1.00 | +1.00 | +1.00 | −0.41 | – | −0.04 |
| 42 | Gangplank | +0.71 | +1.00 | +1.00 | +1.00 | −0.29 | – | −0.42 |
| 43 | Sion | +0.70 | +1.00 | +1.00 | +1.00 | −0.43 | – | −0.04 |
| 44 | Yasuo | +0.70 | +1.00 | +1.00 | +1.00 | −0.43 | – | −0.05 |
| 45 | Camille | +0.70 | +1.00 | +1.00 | +1.00 | −0.51 | – | +0.18 |
| 46 | Skarner | +0.70 | +1.00 | +1.00 | +1.00 | −0.37 | – | −0.33 |
| 47 | Renekton | +0.70 | +1.00 | +1.00 | +1.00 | −0.49 | – | −0.01 |
| 48 | Warwick | +0.69 | +1.00 | +1.00 | +1.00 | −0.34 | – | −0.50 |
| 49 | Braum | +0.69 | +1.00 | +1.00 | +1.00 | −0.49 | – | −0.04 |
| 50 | Lee Sin | +0.69 | +1.00 | +1.00 | +1.00 | −0.41 | – | −0.32 |
| 51 | Diana | +0.69 | +1.00 | +1.00 | +1.00 | −0.45 | – | −0.22 |
| 52 | Irelia | +0.69 | +1.00 | +1.00 | +1.00 | −0.41 | – | −0.31 |
| 53 | Fizz | +0.69 | +1.00 | +1.00 | +1.00 | −0.44 | – | −0.26 |
| 54 | Vi | +0.69 | +1.00 | +1.00 | +1.00 | −0.48 | – | −0.16 |
| 55 | Zaahen | +0.69 | +1.00 | +1.00 | +1.00 | −0.30 | – | −0.73 |
| 56 | Yone | +0.69 | +1.00 | +1.00 | +1.00 | −0.43 | – | −0.37 |
| 57 | Kai'Sa | +0.68 | +1.00 | +1.00 | +1.00 | −0.45 | +1.00 | −0.98 |
| 58 | Alistar | +0.68 | +1.00 | +1.00 | +1.00 | −0.43 | – | −0.42 |
| 59 | Cho'Gath | +0.68 | +1.00 | +1.00 | +1.00 | −0.42 | – | −0.45 |
| 60 | Tryndamere | +0.68 | +1.00 | +1.00 | +1.00 | −0.49 | – | −0.36 |
| 61 | Kled | +0.68 | +1.00 | +1.00 | +1.00 | −0.54 | – | −0.20 |
| 62 | Ivern | +0.67 | +1.00 | +1.00 | +0.94 | −0.46 | +0.91 | −0.80 |
| 63 | Olaf | +0.67 | +1.00 | +1.00 | +1.00 | −0.42 | – | −0.72 |
| 64 | Mordekaiser | +0.67 | +0.87 | +1.00 | +1.00 | −0.46 | – | +0.03 |
| 65 | Tristana | +0.66 | +1.00 | +1.00 | +1.00 | −0.15 | +0.08 | −0.41 |
| 66 | Aatrox | +0.64 | +1.00 | +1.00 | +1.00 | −0.56 | – | −0.89 |
| 67 | Gnar | +0.63 | +1.00 | +1.00 | +1.00 | −0.39 | +0.04 | −0.30 |
| 68 | Urgot | +0.61 | +1.00 | +1.00 | +1.00 | +0.12 | −1.00 | −0.19 |
| 69 | Kalista | +0.61 | +1.00 | +1.00 | +1.00 | −0.41 | +0.01 | −0.63 |
| 70 | Elise | +0.54 | +1.00 | +1.00 | +1.00 | −0.22 | −1.00 | −0.57 |
| 71 | Heimerdinger | +0.53 | +1.00 | +1.00 | +1.00 | −0.32 | −1.00 | −0.41 |
| 72 | Illaoi | +0.52 | +0.41 | +1.00 | +1.00 | −0.42 | – | −0.39 |
| 73 | Jhin | +0.50 | +0.91 | +1.00 | +1.00 | −0.39 | −1.00 | −0.40 |
| 74 | Kayn | +0.43 | +1.00 | +1.00 | −0.13 | −0.46 | – | −0.42 |
| 75 | Draven | +0.43 | +0.56 | +1.00 | +1.00 | −0.23 | −1.00 | −0.57 |
| 76 | Amumu | +0.43 | +0.55 | +0.55 | +0.90 | −0.50 | – | +0.08 |
| 77 | Twisted Fate | +0.34 | +1.00 | +1.00 | −1.00 | −0.37 | +1.00 | −0.05 |
| 78 | Yunara | +0.34 | +0.25 | +0.25 | +1.00 | −0.41 | +1.00 | −0.53 |
| 79 | Quinn | +0.32 | +1.00 | +1.00 | −1.00 | +0.09 | +0.49 | −0.85 |
| 80 | Samira | +0.30 | −0.60 | +1.00 | +1.00 | −0.47 | +1.00 | −0.56 |
| 81 | Jayce | +0.26 | +1.00 | −0.64 | +1.00 | −0.40 | – | +0.03 |
| 82 | Zeri | +0.23 | +1.00 | −1.00 | +1.00 | −0.48 | +1.00 | +0.04 |
| 83 | Maokai | +0.20 | +0.00 | +1.00 | +0.00 | −0.34 | – | −0.39 |
| 84 | Riven | +0.16 | +1.00 | −1.00 | +1.00 | −0.28 | – | −0.29 |
| 85 | Jarvan IV | +0.16 | −1.00 | +1.00 | +1.00 | −0.36 | – | −0.13 |
| 86 | Kassadin | +0.14 | +1.00 | −1.00 | +1.00 | −0.47 | – | +0.01 |
| 87 | Anivia | +0.14 | +0.06 | +0.01 | +1.00 | −0.50 | +0.03 | −0.12 |
| 88 | Sejuani | +0.14 | −1.00 | +1.00 | +1.00 | −0.47 | – | −0.16 |
| 89 | Zac | −0.00 | −1.00 | +0.54 | +0.92 | −0.41 | – | −0.26 |
| 90 | Neeko | −0.06 | +0.89 | +0.39 | −1.00 | −0.39 | −1.00 | −0.48 |
| 91 | Zed | −0.10 | +1.00 | −1.00 | +0.00 | −0.54 | – | −0.17 |
| 92 | Varus | −0.20 | −1.00 | +0.93 | −1.00 | −0.45 | +1.00 | −0.39 |
| 93 | Malzahar | −0.29 | −0.03 | +0.40 | −1.00 | −0.43 | −1.00 | −0.27 |
| 94 | Gragas | −0.33 | −0.78 | −0.81 | +1.00 | −0.20 | −1.00 | −0.05 |
| 95 | Ekko | −0.34 | +1.00 | −1.00 | −1.00 | −0.49 | – | −0.61 |
| 96 | Vel'Koz | −0.37 | −1.00 | −1.00 | +0.85 | −0.36 | +0.25 | −0.26 |
| 97 | Azir | −0.39 | −1.00 | +1.00 | −1.00 | −0.48 | −1.00 | −0.26 |
| 98 | Leona | −0.39 | −0.48 | +0.20 | −1.00 | −0.46 | – | −0.19 |
| 99 | Shen | −0.39 | −1.00 | −1.00 | +1.00 | −0.27 | – | −0.22 |
| 100 | Ambessa | −0.41 | −1.00 | −1.00 | +1.00 | −0.32 | – | −0.39 |
| 101 | Caitlyn | −0.43 | +0.81 | −1.00 | −1.00 | −0.43 | −0.87 | −0.56 |
| 102 | Rakan | −0.45 | −1.00 | −1.00 | +1.00 | −0.40 | −1.00 | +0.13 |
| 103 | Kennen | −0.46 | −1.00 | −1.00 | +1.00 | −0.39 | −1.00 | −0.05 |
| 104 | Kindred | −0.48 | −1.00 | −1.00 | +1.00 | −0.41 | −1.00 | −0.34 |
| 105 | Miss Fortune | −0.48 | −1.00 | −1.00 | +1.00 | −0.43 | −1.00 | −0.32 |
| 106 | Lucian | −0.49 | −1.00 | −1.00 | +1.00 | −0.46 | −1.00 | −0.41 |
| 107 | Orianna | −0.49 | −1.00 | −0.99 | +1.00 | −0.45 | −1.00 | −0.51 |
| 108 | Jinx | −0.53 | −0.52 | −0.39 | −1.00 | −0.40 | −0.13 | −0.68 |
| 109 | Smolder | −0.55 | +0.00 | −1.00 | −0.50 | −0.44 | −1.00 | −0.68 |
| 110 | Kha'Zix | −0.59 | +0.00 | −1.00 | −1.00 | −0.56 | – | +0.14 |
| 111 | Fiddlesticks | −0.59 | +0.00 | −1.00 | −1.00 | −0.12 | −1.00 | −0.51 |
| 112 | Rek'Sai | −0.62 | −1.00 | +0.00 | −1.00 | −0.45 | – | −0.89 |
| 113 | Ezreal | −0.65 | −0.99 | −0.78 | −0.36 | +0.04 | −0.95 | −0.81 |
| 114 | Brand | −0.70 | −1.00 | −1.00 | −0.58 | −0.51 | +0.10 | −0.44 |
| 115 | Aurelion Sol | −0.75 | −1.00 | −1.00 | −1.00 | +0.51 | −1.00 | −0.47 |
| 116 | Singed | −0.79 | −1.00 | −1.00 | −1.00 | +0.01 | – | −0.28 |
| 117 | Karma | −0.79 | −1.00 | −0.87 | −0.96 | −0.13 | −1.00 | −0.29 |
| 118 | Veigar | −0.80 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.22 |
| 119 | Syndra | −0.81 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.28 |
| 120 | Xerath | −0.81 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | −0.34 |
| 121 | Hwei | −0.82 | −1.00 | −0.71 | −1.00 | −0.52 | −1.00 | −0.21 |
| 122 | Milio | −0.82 | −1.00 | −1.00 | −1.00 | +0.15 | −1.00 | −0.83 |
| 123 | Sylas | −0.83 | −1.00 | −1.00 | −1.00 | −0.28 | – | −0.18 |
| 124 | Zoe | −0.83 | −1.00 | −1.00 | −1.00 | −0.06 | −1.00 | −0.51 |
| 125 | Senna | −0.84 | −1.00 | −1.00 | −1.00 | −0.09 | −1.00 | −0.48 |
| 126 | LeBlanc | −0.84 | −1.00 | −1.00 | −1.00 | −0.06 | −1.00 | −0.59 |
| 127 | Shaco | −0.85 | −1.00 | −1.00 | −1.00 | −0.27 | – | −0.42 |
| 128 | Nunu & Willump | −0.85 | −1.00 | −1.00 | −1.00 | −0.42 | – | −0.01 |
| 129 | Lillia | −0.86 | −1.00 | −1.00 | −1.00 | −0.49 | −1.00 | +0.34 |
| 130 | Ahri | −0.86 | −1.00 | −1.00 | −1.00 | −0.41 | −1.00 | +0.08 |
| 131 | Taliyah | −0.86 | −1.00 | −1.00 | −1.00 | −0.34 | −1.00 | −0.16 |
| 132 | Nautilus | −0.86 | −1.00 | −1.00 | −1.00 | −0.40 | −1.00 | −0.08 |
| 133 | Karthus | −0.87 | −1.00 | −1.00 | −1.00 | −0.37 | −1.00 | −0.27 |
| 134 | Naafiri | −0.87 | −1.00 | −1.00 | −1.00 | −0.41 | – | −0.38 |
| 135 | Swain | −0.87 | −1.00 | −1.00 | −1.00 | −0.39 | −1.00 | −0.21 |
| 136 | Briar | −0.87 | −1.00 | −1.00 | −1.00 | −0.39 | – | −0.47 |
| 137 | Locke | −0.87 | −1.00 | −1.00 | −1.00 | −0.51 | – | −0.13 |
| 138 | Annie | −0.87 | −1.00 | −1.00 | −1.00 | −0.44 | −1.00 | −0.12 |
| 139 | Blitzcrank | −0.87 | −1.00 | −1.00 | −1.00 | −0.40 | −1.00 | −0.24 |
| 140 | Akali | −0.87 | −1.00 | −1.00 | −1.00 | −0.43 | – | −0.42 |
| 141 | Ziggs | −0.87 | −1.00 | −1.00 | −1.00 | −0.38 | −1.00 | −0.34 |
| 142 | Qiyana | −0.88 | −1.00 | −1.00 | −1.00 | −0.44 | – | −0.47 |
| 143 | Mel | −0.88 | −1.00 | −1.00 | −1.00 | −0.41 | −1.00 | −0.32 |
| 144 | Ryze | −0.88 | −1.00 | −1.00 | −1.00 | −0.48 | −1.00 | −0.14 |
| 145 | Evelynn | −0.88 | −1.00 | −1.00 | −1.00 | −0.43 | – | −0.57 |
| 146 | Hecarim | −0.88 | −1.00 | −1.00 | −1.00 | −0.36 | – | −0.78 |
| 147 | Zyra | −0.88 | −1.00 | −1.00 | −1.00 | −0.45 | −1.00 | −0.29 |
| 148 | Lissandra | −0.88 | −1.00 | −1.00 | −1.00 | −0.48 | −1.00 | −0.21 |
| 149 | Talon | −0.88 | −1.00 | −1.00 | −1.00 | −0.53 | – | −0.32 |
| 150 | Vex | −0.88 | −1.00 | −1.00 | −1.00 | −0.51 | −0.99 | −0.20 |
| 151 | Viktor | −0.89 | −1.00 | −1.00 | −1.00 | −0.45 | −1.00 | −0.37 |
| 152 | Twitch | −0.89 | −1.00 | −1.00 | −1.00 | −0.44 | −1.00 | −0.41 |
| 153 | Sona | −0.89 | −1.00 | −1.00 | −1.00 | −0.48 | −1.00 | −0.30 |
| 154 | Akshan | −0.89 | −1.00 | −1.00 | −1.00 | −0.43 | −1.00 | −0.48 |
| 155 | Galio | −0.89 | −1.00 | −1.00 | −1.00 | −0.47 | – | −0.60 |
| 156 | Aurora | −0.89 | −1.00 | −1.00 | −1.00 | −0.47 | −1.00 | −0.38 |
| 157 | Rumble | −0.89 | −1.00 | −1.00 | −1.00 | −0.49 | – | −0.54 |
| 158 | Lux | −0.89 | −1.00 | −1.00 | −1.00 | −0.45 | −1.00 | −0.46 |
| 159 | Katarina | −0.89 | −1.00 | −1.00 | −1.00 | −0.54 | – | −0.42 |
| 160 | Vladimir | −0.90 | −1.00 | −1.00 | −1.00 | −0.52 | −1.00 | −0.34 |
| 161 | Janna | −0.90 | −1.00 | −1.00 | −1.00 | −0.34 | −1.00 | −0.89 |
| 162 | Nidalee | −0.90 | −1.00 | −1.00 | −1.00 | −0.44 | −1.00 | −0.61 |
| 163 | Nami | −0.90 | −1.00 | −1.00 | −1.00 | −0.49 | −1.00 | −0.49 |
| 164 | Renata Glasc | −0.90 | −1.00 | −1.00 | −1.00 | −0.43 | −1.00 | −0.68 |
| 165 | Bard | −0.90 | −1.00 | −1.00 | −1.00 | −0.41 | −1.00 | −0.74 |
| 166 | Sivir | −0.90 | −1.00 | −1.00 | −1.00 | −0.51 | −1.00 | −0.47 |
| 167 | Soraka | −0.91 | −1.00 | −1.00 | −1.00 | −0.54 | −1.00 | −0.51 |
| 168 | Seraphine | −0.91 | −1.00 | −1.00 | −1.00 | −0.46 | −1.00 | −0.75 |
| 169 | Thresh | −0.91 | −1.00 | −1.00 | −1.00 | −0.40 | −1.00 | −0.95 |
| 170 | Zilean | −0.91 | −1.00 | −1.00 | −1.00 | −0.54 | −1.00 | −0.58 |
| 171 | Yuumi | −0.92 | −1.00 | −1.00 | −1.00 | −0.56 | −1.00 | −0.78 |
| 172 | Pyke | −0.93 | −1.00 | −1.00 | −1.00 | −0.56 | −1.00 | −0.96 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Rengar's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Rengar's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Rengar` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Sivir (net +1.45)

- **0.94** range: Sivir's basic attacks reach 375 units farther than Rengar's (500 vs 125 attack range). Rengar has no dash or blink to close the gap. (Sivir basic attacks → Rengar basic attacks)
- **0.51** spell shield: Spell Shield's spell shield blocks Rengar's Bola Strike. Spell shield for 1.5 s, long enough to use ahead of Bola Strike. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Rengar E Bola Strike)

#### 2. Yuumi (net +1.36)

- **0.70** untargetable: You and Me! makes Yuumi untargetable, dodging Rengar's Bola Strike. Untargetable for ?; Bola Strike takes 0.92 s to land, enough to react. Does not destroy inbound projectiles, special cased to be targetable to turrets. (Yuumi W You and Me! → Rengar E Bola Strike)
- **0.64** range: Yuumi's basic attacks reach 300 units farther than Rengar's (425 vs 125 attack range). Rengar has no dash or blink to close the gap. (Yuumi basic attacks → Rengar basic attacks)
- **0.33** untargetable: You and Me! makes Yuumi untargetable, dodging Rengar's Thrill of the Hunt. Untargetable for ?; Thrill of the Hunt lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. Does not destroy inbound projectiles, special cased to be targetable to turrets. (Yuumi W You and Me! → Rengar R Thrill of the Hunt)
- Watch out: Battle Roar cleanses Yuumi's Final Chapter (slow) after it lands.

#### 3. Vladimir (net +1.06)

- **0.55** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Rengar's Thrill of the Hunt. Untargetable for 2 s, long enough to use ahead of Thrill of the Hunt. (Vladimir W Sanguine Pool → Rengar R Thrill of the Hunt)
- **0.54** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Rengar's Bola Strike. Untargetable for 2 s, long enough to use ahead of Bola Strike. (Vladimir W Sanguine Pool → Rengar E Bola Strike)
- **0.36** range: Vladimir's basic attacks reach 325 units farther than Rengar's (450 vs 125 attack range). Rengar has no dash or blink to close the gap. (Vladimir basic attacks → Rengar basic attacks)
- Watch out: Battle Roar cleanses Vladimir's Sanguine Pool (slow) after it lands.

#### 4. Kayle (net +1.01)

- **0.72** range: Kayle's basic attacks reach 500 units farther than Rengar's (625 vs 125 attack range). Rengar has no dash or blink to close the gap. (Kayle basic attacks → Rengar basic attacks)
- **0.28** invulnerable: Divine Judgment makes Kayle invulnerable to Rengar's Thrill of the Hunt (its crowd control still applies). Invulnerable for 2.5 s, long enough to use ahead of Thrill of the Hunt. (Kayle R Divine Judgment → Rengar R Thrill of the Hunt)
- **0.17** invulnerable: Divine Judgment makes Kayle invulnerable to Rengar's Bola Strike (its crowd control still applies). Invulnerable for 2.5 s, long enough to use ahead of Bola Strike. (Kayle R Divine Judgment → Rengar E Bola Strike)
- Watch out: Battle Roar cleanses Kayle's Radiant Blast (slow) after it lands.

#### 5. Teemo (net +0.96)

- **0.68** range: Teemo's basic attacks reach 375 units farther than Rengar's (500 vs 125 attack range). Rengar has no dash or blink to close the gap. (Teemo basic attacks → Rengar basic attacks)
- **0.50** blind: Blinding Dart's blind makes Rengar's basic attacks miss for 3 s. Blind for 3 s on a 7 s cooldown. (Teemo Q Blinding Dart → Rengar basic attacks)
- **0.36** blind: Blinding Dart's blind makes Rengar's Thrill of the Hunt, an empowered attack, miss. Blind for 3 s. The ability applies a mark on the target at the start of attack windup that is successively consumed when the basic attack hits to apply the effect.
  - If the attack is prevented or blocked (e.g. by knocking down Rengar when leaping) then the effect will not be applied.
    - The mark will however still linger for a very short period after that, allowing Rengar to consume it with a quick basic attack. [https://github.com/ArdaSenyurek/Rengar-Bugs/issues/108]. (Teemo Q Blinding Dart → Rengar R Thrill of the Hunt)
- Watch out: Battle Roar cleanses Teemo's Blinding Dart (blind) after it lands.

#### 6. Xayah (net +0.92)

- **0.77** range: Xayah's basic attacks reach 400 units farther than Rengar's (525 vs 125 attack range). Rengar has no dash or blink to close the gap. (Xayah basic attacks → Rengar basic attacks)
- **0.48** untargetable: Featherstorm makes Xayah untargetable, dodging Rengar's Thrill of the Hunt. Untargetable for 1.5 s, long enough to use ahead of Thrill of the Hunt. (Xayah R Featherstorm → Rengar R Thrill of the Hunt)
- **0.32** untargetable: Featherstorm makes Xayah untargetable, dodging Rengar's Bola Strike. Untargetable for 1.5 s, long enough to use ahead of Bola Strike. (Xayah R Featherstorm → Rengar E Bola Strike)
- Watch out: Battle Roar cleanses Xayah's Bladecaller (root) after it lands.

#### 7. Kindred (net +0.86)

- **0.94** range: Kindred's basic attacks reach 375 units farther than Rengar's (500 vs 125 attack range). Rengar has no dash or blink to close the gap. (Kindred basic attacks → Rengar basic attacks)
- Watch out: Battle Roar cleanses Kindred's Mounting Dread (slow) after it lands.

#### 8. Zeri (net +0.80)

- **0.88** range: Zeri's basic attacks reach 425 units farther than Rengar's (550 vs 125 attack range). Rengar has no dash or blink to close the gap. (Zeri basic attacks → Rengar basic attacks)
- Watch out: Battle Roar cleanses Zeri's Ultrashock Laser (slow) after it lands.

#### 9. Master Yi (net +0.79)

- **0.51** untargetable: Alpha Strike makes Master Yi untargetable, dodging Rengar's Bola Strike. Untargetable for ?; Bola Strike takes 0.92 s to land, enough to react. (Master Yi Q Alpha Strike → Rengar E Bola Strike)
- **0.33** untargetable: Alpha Strike makes Master Yi untargetable, dodging Rengar's Thrill of the Hunt. Untargetable for ?; Thrill of the Hunt lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. (Master Yi Q Alpha Strike → Rengar R Thrill of the Hunt)
- **0.08** cc immunity: Highlander makes Master Yi immune to Rengar's Bola Strike (slow). Highlander lasts 7 s on a 85 s cooldown. (Master Yi R Highlander → Rengar E Bola Strike)

#### 10. Nidalee (net +0.74)

- **0.60** range: Nidalee's basic attacks reach 400 units farther than Rengar's (525 vs 125 attack range). Rengar has no dash or blink to close the gap. (Nidalee basic attacks → Rengar basic attacks)
- **0.14** reveal: Prowl reveals Rengar through Thrill of the Hunt's stealth. (Nidalee I Prowl → Rengar R Thrill of the Hunt)

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Sivir | +1.45 | 1.45 | 0.00 | range (attacks) |
| 2 | Yuumi | +1.36 | 1.51 | 0.15 | range (attacks) |
| 3 | Vladimir | +1.06 | 1.18 | 0.12 |  |
| 4 | Kayle | +1.01 | 1.09 | 0.08 | range (attacks) |
| 5 | Teemo | +0.96 | 1.36 | 0.40 | range (attacks), blind (Blinding Dart) |
| 6 | Xayah | +0.92 | 1.41 | 0.49 | range (attacks) |
| 7 | Kindred | +0.86 | 0.94 | 0.08 | range (attacks) |
| 8 | Zeri | +0.80 | 0.88 | 0.08 | range (attacks) |
| 9 | Master Yi | +0.79 | 0.79 | 0.00 |  |
| 10 | Nidalee | +0.74 | 0.74 | 0.00 | range (attacks) |
| 11 | Samira | +0.72 | 1.08 | 0.36 | range (attacks), projectile block (Blade Whirl) |
| 12 | Lucian | +0.72 | 0.72 | 0.00 | range (attacks) |
| 13 | Kai'Sa | +0.69 | 0.91 | 0.22 | range (attacks) |
| 14 | Corki | +0.65 | 0.65 | 0.00 | range (attacks) |
| 15 | Ezreal | +0.65 | 0.65 | 0.00 | range (attacks) |
| 16 | Bard | +0.63 | 1.44 | 0.81 | range (attacks) |
| 17 | Yunara | +0.58 | 0.72 | 0.14 | range (attacks) |
| 18 | Twisted Fate | +0.57 | 1.00 | 0.43 | range (attacks) |
| 19 | Gwen | +0.57 | 0.68 | 0.11 |  |
| 20 | Milio | +0.56 | 1.12 | 0.56 | range (attacks) |
| 21 | Twitch | +0.56 | 0.86 | 0.30 | range (attacks) |
| 22 | Miss Fortune | +0.56 | 0.65 | 0.09 | range (attacks) |
| 23 | Aurora | +0.55 | 1.05 | 0.50 | range (attacks) |
| 24 | Akshan | +0.54 | 0.82 | 0.28 | range (attacks) |
| 25 | Smolder | +0.49 | 0.65 | 0.16 | range (attacks) |
| 26 | Rek'Sai | +0.46 | 0.75 | 0.29 |  |
| 27 | Lulu | +0.45 | 1.22 | 0.77 | range (attacks) |
| 28 | Mel | +0.45 | 0.98 | 0.53 | range (attacks), projectile block (Rebuttal) |
| 29 | Kog'Maw | +0.45 | 0.54 | 0.09 | range (attacks) |
| 30 | Vex | +0.43 | 0.92 | 0.49 | range (attacks) |
| 31 | Fiora | +0.43 | 0.83 | 0.40 |  |
| 32 | Zed | +0.41 | 0.47 | 0.06 |  |
| 33 | Graves | +0.40 | 0.49 | 0.09 |  |
| 34 | Caitlyn | +0.38 | 1.00 | 0.62 | range (attacks) |
| 35 | Viktor | +0.37 | 0.93 | 0.56 | range (attacks) |
| 36 | Nilah | +0.34 | 0.98 | 0.64 | attack dodge (Jubilant Veil) |
| 37 | Jinx | +0.30 | 0.90 | 0.60 | range (attacks) |
| 38 | Gangplank | +0.30 | 0.46 | 0.16 |  |
| 39 | Karthus | +0.30 | 0.39 | 0.09 |  |
| 40 | Nasus | +0.30 | 0.39 | 0.09 |  |
| 41 | Morgana | +0.29 | 1.07 | 0.78 |  |
| 42 | Fizz | +0.29 | 1.00 | 0.71 |  |
| 43 | Lissandra | +0.28 | 1.19 | 0.91 |  |
| 44 | Garen | +0.27 | 0.46 | 0.19 |  |
| 45 | Malzahar | +0.26 | 0.98 | 0.72 |  |
| 46 | Olaf | +0.25 | 0.33 | 0.08 |  |
| 47 | Elise | +0.23 | 0.79 | 0.56 | range (attacks) |
| 48 | Jax | +0.23 | 0.76 | 0.53 | attack dodge (Counter Strike), attack dodge (Counter Strike) |
| 49 | Sona | +0.19 | 0.83 | 0.64 | range (attacks) |
| 50 | Veigar | +0.19 | 0.75 | 0.56 |  |
| 51 | Katarina | +0.18 | 0.18 | 0.00 |  |
| 52 | Ahri | +0.17 | 0.73 | 0.56 |  |
| 53 | Draven | +0.16 | 0.72 | 0.56 | range (attacks) |
| 54 | Kennen | +0.14 | 0.58 | 0.44 | range (attacks) |
| 55 | Quinn | +0.13 | 0.77 | 0.64 | range (attacks) |
| 56 | Hwei | +0.11 | 1.06 | 0.95 |  |
| 57 | Zilean | +0.11 | 0.65 | 0.54 | range (attacks) |
| 58 | Kalista | +0.10 | 0.90 | 0.80 | range (attacks) |
| 59 | Zoe | +0.09 | 0.65 | 0.56 | range (attacks) |
| 60 | LeBlanc | +0.06 | 0.58 | 0.52 |  |
| 61 | Ashe | +0.05 | 0.72 | 0.67 | range (attacks) |
| 62 | Udyr | +0.05 | 0.70 | 0.65 |  |
| 63 | Illaoi | +0.05 | 0.14 | 0.09 |  |
| 64 | Fiddlesticks | +0.03 | 0.67 | 0.64 |  |
| 65 | Vayne | +0.02 | 0.86 | 0.84 | range (attacks) |
| 66 | Tristana | +0.02 | 0.72 | 0.70 | range (attacks) |
| 67 | Varus | +0.02 | 0.71 | 0.69 | range (attacks) |
| 68 | Jayce | 0.00 | 0.61 | 0.61 | range (attacks) |
| 69 | Kayn | 0.00 | 0.53 | 0.53 |  |
| 70 | Annie | 0.00 | 0.44 | 0.44 |  |
| 71 | Nocturne | -0.02 | 0.63 | 0.65 |  |
| 72 | Lux | -0.02 | 0.58 | 0.60 | range (attacks) |
| 73 | Renata Glasc | -0.03 | 0.91 | 0.94 | range (attacks) |
| 74 | Naafiri | -0.04 | 0.14 | 0.18 |  |
| 75 | Karma | -0.05 | 0.72 | 0.77 |  |
| 76 | Cassiopeia | -0.05 | 0.59 | 0.64 |  |
| 77 | Ryze | -0.05 | 0.48 | 0.53 |  |
| 78 | Brand | -0.05 | 0.44 | 0.49 |  |
| 79 | Singed | -0.06 | 0.43 | 0.49 |  |
| 80 | Soraka | -0.07 | 0.53 | 0.60 | range (attacks) |
| 81 | Dr. Mundo | -0.07 | 0.00 | 0.07 |  |
| 82 | Shen | -0.08 | 0.75 | 0.83 | attack block (Spirit's Refuge) |
| 83 | Xerath | -0.08 | 0.53 | 0.61 | range (attacks) |
| 84 | Kassadin | -0.09 | 0.00 | 0.09 |  |
| 85 | Tryndamere | -0.09 | 0.00 | 0.09 |  |
| 86 | Kled | -0.10 | 0.93 | 1.03 |  |
| 87 | Aphelios | -0.10 | 0.84 | 0.94 | range (attacks) |
| 88 | Vel'Koz | -0.10 | 0.53 | 0.63 | range (attacks) |
| 89 | Jhin | -0.11 | 0.53 | 0.64 | range (attacks) |
| 90 | Akali | -0.13 | 0.14 | 0.27 |  |
| 91 | Azir | -0.15 | 0.53 | 0.68 | range (attacks) |
| 92 | Orianna | -0.15 | 0.53 | 0.68 | range (attacks) |
| 93 | Locke | -0.15 | 0.00 | 0.15 |  |
| 94 | Rumble | -0.15 | 0.00 | 0.15 |  |
| 95 | Syndra | -0.16 | 0.44 | 0.60 |  |
| 96 | Braum | -0.18 | 0.70 | 0.88 | projectile block (Unbreakable) |
| 97 | Senna | -0.18 | 0.65 | 0.83 | range (attacks) |
| 98 | Ziggs | -0.20 | 0.53 | 0.73 | range (attacks) |
| 99 | Swain | -0.21 | 0.42 | 0.63 |  |
| 100 | Janna | -0.22 | 0.72 | 0.94 | range (attacks) |
| 101 | Evelynn | -0.22 | 0.50 | 0.72 |  |
| 102 | Gnar | -0.26 | 0.66 | 0.92 | range (attacks) |
| 103 | Pantheon | -0.28 | 0.41 | 0.69 |  |
| 104 | Zyra | -0.30 | 0.62 | 0.92 |  |
| 105 | Anivia | -0.33 | 0.48 | 0.81 |  |
| 106 | Yasuo | -0.34 | 0.67 | 1.01 | projectile block (Wind Wall) |
| 107 | Seraphine | -0.34 | 0.58 | 0.92 | range (attacks) |
| 108 | Ivern | -0.34 | 0.38 | 0.72 |  |
| 109 | Talon | -0.35 | 0.00 | 0.35 |  |
| 110 | Maokai | -0.36 | 0.87 | 1.23 |  |
| 111 | Mordekaiser | -0.36 | 0.19 | 0.55 |  |
| 112 | Heimerdinger | -0.37 | 0.47 | 0.84 |  |
| 113 | Ekko | -0.40 | 0.00 | 0.40 |  |
| 114 | Lee Sin | -0.41 | 0.28 | 0.69 |  |
| 115 | Thresh | -0.42 | 0.53 | 0.95 |  |
| 116 | Nami | -0.45 | 0.44 | 0.89 |  |
| 117 | Zaahen | -0.45 | 0.33 | 0.78 |  |
| 118 | Lillia | -0.47 | 0.22 | 0.69 |  |
| 119 | Aatrox | -0.47 | 0.14 | 0.61 |  |
| 120 | Renekton | -0.49 | 0.00 | 0.49 |  |
| 121 | Shaco | -0.50 | 0.50 | 1.00 |  |
| 122 | Aurelion Sol | -0.52 | 0.44 | 0.96 |  |
| 123 | Irelia | -0.52 | 0.10 | 0.62 |  |
| 124 | Sion | -0.53 | 0.35 | 0.88 |  |
| 125 | Skarner | -0.53 | 0.33 | 0.86 |  |
| 126 | Bel'Veth | -0.54 | 0.00 | 0.54 |  |
| 127 | Kha'Zix | -0.54 | 0.00 | 0.54 |  |
| 128 | Cho'Gath | -0.55 | 0.00 | 0.55 |  |
| 129 | Taric | -0.56 | 0.00 | 0.56 |  |
| 130 | Xin Zhao | -0.57 | 0.32 | 0.89 |  |
| 131 | Urgot | -0.58 | 0.44 | 1.02 |  |
| 132 | Darius | -0.59 | 0.00 | 0.59 |  |
| 133 | Trundle | -0.60 | 0.00 | 0.60 |  |
| 134 | Yorick | -0.60 | 0.00 | 0.60 |  |
| 135 | Malphite | -0.61 | 0.25 | 0.86 |  |
| 136 | Warwick | -0.62 | 0.46 | 1.08 |  |
| 137 | Poppy | -0.62 | 0.36 | 0.98 |  |
| 138 | Taliyah | -0.64 | 0.53 | 1.17 | range (attacks) |
| 139 | Diana | -0.64 | 0.00 | 0.64 |  |
| 140 | Nunu & Willump | -0.67 | 0.20 | 0.87 |  |
| 141 | Neeko | -0.70 | 0.44 | 1.14 |  |
| 142 | Ambessa | -0.70 | 0.14 | 0.84 |  |
| 143 | Sylas | -0.70 | 0.14 | 0.84 |  |
| 144 | Camille | -0.73 | 0.49 | 1.22 |  |
| 145 | Rammus | -0.73 | 0.38 | 1.11 |  |
| 146 | Alistar | -0.79 | 0.27 | 1.06 |  |
| 147 | Zac | -0.80 | 0.39 | 1.19 |  |
| 148 | Blitzcrank | -0.82 | 0.00 | 0.82 |  |
| 149 | Shyvana | -0.84 | 0.00 | 0.84 |  |
| 150 | Rakan | -0.87 | 0.25 | 1.12 |  |
| 151 | Yone | -0.91 | 0.15 | 1.06 |  |
| 152 | Volibear | -0.91 | 0.00 | 0.91 |  |
| 153 | Sett | -0.94 | 0.14 | 1.08 |  |
| 154 | Amumu | -0.97 | 0.15 | 1.12 |  |
| 155 | Vi | -0.97 | 0.14 | 1.11 |  |
| 156 | Riven | -1.03 | 0.00 | 1.03 |  |
| 157 | Leona | -1.04 | 0.00 | 1.04 |  |
| 158 | Wukong | -1.04 | 0.00 | 1.04 |  |
| 159 | Briar | -1.05 | 0.14 | 1.19 |  |
| 160 | Tahm Kench | -1.06 | 0.00 | 1.06 |  |
| 161 | Jarvan IV | -1.07 | 0.00 | 1.07 |  |
| 162 | Nautilus | -1.08 | 0.00 | 1.08 |  |
| 163 | Hecarim | -1.12 | 0.00 | 1.12 |  |
| 164 | Gragas | -1.14 | 0.00 | 1.14 |  |
| 165 | Viego | -1.18 | 0.19 | 1.37 |  |
| 166 | Sejuani | -1.21 | 0.00 | 1.21 |  |
| 167 | Ornn | -1.24 | 0.00 | 1.24 |  |
| 168 | Galio | -1.27 | 0.00 | 1.27 |  |
| 169 | Pyke | -1.27 | 0.00 | 1.27 |  |
| 170 | Qiyana | -1.28 | 0.00 | 1.28 |  |
| 171 | K'Sante | -1.30 | 0.00 | 1.30 |  |
| 172 | Rell | -1.46 | 0.00 | 1.46 |  |

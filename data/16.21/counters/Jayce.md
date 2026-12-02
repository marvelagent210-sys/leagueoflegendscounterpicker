# Counters to Jayce (patch 26.21)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Jayce: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Jayce wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Jayce --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Vayne | +0.83 | +1.00 | +1.00 | +1.00 | +0.15 | +1.00 | +0.18 |
| 2 | Trundle | +0.83 | +1.00 | +1.00 | +1.00 | −0.10 | +1.00 | +0.92 |
| 3 | Jarvan IV | +0.83 | +1.00 | +1.00 | +1.00 | +0.13 | – | +0.53 |
| 4 | Yorick | +0.81 | +1.00 | +1.00 | +1.00 | +0.01 | – | +0.58 |
| 5 | Yasuo | +0.81 | +1.00 | +1.00 | +1.00 | +0.07 | – | +0.37 |
| 6 | Nasus | +0.81 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | +0.39 |
| 7 | Malphite | +0.81 | +1.00 | +1.00 | +1.00 | +0.05 | – | +0.40 |
| 8 | Poppy | +0.81 | +1.00 | +1.00 | +1.00 | +0.08 | – | +0.27 |
| 9 | Camille | +0.80 | +1.00 | +1.00 | +1.00 | +0.08 | – | +0.24 |
| 10 | Kayle | +0.80 | +1.00 | +1.00 | +1.00 | +0.18 | +1.00 | −0.57 |
| 11 | Darius | +0.80 | +1.00 | +1.00 | +1.00 | +0.17 | – | −0.18 |
| 12 | Bel'Veth | +0.79 | +1.00 | +1.00 | +0.99 | +0.23 | – | −0.47 |
| 13 | Lulu | +0.79 | +1.00 | +1.00 | +1.00 | +0.05 | +1.00 | −0.37 |
| 14 | Kog'Maw | +0.78 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | −0.48 |
| 15 | Graves | +0.77 | +1.00 | +1.00 | +1.00 | +0.06 | +1.00 | −0.68 |
| 16 | Sett | +0.77 | +1.00 | +1.00 | +1.00 | +0.04 | – | −0.18 |
| 17 | Fiora | +0.77 | +1.00 | +1.00 | +1.00 | −0.06 | – | +0.08 |
| 18 | Taric | +0.77 | +1.00 | +1.00 | +1.00 | −0.02 | – | −0.12 |
| 19 | Tryndamere | +0.77 | +1.00 | +1.00 | +1.00 | −0.12 | – | +0.12 |
| 20 | Ivern | +0.76 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | −0.60 |
| 21 | Ashe | +0.76 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | −0.57 |
| 22 | Maokai | +0.76 | +1.00 | +1.00 | +1.00 | −0.14 | – | +0.12 |
| 23 | Warwick | +0.76 | +1.00 | +1.00 | +1.00 | −0.12 | – | +0.04 |
| 24 | Sylas | +0.76 | +1.00 | +1.00 | +1.00 | −0.05 | – | −0.15 |
| 25 | Aphelios | +0.76 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | −0.67 |
| 26 | Cho'Gath | +0.75 | +1.00 | +1.00 | +1.00 | −0.06 | – | −0.31 |
| 27 | Zaahen | +0.75 | +1.00 | +1.00 | +1.00 | −0.12 | – | −0.13 |
| 28 | Renekton | +0.75 | +1.00 | +1.00 | +1.00 | −0.07 | – | −0.36 |
| 29 | Olaf | +0.75 | +1.00 | +1.00 | +1.00 | −0.12 | +1.00 | −0.73 |
| 30 | Wukong | +0.74 | +1.00 | +1.00 | +1.00 | −0.22 | – | +0.06 |
| 31 | Kled | +0.74 | +1.00 | +1.00 | +1.00 | −0.19 | – | −0.06 |
| 32 | Braum | +0.74 | +1.00 | +1.00 | +1.00 | −0.10 | – | −0.37 |
| 33 | K'Sante | +0.74 | +1.00 | +1.00 | +1.00 | +0.07 | – | −0.93 |
| 34 | Dr. Mundo | +0.73 | +1.00 | +1.00 | +1.00 | −0.19 | – | −0.22 |
| 35 | Lee Sin | +0.73 | +1.00 | +1.00 | +1.00 | −0.15 | – | −0.32 |
| 36 | Volibear | +0.73 | +1.00 | +1.00 | +1.00 | −0.22 | – | −0.20 |
| 37 | Zac | +0.73 | +1.00 | +1.00 | +0.88 | −0.17 | – | +0.12 |
| 38 | Tahm Kench | +0.72 | +0.98 | +0.96 | +1.00 | −0.16 | – | −0.19 |
| 39 | Irelia | +0.72 | +1.00 | +1.00 | +1.00 | −0.16 | – | −0.53 |
| 40 | Garen | +0.72 | +1.00 | +1.00 | +1.00 | −0.17 | – | −0.52 |
| 41 | Gangplank | +0.70 | +1.00 | +1.00 | +0.81 | −0.07 | – | −0.45 |
| 42 | Mordekaiser | +0.65 | +1.00 | +0.66 | +1.00 | −0.16 | – | −0.15 |
| 43 | Rengar | +0.61 | +1.00 | +1.00 | +0.00 | +0.37 | – | −0.07 |
| 44 | Jax | +0.60 | +1.00 | +1.00 | +1.00 | −0.03 | −1.00 | −0.01 |
| 45 | Shyvana | +0.59 | +1.00 | +1.00 | +1.00 | −0.08 | −1.00 | +0.04 |
| 46 | Nilah | +0.58 | +1.00 | +1.00 | +1.00 | −0.06 | −1.00 | −0.21 |
| 47 | Teemo | +0.52 | +1.00 | +1.00 | −0.30 | −0.03 | +1.00 | −0.25 |
| 48 | Riven | +0.47 | +1.00 | +0.00 | +1.00 | −0.10 | – | −0.24 |
| 49 | Urgot | +0.44 | +1.00 | +0.96 | +0.33 | +0.07 | −1.00 | −0.47 |
| 50 | Gnar | +0.42 | +1.00 | +1.00 | −0.33 | −0.00 | −0.02 | −0.29 |
| 51 | Annie | +0.41 | +0.68 | +0.01 | +0.65 | +0.04 | +1.00 | −0.02 |
| 52 | Twisted Fate | +0.38 | +1.00 | +1.00 | −0.95 | −0.06 | +1.00 | −0.34 |
| 53 | Corki | +0.38 | +1.00 | +1.00 | −1.00 | +0.06 | +1.00 | −0.62 |
| 54 | Yone | +0.36 | +1.00 | +0.50 | +0.04 | −0.16 | – | −0.64 |
| 55 | Kai'Sa | +0.34 | +1.00 | +0.93 | −1.00 | −0.02 | +1.00 | −0.86 |
| 56 | Pantheon | +0.32 | +1.00 | +1.00 | −1.00 | −0.06 | – | −0.15 |
| 57 | Xin Zhao | +0.28 | +1.00 | +1.00 | −1.00 | −0.11 | – | −0.63 |
| 58 | Sion | +0.25 | +0.66 | +0.13 | +0.18 | −0.14 | – | +0.30 |
| 59 | Anivia | +0.19 | +0.33 | +0.22 | +0.18 | −0.13 | +0.25 | +0.29 |
| 60 | Rakan | +0.18 | +1.00 | −0.22 | +0.00 | −0.08 | −0.22 | +0.36 |
| 61 | Elise | +0.18 | +0.15 | +1.00 | +0.02 | +0.03 | −1.00 | −0.36 |
| 62 | Illaoi | +0.16 | −0.41 | +0.74 | +0.40 | −0.22 | +0.50 | −0.42 |
| 63 | Quinn | +0.13 | +0.57 | +0.74 | −1.00 | +0.05 | +0.36 | −0.80 |
| 64 | Aatrox | +0.13 | +1.00 | −1.00 | +1.00 | −0.25 | – | −0.96 |
| 65 | Varus | +0.11 | +1.00 | −1.00 | +0.93 | −0.08 | −0.55 | −0.18 |
| 66 | Skarner | +0.03 | +1.00 | +0.00 | −1.00 | −0.03 | – | −0.31 |
| 67 | Shen | +0.01 | +1.00 | −1.00 | +0.00 | +0.07 | – | −0.04 |
| 68 | Gwen | −0.01 | +0.81 | −1.00 | +0.42 | −0.23 | – | −0.15 |
| 69 | Samira | −0.01 | +0.70 | −1.00 | +1.00 | −0.05 | −1.00 | −0.53 |
| 70 | Vi | −0.04 | +1.00 | −1.00 | +0.00 | −0.04 | – | −0.55 |
| 71 | Yunara | −0.13 | +1.00 | −1.00 | −1.00 | −0.02 | +1.00 | −0.64 |
| 72 | Smolder | −0.14 | +1.00 | −1.00 | −1.00 | +0.06 | +1.00 | −0.89 |
| 73 | Miss Fortune | −0.14 | +1.00 | −1.00 | −1.00 | −0.04 | +1.00 | −0.63 |
| 74 | Jinx | −0.14 | +1.00 | −1.00 | −1.00 | +0.01 | +0.82 | −0.48 |
| 75 | Rell | −0.14 | +0.00 | +0.00 | −1.00 | −0.16 | +1.00 | −0.35 |
| 76 | Diana | −0.22 | +1.00 | −1.00 | −1.00 | −0.00 | – | +0.07 |
| 77 | Rammus | −0.24 | +1.00 | −1.00 | −1.00 | −0.14 | – | +0.18 |
| 78 | Nocturne | −0.25 | +1.00 | −1.00 | −1.00 | −0.17 | – | +0.03 |
| 79 | Aurora | −0.25 | +0.48 | −1.00 | −1.00 | −0.04 | +1.00 | −0.32 |
| 80 | Jhin | −0.32 | −1.00 | +1.00 | −1.00 | −0.01 | −0.91 | −0.49 |
| 81 | Master Yi | −0.32 | +0.00 | −1.00 | +0.00 | −0.04 | −1.00 | +0.71 |
| 82 | Hwei | −0.32 | −1.00 | +0.64 | −0.64 | +0.02 | −1.00 | −0.20 |
| 83 | Zeri | −0.34 | +0.04 | −1.00 | −1.00 | +0.01 | +1.00 | +0.06 |
| 84 | Gragas | −0.35 | +0.56 | −1.00 | −1.00 | −0.17 | – | +0.35 |
| 85 | Lucian | −0.36 | +0.85 | −1.00 | −1.00 | −0.11 | −1.00 | −0.19 |
| 86 | Rek'Sai | −0.37 | −1.00 | −1.00 | +1.00 | −0.18 | – | −0.05 |
| 87 | Milio | −0.40 | +0.56 | −1.00 | −1.00 | +0.04 | −0.92 | −0.02 |
| 88 | Udyr | −0.40 | −1.00 | −1.00 | +1.00 | −0.25 | −1.00 | +0.81 |
| 89 | Kayn | −0.40 | −0.22 | −1.00 | −0.02 | −0.17 | – | −0.56 |
| 90 | Viego | −0.44 | +0.36 | −1.00 | −1.00 | −0.04 | – | −0.67 |
| 91 | Kalista | −0.45 | −1.00 | −1.00 | +1.00 | −0.07 | −1.00 | −0.68 |
| 92 | Briar | −0.47 | −1.00 | +0.46 | −1.00 | −0.34 | – | −0.66 |
| 93 | Rumble | −0.47 | −0.94 | +0.17 | −1.00 | −0.09 | – | −0.33 |
| 94 | Draven | −0.48 | −0.40 | −1.00 | −1.00 | +0.03 | +0.88 | −0.44 |
| 95 | Zed | −0.50 | +0.00 | −1.00 | −1.00 | −0.16 | – | +0.42 |
| 96 | Ziggs | −0.51 | −1.00 | +0.10 | −1.00 | +0.03 | −1.00 | +0.19 |
| 97 | Fizz | −0.58 | −1.00 | −1.00 | +0.00 | −0.03 | – | −0.30 |
| 98 | Neeko | −0.59 | −1.00 | −1.00 | −1.00 | +0.13 | +1.00 | −0.12 |
| 99 | Orianna | −0.63 | −1.00 | −1.00 | −1.00 | +0.00 | +1.00 | −0.59 |
| 100 | Xayah | −0.65 | −1.00 | −1.00 | −1.00 | +0.00 | +0.63 | −0.19 |
| 101 | Tristana | −0.65 | −1.00 | −1.00 | −1.00 | −0.09 | +1.00 | −0.76 |
| 102 | Ezreal | −0.70 | −0.97 | −0.99 | −0.52 | −0.06 | −0.77 | −0.48 |
| 103 | Heimerdinger | −0.75 | −1.00 | −1.00 | −0.80 | +0.13 | −1.00 | −0.15 |
| 104 | Kassadin | −0.77 | −1.00 | −1.00 | −1.00 | −0.10 | – | +0.36 |
| 105 | Evelynn | −0.79 | −1.00 | −1.00 | −1.00 | −0.04 | – | −0.02 |
| 106 | Amumu | −0.79 | −1.00 | −1.00 | −1.00 | −0.07 | – | +0.03 |
| 107 | Swain | −0.79 | −1.00 | −1.00 | −1.00 | +0.07 | −0.67 | −0.61 |
| 108 | Ahri | −0.79 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | +0.13 |
| 109 | Aurelion Sol | −0.79 | −1.00 | −1.00 | −1.00 | +0.23 | −1.00 | −0.44 |
| 110 | Kha'Zix | −0.79 | −1.00 | −1.00 | −1.00 | −0.20 | – | +0.37 |
| 111 | Blitzcrank | −0.80 | −1.00 | −1.00 | −1.00 | −0.04 | – | −0.23 |
| 112 | Vel'Koz | −0.80 | −1.00 | −1.00 | −1.00 | +0.12 | −1.00 | −0.33 |
| 113 | Nautilus | −0.80 | −1.00 | −1.00 | −1.00 | −0.13 | – | −0.02 |
| 114 | Galio | −0.80 | −1.00 | −1.00 | −1.00 | −0.05 | – | −0.25 |
| 115 | Kennen | −0.80 | −1.00 | −1.00 | −1.00 | −0.09 | −0.83 | −0.10 |
| 116 | Vex | −0.80 | −1.00 | −1.00 | −1.00 | −0.02 | −1.00 | +0.00 |
| 117 | Sejuani | −0.80 | −1.00 | −1.00 | −1.00 | −0.14 | – | −0.07 |
| 118 | Qiyana | −0.80 | −1.00 | −1.00 | −1.00 | −0.12 | – | −0.14 |
| 119 | Ambessa | −0.81 | −1.00 | −1.00 | −1.00 | −0.11 | – | −0.17 |
| 120 | Janna | −0.81 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | −0.38 |
| 121 | Mel | −0.81 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.27 |
| 122 | Naafiri | −0.81 | −1.00 | −1.00 | −1.00 | −0.10 | – | −0.25 |
| 123 | Akali | −0.81 | −1.00 | −1.00 | −1.00 | −0.14 | – | −0.18 |
| 124 | Syndra | −0.81 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | −0.44 |
| 125 | Brand | −0.81 | −1.00 | −1.00 | −1.00 | −0.02 | −0.77 | −0.63 |
| 126 | Zyra | −0.81 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | −0.20 |
| 127 | Singed | −0.81 | −1.00 | −1.00 | −1.00 | −0.16 | – | −0.15 |
| 128 | Ornn | −0.81 | −1.00 | −1.00 | −1.00 | −0.13 | – | −0.27 |
| 129 | Cassiopeia | −0.81 | −1.00 | −1.00 | −1.00 | −0.02 | −1.00 | −0.23 |
| 130 | Hecarim | −0.81 | −1.00 | −1.00 | −1.00 | −0.03 | – | −0.56 |
| 131 | Lux | −0.81 | −1.00 | −1.00 | −1.00 | +0.02 | −0.95 | −0.46 |
| 132 | Taliyah | −0.81 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.40 |
| 133 | Nunu & Willump | −0.82 | −1.00 | −1.00 | −1.00 | −0.07 | – | −0.53 |
| 134 | Lillia | −0.82 | −1.00 | −1.00 | −1.00 | −0.13 | −1.00 | −0.02 |
| 135 | Morgana | −0.82 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | −0.28 |
| 136 | Malzahar | −0.82 | −1.00 | −1.00 | −1.00 | −0.02 | −1.00 | −0.36 |
| 137 | Lissandra | −0.82 | −1.00 | −1.00 | −1.00 | −0.06 | −1.00 | −0.25 |
| 138 | Leona | −0.82 | −1.00 | −1.00 | −1.00 | −0.18 | – | −0.27 |
| 139 | Karma | −0.82 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | −0.37 |
| 140 | Twitch | −0.82 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.62 |
| 141 | Sona | −0.82 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | −0.42 |
| 142 | Bard | −0.82 | −1.00 | −1.00 | −1.00 | −0.11 | −1.00 | −0.14 |
| 143 | Akshan | −0.83 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −0.54 |
| 144 | Locke | −0.83 | −1.00 | −1.00 | −1.00 | −0.19 | – | −0.30 |
| 145 | Senna | −0.83 | −1.00 | −1.00 | −1.00 | −0.05 | −1.00 | −0.38 |
| 146 | Nami | −0.83 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | −0.44 |
| 147 | Sivir | −0.83 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | −0.34 |
| 148 | Katarina | −0.83 | −1.00 | −1.00 | −1.00 | −0.16 | – | −0.43 |
| 149 | Fiddlesticks | −0.83 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | −0.48 |
| 150 | Shaco | −0.83 | −1.00 | −1.00 | −1.00 | −0.13 | – | −0.58 |
| 151 | Veigar | −0.83 | −1.00 | −1.00 | −1.00 | −0.10 | −1.00 | −0.33 |
| 152 | Zoe | −0.83 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | −0.53 |
| 153 | Vladimir | −0.83 | −1.00 | −1.00 | −1.00 | −0.10 | −1.00 | −0.35 |
| 154 | Seraphine | −0.83 | −1.00 | −1.00 | −1.00 | −0.02 | −1.00 | −0.61 |
| 155 | Ryze | −0.83 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | −0.66 |
| 156 | Azir | −0.84 | −1.00 | −1.00 | −1.00 | −0.10 | −1.00 | −0.41 |
| 157 | Alistar | −0.84 | −1.00 | −1.00 | −1.00 | −0.26 | – | −0.28 |
| 158 | Caitlyn | −0.84 | −1.00 | −1.00 | −1.00 | −0.07 | −0.95 | −0.68 |
| 159 | Xerath | −0.84 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | −0.67 |
| 160 | LeBlanc | −0.84 | −1.00 | −1.00 | −1.00 | −0.05 | −1.00 | −0.67 |
| 161 | Soraka | −0.84 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | −0.75 |
| 162 | Talon | −0.84 | −1.00 | −1.00 | −1.00 | −0.22 | – | −0.53 |
| 163 | Nidalee | −0.84 | −1.00 | −1.00 | −1.00 | −0.08 | −1.00 | −0.65 |
| 164 | Renata Glasc | −0.84 | −1.00 | −1.00 | −1.00 | +0.00 | −1.00 | −0.91 |
| 165 | Thresh | −0.85 | −1.00 | −1.00 | −1.00 | −0.12 | −1.00 | −0.59 |
| 166 | Karthus | −0.85 | −1.00 | −1.00 | −1.00 | −0.14 | −1.00 | −0.53 |
| 167 | Yuumi | −0.85 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | −0.80 |
| 168 | Kindred | −0.85 | −1.00 | −1.00 | −1.00 | −0.11 | −1.00 | −0.70 |
| 169 | Ekko | −0.85 | −1.00 | −1.00 | −1.00 | −0.21 | – | −0.75 |
| 170 | Viktor | −0.86 | −1.00 | −1.00 | −1.00 | −0.06 | −1.00 | −0.93 |
| 171 | Zilean | −0.86 | −1.00 | −1.00 | −1.00 | −0.13 | −1.00 | −0.74 |
| 172 | Pyke | −0.88 | −1.00 | −1.00 | −1.00 | −0.38 | – | −0.78 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Jayce's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Jayce's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Jayce` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Fizz (net +0.78)

- **0.70** untargetable: Playful makes Fizz untargetable, dodging Jayce's Thundering Blow. Untargetable for 0.75 s; Thundering Blow takes 0.25 s to land, enough to react. (Fizz E Playful → Jayce E Thundering Blow)
- **0.31** untargetable: Playful makes Fizz untargetable, dodging Jayce's To the Skies!. Untargetable for 0.75 s; To the Skies! lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. (Fizz E Playful → Jayce Q To the Skies!)
- **0.21** untargetable: Playful makes Fizz untargetable, dodging Jayce's Hyper Charge. Untargetable for 0.75 s; Hyper Charge lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. (Fizz E Playful → Jayce W Hyper Charge)
- Watch out: Jayce's basic attacks reach 325 units farther than Fizz's (500 vs 175 attack range).

#### 2. Vladimir (net +0.72)

- **0.54** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Jayce's Thundering Blow. Untargetable for 2 s, long enough to use ahead of Thundering Blow. (Vladimir W Sanguine Pool → Jayce E Thundering Blow)
- **0.38** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Jayce's To the Skies!. Untargetable for 2 s, long enough to use ahead of To the Skies!. (Vladimir W Sanguine Pool → Jayce Q To the Skies!)
- **0.26** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Jayce's Hyper Charge. Untargetable for 2 s, long enough to use ahead of Hyper Charge. (Vladimir W Sanguine Pool → Jayce W Hyper Charge)
- Watch out: Thundering Blow's airborne interrupts Vladimir's Tides of Blood (charge-up).

#### 3. Sivir (net +0.69)

- **0.51** spell shield: Spell Shield's spell shield blocks Jayce's Thundering Blow. Spell shield for 1.5 s, long enough to use ahead of Thundering Blow. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Jayce E Thundering Blow)
- **0.36** spell shield: Spell Shield's spell shield blocks Jayce's To the Skies!. Spell shield for 1.5 s, long enough to use ahead of To the Skies!. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Jayce Q To the Skies!)

#### 4. Nocturne (net +0.61)

- **0.63** spell shield: Shroud of Darkness's spell shield blocks Jayce's Thundering Blow. Spell shield for 1.5 s, long enough to use ahead of Thundering Blow. A spell shield blocks only the first enemy ability that reaches it. (Nocturne W Shroud of Darkness → Jayce E Thundering Blow)
- **0.42** spell shield: Shroud of Darkness's spell shield blocks Jayce's To the Skies!. Spell shield for 1.5 s, long enough to use ahead of To the Skies!. A spell shield blocks only the first enemy ability that reaches it. (Nocturne W Shroud of Darkness → Jayce Q To the Skies!)
- **0.07** cc immunity: Paranoia is displacement immune, ignoring Jayce's Thundering Blow (airborne) during it. Only during Paranoia. (Nocturne R Paranoia → Jayce E Thundering Blow)
- Watch out: Jayce's basic attacks reach 375 units farther than Nocturne's (500 vs 125 attack range).

#### 5. Morgana (net +0.59)

- **0.54** cc immunity: Black Shield makes Morgana immune to Jayce's Thundering Blow (airborne, root). Immune for 5 s, long enough to use ahead of Thundering Blow. (Morgana E Black Shield → Jayce E Thundering Blow)
- **0.09** cc immunity: Black Shield makes Morgana immune to Jayce's To the Skies! (slow). Immune for 5 s, long enough to use ahead of To the Skies!. (Morgana E Black Shield → Jayce Q To the Skies!)

#### 6. Maokai (net +0.58)

- **0.70** untargetable: Twisted Advance makes Maokai untargetable, dodging Jayce's Thundering Blow. Untargetable for 1.4 s; Thundering Blow takes 0.25 s to land, enough to react. (Maokai W Twisted Advance → Jayce E Thundering Blow)
- **0.27** untargetable: Twisted Advance makes Maokai untargetable, dodging Jayce's To the Skies!. Untargetable for 1.4 s; To the Skies! lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. (Maokai W Twisted Advance → Jayce Q To the Skies!)
- **0.19** untargetable: Twisted Advance makes Maokai untargetable, dodging Jayce's Hyper Charge. Untargetable for 1.4 s; Hyper Charge lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. (Maokai W Twisted Advance → Jayce W Hyper Charge)
- Watch out: Jayce's basic attacks reach 375 units farther than Maokai's (500 vs 125 attack range).

#### 7. Teemo (net +0.58)

- **0.43** blind: Blinding Dart's blind makes Jayce's basic attacks miss for 3 s. Blind for 3 s on a 7 s cooldown. (Teemo Q Blinding Dart → Jayce basic attacks)
- **0.30** blind: Blinding Dart's blind makes Jayce's Hyper Charge, an empowered attack, miss. Blind for 3 s. (Teemo Q Blinding Dart → Jayce W Hyper Charge)

#### 8. Lissandra (net +0.53)

- **0.33** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Jayce's Thundering Blow. Untargetable for 2.5 s, long enough to use ahead of Thundering Blow. (Lissandra R Frozen Tomb → Jayce E Thundering Blow)
- **0.27** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Jayce's To the Skies!. Untargetable for 2.5 s, long enough to use ahead of To the Skies!. (Lissandra R Frozen Tomb → Jayce Q To the Skies!)
- **0.20** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Jayce's Hyper Charge. Untargetable for 2.5 s, long enough to use ahead of Hyper Charge. (Lissandra R Frozen Tomb → Jayce W Hyper Charge)

#### 9. Fiora (net +0.52)

- **0.64** parry: Riposte parries Jayce's Thundering Blow and stuns back. Parry for 0.75 s; Thundering Blow takes 0.25 s to land, enough to react. Negating Thundering Blow's immobilizing effect turns Riposte's slow into a stun (2 s). (Fiora W Riposte → Jayce E Thundering Blow)
- **0.22** parry: Riposte parries Jayce's To the Skies!. Parry for 0.75 s; To the Skies! lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. (Fiora W Riposte → Jayce Q To the Skies!)
- **0.16** parry: Riposte parries Jayce's Hyper Charge. Parry for 0.75 s; Hyper Charge lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. (Fiora W Riposte → Jayce W Hyper Charge)
- Watch out: Jayce's basic attacks reach 350 units farther than Fiora's (500 vs 150 attack range).

#### 10. Bard (net +0.52)

- **0.33** untargetable: Tempered Fate makes Bard untargetable, dodging Jayce's Thundering Blow. Untargetable for 2.5 s, long enough to use ahead of Thundering Blow. (Bard R Tempered Fate → Jayce E Thundering Blow)
- **0.27** untargetable: Tempered Fate makes Bard untargetable, dodging Jayce's To the Skies!. Untargetable for 2.5 s, long enough to use ahead of To the Skies!. (Bard R Tempered Fate → Jayce Q To the Skies!)
- **0.20** untargetable: Tempered Fate makes Bard untargetable, dodging Jayce's Hyper Charge. Untargetable for 2.5 s, long enough to use ahead of Hyper Charge. (Bard R Tempered Fate → Jayce W Hyper Charge)

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Fizz | +0.78 | 0.91 | 0.13 |  |
| 2 | Vladimir | +0.72 | 0.80 | 0.08 |  |
| 3 | Sivir | +0.69 | 0.69 | 0.00 |  |
| 4 | Nocturne | +0.61 | 0.91 | 0.30 |  |
| 5 | Morgana | +0.59 | 0.59 | 0.00 |  |
| 6 | Maokai | +0.58 | 0.88 | 0.30 |  |
| 7 | Teemo | +0.58 | 0.58 | 0.00 | blind (Blinding Dart) |
| 8 | Lissandra | +0.53 | 0.53 | 0.00 |  |
| 9 | Fiora | +0.52 | 0.80 | 0.28 |  |
| 10 | Bard | +0.52 | 0.52 | 0.00 |  |
| 11 | Xayah | +0.50 | 0.50 | 0.00 |  |
| 12 | Yuumi | +0.48 | 0.95 | 0.47 |  |
| 13 | Udyr | +0.47 | 0.77 | 0.30 |  |
| 14 | Aurora | +0.44 | 0.44 | 0.00 |  |
| 15 | Kayle | +0.43 | 0.43 | 0.00 |  |
| 16 | Gwen | +0.38 | 0.66 | 0.28 |  |
| 17 | Milio | +0.36 | 0.36 | 0.00 |  |
| 18 | Samira | +0.35 | 0.35 | 0.00 |  |
| 19 | Rek'Sai | +0.34 | 0.52 | 0.18 |  |
| 20 | Mel | +0.33 | 0.33 | 0.00 |  |
| 21 | Camille | +0.30 | 0.45 | 0.15 |  |
| 22 | Lulu | +0.30 | 0.30 | 0.00 |  |
| 23 | Cassiopeia | +0.29 | 0.29 | 0.00 |  |
| 24 | Kalista | +0.28 | 0.28 | 0.00 |  |
| 25 | Braum | +0.27 | 0.57 | 0.30 | projectile block (Unbreakable) |
| 26 | Master Yi | +0.26 | 0.75 | 0.49 |  |
| 27 | Vex | +0.26 | 0.26 | 0.00 |  |
| 28 | Evelynn | +0.24 | 0.44 | 0.20 |  |
| 29 | Shaco | +0.24 | 0.44 | 0.20 |  |
| 30 | Kled | +0.24 | 0.34 | 0.10 |  |
| 31 | Zed | +0.23 | 0.43 | 0.20 |  |
| 32 | Hwei | +0.23 | 0.23 | 0.00 |  |
| 33 | Jinx | +0.23 | 0.23 | 0.00 |  |
| 34 | Jax | +0.22 | 0.52 | 0.30 |  |
| 35 | Yasuo | +0.22 | 0.40 | 0.18 |  |
| 36 | Ahri | +0.21 | 0.21 | 0.00 |  |
| 37 | Nilah | +0.20 | 0.42 | 0.22 |  |
| 38 | Veigar | +0.20 | 0.20 | 0.00 |  |
| 39 | Viktor | +0.20 | 0.20 | 0.00 |  |
| 40 | Tristana | +0.18 | 0.18 | 0.00 |  |
| 41 | Zaahen | +0.17 | 0.35 | 0.18 |  |
| 42 | Malzahar | +0.12 | 0.52 | 0.40 |  |
| 43 | Ashe | +0.09 | 0.09 | 0.00 |  |
| 44 | Senna | +0.08 | 0.08 | 0.00 |  |
| 45 | Yone | +0.07 | 0.20 | 0.13 |  |
| 46 | Annie | +0.07 | 0.07 | 0.00 |  |
| 47 | Yunara | +0.07 | 0.07 | 0.00 |  |
| 48 | Anivia | +0.06 | 0.06 | 0.00 |  |
| 49 | Aphelios | +0.06 | 0.06 | 0.00 |  |
| 50 | Heimerdinger | +0.06 | 0.06 | 0.00 |  |
| 51 | Xin Zhao | +0.04 | 0.30 | 0.26 |  |
| 52 | Zyra | +0.04 | 0.04 | 0.00 |  |
| 53 | Rengar | 0.00 | 0.61 | 0.61 |  |
| 54 | Alistar | 0.00 | 0.30 | 0.30 |  |
| 55 | K'Sante | 0.00 | 0.14 | 0.14 |  |
| 56 | Azir | 0.00 | 0.00 | 0.00 |  |
| 57 | Brand | 0.00 | 0.00 | 0.00 |  |
| 58 | Corki | 0.00 | 0.00 | 0.00 |  |
| 59 | Draven | 0.00 | 0.00 | 0.00 |  |
| 60 | Elise | 0.00 | 0.00 | 0.00 |  |
| 61 | Ezreal | 0.00 | 0.00 | 0.00 |  |
| 62 | Gnar | 0.00 | 0.00 | 0.00 |  |
| 63 | Kai'Sa | 0.00 | 0.00 | 0.00 |  |
| 64 | Karma | 0.00 | 0.00 | 0.00 |  |
| 65 | Kennen | 0.00 | 0.00 | 0.00 |  |
| 66 | Kindred | 0.00 | 0.00 | 0.00 |  |
| 67 | Kog'Maw | 0.00 | 0.00 | 0.00 |  |
| 68 | LeBlanc | 0.00 | 0.00 | 0.00 |  |
| 69 | Lux | 0.00 | 0.00 | 0.00 |  |
| 70 | Nami | 0.00 | 0.00 | 0.00 |  |
| 71 | Neeko | 0.00 | 0.00 | 0.00 |  |
| 72 | Nidalee | 0.00 | 0.00 | 0.00 |  |
| 73 | Orianna | 0.00 | 0.00 | 0.00 |  |
| 74 | Renata Glasc | 0.00 | 0.00 | 0.00 |  |
| 75 | Seraphine | 0.00 | 0.00 | 0.00 |  |
| 76 | Smolder | 0.00 | 0.00 | 0.00 |  |
| 77 | Sona | 0.00 | 0.00 | 0.00 |  |
| 78 | Soraka | 0.00 | 0.00 | 0.00 |  |
| 79 | Swain | 0.00 | 0.00 | 0.00 |  |
| 80 | Syndra | 0.00 | 0.00 | 0.00 |  |
| 81 | Thresh | 0.00 | 0.00 | 0.00 |  |
| 82 | Twitch | 0.00 | 0.00 | 0.00 |  |
| 83 | Vayne | 0.00 | 0.00 | 0.00 |  |
| 84 | Zeri | 0.00 | 0.00 | 0.00 |  |
| 85 | Ziggs | 0.00 | 0.00 | 0.00 |  |
| 86 | Zilean | 0.00 | 0.00 | 0.00 |  |
| 87 | Zoe | 0.00 | 0.00 | 0.00 |  |
| 88 | Malphite | -0.02 | 0.28 | 0.30 |  |
| 89 | Graves | -0.04 | 0.00 | 0.04 |  |
| 90 | Jarvan IV | -0.06 | 0.07 | 0.13 |  |
| 91 | Varus | -0.06 | 0.05 | 0.11 |  |
| 92 | Aurelion Sol | -0.08 | 0.00 | 0.08 |  |
| 93 | Gangplank | -0.11 | 0.50 | 0.61 |  |
| 94 | Hecarim | -0.11 | 0.07 | 0.18 |  |
| 95 | Ornn | -0.11 | 0.07 | 0.18 |  |
| 96 | Rakan | -0.11 | 0.00 | 0.11 |  |
| 97 | Poppy | -0.12 | 0.38 | 0.50 |  |
| 98 | Volibear | -0.12 | 0.07 | 0.19 |  |
| 99 | Urgot | -0.12 | 0.00 | 0.12 |  |
| 100 | Sylas | -0.13 | 0.00 | 0.13 |  |
| 101 | Caitlyn | -0.14 | 0.14 | 0.28 |  |
| 102 | Lillia | -0.14 | 0.00 | 0.14 |  |
| 103 | Briar | -0.15 | 0.00 | 0.15 |  |
| 104 | Ivern | -0.15 | 0.00 | 0.15 |  |
| 105 | Shen | -0.16 | 0.49 | 0.65 |  |
| 106 | Amumu | -0.17 | 0.13 | 0.30 |  |
| 107 | Wukong | -0.18 | 0.00 | 0.18 |  |
| 108 | Rell | -0.18 | 0.00 | 0.18 |  |
| 109 | Kayn | -0.19 | 0.44 | 0.63 |  |
| 110 | Bel'Veth | -0.19 | 0.00 | 0.19 |  |
| 111 | Qiyana | -0.19 | 0.00 | 0.19 |  |
| 112 | Quinn | -0.19 | 0.00 | 0.19 |  |
| 113 | Akali | -0.20 | 0.00 | 0.20 |  |
| 114 | Ambessa | -0.20 | 0.00 | 0.20 |  |
| 115 | Ekko | -0.20 | 0.00 | 0.20 |  |
| 116 | Lee Sin | -0.20 | 0.00 | 0.20 |  |
| 117 | Riven | -0.20 | 0.00 | 0.20 |  |
| 118 | Talon | -0.20 | 0.00 | 0.20 |  |
| 119 | Shyvana | -0.21 | 0.07 | 0.28 |  |
| 120 | Garen | -0.23 | 0.30 | 0.53 |  |
| 121 | Illaoi | -0.23 | 0.07 | 0.30 |  |
| 122 | Sett | -0.23 | 0.07 | 0.30 |  |
| 123 | Pantheon | -0.24 | 0.44 | 0.68 |  |
| 124 | Olaf | -0.24 | 0.37 | 0.61 |  |
| 125 | Irelia | -0.24 | 0.00 | 0.24 |  |
| 126 | Rammus | -0.25 | 0.32 | 0.57 |  |
| 127 | Aatrox | -0.26 | 0.00 | 0.26 |  |
| 128 | Nautilus | -0.26 | 0.00 | 0.26 |  |
| 129 | Tryndamere | -0.26 | 0.00 | 0.26 |  |
| 130 | Sion | -0.27 | 0.39 | 0.66 |  |
| 131 | Viego | -0.27 | 0.07 | 0.34 |  |
| 132 | Nasus | -0.28 | 0.33 | 0.61 |  |
| 133 | Akshan | -0.28 | 0.00 | 0.28 |  |
| 134 | Diana | -0.28 | 0.00 | 0.28 |  |
| 135 | Jhin | -0.28 | 0.00 | 0.28 |  |
| 136 | Karthus | -0.28 | 0.00 | 0.28 |  |
| 137 | Kassadin | -0.28 | 0.00 | 0.28 |  |
| 138 | Lucian | -0.28 | 0.00 | 0.28 |  |
| 139 | Miss Fortune | -0.28 | 0.00 | 0.28 |  |
| 140 | Sejuani | -0.28 | 0.00 | 0.28 |  |
| 141 | Vel'Koz | -0.28 | 0.00 | 0.28 |  |
| 142 | Kha'Zix | -0.30 | 0.00 | 0.30 |  |
| 143 | Leona | -0.30 | 0.00 | 0.30 |  |
| 144 | Locke | -0.30 | 0.00 | 0.30 |  |
| 145 | Renekton | -0.30 | 0.00 | 0.30 |  |
| 146 | Singed | -0.31 | 0.30 | 0.61 |  |
| 147 | Xerath | -0.32 | 0.00 | 0.32 |  |
| 148 | Pyke | -0.34 | 0.00 | 0.34 |  |
| 149 | Ryze | -0.35 | 0.00 | 0.35 |  |
| 150 | Twisted Fate | -0.35 | 0.00 | 0.35 |  |
| 151 | Warwick | -0.36 | 0.49 | 0.85 |  |
| 152 | Janna | -0.40 | 0.00 | 0.40 |  |
| 153 | Mordekaiser | -0.45 | 0.08 | 0.53 |  |
| 154 | Fiddlesticks | -0.45 | 0.00 | 0.45 |  |
| 155 | Gragas | -0.46 | 0.00 | 0.46 |  |
| 156 | Zac | -0.47 | 0.26 | 0.73 |  |
| 157 | Taliyah | -0.48 | 0.00 | 0.48 |  |
| 158 | Skarner | -0.50 | 0.07 | 0.57 |  |
| 159 | Vi | -0.51 | 0.07 | 0.58 |  |
| 160 | Darius | -0.53 | 0.00 | 0.53 |  |
| 161 | Trundle | -0.53 | 0.00 | 0.53 |  |
| 162 | Yorick | -0.53 | 0.00 | 0.53 |  |
| 163 | Taric | -0.57 | 0.00 | 0.57 |  |
| 164 | Katarina | -0.58 | 0.00 | 0.58 |  |
| 165 | Naafiri | -0.60 | 0.00 | 0.60 |  |
| 166 | Blitzcrank | -0.61 | 0.00 | 0.61 |  |
| 167 | Cho'Gath | -0.61 | 0.00 | 0.61 |  |
| 168 | Dr. Mundo | -0.61 | 0.00 | 0.61 |  |
| 169 | Rumble | -0.61 | 0.00 | 0.61 |  |
| 170 | Tahm Kench | -0.76 | 0.00 | 0.76 |  |
| 171 | Galio | -0.78 | 0.00 | 0.78 |  |
| 172 | Nunu & Willump | -0.94 | 0.16 | 1.10 |  |

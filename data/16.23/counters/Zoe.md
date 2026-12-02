# Counters to Zoe (patch 26.23)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Zoe: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Zoe wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Zoe --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Yorick | +0.84 | +1.00 | +1.00 | +1.00 | +0.02 | +1.00 | +0.83 |
| 2 | K'Sante | +0.84 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | +0.94 |
| 3 | Master Yi | +0.84 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | +1.00 |
| 4 | Jarvan IV | +0.84 | +1.00 | +1.00 | +1.00 | +0.08 | +1.00 | +0.55 |
| 5 | Udyr | +0.84 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | +0.90 |
| 6 | Jayce | +0.83 | +1.00 | +1.00 | +1.00 | +0.06 | +1.00 | +0.53 |
| 7 | Fiora | +0.83 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | +0.95 |
| 8 | Rengar | +0.83 | +1.00 | +1.00 | +1.00 | +0.06 | +1.00 | +0.51 |
| 9 | Trundle | +0.83 | +1.00 | +1.00 | +1.00 | −0.10 | +1.00 | +0.95 |
| 10 | Sylas | +0.83 | +1.00 | +1.00 | +1.00 | +0.08 | +1.00 | +0.38 |
| 11 | Camille | +0.83 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | +0.76 |
| 12 | Yasuo | +0.83 | +1.00 | +1.00 | +1.00 | +0.06 | +1.00 | +0.43 |
| 13 | Gwen | +0.83 | +1.00 | +1.00 | +1.00 | +0.02 | +1.00 | +0.47 |
| 14 | Poppy | +0.83 | +1.00 | +1.00 | +1.00 | +0.07 | +1.00 | +0.30 |
| 15 | Lee Sin | +0.82 | +1.00 | +1.00 | +1.00 | +0.07 | +1.00 | +0.29 |
| 16 | Nasus | +0.82 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | +0.72 |
| 17 | Kled | +0.82 | +1.00 | +1.00 | +1.00 | +0.05 | +1.00 | +0.33 |
| 18 | Zeri | +0.82 | +1.00 | +1.00 | +1.00 | +0.06 | – | +0.64 |
| 19 | Vayne | +0.82 | +1.00 | +1.00 | +1.00 | −0.01 | – | +0.87 |
| 20 | Viego | +0.82 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.54 |
| 21 | Lillia | +0.82 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | +0.40 |
| 22 | Corki | +0.82 | +1.00 | +1.00 | +1.00 | +0.11 | +1.00 | +0.06 |
| 23 | Diana | +0.82 | +1.00 | +1.00 | +1.00 | +0.10 | +1.00 | +0.07 |
| 24 | Shyvana | +0.82 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | +0.63 |
| 25 | Jax | +0.82 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | +0.33 |
| 26 | Fizz | +0.82 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | +0.25 |
| 27 | Tristana | +0.82 | +1.00 | +1.00 | +1.00 | +0.09 | +1.00 | +0.08 |
| 28 | Riven | +0.82 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | +0.33 |
| 29 | Nocturne | +0.82 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | +0.48 |
| 30 | Volibear | +0.82 | +1.00 | +1.00 | +1.00 | −0.00 | +1.00 | +0.34 |
| 31 | Rumble | +0.82 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.42 |
| 32 | Rammus | +0.82 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.42 |
| 33 | Rell | +0.82 | +1.00 | +1.00 | +1.00 | +0.10 | +1.00 | +0.04 |
| 34 | Ashe | +0.82 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | +0.38 |
| 35 | Gragas | +0.81 | +1.00 | +1.00 | +1.00 | +0.05 | +1.00 | +0.15 |
| 36 | Shen | +0.81 | +1.00 | +1.00 | +1.00 | +0.02 | +1.00 | +0.21 |
| 37 | Rek'Sai | +0.81 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | +0.24 |
| 38 | Irelia | +0.81 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | +0.26 |
| 39 | Ambessa | +0.81 | +1.00 | +1.00 | +1.00 | −0.00 | +1.00 | +0.27 |
| 40 | Galio | +0.81 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | +0.13 |
| 41 | Malphite | +0.81 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | +0.29 |
| 42 | Sejuani | +0.81 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | +0.24 |
| 43 | Nilah | +0.81 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.29 |
| 44 | Naafiri | +0.81 | +0.92 | +1.00 | +1.00 | +0.10 | +1.00 | +0.31 |
| 45 | Mordekaiser | +0.81 | +1.00 | +1.00 | +1.00 | −0.11 | +1.00 | +0.51 |
| 46 | Warwick | +0.81 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | +0.23 |
| 47 | Xin Zhao | +0.81 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | +0.06 |
| 48 | Orianna | +0.81 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | +0.20 |
| 49 | Sion | +0.81 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | +0.35 |
| 50 | Kayle | +0.81 | +1.00 | +1.00 | +1.00 | +0.16 | – | +0.06 |
| 51 | Dr. Mundo | +0.81 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | +0.37 |
| 52 | Kassadin | +0.81 | +1.00 | +1.00 | +1.00 | −0.08 | +1.00 | +0.39 |
| 53 | Sett | +0.81 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.24 |
| 54 | Tryndamere | +0.81 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | +0.31 |
| 55 | Miss Fortune | +0.81 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | +0.19 |
| 56 | Braum | +0.81 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | +0.17 |
| 57 | Maokai | +0.81 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.19 |
| 58 | Kayn | +0.80 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.17 |
| 59 | Pantheon | +0.80 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.10 |
| 60 | Wukong | +0.80 | +1.00 | +1.00 | +1.00 | −0.12 | +1.00 | +0.37 |
| 61 | Alistar | +0.80 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | +0.07 |
| 62 | Singed | +0.80 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.10 |
| 63 | Yunara | +0.80 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | +0.02 |
| 64 | Gnar | +0.80 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.11 |
| 65 | Olaf | +0.80 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | +0.20 |
| 66 | Graves | +0.80 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | −0.02 |
| 67 | Jinx | +0.80 | +1.00 | +1.00 | +1.00 | +0.00 | +1.00 | −0.09 |
| 68 | Aphelios | +0.80 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | −0.03 |
| 69 | Heimerdinger | +0.79 | +1.00 | +1.00 | +1.00 | +0.08 | – | +0.06 |
| 70 | Vi | +0.79 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | −0.07 |
| 71 | Teemo | +0.79 | +1.00 | +1.00 | +1.00 | −0.01 | – | +0.33 |
| 72 | Renekton | +0.79 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | −0.00 |
| 73 | Shaco | +0.79 | +1.00 | +1.00 | +1.00 | −0.08 | +1.00 | +0.10 |
| 74 | Skarner | +0.79 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | +0.04 |
| 75 | Aurora | +0.79 | +1.00 | +1.00 | +1.00 | +0.00 | – | +0.19 |
| 76 | Bel'Veth | +0.79 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | −0.06 |
| 77 | Zaahen | +0.79 | +1.00 | +1.00 | +1.00 | −0.14 | +1.00 | +0.15 |
| 78 | Annie | +0.79 | +1.00 | +1.00 | +1.00 | +0.00 | – | +0.16 |
| 79 | Kog'Maw | +0.79 | +1.00 | +1.00 | +1.00 | −0.01 | – | +0.19 |
| 80 | Smolder | +0.79 | +1.00 | +1.00 | +1.00 | +0.05 | – | +0.00 |
| 81 | Lulu | +0.78 | +1.00 | +1.00 | +1.00 | +0.03 | – | +0.03 |
| 82 | Lucian | +0.78 | +1.00 | +1.00 | +1.00 | −0.06 | – | +0.28 |
| 83 | Neeko | +0.78 | +1.00 | +1.00 | +1.00 | +0.00 | – | +0.02 |
| 84 | Akshan | +0.78 | +1.00 | +1.00 | +1.00 | −0.02 | – | +0.08 |
| 85 | Jhin | +0.78 | +1.00 | +1.00 | +1.00 | +0.02 | – | −0.05 |
| 86 | Swain | +0.78 | +1.00 | +1.00 | +1.00 | +0.02 | – | −0.06 |
| 87 | Xayah | +0.78 | +1.00 | +1.00 | +1.00 | −0.01 | – | −0.00 |
| 88 | Azir | +0.77 | +1.00 | +1.00 | +1.00 | −0.03 | – | +0.04 |
| 89 | Aatrox | +0.77 | +1.00 | +1.00 | +1.00 | −0.14 | +1.00 | −0.11 |
| 90 | Garen | +0.77 | +0.84 | +0.99 | +1.00 | +0.01 | +0.99 | +0.30 |
| 91 | Kalista | +0.77 | +1.00 | +1.00 | +1.00 | −0.04 | – | −0.03 |
| 92 | Draven | +0.77 | +1.00 | +1.00 | +1.00 | −0.04 | – | −0.05 |
| 93 | Quinn | +0.77 | +1.00 | +1.00 | +1.00 | −0.06 | – | −0.06 |
| 94 | Kai'Sa | +0.76 | +1.00 | +1.00 | +1.00 | −0.09 | – | −0.07 |
| 95 | Cassiopeia | +0.76 | +0.93 | +1.00 | +1.00 | −0.00 | – | −0.02 |
| 96 | Samira | +0.74 | +1.00 | +0.89 | +1.00 | −0.02 | – | −0.01 |
| 97 | Leona | +0.74 | +0.82 | +0.98 | +1.00 | −0.05 | +0.98 | −0.03 |
| 98 | Kindred | +0.73 | +1.00 | +1.00 | +1.00 | −0.04 | +0.34 | +0.07 |
| 99 | Ekko | +0.73 | +1.00 | +0.80 | +1.00 | −0.07 | +0.80 | +0.19 |
| 100 | Cho'Gath | +0.72 | +0.75 | +1.00 | +1.00 | −0.06 | +1.00 | −0.14 |
| 101 | Caitlyn | +0.70 | +0.79 | +0.88 | +1.00 | −0.07 | +1.00 | −0.08 |
| 102 | Kennen | +0.68 | +0.79 | +1.00 | +0.82 | −0.07 | – | +0.20 |
| 103 | Hwei | +0.65 | +0.72 | +0.83 | +1.00 | +0.00 | – | −0.08 |
| 104 | Twisted Fate | +0.65 | +1.00 | +0.58 | +1.00 | −0.03 | – | −0.15 |
| 105 | Amumu | +0.63 | +0.86 | +0.59 | +1.00 | −0.03 | +0.59 | +0.23 |
| 106 | Darius | +0.62 | +1.00 | +0.87 | +0.34 | −0.04 | +0.87 | +0.16 |
| 107 | Vel'Koz | +0.60 | +1.00 | +0.27 | +1.00 | +0.14 | – | +0.06 |
| 108 | Nautilus | +0.58 | +0.25 | +0.87 | +1.00 | +0.05 | +0.87 | +0.10 |
| 109 | Zilean | +0.58 | +0.23 | +1.00 | +1.00 | −0.01 | – | +0.24 |
| 110 | Sona | +0.57 | +0.04 | +1.00 | +1.00 | −0.01 | +1.00 | +0.23 |
| 111 | Varus | +0.57 | +0.22 | +1.00 | +1.00 | +0.02 | – | +0.08 |
| 112 | Ivern | +0.55 | +1.00 | +0.20 | +1.00 | −0.11 | – | +0.16 |
| 113 | Gangplank | +0.54 | +1.00 | +0.15 | +1.00 | +0.06 | +0.15 | +0.53 |
| 114 | Mel | +0.52 | +0.00 | +1.00 | +1.00 | +0.08 | – | +0.08 |
| 115 | Zac | +0.51 | +0.96 | +0.25 | +1.00 | −0.04 | +0.25 | −0.14 |
| 116 | Twitch | +0.45 | +0.00 | +1.00 | +0.79 | −0.00 | – | −0.11 |
| 117 | Ornn | +0.36 | +0.29 | +0.48 | +0.62 | −0.07 | +0.48 | +0.09 |
| 118 | Karma | +0.35 | +0.19 | +0.23 | +1.00 | +0.02 | – | +0.08 |
| 119 | Talon | +0.33 | +1.00 | −0.35 | +1.00 | −0.05 | −0.35 | +0.10 |
| 120 | Illaoi | +0.32 | −0.18 | +0.52 | +1.00 | −0.10 | +0.52 | +0.01 |
| 121 | Rakan | +0.26 | −1.00 | +0.81 | +1.00 | +0.08 | +0.81 | +0.32 |
| 122 | Anivia | +0.26 | +0.34 | +0.32 | +0.36 | −0.10 | +0.30 | +0.19 |
| 123 | Briar | +0.21 | +0.86 | −0.25 | +0.51 | −0.18 | −0.25 | +0.05 |
| 124 | Taric | +0.20 | +0.28 | +0.20 | +0.28 | +0.03 | +0.20 | +0.08 |
| 125 | Urgot | +0.20 | +0.02 | +0.03 | +0.92 | +0.04 | +0.03 | −0.17 |
| 126 | Lux | +0.15 | −0.50 | +0.21 | +1.00 | +0.08 | – | −0.03 |
| 127 | Tahm Kench | +0.12 | +0.14 | +0.15 | +0.14 | −0.03 | +0.15 | +0.12 |
| 128 | Hecarim | +0.11 | +1.00 | −1.00 | +1.00 | +0.02 | −1.00 | +0.22 |
| 129 | Zed | +0.10 | +1.00 | −1.00 | +1.00 | −0.09 | −1.00 | +0.32 |
| 130 | Ziggs | +0.02 | +1.00 | −0.43 | −0.52 | +0.16 | −0.43 | +0.11 |
| 131 | Nunu & Willump | −0.03 | −0.12 | −0.10 | +0.00 | +0.18 | −0.10 | +0.21 |
| 132 | Zyra | −0.05 | +0.02 | −1.00 | +1.00 | −0.03 | – | −0.04 |
| 133 | Fiddlesticks | −0.16 | −0.78 | +1.00 | −0.98 | −0.03 | – | −0.02 |
| 134 | Vex | −0.16 | −1.00 | +0.26 | +0.16 | +0.02 | – | +0.06 |
| 135 | Yone | −0.17 | −0.11 | −0.29 | −0.07 | −0.16 | −0.29 | +0.02 |
| 136 | Karthus | −0.18 | −0.19 | −0.25 | −0.21 | −0.02 | −0.25 | −0.06 |
| 137 | Malzahar | −0.19 | −0.48 | −1.00 | +1.00 | +0.01 | – | −0.01 |
| 138 | Akali | −0.20 | +0.22 | −0.17 | −0.99 | −0.04 | −0.17 | +0.20 |
| 139 | Nidalee | −0.22 | −0.74 | −0.27 | +0.33 | −0.04 | – | −0.11 |
| 140 | Ryze | −0.31 | −0.97 | −0.90 | +1.00 | −0.01 | – | −0.14 |
| 141 | Brand | −0.34 | −1.00 | −1.00 | +1.00 | −0.03 | – | +0.03 |
| 142 | Viktor | −0.34 | −1.00 | −1.00 | +1.00 | −0.04 | – | +0.02 |
| 143 | Seraphine | −0.34 | −1.00 | −1.00 | +1.00 | −0.01 | – | −0.13 |
| 144 | Elise | −0.34 | −1.00 | −1.00 | +1.00 | −0.05 | – | −0.02 |
| 145 | Bard | −0.36 | −1.00 | −1.00 | +1.00 | −0.08 | – | −0.17 |
| 146 | Kha'Zix | −0.40 | −0.97 | +0.04 | −1.00 | +0.02 | +0.04 | +0.50 |
| 147 | Blitzcrank | −0.48 | −0.93 | −0.26 | −0.79 | −0.02 | −0.26 | −0.01 |
| 148 | Milio | −0.51 | −1.00 | −0.10 | −0.85 | −0.04 | – | −0.06 |
| 149 | Ezreal | −0.56 | −1.00 | −0.67 | −0.38 | +0.01 | −0.67 | +0.01 |
| 150 | Syndra | −0.61 | −1.00 | −0.39 | −1.00 | +0.01 | – | −0.03 |
| 151 | LeBlanc | −0.75 | −1.00 | −0.96 | −0.95 | +0.01 | – | +0.02 |
| 152 | Taliyah | −0.76 | −1.00 | −1.00 | −1.00 | +0.05 | – | +0.08 |
| 153 | Aurelion Sol | −0.77 | −1.00 | −1.00 | −1.00 | +0.04 | – | −0.00 |
| 154 | Sivir | −0.77 | −1.00 | −1.00 | −1.00 | −0.07 | – | +0.29 |
| 155 | Xerath | −0.77 | −1.00 | −1.00 | −1.00 | −0.01 | – | +0.12 |
| 156 | Ahri | −0.77 | −1.00 | −1.00 | −0.96 | −0.06 | – | +0.09 |
| 157 | Renata Glasc | −0.78 | −1.00 | −1.00 | −1.00 | −0.00 | – | +0.01 |
| 158 | Nami | −0.78 | −0.99 | −1.00 | −1.00 | −0.02 | – | −0.03 |
| 159 | Senna | −0.78 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.04 |
| 160 | Veigar | −0.78 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.06 |
| 161 | Morgana | −0.79 | −1.00 | −1.00 | −0.96 | +0.03 | −1.00 | −0.01 |
| 162 | Lissandra | −0.79 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | +0.23 |
| 163 | Janna | −0.80 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | −0.01 |
| 164 | Katarina | −0.80 | −1.00 | −1.00 | −1.00 | −0.05 | −1.00 | +0.20 |
| 165 | Locke | −0.80 | −1.00 | −1.00 | −1.00 | −0.05 | −1.00 | +0.16 |
| 166 | Evelynn | −0.80 | −1.00 | −1.00 | −1.00 | −0.05 | −1.00 | +0.10 |
| 167 | Soraka | −0.80 | −0.99 | −1.00 | −0.96 | −0.02 | −1.00 | −0.17 |
| 168 | Yuumi | −0.80 | −1.00 | −1.00 | −1.00 | −0.06 | −1.00 | +0.11 |
| 169 | Qiyana | −0.81 | −1.00 | −1.00 | −1.00 | −0.10 | −1.00 | +0.10 |
| 170 | Thresh | −0.81 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | −0.01 |
| 171 | Vladimir | −0.82 | −1.00 | −0.99 | −1.00 | −0.15 | −0.99 | +0.02 |
| 172 | Pyke | −0.82 | −1.00 | −1.00 | −1.00 | −0.14 | −1.00 | −0.02 |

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

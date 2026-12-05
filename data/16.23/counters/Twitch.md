# Counters to Twitch (patch 26.23)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Twitch: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Twitch wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Twitch --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Rengar | +0.88 | +1.00 | +1.00 | +1.00 | +0.43 | +1.00 | +0.38 |
| 2 | Kled | +0.85 | +1.00 | +1.00 | +1.00 | +0.10 | +1.00 | +0.63 |
| 3 | Jarvan IV | +0.85 | +1.00 | +1.00 | +1.00 | +0.13 | +1.00 | +0.51 |
| 4 | Sylas | +0.85 | +1.00 | +1.00 | +1.00 | +0.19 | +1.00 | +0.33 |
| 5 | Vayne | +0.84 | +1.00 | +1.00 | +1.00 | +0.08 | – | +0.95 |
| 6 | Master Yi | +0.84 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.98 |
| 7 | K'Sante | +0.84 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | +0.84 |
| 8 | Tristana | +0.83 | +1.00 | +1.00 | +1.00 | +0.07 | +1.00 | +0.47 |
| 9 | Camille | +0.83 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | +0.59 |
| 10 | Trundle | +0.83 | +1.00 | +1.00 | +1.00 | −0.12 | +1.00 | +0.96 |
| 11 | Udyr | +0.83 | +1.00 | +1.00 | +1.00 | −0.11 | +1.00 | +0.91 |
| 12 | Xin Zhao | +0.83 | +1.00 | +1.00 | +1.00 | +0.07 | +1.00 | +0.32 |
| 13 | Volibear | +0.82 | +1.00 | +1.00 | +1.00 | −0.08 | +1.00 | +0.72 |
| 14 | Yorick | +0.82 | +1.00 | +1.00 | +1.00 | −0.08 | +1.00 | +0.69 |
| 15 | Diana | +0.82 | +1.00 | +1.00 | +1.00 | +0.14 | +1.00 | +0.03 |
| 16 | Fiora | +0.82 | +1.00 | +1.00 | +1.00 | −0.11 | +1.00 | +0.76 |
| 17 | Aurelion Sol | +0.82 | +1.00 | +1.00 | +1.00 | +0.25 | – | +0.05 |
| 18 | Nocturne | +0.82 | +1.00 | +1.00 | +1.00 | −0.10 | +1.00 | +0.71 |
| 19 | Poppy | +0.82 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | +0.45 |
| 20 | Rakan | +0.82 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | +0.37 |
| 21 | Sion | +0.82 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | +0.41 |
| 22 | Zeri | +0.82 | +1.00 | +1.00 | +1.00 | +0.03 | – | +0.64 |
| 23 | Nasus | +0.82 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | +0.53 |
| 24 | Jax | +0.82 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.43 |
| 25 | Rell | +0.82 | +1.00 | +1.00 | +1.00 | +0.05 | +1.00 | +0.16 |
| 26 | Sejuani | +0.81 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.40 |
| 27 | Skarner | +0.81 | +1.00 | +1.00 | +1.00 | +0.06 | +1.00 | +0.10 |
| 28 | Yasuo | +0.81 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.38 |
| 29 | Fizz | +0.81 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.34 |
| 30 | Garen | +0.81 | +1.00 | +1.00 | +1.00 | +0.03 | +1.00 | +0.14 |
| 31 | Renekton | +0.81 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | +0.43 |
| 32 | Rammus | +0.81 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | +0.42 |
| 33 | Tryndamere | +0.81 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | +0.40 |
| 34 | Pantheon | +0.81 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.27 |
| 35 | Malphite | +0.81 | +1.00 | +1.00 | +1.00 | −0.08 | +1.00 | +0.38 |
| 36 | Vel'Koz | +0.81 | +1.00 | +1.00 | +1.00 | +0.20 | – | −0.05 |
| 37 | Dr. Mundo | +0.81 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | +0.33 |
| 38 | Shyvana | +0.81 | +1.00 | +1.00 | +1.00 | −0.11 | +1.00 | +0.43 |
| 39 | Senna | +0.80 | +1.00 | +1.00 | +1.00 | +0.15 | – | +0.03 |
| 40 | Zaahen | +0.80 | +1.00 | +1.00 | +1.00 | −0.08 | +1.00 | +0.29 |
| 41 | Kayle | +0.80 | +1.00 | +1.00 | +1.00 | +0.10 | – | +0.13 |
| 42 | Gwen | +0.80 | +1.00 | +1.00 | +1.00 | −0.11 | +1.00 | +0.35 |
| 43 | Vi | +0.80 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | +0.22 |
| 44 | Teemo | +0.80 | +1.00 | +1.00 | +1.00 | +0.05 | – | +0.25 |
| 45 | Kindred | +0.80 | +1.00 | +1.00 | +1.00 | +0.05 | – | +0.22 |
| 46 | Ambessa | +0.80 | +1.00 | +1.00 | +1.00 | −0.14 | +1.00 | +0.38 |
| 47 | Tahm Kench | +0.80 | +0.97 | +0.97 | +0.98 | +0.08 | +0.97 | +0.12 |
| 48 | Maokai | +0.79 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | −0.00 |
| 49 | Sett | +0.79 | +1.00 | +1.00 | +1.00 | −0.13 | +1.00 | +0.25 |
| 50 | Gragas | +0.79 | +1.00 | +1.00 | +1.00 | −0.11 | +1.00 | +0.09 |
| 51 | Zac | +0.79 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | −0.16 |
| 52 | Rek'Sai | +0.79 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | +0.02 |
| 53 | Miss Fortune | +0.79 | +1.00 | +1.00 | +1.00 | +0.01 | – | +0.12 |
| 54 | Ashe | +0.78 | +1.00 | +1.00 | +1.00 | +0.06 | – | −0.05 |
| 55 | Kayn | +0.78 | +1.00 | +0.91 | +1.00 | −0.05 | +0.99 | +0.26 |
| 56 | Kog'Maw | +0.78 | +1.00 | +1.00 | +1.00 | −0.09 | – | +0.27 |
| 57 | Bel'Veth | +0.78 | +1.00 | +1.00 | +1.00 | −0.08 | +1.00 | −0.20 |
| 58 | Warwick | +0.78 | +1.00 | +1.00 | +1.00 | −0.23 | +1.00 | +0.23 |
| 59 | Urgot | +0.74 | +0.93 | +0.93 | +1.00 | +0.00 | +0.80 | −0.01 |
| 60 | Leona | +0.74 | +0.83 | +0.95 | +1.00 | −0.12 | +1.00 | +0.18 |
| 61 | Quinn | +0.72 | +1.00 | +1.00 | +0.74 | +0.02 | – | −0.12 |
| 62 | Swain | +0.70 | +0.69 | +1.00 | +1.00 | +0.04 | – | +0.04 |
| 63 | Zed | +0.69 | +0.50 | +1.00 | +1.00 | −0.08 | +1.00 | +0.61 |
| 64 | Aatrox | +0.67 | +0.85 | +0.91 | +0.81 | −0.14 | +1.00 | −0.13 |
| 65 | Braum | +0.67 | +0.94 | +0.97 | +1.00 | −0.09 | −0.02 | +0.19 |
| 66 | Rumble | +0.67 | +0.99 | +0.98 | +0.97 | −0.09 | −0.36 | +0.57 |
| 67 | Orianna | +0.66 | +0.50 | +1.00 | +1.00 | +0.02 | – | +0.38 |
| 68 | Lulu | +0.62 | +1.00 | +0.39 | +1.00 | +0.01 | – | +0.18 |
| 69 | Graves | +0.60 | +1.00 | +1.00 | +0.00 | −0.02 | +1.00 | +0.03 |
| 70 | Jayce | +0.58 | +1.00 | +0.00 | +1.00 | −0.01 | +1.00 | +0.65 |
| 71 | Azir | +0.58 | +1.00 | +1.00 | +0.00 | +0.05 | – | +0.23 |
| 72 | Wukong | +0.56 | +1.00 | +0.00 | +1.00 | −0.09 | +1.00 | +0.44 |
| 73 | Zilean | +0.56 | +1.00 | +1.00 | +0.00 | −0.05 | – | +0.21 |
| 74 | Taric | +0.56 | +1.00 | +0.03 | +1.00 | −0.04 | +1.00 | +0.10 |
| 75 | Viego | +0.55 | +0.51 | +0.48 | +1.00 | −0.13 | +1.00 | +0.43 |
| 76 | Mordekaiser | +0.55 | +0.50 | +0.81 | +1.00 | −0.13 | +0.22 | +0.30 |
| 77 | Sona | +0.53 | +0.95 | +0.95 | +0.00 | −0.03 | – | +0.12 |
| 78 | Caitlyn | +0.52 | +0.91 | +0.78 | +0.57 | −0.05 | −0.04 | −0.05 |
| 79 | Lucian | +0.51 | +1.00 | +0.00 | +1.00 | −0.06 | – | +0.31 |
| 80 | Aphelios | +0.50 | +1.00 | +0.00 | +1.00 | +0.04 | – | −0.03 |
| 81 | Kennen | +0.50 | +0.39 | +0.52 | +1.00 | −0.01 | – | +0.50 |
| 82 | Aurora | +0.47 | −0.13 | +1.00 | +1.00 | −0.02 | – | +0.21 |
| 83 | Yunara | +0.42 | +0.93 | +0.57 | +0.00 | −0.02 | – | +0.13 |
| 84 | Nautilus | +0.40 | +0.59 | +0.58 | +0.00 | +0.07 | +0.90 | +0.06 |
| 85 | Ivern | +0.38 | −0.39 | +1.00 | +1.00 | −0.19 | – | +0.29 |
| 86 | Samira | +0.37 | +1.00 | −0.51 | +0.99 | +0.00 | – | +0.17 |
| 87 | Ziggs | +0.32 | +0.00 | +1.00 | +0.00 | +0.24 | – | +0.04 |
| 88 | Nilah | +0.31 | +1.00 | −1.00 | +1.00 | −0.10 | +1.00 | +0.59 |
| 89 | Alistar | +0.30 | +1.00 | −1.00 | +1.00 | −0.05 | +1.00 | +0.13 |
| 90 | Lee Sin | +0.30 | +1.00 | −1.00 | +1.00 | −0.09 | +1.00 | +0.19 |
| 91 | Kassadin | +0.30 | +0.00 | +1.00 | +0.00 | −0.22 | +0.50 | +0.57 |
| 92 | Amumu | +0.27 | −0.26 | +0.25 | +1.00 | −0.03 | +0.71 | +0.20 |
| 93 | Anivia | +0.26 | +0.31 | +0.33 | +0.34 | −0.04 | – | +0.23 |
| 94 | Annie | +0.25 | −1.00 | +1.00 | +1.00 | +0.10 | – | +0.22 |
| 95 | Jhin | +0.25 | +1.00 | −0.94 | +1.00 | +0.12 | – | −0.18 |
| 96 | Xayah | +0.23 | +1.00 | −1.00 | +1.00 | −0.12 | – | +0.58 |
| 97 | Varus | +0.22 | −0.05 | +0.00 | +1.00 | +0.04 | – | +0.14 |
| 98 | Kalista | +0.22 | −0.07 | +0.05 | +1.00 | −0.06 | – | +0.24 |
| 99 | Kha'Zix | +0.22 | +1.00 | −1.00 | +1.00 | −0.06 | +0.00 | +0.53 |
| 100 | Darius | +0.19 | +1.00 | −1.00 | +1.00 | −0.16 | +0.00 | +0.33 |
| 101 | Olaf | +0.15 | +0.00 | −0.36 | +1.00 | −0.21 | +0.75 | +0.02 |
| 102 | Ornn | +0.11 | −0.10 | −0.11 | +0.91 | −0.07 | −0.11 | −0.04 |
| 103 | Riven | +0.10 | +1.00 | −1.00 | +1.00 | −0.18 | −1.00 | +0.54 |
| 104 | Hecarim | +0.09 | +0.00 | +0.00 | +0.00 | −0.15 | +1.00 | +0.21 |
| 105 | Yone | +0.04 | +0.07 | +0.07 | +0.07 | −0.13 | +0.07 | +0.16 |
| 106 | Gnar | −0.05 | −0.12 | −0.19 | +0.64 | −0.16 | −0.96 | +0.42 |
| 107 | Mel | −0.05 | −1.00 | +0.00 | +1.00 | −0.06 | – | +0.20 |
| 108 | Galio | −0.12 | +0.00 | −0.50 | +0.00 | −0.05 | +0.00 | +0.30 |
| 109 | Nunu & Willump | −0.14 | −1.00 | −0.02 | +1.00 | +0.06 | −1.00 | +0.22 |
| 110 | Lillia | −0.17 | −0.48 | −0.54 | +0.00 | +0.00 | +0.68 | +0.38 |
| 111 | Shen | −0.18 | −1.00 | −1.00 | +1.00 | +0.03 | +1.00 | +0.23 |
| 112 | Irelia | −0.19 | −1.00 | −0.21 | +0.44 | +0.11 | −0.12 | +0.40 |
| 113 | Kai'Sa | −0.20 | −0.41 | −1.00 | +1.00 | −0.17 | – | −0.04 |
| 114 | Corki | −0.21 | −1.00 | +1.00 | −1.00 | +0.08 | – | +0.07 |
| 115 | Talon | −0.21 | +0.00 | +0.00 | −0.50 | −0.08 | −1.00 | +0.10 |
| 116 | Draven | −0.22 | −0.39 | −0.43 | +0.00 | +0.05 | – | −0.02 |
| 117 | Briar | −0.24 | +0.03 | −0.96 | +0.08 | −0.30 | +0.04 | +0.38 |
| 118 | Smolder | −0.25 | −1.00 | +0.00 | +0.00 | +0.03 | – | +0.48 |
| 119 | Cassiopeia | −0.32 | −1.00 | −1.00 | +1.00 | +0.09 | – | −0.09 |
| 120 | Heimerdinger | −0.33 | −1.00 | −1.00 | +1.00 | +0.02 | – | +0.05 |
| 121 | Ekko | −0.33 | +1.00 | −1.00 | −1.00 | −0.13 | −1.00 | −0.17 |
| 122 | Neeko | −0.33 | −1.00 | −1.00 | +1.00 | −0.01 | – | +0.01 |
| 123 | Twisted Fate | −0.35 | −1.00 | −1.00 | +1.00 | −0.09 | – | −0.09 |
| 124 | Karthus | −0.35 | +0.00 | −1.00 | +0.00 | −0.04 | −1.00 | +0.04 |
| 125 | Shaco | −0.37 | +0.00 | −1.00 | +0.00 | −0.12 | −1.00 | +0.00 |
| 126 | Elise | −0.37 | −1.00 | −1.00 | +0.88 | −0.04 | – | −0.09 |
| 127 | Janna | −0.38 | −0.28 | −1.00 | −0.14 | +0.04 | – | +0.07 |
| 128 | Gangplank | −0.39 | −1.00 | −1.00 | +1.00 | +0.01 | −1.00 | +0.20 |
| 129 | Cho'Gath | −0.39 | −0.71 | −0.75 | +0.25 | −0.00 | −0.67 | −0.21 |
| 130 | Naafiri | −0.47 | −1.00 | −1.00 | +0.00 | +0.05 | +0.00 | +0.42 |
| 131 | Zoe | −0.49 | −1.00 | +0.00 | −1.00 | +0.02 | – | +0.09 |
| 132 | Karma | −0.50 | −0.71 | −0.78 | −0.31 | −0.11 | – | +0.08 |
| 133 | Singed | −0.51 | −1.00 | −1.00 | +0.00 | −0.09 | +0.00 | +0.01 |
| 134 | Malzahar | −0.56 | −1.00 | −1.00 | +0.00 | −0.00 | – | −0.05 |
| 135 | Akshan | −0.56 | −1.00 | −1.00 | +0.00 | −0.06 | – | +0.10 |
| 136 | Nidalee | −0.63 | −1.00 | −1.00 | −0.18 | −0.10 | – | −0.27 |
| 137 | Akali | −0.68 | −1.00 | −0.63 | −1.00 | −0.03 | −0.72 | +0.14 |
| 138 | Brand | −0.71 | −1.00 | −1.00 | −0.65 | −0.03 | – | −0.14 |
| 139 | Jinx | −0.73 | −1.00 | −1.00 | −0.79 | +0.01 | – | −0.05 |
| 140 | Hwei | −0.74 | −1.00 | −1.00 | −0.73 | −0.10 | – | −0.12 |
| 141 | Taliyah | −0.75 | −1.00 | −1.00 | −1.00 | +0.12 | – | +0.16 |
| 142 | Xerath | −0.76 | −1.00 | −1.00 | −1.00 | +0.02 | – | +0.23 |
| 143 | Veigar | −0.77 | −1.00 | −1.00 | −1.00 | +0.04 | – | +0.01 |
| 144 | LeBlanc | −0.77 | −1.00 | −1.00 | −1.00 | −0.00 | – | +0.08 |
| 145 | Ezreal | −0.78 | −0.99 | −0.99 | −1.00 | −0.03 | – | +0.04 |
| 146 | Ahri | −0.78 | −1.00 | −1.00 | −1.00 | −0.10 | – | +0.23 |
| 147 | Lissandra | −0.78 | −1.00 | −1.00 | −1.00 | −0.12 | – | +0.28 |
| 148 | Ryze | −0.78 | −1.00 | −1.00 | −1.00 | +0.00 | – | −0.07 |
| 149 | Soraka | −0.78 | −1.00 | −1.00 | −1.00 | +0.04 | – | −0.22 |
| 150 | Syndra | −0.78 | −1.00 | −1.00 | −1.00 | −0.06 | – | +0.04 |
| 151 | Milio | −0.79 | −1.00 | −1.00 | −1.00 | −0.03 | – | −0.06 |
| 152 | Bard | −0.79 | −1.00 | −1.00 | −1.00 | −0.06 | – | +0.01 |
| 153 | Zyra | −0.79 | −1.00 | −1.00 | −1.00 | −0.05 | – | −0.02 |
| 154 | Lux | −0.79 | −1.00 | −1.00 | −1.00 | −0.03 | – | −0.11 |
| 155 | Evelynn | −0.79 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | +0.07 |
| 156 | Renata Glasc | −0.79 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.19 |
| 157 | Nami | −0.79 | −1.00 | −1.00 | −0.99 | −0.04 | – | −0.13 |
| 158 | Sivir | −0.79 | −1.00 | −1.00 | −1.00 | −0.22 | – | +0.41 |
| 159 | Vex | −0.79 | −1.00 | −1.00 | −1.00 | −0.14 | – | +0.18 |
| 160 | Seraphine | −0.79 | −1.00 | −1.00 | −1.00 | −0.08 | – | −0.01 |
| 161 | Viktor | −0.79 | −1.00 | −1.00 | −1.00 | −0.07 | – | −0.08 |
| 162 | Fiddlesticks | −0.80 | −1.00 | −1.00 | −1.00 | −0.09 | – | −0.20 |
| 163 | Qiyana | −0.80 | −1.00 | −1.00 | −1.00 | −0.10 | −1.00 | +0.20 |
| 164 | Locke | −0.80 | −1.00 | −1.00 | −1.00 | −0.16 | −1.00 | +0.40 |
| 165 | Katarina | −0.81 | −1.00 | −1.00 | −1.00 | −0.10 | −1.00 | +0.15 |
| 166 | Blitzcrank | −0.81 | −1.00 | −1.00 | −1.00 | −0.05 | −1.00 | −0.08 |
| 167 | Illaoi | −0.81 | −1.00 | −1.00 | −0.94 | −0.12 | −1.00 | −0.14 |
| 168 | Morgana | −0.82 | −1.00 | −1.00 | −1.00 | −0.14 | −1.00 | +0.11 |
| 169 | Yuumi | −0.82 | −1.00 | −1.00 | −1.00 | −0.16 | −1.00 | +0.14 |
| 170 | Thresh | −0.83 | −1.00 | −1.00 | −1.00 | −0.24 | −1.00 | +0.10 |
| 171 | Vladimir | −0.83 | −1.00 | −1.00 | −1.00 | −0.23 | −1.00 | +0.02 |
| 172 | Pyke | −0.85 | −1.00 | −1.00 | −1.00 | −0.31 | −1.00 | −0.01 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Twitch's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Twitch's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Twitch` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Teemo (net +0.57)

- **0.57** blind: Blinding Dart's blind makes Twitch's basic attacks miss for 3 s. Blind for 3 s on a 7 s cooldown. (Teemo Q Blinding Dart → Twitch basic attacks)

#### 2. Lulu (net +0.51)

- **0.40** disarm: Whimsy disarms Twitch for 2 s: no basic attacks. Disarm for 2 s on a 18 s cooldown. (Lulu W Whimsy → Twitch basic attacks)
- **0.11** reveal: Help, Pix! reveals Twitch through Ambush's stealth. (Lulu E Help, Pix! → Twitch Q Ambush)

#### 3. Samira (net +0.51)

- **0.36** projectile block: Blade Whirl blocks Twitch's basic attacks, which are projectiles. Blade Whirl lasts 0.75 s on a 22 s cooldown. (Samira W Blade Whirl → Twitch basic attacks)
- **0.29** projectile block: Blade Whirl blocks Twitch's Venom Cask, a projectile. Blade Whirl for 0.75 s; Venom Cask takes 0.93 s to land, enough to react. (Samira W Blade Whirl → Twitch W Venom Cask)

#### 4. Mel (net +0.48)

- **0.34** projectile block: Rebuttal blocks Twitch's basic attacks, which are projectiles. Rebuttal lasts ? on a 24 s cooldown. (Mel W Rebuttal → Twitch basic attacks)
- **0.28** projectile block: Rebuttal blocks Twitch's Venom Cask, a projectile. Rebuttal for ?; Venom Cask takes 0.93 s to land, enough to react. (Mel W Rebuttal → Twitch W Venom Cask)

#### 5. Yasuo (net +0.47)

- **0.47** projectile block: Wind Wall blocks Twitch's basic attacks, which are projectiles. Wind Wall lasts 4 s on a 17 s cooldown. (Yasuo W Wind Wall → Twitch basic attacks)
- **0.32** projectile block: Wind Wall blocks Twitch's Venom Cask, a projectile. Wind Wall for 4 s, long enough to use ahead of Venom Cask. (Yasuo W Wind Wall → Twitch W Venom Cask)
- **0.11** reveal: Last Breath reveals Twitch through Ambush's stealth. (Yasuo R Last Breath → Twitch Q Ambush)
- Watch out: Twitch's basic attacks reach 375 units farther than Yasuo's (550 vs 175 attack range).

#### 6. Braum (net +0.40)

- **0.60** projectile block: Unbreakable blocks Twitch's basic attacks, which are projectiles. Unbreakable lasts 4 s on a 8 s cooldown. (Braum E Unbreakable → Twitch basic attacks)
- **0.45** projectile block: Unbreakable blocks Twitch's Venom Cask, a projectile. Unbreakable for 4 s, long enough to use ahead of Venom Cask. (Braum E Unbreakable → Twitch W Venom Cask)
- Watch out: Twitch's basic attacks reach 425 units farther than Braum's (550 vs 125 attack range).

#### 7. Caitlyn (net +0.40)

- **0.18** range: Caitlyn's basic attacks reach 100 units farther than Twitch's (650 vs 550 attack range). Twitch has no dash or blink to close the gap. (Caitlyn basic attacks → Twitch basic attacks)
- **0.11** reveal: Ace in the Hole reveals Twitch through Ambush's stealth. (Caitlyn R Ace in the Hole → Twitch Q Ambush)
- **0.11** reveal: Yordle Snap Trap reveals Twitch through Ambush's stealth. (Caitlyn W Yordle Snap Trap → Twitch Q Ambush)

#### 8. Tristana (net +0.27)

- **0.27** range: Tristana's basic attacks reach 150 units farther than Twitch's (700 vs 550 attack range). Twitch has no dash or blink to close the gap. (Tristana basic attacks → Twitch basic attacks)

#### 9. Fiddlesticks (net +0.22)

- **0.11** reveal: A Harmless Scarecrow reveals Twitch through Ambush's stealth. (Fiddlesticks I A Harmless Scarecrow → Twitch Q Ambush)
- **0.11** reveal: Bountiful Harvest reveals Twitch through Ambush's stealth. (Fiddlesticks W Bountiful Harvest → Twitch Q Ambush)

#### 10. Hwei (net +0.22)

- **0.11** reveal: Gaze of the Abyss reveals Twitch through Ambush's stealth. (Hwei W Gaze of the Abyss → Twitch Q Ambush)
- **0.11** reveal: Spiraling Despair reveals Twitch through Ambush's stealth. (Hwei R Spiraling Despair → Twitch Q Ambush)

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Teemo | +0.57 | 0.57 | 0.00 | blind (Blinding Dart) |
| 2 | Lulu | +0.51 | 0.51 | 0.00 | disarm (Whimsy) |
| 3 | Samira | +0.51 | 0.51 | 0.00 |  |
| 4 | Mel | +0.48 | 0.48 | 0.00 |  |
| 5 | Yasuo | +0.47 | 0.74 | 0.27 | projectile block (Wind Wall) |
| 6 | Braum | +0.40 | 0.83 | 0.43 | projectile block (Unbreakable), projectile block (Unbreakable) |
| 7 | Caitlyn | +0.40 | 0.40 | 0.00 |  |
| 8 | Tristana | +0.27 | 0.27 | 0.00 |  |
| 9 | Fiddlesticks | +0.22 | 0.22 | 0.00 |  |
| 10 | Hwei | +0.22 | 0.22 | 0.00 |  |
| 11 | Karma | +0.22 | 0.22 | 0.00 |  |
| 12 | Kled | +0.20 | 0.36 | 0.16 |  |
| 13 | Malzahar | +0.17 | 0.17 | 0.00 |  |
| 14 | Shen | +0.14 | 0.43 | 0.29 | attack block (Spirit's Refuge) |
| 15 | Kayle | +0.14 | 0.14 | 0.00 |  |
| 16 | Akshan | +0.11 | 0.11 | 0.00 |  |
| 17 | Elise | +0.11 | 0.11 | 0.00 |  |
| 18 | Kai'Sa | +0.11 | 0.11 | 0.00 |  |
| 19 | LeBlanc | +0.11 | 0.11 | 0.00 |  |
| 20 | Nidalee | +0.11 | 0.11 | 0.00 |  |
| 21 | Renata Glasc | +0.11 | 0.11 | 0.00 |  |
| 22 | Twisted Fate | +0.11 | 0.11 | 0.00 |  |
| 23 | Vex | +0.11 | 0.11 | 0.00 |  |
| 24 | Zyra | +0.11 | 0.11 | 0.00 |  |
| 25 | Annie | +0.08 | 0.08 | 0.00 |  |
| 26 | Milio | +0.06 | 0.06 | 0.00 |  |
| 27 | Nilah | +0.05 | 0.40 | 0.35 | attack dodge (Jubilant Veil) |
| 28 | Aphelios | +0.05 | 0.05 | 0.00 |  |
| 29 | Heimerdinger | +0.05 | 0.05 | 0.00 |  |
| 30 | Thresh | +0.04 | 0.11 | 0.07 |  |
| 31 | Kalista | +0.04 | 0.04 | 0.00 |  |
| 32 | Jax | +0.03 | 0.46 | 0.43 | attack dodge (Counter Strike) |
| 33 | Rammus | 0.00 | 0.43 | 0.43 | attack reflect (Defensive Ball Curl) |
| 34 | Ahri | 0.00 | 0.00 | 0.00 |  |
| 35 | Anivia | 0.00 | 0.00 | 0.00 |  |
| 36 | Ashe | 0.00 | 0.00 | 0.00 |  |
| 37 | Aurelion Sol | 0.00 | 0.00 | 0.00 |  |
| 38 | Aurora | 0.00 | 0.00 | 0.00 |  |
| 39 | Azir | 0.00 | 0.00 | 0.00 |  |
| 40 | Bard | 0.00 | 0.00 | 0.00 |  |
| 41 | Brand | 0.00 | 0.00 | 0.00 |  |
| 42 | Cassiopeia | 0.00 | 0.00 | 0.00 |  |
| 43 | Corki | 0.00 | 0.00 | 0.00 |  |
| 44 | Draven | 0.00 | 0.00 | 0.00 |  |
| 45 | Ezreal | 0.00 | 0.00 | 0.00 |  |
| 46 | Gnar | 0.00 | 0.00 | 0.00 |  |
| 47 | Janna | 0.00 | 0.00 | 0.00 |  |
| 48 | Jayce | 0.00 | 0.00 | 0.00 |  |
| 49 | Jhin | 0.00 | 0.00 | 0.00 |  |
| 50 | Jinx | 0.00 | 0.00 | 0.00 |  |
| 51 | Kennen | 0.00 | 0.00 | 0.00 |  |
| 52 | Kindred | 0.00 | 0.00 | 0.00 |  |
| 53 | Kog'Maw | 0.00 | 0.00 | 0.00 |  |
| 54 | Lissandra | 0.00 | 0.00 | 0.00 |  |
| 55 | Lucian | 0.00 | 0.00 | 0.00 |  |
| 56 | Lux | 0.00 | 0.00 | 0.00 |  |
| 57 | Miss Fortune | 0.00 | 0.00 | 0.00 |  |
| 58 | Nami | 0.00 | 0.00 | 0.00 |  |
| 59 | Neeko | 0.00 | 0.00 | 0.00 |  |
| 60 | Orianna | 0.00 | 0.00 | 0.00 |  |
| 61 | Quinn | 0.00 | 0.00 | 0.00 |  |
| 62 | Ryze | 0.00 | 0.00 | 0.00 |  |
| 63 | Senna | 0.00 | 0.00 | 0.00 |  |
| 64 | Seraphine | 0.00 | 0.00 | 0.00 |  |
| 65 | Sivir | 0.00 | 0.00 | 0.00 |  |
| 66 | Smolder | 0.00 | 0.00 | 0.00 |  |
| 67 | Sona | 0.00 | 0.00 | 0.00 |  |
| 68 | Soraka | 0.00 | 0.00 | 0.00 |  |
| 69 | Swain | 0.00 | 0.00 | 0.00 |  |
| 70 | Syndra | 0.00 | 0.00 | 0.00 |  |
| 71 | Taliyah | 0.00 | 0.00 | 0.00 |  |
| 72 | Varus | 0.00 | 0.00 | 0.00 |  |
| 73 | Vayne | 0.00 | 0.00 | 0.00 |  |
| 74 | Veigar | 0.00 | 0.00 | 0.00 |  |
| 75 | Vel'Koz | 0.00 | 0.00 | 0.00 |  |
| 76 | Viktor | 0.00 | 0.00 | 0.00 |  |
| 77 | Xayah | 0.00 | 0.00 | 0.00 |  |
| 78 | Xerath | 0.00 | 0.00 | 0.00 |  |
| 79 | Yunara | 0.00 | 0.00 | 0.00 |  |
| 80 | Zeri | 0.00 | 0.00 | 0.00 |  |
| 81 | Ziggs | 0.00 | 0.00 | 0.00 |  |
| 82 | Zilean | 0.00 | 0.00 | 0.00 |  |
| 83 | Zoe | 0.00 | 0.00 | 0.00 |  |
| 84 | Morgana | -0.02 | 0.19 | 0.21 |  |
| 85 | Lee Sin | -0.07 | 0.22 | 0.29 |  |
| 86 | Ivern | -0.08 | 0.00 | 0.08 |  |
| 87 | Fizz | -0.09 | 0.11 | 0.20 |  |
| 88 | Sylas | -0.09 | 0.11 | 0.20 |  |
| 89 | Graves | -0.09 | 0.00 | 0.09 |  |
| 90 | Briar | -0.10 | 0.11 | 0.21 |  |
| 91 | Naafiri | -0.10 | 0.11 | 0.21 |  |
| 92 | Urgot | -0.10 | 0.11 | 0.21 |  |
| 93 | Yuumi | -0.13 | 0.00 | 0.13 |  |
| 94 | Malphite | -0.15 | 0.28 | 0.43 |  |
| 95 | Warwick | -0.15 | 0.14 | 0.29 |  |
| 96 | Kayn | -0.16 | 0.11 | 0.27 |  |
| 97 | Rek'Sai | -0.16 | 0.11 | 0.27 |  |
| 98 | Akali | -0.18 | 0.11 | 0.29 |  |
| 99 | Ambessa | -0.18 | 0.11 | 0.29 |  |
| 100 | Vi | -0.18 | 0.11 | 0.29 |  |
| 101 | Rakan | -0.18 | 0.00 | 0.18 |  |
| 102 | Viego | -0.19 | 0.00 | 0.19 |  |
| 103 | Jarvan IV | -0.20 | 0.00 | 0.20 |  |
| 104 | Yone | -0.20 | 0.00 | 0.20 |  |
| 105 | Camille | -0.21 | 0.00 | 0.21 |  |
| 106 | Karthus | -0.21 | 0.00 | 0.21 |  |
| 107 | K'Sante | -0.21 | 0.00 | 0.21 |  |
| 108 | Vladimir | -0.21 | 0.00 | 0.21 |  |
| 109 | Zaahen | -0.22 | 0.05 | 0.27 |  |
| 110 | Lillia | -0.24 | 0.00 | 0.24 |  |
| 111 | Hecarim | -0.27 | 0.00 | 0.27 |  |
| 112 | Wukong | -0.27 | 0.00 | 0.27 |  |
| 113 | Ornn | -0.27 | 0.00 | 0.27 |  |
| 114 | Pantheon | -0.27 | 0.00 | 0.27 |  |
| 115 | Rell | -0.27 | 0.00 | 0.27 |  |
| 116 | Aatrox | -0.29 | 0.11 | 0.40 |  |
| 117 | Zac | -0.29 | 0.11 | 0.40 |  |
| 118 | Bel'Veth | -0.29 | 0.00 | 0.29 |  |
| 119 | Ekko | -0.29 | 0.00 | 0.29 |  |
| 120 | Evelynn | -0.29 | 0.00 | 0.29 |  |
| 121 | Galio | -0.29 | 0.00 | 0.29 |  |
| 122 | Pyke | -0.29 | 0.00 | 0.29 |  |
| 123 | Qiyana | -0.29 | 0.00 | 0.29 |  |
| 124 | Riven | -0.29 | 0.00 | 0.29 |  |
| 125 | Shaco | -0.29 | 0.00 | 0.29 |  |
| 126 | Talon | -0.29 | 0.00 | 0.29 |  |
| 127 | Volibear | -0.29 | 0.00 | 0.29 |  |
| 128 | Zed | -0.29 | 0.00 | 0.29 |  |
| 129 | Illaoi | -0.32 | 0.11 | 0.43 |  |
| 130 | Sett | -0.32 | 0.11 | 0.43 |  |
| 131 | Udyr | -0.32 | 0.11 | 0.43 |  |
| 132 | Fiora | -0.33 | 0.10 | 0.43 |  |
| 133 | Master Yi | -0.33 | 0.07 | 0.40 |  |
| 134 | Irelia | -0.38 | 0.00 | 0.38 |  |
| 135 | Alistar | -0.39 | 0.04 | 0.43 |  |
| 136 | Nautilus | -0.40 | 0.00 | 0.40 |  |
| 137 | Tahm Kench | -0.40 | 0.00 | 0.40 |  |
| 138 | Tryndamere | -0.40 | 0.00 | 0.40 |  |
| 139 | Xin Zhao | -0.40 | 0.00 | 0.40 |  |
| 140 | Nasus | -0.43 | 0.43 | 0.86 | attack speed slow (Wither) |
| 141 | Amumu | -0.43 | 0.00 | 0.43 |  |
| 142 | Diana | -0.43 | 0.00 | 0.43 |  |
| 143 | Gragas | -0.43 | 0.00 | 0.43 |  |
| 144 | Gwen | -0.43 | 0.00 | 0.43 |  |
| 145 | Kassadin | -0.43 | 0.00 | 0.43 |  |
| 146 | Katarina | -0.43 | 0.00 | 0.43 |  |
| 147 | Kha'Zix | -0.43 | 0.00 | 0.43 |  |
| 148 | Leona | -0.43 | 0.00 | 0.43 |  |
| 149 | Locke | -0.43 | 0.00 | 0.43 |  |
| 150 | Maokai | -0.43 | 0.00 | 0.43 |  |
| 151 | Nocturne | -0.43 | 0.00 | 0.43 |  |
| 152 | Poppy | -0.43 | 0.00 | 0.43 |  |
| 153 | Renekton | -0.43 | 0.00 | 0.43 |  |
| 154 | Sejuani | -0.43 | 0.00 | 0.43 |  |
| 155 | Shyvana | -0.43 | 0.00 | 0.43 |  |
| 156 | Rengar | -0.56 | 0.30 | 0.86 |  |
| 157 | Garen | -0.58 | 0.23 | 0.81 |  |
| 158 | Skarner | -0.61 | 0.25 | 0.86 |  |
| 159 | Mordekaiser | -0.65 | 0.16 | 0.81 |  |
| 160 | Nunu & Willump | -0.73 | 0.13 | 0.86 |  |
| 161 | Sion | -0.75 | 0.06 | 0.81 |  |
| 162 | Gangplank | -0.79 | 0.07 | 0.86 |  |
| 163 | Olaf | -0.81 | 0.05 | 0.86 |  |
| 164 | Darius | -0.81 | 0.00 | 0.81 |  |
| 165 | Trundle | -0.81 | 0.00 | 0.81 |  |
| 166 | Yorick | -0.81 | 0.00 | 0.81 |  |
| 167 | Blitzcrank | -0.86 | 0.00 | 0.86 |  |
| 168 | Cho'Gath | -0.86 | 0.00 | 0.86 |  |
| 169 | Dr. Mundo | -0.86 | 0.00 | 0.86 |  |
| 170 | Rumble | -0.86 | 0.00 | 0.86 |  |
| 171 | Singed | -0.86 | 0.00 | 0.86 |  |
| 172 | Taric | -0.86 | 0.00 | 0.86 |  |

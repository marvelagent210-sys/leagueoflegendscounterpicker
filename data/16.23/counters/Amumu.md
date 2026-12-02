# Counters to Amumu (patch 26.23)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Amumu: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Amumu wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Amumu --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Fiora | +0.89 | +1.00 | +1.00 | +1.00 | +0.40 | – | +0.89 |
| 2 | Vayne | +0.87 | +1.00 | +1.00 | +1.00 | +0.27 | +1.00 | +0.58 |
| 3 | Olaf | +0.85 | +1.00 | +1.00 | +1.00 | +0.11 | +1.00 | +0.70 |
| 4 | Nilah | +0.85 | +1.00 | +1.00 | +1.00 | +0.37 | +1.00 | −0.19 |
| 5 | Udyr | +0.85 | +1.00 | +1.00 | +1.00 | +0.14 | +1.00 | +0.49 |
| 6 | Gwen | +0.84 | +1.00 | +1.00 | +1.00 | +0.34 | – | +0.14 |
| 7 | Kayle | +0.84 | +1.00 | +1.00 | +1.00 | +0.22 | +1.00 | +0.05 |
| 8 | Morgana | +0.83 | +1.00 | +1.00 | +1.00 | +0.13 | +1.00 | +0.30 |
| 9 | K'Sante | +0.83 | +1.00 | +1.00 | +1.00 | +0.26 | – | +0.21 |
| 10 | Rakan | +0.83 | +1.00 | +1.00 | +1.00 | +0.11 | +1.00 | +0.21 |
| 11 | Trundle | +0.82 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.49 |
| 12 | Ambessa | +0.82 | +1.00 | +1.00 | +1.00 | +0.23 | – | +0.03 |
| 13 | Poppy | +0.81 | +1.00 | +1.00 | +1.00 | +0.14 | – | +0.26 |
| 14 | Jarvan IV | +0.81 | +1.00 | +1.00 | +1.00 | +0.11 | – | +0.32 |
| 15 | Nasus | +0.81 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | +0.23 |
| 16 | Annie | +0.81 | +1.00 | +1.00 | +1.00 | +0.02 | +1.00 | +0.08 |
| 17 | Yorick | +0.81 | +1.00 | +1.00 | +1.00 | +0.02 | – | +0.46 |
| 18 | Malphite | +0.81 | +1.00 | +1.00 | +1.00 | +0.18 | – | −0.03 |
| 19 | Rell | +0.80 | +1.00 | +1.00 | +1.00 | +0.12 | +1.00 | −0.26 |
| 20 | Ashe | +0.80 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | −0.04 |
| 21 | Kog'Maw | +0.80 | +1.00 | +1.00 | +1.00 | +0.07 | +1.00 | −0.13 |
| 22 | Aphelios | +0.80 | +1.00 | +1.00 | +1.00 | +0.11 | +1.00 | −0.25 |
| 23 | Jhin | +0.80 | +1.00 | +1.00 | +1.00 | +0.13 | +1.00 | −0.33 |
| 24 | Aurora | +0.80 | +1.00 | +1.00 | +1.00 | +0.05 | +1.00 | −0.10 |
| 25 | Kled | +0.80 | +1.00 | +1.00 | +1.00 | +0.19 | – | −0.11 |
| 26 | Tristana | +0.80 | +1.00 | +1.00 | +1.00 | +0.09 | +1.00 | −0.21 |
| 27 | Quinn | +0.80 | +1.00 | +1.00 | +1.00 | +0.15 | +1.00 | −0.40 |
| 28 | Gnar | +0.80 | +1.00 | +1.00 | +1.00 | +0.13 | +1.00 | −0.36 |
| 29 | Draven | +0.80 | +1.00 | +1.00 | +1.00 | +0.08 | +1.00 | −0.26 |
| 30 | Camille | +0.80 | +1.00 | +1.00 | +1.00 | −0.00 | – | +0.35 |
| 31 | Corki | +0.80 | +1.00 | +1.00 | +1.00 | +0.12 | +1.00 | −0.41 |
| 32 | Sivir | +0.80 | +1.00 | +1.00 | +1.00 | +0.03 | +1.00 | −0.17 |
| 33 | Illaoi | +0.80 | +1.00 | +1.00 | +1.00 | +0.03 | +1.00 | −0.18 |
| 34 | Orianna | +0.80 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | −0.23 |
| 35 | Warwick | +0.79 | +1.00 | +1.00 | +1.00 | +0.17 | – | −0.21 |
| 36 | Jax | +0.79 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | −0.07 |
| 37 | Nocturne | +0.79 | +1.00 | +1.00 | +1.00 | +0.03 | – | +0.20 |
| 38 | Yunara | +0.79 | +1.00 | +1.00 | +1.00 | +0.08 | +1.00 | −0.37 |
| 39 | Ornn | +0.79 | +1.00 | +1.00 | +1.00 | +0.10 | – | −0.03 |
| 40 | Yone | +0.79 | +1.00 | +1.00 | +1.00 | +0.14 | – | −0.14 |
| 41 | Maokai | +0.79 | +1.00 | +1.00 | +1.00 | +0.11 | – | −0.07 |
| 42 | Zeri | +0.79 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | +0.09 |
| 43 | Yasuo | +0.79 | +1.00 | +1.00 | +1.00 | +0.08 | – | −0.01 |
| 44 | Neeko | +0.79 | +1.00 | +1.00 | +0.95 | +0.07 | +1.00 | −0.21 |
| 45 | Kalista | +0.79 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | −0.33 |
| 46 | Karma | +0.79 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | −0.14 |
| 47 | Kennen | +0.79 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | −0.04 |
| 48 | Zaahen | +0.79 | +1.00 | +1.00 | +1.00 | +0.12 | – | −0.17 |
| 49 | Lillia | +0.79 | +0.96 | +0.96 | +1.00 | +0.02 | +1.00 | +0.09 |
| 50 | Garen | +0.79 | +1.00 | +1.00 | +1.00 | +0.09 | – | −0.11 |
| 51 | Riven | +0.79 | +1.00 | +1.00 | +1.00 | +0.14 | – | −0.26 |
| 52 | Lucian | +0.79 | +1.00 | +1.00 | +1.00 | +0.07 | +1.00 | −0.48 |
| 53 | Samira | +0.79 | +1.00 | +0.95 | +1.00 | +0.07 | +1.00 | −0.23 |
| 54 | Shyvana | +0.79 | +1.00 | +1.00 | +1.00 | +0.00 | +1.00 | −0.29 |
| 55 | Volibear | +0.79 | +1.00 | +1.00 | +1.00 | +0.05 | – | −0.03 |
| 56 | Tahm Kench | +0.78 | +1.00 | +1.00 | +1.00 | +0.10 | – | −0.18 |
| 57 | Mordekaiser | +0.78 | +1.00 | +1.00 | +1.00 | +0.06 | – | −0.13 |
| 58 | Diana | +0.78 | +1.00 | +1.00 | +1.00 | +0.10 | – | −0.26 |
| 59 | Ezreal | +0.78 | +0.97 | +1.00 | +0.99 | +0.07 | +1.00 | −0.45 |
| 60 | Dr. Mundo | +0.78 | +1.00 | +1.00 | +1.00 | −0.03 | – | +0.09 |
| 61 | Ivern | +0.78 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | −0.38 |
| 62 | Shen | +0.78 | +1.00 | +1.00 | +1.00 | +0.06 | – | −0.17 |
| 63 | Aatrox | +0.78 | +1.00 | +1.00 | +1.00 | +0.19 | – | −0.57 |
| 64 | Lux | +0.78 | +0.97 | +0.95 | +1.00 | +0.10 | +0.94 | −0.28 |
| 65 | Lee Sin | +0.78 | +1.00 | +1.00 | +1.00 | +0.01 | – | −0.04 |
| 66 | Viego | +0.78 | +1.00 | +1.00 | +1.00 | +0.07 | – | −0.23 |
| 67 | Cho'Gath | +0.78 | +1.00 | +1.00 | +1.00 | −0.02 | – | +0.03 |
| 68 | Brand | +0.78 | +0.98 | +0.98 | +1.00 | −0.00 | +0.98 | −0.20 |
| 69 | Gragas | +0.78 | +1.00 | +1.00 | +1.00 | +0.03 | – | −0.13 |
| 70 | Sett | +0.77 | +1.00 | +1.00 | +1.00 | +0.03 | – | −0.19 |
| 71 | Taric | +0.77 | +1.00 | +1.00 | +1.00 | +0.00 | – | −0.10 |
| 72 | Darius | +0.77 | +1.00 | +1.00 | +1.00 | +0.08 | – | −0.33 |
| 73 | Pantheon | +0.77 | +1.00 | +1.00 | +1.00 | −0.01 | – | −0.10 |
| 74 | Wukong | +0.77 | +1.00 | +1.00 | +1.00 | +0.07 | – | −0.34 |
| 75 | Braum | +0.77 | +1.00 | +1.00 | +1.00 | −0.02 | – | −0.10 |
| 76 | Renekton | +0.77 | +1.00 | +1.00 | +1.00 | +0.01 | – | −0.19 |
| 77 | Xin Zhao | +0.77 | +1.00 | +1.00 | +1.00 | −0.03 | – | −0.11 |
| 78 | Mel | +0.76 | +0.91 | +0.96 | +0.91 | +0.13 | +0.93 | +0.04 |
| 79 | Rammus | +0.76 | +1.00 | +1.00 | +1.00 | −0.07 | – | −0.08 |
| 80 | Vi | +0.76 | +1.00 | +1.00 | +1.00 | −0.07 | – | −0.11 |
| 81 | Tryndamere | +0.76 | +1.00 | +1.00 | +1.00 | −0.08 | – | −0.11 |
| 82 | Zac | +0.76 | +1.00 | +1.00 | +1.00 | −0.06 | – | −0.19 |
| 83 | Bel'Veth | +0.76 | +1.00 | +1.00 | +1.00 | +0.04 | – | −0.52 |
| 84 | Gangplank | +0.74 | +0.61 | +1.00 | +1.00 | +0.20 | – | +0.56 |
| 85 | Lulu | +0.65 | +1.00 | +1.00 | +1.00 | +0.08 | −0.55 | −0.14 |
| 86 | Bard | +0.64 | +0.90 | +0.72 | +0.81 | +0.04 | +0.83 | −0.29 |
| 87 | Zilean | +0.63 | +0.48 | +1.00 | +1.00 | +0.09 | +0.73 | −0.47 |
| 88 | Teemo | +0.63 | +1.00 | +0.27 | +1.00 | +0.12 | +1.00 | −0.14 |
| 89 | Jayce | +0.57 | +1.00 | +1.00 | +0.00 | +0.12 | – | −0.13 |
| 90 | Alistar | +0.54 | +1.00 | +0.10 | +1.00 | +0.08 | – | +0.02 |
| 91 | Twisted Fate | +0.53 | −0.04 | +1.00 | +1.00 | +0.06 | +1.00 | −0.27 |
| 92 | Hwei | +0.53 | +0.15 | +0.76 | +0.97 | +0.04 | +1.00 | +0.06 |
| 93 | Irelia | +0.52 | +0.54 | +0.55 | +1.00 | +0.02 | – | −0.24 |
| 94 | Rek'Sai | +0.48 | +1.00 | −0.06 | +1.00 | +0.04 | – | −0.18 |
| 95 | Urgot | +0.47 | +0.70 | +0.70 | +1.00 | +0.16 | −1.00 | −0.20 |
| 96 | Sion | +0.45 | +0.73 | +0.83 | +0.00 | +0.05 | – | +0.19 |
| 97 | Janna | +0.44 | +0.24 | +0.35 | +0.97 | +0.05 | +1.00 | −0.19 |
| 98 | Xayah | +0.43 | +1.00 | −0.24 | +1.00 | +0.19 | +0.04 | +0.16 |
| 99 | Akshan | +0.39 | +1.00 | +1.00 | −1.00 | −0.00 | +1.00 | −0.22 |
| 100 | Master Yi | +0.39 | +0.00 | +1.00 | +0.00 | +0.07 | +1.00 | +0.51 |
| 101 | Smolder | +0.36 | +1.00 | −0.31 | +1.00 | +0.03 | +0.04 | −0.40 |
| 102 | Jinx | +0.34 | +0.50 | +0.51 | +0.90 | +0.01 | −0.81 | −0.16 |
| 103 | Rumble | +0.34 | +0.96 | −0.58 | +1.00 | +0.02 | – | +0.16 |
| 104 | Milio | +0.31 | +0.30 | +0.16 | +0.92 | +0.06 | +0.02 | −0.01 |
| 105 | Kayn | +0.30 | −0.72 | +1.00 | +1.00 | +0.01 | – | −0.09 |
| 106 | Leona | +0.20 | −0.57 | +0.50 | +1.00 | +0.02 | – | −0.11 |
| 107 | Singed | +0.10 | +0.10 | +0.11 | +0.17 | +0.01 | – | −0.02 |
| 108 | Fizz | +0.06 | +1.00 | +0.00 | −0.96 | +0.00 | – | −0.11 |
| 109 | Elise | +0.04 | −0.38 | +0.07 | +1.00 | +0.10 | −0.98 | −0.05 |
| 110 | Graves | +0.02 | +0.00 | +1.00 | −0.95 | +0.20 | −0.33 | −0.73 |
| 111 | Vel'Koz | −0.02 | +0.55 | −0.95 | +0.71 | +0.11 | −0.65 | −0.20 |
| 112 | Anivia | −0.02 | +0.06 | +0.05 | −0.08 | −0.09 | −0.06 | −0.23 |
| 113 | Kai'Sa | −0.09 | −1.00 | −0.02 | +1.00 | −0.09 | −0.02 | −0.47 |
| 114 | Kindred | −0.10 | −0.94 | −0.61 | +1.00 | +0.04 | +1.00 | −0.27 |
| 115 | Syndra | −0.10 | +0.10 | +0.09 | −0.35 | +0.02 | −0.64 | −0.25 |
| 116 | Nami | −0.13 | +0.06 | −0.70 | +0.16 | +0.00 | +0.12 | −0.32 |
| 117 | Ryze | −0.15 | −0.95 | −0.33 | +0.52 | +0.07 | +0.69 | −0.30 |
| 118 | Swain | −0.17 | −0.87 | −0.14 | +0.82 | +0.01 | −0.87 | +0.07 |
| 119 | Heimerdinger | −0.18 | −0.75 | −0.74 | +0.94 | +0.17 | −0.19 | +0.04 |
| 120 | Azir | −0.20 | −0.70 | +1.00 | −1.00 | −0.04 | −0.77 | +0.17 |
| 121 | Seraphine | −0.20 | −0.09 | −0.05 | −1.00 | −0.02 | +0.46 | −0.27 |
| 122 | Galio | −0.21 | −1.00 | +1.00 | −1.00 | +0.04 | – | +0.00 |
| 123 | Varus | −0.22 | −0.09 | +0.33 | −1.00 | −0.03 | −0.70 | −0.20 |
| 124 | Veigar | −0.26 | −0.02 | −0.02 | −0.82 | +0.05 | −0.71 | −0.35 |
| 125 | Lissandra | −0.27 | −0.04 | −0.05 | −0.91 | +0.11 | −0.88 | +0.17 |
| 126 | Twitch | −0.29 | −0.02 | −0.02 | −1.00 | +0.04 | −0.79 | −0.19 |
| 127 | Caitlyn | −0.33 | −0.12 | −0.09 | −0.76 | −0.02 | −0.96 | −0.54 |
| 128 | Vex | −0.34 | −0.26 | −0.91 | +0.00 | −0.01 | −0.47 | +0.07 |
| 129 | Cassiopeia | −0.34 | −0.94 | −0.92 | +1.00 | +0.07 | −0.91 | +0.09 |
| 130 | Sejuani | −0.34 | −1.00 | −1.00 | +1.00 | −0.07 | – | +0.02 |
| 131 | Skarner | −0.36 | −1.00 | −1.00 | +1.00 | −0.05 | – | −0.35 |
| 132 | Briar | −0.37 | −1.00 | −1.00 | +1.00 | −0.21 | – | −0.04 |
| 133 | Rengar | −0.43 | −0.55 | −0.55 | −0.90 | +0.50 | – | −0.08 |
| 134 | Ziggs | −0.52 | −0.04 | −1.00 | −1.00 | +0.14 | −0.66 | −0.37 |
| 135 | Karthus | −0.55 | −0.97 | +0.00 | −1.00 | +0.00 | −1.00 | −0.14 |
| 136 | Fiddlesticks | −0.60 | −1.00 | −1.00 | −1.00 | +0.06 | +1.00 | −0.24 |
| 137 | Zoe | −0.63 | −0.59 | −0.86 | −1.00 | +0.03 | −0.59 | −0.23 |
| 138 | Zyra | −0.64 | −0.76 | −0.76 | −0.85 | +0.01 | −0.92 | −0.10 |
| 139 | Senna | −0.64 | −0.71 | −0.66 | −1.00 | +0.09 | −0.97 | −0.39 |
| 140 | Renata Glasc | −0.66 | −0.72 | −0.65 | −1.00 | +0.01 | −0.92 | −0.60 |
| 141 | Ahri | −0.70 | −1.00 | −1.00 | −0.81 | +0.12 | −0.52 | −0.02 |
| 142 | Sona | −0.70 | −0.77 | −0.85 | −1.00 | +0.04 | −0.99 | −0.10 |
| 143 | Sylas | −0.70 | −1.00 | −1.00 | −1.00 | +0.43 | – | +0.04 |
| 144 | Soraka | −0.72 | −0.88 | −0.96 | −0.82 | +0.02 | −0.87 | −0.23 |
| 145 | Evelynn | −0.75 | −1.00 | −1.00 | −1.00 | +0.14 | – | +0.05 |
| 146 | Kassadin | −0.75 | −1.00 | −1.00 | −1.00 | +0.10 | – | +0.14 |
| 147 | Kha'Zix | −0.77 | −1.00 | −1.00 | −1.00 | −0.02 | – | +0.24 |
| 148 | Ekko | −0.77 | −0.95 | −1.00 | −0.95 | −0.02 | – | −0.20 |
| 149 | Viktor | −0.77 | −1.00 | −0.84 | −1.00 | +0.00 | −0.97 | −0.22 |
| 150 | Nautilus | −0.77 | −1.00 | −1.00 | −1.00 | +0.07 | – | −0.13 |
| 151 | Zed | −0.78 | −1.00 | −1.00 | −1.00 | −0.04 | – | +0.12 |
| 152 | Nunu & Willump | −0.78 | −1.00 | −1.00 | −1.00 | +0.10 | – | −0.34 |
| 153 | Malzahar | −0.78 | −1.00 | −1.00 | −1.00 | +0.07 | −0.90 | −0.10 |
| 154 | Blitzcrank | −0.79 | −1.00 | −1.00 | −1.00 | +0.05 | – | −0.29 |
| 155 | Hecarim | −0.79 | −1.00 | −1.00 | −1.00 | +0.08 | – | −0.38 |
| 156 | Taliyah | −0.79 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | +0.04 |
| 157 | Naafiri | −0.79 | −1.00 | −1.00 | −1.00 | +0.03 | – | −0.31 |
| 158 | Talon | −0.79 | −1.00 | −1.00 | −1.00 | +0.00 | – | −0.29 |
| 159 | Shaco | −0.79 | −1.00 | −1.00 | −1.00 | −0.00 | – | −0.29 |
| 160 | Yuumi | −0.80 | −0.93 | −0.93 | −1.00 | +0.01 | −0.98 | −0.63 |
| 161 | Locke | −0.80 | −1.00 | −1.00 | −1.00 | −0.06 | – | −0.20 |
| 162 | Miss Fortune | −0.80 | −1.00 | −1.00 | −1.00 | +0.08 | −0.97 | −0.34 |
| 163 | Thresh | −0.80 | −1.00 | −1.00 | −1.00 | +0.00 | −1.00 | −0.07 |
| 164 | Akali | −0.80 | −1.00 | −1.00 | −1.00 | −0.03 | – | −0.39 |
| 165 | Qiyana | −0.81 | −1.00 | −1.00 | −1.00 | −0.05 | – | −0.36 |
| 166 | Aurelion Sol | −0.81 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | −0.21 |
| 167 | LeBlanc | −0.81 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | −0.32 |
| 168 | Xerath | −0.81 | −1.00 | −1.00 | −1.00 | +0.00 | −1.00 | −0.21 |
| 169 | Katarina | −0.81 | −1.00 | −1.00 | −1.00 | −0.06 | – | −0.45 |
| 170 | Nidalee | −0.82 | −1.00 | −1.00 | −1.00 | −0.03 | −0.98 | −0.26 |
| 171 | Vladimir | −0.83 | −1.00 | −1.00 | −1.00 | −0.22 | −1.00 | +0.07 |
| 172 | Pyke | −0.83 | −1.00 | −1.00 | −1.00 | −0.16 | – | −0.54 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Amumu's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Amumu's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Amumu` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Sivir (net +1.47)

- **0.80** spell shield: Spell Shield's spell shield blocks Amumu's Curse of the Sad Mummy. Spell shield for 1.5 s, long enough to use ahead of Curse of the Sad Mummy. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Amumu R Curse of the Sad Mummy)
- **0.47** range: Sivir's basic attacks reach 375 units farther than Amumu's (500 vs 125 attack range). Amumu closes the gap with Bandage Toss. (Sivir basic attacks → Amumu basic attacks)
- **0.40** spell shield: Spell Shield's spell shield blocks part of Amumu's Bandage Toss. Spell shield for 1.5 s, long enough to use ahead of Bandage Toss. A spell shield blocks only the first enemy ability that reaches it. Amumu is still able to dash even if Bandage Toss is blocked by spell shield. (Sivir E Spell Shield → Amumu Q Bandage Toss)

#### 2. Morgana (net +1.44)

- **0.85** cc immunity: Black Shield makes Morgana immune to Amumu's Bandage Toss (stun). Immune for 5 s, long enough to use ahead of Bandage Toss. (Morgana E Black Shield → Amumu Q Bandage Toss)
- **0.80** cc immunity: Black Shield makes Morgana immune to Amumu's Curse of the Sad Mummy (knockdown, stun). Immune for 5 s, long enough to use ahead of Curse of the Sad Mummy. (Morgana E Black Shield → Amumu R Curse of the Sad Mummy)
- **0.19** range: Morgana's basic attacks reach 325 units farther than Amumu's (450 vs 125 attack range). Amumu closes the gap with Bandage Toss. (Morgana basic attacks → Amumu basic attacks)

#### 3. Xayah (net +1.42)

- **0.80** untargetable: Featherstorm makes Xayah untargetable, dodging Amumu's Curse of the Sad Mummy. Untargetable for 1.5 s, long enough to use ahead of Curse of the Sad Mummy. (Xayah R Featherstorm → Amumu R Curse of the Sad Mummy)
- **0.47** untargetable: Featherstorm makes Xayah untargetable, dodging Amumu's Bandage Toss. Untargetable for 1.5 s, long enough to use ahead of Bandage Toss. (Xayah R Featherstorm → Amumu Q Bandage Toss)
- **0.38** range: Xayah's basic attacks reach 400 units farther than Amumu's (525 vs 125 attack range). Amumu closes the gap with Bandage Toss. (Xayah basic attacks → Amumu basic attacks)

#### 4. Maokai (net +1.40)

- **1.00** untargetable: Twisted Advance makes Maokai untargetable, dodging Amumu's Bandage Toss. Untargetable for 1.4 s; Bandage Toss takes 0.8 s to land, enough to react. (Maokai W Twisted Advance → Amumu Q Bandage Toss)
- **0.80** untargetable: Twisted Advance makes Maokai untargetable, dodging Amumu's Curse of the Sad Mummy. Untargetable for 1.4 s; Curse of the Sad Mummy takes 0.25 s to land, enough to react. (Maokai W Twisted Advance → Amumu R Curse of the Sad Mummy)

#### 5. Udyr (net +1.40)

- **1.00** cc immunity: Blazing Stampede makes Udyr immune to Amumu's Bandage Toss (stun). Immune for 1.5 s, long enough to use ahead of Bandage Toss. (Udyr E Blazing Stampede → Amumu Q Bandage Toss)
- **0.80** cc immunity: Blazing Stampede makes Udyr immune to Amumu's Curse of the Sad Mummy (knockdown, stun). Immune for 1.5 s, long enough to use ahead of Curse of the Sad Mummy. (Udyr E Blazing Stampede → Amumu R Curse of the Sad Mummy)

#### 6. Lissandra (net +1.33)

- **0.80** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Amumu's Curse of the Sad Mummy. Untargetable for 2.5 s, long enough to use ahead of Curse of the Sad Mummy. (Lissandra R Frozen Tomb → Amumu R Curse of the Sad Mummy)
- **0.49** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Amumu's Bandage Toss. Untargetable for 2.5 s, long enough to use ahead of Bandage Toss. (Lissandra R Frozen Tomb → Amumu Q Bandage Toss)
- **0.25** dash stop: Frozen Tomb's knockdown can stop Amumu's Bandage Toss mid-dash. Must land during the dash. Fails if the dashing unit is crowd control immune, displacement immune, untargetable or spell shielded. (Lissandra R Frozen Tomb → Amumu Q Bandage Toss)

#### 7. Vladimir (net +1.31)

- **0.85** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Amumu's Bandage Toss. Untargetable for 2 s, long enough to use ahead of Bandage Toss. (Vladimir W Sanguine Pool → Amumu Q Bandage Toss)
- **0.80** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Amumu's Curse of the Sad Mummy. Untargetable for 2 s, long enough to use ahead of Curse of the Sad Mummy. (Vladimir W Sanguine Pool → Amumu R Curse of the Sad Mummy)
- **0.18** range: Vladimir's basic attacks reach 325 units farther than Amumu's (450 vs 125 attack range). Amumu closes the gap with Bandage Toss. (Vladimir basic attacks → Amumu basic attacks)
- Watch out: Bandage Toss's stun interrupts Vladimir's Tides of Blood (charge-up).

#### 8. Bard (net +1.25)

- **0.80** untargetable: Tempered Fate makes Bard untargetable, dodging Amumu's Curse of the Sad Mummy. Untargetable for 2.5 s, long enough to use ahead of Curse of the Sad Mummy. (Bard R Tempered Fate → Amumu R Curse of the Sad Mummy)
- **0.49** untargetable: Tempered Fate makes Bard untargetable, dodging Amumu's Bandage Toss. Untargetable for 2.5 s, long enough to use ahead of Bandage Toss. (Bard R Tempered Fate → Amumu Q Bandage Toss)
- **0.36** range: Bard's basic attacks reach 375 units farther than Amumu's (500 vs 125 attack range). Amumu closes the gap with Bandage Toss. (Bard basic attacks → Amumu basic attacks)
- Watch out: Curse of the Sad Mummy's knockdown can stop Bard's Magical Journey mid-dash.

#### 9. Fiora (net +1.24)

- **0.95** parry: Riposte parries Amumu's Bandage Toss and stuns back. Parry for 0.75 s; Bandage Toss takes 0.8 s to land, enough to react. Negating Bandage Toss's immobilizing effect turns Riposte's slow into a stun (2 s). (Fiora W Riposte → Amumu Q Bandage Toss)
- **0.90** parry: Riposte parries Amumu's Curse of the Sad Mummy and stuns back. Parry for 0.75 s; Curse of the Sad Mummy takes 0.25 s to land, enough to react. Negating Curse of the Sad Mummy's immobilizing effect turns Riposte's slow into a stun (2 s). (Fiora W Riposte → Amumu R Curse of the Sad Mummy)
- **0.06** attack speed slow: Riposte cuts Amumu's attack speed by 25% for 2 s. 2 s on a 16 s cooldown. (Fiora W Riposte → Amumu basic attacks)
- Watch out: Curse of the Sad Mummy's knockdown can stop Fiora's Lunge mid-dash.

#### 10. Milio (net +1.21)

- **0.55** cleanse: Breath of Life cleanses Amumu's Curse of the Sad Mummy (stun) after it lands. 130 s cooldown; usable while crowd controlled. Doesn't remove knockdown. (Milio R Breath of Life → Amumu R Curse of the Sad Mummy)
- **0.38** range: Milio's basic attacks reach 400 units farther than Amumu's (525 vs 125 attack range). Amumu closes the gap with Bandage Toss. (Milio basic attacks → Amumu basic attacks)
- **0.36** cleanse: Breath of Life cleanses Amumu's Bandage Toss (stun) after it lands. 130 s cooldown; usable while crowd controlled. (Milio R Breath of Life → Amumu Q Bandage Toss)

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Sivir | +1.47 | 1.47 | 0.00 |  |
| 2 | Morgana | +1.44 | 1.44 | 0.00 |  |
| 3 | Xayah | +1.42 | 1.42 | 0.00 |  |
| 4 | Maokai | +1.40 | 1.40 | 0.00 |  |
| 5 | Udyr | +1.40 | 1.40 | 0.00 |  |
| 6 | Lissandra | +1.33 | 1.33 | 0.00 |  |
| 7 | Vladimir | +1.31 | 1.43 | 0.12 |  |
| 8 | Bard | +1.25 | 1.40 | 0.15 |  |
| 9 | Fiora | +1.24 | 1.41 | 0.17 |  |
| 10 | Milio | +1.21 | 1.21 | 0.00 |  |
| 11 | Fizz | +1.13 | 1.40 | 0.27 |  |
| 12 | Aurora | +1.12 | 1.34 | 0.22 |  |
| 13 | Nocturne | +1.10 | 1.10 | 0.00 |  |
| 14 | Gangplank | +1.05 | 1.05 | 0.00 |  |
| 15 | Olaf | +1.05 | 1.05 | 0.00 |  |
| 16 | Shaco | +1.05 | 1.05 | 0.00 |  |
| 17 | Zed | +1.04 | 1.04 | 0.00 |  |
| 18 | Gwen | +1.01 | 1.20 | 0.19 |  |
| 19 | Kalista | +0.99 | 1.09 | 0.10 |  |
| 20 | Rengar | +0.97 | 1.12 | 0.15 |  |
| 21 | Mel | +0.97 | 0.97 | 0.00 | projectile block (Rebuttal) |
| 22 | Yuumi | +0.95 | 1.72 | 0.77 |  |
| 23 | Master Yi | +0.90 | 1.20 | 0.30 |  |
| 24 | Kayle | +0.89 | 0.89 | 0.00 |  |
| 25 | Rek'Sai | +0.87 | 1.06 | 0.19 |  |
| 26 | Evelynn | +0.87 | 1.05 | 0.18 |  |
| 27 | Zaahen | +0.87 | 1.05 | 0.18 |  |
| 28 | Kled | +0.86 | 1.13 | 0.27 |  |
| 29 | Sion | +0.86 | 1.06 | 0.20 |  |
| 30 | Samira | +0.84 | 1.03 | 0.19 | projectile block (Blade Whirl) |
| 31 | Braum | +0.82 | 1.00 | 0.18 | projectile block (Unbreakable) |
| 32 | Viktor | +0.80 | 0.80 | 0.00 | dash stop (Gravity Field) |
| 33 | Jinx | +0.79 | 0.79 | 0.00 | dash stop (Flame Chompers!) |
| 34 | Vex | +0.75 | 0.75 | 0.00 | dash stop (Doom 'n Gloom) |
| 35 | Hwei | +0.73 | 0.73 | 0.00 | dash stop (Grim Visage) |
| 36 | Camille | +0.72 | 1.05 | 0.33 |  |
| 37 | Cassiopeia | +0.70 | 0.70 | 0.00 | grounding (Miasma) |
| 38 | Veigar | +0.70 | 0.70 | 0.00 | dash stop (Event Horizon) |
| 39 | Teemo | +0.69 | 0.69 | 0.00 |  |
| 40 | Alistar | +0.66 | 0.84 | 0.18 |  |
| 41 | Yasuo | +0.64 | 0.82 | 0.18 | projectile block (Wind Wall) |
| 42 | Lulu | +0.61 | 0.61 | 0.00 |  |
| 43 | Singed | +0.49 | 0.49 | 0.00 | grounding (Mega Adhesive) |
| 44 | Twitch | +0.43 | 0.43 | 0.00 |  |
| 45 | Malzahar | +0.41 | 1.16 | 0.75 |  |
| 46 | Sona | +0.41 | 0.41 | 0.00 |  |
| 47 | Aphelios | +0.38 | 0.38 | 0.00 |  |
| 48 | Renata Glasc | +0.38 | 0.38 | 0.00 |  |
| 49 | Ahri | +0.37 | 0.72 | 0.35 | dash stop (Charm) |
| 50 | Garen | +0.37 | 0.37 | 0.00 |  |
| 51 | Ashe | +0.36 | 0.36 | 0.00 |  |
| 52 | Draven | +0.36 | 0.36 | 0.00 |  |
| 53 | Xin Zhao | +0.33 | 0.52 | 0.19 |  |
| 54 | Kindred | +0.33 | 0.47 | 0.14 |  |
| 55 | Ezreal | +0.32 | 0.32 | 0.00 |  |
| 56 | Senna | +0.32 | 0.32 | 0.00 |  |
| 57 | Smolder | +0.32 | 0.32 | 0.00 |  |
| 58 | Zilean | +0.32 | 0.32 | 0.00 |  |
| 59 | Zoe | +0.32 | 0.32 | 0.00 |  |
| 60 | Zeri | +0.29 | 0.44 | 0.15 |  |
| 61 | Vayne | +0.29 | 0.43 | 0.14 |  |
| 62 | Kennen | +0.29 | 0.29 | 0.00 |  |
| 63 | Lux | +0.29 | 0.29 | 0.00 |  |
| 64 | Seraphine | +0.29 | 0.29 | 0.00 |  |
| 65 | Kog'Maw | +0.27 | 0.27 | 0.00 |  |
| 66 | Nasus | +0.27 | 0.27 | 0.00 |  |
| 67 | Orianna | +0.27 | 0.27 | 0.00 |  |
| 68 | Soraka | +0.27 | 0.27 | 0.00 |  |
| 69 | Anivia | +0.24 | 0.24 | 0.00 |  |
| 70 | Zyra | +0.24 | 0.24 | 0.00 |  |
| 71 | Malphite | +0.23 | 0.23 | 0.00 |  |
| 72 | Yunara | +0.22 | 0.36 | 0.14 |  |
| 73 | Annie | +0.22 | 0.22 | 0.00 |  |
| 74 | Brand | +0.22 | 0.22 | 0.00 |  |
| 75 | Karma | +0.22 | 0.22 | 0.00 |  |
| 76 | Nami | +0.22 | 0.22 | 0.00 |  |
| 77 | Neeko | +0.22 | 0.22 | 0.00 |  |
| 78 | Syndra | +0.22 | 0.22 | 0.00 |  |
| 79 | Tristana | +0.21 | 0.36 | 0.15 |  |
| 80 | Swain | +0.21 | 0.21 | 0.00 |  |
| 81 | Heimerdinger | +0.20 | 0.20 | 0.00 |  |
| 82 | Nilah | +0.19 | 0.38 | 0.19 |  |
| 83 | Elise | +0.19 | 0.32 | 0.13 |  |
| 84 | Corki | +0.18 | 0.32 | 0.14 |  |
| 85 | Jayce | +0.17 | 0.30 | 0.13 |  |
| 86 | Nidalee | +0.17 | 0.30 | 0.13 |  |
| 87 | Poppy | +0.14 | 0.63 | 0.49 | dash stop (Steadfast Presence) |
| 88 | Gnar | +0.12 | 0.33 | 0.21 |  |
| 89 | Kayn | +0.11 | 1.05 | 0.94 |  |
| 90 | Jax | +0.11 | 0.28 | 0.17 |  |
| 91 | Varus | +0.11 | 0.27 | 0.16 |  |
| 92 | Kai'Sa | +0.09 | 0.38 | 0.29 |  |
| 93 | Yone | +0.09 | 0.30 | 0.21 |  |
| 94 | Azir | +0.08 | 0.27 | 0.19 |  |
| 95 | Ziggs | +0.07 | 0.27 | 0.20 |  |
| 96 | Mordekaiser | +0.06 | 0.06 | 0.00 |  |
| 97 | Sett | +0.05 | 0.05 | 0.00 |  |
| 98 | Shyvana | +0.05 | 0.05 | 0.00 |  |
| 99 | LeBlanc | +0.03 | 0.22 | 0.19 |  |
| 100 | Warwick | +0.02 | 1.16 | 1.14 |  |
| 101 | Blitzcrank | 0.00 | 0.00 | 0.00 |  |
| 102 | Cho'Gath | 0.00 | 0.00 | 0.00 |  |
| 103 | Darius | 0.00 | 0.00 | 0.00 |  |
| 104 | Dr. Mundo | 0.00 | 0.00 | 0.00 |  |
| 105 | Kassadin | 0.00 | 0.00 | 0.00 |  |
| 106 | Rumble | 0.00 | 0.00 | 0.00 |  |
| 107 | Skarner | 0.00 | 0.00 | 0.00 |  |
| 108 | Taric | 0.00 | 0.00 | 0.00 |  |
| 109 | Trundle | 0.00 | 0.00 | 0.00 |  |
| 110 | Yorick | 0.00 | 0.00 | 0.00 |  |
| 111 | Lillia | -0.03 | 0.11 | 0.14 |  |
| 112 | Aurelion Sol | -0.04 | 0.22 | 0.26 |  |
| 113 | Thresh | -0.04 | 0.19 | 0.23 |  |
| 114 | Hecarim | -0.05 | 0.05 | 0.10 |  |
| 115 | Illaoi | -0.05 | 0.05 | 0.10 |  |
| 116 | Quinn | -0.06 | 0.38 | 0.44 |  |
| 117 | Urgot | -0.06 | 0.15 | 0.21 |  |
| 118 | Volibear | -0.07 | 0.05 | 0.12 |  |
| 119 | K'Sante | -0.08 | 0.10 | 0.18 |  |
| 120 | Graves | -0.10 | 0.24 | 0.34 |  |
| 121 | Rammus | -0.12 | 0.27 | 0.39 |  |
| 122 | Irelia | -0.12 | 0.05 | 0.17 |  |
| 123 | Ambessa | -0.15 | 0.00 | 0.15 |  |
| 124 | Jarvan IV | -0.17 | 0.05 | 0.22 |  |
| 125 | Aatrox | -0.17 | 0.00 | 0.17 |  |
| 126 | Ekko | -0.18 | 0.00 | 0.18 |  |
| 127 | Locke | -0.18 | 0.00 | 0.18 |  |
| 128 | Nautilus | -0.18 | 0.00 | 0.18 |  |
| 129 | Renekton | -0.18 | 0.00 | 0.18 |  |
| 130 | Tryndamere | -0.18 | 0.00 | 0.18 |  |
| 131 | Ivern | -0.19 | 0.19 | 0.38 |  |
| 132 | Diana | -0.19 | 0.00 | 0.19 |  |
| 133 | Kha'Zix | -0.19 | 0.00 | 0.19 |  |
| 134 | Rakan | -0.20 | 0.13 | 0.33 |  |
| 135 | Leona | -0.22 | 0.00 | 0.22 |  |
| 136 | Bel'Veth | -0.23 | 0.00 | 0.23 |  |
| 137 | Akshan | -0.24 | 0.34 | 0.58 |  |
| 138 | Miss Fortune | -0.24 | 0.32 | 0.56 |  |
| 139 | Sejuani | -0.24 | 0.00 | 0.24 |  |
| 140 | Caitlyn | -0.25 | 0.36 | 0.61 |  |
| 141 | Vel'Koz | -0.25 | 0.27 | 0.52 |  |
| 142 | Lucian | -0.26 | 0.36 | 0.62 |  |
| 143 | Twisted Fate | -0.27 | 0.43 | 0.70 |  |
| 144 | Jhin | -0.27 | 0.27 | 0.54 |  |
| 145 | Briar | -0.27 | 0.00 | 0.27 |  |
| 146 | Lee Sin | -0.27 | 0.00 | 0.27 |  |
| 147 | Qiyana | -0.27 | 0.00 | 0.27 |  |
| 148 | Zac | -0.28 | 0.50 | 0.78 | dash stop (Stretching Strikes) |
| 149 | Talon | -0.28 | 0.00 | 0.28 |  |
| 150 | Wukong | -0.29 | 0.00 | 0.29 |  |
| 151 | Rell | -0.29 | 0.00 | 0.29 |  |
| 152 | Riven | -0.33 | 0.00 | 0.33 |  |
| 153 | Viego | -0.34 | 0.14 | 0.48 |  |
| 154 | Xerath | -0.35 | 0.27 | 0.62 |  |
| 155 | Sylas | -0.36 | 0.00 | 0.36 |  |
| 156 | Karthus | -0.37 | 0.19 | 0.56 |  |
| 157 | Pyke | -0.41 | 0.00 | 0.41 |  |
| 158 | Akali | -0.43 | 0.00 | 0.43 |  |
| 159 | Janna | -0.44 | 0.36 | 0.80 |  |
| 160 | Gragas | -0.44 | 0.00 | 0.44 |  |
| 161 | Pantheon | -0.45 | 0.60 | 1.05 |  |
| 162 | Ryze | -0.46 | 0.24 | 0.70 |  |
| 163 | Katarina | -0.46 | 0.00 | 0.46 |  |
| 164 | Ornn | -0.55 | 0.05 | 0.60 |  |
| 165 | Fiddlesticks | -0.60 | 0.20 | 0.80 |  |
| 166 | Vi | -0.63 | 0.05 | 0.68 |  |
| 167 | Shen | -0.75 | 0.27 | 1.02 |  |
| 168 | Tahm Kench | -0.75 | 0.00 | 0.75 |  |
| 169 | Nunu & Willump | -0.84 | 0.00 | 0.84 |  |
| 170 | Taliyah | -0.93 | 0.27 | 1.20 |  |
| 171 | Naafiri | -1.10 | 0.00 | 1.10 |  |
| 172 | Galio | -1.16 | 0.00 | 1.16 |  |

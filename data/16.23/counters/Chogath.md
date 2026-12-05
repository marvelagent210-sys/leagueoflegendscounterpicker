# Counters to Cho'Gath (patch 26.23)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Cho'Gath: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Cho'Gath wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Chogath --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Fiora | +0.94 | +1.00 | +1.00 | +1.00 | +0.73 | – | +0.69 |
| 2 | Kayle | +0.86 | +1.00 | +1.00 | +1.00 | +0.20 | +1.00 | +0.58 |
| 3 | Vayne | +0.85 | +1.00 | +1.00 | +1.00 | +0.08 | +1.00 | +0.78 |
| 4 | Sivir | +0.83 | +1.00 | +1.00 | +1.00 | +0.07 | +1.00 | +0.33 |
| 5 | Yorick | +0.83 | +1.00 | +1.00 | +1.00 | −0.01 | – | +0.91 |
| 6 | Nasus | +0.82 | +1.00 | +1.00 | +1.00 | −0.02 | – | +0.88 |
| 7 | Aatrox | +0.82 | +1.00 | +1.00 | +1.00 | +0.08 | – | +0.58 |
| 8 | Trundle | +0.82 | +1.00 | +1.00 | +1.00 | −0.06 | – | +0.96 |
| 9 | Corki | +0.82 | +1.00 | +1.00 | +1.00 | +0.11 | +1.00 | +0.04 |
| 10 | Darius | +0.81 | +0.99 | +1.00 | +1.00 | +0.08 | – | +0.46 |
| 11 | Kled | +0.81 | +1.00 | +1.00 | +1.00 | +0.20 | – | +0.06 |
| 12 | Ivern | +0.81 | +1.00 | +1.00 | +1.00 | +0.03 | +1.00 | +0.19 |
| 13 | Dr. Mundo | +0.81 | +1.00 | +1.00 | +1.00 | +0.02 | – | +0.52 |
| 14 | Neeko | +0.80 | +0.99 | +1.00 | +0.96 | +0.05 | +1.00 | +0.10 |
| 15 | Shyvana | +0.80 | +1.00 | +1.00 | +0.90 | +0.09 | – | +0.59 |
| 16 | Zaahen | +0.80 | +1.00 | +1.00 | +1.00 | +0.06 | – | +0.25 |
| 17 | Quinn | +0.80 | +1.00 | +1.00 | +1.00 | +0.05 | +1.00 | −0.20 |
| 18 | Lulu | +0.80 | +1.00 | +1.00 | +0.89 | +0.07 | +1.00 | +0.20 |
| 19 | Ashe | +0.77 | +1.00 | +1.00 | +0.73 | +0.13 | +1.00 | +0.13 |
| 20 | Kog'Maw | +0.77 | +1.00 | +1.00 | +0.76 | +0.05 | +1.00 | +0.19 |
| 21 | Karma | +0.77 | +0.99 | +0.99 | +0.81 | +0.05 | +0.91 | +0.22 |
| 22 | Teemo | +0.76 | +0.95 | +0.95 | +0.78 | +0.13 | +1.00 | +0.19 |
| 23 | Aurora | +0.76 | +1.00 | +0.81 | +1.00 | +0.06 | +0.90 | +0.12 |
| 24 | Janna | +0.75 | +0.90 | +0.94 | +0.90 | +0.06 | +0.94 | +0.17 |
| 25 | Gwen | +0.73 | +0.83 | +0.83 | +0.93 | +0.23 | – | +0.50 |
| 26 | Jax | +0.71 | +0.76 | +0.88 | +1.00 | +0.03 | – | +0.49 |
| 27 | Taric | +0.69 | +1.00 | +0.66 | +1.00 | +0.00 | – | +0.17 |
| 28 | Senna | +0.66 | +0.95 | +0.95 | +0.49 | +0.10 | +0.65 | +0.14 |
| 29 | Twisted Fate | +0.66 | +0.64 | +0.97 | +0.73 | +0.08 | +0.97 | −0.03 |
| 30 | Morgana | +0.63 | +0.91 | +0.91 | +0.37 | +0.08 | +0.78 | +0.23 |
| 31 | Orianna | +0.55 | +0.52 | +0.74 | +0.74 | +0.10 | +0.53 | +0.31 |
| 32 | Aphelios | +0.48 | +0.96 | +0.71 | −0.19 | +0.08 | +0.74 | +0.28 |
| 33 | Lucian | +0.47 | +1.00 | +0.39 | +1.00 | +0.07 | −1.00 | +0.30 |
| 34 | Mordekaiser | +0.40 | +0.95 | +0.45 | −0.10 | +0.02 | – | +0.43 |
| 35 | Twitch | +0.39 | +0.75 | +0.71 | −0.25 | +0.00 | +0.67 | +0.21 |
| 36 | Xayah | +0.39 | +1.00 | +0.85 | −1.00 | +0.19 | +0.76 | +0.36 |
| 37 | K'Sante | +0.37 | −1.00 | +1.00 | +1.00 | +0.23 | +1.00 | +0.66 |
| 38 | Yunara | +0.36 | +0.89 | +0.96 | −1.00 | +0.13 | +0.71 | +0.15 |
| 39 | Annie | +0.28 | +0.23 | +0.39 | +0.05 | +0.08 | +0.89 | +0.17 |
| 40 | Tahm Kench | +0.26 | −0.03 | +0.39 | +0.80 | +0.01 | – | −0.31 |
| 41 | Milio | +0.24 | +0.26 | +0.33 | +0.29 | +0.11 | +0.07 | +0.14 |
| 42 | Bard | +0.21 | +0.47 | +0.65 | −0.72 | +0.04 | +0.60 | +0.13 |
| 43 | Xin Zhao | +0.21 | +0.45 | +0.85 | −0.74 | +0.05 | – | +0.01 |
| 44 | Kindred | +0.19 | +1.00 | +0.71 | −1.00 | +0.28 | −0.84 | +0.16 |
| 45 | Draven | +0.19 | +0.92 | +0.87 | −1.00 | +0.05 | −0.70 | +0.14 |
| 46 | Jayce | +0.16 | +0.76 | −1.00 | +0.81 | +0.14 | – | +0.38 |
| 47 | Aurelion Sol | +0.14 | +0.18 | +0.17 | +0.06 | +0.18 | +0.08 | +0.06 |
| 48 | Hwei | +0.13 | +0.30 | +0.50 | +0.00 | +0.10 | −1.00 | +0.28 |
| 49 | Yasuo | +0.11 | +0.69 | +0.48 | −1.00 | −0.01 | – | +0.09 |
| 50 | Syndra | +0.08 | +0.58 | +0.19 | −0.99 | +0.10 | +0.63 | +0.22 |
| 51 | Anivia | +0.08 | +0.03 | +0.16 | +0.02 | +0.03 | +0.14 | +0.14 |
| 52 | Poppy | +0.07 | −0.30 | +1.00 | −0.78 | +0.16 | – | +0.34 |
| 53 | Jinx | +0.06 | +0.24 | +0.79 | −1.00 | +0.06 | −0.08 | +0.06 |
| 54 | Smolder | +0.05 | +0.61 | −0.77 | +0.79 | +0.14 | −0.94 | +0.21 |
| 55 | Sion | +0.05 | +0.17 | +0.03 | −0.07 | +0.00 | – | +0.11 |
| 56 | Heimerdinger | +0.01 | +0.65 | −1.00 | +0.83 | +0.09 | −0.86 | +0.11 |
| 57 | Tristana | −0.05 | +0.71 | −0.93 | +0.37 | +0.15 | −1.00 | +0.15 |
| 58 | Zeri | −0.06 | −1.00 | +1.00 | −1.00 | +0.05 | +1.00 | +0.56 |
| 59 | Zilean | −0.09 | −0.80 | −0.60 | +0.78 | +0.05 | +0.87 | +0.23 |
| 60 | Gnar | −0.15 | +0.23 | −0.55 | −1.00 | +0.10 | +0.96 | +0.49 |
| 61 | Caitlyn | −0.19 | +0.11 | +0.11 | −0.85 | +0.08 | −0.87 | +0.00 |
| 62 | Nami | −0.23 | +0.03 | −0.07 | −0.94 | +0.04 | −0.51 | +0.18 |
| 63 | Volibear | −0.24 | −0.93 | +0.91 | −1.00 | −0.00 | – | −0.18 |
| 64 | Nilah | −0.25 | −1.00 | +0.00 | +0.00 | +0.05 | – | +0.34 |
| 65 | Singed | −0.26 | +0.02 | −1.00 | +0.01 | +0.04 | – | +0.14 |
| 66 | Varus | −0.27 | −0.93 | +0.18 | −0.93 | +0.04 | +0.71 | +0.45 |
| 67 | Ahri | −0.28 | −0.06 | −0.06 | −0.93 | +0.14 | −0.99 | +0.36 |
| 68 | Vel'Koz | −0.30 | +0.08 | −0.13 | −1.00 | +0.20 | −1.00 | −0.33 |
| 69 | Udyr | −0.31 | +0.64 | −1.00 | −1.00 | −0.08 | – | +0.57 |
| 70 | Gangplank | −0.32 | −1.00 | −1.00 | +0.88 | +0.04 | – | +0.65 |
| 71 | Viktor | −0.32 | −0.93 | +0.21 | −1.00 | +0.07 | +0.36 | +0.16 |
| 72 | Kalista | −0.34 | −0.99 | −0.81 | +0.01 | +0.08 | +1.00 | −0.03 |
| 73 | Azir | −0.34 | +0.77 | −1.00 | −1.00 | +0.06 | −1.00 | +0.16 |
| 74 | Renata Glasc | −0.38 | −0.12 | −0.13 | −1.00 | +0.07 | −0.91 | −0.83 |
| 75 | Rakan | −0.40 | −0.10 | −1.00 | −0.19 | +0.03 | −1.00 | +0.26 |
| 76 | Tryndamere | −0.41 | −1.00 | −1.00 | +0.59 | −0.01 | – | +0.25 |
| 77 | Bel'Veth | −0.41 | −1.00 | −1.00 | +0.61 | −0.05 | – | +0.25 |
| 78 | Zac | −0.44 | −0.98 | +0.37 | −1.00 | −0.14 | – | −0.39 |
| 79 | Camille | −0.45 | −0.07 | −0.98 | −0.87 | +0.00 | – | +0.62 |
| 80 | Ezreal | −0.50 | −0.72 | −0.14 | −1.00 | +0.07 | −0.99 | +0.04 |
| 81 | Kai'Sa | −0.52 | −1.00 | −0.68 | −1.00 | −0.01 | +1.00 | +0.08 |
| 82 | Wukong | −0.53 | −1.00 | −1.00 | +0.00 | −0.02 | – | +0.56 |
| 83 | Lillia | −0.57 | −1.00 | −1.00 | −1.00 | +0.07 | +1.00 | +0.45 |
| 84 | Renekton | −0.57 | −1.00 | −1.00 | −0.14 | −0.01 | – | +0.29 |
| 85 | Braum | −0.58 | −0.90 | −0.95 | −0.33 | −0.03 | – | +0.29 |
| 86 | Mel | −0.58 | −1.00 | −0.43 | −1.00 | +0.08 | −0.40 | +0.14 |
| 87 | Malzahar | −0.59 | −0.22 | −0.98 | −1.00 | +0.05 | −1.00 | +0.10 |
| 88 | Yone | −0.63 | −0.42 | −1.00 | −1.00 | +0.01 | – | −0.19 |
| 89 | Kennen | −0.63 | −1.00 | −1.00 | −1.00 | +0.02 | +0.55 | +0.27 |
| 90 | Miss Fortune | −0.65 | −0.76 | −0.76 | −1.00 | +0.17 | −1.00 | +0.02 |
| 91 | Rell | −0.66 | −1.00 | −1.00 | −1.00 | +0.09 | +0.37 | −0.19 |
| 92 | Lux | −0.68 | −0.72 | −0.93 | −0.99 | +0.10 | −0.95 | +0.23 |
| 93 | Rengar | −0.68 | −1.00 | −1.00 | −1.00 | +0.43 | – | +0.43 |
| 94 | Jhin | −0.68 | −0.90 | −0.75 | −1.00 | +0.14 | −0.86 | −0.09 |
| 95 | Zyra | −0.69 | −0.93 | −1.00 | −0.72 | +0.00 | −0.64 | +0.07 |
| 96 | Soraka | −0.70 | −0.94 | −0.98 | −0.63 | +0.05 | −1.00 | −0.03 |
| 97 | Yuumi | −0.70 | −0.86 | −0.77 | −1.00 | +0.03 | −0.98 | −0.07 |
| 98 | Sylas | −0.72 | −1.00 | −1.00 | −1.00 | +0.23 | – | +0.41 |
| 99 | Riven | −0.73 | −1.00 | −1.00 | −1.00 | +0.18 | – | +0.39 |
| 100 | Garen | −0.73 | −1.00 | −1.00 | −1.00 | +0.12 | – | +0.43 |
| 101 | Sett | −0.74 | −1.00 | −1.00 | −1.00 | +0.11 | – | +0.38 |
| 102 | Elise | −0.74 | −0.91 | −0.91 | −1.00 | +0.06 | −0.97 | +0.08 |
| 103 | Hecarim | −0.75 | −1.00 | −1.00 | −1.00 | +0.09 | – | +0.31 |
| 104 | Irelia | −0.75 | −1.00 | −1.00 | −1.00 | +0.04 | – | +0.45 |
| 105 | Evelynn | −0.75 | −1.00 | −1.00 | −1.00 | +0.15 | – | +0.10 |
| 106 | Malphite | −0.75 | −1.00 | −1.00 | −1.00 | +0.05 | – | +0.38 |
| 107 | Jarvan IV | −0.75 | −1.00 | −1.00 | −1.00 | +0.02 | – | +0.46 |
| 108 | Diana | −0.75 | −1.00 | −1.00 | −1.00 | +0.11 | – | +0.21 |
| 109 | Maokai | −0.75 | −1.00 | −1.00 | −1.00 | +0.13 | – | +0.08 |
| 110 | Master Yi | −0.75 | −1.00 | −1.00 | −1.00 | +0.04 | – | +0.34 |
| 111 | Zed | −0.75 | −1.00 | −1.00 | −1.00 | −0.05 | – | +0.60 |
| 112 | Fizz | −0.75 | −1.00 | −1.00 | −1.00 | +0.06 | – | +0.27 |
| 113 | Kassadin | −0.75 | −1.00 | −1.00 | −1.00 | +0.01 | – | +0.41 |
| 114 | Ambessa | −0.75 | −1.00 | −1.00 | −1.00 | −0.01 | – | +0.47 |
| 115 | Shen | −0.76 | −1.00 | −1.00 | −1.00 | +0.05 | – | +0.24 |
| 116 | Swain | −0.76 | −0.93 | −0.99 | −1.00 | +0.09 | −0.93 | +0.01 |
| 117 | Galio | −0.76 | −1.00 | −1.00 | −1.00 | +0.05 | – | +0.18 |
| 118 | Alistar | −0.76 | −1.00 | −1.00 | −1.00 | +0.04 | – | +0.20 |
| 119 | Sejuani | −0.76 | −1.00 | −1.00 | −1.00 | −0.01 | – | +0.35 |
| 120 | Rumble | −0.76 | −0.99 | −1.00 | −1.00 | −0.06 | – | +0.43 |
| 121 | Olaf | −0.76 | −1.00 | −1.00 | −1.00 | −0.10 | – | +0.60 |
| 122 | Warwick | −0.76 | −1.00 | −1.00 | −1.00 | −0.06 | – | +0.45 |
| 123 | Ornn | −0.76 | −1.00 | −1.00 | −1.00 | +0.04 | – | +0.15 |
| 124 | Lee Sin | −0.76 | −1.00 | −1.00 | −1.00 | +0.01 | – | +0.21 |
| 125 | Nocturne | −0.76 | −1.00 | −1.00 | −1.00 | −0.15 | – | +0.71 |
| 126 | Zoe | −0.76 | −0.99 | −0.95 | −1.00 | +0.10 | −0.99 | +0.13 |
| 127 | Leona | −0.77 | −1.00 | −1.00 | −1.00 | −0.02 | – | +0.26 |
| 128 | Akali | −0.77 | −1.00 | −1.00 | −1.00 | −0.01 | – | +0.22 |
| 129 | Ziggs | −0.77 | −1.00 | −1.00 | −1.00 | +0.14 | −1.00 | +0.21 |
| 130 | Brand | −0.77 | −1.00 | −1.00 | −0.98 | +0.05 | −0.87 | +0.11 |
| 131 | Graves | −0.77 | −1.00 | −1.00 | −1.00 | +0.19 | −1.00 | +0.02 |
| 132 | Gragas | −0.77 | −1.00 | −1.00 | −1.00 | +0.09 | −1.00 | +0.29 |
| 133 | Shaco | −0.77 | −1.00 | −1.00 | −1.00 | +0.03 | – | +0.03 |
| 134 | Amumu | −0.77 | −1.00 | −1.00 | −1.00 | +0.01 | – | +0.03 |
| 135 | Qiyana | −0.77 | −1.00 | −1.00 | −1.00 | −0.07 | – | +0.26 |
| 136 | Taliyah | −0.78 | −1.00 | −1.00 | −1.00 | +0.18 | −1.00 | −0.03 |
| 137 | Cassiopeia | −0.78 | −1.00 | −1.00 | −1.00 | +0.10 | −1.00 | +0.16 |
| 138 | Katarina | −0.78 | −1.00 | −1.00 | −1.00 | −0.04 | – | +0.13 |
| 139 | Viego | −0.78 | −1.00 | −1.00 | −1.00 | −0.03 | – | +0.08 |
| 140 | Lissandra | −0.78 | −1.00 | −1.00 | −1.00 | +0.08 | −1.00 | +0.19 |
| 141 | Kha'Zix | −0.78 | −1.00 | −1.00 | −1.00 | −0.16 | – | +0.46 |
| 142 | Xerath | −0.78 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | +0.22 |
| 143 | Veigar | −0.78 | −0.97 | −1.00 | −1.00 | +0.06 | −1.00 | +0.11 |
| 144 | Urgot | −0.78 | −1.00 | −1.00 | −1.00 | +0.15 | −1.00 | −0.07 |
| 145 | Talon | −0.78 | −1.00 | −1.00 | −1.00 | −0.09 | – | +0.20 |
| 146 | Naafiri | −0.78 | −1.00 | −1.00 | −1.00 | −0.07 | – | +0.11 |
| 147 | Rammus | −0.78 | −1.00 | −1.00 | −1.00 | −0.13 | – | +0.29 |
| 148 | Karthus | −0.78 | −1.00 | −1.00 | −1.00 | +0.09 | −1.00 | +0.04 |
| 149 | Pantheon | −0.78 | −1.00 | −1.00 | −1.00 | +0.11 | – | −0.44 |
| 150 | Kayn | −0.79 | −1.00 | −1.00 | −1.00 | −0.09 | – | +0.12 |
| 151 | Akshan | −0.79 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | +0.07 |
| 152 | Sona | −0.79 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | +0.14 |
| 153 | Vex | −0.79 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | +0.19 |
| 154 | Ekko | −0.79 | −1.00 | −1.00 | −1.00 | −0.05 | – | −0.01 |
| 155 | LeBlanc | −0.79 | −1.00 | −1.00 | −1.00 | +0.00 | −1.00 | +0.25 |
| 156 | Rek'Sai | −0.79 | −1.00 | −1.00 | −1.00 | −0.14 | – | +0.26 |
| 157 | Illaoi | −0.79 | −1.00 | −1.00 | −1.00 | +0.03 | – | −0.25 |
| 158 | Nautilus | −0.79 | −1.00 | −1.00 | −1.00 | +0.10 | −1.00 | −0.05 |
| 159 | Samira | −0.79 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | +0.02 |
| 160 | Locke | −0.79 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.18 |
| 161 | Thresh | −0.79 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | +0.11 |
| 162 | Blitzcrank | −0.79 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | +0.06 |
| 163 | Seraphine | −0.79 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | −0.01 |
| 164 | Nunu & Willump | −0.80 | −1.00 | −1.00 | −1.00 | −0.15 | – | +0.13 |
| 165 | Nidalee | −0.80 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | −0.05 |
| 166 | Fiddlesticks | −0.80 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | −0.06 |
| 167 | Skarner | −0.81 | −1.00 | −1.00 | −1.00 | −0.10 | – | −0.28 |
| 168 | Briar | −0.81 | −1.00 | −1.00 | −1.00 | −0.02 | – | −0.57 |
| 169 | Pyke | −0.82 | −1.00 | −1.00 | −1.00 | −0.14 | −1.00 | +0.09 |
| 170 | Vi | −0.82 | −1.00 | −1.00 | −1.00 | −0.14 | – | −0.31 |
| 171 | Ryze | −0.82 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.55 |
| 172 | Vladimir | −0.83 | −1.00 | −1.00 | −1.00 | −0.19 | −1.00 | +0.06 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Cho'Gath's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Cho'Gath's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Chogath` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Sivir (net +1.78)

- **0.94** range: Sivir's basic attacks reach 375 units farther than Cho'Gath's (500 vs 125 attack range). Cho'Gath has no dash or blink to close the gap. (Sivir basic attacks → Cho'Gath basic attacks)
- **0.55** spell shield: Spell Shield's spell shield blocks Cho'Gath's Feast. Spell shield for 1.5 s, long enough to use ahead of Feast. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Cho'Gath R Feast)
- **0.42** spell shield: Spell Shield's spell shield blocks Cho'Gath's Rupture. Spell shield for 1.5 s, long enough to use ahead of Rupture. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Cho'Gath Q Rupture)

#### 2. Bard (net +1.43)

- **0.72** range: Bard's basic attacks reach 375 units farther than Cho'Gath's (500 vs 125 attack range). Cho'Gath has no dash or blink to close the gap. (Bard basic attacks → Cho'Gath basic attacks)
- **0.47** untargetable: Tempered Fate makes Bard untargetable, dodging Cho'Gath's Feast. Untargetable for 2.5 s, long enough to use ahead of Feast. (Bard R Tempered Fate → Cho'Gath R Feast)
- **0.31** untargetable: Tempered Fate makes Bard untargetable, dodging Cho'Gath's Rupture. Untargetable for 2.5 s, long enough to use ahead of Rupture. (Bard R Tempered Fate → Cho'Gath Q Rupture)

#### 3. Xayah (net +1.43)

- **0.77** range: Xayah's basic attacks reach 400 units farther than Cho'Gath's (525 vs 125 attack range). Cho'Gath has no dash or blink to close the gap. (Xayah basic attacks → Cho'Gath basic attacks)
- **0.42** untargetable: Featherstorm makes Xayah untargetable, dodging Cho'Gath's Feast. Untargetable for 1.5 s, long enough to use ahead of Feast. (Xayah R Featherstorm → Cho'Gath R Feast)
- **0.31** untargetable: Featherstorm makes Xayah untargetable, dodging Cho'Gath's Rupture. Untargetable for 1.5 s, long enough to use ahead of Rupture. (Xayah R Featherstorm → Cho'Gath Q Rupture)

#### 4. Kayle (net +1.31)

- **0.72** range: Kayle's basic attacks reach 500 units farther than Cho'Gath's (625 vs 125 attack range). Cho'Gath has no dash or blink to close the gap. (Kayle basic attacks → Cho'Gath basic attacks)
- **0.47** invulnerable: Divine Judgment makes Kayle invulnerable to Cho'Gath's Feast. Invulnerable for 2.5 s, long enough to use ahead of Feast. (Kayle R Divine Judgment → Cho'Gath R Feast)
- **0.16** invulnerable: Divine Judgment makes Kayle invulnerable to Cho'Gath's Rupture (its crowd control still applies). Invulnerable for 2.5 s, long enough to use ahead of Rupture. (Kayle R Divine Judgment → Cho'Gath Q Rupture)

#### 5. Aurora (net +1.24)

- **0.58** range: Aurora's basic attacks reach 425 units farther than Cho'Gath's (550 vs 125 attack range). Cho'Gath has no dash or blink to close the gap. (Aurora basic attacks → Cho'Gath basic attacks)
- **0.42** untargetable: Between Worlds makes Aurora untargetable, dodging Cho'Gath's Feast. Untargetable for 0.4 s; Feast takes 0.25 s to land, enough to react. Does not destroy inbound projectiles. (Aurora R Between Worlds → Cho'Gath R Feast)
- **0.31** untargetable: Between Worlds makes Aurora untargetable, dodging Cho'Gath's Rupture. Untargetable for 0.4 s; Rupture takes 0.5 s to land, enough to react. Does not destroy inbound projectiles. (Aurora R Between Worlds → Cho'Gath Q Rupture)

#### 6. Lissandra (net +1.15)

- **0.47** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Cho'Gath's Feast. Untargetable for 2.5 s, long enough to use ahead of Feast. (Lissandra R Frozen Tomb → Cho'Gath R Feast)
- **0.44** range: Lissandra's basic attacks reach 425 units farther than Cho'Gath's (550 vs 125 attack range). Cho'Gath has no dash or blink to close the gap. (Lissandra basic attacks → Cho'Gath basic attacks)
- **0.31** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Cho'Gath's Rupture. Untargetable for 2.5 s, long enough to use ahead of Rupture. (Lissandra R Frozen Tomb → Cho'Gath Q Rupture)

#### 7. Vladimir (net +1.07)

- **0.55** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Cho'Gath's Feast. Untargetable for 2 s, long enough to use ahead of Feast. (Vladimir W Sanguine Pool → Cho'Gath R Feast)
- **0.44** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Cho'Gath's Rupture. Untargetable for 2 s, long enough to use ahead of Rupture. (Vladimir W Sanguine Pool → Cho'Gath Q Rupture)
- **0.36** range: Vladimir's basic attacks reach 325 units farther than Cho'Gath's (450 vs 125 attack range). Cho'Gath has no dash or blink to close the gap. (Vladimir basic attacks → Cho'Gath basic attacks)
- Watch out: Rupture's airborne interrupts Vladimir's Tides of Blood (charge-up).

#### 8. Teemo (net +1.06)

- **0.68** range: Teemo's basic attacks reach 375 units farther than Cho'Gath's (500 vs 125 attack range). Cho'Gath has no dash or blink to close the gap. (Teemo basic attacks → Cho'Gath basic attacks)
- **0.38** blind: Blinding Dart's blind makes Cho'Gath's basic attacks miss for 3 s. Blind for 3 s on a 7 s cooldown. (Teemo Q Blinding Dart → Cho'Gath basic attacks)

#### 9. Fizz (net +1.04)

- **0.60** untargetable: Playful makes Fizz untargetable, dodging Cho'Gath's Rupture. Untargetable for 0.75 s; Rupture takes 0.5 s to land, enough to react. (Fizz E Playful → Cho'Gath Q Rupture)
- **0.55** untargetable: Playful makes Fizz untargetable, dodging Cho'Gath's Feast. Untargetable for 0.75 s; Feast takes 0.25 s to land, enough to react. (Fizz E Playful → Cho'Gath R Feast)
- **0.45** untargetable: Playful makes Fizz untargetable, dodging Cho'Gath's Feral Scream. Untargetable for 0.75 s; Feral Scream takes 0.5 s to land, enough to react. (Fizz E Playful → Cho'Gath W Feral Scream)

#### 10. Lulu (net +0.99)

- **0.72** range: Lulu's basic attacks reach 425 units farther than Cho'Gath's (550 vs 125 attack range). Cho'Gath has no dash or blink to close the gap. (Lulu basic attacks → Cho'Gath basic attacks)
- **0.27** disarm: Whimsy disarms Cho'Gath for 2 s: no basic attacks. Disarm for 2 s on a 18 s cooldown. (Lulu W Whimsy → Cho'Gath basic attacks)

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Sivir | +1.78 | 1.78 | 0.00 | range (attacks) |
| 2 | Bard | +1.43 | 1.43 | 0.00 | range (attacks) |
| 3 | Xayah | +1.43 | 1.43 | 0.00 | range (attacks) |
| 4 | Kayle | +1.31 | 1.31 | 0.00 | range (attacks) |
| 5 | Aurora | +1.24 | 1.24 | 0.00 | range (attacks) |
| 6 | Lissandra | +1.15 | 1.15 | 0.00 |  |
| 7 | Vladimir | +1.07 | 1.25 | 0.18 |  |
| 8 | Teemo | +1.06 | 1.06 | 0.00 | range (attacks) |
| 9 | Fizz | +1.04 | 1.04 | 0.00 |  |
| 10 | Lulu | +0.99 | 0.99 | 0.00 | range (attacks) |
| 11 | Yuumi | +0.97 | 1.81 | 0.84 | range (attacks) |
| 12 | Maokai | +0.96 | 0.96 | 0.00 |  |
| 13 | Nocturne | +0.96 | 0.96 | 0.00 |  |
| 14 | Kalista | +0.95 | 0.95 | 0.00 | range (attacks) |
| 15 | Morgana | +0.95 | 0.95 | 0.00 |  |
| 16 | Fiora | +0.94 | 0.94 | 0.00 |  |
| 17 | Kindred | +0.94 | 0.94 | 0.00 | range (attacks) |
| 18 | Milio | +0.93 | 0.93 | 0.00 | range (attacks) |
| 19 | Samira | +0.89 | 0.89 | 0.00 | range (attacks) |
| 20 | Gwen | +0.88 | 0.88 | 0.00 |  |
| 21 | Zeri | +0.88 | 0.88 | 0.00 | range (attacks) |
| 22 | Aphelios | +0.87 | 0.87 | 0.00 | range (attacks) |
| 23 | Twitch | +0.86 | 0.86 | 0.00 | range (attacks) |
| 24 | Udyr | +0.86 | 0.86 | 0.00 |  |
| 25 | Vayne | +0.86 | 0.86 | 0.00 | range (attacks) |
| 26 | Sona | +0.83 | 0.83 | 0.00 | range (attacks) |
| 27 | Mel | +0.81 | 0.81 | 0.00 | range (attacks) |
| 28 | Kai'Sa | +0.77 | 0.77 | 0.00 | range (attacks) |
| 29 | Renata Glasc | +0.77 | 0.77 | 0.00 | range (attacks) |
| 30 | Ashe | +0.72 | 0.72 | 0.00 | range (attacks) |
| 31 | Draven | +0.72 | 0.72 | 0.00 | range (attacks) |
| 32 | Rek'Sai | +0.72 | 0.72 | 0.00 |  |
| 33 | Tristana | +0.72 | 0.72 | 0.00 | range (attacks) |
| 34 | Yunara | +0.72 | 0.72 | 0.00 | range (attacks) |
| 35 | Evelynn | +0.71 | 0.71 | 0.00 |  |
| 36 | Shaco | +0.71 | 0.71 | 0.00 |  |
| 37 | Camille | +0.68 | 0.68 | 0.00 |  |
| 38 | Gnar | +0.66 | 0.66 | 0.00 | range (attacks) |
| 39 | Zed | +0.66 | 0.66 | 0.00 |  |
| 40 | Corki | +0.65 | 0.65 | 0.00 | range (attacks) |
| 41 | Elise | +0.65 | 0.65 | 0.00 | range (attacks) |
| 42 | Ezreal | +0.65 | 0.65 | 0.00 | range (attacks) |
| 43 | Senna | +0.65 | 0.65 | 0.00 | range (attacks) |
| 44 | Smolder | +0.65 | 0.65 | 0.00 | range (attacks) |
| 45 | Viktor | +0.65 | 0.65 | 0.00 | range (attacks) |
| 46 | Zilean | +0.65 | 0.65 | 0.00 | range (attacks) |
| 47 | Zoe | +0.65 | 0.65 | 0.00 | range (attacks) |
| 48 | Kled | +0.64 | 0.64 | 0.00 |  |
| 49 | Jayce | +0.61 | 0.61 | 0.00 | range (attacks) |
| 50 | Nidalee | +0.60 | 0.60 | 0.00 | range (attacks) |
| 51 | Vex | +0.60 | 0.60 | 0.00 | range (attacks) |
| 52 | Jinx | +0.58 | 0.58 | 0.00 | range (attacks) |
| 53 | Kennen | +0.58 | 0.58 | 0.00 | range (attacks) |
| 54 | Lux | +0.58 | 0.58 | 0.00 | range (attacks) |
| 55 | Seraphine | +0.58 | 0.58 | 0.00 | range (attacks) |
| 56 | Master Yi | +0.55 | 1.01 | 0.46 |  |
| 57 | Rengar | +0.55 | 0.55 | 0.00 |  |
| 58 | Kog'Maw | +0.54 | 0.54 | 0.00 | range (attacks) |
| 59 | Xin Zhao | +0.54 | 0.54 | 0.00 |  |
| 60 | Azir | +0.53 | 0.53 | 0.00 | range (attacks) |
| 61 | Orianna | +0.53 | 0.53 | 0.00 | range (attacks) |
| 62 | Soraka | +0.53 | 0.53 | 0.00 | range (attacks) |
| 63 | Ziggs | +0.53 | 0.53 | 0.00 | range (attacks) |
| 64 | Nilah | +0.52 | 0.52 | 0.00 |  |
| 65 | Heimerdinger | +0.50 | 0.50 | 0.00 |  |
| 66 | Graves | +0.49 | 0.49 | 0.00 |  |
| 67 | Anivia | +0.48 | 0.48 | 0.00 |  |
| 68 | Veigar | +0.48 | 0.48 | 0.00 |  |
| 69 | Zyra | +0.48 | 0.48 | 0.00 |  |
| 70 | Gangplank | +0.47 | 0.47 | 0.00 |  |
| 71 | Hwei | +0.46 | 0.46 | 0.00 |  |
| 72 | Ahri | +0.44 | 0.44 | 0.00 |  |
| 73 | Annie | +0.44 | 0.44 | 0.00 |  |
| 74 | Brand | +0.44 | 0.44 | 0.00 |  |
| 75 | Cassiopeia | +0.44 | 0.44 | 0.00 |  |
| 76 | Karma | +0.44 | 0.44 | 0.00 |  |
| 77 | LeBlanc | +0.44 | 0.44 | 0.00 |  |
| 78 | Nami | +0.44 | 0.44 | 0.00 |  |
| 79 | Neeko | +0.44 | 0.44 | 0.00 |  |
| 80 | Syndra | +0.44 | 0.44 | 0.00 |  |
| 81 | Varus | +0.43 | 0.65 | 0.22 | range (attacks) |
| 82 | Swain | +0.42 | 0.42 | 0.00 |  |
| 83 | Braum | +0.39 | 0.39 | 0.00 |  |
| 84 | Olaf | +0.39 | 0.39 | 0.00 |  |
| 85 | Thresh | +0.39 | 0.39 | 0.00 |  |
| 86 | Zaahen | +0.39 | 0.39 | 0.00 |  |
| 87 | Quinn | +0.34 | 0.77 | 0.43 | range (attacks) |
| 88 | Alistar | +0.31 | 0.31 | 0.00 |  |
| 89 | Jax | +0.31 | 0.31 | 0.00 |  |
| 90 | Urgot | +0.30 | 0.30 | 0.00 |  |
| 91 | Yasuo | +0.30 | 0.30 | 0.00 |  |
| 92 | Nasus | +0.29 | 0.29 | 0.00 |  |
| 93 | Garen | +0.27 | 0.27 | 0.00 |  |
| 94 | Aurelion Sol | +0.26 | 0.44 | 0.18 |  |
| 95 | Malphite | +0.26 | 0.26 | 0.00 |  |
| 96 | Rakan | +0.25 | 0.25 | 0.00 |  |
| 97 | Lillia | +0.22 | 0.22 | 0.00 |  |
| 98 | Singed | +0.18 | 0.18 | 0.00 |  |
| 99 | Twisted Fate | +0.16 | 0.86 | 0.70 | range (attacks) |
| 100 | Caitlyn | +0.16 | 0.72 | 0.56 | range (attacks) |
| 101 | Lucian | +0.16 | 0.72 | 0.56 | range (attacks) |
| 102 | K'Sante | +0.14 | 0.14 | 0.00 |  |
| 103 | Skarner | +0.13 | 0.13 | 0.00 |  |
| 104 | Akshan | +0.12 | 0.68 | 0.56 | range (attacks) |
| 105 | Irelia | +0.10 | 0.10 | 0.00 |  |
| 106 | Miss Fortune | +0.09 | 0.65 | 0.56 | range (attacks) |
| 107 | Sion | +0.08 | 0.40 | 0.32 |  |
| 108 | Ivern | +0.08 | 0.38 | 0.30 |  |
| 109 | Hecarim | +0.07 | 0.07 | 0.00 |  |
| 110 | Illaoi | +0.07 | 0.07 | 0.00 |  |
| 111 | Jarvan IV | +0.07 | 0.07 | 0.00 |  |
| 112 | Mordekaiser | +0.07 | 0.07 | 0.00 |  |
| 113 | Ornn | +0.07 | 0.07 | 0.00 |  |
| 114 | Sett | +0.07 | 0.07 | 0.00 |  |
| 115 | Shyvana | +0.07 | 0.07 | 0.00 |  |
| 116 | Volibear | +0.07 | 0.07 | 0.00 |  |
| 117 | Yone | +0.07 | 0.07 | 0.00 |  |
| 118 | Malzahar | +0.05 | 0.85 | 0.80 |  |
| 119 | Aatrox | 0.00 | 0.00 | 0.00 |  |
| 120 | Akali | 0.00 | 0.00 | 0.00 |  |
| 121 | Ambessa | 0.00 | 0.00 | 0.00 |  |
| 122 | Amumu | 0.00 | 0.00 | 0.00 |  |
| 123 | Bel'Veth | 0.00 | 0.00 | 0.00 |  |
| 124 | Blitzcrank | 0.00 | 0.00 | 0.00 |  |
| 125 | Briar | 0.00 | 0.00 | 0.00 |  |
| 126 | Darius | 0.00 | 0.00 | 0.00 |  |
| 127 | Diana | 0.00 | 0.00 | 0.00 |  |
| 128 | Dr. Mundo | 0.00 | 0.00 | 0.00 |  |
| 129 | Ekko | 0.00 | 0.00 | 0.00 |  |
| 130 | Kassadin | 0.00 | 0.00 | 0.00 |  |
| 131 | Kha'Zix | 0.00 | 0.00 | 0.00 |  |
| 132 | Lee Sin | 0.00 | 0.00 | 0.00 |  |
| 133 | Leona | 0.00 | 0.00 | 0.00 |  |
| 134 | Locke | 0.00 | 0.00 | 0.00 |  |
| 135 | Wukong | 0.00 | 0.00 | 0.00 |  |
| 136 | Nautilus | 0.00 | 0.00 | 0.00 |  |
| 137 | Qiyana | 0.00 | 0.00 | 0.00 |  |
| 138 | Rell | 0.00 | 0.00 | 0.00 |  |
| 139 | Renekton | 0.00 | 0.00 | 0.00 |  |
| 140 | Riven | 0.00 | 0.00 | 0.00 |  |
| 141 | Rumble | 0.00 | 0.00 | 0.00 |  |
| 142 | Sejuani | 0.00 | 0.00 | 0.00 |  |
| 143 | Sylas | 0.00 | 0.00 | 0.00 |  |
| 144 | Talon | 0.00 | 0.00 | 0.00 |  |
| 145 | Taric | 0.00 | 0.00 | 0.00 |  |
| 146 | Trundle | 0.00 | 0.00 | 0.00 |  |
| 147 | Tryndamere | 0.00 | 0.00 | 0.00 |  |
| 148 | Yorick | 0.00 | 0.00 | 0.00 |  |
| 149 | Jhin | -0.03 | 0.53 | 0.56 | range (attacks) |
| 150 | Vel'Koz | -0.03 | 0.53 | 0.56 | range (attacks) |
| 151 | Janna | -0.08 | 0.72 | 0.80 | range (attacks) |
| 152 | Xerath | -0.12 | 0.53 | 0.65 | range (attacks) |
| 153 | Karthus | -0.17 | 0.39 | 0.56 |  |
| 154 | Kayn | -0.19 | 0.71 | 0.90 |  |
| 155 | Ryze | -0.22 | 0.48 | 0.70 |  |
| 156 | Viego | -0.22 | 0.26 | 0.48 |  |
| 157 | Pantheon | -0.30 | 0.71 | 1.01 |  |
| 158 | Rammus | -0.34 | 0.29 | 0.63 |  |
| 159 | Pyke | -0.34 | 0.00 | 0.34 |  |
| 160 | Gragas | -0.37 | 0.00 | 0.37 |  |
| 161 | Poppy | -0.40 | 0.00 | 0.40 |  |
| 162 | Taliyah | -0.43 | 0.53 | 0.96 | range (attacks) |
| 163 | Katarina | -0.44 | 0.12 | 0.56 |  |
| 164 | Fiddlesticks | -0.53 | 0.39 | 0.92 |  |
| 165 | Shen | -0.61 | 0.29 | 0.90 |  |
| 166 | Nunu & Willump | -0.75 | 0.23 | 0.98 |  |
| 167 | Vi | -0.83 | 0.07 | 0.90 |  |
| 168 | Warwick | -0.89 | 0.47 | 1.36 |  |
| 169 | Naafiri | -0.90 | 0.00 | 0.90 |  |
| 170 | Tahm Kench | -1.00 | 0.00 | 1.00 |  |
| 171 | Zac | -1.00 | 0.00 | 1.00 |  |
| 172 | Galio | -1.18 | 0.00 | 1.18 |  |

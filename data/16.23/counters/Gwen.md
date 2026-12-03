# Counters to Gwen (patch 26.23)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Gwen: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Gwen wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Gwen --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Jax | +0.89 | +1.00 | +1.00 | +1.00 | +0.53 | – | +0.47 |
| 2 | Fiora | +0.86 | +1.00 | +1.00 | +1.00 | +0.28 | – | +0.60 |
| 3 | Teemo | +0.86 | +1.00 | +1.00 | +1.00 | +0.41 | +1.00 | −0.08 |
| 4 | Sivir | +0.85 | +1.00 | +1.00 | +1.00 | +0.24 | +1.00 | +0.22 |
| 5 | Darius | +0.84 | +1.00 | +1.00 | +1.00 | +0.55 | – | −0.47 |
| 6 | Poppy | +0.84 | +1.00 | +1.00 | +1.00 | +0.27 | – | +0.32 |
| 7 | Yorick | +0.84 | +1.00 | +1.00 | +1.00 | +0.08 | – | +0.81 |
| 8 | K'Sante | +0.82 | +1.00 | +1.00 | +1.00 | +0.25 | – | +0.03 |
| 9 | Vayne | +0.81 | +1.00 | +0.82 | +1.00 | +0.35 | +1.00 | +0.04 |
| 10 | Master Yi | +0.81 | +1.00 | +0.75 | +1.00 | +0.14 | +1.00 | +0.95 |
| 11 | Trundle | +0.80 | +1.00 | +1.00 | +1.00 | −0.10 | – | +0.70 |
| 12 | Shyvana | +0.79 | +1.00 | +1.00 | +1.00 | +0.09 | – | +0.03 |
| 13 | Nocturne | +0.79 | +1.00 | +1.00 | +1.00 | −0.11 | – | +0.59 |
| 14 | Sett | +0.79 | +1.00 | +1.00 | +1.00 | +0.07 | – | −0.01 |
| 15 | Volibear | +0.79 | +0.97 | +0.97 | +0.97 | +0.17 | – | +0.07 |
| 16 | Nasus | +0.78 | +1.00 | +1.00 | +1.00 | −0.12 | – | +0.46 |
| 17 | Yasuo | +0.77 | +0.95 | +1.00 | +1.00 | +0.04 | – | +0.03 |
| 18 | Zaahen | +0.77 | +1.00 | +1.00 | +1.00 | +0.11 | – | −0.49 |
| 19 | Tryndamere | +0.77 | +1.00 | +1.00 | +1.00 | +0.08 | – | −0.41 |
| 20 | Garen | +0.75 | +1.00 | +1.00 | +1.00 | +0.02 | – | −0.48 |
| 21 | Aatrox | +0.75 | +1.00 | +1.00 | +1.00 | −0.04 | – | −0.42 |
| 22 | Wukong | +0.73 | +1.00 | +1.00 | +1.00 | −0.05 | – | −0.63 |
| 23 | Braum | +0.72 | +1.00 | +0.96 | +1.00 | −0.10 | – | −0.49 |
| 24 | Rakan | +0.69 | +0.74 | +0.75 | +1.00 | +0.07 | +1.00 | +0.21 |
| 25 | Twisted Fate | +0.69 | +1.00 | +1.00 | +0.25 | +0.34 | +1.00 | −0.25 |
| 26 | Quinn | +0.62 | +1.00 | +1.00 | +0.11 | +0.28 | +1.00 | −0.84 |
| 27 | Ivern | +0.60 | +1.00 | +1.00 | +1.00 | +0.21 | −1.00 | −0.66 |
| 28 | Mordekaiser | +0.53 | +0.67 | +0.70 | +0.98 | −0.33 | – | −0.15 |
| 29 | Elise | +0.50 | +1.00 | +0.90 | +1.00 | −0.30 | −1.00 | −0.65 |
| 30 | Singed | +0.47 | +0.01 | +1.00 | +1.00 | −0.14 | – | −0.14 |
| 31 | Morgana | +0.46 | +0.84 | +0.61 | +0.89 | +0.22 | −1.00 | −0.16 |
| 32 | Kayle | +0.46 | +1.00 | +0.54 | −0.41 | +0.46 | +1.00 | −0.31 |
| 33 | Milio | +0.41 | +0.97 | +0.98 | −1.00 | +0.42 | +1.00 | −0.80 |
| 34 | Aphelios | +0.40 | +1.00 | +1.00 | −1.00 | +0.39 | +0.77 | −0.68 |
| 35 | Pantheon | +0.37 | +1.00 | +1.00 | −1.00 | +0.19 | – | +0.09 |
| 36 | Warwick | +0.37 | +1.00 | +1.00 | −1.00 | +0.10 | – | +0.28 |
| 37 | Udyr | +0.36 | +1.00 | +1.00 | −0.94 | +0.05 | – | +0.00 |
| 38 | Kalista | +0.36 | +1.00 | +1.00 | −0.80 | −0.39 | +1.00 | −0.51 |
| 39 | Nilah | +0.31 | −1.00 | +1.00 | +1.00 | +0.52 | – | −0.01 |
| 40 | Miss Fortune | +0.24 | +1.00 | +1.00 | −1.00 | +0.45 | −1.00 | −0.60 |
| 41 | Alistar | +0.20 | +1.00 | −1.00 | +1.00 | +0.02 | – | −0.43 |
| 42 | Jhin | +0.17 | +1.00 | +1.00 | −0.96 | −0.10 | −0.99 | −0.51 |
| 43 | Thresh | +0.13 | +0.82 | +1.00 | −1.00 | −0.04 | −1.00 | −0.43 |
| 44 | Xayah | +0.06 | −1.00 | +1.00 | +0.48 | +0.45 | −0.93 | −0.19 |
| 45 | Karma | +0.05 | −0.49 | +1.00 | −0.90 | +0.14 | +0.96 | −0.21 |
| 46 | Neeko | +0.05 | +1.00 | −0.58 | −0.28 | −0.04 | +0.17 | −0.21 |
| 47 | Irelia | +0.04 | −0.03 | +0.00 | +0.27 | −0.02 | – | −0.22 |
| 48 | Anivia | +0.02 | −0.06 | +0.19 | −0.14 | −0.25 | +0.32 | +0.41 |
| 49 | Sion | +0.00 | +0.00 | +0.00 | +0.00 | +0.02 | – | −0.02 |
| 50 | Tristana | −0.14 | −0.58 | −0.73 | +1.00 | −0.34 | +0.71 | −0.58 |
| 51 | Heimerdinger | −0.16 | −1.00 | −1.00 | +1.00 | +0.33 | +0.93 | −0.03 |
| 52 | Aurora | −0.25 | −1.00 | −1.00 | +0.97 | −0.29 | +1.00 | −0.01 |
| 53 | Syndra | −0.27 | −0.69 | +0.11 | +0.26 | −0.19 | −1.00 | −0.94 |
| 54 | Orianna | −0.28 | −1.00 | −0.39 | −0.25 | +0.21 | +0.95 | −0.26 |
| 55 | Renekton | −0.29 | +1.00 | −1.00 | −1.00 | −0.23 | – | −0.49 |
| 56 | Zilean | −0.29 | −1.00 | −0.72 | +1.00 | +0.28 | −0.97 | −0.04 |
| 57 | Camille | −0.33 | −1.00 | −1.00 | +1.00 | −0.22 | – | +0.75 |
| 58 | Gangplank | −0.36 | −1.00 | −0.98 | +1.00 | −0.09 | – | −0.25 |
| 59 | Zac | −0.36 | −0.04 | −0.79 | −0.30 | −0.41 | – | +0.14 |
| 60 | Xin Zhao | −0.38 | −1.00 | −1.00 | +1.00 | −0.11 | – | −0.48 |
| 61 | Olaf | −0.40 | −1.00 | −1.00 | +1.00 | −0.19 | – | −0.71 |
| 62 | Illaoi | −0.41 | −1.00 | −1.00 | +1.00 | −0.32 | – | −0.39 |
| 63 | Azir | −0.42 | +0.01 | −0.94 | −1.00 | +0.13 | +0.01 | −0.15 |
| 64 | Kog'Maw | −0.44 | +0.02 | −0.75 | −1.00 | +0.38 | −1.00 | −0.31 |
| 65 | Briar | −0.44 | −0.51 | −0.51 | −0.59 | −0.05 | – | −0.31 |
| 66 | Annie | −0.46 | −1.00 | −1.00 | +0.06 | +0.28 | −0.04 | −0.23 |
| 67 | Graves | −0.47 | −1.00 | −1.00 | +1.00 | −0.12 | −1.00 | −0.95 |
| 68 | Gnar | −0.47 | −1.00 | −1.00 | +1.00 | −0.26 | −1.00 | −0.62 |
| 69 | Jayce | −0.48 | −1.00 | −1.00 | +0.01 | +0.36 | – | +0.23 |
| 70 | Hwei | −0.49 | −1.00 | −1.00 | −0.03 | +0.14 | +0.12 | −0.40 |
| 71 | Bard | −0.50 | −0.96 | +0.10 | −1.00 | +0.13 | −1.00 | −0.09 |
| 72 | Yone | −0.57 | −1.00 | −1.00 | +0.04 | +0.05 | – | −0.68 |
| 73 | Kennen | −0.61 | −1.00 | −1.00 | −0.21 | +0.16 | −0.94 | +0.05 |
| 74 | Varus | −0.63 | −1.00 | −0.16 | −1.00 | −0.17 | −1.00 | −0.36 |
| 75 | Kai'Sa | −0.64 | −0.51 | −1.00 | −1.00 | −0.16 | +0.00 | −0.82 |
| 76 | Vel'Koz | −0.66 | −1.00 | −1.00 | +0.21 | −0.48 | −1.00 | −0.58 |
| 77 | Ahri | −0.67 | −0.94 | −0.61 | −1.00 | +0.13 | −1.00 | −0.01 |
| 78 | Rengar | −0.71 | −1.00 | −1.00 | −1.00 | +0.28 | – | +0.42 |
| 79 | Viego | −0.72 | −1.00 | −0.99 | −1.00 | +0.25 | – | +0.22 |
| 80 | Lillia | −0.72 | −1.00 | −1.00 | −1.00 | −0.20 | −0.14 | +0.46 |
| 81 | Aurelion Sol | −0.73 | −1.00 | −1.00 | −1.00 | +0.51 | −1.00 | −0.14 |
| 82 | Nami | −0.73 | −1.00 | −0.68 | −1.00 | +0.21 | −1.00 | −0.87 |
| 83 | Janna | −0.73 | −1.00 | −0.84 | −1.00 | +0.26 | −1.00 | −0.22 |
| 84 | Yunara | −0.73 | −1.00 | −1.00 | −1.00 | +0.54 | −0.95 | −0.38 |
| 85 | Lulu | −0.74 | −1.00 | −0.89 | −0.72 | −0.14 | −1.00 | +0.00 |
| 86 | Jarvan IV | −0.74 | −1.00 | −1.00 | −1.00 | +0.06 | – | +0.49 |
| 87 | Sylas | −0.74 | −1.00 | −1.00 | −1.00 | +0.24 | – | −0.09 |
| 88 | Ashe | −0.75 | −1.00 | −1.00 | −1.00 | +0.50 | −1.00 | −0.41 |
| 89 | Smolder | −0.75 | −1.00 | −1.00 | −1.00 | +0.46 | −0.77 | −0.84 |
| 90 | Ryze | −0.75 | −0.93 | −1.00 | −1.00 | +0.23 | −1.00 | −0.09 |
| 91 | Ambessa | −0.75 | −1.00 | −1.00 | −1.00 | +0.04 | – | +0.29 |
| 92 | Mel | −0.76 | −1.00 | −0.93 | −1.00 | +0.25 | −1.00 | −0.18 |
| 93 | Evelynn | −0.76 | −1.00 | −1.00 | −1.00 | +0.15 | – | −0.09 |
| 94 | Ezreal | −0.76 | −0.91 | −0.97 | −1.00 | +0.21 | −1.00 | −0.51 |
| 95 | Ornn | −0.77 | −1.00 | −1.00 | −1.00 | +0.14 | – | −0.21 |
| 96 | Riven | −0.77 | −1.00 | −1.00 | −1.00 | +0.18 | – | −0.35 |
| 97 | Kassadin | −0.77 | −1.00 | −1.00 | −1.00 | −0.10 | – | +0.50 |
| 98 | Hecarim | −0.77 | −1.00 | −1.00 | −1.00 | +0.07 | – | −0.00 |
| 99 | Taric | −0.77 | −1.00 | −1.00 | −1.00 | +0.05 | – | +0.04 |
| 100 | Lissandra | −0.77 | −1.00 | −1.00 | −1.00 | +0.10 | −1.00 | +0.32 |
| 101 | Malphite | −0.77 | −1.00 | −1.00 | −1.00 | −0.03 | – | +0.24 |
| 102 | Galio | −0.77 | −1.00 | −1.00 | −1.00 | +0.01 | – | +0.06 |
| 103 | Seraphine | −0.77 | −1.00 | −1.00 | −1.00 | +0.21 | −1.00 | −0.12 |
| 104 | Rammus | −0.77 | −1.00 | −1.00 | −1.00 | −0.05 | – | +0.20 |
| 105 | Diana | −0.78 | −1.00 | −1.00 | −1.00 | +0.10 | – | −0.34 |
| 106 | Shen | −0.78 | −1.00 | −1.00 | −1.00 | +0.05 | – | −0.19 |
| 107 | Vex | −0.78 | −1.00 | −1.00 | −0.99 | +0.08 | −1.00 | +0.12 |
| 108 | Xerath | −0.78 | −1.00 | −1.00 | −1.00 | +0.17 | −1.00 | −0.11 |
| 109 | Kindred | −0.78 | −1.00 | −1.00 | −1.00 | +0.24 | −1.00 | −0.38 |
| 110 | Lux | −0.78 | −1.00 | −0.83 | −1.00 | +0.02 | −1.00 | −0.60 |
| 111 | Cassiopeia | −0.79 | −0.90 | −1.00 | −1.00 | −0.06 | −1.00 | −0.03 |
| 112 | Kha'Zix | −0.79 | −1.00 | −1.00 | −1.00 | −0.14 | – | +0.25 |
| 113 | Gragas | −0.79 | −1.00 | −1.00 | −1.00 | +0.01 | – | −0.20 |
| 114 | Shaco | −0.79 | −1.00 | −1.00 | −1.00 | −0.00 | – | −0.19 |
| 115 | Yuumi | −0.79 | −1.00 | −1.00 | −1.00 | +0.14 | −1.00 | −0.22 |
| 116 | Samira | −0.79 | −1.00 | −1.00 | −1.00 | +0.15 | −1.00 | −0.26 |
| 117 | Ziggs | −0.79 | −1.00 | −1.00 | −1.00 | −0.04 | −0.85 | +0.01 |
| 118 | Fizz | −0.79 | −1.00 | −1.00 | −1.00 | −0.04 | – | −0.12 |
| 119 | Twitch | −0.79 | −0.99 | −0.99 | −1.00 | +0.15 | −1.00 | −0.38 |
| 120 | Akshan | −0.79 | −1.00 | −1.00 | −1.00 | +0.17 | −1.00 | −0.39 |
| 121 | Skarner | −0.80 | −1.00 | −1.00 | −1.00 | −0.11 | – | +0.01 |
| 122 | Lucian | −0.80 | −1.00 | −1.00 | −1.00 | +0.29 | −1.00 | −0.79 |
| 123 | Lee Sin | −0.80 | −1.00 | −1.00 | −1.00 | −0.10 | – | −0.06 |
| 124 | Jinx | −0.80 | −1.00 | −1.00 | −0.98 | +0.14 | −1.00 | −0.46 |
| 125 | Sejuani | −0.80 | −1.00 | −1.00 | −1.00 | −0.28 | – | +0.42 |
| 126 | Maokai | −0.80 | −1.00 | −1.00 | −1.00 | +0.05 | – | −0.56 |
| 127 | Malzahar | −0.80 | −1.00 | −1.00 | −1.00 | +0.14 | −1.00 | −0.49 |
| 128 | Leona | −0.80 | −1.00 | −1.00 | −1.00 | −0.22 | – | +0.20 |
| 129 | Tahm Kench | −0.80 | −1.00 | −1.00 | −1.00 | −0.15 | – | −0.01 |
| 130 | Nunu & Willump | −0.80 | −1.00 | −1.00 | −1.00 | +0.02 | – | −0.52 |
| 131 | Rek'Sai | −0.80 | −1.00 | −1.00 | −1.00 | −0.03 | – | −0.38 |
| 132 | Bel'Veth | −0.81 | −1.00 | −1.00 | −0.93 | −0.17 | – | −0.30 |
| 133 | Zed | −0.81 | −1.00 | −1.00 | −1.00 | −0.17 | – | −0.05 |
| 134 | Zyra | −0.81 | −1.00 | −1.00 | −1.00 | +0.12 | −1.00 | −0.56 |
| 135 | Kayn | −0.81 | −1.00 | −1.00 | −1.00 | −0.15 | – | −0.14 |
| 136 | Swain | −0.81 | −1.00 | −1.00 | −1.00 | +0.16 | −1.00 | −0.71 |
| 137 | Viktor | −0.81 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | −0.23 |
| 138 | Urgot | −0.81 | −1.00 | −1.00 | −1.00 | +0.14 | −1.00 | −0.73 |
| 139 | Sona | −0.81 | −1.00 | −1.00 | −1.00 | +0.12 | −1.00 | −0.66 |
| 140 | Rell | −0.82 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.39 |
| 141 | Veigar | −0.82 | −1.00 | −1.00 | −1.00 | −0.09 | −1.00 | −0.04 |
| 142 | Zoe | −0.82 | −1.00 | −0.99 | −1.00 | +0.03 | −1.00 | −0.49 |
| 143 | Nidalee | −0.82 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.50 |
| 144 | Rumble | −0.82 | −1.00 | −1.00 | −1.00 | −0.07 | – | −0.47 |
| 145 | Katarina | −0.82 | −1.00 | −1.00 | −1.00 | −0.15 | – | −0.28 |
| 146 | Fiddlesticks | −0.82 | −1.00 | −1.00 | −1.00 | −0.20 | −1.00 | +0.21 |
| 147 | Talon | −0.82 | −1.00 | −1.00 | −1.00 | −0.12 | – | −0.42 |
| 148 | LeBlanc | −0.82 | −1.00 | −1.00 | −1.00 | +0.09 | −1.00 | −0.71 |
| 149 | Karthus | −0.83 | −1.00 | −1.00 | −1.00 | −0.13 | −1.00 | −0.13 |
| 150 | Amumu | −0.83 | −1.00 | −1.00 | −1.00 | −0.35 | – | +0.17 |
| 151 | Zeri | −0.83 | −0.97 | −1.00 | −1.00 | −0.13 | −0.95 | −0.41 |
| 152 | Kled | −0.83 | −1.00 | −1.00 | −1.00 | −0.16 | – | −0.42 |
| 153 | Brand | −0.83 | −0.98 | −0.98 | −1.00 | −0.07 | −1.00 | −0.61 |
| 154 | Qiyana | −0.84 | −1.00 | −1.00 | −1.00 | −0.21 | – | −0.51 |
| 155 | Locke | −0.84 | −1.00 | −1.00 | −1.00 | −0.10 | – | −0.84 |
| 156 | Dr. Mundo | −0.84 | −1.00 | −1.00 | −1.00 | −0.35 | – | −0.11 |
| 157 | Taliyah | −0.84 | −1.00 | −1.00 | −1.00 | −0.13 | −1.00 | −0.49 |
| 158 | Vi | −0.85 | −1.00 | −1.00 | −1.00 | −0.23 | – | −0.56 |
| 159 | Naafiri | −0.85 | −1.00 | −1.00 | −1.00 | −0.24 | – | −0.58 |
| 160 | Senna | −0.85 | −1.00 | −1.00 | −1.00 | −0.27 | −1.00 | −0.28 |
| 161 | Cho'Gath | −0.86 | −1.00 | −1.00 | −0.97 | −0.25 | – | −0.79 |
| 162 | Pyke | −0.86 | −1.00 | −1.00 | −1.00 | −0.26 | – | −0.66 |
| 163 | Vladimir | −0.86 | −1.00 | −1.00 | −1.00 | −0.25 | −1.00 | −0.42 |
| 164 | Nautilus | −0.86 | −1.00 | −1.00 | −1.00 | −0.28 | −1.00 | −0.34 |
| 165 | Caitlyn | −0.86 | −1.00 | −1.00 | −1.00 | −0.34 | −1.00 | −0.23 |
| 166 | Corki | −0.86 | −1.00 | −1.00 | −1.00 | −0.16 | −1.00 | −0.79 |
| 167 | Soraka | −0.87 | −1.00 | −1.00 | −1.00 | −0.19 | −1.00 | −0.77 |
| 168 | Akali | −0.87 | −1.00 | −1.00 | −1.00 | −0.36 | – | −0.53 |
| 169 | Renata Glasc | −0.87 | −1.00 | −1.00 | −1.00 | −0.16 | −1.00 | −0.88 |
| 170 | Blitzcrank | −0.87 | −1.00 | −1.00 | −1.00 | −0.36 | −1.00 | −0.36 |
| 171 | Ekko | −0.87 | −1.00 | −1.00 | −1.00 | −0.35 | – | −0.68 |
| 172 | Draven | −0.88 | −1.00 | −1.00 | −1.00 | −0.33 | −1.00 | −0.62 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Gwen's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Gwen's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Gwen` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Sivir (net +0.72)

- **0.44** range: Sivir's basic attacks reach 350 units farther than Gwen's (500 vs 150 attack range). Gwen closes the gap with Skip 'n Slash. (Sivir basic attacks → Gwen basic attacks)
- **0.28** spell shield: Spell Shield's spell shield blocks part of Gwen's Needlework. Spell shield for 1.5 s, long enough to use ahead of Needlework. A spell shield blocks only the first enemy ability that reaches it. Spell shield blocks only one needle. (Sivir E Spell Shield → Gwen R Needlework)

#### 2. Kayle (net +0.48)

- **0.36** range: Kayle's basic attacks reach 475 units farther than Gwen's (625 vs 150 attack range). Gwen closes the gap with Skip 'n Slash. (Kayle basic attacks → Gwen basic attacks)
- **0.28** invulnerable: Divine Judgment makes Kayle invulnerable to Gwen's Needlework (its crowd control still applies). Invulnerable for 2.5 s, long enough to use ahead of Needlework. (Kayle R Divine Judgment → Gwen R Needlework)
- Watch out: Hallowed Mist makes Gwen untargetable, dodging Kayle's Starfire Spellblade.

#### 3. Twitch (net +0.43)

- **0.43** range: Twitch's basic attacks reach 400 units farther than Gwen's (550 vs 150 attack range). Gwen closes the gap with Skip 'n Slash. (Twitch basic attacks → Gwen basic attacks)

#### 4. Xayah (net +0.37)

- **0.48** untargetable: Featherstorm makes Xayah untargetable, dodging Gwen's Needlework. Untargetable for 1.5 s, long enough to use ahead of Needlework. (Xayah R Featherstorm → Gwen R Needlework)
- **0.36** range: Xayah's basic attacks reach 375 units farther than Gwen's (525 vs 150 attack range). Gwen closes the gap with Skip 'n Slash. (Xayah basic attacks → Gwen basic attacks)
- Watch out: Hallowed Mist makes Gwen untargetable, dodging Xayah's Featherstorm.

#### 5. Kai'Sa (net +0.36)

- **0.36** range: Kai'Sa's basic attacks reach 375 units farther than Gwen's (525 vs 150 attack range). Gwen closes the gap with Skip 'n Slash. (Kai'Sa basic attacks → Gwen basic attacks)

#### 6. Yunara (net +0.36)

- **0.36** range: Yunara's basic attacks reach 425 units farther than Gwen's (575 vs 150 attack range). Gwen closes the gap with Skip 'n Slash. (Yunara basic attacks → Gwen basic attacks)

#### 7. Aurora (net +0.35)

- **0.48** untargetable: Between Worlds makes Aurora untargetable, dodging Gwen's Needlework. Untargetable for 0.4 s; Needlework takes 0.31 s to land, enough to react. Does not destroy inbound projectiles. (Aurora R Between Worlds → Gwen R Needlework)
- **0.29** range: Aurora's basic attacks reach 400 units farther than Gwen's (550 vs 150 attack range). Gwen closes the gap with Skip 'n Slash. (Aurora basic attacks → Gwen basic attacks)
- Watch out: Hallowed Mist makes Gwen untargetable, dodging Aurora's Between Worlds.

#### 8. Yuumi (net +0.30)

- **0.55** untargetable: You and Me! makes Yuumi untargetable, dodging Gwen's Needlework. Untargetable for ?; Needlework takes 0.31 s to land, enough to react. Does not destroy inbound projectiles, special cased to be targetable to turrets. (Yuumi W You and Me! → Gwen R Needlework)
- **0.30** range: Yuumi's basic attacks reach 275 units farther than Gwen's (425 vs 150 attack range). Gwen closes the gap with Skip 'n Slash. (Yuumi basic attacks → Gwen basic attacks)
- Watch out: Hallowed Mist makes Gwen untargetable, dodging Yuumi's Final Chapter.

#### 9. Samira (net +0.26)

- **0.55** projectile block: Blade Whirl blocks Gwen's Needlework, a projectile. Blade Whirl for 0.75 s; Needlework takes 0.31 s to land, enough to react. (Samira W Blade Whirl → Gwen R Needlework)
- **0.28** range: Samira's basic attacks reach 350 units farther than Gwen's (500 vs 150 attack range). Gwen closes the gap with Skip 'n Slash. (Samira basic attacks → Gwen basic attacks)
- Watch out: Hallowed Mist makes Gwen untargetable, dodging Samira's Wild Rush.

#### 10. Vladimir (net +0.25)

- **0.55** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Gwen's Needlework. Untargetable for 2 s, long enough to use ahead of Needlework. (Vladimir W Sanguine Pool → Gwen R Needlework)
- **0.16** range: Vladimir's basic attacks reach 300 units farther than Gwen's (450 vs 150 attack range). Gwen closes the gap with Skip 'n Slash. (Vladimir basic attacks → Gwen basic attacks)
- Watch out: Hallowed Mist makes Gwen untargetable, dodging Vladimir's Hemoplague.

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Sivir | +0.72 | 0.72 | 0.00 |  |
| 2 | Kayle | +0.48 | 0.64 | 0.16 |  |
| 3 | Twitch | +0.43 | 0.43 | 0.00 |  |
| 4 | Xayah | +0.37 | 0.84 | 0.47 |  |
| 5 | Kai'Sa | +0.36 | 0.36 | 0.00 |  |
| 6 | Yunara | +0.36 | 0.36 | 0.00 |  |
| 7 | Aurora | +0.35 | 0.77 | 0.42 |  |
| 8 | Yuumi | +0.30 | 0.85 | 0.55 |  |
| 9 | Samira | +0.26 | 0.83 | 0.57 | projectile block (Blade Whirl) |
| 10 | Vladimir | +0.25 | 0.71 | 0.46 |  |
| 11 | Master Yi | +0.21 | 0.69 | 0.48 |  |
| 12 | Twisted Fate | +0.15 | 0.40 | 0.25 |  |
| 13 | Kindred | +0.14 | 0.44 | 0.30 |  |
| 14 | Teemo | +0.10 | 0.79 | 0.69 | blind (Blinding Dart) |
| 15 | Fiora | +0.09 | 0.60 | 0.51 |  |
| 16 | Bard | +0.02 | 0.89 | 0.87 |  |
| 17 | Mel | +0.02 | 0.82 | 0.80 | projectile block (Rebuttal) |
| 18 | Tryndamere | 0.00 | 0.00 | 0.00 |  |
| 19 | Nidalee | -0.02 | 0.28 | 0.30 |  |
| 20 | Kog'Maw | -0.03 | 0.25 | 0.28 |  |
| 21 | Jinx | -0.04 | 0.67 | 0.71 | dash stop (Flame Chompers!) |
| 22 | Zilean | -0.04 | 0.32 | 0.36 |  |
| 23 | Lulu | -0.05 | 0.70 | 0.75 |  |
| 24 | Milio | -0.05 | 0.46 | 0.51 |  |
| 25 | Zed | -0.06 | 0.48 | 0.54 |  |
| 26 | Lissandra | -0.07 | 0.87 | 0.94 |  |
| 27 | Kayn | -0.08 | 0.55 | 0.63 |  |
| 28 | Nasus | -0.08 | 0.36 | 0.44 |  |
| 29 | Singed | -0.09 | 0.57 | 0.66 |  |
| 30 | Vex | -0.10 | 0.60 | 0.70 |  |
| 31 | Quinn | -0.10 | 0.36 | 0.46 |  |
| 32 | Zeri | -0.11 | 0.44 | 0.55 |  |
| 33 | Olaf | -0.14 | 0.14 | 0.28 |  |
| 34 | Miss Fortune | -0.15 | 0.32 | 0.47 |  |
| 35 | Dr. Mundo | -0.16 | 0.00 | 0.16 |  |
| 36 | Akshan | -0.23 | 0.32 | 0.55 |  |
| 37 | Corki | -0.23 | 0.32 | 0.55 |  |
| 38 | Malzahar | -0.24 | 0.45 | 0.69 |  |
| 39 | Braum | -0.25 | 0.55 | 0.80 | projectile block (Unbreakable) |
| 40 | Viktor | -0.26 | 0.66 | 0.92 |  |
| 41 | LeBlanc | -0.28 | 0.21 | 0.49 |  |
| 42 | Kalista | -0.29 | 0.39 | 0.68 |  |
| 43 | Zoe | -0.29 | 0.32 | 0.61 |  |
| 44 | Veigar | -0.30 | 0.59 | 0.89 |  |
| 45 | Vayne | -0.30 | 0.43 | 0.73 |  |
| 46 | Udyr | -0.32 | 0.14 | 0.46 |  |
| 47 | Shaco | -0.34 | 0.55 | 0.89 |  |
| 48 | Lucian | -0.34 | 0.34 | 0.68 |  |
| 49 | Taric | -0.34 | 0.00 | 0.34 |  |
| 50 | Yasuo | -0.35 | 0.55 | 0.90 | projectile block (Wind Wall) |
| 51 | Katarina | -0.35 | 0.12 | 0.47 |  |
| 52 | Hwei | -0.36 | 0.63 | 0.99 | dash stop (Grim Visage) |
| 53 | Smolder | -0.37 | 0.32 | 0.69 |  |
| 54 | Karthus | -0.37 | 0.18 | 0.55 |  |
| 55 | Ahri | -0.38 | 0.60 | 0.98 |  |
| 56 | Ezreal | -0.38 | 0.32 | 0.70 |  |
| 57 | Jayce | -0.38 | 0.28 | 0.66 |  |
| 58 | Soraka | -0.38 | 0.27 | 0.65 |  |
| 59 | Ryze | -0.39 | 0.24 | 0.63 |  |
| 60 | Varus | -0.41 | 0.39 | 0.80 |  |
| 61 | Pantheon | -0.43 | 0.28 | 0.71 |  |
| 62 | Vel'Koz | -0.43 | 0.25 | 0.68 |  |
| 63 | Yorick | -0.43 | 0.00 | 0.43 |  |
| 64 | Fizz | -0.44 | 0.55 | 0.99 |  |
| 65 | Ashe | -0.44 | 0.36 | 0.80 |  |
| 66 | Elise | -0.44 | 0.32 | 0.76 |  |
| 67 | Caitlyn | -0.45 | 0.36 | 0.81 |  |
| 68 | Shen | -0.45 | 0.36 | 0.81 |  |
| 69 | Nilah | -0.46 | 0.42 | 0.88 |  |
| 70 | Kennen | -0.46 | 0.29 | 0.75 |  |
| 71 | Xerath | -0.46 | 0.25 | 0.71 |  |
| 72 | Cassiopeia | -0.47 | 0.60 | 1.07 |  |
| 73 | Sion | -0.47 | 0.14 | 0.61 |  |
| 74 | Sona | -0.48 | 0.41 | 0.89 |  |
| 75 | Graves | -0.48 | 0.22 | 0.70 |  |
| 76 | Karma | -0.48 | 0.21 | 0.69 |  |
| 77 | Kha'Zix | -0.48 | 0.00 | 0.48 |  |
| 78 | Morgana | -0.49 | 0.32 | 0.81 |  |
| 79 | Jax | -0.50 | 0.38 | 0.88 |  |
| 80 | Draven | -0.52 | 0.36 | 0.88 |  |
| 81 | Lux | -0.52 | 0.29 | 0.81 |  |
| 82 | Sylas | -0.52 | 0.00 | 0.52 |  |
| 83 | Ivern | -0.53 | 0.18 | 0.71 |  |
| 84 | Garen | -0.53 | 0.15 | 0.68 |  |
| 85 | Camille | -0.54 | 0.51 | 1.05 |  |
| 86 | Tristana | -0.54 | 0.36 | 0.90 |  |
| 87 | Heimerdinger | -0.55 | 0.26 | 0.81 |  |
| 88 | Rumble | -0.55 | 0.00 | 0.55 |  |
| 89 | Rek'Sai | -0.56 | 0.55 | 1.11 |  |
| 90 | Janna | -0.56 | 0.36 | 0.92 |  |
| 91 | Warwick | -0.56 | 0.27 | 0.83 |  |
| 92 | Gangplank | -0.57 | 0.11 | 0.68 |  |
| 93 | Rengar | -0.57 | 0.11 | 0.68 |  |
| 94 | Poppy | -0.60 | 0.50 | 1.10 | dash stop (Steadfast Presence) |
| 95 | Aatrox | -0.60 | 0.00 | 0.60 |  |
| 96 | Brand | -0.62 | 0.22 | 0.84 |  |
| 97 | Senna | -0.63 | 0.32 | 0.95 |  |
| 98 | Annie | -0.63 | 0.22 | 0.85 |  |
| 99 | Kassadin | -0.65 | 0.00 | 0.65 |  |
| 100 | Talon | -0.65 | 0.00 | 0.65 |  |
| 101 | Jhin | -0.66 | 0.27 | 0.93 |  |
| 102 | Aphelios | -0.67 | 0.44 | 1.11 |  |
| 103 | Aurelion Sol | -0.67 | 0.22 | 0.89 |  |
| 104 | Wukong | -0.67 | 0.00 | 0.67 |  |
| 105 | Ziggs | -0.69 | 0.27 | 0.96 |  |
| 106 | Bel'Veth | -0.69 | 0.00 | 0.69 |  |
| 107 | Renekton | -0.69 | 0.00 | 0.69 |  |
| 108 | Azir | -0.70 | 0.27 | 0.97 |  |
| 109 | Swain | -0.70 | 0.20 | 0.90 |  |
| 110 | Fiddlesticks | -0.70 | 0.18 | 0.88 |  |
| 111 | Lillia | -0.70 | 0.10 | 0.80 |  |
| 112 | Mordekaiser | -0.70 | 0.09 | 0.79 |  |
| 113 | Illaoi | -0.70 | 0.00 | 0.70 |  |
| 114 | Gnar | -0.71 | 0.31 | 1.02 |  |
| 115 | Orianna | -0.71 | 0.25 | 0.96 |  |
| 116 | Maokai | -0.72 | 0.55 | 1.27 |  |
| 117 | Syndra | -0.73 | 0.22 | 0.95 |  |
| 118 | Renata Glasc | -0.75 | 0.38 | 1.13 |  |
| 119 | Anivia | -0.76 | 0.24 | 1.00 |  |
| 120 | Nocturne | -0.78 | 0.28 | 1.06 |  |
| 121 | Seraphine | -0.80 | 0.27 | 1.07 |  |
| 122 | Lee Sin | -0.80 | 0.00 | 0.80 |  |
| 123 | Alistar | -0.81 | 0.11 | 0.92 |  |
| 124 | Shyvana | -0.81 | 0.00 | 0.81 |  |
| 125 | Evelynn | -0.82 | 0.55 | 1.37 |  |
| 126 | Thresh | -0.82 | 0.18 | 1.00 |  |
| 127 | Nunu & Willump | -0.82 | 0.17 | 0.99 |  |
| 128 | Riven | -0.82 | 0.00 | 0.82 |  |
| 129 | Zyra | -0.83 | 0.24 | 1.07 |  |
| 130 | Neeko | -0.84 | 0.22 | 1.06 |  |
| 131 | Zac | -0.87 | 0.40 | 1.27 | dash stop (Stretching Strikes) |
| 132 | Skarner | -0.87 | 0.07 | 0.94 |  |
| 133 | Irelia | -0.87 | 0.00 | 0.87 |  |
| 134 | Locke | -0.87 | 0.00 | 0.87 |  |
| 135 | Rammus | -0.88 | 0.36 | 1.24 |  |
| 136 | Cho'Gath | -0.88 | 0.00 | 0.88 |  |
| 137 | Sett | -0.89 | 0.00 | 0.89 |  |
| 138 | Nami | -0.90 | 0.22 | 1.12 |  |
| 139 | Akali | -0.90 | 0.00 | 0.90 |  |
| 140 | Naafiri | -0.90 | 0.00 | 0.90 |  |
| 141 | Diana | -0.91 | 0.00 | 0.91 |  |
| 142 | Xin Zhao | -0.93 | 0.24 | 1.17 |  |
| 143 | Malphite | -0.95 | 0.24 | 1.19 |  |
| 144 | Trundle | -0.95 | 0.00 | 0.95 |  |
| 145 | Blitzcrank | -0.96 | 0.00 | 0.96 |  |
| 146 | Darius | -0.96 | 0.00 | 0.96 |  |
| 147 | Kled | -1.00 | 0.22 | 1.22 |  |
| 148 | Ambessa | -1.00 | 0.00 | 1.00 |  |
| 149 | Amumu | -1.01 | 0.19 | 1.20 |  |
| 150 | Galio | -1.02 | 0.00 | 1.02 |  |
| 151 | Urgot | -1.04 | 0.13 | 1.17 |  |
| 152 | Rakan | -1.06 | 0.11 | 1.17 |  |
| 153 | Yone | -1.08 | 0.19 | 1.27 |  |
| 154 | Zaahen | -1.10 | 0.14 | 1.24 |  |
| 155 | Nautilus | -1.10 | 0.00 | 1.10 |  |
| 156 | Taliyah | -1.12 | 0.25 | 1.37 |  |
| 157 | Leona | -1.16 | 0.00 | 1.16 |  |
| 158 | Ekko | -1.17 | 0.00 | 1.17 |  |
| 159 | Qiyana | -1.18 | 0.00 | 1.18 |  |
| 160 | Volibear | -1.19 | 0.00 | 1.19 |  |
| 161 | Tahm Kench | -1.20 | 0.00 | 1.20 |  |
| 162 | Vi | -1.22 | 0.00 | 1.22 |  |
| 163 | Hecarim | -1.23 | 0.00 | 1.23 |  |
| 164 | Gragas | -1.24 | 0.00 | 1.24 |  |
| 165 | Jarvan IV | -1.24 | 0.00 | 1.24 |  |
| 166 | Pyke | -1.25 | 0.00 | 1.25 |  |
| 167 | Sejuani | -1.29 | 0.00 | 1.29 |  |
| 168 | Viego | -1.34 | 0.00 | 1.34 |  |
| 169 | Rell | -1.36 | 0.00 | 1.36 |  |
| 170 | Briar | -1.37 | 0.00 | 1.37 |  |
| 171 | Ornn | -1.43 | 0.00 | 1.43 |  |
| 172 | K'Sante | -1.47 | 0.00 | 1.47 |  |

# Counters to Yone (patch 26.23)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Yone: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Yone wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Yone --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Kayle | +0.95 | +1.00 | +1.00 | +1.00 | +0.70 | +1.00 | +0.81 |
| 2 | Sivir | +0.87 | +1.00 | +1.00 | +1.00 | +0.21 | +1.00 | +0.70 |
| 3 | Senna | +0.85 | +1.00 | +1.00 | +1.00 | +0.34 | +1.00 | −0.06 |
| 4 | K'Sante | +0.85 | +1.00 | +1.00 | +1.00 | +0.22 | +1.00 | +0.25 |
| 5 | Morgana | +0.84 | +1.00 | +1.00 | +1.00 | +0.05 | +1.00 | +0.68 |
| 6 | Zilean | +0.84 | +1.00 | +1.00 | +1.00 | +0.23 | +1.00 | +0.13 |
| 7 | Lulu | +0.84 | +1.00 | +1.00 | +1.00 | +0.24 | +1.00 | +0.10 |
| 8 | Gnar | +0.83 | +1.00 | +1.00 | +1.00 | +0.29 | +1.00 | −0.20 |
| 9 | Teemo | +0.83 | +1.00 | +1.00 | +1.00 | +0.24 | +0.89 | +0.10 |
| 10 | Poppy | +0.83 | +1.00 | +1.00 | +1.00 | +0.15 | – | +0.48 |
| 11 | Vayne | +0.83 | +1.00 | +1.00 | +0.65 | +0.36 | +1.00 | +0.87 |
| 12 | Draven | +0.83 | +1.00 | +1.00 | +1.00 | +0.23 | +1.00 | −0.18 |
| 13 | Malphite | +0.82 | +1.00 | +1.00 | +1.00 | +0.08 | – | +0.52 |
| 14 | Yorick | +0.82 | +1.00 | +1.00 | +1.00 | −0.07 | – | +0.91 |
| 15 | Nocturne | +0.82 | +1.00 | +1.00 | +1.00 | −0.10 | – | +1.00 |
| 16 | Darius | +0.81 | +1.00 | +1.00 | +1.00 | +0.16 | – | +0.20 |
| 17 | Shyvana | +0.81 | +1.00 | +1.00 | +1.00 | +0.12 | – | +0.25 |
| 18 | Heimerdinger | +0.81 | +1.00 | +0.95 | +1.00 | +0.23 | +1.00 | −0.20 |
| 19 | Nasus | +0.81 | +1.00 | +1.00 | +1.00 | −0.03 | – | +0.70 |
| 20 | Gangplank | +0.81 | +1.00 | +1.00 | +1.00 | −0.01 | – | +0.53 |
| 21 | Garen | +0.80 | +1.00 | +1.00 | +1.00 | +0.12 | – | +0.09 |
| 22 | Olaf | +0.80 | +1.00 | +1.00 | +1.00 | −0.07 | – | +0.61 |
| 23 | Jax | +0.80 | +1.00 | +1.00 | +1.00 | +0.01 | – | +0.35 |
| 24 | Trundle | +0.80 | +1.00 | +1.00 | +1.00 | −0.07 | – | +0.54 |
| 25 | Alistar | +0.79 | +1.00 | +1.00 | +1.00 | +0.09 | – | +0.03 |
| 26 | Ivern | +0.79 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | −0.13 |
| 27 | Fiora | +0.79 | +1.00 | +1.00 | +1.00 | +0.08 | – | +0.00 |
| 28 | Graves | +0.79 | +1.00 | +1.00 | +1.00 | +0.15 | +1.00 | −0.65 |
| 29 | Taric | +0.79 | +1.00 | +1.00 | +1.00 | +0.04 | – | +0.07 |
| 30 | Sett | +0.79 | +1.00 | +1.00 | +1.00 | +0.05 | – | +0.04 |
| 31 | Pantheon | +0.78 | +1.00 | +1.00 | +1.00 | +0.09 | – | −0.24 |
| 32 | Braum | +0.77 | +1.00 | +1.00 | +1.00 | −0.07 | – | +0.11 |
| 33 | Dr. Mundo | +0.77 | +1.00 | +1.00 | +1.00 | −0.15 | – | +0.32 |
| 34 | Tryndamere | +0.77 | +1.00 | +1.00 | +1.00 | −0.11 | – | +0.16 |
| 35 | Warwick | +0.77 | +1.00 | +1.00 | +1.00 | +0.04 | – | −0.29 |
| 36 | Kled | +0.77 | +1.00 | +1.00 | +1.00 | −0.10 | – | +0.07 |
| 37 | Xin Zhao | +0.76 | +1.00 | +1.00 | +1.00 | +0.07 | – | −0.49 |
| 38 | Volibear | +0.76 | +1.00 | +1.00 | +1.00 | −0.00 | – | −0.36 |
| 39 | Illaoi | +0.76 | +1.00 | +1.00 | +1.00 | +0.03 | – | −0.50 |
| 40 | Renekton | +0.75 | +1.00 | +1.00 | +1.00 | −0.05 | – | −0.34 |
| 41 | Wukong | +0.75 | +1.00 | +1.00 | +1.00 | −0.29 | – | +0.31 |
| 42 | Aatrox | +0.74 | +1.00 | +1.00 | +1.00 | −0.11 | – | −0.35 |
| 43 | Yasuo | +0.72 | +0.92 | +0.93 | +0.87 | +0.03 | – | +0.18 |
| 44 | Karma | +0.72 | +1.00 | +1.00 | +0.45 | +0.14 | +1.00 | +0.21 |
| 45 | Aphelios | +0.72 | +1.00 | +1.00 | +0.79 | +0.26 | +0.38 | −0.36 |
| 46 | Kog'Maw | +0.71 | +0.47 | +1.00 | +1.00 | +0.44 | +0.47 | +0.52 |
| 47 | Twisted Fate | +0.70 | +1.00 | +1.00 | +0.39 | +0.15 | +1.00 | −0.08 |
| 48 | Milio | +0.59 | +0.73 | +0.72 | +0.54 | +0.35 | +0.84 | −0.27 |
| 49 | Xayah | +0.59 | −0.17 | +1.00 | +1.00 | +0.32 | +1.00 | +0.69 |
| 50 | Cho'Gath | +0.58 | +1.00 | +0.25 | +1.00 | −0.01 | – | +0.19 |
| 51 | Ambessa | +0.58 | +1.00 | +0.45 | +0.45 | +0.15 | – | +0.94 |
| 52 | Gwen | +0.57 | +1.00 | +1.00 | −0.04 | −0.05 | – | +0.68 |
| 53 | Sion | +0.57 | +1.00 | +0.99 | +0.00 | −0.04 | – | +0.44 |
| 54 | Ahri | +0.54 | +0.94 | +0.94 | −0.09 | +0.08 | +0.67 | +0.22 |
| 55 | Annie | +0.52 | +0.14 | +1.00 | +0.57 | +0.14 | +1.00 | −0.02 |
| 56 | Cassiopeia | +0.50 | +0.88 | −0.06 | +1.00 | +0.35 | +0.45 | −0.07 |
| 57 | Sona | +0.46 | +1.00 | +1.00 | −0.24 | +0.15 | −0.24 | +0.10 |
| 58 | Quinn | +0.42 | +1.00 | +1.00 | −1.00 | +0.15 | +1.00 | +0.03 |
| 59 | Thresh | +0.39 | −0.17 | +1.00 | +1.00 | −0.05 | +0.00 | −0.07 |
| 60 | Hwei | +0.39 | −0.17 | +0.59 | +0.78 | +0.12 | +0.93 | +0.33 |
| 61 | Neeko | +0.33 | +0.60 | +0.42 | −0.04 | +0.21 | +0.44 | +0.17 |
| 62 | Master Yi | +0.31 | +0.00 | +0.95 | +0.00 | +0.07 | – | +0.60 |
| 63 | Ezreal | +0.30 | −0.24 | +0.92 | +0.49 | +0.12 | +0.37 | −0.44 |
| 64 | Kai'Sa | +0.30 | −0.00 | −0.00 | +1.00 | −0.06 | +1.00 | +0.17 |
| 65 | Jarvan IV | +0.27 | +1.00 | −1.00 | +1.00 | +0.09 | – | +0.52 |
| 66 | Diana | +0.22 | +1.00 | −1.00 | +1.00 | +0.10 | – | −0.26 |
| 67 | Ashe | +0.20 | +1.00 | −0.24 | −0.24 | +0.43 | −0.24 | +0.35 |
| 68 | Jinx | +0.20 | +0.92 | +0.90 | −1.00 | +0.05 | −0.57 | −0.19 |
| 69 | Janna | +0.17 | +0.17 | +0.17 | +0.17 | +0.29 | +0.17 | −0.11 |
| 70 | Irelia | +0.17 | −0.11 | −0.11 | +1.00 | −0.02 | – | +0.12 |
| 71 | Rakan | +0.14 | −0.56 | +0.90 | +0.42 | −0.01 | −0.56 | +0.55 |
| 72 | Corki | +0.11 | −0.24 | +1.00 | −1.00 | +0.30 | +1.00 | −0.56 |
| 73 | Shen | +0.10 | +0.53 | −1.00 | +1.00 | +0.01 | – | +0.12 |
| 74 | Smolder | +0.07 | −0.17 | +0.82 | −1.00 | +0.18 | +0.90 | −0.14 |
| 75 | Elise | +0.02 | +1.00 | +0.04 | −1.00 | +0.14 | −0.70 | +0.19 |
| 76 | Aurora | −0.00 | +1.00 | +0.00 | −1.00 | +0.20 | −1.00 | +0.35 |
| 77 | Zaahen | −0.01 | +0.05 | +0.77 | −1.00 | +0.08 | – | −0.43 |
| 78 | Caitlyn | −0.03 | +0.54 | +0.52 | −1.00 | +0.32 | −1.00 | −0.83 |
| 79 | Twitch | −0.03 | −0.07 | −0.07 | −0.07 | +0.19 | −0.07 | −0.18 |
| 80 | Brand | −0.05 | −0.05 | −0.04 | +0.35 | +0.07 | −1.00 | −0.07 |
| 81 | Mordekaiser | −0.07 | −0.45 | −0.21 | +0.51 | −0.01 | – | +0.00 |
| 82 | Anivia | −0.09 | +0.04 | −0.50 | +0.26 | −0.16 | +0.07 | −0.14 |
| 83 | Nami | −0.09 | +0.52 | −0.06 | −0.81 | +0.09 | −0.54 | −0.05 |
| 84 | Nilah | −0.10 | +0.06 | −1.00 | +0.53 | +0.16 | – | +0.34 |
| 85 | Orianna | −0.11 | −1.00 | −0.24 | +1.00 | +0.23 | −0.24 | −0.12 |
| 86 | Tristana | −0.13 | −1.00 | +0.00 | +0.01 | +0.19 | +1.00 | −0.22 |
| 87 | Riven | −0.14 | −0.52 | −1.00 | +1.00 | +0.23 | – | +0.47 |
| 88 | Udyr | −0.17 | +1.00 | −1.00 | −1.00 | +0.00 | – | +0.99 |
| 89 | Kindred | −0.18 | −0.24 | −0.24 | −1.00 | +0.26 | +1.00 | +0.01 |
| 90 | Yunara | −0.19 | −1.00 | −1.00 | +1.00 | +0.41 | +0.61 | −0.27 |
| 91 | Syndra | −0.20 | −1.00 | −1.00 | +1.00 | +0.07 | +1.00 | −0.15 |
| 92 | Kennen | −0.20 | −1.00 | −1.00 | +1.00 | −0.03 | +1.00 | −0.01 |
| 93 | Akshan | −0.22 | −0.17 | −0.17 | −1.00 | +0.17 | +0.51 | −0.18 |
| 94 | Vex | −0.24 | −0.05 | −1.00 | +0.57 | +0.07 | −1.00 | +0.00 |
| 95 | Zed | −0.24 | +0.00 | −1.00 | +0.00 | −0.06 | – | +0.79 |
| 96 | Bel'Veth | −0.26 | −0.53 | −1.00 | +0.59 | +0.01 | – | +0.51 |
| 97 | Zeri | −0.27 | −1.00 | +1.00 | −1.00 | +0.08 | −1.00 | +0.38 |
| 98 | Lux | −0.27 | +0.17 | −0.59 | −1.00 | +0.13 | +0.33 | −0.46 |
| 99 | Varus | −0.30 | −0.17 | −0.86 | −0.17 | +0.15 | −0.17 | −0.17 |
| 100 | Viego | −0.30 | −1.00 | −1.00 | +1.00 | +0.16 | – | +0.12 |
| 101 | Karthus | −0.31 | −1.00 | +0.00 | +0.00 | +0.04 | −0.56 | −0.15 |
| 102 | Briar | −0.31 | −1.00 | −1.00 | +1.00 | +0.05 | – | +0.23 |
| 103 | Camille | −0.32 | −1.00 | −1.00 | +1.00 | −0.02 | – | +0.30 |
| 104 | Mel | −0.32 | −0.12 | −0.59 | −1.00 | +0.18 | +0.36 | −0.15 |
| 105 | Kayn | −0.33 | −1.00 | −1.00 | +1.00 | +0.07 | – | −0.09 |
| 106 | Zoe | −0.33 | −1.00 | −0.19 | +0.20 | +0.19 | −1.00 | −0.07 |
| 107 | Kalista | −0.35 | −1.00 | −0.87 | +0.00 | +0.14 | +1.00 | −0.09 |
| 108 | Bard | −0.36 | −0.45 | −0.45 | −1.00 | +0.15 | +0.48 | −0.09 |
| 109 | Vi | −0.37 | −1.00 | −1.00 | +1.00 | −0.09 | – | −0.40 |
| 110 | Jayce | −0.37 | −0.56 | −1.00 | −0.04 | +0.20 | – | +0.63 |
| 111 | Lee Sin | −0.38 | −1.00 | +0.02 | −0.49 | +0.05 | – | −0.02 |
| 112 | Ryze | −0.38 | −0.13 | −0.13 | −1.00 | +0.12 | −1.00 | −0.69 |
| 113 | Seraphine | −0.40 | −0.07 | −0.53 | −1.00 | +0.22 | −0.56 | −0.53 |
| 114 | Samira | −0.42 | −1.00 | −1.00 | +0.41 | +0.01 | +0.01 | −0.10 |
| 115 | Renata Glasc | −0.48 | −0.17 | −1.00 | −1.00 | +0.29 | −0.01 | −0.60 |
| 116 | Ziggs | −0.51 | +0.12 | −1.00 | −1.00 | +0.25 | −1.00 | −0.48 |
| 117 | Malzahar | −0.53 | +0.11 | −0.97 | −1.00 | +0.04 | −1.00 | −0.46 |
| 118 | Vel'Koz | −0.56 | −0.04 | −1.00 | −1.00 | +0.16 | −1.00 | −0.39 |
| 119 | Lucian | −0.56 | −1.00 | −1.00 | −1.00 | +0.11 | +1.00 | +0.44 |
| 120 | Lissandra | −0.57 | −1.00 | −1.00 | −1.00 | +0.10 | +1.00 | +0.34 |
| 121 | Leona | −0.57 | −1.00 | −0.11 | −1.00 | −0.03 | – | −0.63 |
| 122 | Rell | −0.59 | −1.00 | −1.00 | −1.00 | +0.13 | +1.00 | −0.28 |
| 123 | Zac | −0.61 | −0.24 | −1.00 | −1.00 | −0.30 | – | +0.08 |
| 124 | Soraka | −0.61 | −0.39 | −1.00 | −1.00 | +0.04 | −0.61 | −0.26 |
| 125 | Azir | −0.62 | −1.00 | −1.00 | −0.59 | +0.13 | −0.17 | −0.04 |
| 126 | Zyra | −0.65 | −0.59 | −0.86 | −1.00 | +0.13 | −1.00 | −0.22 |
| 127 | Aurelion Sol | −0.67 | −1.00 | −1.00 | −1.00 | +0.55 | −0.27 | −0.61 |
| 128 | Rengar | −0.69 | −1.00 | −1.00 | −1.00 | +0.37 | – | +0.50 |
| 129 | Jhin | −0.69 | −1.00 | −1.00 | −1.00 | +0.19 | +0.00 | −0.35 |
| 130 | Viktor | −0.71 | −1.00 | −1.00 | −1.00 | +0.12 | −0.17 | −0.17 |
| 131 | Swain | −0.73 | −0.76 | −1.00 | −1.00 | +0.09 | −0.76 | −0.47 |
| 132 | Kha'Zix | −0.74 | −1.00 | −1.00 | −1.00 | +0.00 | – | +0.60 |
| 133 | Hecarim | −0.75 | −1.00 | −1.00 | −1.00 | +0.10 | – | +0.26 |
| 134 | Shaco | −0.75 | −1.00 | −1.00 | −1.00 | +0.11 | – | +0.14 |
| 135 | Kassadin | −0.75 | −1.00 | −1.00 | −1.00 | +0.01 | – | +0.44 |
| 136 | Evelynn | −0.75 | −1.00 | −1.00 | −1.00 | +0.10 | – | +0.14 |
| 137 | Veigar | −0.76 | −0.99 | −0.97 | −1.00 | +0.14 | −0.97 | +0.20 |
| 138 | Miss Fortune | −0.76 | −1.00 | −1.00 | −1.00 | +0.34 | −1.00 | −0.18 |
| 139 | Naafiri | −0.76 | −1.00 | −1.00 | −1.00 | +0.07 | – | +0.13 |
| 140 | Rumble | −0.76 | −1.00 | −1.00 | −1.00 | −0.03 | – | +0.35 |
| 141 | Sylas | −0.76 | −1.00 | −1.00 | −1.00 | +0.05 | – | +0.12 |
| 142 | Ornn | −0.77 | −1.00 | −1.00 | −1.00 | +0.03 | – | +0.05 |
| 143 | Fizz | −0.77 | −1.00 | −1.00 | −1.00 | +0.03 | – | +0.04 |
| 144 | Akali | −0.77 | −1.00 | −1.00 | −1.00 | −0.03 | – | +0.23 |
| 145 | Taliyah | −0.77 | −1.00 | −1.00 | −1.00 | +0.26 | −1.00 | −0.29 |
| 146 | Lillia | −0.78 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | +0.69 |
| 147 | Urgot | −0.78 | −1.00 | −1.00 | −1.00 | +0.21 | −1.00 | −0.23 |
| 148 | Xerath | −0.78 | −1.00 | −1.00 | −1.00 | +0.14 | −1.00 | −0.01 |
| 149 | Maokai | −0.78 | −1.00 | −1.00 | −1.00 | +0.16 | – | −0.58 |
| 150 | Singed | −0.78 | −1.00 | −1.00 | −1.00 | −0.08 | – | +0.12 |
| 151 | Nunu & Willump | −0.79 | −1.00 | −1.00 | −1.00 | −0.06 | – | +0.04 |
| 152 | Rammus | −0.79 | −1.00 | −1.00 | −1.00 | −0.22 | – | +0.51 |
| 153 | Galio | −0.79 | −1.00 | −1.00 | −1.00 | +0.03 | – | −0.28 |
| 154 | Tahm Kench | −0.79 | −1.00 | −1.00 | −1.00 | +0.02 | – | −0.28 |
| 155 | Nautilus | −0.79 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | +0.13 |
| 156 | Talon | −0.80 | −1.00 | −1.00 | −1.00 | −0.08 | – | −0.07 |
| 157 | Yuumi | −0.80 | −1.00 | −1.00 | −1.00 | +0.09 | −1.00 | −0.20 |
| 158 | Amumu | −0.80 | −1.00 | −1.00 | −1.00 | −0.13 | – | +0.03 |
| 159 | Nidalee | −0.80 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | −0.21 |
| 160 | Sejuani | −0.80 | −1.00 | −1.00 | −1.00 | −0.09 | – | −0.11 |
| 161 | Locke | −0.80 | −1.00 | −1.00 | −1.00 | −0.04 | – | −0.30 |
| 162 | Vladimir | −0.80 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | +0.04 |
| 163 | Katarina | −0.81 | −1.00 | −1.00 | −1.00 | −0.12 | – | −0.13 |
| 164 | LeBlanc | −0.81 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | +0.02 |
| 165 | Ekko | −0.81 | −1.00 | −1.00 | −1.00 | −0.17 | – | +0.00 |
| 166 | Fiddlesticks | −0.81 | −1.00 | −1.00 | −1.00 | −0.02 | −1.00 | −0.17 |
| 167 | Skarner | −0.82 | −1.00 | −1.00 | −1.00 | −0.05 | – | −0.53 |
| 168 | Blitzcrank | −0.82 | −1.00 | −1.00 | −1.00 | −0.11 | −1.00 | +0.01 |
| 169 | Gragas | −0.82 | −1.00 | −1.00 | −1.00 | −0.11 | −1.00 | −0.05 |
| 170 | Pyke | −0.82 | −1.00 | −1.00 | −1.00 | −0.16 | −1.00 | +0.00 |
| 171 | Qiyana | −0.83 | −1.00 | −1.00 | −1.00 | −0.18 | – | −0.32 |
| 172 | Rek'Sai | −0.85 | −1.00 | −1.00 | −1.00 | −0.18 | – | −0.76 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Yone's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Yone's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Yone` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Udyr (net +1.40)

- **1.00** cc immunity: Blazing Stampede makes Udyr immune to Yone's Fate Sealed (airborne, knockdown, stun). Immune for 1.5 s, long enough to use ahead of Fate Sealed. (Udyr E Blazing Stampede → Yone R Fate Sealed)
- **0.80** cc immunity: Blazing Stampede makes Udyr immune to Yone's Mortal Steel (airborne). Immune for 1.5 s, long enough to use ahead of Mortal Steel. (Udyr E Blazing Stampede → Yone Q Mortal Steel)

#### 2. Morgana (net +1.36)

- **1.00** cc immunity: Black Shield makes Morgana immune to Yone's Fate Sealed (airborne, knockdown, stun). Immune for 5 s, long enough to use ahead of Fate Sealed. (Morgana E Black Shield → Yone R Fate Sealed)
- **0.55** cc immunity: Black Shield makes Morgana immune to Yone's Mortal Steel (airborne). Immune for 5 s, long enough to use ahead of Mortal Steel. (Morgana E Black Shield → Yone Q Mortal Steel)
- **0.08** range: Morgana's basic attacks reach 275 units farther than Yone's (450 vs 175 attack range). Yone closes the gap with Fate Sealed, Mortal Steel, Soul Unbound. (Morgana basic attacks → Yone basic attacks)

#### 3. Lissandra (net +1.32)

- **1.00** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Yone's Fate Sealed. Untargetable for 2.5 s, long enough to use ahead of Fate Sealed. (Lissandra R Frozen Tomb → Yone R Fate Sealed)
- **0.43** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Yone's Mortal Steel. Untargetable for 2.5 s, long enough to use ahead of Mortal Steel. (Lissandra R Frozen Tomb → Yone Q Mortal Steel)
- **0.22** dash stop: Frozen Tomb's knockdown can stop Yone's Mortal Steel mid-dash. Must land during the dash. Fails if the dashing unit is crowd control immune, displacement immune, untargetable or spell shielded. (Lissandra R Frozen Tomb → Yone Q Mortal Steel)
- Watch out: Soul Unbound is displacement immune, ignoring Lissandra's Frozen Tomb (knockdown) during it.

#### 4. Xayah (net +1.26)

- **0.88** untargetable: Featherstorm makes Xayah untargetable, dodging Yone's Fate Sealed. Untargetable for 1.5 s, long enough to use ahead of Fate Sealed. (Xayah R Featherstorm → Yone R Fate Sealed)
- **0.42** untargetable: Featherstorm makes Xayah untargetable, dodging Yone's Mortal Steel. Untargetable for 1.5 s, long enough to use ahead of Mortal Steel. (Xayah R Featherstorm → Yone Q Mortal Steel)
- **0.17** range: Xayah's basic attacks reach 350 units farther than Yone's (525 vs 175 attack range). Yone closes the gap with Fate Sealed, Mortal Steel, Soul Unbound. (Xayah basic attacks → Yone basic attacks)

#### 5. Maokai (net +1.25)

- **1.00** untargetable: Twisted Advance makes Maokai untargetable, dodging Yone's Fate Sealed. Untargetable for 1.4 s; Fate Sealed takes 0.75 s to land, enough to react. (Maokai W Twisted Advance → Yone R Fate Sealed)
- **0.64** untargetable: Twisted Advance makes Maokai untargetable, dodging Yone's Mortal Steel. Untargetable for 1.4 s; Mortal Steel takes 0.65 s to land, enough to react. (Maokai W Twisted Advance → Yone Q Mortal Steel)
- Watch out: Soul Unbound is displacement immune, ignoring Maokai's Bramble Smash (airborne) during it.

#### 6. Olaf (net +1.22)

- **1.00** cc immunity: Ragnarok makes Olaf immune to Yone's Fate Sealed (airborne, knockdown, stun). Immune for 3 s, long enough to use ahead of Fate Sealed. (Olaf R Ragnarok → Yone R Fate Sealed)
- **0.43** cc immunity: Ragnarok makes Olaf immune to Yone's Mortal Steel (airborne). Immune for 3 s, long enough to use ahead of Mortal Steel. (Olaf R Ragnarok → Yone Q Mortal Steel)

#### 7. Shaco (net +1.22)

- **1.00** untargetable: Hallucinate makes Shaco untargetable, dodging Yone's Fate Sealed. Untargetable for 0.5 s; Fate Sealed takes 0.75 s to land, enough to react. (Shaco R Hallucinate → Yone R Fate Sealed)
- **0.43** untargetable: Hallucinate makes Shaco untargetable, dodging Yone's Mortal Steel. Untargetable for 0.5 s; Mortal Steel takes 0.65 s to land, enough to react. (Shaco R Hallucinate → Yone Q Mortal Steel)

#### 8. Vladimir (net +1.20)

- **1.00** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Yone's Fate Sealed. Untargetable for 2 s, long enough to use ahead of Fate Sealed. (Vladimir W Sanguine Pool → Yone R Fate Sealed)
- **0.55** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Yone's Mortal Steel. Untargetable for 2 s, long enough to use ahead of Mortal Steel. (Vladimir W Sanguine Pool → Yone Q Mortal Steel)
- **0.08** range: Vladimir's basic attacks reach 275 units farther than Yone's (450 vs 175 attack range). Yone closes the gap with Fate Sealed, Mortal Steel, Soul Unbound. (Vladimir basic attacks → Yone basic attacks)
- Watch out: Mortal Steel's airborne interrupts Vladimir's Tides of Blood (charge-up).

#### 9. Fiora (net +1.16)

- **1.00** parry: Riposte parries Yone's Fate Sealed and stuns back. Parry for 0.75 s; Fate Sealed takes 0.75 s to land, enough to react. Negating Fate Sealed's immobilizing effect turns Riposte's slow into a stun (2 s). (Fiora W Riposte → Yone R Fate Sealed)
- **0.65** parry: Riposte parries Yone's Mortal Steel and stuns back. Parry for 0.75 s; Mortal Steel takes 0.65 s to land, enough to react. Negating Mortal Steel's immobilizing effect turns Riposte's slow into a stun (2 s). (Fiora W Riposte → Yone Q Mortal Steel)
- **0.06** attack speed slow: Riposte cuts Yone's attack speed by 25% for 2 s. 2 s on a 16 s cooldown. (Fiora W Riposte → Yone basic attacks)
- Watch out: Fate Sealed's knockdown can stop Fiora's Lunge mid-dash.

#### 10. Bard (net +1.14)

- **1.00** untargetable: Tempered Fate makes Bard untargetable, dodging Yone's Fate Sealed. Untargetable for 2.5 s, long enough to use ahead of Fate Sealed. (Bard R Tempered Fate → Yone R Fate Sealed)
- **0.43** untargetable: Tempered Fate makes Bard untargetable, dodging Yone's Mortal Steel. Untargetable for 2.5 s, long enough to use ahead of Mortal Steel. (Bard R Tempered Fate → Yone Q Mortal Steel)
- **0.16** range: Bard's basic attacks reach 325 units farther than Yone's (500 vs 175 attack range). Yone closes the gap with Fate Sealed, Mortal Steel, Soul Unbound. (Bard basic attacks → Yone basic attacks)
- Watch out: Fate Sealed's knockdown can stop Bard's Magical Journey mid-dash.

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Udyr | +1.40 | 1.40 | 0.00 |  |
| 2 | Morgana | +1.36 | 1.36 | 0.00 |  |
| 3 | Lissandra | +1.32 | 1.37 | 0.05 |  |
| 4 | Xayah | +1.26 | 1.26 | 0.00 |  |
| 5 | Maokai | +1.25 | 1.32 | 0.07 |  |
| 6 | Olaf | +1.22 | 1.22 | 0.00 |  |
| 7 | Shaco | +1.22 | 1.22 | 0.00 |  |
| 8 | Vladimir | +1.20 | 1.36 | 0.16 |  |
| 9 | Fiora | +1.16 | 1.34 | 0.18 |  |
| 10 | Bard | +1.14 | 1.38 | 0.24 |  |
| 11 | Nocturne | +1.10 | 1.10 | 0.00 |  |
| 12 | Zed | +1.09 | 1.09 | 0.00 |  |
| 13 | Gwen | +1.08 | 1.27 | 0.19 |  |
| 14 | Aurora | +1.06 | 1.29 | 0.23 |  |
| 15 | Evelynn | +1.03 | 1.22 | 0.19 |  |
| 16 | Gangplank | +1.03 | 1.03 | 0.00 |  |
| 17 | Fizz | +0.99 | 1.35 | 0.36 |  |
| 18 | Sivir | +0.98 | 0.98 | 0.00 |  |
| 19 | Master Yi | +0.93 | 1.27 | 0.34 |  |
| 20 | Rek'Sai | +0.92 | 1.28 | 0.36 |  |
| 21 | Rengar | +0.91 | 1.06 | 0.15 |  |
| 22 | Zaahen | +0.86 | 1.22 | 0.36 |  |
| 23 | Milio | +0.86 | 0.93 | 0.07 |  |
| 24 | Sion | +0.84 | 1.22 | 0.38 |  |
| 25 | Cassiopeia | +0.83 | 0.83 | 0.00 | grounding (Miasma) |
| 26 | Yuumi | +0.82 | 1.63 | 0.81 |  |
| 27 | Kayle | +0.79 | 0.79 | 0.00 |  |
| 28 | Camille | +0.72 | 1.21 | 0.49 |  |
| 29 | Singed | +0.68 | 0.75 | 0.07 | grounding (Mega Adhesive) |
| 30 | Alistar | +0.66 | 0.97 | 0.31 |  |
| 31 | Kalista | +0.65 | 0.95 | 0.30 |  |
| 32 | Vex | +0.63 | 0.66 | 0.03 |  |
| 33 | Kled | +0.57 | 1.09 | 0.52 |  |
| 34 | Teemo | +0.50 | 0.50 | 0.00 |  |
| 35 | Jinx | +0.41 | 0.45 | 0.04 |  |
| 36 | Viktor | +0.39 | 0.43 | 0.04 |  |
| 37 | Mel | +0.38 | 0.38 | 0.00 |  |
| 38 | Hwei | +0.36 | 0.43 | 0.07 |  |
| 39 | Veigar | +0.36 | 0.40 | 0.04 |  |
| 40 | Lulu | +0.34 | 0.42 | 0.08 |  |
| 41 | Jax | +0.29 | 0.47 | 0.18 |  |
| 42 | Nasus | +0.27 | 0.27 | 0.00 |  |
| 43 | Garen | +0.26 | 0.26 | 0.00 |  |
| 44 | Shyvana | +0.25 | 0.25 | 0.00 |  |
| 45 | Malphite | +0.23 | 0.43 | 0.20 |  |
| 46 | Warwick | +0.21 | 1.52 | 1.31 |  |
| 47 | Malzahar | +0.21 | 1.06 | 0.85 |  |
| 48 | Twitch | +0.20 | 0.20 | 0.00 |  |
| 49 | Sona | +0.19 | 0.19 | 0.00 |  |
| 50 | Xin Zhao | +0.18 | 0.55 | 0.37 |  |
| 51 | Sett | +0.18 | 0.25 | 0.07 |  |
| 52 | Aphelios | +0.18 | 0.18 | 0.00 |  |
| 53 | Ashe | +0.18 | 0.18 | 0.00 |  |
| 54 | Kayn | +0.16 | 1.22 | 1.06 |  |
| 55 | Senna | +0.16 | 0.16 | 0.00 |  |
| 56 | K'Sante | +0.15 | 0.50 | 0.35 |  |
| 57 | Illaoi | +0.15 | 0.25 | 0.10 |  |
| 58 | Ezreal | +0.15 | 0.15 | 0.00 |  |
| 59 | Smolder | +0.15 | 0.15 | 0.00 |  |
| 60 | Zilean | +0.15 | 0.15 | 0.00 |  |
| 61 | Kennen | +0.14 | 0.14 | 0.00 |  |
| 62 | Lux | +0.14 | 0.14 | 0.00 |  |
| 63 | Volibear | +0.13 | 0.25 | 0.12 |  |
| 64 | Seraphine | +0.13 | 0.13 | 0.00 |  |
| 65 | Soraka | +0.13 | 0.13 | 0.00 |  |
| 66 | Kog'Maw | +0.12 | 0.12 | 0.00 |  |
| 67 | Renata Glasc | +0.11 | 0.18 | 0.07 |  |
| 68 | Annie | +0.11 | 0.11 | 0.00 |  |
| 69 | Nilah | +0.10 | 0.38 | 0.28 |  |
| 70 | Draven | +0.10 | 0.17 | 0.07 |  |
| 71 | Brand | +0.10 | 0.10 | 0.00 |  |
| 72 | Karma | +0.10 | 0.10 | 0.00 |  |
| 73 | Braum | +0.09 | 0.35 | 0.26 |  |
| 74 | Heimerdinger | +0.09 | 0.09 | 0.00 |  |
| 75 | Samira | +0.08 | 0.38 | 0.30 |  |
| 76 | Hecarim | +0.08 | 0.26 | 0.18 |  |
| 77 | Zoe | +0.08 | 0.15 | 0.07 |  |
| 78 | Kindred | +0.06 | 0.20 | 0.14 |  |
| 79 | Zeri | +0.05 | 0.21 | 0.16 |  |
| 80 | Yunara | +0.04 | 0.18 | 0.14 |  |
| 81 | Orianna | +0.04 | 0.12 | 0.08 |  |
| 82 | Syndra | +0.03 | 0.10 | 0.07 |  |
| 83 | Elise | +0.02 | 0.15 | 0.13 |  |
| 84 | Neeko | +0.02 | 0.10 | 0.08 |  |
| 85 | Swain | +0.02 | 0.09 | 0.07 |  |
| 86 | Ahri | +0.01 | 0.40 | 0.39 |  |
| 87 | Corki | 0.00 | 0.15 | 0.15 |  |
| 88 | Nidalee | 0.00 | 0.13 | 0.13 |  |
| 89 | Dr. Mundo | 0.00 | 0.00 | 0.00 |  |
| 90 | Kassadin | 0.00 | 0.00 | 0.00 |  |
| 91 | Rumble | 0.00 | 0.00 | 0.00 |  |
| 92 | Skarner | 0.00 | 0.00 | 0.00 |  |
| 93 | Taric | 0.00 | 0.00 | 0.00 |  |
| 94 | Poppy | -0.01 | 0.69 | 0.70 | dash stop (Steadfast Presence) |
| 95 | Vayne | -0.02 | 0.20 | 0.22 |  |
| 96 | Anivia | -0.02 | 0.12 | 0.14 |  |
| 97 | Varus | -0.04 | 0.13 | 0.17 |  |
| 98 | Zyra | -0.04 | 0.12 | 0.16 |  |
| 99 | Tristana | -0.05 | 0.18 | 0.23 |  |
| 100 | Jayce | -0.07 | 0.13 | 0.20 |  |
| 101 | Cho'Gath | -0.07 | 0.00 | 0.07 |  |
| 102 | Darius | -0.07 | 0.00 | 0.07 |  |
| 103 | Trundle | -0.07 | 0.00 | 0.07 |  |
| 104 | Nami | -0.08 | 0.10 | 0.18 |  |
| 105 | Mordekaiser | -0.08 | 0.06 | 0.14 |  |
| 106 | Amumu | -0.09 | 0.21 | 0.30 |  |
| 107 | LeBlanc | -0.09 | 0.10 | 0.19 |  |
| 108 | Yorick | -0.14 | 0.00 | 0.14 |  |
| 109 | Kai'Sa | -0.15 | 0.17 | 0.32 |  |
| 110 | Ambessa | -0.15 | 0.00 | 0.15 |  |
| 111 | Gnar | -0.17 | 0.14 | 0.31 |  |
| 112 | Lillia | -0.18 | 0.04 | 0.22 |  |
| 113 | Blitzcrank | -0.18 | 0.00 | 0.18 |  |
| 114 | Ekko | -0.18 | 0.00 | 0.18 |  |
| 115 | Irelia | -0.18 | 0.00 | 0.18 |  |
| 116 | Tryndamere | -0.18 | 0.00 | 0.18 |  |
| 117 | Yasuo | -0.19 | 0.27 | 0.46 |  |
| 118 | Locke | -0.19 | 0.00 | 0.19 |  |
| 119 | Renekton | -0.19 | 0.00 | 0.19 |  |
| 120 | Kha'Zix | -0.20 | 0.00 | 0.20 |  |
| 121 | Leona | -0.22 | 0.00 | 0.22 |  |
| 122 | Azir | -0.23 | 0.13 | 0.36 |  |
| 123 | Urgot | -0.24 | 0.06 | 0.30 |  |
| 124 | Ziggs | -0.25 | 0.13 | 0.38 |  |
| 125 | Jarvan IV | -0.26 | 0.25 | 0.51 |  |
| 126 | Graves | -0.28 | 0.10 | 0.38 |  |
| 127 | Diana | -0.28 | 0.00 | 0.28 |  |
| 128 | Talon | -0.28 | 0.00 | 0.28 |  |
| 129 | Aurelion Sol | -0.29 | 0.10 | 0.39 |  |
| 130 | Thresh | -0.29 | 0.08 | 0.37 |  |
| 131 | Bel'Veth | -0.30 | 0.00 | 0.30 |  |
| 132 | Ivern | -0.31 | 0.08 | 0.39 |  |
| 133 | Nautilus | -0.31 | 0.00 | 0.31 |  |
| 134 | Briar | -0.34 | 0.00 | 0.34 |  |
| 135 | Aatrox | -0.35 | 0.00 | 0.35 |  |
| 136 | Qiyana | -0.35 | 0.00 | 0.35 |  |
| 137 | Lee Sin | -0.36 | 0.00 | 0.36 |  |
| 138 | Rammus | -0.37 | 0.27 | 0.64 |  |
| 139 | Viego | -0.39 | 0.25 | 0.64 |  |
| 140 | Miss Fortune | -0.41 | 0.15 | 0.56 |  |
| 141 | Pantheon | -0.42 | 0.64 | 1.06 |  |
| 142 | Jhin | -0.43 | 0.13 | 0.56 |  |
| 143 | Caitlyn | -0.45 | 0.18 | 0.63 |  |
| 144 | Akshan | -0.46 | 0.15 | 0.61 |  |
| 145 | Wukong | -0.46 | 0.00 | 0.46 |  |
| 146 | Quinn | -0.47 | 0.17 | 0.64 |  |
| 147 | Lucian | -0.48 | 0.16 | 0.64 |  |
| 148 | Karthus | -0.48 | 0.08 | 0.56 |  |
| 149 | Akali | -0.48 | 0.00 | 0.48 |  |
| 150 | Katarina | -0.48 | 0.00 | 0.48 |  |
| 151 | Sylas | -0.48 | 0.00 | 0.48 |  |
| 152 | Rakan | -0.49 | 0.05 | 0.54 |  |
| 153 | Sejuani | -0.49 | 0.00 | 0.49 |  |
| 154 | Ornn | -0.51 | 0.25 | 0.76 |  |
| 155 | Twisted Fate | -0.51 | 0.19 | 0.70 |  |
| 156 | Vel'Koz | -0.51 | 0.12 | 0.63 |  |
| 157 | Xerath | -0.52 | 0.12 | 0.64 |  |
| 158 | Pyke | -0.53 | 0.00 | 0.53 |  |
| 159 | Rell | -0.54 | 0.00 | 0.54 |  |
| 160 | Riven | -0.54 | 0.00 | 0.54 |  |
| 161 | Shen | -0.56 | 0.46 | 1.02 |  |
| 162 | Ryze | -0.59 | 0.11 | 0.70 |  |
| 163 | Zac | -0.65 | 0.35 | 1.00 |  |
| 164 | Gragas | -0.74 | 0.00 | 0.74 |  |
| 165 | Fiddlesticks | -0.79 | 0.08 | 0.87 |  |
| 166 | Vi | -0.83 | 0.25 | 1.08 |  |
| 167 | Janna | -0.86 | 0.17 | 1.03 |  |
| 168 | Tahm Kench | -0.92 | 0.00 | 0.92 |  |
| 169 | Nunu & Willump | -0.93 | 0.00 | 0.93 |  |
| 170 | Naafiri | -1.17 | 0.00 | 1.17 |  |
| 171 | Taliyah | -1.36 | 0.12 | 1.48 |  |
| 172 | Galio | -1.47 | 0.00 | 1.47 |  |

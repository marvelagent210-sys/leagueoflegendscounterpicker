# Counters to Milio (patch 26.23)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Milio: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Milio wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Milio --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Sylas | +0.90 | +1.00 | +1.00 | +1.00 | +0.40 | +1.00 | +0.80 |
| 2 | Kayle | +0.88 | +1.00 | +1.00 | +1.00 | +0.27 | +1.00 | +0.75 |
| 3 | Fiora | +0.87 | +1.00 | +1.00 | +1.00 | +0.16 | +1.00 | +0.90 |
| 4 | Master Yi | +0.85 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | +1.00 |
| 5 | K'Sante | +0.83 | +1.00 | +1.00 | +1.00 | −0.15 | +1.00 | +1.00 |
| 6 | Jax | +0.83 | +1.00 | +1.00 | +1.00 | +0.06 | +1.00 | +0.35 |
| 7 | Zeri | +0.82 | +1.00 | +1.00 | +1.00 | −0.06 | – | +1.00 |
| 8 | Yorick | +0.82 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.55 |
| 9 | Tryndamere | +0.82 | +1.00 | +1.00 | +1.00 | −0.18 | +1.00 | +0.91 |
| 10 | Rengar | +0.82 | +1.00 | +1.00 | +1.00 | −0.18 | +1.00 | +0.88 |
| 11 | Teemo | +0.82 | +1.00 | +1.00 | +1.00 | +0.00 | – | +0.70 |
| 12 | Annie | +0.81 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | +0.48 |
| 13 | Wukong | +0.81 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | +0.40 |
| 14 | Trundle | +0.81 | +1.00 | +1.00 | +1.00 | −0.29 | +1.00 | +1.00 |
| 15 | Vel'Koz | +0.81 | +1.00 | +1.00 | +1.00 | +0.20 | – | −0.11 |
| 16 | Akshan | +0.80 | +1.00 | +1.00 | +1.00 | +0.02 | – | +0.38 |
| 17 | Vayne | +0.80 | +1.00 | +1.00 | +1.00 | −0.14 | – | +0.82 |
| 18 | Senna | +0.80 | +1.00 | +1.00 | +1.00 | +0.15 | – | −0.05 |
| 19 | Warwick | +0.80 | +1.00 | +1.00 | +1.00 | −0.25 | +1.00 | +0.76 |
| 20 | Rammus | +0.80 | +1.00 | +1.00 | +1.00 | −0.13 | +1.00 | +0.37 |
| 21 | Sejuani | +0.80 | +1.00 | +1.00 | +1.00 | −0.08 | +1.00 | +0.23 |
| 22 | Orianna | +0.80 | +1.00 | +1.00 | +1.00 | +0.01 | – | +0.29 |
| 23 | Volibear | +0.80 | +1.00 | +1.00 | +1.00 | −0.34 | +0.97 | +1.00 |
| 24 | Tristana | +0.80 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | −0.06 |
| 25 | Irelia | +0.80 | +1.00 | +1.00 | +1.00 | +0.01 | +0.97 | −0.04 |
| 26 | Jarvan IV | +0.80 | +1.00 | +1.00 | +1.00 | −0.12 | +1.00 | +0.27 |
| 27 | Kog'Maw | +0.79 | +1.00 | +1.00 | +1.00 | −0.11 | – | +0.60 |
| 28 | Zoe | +0.79 | +1.00 | +1.00 | +1.00 | +0.07 | – | +0.06 |
| 29 | Kindred | +0.79 | +1.00 | +1.00 | +1.00 | −0.04 | – | +0.38 |
| 30 | Dr. Mundo | +0.79 | +1.00 | +1.00 | +1.00 | −0.15 | +1.00 | +0.23 |
| 31 | Aphelios | +0.79 | +1.00 | +1.00 | +1.00 | +0.04 | – | +0.09 |
| 32 | Twitch | +0.79 | +1.00 | +1.00 | +1.00 | +0.03 | – | +0.06 |
| 33 | Caitlyn | +0.78 | +1.00 | +1.00 | +0.93 | +0.00 | +1.00 | −0.05 |
| 34 | Aurora | +0.78 | +1.00 | +1.00 | +1.00 | −0.03 | – | +0.22 |
| 35 | Nasus | +0.78 | +1.00 | +1.00 | +1.00 | −0.20 | +1.00 | +0.26 |
| 36 | Corki | +0.78 | +1.00 | +1.00 | +1.00 | +0.00 | – | +0.09 |
| 37 | Varus | +0.78 | +1.00 | +1.00 | +1.00 | +0.01 | – | +0.01 |
| 38 | Braum | +0.78 | +1.00 | +1.00 | +0.96 | −0.08 | +0.95 | +0.08 |
| 39 | Sion | +0.78 | +1.00 | +1.00 | +0.95 | −0.10 | +1.00 | +0.00 |
| 40 | Sona | +0.78 | +1.00 | +0.93 | +1.00 | −0.07 | – | +0.53 |
| 41 | Azir | +0.77 | +1.00 | +1.00 | +1.00 | −0.04 | – | +0.04 |
| 42 | Xayah | +0.77 | +1.00 | +1.00 | +1.00 | −0.10 | – | +0.14 |
| 43 | Kalista | +0.77 | +1.00 | +1.00 | +1.00 | −0.17 | – | +0.37 |
| 44 | Cassiopeia | +0.77 | +1.00 | +1.00 | +1.00 | −0.05 | – | −0.02 |
| 45 | Kassadin | +0.77 | +1.00 | +1.00 | +1.00 | −0.26 | +1.00 | +0.11 |
| 46 | Ashe | +0.76 | +1.00 | +1.00 | +1.00 | −0.11 | – | +0.07 |
| 47 | Malzahar | +0.76 | +1.00 | +1.00 | +1.00 | −0.10 | – | +0.01 |
| 48 | Kled | +0.76 | +1.00 | +1.00 | +1.00 | −0.30 | +1.00 | +0.08 |
| 49 | Lulu | +0.76 | +1.00 | +1.00 | +1.00 | −0.12 | – | +0.00 |
| 50 | Swain | +0.76 | +1.00 | +1.00 | +1.00 | −0.06 | – | −0.23 |
| 51 | Ivern | +0.75 | +1.00 | +1.00 | +1.00 | −0.21 | – | +0.20 |
| 52 | Jayce | +0.75 | +1.00 | +1.00 | +1.00 | −0.04 | +0.34 | +0.36 |
| 53 | Camille | +0.75 | +1.00 | +1.00 | +1.00 | −0.01 | +0.22 | +0.51 |
| 54 | Yunara | +0.63 | +0.83 | +0.59 | +1.00 | −0.02 | – | +0.24 |
| 55 | Nocturne | +0.62 | +1.00 | +1.00 | +0.03 | −0.24 | +1.00 | +1.00 |
| 56 | Jinx | +0.61 | +1.00 | +1.00 | +0.30 | −0.12 | – | +0.12 |
| 57 | Graves | +0.59 | +1.00 | +1.00 | −0.25 | +0.25 | +1.00 | +0.02 |
| 58 | Tahm Kench | +0.59 | +0.69 | +0.69 | +0.96 | −0.04 | +0.63 | −0.11 |
| 59 | Zilean | +0.56 | +1.00 | +1.00 | +0.06 | −0.19 | – | +0.33 |
| 60 | Shyvana | +0.55 | +1.00 | +1.00 | −0.27 | −0.23 | +1.00 | +0.80 |
| 61 | Lucian | +0.52 | +1.00 | +1.00 | −0.35 | +0.03 | – | +0.58 |
| 62 | Udyr | +0.51 | +1.00 | −0.26 | +1.00 | −0.16 | +1.00 | +1.00 |
| 63 | Rumble | +0.48 | +0.74 | +0.99 | +0.61 | −0.15 | −0.54 | +0.11 |
| 64 | Anivia | +0.47 | +0.04 | +0.82 | +1.00 | −0.10 | – | +0.48 |
| 65 | Shaco | +0.40 | +1.00 | +1.00 | −0.91 | −0.13 | +1.00 | +0.05 |
| 66 | Ziggs | +0.36 | +1.00 | +1.00 | −1.00 | +0.06 | – | +0.23 |
| 67 | Poppy | +0.34 | +1.00 | −0.89 | +1.00 | −0.02 | +1.00 | +0.36 |
| 68 | Malphite | +0.34 | +0.31 | +0.28 | +0.46 | +0.10 | +0.66 | +0.33 |
| 69 | Gangplank | +0.31 | −0.31 | +1.00 | +1.00 | −0.23 | −0.49 | +0.35 |
| 70 | Rakan | +0.30 | +1.00 | −1.00 | +1.00 | −0.13 | +1.00 | +0.44 |
| 71 | Vi | +0.28 | +1.00 | −1.00 | +1.00 | −0.28 | +1.00 | +0.43 |
| 72 | Draven | +0.26 | +0.38 | +0.67 | −0.10 | −0.08 | – | +0.05 |
| 73 | Zaahen | +0.20 | −0.71 | +0.14 | +1.00 | −0.00 | +1.00 | +0.78 |
| 74 | Karma | +0.17 | +0.56 | +0.66 | −0.75 | −0.04 | – | +0.15 |
| 75 | Olaf | +0.16 | −0.57 | +0.09 | +1.00 | −0.27 | +0.81 | +0.70 |
| 76 | Zed | +0.11 | +1.00 | −1.00 | +1.00 | −0.23 | −1.00 | +0.88 |
| 77 | Fizz | +0.09 | +1.00 | −1.00 | +1.00 | −0.29 | −0.90 | +0.44 |
| 78 | Leona | +0.09 | +0.04 | +0.22 | +0.48 | −0.07 | −0.81 | +0.31 |
| 79 | Riven | +0.06 | +0.00 | −1.00 | +1.00 | −0.16 | +1.00 | +0.78 |
| 80 | Jhin | +0.06 | +0.00 | −0.62 | +1.00 | +0.09 | – | −0.07 |
| 81 | Aurelion Sol | +0.03 | +0.02 | +0.03 | +0.01 | +0.06 | – | +0.09 |
| 82 | Yasuo | +0.01 | −1.00 | +0.31 | +0.68 | −0.22 | +0.77 | +0.10 |
| 83 | Quinn | −0.01 | −0.36 | −0.36 | +1.00 | −0.16 | – | −0.03 |
| 84 | Diana | −0.01 | −0.84 | +1.00 | −0.84 | +0.12 | +1.00 | −0.01 |
| 85 | Smolder | −0.03 | −1.00 | +0.05 | +1.00 | +0.00 | – | +0.29 |
| 86 | Taric | −0.04 | +0.03 | −0.14 | −0.05 | +0.00 | −0.03 | +0.08 |
| 87 | Kennen | −0.07 | −0.32 | −0.63 | +1.00 | −0.16 | – | +0.01 |
| 88 | Lee Sin | −0.08 | −0.97 | −0.46 | +1.00 | −0.23 | +1.00 | +0.34 |
| 89 | Karthus | −0.11 | −0.30 | −0.15 | +0.03 | +0.01 | – | +0.03 |
| 90 | Bel'Veth | −0.17 | −1.00 | −0.33 | +1.00 | −0.19 | −0.02 | −0.01 |
| 91 | Ambessa | −0.17 | −0.83 | −0.83 | +1.00 | −0.43 | +1.00 | +0.26 |
| 92 | Hecarim | −0.17 | −0.95 | +1.00 | −0.77 | −0.27 | +0.00 | +0.19 |
| 93 | Samira | −0.18 | −0.61 | −0.49 | +0.53 | +0.02 | – | +0.11 |
| 94 | Garen | −0.19 | −1.00 | −0.16 | +1.00 | −0.07 | −1.00 | +0.16 |
| 95 | Maokai | −0.22 | −0.90 | +1.00 | −0.91 | −0.14 | −0.39 | +0.00 |
| 96 | Ornn | −0.22 | −0.27 | −0.26 | −0.24 | −0.09 | −0.25 | +0.04 |
| 97 | Miss Fortune | −0.22 | −1.00 | +1.00 | −1.00 | −0.09 | – | +0.32 |
| 98 | Cho'Gath | −0.24 | −0.33 | −0.26 | −0.29 | −0.11 | −0.07 | −0.14 |
| 99 | Sett | −0.27 | −0.95 | +1.00 | −0.81 | −0.30 | −1.00 | +0.44 |
| 100 | Yone | −0.28 | −0.46 | −0.28 | −0.08 | −0.36 | −0.36 | +0.25 |
| 101 | Viego | −0.29 | −1.00 | −1.00 | +1.00 | −0.44 | +0.61 | +0.27 |
| 102 | Lillia | −0.30 | −0.44 | −0.44 | −0.59 | −0.21 | +0.35 | +0.65 |
| 103 | Kai'Sa | −0.30 | −0.93 | −0.93 | +1.00 | −0.07 | – | +0.02 |
| 104 | Morgana | −0.31 | −0.91 | −0.85 | +1.00 | −0.26 | – | +0.02 |
| 105 | Neeko | −0.31 | −0.94 | −0.95 | +1.00 | −0.05 | – | +0.02 |
| 106 | Mel | −0.31 | −1.00 | −1.00 | +1.00 | +0.03 | – | +0.28 |
| 107 | Kayn | −0.32 | −1.00 | +1.00 | −1.00 | −0.22 | −1.00 | +0.21 |
| 108 | Darius | −0.33 | +1.00 | −1.00 | −1.00 | −0.25 | −1.00 | +0.16 |
| 109 | Lux | −0.33 | −1.00 | −0.67 | +0.65 | −0.07 | – | −0.02 |
| 110 | Twisted Fate | −0.35 | −1.00 | −1.00 | +1.00 | +0.01 | – | −0.28 |
| 111 | Nilah | −0.36 | −1.00 | −1.00 | +1.00 | −0.05 | −0.60 | +0.06 |
| 112 | Kha'Zix | −0.37 | −0.95 | −0.95 | +1.00 | −0.04 | −0.95 | +0.21 |
| 113 | Akali | −0.38 | +0.14 | −0.84 | −0.93 | −0.02 | −0.38 | +0.49 |
| 114 | Mordekaiser | −0.38 | −0.55 | −0.16 | −0.70 | −0.17 | −0.56 | +0.38 |
| 115 | Briar | −0.44 | −1.00 | −1.00 | +1.00 | −0.52 | −0.89 | +0.48 |
| 116 | Gragas | −0.44 | −1.00 | −1.00 | +0.77 | −0.11 | −1.00 | +0.35 |
| 117 | Aatrox | −0.45 | −1.00 | −1.00 | +1.00 | −0.28 | −1.00 | −0.07 |
| 118 | Zac | −0.46 | −0.24 | −0.27 | −1.00 | −0.20 | −1.00 | −0.12 |
| 119 | Gnar | −0.46 | −0.33 | −0.33 | −1.00 | −0.12 | −1.00 | +0.43 |
| 120 | Ezreal | −0.47 | −0.70 | −0.74 | −0.34 | +0.00 | – | +0.02 |
| 121 | Xin Zhao | −0.48 | −0.37 | −0.36 | −0.89 | −0.28 | −0.78 | +0.06 |
| 122 | Gwen | −0.50 | −0.95 | −0.93 | +0.17 | −0.38 | −0.46 | +0.87 |
| 123 | Urgot | −0.51 | −1.00 | −1.00 | +0.51 | +0.04 | −1.00 | −0.29 |
| 124 | Naafiri | −0.51 | +0.03 | −1.00 | −1.00 | +0.05 | −0.86 | +0.13 |
| 125 | Hwei | −0.52 | −0.63 | −1.00 | −0.26 | −0.06 | – | +0.08 |
| 126 | Renekton | −0.52 | −0.19 | −0.83 | −0.92 | −0.03 | −0.81 | +0.09 |
| 127 | Rell | −0.52 | −0.47 | −0.99 | −0.46 | −0.09 | −0.51 | +0.03 |
| 128 | Sivir | −0.58 | −1.00 | −1.00 | −0.33 | −0.00 | – | +0.88 |
| 129 | Galio | −0.60 | −0.65 | −0.62 | −1.00 | −0.05 | −0.72 | +0.00 |
| 130 | Veigar | −0.61 | −1.00 | −0.84 | −0.40 | −0.03 | – | +0.01 |
| 131 | Pantheon | −0.61 | −1.00 | −1.00 | −1.00 | −0.09 | +1.00 | +0.01 |
| 132 | Qiyana | −0.63 | −1.00 | −1.00 | −0.05 | −0.25 | −1.00 | +0.41 |
| 133 | Locke | −0.67 | −0.81 | −0.76 | −0.95 | −0.28 | −0.48 | −0.03 |
| 134 | Seraphine | −0.72 | −0.83 | −0.94 | −1.00 | −0.12 | – | +0.15 |
| 135 | Taliyah | −0.75 | −1.00 | −1.00 | −1.00 | +0.17 | – | +0.00 |
| 136 | Bard | −0.76 | −1.00 | −1.00 | −0.65 | −0.32 | – | −0.07 |
| 137 | Syndra | −0.76 | −1.00 | −1.00 | −1.00 | +0.05 | – | +0.21 |
| 138 | Renata Glasc | −0.76 | −1.00 | −1.00 | −1.00 | +0.03 | – | +0.17 |
| 139 | Heimerdinger | −0.76 | −1.00 | −1.00 | −1.00 | +0.08 | – | +0.01 |
| 140 | Lissandra | −0.77 | −1.00 | −1.00 | −1.00 | −0.03 | – | +0.31 |
| 141 | Xerath | −0.77 | −1.00 | −1.00 | −1.00 | +0.02 | – | +0.14 |
| 142 | Evelynn | −0.77 | −1.00 | −1.00 | −1.00 | +0.23 | −1.00 | −0.03 |
| 143 | Ahri | −0.78 | −1.00 | −1.00 | −1.00 | −0.06 | – | +0.22 |
| 144 | Nidalee | −0.78 | −1.00 | −1.00 | −1.00 | −0.00 | – | −0.05 |
| 145 | Zyra | −0.78 | −1.00 | −1.00 | −1.00 | −0.04 | – | +0.06 |
| 146 | Katarina | −0.78 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | +0.39 |
| 147 | Brand | −0.78 | −1.00 | −1.00 | −1.00 | −0.07 | – | +0.11 |
| 148 | Elise | −0.78 | −1.00 | −1.00 | −1.00 | −0.05 | – | +0.06 |
| 149 | Nautilus | −0.79 | −1.00 | −1.00 | −1.00 | −0.05 | −0.86 | +0.15 |
| 150 | Shen | −0.79 | −0.95 | −1.00 | −0.94 | −0.12 | −0.98 | +0.08 |
| 151 | Amumu | −0.79 | −1.00 | −1.00 | −0.90 | −0.07 | −1.00 | +0.04 |
| 152 | Viktor | −0.79 | −1.00 | −1.00 | −1.00 | −0.07 | – | −0.00 |
| 153 | Vex | −0.79 | −1.00 | −1.00 | −1.00 | −0.14 | – | +0.14 |
| 154 | Janna | −0.79 | −1.00 | −1.00 | −1.00 | −0.10 | – | +0.00 |
| 155 | LeBlanc | −0.79 | −1.00 | −1.00 | −1.00 | −0.12 | – | +0.06 |
| 156 | Singed | −0.80 | −0.87 | −1.00 | −0.84 | −0.41 | −1.00 | +0.07 |
| 157 | Ryze | −0.80 | −1.00 | −1.00 | −1.00 | −0.11 | – | −0.04 |
| 158 | Fiddlesticks | −0.80 | −1.00 | −1.00 | −1.00 | −0.10 | – | −0.07 |
| 159 | Nami | −0.80 | −1.00 | −1.00 | −1.00 | −0.13 | – | +0.00 |
| 160 | Illaoi | −0.80 | −1.00 | −1.00 | −1.00 | +0.00 | −1.00 | −0.03 |
| 161 | Nunu & Willump | −0.80 | −1.00 | −1.00 | −1.00 | −0.05 | −1.00 | +0.09 |
| 162 | Blitzcrank | −0.81 | −1.00 | −1.00 | −1.00 | −0.08 | −1.00 | +0.13 |
| 163 | Soraka | −0.81 | −1.00 | −1.00 | −1.00 | −0.14 | – | −0.12 |
| 164 | Talon | −0.81 | −1.00 | −1.00 | −1.00 | −0.08 | −1.00 | +0.05 |
| 165 | Vladimir | −0.81 | −1.00 | −1.00 | −1.00 | −0.23 | – | +0.11 |
| 166 | Skarner | −0.81 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | −0.13 |
| 167 | Alistar | −0.81 | −1.00 | −1.00 | −1.00 | −0.14 | −1.00 | +0.16 |
| 168 | Thresh | −0.83 | −1.00 | −1.00 | −1.00 | −0.33 | – | +0.02 |
| 169 | Rek'Sai | −0.83 | −1.00 | −0.95 | −0.92 | −0.44 | −0.98 | +0.04 |
| 170 | Yuumi | −0.83 | −1.00 | −1.00 | −1.00 | −0.27 | −1.00 | +0.13 |
| 171 | Ekko | −0.84 | −1.00 | −1.00 | −1.00 | −0.27 | −1.00 | −0.04 |
| 172 | Pyke | −0.86 | −1.00 | −1.00 | −1.00 | −0.43 | −1.00 | +0.05 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Milio's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Milio's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Milio` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Samira (net +0.63)

- **0.47** projectile block: Blade Whirl blocks Milio's Ultra Mega Fire Kick, a projectile. Blade Whirl for 0.75 s; Ultra Mega Fire Kick takes 1 s to land, enough to react. (Samira W Blade Whirl → Milio Q Ultra Mega Fire Kick)
- **0.32** projectile block: Blade Whirl blocks Milio's basic attacks, which are projectiles. Blade Whirl lasts 0.75 s on a 22 s cooldown. (Samira W Blade Whirl → Milio basic attacks)

#### 2. Yasuo (net +0.52)

- **0.53** projectile block: Wind Wall blocks Milio's Ultra Mega Fire Kick, a projectile. Wind Wall for 4 s, long enough to use ahead of Ultra Mega Fire Kick. (Yasuo W Wind Wall → Milio Q Ultra Mega Fire Kick)
- **0.41** projectile block: Wind Wall blocks Milio's basic attacks, which are projectiles. Wind Wall lasts 4 s on a 17 s cooldown. (Yasuo W Wind Wall → Milio basic attacks)
- Watch out: Milio's basic attacks reach 350 units farther than Yasuo's (525 vs 175 attack range).

#### 3. Sivir (net +0.51)

- **0.51** spell shield: Spell Shield's spell shield blocks Milio's Ultra Mega Fire Kick. Spell shield for 1.5 s, long enough to use ahead of Ultra Mega Fire Kick. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Milio Q Ultra Mega Fire Kick)

#### 4. Fizz (net +0.36)

- **0.70** untargetable: Playful makes Fizz untargetable, dodging Milio's Ultra Mega Fire Kick. Untargetable for 0.75 s; Ultra Mega Fire Kick takes 1 s to land, enough to react. (Fizz E Playful → Milio Q Ultra Mega Fire Kick)
- Watch out: Milio's basic attacks reach 350 units farther than Fizz's (525 vs 175 attack range).

#### 5. Teemo (net +0.35)

- **0.50** blind: Blinding Dart's blind makes Milio's basic attacks miss for 3 s. Blind for 3 s on a 7 s cooldown. (Teemo Q Blinding Dart → Milio basic attacks)
- Watch out: Breath of Life cleanses Teemo's Blinding Dart (blind) after it lands.

#### 6. Kayle (net +0.29)

- **0.18** range: Kayle's basic attacks reach 100 units farther than Milio's (625 vs 525 attack range). Milio has no dash or blink to close the gap. (Kayle basic attacks → Milio basic attacks)
- **0.17** invulnerable: Divine Judgment makes Kayle invulnerable to Milio's Ultra Mega Fire Kick (its crowd control still applies). Invulnerable for 2.5 s, long enough to use ahead of Ultra Mega Fire Kick. (Kayle R Divine Judgment → Milio Q Ultra Mega Fire Kick)
- Watch out: Breath of Life cleanses Kayle's Radiant Blast (slow) after it lands.

#### 7. Braum (net +0.27)

- **0.70** projectile block: Unbreakable blocks Milio's Ultra Mega Fire Kick, a projectile. Unbreakable for 4 s, long enough to use ahead of Ultra Mega Fire Kick. (Braum E Unbreakable → Milio Q Ultra Mega Fire Kick)
- **0.54** projectile block: Unbreakable blocks Milio's basic attacks, which are projectiles. Unbreakable lasts 4 s on a 8 s cooldown. (Braum E Unbreakable → Milio basic attacks)
- Watch out: Milio's basic attacks reach 400 units farther than Braum's (525 vs 125 attack range).

#### 8. Mel (net +0.26)

- **0.45** projectile block: Rebuttal blocks Milio's Ultra Mega Fire Kick, a projectile. Rebuttal for ?; Ultra Mega Fire Kick takes 1 s to land, enough to react. (Mel W Rebuttal → Milio Q Ultra Mega Fire Kick)
- **0.31** projectile block: Rebuttal blocks Milio's basic attacks, which are projectiles. Rebuttal lasts ? on a 24 s cooldown. (Mel W Rebuttal → Milio basic attacks)
- Watch out: Breath of Life cleanses Mel's Solar Snare (slow, root) after it lands.

#### 9. Vladimir (net +0.25)

- **0.54** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Milio's Ultra Mega Fire Kick. Untargetable for 2 s, long enough to use ahead of Ultra Mega Fire Kick. (Vladimir W Sanguine Pool → Milio Q Ultra Mega Fire Kick)
- Watch out: Milio's basic attacks reach 75 units farther than Vladimir's (525 vs 450 attack range).

#### 10. Aurora (net +0.20)

- **0.32** untargetable: Between Worlds makes Aurora untargetable, dodging Milio's Ultra Mega Fire Kick. Untargetable for 0.4 s; Ultra Mega Fire Kick takes 1 s to land, enough to react. Does not destroy inbound projectiles. (Aurora R Between Worlds → Milio Q Ultra Mega Fire Kick)
- **0.07** cc immunity: Between Worlds is displacement immune, ignoring Milio's Ultra Mega Fire Kick (airborne) during it. Only during Between Worlds (0.4 s). (Aurora R Between Worlds → Milio Q Ultra Mega Fire Kick)
- Watch out: Breath of Life cleanses Aurora's Between Worlds (slow) after it lands.

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Samira | +0.63 | 0.63 | 0.00 | projectile block (Blade Whirl) |
| 2 | Yasuo | +0.52 | 0.74 | 0.22 | projectile block (Wind Wall), projectile block (Wind Wall) |
| 3 | Sivir | +0.51 | 0.51 | 0.00 |  |
| 4 | Fizz | +0.36 | 0.70 | 0.34 |  |
| 5 | Teemo | +0.35 | 0.50 | 0.15 | blind (Blinding Dart) |
| 6 | Kayle | +0.29 | 0.35 | 0.06 |  |
| 7 | Braum | +0.27 | 0.97 | 0.70 | projectile block (Unbreakable), projectile block (Unbreakable) |
| 8 | Mel | +0.26 | 0.61 | 0.35 | projectile block (Rebuttal) |
| 9 | Vladimir | +0.25 | 0.54 | 0.29 |  |
| 10 | Aurora | +0.20 | 0.36 | 0.16 |  |
| 11 | Kalista | +0.19 | 0.25 | 0.06 |  |
| 12 | Lulu | +0.16 | 0.36 | 0.20 |  |
| 13 | Rek'Sai | +0.15 | 0.37 | 0.22 |  |
| 14 | Kled | +0.10 | 0.32 | 0.22 |  |
| 15 | Fiora | +0.09 | 0.69 | 0.60 |  |
| 16 | Yuumi | +0.07 | 0.70 | 0.63 |  |
| 17 | Master Yi | +0.06 | 0.63 | 0.57 |  |
| 18 | Gwen | +0.05 | 0.51 | 0.46 |  |
| 19 | Corki | 0.00 | 0.00 | 0.00 |  |
| 20 | Ezreal | 0.00 | 0.00 | 0.00 |  |
| 21 | Kai'Sa | 0.00 | 0.00 | 0.00 |  |
| 22 | Nidalee | 0.00 | 0.00 | 0.00 |  |
| 23 | Zed | -0.01 | 0.32 | 0.33 |  |
| 24 | Xayah | -0.02 | 0.32 | 0.34 |  |
| 25 | Azir | -0.06 | 0.00 | 0.06 |  |
| 26 | Kindred | -0.06 | 0.00 | 0.06 |  |
| 27 | Kog'Maw | -0.06 | 0.00 | 0.06 |  |
| 28 | Twitch | -0.06 | 0.00 | 0.06 |  |
| 29 | Zeri | -0.06 | 0.00 | 0.06 |  |
| 30 | Ziggs | -0.06 | 0.00 | 0.06 |  |
| 31 | Nocturne | -0.07 | 0.70 | 0.77 |  |
| 32 | Yunara | -0.07 | 0.00 | 0.07 |  |
| 33 | Nilah | -0.09 | 0.35 | 0.44 |  |
| 34 | Draven | -0.09 | 0.00 | 0.09 |  |
| 35 | Graves | -0.12 | 0.00 | 0.12 |  |
| 36 | Smolder | -0.12 | 0.00 | 0.12 |  |
| 37 | Malphite | -0.13 | 0.32 | 0.45 |  |
| 38 | Jarvan IV | -0.16 | 0.07 | 0.23 |  |
| 39 | Udyr | -0.17 | 0.70 | 0.87 |  |
| 40 | Morgana | -0.17 | 0.54 | 0.71 |  |
| 41 | Annie | -0.17 | 0.11 | 0.28 |  |
| 42 | LeBlanc | -0.22 | 0.00 | 0.22 |  |
| 43 | Wukong | -0.22 | 0.00 | 0.22 |  |
| 44 | Vex | -0.23 | 0.07 | 0.30 |  |
| 45 | Zaahen | -0.24 | 0.33 | 0.57 |  |
| 46 | Senna | -0.24 | 0.12 | 0.36 |  |
| 47 | Anivia | -0.26 | 0.09 | 0.35 |  |
| 48 | Evelynn | -0.28 | 0.33 | 0.61 |  |
| 49 | Akshan | -0.28 | 0.00 | 0.28 |  |
| 50 | Kennen | -0.28 | 0.00 | 0.28 |  |
| 51 | Lucian | -0.28 | 0.00 | 0.28 |  |
| 52 | Shaco | -0.30 | 0.33 | 0.63 |  |
| 53 | Quinn | -0.30 | 0.00 | 0.30 |  |
| 54 | Jax | -0.32 | 0.41 | 0.73 | attack dodge (Counter Strike) |
| 55 | Akali | -0.32 | 0.00 | 0.32 |  |
| 56 | Talon | -0.32 | 0.00 | 0.32 |  |
| 57 | Camille | -0.33 | 0.37 | 0.70 |  |
| 58 | Bard | -0.33 | 0.33 | 0.66 |  |
| 59 | Miss Fortune | -0.34 | 0.00 | 0.34 |  |
| 60 | Elise | -0.35 | 0.00 | 0.35 |  |
| 61 | Zilean | -0.35 | 0.00 | 0.35 |  |
| 62 | Zyra | -0.35 | 0.00 | 0.35 |  |
| 63 | Lissandra | -0.36 | 0.33 | 0.69 |  |
| 64 | Tristana | -0.36 | 0.32 | 0.68 |  |
| 65 | Ahri | -0.36 | 0.00 | 0.36 |  |
| 66 | Brand | -0.36 | 0.00 | 0.36 |  |
| 67 | Jayce | -0.36 | 0.00 | 0.36 |  |
| 68 | Jinx | -0.36 | 0.00 | 0.36 |  |
| 69 | Lux | -0.36 | 0.00 | 0.36 |  |
| 70 | Vayne | -0.36 | 0.00 | 0.36 |  |
| 71 | Veigar | -0.36 | 0.00 | 0.36 |  |
| 72 | Viktor | -0.36 | 0.00 | 0.36 |  |
| 73 | Zoe | -0.36 | 0.00 | 0.36 |  |
| 74 | Illaoi | -0.37 | 0.07 | 0.44 |  |
| 75 | Swain | -0.37 | 0.00 | 0.37 |  |
| 76 | Syndra | -0.37 | 0.00 | 0.37 |  |
| 77 | Heimerdinger | -0.38 | 0.07 | 0.45 |  |
| 78 | Bel'Veth | -0.38 | 0.00 | 0.38 |  |
| 79 | Nami | -0.38 | 0.00 | 0.38 |  |
| 80 | Soraka | -0.38 | 0.00 | 0.38 |  |
| 81 | Aatrox | -0.40 | 0.00 | 0.40 |  |
| 82 | Karma | -0.40 | 0.00 | 0.40 |  |
| 83 | Tryndamere | -0.40 | 0.00 | 0.40 |  |
| 84 | Ashe | -0.41 | 0.14 | 0.55 |  |
| 85 | Caitlyn | -0.42 | 0.22 | 0.64 |  |
| 86 | Kassadin | -0.42 | 0.00 | 0.42 |  |
| 87 | Kayn | -0.43 | 0.33 | 0.76 |  |
| 88 | Gangplank | -0.44 | 0.46 | 0.90 |  |
| 89 | Nasus | -0.44 | 0.39 | 0.83 |  |
| 90 | Katarina | -0.44 | 0.22 | 0.66 |  |
| 91 | Varus | -0.44 | 0.22 | 0.66 |  |
| 92 | Hwei | -0.45 | 0.00 | 0.45 |  |
| 93 | Kha'Zix | -0.45 | 0.00 | 0.45 |  |
| 94 | Janna | -0.46 | 0.00 | 0.46 |  |
| 95 | Garen | -0.48 | 0.32 | 0.80 |  |
| 96 | Karthus | -0.48 | 0.00 | 0.48 |  |
| 97 | Locke | -0.49 | 0.00 | 0.49 |  |
| 98 | Maokai | -0.50 | 0.70 | 1.20 |  |
| 99 | Olaf | -0.50 | 0.33 | 0.83 |  |
| 100 | Ekko | -0.50 | 0.00 | 0.50 |  |
| 101 | Thresh | -0.50 | 0.00 | 0.50 |  |
| 102 | Diana | -0.51 | 0.00 | 0.51 |  |
| 103 | Gnar | -0.54 | 0.00 | 0.54 |  |
| 104 | Rengar | -0.56 | 0.56 | 1.12 |  |
| 105 | Ivern | -0.58 | 0.00 | 0.58 |  |
| 106 | Malzahar | -0.60 | 0.35 | 0.95 |  |
| 107 | Riven | -0.60 | 0.00 | 0.60 |  |
| 108 | Orianna | -0.61 | 0.00 | 0.61 |  |
| 109 | Cassiopeia | -0.62 | 0.00 | 0.62 |  |
| 110 | Alistar | -0.63 | 0.27 | 0.90 |  |
| 111 | Vel'Koz | -0.65 | 0.00 | 0.65 |  |
| 112 | Sona | -0.66 | 0.00 | 0.66 |  |
| 113 | Jhin | -0.67 | 0.00 | 0.67 |  |
| 114 | Irelia | -0.68 | 0.00 | 0.68 |  |
| 115 | Sylas | -0.68 | 0.00 | 0.68 |  |
| 116 | Xerath | -0.68 | 0.00 | 0.68 |  |
| 117 | Mordekaiser | -0.69 | 0.09 | 0.78 |  |
| 118 | Aphelios | -0.69 | 0.07 | 0.76 |  |
| 119 | Twisted Fate | -0.69 | 0.00 | 0.69 |  |
| 120 | Ryze | -0.70 | 0.00 | 0.70 |  |
| 121 | Volibear | -0.72 | 0.07 | 0.79 |  |
| 122 | Neeko | -0.72 | 0.00 | 0.72 |  |
| 123 | Renekton | -0.72 | 0.00 | 0.72 |  |
| 124 | Rammus | -0.73 | 0.38 | 1.11 |  |
| 125 | Yorick | -0.73 | 0.00 | 0.73 |  |
| 126 | Aurelion Sol | -0.76 | 0.00 | 0.76 |  |
| 127 | Rakan | -0.77 | 0.00 | 0.77 |  |
| 128 | Darius | -0.78 | 0.00 | 0.78 |  |
| 129 | Trundle | -0.78 | 0.00 | 0.78 |  |
| 130 | Singed | -0.79 | 0.33 | 1.12 |  |
| 131 | Shyvana | -0.80 | 0.07 | 0.87 |  |
| 132 | Renata Glasc | -0.80 | 0.00 | 0.80 |  |
| 133 | Lee Sin | -0.81 | 0.00 | 0.81 |  |
| 134 | Naafiri | -0.81 | 0.00 | 0.81 |  |
| 135 | Seraphine | -0.81 | 0.00 | 0.81 |  |
| 136 | Shen | -0.83 | 0.39 | 1.22 |  |
| 137 | Viego | -0.84 | 0.07 | 0.91 |  |
| 138 | Dr. Mundo | -0.84 | 0.00 | 0.84 |  |
| 139 | Fiddlesticks | -0.84 | 0.00 | 0.84 |  |
| 140 | Taliyah | -0.85 | 0.00 | 0.85 |  |
| 141 | Yone | -0.86 | 0.07 | 0.93 |  |
| 142 | Xin Zhao | -0.87 | 0.16 | 1.03 |  |
| 143 | Rumble | -0.88 | 0.00 | 0.88 |  |
| 144 | Urgot | -0.88 | 0.00 | 0.88 |  |
| 145 | Lillia | -0.89 | 0.00 | 0.89 |  |
| 146 | Rell | -0.89 | 0.00 | 0.89 |  |
| 147 | Pantheon | -0.90 | 0.26 | 1.16 |  |
| 148 | Pyke | -0.91 | 0.00 | 0.91 |  |
| 149 | Cho'Gath | -0.93 | 0.00 | 0.93 |  |
| 150 | K'Sante | -0.97 | 0.14 | 1.11 |  |
| 151 | Poppy | -1.00 | 0.00 | 1.00 |  |
| 152 | Gragas | -1.05 | 0.00 | 1.05 |  |
| 153 | Qiyana | -1.05 | 0.00 | 1.05 |  |
| 154 | Briar | -1.06 | 0.00 | 1.06 |  |
| 155 | Sion | -1.08 | 0.35 | 1.43 |  |
| 156 | Nautilus | -1.08 | 0.00 | 1.08 |  |
| 157 | Taric | -1.08 | 0.00 | 1.08 |  |
| 158 | Hecarim | -1.09 | 0.07 | 1.16 |  |
| 159 | Ornn | -1.09 | 0.07 | 1.16 |  |
| 160 | Ambessa | -1.10 | 0.00 | 1.10 |  |
| 161 | Leona | -1.10 | 0.00 | 1.10 |  |
| 162 | Sejuani | -1.10 | 0.00 | 1.10 |  |
| 163 | Sett | -1.11 | 0.07 | 1.18 |  |
| 164 | Blitzcrank | -1.18 | 0.00 | 1.18 |  |
| 165 | Galio | -1.19 | 0.00 | 1.19 |  |
| 166 | Amumu | -1.21 | 0.00 | 1.21 |  |
| 167 | Warwick | -1.25 | 0.41 | 1.66 |  |
| 168 | Skarner | -1.28 | 0.09 | 1.37 |  |
| 169 | Vi | -1.36 | 0.07 | 1.43 |  |
| 170 | Zac | -1.39 | 0.00 | 1.39 |  |
| 171 | Tahm Kench | -1.50 | 0.00 | 1.50 |  |
| 172 | Nunu & Willump | -1.52 | 0.20 | 1.72 |  |

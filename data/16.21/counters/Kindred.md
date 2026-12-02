# Counters to Kindred (patch 26.21)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Kindred: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Kindred wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Kindred --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Poppy | +0.87 | +1.00 | +1.00 | +1.00 | +0.26 | +1.00 | +0.55 |
| 2 | Nilah | +0.86 | +1.00 | +1.00 | +1.00 | +0.23 | +1.00 | +0.60 |
| 3 | Jarvan IV | +0.86 | +1.00 | +1.00 | +1.00 | +0.19 | +1.00 | +0.70 |
| 4 | Yorick | +0.85 | +1.00 | +1.00 | +1.00 | +0.11 | +1.00 | +0.72 |
| 5 | Jayce | +0.85 | +1.00 | +1.00 | +1.00 | +0.11 | +1.00 | +0.70 |
| 6 | Yasuo | +0.85 | +1.00 | +1.00 | +1.00 | +0.07 | +1.00 | +0.84 |
| 7 | Jax | +0.85 | +1.00 | +1.00 | +1.00 | +0.10 | +1.00 | +0.73 |
| 8 | Rakan | +0.85 | +1.00 | +1.00 | +1.00 | +0.13 | +1.00 | +0.61 |
| 9 | Tryndamere | +0.85 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | +0.91 |
| 10 | Malphite | +0.85 | +1.00 | +1.00 | +1.00 | +0.06 | +1.00 | +0.77 |
| 11 | Master Yi | +0.85 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +1.00 |
| 12 | Gwen | +0.84 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | +0.87 |
| 13 | Kayle | +0.84 | +1.00 | +1.00 | +1.00 | +0.23 | +1.00 | +0.18 |
| 14 | Ashe | +0.84 | +1.00 | +1.00 | +1.00 | +0.16 | +1.00 | +0.34 |
| 15 | Camille | +0.84 | +1.00 | +1.00 | +1.00 | +0.07 | +1.00 | +0.63 |
| 16 | Diana | +0.84 | +1.00 | +1.00 | +1.00 | +0.13 | +1.00 | +0.41 |
| 17 | Shen | +0.84 | +1.00 | +1.00 | +1.00 | +0.14 | +1.00 | +0.39 |
| 18 | Udyr | +0.84 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.89 |
| 19 | Nasus | +0.84 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | +0.91 |
| 20 | Kled | +0.84 | +1.00 | +1.00 | +1.00 | +0.05 | +1.00 | +0.61 |
| 21 | Trundle | +0.84 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | +1.00 |
| 22 | K'Sante | +0.84 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | +0.79 |
| 23 | Fiora | +0.83 | +1.00 | +1.00 | +1.00 | +0.02 | +1.00 | +0.64 |
| 24 | Pantheon | +0.83 | +1.00 | +1.00 | +1.00 | +0.10 | +1.00 | +0.38 |
| 25 | Zaahen | +0.83 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | +0.92 |
| 26 | Skarner | +0.83 | +1.00 | +1.00 | +1.00 | +0.17 | +1.00 | +0.11 |
| 27 | Zed | +0.83 | +1.00 | +1.00 | +1.00 | −0.08 | +1.00 | +0.87 |
| 28 | Kog'Maw | +0.83 | +1.00 | +1.00 | +1.00 | +0.25 | – | +0.21 |
| 29 | Vayne | +0.83 | +1.00 | +1.00 | +1.00 | −0.00 | – | +0.96 |
| 30 | Shyvana | +0.83 | +1.00 | +1.00 | +1.00 | +0.02 | +1.00 | +0.56 |
| 31 | Volibear | +0.83 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.71 |
| 32 | Gangplank | +0.83 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | +0.57 |
| 33 | Hecarim | +0.83 | +1.00 | +1.00 | +1.00 | −0.10 | +1.00 | +0.86 |
| 34 | Sion | +0.83 | +1.00 | +1.00 | +1.00 | −0.00 | +1.00 | +0.58 |
| 35 | Irelia | +0.83 | +1.00 | +1.00 | +1.00 | +0.09 | +1.00 | +0.28 |
| 36 | Warwick | +0.83 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.66 |
| 37 | Lee Sin | +0.83 | +1.00 | +1.00 | +1.00 | +0.05 | +1.00 | +0.40 |
| 38 | Gragas | +0.83 | +1.00 | +1.00 | +1.00 | +0.08 | +1.00 | +0.29 |
| 39 | Annie | +0.83 | +1.00 | +1.00 | +1.00 | +0.09 | +1.00 | +0.25 |
| 40 | Riven | +0.82 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | +0.56 |
| 41 | Darius | +0.82 | +1.00 | +1.00 | +1.00 | +0.06 | +1.00 | +0.32 |
| 42 | Sejuani | +0.82 | +1.00 | +1.00 | +1.00 | +0.02 | +1.00 | +0.41 |
| 43 | Heimerdinger | +0.82 | +1.00 | +1.00 | +1.00 | +0.19 | +0.98 | −0.09 |
| 44 | Viego | +0.82 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | +0.57 |
| 45 | Renekton | +0.82 | +1.00 | +1.00 | +1.00 | −0.00 | +1.00 | +0.38 |
| 46 | Xin Zhao | +0.82 | +1.00 | +1.00 | +1.00 | +0.03 | +1.00 | +0.26 |
| 47 | Taric | +0.82 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | +0.24 |
| 48 | Mordekaiser | +0.82 | +1.00 | +1.00 | +1.00 | −0.00 | +0.99 | +0.36 |
| 49 | Corki | +0.82 | +1.00 | +1.00 | +1.00 | +0.23 | – | +0.00 |
| 50 | Wukong | +0.82 | +1.00 | +1.00 | +1.00 | −0.12 | +1.00 | +0.69 |
| 51 | Sett | +0.82 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | +0.34 |
| 52 | Ambessa | +0.82 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | +0.49 |
| 53 | Rek'Sai | +0.82 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | +0.37 |
| 54 | Rell | +0.81 | +1.00 | +1.00 | +1.00 | +0.12 | +1.00 | −0.06 |
| 55 | Tahm Kench | +0.81 | +1.00 | +1.00 | +1.00 | +0.07 | +1.00 | +0.04 |
| 56 | Tristana | +0.81 | +1.00 | +1.00 | +1.00 | +0.09 | +1.00 | −0.04 |
| 57 | Alistar | +0.81 | +1.00 | +1.00 | +1.00 | +0.06 | +1.00 | +0.03 |
| 58 | Dr. Mundo | +0.81 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | +0.32 |
| 59 | Nocturne | +0.81 | +1.00 | +1.00 | +1.00 | −0.16 | +1.00 | +0.66 |
| 60 | Teemo | +0.81 | +1.00 | +1.00 | +1.00 | +0.08 | – | +0.30 |
| 61 | Yunara | +0.81 | +1.00 | +1.00 | +1.00 | +0.22 | – | −0.17 |
| 62 | Vi | +0.80 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | +0.32 |
| 63 | Braum | +0.80 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | +0.18 |
| 64 | Kalista | +0.80 | +1.00 | +1.00 | +1.00 | −0.06 | – | +0.57 |
| 65 | Lulu | +0.80 | +1.00 | +1.00 | +1.00 | +0.10 | – | +0.12 |
| 66 | Graves | +0.80 | +1.00 | +1.00 | +1.00 | +0.22 | +1.00 | −0.69 |
| 67 | Maokai | +0.79 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | −0.16 |
| 68 | Aphelios | +0.79 | +1.00 | +1.00 | +1.00 | +0.20 | – | −0.31 |
| 69 | Cassiopeia | +0.79 | +1.00 | +1.00 | +1.00 | +0.11 | – | −0.05 |
| 70 | Rammus | +0.79 | +1.00 | +1.00 | +1.00 | −0.20 | +1.00 | +0.45 |
| 71 | Leona | +0.79 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | −0.03 |
| 72 | Olaf | +0.79 | +1.00 | +1.00 | +1.00 | −0.08 | +1.00 | −0.01 |
| 73 | Caitlyn | +0.78 | +1.00 | +1.00 | +0.98 | +0.09 | +1.00 | −0.57 |
| 74 | Cho'Gath | +0.78 | +1.00 | +1.00 | +1.00 | −0.08 | +1.00 | −0.18 |
| 75 | Ivern | +0.78 | +1.00 | +1.00 | +1.00 | −0.00 | – | −0.02 |
| 76 | Bel'Veth | +0.78 | +1.00 | +1.00 | +1.00 | −0.10 | +1.00 | −0.19 |
| 77 | Samira | +0.77 | +1.00 | +1.00 | +1.00 | −0.06 | – | +0.06 |
| 78 | Azir | +0.77 | +1.00 | +1.00 | +1.00 | −0.01 | – | −0.09 |
| 79 | Elise | +0.77 | +1.00 | +1.00 | +1.00 | +0.04 | – | −0.31 |
| 80 | Aatrox | +0.74 | +1.00 | +1.00 | +1.00 | −0.10 | +0.77 | −0.45 |
| 81 | Zac | +0.72 | +1.00 | +1.00 | +1.00 | −0.18 | +0.42 | +0.15 |
| 82 | Bard | +0.72 | +0.94 | +0.86 | +1.00 | −0.05 | – | +0.06 |
| 83 | Ezreal | +0.71 | +0.86 | +0.88 | +0.99 | +0.07 | – | −0.04 |
| 84 | Gnar | +0.71 | +1.00 | +0.99 | +0.95 | +0.00 | −0.04 | +0.43 |
| 85 | Garen | +0.63 | +1.00 | +1.00 | +1.00 | +0.07 | −1.00 | +0.40 |
| 86 | Anivia | +0.60 | +1.00 | +0.26 | +1.00 | −0.23 | +1.00 | +0.30 |
| 87 | Urgot | +0.60 | +1.00 | +0.96 | +1.00 | +0.07 | −0.96 | −0.14 |
| 88 | Illaoi | +0.56 | +0.92 | +0.99 | −0.07 | +0.02 | +1.00 | −0.08 |
| 89 | Kayn | +0.50 | +0.85 | +0.85 | +0.85 | −0.09 | −1.00 | +0.34 |
| 90 | Rengar | +0.48 | +1.00 | +1.00 | −1.00 | +0.41 | +1.00 | +0.41 |
| 91 | Sylas | +0.43 | +1.00 | +1.00 | −1.00 | +0.20 | +1.00 | +0.10 |
| 92 | Fizz | +0.41 | +1.00 | +1.00 | −1.00 | −0.04 | +1.00 | +0.37 |
| 93 | Yone | +0.41 | +1.00 | +0.24 | +1.00 | −0.09 | −1.00 | +0.18 |
| 94 | Shaco | +0.37 | +0.00 | +1.00 | +0.00 | −0.00 | +1.00 | +0.33 |
| 95 | Orianna | +0.35 | +1.00 | +1.00 | −1.00 | +0.03 | – | +0.24 |
| 96 | Miss Fortune | +0.35 | +1.00 | +1.00 | −1.00 | +0.10 | – | −0.06 |
| 97 | Zilean | +0.34 | +1.00 | +1.00 | −1.00 | −0.01 | – | +0.22 |
| 98 | Varus | +0.34 | +1.00 | +1.00 | −1.00 | +0.03 | – | −0.03 |
| 99 | Xayah | +0.34 | +1.00 | +1.00 | −1.00 | +0.08 | – | −0.21 |
| 100 | Milio | +0.32 | +1.00 | +0.93 | −1.00 | +0.11 | – | −0.22 |
| 101 | Galio | +0.30 | +1.00 | +1.00 | −1.00 | −0.10 | +0.00 | +0.35 |
| 102 | Rumble | +0.30 | −1.00 | +1.00 | +1.00 | −0.06 | +0.89 | +0.44 |
| 103 | Hwei | +0.26 | −0.76 | +0.90 | +1.00 | +0.01 | – | −0.08 |
| 104 | Malzahar | +0.23 | +1.00 | −1.00 | +1.00 | +0.06 | – | +0.01 |
| 105 | Kai'Sa | +0.19 | −1.00 | +1.00 | +1.00 | −0.11 | – | −0.33 |
| 106 | Amumu | +0.11 | +0.61 | +0.94 | −1.00 | +0.01 | −1.00 | +0.36 |
| 107 | Naafiri | −0.08 | −1.00 | +1.00 | −1.00 | +0.03 | +1.00 | +0.40 |
| 108 | Nautilus | −0.10 | +0.86 | −1.00 | +0.00 | +0.09 | −1.00 | +0.32 |
| 109 | Talon | −0.11 | −1.00 | +1.00 | −1.00 | −0.08 | +1.00 | +0.02 |
| 110 | Brand | −0.18 | +0.68 | −1.00 | −1.00 | +0.13 | +0.97 | −0.29 |
| 111 | Fiddlesticks | −0.20 | +1.00 | −1.00 | −1.00 | +0.07 | – | +0.25 |
| 112 | Jinx | −0.22 | +1.00 | −1.00 | −1.00 | +0.06 | – | −0.22 |
| 113 | Draven | −0.24 | −1.00 | +0.95 | −1.00 | +0.04 | – | −0.19 |
| 114 | Akali | −0.25 | +0.19 | −0.63 | −1.00 | −0.03 | +0.40 | +0.43 |
| 115 | Kassadin | −0.32 | −1.00 | +0.00 | −1.00 | −0.03 | +1.00 | +0.62 |
| 116 | Twisted Fate | −0.34 | −1.00 | −1.00 | +1.00 | −0.00 | – | −0.13 |
| 117 | Quinn | −0.36 | −0.48 | −0.04 | −1.00 | +0.01 | – | +0.12 |
| 118 | Briar | −0.39 | −1.00 | −0.04 | +0.08 | −0.37 | −1.00 | +0.13 |
| 119 | Karthus | −0.50 | +0.00 | −1.00 | −1.00 | −0.02 | – | +0.05 |
| 120 | Kha'Zix | −0.52 | −1.00 | +0.00 | −1.00 | −0.01 | −1.00 | +0.69 |
| 121 | Nidalee | −0.56 | −1.00 | −0.10 | −1.00 | −0.05 | – | −0.44 |
| 122 | Locke | −0.60 | −1.00 | −1.00 | −1.00 | −0.06 | +1.00 | +0.14 |
| 123 | Neeko | −0.61 | −1.00 | −1.00 | −1.00 | +0.02 | +1.00 | −0.19 |
| 124 | Zoe | −0.62 | −1.00 | −1.00 | −1.00 | +0.06 | +0.80 | −0.12 |
| 125 | Kennen | −0.67 | −0.76 | −1.00 | −1.00 | +0.03 | – | +0.64 |
| 126 | Morgana | −0.69 | −0.62 | −1.00 | −1.00 | −0.15 | – | +0.10 |
| 127 | Vel'Koz | −0.69 | −1.00 | −1.00 | −1.00 | +0.30 | −0.38 | −0.03 |
| 128 | Zeri | −0.74 | −1.00 | −1.00 | −1.00 | +0.03 | – | +0.65 |
| 129 | Ziggs | −0.74 | −1.00 | −1.00 | −1.00 | +0.20 | – | +0.10 |
| 130 | Taliyah | −0.74 | −1.00 | −1.00 | −1.00 | +0.15 | – | +0.19 |
| 131 | Ahri | −0.75 | −1.00 | −1.00 | −1.00 | +0.11 | – | +0.23 |
| 132 | Sona | −0.75 | −1.00 | −1.00 | −1.00 | +0.05 | – | +0.32 |
| 133 | Aurora | −0.75 | −1.00 | −1.00 | −1.00 | −0.01 | – | +0.44 |
| 134 | Lucian | −0.76 | −1.00 | −1.00 | −1.00 | +0.00 | – | +0.39 |
| 135 | Mel | −0.76 | −1.00 | −1.00 | −1.00 | +0.13 | – | −0.04 |
| 136 | Nunu & Willump | −0.76 | −1.00 | −1.00 | −1.00 | +0.16 | −1.00 | +0.30 |
| 137 | Sivir | −0.76 | −1.00 | −1.00 | −1.00 | +0.04 | – | +0.19 |
| 138 | Syndra | −0.76 | −1.00 | −1.00 | −1.00 | +0.08 | – | +0.05 |
| 139 | Lux | −0.76 | −1.00 | −1.00 | −1.00 | +0.09 | – | +0.00 |
| 140 | Karma | −0.76 | −1.00 | −1.00 | −1.00 | +0.05 | – | +0.11 |
| 141 | Jhin | −0.76 | −0.92 | −1.00 | −1.00 | +0.04 | – | −0.24 |
| 142 | Vex | −0.77 | −1.00 | −1.00 | −1.00 | +0.08 | – | −0.05 |
| 143 | Veigar | −0.77 | −1.00 | −1.00 | −1.00 | +0.02 | −0.63 | −0.18 |
| 144 | Lillia | −0.77 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | +0.59 |
| 145 | Akshan | −0.77 | −1.00 | −1.00 | −1.00 | +0.04 | – | +0.01 |
| 146 | Janna | −0.78 | −1.00 | −1.00 | −1.00 | +0.10 | – | −0.27 |
| 147 | Yuumi | −0.78 | −1.00 | −1.00 | −1.00 | −0.01 | – | +0.03 |
| 148 | Lissandra | −0.78 | −1.00 | −1.00 | −1.00 | −0.10 | – | +0.32 |
| 149 | Ornn | −0.78 | −0.92 | −1.00 | −1.00 | −0.05 | −1.00 | +0.14 |
| 150 | Soraka | −0.78 | −1.00 | −1.00 | −1.00 | +0.01 | – | −0.14 |
| 151 | Nami | −0.79 | −1.00 | −1.00 | −1.00 | +0.06 | – | −0.33 |
| 152 | Viktor | −0.79 | −1.00 | −1.00 | −1.00 | +0.01 | – | −0.20 |
| 153 | Singed | −0.79 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | +0.29 |
| 154 | Twitch | −0.79 | −1.00 | −1.00 | −1.00 | +0.05 | – | −0.31 |
| 155 | Vladimir | −0.79 | −1.00 | −1.00 | −1.00 | −0.09 | – | +0.04 |
| 156 | Senna | −0.79 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | +0.00 |
| 157 | Xerath | −0.79 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | +0.07 |
| 158 | Katarina | −0.79 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | +0.16 |
| 159 | Swain | −0.79 | −1.00 | −1.00 | −1.00 | +0.04 | – | −0.41 |
| 160 | Smolder | −0.79 | −1.00 | −1.00 | −1.00 | −0.02 | – | −0.23 |
| 161 | Ryze | −0.79 | −1.00 | −1.00 | −1.00 | +0.10 | −1.00 | −0.19 |
| 162 | Blitzcrank | −0.79 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | −0.04 |
| 163 | LeBlanc | −0.80 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.12 |
| 164 | Aurelion Sol | −0.80 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | +0.04 |
| 165 | Zyra | −0.80 | −1.00 | −1.00 | −1.00 | +0.00 | −1.00 | −0.11 |
| 166 | Seraphine | −0.81 | −1.00 | −1.00 | −1.00 | −0.10 | – | −0.21 |
| 167 | Ekko | −0.81 | −1.00 | −1.00 | −1.00 | −0.11 | −1.00 | +0.12 |
| 168 | Renata Glasc | −0.81 | −1.00 | −1.00 | −1.00 | +0.06 | – | −0.77 |
| 169 | Evelynn | −0.82 | −1.00 | −1.00 | −1.00 | −0.08 | −1.00 | −0.09 |
| 170 | Qiyana | −0.82 | −1.00 | −1.00 | −1.00 | −0.08 | −1.00 | −0.13 |
| 171 | Pyke | −0.82 | −1.00 | −1.00 | −1.00 | −0.18 | −1.00 | +0.06 |
| 172 | Thresh | −0.86 | −1.00 | −1.00 | −1.00 | −0.36 | – | −0.47 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Kindred's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Kindred's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Kindred` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Samira (net +0.69)

- **0.42** projectile block: Blade Whirl blocks Kindred's basic attacks, which are projectiles. Blade Whirl lasts 0.75 s on a 22 s cooldown. (Samira W Blade Whirl → Kindred basic attacks)
- **0.39** projectile block: Blade Whirl blocks Kindred's Dance of Arrows, a projectile. Blade Whirl for 0.75 s; Dance of Arrows takes 0.6 s to land, enough to react. (Samira W Blade Whirl → Kindred Q Dance of Arrows)
- **0.28** projectile block: Blade Whirl blocks Kindred's Mounting Dread, a projectile. Blade Whirl for 0.75 s; Mounting Dread takes 0.25 s to land, enough to react. (Samira W Blade Whirl → Kindred E Mounting Dread)

#### 2. Mel (net +0.67)

- **0.42** projectile block: Rebuttal blocks Kindred's basic attacks, which are projectiles. Rebuttal lasts 0.75 s on a 26 s cooldown. (Mel W Rebuttal → Kindred basic attacks)
- **0.36** projectile block: Rebuttal blocks Kindred's Dance of Arrows, a projectile. Rebuttal for 0.75 s; Dance of Arrows takes 0.6 s to land, enough to react. (Mel W Rebuttal → Kindred Q Dance of Arrows)
- **0.26** projectile block: Rebuttal blocks Kindred's Mounting Dread, a projectile. Rebuttal for 0.75 s; Mounting Dread takes 0.25 s to land, enough to react. (Mel W Rebuttal → Kindred E Mounting Dread)

#### 3. Teemo (net +0.66)

- **0.66** blind: Blinding Dart's blind makes Kindred's basic attacks miss for 3 s. Blind for 3 s on a 7 s cooldown. (Teemo Q Blinding Dart → Kindred basic attacks)

#### 4. Braum (net +0.64)

- **0.70** projectile block: Unbreakable blocks Kindred's basic attacks, which are projectiles. Unbreakable lasts 4 s on a 8 s cooldown. (Braum E Unbreakable → Kindred basic attacks)
- **0.60** projectile block: Unbreakable blocks Kindred's Dance of Arrows, a projectile. Unbreakable for 4 s, long enough to use ahead of Dance of Arrows. (Braum E Unbreakable → Kindred Q Dance of Arrows)
- **0.45** projectile block: Unbreakable blocks Kindred's Mounting Dread, a projectile. Unbreakable for 4 s, long enough to use ahead of Mounting Dread. (Braum E Unbreakable → Kindred E Mounting Dread)
- Watch out: Kindred's basic attacks reach 375 units farther than Braum's (500 vs 125 attack range).

#### 5. Yasuo (net +0.56)

- **0.54** projectile block: Wind Wall blocks Kindred's basic attacks, which are projectiles. Wind Wall lasts 4 s on a 17 s cooldown. (Yasuo W Wind Wall → Kindred basic attacks)
- **0.43** projectile block: Wind Wall blocks Kindred's Dance of Arrows, a projectile. Wind Wall for 4 s, long enough to use ahead of Dance of Arrows. (Yasuo W Wind Wall → Kindred Q Dance of Arrows)
- **0.31** projectile block: Wind Wall blocks Kindred's Mounting Dread, a projectile. Wind Wall for 4 s, long enough to use ahead of Mounting Dread. (Yasuo W Wind Wall → Kindred E Mounting Dread)
- Watch out: Kindred's basic attacks reach 325 units farther than Yasuo's (500 vs 175 attack range).

#### 6. Lulu (net +0.47)

- **0.47** disarm: Whimsy disarms Kindred for 2 s: no basic attacks. Disarm for 2 s on a 18 s cooldown. (Lulu W Whimsy → Kindred basic attacks)

#### 7. Yuumi (net +0.36)

- **0.45** untargetable: You and Me! makes Yuumi untargetable, dodging Kindred's Mounting Dread. Untargetable for ?; Mounting Dread takes 0.25 s to land, enough to react. Does not destroy inbound projectiles, special cased to be targetable to turrets. (Yuumi W You and Me! → Kindred E Mounting Dread)
- Watch out: Kindred's basic attacks reach 75 units farther than Yuumi's (500 vs 425 attack range).

#### 8. Varus (net +0.36)

- **0.22** anti-heal: Hail of Arrows's Grievous Wounds cuts Kindred's healing from Lamb's Respite by 40%. (Varus E Hail of Arrows → Kindred R Lamb's Respite)
- **0.18** anti-heal: Hail of Arrows's Grievous Wounds cuts Kindred's healing from Wolf's Frenzy by 40%. (Varus E Hail of Arrows → Kindred W Wolf's Frenzy)
- **0.05** range: Varus's basic attacks reach 75 units farther than Kindred's (575 vs 500 attack range). Kindred closes the gap with Dance of Arrows. (Varus basic attacks → Kindred basic attacks)

#### 9. Vladimir (net +0.32)

- **0.32** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Kindred's Mounting Dread. Untargetable for 2 s, long enough to use ahead of Mounting Dread. (Vladimir W Sanguine Pool → Kindred E Mounting Dread)

#### 10. Sivir (net +0.30)

- **0.30** spell shield: Spell Shield's spell shield blocks Kindred's Mounting Dread. Spell shield for 1.5 s, long enough to use ahead of Mounting Dread. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Kindred E Mounting Dread)

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Samira | +0.69 | 0.69 | 0.00 | projectile block (Blade Whirl) |
| 2 | Mel | +0.67 | 0.67 | 0.00 | projectile block (Rebuttal) |
| 3 | Teemo | +0.66 | 0.66 | 0.00 | blind (Blinding Dart) |
| 4 | Braum | +0.64 | 1.11 | 0.47 | projectile block (Unbreakable), projectile block (Unbreakable), projectile block (Unbreakable) |
| 5 | Yasuo | +0.56 | 0.83 | 0.27 | projectile block (Wind Wall), projectile block (Wind Wall) |
| 6 | Lulu | +0.47 | 0.47 | 0.00 | disarm (Whimsy) |
| 7 | Yuumi | +0.36 | 0.45 | 0.09 |  |
| 8 | Varus | +0.36 | 0.36 | 0.00 |  |
| 9 | Vladimir | +0.32 | 0.32 | 0.00 |  |
| 10 | Sivir | +0.30 | 0.30 | 0.00 |  |
| 11 | Cassiopeia | +0.29 | 0.29 | 0.00 |  |
| 12 | Hwei | +0.28 | 0.28 | 0.00 |  |
| 13 | Jinx | +0.28 | 0.28 | 0.00 |  |
| 14 | Lissandra | +0.28 | 0.28 | 0.00 |  |
| 15 | Ahri | +0.26 | 0.26 | 0.00 |  |
| 16 | Fizz | +0.25 | 0.45 | 0.20 |  |
| 17 | Veigar | +0.24 | 0.24 | 0.00 |  |
| 18 | Viktor | +0.24 | 0.24 | 0.00 |  |
| 19 | Vex | +0.22 | 0.22 | 0.00 |  |
| 20 | Bard | +0.21 | 0.21 | 0.00 |  |
| 21 | Kayle | +0.21 | 0.21 | 0.00 |  |
| 22 | Shen | +0.20 | 0.51 | 0.31 | attack block (Spirit's Refuge) |
| 23 | Aurora | +0.20 | 0.20 | 0.00 |  |
| 24 | Malzahar | +0.20 | 0.20 | 0.00 |  |
| 25 | Xayah | +0.20 | 0.20 | 0.00 |  |
| 26 | Tristana | +0.18 | 0.18 | 0.00 |  |
| 27 | Caitlyn | +0.14 | 0.14 | 0.00 |  |
| 28 | Nilah | +0.12 | 0.46 | 0.34 | attack dodge (Jubilant Veil) |
| 29 | Ashe | +0.09 | 0.09 | 0.00 |  |
| 30 | Morgana | +0.08 | 0.08 | 0.00 |  |
| 31 | Senna | +0.08 | 0.08 | 0.00 |  |
| 32 | Annie | +0.07 | 0.07 | 0.00 |  |
| 33 | Yunara | +0.07 | 0.07 | 0.00 |  |
| 34 | Jax | +0.06 | 0.53 | 0.47 | attack dodge (Counter Strike) |
| 35 | Anivia | +0.06 | 0.06 | 0.00 |  |
| 36 | Milio | +0.06 | 0.06 | 0.00 |  |
| 37 | Aphelios | +0.05 | 0.05 | 0.00 |  |
| 38 | Heimerdinger | +0.05 | 0.05 | 0.00 |  |
| 39 | Kalista | +0.04 | 0.04 | 0.00 |  |
| 40 | Zyra | +0.04 | 0.04 | 0.00 |  |
| 41 | Rammus | +0.03 | 0.50 | 0.47 | attack reflect (Defensive Ball Curl) |
| 42 | Akshan | 0.00 | 0.00 | 0.00 |  |
| 43 | Azir | 0.00 | 0.00 | 0.00 |  |
| 44 | Brand | 0.00 | 0.00 | 0.00 |  |
| 45 | Corki | 0.00 | 0.00 | 0.00 |  |
| 46 | Elise | 0.00 | 0.00 | 0.00 |  |
| 47 | Ezreal | 0.00 | 0.00 | 0.00 |  |
| 48 | Fiddlesticks | 0.00 | 0.00 | 0.00 |  |
| 49 | Gnar | 0.00 | 0.00 | 0.00 |  |
| 50 | Ivern | 0.00 | 0.00 | 0.00 |  |
| 51 | Janna | 0.00 | 0.00 | 0.00 |  |
| 52 | Jayce | 0.00 | 0.00 | 0.00 |  |
| 53 | Jhin | 0.00 | 0.00 | 0.00 |  |
| 54 | Kai'Sa | 0.00 | 0.00 | 0.00 |  |
| 55 | Karma | 0.00 | 0.00 | 0.00 |  |
| 56 | Karthus | 0.00 | 0.00 | 0.00 |  |
| 57 | Kennen | 0.00 | 0.00 | 0.00 |  |
| 58 | Kog'Maw | 0.00 | 0.00 | 0.00 |  |
| 59 | LeBlanc | 0.00 | 0.00 | 0.00 |  |
| 60 | Lucian | 0.00 | 0.00 | 0.00 |  |
| 61 | Lux | 0.00 | 0.00 | 0.00 |  |
| 62 | Miss Fortune | 0.00 | 0.00 | 0.00 |  |
| 63 | Nami | 0.00 | 0.00 | 0.00 |  |
| 64 | Neeko | 0.00 | 0.00 | 0.00 |  |
| 65 | Nidalee | 0.00 | 0.00 | 0.00 |  |
| 66 | Orianna | 0.00 | 0.00 | 0.00 |  |
| 67 | Quinn | 0.00 | 0.00 | 0.00 |  |
| 68 | Renata Glasc | 0.00 | 0.00 | 0.00 |  |
| 69 | Ryze | 0.00 | 0.00 | 0.00 |  |
| 70 | Seraphine | 0.00 | 0.00 | 0.00 |  |
| 71 | Sona | 0.00 | 0.00 | 0.00 |  |
| 72 | Soraka | 0.00 | 0.00 | 0.00 |  |
| 73 | Swain | 0.00 | 0.00 | 0.00 |  |
| 74 | Taliyah | 0.00 | 0.00 | 0.00 |  |
| 75 | Thresh | 0.00 | 0.00 | 0.00 |  |
| 76 | Twisted Fate | 0.00 | 0.00 | 0.00 |  |
| 77 | Twitch | 0.00 | 0.00 | 0.00 |  |
| 78 | Vayne | 0.00 | 0.00 | 0.00 |  |
| 79 | Vel'Koz | 0.00 | 0.00 | 0.00 |  |
| 80 | Xerath | 0.00 | 0.00 | 0.00 |  |
| 81 | Zeri | 0.00 | 0.00 | 0.00 |  |
| 82 | Ziggs | 0.00 | 0.00 | 0.00 |  |
| 83 | Zilean | 0.00 | 0.00 | 0.00 |  |
| 84 | Zoe | 0.00 | 0.00 | 0.00 |  |
| 85 | Camille | -0.03 | 0.20 | 0.23 |  |
| 86 | Master Yi | -0.04 | 0.37 | 0.41 |  |
| 87 | Fiora | -0.06 | 0.38 | 0.44 |  |
| 88 | Kayn | -0.06 | 0.21 | 0.27 |  |
| 89 | Rek'Sai | -0.06 | 0.21 | 0.27 |  |
| 90 | Yone | -0.06 | 0.14 | 0.20 |  |
| 91 | Graves | -0.06 | 0.00 | 0.06 |  |
| 92 | Maokai | -0.07 | 0.40 | 0.47 |  |
| 93 | Poppy | -0.09 | 0.38 | 0.47 |  |
| 94 | Evelynn | -0.10 | 0.21 | 0.31 |  |
| 95 | Shaco | -0.10 | 0.21 | 0.31 |  |
| 96 | Nocturne | -0.11 | 0.36 | 0.47 |  |
| 97 | Zac | -0.11 | 0.30 | 0.41 |  |
| 98 | Zed | -0.11 | 0.20 | 0.31 |  |
| 99 | Kled | -0.11 | 0.05 | 0.16 |  |
| 100 | Pantheon | -0.12 | 0.15 | 0.27 |  |
| 101 | Malphite | -0.14 | 0.33 | 0.47 |  |
| 102 | Gwen | -0.14 | 0.30 | 0.44 |  |
| 103 | Warwick | -0.14 | 0.17 | 0.31 |  |
| 104 | Katarina | -0.16 | 0.31 | 0.47 |  |
| 105 | Singed | -0.17 | 0.77 | 0.94 |  |
| 106 | Aurelion Sol | -0.17 | 0.00 | 0.17 |  |
| 107 | Rakan | -0.17 | 0.00 | 0.17 |  |
| 108 | Smolder | -0.18 | 0.00 | 0.18 |  |
| 109 | Urgot | -0.19 | 0.00 | 0.19 |  |
| 110 | Viego | -0.19 | 0.00 | 0.19 |  |
| 111 | Jarvan IV | -0.20 | 0.00 | 0.20 |  |
| 112 | Sylas | -0.20 | 0.00 | 0.20 |  |
| 113 | Zaahen | -0.22 | 0.05 | 0.27 |  |
| 114 | K'Sante | -0.22 | 0.00 | 0.22 |  |
| 115 | Lillia | -0.22 | 0.00 | 0.22 |  |
| 116 | Briar | -0.23 | 0.00 | 0.23 |  |
| 117 | Naafiri | -0.23 | 0.00 | 0.23 |  |
| 118 | Hecarim | -0.27 | 0.00 | 0.27 |  |
| 119 | Wukong | -0.27 | 0.00 | 0.27 |  |
| 120 | Ornn | -0.27 | 0.00 | 0.27 |  |
| 121 | Rell | -0.27 | 0.00 | 0.27 |  |
| 122 | Bel'Veth | -0.29 | 0.00 | 0.29 |  |
| 123 | Galio | -0.29 | 0.00 | 0.29 |  |
| 124 | Qiyana | -0.29 | 0.00 | 0.29 |  |
| 125 | Volibear | -0.29 | 0.00 | 0.29 |  |
| 126 | Xin Zhao | -0.31 | 0.10 | 0.41 |  |
| 127 | Akali | -0.31 | 0.00 | 0.31 |  |
| 128 | Ambessa | -0.31 | 0.00 | 0.31 |  |
| 129 | Ekko | -0.31 | 0.00 | 0.31 |  |
| 130 | Lee Sin | -0.31 | 0.00 | 0.31 |  |
| 131 | Riven | -0.31 | 0.00 | 0.31 |  |
| 132 | Talon | -0.31 | 0.00 | 0.31 |  |
| 133 | Vi | -0.31 | 0.00 | 0.31 |  |
| 134 | Amumu | -0.33 | 0.14 | 0.47 |  |
| 135 | Draven | -0.35 | 0.00 | 0.35 |  |
| 136 | Syndra | -0.35 | 0.00 | 0.35 |  |
| 137 | Udyr | -0.36 | 0.11 | 0.47 |  |
| 138 | Irelia | -0.38 | 0.00 | 0.38 |  |
| 139 | Aatrox | -0.41 | 0.00 | 0.41 |  |
| 140 | Nautilus | -0.41 | 0.00 | 0.41 |  |
| 141 | Tahm Kench | -0.41 | 0.00 | 0.41 |  |
| 142 | Tryndamere | -0.41 | 0.00 | 0.41 |  |
| 143 | Alistar | -0.43 | 0.04 | 0.47 |  |
| 144 | Nasus | -0.44 | 0.50 | 0.94 | attack speed slow (Wither) |
| 145 | Diana | -0.44 | 0.00 | 0.44 |  |
| 146 | Kassadin | -0.44 | 0.00 | 0.44 |  |
| 147 | Sejuani | -0.44 | 0.00 | 0.44 |  |
| 148 | Shyvana | -0.44 | 0.00 | 0.44 |  |
| 149 | Gragas | -0.47 | 0.00 | 0.47 |  |
| 150 | Illaoi | -0.47 | 0.00 | 0.47 |  |
| 151 | Kha'Zix | -0.47 | 0.00 | 0.47 |  |
| 152 | Leona | -0.47 | 0.00 | 0.47 |  |
| 153 | Renekton | -0.47 | 0.00 | 0.47 |  |
| 154 | Sett | -0.47 | 0.00 | 0.47 |  |
| 155 | Garen | -0.69 | 0.12 | 0.81 |  |
| 156 | Mordekaiser | -0.69 | 0.12 | 0.81 |  |
| 157 | Sion | -0.76 | 0.05 | 0.81 |  |
| 158 | Nunu & Willump | -0.81 | 0.13 | 0.94 |  |
| 159 | Darius | -0.81 | 0.00 | 0.81 |  |
| 160 | Trundle | -0.81 | 0.00 | 0.81 |  |
| 161 | Yorick | -0.81 | 0.00 | 0.81 |  |
| 162 | Skarner | -0.82 | 0.06 | 0.88 |  |
| 163 | Locke | -0.82 | 0.00 | 0.82 |  |
| 164 | Pyke | -0.83 | 0.00 | 0.83 |  |
| 165 | Rengar | -0.86 | 0.08 | 0.94 |  |
| 166 | Gangplank | -0.87 | 0.07 | 0.94 |  |
| 167 | Taric | -0.88 | 0.00 | 0.88 |  |
| 168 | Olaf | -0.89 | 0.05 | 0.94 |  |
| 169 | Blitzcrank | -0.94 | 0.00 | 0.94 |  |
| 170 | Cho'Gath | -0.94 | 0.00 | 0.94 |  |
| 171 | Dr. Mundo | -0.94 | 0.00 | 0.94 |  |
| 172 | Rumble | -0.94 | 0.00 | 0.94 |  |

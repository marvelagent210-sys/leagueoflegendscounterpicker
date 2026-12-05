# Counters to Bel'Veth (patch 26.23)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Bel'Veth: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Bel'Veth wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Belveth --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Fiora | +0.90 | +1.00 | +1.00 | +1.00 | +0.73 | – | +0.02 |
| 2 | Vayne | +0.86 | +1.00 | +1.00 | +1.00 | +0.10 | +1.00 | +0.97 |
| 3 | Nasus | +0.86 | +1.00 | +1.00 | +1.00 | +0.16 | – | +0.93 |
| 4 | Gangplank | +0.85 | +1.00 | +1.00 | +1.00 | +0.12 | – | +0.92 |
| 5 | Kayle | +0.84 | +1.00 | +1.00 | +1.00 | +0.25 | +1.00 | +0.06 |
| 6 | Warwick | +0.84 | +1.00 | +1.00 | +1.00 | +0.22 | – | +0.48 |
| 7 | Shyvana | +0.83 | +1.00 | +1.00 | +1.00 | +0.02 | – | +0.90 |
| 8 | Trundle | +0.83 | +1.00 | +1.00 | +1.00 | −0.00 | – | +0.95 |
| 9 | Aphelios | +0.83 | +1.00 | +1.00 | +1.00 | +0.18 | +1.00 | +0.05 |
| 10 | K'Sante | +0.83 | +1.00 | +1.00 | +1.00 | +0.26 | – | +0.10 |
| 11 | Nocturne | +0.83 | +1.00 | +1.00 | +1.00 | −0.03 | – | +0.94 |
| 12 | Lulu | +0.81 | +1.00 | +1.00 | +1.00 | +0.06 | +1.00 | +0.10 |
| 13 | Nilah | +0.81 | +1.00 | +1.00 | +1.00 | +0.07 | – | +0.39 |
| 14 | Olaf | +0.81 | +1.00 | +1.00 | +1.00 | −0.08 | – | +0.83 |
| 15 | Corki | +0.80 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | +0.04 |
| 16 | Dr. Mundo | +0.80 | +1.00 | +1.00 | +1.00 | −0.10 | – | +0.67 |
| 17 | Gnar | +0.78 | +1.00 | +1.00 | +0.87 | +0.05 | +1.00 | +0.05 |
| 18 | Tryndamere | +0.78 | +1.00 | +1.00 | +1.00 | −0.09 | – | +0.38 |
| 19 | Aatrox | +0.78 | +1.00 | +1.00 | +1.00 | −0.25 | – | +0.77 |
| 20 | Sivir | +0.78 | +1.00 | +1.00 | +0.69 | +0.08 | +1.00 | +0.52 |
| 21 | Darius | +0.77 | +1.00 | +1.00 | +1.00 | −0.04 | – | +0.05 |
| 22 | Illaoi | +0.77 | +1.00 | +0.95 | +1.00 | +0.13 | – | −0.24 |
| 23 | Senna | +0.76 | +1.00 | +0.87 | +1.00 | +0.13 | +0.70 | +0.14 |
| 24 | Wukong | +0.76 | +1.00 | +1.00 | +1.00 | −0.26 | – | +0.43 |
| 25 | Xin Zhao | +0.75 | +1.00 | +1.00 | +1.00 | −0.05 | – | −0.30 |
| 26 | Quinn | +0.75 | +1.00 | +1.00 | +1.00 | −0.10 | +1.00 | −0.77 |
| 27 | Kog'Maw | +0.64 | +1.00 | +1.00 | +0.00 | +0.14 | +1.00 | +0.38 |
| 28 | Graves | +0.57 | +1.00 | +1.00 | +1.00 | +0.10 | −1.00 | −0.90 |
| 29 | Taric | +0.56 | +1.00 | +1.00 | +0.00 | −0.01 | – | +0.15 |
| 30 | Yone | +0.55 | +1.00 | +1.00 | +0.04 | +0.05 | – | −0.47 |
| 31 | Karma | +0.54 | +0.95 | +0.08 | +1.00 | +0.04 | +0.75 | +0.13 |
| 32 | Camille | +0.53 | +1.00 | +0.00 | +1.00 | +0.17 | – | +0.09 |
| 33 | Jax | +0.52 | +1.00 | +0.05 | +1.00 | −0.07 | – | +0.26 |
| 34 | Sion | +0.51 | +0.00 | +1.00 | +1.00 | −0.03 | – | +0.34 |
| 35 | Ashe | +0.51 | −0.33 | +1.00 | +1.00 | +0.21 | +1.00 | +0.15 |
| 36 | Zeri | +0.43 | +1.00 | +1.00 | −1.00 | −0.04 | +1.00 | +0.76 |
| 37 | Teemo | +0.43 | +1.00 | +1.00 | −0.99 | +0.12 | +1.00 | +0.14 |
| 38 | Orianna | +0.42 | +1.00 | +1.00 | −0.98 | +0.10 | +1.00 | +0.03 |
| 39 | Cho'Gath | +0.41 | +1.00 | +1.00 | −0.61 | +0.05 | – | −0.25 |
| 40 | Yorick | +0.41 | +1.00 | +1.00 | −0.88 | −0.00 | – | +0.96 |
| 41 | Bard | +0.41 | +0.32 | +0.93 | +0.94 | +0.01 | −1.00 | +0.25 |
| 42 | Twisted Fate | +0.40 | +1.00 | +1.00 | −1.00 | +0.09 | +1.00 | −0.26 |
| 43 | Gwen | +0.39 | +1.00 | +1.00 | −1.00 | +0.21 | – | +0.43 |
| 44 | Elise | +0.38 | +0.88 | +1.00 | +0.00 | +0.02 | −1.00 | +0.07 |
| 45 | Ezreal | +0.36 | +0.96 | +0.71 | −0.49 | −0.02 | +0.38 | +0.04 |
| 46 | Zaahen | +0.36 | +1.00 | +1.00 | −1.00 | −0.03 | – | +0.55 |
| 47 | Ambessa | +0.35 | +1.00 | +1.00 | −1.00 | −0.01 | – | +0.42 |
| 48 | Braum | +0.33 | +1.00 | +1.00 | −1.00 | −0.13 | – | +0.37 |
| 49 | Irelia | +0.32 | +1.00 | +0.24 | −0.27 | +0.05 | – | +0.45 |
| 50 | Heimerdinger | +0.30 | −0.94 | +0.83 | +1.00 | +0.26 | +0.83 | +0.07 |
| 51 | Poppy | +0.29 | +1.00 | −1.00 | +1.00 | +0.24 | – | +0.49 |
| 52 | Caitlyn | +0.26 | +0.92 | +0.51 | −1.00 | +0.03 | +1.00 | −0.05 |
| 53 | Pantheon | +0.22 | +1.00 | −1.00 | +1.00 | +0.11 | – | −0.46 |
| 54 | Ivern | +0.22 | +1.00 | +1.00 | −1.00 | −0.02 | −1.00 | +0.36 |
| 55 | Milio | +0.17 | +0.33 | +1.00 | −1.00 | +0.19 | +0.02 | +0.01 |
| 56 | Mordekaiser | +0.16 | +0.62 | +0.71 | −0.98 | +0.03 | – | +0.13 |
| 57 | Morgana | +0.15 | +0.80 | +0.07 | −1.00 | +0.06 | +0.88 | +0.67 |
| 58 | Annie | +0.14 | −0.99 | +1.00 | +0.00 | +0.15 | +1.00 | +0.21 |
| 59 | Yunara | +0.12 | −0.16 | +1.00 | −1.00 | +0.07 | +1.00 | +0.09 |
| 60 | Jinx | +0.06 | +0.99 | −0.08 | −1.00 | +0.05 | +0.24 | −0.01 |
| 61 | Xayah | −0.00 | −0.81 | +1.00 | −1.00 | +0.15 | +1.00 | +0.63 |
| 62 | Rakan | −0.03 | +1.00 | −1.00 | +0.25 | +0.08 | −1.00 | +0.20 |
| 63 | Kled | −0.04 | +1.00 | −0.72 | −0.62 | −0.03 | – | +0.38 |
| 64 | Kindred | −0.06 | +1.00 | −1.00 | −1.00 | +0.21 | +1.00 | +0.20 |
| 65 | Syndra | −0.08 | −1.00 | +1.00 | −1.00 | +0.01 | +1.00 | +0.34 |
| 66 | Kai'Sa | −0.10 | −0.87 | +0.91 | −1.00 | −0.11 | +1.00 | +0.08 |
| 67 | Zilean | −0.14 | −1.00 | +1.00 | −1.00 | −0.01 | +0.56 | +0.10 |
| 68 | Tahm Kench | −0.14 | −0.60 | +1.00 | −1.00 | −0.09 | – | −0.29 |
| 69 | Anivia | −0.19 | +0.07 | −1.00 | +0.04 | +0.01 | +0.22 | +0.21 |
| 70 | Brand | −0.21 | +0.35 | −0.02 | −1.00 | +0.05 | −1.00 | +0.05 |
| 71 | Yasuo | −0.30 | −1.00 | −1.00 | +1.00 | +0.09 | – | +0.42 |
| 72 | Neeko | −0.31 | −0.71 | +0.24 | −1.00 | −0.00 | +0.20 | −0.37 |
| 73 | Lee Sin | −0.32 | −1.00 | −0.96 | +1.00 | −0.11 | – | +0.29 |
| 74 | Garen | −0.34 | −1.00 | −1.00 | +1.00 | −0.08 | – | +0.11 |
| 75 | Varus | −0.38 | −1.00 | +0.62 | −1.00 | +0.01 | −1.00 | +0.34 |
| 76 | Hwei | −0.39 | −1.00 | −1.00 | +1.00 | +0.01 | −1.00 | +0.21 |
| 77 | Thresh | −0.41 | −0.52 | −0.06 | −1.00 | −0.06 | −0.41 | −0.38 |
| 78 | Viego | −0.45 | −0.96 | +0.35 | −1.00 | −0.18 | – | −0.51 |
| 79 | Vex | −0.51 | +0.02 | −0.96 | −0.97 | −0.01 | −0.94 | +0.24 |
| 80 | Jhin | −0.52 | −0.84 | −0.47 | −1.00 | +0.03 | +0.00 | −0.00 |
| 81 | Miss Fortune | −0.54 | −0.82 | −1.00 | −1.00 | +0.10 | +1.00 | +0.02 |
| 82 | Tristana | −0.54 | −0.95 | −0.95 | −1.00 | +0.16 | +1.00 | +0.21 |
| 83 | Riven | −0.55 | −1.00 | −1.00 | +0.00 | −0.20 | – | +0.67 |
| 84 | Malphite | −0.56 | −0.67 | −1.00 | −0.67 | +0.12 | – | +0.51 |
| 85 | Aurora | −0.57 | −1.00 | −1.00 | −1.00 | +0.07 | +1.00 | +0.42 |
| 86 | Kennen | −0.60 | −1.00 | −1.00 | −1.00 | +0.02 | +1.00 | −0.00 |
| 87 | Kalista | −0.61 | −1.00 | −1.00 | −1.00 | −0.07 | +1.00 | +0.01 |
| 88 | Jayce | −0.61 | −1.00 | −0.62 | −0.69 | −0.21 | – | +0.44 |
| 89 | Cassiopeia | −0.63 | −1.00 | −1.00 | −0.61 | +0.18 | −0.57 | +0.35 |
| 90 | Sett | −0.66 | −1.00 | −0.95 | −0.56 | +0.06 | – | −0.10 |
| 91 | Udyr | −0.67 | −1.00 | −1.00 | −0.85 | +0.16 | – | +0.85 |
| 92 | Smolder | −0.69 | −1.00 | −0.91 | −1.00 | +0.15 | −0.37 | +0.07 |
| 93 | Volibear | −0.70 | −0.90 | −1.00 | −0.90 | +0.01 | – | +0.41 |
| 94 | Rengar | −0.71 | −1.00 | −1.00 | −1.00 | +0.20 | – | +0.69 |
| 95 | Aurelion Sol | −0.72 | −1.00 | −1.00 | −1.00 | +0.52 | −1.00 | +0.10 |
| 96 | Sona | −0.72 | −1.00 | −0.89 | −0.89 | +0.06 | −1.00 | +0.47 |
| 97 | Ornn | −0.73 | −1.00 | −1.00 | −1.00 | +0.27 | – | +0.02 |
| 98 | Zed | −0.75 | −1.00 | −1.00 | −1.00 | −0.11 | – | +0.86 |
| 99 | Alistar | −0.75 | −1.00 | −1.00 | −1.00 | +0.10 | – | +0.23 |
| 100 | Gragas | −0.75 | −1.00 | −1.00 | −1.00 | −0.00 | – | +0.43 |
| 101 | Amumu | −0.76 | −1.00 | −1.00 | −1.00 | −0.04 | – | +0.53 |
| 102 | Leona | −0.76 | −1.00 | −1.00 | −1.00 | +0.01 | – | +0.37 |
| 103 | Karthus | −0.76 | −1.00 | −1.00 | −1.00 | +0.22 | −1.00 | +0.20 |
| 104 | Ziggs | −0.76 | −0.95 | −1.00 | −1.00 | +0.16 | −1.00 | +0.09 |
| 105 | Sylas | −0.76 | −1.00 | −1.00 | −1.00 | −0.04 | – | +0.43 |
| 106 | Kassadin | −0.76 | −1.00 | −1.00 | −1.00 | −0.07 | – | +0.52 |
| 107 | Lissandra | −0.76 | −1.00 | −1.00 | −1.00 | +0.16 | −1.00 | +0.28 |
| 108 | Janna | −0.76 | −0.94 | −1.00 | −1.00 | +0.05 | −0.89 | +0.07 |
| 109 | Lucian | −0.76 | −1.00 | −1.00 | −1.00 | +0.08 | −1.00 | +0.49 |
| 110 | Rammus | −0.77 | −0.96 | −1.00 | −1.00 | −0.18 | – | +0.52 |
| 111 | Singed | −0.77 | −1.00 | −1.00 | −1.00 | +0.05 | – | +0.04 |
| 112 | Hecarim | −0.77 | −1.00 | −1.00 | −1.00 | +0.00 | – | +0.16 |
| 113 | Kayn | −0.77 | −1.00 | −1.00 | −1.00 | −0.07 | – | +0.38 |
| 114 | Evelynn | −0.77 | −1.00 | −1.00 | −1.00 | +0.03 | – | −0.00 |
| 115 | Nunu & Willump | −0.77 | −1.00 | −1.00 | −1.00 | −0.02 | – | +0.16 |
| 116 | Nami | −0.77 | −1.00 | −0.98 | −0.99 | +0.07 | −1.00 | +0.19 |
| 117 | Vi | −0.77 | −1.00 | −0.95 | −0.95 | −0.11 | – | −0.02 |
| 118 | Jarvan IV | −0.77 | −1.00 | −1.00 | −1.00 | −0.21 | – | +0.69 |
| 119 | Samira | −0.78 | −0.92 | −1.00 | −0.99 | +0.01 | −1.00 | +0.02 |
| 120 | Fizz | −0.78 | −1.00 | −1.00 | −1.00 | −0.15 | – | +0.49 |
| 121 | Shen | −0.78 | −1.00 | −1.00 | −1.00 | −0.13 | – | +0.40 |
| 122 | Twitch | −0.78 | −1.00 | −1.00 | −1.00 | +0.08 | −1.00 | +0.20 |
| 123 | Galio | −0.78 | −1.00 | −1.00 | −1.00 | −0.08 | – | +0.24 |
| 124 | Master Yi | −0.78 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | +0.63 |
| 125 | Xerath | −0.78 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | +0.36 |
| 126 | Lillia | −0.78 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | +0.49 |
| 127 | Akshan | −0.78 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | +0.17 |
| 128 | Taliyah | −0.78 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | +0.25 |
| 129 | Azir | −0.78 | −1.00 | −1.00 | −1.00 | +0.11 | −1.00 | +0.03 |
| 130 | Maokai | −0.78 | −1.00 | −1.00 | −1.00 | −0.10 | – | +0.21 |
| 131 | Zoe | −0.78 | −1.00 | −1.00 | −1.00 | +0.08 | −1.00 | +0.07 |
| 132 | Sejuani | −0.78 | −1.00 | −1.00 | −1.00 | −0.15 | – | +0.33 |
| 133 | Rumble | −0.79 | −1.00 | −1.00 | −1.00 | −0.18 | – | +0.40 |
| 134 | Seraphine | −0.79 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | +0.14 |
| 135 | Skarner | −0.79 | −1.00 | −1.00 | −1.00 | −0.03 | – | −0.07 |
| 136 | Naafiri | −0.79 | −1.00 | −1.00 | −1.00 | −0.11 | – | +0.15 |
| 137 | Ahri | −0.79 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | +0.36 |
| 138 | Veigar | −0.79 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | +0.01 |
| 139 | Viktor | −0.79 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | +0.20 |
| 140 | Zac | −0.79 | −1.00 | −1.00 | −1.00 | −0.07 | – | −0.01 |
| 141 | Fiddlesticks | −0.79 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | +0.02 |
| 142 | Soraka | −0.79 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | +0.01 |
| 143 | Nautilus | −0.79 | −1.00 | −1.00 | −1.00 | +0.13 | −1.00 | −0.19 |
| 144 | Vel'Koz | −0.79 | −1.00 | −1.00 | −1.00 | +0.20 | −1.00 | −0.43 |
| 145 | Shaco | −0.79 | −1.00 | −1.00 | −1.00 | −0.09 | – | +0.02 |
| 146 | Draven | −0.79 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | +0.10 |
| 147 | Mel | −0.79 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | +0.12 |
| 148 | Ryze | −0.79 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | −0.09 |
| 149 | Yuumi | −0.80 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.04 |
| 150 | Urgot | −0.80 | −1.00 | −1.00 | −1.00 | +0.32 | −1.00 | −0.94 |
| 151 | Zyra | −0.80 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | +0.09 |
| 152 | LeBlanc | −0.80 | −1.00 | −1.00 | −1.00 | −0.06 | −1.00 | +0.16 |
| 153 | Renekton | −0.80 | −1.00 | −1.00 | −1.00 | −0.16 | – | +0.05 |
| 154 | Briar | −0.80 | −1.00 | −1.00 | −1.00 | −0.29 | – | +0.38 |
| 155 | Locke | −0.81 | −1.00 | −1.00 | −1.00 | −0.05 | – | −0.34 |
| 156 | Nidalee | −0.81 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | −0.08 |
| 157 | Kha'Zix | −0.81 | −1.00 | −1.00 | −1.00 | −0.37 | – | +0.59 |
| 158 | Malzahar | −0.81 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | −0.24 |
| 159 | Blitzcrank | −0.81 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.39 |
| 160 | Swain | −0.81 | −1.00 | −1.00 | −1.00 | +0.08 | −1.00 | −0.52 |
| 161 | Talon | −0.81 | −1.00 | −1.00 | −1.00 | −0.32 | – | +0.29 |
| 162 | Lux | −0.82 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.45 |
| 163 | Akali | −0.82 | −1.00 | −1.00 | −1.00 | −0.34 | – | +0.21 |
| 164 | Rek'Sai | −0.83 | −1.00 | −1.00 | −1.00 | −0.32 | – | +0.06 |
| 165 | Ekko | −0.83 | −1.00 | −1.00 | −1.00 | −0.29 | – | −0.07 |
| 166 | Katarina | −0.83 | −1.00 | −1.00 | −1.00 | −0.36 | – | +0.12 |
| 167 | Vladimir | −0.83 | −1.00 | −1.00 | −1.00 | −0.25 | −1.00 | +0.12 |
| 168 | Diana | −0.83 | −1.00 | −1.00 | −1.00 | −0.23 | – | −0.28 |
| 169 | Rell | −0.84 | −1.00 | −1.00 | −1.00 | −0.13 | −1.00 | −0.37 |
| 170 | Renata Glasc | −0.84 | −1.00 | −1.00 | −1.00 | −0.02 | −1.00 | −0.75 |
| 171 | Qiyana | −0.84 | −1.00 | −1.00 | −1.00 | −0.47 | – | +0.24 |
| 172 | Pyke | −0.86 | −1.00 | −1.00 | −1.00 | −0.48 | – | −0.02 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Bel'Veth's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Bel'Veth's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Belveth` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Singed (net +1.65)

- **0.49** grounding: Mega Adhesive grounds Bel'Veth, who then can't cast Endless Banquet. Grounded while in the area; 13 s cooldown. (Singed W Mega Adhesive → Bel'Veth R Endless Banquet)
- **0.44** grounding: Mega Adhesive grounds Bel'Veth, who then can't cast Void Surge. Grounded while in the area; 13 s cooldown. (Singed W Mega Adhesive → Bel'Veth Q Void Surge)
- **0.40** anti-heal: Insanity Potion's Grievous Wounds cuts Bel'Veth's healing from Endless Banquet by 40%. (Singed R Insanity Potion → Bel'Veth R Endless Banquet)

#### 2. Yuumi (net +1.13)

- **1.00** untargetable: You and Me! makes Yuumi untargetable, dodging Bel'Veth's Endless Banquet. Untargetable for ?; Endless Banquet takes 1 s to land, enough to react. Does not destroy inbound projectiles, special cased to be targetable to turrets. (Yuumi W You and Me! → Bel'Veth R Endless Banquet)
- **0.70** untargetable: You and Me! makes Yuumi untargetable, dodging Bel'Veth's Above and Below. Untargetable for ?; Above and Below takes 0.5 s to land, enough to react. Does not destroy inbound projectiles, special cased to be targetable to turrets. (Yuumi W You and Me! → Bel'Veth W Above and Below)
- **0.20** range: Yuumi's basic attacks reach 275 units farther than Bel'Veth's (425 vs 150 attack range). Bel'Veth closes the gap with Endless Banquet, Void Surge. (Yuumi basic attacks → Bel'Veth basic attacks)
- Watch out: Above and Below's airborne interrupts Yuumi's Final Chapter (normal channel).

#### 3. Sivir (net +0.97)

- **0.47** spell shield: Spell Shield's spell shield blocks Bel'Veth's Above and Below. Spell shield for 1.5 s, long enough to use ahead of Above and Below. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Bel'Veth W Above and Below)
- **0.43** spell shield: Spell Shield's spell shield blocks Bel'Veth's Endless Banquet. Spell shield for 1.5 s, long enough to use ahead of Endless Banquet. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Bel'Veth R Endless Banquet)
- **0.29** range: Sivir's basic attacks reach 350 units farther than Bel'Veth's (500 vs 150 attack range). Bel'Veth closes the gap with Endless Banquet, Void Surge. (Sivir basic attacks → Bel'Veth basic attacks)

#### 4. Fizz (net +0.94)

- **0.70** untargetable: Playful makes Fizz untargetable, dodging Bel'Veth's Above and Below. Untargetable for 0.75 s; Above and Below takes 0.5 s to land, enough to react. (Fizz E Playful → Bel'Veth W Above and Below)
- **0.48** untargetable: Playful makes Fizz untargetable, dodging Bel'Veth's Endless Banquet. Untargetable for 0.75 s; Endless Banquet takes 1 s to land, enough to react. (Fizz E Playful → Bel'Veth R Endless Banquet)

#### 5. Nocturne (net +0.86)

- **0.56** spell shield: Shroud of Darkness's spell shield blocks Bel'Veth's Above and Below. Spell shield for 1.5 s, long enough to use ahead of Above and Below. A spell shield blocks only the first enemy ability that reaches it. (Nocturne W Shroud of Darkness → Bel'Veth W Above and Below)
- **0.45** spell shield: Shroud of Darkness's spell shield blocks Bel'Veth's Endless Banquet. Spell shield for 1.5 s, long enough to use ahead of Endless Banquet. A spell shield blocks only the first enemy ability that reaches it. (Nocturne W Shroud of Darkness → Bel'Veth R Endless Banquet)
- **0.07** cc immunity: Paranoia is displacement immune, ignoring Bel'Veth's Above and Below (airborne) during it. Only during Paranoia. (Nocturne R Paranoia → Bel'Veth W Above and Below)

#### 6. Cassiopeia (net +0.85)

- **0.48** grounding: Miasma grounds Bel'Veth, who then can't cast Endless Banquet. Grounded while in the area; 16 s cooldown. (Cassiopeia W Miasma → Bel'Veth R Endless Banquet)
- **0.43** grounding: Miasma grounds Bel'Veth, who then can't cast Void Surge. Grounded while in the area; 16 s cooldown. (Cassiopeia W Miasma → Bel'Veth Q Void Surge)
- **0.15** range: Cassiopeia's basic attacks reach 400 units farther than Bel'Veth's (550 vs 150 attack range). Bel'Veth closes the gap with Endless Banquet, Void Surge. (Cassiopeia basic attacks → Bel'Veth basic attacks)

#### 7. Maokai (net +0.85)

- **0.62** untargetable: Twisted Advance makes Maokai untargetable, dodging Bel'Veth's Above and Below. Untargetable for 1.4 s; Above and Below takes 0.5 s to land, enough to react. (Maokai W Twisted Advance → Bel'Veth W Above and Below)
- **0.46** untargetable: Twisted Advance makes Maokai untargetable, dodging Bel'Veth's Endless Banquet. Untargetable for 1.4 s; Endless Banquet takes 1 s to land, enough to react. (Maokai W Twisted Advance → Bel'Veth R Endless Banquet)

#### 8. Fiora (net +0.83)

- **0.59** parry: Riposte parries Bel'Veth's Above and Below and stuns back. Parry for 0.75 s; Above and Below takes 0.5 s to land, enough to react. Negating Above and Below's immobilizing effect turns Riposte's slow into a stun (2 s). (Fiora W Riposte → Bel'Veth W Above and Below)
- **0.44** parry: Riposte parries Bel'Veth's Endless Banquet. Parry for 0.75 s; Endless Banquet takes 1 s to land, enough to react. (Fiora W Riposte → Bel'Veth R Endless Banquet)
- **0.09** attack speed slow: Riposte cuts Bel'Veth's attack speed by 25% for 2 s. 2 s on a 16 s cooldown. (Fiora W Riposte → Bel'Veth basic attacks)

#### 9. Xayah (net +0.81)

- **0.41** untargetable: Featherstorm makes Xayah untargetable, dodging Bel'Veth's Endless Banquet. Untargetable for 1.5 s, long enough to use ahead of Endless Banquet. (Xayah R Featherstorm → Bel'Veth R Endless Banquet)
- **0.31** untargetable: Featherstorm makes Xayah untargetable, dodging Bel'Veth's Above and Below. Untargetable for 1.5 s, long enough to use ahead of Above and Below. (Xayah R Featherstorm → Bel'Veth W Above and Below)
- **0.24** range: Xayah's basic attacks reach 375 units farther than Bel'Veth's (525 vs 150 attack range). Bel'Veth closes the gap with Endless Banquet, Void Surge. (Xayah basic attacks → Bel'Veth basic attacks)

#### 10. Bard (net +0.79)

- **0.41** untargetable: Tempered Fate makes Bard untargetable, dodging Bel'Veth's Endless Banquet. Untargetable for 2.5 s, long enough to use ahead of Endless Banquet. (Bard R Tempered Fate → Bel'Veth R Endless Banquet)
- **0.32** untargetable: Tempered Fate makes Bard untargetable, dodging Bel'Veth's Above and Below. Untargetable for 2.5 s, long enough to use ahead of Above and Below. (Bard R Tempered Fate → Bel'Veth W Above and Below)
- **0.22** range: Bard's basic attacks reach 350 units farther than Bel'Veth's (500 vs 150 attack range). Bel'Veth closes the gap with Endless Banquet, Void Surge. (Bard basic attacks → Bel'Veth basic attacks)

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Singed | +1.65 | 1.65 | 0.00 | grounding (Mega Adhesive), grounding (Mega Adhesive) |
| 2 | Yuumi | +1.13 | 1.55 | 0.42 |  |
| 3 | Sivir | +0.97 | 0.97 | 0.00 |  |
| 4 | Fizz | +0.94 | 0.94 | 0.00 |  |
| 5 | Nocturne | +0.86 | 0.86 | 0.00 |  |
| 6 | Cassiopeia | +0.85 | 0.85 | 0.00 | grounding (Miasma), grounding (Miasma) |
| 7 | Maokai | +0.85 | 0.85 | 0.00 |  |
| 8 | Fiora | +0.83 | 0.83 | 0.00 |  |
| 9 | Xayah | +0.81 | 0.81 | 0.00 |  |
| 10 | Bard | +0.79 | 0.79 | 0.00 |  |
| 11 | Lissandra | +0.78 | 0.78 | 0.00 |  |
| 12 | Aurora | +0.77 | 0.77 | 0.00 |  |
| 13 | Udyr | +0.76 | 0.76 | 0.00 |  |
| 14 | Vladimir | +0.73 | 0.82 | 0.09 |  |
| 15 | Jax | +0.71 | 0.71 | 0.00 | attack dodge (Counter Strike), attack dodge (Counter Strike) |
| 16 | Teemo | +0.71 | 0.71 | 0.00 | blind (Blinding Dart) |
| 17 | Varus | +0.70 | 0.81 | 0.11 |  |
| 18 | Gwen | +0.69 | 0.69 | 0.00 |  |
| 19 | Morgana | +0.67 | 0.67 | 0.00 |  |
| 20 | Master Yi | +0.63 | 0.86 | 0.23 |  |
| 21 | Nilah | +0.62 | 0.62 | 0.00 |  |
| 22 | Lulu | +0.60 | 0.60 | 0.00 |  |
| 23 | Camille | +0.59 | 0.59 | 0.00 |  |
| 24 | Rek'Sai | +0.59 | 0.59 | 0.00 |  |
| 25 | Evelynn | +0.57 | 0.57 | 0.00 |  |
| 26 | Shaco | +0.57 | 0.57 | 0.00 |  |
| 27 | Zed | +0.56 | 0.56 | 0.00 |  |
| 28 | Rengar | +0.54 | 0.54 | 0.00 |  |
| 29 | Kayle | +0.52 | 0.52 | 0.00 |  |
| 30 | Vex | +0.51 | 0.51 | 0.00 |  |
| 31 | Kalista | +0.49 | 0.49 | 0.00 |  |
| 32 | Poppy | +0.47 | 0.67 | 0.20 | dash stop (Steadfast Presence) |
| 33 | Gangplank | +0.47 | 0.47 | 0.00 |  |
| 34 | Viktor | +0.46 | 0.46 | 0.00 |  |
| 35 | Jinx | +0.45 | 0.45 | 0.00 |  |
| 36 | Kled | +0.43 | 0.43 | 0.00 |  |
| 37 | Hwei | +0.42 | 0.42 | 0.00 |  |
| 38 | Veigar | +0.42 | 0.42 | 0.00 |  |
| 39 | Ahri | +0.41 | 0.41 | 0.00 |  |
| 40 | Aphelios | +0.40 | 0.40 | 0.00 |  |
| 41 | Nasus | +0.39 | 0.39 | 0.00 |  |
| 42 | Malzahar | +0.38 | 0.78 | 0.40 |  |
| 43 | Milio | +0.38 | 0.38 | 0.00 |  |
| 44 | Olaf | +0.37 | 0.37 | 0.00 |  |
| 45 | Zaahen | +0.37 | 0.37 | 0.00 |  |
| 46 | Katarina | +0.35 | 0.63 | 0.28 |  |
| 47 | Malphite | +0.32 | 0.32 | 0.00 |  |
| 48 | Alistar | +0.30 | 0.30 | 0.00 |  |
| 49 | Yone | +0.30 | 0.30 | 0.00 |  |
| 50 | Garen | +0.29 | 0.29 | 0.00 |  |
| 51 | Kindred | +0.29 | 0.29 | 0.00 |  |
| 52 | Twitch | +0.29 | 0.29 | 0.00 |  |
| 53 | Vayne | +0.29 | 0.29 | 0.00 |  |
| 54 | Zeri | +0.29 | 0.29 | 0.00 |  |
| 55 | Xin Zhao | +0.28 | 0.28 | 0.00 |  |
| 56 | Heimerdinger | +0.27 | 0.27 | 0.00 |  |
| 57 | Sona | +0.27 | 0.27 | 0.00 |  |
| 58 | Renata Glasc | +0.26 | 0.26 | 0.00 |  |
| 59 | Shen | +0.25 | 0.70 | 0.45 | attack block (Spirit's Refuge) |
| 60 | Sion | +0.24 | 0.39 | 0.15 |  |
| 61 | Ashe | +0.24 | 0.24 | 0.00 |  |
| 62 | Draven | +0.24 | 0.24 | 0.00 |  |
| 63 | Kai'Sa | +0.24 | 0.24 | 0.00 |  |
| 64 | Tristana | +0.24 | 0.24 | 0.00 |  |
| 65 | Yunara | +0.24 | 0.24 | 0.00 |  |
| 66 | Amumu | +0.23 | 0.23 | 0.00 |  |
| 67 | Corki | +0.22 | 0.22 | 0.00 |  |
| 68 | Elise | +0.22 | 0.22 | 0.00 |  |
| 69 | Ezreal | +0.22 | 0.22 | 0.00 |  |
| 70 | Senna | +0.22 | 0.22 | 0.00 |  |
| 71 | Smolder | +0.22 | 0.22 | 0.00 |  |
| 72 | Zilean | +0.22 | 0.22 | 0.00 |  |
| 73 | Zoe | +0.22 | 0.22 | 0.00 |  |
| 74 | Gnar | +0.21 | 0.21 | 0.00 |  |
| 75 | Jayce | +0.19 | 0.19 | 0.00 |  |
| 76 | Kennen | +0.19 | 0.19 | 0.00 |  |
| 77 | Lux | +0.19 | 0.19 | 0.00 |  |
| 78 | Nidalee | +0.19 | 0.19 | 0.00 |  |
| 79 | Samira | +0.19 | 0.19 | 0.00 |  |
| 80 | Azir | +0.18 | 0.18 | 0.00 |  |
| 81 | Mel | +0.18 | 0.18 | 0.00 |  |
| 82 | Seraphine | +0.18 | 0.18 | 0.00 |  |
| 83 | Soraka | +0.18 | 0.18 | 0.00 |  |
| 84 | Ziggs | +0.18 | 0.18 | 0.00 |  |
| 85 | Kog'Maw | +0.17 | 0.17 | 0.00 |  |
| 86 | Orianna | +0.17 | 0.17 | 0.00 |  |
| 87 | Anivia | +0.16 | 0.16 | 0.00 |  |
| 88 | Skarner | +0.16 | 0.16 | 0.00 |  |
| 89 | Zyra | +0.16 | 0.16 | 0.00 |  |
| 90 | Annie | +0.15 | 0.15 | 0.00 |  |
| 91 | Brand | +0.15 | 0.15 | 0.00 |  |
| 92 | Graves | +0.15 | 0.15 | 0.00 |  |
| 93 | Nami | +0.15 | 0.15 | 0.00 |  |
| 94 | Neeko | +0.15 | 0.15 | 0.00 |  |
| 95 | Syndra | +0.15 | 0.15 | 0.00 |  |
| 96 | Karma | +0.14 | 0.14 | 0.00 |  |
| 97 | K'Sante | +0.14 | 0.14 | 0.00 |  |
| 98 | LeBlanc | +0.14 | 0.14 | 0.00 |  |
| 99 | Swain | +0.13 | 0.13 | 0.00 |  |
| 100 | Kayn | +0.12 | 0.57 | 0.45 |  |
| 101 | Thresh | +0.12 | 0.12 | 0.00 |  |
| 102 | Mordekaiser | +0.09 | 0.09 | 0.00 |  |
| 103 | Urgot | +0.09 | 0.09 | 0.00 |  |
| 104 | Rammus | +0.08 | 0.38 | 0.30 |  |
| 105 | Hecarim | +0.07 | 0.07 | 0.00 |  |
| 106 | Illaoi | +0.07 | 0.07 | 0.00 |  |
| 107 | Jarvan IV | +0.07 | 0.07 | 0.00 |  |
| 108 | Ornn | +0.07 | 0.07 | 0.00 |  |
| 109 | Rakan | +0.07 | 0.07 | 0.00 |  |
| 110 | Sett | +0.07 | 0.07 | 0.00 |  |
| 111 | Shyvana | +0.07 | 0.07 | 0.00 |  |
| 112 | Volibear | +0.07 | 0.07 | 0.00 |  |
| 113 | Aurelion Sol | +0.06 | 0.15 | 0.09 |  |
| 114 | Lillia | +0.06 | 0.06 | 0.00 |  |
| 115 | Quinn | +0.04 | 0.24 | 0.20 |  |
| 116 | Aatrox | 0.00 | 0.00 | 0.00 |  |
| 117 | Akali | 0.00 | 0.00 | 0.00 |  |
| 118 | Ambessa | 0.00 | 0.00 | 0.00 |  |
| 119 | Blitzcrank | 0.00 | 0.00 | 0.00 |  |
| 120 | Braum | 0.00 | 0.00 | 0.00 |  |
| 121 | Briar | 0.00 | 0.00 | 0.00 |  |
| 122 | Cho'Gath | 0.00 | 0.00 | 0.00 |  |
| 123 | Darius | 0.00 | 0.00 | 0.00 |  |
| 124 | Diana | 0.00 | 0.00 | 0.00 |  |
| 125 | Dr. Mundo | 0.00 | 0.00 | 0.00 |  |
| 126 | Ekko | 0.00 | 0.00 | 0.00 |  |
| 127 | Irelia | 0.00 | 0.00 | 0.00 |  |
| 128 | Kassadin | 0.00 | 0.00 | 0.00 |  |
| 129 | Kha'Zix | 0.00 | 0.00 | 0.00 |  |
| 130 | Lee Sin | 0.00 | 0.00 | 0.00 |  |
| 131 | Leona | 0.00 | 0.00 | 0.00 |  |
| 132 | Locke | 0.00 | 0.00 | 0.00 |  |
| 133 | Wukong | 0.00 | 0.00 | 0.00 |  |
| 134 | Nautilus | 0.00 | 0.00 | 0.00 |  |
| 135 | Qiyana | 0.00 | 0.00 | 0.00 |  |
| 136 | Rell | 0.00 | 0.00 | 0.00 |  |
| 137 | Renekton | 0.00 | 0.00 | 0.00 |  |
| 138 | Riven | 0.00 | 0.00 | 0.00 |  |
| 139 | Rumble | 0.00 | 0.00 | 0.00 |  |
| 140 | Sejuani | 0.00 | 0.00 | 0.00 |  |
| 141 | Sylas | 0.00 | 0.00 | 0.00 |  |
| 142 | Talon | 0.00 | 0.00 | 0.00 |  |
| 143 | Taric | 0.00 | 0.00 | 0.00 |  |
| 144 | Trundle | 0.00 | 0.00 | 0.00 |  |
| 145 | Tryndamere | 0.00 | 0.00 | 0.00 |  |
| 146 | Yasuo | 0.00 | 0.00 | 0.00 |  |
| 147 | Yorick | 0.00 | 0.00 | 0.00 |  |
| 148 | Ivern | -0.03 | 0.12 | 0.15 |  |
| 149 | Caitlyn | -0.04 | 0.24 | 0.28 |  |
| 150 | Lucian | -0.06 | 0.22 | 0.28 |  |
| 151 | Miss Fortune | -0.06 | 0.22 | 0.28 |  |
| 152 | Akshan | -0.07 | 0.21 | 0.28 |  |
| 153 | Twisted Fate | -0.08 | 0.27 | 0.35 |  |
| 154 | Jhin | -0.10 | 0.18 | 0.28 |  |
| 155 | Vel'Koz | -0.11 | 0.17 | 0.28 |  |
| 156 | Warwick | -0.14 | 0.53 | 0.67 |  |
| 157 | Janna | -0.16 | 0.24 | 0.40 |  |
| 158 | Xerath | -0.16 | 0.17 | 0.33 |  |
| 159 | Karthus | -0.16 | 0.12 | 0.28 |  |
| 160 | Pantheon | -0.17 | 0.34 | 0.51 |  |
| 161 | Nunu & Willump | -0.17 | 0.32 | 0.49 |  |
| 162 | Gragas | -0.17 | 0.00 | 0.17 |  |
| 163 | Viego | -0.18 | 0.07 | 0.25 |  |
| 164 | Pyke | -0.18 | 0.00 | 0.18 |  |
| 165 | Ryze | -0.19 | 0.16 | 0.35 |  |
| 166 | Zac | -0.23 | 0.27 | 0.50 |  |
| 167 | Taliyah | -0.31 | 0.17 | 0.48 |  |
| 168 | Fiddlesticks | -0.35 | 0.12 | 0.47 |  |
| 169 | Vi | -0.36 | 0.07 | 0.43 |  |
| 170 | Naafiri | -0.45 | 0.00 | 0.45 |  |
| 171 | Tahm Kench | -0.50 | 0.00 | 0.50 |  |
| 172 | Galio | -0.59 | 0.00 | 0.59 |  |

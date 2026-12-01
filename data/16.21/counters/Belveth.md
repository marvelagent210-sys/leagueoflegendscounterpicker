# Counters to Bel'Veth (patch 26.21)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Bel'Veth: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Bel'Veth wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Belveth --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Fiora | +0.89 | +1.00 | +1.00 | +1.00 | +0.64 | – | +0.02 |
| 2 | Sivir | +0.84 | +1.00 | +1.00 | +1.00 | +0.09 | +1.00 | +0.49 |
| 3 | Nasus | +0.83 | +1.00 | +1.00 | +1.00 | +0.06 | – | +0.80 |
| 4 | Trundle | +0.83 | +1.00 | +1.00 | +1.00 | −0.03 | – | +0.96 |
| 5 | Yorick | +0.83 | +1.00 | +1.00 | +1.00 | −0.04 | – | +0.96 |
| 6 | Shyvana | +0.82 | +1.00 | +1.00 | +1.00 | −0.06 | – | +0.92 |
| 7 | K'Sante | +0.82 | +1.00 | +1.00 | +1.00 | +0.17 | – | +0.18 |
| 8 | Nocturne | +0.81 | +1.00 | +1.00 | +1.00 | −0.13 | – | +0.95 |
| 9 | Olaf | +0.81 | +1.00 | +1.00 | +1.00 | −0.08 | – | +0.81 |
| 10 | Aatrox | +0.80 | +1.00 | +1.00 | +1.00 | −0.02 | – | +0.55 |
| 11 | Karma | +0.80 | +1.00 | +1.00 | +0.95 | +0.03 | +1.00 | +0.14 |
| 12 | Tryndamere | +0.80 | +1.00 | +1.00 | +1.00 | −0.04 | – | +0.49 |
| 13 | Cho'Gath | +0.79 | +1.00 | +1.00 | +1.00 | +0.04 | – | +0.02 |
| 14 | Xin Zhao | +0.77 | +1.00 | +1.00 | +1.00 | −0.07 | – | +0.05 |
| 15 | Bard | +0.77 | +0.92 | +1.00 | +0.94 | −0.02 | +0.90 | +0.24 |
| 16 | Darius | +0.76 | +1.00 | +1.00 | +1.00 | −0.10 | – | +0.04 |
| 17 | Dr. Mundo | +0.76 | +0.92 | +1.00 | +1.00 | −0.21 | – | +0.65 |
| 18 | Illaoi | +0.76 | +1.00 | +0.97 | +0.96 | +0.11 | – | −0.41 |
| 19 | Heimerdinger | +0.75 | +1.00 | +0.75 | +1.00 | +0.25 | +0.74 | +0.07 |
| 20 | Annie | +0.64 | +1.00 | +1.00 | +0.03 | +0.16 | +1.00 | +0.22 |
| 21 | Kog'Maw | +0.64 | +1.00 | +1.00 | +0.00 | +0.14 | +1.00 | +0.40 |
| 22 | Lulu | +0.62 | +1.00 | +1.00 | +1.00 | +0.05 | −0.95 | +0.12 |
| 23 | Ivern | +0.62 | +1.00 | +1.00 | +1.00 | −0.02 | −1.00 | +0.36 |
| 24 | Jax | +0.58 | +1.00 | +1.00 | +0.02 | −0.04 | – | +0.47 |
| 25 | Corki | +0.55 | +0.00 | +1.00 | +1.00 | −0.01 | +1.00 | +0.05 |
| 26 | Wukong | +0.53 | +1.00 | +0.02 | +1.00 | +0.00 | – | +0.49 |
| 27 | Quinn | +0.51 | +1.00 | +0.13 | +1.00 | −0.21 | +1.00 | −0.78 |
| 28 | Taric | +0.51 | +0.02 | +1.00 | +0.98 | −0.01 | – | +0.14 |
| 29 | Zaahen | +0.48 | +1.00 | +1.00 | −0.44 | −0.14 | – | +0.83 |
| 30 | Ashe | +0.45 | +0.26 | +1.00 | +1.00 | +0.20 | −1.00 | +0.17 |
| 31 | Aurora | +0.44 | +1.00 | +1.00 | −0.95 | +0.04 | +1.00 | +0.57 |
| 32 | Zeri | +0.43 | +1.00 | +1.00 | −1.00 | −0.03 | +1.00 | +0.80 |
| 33 | Aphelios | +0.43 | +1.00 | +1.00 | −1.00 | +0.19 | +1.00 | +0.02 |
| 34 | Milio | +0.42 | +0.91 | +1.00 | −0.92 | +0.20 | +0.91 | +0.02 |
| 35 | Orianna | +0.41 | +1.00 | +1.00 | −0.99 | +0.06 | +1.00 | +0.03 |
| 36 | Miss Fortune | +0.41 | +1.00 | +1.00 | −1.00 | +0.07 | +1.00 | +0.04 |
| 37 | Vayne | +0.41 | −0.83 | +1.00 | +1.00 | +0.10 | +1.00 | +0.98 |
| 38 | Twisted Fate | +0.40 | +1.00 | +1.00 | −1.00 | +0.11 | +1.00 | −0.22 |
| 39 | Yunara | +0.36 | +0.76 | +1.00 | −1.00 | +0.08 | +1.00 | +0.13 |
| 40 | Gnar | +0.35 | +1.00 | +0.78 | −1.00 | +0.03 | +1.00 | +0.06 |
| 41 | Ambessa | +0.35 | +1.00 | +1.00 | −1.00 | −0.06 | – | +0.50 |
| 42 | Malphite | +0.33 | +1.00 | −0.77 | +1.00 | +0.08 | – | +0.58 |
| 43 | Gangplank | +0.31 | −0.96 | +1.00 | +1.00 | +0.15 | – | +0.93 |
| 44 | Ezreal | +0.31 | +0.29 | +0.75 | −0.06 | −0.01 | +0.56 | +0.05 |
| 45 | Graves | +0.28 | +1.00 | −1.00 | +1.00 | +0.14 | +1.00 | −0.89 |
| 46 | Camille | +0.25 | +1.00 | −1.00 | +1.00 | +0.13 | – | +0.01 |
| 47 | Sett | +0.23 | −1.00 | +1.00 | +1.00 | +0.03 | – | +0.03 |
| 48 | Vi | +0.21 | +1.00 | −1.00 | +1.00 | −0.10 | – | +0.04 |
| 49 | Kayle | +0.21 | −0.22 | +1.00 | −0.64 | +0.24 | +1.00 | +0.06 |
| 50 | Elise | +0.19 | +0.88 | +0.99 | −0.95 | +0.03 | −1.00 | +0.08 |
| 51 | Caitlyn | +0.18 | +0.92 | +0.56 | −1.00 | +0.03 | +0.09 | −0.04 |
| 52 | Jinx | +0.18 | +1.00 | +0.79 | −1.00 | +0.05 | −0.76 | +0.01 |
| 53 | Sion | +0.12 | −0.34 | +0.00 | +1.00 | −0.17 | – | +0.43 |
| 54 | Yone | +0.10 | +1.00 | +0.07 | −0.59 | −0.24 | – | −0.50 |
| 55 | Nilah | +0.04 | +1.00 | −1.00 | +0.00 | +0.04 | – | +0.53 |
| 56 | Warwick | +0.01 | +1.00 | −0.75 | −0.75 | +0.36 | – | +0.87 |
| 57 | Xayah | +0.00 | −0.81 | +1.00 | −1.00 | +0.14 | +1.00 | +0.67 |
| 58 | Mordekaiser | −0.00 | −0.29 | +1.00 | −0.99 | +0.01 | – | +0.34 |
| 59 | Brand | −0.14 | −0.11 | −0.04 | −1.00 | +0.05 | +0.88 | +0.07 |
| 60 | Rakan | −0.18 | +1.00 | −1.00 | −0.50 | +0.08 | −1.00 | +0.19 |
| 61 | Cassiopeia | −0.18 | −1.00 | +0.98 | −0.62 | +0.18 | −1.00 | +0.42 |
| 62 | Poppy | −0.22 | −0.93 | −0.93 | +1.00 | +0.25 | – | +0.62 |
| 63 | Braum | −0.23 | +1.00 | −1.00 | −1.00 | −0.16 | – | +0.40 |
| 64 | Azir | −0.28 | −1.00 | +1.00 | −1.00 | +0.11 | −1.00 | +0.04 |
| 65 | Viego | −0.29 | −0.96 | +0.96 | −1.00 | −0.21 | – | −0.51 |
| 66 | Yasuo | −0.30 | −1.00 | −1.00 | +1.00 | +0.08 | – | +0.43 |
| 67 | Morgana | −0.30 | −1.00 | −0.69 | +0.91 | +0.05 | −1.00 | +0.70 |
| 68 | Kled | −0.31 | +0.15 | −0.85 | −0.61 | −0.05 | – | +0.41 |
| 69 | Kai'Sa | −0.32 | −0.04 | −0.76 | −1.00 | −0.14 | +1.00 | +0.11 |
| 70 | Lee Sin | −0.33 | −1.00 | −0.96 | +1.00 | −0.13 | – | +0.30 |
| 71 | Garen | −0.33 | −0.97 | −1.00 | +1.00 | −0.10 | – | +0.14 |
| 72 | Pantheon | −0.34 | −0.96 | −1.00 | +1.00 | +0.06 | – | −0.60 |
| 73 | Udyr | −0.48 | −1.00 | −1.00 | +0.07 | +0.01 | – | +0.97 |
| 74 | Hwei | −0.49 | −1.00 | −1.00 | +0.50 | +0.02 | −1.00 | +0.22 |
| 75 | Syndra | −0.53 | −1.00 | −0.86 | −0.92 | +0.01 | +0.96 | +0.42 |
| 76 | Samira | −0.54 | −0.94 | −0.91 | −0.88 | +0.03 | +0.91 | +0.04 |
| 77 | Riven | −0.54 | −1.00 | −1.00 | +0.00 | −0.14 | – | +0.64 |
| 78 | Tristana | −0.56 | −1.00 | −0.95 | −1.00 | +0.13 | +1.00 | +0.21 |
| 79 | Briar | −0.56 | −1.00 | −1.00 | −0.02 | −0.17 | – | +0.43 |
| 80 | Kalista | −0.63 | −1.00 | −1.00 | −1.00 | −0.18 | +1.00 | +0.03 |
| 81 | Neeko | −0.65 | −1.00 | −0.63 | −0.97 | −0.03 | −0.35 | −0.25 |
| 82 | Draven | −0.71 | −0.64 | −1.00 | −1.00 | −0.01 | −1.00 | +0.11 |
| 83 | Rengar | −0.71 | −1.00 | −1.00 | −1.00 | +0.14 | – | +0.84 |
| 84 | Gwen | −0.72 | −1.00 | −1.00 | −1.00 | +0.15 | – | +0.52 |
| 85 | Aurelion Sol | −0.73 | −1.00 | −1.00 | −1.00 | +0.45 | −1.00 | −0.01 |
| 86 | Volibear | −0.73 | −0.94 | −1.00 | −0.94 | −0.06 | – | +0.38 |
| 87 | Kennen | −0.73 | −1.00 | −1.00 | −1.00 | +0.02 | −0.39 | +0.02 |
| 88 | Teemo | −0.73 | −0.95 | −0.95 | −0.99 | +0.14 | −0.95 | +0.23 |
| 89 | Ornn | −0.74 | −1.00 | −1.00 | −1.00 | +0.24 | – | +0.03 |
| 90 | Alistar | −0.74 | −1.00 | −1.00 | −1.00 | +0.10 | – | +0.38 |
| 91 | Sona | −0.74 | −1.00 | −0.89 | −1.00 | +0.04 | −1.00 | +0.54 |
| 92 | Master Yi | −0.75 | −0.77 | −1.00 | −1.00 | −0.11 | −1.00 | +0.22 |
| 93 | Jhin | −0.75 | −0.94 | −0.95 | −1.00 | +0.01 | −0.79 | +0.01 |
| 94 | Amumu | −0.75 | −1.00 | −1.00 | −1.00 | −0.02 | – | +0.61 |
| 95 | Gragas | −0.75 | −1.00 | −1.00 | −1.00 | −0.01 | – | +0.46 |
| 96 | Irelia | −0.75 | −1.00 | −0.98 | −1.00 | −0.07 | – | +0.55 |
| 97 | Janna | −0.76 | −0.94 | −0.95 | −1.00 | +0.03 | −0.95 | +0.14 |
| 98 | Leona | −0.76 | −1.00 | −1.00 | −1.00 | −0.02 | – | +0.45 |
| 99 | Fizz | −0.76 | −1.00 | −1.00 | −0.94 | −0.14 | – | +0.49 |
| 100 | Lucian | −0.76 | −1.00 | −1.00 | −1.00 | +0.09 | −1.00 | +0.52 |
| 101 | Maokai | −0.76 | −1.00 | −1.00 | −1.00 | +0.01 | – | +0.26 |
| 102 | Senna | −0.76 | −0.96 | −0.93 | −1.00 | +0.05 | −1.00 | +0.08 |
| 103 | Lissandra | −0.76 | −1.00 | −1.00 | −1.00 | +0.15 | −1.00 | +0.30 |
| 104 | Vex | −0.76 | −1.00 | −0.92 | −1.00 | −0.01 | −0.96 | +0.27 |
| 105 | Kassadin | −0.76 | −1.00 | −1.00 | −1.00 | −0.09 | – | +0.54 |
| 106 | Sejuani | −0.77 | −1.00 | −1.00 | −1.00 | −0.04 | – | +0.35 |
| 107 | Singed | −0.77 | −1.00 | −1.00 | −1.00 | +0.02 | – | +0.06 |
| 108 | Evelynn | −0.77 | −1.00 | −1.00 | −1.00 | +0.04 | – | +0.02 |
| 109 | Hecarim | −0.77 | −1.00 | −1.00 | −1.00 | −0.03 | – | +0.19 |
| 110 | Karthus | −0.77 | −1.00 | −1.00 | −1.00 | +0.13 | −1.00 | +0.15 |
| 111 | Sylas | −0.77 | −1.00 | −1.00 | −1.00 | −0.14 | – | +0.49 |
| 112 | Ziggs | −0.77 | −1.00 | −1.00 | −1.00 | +0.14 | −1.00 | +0.10 |
| 113 | Shen | −0.77 | −1.00 | −1.00 | −1.00 | −0.10 | – | +0.39 |
| 114 | Zed | −0.78 | −1.00 | −1.00 | −1.00 | −0.23 | – | +0.74 |
| 115 | Kindred | −0.78 | −1.00 | −1.00 | −1.00 | +0.10 | −1.00 | +0.19 |
| 116 | Galio | −0.78 | −1.00 | −1.00 | −1.00 | −0.07 | – | +0.21 |
| 117 | Xerath | −0.78 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | +0.41 |
| 118 | Kayn | −0.78 | −1.00 | −1.00 | −1.00 | −0.15 | – | +0.45 |
| 119 | Nami | −0.78 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | +0.23 |
| 120 | Twitch | −0.78 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | +0.23 |
| 121 | Varus | −0.78 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | +0.38 |
| 122 | Smolder | −0.78 | −1.00 | −1.00 | −1.00 | +0.10 | −1.00 | +0.05 |
| 123 | Taliyah | −0.78 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | +0.25 |
| 124 | Seraphine | −0.78 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | +0.17 |
| 125 | Rammus | −0.79 | −1.00 | −1.00 | −1.00 | −0.23 | – | +0.52 |
| 126 | Lillia | −0.79 | −1.00 | −1.00 | −1.00 | −0.08 | −1.00 | +0.48 |
| 127 | Rumble | −0.79 | −1.00 | −1.00 | −1.00 | −0.22 | – | +0.46 |
| 128 | Jayce | −0.79 | −1.00 | −1.00 | −0.99 | −0.23 | – | +0.47 |
| 129 | Zilean | −0.79 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | +0.27 |
| 130 | Jarvan IV | −0.79 | −1.00 | −1.00 | −1.00 | −0.32 | – | +0.76 |
| 131 | Ahri | −0.79 | −1.00 | −1.00 | −1.00 | −0.05 | −1.00 | +0.35 |
| 132 | Viktor | −0.79 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | +0.24 |
| 133 | Soraka | −0.79 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | +0.02 |
| 134 | Fiddlesticks | −0.79 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | +0.05 |
| 135 | Vel'Koz | −0.79 | −1.00 | −1.00 | −1.00 | +0.17 | −1.00 | −0.31 |
| 136 | Akshan | −0.79 | −1.00 | −1.00 | −1.00 | −0.00 | −1.00 | +0.19 |
| 137 | Zoe | −0.79 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | +0.08 |
| 138 | Skarner | −0.79 | −1.00 | −1.00 | −1.00 | −0.07 | – | −0.06 |
| 139 | Veigar | −0.79 | −1.00 | −1.00 | −1.00 | +0.01 | −0.95 | −0.01 |
| 140 | Ryze | −0.79 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | −0.07 |
| 141 | Nautilus | −0.79 | −1.00 | −1.00 | −1.00 | +0.10 | −1.00 | −0.16 |
| 142 | Anivia | −0.79 | −1.00 | −1.00 | −1.00 | −0.06 | −1.00 | +0.30 |
| 143 | Mel | −0.80 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | +0.10 |
| 144 | Yuumi | −0.80 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.02 |
| 145 | Nunu & Willump | −0.80 | −1.00 | −1.00 | −1.00 | −0.17 | – | +0.16 |
| 146 | Naafiri | −0.80 | −1.00 | −1.00 | −1.00 | −0.17 | – | +0.16 |
| 147 | Zyra | −0.80 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | +0.10 |
| 148 | Renekton | −0.80 | −1.00 | −1.00 | −1.00 | −0.17 | – | +0.10 |
| 149 | LeBlanc | −0.80 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | +0.17 |
| 150 | Nidalee | −0.81 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | −0.06 |
| 151 | Locke | −0.81 | −1.00 | −1.00 | −1.00 | −0.03 | – | −0.44 |
| 152 | Diana | −0.81 | −1.00 | −1.00 | −1.00 | −0.22 | – | +0.09 |
| 153 | Kha'Zix | −0.81 | −1.00 | −1.00 | −1.00 | −0.36 | – | +0.49 |
| 154 | Tahm Kench | −0.81 | −1.00 | −1.00 | −1.00 | −0.15 | – | −0.18 |
| 155 | Malzahar | −0.81 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −0.30 |
| 156 | Talon | −0.82 | −1.00 | −1.00 | −1.00 | −0.36 | – | +0.38 |
| 157 | Blitzcrank | −0.82 | −1.00 | −1.00 | −1.00 | +0.00 | −1.00 | −0.35 |
| 158 | Zac | −0.82 | −1.00 | −1.00 | −1.00 | −0.28 | – | +0.03 |
| 159 | Urgot | −0.82 | −1.00 | −1.00 | −1.00 | +0.15 | −1.00 | −0.94 |
| 160 | Akali | −0.82 | −1.00 | −1.00 | −1.00 | −0.35 | – | +0.22 |
| 161 | Shaco | −0.82 | −1.00 | −1.00 | −1.00 | −0.32 | – | +0.10 |
| 162 | Lux | −0.83 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | −0.56 |
| 163 | Thresh | −0.83 | −1.00 | −1.00 | −1.00 | −0.06 | −1.00 | −0.35 |
| 164 | Ekko | −0.83 | −1.00 | −1.00 | −1.00 | −0.29 | – | −0.06 |
| 165 | Rek'Sai | −0.83 | −1.00 | −1.00 | −1.00 | −0.32 | – | +0.04 |
| 166 | Katarina | −0.84 | −1.00 | −1.00 | −1.00 | −0.39 | – | +0.13 |
| 167 | Qiyana | −0.84 | −1.00 | −1.00 | −1.00 | −0.45 | – | +0.27 |
| 168 | Swain | −0.84 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | −0.90 |
| 169 | Renata Glasc | −0.84 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | −0.75 |
| 170 | Pyke | −0.84 | −1.00 | −1.00 | −1.00 | −0.40 | – | +0.02 |
| 171 | Vladimir | −0.84 | −1.00 | −1.00 | −1.00 | −0.33 | −1.00 | +0.11 |
| 172 | Rell | −0.85 | −1.00 | −1.00 | −1.00 | −0.14 | −1.00 | −0.53 |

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
| 80 | Mel | +0.18 | 0.18 | 0.00 |  |
| 81 | Seraphine | +0.18 | 0.18 | 0.00 |  |
| 82 | Soraka | +0.18 | 0.18 | 0.00 |  |
| 83 | Ziggs | +0.18 | 0.18 | 0.00 |  |
| 84 | Azir | +0.17 | 0.17 | 0.00 |  |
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

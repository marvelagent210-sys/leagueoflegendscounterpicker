# Counters to Rumble (patch 26.23)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Rumble: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Rumble wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Rumble --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Rengar | +0.89 | +1.00 | +1.00 | +1.00 | +0.49 | – | +0.54 |
| 2 | K'Sante | +0.88 | +1.00 | +1.00 | +1.00 | +0.31 | +1.00 | +0.62 |
| 3 | Vayne | +0.86 | +1.00 | +1.00 | +1.00 | +0.11 | +1.00 | +0.89 |
| 4 | Poppy | +0.84 | +1.00 | +1.00 | +1.00 | +0.21 | – | +0.40 |
| 5 | Yorick | +0.83 | +1.00 | +1.00 | +1.00 | +0.05 | – | +0.86 |
| 6 | Ambessa | +0.83 | +1.00 | +1.00 | +1.00 | +0.22 | – | +0.34 |
| 7 | Xayah | +0.83 | +1.00 | +1.00 | +1.00 | +0.18 | +1.00 | +0.02 |
| 8 | Yasuo | +0.83 | +1.00 | +1.00 | +1.00 | +0.08 | – | +0.66 |
| 9 | Udyr | +0.82 | +1.00 | +1.00 | +1.00 | −0.03 | – | +0.93 |
| 10 | Morgana | +0.82 | +1.00 | +1.00 | +1.00 | +0.15 | +1.00 | +0.02 |
| 11 | Master Yi | +0.82 | +1.00 | +1.00 | +1.00 | −0.01 | – | +0.83 |
| 12 | Viego | +0.82 | +1.00 | +1.00 | +1.00 | +0.17 | – | +0.27 |
| 13 | Gwen | +0.82 | +1.00 | +1.00 | +1.00 | +0.10 | – | +0.47 |
| 14 | Garen | +0.82 | +1.00 | +1.00 | +1.00 | +0.16 | – | +0.27 |
| 15 | Trundle | +0.81 | +1.00 | +1.00 | +1.00 | −0.04 | – | +0.73 |
| 16 | Nasus | +0.81 | +1.00 | +1.00 | +1.00 | +0.09 | – | +0.30 |
| 17 | Jax | +0.81 | +1.00 | +1.00 | +1.00 | +0.02 | – | +0.51 |
| 18 | Camille | +0.81 | +1.00 | +1.00 | +1.00 | +0.02 | – | +0.45 |
| 19 | Lee Sin | +0.81 | +1.00 | +1.00 | +1.00 | +0.11 | – | +0.18 |
| 20 | Fiora | +0.81 | +1.00 | +1.00 | +1.00 | +0.05 | – | +0.33 |
| 21 | Teemo | +0.80 | +1.00 | +1.00 | +1.00 | +0.09 | +1.00 | −0.18 |
| 22 | Shyvana | +0.80 | +1.00 | +1.00 | +1.00 | +0.02 | – | +0.41 |
| 23 | Nocturne | +0.80 | +1.00 | +1.00 | +1.00 | +0.00 | – | +0.43 |
| 24 | Warwick | +0.80 | +1.00 | +1.00 | +1.00 | +0.11 | – | +0.05 |
| 25 | Kog'Maw | +0.80 | +1.00 | +1.00 | +1.00 | +0.09 | +1.00 | −0.32 |
| 26 | Diana | +0.80 | +1.00 | +1.00 | +1.00 | +0.16 | – | −0.14 |
| 27 | Xin Zhao | +0.80 | +1.00 | +1.00 | +1.00 | +0.07 | – | +0.12 |
| 28 | Pantheon | +0.80 | +1.00 | +1.00 | +1.00 | +0.06 | – | +0.15 |
| 29 | Fizz | +0.80 | +1.00 | +1.00 | +1.00 | +0.02 | – | +0.27 |
| 30 | Aphelios | +0.79 | +1.00 | +1.00 | +1.00 | +0.15 | +1.00 | −0.59 |
| 31 | Riven | +0.79 | +1.00 | +1.00 | +1.00 | +0.05 | – | +0.10 |
| 32 | Zaahen | +0.79 | +1.00 | +1.00 | +1.00 | +0.13 | – | −0.15 |
| 33 | Sylas | +0.79 | +1.00 | +1.00 | +0.92 | +0.15 | – | +0.11 |
| 34 | Maokai | +0.79 | +1.00 | +1.00 | +1.00 | +0.10 | – | −0.09 |
| 35 | Darius | +0.79 | +1.00 | +1.00 | +1.00 | +0.14 | – | −0.25 |
| 36 | Taric | +0.79 | +1.00 | +1.00 | +1.00 | +0.07 | – | −0.04 |
| 37 | Kled | +0.78 | +1.00 | +1.00 | +1.00 | +0.03 | – | +0.02 |
| 38 | Gangplank | +0.78 | +1.00 | +1.00 | +1.00 | +0.12 | – | −0.25 |
| 39 | Ivern | +0.78 | +1.00 | +1.00 | +1.00 | +0.00 | +1.00 | −0.34 |
| 40 | Corki | +0.78 | +1.00 | +1.00 | +1.00 | +0.11 | +1.00 | −0.67 |
| 41 | Volibear | +0.78 | +1.00 | +1.00 | +0.91 | +0.06 | – | +0.21 |
| 42 | Yone | +0.77 | +1.00 | +1.00 | +1.00 | +0.04 | – | −0.21 |
| 43 | Sett | +0.77 | +1.00 | +1.00 | +1.00 | +0.02 | – | −0.20 |
| 44 | Dr. Mundo | +0.77 | +1.00 | +1.00 | +1.00 | −0.08 | – | +0.07 |
| 45 | Renekton | +0.77 | +1.00 | +1.00 | +1.00 | +0.02 | – | −0.26 |
| 46 | Alistar | +0.76 | +1.00 | +1.00 | +1.00 | +0.02 | – | −0.39 |
| 47 | Jayce | +0.73 | +1.00 | +0.71 | +0.97 | +0.15 | – | +0.28 |
| 48 | Lulu | +0.73 | +1.00 | +1.00 | +1.00 | +0.11 | +0.44 | −0.59 |
| 49 | Bel'Veth | +0.73 | +0.78 | +1.00 | +1.00 | +0.21 | – | −0.44 |
| 50 | Braum | +0.67 | +0.64 | +1.00 | +1.00 | −0.03 | – | −0.04 |
| 51 | Irelia | +0.67 | +1.00 | +0.56 | +1.00 | +0.07 | – | +0.05 |
| 52 | Gragas | +0.62 | +1.00 | +1.00 | +1.00 | +0.19 | −1.00 | −0.08 |
| 53 | Nilah | +0.62 | +1.00 | +1.00 | +1.00 | +0.15 | −0.93 | −0.23 |
| 54 | Samira | +0.59 | +0.82 | +0.37 | +1.00 | +0.06 | +0.91 | −0.20 |
| 55 | Quinn | +0.58 | +0.51 | +1.00 | +1.00 | +0.05 | +0.27 | −0.69 |
| 56 | Leona | +0.58 | +0.63 | +0.63 | +1.00 | −0.00 | – | +0.12 |
| 57 | Mordekaiser | +0.55 | +0.95 | +0.99 | +0.05 | +0.01 | – | +0.01 |
| 58 | Sion | +0.51 | +0.85 | +0.53 | +0.50 | −0.02 | – | +0.45 |
| 59 | Gnar | +0.47 | +0.77 | +0.91 | +0.12 | +0.15 | +0.18 | −0.27 |
| 60 | Yunara | +0.41 | +1.00 | +1.00 | −0.92 | +0.14 | +1.00 | −0.48 |
| 61 | Tristana | +0.40 | +1.00 | +1.00 | −1.00 | +0.14 | +1.00 | −0.40 |
| 62 | Ashe | +0.40 | +0.19 | +0.19 | +1.00 | +0.13 | +1.00 | −0.27 |
| 63 | Lillia | +0.40 | +0.90 | +0.90 | −0.89 | +0.03 | +1.00 | +0.38 |
| 64 | Jarvan IV | +0.39 | +1.00 | +1.00 | −1.00 | +0.09 | – | +0.74 |
| 65 | Kassadin | +0.37 | +1.00 | +1.00 | −1.00 | +0.02 | – | +0.51 |
| 66 | Kayle | +0.36 | +0.82 | +1.00 | −1.00 | +0.28 | +1.00 | −0.76 |
| 67 | Wukong | +0.33 | +1.00 | −0.62 | +1.00 | −0.00 | – | +0.13 |
| 68 | Vi | +0.32 | +1.00 | +1.00 | −1.00 | +0.02 | – | −0.33 |
| 69 | Twisted Fate | +0.30 | +0.77 | +0.77 | −0.92 | +0.06 | +1.00 | −0.25 |
| 70 | Illaoi | +0.22 | −0.68 | +0.63 | +1.00 | +0.12 | – | −0.10 |
| 71 | Ekko | +0.18 | +1.00 | −1.00 | +1.00 | −0.10 | – | −0.47 |
| 72 | Briar | +0.16 | +0.64 | +0.64 | −0.90 | +0.06 | – | −0.16 |
| 73 | Karma | +0.16 | +0.41 | −0.79 | +0.81 | +0.07 | +0.86 | −0.09 |
| 74 | Vel'Koz | +0.15 | +0.86 | +0.86 | −1.00 | +0.22 | −0.94 | −0.39 |
| 75 | Smolder | +0.13 | +0.91 | +0.91 | −1.00 | +0.07 | −0.94 | −0.77 |
| 76 | Sivir | +0.11 | +0.19 | +0.13 | −0.03 | +0.04 | +0.39 | −0.14 |
| 77 | Lucian | +0.11 | −0.00 | +0.81 | −1.00 | +0.04 | +1.00 | +0.00 |
| 78 | Zac | +0.11 | +0.08 | +0.08 | +0.39 | −0.07 | – | −0.22 |
| 79 | Milio | +0.09 | −0.89 | +0.23 | +1.00 | +0.15 | +0.40 | −0.12 |
| 80 | Tahm Kench | +0.08 | +0.05 | +0.05 | +0.03 | +0.25 | – | −0.00 |
| 81 | Rakan | +0.02 | −0.36 | −0.90 | +1.00 | +0.07 | +1.00 | +0.52 |
| 82 | Orianna | −0.00 | −1.00 | +0.43 | +1.00 | +0.07 | −0.50 | −0.43 |
| 83 | Kennen | −0.01 | −0.74 | −0.61 | +1.00 | +0.05 | +1.00 | +0.42 |
| 84 | Cassiopeia | −0.01 | −0.53 | −0.74 | +1.00 | +0.17 | +1.00 | −0.43 |
| 85 | Lux | −0.02 | +0.25 | +0.25 | −1.00 | +0.13 | +0.61 | −0.42 |
| 86 | Anivia | −0.05 | −0.08 | −0.08 | −0.19 | −0.12 | +0.33 | +0.24 |
| 87 | Cho'Gath | −0.10 | +1.00 | −0.67 | −0.79 | +0.06 | – | −0.48 |
| 88 | Annie | −0.10 | −0.99 | +0.96 | −1.00 | +0.12 | +1.00 | −0.27 |
| 89 | Kai'Sa | −0.12 | −0.76 | −0.76 | +1.00 | +0.03 | +1.00 | −0.87 |
| 90 | Olaf | −0.14 | −0.21 | +0.61 | −1.00 | −0.03 | – | −0.38 |
| 91 | Zeri | −0.15 | −0.42 | +0.14 | −1.00 | +0.02 | +1.00 | +0.25 |
| 92 | Sejuani | −0.19 | −1.00 | +1.00 | −1.00 | +0.02 | – | +0.50 |
| 93 | Azir | −0.21 | −1.00 | +1.00 | −1.00 | +0.04 | −0.11 | −0.01 |
| 94 | Ezreal | −0.24 | −0.98 | −0.98 | +0.78 | +0.09 | +0.99 | −0.44 |
| 95 | Zed | −0.25 | +0.00 | −1.00 | +0.00 | −0.03 | – | +0.66 |
| 96 | Heimerdinger | −0.27 | −1.00 | −1.00 | +1.00 | +0.09 | +0.26 | −0.23 |
| 97 | Kindred | −0.31 | −1.00 | +1.00 | −1.00 | +0.08 | −1.00 | −0.34 |
| 98 | Skarner | −0.31 | −1.00 | −1.00 | +1.00 | +0.15 | – | +0.03 |
| 99 | Ornn | −0.31 | −0.63 | +0.26 | −1.00 | +0.07 | – | +0.03 |
| 100 | Tryndamere | −0.33 | −1.00 | −1.00 | +1.00 | −0.08 | – | +0.30 |
| 101 | Amumu | −0.34 | +0.58 | −0.96 | −1.00 | −0.02 | – | −0.16 |
| 102 | Kayn | −0.35 | −0.96 | +0.45 | −0.96 | +0.04 | – | −0.09 |
| 103 | Hwei | −0.40 | −1.00 | −0.98 | +0.94 | +0.03 | −0.86 | −0.27 |
| 104 | Aatrox | −0.42 | −0.32 | −0.25 | −1.00 | −0.02 | – | −0.60 |
| 105 | Aurora | −0.48 | −0.19 | −0.86 | −1.00 | +0.08 | −0.31 | +0.01 |
| 106 | Zilean | −0.49 | −0.89 | −0.50 | −1.00 | +0.07 | +0.59 | −0.18 |
| 107 | Rell | −0.57 | −1.00 | −0.90 | −1.00 | +0.10 | +1.00 | −0.28 |
| 108 | Janna | −0.58 | −0.51 | −0.90 | −1.00 | +0.12 | −0.17 | −0.53 |
| 109 | Mel | −0.61 | −1.00 | −1.00 | −1.00 | +0.12 | +0.69 | +0.11 |
| 110 | Shaco | −0.62 | −1.00 | −0.39 | −1.00 | −0.04 | – | −0.07 |
| 111 | Caitlyn | −0.63 | −1.00 | −1.00 | −0.99 | +0.11 | +0.88 | −0.65 |
| 112 | Neeko | −0.63 | −0.85 | −0.82 | −0.85 | +0.09 | −0.32 | −0.44 |
| 113 | Draven | −0.66 | −0.98 | −1.00 | −1.00 | +0.07 | +0.49 | −0.44 |
| 114 | Elise | −0.66 | −0.99 | −0.76 | −0.60 | +0.08 | −1.00 | −0.29 |
| 115 | Graves | −0.73 | −1.00 | −0.84 | −0.95 | −0.02 | −0.39 | −0.72 |
| 116 | Ziggs | −0.74 | −0.91 | −1.00 | −1.00 | +0.19 | −1.00 | +0.12 |
| 117 | Galio | −0.75 | −1.00 | −1.00 | −1.00 | +0.14 | – | +0.10 |
| 118 | Rammus | −0.75 | −1.00 | −1.00 | −1.00 | −0.01 | – | +0.51 |
| 119 | Hecarim | −0.75 | −1.00 | −1.00 | −1.00 | +0.12 | – | +0.07 |
| 120 | Kha'Zix | −0.76 | −1.00 | −1.00 | −1.00 | −0.12 | – | +0.76 |
| 121 | Rek'Sai | −0.76 | −1.00 | −1.00 | −1.00 | −0.00 | – | +0.33 |
| 122 | Naafiri | −0.76 | −1.00 | −1.00 | −1.00 | +0.04 | – | +0.21 |
| 123 | Shen | −0.76 | −1.00 | −1.00 | −1.00 | +0.11 | – | −0.02 |
| 124 | Aurelion Sol | −0.76 | −1.00 | −1.00 | −1.00 | +0.28 | −1.00 | −0.07 |
| 125 | Jinx | −0.76 | −0.89 | −0.89 | −1.00 | +0.09 | −1.00 | −0.63 |
| 126 | Jhin | −0.76 | −1.00 | −1.00 | −0.95 | +0.12 | −0.73 | −0.36 |
| 127 | Akali | −0.77 | −1.00 | −0.88 | −1.00 | −0.06 | – | −0.19 |
| 128 | Twitch | −0.77 | −1.00 | −1.00 | −1.00 | +0.15 | −0.60 | −0.60 |
| 129 | Nunu & Willump | −0.77 | −1.00 | −1.00 | −1.00 | +0.05 | – | −0.02 |
| 130 | Qiyana | −0.77 | −1.00 | −1.00 | −1.00 | −0.01 | – | +0.17 |
| 131 | Singed | −0.78 | −1.00 | −1.00 | −1.00 | −0.01 | – | +0.07 |
| 132 | Malphite | −0.78 | −1.00 | −1.00 | −1.00 | +0.03 | – | −0.04 |
| 133 | Locke | −0.78 | −1.00 | −1.00 | −1.00 | −0.02 | – | +0.07 |
| 134 | Ahri | −0.78 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | +0.23 |
| 135 | Brand | −0.78 | −1.00 | −1.00 | −0.96 | +0.01 | −0.63 | −0.56 |
| 136 | Taliyah | −0.78 | −1.00 | −1.00 | −1.00 | +0.12 | −1.00 | +0.02 |
| 137 | Nautilus | −0.78 | −1.00 | −1.00 | −1.00 | +0.14 | −1.00 | −0.07 |
| 138 | Katarina | −0.79 | −1.00 | −1.00 | −1.00 | −0.07 | – | +0.04 |
| 139 | Ryze | −0.79 | −1.00 | −1.00 | −1.00 | +0.14 | −1.00 | −0.17 |
| 140 | Varus | −0.79 | −0.98 | −0.98 | −1.00 | +0.07 | −1.00 | −0.26 |
| 141 | Bard | −0.79 | −0.99 | −0.89 | −1.00 | +0.00 | −1.00 | −0.45 |
| 142 | Evelynn | −0.79 | −1.00 | −1.00 | −1.00 | +0.02 | – | −0.33 |
| 143 | Lissandra | −0.79 | −1.00 | −1.00 | −1.00 | +0.00 | −0.97 | +0.06 |
| 144 | Vex | −0.79 | −1.00 | −1.00 | −0.99 | +0.00 | −1.00 | +0.05 |
| 145 | Talon | −0.80 | −1.00 | −1.00 | −1.00 | −0.06 | – | −0.13 |
| 146 | Sona | −0.80 | −1.00 | −1.00 | −1.00 | +0.08 | −1.00 | −0.17 |
| 147 | Miss Fortune | −0.80 | −1.00 | −1.00 | −1.00 | +0.13 | −1.00 | −0.40 |
| 148 | Veigar | −0.80 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | −0.26 |
| 149 | Xerath | −0.80 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.21 |
| 150 | Zyra | −0.80 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | −0.31 |
| 151 | Blitzcrank | −0.81 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | −0.19 |
| 152 | Yuumi | −0.81 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.26 |
| 153 | Fiddlesticks | −0.81 | −1.00 | −1.00 | −1.00 | +0.10 | −1.00 | −0.49 |
| 154 | Kalista | −0.81 | −0.99 | −0.99 | −1.00 | +0.03 | −0.93 | −0.49 |
| 155 | Senna | −0.81 | −1.00 | −1.00 | −1.00 | +0.10 | −1.00 | −0.50 |
| 156 | Karthus | −0.81 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.38 |
| 157 | Urgot | −0.81 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | −0.42 |
| 158 | Viktor | −0.81 | −1.00 | −1.00 | −1.00 | +0.08 | −1.00 | −0.48 |
| 159 | Syndra | −0.81 | −1.00 | −1.00 | −1.00 | +0.09 | −1.00 | −0.55 |
| 160 | Akshan | −0.81 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | −0.43 |
| 161 | Zoe | −0.82 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.42 |
| 162 | Seraphine | −0.82 | −1.00 | −1.00 | −1.00 | +0.09 | −1.00 | −0.63 |
| 163 | Nami | −0.82 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | −0.60 |
| 164 | Swain | −0.82 | −0.99 | −1.00 | −1.00 | +0.09 | −0.99 | −0.76 |
| 165 | Vladimir | −0.82 | −1.00 | −1.00 | −1.00 | −0.05 | −1.00 | −0.27 |
| 166 | Malzahar | −0.82 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.60 |
| 167 | Thresh | −0.82 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.57 |
| 168 | LeBlanc | −0.83 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | −0.40 |
| 169 | Nidalee | −0.83 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | −0.58 |
| 170 | Renata Glasc | −0.83 | −1.00 | −1.00 | −1.00 | +0.11 | −0.99 | −0.88 |
| 171 | Soraka | −0.83 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | −0.54 |
| 172 | Pyke | −0.84 | −1.00 | −1.00 | −1.00 | −0.15 | −1.00 | −0.39 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Rumble's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Rumble's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Rumble` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Bard (net +1.27)

- **0.72** range: Bard's basic attacks reach 375 units farther than Rumble's (500 vs 125 attack range). Rumble has no dash or blink to close the gap. (Bard basic attacks → Rumble basic attacks)
- **0.55** untargetable: Tempered Fate makes Bard untargetable, dodging Rumble's The Equalizer. Untargetable for 2.5 s, long enough to use ahead of The Equalizer. (Bard R Tempered Fate → Rumble R The Equalizer)

#### 2. Xayah (net +1.25)

- **0.77** range: Xayah's basic attacks reach 400 units farther than Rumble's (525 vs 125 attack range). Rumble has no dash or blink to close the gap. (Xayah basic attacks → Rumble basic attacks)
- **0.48** untargetable: Featherstorm makes Xayah untargetable, dodging Rumble's The Equalizer. Untargetable for 1.5 s, long enough to use ahead of The Equalizer. (Xayah R Featherstorm → Rumble R The Equalizer)

#### 3. Yuumi (net +1.19)

- **0.64** range: Yuumi's basic attacks reach 300 units farther than Rumble's (425 vs 125 attack range). Rumble has no dash or blink to close the gap. (Yuumi basic attacks → Rumble basic attacks)
- **0.55** untargetable: You and Me! makes Yuumi untargetable, dodging Rumble's The Equalizer. Untargetable for ?; The Equalizer takes 1.65 s to land, enough to react. Does not destroy inbound projectiles, special cased to be targetable to turrets. (Yuumi W You and Me! → Rumble R The Equalizer)

#### 4. Aurora (net +1.06)

- **0.58** range: Aurora's basic attacks reach 425 units farther than Rumble's (550 vs 125 attack range). Rumble has no dash or blink to close the gap. (Aurora basic attacks → Rumble basic attacks)
- **0.48** untargetable: Between Worlds makes Aurora untargetable, dodging Rumble's The Equalizer. Untargetable for 0.4 s; The Equalizer takes 1.65 s to land, enough to react. Does not destroy inbound projectiles. (Aurora R Between Worlds → Rumble R The Equalizer)

#### 5. Teemo (net +1.06)

- **0.68** range: Teemo's basic attacks reach 375 units farther than Rumble's (500 vs 125 attack range). Rumble has no dash or blink to close the gap. (Teemo basic attacks → Rumble basic attacks)
- **0.38** blind: Blinding Dart's blind makes Rumble's basic attacks miss for 3 s. Blind for 3 s on a 7 s cooldown. (Teemo Q Blinding Dart → Rumble basic attacks)

#### 6. Kayle (net +1.00)

- **0.72** range: Kayle's basic attacks reach 500 units farther than Rumble's (625 vs 125 attack range). Rumble has no dash or blink to close the gap. (Kayle basic attacks → Rumble basic attacks)
- **0.28** invulnerable: Divine Judgment makes Kayle invulnerable to Rumble's The Equalizer (its crowd control still applies). Invulnerable for 2.5 s, long enough to use ahead of The Equalizer. (Kayle R Divine Judgment → Rumble R The Equalizer)

#### 7. Lissandra (net +0.99)

- **0.55** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Rumble's The Equalizer. Untargetable for 2.5 s, long enough to use ahead of The Equalizer. (Lissandra R Frozen Tomb → Rumble R The Equalizer)
- **0.44** range: Lissandra's basic attacks reach 425 units farther than Rumble's (550 vs 125 attack range). Rumble has no dash or blink to close the gap. (Lissandra basic attacks → Rumble basic attacks)

#### 8. Lulu (net +0.99)

- **0.72** range: Lulu's basic attacks reach 425 units farther than Rumble's (550 vs 125 attack range). Rumble has no dash or blink to close the gap. (Lulu basic attacks → Rumble basic attacks)
- **0.27** disarm: Whimsy disarms Rumble for 2 s: no basic attacks. Disarm for 2 s on a 18 s cooldown. (Lulu W Whimsy → Rumble basic attacks)

#### 9. Kindred (net +0.94)

- **0.94** range: Kindred's basic attacks reach 375 units farther than Rumble's (500 vs 125 attack range). Rumble has no dash or blink to close the gap. (Kindred basic attacks → Rumble basic attacks)

#### 10. Sivir (net +0.94)

- **0.94** range: Sivir's basic attacks reach 375 units farther than Rumble's (500 vs 125 attack range). Rumble has no dash or blink to close the gap. (Sivir basic attacks → Rumble basic attacks)

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Bard | +1.27 | 1.27 | 0.00 | range (attacks) |
| 2 | Xayah | +1.25 | 1.25 | 0.00 | range (attacks) |
| 3 | Yuumi | +1.19 | 1.19 | 0.00 | range (attacks) |
| 4 | Aurora | +1.06 | 1.06 | 0.00 | range (attacks) |
| 5 | Teemo | +1.06 | 1.06 | 0.00 | range (attacks) |
| 6 | Kayle | +1.00 | 1.00 | 0.00 | range (attacks) |
| 7 | Lissandra | +0.99 | 0.99 | 0.00 |  |
| 8 | Lulu | +0.99 | 0.99 | 0.00 | range (attacks) |
| 9 | Kindred | +0.94 | 0.94 | 0.00 | range (attacks) |
| 10 | Sivir | +0.94 | 0.94 | 0.00 | range (attacks) |
| 11 | Vladimir | +0.91 | 0.91 | 0.00 |  |
| 12 | Milio | +0.88 | 0.88 | 0.00 | range (attacks) |
| 13 | Zeri | +0.88 | 0.88 | 0.00 | range (attacks) |
| 14 | Aphelios | +0.86 | 0.86 | 0.00 | range (attacks) |
| 15 | Samira | +0.86 | 0.86 | 0.00 | range (attacks) |
| 16 | Twisted Fate | +0.86 | 0.86 | 0.00 | range (attacks) |
| 17 | Twitch | +0.86 | 0.86 | 0.00 | range (attacks) |
| 18 | Vayne | +0.86 | 0.86 | 0.00 | range (attacks) |
| 19 | Sona | +0.83 | 0.83 | 0.00 | range (attacks) |
| 20 | Mel | +0.78 | 0.78 | 0.00 | range (attacks) |
| 21 | Kai'Sa | +0.77 | 0.77 | 0.00 | range (attacks) |
| 22 | Quinn | +0.77 | 0.77 | 0.00 | range (attacks) |
| 23 | Renata Glasc | +0.77 | 0.77 | 0.00 | range (attacks) |
| 24 | Kalista | +0.76 | 0.76 | 0.00 | range (attacks) |
| 25 | Ashe | +0.72 | 0.72 | 0.00 | range (attacks) |
| 26 | Caitlyn | +0.72 | 0.72 | 0.00 | range (attacks) |
| 27 | Draven | +0.72 | 0.72 | 0.00 | range (attacks) |
| 28 | Janna | +0.72 | 0.72 | 0.00 | range (attacks) |
| 29 | Lucian | +0.72 | 0.72 | 0.00 | range (attacks) |
| 30 | Tristana | +0.72 | 0.72 | 0.00 | range (attacks) |
| 31 | Yunara | +0.72 | 0.72 | 0.00 | range (attacks) |
| 32 | Master Yi | +0.71 | 0.71 | 0.00 |  |
| 33 | Akshan | +0.68 | 0.68 | 0.00 | range (attacks) |
| 34 | Gnar | +0.66 | 0.66 | 0.00 | range (attacks) |
| 35 | Corki | +0.65 | 0.65 | 0.00 | range (attacks) |
| 36 | Elise | +0.65 | 0.65 | 0.00 | range (attacks) |
| 37 | Ezreal | +0.65 | 0.65 | 0.00 | range (attacks) |
| 38 | Miss Fortune | +0.65 | 0.65 | 0.00 | range (attacks) |
| 39 | Senna | +0.65 | 0.65 | 0.00 | range (attacks) |
| 40 | Smolder | +0.65 | 0.65 | 0.00 | range (attacks) |
| 41 | Viktor | +0.65 | 0.65 | 0.00 | range (attacks) |
| 42 | Zilean | +0.65 | 0.65 | 0.00 | range (attacks) |
| 43 | Zoe | +0.65 | 0.65 | 0.00 | range (attacks) |
| 44 | Jayce | +0.61 | 0.61 | 0.00 | range (attacks) |
| 45 | Nidalee | +0.60 | 0.60 | 0.00 | range (attacks) |
| 46 | Fiora | +0.59 | 0.59 | 0.00 |  |
| 47 | Jinx | +0.58 | 0.58 | 0.00 | range (attacks) |
| 48 | Kennen | +0.58 | 0.58 | 0.00 | range (attacks) |
| 49 | Lux | +0.58 | 0.58 | 0.00 | range (attacks) |
| 50 | Seraphine | +0.58 | 0.58 | 0.00 | range (attacks) |
| 51 | Morgana | +0.57 | 0.57 | 0.00 |  |
| 52 | Evelynn | +0.55 | 0.55 | 0.00 |  |
| 53 | Fizz | +0.55 | 0.55 | 0.00 |  |
| 54 | Gwen | +0.55 | 0.55 | 0.00 |  |
| 55 | Kayn | +0.55 | 0.55 | 0.00 |  |
| 56 | Maokai | +0.55 | 0.55 | 0.00 |  |
| 57 | Rek'Sai | +0.55 | 0.55 | 0.00 |  |
| 58 | Shaco | +0.55 | 0.55 | 0.00 |  |
| 59 | Kog'Maw | +0.54 | 0.54 | 0.00 | range (attacks) |
| 60 | Azir | +0.53 | 0.53 | 0.00 | range (attacks) |
| 61 | Jhin | +0.53 | 0.53 | 0.00 | range (attacks) |
| 62 | Orianna | +0.53 | 0.53 | 0.00 | range (attacks) |
| 63 | Soraka | +0.53 | 0.53 | 0.00 | range (attacks) |
| 64 | Taliyah | +0.53 | 0.53 | 0.00 | range (attacks) |
| 65 | Varus | +0.53 | 0.53 | 0.00 | range (attacks) |
| 66 | Vel'Koz | +0.53 | 0.53 | 0.00 | range (attacks) |
| 67 | Vex | +0.53 | 0.53 | 0.00 | range (attacks) |
| 68 | Xerath | +0.53 | 0.53 | 0.00 | range (attacks) |
| 69 | Ziggs | +0.53 | 0.53 | 0.00 | range (attacks) |
| 70 | Nilah | +0.52 | 0.52 | 0.00 |  |
| 71 | Camille | +0.51 | 0.51 | 0.00 |  |
| 72 | Malzahar | +0.51 | 0.51 | 0.00 |  |
| 73 | Graves | +0.49 | 0.49 | 0.00 |  |
| 74 | Heimerdinger | +0.49 | 0.49 | 0.00 |  |
| 75 | Anivia | +0.48 | 0.48 | 0.00 |  |
| 76 | Ryze | +0.48 | 0.48 | 0.00 |  |
| 77 | Veigar | +0.48 | 0.48 | 0.00 |  |
| 78 | Zed | +0.48 | 0.48 | 0.00 |  |
| 79 | Zyra | +0.48 | 0.48 | 0.00 |  |
| 80 | Hwei | +0.46 | 0.46 | 0.00 |  |
| 81 | Ahri | +0.44 | 0.44 | 0.00 |  |
| 82 | Annie | +0.44 | 0.44 | 0.00 |  |
| 83 | Aurelion Sol | +0.44 | 0.44 | 0.00 |  |
| 84 | Brand | +0.44 | 0.44 | 0.00 |  |
| 85 | Cassiopeia | +0.44 | 0.44 | 0.00 |  |
| 86 | Karma | +0.44 | 0.44 | 0.00 |  |
| 87 | LeBlanc | +0.44 | 0.44 | 0.00 |  |
| 88 | Nami | +0.44 | 0.44 | 0.00 |  |
| 89 | Neeko | +0.44 | 0.44 | 0.00 |  |
| 90 | Syndra | +0.44 | 0.44 | 0.00 |  |
| 91 | Swain | +0.42 | 0.42 | 0.00 |  |
| 92 | Kled | +0.41 | 0.41 | 0.00 |  |
| 93 | Fiddlesticks | +0.39 | 0.39 | 0.00 |  |
| 94 | Karthus | +0.39 | 0.39 | 0.00 |  |
| 95 | Thresh | +0.39 | 0.39 | 0.00 |  |
| 96 | Braum | +0.38 | 0.38 | 0.00 |  |
| 97 | Ivern | +0.38 | 0.38 | 0.00 |  |
| 98 | Jax | +0.31 | 0.31 | 0.00 |  |
| 99 | Urgot | +0.30 | 0.30 | 0.00 |  |
| 100 | Nasus | +0.29 | 0.29 | 0.00 |  |
| 101 | Rammus | +0.29 | 0.29 | 0.00 |  |
| 102 | Shen | +0.29 | 0.29 | 0.00 |  |
| 103 | Pantheon | +0.28 | 0.28 | 0.00 |  |
| 104 | Yasuo | +0.28 | 0.28 | 0.00 |  |
| 105 | Rakan | +0.25 | 0.25 | 0.00 |  |
| 106 | Xin Zhao | +0.24 | 0.24 | 0.00 |  |
| 107 | Lillia | +0.22 | 0.22 | 0.00 |  |
| 108 | Garen | +0.21 | 0.21 | 0.00 |  |
| 109 | Nunu & Willump | +0.20 | 0.20 | 0.00 |  |
| 110 | Udyr | +0.20 | 0.20 | 0.00 |  |
| 111 | Malphite | +0.19 | 0.19 | 0.00 |  |
| 112 | Viego | +0.19 | 0.19 | 0.00 |  |
| 113 | Olaf | +0.17 | 0.17 | 0.00 |  |
| 114 | Sion | +0.17 | 0.17 | 0.00 |  |
| 115 | Warwick | +0.17 | 0.17 | 0.00 |  |
| 116 | Zaahen | +0.17 | 0.17 | 0.00 |  |
| 117 | Rengar | +0.15 | 0.15 | 0.00 |  |
| 118 | Gangplank | +0.14 | 0.14 | 0.00 |  |
| 119 | Alistar | +0.13 | 0.13 | 0.00 |  |
| 120 | Irelia | +0.10 | 0.10 | 0.00 |  |
| 121 | Skarner | +0.10 | 0.10 | 0.00 |  |
| 122 | Mordekaiser | +0.07 | 0.07 | 0.00 |  |
| 123 | Aatrox | 0.00 | 0.00 | 0.00 |  |
| 124 | Akali | 0.00 | 0.00 | 0.00 |  |
| 125 | Ambessa | 0.00 | 0.00 | 0.00 |  |
| 126 | Amumu | 0.00 | 0.00 | 0.00 |  |
| 127 | Bel'Veth | 0.00 | 0.00 | 0.00 |  |
| 128 | Blitzcrank | 0.00 | 0.00 | 0.00 |  |
| 129 | Briar | 0.00 | 0.00 | 0.00 |  |
| 130 | Cho'Gath | 0.00 | 0.00 | 0.00 |  |
| 131 | Darius | 0.00 | 0.00 | 0.00 |  |
| 132 | Diana | 0.00 | 0.00 | 0.00 |  |
| 133 | Dr. Mundo | 0.00 | 0.00 | 0.00 |  |
| 134 | Ekko | 0.00 | 0.00 | 0.00 |  |
| 135 | Galio | 0.00 | 0.00 | 0.00 |  |
| 136 | Gragas | 0.00 | 0.00 | 0.00 |  |
| 137 | Hecarim | 0.00 | 0.00 | 0.00 |  |
| 138 | Illaoi | 0.00 | 0.00 | 0.00 |  |
| 139 | Jarvan IV | 0.00 | 0.00 | 0.00 |  |
| 140 | Kassadin | 0.00 | 0.00 | 0.00 |  |
| 141 | Katarina | 0.00 | 0.00 | 0.00 |  |
| 142 | Kha'Zix | 0.00 | 0.00 | 0.00 |  |
| 143 | K'Sante | 0.00 | 0.00 | 0.00 |  |
| 144 | Lee Sin | 0.00 | 0.00 | 0.00 |  |
| 145 | Leona | 0.00 | 0.00 | 0.00 |  |
| 146 | Locke | 0.00 | 0.00 | 0.00 |  |
| 147 | Wukong | 0.00 | 0.00 | 0.00 |  |
| 148 | Naafiri | 0.00 | 0.00 | 0.00 |  |
| 149 | Nautilus | 0.00 | 0.00 | 0.00 |  |
| 150 | Nocturne | 0.00 | 0.00 | 0.00 |  |
| 151 | Ornn | 0.00 | 0.00 | 0.00 |  |
| 152 | Poppy | 0.00 | 0.00 | 0.00 |  |
| 153 | Pyke | 0.00 | 0.00 | 0.00 |  |
| 154 | Qiyana | 0.00 | 0.00 | 0.00 |  |
| 155 | Rell | 0.00 | 0.00 | 0.00 |  |
| 156 | Renekton | 0.00 | 0.00 | 0.00 |  |
| 157 | Riven | 0.00 | 0.00 | 0.00 |  |
| 158 | Sejuani | 0.00 | 0.00 | 0.00 |  |
| 159 | Sett | 0.00 | 0.00 | 0.00 |  |
| 160 | Shyvana | 0.00 | 0.00 | 0.00 |  |
| 161 | Singed | 0.00 | 0.00 | 0.00 |  |
| 162 | Sylas | 0.00 | 0.00 | 0.00 |  |
| 163 | Tahm Kench | 0.00 | 0.00 | 0.00 |  |
| 164 | Talon | 0.00 | 0.00 | 0.00 |  |
| 165 | Taric | 0.00 | 0.00 | 0.00 |  |
| 166 | Trundle | 0.00 | 0.00 | 0.00 |  |
| 167 | Tryndamere | 0.00 | 0.00 | 0.00 |  |
| 168 | Vi | 0.00 | 0.00 | 0.00 |  |
| 169 | Volibear | 0.00 | 0.00 | 0.00 |  |
| 170 | Yone | 0.00 | 0.00 | 0.00 |  |
| 171 | Yorick | 0.00 | 0.00 | 0.00 |  |
| 172 | Zac | 0.00 | 0.00 | 0.00 |  |

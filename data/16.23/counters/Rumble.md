# Counters to Rumble (patch 26.23)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Rumble: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Rumble wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Rumble --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | K'Sante | +0.87 | +1.00 | +1.00 | +1.00 | +0.32 | +1.00 | +0.44 |
| 2 | Vayne | +0.87 | +1.00 | +1.00 | +1.00 | +0.12 | +1.00 | +0.94 |
| 3 | Master Yi | +0.85 | +1.00 | +1.00 | +1.00 | +0.12 | – | +0.89 |
| 4 | Poppy | +0.84 | +1.00 | +1.00 | +1.00 | +0.25 | – | +0.43 |
| 5 | Nasus | +0.84 | +1.00 | +1.00 | +1.00 | +0.16 | – | +0.68 |
| 6 | Yorick | +0.83 | +1.00 | +1.00 | +1.00 | +0.03 | – | +0.91 |
| 7 | Jayce | +0.83 | +1.00 | +1.00 | +1.00 | +0.18 | – | +0.46 |
| 8 | Fiora | +0.83 | +1.00 | +1.00 | +1.00 | +0.16 | – | +0.39 |
| 9 | Yasuo | +0.83 | +1.00 | +1.00 | +1.00 | +0.09 | – | +0.61 |
| 10 | Kennen | +0.83 | +1.00 | +1.00 | +1.00 | +0.08 | +1.00 | +0.26 |
| 11 | Gwen | +0.82 | +1.00 | +1.00 | +1.00 | +0.08 | – | +0.54 |
| 12 | Trundle | +0.81 | +1.00 | +1.00 | +1.00 | −0.03 | – | +0.77 |
| 13 | Garen | +0.81 | +1.00 | +1.00 | +1.00 | +0.15 | – | +0.20 |
| 14 | Jax | +0.81 | +1.00 | +1.00 | +1.00 | +0.05 | – | +0.46 |
| 15 | Xin Zhao | +0.81 | +1.00 | +1.00 | +1.00 | +0.12 | – | +0.24 |
| 16 | Ashe | +0.81 | +1.00 | +1.00 | +1.00 | +0.13 | +1.00 | −0.20 |
| 17 | Shyvana | +0.81 | +1.00 | +1.00 | +1.00 | +0.04 | – | +0.44 |
| 18 | Volibear | +0.81 | +1.00 | +1.00 | +1.00 | +0.10 | – | +0.25 |
| 19 | Lee Sin | +0.81 | +1.00 | +1.00 | +1.00 | +0.13 | – | +0.14 |
| 20 | Nocturne | +0.81 | +1.00 | +1.00 | +1.00 | +0.01 | – | +0.48 |
| 21 | Viego | +0.80 | +1.00 | +1.00 | +1.00 | +0.18 | – | −0.06 |
| 22 | Camille | +0.80 | +1.00 | +1.00 | +1.00 | +0.01 | – | +0.43 |
| 23 | Zaahen | +0.80 | +1.00 | +1.00 | +1.00 | +0.15 | – | −0.04 |
| 24 | Kayle | +0.80 | +1.00 | +0.99 | +1.00 | +0.21 | +1.00 | −0.58 |
| 25 | Maokai | +0.80 | +1.00 | +1.00 | +1.00 | +0.14 | – | −0.05 |
| 26 | Warwick | +0.80 | +1.00 | +1.00 | +1.00 | +0.12 | – | +0.01 |
| 27 | Teemo | +0.80 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | −0.19 |
| 28 | Diana | +0.80 | +1.00 | +1.00 | +1.00 | +0.16 | – | −0.15 |
| 29 | Sion | +0.80 | +1.00 | +1.00 | +1.00 | −0.03 | – | +0.40 |
| 30 | Kog'Maw | +0.79 | +1.00 | +1.00 | +1.00 | +0.08 | +1.00 | −0.33 |
| 31 | Pantheon | +0.79 | +1.00 | +1.00 | +1.00 | +0.04 | – | +0.16 |
| 32 | Riven | +0.79 | +1.00 | +1.00 | +1.00 | +0.07 | – | +0.05 |
| 33 | Taric | +0.79 | +1.00 | +1.00 | +1.00 | +0.03 | – | +0.18 |
| 34 | Lulu | +0.79 | +1.00 | +1.00 | +1.00 | +0.11 | +0.91 | −0.34 |
| 35 | Leona | +0.79 | +1.00 | +1.00 | +1.00 | +0.00 | – | +0.22 |
| 36 | Ivern | +0.79 | +1.00 | +1.00 | +1.00 | +0.02 | +1.00 | −0.29 |
| 37 | Udyr | +0.79 | +1.00 | +0.87 | +1.00 | −0.04 | – | +0.96 |
| 38 | Gangplank | +0.79 | +1.00 | +1.00 | +1.00 | +0.10 | – | −0.16 |
| 39 | Bel'Veth | +0.79 | +1.00 | +1.00 | +1.00 | +0.18 | – | −0.40 |
| 40 | Corki | +0.78 | +1.00 | +1.00 | +1.00 | +0.10 | +1.00 | −0.61 |
| 41 | Aphelios | +0.78 | +1.00 | +1.00 | +1.00 | +0.14 | +1.00 | −0.77 |
| 42 | Darius | +0.78 | +1.00 | +1.00 | +1.00 | +0.11 | – | −0.24 |
| 43 | Tryndamere | +0.78 | +1.00 | +1.00 | +1.00 | −0.08 | – | +0.29 |
| 44 | Dr. Mundo | +0.77 | +1.00 | +1.00 | +1.00 | −0.09 | – | +0.19 |
| 45 | Yone | +0.77 | +1.00 | +1.00 | +1.00 | +0.03 | – | −0.23 |
| 46 | Braum | +0.77 | +1.00 | +1.00 | +0.98 | −0.03 | – | −0.04 |
| 47 | Alistar | +0.76 | +1.00 | +1.00 | +1.00 | +0.04 | – | −0.37 |
| 48 | Renekton | +0.76 | +1.00 | +1.00 | +1.00 | +0.01 | – | −0.30 |
| 49 | Cho'Gath | +0.76 | +1.00 | +0.99 | +1.00 | +0.06 | – | −0.43 |
| 50 | Zac | +0.76 | +1.00 | +1.00 | +1.00 | −0.07 | – | −0.17 |
| 51 | Irelia | +0.76 | +0.86 | +1.00 | +1.00 | +0.08 | – | +0.06 |
| 52 | Olaf | +0.75 | +1.00 | +1.00 | +1.00 | −0.06 | – | −0.25 |
| 53 | Morgana | +0.75 | +1.00 | +1.00 | +1.00 | +0.13 | +0.33 | +0.01 |
| 54 | Smolder | +0.69 | +0.92 | +0.92 | +1.00 | +0.13 | +0.33 | −0.40 |
| 55 | Mordekaiser | +0.68 | +1.00 | +1.00 | +0.57 | +0.00 | – | +0.01 |
| 56 | Sivir | +0.67 | +0.98 | +1.00 | +0.54 | −0.01 | +0.80 | −0.22 |
| 57 | Rengar | +0.67 | +1.00 | +1.00 | +0.04 | +0.42 | – | +0.55 |
| 58 | Nilah | +0.64 | +1.00 | +1.00 | +1.00 | +0.15 | −0.77 | −0.14 |
| 59 | Gragas | +0.63 | +1.00 | +1.00 | +1.00 | +0.18 | −1.00 | +0.10 |
| 60 | Quinn | +0.58 | +0.54 | +1.00 | +1.00 | +0.05 | +0.27 | −0.74 |
| 61 | Samira | +0.52 | +0.55 | +0.37 | +1.00 | +0.07 | +0.91 | −0.24 |
| 62 | Kled | +0.47 | +1.00 | +1.00 | −0.39 | −0.01 | – | +0.12 |
| 63 | Xayah | +0.47 | +1.00 | +0.24 | +1.00 | +0.14 | −0.59 | +0.03 |
| 64 | Sylas | +0.41 | +1.00 | +1.00 | −1.00 | +0.45 | – | +0.08 |
| 65 | Ambessa | +0.40 | +1.00 | +1.00 | −0.95 | +0.22 | – | +0.37 |
| 66 | Jarvan IV | +0.39 | +1.00 | +1.00 | −1.00 | +0.13 | – | +0.63 |
| 67 | Karma | +0.38 | +0.71 | −0.35 | +0.91 | +0.11 | +0.99 | −0.11 |
| 68 | Wukong | +0.38 | +1.00 | −0.47 | +1.00 | −0.04 | – | +0.32 |
| 69 | Kassadin | +0.36 | +1.00 | +1.00 | −1.00 | −0.00 | – | +0.55 |
| 70 | Sejuani | +0.36 | +1.00 | +1.00 | −1.00 | +0.01 | – | +0.46 |
| 71 | Rakan | +0.33 | +1.00 | −1.00 | +1.00 | +0.07 | +1.00 | +0.39 |
| 72 | Zed | +0.32 | +0.00 | +1.00 | +0.00 | −0.02 | – | +0.88 |
| 73 | Sett | +0.28 | −0.75 | +1.00 | +1.00 | −0.01 | – | −0.21 |
| 74 | Fizz | +0.25 | +1.00 | −0.89 | +0.92 | +0.03 | – | +0.27 |
| 75 | Azir | +0.25 | +1.00 | +1.00 | −1.00 | +0.02 | −0.52 | +0.01 |
| 76 | Ezreal | +0.22 | −0.14 | −0.14 | +0.94 | +0.11 | +1.00 | −0.35 |
| 77 | Illaoi | +0.20 | +0.62 | −0.73 | +1.00 | +0.11 | – | −0.20 |
| 78 | Thresh | +0.18 | +0.96 | +1.00 | −1.00 | +0.06 | −1.00 | −0.47 |
| 79 | Lillia | +0.16 | +0.17 | +0.17 | −0.28 | +0.06 | +1.00 | +0.44 |
| 80 | Aatrox | +0.05 | +0.76 | +0.32 | −1.00 | +0.04 | – | −0.61 |
| 81 | Annie | +0.05 | +0.17 | −0.47 | +0.41 | +0.13 | +0.12 | +0.18 |
| 82 | Tahm Kench | +0.03 | +0.03 | +0.03 | −0.03 | +0.10 | – | +0.03 |
| 83 | Gnar | +0.02 | +0.51 | +0.52 | −1.00 | +0.17 | −0.64 | −0.10 |
| 84 | Senna | −0.01 | +0.47 | +0.47 | −1.00 | +0.12 | −0.54 | −0.05 |
| 85 | Yunara | −0.04 | +0.82 | −0.58 | −0.92 | +0.12 | +1.00 | −0.57 |
| 86 | Zeri | −0.05 | −0.45 | +0.62 | −1.00 | +0.01 | +1.00 | +0.12 |
| 87 | Zilean | −0.07 | −0.15 | +0.55 | −0.95 | +0.03 | +0.25 | −0.22 |
| 88 | Orianna | −0.13 | −1.00 | −0.13 | +1.00 | +0.06 | −0.47 | −0.28 |
| 89 | Anivia | −0.18 | −0.02 | −0.02 | −0.90 | −0.10 | +0.14 | +0.30 |
| 90 | Vi | −0.19 | +1.00 | −0.81 | −1.00 | +0.01 | – | −0.35 |
| 91 | Heimerdinger | −0.21 | −1.00 | −1.00 | +1.00 | +0.10 | +0.89 | −0.22 |
| 92 | Rammus | −0.22 | −0.94 | +0.85 | −1.00 | +0.01 | – | +0.48 |
| 93 | Elise | −0.25 | −0.35 | +0.09 | −0.50 | +0.09 | −1.00 | −0.03 |
| 94 | Ornn | −0.26 | −0.04 | −0.13 | −1.00 | +0.09 | – | −0.07 |
| 95 | Kayn | −0.27 | −0.92 | +0.78 | −1.00 | +0.04 | – | −0.22 |
| 96 | Lucian | −0.27 | −0.98 | +1.00 | −1.00 | +0.06 | −0.78 | −0.03 |
| 97 | Kindred | −0.28 | −0.98 | +1.00 | −1.00 | +0.19 | −1.00 | −0.21 |
| 98 | Janna | −0.28 | −0.07 | −0.19 | −1.00 | +0.12 | −0.09 | −0.52 |
| 99 | Hwei | −0.33 | −0.94 | −0.83 | +1.00 | +0.06 | −0.81 | −0.29 |
| 100 | Jhin | −0.36 | −0.25 | −0.25 | −0.89 | +0.28 | −0.83 | −0.37 |
| 101 | Tristana | −0.44 | −0.68 | −0.68 | −0.92 | +0.03 | +1.00 | −0.54 |
| 102 | Milio | −0.48 | −0.99 | −0.74 | −0.61 | +0.15 | +0.54 | −0.11 |
| 103 | Swain | −0.56 | −0.36 | −0.88 | −0.98 | +0.10 | −0.36 | −0.66 |
| 104 | Jinx | −0.57 | −0.50 | −0.50 | −1.00 | +0.07 | −1.00 | −0.63 |
| 105 | Aurora | −0.60 | −0.78 | −0.91 | −1.00 | +0.07 | +0.16 | −0.00 |
| 106 | Caitlyn | −0.63 | −0.99 | −0.99 | −1.00 | +0.12 | +0.83 | −0.64 |
| 107 | Rek'Sai | −0.64 | −1.00 | −0.58 | −1.00 | +0.04 | – | +0.32 |
| 108 | Neeko | −0.64 | −0.95 | −0.71 | −0.97 | +0.06 | −0.22 | −0.32 |
| 109 | Briar | −0.65 | −0.77 | −0.77 | −1.00 | +0.04 | – | −0.14 |
| 110 | Twisted Fate | −0.66 | −0.99 | −0.99 | −0.76 | +0.09 | −0.13 | −0.21 |
| 111 | Kai'Sa | −0.67 | −0.86 | −0.86 | −0.67 | +0.03 | −0.61 | −0.94 |
| 112 | Twitch | −0.67 | −0.98 | −0.99 | −0.97 | +0.09 | +0.36 | −0.57 |
| 113 | Malphite | −0.69 | −0.93 | −0.93 | −0.93 | +0.07 | – | +0.31 |
| 114 | Vex | −0.70 | −1.00 | −1.00 | −0.50 | −0.02 | −1.00 | −0.01 |
| 115 | Draven | −0.71 | −0.98 | −1.00 | −1.00 | +0.08 | −0.03 | −0.42 |
| 116 | Ziggs | −0.71 | −0.76 | −1.00 | −1.00 | +0.17 | −1.00 | +0.12 |
| 117 | Akali | −0.73 | −1.00 | −0.75 | −1.00 | −0.08 | – | −0.20 |
| 118 | Hecarim | −0.74 | −1.00 | −1.00 | −1.00 | +0.11 | – | +0.40 |
| 119 | Brand | −0.74 | −0.91 | −0.97 | −0.98 | +0.01 | −0.43 | −0.60 |
| 120 | Vel'Koz | −0.74 | −0.98 | −0.98 | −0.83 | +0.20 | −0.91 | −0.40 |
| 121 | Graves | −0.74 | −1.00 | −1.00 | −0.86 | +0.01 | −0.34 | −0.72 |
| 122 | Aurelion Sol | −0.74 | −1.00 | −1.00 | −1.00 | +0.39 | −1.00 | +0.02 |
| 123 | Rell | −0.74 | −0.98 | −0.99 | −1.00 | +0.11 | −0.68 | −0.03 |
| 124 | Shaco | −0.75 | −1.00 | −0.90 | −1.00 | +0.01 | – | −0.00 |
| 125 | Kalista | −0.75 | −1.00 | −1.00 | −0.79 | +0.06 | −0.75 | −0.51 |
| 126 | Galio | −0.75 | −1.00 | −1.00 | −1.00 | +0.13 | – | +0.10 |
| 127 | Skarner | −0.76 | −1.00 | −1.00 | −1.00 | +0.13 | – | +0.01 |
| 128 | Shen | −0.76 | −1.00 | −1.00 | −1.00 | +0.10 | – | +0.00 |
| 129 | Naafiri | −0.76 | −1.00 | −1.00 | −1.00 | +0.04 | – | +0.20 |
| 130 | Singed | −0.76 | −1.00 | −1.00 | −1.00 | +0.04 | – | +0.11 |
| 131 | Nautilus | −0.77 | −1.00 | −1.00 | −1.00 | +0.20 | −1.00 | +0.03 |
| 132 | Kha'Zix | −0.77 | −1.00 | −1.00 | −1.00 | −0.13 | – | +0.53 |
| 133 | Nunu & Willump | −0.77 | −1.00 | −1.00 | −1.00 | +0.08 | – | −0.09 |
| 134 | Evelynn | −0.77 | −1.00 | −1.00 | −1.00 | +0.12 | – | −0.22 |
| 135 | Mel | −0.77 | −1.00 | −1.00 | −1.00 | +0.09 | −0.93 | +0.10 |
| 136 | Varus | −0.78 | −1.00 | −1.00 | −1.00 | +0.08 | −0.76 | −0.22 |
| 137 | Fiddlesticks | −0.78 | −1.00 | −1.00 | −1.00 | +0.13 | −1.00 | +0.07 |
| 138 | Lissandra | −0.78 | −1.00 | −1.00 | −1.00 | +0.00 | −0.89 | +0.21 |
| 139 | Lux | −0.78 | −0.99 | −0.99 | −1.00 | +0.09 | −0.87 | −0.22 |
| 140 | Locke | −0.78 | −0.99 | −0.99 | −1.00 | −0.04 | – | +0.02 |
| 141 | Ahri | −0.78 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | +0.25 |
| 142 | Taliyah | −0.78 | −1.00 | −1.00 | −1.00 | +0.12 | −1.00 | −0.01 |
| 143 | Amumu | −0.79 | −1.00 | −1.00 | −1.00 | +0.01 | – | −0.16 |
| 144 | Katarina | −0.79 | −1.00 | −1.00 | −1.00 | −0.05 | – | +0.01 |
| 145 | Veigar | −0.79 | −1.00 | −1.00 | −1.00 | +0.12 | −1.00 | −0.15 |
| 146 | Ryze | −0.79 | −1.00 | −1.00 | −1.00 | +0.10 | −1.00 | −0.17 |
| 147 | Sona | −0.79 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | −0.11 |
| 148 | Talon | −0.79 | −1.00 | −1.00 | −1.00 | −0.04 | – | −0.17 |
| 149 | Urgot | −0.80 | −1.00 | −1.00 | −1.00 | +0.17 | −1.00 | −0.43 |
| 150 | Zyra | −0.80 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | −0.19 |
| 151 | Qiyana | −0.80 | −1.00 | −1.00 | −1.00 | −0.10 | – | −0.11 |
| 152 | Karthus | −0.81 | −1.00 | −1.00 | −1.00 | +0.08 | −1.00 | −0.35 |
| 153 | Cassiopeia | −0.81 | −1.00 | −1.00 | −1.00 | +0.11 | −1.00 | −0.42 |
| 154 | Blitzcrank | −0.81 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.19 |
| 155 | Yuumi | −0.81 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.25 |
| 156 | Miss Fortune | −0.81 | −1.00 | −1.00 | −1.00 | +0.10 | −1.00 | −0.45 |
| 157 | Xerath | −0.81 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.26 |
| 158 | Bard | −0.81 | −1.00 | −1.00 | −1.00 | +0.04 | −0.97 | −0.43 |
| 159 | Zoe | −0.81 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | −0.43 |
| 160 | Syndra | −0.81 | −1.00 | −0.97 | −1.00 | +0.04 | −1.00 | −0.54 |
| 161 | Nami | −0.82 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.55 |
| 162 | Akshan | −0.82 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.57 |
| 163 | Seraphine | −0.82 | −1.00 | −1.00 | −1.00 | +0.10 | −1.00 | −0.71 |
| 164 | Viktor | −0.82 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.56 |
| 165 | Ekko | −0.82 | −1.00 | −1.00 | −1.00 | −0.12 | – | −0.48 |
| 166 | Vladimir | −0.82 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | −0.37 |
| 167 | Malzahar | −0.83 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.68 |
| 168 | Renata Glasc | −0.83 | −1.00 | −1.00 | −1.00 | +0.09 | −1.00 | −0.87 |
| 169 | LeBlanc | −0.83 | −1.00 | −1.00 | −1.00 | −0.06 | −1.00 | −0.48 |
| 170 | Nidalee | −0.83 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −0.69 |
| 171 | Pyke | −0.84 | −1.00 | −1.00 | −1.00 | −0.12 | −1.00 | −0.35 |
| 172 | Soraka | −0.84 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | −0.75 |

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

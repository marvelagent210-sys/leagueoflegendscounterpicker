# Counters to Singed (patch 26.23)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Singed: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Singed wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Singed --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Vayne | +0.89 | +1.00 | +1.00 | +1.00 | +0.55 | +1.00 | +0.23 |
| 2 | Ashe | +0.88 | +1.00 | +1.00 | +1.00 | +0.54 | +1.00 | −0.01 |
| 3 | Zilean | +0.87 | +1.00 | +1.00 | +1.00 | +0.50 | +1.00 | −0.06 |
| 4 | Teemo | +0.87 | +1.00 | +1.00 | +1.00 | +0.49 | +1.00 | −0.12 |
| 5 | Kayle | +0.87 | +1.00 | +1.00 | +1.00 | +0.45 | +1.00 | −0.05 |
| 6 | Aphelios | +0.86 | +1.00 | +1.00 | +1.00 | +0.51 | +1.00 | −0.36 |
| 7 | K'Sante | +0.85 | +1.00 | +1.00 | +1.00 | +0.21 | +1.00 | +0.40 |
| 8 | Corki | +0.85 | +1.00 | +1.00 | +1.00 | +0.29 | +1.00 | +0.04 |
| 9 | Kog'Maw | +0.84 | +1.00 | +1.00 | +1.00 | +0.36 | +1.00 | −0.20 |
| 10 | Morgana | +0.84 | +1.00 | +1.00 | +1.00 | +0.37 | +1.00 | −0.28 |
| 11 | Yunara | +0.84 | +1.00 | +1.00 | +1.00 | +0.25 | +1.00 | +0.00 |
| 12 | Smolder | +0.84 | +1.00 | +1.00 | +1.00 | +0.27 | +1.00 | −0.10 |
| 13 | Orianna | +0.83 | +1.00 | +1.00 | +1.00 | +0.18 | +1.00 | +0.13 |
| 14 | Darius | +0.83 | +1.00 | +1.00 | +1.00 | +0.27 | – | +0.17 |
| 15 | Neeko | +0.83 | +1.00 | +1.00 | +0.75 | +0.55 | +1.00 | −0.01 |
| 16 | Karma | +0.83 | +0.97 | +0.96 | +0.97 | +0.37 | +0.99 | +0.01 |
| 17 | Zeri | +0.83 | +1.00 | +1.00 | +1.00 | +0.08 | +1.00 | +0.31 |
| 18 | Draven | +0.83 | +1.00 | +1.00 | +1.00 | +0.19 | +1.00 | −0.01 |
| 19 | Gnar | +0.83 | +1.00 | +1.00 | +1.00 | +0.17 | +1.00 | +0.00 |
| 20 | Miss Fortune | +0.82 | +1.00 | +1.00 | +1.00 | +0.12 | +1.00 | +0.09 |
| 21 | Quinn | +0.82 | +1.00 | +1.00 | +1.00 | +0.32 | +1.00 | −0.50 |
| 22 | Lucian | +0.82 | +1.00 | +1.00 | +1.00 | +0.10 | +1.00 | +0.11 |
| 23 | Ivern | +0.82 | +1.00 | +1.00 | +1.00 | +0.17 | +1.00 | −0.09 |
| 24 | Poppy | +0.82 | +1.00 | +1.00 | +1.00 | +0.22 | – | +0.11 |
| 25 | Bard | +0.82 | +0.97 | +0.94 | +1.00 | +0.40 | +1.00 | −0.42 |
| 26 | Urgot | +0.82 | +1.00 | +1.00 | +1.00 | +0.19 | +1.00 | −0.27 |
| 27 | Lulu | +0.81 | +1.00 | +1.00 | +1.00 | +0.06 | +1.00 | −0.01 |
| 28 | Kalista | +0.81 | +1.00 | +1.00 | +1.00 | +0.14 | +1.00 | −0.28 |
| 29 | Malphite | +0.81 | +1.00 | +1.00 | +1.00 | +0.13 | – | +0.13 |
| 30 | Trundle | +0.81 | +1.00 | +1.00 | +1.00 | +0.03 | – | +0.43 |
| 31 | Tristana | +0.81 | +1.00 | +1.00 | +1.00 | +0.06 | +1.00 | −0.04 |
| 32 | Jayce | +0.81 | +1.00 | +1.00 | +1.00 | +0.11 | – | +0.17 |
| 33 | Shyvana | +0.80 | +1.00 | +1.00 | +1.00 | +0.13 | – | +0.10 |
| 34 | Azir | +0.80 | +1.00 | +1.00 | +1.00 | +0.02 | +1.00 | −0.01 |
| 35 | Sivir | +0.80 | +1.00 | +1.00 | +1.00 | +0.08 | +1.00 | −0.19 |
| 36 | Xayah | +0.80 | +1.00 | +1.00 | +1.00 | +0.12 | +1.00 | −0.31 |
| 37 | Gangplank | +0.80 | +1.00 | +1.00 | +1.00 | +0.15 | – | −0.02 |
| 38 | Graves | +0.80 | +1.00 | +1.00 | +1.00 | +0.17 | +1.00 | −0.48 |
| 39 | Yorick | +0.80 | +1.00 | +1.00 | +1.00 | +0.04 | – | +0.30 |
| 40 | Ezreal | +0.80 | +1.00 | +0.99 | +0.97 | +0.06 | +1.00 | −0.04 |
| 41 | Kindred | +0.80 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | −0.06 |
| 42 | Nasus | +0.80 | +1.00 | +1.00 | +1.00 | +0.05 | – | +0.21 |
| 43 | Samira | +0.80 | +1.00 | +1.00 | +1.00 | +0.02 | +1.00 | −0.14 |
| 44 | Jinx | +0.80 | +1.00 | +0.94 | +0.96 | +0.14 | +1.00 | −0.05 |
| 45 | Olaf | +0.79 | +1.00 | +1.00 | +1.00 | +0.09 | – | +0.00 |
| 46 | Varus | +0.79 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | −0.02 |
| 47 | Rengar | +0.79 | +1.00 | +1.00 | +1.00 | −0.01 | – | +0.28 |
| 48 | Udyr | +0.79 | +1.00 | +1.00 | +1.00 | +0.03 | – | +0.16 |
| 49 | Twisted Fate | +0.79 | +1.00 | +1.00 | +1.00 | +0.06 | +1.00 | −0.40 |
| 50 | Yasuo | +0.79 | +0.99 | +1.00 | +1.00 | +0.07 | – | +0.02 |
| 51 | Kai'Sa | +0.79 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | −0.24 |
| 52 | Viego | +0.79 | +1.00 | +1.00 | +1.00 | +0.11 | – | −0.14 |
| 53 | Camille | +0.79 | +1.00 | +1.00 | +1.00 | +0.08 | – | −0.09 |
| 54 | Yone | +0.78 | +1.00 | +1.00 | +1.00 | +0.10 | – | −0.17 |
| 55 | Dr. Mundo | +0.78 | +1.00 | +1.00 | +1.00 | +0.03 | – | +0.03 |
| 56 | Master Yi | +0.78 | +1.00 | +1.00 | +1.00 | +0.02 | – | −0.01 |
| 57 | Nocturne | +0.78 | +1.00 | +1.00 | +1.00 | +0.01 | – | −0.01 |
| 58 | Rumble | +0.78 | +1.00 | +1.00 | +1.00 | +0.01 | – | −0.07 |
| 59 | Sylas | +0.77 | +0.99 | +1.00 | +1.00 | +0.02 | – | −0.08 |
| 60 | Bel'Veth | +0.77 | +1.00 | +1.00 | +1.00 | −0.01 | – | −0.04 |
| 61 | Milio | +0.77 | +1.00 | +0.96 | +0.64 | +0.39 | +1.00 | −0.07 |
| 62 | Briar | +0.77 | +1.00 | +1.00 | +1.00 | +0.03 | – | −0.22 |
| 63 | Kled | +0.76 | +1.00 | +1.00 | +1.00 | −0.05 | – | −0.09 |
| 64 | Fiora | +0.76 | +1.00 | +1.00 | +1.00 | −0.02 | – | −0.22 |
| 65 | Illaoi | +0.72 | +0.94 | +0.99 | +0.86 | −0.00 | – | −0.09 |
| 66 | Wukong | +0.59 | +1.00 | +1.00 | +0.00 | +0.22 | – | −0.01 |
| 67 | Sett | +0.53 | +0.05 | +1.00 | +1.00 | +0.06 | – | +0.16 |
| 68 | Kayn | +0.53 | +0.92 | +1.00 | −0.09 | +0.04 | – | +0.14 |
| 69 | Aatrox | +0.48 | +0.14 | +0.80 | +1.00 | +0.07 | – | −0.17 |
| 70 | Janna | +0.44 | +1.00 | +1.00 | −1.00 | +0.27 | +1.00 | +0.00 |
| 71 | Sion | +0.43 | +0.96 | +0.30 | +0.30 | +0.05 | – | +0.13 |
| 72 | Aurora | +0.43 | +1.00 | +1.00 | −0.91 | +0.08 | +1.00 | −0.05 |
| 73 | Lux | +0.43 | +0.31 | +0.51 | +0.53 | +0.42 | +0.69 | −0.30 |
| 74 | Jax | +0.42 | +0.51 | +1.00 | +0.01 | +0.01 | – | −0.03 |
| 75 | Twitch | +0.42 | +1.00 | +1.00 | −1.00 | +0.12 | +1.00 | −0.02 |
| 76 | Volibear | +0.31 | +0.06 | +1.00 | +0.09 | +0.02 | – | −0.12 |
| 77 | Riven | +0.30 | +1.00 | +0.00 | +0.00 | +0.08 | – | +0.10 |
| 78 | Maokai | +0.27 | +0.33 | +0.33 | +0.32 | +0.09 | – | −0.03 |
| 79 | Heimerdinger | +0.26 | +0.24 | +1.00 | −0.82 | +0.13 | +1.00 | −0.09 |
| 80 | Elise | +0.25 | +0.87 | −0.15 | +0.71 | +0.18 | −1.00 | −0.03 |
| 81 | Pantheon | +0.24 | +1.00 | −1.00 | +1.00 | +0.09 | – | −0.04 |
| 82 | Sona | +0.20 | +1.00 | +1.00 | −1.00 | +0.04 | −1.00 | −0.07 |
| 83 | Gwen | +0.20 | −0.08 | +0.70 | −0.03 | +0.14 | – | +0.18 |
| 84 | Anivia | +0.15 | +0.27 | +0.28 | −0.05 | −0.07 | +0.28 | +0.14 |
| 85 | Hwei | +0.12 | +0.71 | −0.07 | −0.52 | +0.25 | +0.30 | −0.01 |
| 86 | Brand | +0.12 | +0.98 | −1.00 | +0.32 | +0.02 | +0.76 | −0.33 |
| 87 | Braum | +0.11 | +0.03 | +0.45 | −0.11 | +0.01 | – | +0.01 |
| 88 | Gragas | +0.11 | +0.02 | +0.05 | −0.07 | −0.00 | +1.00 | +0.13 |
| 89 | Kassadin | +0.11 | +0.18 | +0.05 | +0.10 | +0.10 | – | +0.11 |
| 90 | Galio | +0.10 | +0.12 | +0.12 | +0.14 | +0.01 | – | +0.00 |
| 91 | Jhin | +0.09 | +1.00 | −1.00 | +0.00 | +0.04 | +1.00 | −0.28 |
| 92 | Rakan | +0.09 | +0.08 | +0.10 | +0.10 | +0.08 | +0.07 | +0.10 |
| 93 | Leona | +0.07 | +0.08 | +0.10 | +0.12 | −0.01 | – | −0.14 |
| 94 | Rell | +0.05 | −0.09 | −0.09 | −0.04 | +0.08 | +1.00 | −0.12 |
| 95 | Vex | +0.05 | −1.00 | +1.00 | +0.70 | +0.04 | −1.00 | +0.08 |
| 96 | Syndra | +0.04 | +0.05 | −0.02 | +0.04 | +0.15 | +0.04 | −0.03 |
| 97 | Caitlyn | +0.04 | +1.00 | −0.72 | −0.72 | +0.14 | +1.00 | −0.26 |
| 98 | Renekton | +0.02 | +0.04 | +0.05 | +0.04 | −0.05 | – | −0.09 |
| 99 | Ornn | +0.02 | +0.03 | −0.00 | −0.06 | +0.15 | – | −0.06 |
| 100 | Tahm Kench | +0.02 | +0.06 | −0.01 | −0.01 | −0.02 | – | +0.18 |
| 101 | Lee Sin | +0.01 | +0.18 | −0.15 | −0.02 | +0.07 | – | −0.01 |
| 102 | Diana | +0.01 | +0.00 | +0.00 | −0.02 | +0.07 | – | +0.06 |
| 103 | Akshan | +0.01 | +0.04 | +0.01 | +0.00 | +0.06 | +0.00 | −0.17 |
| 104 | Nautilus | −0.01 | −0.12 | −0.20 | −0.18 | +0.06 | +1.00 | −0.02 |
| 105 | Shen | −0.01 | +0.04 | −0.06 | −0.11 | +0.10 | – | +0.01 |
| 106 | Cho'Gath | −0.01 | +0.06 | −0.03 | −0.05 | −0.01 | – | −0.13 |
| 107 | Garen | −0.01 | +0.06 | −0.06 | −0.06 | +0.04 | – | −0.12 |
| 108 | Mordekaiser | −0.01 | +0.00 | −0.07 | −0.09 | +0.12 | – | +0.10 |
| 109 | Fizz | −0.02 | −0.01 | +0.01 | −0.07 | +0.02 | – | −0.11 |
| 110 | Vi | −0.04 | −0.03 | −0.09 | −0.08 | +0.09 | – | −0.04 |
| 111 | Nunu & Willump | −0.06 | −0.06 | −0.06 | −0.13 | +0.07 | – | −0.05 |
| 112 | Alistar | −0.06 | −0.10 | −0.09 | −0.07 | +0.04 | – | −0.00 |
| 113 | Swain | −0.06 | −0.06 | −0.02 | −0.11 | +0.01 | −0.06 | −0.25 |
| 114 | Sejuani | −0.07 | −0.09 | −0.10 | −0.11 | +0.03 | – | +0.04 |
| 115 | Jarvan IV | −0.08 | −0.15 | −0.15 | −0.08 | +0.14 | – | +0.10 |
| 116 | Amumu | −0.10 | −0.11 | −0.10 | −0.17 | −0.01 | – | +0.02 |
| 117 | Skarner | −0.10 | −0.11 | −0.16 | −0.17 | +0.10 | – | −0.07 |
| 118 | Cassiopeia | −0.10 | +1.00 | −1.00 | −1.00 | +0.05 | +1.00 | −0.13 |
| 119 | Vel'Koz | −0.10 | +0.98 | −1.00 | −1.00 | +0.24 | +0.69 | −0.06 |
| 120 | Taric | −0.11 | −0.10 | −0.21 | −0.19 | +0.10 | – | +0.03 |
| 121 | Rek'Sai | −0.12 | −0.15 | −0.14 | −0.14 | −0.03 | – | +0.00 |
| 122 | Zac | −0.12 | −0.21 | −0.04 | −0.04 | −0.20 | – | −0.20 |
| 123 | Ryze | −0.13 | +0.90 | −1.00 | −1.00 | +0.16 | +0.91 | −0.42 |
| 124 | Kha'Zix | −0.14 | −0.16 | −0.16 | −0.19 | −0.04 | – | +0.07 |
| 125 | Ambessa | −0.14 | +1.00 | −1.00 | −1.00 | +0.40 | – | +0.26 |
| 126 | Seraphine | −0.14 | +0.88 | −1.00 | −1.00 | +0.16 | +0.85 | −0.42 |
| 127 | Mel | −0.14 | +0.97 | −1.00 | −1.00 | +0.08 | +0.64 | −0.25 |
| 128 | Blitzcrank | −0.14 | −0.09 | −0.07 | −0.07 | +0.05 | −1.00 | +0.02 |
| 129 | Zaahen | −0.15 | −0.37 | −0.17 | −0.12 | +0.08 | – | +0.14 |
| 130 | Tryndamere | −0.19 | −0.27 | −0.20 | −0.27 | +0.01 | – | +0.02 |
| 131 | Xin Zhao | −0.20 | −0.56 | −0.04 | −0.06 | −0.05 | – | −0.21 |
| 132 | Lillia | −0.21 | +0.50 | −1.00 | −1.00 | +0.03 | +1.00 | +0.32 |
| 133 | Karthus | −0.24 | −0.35 | −0.28 | −0.24 | +0.03 | −0.30 | −0.16 |
| 134 | Lissandra | −0.25 | −0.15 | −0.28 | −0.96 | +0.32 | +0.08 | −0.03 |
| 135 | Rammus | −0.27 | −0.13 | −0.06 | −1.00 | −0.01 | – | +0.11 |
| 136 | Ziggs | −0.28 | +1.00 | −1.00 | −1.00 | +0.12 | −1.00 | +0.00 |
| 137 | Zyra | −0.29 | −0.06 | −0.28 | −1.00 | +0.15 | −0.10 | −0.31 |
| 138 | Viktor | −0.30 | +1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.10 |
| 139 | Ekko | −0.33 | −0.18 | −0.18 | −1.00 | −0.04 | – | −0.07 |
| 140 | Senna | −0.44 | −0.09 | −1.00 | −1.00 | +0.26 | −0.04 | −0.02 |
| 141 | Soraka | −0.50 | −0.03 | −0.90 | −1.00 | +0.21 | −0.97 | +0.00 |
| 142 | Warwick | −0.52 | −0.08 | −1.00 | −1.00 | +0.02 | – | −0.03 |
| 143 | Annie | −0.56 | −1.00 | −1.00 | −1.00 | +0.22 | +1.00 | +0.06 |
| 144 | Kennen | −0.57 | −0.93 | −1.00 | −1.00 | +0.05 | +1.00 | +0.10 |
| 145 | Pyke | −0.61 | −1.00 | −1.00 | −1.00 | −0.06 | +1.00 | +0.00 |
| 146 | Ahri | −0.64 | −1.00 | −1.00 | −1.00 | +0.06 | +0.48 | +0.10 |
| 147 | Akali | −0.64 | −0.52 | −1.00 | −1.00 | +0.05 | – | −0.13 |
| 148 | Aurelion Sol | −0.67 | −1.00 | −1.00 | −1.00 | +0.32 | −0.17 | −0.03 |
| 149 | Hecarim | −0.76 | −1.00 | −1.00 | −1.00 | +0.09 | – | +0.11 |
| 150 | Renata Glasc | −0.76 | −0.97 | −1.00 | −1.00 | +0.15 | −0.63 | −0.52 |
| 151 | Zed | −0.77 | −1.00 | −1.00 | −1.00 | +0.02 | – | +0.04 |
| 152 | Qiyana | −0.77 | −1.00 | −0.98 | −1.00 | −0.03 | – | +0.04 |
| 153 | Malzahar | −0.78 | −1.00 | −1.00 | −1.00 | +0.19 | −1.00 | −0.16 |
| 154 | Naafiri | −0.78 | −1.00 | −1.00 | −1.00 | +0.01 | – | −0.14 |
| 155 | Irelia | −0.79 | −1.00 | −1.00 | −1.00 | +0.01 | – | −0.19 |
| 156 | Evelynn | −0.79 | −1.00 | −1.00 | −1.00 | +0.02 | – | −0.22 |
| 157 | Fiddlesticks | −0.79 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | +0.08 |
| 158 | Nilah | −0.79 | −1.00 | −1.00 | −1.00 | +0.10 | −1.00 | −0.05 |
| 159 | Xerath | −0.79 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | +0.05 |
| 160 | Thresh | −0.79 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | +0.00 |
| 161 | Shaco | −0.79 | −1.00 | −1.00 | −1.00 | −0.06 | – | −0.07 |
| 162 | LeBlanc | −0.80 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | −0.12 |
| 163 | Talon | −0.80 | −1.00 | −1.00 | −1.00 | −0.08 | – | −0.13 |
| 164 | Katarina | −0.80 | −1.00 | −1.00 | −1.00 | −0.08 | – | −0.15 |
| 165 | Zoe | −0.80 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.10 |
| 166 | Locke | −0.80 | −1.00 | −1.00 | −1.00 | −0.10 | – | −0.14 |
| 167 | Yuumi | −0.80 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −0.10 |
| 168 | Taliyah | −0.81 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.33 |
| 169 | Vladimir | −0.82 | −1.00 | −1.00 | −1.00 | −0.05 | −1.00 | −0.23 |
| 170 | Nami | −0.82 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −0.44 |
| 171 | Nidalee | −0.82 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | −0.38 |
| 172 | Veigar | −0.82 | −0.99 | −1.00 | −1.00 | −0.04 | −1.00 | −0.39 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Singed's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Singed's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Singed` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Xayah (net +1.19)

- **0.77** range: Xayah's basic attacks reach 400 units farther than Singed's (525 vs 125 attack range). Singed has no dash or blink to close the gap. (Xayah basic attacks → Singed basic attacks)
- **0.31** untargetable: Featherstorm makes Xayah untargetable, dodging Singed's Fling. Untargetable for 1.5 s, long enough to use ahead of Fling. (Xayah R Featherstorm → Singed E Fling)
- **0.22** untargetable: Featherstorm makes Xayah untargetable, dodging Singed's Mega Adhesive. Untargetable for 1.5 s, long enough to use ahead of Mega Adhesive. (Xayah R Featherstorm → Singed W Mega Adhesive)

#### 2. Sivir (net +1.14)

- **0.94** range: Sivir's basic attacks reach 375 units farther than Singed's (500 vs 125 attack range). Singed has no dash or blink to close the gap. (Sivir basic attacks → Singed basic attacks)
- **0.47** spell shield: Spell Shield's spell shield blocks Singed's Fling. Spell shield for 1.5 s, long enough to use ahead of Fling. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Singed E Fling)
- Watch out: Insanity Potion's Grievous Wounds cuts Sivir's healing from Spell Shield by 40%.

#### 3. Teemo (net +1.03)

- **0.68** range: Teemo's basic attacks reach 375 units farther than Singed's (500 vs 125 attack range). Singed has no dash or blink to close the gap. (Teemo basic attacks → Singed basic attacks)
- **0.35** blind: Blinding Dart's blind makes Singed's basic attacks miss for 3 s. Blind for 3 s on a 7 s cooldown. (Teemo Q Blinding Dart → Singed basic attacks)

#### 4. Lulu (net +0.97)

- **0.72** range: Lulu's basic attacks reach 425 units farther than Singed's (550 vs 125 attack range). Singed has no dash or blink to close the gap. (Lulu basic attacks → Singed basic attacks)
- **0.25** disarm: Whimsy disarms Singed for 2 s: no basic attacks. Disarm for 2 s on a 18 s cooldown. (Lulu W Whimsy → Singed basic attacks)

#### 5. Kayle (net +0.88)

- **0.72** range: Kayle's basic attacks reach 500 units farther than Singed's (625 vs 125 attack range). Singed has no dash or blink to close the gap. (Kayle basic attacks → Singed basic attacks)
- **0.16** invulnerable: Divine Judgment makes Kayle invulnerable to Singed's Fling (its crowd control still applies). Invulnerable for 2.5 s, long enough to use ahead of Fling. (Kayle R Divine Judgment → Singed E Fling)

#### 6. Mel (net +0.86)

- **0.53** range: Mel's basic attacks reach 425 units farther than Singed's (550 vs 125 attack range). Singed has no dash or blink to close the gap. (Mel basic attacks → Singed basic attacks)
- **0.33** projectile block: Rebuttal blocks Singed's Mega Adhesive, a projectile. Rebuttal for ?; Mega Adhesive takes 0.25 s to land, enough to react. (Mel W Rebuttal → Singed W Mega Adhesive)

#### 7. Twitch (net +0.86)

- **0.86** range: Twitch's basic attacks reach 425 units farther than Singed's (550 vs 125 attack range). Singed has no dash or blink to close the gap. (Twitch basic attacks → Singed basic attacks)

#### 8. Morgana (net +0.82)

- **0.49** cc immunity: Black Shield makes Morgana immune to Singed's Fling (airborne, root). Immune for 5 s, long enough to use ahead of Fling. (Morgana E Black Shield → Singed E Fling)
- **0.39** range: Morgana's basic attacks reach 325 units farther than Singed's (450 vs 125 attack range). Singed has no dash or blink to close the gap. (Morgana basic attacks → Singed basic attacks)
- **0.24** cc immunity: Black Shield makes Morgana immune to Singed's Mega Adhesive (ground, slow). Immune for 5 s, long enough to use ahead of Mega Adhesive. (Morgana E Black Shield → Singed W Mega Adhesive)
- Watch out: Insanity Potion's Grievous Wounds cuts Morgana's healing from Soul Siphon by 40%.

#### 9. Milio (net +0.79)

- **0.77** range: Milio's basic attacks reach 400 units farther than Singed's (525 vs 125 attack range). Singed has no dash or blink to close the gap. (Milio basic attacks → Singed basic attacks)
- **0.24** cleanse: Breath of Life cleanses Singed's Fling (root) after it lands. 130 s cooldown; usable while crowd controlled. Doesn't remove airborne. (Milio R Breath of Life → Singed E Fling)
- **0.19** tenacity: Breath of Life's 65% tenacity shortens Singed's Fling (root). Breath of Life lasts 3 s on a 130 s cooldown. (Milio R Breath of Life → Singed E Fling)
- Watch out: Insanity Potion's Grievous Wounds cuts Milio's healing from Breath of Life by 40%.

#### 10. Renata Glasc (net +0.77)

- **0.77** range: Renata Glasc's basic attacks reach 425 units farther than Singed's (550 vs 125 attack range). Singed has no dash or blink to close the gap. (Renata Glasc basic attacks → Singed basic attacks)

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Xayah | +1.19 | 1.19 | 0.00 | range (attacks) |
| 2 | Sivir | +1.14 | 1.41 | 0.27 | range (attacks) |
| 3 | Teemo | +1.03 | 1.03 | 0.00 | range (attacks) |
| 4 | Lulu | +0.97 | 0.97 | 0.00 | range (attacks) |
| 5 | Kayle | +0.88 | 0.88 | 0.00 | range (attacks) |
| 6 | Mel | +0.86 | 0.86 | 0.00 | range (attacks) |
| 7 | Twitch | +0.86 | 0.86 | 0.00 | range (attacks) |
| 8 | Morgana | +0.82 | 1.00 | 0.18 |  |
| 9 | Milio | +0.79 | 1.12 | 0.33 | range (attacks) |
| 10 | Renata Glasc | +0.77 | 0.77 | 0.00 | range (attacks) |
| 11 | Bard | +0.73 | 1.15 | 0.42 | range (attacks) |
| 12 | Draven | +0.72 | 0.72 | 0.00 | range (attacks) |
| 13 | Kalista | +0.68 | 0.90 | 0.22 | range (attacks) |
| 14 | Viktor | +0.65 | 0.65 | 0.00 | range (attacks) |
| 15 | Jinx | +0.58 | 0.58 | 0.00 | range (attacks) |
| 16 | Kennen | +0.58 | 0.58 | 0.00 | range (attacks) |
| 17 | Lux | +0.58 | 0.58 | 0.00 | range (attacks) |
| 18 | Sona | +0.56 | 0.83 | 0.27 | range (attacks) |
| 19 | Kog'Maw | +0.54 | 0.54 | 0.00 | range (attacks) |
| 20 | Orianna | +0.53 | 0.53 | 0.00 | range (attacks) |
| 21 | Vayne | +0.52 | 0.86 | 0.34 | range (attacks) |
| 22 | Anivia | +0.48 | 0.48 | 0.00 |  |
| 23 | Veigar | +0.48 | 0.48 | 0.00 |  |
| 24 | Zyra | +0.48 | 0.48 | 0.00 |  |
| 25 | Hwei | +0.46 | 0.46 | 0.00 |  |
| 26 | Ashe | +0.45 | 0.72 | 0.27 | range (attacks) |
| 27 | Heimerdinger | +0.45 | 0.45 | 0.00 |  |
| 28 | Annie | +0.44 | 0.44 | 0.00 |  |
| 29 | Brand | +0.44 | 0.44 | 0.00 |  |
| 30 | Neeko | +0.44 | 0.44 | 0.00 |  |
| 31 | Syndra | +0.44 | 0.44 | 0.00 |  |
| 32 | Vladimir | +0.43 | 1.05 | 0.62 |  |
| 33 | Malzahar | +0.43 | 0.83 | 0.40 |  |
| 34 | Kai'Sa | +0.43 | 0.77 | 0.34 | range (attacks) |
| 35 | Vex | +0.43 | 0.60 | 0.17 | range (attacks) |
| 36 | Aurora | +0.42 | 1.02 | 0.60 | range (attacks) |
| 37 | Tristana | +0.42 | 0.72 | 0.30 | range (attacks) |
| 38 | Varus | +0.42 | 0.53 | 0.11 | range (attacks) |
| 39 | Gangplank | +0.42 | 0.42 | 0.00 |  |
| 40 | Miss Fortune | +0.37 | 0.65 | 0.28 | range (attacks) |
| 41 | Corki | +0.35 | 0.65 | 0.30 | range (attacks) |
| 42 | Ezreal | +0.35 | 0.65 | 0.30 | range (attacks) |
| 43 | Twisted Fate | +0.34 | 0.86 | 0.52 | range (attacks) |
| 44 | Udyr | +0.32 | 0.84 | 0.52 |  |
| 45 | Zilean | +0.32 | 0.65 | 0.33 | range (attacks) |
| 46 | Ziggs | +0.32 | 0.53 | 0.21 | range (attacks) |
| 47 | Zoe | +0.31 | 0.65 | 0.34 | range (attacks) |
| 48 | Jayce | +0.31 | 0.61 | 0.30 | range (attacks) |
| 49 | Seraphine | +0.31 | 0.58 | 0.27 | range (attacks) |
| 50 | Yuumi | +0.30 | 1.57 | 1.27 | range (attacks) |
| 51 | Senna | +0.29 | 0.65 | 0.36 | range (attacks) |
| 52 | Fizz | +0.25 | 0.93 | 0.68 |  |
| 53 | Aphelios | +0.25 | 0.82 | 0.57 | range (attacks) |
| 54 | Jhin | +0.25 | 0.53 | 0.28 | range (attacks) |
| 55 | Vel'Koz | +0.25 | 0.53 | 0.28 | range (attacks) |
| 56 | Lissandra | +0.24 | 0.87 | 0.63 |  |
| 57 | Nocturne | +0.23 | 0.63 | 0.40 |  |
| 58 | Azir | +0.23 | 0.53 | 0.30 | range (attacks) |
| 59 | Zeri | +0.22 | 0.88 | 0.66 | range (attacks) |
| 60 | Gnar | +0.21 | 0.66 | 0.45 | range (attacks) |
| 61 | Xerath | +0.20 | 0.53 | 0.33 | range (attacks) |
| 62 | Maokai | +0.18 | 0.85 | 0.67 |  |
| 63 | Thresh | +0.18 | 0.39 | 0.21 |  |
| 64 | Kindred | +0.17 | 0.94 | 0.77 | range (attacks) |
| 65 | Nami | +0.17 | 0.44 | 0.27 |  |
| 66 | Quinn | +0.15 | 0.77 | 0.62 | range (attacks) |
| 67 | Yunara | +0.15 | 0.72 | 0.57 | range (attacks) |
| 68 | Smolder | +0.15 | 0.65 | 0.50 | range (attacks) |
| 69 | Caitlyn | +0.14 | 0.72 | 0.58 | range (attacks) |
| 70 | LeBlanc | +0.14 | 0.44 | 0.30 |  |
| 71 | Olaf | +0.12 | 0.39 | 0.27 |  |
| 72 | Cassiopeia | +0.11 | 0.44 | 0.33 |  |
| 73 | Karthus | +0.11 | 0.39 | 0.28 |  |
| 74 | Gwen | +0.09 | 0.66 | 0.57 |  |
| 75 | Nasus | +0.09 | 0.27 | 0.18 |  |
| 76 | Rengar | +0.06 | 0.49 | 0.43 |  |
| 77 | Braum | +0.06 | 0.45 | 0.39 | projectile block (Unbreakable) |
| 78 | Skarner | +0.06 | 0.06 | 0.00 |  |
| 79 | Aurelion Sol | +0.05 | 0.44 | 0.39 |  |
| 80 | Shaco | +0.04 | 0.43 | 0.39 |  |
| 81 | Garen | +0.04 | 0.22 | 0.18 |  |
| 82 | Samira | +0.03 | 0.95 | 0.92 | range (attacks) |
| 83 | Nidalee | +0.03 | 0.60 | 0.57 | range (attacks) |
| 84 | Karma | +0.02 | 0.44 | 0.42 |  |
| 85 | Ivern | +0.02 | 0.38 | 0.36 |  |
| 86 | Fiora | 0.00 | 0.81 | 0.81 |  |
| 87 | Swain | 0.00 | 0.42 | 0.42 |  |
| 88 | Blitzcrank | 0.00 | 0.00 | 0.00 |  |
| 89 | Rumble | 0.00 | 0.00 | 0.00 |  |
| 90 | Lucian | -0.04 | 0.72 | 0.76 | range (attacks) |
| 91 | Soraka | -0.05 | 0.53 | 0.58 | range (attacks) |
| 92 | Graves | -0.07 | 0.49 | 0.56 |  |
| 93 | Ahri | -0.08 | 0.44 | 0.52 |  |
| 94 | Jax | -0.11 | 0.28 | 0.39 |  |
| 95 | Zed | -0.12 | 0.42 | 0.54 |  |
| 96 | Urgot | -0.12 | 0.30 | 0.42 |  |
| 97 | Janna | -0.16 | 0.72 | 0.88 | range (attacks) |
| 98 | Master Yi | -0.18 | 0.71 | 0.89 |  |
| 99 | Taliyah | -0.18 | 0.53 | 0.71 | range (attacks) |
| 100 | Cho'Gath | -0.18 | 0.00 | 0.18 |  |
| 101 | Ryze | -0.21 | 0.48 | 0.69 |  |
| 102 | Malphite | -0.24 | 0.25 | 0.49 |  |
| 103 | Lillia | -0.26 | 0.22 | 0.48 |  |
| 104 | Taric | -0.27 | 0.00 | 0.27 |  |
| 105 | Akshan | -0.28 | 0.68 | 0.96 | range (attacks) |
| 106 | Elise | -0.28 | 0.65 | 0.93 | range (attacks) |
| 107 | Kled | -0.28 | 0.64 | 0.92 |  |
| 108 | Sion | -0.31 | 0.41 | 0.72 |  |
| 109 | Yasuo | -0.32 | 0.39 | 0.71 |  |
| 110 | Illaoi | -0.33 | 0.07 | 0.40 |  |
| 111 | Yorick | -0.33 | 0.00 | 0.33 |  |
| 112 | Rek'Sai | -0.37 | 0.45 | 0.82 |  |
| 113 | Alistar | -0.37 | 0.26 | 0.63 |  |
| 114 | Evelynn | -0.39 | 0.43 | 0.82 |  |
| 115 | Diana | -0.39 | 0.00 | 0.39 |  |
| 116 | Nautilus | -0.39 | 0.00 | 0.39 |  |
| 117 | Mordekaiser | -0.41 | 0.06 | 0.47 |  |
| 118 | Jarvan IV | -0.42 | 0.07 | 0.49 |  |
| 119 | Ornn | -0.45 | 0.07 | 0.52 |  |
| 120 | Rammus | -0.47 | 0.27 | 0.74 |  |
| 121 | Camille | -0.49 | 0.45 | 0.94 |  |
| 122 | Amumu | -0.49 | 0.00 | 0.49 |  |
| 123 | Kassadin | -0.49 | 0.00 | 0.49 |  |
| 124 | Leona | -0.49 | 0.00 | 0.49 |  |
| 125 | Rell | -0.49 | 0.00 | 0.49 |  |
| 126 | Sejuani | -0.49 | 0.00 | 0.49 |  |
| 127 | Dr. Mundo | -0.51 | 0.00 | 0.51 |  |
| 128 | Trundle | -0.51 | 0.00 | 0.51 |  |
| 129 | Nilah | -0.58 | 0.50 | 1.08 |  |
| 130 | Xin Zhao | -0.59 | 0.16 | 0.75 |  |
| 131 | Poppy | -0.59 | 0.00 | 0.59 |  |
| 132 | Qiyana | -0.59 | 0.00 | 0.59 |  |
| 133 | Sett | -0.60 | 0.07 | 0.67 |  |
| 134 | Darius | -0.60 | 0.00 | 0.60 |  |
| 135 | K'Sante | -0.61 | 0.14 | 0.75 |  |
| 136 | Akali | -0.64 | 0.00 | 0.64 |  |
| 137 | Kha'Zix | -0.66 | 0.00 | 0.66 |  |
| 138 | Locke | -0.66 | 0.00 | 0.66 |  |
| 139 | Renekton | -0.66 | 0.00 | 0.66 |  |
| 140 | Tryndamere | -0.66 | 0.00 | 0.66 |  |
| 141 | Nunu & Willump | -0.67 | 0.09 | 0.76 |  |
| 142 | Katarina | -0.67 | 0.00 | 0.67 |  |
| 143 | Yone | -0.68 | 0.07 | 0.75 |  |
| 144 | Fiddlesticks | -0.69 | 0.39 | 1.08 |  |
| 145 | Shyvana | -0.69 | 0.07 | 0.76 |  |
| 146 | Rakan | -0.71 | 0.25 | 0.96 |  |
| 147 | Wukong | -0.76 | 0.00 | 0.76 |  |
| 148 | Irelia | -0.77 | 0.10 | 0.87 |  |
| 149 | Hecarim | -0.79 | 0.07 | 0.86 |  |
| 150 | Gragas | -0.84 | 0.00 | 0.84 |  |
| 151 | Lee Sin | -0.85 | 0.00 | 0.85 |  |
| 152 | Riven | -0.87 | 0.00 | 0.87 |  |
| 153 | Shen | -0.89 | 0.27 | 1.16 |  |
| 154 | Pantheon | -0.91 | 0.23 | 1.14 |  |
| 155 | Zaahen | -1.00 | 0.39 | 1.39 |  |
| 156 | Talon | -1.02 | 0.00 | 1.02 |  |
| 157 | Pyke | -1.07 | 0.00 | 1.07 |  |
| 158 | Aatrox | -1.08 | 0.00 | 1.08 |  |
| 159 | Vi | -1.10 | 0.07 | 1.17 |  |
| 160 | Volibear | -1.11 | 0.07 | 1.18 |  |
| 161 | Zac | -1.17 | 0.00 | 1.17 |  |
| 162 | Ekko | -1.18 | 0.00 | 1.18 |  |
| 163 | Sylas | -1.26 | 0.00 | 1.26 |  |
| 164 | Viego | -1.28 | 0.26 | 1.54 |  |
| 165 | Galio | -1.33 | 0.00 | 1.33 |  |
| 166 | Kayn | -1.37 | 0.43 | 1.80 |  |
| 167 | Ambessa | -1.45 | 0.00 | 1.45 |  |
| 168 | Tahm Kench | -1.58 | 0.00 | 1.58 |  |
| 169 | Briar | -1.61 | 0.00 | 1.61 |  |
| 170 | Bel'Veth | -1.65 | 0.00 | 1.65 |  |
| 171 | Naafiri | -1.70 | 0.00 | 1.70 |  |
| 172 | Warwick | -1.72 | 0.47 | 2.19 |  |

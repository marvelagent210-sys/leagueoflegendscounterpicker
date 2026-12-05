# Counters to Shaco (patch 26.23)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Shaco: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Shaco wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Shaco --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Kayle | +0.87 | +1.00 | +1.00 | +1.00 | +0.42 | +1.00 | +0.19 |
| 2 | Rengar | +0.86 | +1.00 | +1.00 | +1.00 | +0.37 | – | +0.37 |
| 3 | Nasus | +0.86 | +1.00 | +1.00 | +1.00 | +0.17 | – | +0.89 |
| 4 | Kog'Maw | +0.85 | +1.00 | +1.00 | +1.00 | +0.36 | +1.00 | −0.09 |
| 5 | Yorick | +0.85 | +1.00 | +1.00 | +1.00 | +0.09 | – | +0.99 |
| 6 | Udyr | +0.85 | +1.00 | +1.00 | +1.00 | +0.23 | – | +0.56 |
| 7 | Ashe | +0.85 | +1.00 | +1.00 | +1.00 | +0.30 | +1.00 | +0.02 |
| 8 | Orianna | +0.84 | +1.00 | +1.00 | +1.00 | +0.21 | +1.00 | +0.26 |
| 9 | Vayne | +0.84 | +1.00 | +1.00 | +1.00 | +0.17 | +1.00 | +0.37 |
| 10 | Garen | +0.84 | +1.00 | +1.00 | +1.00 | +0.28 | – | +0.30 |
| 11 | Gangplank | +0.84 | +1.00 | +1.00 | +1.00 | +0.16 | – | +0.64 |
| 12 | Fiora | +0.84 | +1.00 | +1.00 | +1.00 | +0.10 | – | +0.74 |
| 13 | K'Sante | +0.83 | +1.00 | +1.00 | +1.00 | +0.09 | +1.00 | +0.41 |
| 14 | Lulu | +0.83 | +1.00 | +1.00 | +1.00 | +0.16 | +1.00 | +0.15 |
| 15 | Zilean | +0.83 | +1.00 | +1.00 | +1.00 | +0.15 | +1.00 | +0.18 |
| 16 | Jayce | +0.83 | +1.00 | +1.00 | +1.00 | +0.12 | – | +0.58 |
| 17 | Master Yi | +0.83 | +1.00 | +1.00 | +1.00 | −0.00 | – | +0.94 |
| 18 | Gnar | +0.83 | +1.00 | +1.00 | +1.00 | +0.17 | +1.00 | +0.04 |
| 19 | Aurora | +0.83 | +1.00 | +1.00 | +1.00 | +0.13 | +1.00 | +0.15 |
| 20 | Teemo | +0.83 | +1.00 | +1.00 | +1.00 | +0.12 | +1.00 | +0.16 |
| 21 | Poppy | +0.83 | +1.00 | +1.00 | +1.00 | +0.20 | – | +0.25 |
| 22 | Swain | +0.82 | +1.00 | +1.00 | +1.00 | +0.14 | +1.00 | +0.06 |
| 23 | Samira | +0.82 | +1.00 | +1.00 | +1.00 | +0.12 | +1.00 | +0.13 |
| 24 | Smolder | +0.82 | +1.00 | +1.00 | +1.00 | +0.18 | +1.00 | −0.06 |
| 25 | Kalista | +0.82 | +1.00 | +1.00 | +1.00 | +0.09 | +1.00 | +0.21 |
| 26 | Heimerdinger | +0.82 | +1.00 | +1.00 | +1.00 | +0.15 | +1.00 | −0.01 |
| 27 | Karma | +0.82 | +1.00 | +1.00 | +1.00 | +0.11 | +1.00 | +0.11 |
| 28 | Camille | +0.82 | +1.00 | +1.00 | +1.00 | −0.00 | – | +0.80 |
| 29 | Corki | +0.82 | +1.00 | +1.00 | +1.00 | +0.20 | +1.00 | −0.17 |
| 30 | Nocturne | +0.82 | +1.00 | +1.00 | +1.00 | −0.02 | – | +0.82 |
| 31 | Azir | +0.82 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | +0.26 |
| 32 | Ornn | +0.82 | +1.00 | +1.00 | +1.00 | +0.20 | – | +0.11 |
| 33 | Warwick | +0.82 | +1.00 | +1.00 | +1.00 | +0.12 | – | +0.36 |
| 34 | Shyvana | +0.82 | +1.00 | +1.00 | +1.00 | +0.08 | – | +0.44 |
| 35 | Xayah | +0.82 | +1.00 | +1.00 | +1.00 | +0.14 | +1.00 | −0.09 |
| 36 | Aphelios | +0.82 | +1.00 | +1.00 | +1.00 | +0.24 | +1.00 | −0.42 |
| 37 | Trundle | +0.81 | +1.00 | +1.00 | +1.00 | −0.03 | – | +0.76 |
| 38 | Malphite | +0.81 | +1.00 | +1.00 | +1.00 | +0.13 | – | +0.26 |
| 39 | Tristana | +0.81 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | +0.14 |
| 40 | Sivir | +0.81 | +1.00 | +1.00 | +1.00 | +0.00 | +1.00 | +0.24 |
| 41 | Ambessa | +0.81 | +1.00 | +1.00 | +1.00 | +0.10 | – | +0.31 |
| 42 | Nilah | +0.81 | +1.00 | +1.00 | +1.00 | +0.07 | +1.00 | −0.03 |
| 43 | Jarvan IV | +0.81 | +1.00 | +1.00 | +1.00 | +0.03 | – | +0.49 |
| 44 | Shen | +0.81 | +1.00 | +1.00 | +1.00 | +0.15 | – | +0.08 |
| 45 | Diana | +0.81 | +1.00 | +1.00 | +1.00 | +0.11 | – | +0.18 |
| 46 | Gragas | +0.80 | +0.92 | +1.00 | +1.00 | +0.02 | +1.00 | +0.41 |
| 47 | Jax | +0.80 | +1.00 | +1.00 | +1.00 | +0.06 | – | +0.29 |
| 48 | Twisted Fate | +0.80 | +1.00 | +1.00 | +1.00 | +0.08 | +1.00 | −0.18 |
| 49 | Riven | +0.80 | +1.00 | +1.00 | +1.00 | +0.10 | – | +0.16 |
| 50 | Yasuo | +0.80 | +1.00 | +1.00 | +1.00 | +0.10 | – | +0.16 |
| 51 | Ivern | +0.80 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | −0.04 |
| 52 | Neeko | +0.80 | +1.00 | +1.00 | +1.00 | +0.18 | +0.73 | +0.05 |
| 53 | Fizz | +0.80 | +1.00 | +1.00 | +1.00 | +0.07 | – | +0.24 |
| 54 | Gwen | +0.80 | +1.00 | +1.00 | +1.00 | +0.09 | – | +0.15 |
| 55 | Jhin | +0.80 | +1.00 | +1.00 | +1.00 | +0.08 | +1.00 | −0.22 |
| 56 | Amumu | +0.80 | +1.00 | +1.00 | +1.00 | +0.03 | – | +0.32 |
| 57 | Zaahen | +0.80 | +1.00 | +1.00 | +1.00 | +0.12 | – | +0.02 |
| 58 | Dr. Mundo | +0.80 | +1.00 | +1.00 | +1.00 | +0.01 | – | +0.34 |
| 59 | Sion | +0.80 | +1.00 | +1.00 | +1.00 | −0.05 | – | +0.51 |
| 60 | Quinn | +0.80 | +1.00 | +1.00 | +1.00 | +0.08 | +1.00 | −0.31 |
| 61 | Rek'Sai | +0.80 | +1.00 | +1.00 | +1.00 | +0.01 | – | +0.30 |
| 62 | Naafiri | +0.80 | +1.00 | +1.00 | +1.00 | +0.01 | – | +0.29 |
| 63 | Zed | +0.79 | +1.00 | +1.00 | +1.00 | −0.02 | – | +0.36 |
| 64 | Singed | +0.79 | +1.00 | +1.00 | +1.00 | +0.07 | – | +0.08 |
| 65 | Darius | +0.79 | +1.00 | +1.00 | +1.00 | −0.00 | – | +0.31 |
| 66 | Volibear | +0.79 | +1.00 | +1.00 | +1.00 | +0.06 | – | +0.12 |
| 67 | Bel'Veth | +0.79 | +1.00 | +1.00 | +1.00 | +0.09 | – | −0.02 |
| 68 | Irelia | +0.79 | +1.00 | +1.00 | +1.00 | +0.01 | – | +0.21 |
| 69 | Sejuani | +0.79 | +1.00 | +1.00 | +1.00 | −0.01 | – | +0.25 |
| 70 | Rammus | +0.79 | +1.00 | +1.00 | +1.00 | −0.02 | – | +0.30 |
| 71 | Tryndamere | +0.79 | +1.00 | +1.00 | +1.00 | +0.00 | – | +0.22 |
| 72 | Lee Sin | +0.79 | +1.00 | +1.00 | +1.00 | +0.02 | – | +0.14 |
| 73 | Taric | +0.79 | +1.00 | +1.00 | +1.00 | +0.02 | – | +0.14 |
| 74 | Skarner | +0.79 | +1.00 | +1.00 | +1.00 | +0.01 | – | +0.16 |
| 75 | Zac | +0.79 | +1.00 | +1.00 | +1.00 | −0.02 | – | +0.23 |
| 76 | Pantheon | +0.79 | +1.00 | +1.00 | +1.00 | +0.01 | – | +0.13 |
| 77 | Alistar | +0.78 | +1.00 | +1.00 | +1.00 | +0.05 | – | −0.03 |
| 78 | Mordekaiser | +0.78 | +1.00 | +1.00 | +1.00 | +0.01 | – | +0.09 |
| 79 | Xin Zhao | +0.78 | +1.00 | +1.00 | +1.00 | +0.01 | – | +0.07 |
| 80 | Kai'Sa | +0.78 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | −0.32 |
| 81 | Vi | +0.78 | +1.00 | +1.00 | +1.00 | +0.05 | – | −0.08 |
| 82 | Tahm Kench | +0.78 | +1.00 | +1.00 | +1.00 | −0.04 | – | +0.19 |
| 83 | Olaf | +0.78 | +1.00 | +1.00 | +1.00 | −0.03 | – | +0.13 |
| 84 | Brand | +0.78 | +0.96 | +0.97 | +1.00 | +0.07 | +1.00 | −0.21 |
| 85 | Viego | +0.78 | +1.00 | +1.00 | +1.00 | −0.02 | – | +0.08 |
| 86 | Braum | +0.78 | +1.00 | +1.00 | +1.00 | −0.05 | – | +0.12 |
| 87 | Renekton | +0.78 | +1.00 | +1.00 | +1.00 | +0.02 | – | −0.08 |
| 88 | Cho'Gath | +0.77 | +1.00 | +1.00 | +1.00 | −0.03 | – | −0.03 |
| 89 | Sett | +0.77 | +1.00 | +1.00 | +1.00 | −0.10 | – | +0.18 |
| 90 | Illaoi | +0.77 | +1.00 | +1.00 | +1.00 | −0.03 | – | −0.07 |
| 91 | Aatrox | +0.77 | +1.00 | +1.00 | +1.00 | −0.05 | – | −0.03 |
| 92 | Kled | +0.77 | +1.00 | +1.00 | +1.00 | −0.10 | – | +0.07 |
| 93 | Kayn | +0.77 | +0.95 | +1.00 | +0.97 | −0.06 | – | +0.33 |
| 94 | Morgana | +0.76 | +1.00 | +0.99 | +0.79 | +0.09 | +0.97 | −0.01 |
| 95 | Yone | +0.76 | +1.00 | +1.00 | +1.00 | −0.06 | – | −0.14 |
| 96 | Wukong | +0.75 | +1.00 | +1.00 | +1.00 | −0.10 | – | −0.12 |
| 97 | Rumble | +0.75 | +0.90 | +1.00 | +1.00 | −0.01 | – | +0.00 |
| 98 | Ezreal | +0.69 | +1.00 | +1.00 | +1.00 | +0.07 | −0.17 | +0.00 |
| 99 | Urgot | +0.64 | +1.00 | +1.00 | +1.00 | +0.25 | −1.00 | +0.03 |
| 100 | Rakan | +0.63 | +1.00 | +1.00 | +1.00 | +0.14 | −1.00 | +0.23 |
| 101 | Senna | +0.62 | +1.00 | +1.00 | +0.00 | +0.18 | +0.90 | +0.16 |
| 102 | Annie | +0.62 | +1.00 | +1.00 | +0.00 | +0.09 | +1.00 | +0.13 |
| 103 | Elise | +0.61 | +1.00 | +1.00 | +1.00 | +0.06 | −1.00 | −0.04 |
| 104 | Kindred | +0.60 | +1.00 | +1.00 | +1.00 | +0.06 | −1.00 | −0.12 |
| 105 | Varus | +0.57 | +0.20 | +0.86 | +1.00 | −0.02 | +1.00 | +0.09 |
| 106 | Maokai | +0.51 | +1.00 | +0.00 | +1.00 | +0.03 | – | +0.06 |
| 107 | Thresh | +0.46 | +1.00 | +1.00 | −0.19 | +0.06 | −0.04 | −0.10 |
| 108 | Kennen | +0.40 | +1.00 | +1.00 | −1.00 | +0.06 | +0.78 | +0.26 |
| 109 | Mel | +0.39 | +0.88 | +1.00 | −1.00 | +0.13 | +1.00 | −0.02 |
| 110 | Caitlyn | +0.37 | −0.01 | +1.00 | +1.00 | +0.21 | −1.00 | −0.15 |
| 111 | Twitch | +0.37 | +1.00 | +0.00 | +0.00 | +0.12 | +1.00 | −0.00 |
| 112 | Lillia | +0.36 | +0.92 | +0.00 | +0.00 | +0.05 | +1.00 | +0.46 |
| 113 | Draven | +0.33 | +1.00 | −1.00 | +1.00 | +0.15 | +1.00 | +0.08 |
| 114 | Lux | +0.32 | −1.00 | +0.98 | +1.00 | +0.16 | +1.00 | +0.03 |
| 115 | Sylas | +0.30 | +1.00 | −1.00 | +1.00 | +0.35 | – | +0.34 |
| 116 | Miss Fortune | +0.30 | +1.00 | −1.00 | +1.00 | +0.23 | +0.50 | +0.22 |
| 117 | Jinx | +0.23 | −1.00 | +0.80 | +0.94 | +0.10 | +0.80 | −0.13 |
| 118 | Anivia | +0.19 | −0.01 | +0.19 | +0.63 | −0.03 | +0.21 | +0.14 |
| 119 | Yunara | +0.17 | −0.04 | +1.00 | −1.00 | +0.26 | +1.00 | −0.12 |
| 120 | Leona | +0.16 | +0.81 | −1.00 | +1.00 | −0.04 | – | +0.01 |
| 121 | Viktor | +0.12 | −1.00 | +1.00 | +1.00 | +0.10 | −1.00 | +0.11 |
| 122 | Akshan | +0.12 | +1.00 | −1.00 | +1.00 | +0.13 | −1.00 | +0.02 |
| 123 | Ziggs | +0.11 | +1.00 | −1.00 | +1.00 | +0.09 | −1.00 | −0.02 |
| 124 | Malzahar | +0.11 | −1.00 | +1.00 | +1.00 | +0.07 | −1.00 | −0.09 |
| 125 | Cassiopeia | +0.10 | +0.92 | −1.00 | +1.00 | +0.17 | −1.00 | −0.03 |
| 126 | Locke | +0.00 | +1.00 | −1.00 | +0.00 | −0.10 | – | +0.32 |
| 127 | Hwei | −0.07 | −1.00 | +0.92 | +0.00 | +0.06 | −0.63 | +0.07 |
| 128 | Rell | −0.08 | −1.00 | +1.00 | −1.00 | +0.09 | +1.00 | +0.16 |
| 129 | Zeri | −0.18 | −1.00 | −1.00 | +1.00 | +0.08 | +1.00 | +0.12 |
| 130 | Katarina | −0.22 | −1.00 | +1.00 | −1.00 | +0.02 | – | −0.01 |
| 131 | Akali | −0.26 | −0.53 | −0.92 | +0.56 | +0.01 | – | +0.26 |
| 132 | Sona | −0.29 | −1.00 | +1.00 | −1.00 | +0.08 | −1.00 | +0.05 |
| 133 | Qiyana | −0.31 | −1.00 | +0.65 | −1.00 | −0.02 | – | +0.22 |
| 134 | Pyke | −0.33 | −1.00 | +1.00 | −1.00 | −0.18 | −1.00 | −0.02 |
| 135 | Janna | −0.35 | −1.00 | −0.92 | +1.00 | +0.19 | −1.00 | +0.13 |
| 136 | Lucian | −0.38 | −1.00 | −1.00 | +0.00 | +0.05 | +1.00 | +0.17 |
| 137 | Milio | −0.40 | −1.00 | −1.00 | +0.91 | +0.13 | −1.00 | −0.05 |
| 138 | Syndra | −0.42 | +0.00 | −1.00 | −1.00 | +0.11 | +0.00 | +0.24 |
| 139 | Vex | −0.62 | −1.00 | −1.00 | −0.19 | +0.07 | −1.00 | +0.18 |
| 140 | Aurelion Sol | −0.63 | −1.00 | −1.00 | −1.00 | +0.51 | −0.07 | +0.10 |
| 141 | Karthus | −0.68 | −1.00 | −1.00 | −1.00 | +0.14 | +0.00 | +0.03 |
| 142 | Hecarim | −0.74 | −1.00 | −1.00 | −1.00 | +0.12 | – | +0.38 |
| 143 | Kassadin | −0.74 | −1.00 | −1.00 | −1.00 | −0.01 | – | +0.72 |
| 144 | Nunu & Willump | −0.75 | −1.00 | −1.00 | −1.00 | +0.12 | – | +0.15 |
| 145 | Kha'Zix | −0.75 | −1.00 | −1.00 | −1.00 | +0.03 | – | +0.39 |
| 146 | Vel'Koz | −0.76 | −1.00 | −1.00 | −1.00 | +0.26 | −1.00 | −0.03 |
| 147 | Galio | −0.76 | −1.00 | −1.00 | −1.00 | +0.03 | – | +0.14 |
| 148 | Nautilus | −0.77 | −1.00 | −1.00 | −1.00 | +0.11 | −1.00 | +0.21 |
| 149 | Lissandra | −0.78 | −1.00 | −1.00 | −1.00 | +0.08 | −1.00 | +0.25 |
| 150 | Briar | −0.78 | −1.00 | −1.00 | −0.86 | −0.23 | – | +0.08 |
| 151 | Ahri | −0.79 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | +0.19 |
| 152 | Zoe | −0.79 | −1.00 | −1.00 | −1.00 | +0.10 | −1.00 | −0.02 |
| 153 | Taliyah | −0.79 | −1.00 | −1.00 | −1.00 | +0.09 | −1.00 | −0.02 |
| 154 | Ekko | −0.79 | −1.00 | −1.00 | −1.00 | −0.02 | – | −0.10 |
| 155 | Xerath | −0.79 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | +0.00 |
| 156 | Ryze | −0.79 | −1.00 | −1.00 | −1.00 | +0.10 | −1.00 | −0.12 |
| 157 | Nami | −0.79 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.03 |
| 158 | Evelynn | −0.79 | −1.00 | −1.00 | −1.00 | −0.07 | – | −0.06 |
| 159 | Seraphine | −0.80 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.04 |
| 160 | Soraka | −0.80 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.10 |
| 161 | Fiddlesticks | −0.80 | −1.00 | −1.00 | −1.00 | −0.05 | −1.00 | +0.20 |
| 162 | Veigar | −0.80 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.03 |
| 163 | Talon | −0.80 | −1.00 | −1.00 | −1.00 | −0.07 | – | −0.16 |
| 164 | Zyra | −0.80 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.06 |
| 165 | Yuumi | −0.80 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | +0.07 |
| 166 | Vladimir | −0.80 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −0.09 |
| 167 | Blitzcrank | −0.80 | −1.00 | −1.00 | −1.00 | +0.00 | −1.00 | −0.07 |
| 168 | Bard | −0.80 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −0.13 |
| 169 | LeBlanc | −0.81 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | −0.19 |
| 170 | Renata Glasc | −0.81 | −1.00 | −1.00 | −1.00 | +0.08 | −1.00 | −0.47 |
| 171 | Nidalee | −0.82 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −0.38 |
| 172 | Graves | −0.82 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | −0.66 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Shaco's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Shaco's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Shaco` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Sivir (net +1.09)

- **0.63** spell shield: Spell Shield's spell shield blocks Shaco's Jack in the Box. Spell shield for 1.5 s, long enough to use ahead of Jack in the Box. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Shaco W Jack in the Box)
- **0.31** range: Sivir's basic attacks reach 375 units farther than Shaco's (500 vs 125 attack range). Shaco closes the gap with Deceive, Hallucinate. (Sivir basic attacks → Shaco basic attacks)
- **0.30** spell shield: Spell Shield's spell shield blocks Shaco's Two-Shiv Poison. Spell shield for 1.5 s, long enough to use ahead of Two-Shiv Poison. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Shaco E Two-Shiv Poison)

#### 2. Fiora (net +0.77)

- **0.77** parry: Riposte parries Shaco's Jack in the Box and stuns back. Parry for 0.75 s; Jack in the Box takes 0.25 s to land, enough to react. Negating Jack in the Box's immobilizing effect turns Riposte's slow into a stun (2 s). (Fiora W Riposte → Shaco W Jack in the Box)
- **0.39** parry: Riposte parries Shaco's Deceive. Parry for 0.75 s; Deceive lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. (Fiora W Riposte → Shaco Q Deceive)
- **0.32** parry: Riposte parries Shaco's Two-Shiv Poison. Parry for 0.75 s; Two-Shiv Poison takes 0.67 s to land, enough to react. (Fiora W Riposte → Shaco E Two-Shiv Poison)
- Watch out: Hallucinate makes Shaco untargetable, dodging Fiora's Riposte.

#### 3. Vladimir (net +0.70)

- **0.67** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Shaco's Jack in the Box. Untargetable for 2 s, long enough to use ahead of Jack in the Box. (Vladimir W Sanguine Pool → Shaco W Jack in the Box)
- **0.65** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Shaco's Deceive. Untargetable for 2 s, long enough to use ahead of Deceive. (Vladimir W Sanguine Pool → Shaco Q Deceive)
- **0.32** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Shaco's Two-Shiv Poison. Untargetable for 2 s, long enough to use ahead of Two-Shiv Poison. (Vladimir W Sanguine Pool → Shaco E Two-Shiv Poison)
- Watch out: Hallucinate makes Shaco untargetable, dodging Vladimir's Hemoplague.

#### 4. Kayle (net +0.63)

- **0.39** invulnerable: Divine Judgment makes Kayle invulnerable to Shaco's Deceive. Invulnerable for 2.5 s, long enough to use ahead of Deceive. (Kayle R Divine Judgment → Shaco Q Deceive)
- **0.24** range: Kayle's basic attacks reach 500 units farther than Shaco's (625 vs 125 attack range). Shaco closes the gap with Deceive, Hallucinate. (Kayle basic attacks → Shaco basic attacks)
- **0.18** invulnerable: Divine Judgment makes Kayle invulnerable to Shaco's Jack in the Box (its crowd control still applies). Invulnerable for 2.5 s, long enough to use ahead of Jack in the Box. (Kayle R Divine Judgment → Shaco W Jack in the Box)
- Watch out: Hallucinate makes Shaco untargetable, dodging Kayle's Starfire Spellblade.

#### 5. Master Yi (net +0.58)

- **0.63** untargetable: Alpha Strike makes Master Yi untargetable, dodging Shaco's Jack in the Box. Untargetable for ?; Jack in the Box takes 0.25 s to land, enough to react. (Master Yi Q Alpha Strike → Shaco W Jack in the Box)
- **0.37** untargetable: Alpha Strike makes Master Yi untargetable, dodging Shaco's Deceive. Untargetable for ?; Deceive lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. (Master Yi Q Alpha Strike → Shaco Q Deceive)
- **0.30** untargetable: Alpha Strike makes Master Yi untargetable, dodging Shaco's Two-Shiv Poison. Untargetable for ?; Two-Shiv Poison takes 0.67 s to land, enough to react. (Master Yi Q Alpha Strike → Shaco E Two-Shiv Poison)
- Watch out: Hallucinate makes Shaco untargetable, dodging Master Yi's Alpha Strike.

#### 6. Teemo (net +0.55)

- **0.53** blind: Blinding Dart's blind makes Shaco's Deceive, an empowered attack, miss. Blind for 3 s. (Teemo Q Blinding Dart → Shaco Q Deceive)
- **0.43** blind: Blinding Dart's blind makes Shaco's basic attacks miss for 3 s. Blind for 3 s on a 7 s cooldown. (Teemo Q Blinding Dart → Shaco basic attacks)
- **0.22** range: Teemo's basic attacks reach 375 units farther than Shaco's (500 vs 125 attack range). Shaco closes the gap with Deceive, Hallucinate. (Teemo basic attacks → Shaco basic attacks)
- Watch out: Hallucinate makes Shaco untargetable, dodging Teemo's Noxious Trap.

#### 7. Rengar (net +0.50)

- **0.56** cleanse: Battle Roar cleanses Shaco's Jack in the Box (fear, slow, root) after it lands. 10 s cooldown; usable while crowd controlled. (Rengar W Battle Roar → Shaco W Jack in the Box)
- **0.20** reveal: Bola Strike reveals Shaco through Deceive's stealth. (Rengar E Bola Strike → Shaco Q Deceive)
- **0.20** reveal: Thrill of the Hunt reveals Shaco through Deceive's stealth. (Rengar R Thrill of the Hunt → Shaco Q Deceive)
- Watch out: Hallucinate makes Shaco untargetable, dodging Rengar's Bola Strike.

#### 8. Kai'Sa (net +0.46)

- **0.26** range: Kai'Sa's basic attacks reach 400 units farther than Shaco's (525 vs 125 attack range). Shaco closes the gap with Deceive, Hallucinate. (Kai'Sa basic attacks → Shaco basic attacks)
- **0.20** reveal: Void Seeker reveals Shaco through Deceive's stealth. (Kai'Sa W Void Seeker → Shaco Q Deceive)

#### 9. Xayah (net +0.42)

- **0.37** untargetable: Featherstorm makes Xayah untargetable, dodging Shaco's Deceive. Untargetable for 1.5 s, long enough to use ahead of Deceive. (Xayah R Featherstorm → Shaco Q Deceive)
- **0.34** untargetable: Featherstorm makes Xayah untargetable, dodging Shaco's Jack in the Box. Untargetable for 1.5 s, long enough to use ahead of Jack in the Box. (Xayah R Featherstorm → Shaco W Jack in the Box)
- **0.26** range: Xayah's basic attacks reach 400 units farther than Shaco's (525 vs 125 attack range). Shaco closes the gap with Deceive, Hallucinate. (Xayah basic attacks → Shaco basic attacks)
- Watch out: Hallucinate makes Shaco untargetable, dodging Xayah's Featherstorm.

#### 10. Udyr (net +0.41)

- **0.70** cc immunity: Blazing Stampede makes Udyr immune to Shaco's Jack in the Box (fear, slow, root). Immune for 1.5 s, long enough to use ahead of Jack in the Box. (Udyr E Blazing Stampede → Shaco W Jack in the Box)
- **0.11** cc immunity: Blazing Stampede makes Udyr immune to Shaco's Two-Shiv Poison (slow). Immune for 1.5 s, long enough to use ahead of Two-Shiv Poison. (Udyr E Blazing Stampede → Shaco E Two-Shiv Poison)
- Watch out: Hallucinate makes Shaco untargetable, dodging Udyr's Blazing Stampede.

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Sivir | +1.09 | 1.09 | 0.00 |  |
| 2 | Fiora | +0.77 | 1.06 | 0.29 |  |
| 3 | Vladimir | +0.70 | 1.20 | 0.50 |  |
| 4 | Kayle | +0.63 | 0.75 | 0.12 |  |
| 5 | Master Yi | +0.58 | 1.02 | 0.44 |  |
| 6 | Teemo | +0.55 | 0.97 | 0.42 | blind (Blinding Dart), blind (Blinding Dart) |
| 7 | Rengar | +0.50 | 1.00 | 0.50 |  |
| 8 | Kai'Sa | +0.46 | 0.46 | 0.00 |  |
| 9 | Xayah | +0.42 | 0.85 | 0.43 |  |
| 10 | Udyr | +0.41 | 0.76 | 0.35 |  |
| 11 | Gwen | +0.34 | 0.89 | 0.55 |  |
| 12 | Yuumi | +0.32 | 1.26 | 0.94 |  |
| 13 | Morgana | +0.32 | 1.04 | 0.72 |  |
| 14 | Fizz | +0.31 | 1.25 | 0.94 |  |
| 15 | Milio | +0.30 | 0.63 | 0.33 |  |
| 16 | Twitch | +0.29 | 0.29 | 0.00 |  |
| 17 | Aurora | +0.27 | 0.69 | 0.42 |  |
| 18 | Yunara | +0.24 | 0.24 | 0.00 |  |
| 19 | Olaf | +0.19 | 0.39 | 0.20 |  |
| 20 | Jax | +0.18 | 0.98 | 0.80 | attack dodge (Counter Strike) |
| 21 | Nidalee | +0.18 | 0.40 | 0.22 |  |
| 22 | Samira | +0.12 | 0.48 | 0.36 |  |
| 23 | Nilah | +0.11 | 0.79 | 0.68 | attack dodge (Jubilant Veil) |
| 24 | Lulu | +0.11 | 0.74 | 0.63 |  |
| 25 | Karma | +0.11 | 0.55 | 0.44 |  |
| 26 | Kindred | +0.10 | 0.31 | 0.21 |  |
| 27 | Nasus | +0.04 | 0.33 | 0.29 |  |
| 28 | LeBlanc | +0.03 | 0.35 | 0.32 |  |
| 29 | Bard | +0.01 | 0.86 | 0.85 |  |
| 30 | Tryndamere | 0.00 | 0.00 | 0.00 |  |
| 31 | Zilean | -0.01 | 0.22 | 0.23 |  |
| 32 | Shen | -0.02 | 0.97 | 0.99 | attack block (Spirit's Refuge) |
| 33 | Zed | -0.04 | 0.50 | 0.54 |  |
| 34 | Singed | -0.04 | 0.39 | 0.43 |  |
| 35 | Gangplank | -0.05 | 0.60 | 0.65 |  |
| 36 | Twisted Fate | -0.05 | 0.49 | 0.54 |  |
| 37 | Garen | -0.06 | 0.58 | 0.64 |  |
| 38 | Maokai | -0.08 | 1.04 | 1.12 |  |
| 39 | Corki | -0.08 | 0.22 | 0.30 |  |
| 40 | Kog'Maw | -0.08 | 0.18 | 0.26 |  |
| 41 | Elise | -0.10 | 0.42 | 0.52 |  |
| 42 | Nocturne | -0.12 | 0.88 | 1.00 |  |
| 43 | Dr. Mundo | -0.12 | 0.00 | 0.12 |  |
| 44 | Lissandra | -0.13 | 0.77 | 0.90 |  |
| 45 | Kalista | -0.13 | 0.51 | 0.64 |  |
| 46 | Zoe | -0.13 | 0.22 | 0.35 |  |
| 47 | Yasuo | -0.14 | 0.51 | 0.65 |  |
| 48 | Sylas | -0.15 | 0.20 | 0.35 |  |
| 49 | Soraka | -0.18 | 0.18 | 0.36 |  |
| 50 | Mel | -0.19 | 0.45 | 0.64 |  |
| 51 | Sion | -0.20 | 0.42 | 0.62 |  |
| 52 | Vayne | -0.20 | 0.29 | 0.49 |  |
| 53 | Taric | -0.21 | 0.00 | 0.21 |  |
| 54 | Kled | -0.22 | 0.94 | 1.16 |  |
| 55 | Zeri | -0.22 | 0.29 | 0.51 |  |
| 56 | Quinn | -0.22 | 0.26 | 0.48 |  |
| 57 | Aatrox | -0.22 | 0.20 | 0.42 |  |
| 58 | Jayce | -0.24 | 0.20 | 0.44 |  |
| 59 | Hwei | -0.28 | 0.55 | 0.83 |  |
| 60 | Lee Sin | -0.28 | 0.40 | 0.68 |  |
| 61 | Heimerdinger | -0.28 | 0.23 | 0.51 |  |
| 62 | Yorick | -0.28 | 0.00 | 0.28 |  |
| 63 | Alistar | -0.29 | 0.31 | 0.60 |  |
| 64 | Malzahar | -0.31 | 0.72 | 1.03 |  |
| 65 | Mordekaiser | -0.32 | 0.39 | 0.71 |  |
| 66 | Vex | -0.32 | 0.38 | 0.70 |  |
| 67 | Jinx | -0.32 | 0.19 | 0.51 |  |
| 68 | Pantheon | -0.33 | 0.81 | 1.14 |  |
| 69 | Camille | -0.34 | 0.52 | 0.86 |  |
| 70 | Braum | -0.35 | 0.45 | 0.80 | projectile block (Unbreakable) |
| 71 | Kha'Zix | -0.35 | 0.00 | 0.35 |  |
| 72 | Caitlyn | -0.36 | 0.64 | 1.00 |  |
| 73 | Kayn | -0.37 | 0.55 | 0.92 |  |
| 74 | Akshan | -0.37 | 0.42 | 0.79 |  |
| 75 | Lux | -0.37 | 0.19 | 0.56 |  |
| 76 | Skarner | -0.41 | 0.46 | 0.87 |  |
| 77 | Rek'Sai | -0.42 | 0.65 | 1.07 |  |
| 78 | Illaoi | -0.43 | 0.20 | 0.63 |  |
| 79 | Cassiopeia | -0.44 | 0.53 | 0.97 |  |
| 80 | Ashe | -0.44 | 0.24 | 0.68 |  |
| 81 | Ezreal | -0.44 | 0.22 | 0.66 |  |
| 82 | Gnar | -0.44 | 0.22 | 0.66 |  |
| 83 | Graves | -0.44 | 0.16 | 0.60 |  |
| 84 | Smolder | -0.45 | 0.22 | 0.67 |  |
| 85 | Anivia | -0.45 | 0.16 | 0.61 |  |
| 86 | Ivern | -0.45 | 0.13 | 0.58 |  |
| 87 | Kennen | -0.49 | 0.19 | 0.68 |  |
| 88 | Veigar | -0.49 | 0.16 | 0.65 |  |
| 89 | Thresh | -0.50 | 0.33 | 0.83 |  |
| 90 | Talon | -0.50 | 0.00 | 0.50 |  |
| 91 | Draven | -0.51 | 0.24 | 0.75 |  |
| 92 | Miss Fortune | -0.51 | 0.22 | 0.73 |  |
| 93 | Renata Glasc | -0.52 | 0.46 | 0.98 |  |
| 94 | Blitzcrank | -0.53 | 0.00 | 0.53 |  |
| 95 | Riven | -0.53 | 0.00 | 0.53 |  |
| 96 | Ziggs | -0.54 | 0.18 | 0.72 |  |
| 97 | Shyvana | -0.54 | 0.00 | 0.54 |  |
| 98 | Kassadin | -0.55 | 0.00 | 0.55 |  |
| 99 | Rumble | -0.55 | 0.00 | 0.55 |  |
| 100 | Fiddlesticks | -0.56 | 0.53 | 1.09 |  |
| 101 | Xin Zhao | -0.56 | 0.48 | 1.04 |  |
| 102 | Viktor | -0.56 | 0.22 | 0.78 |  |
| 103 | Akali | -0.57 | 0.20 | 0.77 |  |
| 104 | Bel'Veth | -0.57 | 0.00 | 0.57 |  |
| 105 | Senna | -0.58 | 0.22 | 0.80 |  |
| 106 | Sona | -0.59 | 0.27 | 0.86 |  |
| 107 | Sett | -0.60 | 0.20 | 0.80 |  |
| 108 | Varus | -0.60 | 0.18 | 0.78 |  |
| 109 | Vel'Koz | -0.60 | 0.18 | 0.78 |  |
| 110 | Zyra | -0.61 | 0.36 | 0.97 |  |
| 111 | Annie | -0.61 | 0.15 | 0.76 |  |
| 112 | Brand | -0.61 | 0.15 | 0.76 |  |
| 113 | Syndra | -0.61 | 0.15 | 0.76 |  |
| 114 | Tristana | -0.62 | 0.24 | 0.86 |  |
| 115 | Aurelion Sol | -0.62 | 0.15 | 0.77 |  |
| 116 | Katarina | -0.62 | 0.00 | 0.62 |  |
| 117 | Wukong | -0.62 | 0.00 | 0.62 |  |
| 118 | Aphelios | -0.64 | 0.36 | 1.00 |  |
| 119 | Xerath | -0.64 | 0.18 | 0.82 |  |
| 120 | Ryze | -0.64 | 0.16 | 0.80 |  |
| 121 | Swain | -0.64 | 0.14 | 0.78 |  |
| 122 | Renekton | -0.65 | 0.00 | 0.65 |  |
| 123 | Urgot | -0.66 | 0.30 | 0.96 |  |
| 124 | Evelynn | -0.67 | 0.53 | 1.20 |  |
| 125 | Lucian | -0.69 | 0.24 | 0.93 |  |
| 126 | Karthus | -0.70 | 0.13 | 0.83 |  |
| 127 | Cho'Gath | -0.71 | 0.00 | 0.71 |  |
| 128 | Azir | -0.72 | 0.18 | 0.90 |  |
| 129 | Ahri | -0.72 | 0.15 | 0.87 |  |
| 130 | Zaahen | -0.73 | 0.39 | 1.12 |  |
| 131 | Orianna | -0.73 | 0.18 | 0.91 |  |
| 132 | Lillia | -0.73 | 0.07 | 0.80 |  |
| 133 | Irelia | -0.73 | 0.03 | 0.76 |  |
| 134 | Locke | -0.74 | 0.00 | 0.74 |  |
| 135 | Darius | -0.76 | 0.00 | 0.76 |  |
| 136 | Trundle | -0.77 | 0.00 | 0.77 |  |
| 137 | Seraphine | -0.78 | 0.19 | 0.97 |  |
| 138 | Ambessa | -0.80 | 0.20 | 1.00 |  |
| 139 | Neeko | -0.82 | 0.15 | 0.97 |  |
| 140 | Nunu & Willump | -0.86 | 0.24 | 1.10 |  |
| 141 | Nami | -0.86 | 0.15 | 1.01 |  |
| 142 | Diana | -0.86 | 0.00 | 0.86 |  |
| 143 | Warwick | -0.87 | 0.48 | 1.35 |  |
| 144 | Janna | -0.87 | 0.24 | 1.11 |  |
| 145 | Ekko | -0.87 | 0.00 | 0.87 |  |
| 146 | Jhin | -0.89 | 0.18 | 1.07 |  |
| 147 | Malphite | -0.93 | 0.21 | 1.14 |  |
| 148 | Leona | -0.95 | 0.00 | 0.95 |  |
| 149 | Rakan | -0.96 | 0.08 | 1.04 |  |
| 150 | Nautilus | -0.99 | 0.00 | 0.99 |  |
| 151 | Rammus | -1.02 | 0.32 | 1.34 |  |
| 152 | Briar | -1.04 | 0.20 | 1.24 |  |
| 153 | Amumu | -1.05 | 0.00 | 1.05 |  |
| 154 | Qiyana | -1.06 | 0.00 | 1.06 |  |
| 155 | Volibear | -1.10 | 0.00 | 1.10 |  |
| 156 | Hecarim | -1.13 | 0.00 | 1.13 |  |
| 157 | Sejuani | -1.13 | 0.00 | 1.13 |  |
| 158 | Naafiri | -1.15 | 0.20 | 1.35 |  |
| 159 | Gragas | -1.15 | 0.00 | 1.15 |  |
| 160 | Rell | -1.17 | 0.00 | 1.17 |  |
| 161 | Jarvan IV | -1.18 | 0.00 | 1.18 |  |
| 162 | Poppy | -1.19 | 0.00 | 1.19 |  |
| 163 | Pyke | -1.19 | 0.00 | 1.19 |  |
| 164 | Yone | -1.22 | 0.00 | 1.22 |  |
| 165 | Ornn | -1.28 | 0.00 | 1.28 |  |
| 166 | Vi | -1.29 | 0.20 | 1.49 |  |
| 167 | Zac | -1.30 | 0.20 | 1.50 |  |
| 168 | K'Sante | -1.33 | 0.00 | 1.33 |  |
| 169 | Viego | -1.35 | 0.06 | 1.41 |  |
| 170 | Galio | -1.46 | 0.00 | 1.46 |  |
| 171 | Taliyah | -1.51 | 0.18 | 1.69 |  |
| 172 | Tahm Kench | -1.57 | 0.00 | 1.57 |  |

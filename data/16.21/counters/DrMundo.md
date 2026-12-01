# Counters to Dr. Mundo (patch 26.21)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Dr. Mundo: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Dr. Mundo wins every time) to +1 (the champion does). Run `npm run duel -- <champion> DrMundo --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Fiora | +0.85 | +1.00 | +1.00 | +1.00 | +0.34 | – | +0.20 |
| 2 | K'Sante | +0.83 | +1.00 | +1.00 | +1.00 | +0.21 | +1.00 | −0.03 |
| 3 | Warwick | +0.81 | +1.00 | +1.00 | +1.00 | +0.21 | – | −0.01 |
| 4 | Udyr | +0.81 | +1.00 | +1.00 | +1.00 | +0.06 | – | +0.32 |
| 5 | Vayne | +0.79 | +1.00 | +1.00 | +1.00 | +0.08 | +1.00 | −0.48 |
| 6 | Yorick | +0.78 | +1.00 | +1.00 | +1.00 | −0.01 | – | +0.15 |
| 7 | Nasus | +0.78 | +1.00 | +1.00 | +1.00 | −0.03 | – | +0.20 |
| 8 | Zac | +0.77 | +1.00 | +1.00 | +1.00 | −0.07 | – | +0.09 |
| 9 | Aatrox | +0.77 | +1.00 | +1.00 | +1.00 | +0.10 | – | −0.52 |
| 10 | Olaf | +0.76 | +1.00 | +1.00 | +1.00 | +0.01 | – | −0.37 |
| 11 | Darius | +0.76 | +1.00 | +1.00 | +1.00 | +0.03 | – | −0.49 |
| 12 | Shyvana | +0.75 | +1.00 | +1.00 | +1.00 | +0.02 | – | −0.50 |
| 13 | Gnar | +0.63 | +0.73 | +0.74 | +0.81 | +0.07 | +0.99 | −0.21 |
| 14 | Ashe | +0.40 | +1.00 | +1.00 | −0.99 | +0.07 | +1.00 | −0.29 |
| 15 | Zaahen | +0.19 | −0.93 | +0.98 | +0.77 | +0.07 | – | −0.08 |
| 16 | Taric | +0.05 | +0.05 | +0.08 | +0.06 | +0.12 | – | −0.30 |
| 17 | Lillia | −0.06 | −0.11 | −0.16 | −0.16 | +0.16 | +0.07 | +0.17 |
| 18 | Zeri | −0.07 | −0.81 | +0.99 | −0.70 | +0.00 | +0.33 | −0.19 |
| 19 | Tahm Kench | −0.19 | −0.24 | −0.22 | −0.24 | −0.01 | – | −0.22 |
| 20 | Anivia | −0.21 | −0.34 | −0.29 | −0.10 | −0.05 | −0.24 | −0.06 |
| 21 | Master Yi | −0.24 | −0.02 | −1.00 | +0.02 | +0.09 | – | +0.38 |
| 22 | Ivern | −0.25 | −0.39 | −0.39 | −0.13 | +0.08 | −0.08 | −0.58 |
| 23 | Xin Zhao | −0.31 | −0.12 | −0.09 | −1.00 | −0.04 | – | −0.43 |
| 24 | Gwen | −0.32 | −1.00 | −1.00 | +1.00 | +0.13 | – | −0.08 |
| 25 | Sivir | −0.50 | −0.46 | −0.44 | −0.97 | +0.08 | −0.94 | +0.07 |
| 26 | Maokai | −0.59 | −1.00 | −0.34 | −1.00 | +0.14 | – | −0.34 |
| 27 | Kled | −0.62 | −0.89 | −0.84 | −0.78 | +0.23 | – | −0.10 |
| 28 | Kalista | −0.66 | −0.99 | −0.92 | −0.98 | +0.12 | +0.03 | −0.23 |
| 29 | Quinn | −0.71 | −0.83 | −0.84 | −0.92 | +0.05 | −0.86 | −0.73 |
| 30 | Singed | −0.73 | −0.97 | −0.88 | −0.97 | −0.03 | – | +0.01 |
| 31 | Jayce | −0.73 | −1.00 | −1.00 | −1.00 | +0.19 | – | +0.22 |
| 32 | Malphite | −0.74 | −1.00 | −1.00 | −1.00 | +0.20 | – | +0.17 |
| 33 | Ambessa | −0.74 | −1.00 | −1.00 | −1.00 | +0.14 | – | +0.28 |
| 34 | Kassadin | −0.74 | −1.00 | −1.00 | −1.00 | +0.13 | – | +0.26 |
| 35 | Yasuo | −0.74 | −1.00 | −1.00 | −1.00 | +0.15 | – | +0.17 |
| 36 | Nocturne | −0.75 | −1.00 | −1.00 | −1.00 | +0.05 | – | +0.36 |
| 37 | Wukong | −0.75 | −1.00 | −1.00 | −1.00 | +0.15 | – | +0.05 |
| 38 | Diana | −0.75 | −1.00 | −1.00 | −1.00 | +0.18 | – | −0.08 |
| 39 | Bel'Veth | −0.76 | −1.00 | −0.92 | −1.00 | +0.21 | – | −0.65 |
| 40 | Poppy | −0.76 | −1.00 | −1.00 | −1.00 | +0.14 | – | −0.07 |
| 41 | Camille | −0.76 | −1.00 | −1.00 | −1.00 | +0.10 | – | +0.01 |
| 42 | Riven | −0.76 | −1.00 | −1.00 | −1.00 | +0.18 | – | −0.23 |
| 43 | Rengar | −0.76 | −1.00 | −1.00 | −1.00 | +0.07 | – | +0.08 |
| 44 | Mel | −0.77 | −1.00 | −1.00 | −1.00 | +0.21 | −1.00 | +0.06 |
| 45 | Sion | −0.77 | −1.00 | −1.00 | −1.00 | +0.04 | – | +0.10 |
| 46 | Jarvan IV | −0.77 | −1.00 | −1.00 | −1.00 | −0.00 | – | +0.20 |
| 47 | Galio | −0.77 | −1.00 | −1.00 | −1.00 | +0.11 | – | −0.13 |
| 48 | Lissandra | −0.77 | −1.00 | −1.00 | −1.00 | +0.17 | −1.00 | +0.16 |
| 49 | Zed | −0.77 | −1.00 | −1.00 | −1.00 | −0.01 | – | +0.23 |
| 50 | Evelynn | −0.77 | −1.00 | −1.00 | −1.00 | +0.05 | – | +0.03 |
| 51 | Kayle | −0.77 | −1.00 | −1.00 | −1.00 | +0.19 | −0.98 | +0.02 |
| 52 | Kayn | −0.77 | −1.00 | −1.00 | −1.00 | +0.08 | – | −0.09 |
| 53 | Braum | −0.77 | −1.00 | −1.00 | −1.00 | +0.06 | – | −0.04 |
| 54 | Gangplank | −0.77 | −1.00 | −1.00 | −1.00 | +0.06 | – | −0.03 |
| 55 | Lucian | −0.77 | −0.94 | −0.94 | −1.00 | +0.08 | −0.99 | −0.30 |
| 56 | Sejuani | −0.77 | −1.00 | −1.00 | −1.00 | +0.01 | – | +0.11 |
| 57 | Hecarim | −0.77 | −1.00 | −1.00 | −1.00 | +0.07 | – | −0.07 |
| 58 | Trundle | −0.77 | −1.00 | −1.00 | −1.00 | +0.03 | – | +0.04 |
| 59 | Sylas | −0.77 | −1.00 | −1.00 | −1.00 | +0.10 | – | −0.19 |
| 60 | Ornn | −0.77 | −1.00 | −1.00 | −1.00 | +0.10 | – | −0.22 |
| 61 | Sett | −0.77 | −1.00 | −1.00 | −1.00 | +0.03 | – | −0.01 |
| 62 | Ahri | −0.77 | −1.00 | −1.00 | −1.00 | +0.15 | −1.00 | +0.07 |
| 63 | Mordekaiser | −0.78 | −1.00 | −1.00 | −1.00 | +0.04 | – | −0.09 |
| 64 | Leona | −0.78 | −1.00 | −1.00 | −1.00 | +0.00 | – | +0.02 |
| 65 | Amumu | −0.78 | −1.00 | −1.00 | −1.00 | +0.02 | – | −0.06 |
| 66 | Shen | −0.78 | −1.00 | −1.00 | −1.00 | +0.07 | – | −0.20 |
| 67 | Viego | −0.78 | −1.00 | −1.00 | −1.00 | +0.14 | – | −0.43 |
| 68 | Kha'Zix | −0.78 | −1.00 | −1.00 | −1.00 | −0.07 | – | +0.20 |
| 69 | Gragas | −0.78 | −1.00 | −1.00 | −1.00 | +0.09 | −1.00 | +0.16 |
| 70 | Tryndamere | −0.78 | −1.00 | −1.00 | −1.00 | −0.10 | – | +0.29 |
| 71 | Naafiri | −0.78 | −1.00 | −1.00 | −1.00 | +0.11 | – | −0.37 |
| 72 | Akali | −0.78 | −1.00 | −1.00 | −1.00 | +0.10 | – | −0.33 |
| 73 | Rumble | −0.78 | −1.00 | −1.00 | −1.00 | +0.04 | – | −0.20 |
| 74 | Rek'Sai | −0.78 | −1.00 | −1.00 | −1.00 | +0.04 | – | −0.18 |
| 75 | Skarner | −0.78 | −1.00 | −1.00 | −1.00 | −0.02 | – | +0.00 |
| 76 | Karma | −0.78 | −0.94 | −0.99 | −1.00 | +0.07 | −1.00 | −0.18 |
| 77 | Renekton | −0.78 | −1.00 | −1.00 | −1.00 | +0.07 | – | −0.29 |
| 78 | Pantheon | −0.78 | −1.00 | −1.00 | −1.00 | +0.04 | – | −0.20 |
| 79 | Volibear | −0.78 | −1.00 | −0.94 | −1.00 | −0.02 | – | −0.33 |
| 80 | Irelia | −0.78 | −1.00 | −1.00 | −1.00 | +0.08 | – | −0.35 |
| 81 | Rammus | −0.78 | −1.00 | −1.00 | −1.00 | −0.09 | – | +0.15 |
| 82 | Lulu | −0.79 | −1.00 | −1.00 | −1.00 | +0.10 | −1.00 | +0.01 |
| 83 | Milio | −0.79 | −1.00 | −1.00 | −1.00 | +0.18 | −1.00 | −0.24 |
| 84 | Ziggs | −0.79 | −1.00 | −1.00 | −1.00 | +0.14 | −1.00 | −0.12 |
| 85 | Talon | −0.79 | −1.00 | −1.00 | −1.00 | +0.04 | – | −0.27 |
| 86 | Samira | −0.79 | −1.00 | −1.00 | −1.00 | +0.11 | −1.00 | −0.05 |
| 87 | Rakan | −0.79 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | +0.22 |
| 88 | Vi | −0.79 | −1.00 | −1.00 | −1.00 | +0.03 | – | −0.26 |
| 89 | Locke | −0.79 | −1.00 | −1.00 | −1.00 | +0.01 | – | −0.21 |
| 90 | Nilah | −0.79 | −1.00 | −1.00 | −1.00 | +0.10 | −1.00 | −0.05 |
| 91 | Zilean | −0.79 | −1.00 | −1.00 | −1.00 | +0.05 | −0.94 | −0.04 |
| 92 | Yone | −0.79 | −1.00 | −1.00 | −1.00 | +0.02 | – | −0.27 |
| 93 | Vel'Koz | −0.79 | −1.00 | −1.00 | −1.00 | +0.16 | −1.00 | −0.28 |
| 94 | Lee Sin | −0.79 | −1.00 | −1.00 | −1.00 | +0.02 | – | −0.28 |
| 95 | Teemo | −0.79 | −1.00 | −1.00 | −1.00 | +0.11 | −1.00 | −0.17 |
| 96 | Azir | −0.79 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | −0.02 |
| 97 | Nautilus | −0.79 | −1.00 | −1.00 | −1.00 | +0.10 | −1.00 | −0.17 |
| 98 | Shaco | −0.79 | −1.00 | −1.00 | −1.00 | +0.00 | – | −0.29 |
| 99 | Aurora | −0.79 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | −0.11 |
| 100 | Morgana | −0.79 | −1.00 | −1.00 | −1.00 | +0.09 | −1.00 | −0.14 |
| 101 | Illaoi | −0.80 | −1.00 | −1.00 | −1.00 | +0.01 | – | −0.33 |
| 102 | Rell | −0.80 | −1.00 | −1.00 | −1.00 | +0.14 | −1.00 | −0.32 |
| 103 | Jinx | −0.80 | −1.00 | −1.00 | −1.00 | +0.15 | −1.00 | −0.35 |
| 104 | Alistar | −0.80 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.28 |
| 105 | Xayah | −0.80 | −1.00 | −1.00 | −1.00 | +0.11 | −1.00 | −0.25 |
| 106 | Ryze | −0.80 | −1.00 | −1.00 | −1.00 | +0.11 | −1.00 | −0.28 |
| 107 | Jax | −0.80 | −1.00 | −1.00 | −1.00 | −0.04 | – | −0.22 |
| 108 | Fizz | −0.80 | −1.00 | −1.00 | −1.00 | −0.03 | – | −0.28 |
| 109 | Kennen | −0.80 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | +0.02 |
| 110 | Urgot | −0.80 | −1.00 | −1.00 | −1.00 | +0.13 | −1.00 | −0.35 |
| 111 | Garen | −0.80 | −1.00 | −1.00 | −1.00 | +0.02 | – | −0.42 |
| 112 | Hwei | −0.80 | −1.00 | −1.00 | −1.00 | +0.06 | −0.98 | −0.19 |
| 113 | Karthus | −0.80 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | −0.14 |
| 114 | Orianna | −0.80 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.12 |
| 115 | Nunu & Willump | −0.80 | −1.00 | −1.00 | −1.00 | −0.04 | – | −0.32 |
| 116 | Aurelion Sol | −0.80 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.14 |
| 117 | Cassiopeia | −0.80 | −1.00 | −1.00 | −1.00 | +0.08 | −1.00 | −0.28 |
| 118 | Twisted Fate | −0.80 | −1.00 | −1.00 | −1.00 | +0.09 | −1.00 | −0.34 |
| 119 | Zoe | −0.81 | −1.00 | −1.00 | −1.00 | +0.09 | −1.00 | −0.36 |
| 120 | Katarina | −0.81 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.45 |
| 121 | Neeko | −0.81 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −0.15 |
| 122 | Cho'Gath | −0.81 | −1.00 | −1.00 | −1.00 | +0.01 | – | −0.56 |
| 123 | Heimerdinger | −0.81 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.23 |
| 124 | Miss Fortune | −0.81 | −1.00 | −1.00 | −1.00 | +0.09 | −1.00 | −0.40 |
| 125 | Annie | −0.81 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.32 |
| 126 | Bard | −0.81 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.26 |
| 127 | Xerath | −0.81 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −0.18 |
| 128 | Corki | −0.81 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.27 |
| 129 | Fiddlesticks | −0.81 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | −0.23 |
| 130 | Sona | −0.81 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | −0.22 |
| 131 | Yuumi | −0.81 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | −0.33 |
| 132 | Janna | −0.81 | −1.00 | −1.00 | −1.00 | +0.08 | −1.00 | −0.41 |
| 133 | Kindred | −0.81 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | −0.32 |
| 134 | Kog'Maw | −0.81 | −1.00 | −1.00 | −1.00 | +0.10 | −1.00 | −0.48 |
| 135 | Qiyana | −0.81 | −1.00 | −1.00 | −1.00 | −0.10 | – | −0.28 |
| 136 | Ezreal | −0.81 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −0.22 |
| 137 | Seraphine | −0.81 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.29 |
| 138 | Vex | −0.81 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | −0.19 |
| 139 | Draven | −0.81 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | −0.38 |
| 140 | Blitzcrank | −0.81 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | −0.28 |
| 141 | Swain | −0.81 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | −0.36 |
| 142 | Lux | −0.81 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.42 |
| 143 | Graves | −0.81 | −1.00 | −1.00 | −1.00 | +0.13 | −1.00 | −0.66 |
| 144 | Yunara | −0.81 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | −0.49 |
| 145 | Soraka | −0.81 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | −0.28 |
| 146 | Twitch | −0.81 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.39 |
| 147 | Taliyah | −0.82 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.44 |
| 148 | Caitlyn | −0.82 | −1.00 | −1.00 | −1.00 | +0.10 | −1.00 | −0.61 |
| 149 | Aphelios | −0.82 | −1.00 | −1.00 | −1.00 | +0.10 | −1.00 | −0.61 |
| 150 | Akshan | −0.82 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.50 |
| 151 | Jhin | −0.82 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.48 |
| 152 | Tristana | −0.82 | −1.00 | −1.00 | −1.00 | −0.05 | −1.00 | −0.21 |
| 153 | Nami | −0.82 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.50 |
| 154 | Senna | −0.82 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.56 |
| 155 | Malzahar | −0.82 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | −0.48 |
| 156 | Smolder | −0.82 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.57 |
| 157 | Zyra | −0.82 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | −0.35 |
| 158 | Elise | −0.82 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | −0.65 |
| 159 | Varus | −0.82 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | −0.46 |
| 160 | Syndra | −0.83 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | −0.64 |
| 161 | Brand | −0.83 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.58 |
| 162 | Nidalee | −0.83 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | −0.57 |
| 163 | Renata Glasc | −0.83 | −1.00 | −1.00 | −1.00 | +0.08 | −1.00 | −0.82 |
| 164 | Viktor | −0.83 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | −0.49 |
| 165 | Veigar | −0.83 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −0.63 |
| 166 | LeBlanc | −0.83 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | −0.39 |
| 167 | Ekko | −0.83 | −1.00 | −1.00 | −1.00 | −0.12 | – | −0.60 |
| 168 | Pyke | −0.83 | −1.00 | −1.00 | −1.00 | −0.09 | −1.00 | −0.36 |
| 169 | Thresh | −0.83 | −1.00 | −1.00 | −1.00 | +0.00 | −1.00 | −0.69 |
| 170 | Briar | −0.83 | −1.00 | −1.00 | −1.00 | −0.15 | – | −0.58 |
| 171 | Kai'Sa | −0.84 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −0.76 |
| 172 | Vladimir | −0.84 | −1.00 | −1.00 | −1.00 | −0.26 | −1.00 | −0.10 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Dr. Mundo's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Dr. Mundo's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> DrMundo` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Teemo (net +1.26)

- **0.68** range: Teemo's basic attacks reach 375 units farther than Dr. Mundo's (500 vs 125 attack range). Dr. Mundo has no dash or blink to close the gap. (Teemo basic attacks → Dr. Mundo basic attacks)
- **0.43** blind: Blinding Dart's blind makes Dr. Mundo's basic attacks miss for 3 s. Blind for 3 s on a 7 s cooldown. (Teemo Q Blinding Dart → Dr. Mundo basic attacks)
- **0.30** blind: Blinding Dart's blind makes Dr. Mundo's Blunt Force Trauma, an empowered attack, miss. Blind for 3 s. (Teemo Q Blinding Dart → Dr. Mundo E Blunt Force Trauma)

#### 2. Lulu (net +1.02)

- **0.72** range: Lulu's basic attacks reach 425 units farther than Dr. Mundo's (550 vs 125 attack range). Dr. Mundo has no dash or blink to close the gap. (Lulu basic attacks → Dr. Mundo basic attacks)
- **0.30** disarm: Whimsy disarms Dr. Mundo for 2 s: no basic attacks. Disarm for 2 s on a 18 s cooldown. (Lulu W Whimsy → Dr. Mundo basic attacks)

#### 3. Xayah (net +0.97)

- **0.77** range: Xayah's basic attacks reach 400 units farther than Dr. Mundo's (525 vs 125 attack range). Dr. Mundo has no dash or blink to close the gap. (Xayah basic attacks → Dr. Mundo basic attacks)
- **0.20** untargetable: Featherstorm makes Xayah untargetable, dodging Dr. Mundo's Blunt Force Trauma. Untargetable for 1.5 s, long enough to use ahead of Blunt Force Trauma. (Xayah R Featherstorm → Dr. Mundo E Blunt Force Trauma)

#### 4. Kindred (net +0.94)

- **0.94** range: Kindred's basic attacks reach 375 units farther than Dr. Mundo's (500 vs 125 attack range). Dr. Mundo has no dash or blink to close the gap. (Kindred basic attacks → Dr. Mundo basic attacks)

#### 5. Sivir (net +0.94)

- **0.94** range: Sivir's basic attacks reach 375 units farther than Dr. Mundo's (500 vs 125 attack range). Dr. Mundo has no dash or blink to close the gap. (Sivir basic attacks → Dr. Mundo basic attacks)

#### 6. Bard (net +0.92)

- **0.72** range: Bard's basic attacks reach 375 units farther than Dr. Mundo's (500 vs 125 attack range). Dr. Mundo has no dash or blink to close the gap. (Bard basic attacks → Dr. Mundo basic attacks)
- **0.20** untargetable: Tempered Fate makes Bard untargetable, dodging Dr. Mundo's Blunt Force Trauma. Untargetable for 2.5 s, long enough to use ahead of Blunt Force Trauma. (Bard R Tempered Fate → Dr. Mundo E Blunt Force Trauma)

#### 7. Kayle (net +0.92)

- **0.72** range: Kayle's basic attacks reach 500 units farther than Dr. Mundo's (625 vs 125 attack range). Dr. Mundo has no dash or blink to close the gap. (Kayle basic attacks → Dr. Mundo basic attacks)
- **0.20** invulnerable: Divine Judgment makes Kayle invulnerable to Dr. Mundo's Blunt Force Trauma. Invulnerable for 2.5 s, long enough to use ahead of Blunt Force Trauma. (Kayle R Divine Judgment → Dr. Mundo E Blunt Force Trauma)

#### 8. Yuumi (net +0.91)

- **0.64** range: Yuumi's basic attacks reach 300 units farther than Dr. Mundo's (425 vs 125 attack range). Dr. Mundo has no dash or blink to close the gap. (Yuumi basic attacks → Dr. Mundo basic attacks)
- **0.27** untargetable: You and Me! makes Yuumi untargetable, dodging Dr. Mundo's Blunt Force Trauma. Untargetable for ?; Blunt Force Trauma lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. Does not destroy inbound projectiles, special cased to be targetable to turrets. (Yuumi W You and Me! → Dr. Mundo E Blunt Force Trauma)

#### 9. Samira (net +0.89)

- **0.61** range: Samira's basic attacks reach 375 units farther than Dr. Mundo's (500 vs 125 attack range). Dr. Mundo has no dash or blink to close the gap. (Samira basic attacks → Dr. Mundo basic attacks)
- **0.28** projectile block: Blade Whirl blocks Dr. Mundo's Infected Bonesaw, a projectile. Blade Whirl for 0.75 s; Infected Bonesaw takes 0.78 s to land, enough to react. (Samira W Blade Whirl → Dr. Mundo Q Infected Bonesaw)

#### 10. Zeri (net +0.88)

- **0.88** range: Zeri's basic attacks reach 425 units farther than Dr. Mundo's (550 vs 125 attack range). Dr. Mundo has no dash or blink to close the gap. (Zeri basic attacks → Dr. Mundo basic attacks)

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Teemo | +1.26 | 1.26 | 0.00 | range (attacks), blind (Blinding Dart) |
| 2 | Lulu | +1.02 | 1.02 | 0.00 | range (attacks) |
| 3 | Xayah | +0.97 | 0.97 | 0.00 | range (attacks) |
| 4 | Kindred | +0.94 | 0.94 | 0.00 | range (attacks) |
| 5 | Sivir | +0.94 | 0.94 | 0.00 | range (attacks) |
| 6 | Bard | +0.92 | 0.92 | 0.00 | range (attacks) |
| 7 | Kayle | +0.92 | 0.92 | 0.00 | range (attacks) |
| 8 | Yuumi | +0.91 | 0.91 | 0.00 | range (attacks) |
| 9 | Samira | +0.89 | 0.89 | 0.00 | range (attacks) |
| 10 | Zeri | +0.88 | 0.88 | 0.00 | range (attacks) |
| 11 | Varus | +0.87 | 0.87 | 0.00 | range (attacks) |
| 12 | Twisted Fate | +0.86 | 0.86 | 0.00 | range (attacks) |
| 13 | Twitch | +0.86 | 0.86 | 0.00 | range (attacks) |
| 14 | Vayne | +0.86 | 0.86 | 0.00 | range (attacks) |
| 15 | Milio | +0.84 | 0.84 | 0.00 | range (attacks) |
| 16 | Aphelios | +0.83 | 0.83 | 0.00 | range (attacks) |
| 17 | Sona | +0.83 | 0.83 | 0.00 | range (attacks) |
| 18 | Mel | +0.80 | 0.80 | 0.00 | range (attacks) |
| 19 | Kai'Sa | +0.77 | 0.77 | 0.00 | range (attacks) |
| 20 | Quinn | +0.77 | 0.77 | 0.00 | range (attacks) |
| 21 | Renata Glasc | +0.77 | 0.77 | 0.00 | range (attacks) |
| 22 | Ashe | +0.72 | 0.72 | 0.00 | range (attacks) |
| 23 | Caitlyn | +0.72 | 0.72 | 0.00 | range (attacks) |
| 24 | Draven | +0.72 | 0.72 | 0.00 | range (attacks) |
| 25 | Janna | +0.72 | 0.72 | 0.00 | range (attacks) |
| 26 | Lucian | +0.72 | 0.72 | 0.00 | range (attacks) |
| 27 | Tristana | +0.72 | 0.72 | 0.00 | range (attacks) |
| 28 | Yunara | +0.72 | 0.72 | 0.00 | range (attacks) |
| 29 | Aurora | +0.70 | 0.70 | 0.00 | range (attacks) |
| 30 | Kalista | +0.70 | 0.70 | 0.00 | range (attacks) |
| 31 | Akshan | +0.68 | 0.68 | 0.00 | range (attacks) |
| 32 | Nilah | +0.68 | 0.68 | 0.00 |  |
| 33 | Gnar | +0.66 | 0.66 | 0.00 | range (attacks) |
| 34 | Corki | +0.65 | 0.65 | 0.00 | range (attacks) |
| 35 | Elise | +0.65 | 0.65 | 0.00 | range (attacks) |
| 36 | Ezreal | +0.65 | 0.65 | 0.00 | range (attacks) |
| 37 | Miss Fortune | +0.65 | 0.65 | 0.00 | range (attacks) |
| 38 | Senna | +0.65 | 0.65 | 0.00 | range (attacks) |
| 39 | Smolder | +0.65 | 0.65 | 0.00 | range (attacks) |
| 40 | Viktor | +0.65 | 0.65 | 0.00 | range (attacks) |
| 41 | Zilean | +0.65 | 0.65 | 0.00 | range (attacks) |
| 42 | Zoe | +0.65 | 0.65 | 0.00 | range (attacks) |
| 43 | Lissandra | +0.64 | 0.64 | 0.00 |  |
| 44 | Vladimir | +0.64 | 0.64 | 0.00 |  |
| 45 | Jayce | +0.61 | 0.61 | 0.00 | range (attacks) |
| 46 | Nidalee | +0.60 | 0.60 | 0.00 | range (attacks) |
| 47 | Jinx | +0.58 | 0.58 | 0.00 | range (attacks) |
| 48 | Kennen | +0.58 | 0.58 | 0.00 | range (attacks) |
| 49 | Lux | +0.58 | 0.58 | 0.00 | range (attacks) |
| 50 | Seraphine | +0.58 | 0.58 | 0.00 | range (attacks) |
| 51 | Kog'Maw | +0.54 | 0.54 | 0.00 | range (attacks) |
| 52 | Azir | +0.53 | 0.53 | 0.00 | range (attacks) |
| 53 | Jax | +0.53 | 0.53 | 0.00 |  |
| 54 | Jhin | +0.53 | 0.53 | 0.00 | range (attacks) |
| 55 | Orianna | +0.53 | 0.53 | 0.00 | range (attacks) |
| 56 | Soraka | +0.53 | 0.53 | 0.00 | range (attacks) |
| 57 | Taliyah | +0.53 | 0.53 | 0.00 | range (attacks) |
| 58 | Vel'Koz | +0.53 | 0.53 | 0.00 | range (attacks) |
| 59 | Vex | +0.53 | 0.53 | 0.00 | range (attacks) |
| 60 | Xerath | +0.53 | 0.53 | 0.00 | range (attacks) |
| 61 | Ziggs | +0.53 | 0.53 | 0.00 | range (attacks) |
| 62 | Shen | +0.51 | 0.51 | 0.00 |  |
| 63 | Singed | +0.51 | 0.51 | 0.00 |  |
| 64 | Graves | +0.49 | 0.49 | 0.00 |  |
| 65 | Anivia | +0.48 | 0.48 | 0.00 |  |
| 66 | Malzahar | +0.48 | 0.48 | 0.00 |  |
| 67 | Ryze | +0.48 | 0.48 | 0.00 |  |
| 68 | Veigar | +0.48 | 0.48 | 0.00 |  |
| 69 | Zyra | +0.48 | 0.48 | 0.00 |  |
| 70 | Morgana | +0.47 | 0.47 | 0.00 |  |
| 71 | Heimerdinger | +0.46 | 0.46 | 0.00 |  |
| 72 | Hwei | +0.46 | 0.46 | 0.00 |  |
| 73 | Ahri | +0.44 | 0.44 | 0.00 |  |
| 74 | Annie | +0.44 | 0.44 | 0.00 |  |
| 75 | Aurelion Sol | +0.44 | 0.44 | 0.00 |  |
| 76 | Brand | +0.44 | 0.44 | 0.00 |  |
| 77 | Cassiopeia | +0.44 | 0.44 | 0.00 |  |
| 78 | Karma | +0.44 | 0.44 | 0.00 |  |
| 79 | LeBlanc | +0.44 | 0.44 | 0.00 |  |
| 80 | Nami | +0.44 | 0.44 | 0.00 |  |
| 81 | Neeko | +0.44 | 0.44 | 0.00 |  |
| 82 | Syndra | +0.44 | 0.44 | 0.00 |  |
| 83 | Swain | +0.42 | 0.42 | 0.00 |  |
| 84 | Braum | +0.39 | 0.39 | 0.00 |  |
| 85 | Fiddlesticks | +0.39 | 0.39 | 0.00 |  |
| 86 | Karthus | +0.39 | 0.39 | 0.00 |  |
| 87 | Thresh | +0.39 | 0.39 | 0.00 |  |
| 88 | Ivern | +0.38 | 0.38 | 0.00 |  |
| 89 | Katarina | +0.34 | 0.34 | 0.00 |  |
| 90 | Nasus | +0.33 | 0.33 | 0.00 |  |
| 91 | Kled | +0.32 | 0.32 | 0.00 |  |
| 92 | Rammus | +0.32 | 0.32 | 0.00 |  |
| 93 | Urgot | +0.30 | 0.30 | 0.00 |  |
| 94 | Yasuo | +0.30 | 0.30 | 0.00 |  |
| 95 | Pantheon | +0.27 | 0.27 | 0.00 |  |
| 96 | Master Yi | +0.25 | 0.25 | 0.00 |  |
| 97 | Rakan | +0.25 | 0.25 | 0.00 |  |
| 98 | Fizz | +0.23 | 0.23 | 0.00 |  |
| 99 | Lillia | +0.22 | 0.22 | 0.00 |  |
| 100 | Fiora | +0.21 | 0.21 | 0.00 |  |
| 101 | Malphite | +0.21 | 0.21 | 0.00 |  |
| 102 | Maokai | +0.21 | 0.21 | 0.00 |  |
| 103 | Rek'Sai | +0.20 | 0.20 | 0.00 |  |
| 104 | Xin Zhao | +0.20 | 0.20 | 0.00 |  |
| 105 | Viego | +0.19 | 0.19 | 0.00 |  |
| 106 | Gwen | +0.16 | 0.16 | 0.00 |  |
| 107 | Nunu & Willump | +0.14 | 0.14 | 0.00 |  |
| 108 | Camille | +0.12 | 0.12 | 0.00 |  |
| 109 | Evelynn | +0.12 | 0.12 | 0.00 |  |
| 110 | Garen | +0.12 | 0.12 | 0.00 |  |
| 111 | Kayn | +0.12 | 0.12 | 0.00 |  |
| 112 | Shaco | +0.12 | 0.12 | 0.00 |  |
| 113 | Zed | +0.12 | 0.12 | 0.00 |  |
| 114 | Udyr | +0.11 | 0.11 | 0.00 |  |
| 115 | Irelia | +0.10 | 0.10 | 0.00 |  |
| 116 | Mordekaiser | +0.08 | 0.08 | 0.00 |  |
| 117 | Rengar | +0.07 | 0.07 | 0.00 |  |
| 118 | Skarner | +0.07 | 0.07 | 0.00 |  |
| 119 | Gangplank | +0.06 | 0.06 | 0.00 |  |
| 120 | Olaf | +0.06 | 0.06 | 0.00 |  |
| 121 | Sion | +0.06 | 0.06 | 0.00 |  |
| 122 | Warwick | +0.06 | 0.06 | 0.00 |  |
| 123 | Zaahen | +0.06 | 0.06 | 0.00 |  |
| 124 | Alistar | +0.05 | 0.05 | 0.00 |  |
| 125 | Aatrox | 0.00 | 0.00 | 0.00 |  |
| 126 | Akali | 0.00 | 0.00 | 0.00 |  |
| 127 | Ambessa | 0.00 | 0.00 | 0.00 |  |
| 128 | Amumu | 0.00 | 0.00 | 0.00 |  |
| 129 | Bel'Veth | 0.00 | 0.00 | 0.00 |  |
| 130 | Blitzcrank | 0.00 | 0.00 | 0.00 |  |
| 131 | Briar | 0.00 | 0.00 | 0.00 |  |
| 132 | Cho'Gath | 0.00 | 0.00 | 0.00 |  |
| 133 | Darius | 0.00 | 0.00 | 0.00 |  |
| 134 | Diana | 0.00 | 0.00 | 0.00 |  |
| 135 | Ekko | 0.00 | 0.00 | 0.00 |  |
| 136 | Galio | 0.00 | 0.00 | 0.00 |  |
| 137 | Gragas | 0.00 | 0.00 | 0.00 |  |
| 138 | Hecarim | 0.00 | 0.00 | 0.00 |  |
| 139 | Illaoi | 0.00 | 0.00 | 0.00 |  |
| 140 | Jarvan IV | 0.00 | 0.00 | 0.00 |  |
| 141 | Kassadin | 0.00 | 0.00 | 0.00 |  |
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
| 158 | Rumble | 0.00 | 0.00 | 0.00 |  |
| 159 | Sejuani | 0.00 | 0.00 | 0.00 |  |
| 160 | Sett | 0.00 | 0.00 | 0.00 |  |
| 161 | Shyvana | 0.00 | 0.00 | 0.00 |  |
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

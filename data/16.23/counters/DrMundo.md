# Counters to Dr. Mundo (patch 26.23)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Dr. Mundo: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Dr. Mundo wins every time) to +1 (the champion does). Run `npm run duel -- <champion> DrMundo --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Fiora | +0.88 | +1.00 | +1.00 | +1.00 | +0.41 | – | +0.55 |
| 2 | K'Sante | +0.85 | +1.00 | +1.00 | +1.00 | +0.30 | +1.00 | +0.16 |
| 3 | Vayne | +0.82 | +1.00 | +1.00 | +1.00 | +0.12 | +1.00 | +0.04 |
| 4 | Warwick | +0.80 | +1.00 | +1.00 | +1.00 | +0.20 | – | −0.26 |
| 5 | Nasus | +0.78 | +1.00 | +1.00 | +1.00 | −0.03 | – | +0.19 |
| 6 | Zaahen | +0.78 | +1.00 | +1.00 | +1.00 | +0.06 | – | −0.15 |
| 7 | Aatrox | +0.77 | +1.00 | +1.00 | +1.00 | +0.14 | – | −0.51 |
| 8 | Shyvana | +0.76 | +1.00 | +1.00 | +1.00 | +0.04 | – | −0.36 |
| 9 | Zac | +0.50 | +0.92 | +0.07 | +0.96 | +0.04 | – | +0.02 |
| 10 | Ashe | +0.43 | +1.00 | +1.00 | −0.80 | +0.06 | +1.00 | −0.35 |
| 11 | Gwen | +0.37 | +0.78 | +1.00 | −0.91 | +0.33 | – | +0.40 |
| 12 | Darius | +0.31 | +1.00 | +1.00 | −1.00 | +0.04 | – | −0.49 |
| 13 | Yorick | +0.20 | +0.10 | −0.23 | +1.00 | +0.02 | – | +0.24 |
| 14 | Taric | −0.02 | −0.02 | −0.04 | −0.05 | +0.12 | – | −0.22 |
| 15 | Kalista | −0.07 | −0.16 | −0.09 | −0.06 | +0.13 | +0.08 | −0.38 |
| 16 | Anivia | −0.18 | −0.22 | −0.30 | −0.17 | −0.04 | −0.08 | −0.09 |
| 17 | Tahm Kench | −0.25 | −0.29 | −0.28 | −0.34 | −0.01 | – | −0.16 |
| 18 | Lulu | −0.34 | −0.48 | −0.11 | −0.54 | +0.08 | −1.00 | +0.10 |
| 19 | Ivern | −0.42 | −0.51 | −0.51 | −0.63 | +0.04 | −0.18 | −0.53 |
| 20 | Zeri | −0.43 | −1.00 | −0.30 | −1.00 | +0.01 | +0.93 | −0.12 |
| 21 | Kled | −0.44 | −0.46 | −0.62 | −0.78 | +0.22 | – | −0.14 |
| 22 | Gnar | −0.55 | −0.94 | −0.95 | −0.85 | +0.05 | +1.00 | −0.24 |
| 23 | Quinn | −0.60 | −0.67 | −0.69 | −0.99 | +0.07 | −0.31 | −0.79 |
| 24 | Lillia | −0.65 | −0.89 | −0.99 | −1.00 | +0.10 | +0.01 | +0.12 |
| 25 | Ambessa | −0.73 | −1.00 | −1.00 | −1.00 | +0.22 | – | +0.28 |
| 26 | Malphite | −0.74 | −1.00 | −1.00 | −1.00 | +0.19 | – | +0.12 |
| 27 | Jayce | −0.74 | −1.00 | −1.00 | −1.00 | +0.19 | – | +0.08 |
| 28 | Yasuo | −0.74 | −1.00 | −1.00 | −1.00 | +0.16 | – | +0.15 |
| 29 | Udyr | −0.74 | −1.00 | −1.00 | −1.00 | +0.08 | – | +0.39 |
| 30 | Master Yi | −0.74 | −1.00 | −1.00 | −1.00 | +0.08 | – | +0.36 |
| 31 | Kassadin | −0.75 | −1.00 | −1.00 | −1.00 | +0.12 | – | +0.21 |
| 32 | Wukong | −0.75 | −1.00 | −1.00 | −1.00 | +0.16 | – | +0.09 |
| 33 | Nocturne | −0.75 | −1.00 | −1.00 | −1.00 | +0.05 | – | +0.34 |
| 34 | Rengar | −0.75 | −1.00 | −1.00 | −1.00 | +0.11 | – | +0.10 |
| 35 | Kayn | −0.75 | −1.00 | −1.00 | −1.00 | +0.12 | – | +0.07 |
| 36 | Diana | −0.76 | −1.00 | −1.00 | −1.00 | +0.17 | – | −0.11 |
| 37 | Riven | −0.76 | −1.00 | −1.00 | −1.00 | +0.20 | – | −0.24 |
| 38 | Galio | −0.76 | −1.00 | −1.00 | −1.00 | +0.13 | – | −0.05 |
| 39 | Sion | −0.76 | −1.00 | −1.00 | −1.00 | +0.07 | – | +0.12 |
| 40 | Sylas | −0.76 | −1.00 | −1.00 | −1.00 | +0.13 | – | −0.13 |
| 41 | Trundle | −0.77 | −0.99 | −0.99 | −1.00 | +0.02 | – | +0.04 |
| 42 | Shen | −0.77 | −1.00 | −1.00 | −1.00 | +0.15 | – | −0.23 |
| 43 | Maokai | −0.77 | −1.00 | −1.00 | −1.00 | +0.12 | – | −0.15 |
| 44 | Gangplank | −0.77 | −1.00 | −1.00 | −1.00 | +0.07 | – | +0.01 |
| 45 | Evelynn | −0.77 | −1.00 | −1.00 | −1.00 | +0.05 | – | +0.02 |
| 46 | Rumble | −0.77 | −1.00 | −1.00 | −1.00 | +0.08 | – | −0.07 |
| 47 | Camille | −0.77 | −1.00 | −1.00 | −1.00 | +0.07 | – | −0.06 |
| 48 | Jarvan IV | −0.77 | −1.00 | −1.00 | −1.00 | −0.01 | – | +0.18 |
| 49 | Yone | −0.77 | −1.00 | −1.00 | −1.00 | +0.15 | – | −0.31 |
| 50 | Hecarim | −0.77 | −1.00 | −1.00 | −1.00 | +0.07 | – | −0.06 |
| 51 | Sejuani | −0.77 | −1.00 | −1.00 | −1.00 | +0.02 | – | +0.09 |
| 52 | Lissandra | −0.77 | −1.00 | −1.00 | −1.00 | +0.15 | −1.00 | +0.14 |
| 53 | Braum | −0.77 | −1.00 | −1.00 | −1.00 | +0.06 | – | −0.06 |
| 54 | Zed | −0.77 | −1.00 | −1.00 | −1.00 | −0.02 | – | +0.19 |
| 55 | Kayle | −0.77 | −1.00 | −1.00 | −1.00 | +0.21 | −1.00 | −0.07 |
| 56 | Sett | −0.77 | −1.00 | −1.00 | −1.00 | +0.03 | – | +0.02 |
| 57 | Poppy | −0.77 | −1.00 | −1.00 | −1.00 | +0.13 | – | −0.29 |
| 58 | Mel | −0.77 | −1.00 | −1.00 | −1.00 | +0.18 | −1.00 | −0.01 |
| 59 | Ornn | −0.78 | −1.00 | −1.00 | −1.00 | +0.10 | – | −0.23 |
| 60 | Kha'Zix | −0.78 | −1.00 | −1.00 | −1.00 | −0.06 | – | +0.20 |
| 61 | Naafiri | −0.78 | −1.00 | −1.00 | −1.00 | +0.11 | – | −0.33 |
| 62 | Mordekaiser | −0.78 | −1.00 | −1.00 | −1.00 | +0.05 | – | −0.14 |
| 63 | Amumu | −0.78 | −1.00 | −1.00 | −1.00 | +0.03 | – | −0.09 |
| 64 | Irelia | −0.78 | −1.00 | −1.00 | −1.00 | +0.11 | – | −0.34 |
| 65 | Ahri | −0.78 | −1.00 | −1.00 | −1.00 | +0.12 | −1.00 | +0.06 |
| 66 | Pantheon | −0.78 | −1.00 | −1.00 | −1.00 | +0.03 | – | −0.13 |
| 67 | Leona | −0.78 | −1.00 | −1.00 | −1.00 | −0.00 | – | −0.03 |
| 68 | Skarner | −0.78 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.01 |
| 69 | Rammus | −0.78 | −1.00 | −1.00 | −1.00 | −0.07 | – | +0.13 |
| 70 | Akali | −0.78 | −1.00 | −1.00 | −1.00 | +0.09 | – | −0.35 |
| 71 | Singed | −0.78 | −1.00 | −1.00 | −1.00 | −0.03 | – | −0.03 |
| 72 | Sivir | −0.78 | −1.00 | −1.00 | −1.00 | +0.08 | −1.00 | +0.07 |
| 73 | Vi | −0.78 | −1.00 | −1.00 | −1.00 | +0.03 | – | −0.20 |
| 74 | Viego | −0.78 | −1.00 | −1.00 | −1.00 | +0.11 | – | −0.46 |
| 75 | Renekton | −0.79 | −1.00 | −1.00 | −1.00 | +0.07 | – | −0.33 |
| 76 | Tryndamere | −0.79 | −1.00 | −1.00 | −1.00 | −0.08 | – | +0.12 |
| 77 | Nilah | −0.79 | −1.00 | −1.00 | −1.00 | +0.10 | −1.00 | +0.01 |
| 78 | Milio | −0.79 | −1.00 | −1.00 | −1.00 | +0.16 | −1.00 | −0.19 |
| 79 | Rek'Sai | −0.79 | −1.00 | −1.00 | −1.00 | +0.01 | – | −0.20 |
| 80 | Ziggs | −0.79 | −1.00 | −1.00 | −1.00 | +0.13 | −1.00 | −0.12 |
| 81 | Rakan | −0.79 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | +0.22 |
| 82 | Samira | −0.79 | −1.00 | −1.00 | −1.00 | +0.10 | −1.00 | −0.06 |
| 83 | Lee Sin | −0.79 | −1.00 | −1.00 | −1.00 | +0.02 | – | −0.26 |
| 84 | Locke | −0.79 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.16 |
| 85 | Talon | −0.79 | −1.00 | −1.00 | −1.00 | +0.04 | – | −0.32 |
| 86 | Nautilus | −0.79 | −1.00 | −1.00 | −1.00 | +0.12 | −1.00 | −0.13 |
| 87 | Gragas | −0.79 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | +0.01 |
| 88 | Azir | −0.79 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.01 |
| 89 | Shaco | −0.79 | −1.00 | −1.00 | −1.00 | +0.01 | – | −0.29 |
| 90 | Vel'Koz | −0.79 | −1.00 | −1.00 | −1.00 | +0.16 | −1.00 | −0.33 |
| 91 | Morgana | −0.79 | −1.00 | −1.00 | −1.00 | +0.10 | −1.00 | −0.14 |
| 92 | Volibear | −0.79 | −1.00 | −1.00 | −1.00 | +0.02 | – | −0.32 |
| 93 | Ekko | −0.79 | −1.00 | −1.00 | −1.00 | −0.09 | – | −0.01 |
| 94 | Illaoi | −0.79 | −1.00 | −1.00 | −1.00 | +0.01 | – | −0.30 |
| 95 | Janna | −0.79 | −1.00 | −0.98 | −1.00 | +0.08 | −1.00 | −0.21 |
| 96 | Aurora | −0.79 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | −0.09 |
| 97 | Xayah | −0.79 | −1.00 | −1.00 | −1.00 | +0.11 | −1.00 | −0.23 |
| 98 | Zilean | −0.80 | −1.00 | −1.00 | −1.00 | +0.04 | −0.94 | −0.17 |
| 99 | Karma | −0.80 | −1.00 | −1.00 | −1.00 | +0.06 | −0.97 | −0.15 |
| 100 | Cassiopeia | −0.80 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | −0.13 |
| 101 | Ryze | −0.80 | −1.00 | −1.00 | −1.00 | +0.11 | −1.00 | −0.27 |
| 102 | Jax | −0.80 | −1.00 | −1.00 | −1.00 | −0.05 | – | −0.21 |
| 103 | Teemo | −0.80 | −1.00 | −1.00 | −1.00 | +0.09 | −1.00 | −0.21 |
| 104 | Kennen | −0.80 | −1.00 | −1.00 | −1.00 | +0.00 | −1.00 | +0.02 |
| 105 | Annie | −0.80 | −0.99 | −0.99 | −1.00 | +0.09 | −1.00 | −0.29 |
| 106 | Bel'Veth | −0.80 | −1.00 | −1.00 | −1.00 | +0.09 | – | −0.66 |
| 107 | Urgot | −0.80 | −1.00 | −1.00 | −1.00 | +0.12 | −1.00 | −0.35 |
| 108 | Qiyana | −0.80 | −1.00 | −1.00 | −1.00 | −0.04 | – | −0.28 |
| 109 | Nunu & Willump | −0.80 | −1.00 | −1.00 | −1.00 | −0.05 | – | −0.26 |
| 110 | Fizz | −0.80 | −1.00 | −1.00 | −1.00 | −0.03 | – | −0.32 |
| 111 | Rell | −0.80 | −1.00 | −1.00 | −1.00 | +0.12 | −1.00 | −0.38 |
| 112 | Olaf | −0.80 | −1.00 | −1.00 | −1.00 | −0.00 | – | −0.42 |
| 113 | Aurelion Sol | −0.80 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.14 |
| 114 | Lucian | −0.80 | −1.00 | −1.00 | −1.00 | +0.08 | −1.00 | −0.29 |
| 115 | Jinx | −0.80 | −1.00 | −1.00 | −1.00 | +0.12 | −1.00 | −0.42 |
| 116 | Twisted Fate | −0.80 | −1.00 | −1.00 | −1.00 | +0.09 | −1.00 | −0.32 |
| 117 | Karthus | −0.80 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.17 |
| 118 | Orianna | −0.80 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.16 |
| 119 | Hwei | −0.80 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | −0.21 |
| 120 | Neeko | −0.80 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.18 |
| 121 | Garen | −0.80 | −1.00 | −1.00 | −1.00 | −0.02 | – | −0.42 |
| 122 | Heimerdinger | −0.80 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.20 |
| 123 | Alistar | −0.81 | −1.00 | −1.00 | −1.00 | −0.02 | – | −0.44 |
| 124 | Xerath | −0.81 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | −0.17 |
| 125 | Bard | −0.81 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.23 |
| 126 | Fiddlesticks | −0.81 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.24 |
| 127 | Zoe | −0.81 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | −0.37 |
| 128 | Lux | −0.81 | −1.00 | −1.00 | −1.00 | +0.08 | −1.00 | −0.41 |
| 129 | Corki | −0.81 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | −0.23 |
| 130 | Miss Fortune | −0.81 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | −0.39 |
| 131 | Xin Zhao | −0.81 | −1.00 | −1.00 | −1.00 | −0.04 | – | −0.42 |
| 132 | Cho'Gath | −0.81 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.53 |
| 133 | Kog'Maw | −0.81 | −1.00 | −1.00 | −1.00 | +0.08 | −1.00 | −0.42 |
| 134 | Draven | −0.81 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.33 |
| 135 | Ezreal | −0.81 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −0.23 |
| 136 | Seraphine | −0.81 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.32 |
| 137 | Swain | −0.81 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.32 |
| 138 | Twitch | −0.81 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.30 |
| 139 | Katarina | −0.81 | −1.00 | −1.00 | −1.00 | −0.06 | – | −0.43 |
| 140 | Yuumi | −0.81 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.32 |
| 141 | Kindred | −0.81 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.36 |
| 142 | Sona | −0.81 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −0.28 |
| 143 | Yunara | −0.81 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.45 |
| 144 | Vex | −0.81 | −1.00 | −1.00 | −1.00 | −0.02 | −1.00 | −0.21 |
| 145 | Tristana | −0.81 | −1.00 | −1.00 | −1.00 | −0.02 | −1.00 | −0.23 |
| 146 | Taliyah | −0.81 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.39 |
| 147 | Blitzcrank | −0.82 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | −0.38 |
| 148 | Akshan | −0.82 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | −0.48 |
| 149 | LeBlanc | −0.82 | −1.00 | −1.00 | −1.00 | −0.02 | −1.00 | −0.28 |
| 150 | Brand | −0.82 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | −0.49 |
| 151 | Nami | −0.82 | −0.99 | −1.00 | −1.00 | +0.03 | −1.00 | −0.51 |
| 152 | Aphelios | −0.82 | −1.00 | −1.00 | −1.00 | +0.09 | −1.00 | −0.64 |
| 153 | Senna | −0.82 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.55 |
| 154 | Soraka | −0.82 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | −0.34 |
| 155 | Varus | −0.82 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | −0.44 |
| 156 | Malzahar | −0.82 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −0.42 |
| 157 | Caitlyn | −0.82 | −1.00 | −1.00 | −1.00 | +0.09 | −1.00 | −0.67 |
| 158 | Zyra | −0.82 | −1.00 | −1.00 | −1.00 | −0.02 | −1.00 | −0.34 |
| 159 | Jhin | −0.82 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.55 |
| 160 | Smolder | −0.82 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.54 |
| 161 | Graves | −0.82 | −1.00 | −1.00 | −1.00 | +0.11 | −1.00 | −0.81 |
| 162 | Elise | −0.82 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | −0.69 |
| 163 | Viktor | −0.83 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | −0.43 |
| 164 | Syndra | −0.83 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | −0.61 |
| 165 | Nidalee | −0.83 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | −0.53 |
| 166 | Renata Glasc | −0.83 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | −0.76 |
| 167 | Thresh | −0.83 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −0.60 |
| 168 | Veigar | −0.83 | −1.00 | −1.00 | −1.00 | +0.00 | −1.00 | −0.64 |
| 169 | Kai'Sa | −0.83 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −0.67 |
| 170 | Pyke | −0.84 | −1.00 | −1.00 | −1.00 | −0.13 | −1.00 | −0.44 |
| 171 | Briar | −0.84 | −1.00 | −1.00 | −1.00 | −0.21 | – | −0.51 |
| 172 | Vladimir | −0.84 | −1.00 | −1.00 | −1.00 | −0.25 | −1.00 | −0.09 |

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
| 18 | Mel | +0.81 | 0.81 | 0.00 | range (attacks) |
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

# Counters to Fizz (patch 26.21)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Fizz: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Fizz wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Fizz --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Nilah | +0.85 | +1.00 | +1.00 | +1.00 | +0.39 | – | +0.17 |
| 2 | Kog'Maw | +0.85 | +1.00 | +1.00 | +1.00 | +0.37 | +1.00 | −0.12 |
| 3 | Vayne | +0.85 | +1.00 | +1.00 | +1.00 | +0.12 | +1.00 | +0.59 |
| 4 | Poppy | +0.84 | +1.00 | +1.00 | +1.00 | +0.18 | – | +0.51 |
| 5 | Udyr | +0.84 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | +0.69 |
| 6 | Shyvana | +0.84 | +1.00 | +1.00 | +1.00 | +0.12 | +1.00 | +0.34 |
| 7 | Trundle | +0.83 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | +0.74 |
| 8 | Yasuo | +0.83 | +1.00 | +1.00 | +1.00 | +0.12 | – | +0.57 |
| 9 | K'Sante | +0.82 | +1.00 | +1.00 | +1.00 | +0.17 | – | +0.30 |
| 10 | Gragas | +0.82 | +1.00 | +1.00 | +1.00 | +0.20 | – | +0.20 |
| 11 | Yorick | +0.82 | +1.00 | +1.00 | +1.00 | +0.01 | – | +0.72 |
| 12 | Nasus | +0.82 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | +0.56 |
| 13 | Gangplank | +0.82 | +1.00 | +1.00 | +1.00 | +0.08 | – | +0.45 |
| 14 | Tahm Kench | +0.82 | +1.00 | +1.00 | +1.00 | +0.20 | – | +0.09 |
| 15 | Garen | +0.81 | +1.00 | +1.00 | +1.00 | +0.17 | – | +0.11 |
| 16 | Rakan | +0.81 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.35 |
| 17 | Ivern | +0.81 | +1.00 | +1.00 | +1.00 | +0.20 | +1.00 | −0.37 |
| 18 | Riven | +0.81 | +1.00 | +1.00 | +1.00 | +0.12 | – | +0.23 |
| 19 | Camille | +0.81 | +1.00 | +1.00 | +1.00 | +0.03 | – | +0.42 |
| 20 | Jax | +0.81 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | +0.27 |
| 21 | Malphite | +0.80 | +1.00 | +1.00 | +1.00 | +0.07 | – | +0.27 |
| 22 | Yunara | +0.80 | +1.00 | +1.00 | +1.00 | +0.20 | +1.00 | −0.53 |
| 23 | Heimerdinger | +0.80 | +1.00 | +1.00 | +1.00 | +0.09 | +1.00 | −0.22 |
| 24 | Ornn | +0.80 | +1.00 | +1.00 | +1.00 | +0.17 | – | −0.09 |
| 25 | Shen | +0.80 | +1.00 | +1.00 | +1.00 | +0.07 | – | +0.19 |
| 26 | Nocturne | +0.80 | +1.00 | +1.00 | +1.00 | −0.11 | – | +0.74 |
| 27 | Olaf | +0.80 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | −0.08 |
| 28 | Dr. Mundo | +0.80 | +1.00 | +1.00 | +1.00 | +0.03 | – | +0.28 |
| 29 | Sion | +0.80 | +1.00 | +1.00 | +1.00 | −0.02 | – | +0.40 |
| 30 | Kayle | +0.80 | +1.00 | +1.00 | +0.99 | +0.07 | +1.00 | −0.26 |
| 31 | Diana | +0.79 | +1.00 | +1.00 | +1.00 | +0.03 | – | +0.21 |
| 32 | Zaahen | +0.79 | +1.00 | +1.00 | +1.00 | +0.11 | – | −0.05 |
| 33 | Mordekaiser | +0.79 | +1.00 | +1.00 | +1.00 | +0.01 | – | +0.23 |
| 34 | Yone | +0.79 | +1.00 | +1.00 | +1.00 | +0.02 | – | +0.20 |
| 35 | Pantheon | +0.79 | +1.00 | +1.00 | +1.00 | −0.01 | – | +0.27 |
| 36 | Rammus | +0.79 | +1.00 | +1.00 | +1.00 | −0.01 | – | +0.19 |
| 37 | Volibear | +0.79 | +1.00 | +1.00 | +1.00 | −0.11 | – | +0.48 |
| 38 | Graves | +0.78 | +1.00 | +1.00 | +1.00 | +0.11 | +1.00 | −0.66 |
| 39 | Viego | +0.78 | +1.00 | +1.00 | +1.00 | +0.06 | – | −0.08 |
| 40 | Kled | +0.78 | +1.00 | +1.00 | +1.00 | +0.03 | – | +0.01 |
| 41 | Gwen | +0.78 | +1.00 | +0.92 | +1.00 | +0.09 | – | +0.22 |
| 42 | Samira | +0.78 | +1.00 | +1.00 | +1.00 | +0.05 | +0.99 | −0.47 |
| 43 | Aphelios | +0.78 | +1.00 | +1.00 | +1.00 | +0.11 | +1.00 | −0.69 |
| 44 | Sett | +0.78 | +1.00 | +1.00 | +1.00 | +0.02 | – | +0.02 |
| 45 | Fiora | +0.78 | +1.00 | +1.00 | +1.00 | −0.14 | – | +0.49 |
| 46 | Tryndamere | +0.78 | +1.00 | +1.00 | +1.00 | −0.03 | – | +0.07 |
| 47 | Illaoi | +0.77 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | −0.23 |
| 48 | Lee Sin | +0.77 | +1.00 | +1.00 | +1.00 | −0.03 | – | −0.02 |
| 49 | Maokai | +0.77 | +1.00 | +1.00 | +1.00 | +0.01 | – | −0.16 |
| 50 | Xin Zhao | +0.77 | +1.00 | +1.00 | +1.00 | +0.04 | – | −0.24 |
| 51 | Gnar | +0.77 | +1.00 | +1.00 | +1.00 | +0.26 | +0.38 | −0.20 |
| 52 | Taric | +0.76 | +1.00 | +1.00 | +1.00 | −0.03 | – | −0.13 |
| 53 | Braum | +0.76 | +1.00 | +1.00 | +1.00 | −0.07 | – | −0.02 |
| 54 | Wukong | +0.76 | +1.00 | +1.00 | +1.00 | −0.09 | – | −0.08 |
| 55 | Bel'Veth | +0.76 | +1.00 | +1.00 | +0.94 | +0.14 | – | −0.49 |
| 56 | Darius | +0.76 | +1.00 | +1.00 | +1.00 | −0.04 | – | −0.22 |
| 57 | Renekton | +0.76 | +1.00 | +1.00 | +1.00 | −0.05 | – | −0.21 |
| 58 | Cho'Gath | +0.76 | +1.00 | +1.00 | +1.00 | −0.04 | – | −0.26 |
| 59 | Aatrox | +0.75 | +1.00 | +1.00 | +1.00 | +0.08 | – | −0.67 |
| 60 | Rek'Sai | +0.75 | +1.00 | +1.00 | +1.00 | −0.21 | – | +0.10 |
| 61 | Vi | +0.74 | +1.00 | +1.00 | +1.00 | −0.09 | – | −0.42 |
| 62 | Alistar | +0.74 | +1.00 | +1.00 | +1.00 | −0.13 | – | −0.32 |
| 63 | Rumble | +0.70 | +0.87 | +0.92 | +1.00 | −0.00 | – | −0.25 |
| 64 | Kayn | +0.69 | +1.00 | +0.68 | +1.00 | +0.10 | – | −0.28 |
| 65 | Zac | +0.66 | +0.62 | +1.00 | +0.97 | +0.00 | – | −0.07 |
| 66 | Aurora | +0.64 | +1.00 | +1.00 | +1.00 | +0.13 | −1.00 | +0.31 |
| 67 | Urgot | +0.62 | +1.00 | +1.00 | +1.00 | +0.24 | −1.00 | −0.34 |
| 68 | Elise | +0.62 | +1.00 | +1.00 | +1.00 | +0.12 | −1.00 | −0.06 |
| 69 | Lulu | +0.60 | +1.00 | +1.00 | +1.00 | +0.02 | −1.00 | +0.01 |
| 70 | Orianna | +0.60 | +1.00 | +1.00 | +1.00 | −0.01 | −1.00 | −0.01 |
| 71 | Jayce | +0.58 | +1.00 | +1.00 | +0.00 | +0.03 | – | +0.30 |
| 72 | Brand | +0.49 | +0.84 | +0.85 | +0.87 | +0.12 | −1.00 | −0.48 |
| 73 | Karma | +0.34 | +1.00 | +0.00 | +1.00 | +0.05 | −1.00 | −0.36 |
| 74 | Rengar | +0.31 | −1.00 | +1.00 | +1.00 | +0.41 | – | +0.38 |
| 75 | Rell | +0.29 | +1.00 | −1.00 | +1.00 | +0.01 | +1.00 | −0.20 |
| 76 | Ambessa | +0.27 | +1.00 | −1.00 | +1.00 | +0.22 | – | +0.18 |
| 77 | Milio | +0.25 | +1.00 | −1.00 | +0.67 | +0.30 | +0.95 | −0.48 |
| 78 | Anivia | +0.23 | +0.27 | +0.61 | +0.12 | −0.19 | +0.16 | −0.09 |
| 79 | Ekko | +0.21 | +1.00 | −1.00 | +1.00 | −0.11 | – | +0.11 |
| 80 | Corki | +0.12 | +1.00 | −1.00 | +1.00 | +0.28 | −1.00 | −0.54 |
| 81 | Teemo | +0.11 | −1.00 | +1.00 | +1.00 | −0.00 | −1.00 | +0.18 |
| 82 | Kalista | +0.05 | +0.00 | −1.00 | +1.00 | +0.13 | +1.00 | −0.45 |
| 83 | Singed | +0.02 | +0.02 | +0.01 | +0.05 | −0.03 | – | +0.12 |
| 84 | Morgana | +0.00 | −1.00 | +0.78 | +0.59 | +0.29 | −1.00 | −0.09 |
| 85 | Warwick | −0.03 | +0.00 | −1.00 | +1.00 | +0.08 | – | +0.26 |
| 86 | Kennen | −0.04 | +1.00 | +0.00 | −1.00 | +0.06 | −1.00 | −0.04 |
| 87 | Sejuani | −0.06 | −1.00 | +0.00 | +1.00 | −0.06 | – | +0.13 |
| 88 | Leona | −0.06 | −1.00 | +0.00 | +1.00 | −0.01 | – | −0.05 |
| 89 | Vex | −0.13 | +0.00 | −1.00 | +0.97 | +0.12 | −1.00 | +0.17 |
| 90 | Quinn | −0.13 | +0.95 | −1.00 | −0.95 | +0.04 | +1.00 | −0.71 |
| 91 | Master Yi | −0.14 | −1.00 | −1.00 | +1.00 | +0.09 | +1.00 | +0.95 |
| 92 | Jinx | −0.21 | −1.00 | +0.74 | −0.08 | −0.01 | −1.00 | −0.52 |
| 93 | Twisted Fate | −0.29 | +1.00 | −1.00 | −1.00 | +0.12 | −1.00 | −0.22 |
| 94 | Zilean | −0.30 | +1.00 | −1.00 | −1.00 | +0.10 | −1.00 | −0.22 |
| 95 | Nautilus | −0.30 | −1.00 | −1.00 | +1.00 | +0.13 | – | +0.14 |
| 96 | Hecarim | −0.32 | −1.00 | −1.00 | +1.00 | +0.06 | – | +0.13 |
| 97 | Ashe | −0.32 | −1.00 | −1.00 | +1.00 | +0.28 | −0.61 | −0.04 |
| 98 | Nidalee | −0.33 | +1.00 | −1.00 | −1.00 | −0.02 | −1.00 | −0.52 |
| 99 | Shaco | −0.35 | −1.00 | −1.00 | +1.00 | −0.05 | – | −0.15 |
| 100 | Varus | −0.36 | +0.80 | −1.00 | −1.00 | +0.04 | −1.00 | −0.26 |
| 101 | Lissandra | −0.37 | −1.00 | −0.04 | −1.00 | +0.02 | +0.98 | −0.16 |
| 102 | Bard | −0.38 | +0.81 | −1.00 | −1.00 | +0.04 | −1.00 | −0.69 |
| 103 | Ezreal | −0.39 | +0.83 | −1.00 | −1.00 | +0.02 | −1.00 | −0.96 |
| 104 | Kindred | −0.41 | −1.00 | −1.00 | +1.00 | +0.04 | −1.00 | −0.37 |
| 105 | Kai'Sa | −0.44 | −1.00 | −1.00 | +1.00 | −0.03 | −1.00 | −0.69 |
| 106 | Galio | −0.48 | −1.00 | +0.00 | −1.00 | +0.07 | – | +0.14 |
| 107 | Sylas | −0.48 | −1.00 | −0.04 | −1.00 | +0.23 | – | −0.14 |
| 108 | Jarvan IV | −0.54 | −1.00 | +0.00 | −1.00 | −0.26 | – | −0.02 |
| 109 | Smolder | −0.57 | −1.00 | +0.00 | −1.00 | +0.00 | −1.00 | −0.44 |
| 110 | Zeri | −0.59 | −1.00 | −1.00 | −1.00 | −0.01 | +1.00 | +0.31 |
| 111 | Sivir | −0.59 | −1.00 | −1.00 | −1.00 | +0.16 | +1.00 | −0.25 |
| 112 | Annie | −0.60 | −1.00 | −1.00 | +0.00 | +0.11 | −1.00 | −0.42 |
| 113 | Irelia | −0.62 | −0.50 | −1.00 | −1.00 | +0.13 | – | −0.05 |
| 114 | Ziggs | −0.67 | −0.50 | −1.00 | −1.00 | +0.11 | −1.00 | −0.25 |
| 115 | Tristana | −0.73 | −1.00 | −1.00 | −1.00 | −0.01 | +0.00 | −0.51 |
| 116 | Nunu & Willump | −0.74 | −1.00 | −1.00 | −1.00 | +0.24 | – | −0.02 |
| 117 | Kha'Zix | −0.76 | −1.00 | −1.00 | −1.00 | −0.04 | – | +0.38 |
| 118 | Amumu | −0.76 | −1.00 | −1.00 | −1.00 | +0.03 | – | +0.17 |
| 119 | Naafiri | −0.77 | −1.00 | −1.00 | −1.00 | +0.06 | – | +0.03 |
| 120 | Qiyana | −0.77 | −1.00 | −1.00 | −1.00 | −0.02 | – | +0.22 |
| 121 | Akali | −0.77 | −1.00 | −1.00 | −1.00 | +0.03 | – | +0.03 |
| 122 | Jhin | −0.77 | −1.00 | −1.00 | −1.00 | +0.06 | −0.64 | −0.32 |
| 123 | Kassadin | −0.78 | −1.00 | −1.00 | −1.00 | −0.05 | – | +0.21 |
| 124 | Locke | −0.78 | −1.00 | −1.00 | −1.00 | −0.02 | – | +0.01 |
| 125 | Lillia | −0.78 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | +0.16 |
| 126 | Fiddlesticks | −0.78 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | +0.14 |
| 127 | Vel'Koz | −0.78 | −1.00 | −1.00 | −1.00 | +0.15 | −1.00 | −0.09 |
| 128 | Zed | −0.79 | −1.00 | −1.00 | −1.00 | −0.11 | – | +0.14 |
| 129 | Skarner | −0.79 | −1.00 | −1.00 | −1.00 | −0.00 | – | −0.21 |
| 130 | Ahri | −0.79 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | −0.00 |
| 131 | Draven | −0.79 | −1.00 | −1.00 | −1.00 | +0.15 | −1.00 | −0.29 |
| 132 | Miss Fortune | −0.79 | −1.00 | −1.00 | −1.00 | +0.18 | −1.00 | −0.40 |
| 133 | Neeko | −0.80 | −1.00 | −1.00 | −1.00 | +0.15 | −1.00 | −0.34 |
| 134 | Xayah | −0.80 | −1.00 | −1.00 | −1.00 | +0.20 | −1.00 | −0.50 |
| 135 | Hwei | −0.80 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.14 |
| 136 | Sona | −0.80 | −1.00 | −1.00 | −1.00 | +0.09 | −1.00 | −0.26 |
| 137 | Yuumi | −0.80 | −1.00 | −1.00 | −1.00 | +0.13 | −1.00 | −0.43 |
| 138 | Malzahar | −0.80 | −1.00 | −1.00 | −1.00 | +0.09 | −1.00 | −0.30 |
| 139 | Akshan | −0.80 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | −0.23 |
| 140 | Ryze | −0.80 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.20 |
| 141 | Taliyah | −0.80 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.17 |
| 142 | Xerath | −0.80 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.16 |
| 143 | Lux | −0.80 | −1.00 | −1.00 | −1.00 | +0.10 | −1.00 | −0.41 |
| 144 | Cassiopeia | −0.80 | −1.00 | −1.00 | −1.00 | +0.10 | −1.00 | −0.40 |
| 145 | Caitlyn | −0.81 | −0.85 | −1.00 | −1.00 | −0.01 | −1.00 | −0.80 |
| 146 | Senna | −0.81 | −1.00 | −1.00 | −1.00 | +0.10 | −1.00 | −0.42 |
| 147 | Talon | −0.81 | −1.00 | −1.00 | −1.00 | −0.09 | – | −0.24 |
| 148 | Lucian | −0.81 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | −0.20 |
| 149 | Mel | −0.81 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.33 |
| 150 | Veigar | −0.81 | −1.00 | −1.00 | −1.00 | −0.02 | −1.00 | −0.14 |
| 151 | Blitzcrank | −0.81 | −1.00 | −1.00 | −1.00 | −0.12 | – | −0.24 |
| 152 | Seraphine | −0.81 | −1.00 | −1.00 | −1.00 | +0.17 | −1.00 | −0.79 |
| 153 | Evelynn | −0.82 | −1.00 | −1.00 | −1.00 | −0.18 | – | −0.13 |
| 154 | Zyra | −0.82 | −1.00 | −1.00 | −1.00 | +0.00 | −1.00 | −0.32 |
| 155 | Twitch | −0.82 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.44 |
| 156 | Zoe | −0.82 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | −0.23 |
| 157 | Katarina | −0.82 | −1.00 | −1.00 | −1.00 | −0.14 | – | −0.30 |
| 158 | Aurelion Sol | −0.82 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | −0.36 |
| 159 | Viktor | −0.82 | −1.00 | −1.00 | −1.00 | −0.00 | −1.00 | −0.40 |
| 160 | Syndra | −0.82 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | −0.30 |
| 161 | Briar | −0.82 | −1.00 | −1.00 | −1.00 | −0.14 | – | −0.34 |
| 162 | Nami | −0.82 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | −0.48 |
| 163 | Swain | −0.82 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | −0.40 |
| 164 | Renata Glasc | −0.82 | −1.00 | −1.00 | −1.00 | +0.14 | −1.00 | −0.84 |
| 165 | Soraka | −0.82 | −1.00 | −1.00 | −1.00 | +0.00 | −1.00 | −0.44 |
| 166 | Azir | −0.82 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | −0.38 |
| 167 | Karthus | −0.82 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | −0.29 |
| 168 | Pyke | −0.83 | −1.00 | −1.00 | −1.00 | −0.13 | – | −0.48 |
| 169 | Janna | −0.83 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | −0.68 |
| 170 | LeBlanc | −0.83 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | −0.42 |
| 171 | Thresh | −0.83 | −1.00 | −1.00 | −1.00 | +0.11 | −1.00 | −0.87 |
| 172 | Vladimir | −0.83 | −1.00 | −1.00 | −1.00 | −0.09 | −1.00 | −0.30 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Fizz's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Fizz's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Fizz` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Sivir (net +0.95)

- **0.48** spell shield: Spell Shield's spell shield blocks Fizz's Urchin Strike. Spell shield for 1.5 s, long enough to use ahead of Urchin Strike. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Fizz Q Urchin Strike)
- **0.40** spell shield: Spell Shield's spell shield blocks part of Fizz's Chum the Waters. Spell shield for 1.5 s, long enough to use ahead of Chum the Waters. A spell shield blocks only the first enemy ability that reaches it. Chum the Waters will not attach the lure to an enemy champion if they have a spell shield as well as against an enemy Malzahar with his Void Shift active (mitigation effect is consumed in both cases).
  - The area of effect for the eruption will be at the target's location at the time of the attachment being blocked; the target will intercept the lure without getting attached to it. (Sivir E Spell Shield → Fizz R Chum the Waters)
- **0.28** spell shield: Spell Shield's spell shield blocks Fizz's Seastone Trident. Spell shield for 1.5 s, long enough to use ahead of Seastone Trident. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Fizz W Seastone Trident)

#### 2. Vladimir (net +0.64)

- **0.80** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Fizz's Chum the Waters. Untargetable for 2 s, long enough to use ahead of Chum the Waters. (Vladimir W Sanguine Pool → Fizz R Chum the Waters)
- **0.50** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Fizz's Urchin Strike. Untargetable for 2 s, long enough to use ahead of Urchin Strike. (Vladimir W Sanguine Pool → Fizz Q Urchin Strike)
- **0.28** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Fizz's Seastone Trident. Untargetable for 2 s, long enough to use ahead of Seastone Trident. (Vladimir W Sanguine Pool → Fizz W Seastone Trident)
- Watch out: Playful makes Fizz untargetable, dodging Vladimir's Transfusion.

#### 3. Master Yi (net +0.62)

- **0.80** untargetable: Alpha Strike makes Master Yi untargetable, dodging Fizz's Chum the Waters. Untargetable for ?; Chum the Waters takes 1.25 s to land, enough to react. (Master Yi Q Alpha Strike → Fizz R Chum the Waters)
- **0.29** untargetable: Alpha Strike makes Master Yi untargetable, dodging Fizz's Urchin Strike. Untargetable for ?; Urchin Strike lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. (Master Yi Q Alpha Strike → Fizz Q Urchin Strike)
- **0.17** untargetable: Alpha Strike makes Master Yi untargetable, dodging Fizz's Seastone Trident. Untargetable for ?; Seastone Trident lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. (Master Yi Q Alpha Strike → Fizz W Seastone Trident)
- Watch out: Playful makes Fizz untargetable, dodging Master Yi's Alpha Strike.

#### 4. Kayle (net +0.59)

- **0.40** invulnerable: Divine Judgment makes Kayle invulnerable to Fizz's Chum the Waters (its crowd control still applies). Invulnerable for 2.5 s, long enough to use ahead of Chum the Waters. (Kayle R Divine Judgment → Fizz R Chum the Waters)
- **0.36** invulnerable: Divine Judgment makes Kayle invulnerable to Fizz's Urchin Strike. Invulnerable for 2.5 s, long enough to use ahead of Urchin Strike. (Kayle R Divine Judgment → Fizz Q Urchin Strike)
- **0.23** invulnerable: Divine Judgment makes Kayle invulnerable to Fizz's Seastone Trident. Invulnerable for 2.5 s, long enough to use ahead of Seastone Trident. (Kayle R Divine Judgment → Fizz W Seastone Trident)
- Watch out: Playful makes Fizz untargetable, dodging Kayle's Starfire Spellblade.

#### 5. Fiora (net +0.53)

- **0.90** parry: Riposte parries Fizz's Chum the Waters and stuns back. Parry for 0.75 s; Chum the Waters takes 1.25 s to land, enough to react. Negating Chum the Waters's immobilizing effect turns Riposte's slow into a stun (2 s). (Fiora W Riposte → Fizz R Chum the Waters)
- **0.30** parry: Riposte parries Fizz's Urchin Strike. Parry for 0.75 s; Urchin Strike lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. (Fiora W Riposte → Fizz Q Urchin Strike)
- **0.17** parry: Riposte parries Fizz's Seastone Trident. Parry for 0.75 s; Seastone Trident lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. (Fiora W Riposte → Fizz W Seastone Trident)
- Watch out: Playful makes Fizz untargetable, dodging Fiora's Riposte.

#### 6. Xayah (net +0.51)

- **0.70** untargetable: Featherstorm makes Xayah untargetable, dodging Fizz's Chum the Waters. Untargetable for 1.5 s, long enough to use ahead of Chum the Waters. (Xayah R Featherstorm → Fizz R Chum the Waters)
- **0.35** untargetable: Featherstorm makes Xayah untargetable, dodging Fizz's Urchin Strike. Untargetable for 1.5 s, long enough to use ahead of Urchin Strike. (Xayah R Featherstorm → Fizz Q Urchin Strike)
- **0.23** untargetable: Featherstorm makes Xayah untargetable, dodging Fizz's Seastone Trident. Untargetable for 1.5 s, long enough to use ahead of Seastone Trident. (Xayah R Featherstorm → Fizz W Seastone Trident)
- Watch out: Playful makes Fizz untargetable, dodging Xayah's Bladecaller.

#### 7. Gwen (net +0.44)

- **0.80** untargetable: Hallowed Mist makes Gwen untargetable, dodging Fizz's Chum the Waters. Untargetable for ?; Chum the Waters takes 1.25 s to land, enough to react. Does not destroy inbound projectiles for non-champion missiles but does so for champion missiles that attempt to pass through the mist, special cased to be targetable to turrets and monsters as well as enemies inside the mist. (Gwen W Hallowed Mist → Fizz R Chum the Waters)
- **0.29** untargetable: Hallowed Mist makes Gwen untargetable, dodging Fizz's Urchin Strike. Untargetable for ?; Urchin Strike lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. Does not destroy inbound projectiles for non-champion missiles but does so for champion missiles that attempt to pass through the mist, special cased to be targetable to turrets and monsters as well as enemies inside the mist. (Gwen W Hallowed Mist → Fizz Q Urchin Strike)
- **0.17** untargetable: Hallowed Mist makes Gwen untargetable, dodging Fizz's Seastone Trident. Untargetable for ?; Seastone Trident lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. Does not destroy inbound projectiles for non-champion missiles but does so for champion missiles that attempt to pass through the mist, special cased to be targetable to turrets and monsters as well as enemies inside the mist. (Gwen W Hallowed Mist → Fizz W Seastone Trident)
- Watch out: Playful makes Fizz untargetable, dodging Gwen's Needlework.

#### 8. Olaf (net +0.43)

- **0.80** cc immunity: Ragnarok makes Olaf immune to Fizz's Chum the Waters (airborne, slow). Immune for 3 s, long enough to use ahead of Chum the Waters. (Olaf R Ragnarok → Fizz R Chum the Waters)
- **0.09** cc immunity: Ragnarok makes Olaf immune to Fizz's Playful (slow). Immune for 3 s, long enough to use ahead of Playful. (Olaf R Ragnarok → Fizz E Playful)
- Watch out: Playful makes Fizz untargetable, dodging Olaf's Reckless Swing.

#### 9. Aurora (net +0.42)

- **0.70** untargetable: Between Worlds makes Aurora untargetable, dodging Fizz's Chum the Waters. Untargetable for 0.4 s; Chum the Waters takes 1.25 s to land, enough to react. Does not destroy inbound projectiles. (Aurora R Between Worlds → Fizz R Chum the Waters)
- **0.21** untargetable: Between Worlds makes Aurora untargetable, dodging Fizz's Urchin Strike. Untargetable for 0.4 s; Urchin Strike lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. Does not destroy inbound projectiles. (Aurora R Between Worlds → Fizz Q Urchin Strike)
- **0.14** range: Aurora's basic attacks reach 375 units farther than Fizz's (550 vs 175 attack range). Fizz closes the gap with Playful, Trickster, Urchin Strike. (Aurora basic attacks → Fizz basic attacks)
- Watch out: Playful makes Fizz untargetable, dodging Aurora's Between Worlds.

#### 10. Yuumi (net +0.32)

- **0.80** untargetable: You and Me! makes Yuumi untargetable, dodging Fizz's Chum the Waters. Untargetable for ?; Chum the Waters takes 1.25 s to land, enough to react. Does not destroy inbound projectiles, special cased to be targetable to turrets. (Yuumi W You and Me! → Fizz R Chum the Waters)
- **0.48** untargetable: You and Me! makes Yuumi untargetable, dodging Fizz's Urchin Strike. Untargetable for ?; Urchin Strike lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. Does not destroy inbound projectiles, special cased to be targetable to turrets. (Yuumi W You and Me! → Fizz Q Urchin Strike)
- **0.33** untargetable: You and Me! makes Yuumi untargetable, dodging Fizz's Seastone Trident. Untargetable for ?; Seastone Trident lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. Does not destroy inbound projectiles, special cased to be targetable to turrets. (Yuumi W You and Me! → Fizz W Seastone Trident)
- Watch out: Playful makes Fizz untargetable, dodging Yuumi's Final Chapter.

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Sivir | +0.95 | 0.95 | 0.00 |  |
| 2 | Vladimir | +0.64 | 1.20 | 0.56 |  |
| 3 | Master Yi | +0.62 | 1.21 | 0.59 |  |
| 4 | Kayle | +0.59 | 0.82 | 0.23 |  |
| 5 | Fiora | +0.53 | 1.10 | 0.57 |  |
| 6 | Xayah | +0.51 | 1.10 | 0.59 |  |
| 7 | Gwen | +0.44 | 0.99 | 0.55 |  |
| 8 | Olaf | +0.43 | 0.85 | 0.42 |  |
| 9 | Aurora | +0.42 | 0.99 | 0.57 |  |
| 10 | Yuumi | +0.32 | 1.25 | 0.93 |  |
| 11 | Zed | +0.30 | 0.84 | 0.54 |  |
| 12 | Bard | +0.29 | 1.20 | 0.91 |  |
| 13 | Udyr | +0.25 | 0.90 | 0.65 |  |
| 14 | Yunara | +0.18 | 0.18 | 0.00 |  |
| 15 | Lissandra | +0.16 | 1.17 | 1.01 |  |
| 16 | Sion | +0.11 | 0.85 | 0.74 |  |
| 17 | Twitch | +0.09 | 0.20 | 0.11 |  |
| 18 | Kai'Sa | +0.06 | 0.17 | 0.11 |  |
| 19 | Tryndamere | 0.00 | 0.00 | 0.00 |  |
| 20 | Gangplank | -0.02 | 0.70 | 0.72 |  |
| 21 | Morgana | -0.03 | 0.95 | 0.98 |  |
| 22 | Kalista | -0.03 | 0.69 | 0.72 |  |
| 23 | Vex | -0.06 | 0.64 | 0.70 |  |
| 24 | Jinx | -0.08 | 0.68 | 0.76 | dash stop (Flame Chompers!) |
| 25 | Rek'Sai | -0.12 | 1.05 | 1.17 |  |
| 26 | Kog'Maw | -0.19 | 0.12 | 0.31 |  |
| 27 | Nocturne | -0.20 | 0.91 | 1.11 |  |
| 28 | Samira | -0.20 | 0.53 | 0.73 | projectile block (Blade Whirl) |
| 29 | Dr. Mundo | -0.23 | 0.00 | 0.23 |  |
| 30 | Singed | -0.25 | 0.68 | 0.93 |  |
| 31 | Teemo | -0.25 | 0.59 | 0.84 |  |
| 32 | Kindred | -0.25 | 0.20 | 0.45 |  |
| 33 | Jax | -0.27 | 0.82 | 1.09 | attack dodge (Counter Strike) |
| 34 | Rengar | -0.29 | 0.71 | 1.00 |  |
| 35 | Nasus | -0.29 | 0.27 | 0.56 |  |
| 36 | Nidalee | -0.30 | 0.13 | 0.43 |  |
| 37 | Shaco | -0.31 | 0.94 | 1.25 |  |
| 38 | Cassiopeia | -0.32 | 0.77 | 1.09 |  |
| 39 | Zeri | -0.34 | 0.21 | 0.55 |  |
| 40 | Zilean | -0.34 | 0.15 | 0.49 |  |
| 41 | Kayn | -0.35 | 0.94 | 1.29 |  |
| 42 | Lulu | -0.35 | 0.42 | 0.77 |  |
| 43 | Milio | -0.36 | 0.34 | 0.70 |  |
| 44 | Malzahar | -0.37 | 0.82 | 1.19 |  |
| 45 | Braum | -0.40 | 0.40 | 0.80 | projectile block (Unbreakable) |
| 46 | Corki | -0.40 | 0.15 | 0.55 |  |
| 47 | Veigar | -0.41 | 0.57 | 0.98 |  |
| 48 | Garen | -0.42 | 0.32 | 0.74 |  |
| 49 | Taric | -0.42 | 0.00 | 0.42 |  |
| 50 | Warwick | -0.43 | 1.03 | 1.46 |  |
| 51 | Camille | -0.43 | 0.90 | 1.33 |  |
| 52 | Nilah | -0.43 | 0.61 | 1.04 | attack dodge (Jubilant Veil) |
| 53 | Viktor | -0.44 | 0.62 | 1.06 |  |
| 54 | Ahri | -0.45 | 0.60 | 1.05 |  |
| 55 | Mel | -0.45 | 0.53 | 0.98 | projectile block (Rebuttal) |
| 56 | Pantheon | -0.50 | 0.75 | 1.25 |  |
| 57 | Maokai | -0.51 | 1.03 | 1.54 |  |
| 58 | Zaahen | -0.51 | 0.83 | 1.34 |  |
| 59 | Twisted Fate | -0.52 | 0.19 | 0.71 |  |
| 60 | Yorick | -0.54 | 0.00 | 0.54 |  |
| 61 | Zoe | -0.55 | 0.15 | 0.70 |  |
| 62 | Rumble | -0.55 | 0.00 | 0.55 |  |
| 63 | Alistar | -0.57 | 0.68 | 1.25 |  |
| 64 | Yasuo | -0.57 | 0.40 | 0.97 | projectile block (Wind Wall) |
| 65 | Soraka | -0.57 | 0.13 | 0.70 |  |
| 66 | Smolder | -0.58 | 0.15 | 0.73 |  |
| 67 | Kled | -0.59 | 0.74 | 1.33 |  |
| 68 | Hwei | -0.60 | 0.66 | 1.26 | dash stop (Grim Visage) |
| 69 | Graves | -0.60 | 0.10 | 0.70 |  |
| 70 | Ashe | -0.62 | 0.18 | 0.80 |  |
| 71 | LeBlanc | -0.62 | 0.10 | 0.72 |  |
| 72 | Ezreal | -0.63 | 0.15 | 0.78 |  |
| 73 | Miss Fortune | -0.64 | 0.15 | 0.79 |  |
| 74 | Quinn | -0.65 | 0.17 | 0.82 |  |
| 75 | Illaoi | -0.66 | 0.08 | 0.74 |  |
| 76 | Evelynn | -0.67 | 0.94 | 1.61 |  |
| 77 | Kennen | -0.69 | 0.14 | 0.83 |  |
| 78 | Xin Zhao | -0.70 | 0.58 | 1.28 |  |
| 79 | Poppy | -0.71 | 0.69 | 1.40 | dash stop (Steadfast Presence), dash stop (Steadfast Presence) |
| 80 | Sylas | -0.71 | 0.00 | 0.71 |  |
| 81 | Akshan | -0.72 | 0.15 | 0.87 |  |
| 82 | Varus | -0.73 | 0.13 | 0.86 |  |
| 83 | Tristana | -0.74 | 0.18 | 0.92 |  |
| 84 | Sona | -0.75 | 0.19 | 0.94 |  |
| 85 | Karthus | -0.75 | 0.08 | 0.83 |  |
| 86 | Lillia | -0.76 | 0.04 | 0.80 |  |
| 87 | Renekton | -0.76 | 0.00 | 0.76 |  |
| 88 | Shen | -0.77 | 0.79 | 1.56 | attack block (Spirit's Refuge) |
| 89 | Jayce | -0.78 | 0.13 | 0.91 |  |
| 90 | Katarina | -0.78 | 0.00 | 0.78 |  |
| 91 | Skarner | -0.79 | 0.15 | 0.94 |  |
| 92 | Lee Sin | -0.80 | 0.00 | 0.80 |  |
| 93 | Kassadin | -0.82 | 0.00 | 0.82 |  |
| 94 | Karma | -0.83 | 0.10 | 0.93 |  |
| 95 | Aatrox | -0.83 | 0.00 | 0.83 |  |
| 96 | Heimerdinger | -0.84 | 0.21 | 1.05 |  |
| 97 | Vayne | -0.84 | 0.20 | 1.04 |  |
| 98 | Lux | -0.84 | 0.14 | 0.98 |  |
| 99 | Lucian | -0.85 | 0.16 | 1.01 |  |
| 100 | Annie | -0.85 | 0.11 | 0.96 |  |
| 101 | Azir | -0.86 | 0.12 | 0.98 |  |
| 102 | Kha'Zix | -0.86 | 0.00 | 0.86 |  |
| 103 | Draven | -0.87 | 0.17 | 1.04 |  |
| 104 | Brand | -0.89 | 0.10 | 0.99 |  |
| 105 | Elise | -0.90 | 0.15 | 1.05 |  |
| 106 | Orianna | -0.91 | 0.12 | 1.03 |  |
| 107 | Aphelios | -0.92 | 0.30 | 1.22 |  |
| 108 | Mordekaiser | -0.92 | 0.06 | 0.98 |  |
| 109 | Diana | -0.92 | 0.00 | 0.92 |  |
| 110 | Syndra | -0.94 | 0.10 | 1.04 |  |
| 111 | Bel'Veth | -0.94 | 0.00 | 0.94 |  |
| 112 | Wukong | -0.96 | 0.00 | 0.96 |  |
| 113 | Renata Glasc | -0.97 | 0.18 | 1.15 |  |
| 114 | Ivern | -0.97 | 0.08 | 1.05 |  |
| 115 | Sett | -0.97 | 0.08 | 1.05 |  |
| 116 | Yone | -0.99 | 0.36 | 1.35 |  |
| 117 | Gnar | -0.99 | 0.14 | 1.13 |  |
| 118 | Talon | -0.99 | 0.00 | 0.99 |  |
| 119 | Ziggs | -1.00 | 0.13 | 1.13 |  |
| 120 | Ambessa | -1.00 | 0.00 | 1.00 |  |
| 121 | Akali | -1.01 | 0.00 | 1.01 |  |
| 122 | Blitzcrank | -1.01 | 0.00 | 1.01 |  |
| 123 | Seraphine | -1.02 | 0.13 | 1.15 |  |
| 124 | Swain | -1.02 | 0.09 | 1.11 |  |
| 125 | Malphite | -1.03 | 0.26 | 1.29 |  |
| 126 | Anivia | -1.03 | 0.12 | 1.15 |  |
| 127 | Vel'Koz | -1.03 | 0.12 | 1.15 |  |
| 128 | Zyra | -1.03 | 0.12 | 1.15 |  |
| 129 | Darius | -1.03 | 0.00 | 1.03 |  |
| 130 | Trundle | -1.03 | 0.00 | 1.03 |  |
| 131 | Shyvana | -1.04 | 0.08 | 1.12 |  |
| 132 | Cho'Gath | -1.04 | 0.00 | 1.04 |  |
| 133 | Xerath | -1.05 | 0.12 | 1.17 |  |
| 134 | Irelia | -1.06 | 0.00 | 1.06 |  |
| 135 | Caitlyn | -1.07 | 0.18 | 1.25 |  |
| 136 | Aurelion Sol | -1.07 | 0.10 | 1.17 |  |
| 137 | Senna | -1.08 | 0.16 | 1.24 |  |
| 138 | Locke | -1.08 | 0.00 | 1.08 |  |
| 139 | Riven | -1.09 | 0.00 | 1.09 |  |
| 140 | Ryze | -1.10 | 0.11 | 1.21 |  |
| 141 | Amumu | -1.13 | 0.27 | 1.40 |  |
| 142 | Nami | -1.16 | 0.10 | 1.26 |  |
| 143 | Neeko | -1.16 | 0.10 | 1.26 |  |
| 144 | Hecarim | -1.16 | 0.08 | 1.24 |  |
| 145 | Urgot | -1.19 | 0.06 | 1.25 |  |
| 146 | Nautilus | -1.20 | 0.00 | 1.20 |  |
| 147 | Volibear | -1.21 | 0.08 | 1.29 |  |
| 148 | Rammus | -1.23 | 0.27 | 1.50 |  |
| 149 | Zac | -1.24 | 0.57 | 1.81 | dash stop (Stretching Strikes) |
| 150 | Ekko | -1.24 | 0.00 | 1.24 |  |
| 151 | Jhin | -1.25 | 0.13 | 1.38 |  |
| 152 | Nunu & Willump | -1.26 | 0.31 | 1.57 |  |
| 153 | Jarvan IV | -1.26 | 0.08 | 1.34 |  |
| 154 | Thresh | -1.26 | 0.08 | 1.34 |  |
| 155 | Janna | -1.27 | 0.17 | 1.44 |  |
| 156 | Leona | -1.33 | 0.00 | 1.33 |  |
| 157 | Rakan | -1.35 | 0.05 | 1.40 |  |
| 158 | Naafiri | -1.35 | 0.00 | 1.35 |  |
| 159 | Fiddlesticks | -1.36 | 0.08 | 1.44 |  |
| 160 | Vi | -1.46 | 0.08 | 1.54 |  |
| 161 | K'Sante | -1.47 | 0.16 | 1.63 |  |
| 162 | Ornn | -1.48 | 0.08 | 1.56 |  |
| 163 | Briar | -1.50 | 0.00 | 1.50 |  |
| 164 | Sejuani | -1.50 | 0.00 | 1.50 |  |
| 165 | Qiyana | -1.53 | 0.00 | 1.53 |  |
| 166 | Gragas | -1.55 | 0.00 | 1.55 |  |
| 167 | Pyke | -1.55 | 0.00 | 1.55 |  |
| 168 | Viego | -1.60 | 0.08 | 1.68 |  |
| 169 | Tahm Kench | -1.60 | 0.00 | 1.60 |  |
| 170 | Rell | -1.68 | 0.00 | 1.68 |  |
| 171 | Taliyah | -1.83 | 0.12 | 1.95 |  |
| 172 | Galio | -1.88 | 0.00 | 1.88 |  |

# Counters to Teemo (patch 26.21)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Teemo: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Teemo wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Teemo --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Yorick | +0.85 | +1.00 | +1.00 | +1.00 | +0.00 | +1.00 | +0.94 |
| 2 | Kayle | +0.83 | +1.00 | +1.00 | +1.00 | +0.33 | +1.00 | −0.47 |
| 3 | Yasuo | +0.82 | +0.98 | +0.99 | +0.98 | +0.03 | +0.99 | +0.60 |
| 4 | K'Sante | +0.82 | +1.00 | +1.00 | +1.00 | −0.08 | +1.00 | +0.62 |
| 5 | Malphite | +0.82 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.41 |
| 6 | Trundle | +0.82 | +1.00 | +1.00 | +1.00 | −0.21 | +1.00 | +0.94 |
| 7 | Annie | +0.81 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | +0.17 |
| 8 | Nasus | +0.81 | +1.00 | +1.00 | +1.00 | −0.10 | +1.00 | +0.58 |
| 9 | Poppy | +0.81 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | +0.27 |
| 10 | Sion | +0.81 | +1.00 | +1.00 | +0.98 | −0.14 | +1.00 | +0.72 |
| 11 | Jax | +0.81 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | +0.14 |
| 12 | Heimerdinger | +0.80 | +1.00 | +1.00 | +1.00 | +0.10 | – | +0.08 |
| 13 | Ashe | +0.79 | +1.00 | +1.00 | +1.00 | +0.00 | +1.00 | −0.12 |
| 14 | Dr. Mundo | +0.79 | +1.00 | +1.00 | +1.00 | −0.11 | +1.00 | +0.17 |
| 15 | Anivia | +0.79 | +1.00 | +0.99 | +1.00 | −0.12 | +1.00 | +0.23 |
| 16 | Renekton | +0.79 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | −0.09 |
| 17 | Yunara | +0.78 | +1.00 | +1.00 | +1.00 | +0.14 | – | −0.31 |
| 18 | Fiora | +0.78 | +1.00 | +1.00 | +1.00 | −0.21 | +1.00 | +0.27 |
| 19 | Cassiopeia | +0.78 | +1.00 | +1.00 | +1.00 | +0.03 | – | −0.04 |
| 20 | Vi | +0.77 | +1.00 | +1.00 | +1.00 | −0.15 | +1.00 | −0.07 |
| 21 | Zac | +0.77 | +1.00 | +1.00 | +1.00 | −0.17 | +1.00 | −0.03 |
| 22 | Malzahar | +0.77 | +1.00 | +1.00 | +1.00 | −0.03 | – | +0.01 |
| 23 | Warwick | +0.77 | +1.00 | +1.00 | +1.00 | −0.23 | +1.00 | +0.12 |
| 24 | Tryndamere | +0.77 | +1.00 | +1.00 | +1.00 | −0.20 | +1.00 | +0.00 |
| 25 | Fiddlesticks | +0.76 | +1.00 | +1.00 | +1.00 | −0.07 | – | −0.08 |
| 26 | Braum | +0.74 | +0.80 | +1.00 | +1.00 | −0.06 | +1.00 | +0.04 |
| 27 | Bel'Veth | +0.73 | +0.95 | +0.95 | +0.99 | −0.14 | +0.95 | −0.23 |
| 28 | Ivern | +0.72 | +1.00 | +1.00 | +1.00 | −0.19 | – | −0.57 |
| 29 | Volibear | +0.70 | +1.00 | +0.91 | +1.00 | −0.29 | +0.86 | −0.34 |
| 30 | Rengar | +0.65 | +1.00 | +1.00 | +1.00 | +0.33 | −1.00 | +0.08 |
| 31 | Tahm Kench | +0.59 | +0.74 | +0.64 | +0.87 | −0.10 | +0.85 | −0.03 |
| 32 | Lulu | +0.58 | +0.62 | +0.65 | +1.00 | +0.04 | – | −0.04 |
| 33 | Kog'Maw | +0.54 | +1.00 | +1.00 | +0.00 | −0.02 | – | −0.21 |
| 34 | Miss Fortune | +0.48 | +1.00 | +0.00 | +1.00 | −0.01 | – | −0.27 |
| 35 | Varus | +0.39 | +1.00 | −0.34 | +1.00 | −0.02 | – | −0.20 |
| 36 | Rammus | +0.38 | +1.00 | +1.00 | −1.00 | −0.26 | +1.00 | +0.29 |
| 37 | Udyr | +0.10 | +1.00 | −1.00 | +1.00 | −0.12 | −1.00 | +0.42 |
| 38 | Garen | +0.09 | +1.00 | −1.00 | +1.00 | −0.01 | −1.00 | −0.13 |
| 39 | Samira | +0.05 | −1.00 | +1.00 | +0.35 | +0.00 | – | −0.46 |
| 40 | Taric | −0.04 | −0.06 | −0.08 | +0.01 | −0.01 | −0.12 | +0.09 |
| 41 | Rumble | −0.08 | −1.00 | −0.25 | +0.89 | −0.07 | +0.50 | +0.21 |
| 42 | Maokai | −0.10 | −1.00 | +1.00 | −1.00 | −0.08 | +1.00 | +0.18 |
| 43 | Fizz | −0.11 | −1.00 | +1.00 | −1.00 | +0.00 | +1.00 | −0.18 |
| 44 | Sett | −0.12 | −1.00 | +1.00 | −1.00 | −0.10 | +1.00 | −0.14 |
| 45 | Sejuani | −0.19 | −1.00 | −0.98 | +1.00 | −0.03 | +1.00 | +0.16 |
| 46 | Orianna | −0.21 | +0.00 | +0.00 | −1.00 | +0.06 | – | +0.03 |
| 47 | Kayn | −0.24 | −0.42 | −0.30 | −0.04 | −0.18 | −0.30 | +0.14 |
| 48 | Amumu | −0.25 | −0.72 | −0.62 | +0.94 | −0.13 | −1.00 | +0.26 |
| 49 | Gragas | −0.26 | −1.00 | −0.50 | +1.00 | −0.05 | −1.00 | +0.41 |
| 50 | Jhin | −0.26 | +0.89 | −1.00 | −1.00 | +0.05 | – | −0.34 |
| 51 | Vel'Koz | −0.28 | −1.00 | −1.00 | +1.00 | +0.24 | – | +0.15 |
| 52 | Morgana | −0.29 | +0.24 | −0.35 | −1.00 | −0.06 | – | −0.54 |
| 53 | Zeri | −0.32 | −1.00 | −1.00 | +1.00 | +0.03 | – | +0.10 |
| 54 | Kled | −0.33 | +1.00 | −1.00 | −1.00 | −0.22 | −1.00 | +0.08 |
| 55 | Riven | −0.34 | +1.00 | −1.00 | −1.00 | −0.10 | −1.00 | −0.51 |
| 56 | Corki | −0.36 | −1.00 | −1.00 | +1.00 | −0.00 | – | −0.39 |
| 57 | Elise | −0.36 | −1.00 | −1.00 | +1.00 | −0.01 | – | −0.49 |
| 58 | Aphelios | −0.37 | −1.00 | −1.00 | +1.00 | −0.01 | – | −0.58 |
| 59 | Camille | −0.40 | −1.00 | −1.00 | +1.00 | −0.11 | −1.00 | +0.27 |
| 60 | Shen | −0.41 | −1.00 | −1.00 | +1.00 | −0.05 | −1.00 | −0.09 |
| 61 | Cho'Gath | −0.43 | −1.00 | −1.00 | +1.00 | −0.16 | −1.00 | −0.21 |
| 62 | Olaf | −0.47 | −1.00 | −1.00 | +1.00 | −0.37 | −1.00 | −0.37 |
| 63 | Brand | −0.48 | −0.95 | −0.71 | +0.02 | −0.00 | – | −0.48 |
| 64 | Swain | −0.49 | −0.97 | −0.97 | +0.25 | +0.03 | – | −0.26 |
| 65 | Karthus | −0.50 | −1.00 | +0.00 | −1.00 | −0.03 | – | +0.13 |
| 66 | Gnar | −0.52 | −1.00 | −1.00 | +0.49 | −0.06 | −1.00 | −0.17 |
| 67 | Jayce | −0.52 | −1.00 | −1.00 | +0.30 | +0.03 | −1.00 | +0.25 |
| 68 | Mordekaiser | −0.55 | −0.67 | −0.58 | −0.64 | −0.22 | −0.74 | −0.01 |
| 69 | Nautilus | −0.58 | −0.15 | −1.00 | −1.00 | −0.04 | −1.00 | +0.21 |
| 70 | Lee Sin | −0.63 | −1.00 | −1.00 | −1.00 | −0.10 | +1.00 | −0.27 |
| 71 | Gangplank | −0.64 | −1.00 | −1.00 | −1.00 | −0.30 | +1.00 | +0.06 |
| 72 | Hwei | −0.66 | −1.00 | −0.99 | −0.38 | −0.01 | – | −0.44 |
| 73 | Aurelion Sol | −0.71 | −1.00 | −1.00 | −1.00 | +0.44 | – | −0.05 |
| 74 | Ornn | −0.73 | −1.00 | −0.82 | −0.75 | −0.13 | −1.00 | −0.12 |
| 75 | Mel | −0.75 | −1.00 | −1.00 | −1.00 | +0.14 | – | +0.03 |
| 76 | Syndra | −0.77 | −1.00 | −1.00 | −1.00 | +0.07 | – | +0.03 |
| 77 | Master Yi | −0.77 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | +0.89 |
| 78 | Skarner | −0.77 | −1.00 | −1.00 | −1.00 | +0.09 | −1.00 | +0.37 |
| 79 | Xerath | −0.77 | −1.00 | −1.00 | −1.00 | +0.02 | – | +0.06 |
| 80 | Ahri | −0.77 | −1.00 | −1.00 | −1.00 | −0.03 | – | +0.18 |
| 81 | Karma | −0.77 | −1.00 | −1.00 | −1.00 | +0.04 | – | −0.06 |
| 82 | Vex | −0.78 | −1.00 | −1.00 | −1.00 | −0.04 | – | +0.17 |
| 83 | Janna | −0.78 | −1.00 | −1.00 | −1.00 | +0.02 | – | −0.05 |
| 84 | Ziggs | −0.78 | −1.00 | −1.00 | −1.00 | +0.10 | – | −0.34 |
| 85 | Aurora | −0.78 | −1.00 | −1.00 | −1.00 | −0.04 | – | +0.10 |
| 86 | Ryze | −0.78 | −1.00 | −1.00 | −1.00 | +0.01 | – | −0.10 |
| 87 | Azir | −0.78 | −1.00 | −1.00 | −1.00 | +0.01 | – | −0.14 |
| 88 | Nunu & Willump | −0.79 | −1.00 | −1.00 | −1.00 | +0.10 | −1.00 | −0.03 |
| 89 | Vayne | −0.79 | −1.00 | −1.00 | −1.00 | −0.05 | – | −0.01 |
| 90 | Lux | −0.79 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.16 |
| 91 | Nami | −0.79 | −1.00 | −1.00 | −1.00 | +0.03 | – | −0.28 |
| 92 | Rakan | −0.79 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | +0.34 |
| 93 | Taliyah | −0.79 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.17 |
| 94 | Sona | −0.79 | −1.00 | −1.00 | −1.00 | −0.00 | – | −0.20 |
| 95 | Sylas | −0.79 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | +0.32 |
| 96 | Kennen | −0.79 | −1.00 | −1.00 | −1.00 | −0.20 | – | +0.34 |
| 97 | Rek'Sai | −0.79 | −1.00 | −1.00 | −1.00 | −0.05 | −1.00 | +0.29 |
| 98 | Jinx | −0.79 | −1.00 | −1.00 | −1.00 | +0.08 | – | −0.50 |
| 99 | Twisted Fate | −0.79 | −1.00 | −1.00 | −1.00 | −0.03 | – | −0.19 |
| 100 | Zyra | −0.79 | −1.00 | −1.00 | −1.00 | −0.00 | – | −0.27 |
| 101 | Lissandra | −0.79 | −1.00 | −1.00 | −1.00 | −0.14 | – | +0.15 |
| 102 | Zoe | −0.79 | −1.00 | −1.00 | −1.00 | +0.02 | – | −0.36 |
| 103 | Jarvan IV | −0.80 | −1.00 | −1.00 | −1.00 | −0.09 | −1.00 | +0.35 |
| 104 | Zilean | −0.80 | −1.00 | −1.00 | −1.00 | −0.10 | – | −0.03 |
| 105 | Diana | −0.80 | −1.00 | −1.00 | −1.00 | +0.09 | −1.00 | −0.19 |
| 106 | Kassadin | −0.80 | −1.00 | −1.00 | −1.00 | −0.17 | −1.00 | +0.55 |
| 107 | Veigar | −0.80 | −1.00 | −1.00 | −1.00 | −0.05 | – | −0.21 |
| 108 | Kha'Zix | −0.80 | −1.00 | −1.00 | −1.00 | −0.12 | −1.00 | +0.41 |
| 109 | Neeko | −0.80 | −1.00 | −1.00 | −1.00 | −0.02 | – | −0.30 |
| 110 | Ezreal | −0.80 | −1.00 | −1.00 | −1.00 | −0.03 | – | −0.29 |
| 111 | Yuumi | −0.80 | −1.00 | −1.00 | −1.00 | −0.20 | – | +0.16 |
| 112 | Smolder | −0.80 | −1.00 | −1.00 | −1.00 | +0.01 | – | −0.48 |
| 113 | Draven | −0.80 | −1.00 | −1.00 | −1.00 | −0.04 | – | −0.34 |
| 114 | Senna | −0.80 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | −0.21 |
| 115 | Lucian | −0.80 | −1.00 | −1.00 | −1.00 | −0.15 | – | −0.02 |
| 116 | Naafiri | −0.80 | −1.00 | −1.00 | −1.00 | −0.02 | −1.00 | −0.04 |
| 117 | Xayah | −0.81 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.49 |
| 118 | Irelia | −0.81 | −0.98 | −1.00 | −1.00 | −0.03 | −1.00 | −0.17 |
| 119 | Graves | −0.81 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.51 |
| 120 | Soraka | −0.81 | −1.00 | −1.00 | −1.00 | −0.04 | – | −0.41 |
| 121 | Vladimir | −0.81 | −1.00 | −1.00 | −1.00 | −0.13 | – | −0.14 |
| 122 | LeBlanc | −0.81 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.51 |
| 123 | Kindred | −0.81 | −1.00 | −1.00 | −1.00 | −0.08 | – | −0.30 |
| 124 | Zed | −0.81 | −1.00 | −1.00 | −1.00 | −0.24 | −1.00 | +0.56 |
| 125 | Akshan | −0.81 | −1.00 | −1.00 | −1.00 | −0.07 | – | −0.35 |
| 126 | Nilah | −0.81 | −1.00 | −1.00 | −1.00 | −0.05 | −1.00 | −0.03 |
| 127 | Rell | −0.81 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.31 |
| 128 | Twitch | −0.81 | −1.00 | −1.00 | −1.00 | −0.08 | – | −0.34 |
| 129 | Qiyana | −0.81 | −1.00 | −1.00 | −1.00 | −0.17 | −1.00 | +0.30 |
| 130 | Lillia | −0.81 | −1.00 | −1.00 | −1.00 | −0.13 | −1.00 | +0.14 |
| 131 | Alistar | −0.81 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | −0.16 |
| 132 | Milio | −0.81 | −1.00 | −1.00 | −1.00 | +0.00 | – | −0.65 |
| 133 | Viktor | −0.81 | −1.00 | −1.00 | −1.00 | −0.06 | – | −0.47 |
| 134 | Hecarim | −0.82 | −1.00 | −1.00 | −1.00 | −0.13 | −1.00 | +0.09 |
| 135 | Nidalee | −0.82 | −1.00 | −1.00 | −1.00 | −0.06 | – | −0.49 |
| 136 | Seraphine | −0.82 | −1.00 | −1.00 | −1.00 | −0.05 | – | −0.54 |
| 137 | Talon | −0.82 | −1.00 | −1.00 | −1.00 | −0.15 | −1.00 | +0.13 |
| 138 | Galio | −0.82 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | −0.14 |
| 139 | Urgot | −0.82 | −1.00 | −1.00 | −1.00 | −0.05 | −1.00 | −0.24 |
| 140 | Renata Glasc | −0.82 | −1.00 | −1.00 | −1.00 | −0.05 | – | −0.60 |
| 141 | Sivir | −0.82 | −1.00 | −1.00 | −1.00 | −0.04 | – | −0.65 |
| 142 | Akali | −0.82 | −1.00 | −1.00 | −1.00 | −0.05 | −1.00 | −0.28 |
| 143 | Katarina | −0.82 | −1.00 | −1.00 | −1.00 | −0.11 | −1.00 | −0.12 |
| 144 | Pantheon | −0.82 | −1.00 | −1.00 | −1.00 | −0.11 | −1.00 | −0.11 |
| 145 | Caitlyn | −0.82 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.57 |
| 146 | Ekko | −0.82 | −1.00 | −1.00 | −1.00 | −0.21 | −1.00 | +0.14 |
| 147 | Blitzcrank | −0.82 | −1.00 | −1.00 | −1.00 | −0.16 | −1.00 | −0.02 |
| 148 | Leona | −0.83 | −1.00 | −1.00 | −1.00 | −0.17 | −1.00 | −0.03 |
| 149 | Locke | −0.83 | −1.00 | −1.00 | −1.00 | −0.16 | −1.00 | −0.08 |
| 150 | Quinn | −0.83 | −1.00 | −1.00 | −1.00 | −0.07 | – | −0.71 |
| 151 | Evelynn | −0.83 | −1.00 | −1.00 | −1.00 | −0.11 | −1.00 | −0.28 |
| 152 | Xin Zhao | −0.83 | −1.00 | −1.00 | −1.00 | −0.16 | −1.00 | −0.17 |
| 153 | Shaco | −0.83 | −1.00 | −1.00 | −1.00 | −0.17 | −1.00 | −0.15 |
| 154 | Yone | −0.84 | −1.00 | −1.00 | −1.00 | −0.24 | −0.95 | −0.11 |
| 155 | Kalista | −0.84 | −1.00 | −1.00 | −1.00 | −0.18 | – | −0.55 |
| 156 | Ambessa | −0.84 | −1.00 | −1.00 | −1.00 | −0.33 | −1.00 | +0.20 |
| 157 | Shyvana | −0.84 | −1.00 | −1.00 | −1.00 | −0.21 | −1.00 | −0.17 |
| 158 | Zaahen | −0.84 | −1.00 | −1.00 | −1.00 | −0.28 | −1.00 | −0.02 |
| 159 | Wukong | −0.84 | −1.00 | −1.00 | −1.00 | −0.41 | −1.00 | +0.34 |
| 160 | Kai'Sa | −0.85 | −1.00 | −1.00 | −1.00 | −0.16 | – | −0.74 |
| 161 | Thresh | −0.85 | −1.00 | −1.00 | −1.00 | −0.20 | – | −0.62 |
| 162 | Tristana | −0.85 | −1.00 | −1.00 | −1.00 | −0.10 | −1.00 | −0.62 |
| 163 | Nocturne | −0.85 | −1.00 | −1.00 | −1.00 | −0.27 | −1.00 | −0.12 |
| 164 | Darius | −0.85 | −1.00 | −1.00 | −1.00 | −0.21 | −1.00 | −0.29 |
| 165 | Bard | −0.85 | −1.00 | −1.00 | −1.00 | −0.31 | – | −0.41 |
| 166 | Viego | −0.86 | −1.00 | −1.00 | −1.00 | −0.21 | −1.00 | −0.48 |
| 167 | Singed | −0.86 | −1.00 | −1.00 | −1.00 | −0.43 | −1.00 | +0.17 |
| 168 | Illaoi | −0.86 | −1.00 | −1.00 | −1.00 | −0.28 | −1.00 | −0.27 |
| 169 | Gwen | −0.87 | −1.00 | −1.00 | −1.00 | −0.47 | −1.00 | −0.02 |
| 170 | Aatrox | −0.88 | −1.00 | −1.00 | −1.00 | −0.32 | −1.00 | −0.62 |
| 171 | Pyke | −0.89 | −1.00 | −1.00 | −1.00 | −0.41 | −1.00 | −0.47 |
| 172 | Briar | −0.89 | −1.00 | −1.00 | −1.00 | −0.48 | −1.00 | −0.37 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Teemo's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Teemo's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Teemo` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Vladimir (net +0.41)

- **0.55** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Teemo's Noxious Trap. Untargetable for 2 s, long enough to use ahead of Noxious Trap. (Vladimir W Sanguine Pool → Teemo R Noxious Trap)
- **0.30** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Teemo's Blinding Dart. Untargetable for 2 s, long enough to use ahead of Blinding Dart. (Vladimir W Sanguine Pool → Teemo Q Blinding Dart)
- Watch out: Blinding Dart's blind makes Vladimir's basic attacks miss for 3 s.

#### 2. Mel (net +0.40)

- **0.54** projectile block: Rebuttal blocks Teemo's Noxious Trap, a projectile. Rebuttal for 0.75 s; Noxious Trap takes 0.25 s to land, enough to react. (Mel W Rebuttal → Teemo R Noxious Trap)
- **0.30** projectile block: Rebuttal blocks Teemo's basic attacks, which are projectiles. Rebuttal lasts 0.75 s on a 26 s cooldown. (Mel W Rebuttal → Teemo basic attacks)
- **0.25** projectile block: Rebuttal blocks Teemo's Blinding Dart, a projectile. Rebuttal for 0.75 s; Blinding Dart takes 0.52 s to land, enough to react. (Mel W Rebuttal → Teemo Q Blinding Dart)
- Watch out: Blinding Dart's blind makes Mel's basic attacks miss for 3 s.

#### 3. Samira (net +0.34)

- **0.55** projectile block: Blade Whirl blocks Teemo's Noxious Trap, a projectile. Blade Whirl for 0.75 s; Noxious Trap takes 0.25 s to land, enough to react. (Samira W Blade Whirl → Teemo R Noxious Trap)
- **0.30** projectile block: Blade Whirl blocks Teemo's basic attacks, which are projectiles. Blade Whirl lasts 0.75 s on a 22 s cooldown. (Samira W Blade Whirl → Teemo basic attacks)
- **0.27** projectile block: Blade Whirl blocks Teemo's Blinding Dart, a projectile. Blade Whirl for 0.75 s; Blinding Dart takes 0.52 s to land, enough to react. (Samira W Blade Whirl → Teemo Q Blinding Dart)
- Watch out: Blinding Dart's blind makes Samira's basic attacks miss for 3 s.

#### 4. Yasuo (net +0.33)

- **0.55** projectile block: Wind Wall blocks Teemo's Noxious Trap, a projectile. Wind Wall for 4 s, long enough to use ahead of Noxious Trap. (Yasuo W Wind Wall → Teemo R Noxious Trap)
- **0.39** projectile block: Wind Wall blocks Teemo's basic attacks, which are projectiles. Wind Wall lasts 4 s on a 17 s cooldown. (Yasuo W Wind Wall → Teemo basic attacks)
- **0.29** projectile block: Wind Wall blocks Teemo's Blinding Dart, a projectile. Wind Wall for 4 s, long enough to use ahead of Blinding Dart. (Yasuo W Wind Wall → Teemo Q Blinding Dart)
- Watch out: Blinding Dart's blind makes Yasuo's basic attacks miss for 3 s.

#### 5. Fizz (net +0.25)

- **0.55** untargetable: Playful makes Fizz untargetable, dodging Teemo's Noxious Trap. Untargetable for 0.75 s; Noxious Trap takes 0.25 s to land, enough to react. (Fizz E Playful → Teemo R Noxious Trap)
- **0.42** untargetable: Playful makes Fizz untargetable, dodging Teemo's Blinding Dart. Untargetable for 0.75 s; Blinding Dart takes 0.52 s to land, enough to react. (Fizz E Playful → Teemo Q Blinding Dart)
- **0.08** reveal: Chum the Waters reveals Teemo through Guerrilla Warfare's stealth. (Fizz R Chum the Waters → Teemo I Guerrilla Warfare)
- Watch out: Blinding Dart's blind makes Fizz's basic attacks miss for 3 s.

#### 6. Braum (net +0.14)

- **0.55** projectile block: Unbreakable blocks Teemo's Noxious Trap, a projectile. Unbreakable for 4 s, long enough to use ahead of Noxious Trap. (Braum E Unbreakable → Teemo R Noxious Trap)
- **0.50** projectile block: Unbreakable blocks Teemo's basic attacks, which are projectiles. Unbreakable lasts 4 s on a 8 s cooldown. (Braum E Unbreakable → Teemo basic attacks)
- **0.42** projectile block: Unbreakable blocks Teemo's Blinding Dart, a projectile. Unbreakable for 4 s, long enough to use ahead of Blinding Dart. (Braum E Unbreakable → Teemo Q Blinding Dart)
- Watch out: Blinding Dart's blind makes Braum's basic attacks miss for 3 s.

#### 7. Yuumi (net +0.14)

- **0.55** untargetable: You and Me! makes Yuumi untargetable, dodging Teemo's Noxious Trap. Untargetable for ?; Noxious Trap takes 0.25 s to land, enough to react. Does not destroy inbound projectiles, special cased to be targetable to turrets. (Yuumi W You and Me! → Teemo R Noxious Trap)
- **0.45** untargetable: You and Me! makes Yuumi untargetable, dodging Teemo's Blinding Dart. Untargetable for ?; Blinding Dart takes 0.52 s to land, enough to react. Does not destroy inbound projectiles, special cased to be targetable to turrets. (Yuumi W You and Me! → Teemo Q Blinding Dart)
- Watch out: Blinding Dart's blind makes Yuumi's basic attacks miss for 3 s.

#### 8. Lissandra (net +0.13)

- **0.32** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Teemo's Noxious Trap. Untargetable for 2.5 s, long enough to use ahead of Noxious Trap. (Lissandra R Frozen Tomb → Teemo R Noxious Trap)
- **0.20** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Teemo's Blinding Dart. Untargetable for 2.5 s, long enough to use ahead of Blinding Dart. (Lissandra R Frozen Tomb → Teemo Q Blinding Dart)
- Watch out: Blinding Dart's blind makes Lissandra's basic attacks miss for 3 s.

#### 9. Maokai (net +0.05)

- **0.55** untargetable: Twisted Advance makes Maokai untargetable, dodging Teemo's Noxious Trap. Untargetable for 1.4 s; Noxious Trap takes 0.25 s to land, enough to react. (Maokai W Twisted Advance → Teemo R Noxious Trap)
- **0.37** untargetable: Twisted Advance makes Maokai untargetable, dodging Teemo's Blinding Dart. Untargetable for 1.4 s; Blinding Dart takes 0.52 s to land, enough to react. (Maokai W Twisted Advance → Teemo Q Blinding Dart)
- Watch out: Blinding Dart's blind makes Maokai's basic attacks miss for 3 s.

#### 10. Aurora (net +0.02)

- **0.30** untargetable: Between Worlds makes Aurora untargetable, dodging Teemo's Noxious Trap. Untargetable for 0.4 s; Noxious Trap takes 0.25 s to land, enough to react. Does not destroy inbound projectiles. (Aurora R Between Worlds → Teemo R Noxious Trap)
- **0.20** untargetable: Between Worlds makes Aurora untargetable, dodging Teemo's Blinding Dart. Untargetable for 0.4 s; Blinding Dart takes 0.52 s to land, enough to react. Does not destroy inbound projectiles. (Aurora R Between Worlds → Teemo Q Blinding Dart)
- Watch out: Blinding Dart's blind makes Aurora's basic attacks miss for 3 s.

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Vladimir | +0.41 | 0.70 | 0.29 |  |
| 2 | Mel | +0.40 | 0.75 | 0.35 | projectile block (Rebuttal) |
| 3 | Samira | +0.34 | 0.77 | 0.43 | projectile block (Blade Whirl) |
| 4 | Yasuo | +0.33 | 0.90 | 0.57 | projectile block (Wind Wall) |
| 5 | Fizz | +0.25 | 0.84 | 0.59 |  |
| 6 | Braum | +0.14 | 0.91 | 0.77 | projectile block (Unbreakable), projectile block (Unbreakable), projectile block (Unbreakable) |
| 7 | Yuumi | +0.14 | 0.78 | 0.64 |  |
| 8 | Lissandra | +0.13 | 0.42 | 0.29 |  |
| 9 | Maokai | +0.05 | 0.74 | 0.69 |  |
| 10 | Aurora | +0.02 | 0.40 | 0.38 |  |
| 11 | Morgana | +0.02 | 0.33 | 0.31 |  |
| 12 | Master Yi | -0.01 | 0.78 | 0.79 |  |
| 13 | Malzahar | -0.03 | 0.26 | 0.29 |  |
| 14 | Caitlyn | -0.04 | 0.43 | 0.47 |  |
| 15 | Lulu | -0.05 | 0.42 | 0.47 |  |
| 16 | Kayn | -0.06 | 0.44 | 0.50 |  |
| 17 | Bard | -0.08 | 0.42 | 0.50 |  |
| 18 | Gwen | -0.10 | 0.69 | 0.79 |  |
| 19 | Xayah | -0.10 | 0.40 | 0.50 |  |
| 20 | Fiora | -0.11 | 0.72 | 0.83 |  |
| 21 | Kayle | -0.11 | 0.43 | 0.54 |  |
| 22 | Tristana | -0.11 | 0.36 | 0.47 |  |
| 23 | Fiddlesticks | -0.13 | 0.16 | 0.29 |  |
| 24 | Karma | -0.13 | 0.16 | 0.29 |  |
| 25 | Zyra | -0.14 | 0.17 | 0.31 |  |
| 26 | Hwei | -0.14 | 0.16 | 0.30 |  |
| 27 | Evelynn | -0.15 | 0.42 | 0.57 |  |
| 28 | Annie | -0.15 | 0.14 | 0.29 |  |
| 29 | Anivia | -0.19 | 0.12 | 0.31 |  |
| 30 | Zed | -0.20 | 0.40 | 0.60 |  |
| 31 | Heimerdinger | -0.20 | 0.06 | 0.26 |  |
| 32 | LeBlanc | -0.21 | 0.08 | 0.29 |  |
| 33 | Rek'Sai | -0.23 | 0.44 | 0.67 |  |
| 34 | Thresh | -0.23 | 0.08 | 0.31 |  |
| 35 | Sivir | -0.24 | 0.42 | 0.66 |  |
| 36 | Varus | -0.25 | 0.10 | 0.35 |  |
| 37 | Senna | -0.27 | 0.16 | 0.43 |  |
| 38 | Vex | -0.27 | 0.08 | 0.35 |  |
| 39 | Swain | -0.27 | 0.00 | 0.27 |  |
| 40 | Ashe | -0.29 | 0.18 | 0.47 |  |
| 41 | Ahri | -0.29 | 0.00 | 0.29 |  |
| 42 | Aurelion Sol | -0.29 | 0.00 | 0.29 |  |
| 43 | Brand | -0.29 | 0.00 | 0.29 |  |
| 44 | Cassiopeia | -0.29 | 0.00 | 0.29 |  |
| 45 | Ivern | -0.29 | 0.00 | 0.29 |  |
| 46 | Nami | -0.29 | 0.00 | 0.29 |  |
| 47 | Neeko | -0.29 | 0.00 | 0.29 |  |
| 48 | Syndra | -0.29 | 0.00 | 0.29 |  |
| 49 | Kled | -0.31 | 0.34 | 0.65 |  |
| 50 | Kalista | -0.31 | 0.12 | 0.43 |  |
| 51 | Nidalee | -0.31 | 0.08 | 0.39 |  |
| 52 | Karthus | -0.31 | 0.00 | 0.31 |  |
| 53 | Ryze | -0.31 | 0.00 | 0.31 |  |
| 54 | Veigar | -0.31 | 0.00 | 0.31 |  |
| 55 | Yunara | -0.33 | 0.14 | 0.47 |  |
| 56 | Milio | -0.35 | 0.15 | 0.50 |  |
| 57 | Elise | -0.35 | 0.08 | 0.43 |  |
| 58 | Azir | -0.35 | 0.00 | 0.35 |  |
| 59 | Jhin | -0.35 | 0.00 | 0.35 |  |
| 60 | Orianna | -0.35 | 0.00 | 0.35 |  |
| 61 | Soraka | -0.35 | 0.00 | 0.35 |  |
| 62 | Taliyah | -0.35 | 0.00 | 0.35 |  |
| 63 | Vel'Koz | -0.35 | 0.00 | 0.35 |  |
| 64 | Xerath | -0.35 | 0.00 | 0.35 |  |
| 65 | Ziggs | -0.35 | 0.00 | 0.35 |  |
| 66 | Nocturne | -0.36 | 0.48 | 0.84 |  |
| 67 | Rammus | -0.36 | 0.36 | 0.72 |  |
| 68 | Jinx | -0.38 | 0.00 | 0.38 |  |
| 69 | Kennen | -0.38 | 0.00 | 0.38 |  |
| 70 | Kog'Maw | -0.38 | 0.00 | 0.38 |  |
| 71 | Lux | -0.38 | 0.00 | 0.38 |  |
| 72 | Seraphine | -0.38 | 0.00 | 0.38 |  |
| 73 | Akshan | -0.39 | 0.08 | 0.47 |  |
| 74 | Camille | -0.41 | 0.41 | 0.82 |  |
| 75 | Lee Sin | -0.41 | 0.16 | 0.57 |  |
| 76 | Urgot | -0.41 | 0.08 | 0.49 |  |
| 77 | Kai'Sa | -0.42 | 0.08 | 0.50 |  |
| 78 | Renata Glasc | -0.42 | 0.08 | 0.50 |  |
| 79 | Corki | -0.43 | 0.00 | 0.43 |  |
| 80 | Miss Fortune | -0.43 | 0.00 | 0.43 |  |
| 81 | Smolder | -0.43 | 0.00 | 0.43 |  |
| 82 | Zilean | -0.43 | 0.00 | 0.43 |  |
| 83 | Zoe | -0.43 | 0.00 | 0.43 |  |
| 84 | Sylas | -0.45 | 0.08 | 0.53 |  |
| 85 | Gnar | -0.45 | 0.00 | 0.45 |  |
| 86 | Lillia | -0.45 | 0.00 | 0.45 |  |
| 87 | Ambessa | -0.47 | 0.08 | 0.55 |  |
| 88 | Naafiri | -0.47 | 0.08 | 0.55 |  |
| 89 | Janna | -0.47 | 0.00 | 0.47 |  |
| 90 | Graves | -0.48 | 0.00 | 0.48 |  |
| 91 | Lucian | -0.50 | 0.00 | 0.50 |  |
| 92 | Quinn | -0.50 | 0.00 | 0.50 |  |
| 93 | Rakan | -0.50 | 0.00 | 0.50 |  |
| 94 | Yone | -0.50 | 0.00 | 0.50 |  |
| 95 | Shen | -0.51 | 0.36 | 0.87 |  |
| 96 | Warwick | -0.51 | 0.18 | 0.69 |  |
| 97 | Ezreal | -0.51 | 0.00 | 0.51 |  |
| 98 | Akali | -0.52 | 0.08 | 0.60 |  |
| 99 | Udyr | -0.54 | 0.34 | 0.88 |  |
| 100 | Aphelios | -0.54 | 0.06 | 0.60 |  |
| 101 | Ornn | -0.54 | 0.00 | 0.54 |  |
| 102 | Sona | -0.54 | 0.00 | 0.54 |  |
| 103 | Shaco | -0.55 | 0.42 | 0.97 |  |
| 104 | Galio | -0.56 | 0.00 | 0.56 |  |
| 105 | Jax | -0.57 | 0.38 | 0.95 |  |
| 106 | Twitch | -0.57 | 0.00 | 0.57 |  |
| 107 | Nilah | -0.58 | 0.33 | 0.91 |  |
| 108 | Jayce | -0.58 | 0.00 | 0.58 |  |
| 109 | Viktor | -0.58 | 0.00 | 0.58 |  |
| 110 | Zeri | -0.58 | 0.00 | 0.58 |  |
| 111 | Pantheon | -0.59 | 0.35 | 0.94 |  |
| 112 | Pyke | -0.59 | 0.00 | 0.59 |  |
| 113 | Qiyana | -0.60 | 0.00 | 0.60 |  |
| 114 | Draven | -0.62 | 0.00 | 0.62 |  |
| 115 | Hecarim | -0.62 | 0.00 | 0.62 |  |
| 116 | Irelia | -0.62 | 0.00 | 0.62 |  |
| 117 | Jarvan IV | -0.62 | 0.00 | 0.62 |  |
| 118 | Malphite | -0.63 | 0.24 | 0.87 |  |
| 119 | Kha'Zix | -0.65 | 0.00 | 0.65 |  |
| 120 | Kindred | -0.66 | 0.00 | 0.66 |  |
| 121 | Diana | -0.67 | 0.00 | 0.67 |  |
| 122 | Tahm Kench | -0.67 | 0.00 | 0.67 |  |
| 123 | Amumu | -0.69 | 0.00 | 0.69 |  |
| 124 | Poppy | -0.69 | 0.00 | 0.69 |  |
| 125 | Talon | -0.69 | 0.00 | 0.69 |  |
| 126 | Shyvana | -0.70 | 0.00 | 0.70 |  |
| 127 | Zaahen | -0.71 | 0.16 | 0.87 |  |
| 128 | Aatrox | -0.71 | 0.08 | 0.79 |  |
| 129 | Bel'Veth | -0.71 | 0.00 | 0.71 |  |
| 130 | Twisted Fate | -0.72 | 0.08 | 0.80 |  |
| 131 | Leona | -0.72 | 0.00 | 0.72 |  |
| 132 | Nautilus | -0.72 | 0.00 | 0.72 |  |
| 133 | Riven | -0.72 | 0.00 | 0.72 |  |
| 134 | K'Sante | -0.73 | 0.00 | 0.73 |  |
| 135 | Sejuani | -0.75 | 0.00 | 0.75 |  |
| 136 | Sion | -0.76 | 0.18 | 0.94 |  |
| 137 | Alistar | -0.76 | 0.13 | 0.89 |  |
| 138 | Vi | -0.76 | 0.08 | 0.84 |  |
| 139 | Briar | -0.77 | 0.08 | 0.85 |  |
| 140 | Sett | -0.77 | 0.08 | 0.85 |  |
| 141 | Katarina | -0.77 | 0.00 | 0.77 |  |
| 142 | Kassadin | -0.78 | 0.00 | 0.78 |  |
| 143 | Illaoi | -0.79 | 0.08 | 0.87 |  |
| 144 | Vayne | -0.80 | 0.00 | 0.80 |  |
| 145 | Viego | -0.80 | 0.00 | 0.80 |  |
| 146 | Gangplank | -0.85 | 0.21 | 1.06 |  |
| 147 | Skarner | -0.86 | 0.20 | 1.06 |  |
| 148 | Nunu & Willump | -0.86 | 0.17 | 1.03 |  |
| 149 | Zac | -0.86 | 0.08 | 0.94 |  |
| 150 | Tryndamere | -0.86 | 0.00 | 0.86 |  |
| 151 | Gragas | -0.87 | 0.00 | 0.87 |  |
| 152 | Mordekaiser | -0.89 | 0.13 | 1.02 |  |
| 153 | Xin Zhao | -0.90 | 0.20 | 1.10 |  |
| 154 | Nasus | -0.93 | 0.36 | 1.29 |  |
| 155 | Rengar | -0.96 | 0.40 | 1.36 |  |
| 156 | Ekko | -0.97 | 0.00 | 0.97 |  |
| 157 | Locke | -0.97 | 0.00 | 0.97 |  |
| 158 | Wukong | -1.00 | 0.00 | 1.00 |  |
| 159 | Olaf | -1.02 | 0.16 | 1.18 |  |
| 160 | Renekton | -1.02 | 0.00 | 1.02 |  |
| 161 | Garen | -1.03 | 0.28 | 1.31 |  |
| 162 | Singed | -1.03 | 0.00 | 1.03 |  |
| 163 | Cho'Gath | -1.06 | 0.00 | 1.06 |  |
| 164 | Rumble | -1.06 | 0.00 | 1.06 |  |
| 165 | Rell | -1.08 | 0.00 | 1.08 |  |
| 166 | Volibear | -1.09 | 0.00 | 1.09 |  |
| 167 | Taric | -1.13 | 0.00 | 1.13 |  |
| 168 | Darius | -1.21 | 0.00 | 1.21 |  |
| 169 | Trundle | -1.22 | 0.00 | 1.22 |  |
| 170 | Dr. Mundo | -1.26 | 0.00 | 1.26 |  |
| 171 | Yorick | -1.27 | 0.00 | 1.27 |  |
| 172 | Blitzcrank | -1.38 | 0.00 | 1.38 |  |

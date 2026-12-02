# Counters to Lillia (patch 26.23)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Lillia: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Lillia wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Lillia --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Rengar | +0.86 | +1.00 | +1.00 | +1.00 | +0.49 | +1.00 | −0.34 |
| 2 | K'Sante | +0.85 | +1.00 | +1.00 | +1.00 | +0.19 | +1.00 | +0.52 |
| 3 | Poppy | +0.85 | +1.00 | +1.00 | +1.00 | +0.17 | +1.00 | +0.40 |
| 4 | Kayle | +0.84 | +1.00 | +1.00 | +1.00 | +0.37 | +1.00 | −0.26 |
| 5 | Udyr | +0.84 | +1.00 | +1.00 | +1.00 | +0.13 | +1.00 | +0.34 |
| 6 | Master Yi | +0.83 | +1.00 | +1.00 | +1.00 | +0.03 | +1.00 | +0.59 |
| 7 | Jayce | +0.83 | +1.00 | +1.00 | +1.00 | +0.19 | +1.00 | +0.03 |
| 8 | Nilah | +0.83 | +1.00 | +1.00 | +1.00 | +0.24 | +1.00 | −0.17 |
| 9 | Pantheon | +0.82 | +1.00 | +1.00 | +1.00 | +0.10 | +1.00 | +0.12 |
| 10 | Kassadin | +0.82 | +1.00 | +1.00 | +1.00 | +0.06 | +1.00 | +0.18 |
| 11 | Xayah | +0.81 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | +0.32 |
| 12 | Shyvana | +0.81 | +1.00 | +1.00 | +1.00 | +0.13 | +1.00 | −0.11 |
| 13 | Gwen | +0.81 | +1.00 | +1.00 | +1.00 | +0.18 | +1.00 | −0.27 |
| 14 | Zeri | +0.81 | +1.00 | +1.00 | +1.00 | +0.05 | +1.00 | +0.07 |
| 15 | Miss Fortune | +0.81 | +1.00 | +1.00 | +1.00 | +0.12 | +1.00 | −0.16 |
| 16 | Fiora | +0.81 | +1.00 | +1.00 | +1.00 | +0.07 | +1.00 | −0.02 |
| 17 | Vayne | +0.80 | +1.00 | +1.00 | +1.00 | +0.06 | +1.00 | −0.08 |
| 18 | Twisted Fate | +0.80 | +1.00 | +1.00 | +1.00 | +0.07 | +1.00 | −0.15 |
| 19 | Teemo | +0.80 | +1.00 | +1.00 | +1.00 | +0.08 | +1.00 | −0.21 |
| 20 | Gragas | +0.80 | +1.00 | +1.00 | +1.00 | +0.07 | +1.00 | −0.17 |
| 21 | Tristana | +0.80 | +1.00 | +1.00 | +1.00 | +0.10 | +1.00 | −0.26 |
| 22 | Yorick | +0.80 | +1.00 | +1.00 | +1.00 | −0.10 | +1.00 | +0.33 |
| 23 | Sylas | +0.80 | +1.00 | +1.00 | +1.00 | +0.15 | +1.00 | −0.46 |
| 24 | Taric | +0.80 | +1.00 | +1.00 | +1.00 | +0.07 | +1.00 | −0.24 |
| 25 | Samira | +0.80 | +1.00 | +1.00 | +1.00 | +0.08 | +0.94 | −0.14 |
| 26 | Darius | +0.80 | +1.00 | +1.00 | +1.00 | +0.05 | +1.00 | −0.19 |
| 27 | Trundle | +0.80 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | +0.23 |
| 28 | Yunara | +0.80 | +1.00 | +1.00 | +1.00 | +0.11 | +1.00 | −0.38 |
| 29 | Kog'Maw | +0.79 | +1.00 | +1.00 | +1.00 | +0.08 | +1.00 | −0.41 |
| 30 | Lulu | +0.79 | +1.00 | +1.00 | +1.00 | +0.06 | +1.00 | −0.37 |
| 31 | Nocturne | +0.79 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | −0.01 |
| 32 | Riven | +0.79 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | −0.22 |
| 33 | Urgot | +0.79 | +1.00 | +1.00 | +1.00 | +0.13 | – | −0.17 |
| 34 | Aphelios | +0.79 | +1.00 | +1.00 | +1.00 | +0.11 | +1.00 | −0.55 |
| 35 | Yasuo | +0.79 | +1.00 | +1.00 | +0.95 | +0.09 | +0.91 | −0.08 |
| 36 | Jax | +0.79 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | −0.15 |
| 37 | Kled | +0.79 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | −0.20 |
| 38 | Orianna | +0.79 | +1.00 | +1.00 | +1.00 | +0.02 | +1.00 | −0.30 |
| 39 | Viego | +0.79 | +1.00 | +1.00 | +1.00 | +0.10 | +0.96 | −0.46 |
| 40 | Ashe | +0.79 | +1.00 | +1.00 | +1.00 | +0.05 | +1.00 | −0.44 |
| 41 | Smolder | +0.78 | +1.00 | +1.00 | +1.00 | +0.07 | +1.00 | −0.55 |
| 42 | Yone | +0.78 | +1.00 | +1.00 | +1.00 | +0.07 | +1.00 | −0.59 |
| 43 | Bel'Veth | +0.78 | +1.00 | +1.00 | +1.00 | +0.05 | +1.00 | −0.55 |
| 44 | Kalista | +0.78 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | −0.36 |
| 45 | Kindred | +0.78 | +1.00 | +1.00 | +1.00 | +0.03 | +1.00 | −0.58 |
| 46 | Nasus | +0.77 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | −0.47 |
| 47 | Rakan | +0.77 | +1.00 | +1.00 | +1.00 | −0.06 | – | +0.08 |
| 48 | Kai'Sa | +0.77 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | −0.54 |
| 49 | Gnar | +0.77 | +1.00 | +1.00 | +1.00 | +0.04 | +0.83 | −0.40 |
| 50 | Ivern | +0.77 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | −0.53 |
| 51 | Maokai | +0.77 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | −0.52 |
| 52 | Corki | +0.76 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | −0.52 |
| 53 | Graves | +0.76 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | −0.68 |
| 54 | Sion | +0.76 | +1.00 | +1.00 | +1.00 | +0.00 | +0.51 | +0.17 |
| 55 | Camille | +0.76 | +1.00 | +1.00 | +1.00 | −0.12 | +1.00 | −0.46 |
| 56 | Zilean | +0.76 | +0.91 | +0.91 | +1.00 | −0.02 | +1.00 | +0.14 |
| 57 | Quinn | +0.76 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | −0.74 |
| 58 | Xin Zhao | +0.69 | +1.00 | +1.00 | +1.00 | +0.01 | +0.05 | −0.28 |
| 59 | Aurora | +0.69 | +0.77 | +0.99 | +0.88 | +0.03 | +0.82 | −0.21 |
| 60 | Neeko | +0.66 | +1.00 | +1.00 | +0.68 | +0.04 | +0.37 | −0.34 |
| 61 | Dr. Mundo | +0.65 | +0.99 | +0.89 | +1.00 | −0.10 | −0.01 | −0.12 |
| 62 | Volibear | +0.61 | +1.00 | +1.00 | +1.00 | +0.00 | −0.74 | −0.23 |
| 63 | Fizz | +0.61 | +1.00 | +1.00 | +1.00 | −0.03 | −0.76 | −0.11 |
| 64 | Karma | +0.61 | +0.66 | +0.67 | +1.00 | −0.02 | +0.97 | −0.26 |
| 65 | Ezreal | +0.61 | +0.82 | +0.82 | +0.85 | −0.03 | +0.51 | −0.28 |
| 66 | Malphite | +0.61 | +1.00 | +1.00 | +1.00 | +0.06 | −1.00 | −0.01 |
| 67 | Ryze | +0.61 | +0.82 | +0.86 | +0.62 | +0.03 | +0.62 | −0.10 |
| 68 | Olaf | +0.60 | +1.00 | +1.00 | +1.00 | +0.00 | −0.86 | −0.23 |
| 69 | Lee Sin | +0.60 | +1.00 | +1.00 | +1.00 | +0.04 | −0.95 | −0.22 |
| 70 | Warwick | +0.60 | +1.00 | +1.00 | +1.00 | +0.10 | −1.00 | −0.38 |
| 71 | Diana | +0.59 | +1.00 | +1.00 | +1.00 | +0.06 | −1.00 | −0.29 |
| 72 | Gangplank | +0.59 | +1.00 | +1.00 | +1.00 | +0.04 | −1.00 | −0.25 |
| 73 | Zaahen | +0.59 | +1.00 | +1.00 | +1.00 | +0.11 | −1.00 | −0.45 |
| 74 | Tryndamere | +0.59 | +1.00 | +1.00 | +1.00 | +0.00 | −1.00 | −0.27 |
| 75 | Fiddlesticks | +0.58 | +1.00 | +1.00 | +1.00 | −0.07 | −1.00 | −0.18 |
| 76 | Renekton | +0.58 | +1.00 | +1.00 | +1.00 | −0.03 | −1.00 | −0.32 |
| 77 | Braum | +0.58 | +1.00 | +1.00 | +1.00 | −0.05 | −1.00 | −0.34 |
| 78 | Cho'Gath | +0.56 | +0.98 | +0.99 | +1.00 | −0.05 | −1.00 | −0.55 |
| 79 | Varus | +0.54 | +0.52 | +0.52 | +0.93 | +0.00 | +1.00 | −0.23 |
| 80 | Mordekaiser | +0.53 | +0.86 | +0.91 | +1.00 | −0.02 | −0.96 | −0.15 |
| 81 | Aatrox | +0.53 | +1.00 | +0.91 | +1.00 | −0.11 | −1.00 | −0.67 |
| 82 | Anivia | +0.45 | +0.70 | +0.70 | +0.50 | −0.09 | +0.20 | −0.08 |
| 83 | Leona | +0.44 | +0.79 | +0.79 | +0.88 | −0.08 | −1.00 | −0.31 |
| 84 | Elise | +0.42 | +0.33 | +1.00 | +1.00 | +0.07 | −1.00 | −0.45 |
| 85 | Akshan | +0.36 | +1.00 | +1.00 | −0.88 | −0.02 | +0.48 | −0.30 |
| 86 | Jarvan IV | +0.34 | +1.00 | −0.07 | +1.00 | +0.09 | −1.00 | −0.07 |
| 87 | Wukong | +0.33 | +1.00 | −0.04 | +1.00 | −0.19 | −1.00 | +0.43 |
| 88 | Garen | +0.33 | +1.00 | −0.10 | +1.00 | +0.15 | −1.00 | −0.33 |
| 89 | Illaoi | +0.28 | −0.26 | +0.21 | +1.00 | +0.07 | +1.00 | −0.36 |
| 90 | Rek'Sai | +0.28 | +1.00 | −0.18 | +1.00 | −0.02 | −1.00 | −0.49 |
| 91 | Skarner | +0.27 | +0.33 | +0.33 | +1.00 | +0.10 | −1.00 | −0.22 |
| 92 | Briar | +0.26 | −0.01 | −0.01 | +1.00 | −0.06 | +1.00 | −0.38 |
| 93 | Azir | +0.24 | +1.00 | +1.00 | −0.81 | −0.03 | −0.81 | −0.29 |
| 94 | Rammus | +0.23 | +1.00 | +1.00 | −0.89 | −0.08 | −1.00 | +0.28 |
| 95 | Swain | +0.22 | +0.75 | −0.36 | +0.28 | +0.08 | +0.75 | −0.41 |
| 96 | Vi | +0.21 | +1.00 | +1.00 | −0.87 | −0.02 | −1.00 | −0.21 |
| 97 | Singed | +0.21 | +1.00 | −0.50 | +1.00 | −0.03 | −1.00 | −0.32 |
| 98 | Ambessa | +0.20 | +1.00 | +1.00 | −1.00 | +0.05 | −1.00 | −0.16 |
| 99 | Galio | +0.20 | +0.03 | +0.29 | +1.00 | +0.12 | −0.99 | −0.06 |
| 100 | Ziggs | +0.19 | +1.00 | +0.90 | −1.00 | +0.22 | −1.00 | −0.39 |
| 101 | Irelia | +0.18 | +0.13 | +0.35 | +0.80 | +0.11 | −1.00 | −0.22 |
| 102 | Lucian | +0.15 | −0.39 | −0.14 | +1.00 | −0.07 | +1.00 | −0.15 |
| 103 | Tahm Kench | +0.11 | +0.21 | +0.21 | +0.08 | +0.09 | −0.07 | −0.28 |
| 104 | Jinx | +0.11 | +0.09 | +0.09 | +0.02 | +0.04 | +0.87 | −0.63 |
| 105 | Milio | +0.11 | +0.49 | +0.47 | −0.78 | +0.21 | +0.21 | −0.58 |
| 106 | Kayn | +0.08 | +0.07 | +0.39 | +0.41 | +0.00 | −1.00 | −0.24 |
| 107 | Alistar | +0.08 | +1.00 | −0.98 | +1.00 | −0.09 | −1.00 | −0.22 |
| 108 | Vel'Koz | +0.07 | −0.42 | −0.42 | +0.94 | +0.23 | +0.69 | −0.22 |
| 109 | Morgana | −0.01 | +0.11 | +0.11 | +0.14 | +0.07 | −0.97 | −0.12 |
| 110 | Cassiopeia | −0.05 | −0.60 | −0.78 | +0.99 | +0.09 | +0.99 | −0.26 |
| 111 | Brand | −0.13 | −0.13 | −0.19 | −0.07 | +0.00 | −0.13 | −0.49 |
| 112 | Sivir | −0.15 | −0.10 | −0.16 | −0.84 | −0.00 | +0.98 | −0.21 |
| 113 | Caitlyn | −0.21 | +0.08 | +0.11 | −0.78 | +0.04 | −0.78 | −0.59 |
| 114 | Zac | −0.23 | −0.08 | −0.08 | −0.38 | +0.09 | −0.98 | −0.53 |
| 115 | Kennen | −0.26 | −0.80 | −0.50 | +0.90 | −0.02 | −1.00 | −0.14 |
| 116 | Sett | −0.27 | −0.87 | +0.99 | −0.87 | −0.05 | −1.00 | −0.25 |
| 117 | Twitch | −0.32 | +0.00 | −0.14 | −1.00 | +0.09 | −0.85 | −0.26 |
| 118 | Hwei | −0.34 | −0.91 | −0.93 | +0.87 | −0.05 | −0.35 | −0.30 |
| 119 | Ornn | −0.34 | −0.78 | +0.57 | −1.00 | +0.14 | −1.00 | −0.27 |
| 120 | Heimerdinger | −0.38 | −1.00 | −1.00 | +1.00 | +0.18 | −1.00 | −0.10 |
| 121 | Rumble | −0.40 | −0.90 | −0.90 | +0.89 | −0.03 | −1.00 | −0.38 |
| 122 | Ekko | −0.41 | −0.85 | −1.00 | +1.00 | −0.15 | −1.00 | −0.40 |
| 123 | Evelynn | −0.44 | −0.28 | −0.28 | −1.00 | +0.20 | −1.00 | −0.64 |
| 124 | Jhin | −0.49 | −0.79 | −0.79 | −0.50 | +0.01 | +0.29 | −0.48 |
| 125 | Draven | −0.50 | −0.86 | −0.44 | −0.83 | +0.05 | +0.09 | −0.44 |
| 126 | Zed | −0.50 | +0.05 | −0.96 | −0.91 | −0.12 | −1.00 | +0.43 |
| 127 | Nidalee | −0.54 | −0.44 | −0.44 | −0.89 | −0.06 | −1.00 | −0.59 |
| 128 | Rell | −0.55 | −1.00 | +0.01 | −1.00 | +0.09 | −1.00 | −0.41 |
| 129 | Shaco | −0.57 | −1.00 | +0.03 | −0.98 | −0.04 | −1.00 | −0.44 |
| 130 | Mel | −0.59 | −0.86 | −0.89 | −1.00 | +0.13 | +0.37 | −0.17 |
| 131 | Lux | −0.71 | −1.00 | −1.00 | −0.73 | +0.04 | −0.53 | −0.26 |
| 132 | Nautilus | −0.72 | −0.64 | −1.00 | −1.00 | +0.04 | −1.00 | −0.26 |
| 133 | Annie | −0.73 | −1.00 | −1.00 | −1.00 | +0.06 | −0.34 | −0.18 |
| 134 | Aurelion Sol | −0.74 | −1.00 | −1.00 | −1.00 | +0.44 | −1.00 | −0.10 |
| 135 | Syndra | −0.76 | −1.00 | −0.86 | −1.00 | +0.04 | −0.95 | −0.20 |
| 136 | Ahri | −0.76 | −1.00 | −0.94 | −1.00 | +0.03 | −0.95 | +0.20 |
| 137 | Vex | −0.78 | −0.95 | −0.95 | −1.00 | −0.04 | −1.00 | +0.02 |
| 138 | Amumu | −0.79 | −0.96 | −0.96 | −1.00 | −0.02 | −1.00 | −0.09 |
| 139 | LeBlanc | −0.79 | −1.00 | −0.97 | −0.87 | −0.05 | −0.97 | −0.38 |
| 140 | Shen | −0.79 | −1.00 | −1.00 | −1.00 | +0.09 | −1.00 | −0.10 |
| 141 | Taliyah | −0.80 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.19 |
| 142 | Lissandra | −0.80 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −0.05 |
| 143 | Bard | −0.80 | −1.00 | −0.98 | −1.00 | +0.04 | −1.00 | −0.31 |
| 144 | Sejuani | −0.80 | −1.00 | −1.00 | −0.95 | −0.03 | −1.00 | −0.19 |
| 145 | Sona | −0.81 | −1.00 | −1.00 | −1.00 | −0.02 | −1.00 | −0.06 |
| 146 | Janna | −0.81 | −1.00 | −0.99 | −1.00 | +0.04 | −1.00 | −0.32 |
| 147 | Blitzcrank | −0.81 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | −0.20 |
| 148 | Kha'Zix | −0.81 | −1.00 | −1.00 | −1.00 | −0.11 | −1.00 | +0.16 |
| 149 | Hecarim | −0.81 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.30 |
| 150 | Naafiri | −0.81 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | −0.17 |
| 151 | Qiyana | −0.81 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −0.33 |
| 152 | Zyra | −0.81 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −0.30 |
| 153 | Nunu & Willump | −0.81 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.40 |
| 154 | Senna | −0.82 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.46 |
| 155 | Veigar | −0.82 | −1.00 | −1.00 | −1.00 | −0.00 | −1.00 | −0.38 |
| 156 | Nami | −0.82 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | −0.28 |
| 157 | Renata Glasc | −0.82 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.51 |
| 158 | Zoe | −0.82 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | −0.40 |
| 159 | Thresh | −0.82 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | −0.35 |
| 160 | Karthus | −0.82 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | −0.33 |
| 161 | Malzahar | −0.82 | −1.00 | −1.00 | −1.00 | −0.06 | −1.00 | −0.31 |
| 162 | Locke | −0.83 | −0.98 | −0.98 | −1.00 | −0.08 | −1.00 | −0.48 |
| 163 | Seraphine | −0.83 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | −0.50 |
| 164 | Xerath | −0.83 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | −0.45 |
| 165 | Viktor | −0.84 | −1.00 | −1.00 | −1.00 | −0.05 | −1.00 | −0.64 |
| 166 | Akali | −0.84 | −1.00 | −1.00 | −1.00 | −0.13 | −1.00 | −0.40 |
| 167 | Pyke | −0.84 | −1.00 | −1.00 | −1.00 | −0.15 | −1.00 | −0.35 |
| 168 | Katarina | −0.84 | −1.00 | −1.00 | −1.00 | −0.15 | −1.00 | −0.36 |
| 169 | Soraka | −0.84 | −0.99 | −1.00 | −1.00 | −0.11 | −1.00 | −0.58 |
| 170 | Talon | −0.84 | −1.00 | −1.00 | −1.00 | −0.11 | −1.00 | −0.51 |
| 171 | Yuumi | −0.85 | −1.00 | −1.00 | −1.00 | −0.13 | −1.00 | −0.51 |
| 172 | Vladimir | −0.85 | −1.00 | −1.00 | −1.00 | −0.23 | −1.00 | −0.31 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Lillia's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Lillia's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Lillia` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Mel (net +1.03)

- **0.80** projectile block: Rebuttal blocks Lillia's Lilting Lullaby, a projectile. Rebuttal for ?; Lilting Lullaby takes 0.4 s to land, enough to react. (Mel W Rebuttal → Lillia R Lilting Lullaby)
- **0.16** projectile block: Rebuttal blocks part of Lillia's Swirlseed, a projectile. Rebuttal for ?; Swirlseed takes 0.54 s to land, enough to react. Only part of the ability is a projectile. Swirlseed's origin is determined from Lillia's position at the start of cast, the rolling direction is determined from Lillia's position at the end of cast (when the projectile is created, not when the seed starts rolling). Projectile destroying effects will still make the rolling seed detonate upon colliding with them, but not when the initial arcing missile is destroyed.
  - If Unbreakable blocks the initial projectile, it is destroyed and deals 0 damage to him, as well as not triggering the cone-shaped area of effect. (Mel W Rebuttal → Lillia E Swirlseed)
- **0.15** range: Mel's basic attacks reach 225 units farther than Lillia's (550 vs 325 attack range). Lillia closes the gap with Watch Out! Eep!. (Mel basic attacks → Lillia basic attacks)

#### 2. Samira (net +1.02)

- **0.80** projectile block: Blade Whirl blocks Lillia's Lilting Lullaby, a projectile. Blade Whirl for 0.75 s; Lilting Lullaby takes 0.4 s to land, enough to react. (Samira W Blade Whirl → Lillia R Lilting Lullaby)
- **0.16** projectile block: Blade Whirl blocks part of Lillia's Swirlseed, a projectile. Blade Whirl for 0.75 s; Swirlseed takes 0.54 s to land, enough to react. Only part of the ability is a projectile. Swirlseed's origin is determined from Lillia's position at the start of cast, the rolling direction is determined from Lillia's position at the end of cast (when the projectile is created, not when the seed starts rolling). Projectile destroying effects will still make the rolling seed detonate upon colliding with them, but not when the initial arcing missile is destroyed.
  - If Unbreakable blocks the initial projectile, it is destroyed and deals 0 damage to him, as well as not triggering the cone-shaped area of effect. (Samira W Blade Whirl → Lillia E Swirlseed)
- **0.14** range: Samira's basic attacks reach 175 units farther than Lillia's (500 vs 325 attack range). Lillia closes the gap with Watch Out! Eep!. (Samira basic attacks → Lillia basic attacks)

#### 3. Aurora (net +1.00)

- **0.80** untargetable: Between Worlds makes Aurora untargetable, dodging Lillia's Lilting Lullaby. Untargetable for 0.4 s; Lilting Lullaby takes 0.4 s to land, enough to react. Does not destroy inbound projectiles. (Aurora R Between Worlds → Lillia R Lilting Lullaby)
- **0.16** range: Aurora's basic attacks reach 225 units farther than Lillia's (550 vs 325 attack range). Lillia closes the gap with Watch Out! Eep!. (Aurora basic attacks → Lillia basic attacks)
- **0.08** cc immunity: Between Worlds is displacement immune, ignoring Lillia's Lilting Lullaby (sleep) during it. Only during Between Worlds (0.4 s). (Aurora R Between Worlds → Lillia R Lilting Lullaby)

#### 4. Lissandra (net +0.99)

- **0.80** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Lillia's Lilting Lullaby. Untargetable for 2.5 s, long enough to use ahead of Lilting Lullaby. (Lissandra R Frozen Tomb → Lillia R Lilting Lullaby)
- **0.14** dash stop: Frozen Tomb's knockdown can stop Lillia's Watch Out! Eep! mid-dash. Must land during the dash. Fails if the dashing unit is crowd control immune, displacement immune, untargetable or spell shielded. (Lissandra R Frozen Tomb → Lillia W Watch Out! Eep!)
- **0.12** range: Lissandra's basic attacks reach 225 units farther than Lillia's (550 vs 325 attack range). Lillia closes the gap with Watch Out! Eep!. (Lissandra basic attacks → Lillia basic attacks)

#### 5. Xayah (net +0.99)

- **0.80** untargetable: Featherstorm makes Xayah untargetable, dodging Lillia's Lilting Lullaby. Untargetable for 1.5 s, long enough to use ahead of Lilting Lullaby. (Xayah R Featherstorm → Lillia R Lilting Lullaby)
- **0.19** range: Xayah's basic attacks reach 200 units farther than Lillia's (525 vs 325 attack range). Lillia closes the gap with Watch Out! Eep!. (Xayah basic attacks → Lillia basic attacks)

#### 6. Bard (net +0.97)

- **0.80** untargetable: Tempered Fate makes Bard untargetable, dodging Lillia's Lilting Lullaby. Untargetable for 2.5 s, long enough to use ahead of Lilting Lullaby. (Bard R Tempered Fate → Lillia R Lilting Lullaby)
- **0.17** range: Bard's basic attacks reach 175 units farther than Lillia's (500 vs 325 attack range). Lillia closes the gap with Watch Out! Eep!. (Bard basic attacks → Lillia basic attacks)

#### 7. Morgana (net +0.92)

- **0.80** cc immunity: Black Shield makes Morgana immune to Lillia's Lilting Lullaby (sleep, slow, drowsy). Immune for 5 s, long enough to use ahead of Lilting Lullaby. (Morgana E Black Shield → Lillia R Lilting Lullaby)
- **0.10** cc immunity: Black Shield makes Morgana immune to Lillia's Swirlseed (slow). Immune for 5 s, long enough to use ahead of Swirlseed. (Morgana E Black Shield → Lillia E Swirlseed)
- **0.07** range: Morgana's basic attacks reach 125 units farther than Lillia's (450 vs 325 attack range). Lillia closes the gap with Watch Out! Eep!. (Morgana basic attacks → Lillia basic attacks)

#### 8. Milio (net +0.89)

- **0.58** cleanse: Breath of Life cleanses Lillia's Lilting Lullaby (sleep, slow, drowsy) after it lands. 130 s cooldown; usable while crowd controlled. (Milio R Breath of Life → Lillia R Lilting Lullaby)
- **0.22** tenacity: Breath of Life's 65% tenacity shortens Lillia's Lilting Lullaby (sleep, slow). Breath of Life lasts 3 s on a 130 s cooldown. (Milio R Breath of Life → Lillia R Lilting Lullaby)
- **0.19** range: Milio's basic attacks reach 200 units farther than Lillia's (525 vs 325 attack range). Lillia closes the gap with Watch Out! Eep!. (Milio basic attacks → Lillia basic attacks)

#### 9. Yasuo (net +0.85)

- **0.80** projectile block: Wind Wall blocks Lillia's Lilting Lullaby, a projectile. Wind Wall for 4 s, long enough to use ahead of Lilting Lullaby. (Yasuo W Wind Wall → Lillia R Lilting Lullaby)
- **0.19** projectile block: Wind Wall blocks part of Lillia's Swirlseed, a projectile. Wind Wall for 4 s, long enough to use ahead of Swirlseed. Only part of the ability is a projectile. Swirlseed's origin is determined from Lillia's position at the start of cast, the rolling direction is determined from Lillia's position at the end of cast (when the projectile is created, not when the seed starts rolling). Projectile destroying effects will still make the rolling seed detonate upon colliding with them, but not when the initial arcing missile is destroyed.
  - If Unbreakable blocks the initial projectile, it is destroyed and deals 0 damage to him, as well as not triggering the cone-shaped area of effect. (Yasuo W Wind Wall → Lillia E Swirlseed)
- Watch out: Lillia's basic attacks reach 150 units farther than Yasuo's (325 vs 175 attack range).

#### 10. Master Yi (net +0.84)

- **0.80** untargetable: Alpha Strike makes Master Yi untargetable, dodging Lillia's Lilting Lullaby. Untargetable for ?; Lilting Lullaby takes 0.4 s to land, enough to react. (Master Yi Q Alpha Strike → Lillia R Lilting Lullaby)
- **0.16** cleanse: Highlander cleanses Lillia's Lilting Lullaby (slow) after it lands. 85 s cooldown; usable while crowd controlled. Doesn't remove sleep, drowsy. (Master Yi R Highlander → Lillia R Lilting Lullaby)
- **0.09** cc immunity: Highlander makes Master Yi immune to Lillia's Lilting Lullaby (slow). Highlander lasts 7 s on a 85 s cooldown. (Master Yi R Highlander → Lillia R Lilting Lullaby)
- Watch out: Lilting Lullaby's sleep interrupts Master Yi's Meditate (normal channel).

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Mel | +1.03 | 1.03 | 0.00 | projectile block (Rebuttal) |
| 2 | Samira | +1.02 | 1.02 | 0.00 | projectile block (Blade Whirl) |
| 3 | Aurora | +1.00 | 1.00 | 0.00 |  |
| 4 | Lissandra | +0.99 | 0.99 | 0.00 |  |
| 5 | Xayah | +0.99 | 0.99 | 0.00 |  |
| 6 | Bard | +0.97 | 0.97 | 0.00 |  |
| 7 | Morgana | +0.92 | 0.92 | 0.00 |  |
| 8 | Milio | +0.89 | 0.89 | 0.00 |  |
| 9 | Yasuo | +0.85 | 0.90 | 0.05 | projectile block (Wind Wall) |
| 10 | Master Yi | +0.84 | 1.02 | 0.18 |  |
| 11 | Fiora | +0.83 | 0.93 | 0.10 |  |
| 12 | Vladimir | +0.82 | 0.87 | 0.05 |  |
| 13 | Braum | +0.81 | 0.92 | 0.11 | projectile block (Unbreakable) |
| 14 | Kled | +0.81 | 0.83 | 0.02 |  |
| 15 | Camille | +0.79 | 0.84 | 0.05 |  |
| 16 | Rek'Sai | +0.79 | 0.84 | 0.05 |  |
| 17 | Kalista | +0.79 | 0.79 | 0.00 |  |
| 18 | Zaahen | +0.78 | 0.83 | 0.05 |  |
| 19 | Fizz | +0.76 | 0.80 | 0.04 |  |
| 20 | Udyr | +0.75 | 0.86 | 0.11 |  |
| 21 | Evelynn | +0.73 | 0.80 | 0.07 |  |
| 22 | Shaco | +0.73 | 0.80 | 0.07 |  |
| 23 | Zed | +0.73 | 0.80 | 0.07 |  |
| 24 | Gwen | +0.70 | 0.80 | 0.10 |  |
| 25 | Maokai | +0.69 | 0.80 | 0.11 |  |
| 26 | Kayle | +0.67 | 0.67 | 0.00 |  |
| 27 | Sivir | +0.62 | 0.62 | 0.00 |  |
| 28 | Olaf | +0.61 | 0.83 | 0.22 |  |
| 29 | Sion | +0.59 | 0.83 | 0.24 |  |
| 30 | Yuumi | +0.55 | 0.91 | 0.36 |  |
| 31 | Alistar | +0.55 | 0.66 | 0.11 |  |
| 32 | Rengar | +0.47 | 0.69 | 0.22 |  |
| 33 | Gangplank | +0.46 | 0.68 | 0.22 |  |
| 34 | Vex | +0.46 | 0.46 | 0.00 |  |
| 35 | Teemo | +0.45 | 0.45 | 0.00 |  |
| 36 | Jinx | +0.44 | 0.44 | 0.00 |  |
| 37 | Hwei | +0.43 | 0.43 | 0.00 |  |
| 38 | Warwick | +0.42 | 0.97 | 0.55 |  |
| 39 | Viktor | +0.42 | 0.42 | 0.00 |  |
| 40 | Cassiopeia | +0.41 | 0.41 | 0.00 |  |
| 41 | Lulu | +0.41 | 0.41 | 0.00 |  |
| 42 | Ahri | +0.39 | 0.39 | 0.00 |  |
| 43 | Veigar | +0.38 | 0.38 | 0.00 |  |
| 44 | Kayn | +0.37 | 0.80 | 0.43 |  |
| 45 | Nocturne | +0.37 | 0.48 | 0.11 |  |
| 46 | Malzahar | +0.34 | 0.67 | 0.33 |  |
| 47 | Tristana | +0.34 | 0.34 | 0.00 |  |
| 48 | Aphelios | +0.33 | 0.33 | 0.00 |  |
| 49 | Xin Zhao | +0.32 | 0.40 | 0.08 |  |
| 50 | Garen | +0.27 | 0.43 | 0.16 |  |
| 51 | Singed | +0.26 | 0.48 | 0.22 |  |
| 52 | Ashe | +0.25 | 0.25 | 0.00 |  |
| 53 | Zeri | +0.25 | 0.25 | 0.00 |  |
| 54 | Varus | +0.24 | 0.29 | 0.05 |  |
| 55 | Twitch | +0.24 | 0.24 | 0.00 |  |
| 56 | Vayne | +0.24 | 0.24 | 0.00 |  |
| 57 | Sona | +0.23 | 0.23 | 0.00 |  |
| 58 | Heimerdinger | +0.22 | 0.22 | 0.00 |  |
| 59 | Kindred | +0.22 | 0.22 | 0.00 |  |
| 60 | Renata Glasc | +0.22 | 0.22 | 0.00 |  |
| 61 | Senna | +0.22 | 0.22 | 0.00 |  |
| 62 | Yunara | +0.22 | 0.22 | 0.00 |  |
| 63 | Draven | +0.20 | 0.20 | 0.00 |  |
| 64 | Kai'Sa | +0.19 | 0.19 | 0.00 |  |
| 65 | Yone | +0.18 | 0.22 | 0.04 |  |
| 66 | Corki | +0.18 | 0.18 | 0.00 |  |
| 67 | Elise | +0.18 | 0.18 | 0.00 |  |
| 68 | Ezreal | +0.18 | 0.18 | 0.00 |  |
| 69 | Smolder | +0.18 | 0.18 | 0.00 |  |
| 70 | Zilean | +0.18 | 0.18 | 0.00 |  |
| 71 | Zoe | +0.18 | 0.18 | 0.00 |  |
| 72 | Anivia | +0.16 | 0.16 | 0.00 |  |
| 73 | Annie | +0.16 | 0.16 | 0.00 |  |
| 74 | Gnar | +0.16 | 0.16 | 0.00 |  |
| 75 | Kennen | +0.16 | 0.16 | 0.00 |  |
| 76 | Lux | +0.16 | 0.16 | 0.00 |  |
| 77 | Nilah | +0.15 | 0.20 | 0.05 |  |
| 78 | Azir | +0.15 | 0.15 | 0.00 |  |
| 79 | Nidalee | +0.15 | 0.15 | 0.00 |  |
| 80 | Soraka | +0.15 | 0.15 | 0.00 |  |
| 81 | Ziggs | +0.15 | 0.15 | 0.00 |  |
| 82 | Zyra | +0.15 | 0.15 | 0.00 |  |
| 83 | Jayce | +0.14 | 0.14 | 0.00 |  |
| 84 | Seraphine | +0.14 | 0.14 | 0.00 |  |
| 85 | Kog'Maw | +0.13 | 0.13 | 0.00 |  |
| 86 | Orianna | +0.13 | 0.13 | 0.00 |  |
| 87 | Jax | +0.12 | 0.23 | 0.11 |  |
| 88 | Brand | +0.12 | 0.12 | 0.00 |  |
| 89 | Nami | +0.12 | 0.12 | 0.00 |  |
| 90 | Neeko | +0.12 | 0.12 | 0.00 |  |
| 91 | Syndra | +0.12 | 0.12 | 0.00 |  |
| 92 | Malphite | +0.11 | 0.22 | 0.11 |  |
| 93 | K'Sante | +0.11 | 0.16 | 0.05 |  |
| 94 | Karma | +0.11 | 0.11 | 0.00 |  |
| 95 | LeBlanc | +0.11 | 0.11 | 0.00 |  |
| 96 | Swain | +0.10 | 0.10 | 0.00 |  |
| 97 | Poppy | +0.08 | 0.38 | 0.30 |  |
| 98 | Graves | +0.08 | 0.08 | 0.00 |  |
| 99 | Thresh | +0.07 | 0.07 | 0.00 |  |
| 100 | Aurelion Sol | +0.06 | 0.12 | 0.06 |  |
| 101 | Quinn | +0.05 | 0.19 | 0.14 |  |
| 102 | Caitlyn | +0.04 | 0.29 | 0.25 |  |
| 103 | Jarvan IV | +0.04 | 0.08 | 0.04 |  |
| 104 | Amumu | +0.03 | 0.14 | 0.11 |  |
| 105 | Hecarim | +0.03 | 0.08 | 0.05 |  |
| 106 | Ornn | +0.03 | 0.08 | 0.05 |  |
| 107 | Volibear | +0.02 | 0.08 | 0.06 |  |
| 108 | Ivern | +0.01 | 0.08 | 0.07 |  |
| 109 | Zac | 0.00 | 0.30 | 0.30 |  |
| 110 | Nasus | 0.00 | 0.22 | 0.22 |  |
| 111 | Rakan | 0.00 | 0.00 | 0.00 |  |
| 112 | Urgot | 0.00 | 0.00 | 0.00 |  |
| 113 | Shyvana | -0.02 | 0.08 | 0.10 |  |
| 114 | Illaoi | -0.03 | 0.08 | 0.11 |  |
| 115 | Sett | -0.03 | 0.08 | 0.11 |  |
| 116 | Rammus | -0.04 | 0.22 | 0.26 |  |
| 117 | Sylas | -0.04 | 0.00 | 0.04 |  |
| 118 | Briar | -0.05 | 0.00 | 0.05 |  |
| 119 | Wukong | -0.05 | 0.00 | 0.05 |  |
| 120 | Rell | -0.05 | 0.00 | 0.05 |  |
| 121 | Akshan | -0.06 | 0.16 | 0.22 |  |
| 122 | Skarner | -0.06 | 0.13 | 0.19 |  |
| 123 | Viego | -0.06 | 0.08 | 0.14 |  |
| 124 | Bel'Veth | -0.06 | 0.00 | 0.06 |  |
| 125 | Qiyana | -0.06 | 0.00 | 0.06 |  |
| 126 | Akali | -0.07 | 0.00 | 0.07 |  |
| 127 | Ambessa | -0.07 | 0.00 | 0.07 |  |
| 128 | Ekko | -0.07 | 0.00 | 0.07 |  |
| 129 | Irelia | -0.07 | 0.00 | 0.07 |  |
| 130 | Lee Sin | -0.07 | 0.00 | 0.07 |  |
| 131 | Riven | -0.07 | 0.00 | 0.07 |  |
| 132 | Talon | -0.07 | 0.00 | 0.07 |  |
| 133 | Miss Fortune | -0.08 | 0.18 | 0.26 |  |
| 134 | Lucian | -0.08 | 0.17 | 0.25 |  |
| 135 | Aatrox | -0.08 | 0.00 | 0.08 |  |
| 136 | Nautilus | -0.08 | 0.00 | 0.08 |  |
| 137 | Tryndamere | -0.08 | 0.00 | 0.08 |  |
| 138 | Jhin | -0.10 | 0.15 | 0.25 |  |
| 139 | Vel'Koz | -0.10 | 0.13 | 0.23 |  |
| 140 | Diana | -0.10 | 0.00 | 0.10 |  |
| 141 | Kassadin | -0.10 | 0.00 | 0.10 |  |
| 142 | Sejuani | -0.10 | 0.00 | 0.10 |  |
| 143 | Mordekaiser | -0.11 | 0.05 | 0.16 |  |
| 144 | Kha'Zix | -0.11 | 0.00 | 0.11 |  |
| 145 | Leona | -0.11 | 0.00 | 0.11 |  |
| 146 | Locke | -0.11 | 0.00 | 0.11 |  |
| 147 | Renekton | -0.11 | 0.00 | 0.11 |  |
| 148 | Pantheon | -0.13 | 0.40 | 0.53 |  |
| 149 | Twisted Fate | -0.14 | 0.21 | 0.35 |  |
| 150 | Pyke | -0.14 | 0.00 | 0.14 |  |
| 151 | Xerath | -0.16 | 0.13 | 0.29 |  |
| 152 | Darius | -0.16 | 0.00 | 0.16 |  |
| 153 | Trundle | -0.16 | 0.00 | 0.16 |  |
| 154 | Yorick | -0.16 | 0.00 | 0.16 |  |
| 155 | Katarina | -0.17 | 0.12 | 0.29 |  |
| 156 | Janna | -0.18 | 0.20 | 0.38 |  |
| 157 | Taric | -0.19 | 0.00 | 0.19 |  |
| 158 | Vi | -0.21 | 0.08 | 0.29 |  |
| 159 | Karthus | -0.21 | 0.07 | 0.28 |  |
| 160 | Gragas | -0.21 | 0.00 | 0.21 |  |
| 161 | Ryze | -0.22 | 0.13 | 0.35 |  |
| 162 | Blitzcrank | -0.22 | 0.00 | 0.22 |  |
| 163 | Cho'Gath | -0.22 | 0.00 | 0.22 |  |
| 164 | Dr. Mundo | -0.22 | 0.00 | 0.22 |  |
| 165 | Rumble | -0.22 | 0.00 | 0.22 |  |
| 166 | Fiddlesticks | -0.25 | 0.09 | 0.34 |  |
| 167 | Nunu & Willump | -0.28 | 0.28 | 0.56 |  |
| 168 | Shen | -0.30 | 0.22 | 0.52 |  |
| 169 | Tahm Kench | -0.33 | 0.00 | 0.33 |  |
| 170 | Taliyah | -0.35 | 0.13 | 0.48 |  |
| 171 | Naafiri | -0.43 | 0.00 | 0.43 |  |
| 172 | Galio | -0.60 | 0.00 | 0.60 |  |

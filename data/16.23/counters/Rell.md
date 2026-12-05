# Counters to Rell (patch 26.23)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Rell: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Rell wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Rell --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Vayne | +0.88 | +1.00 | +1.00 | +1.00 | +0.24 | +1.00 | +0.95 |
| 2 | Rengar | +0.86 | +1.00 | +1.00 | +1.00 | +0.35 | +1.00 | +0.04 |
| 3 | Nasus | +0.85 | +1.00 | +1.00 | +1.00 | +0.05 | +1.00 | +0.87 |
| 4 | Nilah | +0.85 | +1.00 | +1.00 | +1.00 | +0.34 | +1.00 | −0.07 |
| 5 | K'Sante | +0.85 | +1.00 | +1.00 | +1.00 | +0.14 | +1.00 | +0.48 |
| 6 | Yorick | +0.84 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | +0.86 |
| 7 | Gangplank | +0.84 | +1.00 | +1.00 | +1.00 | +0.06 | +1.00 | +0.69 |
| 8 | Bel'Veth | +0.84 | +1.00 | +1.00 | +1.00 | +0.13 | +1.00 | +0.37 |
| 9 | Trundle | +0.83 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.81 |
| 10 | Poppy | +0.83 | +1.00 | +1.00 | +1.00 | +0.07 | +1.00 | +0.35 |
| 11 | Udyr | +0.82 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | +0.77 |
| 12 | Ashe | +0.82 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | +0.55 |
| 13 | Gwen | +0.82 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | +0.39 |
| 14 | Master Yi | +0.82 | +1.00 | +1.00 | +1.00 | −0.15 | +1.00 | +0.81 |
| 15 | Nocturne | +0.81 | +1.00 | +1.00 | +1.00 | −0.12 | +1.00 | +0.55 |
| 16 | Garen | +0.81 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | +0.21 |
| 17 | Lulu | +0.81 | +1.00 | +1.00 | +1.00 | +0.05 | +1.00 | −0.01 |
| 18 | Rakan | +0.81 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | +0.32 |
| 19 | Teemo | +0.81 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | +0.26 |
| 20 | Zeri | +0.80 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | +0.35 |
| 21 | Sion | +0.80 | +1.00 | +1.00 | +1.00 | −0.11 | +1.00 | +0.40 |
| 22 | Kog'Maw | +0.80 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.17 |
| 23 | Zaahen | +0.80 | +1.00 | +1.00 | +1.00 | −0.00 | +1.00 | +0.07 |
| 24 | Aurora | +0.80 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.15 |
| 25 | Olaf | +0.80 | +1.00 | +0.99 | +1.00 | −0.02 | +0.80 | +0.54 |
| 26 | Dr. Mundo | +0.80 | +1.00 | +1.00 | +1.00 | −0.13 | +1.00 | +0.34 |
| 27 | Braum | +0.80 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | +0.16 |
| 28 | Volibear | +0.80 | +1.00 | +1.00 | +1.00 | −0.12 | +1.00 | +0.31 |
| 29 | Sett | +0.80 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.05 |
| 30 | Darius | +0.80 | +1.00 | +1.00 | +1.00 | +0.03 | +1.00 | −0.16 |
| 31 | Illaoi | +0.80 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.01 |
| 32 | Corki | +0.80 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | −0.11 |
| 33 | Kindred | +0.80 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | +0.09 |
| 34 | Jax | +0.80 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | +0.20 |
| 35 | Varus | +0.79 | +1.00 | +1.00 | +1.00 | −0.10 | +1.00 | +0.17 |
| 36 | Tryndamere | +0.79 | +1.00 | +1.00 | +1.00 | −0.12 | +1.00 | +0.23 |
| 37 | Diana | +0.79 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.01 |
| 38 | Kayle | +0.79 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | −0.12 |
| 39 | Kalista | +0.79 | +1.00 | +1.00 | +1.00 | −0.08 | +1.00 | +0.07 |
| 40 | Ezreal | +0.79 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | −0.13 |
| 41 | Orianna | +0.79 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | +0.01 |
| 42 | Neeko | +0.79 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | −0.07 |
| 43 | Gnar | +0.79 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | +0.06 |
| 44 | Kled | +0.79 | +1.00 | +1.00 | +1.00 | −0.13 | +1.00 | +0.18 |
| 45 | Karma | +0.79 | +1.00 | +1.00 | +1.00 | −0.10 | +1.00 | +0.09 |
| 46 | Graves | +0.79 | +1.00 | +1.00 | +1.00 | +0.09 | +1.00 | −0.50 |
| 47 | Twisted Fate | +0.79 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | −0.19 |
| 48 | Quinn | +0.79 | +1.00 | +1.00 | +1.00 | +0.08 | +1.00 | −0.53 |
| 49 | Draven | +0.78 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | −0.29 |
| 50 | Thresh | +0.78 | +1.00 | +1.00 | +1.00 | +0.02 | +1.00 | −0.41 |
| 51 | Yasuo | +0.78 | +1.00 | +1.00 | +1.00 | −0.11 | +0.82 | +0.34 |
| 52 | Senna | +0.78 | +1.00 | +1.00 | +1.00 | −0.12 | +1.00 | −0.03 |
| 53 | Caitlyn | +0.78 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | −0.20 |
| 54 | Ivern | +0.78 | +1.00 | +1.00 | +1.00 | −0.10 | +1.00 | −0.12 |
| 55 | Smolder | +0.78 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | −0.26 |
| 56 | Aphelios | +0.77 | +1.00 | +1.00 | +1.00 | −0.17 | +1.00 | −0.02 |
| 57 | Aatrox | +0.77 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | −0.32 |
| 58 | Lee Sin | +0.77 | +1.00 | +1.00 | +1.00 | −0.14 | +1.00 | −0.16 |
| 59 | Sivir | +0.77 | +1.00 | +1.00 | +1.00 | −0.14 | +1.00 | −0.17 |
| 60 | Viego | +0.77 | +1.00 | +1.00 | +1.00 | −0.12 | +1.00 | −0.29 |
| 61 | Jinx | +0.76 | +0.95 | +1.00 | +1.00 | −0.13 | +0.98 | −0.03 |
| 62 | Xin Zhao | +0.76 | +1.00 | +1.00 | +1.00 | −0.15 | +1.00 | −0.28 |
| 63 | Samira | +0.76 | +0.92 | +1.00 | +1.00 | −0.04 | +1.00 | −0.28 |
| 64 | Rumble | +0.74 | +0.99 | +0.98 | +1.00 | −0.11 | +0.68 | +0.03 |
| 65 | Kennen | +0.72 | +1.00 | +0.99 | +0.99 | −0.01 | +0.19 | +0.23 |
| 66 | Maokai | +0.69 | +1.00 | +1.00 | +1.00 | −0.08 | +0.03 | +0.03 |
| 67 | Elise | +0.69 | +1.00 | +1.00 | +1.00 | +0.07 | −0.14 | −0.07 |
| 68 | Rek'Sai | +0.69 | +1.00 | +1.00 | +1.00 | −0.13 | +0.00 | +0.22 |
| 69 | Gragas | +0.68 | +0.51 | +1.00 | +1.00 | −0.02 | +1.00 | +0.18 |
| 70 | Zilean | +0.68 | +1.00 | +1.00 | +1.00 | −0.08 | +0.00 | −0.19 |
| 71 | Morgana | +0.68 | +0.86 | +0.88 | +0.93 | −0.12 | +0.80 | −0.11 |
| 72 | Mordekaiser | +0.67 | +1.00 | +1.00 | +1.00 | −0.05 | −0.44 | +0.36 |
| 73 | Kai'Sa | +0.67 | +0.65 | +1.00 | +1.00 | −0.17 | +1.00 | −0.40 |
| 74 | Cho'Gath | +0.66 | +1.00 | +1.00 | +1.00 | −0.09 | −0.37 | +0.19 |
| 75 | Jayce | +0.64 | +1.00 | +1.00 | +1.00 | +0.14 | −1.00 | +0.31 |
| 76 | Zac | +0.63 | +0.77 | +1.00 | +1.00 | −0.14 | −0.02 | +0.15 |
| 77 | Heimerdinger | +0.62 | +0.32 | +1.00 | +1.00 | −0.04 | +1.00 | −0.01 |
| 78 | Sylas | +0.62 | +1.00 | +1.00 | +1.00 | +0.12 | −1.00 | +0.08 |
| 79 | Fiora | +0.61 | +1.00 | +1.00 | +1.00 | −0.05 | −1.00 | +0.36 |
| 80 | Ambessa | +0.61 | +1.00 | +1.00 | +1.00 | −0.04 | −1.00 | +0.28 |
| 81 | Shyvana | +0.61 | +1.00 | +1.00 | +1.00 | −0.07 | −1.00 | +0.35 |
| 82 | Fizz | +0.60 | +1.00 | +1.00 | +1.00 | −0.03 | −1.00 | +0.14 |
| 83 | Warwick | +0.60 | +1.00 | +1.00 | +1.00 | −0.06 | −1.00 | +0.17 |
| 84 | Jarvan IV | +0.60 | +1.00 | +1.00 | +1.00 | −0.04 | −1.00 | +0.12 |
| 85 | Evelynn | +0.60 | +1.00 | +1.00 | +1.00 | −0.06 | −1.00 | +0.10 |
| 86 | Wukong | +0.60 | +1.00 | +1.00 | +1.00 | −0.01 | −1.00 | −0.07 |
| 87 | Alistar | +0.59 | +1.00 | +1.00 | +1.00 | −0.07 | −1.00 | +0.07 |
| 88 | Vi | +0.59 | +1.00 | +1.00 | +1.00 | −0.12 | −1.00 | +0.17 |
| 89 | Urgot | +0.59 | +1.00 | +1.00 | +1.00 | −0.05 | −1.00 | −0.08 |
| 90 | Yone | +0.59 | +1.00 | +1.00 | +1.00 | −0.15 | −1.00 | +0.19 |
| 91 | Rammus | +0.59 | +1.00 | +1.00 | +1.00 | −0.14 | −1.00 | +0.14 |
| 92 | Lillia | +0.59 | +0.20 | +0.95 | +0.95 | −0.10 | +1.00 | +0.39 |
| 93 | Skarner | +0.58 | +1.00 | +1.00 | +1.00 | −0.14 | −1.00 | +0.00 |
| 94 | Camille | +0.57 | +1.00 | +1.00 | +1.00 | −0.11 | −1.00 | −0.26 |
| 95 | Milio | +0.52 | +0.99 | +0.47 | +0.46 | +0.09 | +0.51 | −0.03 |
| 96 | Yunara | +0.50 | +0.22 | +1.00 | +1.00 | −0.06 | +0.22 | −0.33 |
| 97 | Leona | +0.47 | +0.06 | +1.00 | +1.00 | −0.09 | +0.07 | +0.16 |
| 98 | Irelia | +0.44 | +0.45 | +1.00 | +1.00 | −0.15 | −1.00 | −0.00 |
| 99 | Malzahar | +0.39 | +0.22 | +1.00 | +1.00 | −0.10 | −1.00 | −0.11 |
| 100 | Tristana | +0.37 | +0.00 | +1.00 | +0.00 | +0.07 | +1.00 | +0.11 |
| 101 | Malphite | +0.34 | +1.00 | +0.18 | +0.18 | −0.05 | +0.10 | +0.20 |
| 102 | Xayah | +0.33 | +1.00 | +0.00 | +0.00 | −0.09 | +1.00 | −0.12 |
| 103 | Briar | +0.33 | −0.77 | +1.00 | +1.00 | −0.26 | +1.00 | +0.19 |
| 104 | Lucian | +0.30 | −1.00 | +1.00 | +1.00 | −0.12 | +1.00 | +0.37 |
| 105 | Jhin | +0.28 | −0.98 | +1.00 | +1.00 | −0.12 | +1.00 | −0.08 |
| 106 | Azir | +0.28 | +1.00 | −1.00 | +1.00 | −0.17 | +1.00 | +0.16 |
| 107 | Renekton | +0.28 | +0.11 | +1.00 | +0.09 | −0.12 | −0.01 | +0.12 |
| 108 | Taric | +0.20 | +0.23 | +0.28 | +0.27 | −0.06 | +0.18 | +0.16 |
| 109 | Riven | +0.18 | −1.00 | +1.00 | +1.00 | −0.08 | +0.00 | −0.21 |
| 110 | Janna | +0.17 | +0.20 | +0.09 | +0.09 | −0.06 | +1.00 | −0.25 |
| 111 | Swain | +0.12 | +0.17 | +0.16 | +0.17 | −0.10 | +0.17 | +0.04 |
| 112 | Syndra | +0.11 | −0.01 | +0.19 | +0.15 | +0.05 | +0.06 | +0.44 |
| 113 | Tahm Kench | +0.10 | +0.15 | +0.16 | +0.16 | −0.08 | −0.04 | +0.13 |
| 114 | Sejuani | +0.09 | −1.00 | +1.00 | +1.00 | −0.08 | −1.00 | +0.14 |
| 115 | Miss Fortune | +0.08 | +1.00 | −1.00 | +1.00 | −0.08 | −1.00 | −0.15 |
| 116 | Shaco | +0.08 | −1.00 | +1.00 | +1.00 | −0.09 | −1.00 | −0.16 |
| 117 | Shen | +0.06 | +1.00 | −0.50 | −0.01 | −0.06 | −0.54 | −0.01 |
| 118 | Ornn | +0.04 | +0.08 | +0.07 | +0.07 | +0.06 | −0.20 | +0.01 |
| 119 | Singed | +0.00 | +0.17 | +0.16 | +0.16 | −0.10 | −1.00 | +0.06 |
| 120 | Hwei | −0.01 | −0.13 | +0.01 | +0.02 | −0.04 | +0.12 | +0.20 |
| 121 | Kayn | −0.02 | +0.11 | +0.11 | +0.11 | −0.07 | −1.00 | +0.20 |
| 122 | Anivia | −0.03 | −0.05 | −0.03 | −0.04 | −0.09 | +0.05 | +0.01 |
| 123 | Vel'Koz | −0.06 | +0.40 | −0.02 | −0.36 | −0.03 | −0.79 | +0.08 |
| 124 | Zoe | −0.07 | −0.03 | −0.10 | −0.10 | −0.10 | −0.03 | −0.07 |
| 125 | Ziggs | −0.07 | +1.00 | −1.00 | +0.00 | +0.04 | −1.00 | +0.44 |
| 126 | Bard | −0.09 | −0.07 | −0.11 | −0.16 | −0.03 | −0.06 | +0.03 |
| 127 | Nami | −0.13 | −0.17 | −0.17 | −0.03 | −0.10 | −0.10 | −0.22 |
| 128 | Karthus | −0.21 | −0.25 | −0.21 | −0.21 | −0.11 | −0.33 | −0.06 |
| 129 | Annie | −0.23 | −1.00 | +0.02 | +0.09 | −0.01 | +0.04 | −0.16 |
| 130 | Zyra | −0.23 | −0.24 | −0.24 | −0.24 | −0.09 | −0.56 | +0.09 |
| 131 | Lux | −0.24 | −0.38 | −0.18 | −0.13 | −0.10 | −0.50 | −0.17 |
| 132 | Ahri | −0.30 | +0.05 | −0.92 | −0.51 | −0.01 | +0.10 | +0.25 |
| 133 | Mel | −0.32 | −1.00 | +0.17 | −0.41 | −0.10 | −0.06 | −0.13 |
| 134 | Soraka | −0.32 | −0.27 | −0.32 | −0.27 | −0.04 | −1.00 | −0.34 |
| 135 | Pantheon | −0.34 | −1.00 | +1.00 | −1.00 | −0.18 | −1.00 | −0.23 |
| 136 | Sona | −0.34 | +0.89 | −1.00 | −1.00 | −0.10 | −1.00 | +0.07 |
| 137 | Veigar | −0.55 | +0.00 | −1.00 | −1.00 | +0.01 | −1.00 | −0.02 |
| 138 | Vex | −0.61 | −0.89 | −0.60 | −0.60 | −0.10 | −1.00 | +0.03 |
| 139 | Aurelion Sol | −0.65 | −1.00 | −1.00 | −1.00 | +0.36 | −0.10 | +0.06 |
| 140 | Brand | −0.68 | −0.63 | −0.97 | −0.97 | −0.11 | −0.64 | −0.01 |
| 141 | Lissandra | −0.70 | −1.00 | −1.00 | −1.00 | −0.08 | +0.09 | +0.12 |
| 142 | Seraphine | −0.70 | −0.52 | −1.00 | −1.00 | −0.11 | −1.00 | −0.03 |
| 143 | Nautilus | −0.77 | −1.00 | −1.00 | −1.00 | −0.05 | – | +0.23 |
| 144 | Blitzcrank | −0.78 | −1.00 | −1.00 | −1.00 | +0.01 | – | +0.01 |
| 145 | Hecarim | −0.80 | −1.00 | −1.00 | −1.00 | −0.02 | −1.00 | +0.13 |
| 146 | Zed | −0.80 | −1.00 | −1.00 | −1.00 | −0.14 | −1.00 | +0.50 |
| 147 | Kassadin | −0.80 | −1.00 | −1.00 | −1.00 | −0.12 | −1.00 | +0.40 |
| 148 | Xerath | −0.80 | −1.00 | −1.00 | −1.00 | −0.06 | −1.00 | +0.10 |
| 149 | Nunu & Willump | −0.80 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | +0.02 |
| 150 | Kha'Zix | −0.80 | −1.00 | −1.00 | −1.00 | −0.13 | −1.00 | +0.28 |
| 151 | Amumu | −0.81 | −1.00 | −1.00 | −1.00 | −0.12 | −1.00 | +0.24 |
| 152 | Galio | −0.81 | −1.00 | −1.00 | −1.00 | −0.08 | −1.00 | +0.05 |
| 153 | Cassiopeia | −0.81 | −1.00 | −1.00 | −1.00 | −0.12 | −1.00 | +0.15 |
| 154 | Taliyah | −0.81 | −1.00 | −1.00 | −1.00 | −0.16 | −1.00 | +0.26 |
| 155 | Akali | −0.81 | −1.00 | −1.00 | −1.00 | −0.13 | −1.00 | +0.12 |
| 156 | Locke | −0.81 | −1.00 | −1.00 | −1.00 | −0.14 | −1.00 | +0.15 |
| 157 | Qiyana | −0.81 | −1.00 | −1.00 | −1.00 | −0.17 | −1.00 | +0.22 |
| 158 | Katarina | −0.81 | −1.00 | −1.00 | −1.00 | −0.06 | −1.00 | −0.12 |
| 159 | Twitch | −0.82 | −1.00 | −1.00 | −1.00 | −0.05 | −1.00 | −0.16 |
| 160 | Viktor | −0.83 | −1.00 | −1.00 | −1.00 | −0.15 | −1.00 | −0.09 |
| 161 | Akshan | −0.83 | −1.00 | −1.00 | −1.00 | −0.09 | −1.00 | −0.30 |
| 162 | LeBlanc | −0.83 | −1.00 | −1.00 | −1.00 | −0.14 | −1.00 | −0.14 |
| 163 | Naafiri | −0.83 | −1.00 | −1.00 | −1.00 | −0.12 | −1.00 | −0.22 |
| 164 | Ekko | −0.83 | −1.00 | −1.00 | −1.00 | −0.17 | −1.00 | −0.07 |
| 165 | Talon | −0.83 | −1.00 | −1.00 | −1.00 | −0.15 | −1.00 | −0.19 |
| 166 | Renata Glasc | −0.83 | −1.00 | −1.00 | −1.00 | −0.12 | −1.00 | −0.31 |
| 167 | Vladimir | −0.83 | −1.00 | −1.00 | −1.00 | −0.19 | −1.00 | −0.12 |
| 168 | Pyke | −0.84 | −1.00 | −1.00 | −1.00 | −0.17 | −1.00 | −0.22 |
| 169 | Nidalee | −0.84 | −1.00 | −1.00 | −1.00 | −0.17 | −1.00 | −0.23 |
| 170 | Fiddlesticks | −0.84 | −1.00 | −1.00 | −1.00 | −0.19 | −1.00 | −0.30 |
| 171 | Yuumi | −0.85 | −1.00 | −1.00 | −1.00 | −0.14 | −1.00 | −0.51 |
| 172 | Ryze | −0.85 | −1.00 | −1.00 | −1.00 | −0.17 | −1.00 | −0.44 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Rell's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Rell's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Rell` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Nocturne (net +1.84)

- **0.90** spell shield: Shroud of Darkness's spell shield blocks Rell's Ferromancy: Crash Down. Spell shield for 1.5 s, long enough to use ahead of Ferromancy: Crash Down. A spell shield blocks only the first enemy ability that reaches it. (Nocturne W Shroud of Darkness → Rell W Ferromancy: Crash Down)
- **0.90** spell shield: Shroud of Darkness's spell shield blocks Rell's Ferromancy: Mount Up. Spell shield for 1.5 s, long enough to use ahead of Ferromancy: Mount Up. A spell shield blocks only the first enemy ability that reaches it. (Nocturne W Shroud of Darkness → Rell W Ferromancy: Mount Up)
- **0.63** spell shield: Shroud of Darkness's spell shield blocks Rell's Full Tilt. Spell shield for 1.5 s, long enough to use ahead of Full Tilt. A spell shield blocks only the first enemy ability that reaches it. (Nocturne W Shroud of Darkness → Rell E Full Tilt)

#### 2. Udyr (net +1.83)

- **1.00** cc immunity: Blazing Stampede makes Udyr immune to Rell's Ferromancy: Crash Down (airborne, stun). Immune for 1.5 s, long enough to use ahead of Ferromancy: Crash Down. (Udyr E Blazing Stampede → Rell W Ferromancy: Crash Down)
- **1.00** cc immunity: Blazing Stampede makes Udyr immune to Rell's Ferromancy: Mount Up (airborne, stun). Immune for 1.5 s, long enough to use ahead of Ferromancy: Mount Up. (Udyr E Blazing Stampede → Rell W Ferromancy: Mount Up)
- **0.80** cc immunity: Blazing Stampede makes Udyr immune to Rell's Magnet Storm (airborne, kinematics). Immune for 1.5 s, long enough to use ahead of Magnet Storm. (Udyr E Blazing Stampede → Rell R Magnet Storm)

#### 3. Fizz (net +1.68)

- **1.00** untargetable: Playful makes Fizz untargetable, dodging Rell's Ferromancy: Crash Down. Untargetable for 0.75 s; Ferromancy: Crash Down takes 0.63 s to land, enough to react. (Fizz E Playful → Rell W Ferromancy: Crash Down)
- **0.80** untargetable: Playful makes Fizz untargetable, dodging Rell's Magnet Storm. Untargetable for 0.75 s; Magnet Storm takes 0.25 s to land, enough to react. (Fizz E Playful → Rell R Magnet Storm)
- **0.70** untargetable: Playful makes Fizz untargetable, dodging Rell's Shattering Strike. Untargetable for 0.75 s; Shattering Strike takes 0.4 s to land, enough to react. (Fizz E Playful → Rell Q Shattering Strike)

#### 4. Maokai (net +1.67)

- **1.00** untargetable: Twisted Advance makes Maokai untargetable, dodging Rell's Ferromancy: Crash Down. Untargetable for 1.4 s; Ferromancy: Crash Down takes 0.63 s to land, enough to react. (Maokai W Twisted Advance → Rell W Ferromancy: Crash Down)
- **0.80** untargetable: Twisted Advance makes Maokai untargetable, dodging Rell's Magnet Storm. Untargetable for 1.4 s; Magnet Storm takes 0.25 s to land, enough to react. (Maokai W Twisted Advance → Rell R Magnet Storm)
- **0.66** untargetable: Twisted Advance makes Maokai untargetable, dodging Rell's Shattering Strike. Untargetable for 1.4 s; Shattering Strike takes 0.4 s to land, enough to react. (Maokai W Twisted Advance → Rell Q Shattering Strike)

#### 5. Morgana (net +1.60)

- **0.80** cc immunity: Black Shield makes Morgana immune to Rell's Magnet Storm (airborne, kinematics). Immune for 5 s, long enough to use ahead of Magnet Storm. (Morgana E Black Shield → Rell R Magnet Storm)
- **0.78** cc immunity: Black Shield makes Morgana immune to Rell's Ferromancy: Crash Down (airborne, stun). Immune for 5 s, long enough to use ahead of Ferromancy: Crash Down. (Morgana E Black Shield → Rell W Ferromancy: Crash Down)
- **0.78** cc immunity: Black Shield makes Morgana immune to Rell's Ferromancy: Mount Up (airborne, stun). Immune for 5 s, long enough to use ahead of Ferromancy: Mount Up. (Morgana E Black Shield → Rell W Ferromancy: Mount Up)

#### 6. Fiora (net +1.59)

- **0.90** parry: Riposte parries Rell's Magnet Storm and stuns back. Parry for 0.75 s; Magnet Storm takes 0.25 s to land, enough to react. Negating Magnet Storm's immobilizing effect turns Riposte's slow into a stun (2 s). (Fiora W Riposte → Rell R Magnet Storm)
- **0.88** parry: Riposte parries Rell's Ferromancy: Crash Down and stuns back. Parry for 0.75 s; Ferromancy: Crash Down takes 0.63 s to land, enough to react. Negating Ferromancy: Crash Down's immobilizing effect turns Riposte's slow into a stun (2 s). (Fiora W Riposte → Rell W Ferromancy: Crash Down)
- **0.62** parry: Riposte parries Rell's Shattering Strike and stuns back. Parry for 0.75 s; Shattering Strike takes 0.4 s to land, enough to react. Negating Shattering Strike's immobilizing effect turns Riposte's slow into a stun (2 s). (Fiora W Riposte → Rell Q Shattering Strike)

#### 7. Sivir (net +1.58)

- **0.73** spell shield: Spell Shield's spell shield blocks Rell's Ferromancy: Crash Down. Spell shield for 1.5 s, long enough to use ahead of Ferromancy: Crash Down. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Rell W Ferromancy: Crash Down)
- **0.73** spell shield: Spell Shield's spell shield blocks Rell's Ferromancy: Mount Up. Spell shield for 1.5 s, long enough to use ahead of Ferromancy: Mount Up. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Rell W Ferromancy: Mount Up)
- **0.51** spell shield: Spell Shield's spell shield blocks Rell's Full Tilt. Spell shield for 1.5 s, long enough to use ahead of Full Tilt. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Rell E Full Tilt)

#### 8. Rengar (net +1.46)

- **0.80** cleanse: Battle Roar cleanses Rell's Ferromancy: Crash Down (airborne, stun) after it lands. 10 s cooldown; usable while crowd controlled. (Rengar W Battle Roar → Rell W Ferromancy: Crash Down)
- **0.80** cleanse: Battle Roar cleanses Rell's Ferromancy: Mount Up (airborne, stun) after it lands. 10 s cooldown; usable while crowd controlled. (Rengar W Battle Roar → Rell W Ferromancy: Mount Up)
- **0.64** cleanse: Battle Roar cleanses Rell's Magnet Storm (airborne) after it lands. 10 s cooldown; usable while crowd controlled. Doesn't remove kinematics. (Rengar W Battle Roar → Rell R Magnet Storm)

#### 9. Bard (net +1.43)

- **0.80** untargetable: Tempered Fate makes Bard untargetable, dodging Rell's Magnet Storm. Untargetable for 2.5 s, long enough to use ahead of Magnet Storm. (Bard R Tempered Fate → Rell R Magnet Storm)
- **0.48** untargetable: Tempered Fate makes Bard untargetable, dodging Rell's Ferromancy: Crash Down. Untargetable for 2.5 s, long enough to use ahead of Ferromancy: Crash Down. (Bard R Tempered Fate → Rell W Ferromancy: Crash Down)
- **0.48** untargetable: Tempered Fate makes Bard untargetable, dodging Rell's Ferromancy: Mount Up. Untargetable for 2.5 s, long enough to use ahead of Ferromancy: Mount Up. (Bard R Tempered Fate → Rell W Ferromancy: Mount Up)

#### 10. Lissandra (net +1.37)

- **0.80** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Rell's Magnet Storm. Untargetable for 2.5 s, long enough to use ahead of Magnet Storm. (Lissandra R Frozen Tomb → Rell R Magnet Storm)
- **0.48** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Rell's Ferromancy: Crash Down. Untargetable for 2.5 s, long enough to use ahead of Ferromancy: Crash Down. (Lissandra R Frozen Tomb → Rell W Ferromancy: Crash Down)
- **0.48** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Rell's Ferromancy: Mount Up. Untargetable for 2.5 s, long enough to use ahead of Ferromancy: Mount Up. (Lissandra R Frozen Tomb → Rell W Ferromancy: Mount Up)

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Nocturne | +1.84 | 1.84 | 0.00 |  |
| 2 | Udyr | +1.83 | 1.83 | 0.00 |  |
| 3 | Fizz | +1.68 | 1.68 | 0.00 |  |
| 4 | Maokai | +1.67 | 1.67 | 0.00 |  |
| 5 | Morgana | +1.60 | 1.60 | 0.00 |  |
| 6 | Fiora | +1.59 | 1.59 | 0.00 |  |
| 7 | Sivir | +1.58 | 1.58 | 0.00 |  |
| 8 | Rengar | +1.46 | 1.46 | 0.00 |  |
| 9 | Bard | +1.43 | 1.43 | 0.00 |  |
| 10 | Lissandra | +1.37 | 1.37 | 0.00 |  |
| 11 | Gwen | +1.36 | 1.36 | 0.00 |  |
| 12 | Xayah | +1.33 | 1.33 | 0.00 |  |
| 13 | Aurora | +1.24 | 1.24 | 0.00 |  |
| 14 | Gangplank | +1.24 | 1.24 | 0.00 |  |
| 15 | Rek'Sai | +1.23 | 1.23 | 0.00 |  |
| 16 | Vladimir | +1.22 | 1.59 | 0.37 |  |
| 17 | Olaf | +1.22 | 1.22 | 0.00 |  |
| 18 | Jax | +1.19 | 1.19 | 0.00 | attack dodge (Counter Strike) |
| 19 | Evelynn | +1.17 | 1.17 | 0.00 |  |
| 20 | Shaco | +1.17 | 1.17 | 0.00 |  |
| 21 | Zaahen | +1.17 | 1.17 | 0.00 |  |
| 22 | Camille | +1.12 | 1.12 | 0.00 |  |
| 23 | Teemo | +1.08 | 1.08 | 0.00 | blind (Blinding Dart), blind (Blinding Dart) |
| 24 | Kled | +1.07 | 1.07 | 0.00 |  |
| 25 | Zed | +1.06 | 1.06 | 0.00 |  |
| 26 | Kalista | +1.02 | 1.02 | 0.00 |  |
| 27 | Alistar | +0.98 | 0.98 | 0.00 |  |
| 28 | Milio | +0.89 | 0.89 | 0.00 |  |
| 29 | Vex | +0.89 | 0.89 | 0.00 |  |
| 30 | Kayle | +0.85 | 0.85 | 0.00 |  |
| 31 | Nilah | +0.83 | 0.83 | 0.00 | attack dodge (Jubilant Veil) |
| 32 | Jinx | +0.80 | 0.80 | 0.00 | dash stop (Flame Chompers!) |
| 33 | Hwei | +0.77 | 0.77 | 0.00 | dash stop (Grim Visage) |
| 34 | Viktor | +0.73 | 0.73 | 0.00 | dash stop (Gravity Field) |
| 35 | Ahri | +0.71 | 0.71 | 0.00 | dash stop (Charm) |
| 36 | Veigar | +0.67 | 0.67 | 0.00 | dash stop (Event Horizon) |
| 37 | Sion | +0.63 | 1.24 | 0.61 |  |
| 38 | Cassiopeia | +0.62 | 0.62 | 0.00 | grounding (Miasma) |
| 39 | Lulu | +0.55 | 0.55 | 0.00 |  |
| 40 | Xin Zhao | +0.55 | 0.55 | 0.00 |  |
| 41 | Yone | +0.54 | 0.54 | 0.00 |  |
| 42 | Singed | +0.49 | 0.49 | 0.00 | grounding (Mega Adhesive) |
| 43 | K'Sante | +0.47 | 0.47 | 0.00 |  |
| 44 | Malphite | +0.47 | 0.47 | 0.00 |  |
| 45 | Garen | +0.46 | 0.46 | 0.00 |  |
| 46 | Nasus | +0.35 | 0.35 | 0.00 |  |
| 47 | Master Yi | +0.33 | 1.36 | 1.03 |  |
| 48 | Amumu | +0.29 | 0.29 | 0.00 |  |
| 49 | Zeri | +0.28 | 0.28 | 0.00 |  |
| 50 | Kindred | +0.27 | 0.27 | 0.00 |  |
| 51 | Twitch | +0.27 | 0.27 | 0.00 |  |
| 52 | Vayne | +0.27 | 0.27 | 0.00 |  |
| 53 | Sona | +0.26 | 0.26 | 0.00 |  |
| 54 | Hecarim | +0.25 | 0.25 | 0.00 |  |
| 55 | Aphelios | +0.24 | 0.24 | 0.00 |  |
| 56 | Ashe | +0.24 | 0.24 | 0.00 |  |
| 57 | Illaoi | +0.24 | 0.24 | 0.00 |  |
| 58 | Jarvan IV | +0.24 | 0.24 | 0.00 |  |
| 59 | Ornn | +0.24 | 0.24 | 0.00 |  |
| 60 | Renata Glasc | +0.24 | 0.24 | 0.00 |  |
| 61 | Sett | +0.24 | 0.24 | 0.00 |  |
| 62 | Shyvana | +0.24 | 0.24 | 0.00 |  |
| 63 | Tristana | +0.24 | 0.24 | 0.00 |  |
| 64 | Volibear | +0.24 | 0.24 | 0.00 |  |
| 65 | Yunara | +0.24 | 0.24 | 0.00 |  |
| 66 | Draven | +0.22 | 0.22 | 0.00 |  |
| 67 | Kai'Sa | +0.22 | 0.22 | 0.00 |  |
| 68 | Senna | +0.22 | 0.22 | 0.00 |  |
| 69 | Corki | +0.20 | 0.20 | 0.00 |  |
| 70 | Elise | +0.20 | 0.20 | 0.00 |  |
| 71 | Ezreal | +0.20 | 0.20 | 0.00 |  |
| 72 | Smolder | +0.20 | 0.20 | 0.00 |  |
| 73 | Zilean | +0.20 | 0.20 | 0.00 |  |
| 74 | Zoe | +0.20 | 0.20 | 0.00 |  |
| 75 | Gnar | +0.19 | 0.19 | 0.00 |  |
| 76 | Jayce | +0.18 | 0.18 | 0.00 |  |
| 77 | Kennen | +0.18 | 0.18 | 0.00 |  |
| 78 | Lux | +0.18 | 0.18 | 0.00 |  |
| 79 | Nidalee | +0.18 | 0.18 | 0.00 |  |
| 80 | Samira | +0.18 | 0.18 | 0.00 |  |
| 81 | Azir | +0.17 | 0.17 | 0.00 |  |
| 82 | Mel | +0.17 | 0.17 | 0.00 |  |
| 83 | Seraphine | +0.17 | 0.17 | 0.00 |  |
| 84 | Soraka | +0.17 | 0.17 | 0.00 |  |
| 85 | Ziggs | +0.17 | 0.17 | 0.00 |  |
| 86 | Anivia | +0.16 | 0.16 | 0.00 |  |
| 87 | Kog'Maw | +0.16 | 0.16 | 0.00 |  |
| 88 | Orianna | +0.16 | 0.16 | 0.00 |  |
| 89 | Zyra | +0.16 | 0.16 | 0.00 |  |
| 90 | Annie | +0.15 | 0.15 | 0.00 |  |
| 91 | Brand | +0.14 | 0.14 | 0.00 |  |
| 92 | Graves | +0.14 | 0.14 | 0.00 |  |
| 93 | Nami | +0.14 | 0.14 | 0.00 |  |
| 94 | Neeko | +0.14 | 0.14 | 0.00 |  |
| 95 | Syndra | +0.14 | 0.14 | 0.00 |  |
| 96 | Karma | +0.13 | 0.13 | 0.00 |  |
| 97 | LeBlanc | +0.13 | 0.13 | 0.00 |  |
| 98 | Heimerdinger | +0.12 | 0.12 | 0.00 |  |
| 99 | Swain | +0.12 | 0.12 | 0.00 |  |
| 100 | Thresh | +0.11 | 0.11 | 0.00 |  |
| 101 | Mordekaiser | +0.08 | 0.08 | 0.00 |  |
| 102 | Urgot | +0.08 | 0.08 | 0.00 |  |
| 103 | Rakan | +0.06 | 0.06 | 0.00 |  |
| 104 | Lillia | +0.05 | 0.05 | 0.00 |  |
| 105 | Aatrox | 0.00 | 0.00 | 0.00 |  |
| 106 | Akali | 0.00 | 0.00 | 0.00 |  |
| 107 | Ambessa | 0.00 | 0.00 | 0.00 |  |
| 108 | Bel'Veth | 0.00 | 0.00 | 0.00 |  |
| 109 | Blitzcrank | 0.00 | 0.00 | 0.00 |  |
| 110 | Braum | 0.00 | 0.00 | 0.00 |  |
| 111 | Briar | 0.00 | 0.00 | 0.00 |  |
| 112 | Cho'Gath | 0.00 | 0.00 | 0.00 |  |
| 113 | Darius | 0.00 | 0.00 | 0.00 |  |
| 114 | Diana | 0.00 | 0.00 | 0.00 |  |
| 115 | Dr. Mundo | 0.00 | 0.00 | 0.00 |  |
| 116 | Ekko | 0.00 | 0.00 | 0.00 |  |
| 117 | Irelia | 0.00 | 0.00 | 0.00 |  |
| 118 | Kassadin | 0.00 | 0.00 | 0.00 |  |
| 119 | Kha'Zix | 0.00 | 0.00 | 0.00 |  |
| 120 | Lee Sin | 0.00 | 0.00 | 0.00 |  |
| 121 | Leona | 0.00 | 0.00 | 0.00 |  |
| 122 | Locke | 0.00 | 0.00 | 0.00 |  |
| 123 | Wukong | 0.00 | 0.00 | 0.00 |  |
| 124 | Nautilus | 0.00 | 0.00 | 0.00 |  |
| 125 | Qiyana | 0.00 | 0.00 | 0.00 |  |
| 126 | Renekton | 0.00 | 0.00 | 0.00 |  |
| 127 | Riven | 0.00 | 0.00 | 0.00 |  |
| 128 | Rumble | 0.00 | 0.00 | 0.00 |  |
| 129 | Sejuani | 0.00 | 0.00 | 0.00 |  |
| 130 | Skarner | 0.00 | 0.00 | 0.00 |  |
| 131 | Sylas | 0.00 | 0.00 | 0.00 |  |
| 132 | Talon | 0.00 | 0.00 | 0.00 |  |
| 133 | Taric | 0.00 | 0.00 | 0.00 |  |
| 134 | Trundle | 0.00 | 0.00 | 0.00 |  |
| 135 | Tryndamere | 0.00 | 0.00 | 0.00 |  |
| 136 | Yasuo | 0.00 | 0.00 | 0.00 |  |
| 137 | Yorick | 0.00 | 0.00 | 0.00 |  |
| 138 | Yuumi | -0.14 | 1.86 | 2.00 |  |
| 139 | Aurelion Sol | -0.24 | 0.14 | 0.38 |  |
| 140 | Poppy | -0.31 | 0.69 | 1.00 | dash stop (Steadfast Presence) |
| 141 | Varus | -0.32 | 0.18 | 0.50 |  |
| 142 | Ivern | -0.56 | 0.11 | 0.67 |  |
| 143 | Malzahar | -0.66 | 1.34 | 2.00 |  |
| 144 | Quinn | -0.69 | 0.22 | 0.91 |  |
| 145 | Pyke | -0.69 | 0.00 | 0.69 |  |
| 146 | Gragas | -0.75 | 0.00 | 0.75 |  |
| 147 | Viego | -0.77 | 0.24 | 1.01 |  |
| 148 | Rammus | -0.90 | 0.35 | 1.25 |  |
| 149 | Shen | -1.07 | 1.18 | 2.25 | attack block (Spirit's Refuge) |
| 150 | Kayn | -1.08 | 1.17 | 2.25 |  |
| 151 | Caitlyn | -1.16 | 0.24 | 1.40 |  |
| 152 | Akshan | -1.18 | 0.19 | 1.37 |  |
| 153 | Lucian | -1.19 | 0.21 | 1.40 |  |
| 154 | Miss Fortune | -1.20 | 0.20 | 1.40 |  |
| 155 | Jhin | -1.23 | 0.17 | 1.40 |  |
| 156 | Vel'Koz | -1.24 | 0.16 | 1.40 |  |
| 157 | Karthus | -1.29 | 0.11 | 1.40 |  |
| 158 | Katarina | -1.32 | 0.00 | 1.32 |  |
| 159 | Xerath | -1.43 | 0.16 | 1.59 |  |
| 160 | Twisted Fate | -1.50 | 0.25 | 1.75 |  |
| 161 | Zac | -1.51 | 0.63 | 2.14 | dash stop (Stretching Strikes) |
| 162 | Vi | -1.52 | 0.24 | 1.76 |  |
| 163 | Ryze | -1.60 | 0.15 | 1.75 |  |
| 164 | Warwick | -1.74 | 1.42 | 3.16 |  |
| 165 | Pantheon | -1.75 | 0.73 | 2.48 |  |
| 166 | Janna | -1.78 | 0.22 | 2.00 |  |
| 167 | Fiddlesticks | -2.10 | 0.11 | 2.21 |  |
| 168 | Taliyah | -2.24 | 0.16 | 2.40 |  |
| 169 | Naafiri | -2.25 | 0.00 | 2.25 |  |
| 170 | Tahm Kench | -2.26 | 0.00 | 2.26 |  |
| 171 | Nunu & Willump | -2.33 | 0.00 | 2.33 |  |
| 172 | Galio | -2.91 | 0.00 | 2.91 |  |

# Counters to Pantheon (patch 26.23)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Pantheon: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Pantheon wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Pantheon --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Poppy | +0.86 | +1.00 | +1.00 | +1.00 | +0.36 | – | +0.37 |
| 2 | Kayle | +0.85 | +1.00 | +1.00 | +1.00 | +0.39 | +1.00 | −0.16 |
| 3 | Fiora | +0.84 | +1.00 | +1.00 | +1.00 | +0.08 | – | +0.90 |
| 4 | K'Sante | +0.84 | +1.00 | +1.00 | +1.00 | +0.17 | +1.00 | +0.30 |
| 5 | Vayne | +0.84 | +1.00 | +1.00 | +1.00 | +0.06 | +1.00 | +0.62 |
| 6 | Nasus | +0.84 | +1.00 | +1.00 | +1.00 | +0.19 | – | +0.51 |
| 7 | Malphite | +0.83 | +1.00 | +1.00 | +1.00 | +0.11 | – | +0.65 |
| 8 | Annie | +0.82 | +1.00 | +1.00 | +1.00 | +0.10 | +1.00 | +0.13 |
| 9 | Kog'Maw | +0.82 | +1.00 | +1.00 | +1.00 | +0.20 | +1.00 | −0.17 |
| 10 | Nocturne | +0.82 | +1.00 | +1.00 | +1.00 | +0.03 | – | +0.66 |
| 11 | Lulu | +0.82 | +1.00 | +1.00 | +1.00 | +0.10 | +1.00 | +0.05 |
| 12 | Quinn | +0.82 | +1.00 | +1.00 | +1.00 | +0.19 | +1.00 | −0.25 |
| 13 | Zilean | +0.81 | +1.00 | +1.00 | +1.00 | +0.10 | +1.00 | −0.09 |
| 14 | Aurora | +0.81 | +1.00 | +1.00 | +1.00 | +0.07 | +1.00 | −0.00 |
| 15 | Teemo | +0.81 | +1.00 | +1.00 | +1.00 | +0.07 | +1.00 | −0.01 |
| 16 | Rakan | +0.80 | +1.00 | +1.00 | +1.00 | −0.13 | +1.00 | +0.48 |
| 17 | Olaf | +0.80 | +1.00 | +1.00 | +1.00 | +0.05 | – | +0.29 |
| 18 | Milio | +0.80 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | −0.09 |
| 19 | Sivir | +0.80 | +1.00 | +1.00 | +1.00 | +0.18 | +1.00 | −0.53 |
| 20 | Yorick | +0.80 | +1.00 | +1.00 | +1.00 | +0.08 | – | +0.17 |
| 21 | Gangplank | +0.80 | +1.00 | +1.00 | +1.00 | +0.07 | – | +0.15 |
| 22 | Irelia | +0.80 | +1.00 | +1.00 | +1.00 | +0.00 | – | +0.34 |
| 23 | Tristana | +0.80 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | +0.10 |
| 24 | Renekton | +0.79 | +1.00 | +1.00 | +1.00 | +0.01 | – | +0.23 |
| 25 | Shen | +0.79 | +1.00 | +1.00 | +1.00 | +0.00 | – | +0.25 |
| 26 | Taric | +0.79 | +1.00 | +1.00 | +1.00 | +0.02 | – | +0.16 |
| 27 | Ashe | +0.79 | +1.00 | +1.00 | +1.00 | −0.15 | +1.00 | +0.28 |
| 28 | Kalista | +0.79 | +1.00 | +1.00 | +1.00 | +0.07 | +1.00 | −0.41 |
| 29 | Udyr | +0.79 | +1.00 | +1.00 | +1.00 | −0.16 | – | +0.70 |
| 30 | Graves | +0.79 | +1.00 | +1.00 | +1.00 | +0.17 | +1.00 | −0.78 |
| 31 | Alistar | +0.79 | +1.00 | +1.00 | +1.00 | +0.03 | – | +0.06 |
| 32 | Jax | +0.78 | +1.00 | +1.00 | +1.00 | −0.11 | – | +0.45 |
| 33 | Morgana | +0.78 | +1.00 | +1.00 | +1.00 | −0.02 | +0.97 | −0.25 |
| 34 | Warwick | +0.78 | +1.00 | +1.00 | +1.00 | −0.13 | – | +0.41 |
| 35 | Kled | +0.78 | +1.00 | +1.00 | +1.00 | −0.02 | – | +0.04 |
| 36 | Trundle | +0.78 | +1.00 | +1.00 | +1.00 | −0.22 | – | +0.65 |
| 37 | Dr. Mundo | +0.78 | +1.00 | +1.00 | +1.00 | −0.04 | – | +0.08 |
| 38 | Illaoi | +0.78 | +1.00 | +1.00 | +1.00 | −0.02 | – | +0.02 |
| 39 | Cho'Gath | +0.77 | +1.00 | +1.00 | +1.00 | −0.14 | – | +0.34 |
| 40 | Mordekaiser | +0.77 | +0.96 | +1.00 | +0.99 | −0.08 | – | +0.35 |
| 41 | Zac | +0.77 | +1.00 | +1.00 | +1.00 | −0.08 | – | +0.12 |
| 42 | Volibear | +0.76 | +1.00 | +1.00 | +1.00 | −0.16 | – | +0.22 |
| 43 | Shyvana | +0.76 | +1.00 | +1.00 | +1.00 | −0.03 | – | −0.30 |
| 44 | Darius | +0.75 | +1.00 | +1.00 | +1.00 | −0.07 | – | −0.21 |
| 45 | Braum | +0.75 | +1.00 | +1.00 | +1.00 | −0.17 | – | +0.02 |
| 46 | Brand | +0.75 | +1.00 | +1.00 | +0.88 | −0.13 | +0.95 | −0.10 |
| 47 | Wukong | +0.74 | +1.00 | +1.00 | +1.00 | −0.19 | – | −0.12 |
| 48 | Tryndamere | +0.73 | +1.00 | +1.00 | +1.00 | −0.18 | – | −0.27 |
| 49 | Zaahen | +0.72 | +1.00 | +1.00 | +1.00 | −0.24 | – | −0.25 |
| 50 | Aatrox | +0.66 | +1.00 | +0.63 | +1.00 | +0.08 | – | −0.46 |
| 51 | Xin Zhao | +0.54 | +1.00 | +0.22 | +1.00 | −0.22 | – | +0.21 |
| 52 | Karma | +0.50 | +1.00 | +0.77 | −0.13 | −0.10 | +1.00 | +0.04 |
| 53 | Sion | +0.49 | +0.48 | +0.48 | +1.00 | −0.10 | – | +0.34 |
| 54 | Cassiopeia | +0.44 | +1.00 | +1.00 | −1.00 | +0.27 | +1.00 | +0.09 |
| 55 | Caitlyn | +0.37 | +1.00 | +1.00 | −1.00 | +0.17 | +0.54 | −0.17 |
| 56 | Rammus | +0.35 | +1.00 | +1.00 | −1.00 | −0.09 | – | +0.51 |
| 57 | Xayah | +0.33 | +1.00 | −1.00 | +1.00 | +0.36 | +1.00 | −0.41 |
| 58 | Twisted Fate | +0.32 | −1.00 | +1.00 | +1.00 | +0.13 | +1.00 | −0.06 |
| 59 | Corki | +0.28 | +1.00 | +0.50 | −1.00 | +0.13 | +1.00 | −0.28 |
| 60 | Master Yi | +0.28 | +0.00 | +1.00 | +0.00 | −0.03 | – | +0.04 |
| 61 | Tahm Kench | +0.27 | +0.94 | +0.94 | −1.00 | −0.17 | – | −0.01 |
| 62 | Zeri | +0.26 | +1.00 | −1.00 | +1.00 | −0.15 | +1.00 | −0.27 |
| 63 | Gnar | +0.24 | +1.00 | +1.00 | −1.00 | +0.25 | −1.00 | +0.02 |
| 64 | Miss Fortune | +0.22 | +1.00 | +1.00 | −1.00 | +0.23 | −1.00 | −0.28 |
| 65 | Draven | +0.21 | +1.00 | +1.00 | −1.00 | +0.13 | −1.00 | −0.15 |
| 66 | Vel'Koz | +0.21 | +0.97 | +0.99 | −1.00 | +0.17 | −1.00 | −0.18 |
| 67 | Senna | +0.20 | +0.95 | +1.00 | −1.00 | +0.12 | −1.00 | −0.11 |
| 68 | Malzahar | +0.19 | +1.00 | +1.00 | −1.00 | −0.00 | −1.00 | −0.14 |
| 69 | Aphelios | +0.19 | +1.00 | +1.00 | −1.00 | +0.12 | −1.00 | −0.56 |
| 70 | Mel | +0.14 | +0.93 | +0.93 | −1.00 | −0.08 | −1.00 | −0.28 |
| 71 | Ivern | +0.11 | +0.00 | +1.00 | −1.00 | −0.11 | +1.00 | −0.42 |
| 72 | Anivia | +0.10 | +0.23 | +0.18 | +0.04 | −0.05 | +0.05 | −0.23 |
| 73 | Nilah | +0.05 | −1.00 | +1.00 | +0.00 | +0.37 | – | −0.23 |
| 74 | Varus | +0.04 | +0.85 | +0.54 | −1.00 | +0.01 | −1.00 | −0.16 |
| 75 | Ezreal | −0.05 | −0.96 | +0.74 | +0.39 | +0.00 | −0.72 | +0.00 |
| 76 | Rell | −0.07 | −1.00 | +1.00 | −1.00 | +0.16 | +1.00 | +0.11 |
| 77 | Zed | −0.16 | +0.00 | −0.50 | +0.00 | −0.18 | – | +0.20 |
| 78 | Hecarim | −0.19 | +0.00 | +0.00 | −1.00 | +0.04 | – | +0.40 |
| 79 | Bel'Veth | −0.20 | +1.00 | −1.00 | −1.00 | −0.06 | – | +0.59 |
| 80 | Kennen | −0.22 | −1.00 | −1.00 | +0.90 | −0.06 | +1.00 | +0.28 |
| 81 | Singed | −0.24 | −1.00 | +1.00 | −1.00 | −0.11 | – | +0.02 |
| 82 | Neeko | −0.31 | −1.00 | +1.00 | −1.00 | −0.07 | −1.00 | +0.08 |
| 83 | Heimerdinger | −0.32 | −0.50 | −0.48 | −1.00 | +0.10 | +0.78 | +0.56 |
| 84 | Leona | −0.35 | +0.63 | −1.00 | −1.00 | −0.19 | – | +0.19 |
| 85 | Camille | −0.35 | −1.00 | −1.00 | +1.00 | −0.27 | – | +0.51 |
| 86 | Elise | −0.36 | +0.00 | −1.00 | +0.00 | −0.08 | −1.00 | +0.06 |
| 87 | Gwen | −0.37 | −1.00 | −1.00 | +1.00 | −0.19 | – | −0.09 |
| 88 | Smolder | −0.37 | −1.00 | +0.00 | −1.00 | −0.05 | +1.00 | −0.30 |
| 89 | Veigar | −0.37 | −0.67 | −0.33 | −1.00 | +0.14 | +0.56 | +0.02 |
| 90 | Orianna | −0.38 | −1.00 | −1.00 | +1.00 | +0.13 | −1.00 | −0.06 |
| 91 | Samira | −0.40 | +0.00 | −0.40 | −1.00 | +0.10 | −1.00 | −0.40 |
| 92 | Kayn | −0.42 | −1.00 | −1.00 | +0.78 | −0.23 | – | −0.07 |
| 93 | Jayce | −0.43 | −1.00 | −1.00 | +0.50 | +0.03 | – | +0.14 |
| 94 | Kai'Sa | −0.45 | −1.00 | −1.00 | +1.00 | −0.23 | −1.00 | −0.34 |
| 95 | Jinx | −0.53 | −1.00 | −1.00 | +0.36 | +0.05 | −1.00 | −0.11 |
| 96 | Lee Sin | −0.57 | −1.00 | −1.00 | +0.00 | −0.10 | – | +0.08 |
| 97 | Lissandra | −0.57 | −1.00 | −1.00 | −1.00 | +0.18 | +1.00 | +0.06 |
| 98 | Vex | −0.59 | −1.00 | −1.00 | +0.00 | +0.02 | −1.00 | +0.24 |
| 99 | Hwei | −0.59 | −1.00 | −1.00 | −0.05 | +0.01 | −1.00 | +0.36 |
| 100 | Swain | −0.59 | −1.00 | −0.27 | −1.00 | +0.15 | −1.00 | +0.00 |
| 101 | Thresh | −0.65 | −1.00 | −1.00 | +0.00 | −0.31 | −1.00 | −0.04 |
| 102 | Ambessa | −0.71 | −1.00 | −1.00 | −1.00 | +0.19 | – | +0.62 |
| 103 | Jarvan IV | −0.72 | −1.00 | −1.00 | −1.00 | +0.12 | – | +0.59 |
| 104 | Aurelion Sol | −0.73 | −1.00 | −1.00 | −1.00 | +0.45 | −1.00 | −0.01 |
| 105 | Rengar | −0.75 | −1.00 | −1.00 | −1.00 | +0.31 | – | −0.37 |
| 106 | Rek'Sai | −0.75 | −1.00 | −1.00 | −1.00 | +0.03 | – | +0.36 |
| 107 | Yasuo | −0.76 | −1.00 | −1.00 | −1.00 | +0.06 | – | +0.21 |
| 108 | Soraka | −0.76 | −1.00 | −1.00 | −1.00 | −0.01 | −0.45 | −0.22 |
| 109 | Maokai | −0.76 | −1.00 | −1.00 | −1.00 | +0.11 | – | −0.06 |
| 110 | Azir | −0.76 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | +0.53 |
| 111 | Viego | −0.77 | −1.00 | −1.00 | −1.00 | +0.00 | – | +0.17 |
| 112 | Kassadin | −0.77 | −1.00 | −1.00 | −1.00 | −0.05 | – | +0.32 |
| 113 | Amumu | −0.77 | −1.00 | −1.00 | −1.00 | +0.00 | – | +0.17 |
| 114 | Riven | −0.77 | −1.00 | −1.00 | −1.00 | +0.06 | – | −0.03 |
| 115 | Sett | −0.77 | −1.00 | −1.00 | −1.00 | +0.01 | – | +0.03 |
| 116 | Ziggs | −0.78 | −1.00 | −1.00 | −1.00 | +0.24 | −1.00 | −0.26 |
| 117 | Yone | −0.78 | −1.00 | −1.00 | −1.00 | −0.09 | – | +0.24 |
| 118 | Blitzcrank | −0.78 | −1.00 | −1.00 | −1.00 | +0.14 | −1.00 | −0.00 |
| 119 | Diana | −0.78 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.01 |
| 120 | Shaco | −0.78 | −1.00 | −1.00 | −1.00 | +0.00 | – | −0.12 |
| 121 | Sejuani | −0.78 | −1.00 | −1.00 | −1.00 | −0.05 | – | +0.01 |
| 122 | Ornn | −0.79 | −1.00 | −1.00 | −1.00 | −0.03 | – | −0.04 |
| 123 | Taliyah | −0.79 | −1.00 | −1.00 | −1.00 | +0.10 | −1.00 | −0.00 |
| 124 | Nautilus | −0.79 | −1.00 | −1.00 | −1.00 | +0.15 | −1.00 | −0.16 |
| 125 | Sylas | −0.79 | −1.00 | −1.00 | −1.00 | +0.04 | – | −0.30 |
| 126 | Nunu & Willump | −0.79 | −1.00 | −1.00 | −1.00 | +0.02 | – | −0.26 |
| 127 | Sona | −0.79 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | +0.02 |
| 128 | Bard | −0.79 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | +0.16 |
| 129 | Kindred | −0.79 | −1.00 | −1.00 | −1.00 | +0.14 | −1.00 | −0.32 |
| 130 | Yunara | −0.80 | −1.00 | −1.00 | −1.00 | +0.15 | −1.00 | −0.35 |
| 131 | Fizz | −0.80 | −1.00 | −1.00 | −1.00 | −0.00 | – | −0.33 |
| 132 | Xerath | −0.80 | −1.00 | −1.00 | −1.00 | −0.00 | −1.00 | +0.07 |
| 133 | Qiyana | −0.80 | −1.00 | −1.00 | −1.00 | −0.16 | – | +0.10 |
| 134 | Garen | −0.80 | −1.00 | −1.00 | −1.00 | −0.02 | – | −0.34 |
| 135 | Rumble | −0.80 | −1.00 | −1.00 | −1.00 | −0.07 | – | −0.19 |
| 136 | Kha'Zix | −0.80 | −1.00 | −1.00 | −1.00 | −0.20 | – | +0.18 |
| 137 | Evelynn | −0.80 | −1.00 | −1.00 | −1.00 | +0.04 | – | −0.55 |
| 138 | Ahri | −0.80 | −1.00 | −1.00 | −1.00 | −0.09 | −1.00 | +0.23 |
| 139 | Twitch | −0.80 | −1.00 | −1.00 | −1.00 | +0.09 | −1.00 | −0.32 |
| 140 | Zoe | −0.80 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | −0.16 |
| 141 | Urgot | −0.81 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | −0.33 |
| 142 | Gragas | −0.81 | −1.00 | −1.00 | −1.00 | −0.09 | −1.00 | +0.08 |
| 143 | Janna | −0.81 | −1.00 | −1.00 | −1.00 | −0.02 | −1.00 | −0.14 |
| 144 | Skarner | −0.81 | −1.00 | −1.00 | −1.00 | −0.12 | – | −0.27 |
| 145 | Syndra | −0.81 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.36 |
| 146 | Vi | −0.81 | −1.00 | −1.00 | −1.00 | −0.23 | – | +0.05 |
| 147 | Zyra | −0.82 | −1.00 | −1.00 | −1.00 | −0.11 | −1.00 | −0.01 |
| 148 | Viktor | −0.82 | −1.00 | −1.00 | −1.00 | −0.13 | −1.00 | +0.03 |
| 149 | Karthus | −0.82 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | −0.25 |
| 150 | Lux | −0.82 | −1.00 | −1.00 | −1.00 | −0.09 | −1.00 | −0.13 |
| 151 | Naafiri | −0.82 | −1.00 | −1.00 | −1.00 | −0.11 | – | −0.49 |
| 152 | Katarina | −0.82 | −1.00 | −1.00 | −1.00 | −0.19 | – | −0.25 |
| 153 | Nami | −0.83 | −1.00 | −1.00 | −0.99 | −0.13 | −1.00 | −0.14 |
| 154 | Lillia | −0.83 | −1.00 | −1.00 | −1.00 | −0.14 | −1.00 | −0.10 |
| 155 | Ekko | −0.83 | −1.00 | −1.00 | −1.00 | −0.15 | – | −0.44 |
| 156 | Vladimir | −0.83 | −1.00 | −1.00 | −1.00 | −0.10 | −1.00 | −0.24 |
| 157 | Talon | −0.83 | −1.00 | −1.00 | −1.00 | −0.22 | – | −0.27 |
| 158 | Nidalee | −0.83 | −1.00 | −1.00 | −1.00 | −0.12 | −1.00 | −0.23 |
| 159 | Locke | −0.83 | −1.00 | −1.00 | −1.00 | −0.18 | – | −0.41 |
| 160 | Akshan | −0.83 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | −0.50 |
| 161 | Jhin | −0.83 | −1.00 | −1.00 | −1.00 | −0.20 | −0.94 | −0.21 |
| 162 | Lucian | −0.84 | −1.00 | −1.00 | −1.00 | −0.17 | −1.00 | −0.21 |
| 163 | LeBlanc | −0.84 | −1.00 | −1.00 | −1.00 | −0.17 | −1.00 | −0.24 |
| 164 | Galio | −0.84 | −1.00 | −1.00 | −1.00 | −0.25 | – | −0.37 |
| 165 | Seraphine | −0.84 | −1.00 | −1.00 | −1.00 | −0.20 | −1.00 | −0.29 |
| 166 | Fiddlesticks | −0.85 | −1.00 | −1.00 | −1.00 | −0.35 | −1.00 | +0.16 |
| 167 | Yuumi | −0.85 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | −0.93 |
| 168 | Ryze | −0.85 | −1.00 | −1.00 | −1.00 | −0.12 | −1.00 | −0.71 |
| 169 | Pyke | −0.85 | −1.00 | −1.00 | −1.00 | −0.25 | −1.00 | −0.32 |
| 170 | Briar | −0.86 | −1.00 | −1.00 | −1.00 | −0.39 | – | −0.32 |
| 171 | Akali | −0.86 | −1.00 | −1.00 | −1.00 | −0.48 | – | −0.10 |
| 172 | Renata Glasc | −0.88 | −1.00 | −1.00 | −1.00 | −0.24 | −1.00 | −0.93 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Pantheon's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Pantheon's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Pantheon` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Rell (net +1.75)

- **0.45** interrupt: Ferromancy: Crash Down's airborne interrupts Pantheon's Grand Starfall (movement channel). Ferromancy: Crash Down must land during the channel. Grand Starfall's first channel can be interrupted by cast-inhibiting crowd control, but its second channel cannot because Pantheon gains crowd control immunity during it. During the second channel, Pantheon gains a minimum health threshold of 1.
  - Pantheon will instantly die upon reappearing if he reaches this threshold. (Rell W Ferromancy: Crash Down → Pantheon R Grand Starfall)
- **0.45** interrupt: Ferromancy: Mount Up's airborne interrupts Pantheon's Grand Starfall (movement channel). Ferromancy: Mount Up must land during the channel. Grand Starfall's first channel can be interrupted by cast-inhibiting crowd control, but its second channel cannot because Pantheon gains crowd control immunity during it. During the second channel, Pantheon gains a minimum health threshold of 1.
  - Pantheon will instantly die upon reappearing if he reaches this threshold. (Rell W Ferromancy: Mount Up → Pantheon R Grand Starfall)
- **0.45** interrupt: Full Tilt's stun interrupts Pantheon's Grand Starfall (movement channel). Full Tilt must land during the channel. Grand Starfall's first channel can be interrupted by cast-inhibiting crowd control, but its second channel cannot because Pantheon gains crowd control immunity during it. During the second channel, Pantheon gains a minimum health threshold of 1.
  - Pantheon will instantly die upon reappearing if he reaches this threshold. (Rell E Full Tilt → Pantheon R Grand Starfall)
- Watch out: Aegis Assault makes Pantheon invulnerable to Rell's Magnet Storm (its crowd control still applies).

#### 2. Sivir (net +1.45)

- **0.90** spell shield: Spell Shield's spell shield blocks Pantheon's Grand Starfall. Spell shield for 1.5 s, long enough to use ahead of Grand Starfall. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Pantheon R Grand Starfall)
- **0.56** spell shield: Spell Shield's spell shield blocks Pantheon's Shield Vault. Spell shield for 1.5 s, long enough to use ahead of Shield Vault. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Pantheon W Shield Vault)
- **0.27** range: Sivir's basic attacks reach 325 units farther than Pantheon's (500 vs 175 attack range). Pantheon closes the gap with Grand Starfall, Shield Vault. (Sivir basic attacks → Pantheon basic attacks)

#### 3. Taliyah (net +1.33)

- **0.45** interrupt: Seismic Shove's airborne interrupts Pantheon's Grand Starfall (movement channel). Seismic Shove must land during the channel. Grand Starfall's first channel can be interrupted by cast-inhibiting crowd control, but its second channel cannot because Pantheon gains crowd control immunity during it. During the second channel, Pantheon gains a minimum health threshold of 1.
  - Pantheon will instantly die upon reappearing if he reaches this threshold. (Taliyah W Seismic Shove → Pantheon R Grand Starfall)
- **0.45** interrupt: Unraveled Earth's stun interrupts Pantheon's Grand Starfall (movement channel). Unraveled Earth must land during the channel. Grand Starfall's first channel can be interrupted by cast-inhibiting crowd control, but its second channel cannot because Pantheon gains crowd control immunity during it. During the second channel, Pantheon gains a minimum health threshold of 1.
  - Pantheon will instantly die upon reappearing if he reaches this threshold. (Taliyah E Unraveled Earth → Pantheon R Grand Starfall)
- **0.45** interrupt: Weaver's Wall's airborne interrupts Pantheon's Grand Starfall (movement channel). Weaver's Wall must land during the channel. Grand Starfall's first channel can be interrupted by cast-inhibiting crowd control, but its second channel cannot because Pantheon gains crowd control immunity during it. During the second channel, Pantheon gains a minimum health threshold of 1.
  - Pantheon will instantly die upon reappearing if he reaches this threshold. (Taliyah R Weaver's Wall → Pantheon R Grand Starfall)
- Watch out: Aegis Assault makes Pantheon invulnerable to Taliyah's Unraveled Earth (its crowd control still applies).

#### 4. Bard (net +1.29)

- **0.90** untargetable: Tempered Fate makes Bard untargetable, dodging Pantheon's Grand Starfall. Untargetable for 2.5 s, long enough to use ahead of Grand Starfall. (Bard R Tempered Fate → Pantheon R Grand Starfall)
- **0.45** interrupt: Tempered Fate's stasis interrupts Pantheon's Grand Starfall (movement channel). Tempered Fate must land during the channel. Grand Starfall's first channel can be interrupted by cast-inhibiting crowd control, but its second channel cannot because Pantheon gains crowd control immunity during it. During the second channel, Pantheon gains a minimum health threshold of 1.
  - Pantheon will instantly die upon reappearing if he reaches this threshold. (Bard R Tempered Fate → Pantheon R Grand Starfall)
- **0.37** untargetable: Tempered Fate makes Bard untargetable, dodging Pantheon's Shield Vault. Untargetable for 2.5 s, long enough to use ahead of Shield Vault. (Bard R Tempered Fate → Pantheon W Shield Vault)
- Watch out: Aegis Assault makes Pantheon invulnerable to Bard's Cosmic Binding (its crowd control still applies).

#### 5. Lulu (net +1.17)

- **0.45** interrupt: Whimsy's polymorph interrupts Pantheon's Grand Starfall (movement channel). Whimsy must land during the channel. Grand Starfall's first channel can be interrupted by cast-inhibiting crowd control, but its second channel cannot because Pantheon gains crowd control immunity during it. During the second channel, Pantheon gains a minimum health threshold of 1.
  - Pantheon will instantly die upon reappearing if he reaches this threshold. (Lulu W Whimsy → Pantheon R Grand Starfall)
- **0.45** interrupt: Wild Growth's airborne interrupts Pantheon's Grand Starfall (movement channel). Wild Growth must land during the channel. Grand Starfall's first channel can be interrupted by cast-inhibiting crowd control, but its second channel cannot because Pantheon gains crowd control immunity during it. During the second channel, Pantheon gains a minimum health threshold of 1.
  - Pantheon will instantly die upon reappearing if he reaches this threshold. (Lulu R Wild Growth → Pantheon R Grand Starfall)
- **0.30** disarm: Whimsy disarms Pantheon for 2 s: no basic attacks. Disarm for 2 s on a 18 s cooldown. (Lulu W Whimsy → Pantheon basic attacks)
- Watch out: Aegis Assault makes Pantheon invulnerable to Lulu's Help, Pix! (its crowd control still applies).

#### 6. Kled (net +1.16)

- **0.45** interrupt: Bear Trap on a Rope's airborne interrupts Pantheon's Grand Starfall (movement channel). Bear Trap on a Rope must land during the channel. Grand Starfall's first channel can be interrupted by cast-inhibiting crowd control, but its second channel cannot because Pantheon gains crowd control immunity during it. During the second channel, Pantheon gains a minimum health threshold of 1.
  - Pantheon will instantly die upon reappearing if he reaches this threshold. (Kled Q Bear Trap on a Rope → Pantheon R Grand Starfall)
- **0.45** interrupt: Chaaaaaaaarge!!!'s airborne interrupts Pantheon's Grand Starfall (movement channel). Chaaaaaaaarge!!! must land during the channel. Grand Starfall's first channel can be interrupted by cast-inhibiting crowd control, but its second channel cannot because Pantheon gains crowd control immunity during it. During the second channel, Pantheon gains a minimum health threshold of 1.
  - Pantheon will instantly die upon reappearing if he reaches this threshold. (Kled R Chaaaaaaaarge!!! → Pantheon R Grand Starfall)
- **0.22** cc immunity: Chaaaaaaaarge!!! makes Kled immune to Pantheon's Shield Vault (stun). Immune for ?; Shield Vault lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. (Kled R Chaaaaaaaarge!!! → Pantheon W Shield Vault)

#### 7. Nocturne (net +1.15)

- **0.90** spell shield: Shroud of Darkness's spell shield blocks Pantheon's Grand Starfall. Spell shield for 1.5 s, long enough to use ahead of Grand Starfall. A spell shield blocks only the first enemy ability that reaches it. (Nocturne W Shroud of Darkness → Pantheon R Grand Starfall)
- **0.68** spell shield: Shroud of Darkness's spell shield blocks Pantheon's Shield Vault. Spell shield for 1.5 s, long enough to use ahead of Shield Vault. A spell shield blocks only the first enemy ability that reaches it. (Nocturne W Shroud of Darkness → Pantheon W Shield Vault)
- **0.45** interrupt: Unspeakable Horror's fear interrupts Pantheon's Grand Starfall (movement channel). Unspeakable Horror must land during the channel. Grand Starfall's first channel can be interrupted by cast-inhibiting crowd control, but its second channel cannot because Pantheon gains crowd control immunity during it. During the second channel, Pantheon gains a minimum health threshold of 1.
  - Pantheon will instantly die upon reappearing if he reaches this threshold. (Nocturne E Unspeakable Horror → Pantheon R Grand Starfall)
- Watch out: Aegis Assault makes Pantheon invulnerable to Nocturne's Paranoia (its crowd control still applies).

#### 8. Tahm Kench (net +1.09)

- **0.45** interrupt: Devour's suppression interrupts Pantheon's Grand Starfall (movement channel). Devour must land during the channel. Grand Starfall's first channel can be interrupted by cast-inhibiting crowd control, but its second channel cannot because Pantheon gains crowd control immunity during it. During the second channel, Pantheon gains a minimum health threshold of 1.
  - Pantheon will instantly die upon reappearing if he reaches this threshold. (Tahm Kench R Devour → Pantheon R Grand Starfall)
- **0.45** interrupt: Regurgitate's airborne interrupts Pantheon's Grand Starfall (movement channel). Regurgitate must land during the channel. Grand Starfall's first channel can be interrupted by cast-inhibiting crowd control, but its second channel cannot because Pantheon gains crowd control immunity during it. During the second channel, Pantheon gains a minimum health threshold of 1.
  - Pantheon will instantly die upon reappearing if he reaches this threshold. (Tahm Kench R Regurgitate → Pantheon R Grand Starfall)
- **0.45** interrupt: Tongue Lash's stun interrupts Pantheon's Grand Starfall (movement channel). Tongue Lash must land during the channel. Grand Starfall's first channel can be interrupted by cast-inhibiting crowd control, but its second channel cannot because Pantheon gains crowd control immunity during it. During the second channel, Pantheon gains a minimum health threshold of 1.
  - Pantheon will instantly die upon reappearing if he reaches this threshold. (Tahm Kench Q Tongue Lash → Pantheon R Grand Starfall)
- Watch out: Aegis Assault makes Pantheon invulnerable to Tahm Kench's Regurgitate (its crowd control still applies).

#### 9. Malzahar (net +1.06)

- **0.45** interrupt: Call of the Void's silence interrupts Pantheon's Grand Starfall (movement channel). Call of the Void must land during the channel. Grand Starfall's first channel can be interrupted by cast-inhibiting crowd control, but its second channel cannot because Pantheon gains crowd control immunity during it. During the second channel, Pantheon gains a minimum health threshold of 1.
  - Pantheon will instantly die upon reappearing if he reaches this threshold. (Malzahar Q Call of the Void → Pantheon R Grand Starfall)
- **0.45** interrupt: Nether Grasp's suppression interrupts Pantheon's Grand Starfall (movement channel). Nether Grasp must land during the channel. Grand Starfall's first channel can be interrupted by cast-inhibiting crowd control, but its second channel cannot because Pantheon gains crowd control immunity during it. During the second channel, Pantheon gains a minimum health threshold of 1.
  - Pantheon will instantly die upon reappearing if he reaches this threshold. (Malzahar R Nether Grasp → Pantheon R Grand Starfall)
- **0.40** cc immunity: Void Shift makes Malzahar immune to Pantheon's Shield Vault (stun). Void Shift is up on its own and ends on the first damage or crowd control it takes. (Malzahar I Void Shift → Pantheon W Shield Vault)
- Watch out: Aegis Assault makes Pantheon invulnerable to Malzahar's Nether Grasp (its crowd control still applies).

#### 10. Zac (net +1.03)

- **0.45** interrupt: Elastic Slingshot's airborne interrupts Pantheon's Grand Starfall (movement channel). Elastic Slingshot must land during the channel. Grand Starfall's first channel can be interrupted by cast-inhibiting crowd control, but its second channel cannot because Pantheon gains crowd control immunity during it. During the second channel, Pantheon gains a minimum health threshold of 1.
  - Pantheon will instantly die upon reappearing if he reaches this threshold. (Zac E Elastic Slingshot → Pantheon R Grand Starfall)
- **0.45** interrupt: Let's Bounce!'s airborne interrupts Pantheon's Grand Starfall (movement channel). Let's Bounce! must land during the channel. Grand Starfall's first channel can be interrupted by cast-inhibiting crowd control, but its second channel cannot because Pantheon gains crowd control immunity during it. During the second channel, Pantheon gains a minimum health threshold of 1.
  - Pantheon will instantly die upon reappearing if he reaches this threshold. (Zac R Let's Bounce! → Pantheon R Grand Starfall)
- **0.45** interrupt: Stretching Strikes's airborne interrupts Pantheon's Grand Starfall (movement channel). Stretching Strikes must land during the channel. Grand Starfall's first channel can be interrupted by cast-inhibiting crowd control, but its second channel cannot because Pantheon gains crowd control immunity during it. During the second channel, Pantheon gains a minimum health threshold of 1.
  - Pantheon will instantly die upon reappearing if he reaches this threshold. (Zac Q Stretching Strikes → Pantheon R Grand Starfall)
- Watch out: Aegis Assault makes Pantheon invulnerable to Zac's Let's Bounce! (its crowd control still applies).

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Rell | +1.75 | 2.48 | 0.73 |  |
| 2 | Sivir | +1.45 | 1.45 | 0.00 |  |
| 3 | Taliyah | +1.33 | 1.63 | 0.30 |  |
| 4 | Bard | +1.29 | 1.43 | 0.14 |  |
| 5 | Lulu | +1.17 | 1.32 | 0.15 |  |
| 6 | Kled | +1.16 | 1.16 | 0.00 |  |
| 7 | Nocturne | +1.15 | 1.74 | 0.59 |  |
| 8 | Tahm Kench | +1.09 | 1.48 | 0.39 |  |
| 9 | Malzahar | +1.06 | 1.64 | 0.58 |  |
| 10 | Zac | +1.03 | 1.66 | 0.63 | dash stop (Stretching Strikes) |
| 11 | Shen | +0.98 | 1.42 | 0.44 | attack block (Spirit's Refuge) |
| 12 | Blitzcrank | +0.96 | 1.48 | 0.52 |  |
| 13 | Udyr | +0.93 | 1.10 | 0.17 |  |
| 14 | Rek'Sai | +0.92 | 1.59 | 0.67 |  |
| 15 | Singed | +0.91 | 1.14 | 0.23 | grounding (Mega Adhesive) |
| 16 | Alistar | +0.90 | 1.39 | 0.49 |  |
| 17 | Milio | +0.90 | 1.16 | 0.26 |  |
| 18 | Viktor | +0.89 | 1.30 | 0.41 |  |
| 19 | Renata Glasc | +0.88 | 1.21 | 0.33 |  |
| 20 | Lissandra | +0.86 | 1.38 | 0.52 |  |
| 21 | Sejuani | +0.83 | 1.48 | 0.65 |  |
| 22 | Janna | +0.82 | 1.19 | 0.37 |  |
| 23 | Braum | +0.81 | 1.21 | 0.40 |  |
| 24 | Heimerdinger | +0.79 | 1.20 | 0.41 |  |
| 25 | Rammus | +0.76 | 1.32 | 0.56 |  |
| 26 | K'Sante | +0.74 | 1.48 | 0.74 |  |
| 27 | Galio | +0.73 | 1.47 | 0.74 |  |
| 28 | Anivia | +0.72 | 1.16 | 0.44 |  |
| 29 | Sion | +0.70 | 1.21 | 0.51 |  |
| 30 | Yuumi | +0.68 | 0.96 | 0.28 |  |
| 31 | Gnar | +0.67 | 1.18 | 0.51 |  |
| 32 | Cassiopeia | +0.66 | 1.23 | 0.57 | grounding (Miasma) |
| 33 | Xayah | +0.63 | 1.30 | 0.67 |  |
| 34 | Maokai | +0.63 | 1.27 | 0.64 |  |
| 35 | Vladimir | +0.62 | 1.30 | 0.68 |  |
| 36 | Xin Zhao | +0.62 | 1.23 | 0.61 |  |
| 37 | Thresh | +0.61 | 1.12 | 0.51 |  |
| 38 | Kalista | +0.61 | 0.83 | 0.22 |  |
| 39 | Seraphine | +0.60 | 1.14 | 0.54 |  |
| 40 | Kayn | +0.59 | 1.16 | 0.57 |  |
| 41 | Teemo | +0.59 | 0.94 | 0.35 | blind (Blinding Dart), blind (Blinding Dart) |
| 42 | Camille | +0.58 | 1.33 | 0.75 |  |
| 43 | Twisted Fate | +0.55 | 0.76 | 0.21 |  |
| 44 | Kayle | +0.52 | 0.79 | 0.27 |  |
| 45 | Fiora | +0.51 | 0.79 | 0.28 |  |
| 46 | Fizz | +0.50 | 1.25 | 0.75 |  |
| 47 | Nami | +0.50 | 1.12 | 0.62 |  |
| 48 | Poppy | +0.49 | 1.04 | 0.55 | dash stop (Steadfast Presence) |
| 49 | Aurelion Sol | +0.48 | 1.12 | 0.64 |  |
| 50 | Aurora | +0.48 | 0.83 | 0.35 |  |
| 51 | Zilean | +0.48 | 0.71 | 0.23 |  |
| 52 | Urgot | +0.46 | 1.05 | 0.59 |  |
| 53 | Amumu | +0.45 | 1.05 | 0.60 |  |
| 54 | Rakan | +0.44 | 1.03 | 0.59 |  |
| 55 | Vex | +0.44 | 0.79 | 0.35 |  |
| 56 | Gwen | +0.43 | 0.71 | 0.28 |  |
| 57 | Yone | +0.42 | 1.06 | 0.64 |  |
| 58 | Yasuo | +0.41 | 1.14 | 0.73 |  |
| 59 | Morgana | +0.41 | 0.82 | 0.41 |  |
| 60 | Warwick | +0.39 | 1.13 | 0.74 |  |
| 61 | Zoe | +0.39 | 0.69 | 0.30 |  |
| 62 | Leona | +0.38 | 0.98 | 0.60 |  |
| 63 | Garen | +0.38 | 0.81 | 0.43 |  |
| 64 | Mordekaiser | +0.36 | 0.59 | 0.23 |  |
| 65 | Shaco | +0.33 | 1.14 | 0.81 |  |
| 66 | Soraka | +0.33 | 0.66 | 0.33 |  |
| 67 | Riven | +0.32 | 1.00 | 0.68 |  |
| 68 | Ashe | +0.32 | 0.72 | 0.40 |  |
| 69 | Nilah | +0.31 | 1.15 | 0.84 | attack dodge (Jubilant Veil) |
| 70 | Viego | +0.31 | 0.98 | 0.67 |  |
| 71 | Cho'Gath | +0.30 | 1.01 | 0.71 |  |
| 72 | Gragas | +0.30 | 0.97 | 0.67 |  |
| 73 | Vayne | +0.30 | 0.77 | 0.47 |  |
| 74 | Sett | +0.28 | 0.98 | 0.70 |  |
| 75 | Rengar | +0.28 | 0.69 | 0.41 |  |
| 76 | Twitch | +0.27 | 0.27 | 0.00 |  |
| 77 | Ornn | +0.26 | 0.98 | 0.72 |  |
| 78 | Vi | +0.25 | 0.98 | 0.73 |  |
| 79 | Vel'Koz | +0.25 | 0.66 | 0.41 |  |
| 80 | Jax | +0.24 | 1.13 | 0.89 | attack dodge (Counter Strike) |
| 81 | Jayce | +0.24 | 0.68 | 0.44 |  |
| 82 | Yunara | +0.24 | 0.24 | 0.00 |  |
| 83 | Hwei | +0.23 | 0.81 | 0.58 |  |
| 84 | Veigar | +0.23 | 0.78 | 0.55 |  |
| 85 | Taric | +0.22 | 0.50 | 0.28 |  |
| 86 | Kai'Sa | +0.22 | 0.22 | 0.00 |  |
| 87 | Aatrox | +0.21 | 0.51 | 0.30 |  |
| 88 | Yorick | +0.21 | 0.50 | 0.29 |  |
| 89 | Olaf | +0.21 | 0.49 | 0.28 |  |
| 90 | Zaahen | +0.20 | 1.29 | 1.09 |  |
| 91 | Elise | +0.20 | 0.70 | 0.50 |  |
| 92 | Fiddlesticks | +0.19 | 1.11 | 0.92 |  |
| 93 | Sona | +0.19 | 0.74 | 0.55 |  |
| 94 | Quinn | +0.19 | 0.73 | 0.54 |  |
| 95 | Gangplank | +0.18 | 0.59 | 0.41 |  |
| 96 | Bel'Veth | +0.17 | 0.51 | 0.34 |  |
| 97 | Master Yi | +0.14 | 0.94 | 0.80 |  |
| 98 | Brand | +0.14 | 0.65 | 0.51 |  |
| 99 | Kennen | +0.13 | 0.68 | 0.55 |  |
| 100 | Lillia | +0.13 | 0.53 | 0.40 |  |
| 101 | Tristana | +0.12 | 0.72 | 0.60 |  |
| 102 | Kindred | +0.12 | 0.27 | 0.15 |  |
| 103 | Zyra | +0.10 | 0.64 | 0.54 |  |
| 104 | Neeko | +0.09 | 0.62 | 0.53 |  |
| 105 | Orianna | +0.08 | 0.64 | 0.56 |  |
| 106 | Lee Sin | +0.08 | 0.48 | 0.40 |  |
| 107 | Skarner | +0.07 | 0.59 | 0.52 |  |
| 108 | Nasus | +0.05 | 0.33 | 0.28 |  |
| 109 | Nunu & Willump | +0.03 | 0.60 | 0.57 |  |
| 110 | Malphite | 0.00 | 0.69 | 0.69 |  |
| 111 | Tryndamere | 0.00 | 0.00 | 0.00 |  |
| 112 | Shyvana | -0.01 | 0.50 | 0.51 |  |
| 113 | Ambessa | -0.02 | 0.48 | 0.50 |  |
| 114 | Xerath | -0.03 | 0.66 | 0.69 |  |
| 115 | Caitlyn | -0.04 | 0.24 | 0.28 |  |
| 116 | Ziggs | -0.05 | 0.67 | 0.72 |  |
| 117 | Ahri | -0.06 | 0.78 | 0.84 |  |
| 118 | Nautilus | -0.07 | 0.48 | 0.55 |  |
| 119 | Akshan | -0.09 | 0.19 | 0.28 |  |
| 120 | Azir | -0.11 | 0.65 | 0.76 |  |
| 121 | Swain | -0.11 | 0.62 | 0.73 |  |
| 122 | Kog'Maw | -0.12 | 0.16 | 0.28 |  |
| 123 | Jinx | -0.13 | 0.55 | 0.68 |  |
| 124 | Darius | -0.13 | 0.49 | 0.62 |  |
| 125 | Trundle | -0.13 | 0.49 | 0.62 |  |
| 126 | Annie | -0.14 | 0.65 | 0.79 |  |
| 127 | Kassadin | -0.14 | 0.51 | 0.65 |  |
| 128 | Jarvan IV | -0.14 | 0.48 | 0.62 |  |
| 129 | Evelynn | -0.15 | 1.15 | 1.30 |  |
| 130 | Draven | -0.16 | 0.72 | 0.88 |  |
| 131 | Renekton | -0.16 | 0.51 | 0.67 |  |
| 132 | Sylas | -0.17 | 0.50 | 0.67 |  |
| 133 | Irelia | -0.19 | 0.50 | 0.69 |  |
| 134 | Volibear | -0.20 | 0.50 | 0.70 |  |
| 135 | Hecarim | -0.21 | 0.48 | 0.69 |  |
| 136 | Varus | -0.22 | 0.18 | 0.40 |  |
| 137 | Karma | -0.22 | 0.13 | 0.35 |  |
| 138 | LeBlanc | -0.23 | 0.13 | 0.36 |  |
| 139 | Syndra | -0.24 | 0.63 | 0.87 |  |
| 140 | Ryze | -0.24 | 0.15 | 0.39 |  |
| 141 | Zed | -0.25 | 0.65 | 0.90 |  |
| 142 | Aphelios | -0.26 | 0.33 | 0.59 |  |
| 143 | Zeri | -0.27 | 0.28 | 0.55 |  |
| 144 | Ivern | -0.27 | 0.11 | 0.38 |  |
| 145 | Dr. Mundo | -0.27 | 0.00 | 0.27 |  |
| 146 | Briar | -0.28 | 0.48 | 0.76 |  |
| 147 | Smolder | -0.28 | 0.20 | 0.48 |  |
| 148 | Rumble | -0.28 | 0.00 | 0.28 |  |
| 149 | Qiyana | -0.29 | 0.48 | 0.77 |  |
| 150 | Wukong | -0.30 | 0.48 | 0.78 |  |
| 151 | Nidalee | -0.32 | 0.18 | 0.50 |  |
| 152 | Jhin | -0.34 | 0.17 | 0.51 |  |
| 153 | Corki | -0.35 | 0.20 | 0.55 |  |
| 154 | Pyke | -0.38 | 1.00 | 1.38 |  |
| 155 | Samira | -0.38 | 0.26 | 0.64 |  |
| 156 | Diana | -0.41 | 0.48 | 0.89 |  |
| 157 | Mel | -0.42 | 0.25 | 0.67 |  |
| 158 | Katarina | -0.42 | 0.00 | 0.42 |  |
| 159 | Karthus | -0.44 | 0.11 | 0.55 |  |
| 160 | Naafiri | -0.45 | 0.00 | 0.45 |  |
| 161 | Lucian | -0.47 | 0.21 | 0.68 |  |
| 162 | Kha'Zix | -0.48 | 0.00 | 0.48 |  |
| 163 | Miss Fortune | -0.49 | 0.20 | 0.69 |  |
| 164 | Ezreal | -0.50 | 0.20 | 0.70 |  |
| 165 | Lux | -0.50 | 0.18 | 0.68 |  |
| 166 | Senna | -0.55 | 0.22 | 0.77 |  |
| 167 | Graves | -0.56 | 0.14 | 0.70 |  |
| 168 | Illaoi | -0.79 | 0.00 | 0.79 |  |
| 169 | Talon | -0.79 | 0.00 | 0.79 |  |
| 170 | Locke | -0.88 | 0.00 | 0.88 |  |
| 171 | Akali | -0.90 | 0.00 | 0.90 |  |
| 172 | Ekko | -1.21 | 0.00 | 1.21 |  |

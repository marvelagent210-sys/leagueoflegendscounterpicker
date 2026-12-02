# Counters to Elise (patch 26.23)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Elise: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Elise wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Elise --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Fiora | +0.91 | +1.00 | +1.00 | +1.00 | +0.41 | +1.00 | +0.98 |
| 2 | K'Sante | +0.84 | +1.00 | +1.00 | +1.00 | +0.02 | +1.00 | +0.75 |
| 3 | Olaf | +0.84 | +1.00 | +1.00 | +1.00 | −0.08 | +1.00 | +0.94 |
| 4 | Vayne | +0.83 | +1.00 | +1.00 | +1.00 | +0.15 | – | +0.45 |
| 5 | Xayah | +0.83 | +1.00 | +1.00 | +1.00 | +0.12 | – | +0.52 |
| 6 | Diana | +0.82 | +1.00 | +1.00 | +1.00 | +0.10 | +1.00 | +0.18 |
| 7 | Dr. Mundo | +0.82 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | +0.69 |
| 8 | Kayle | +0.82 | +1.00 | +1.00 | +1.00 | +0.19 | – | +0.21 |
| 9 | Trundle | +0.81 | +1.00 | +1.00 | +1.00 | −0.18 | +1.00 | +0.73 |
| 10 | Nasus | +0.80 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | +0.27 |
| 11 | Ashe | +0.80 | +1.00 | +1.00 | +1.00 | +0.01 | – | +0.44 |
| 12 | Poppy | +0.80 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.14 |
| 13 | Yorick | +0.80 | +1.00 | +1.00 | +1.00 | −0.08 | +1.00 | +0.30 |
| 14 | Gnar | +0.80 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | +0.26 |
| 15 | Lulu | +0.80 | +1.00 | +1.00 | +1.00 | +0.10 | – | +0.07 |
| 16 | Jax | +0.79 | +1.00 | +1.00 | +1.00 | −0.11 | +1.00 | +0.19 |
| 17 | Syndra | +0.79 | +1.00 | +1.00 | +1.00 | +0.03 | – | +0.18 |
| 18 | Heimerdinger | +0.79 | +1.00 | +1.00 | +0.95 | +0.13 | – | +0.04 |
| 19 | Zilean | +0.79 | +1.00 | +1.00 | +1.00 | −0.00 | – | +0.20 |
| 20 | Aurora | +0.79 | +1.00 | +1.00 | +1.00 | −0.01 | – | +0.17 |
| 21 | Rammus | +0.78 | +1.00 | +1.00 | +1.00 | −0.21 | +1.00 | +0.32 |
| 22 | Shyvana | +0.78 | +1.00 | +1.00 | +1.00 | −0.15 | +1.00 | +0.11 |
| 23 | Corki | +0.78 | +1.00 | +1.00 | +1.00 | +0.02 | – | −0.01 |
| 24 | Samira | +0.78 | +1.00 | +1.00 | +1.00 | −0.04 | – | +0.17 |
| 25 | Sivir | +0.78 | +1.00 | +1.00 | +1.00 | −0.12 | – | +0.40 |
| 26 | Hwei | +0.78 | +1.00 | +1.00 | +1.00 | −0.01 | – | +0.03 |
| 27 | Darius | +0.78 | +1.00 | +1.00 | +1.00 | −0.16 | +1.00 | −0.01 |
| 28 | Kled | +0.78 | +1.00 | +1.00 | +1.00 | −0.18 | +1.00 | +0.04 |
| 29 | Kalista | +0.78 | +1.00 | +1.00 | +1.00 | −0.05 | – | +0.11 |
| 30 | Quinn | +0.77 | +1.00 | +1.00 | +1.00 | −0.00 | – | −0.05 |
| 31 | Ezreal | +0.77 | +1.00 | +1.00 | +0.99 | −0.02 | – | +0.00 |
| 32 | Aphelios | +0.77 | +1.00 | +1.00 | +1.00 | −0.03 | – | −0.03 |
| 33 | Twisted Fate | +0.76 | +1.00 | +1.00 | +1.00 | −0.09 | – | −0.13 |
| 34 | Volibear | +0.71 | +1.00 | +0.68 | +1.00 | −0.14 | +1.00 | +0.25 |
| 35 | Taric | +0.70 | +1.00 | +1.00 | +1.00 | −0.01 | −0.00 | +0.05 |
| 36 | Veigar | +0.70 | +0.96 | +1.00 | +0.72 | −0.03 | – | −0.04 |
| 37 | Rumble | +0.66 | +0.76 | +0.99 | +0.60 | −0.08 | +1.00 | +0.29 |
| 38 | Warwick | +0.60 | +1.00 | +1.00 | +0.00 | +0.14 | +1.00 | −0.35 |
| 39 | Viktor | +0.58 | +0.72 | +0.55 | +1.00 | −0.02 | – | +0.18 |
| 40 | Karma | +0.58 | +1.00 | +1.00 | +0.04 | +0.03 | – | +0.16 |
| 41 | Kog'Maw | +0.57 | +1.00 | +1.00 | +0.03 | −0.03 | – | +0.25 |
| 42 | Zeri | +0.57 | +1.00 | +1.00 | +0.14 | −0.37 | – | +0.78 |
| 43 | Wukong | +0.56 | +1.00 | +0.00 | +1.00 | −0.02 | +1.00 | +0.34 |
| 44 | Jhin | +0.55 | +1.00 | +1.00 | −0.04 | +0.05 | – | −0.03 |
| 45 | Gangplank | +0.52 | +1.00 | −0.28 | +1.00 | +0.01 | +1.00 | +0.76 |
| 46 | Anivia | +0.52 | +0.68 | +1.00 | +0.21 | −0.04 | – | +0.23 |
| 47 | Gwen | +0.47 | +1.00 | +0.93 | −1.00 | +0.31 | +1.00 | +0.83 |
| 48 | Neeko | +0.43 | +1.00 | +1.00 | −0.64 | +0.10 | – | −0.04 |
| 49 | Teemo | +0.42 | +1.00 | +1.00 | −0.76 | +0.01 | – | +0.54 |
| 50 | Annie | +0.42 | +1.00 | +1.00 | −0.73 | +0.10 | – | +0.14 |
| 51 | Caitlyn | +0.40 | +1.00 | +1.00 | −0.95 | +0.01 | +1.00 | −0.10 |
| 52 | Yone | +0.39 | +0.54 | +0.14 | +1.00 | −0.16 | +0.66 | −0.45 |
| 53 | Milio | +0.38 | +1.00 | +1.00 | −0.82 | +0.05 | – | −0.08 |
| 54 | Graves | +0.37 | +1.00 | +1.00 | −1.00 | −0.20 | +1.00 | +0.04 |
| 55 | Vel'Koz | +0.37 | +1.00 | +1.00 | −1.00 | +0.22 | – | −0.06 |
| 56 | Ziggs | +0.36 | +1.00 | +1.00 | −1.00 | +0.15 | – | +0.13 |
| 57 | Twitch | +0.36 | +1.00 | +1.00 | −0.91 | +0.02 | – | +0.12 |
| 58 | Sona | +0.36 | +1.00 | +1.00 | −1.00 | +0.03 | – | +0.33 |
| 59 | Varus | +0.36 | +1.00 | +1.00 | −1.00 | +0.06 | – | +0.25 |
| 60 | Mel | +0.35 | +1.00 | +1.00 | −1.00 | +0.09 | – | +0.13 |
| 61 | Cassiopeia | +0.35 | +1.00 | +1.00 | −1.00 | +0.09 | – | +0.01 |
| 62 | Lux | +0.35 | +1.00 | +1.00 | −1.00 | +0.04 | – | +0.15 |
| 63 | Zyra | +0.35 | +1.00 | +1.00 | −1.00 | +0.07 | – | +0.02 |
| 64 | Renata Glasc | +0.35 | +1.00 | +1.00 | −1.00 | +0.02 | – | +0.15 |
| 65 | Janna | +0.34 | +1.00 | +1.00 | −1.00 | +0.07 | – | +0.00 |
| 66 | Zoe | +0.34 | +1.00 | +1.00 | −1.00 | +0.05 | – | +0.02 |
| 67 | Miss Fortune | +0.34 | +1.00 | +1.00 | −1.00 | +0.03 | – | +0.06 |
| 68 | Aurelion Sol | +0.34 | +1.00 | +1.00 | −1.00 | +0.04 | – | +0.03 |
| 69 | Nami | +0.34 | +1.00 | +1.00 | −1.00 | +0.04 | – | −0.01 |
| 70 | Jinx | +0.34 | +1.00 | +1.00 | −1.00 | +0.04 | – | −0.03 |
| 71 | Malzahar | +0.34 | +1.00 | +1.00 | −1.00 | −0.01 | – | +0.12 |
| 72 | Ryze | +0.34 | +1.00 | +1.00 | −1.00 | +0.04 | – | −0.06 |
| 73 | Xerath | +0.34 | +1.00 | +1.00 | −1.00 | +0.02 | – | −0.01 |
| 74 | Draven | +0.34 | +1.00 | +1.00 | −1.00 | −0.01 | – | +0.08 |
| 75 | Brand | +0.33 | +0.99 | +0.99 | −1.00 | −0.01 | – | +0.04 |
| 76 | Ivern | +0.32 | +1.00 | +1.00 | −1.00 | −0.10 | – | +0.11 |
| 77 | Alistar | +0.32 | −0.94 | +1.00 | +1.00 | −0.03 | +1.00 | +0.19 |
| 78 | Bard | +0.32 | +1.00 | +1.00 | −1.00 | −0.09 | – | −0.04 |
| 79 | Nocturne | +0.31 | +1.00 | −1.00 | +1.00 | −0.14 | +1.00 | +0.71 |
| 80 | Swain | +0.29 | +1.00 | −0.79 | +1.00 | −0.01 | – | +0.15 |
| 81 | Senna | +0.27 | +0.89 | +0.89 | −1.00 | +0.01 | – | +0.00 |
| 82 | Orianna | +0.26 | +1.00 | −1.00 | +1.00 | +0.04 | – | +0.50 |
| 83 | Braum | +0.20 | +0.28 | +0.11 | +0.00 | −0.02 | +1.00 | +0.05 |
| 84 | Aatrox | +0.17 | −0.09 | −0.25 | +1.00 | −0.31 | +1.00 | −0.05 |
| 85 | Pantheon | +0.15 | +1.00 | +0.00 | −1.00 | +0.03 | +1.00 | +0.02 |
| 86 | Cho'Gath | +0.13 | +0.07 | +0.91 | −1.00 | −0.07 | +1.00 | −0.09 |
| 87 | Camille | +0.11 | −0.36 | −0.37 | +1.00 | −0.17 | +1.00 | +0.45 |
| 88 | Nidalee | +0.05 | +0.48 | +0.55 | −1.00 | −0.08 | – | −0.06 |
| 89 | Soraka | +0.03 | +0.46 | +0.43 | −1.00 | +0.04 | – | −0.06 |
| 90 | Udyr | +0.00 | +1.00 | −0.69 | −1.00 | −0.10 | +1.00 | +0.76 |
| 91 | Vi | −0.03 | −1.00 | −0.17 | +1.00 | −0.10 | +1.00 | −0.47 |
| 92 | Amumu | −0.04 | −0.07 | +0.38 | −1.00 | −0.10 | +0.98 | +0.05 |
| 93 | Master Yi | −0.05 | +1.00 | −1.00 | −0.94 | −0.08 | +1.00 | +1.00 |
| 94 | Ambessa | −0.08 | −1.00 | +1.00 | −0.93 | −0.09 | +1.00 | +0.41 |
| 95 | Zed | −0.09 | +1.00 | −1.00 | −1.00 | −0.12 | +1.00 | +0.60 |
| 96 | Sion | −0.10 | −0.40 | −0.40 | +0.00 | −0.01 | +1.00 | +0.00 |
| 97 | Illaoi | −0.11 | −0.44 | +0.38 | −1.00 | −0.02 | +1.00 | +0.08 |
| 98 | Zaahen | −0.12 | −0.86 | −0.85 | +1.00 | +0.07 | +1.00 | +0.01 |
| 99 | Yasuo | −0.15 | −0.78 | −1.00 | +1.00 | −0.08 | +1.00 | +0.07 |
| 100 | Garen | −0.16 | −0.66 | −0.60 | +1.00 | −0.09 | −0.32 | +0.01 |
| 101 | Malphite | −0.18 | −1.00 | −1.00 | +1.00 | +0.07 | +1.00 | +0.26 |
| 102 | Tryndamere | −0.18 | −0.93 | −0.94 | +1.00 | −0.23 | +1.00 | +0.48 |
| 103 | Xin Zhao | −0.19 | +0.16 | −0.08 | −1.00 | −0.16 | +0.49 | −0.68 |
| 104 | Riven | −0.20 | −1.00 | −1.00 | +1.00 | −0.09 | +1.00 | +0.32 |
| 105 | Shen | −0.21 | −0.95 | −0.96 | +1.00 | +0.02 | +0.57 | +0.08 |
| 106 | Renekton | −0.22 | −1.00 | −1.00 | +1.00 | −0.15 | +1.00 | +0.00 |
| 107 | Yunara | −0.25 | −0.82 | −0.83 | +0.81 | +0.12 | – | +0.23 |
| 108 | Singed | −0.25 | +0.15 | −0.87 | −0.71 | −0.18 | +1.00 | +0.03 |
| 109 | Jayce | −0.29 | −1.00 | −0.63 | +0.06 | −0.08 | +1.00 | +0.42 |
| 110 | Smolder | −0.30 | −0.92 | −1.00 | +1.00 | +0.00 | – | +0.18 |
| 111 | Zac | −0.36 | −1.00 | −1.00 | +0.80 | −0.14 | +0.10 | −0.24 |
| 112 | Leona | −0.39 | −1.00 | −0.02 | −1.00 | −0.16 | +0.99 | −0.11 |
| 113 | Nilah | −0.41 | −1.00 | −1.00 | +1.00 | −0.04 | −1.00 | −0.03 |
| 114 | Skarner | −0.41 | −1.00 | −1.00 | +0.00 | −0.03 | +0.97 | −0.09 |
| 115 | Lillia | −0.42 | −1.00 | −0.33 | −1.00 | −0.07 | +1.00 | +0.45 |
| 116 | Mordekaiser | −0.44 | −1.00 | −0.95 | −0.28 | −0.04 | +1.00 | +0.14 |
| 117 | Ornn | −0.46 | −0.45 | −0.56 | −1.00 | −0.03 | +0.02 | −0.01 |
| 118 | Vex | −0.52 | −0.96 | −0.92 | +0.01 | −0.01 | – | +0.06 |
| 119 | Lissandra | −0.52 | −1.00 | −1.00 | +0.00 | +0.12 | – | +0.26 |
| 120 | Rengar | −0.54 | −1.00 | −1.00 | −1.00 | +0.22 | +1.00 | +0.57 |
| 121 | Sylas | −0.56 | −1.00 | −1.00 | −1.00 | +0.03 | +1.00 | +0.61 |
| 122 | Bel'Veth | −0.58 | −1.00 | −0.88 | −1.00 | −0.03 | +1.00 | −0.06 |
| 123 | Jarvan IV | −0.58 | −1.00 | −1.00 | −1.00 | −0.07 | +1.00 | +0.52 |
| 124 | Rakan | −0.59 | −0.88 | −1.00 | −1.00 | −0.22 | +1.00 | +0.34 |
| 125 | Tristana | −0.59 | −1.00 | −1.00 | −0.84 | −0.11 | +1.00 | −0.01 |
| 126 | Kha'Zix | −0.59 | −1.00 | −1.00 | −1.00 | −0.10 | +1.00 | +0.53 |
| 127 | Evelynn | −0.59 | −1.00 | −1.00 | −1.00 | +0.04 | +1.00 | +0.04 |
| 128 | Morgana | −0.59 | −1.00 | −1.00 | −1.00 | +0.01 | +1.00 | +0.14 |
| 129 | Lee Sin | −0.59 | −1.00 | −0.98 | −0.98 | −0.08 | +1.00 | +0.22 |
| 130 | Galio | −0.60 | −1.00 | −1.00 | −1.00 | +0.03 | +1.00 | −0.01 |
| 131 | Irelia | −0.60 | −1.00 | −1.00 | −1.00 | −0.01 | +1.00 | +0.02 |
| 132 | Sett | −0.60 | −1.00 | −1.00 | −1.00 | −0.11 | +1.00 | +0.28 |
| 133 | Sejuani | −0.60 | −1.00 | −1.00 | −1.00 | −0.10 | +1.00 | +0.23 |
| 134 | Kassadin | −0.60 | −1.00 | −1.00 | −1.00 | −0.04 | +1.00 | +0.06 |
| 135 | Locke | −0.61 | −1.00 | −1.00 | −1.00 | −0.14 | +1.00 | +0.29 |
| 136 | Shaco | −0.61 | −1.00 | −1.00 | −1.00 | −0.07 | +1.00 | +0.05 |
| 137 | Maokai | −0.61 | −1.00 | −1.00 | −1.00 | −0.11 | +1.00 | +0.16 |
| 138 | Rell | −0.61 | −1.00 | −1.00 | −1.00 | −0.09 | +1.00 | +0.09 |
| 139 | Talon | −0.61 | −1.00 | −1.00 | −1.00 | −0.10 | +1.00 | +0.10 |
| 140 | Naafiri | −0.61 | −1.00 | −1.00 | −1.00 | −0.06 | +1.00 | −0.05 |
| 141 | Hecarim | −0.61 | −1.00 | −1.00 | −1.00 | −0.11 | +1.00 | +0.06 |
| 142 | Kayn | −0.61 | −1.00 | −1.00 | −1.00 | −0.14 | +1.00 | +0.13 |
| 143 | Fizz | −0.62 | −1.00 | −1.00 | −1.00 | −0.14 | +1.00 | +0.07 |
| 144 | Gragas | −0.62 | −1.00 | −1.00 | −1.00 | −0.20 | +1.00 | +0.22 |
| 145 | Rek'Sai | −0.62 | −1.00 | −1.00 | −1.00 | −0.13 | +1.00 | −0.02 |
| 146 | Viego | −0.62 | −1.00 | −1.00 | −1.00 | −0.14 | +1.00 | −0.01 |
| 147 | Katarina | −0.62 | −1.00 | −1.00 | −1.00 | −0.19 | +1.00 | +0.14 |
| 148 | Vladimir | −0.63 | −1.00 | −1.00 | −1.00 | −0.23 | +1.00 | +0.13 |
| 149 | Qiyana | −0.63 | −1.00 | −1.00 | −1.00 | −0.29 | +1.00 | +0.30 |
| 150 | Briar | −0.65 | −1.00 | −1.00 | −1.00 | −0.39 | +1.00 | +0.14 |
| 151 | Tahm Kench | −0.66 | −1.00 | −1.00 | −1.00 | −0.01 | +0.52 | −0.14 |
| 152 | Nautilus | −0.67 | −1.00 | −1.00 | −1.00 | +0.00 | +0.44 | −0.31 |
| 153 | Karthus | −0.69 | −1.00 | −1.00 | −1.00 | +0.02 | +0.07 | +0.04 |
| 154 | Urgot | −0.69 | −1.00 | −1.00 | −1.00 | +0.07 | +0.07 | −0.13 |
| 155 | Akali | −0.70 | −1.00 | −1.00 | −1.00 | −0.07 | +0.15 | +0.00 |
| 156 | Nunu & Willump | −0.70 | −1.00 | −1.00 | −1.00 | +0.14 | −0.19 | +0.02 |
| 157 | Ekko | −0.71 | −1.00 | −1.00 | −1.00 | −0.13 | +0.14 | −0.04 |
| 158 | Ahri | −0.74 | −1.00 | −1.00 | −0.84 | −0.07 | – | +0.30 |
| 159 | Lucian | −0.74 | −0.87 | −1.00 | −1.00 | −0.06 | – | +0.14 |
| 160 | Taliyah | −0.75 | −1.00 | −1.00 | −1.00 | +0.11 | – | +0.20 |
| 161 | Blitzcrank | −0.75 | −1.00 | −1.00 | −1.00 | −0.07 | −0.43 | +0.02 |
| 162 | Seraphine | −0.75 | −0.92 | −0.92 | −1.00 | −0.06 | – | −0.18 |
| 163 | Kindred | −0.76 | −1.00 | −1.00 | −1.00 | −0.01 | – | +0.34 |
| 164 | Azir | −0.77 | −1.00 | −1.00 | −1.00 | +0.04 | – | +0.09 |
| 165 | Akshan | −0.77 | −1.00 | −1.00 | −1.00 | −0.03 | – | +0.18 |
| 166 | LeBlanc | −0.78 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.01 |
| 167 | Fiddlesticks | −0.78 | −1.00 | −1.00 | −1.00 | +0.00 | – | −0.13 |
| 168 | Kai'Sa | −0.79 | −0.97 | −0.97 | −0.98 | −0.19 | – | −0.05 |
| 169 | Thresh | −0.80 | −1.00 | −1.00 | −1.00 | −0.08 | −0.90 | +0.06 |
| 170 | Yuumi | −0.81 | −1.00 | −1.00 | −1.00 | −0.06 | −1.00 | +0.02 |
| 171 | Kennen | −0.82 | −1.00 | −1.00 | −1.00 | −0.25 | – | +0.00 |
| 172 | Pyke | −0.82 | −1.00 | −1.00 | −1.00 | −0.12 | −1.00 | −0.04 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Elise's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Elise's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Elise` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Fizz (net +0.90)

- **0.70** untargetable: Playful makes Fizz untargetable, dodging Elise's Cocoon. Untargetable for 0.75 s; Cocoon takes 0.94 s to land, enough to react. (Fizz E Playful → Elise E Cocoon)
- **0.51** untargetable: Playful makes Fizz untargetable, dodging Elise's Venomous Bite. Untargetable for 0.75 s; Venomous Bite takes 0.66 s to land, enough to react. (Fizz E Playful → Elise Q Venomous Bite)
- **0.38** untargetable: Playful makes Fizz untargetable, dodging Elise's Neurotoxin. Untargetable for 0.75 s; Neurotoxin takes 0.51 s to land, enough to react. (Fizz E Playful → Elise Q Neurotoxin)
- Watch out: Elise's basic attacks reach 375 units farther than Fizz's (550 vs 175 attack range).

#### 2. Sivir (net +0.76)

- **0.51** spell shield: Spell Shield's spell shield blocks Elise's Cocoon. Spell shield for 1.5 s, long enough to use ahead of Cocoon. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Elise E Cocoon)
- **0.36** spell shield: Spell Shield's spell shield blocks Elise's Venomous Bite. Spell shield for 1.5 s, long enough to use ahead of Venomous Bite. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Elise Q Venomous Bite)
- **0.27** spell shield: Spell Shield's spell shield blocks Elise's Neurotoxin. Spell shield for 1.5 s, long enough to use ahead of Neurotoxin. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Elise Q Neurotoxin)

#### 3. Maokai (net +0.69)

- **0.70** untargetable: Twisted Advance makes Maokai untargetable, dodging Elise's Cocoon. Untargetable for 1.4 s; Cocoon takes 0.94 s to land, enough to react. (Maokai W Twisted Advance → Elise E Cocoon)
- **0.46** untargetable: Twisted Advance makes Maokai untargetable, dodging Elise's Venomous Bite. Untargetable for 1.4 s; Venomous Bite takes 0.66 s to land, enough to react. (Maokai W Twisted Advance → Elise Q Venomous Bite)
- **0.34** untargetable: Twisted Advance makes Maokai untargetable, dodging Elise's Neurotoxin. Untargetable for 1.4 s; Neurotoxin takes 0.51 s to land, enough to react. (Maokai W Twisted Advance → Elise Q Neurotoxin)
- Watch out: Elise's basic attacks reach 425 units farther than Maokai's (550 vs 125 attack range).

#### 4. Braum (net +0.63)

- **0.70** projectile block: Unbreakable blocks Elise's Cocoon, a projectile. Unbreakable for 4 s, long enough to use ahead of Cocoon. (Braum E Unbreakable → Elise E Cocoon)
- **0.38** projectile block: Unbreakable blocks Elise's Neurotoxin, a projectile. Unbreakable for 4 s, long enough to use ahead of Neurotoxin. (Braum E Unbreakable → Elise Q Neurotoxin)
- **0.23** projectile block: Unbreakable blocks Elise's basic attacks, which are projectiles (in Elise). Unbreakable lasts 4 s on a 8 s cooldown. (Braum E Unbreakable → Elise basic attacks)
- Watch out: Elise's basic attacks reach 425 units farther than Braum's (550 vs 125 attack range).

#### 5. Samira (net +0.63)

- **0.47** projectile block: Blade Whirl blocks Elise's Cocoon, a projectile. Blade Whirl for 0.75 s; Cocoon takes 0.94 s to land, enough to react. (Samira W Blade Whirl → Elise E Cocoon)
- **0.25** projectile block: Blade Whirl blocks Elise's Neurotoxin, a projectile. Blade Whirl for 0.75 s; Neurotoxin takes 0.51 s to land, enough to react. (Samira W Blade Whirl → Elise Q Neurotoxin)
- **0.14** projectile block: Blade Whirl blocks Elise's basic attacks, which are projectiles (in Elise). Blade Whirl lasts 0.75 s on a 22 s cooldown. (Samira W Blade Whirl → Elise basic attacks)

#### 6. Mel (net +0.61)

- **0.45** projectile block: Rebuttal blocks Elise's Cocoon, a projectile. Rebuttal for ?; Cocoon takes 0.94 s to land, enough to react. (Mel W Rebuttal → Elise E Cocoon)
- **0.25** projectile block: Rebuttal blocks Elise's Neurotoxin, a projectile. Rebuttal for ?; Neurotoxin takes 0.51 s to land, enough to react. (Mel W Rebuttal → Elise Q Neurotoxin)
- **0.13** projectile block: Rebuttal blocks Elise's basic attacks, which are projectiles (in Elise). Rebuttal lasts ? on a 24 s cooldown. (Mel W Rebuttal → Elise basic attacks)

#### 7. Yuumi (net +0.60)

- **0.70** untargetable: You and Me! makes Yuumi untargetable, dodging Elise's Cocoon. Untargetable for ?; Cocoon takes 0.94 s to land, enough to react. Does not destroy inbound projectiles, special cased to be targetable to turrets. (Yuumi W You and Me! → Elise E Cocoon)
- **0.60** untargetable: You and Me! makes Yuumi untargetable, dodging Elise's Venomous Bite. Untargetable for ?; Venomous Bite takes 0.66 s to land, enough to react. Does not destroy inbound projectiles, special cased to be targetable to turrets. (Yuumi W You and Me! → Elise Q Venomous Bite)
- **0.45** untargetable: You and Me! makes Yuumi untargetable, dodging Elise's Neurotoxin. Untargetable for ?; Neurotoxin takes 0.51 s to land, enough to react. Does not destroy inbound projectiles, special cased to be targetable to turrets. (Yuumi W You and Me! → Elise Q Neurotoxin)
- Watch out: Cocoon's stun interrupts Yuumi's Final Chapter (normal channel).

#### 8. Nocturne (net +0.60)

- **0.63** spell shield: Shroud of Darkness's spell shield blocks Elise's Cocoon. Spell shield for 1.5 s, long enough to use ahead of Cocoon. A spell shield blocks only the first enemy ability that reaches it. (Nocturne W Shroud of Darkness → Elise E Cocoon)
- **0.42** spell shield: Shroud of Darkness's spell shield blocks Elise's Venomous Bite. Spell shield for 1.5 s, long enough to use ahead of Venomous Bite. A spell shield blocks only the first enemy ability that reaches it. (Nocturne W Shroud of Darkness → Elise Q Venomous Bite)
- **0.32** spell shield: Shroud of Darkness's spell shield blocks Elise's Neurotoxin. Spell shield for 1.5 s, long enough to use ahead of Neurotoxin. A spell shield blocks only the first enemy ability that reaches it. (Nocturne W Shroud of Darkness → Elise Q Neurotoxin)
- Watch out: Elise's basic attacks reach 425 units farther than Nocturne's (550 vs 125 attack range).

#### 9. Fiora (net +0.59)

- **0.64** parry: Riposte parries Elise's Cocoon and stuns back. Parry for 0.75 s; Cocoon takes 0.94 s to land, enough to react. Negating Cocoon's immobilizing effect turns Riposte's slow into a stun (2 s). (Fiora W Riposte → Elise E Cocoon)
- **0.38** parry: Riposte parries Elise's Venomous Bite. Parry for 0.75 s; Venomous Bite takes 0.66 s to land, enough to react. (Fiora W Riposte → Elise Q Venomous Bite)
- **0.28** parry: Riposte parries Elise's Neurotoxin. Parry for 0.75 s; Neurotoxin takes 0.51 s to land, enough to react. (Fiora W Riposte → Elise Q Neurotoxin)
- Watch out: Elise's basic attacks reach 400 units farther than Fiora's (550 vs 150 attack range).

#### 10. Vladimir (net +0.56)

- **0.54** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Elise's Cocoon. Untargetable for 2 s, long enough to use ahead of Cocoon. (Vladimir W Sanguine Pool → Elise E Cocoon)
- **0.38** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Elise's Venomous Bite. Untargetable for 2 s, long enough to use ahead of Venomous Bite. (Vladimir W Sanguine Pool → Elise Q Venomous Bite)
- **0.28** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Elise's Neurotoxin. Untargetable for 2 s, long enough to use ahead of Neurotoxin. (Vladimir W Sanguine Pool → Elise Q Neurotoxin)
- Watch out: Elise's basic attacks reach 100 units farther than Vladimir's (550 vs 450 attack range).

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Fizz | +0.90 | 1.05 | 0.15 |  |
| 2 | Sivir | +0.76 | 0.76 | 0.00 |  |
| 3 | Maokai | +0.69 | 1.01 | 0.32 |  |
| 4 | Braum | +0.63 | 0.95 | 0.32 | projectile block (Unbreakable) |
| 5 | Samira | +0.63 | 0.63 | 0.00 | projectile block (Blade Whirl) |
| 6 | Mel | +0.61 | 0.61 | 0.00 | projectile block (Rebuttal) |
| 7 | Yuumi | +0.60 | 1.11 | 0.51 |  |
| 8 | Nocturne | +0.60 | 0.92 | 0.32 |  |
| 9 | Fiora | +0.59 | 0.91 | 0.32 |  |
| 10 | Vladimir | +0.56 | 0.80 | 0.24 |  |
| 11 | Lissandra | +0.53 | 0.53 | 0.00 |  |
| 12 | Yasuo | +0.52 | 0.72 | 0.20 | projectile block (Wind Wall) |
| 13 | Bard | +0.52 | 0.52 | 0.00 |  |
| 14 | Xayah | +0.50 | 0.50 | 0.00 |  |
| 15 | Gwen | +0.44 | 0.76 | 0.32 |  |
| 16 | Cassiopeia | +0.43 | 0.43 | 0.00 |  |
| 17 | Kayle | +0.42 | 0.42 | 0.00 |  |
| 18 | Udyr | +0.38 | 0.70 | 0.32 |  |
| 19 | Morgana | +0.38 | 0.54 | 0.16 |  |
| 20 | Camille | +0.35 | 0.51 | 0.16 |  |
| 21 | Aurora | +0.35 | 0.50 | 0.15 |  |
| 22 | Teemo | +0.35 | 0.43 | 0.08 | blind (Blinding Dart) |
| 23 | Milio | +0.35 | 0.35 | 0.00 |  |
| 24 | Rek'Sai | +0.32 | 0.52 | 0.20 |  |
| 25 | Lulu | +0.30 | 0.30 | 0.00 |  |
| 26 | Singed | +0.28 | 0.93 | 0.65 |  |
| 27 | Zed | +0.28 | 0.50 | 0.22 |  |
| 28 | Kalista | +0.25 | 0.25 | 0.00 |  |
| 29 | Master Yi | +0.23 | 0.76 | 0.53 |  |
| 30 | Hwei | +0.23 | 0.23 | 0.00 |  |
| 31 | Jinx | +0.23 | 0.23 | 0.00 |  |
| 32 | Evelynn | +0.22 | 0.52 | 0.30 |  |
| 33 | Varus | +0.21 | 0.32 | 0.11 |  |
| 34 | Ahri | +0.21 | 0.21 | 0.00 |  |
| 35 | Kled | +0.20 | 0.32 | 0.12 |  |
| 36 | Veigar | +0.20 | 0.20 | 0.00 |  |
| 37 | Viktor | +0.20 | 0.20 | 0.00 |  |
| 38 | Vex | +0.19 | 0.19 | 0.00 |  |
| 39 | Jax | +0.15 | 0.47 | 0.32 |  |
| 40 | Nilah | +0.13 | 0.39 | 0.26 |  |
| 41 | Zaahen | +0.13 | 0.33 | 0.20 |  |
| 42 | Shaco | +0.10 | 0.52 | 0.42 |  |
| 43 | Tristana | +0.09 | 0.09 | 0.00 |  |
| 44 | Malzahar | +0.08 | 0.48 | 0.40 |  |
| 45 | Xin Zhao | +0.06 | 0.36 | 0.30 |  |
| 46 | Annie | +0.03 | 0.03 | 0.00 |  |
| 47 | Anivia | 0.00 | 0.00 | 0.00 |  |
| 48 | Aphelios | 0.00 | 0.00 | 0.00 |  |
| 49 | Ashe | 0.00 | 0.00 | 0.00 |  |
| 50 | Azir | 0.00 | 0.00 | 0.00 |  |
| 51 | Brand | 0.00 | 0.00 | 0.00 |  |
| 52 | Corki | 0.00 | 0.00 | 0.00 |  |
| 53 | Draven | 0.00 | 0.00 | 0.00 |  |
| 54 | Ezreal | 0.00 | 0.00 | 0.00 |  |
| 55 | Gnar | 0.00 | 0.00 | 0.00 |  |
| 56 | Heimerdinger | 0.00 | 0.00 | 0.00 |  |
| 57 | Jayce | 0.00 | 0.00 | 0.00 |  |
| 58 | Karma | 0.00 | 0.00 | 0.00 |  |
| 59 | Kennen | 0.00 | 0.00 | 0.00 |  |
| 60 | Kindred | 0.00 | 0.00 | 0.00 |  |
| 61 | Kog'Maw | 0.00 | 0.00 | 0.00 |  |
| 62 | Lux | 0.00 | 0.00 | 0.00 |  |
| 63 | Nami | 0.00 | 0.00 | 0.00 |  |
| 64 | Nidalee | 0.00 | 0.00 | 0.00 |  |
| 65 | Orianna | 0.00 | 0.00 | 0.00 |  |
| 66 | Renata Glasc | 0.00 | 0.00 | 0.00 |  |
| 67 | Seraphine | 0.00 | 0.00 | 0.00 |  |
| 68 | Smolder | 0.00 | 0.00 | 0.00 |  |
| 69 | Sona | 0.00 | 0.00 | 0.00 |  |
| 70 | Soraka | 0.00 | 0.00 | 0.00 |  |
| 71 | Swain | 0.00 | 0.00 | 0.00 |  |
| 72 | Syndra | 0.00 | 0.00 | 0.00 |  |
| 73 | Yunara | 0.00 | 0.00 | 0.00 |  |
| 74 | Zeri | 0.00 | 0.00 | 0.00 |  |
| 75 | Ziggs | 0.00 | 0.00 | 0.00 |  |
| 76 | Zilean | 0.00 | 0.00 | 0.00 |  |
| 77 | Zoe | 0.00 | 0.00 | 0.00 |  |
| 78 | Zyra | 0.00 | 0.00 | 0.00 |  |
| 79 | Yone | -0.02 | 0.13 | 0.15 |  |
| 80 | Alistar | -0.05 | 0.27 | 0.32 |  |
| 81 | Thresh | -0.05 | 0.00 | 0.05 |  |
| 82 | Graves | -0.07 | 0.00 | 0.07 |  |
| 83 | Aurelion Sol | -0.08 | 0.00 | 0.08 |  |
| 84 | LeBlanc | -0.08 | 0.00 | 0.08 |  |
| 85 | Poppy | -0.11 | 0.41 | 0.52 |  |
| 86 | Malphite | -0.11 | 0.21 | 0.32 |  |
| 87 | Kai'Sa | -0.11 | 0.00 | 0.11 |  |
| 88 | Neeko | -0.11 | 0.00 | 0.11 |  |
| 89 | Senna | -0.11 | 0.00 | 0.11 |  |
| 90 | Twitch | -0.11 | 0.00 | 0.11 |  |
| 91 | Kayn | -0.13 | 0.52 | 0.65 |  |
| 92 | Rakan | -0.14 | 0.00 | 0.14 |  |
| 93 | Vayne | -0.14 | 0.00 | 0.14 |  |
| 94 | Jarvan IV | -0.15 | 0.00 | 0.15 |  |
| 95 | Sylas | -0.15 | 0.00 | 0.15 |  |
| 96 | Briar | -0.16 | 0.00 | 0.16 |  |
| 97 | K'Sante | -0.16 | 0.00 | 0.16 |  |
| 98 | Urgot | -0.16 | 0.00 | 0.16 |  |
| 99 | Lillia | -0.18 | 0.00 | 0.18 |  |
| 100 | Gangplank | -0.19 | 0.46 | 0.65 |  |
| 101 | Amumu | -0.19 | 0.13 | 0.32 |  |
| 102 | Quinn | -0.19 | 0.00 | 0.19 |  |
| 103 | Pantheon | -0.20 | 0.50 | 0.70 |  |
| 104 | Hecarim | -0.20 | 0.00 | 0.20 |  |
| 105 | Ornn | -0.20 | 0.00 | 0.20 |  |
| 106 | Rell | -0.20 | 0.00 | 0.20 |  |
| 107 | Ivern | -0.21 | 0.00 | 0.21 |  |
| 108 | Shen | -0.22 | 0.45 | 0.67 |  |
| 109 | Caitlyn | -0.22 | 0.06 | 0.28 |  |
| 110 | Ambessa | -0.22 | 0.00 | 0.22 |  |
| 111 | Bel'Veth | -0.22 | 0.00 | 0.22 |  |
| 112 | Ekko | -0.22 | 0.00 | 0.22 |  |
| 113 | Lee Sin | -0.22 | 0.00 | 0.22 |  |
| 114 | Riven | -0.22 | 0.00 | 0.22 |  |
| 115 | Volibear | -0.22 | 0.00 | 0.22 |  |
| 116 | Rengar | -0.23 | 0.56 | 0.79 |  |
| 117 | Rammus | -0.27 | 0.32 | 0.59 |  |
| 118 | Katarina | -0.28 | 0.32 | 0.60 |  |
| 119 | Irelia | -0.28 | 0.00 | 0.28 |  |
| 120 | Jhin | -0.28 | 0.00 | 0.28 |  |
| 121 | Lucian | -0.28 | 0.00 | 0.28 |  |
| 122 | Miss Fortune | -0.28 | 0.00 | 0.28 |  |
| 123 | Vel'Koz | -0.28 | 0.00 | 0.28 |  |
| 124 | Aatrox | -0.30 | 0.00 | 0.30 |  |
| 125 | Nautilus | -0.30 | 0.00 | 0.30 |  |
| 126 | Tryndamere | -0.30 | 0.00 | 0.30 |  |
| 127 | Nasus | -0.32 | 0.33 | 0.65 |  |
| 128 | Olaf | -0.32 | 0.33 | 0.65 |  |
| 129 | Diana | -0.32 | 0.00 | 0.32 |  |
| 130 | Illaoi | -0.32 | 0.00 | 0.32 |  |
| 131 | Kassadin | -0.32 | 0.00 | 0.32 |  |
| 132 | Leona | -0.32 | 0.00 | 0.32 |  |
| 133 | Locke | -0.32 | 0.00 | 0.32 |  |
| 134 | Renekton | -0.32 | 0.00 | 0.32 |  |
| 135 | Sejuani | -0.32 | 0.00 | 0.32 |  |
| 136 | Sett | -0.32 | 0.00 | 0.32 |  |
| 137 | Shyvana | -0.32 | 0.00 | 0.32 |  |
| 138 | Xerath | -0.32 | 0.00 | 0.32 |  |
| 139 | Akali | -0.33 | 0.00 | 0.33 |  |
| 140 | Akshan | -0.35 | 0.00 | 0.35 |  |
| 141 | Ryze | -0.35 | 0.00 | 0.35 |  |
| 142 | Twisted Fate | -0.35 | 0.00 | 0.35 |  |
| 143 | Talon | -0.36 | 0.00 | 0.36 |  |
| 144 | Sion | -0.39 | 0.35 | 0.74 |  |
| 145 | Janna | -0.40 | 0.00 | 0.40 |  |
| 146 | Wukong | -0.40 | 0.00 | 0.40 |  |
| 147 | Qiyana | -0.40 | 0.00 | 0.40 |  |
| 148 | Viego | -0.42 | 0.00 | 0.42 |  |
| 149 | Garen | -0.43 | 0.18 | 0.61 |  |
| 150 | Pyke | -0.43 | 0.00 | 0.43 |  |
| 151 | Karthus | -0.44 | 0.00 | 0.44 |  |
| 152 | Fiddlesticks | -0.45 | 0.00 | 0.45 |  |
| 153 | Warwick | -0.46 | 0.41 | 0.87 |  |
| 154 | Gragas | -0.48 | 0.00 | 0.48 |  |
| 155 | Taliyah | -0.48 | 0.00 | 0.48 |  |
| 156 | Zac | -0.51 | 0.26 | 0.77 |  |
| 157 | Mordekaiser | -0.53 | 0.08 | 0.61 |  |
| 158 | Kha'Zix | -0.53 | 0.00 | 0.53 |  |
| 159 | Vi | -0.60 | 0.00 | 0.60 |  |
| 160 | Darius | -0.61 | 0.00 | 0.61 |  |
| 161 | Naafiri | -0.61 | 0.00 | 0.61 |  |
| 162 | Trundle | -0.61 | 0.00 | 0.61 |  |
| 163 | Yorick | -0.61 | 0.00 | 0.61 |  |
| 164 | Blitzcrank | -0.65 | 0.00 | 0.65 |  |
| 165 | Cho'Gath | -0.65 | 0.00 | 0.65 |  |
| 166 | Dr. Mundo | -0.65 | 0.00 | 0.65 |  |
| 167 | Rumble | -0.65 | 0.00 | 0.65 |  |
| 168 | Skarner | -0.65 | 0.00 | 0.65 |  |
| 169 | Taric | -0.65 | 0.00 | 0.65 |  |
| 170 | Tahm Kench | -0.80 | 0.00 | 0.80 |  |
| 171 | Galio | -0.81 | 0.00 | 0.81 |  |
| 172 | Nunu & Willump | -1.14 | 0.00 | 1.14 |  |

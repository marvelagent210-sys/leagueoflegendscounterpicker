# Counters to Caitlyn (patch 26.23)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Caitlyn: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Caitlyn wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Caitlyn --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Gwen | +0.86 | +1.00 | +1.00 | +1.00 | +0.35 | +1.00 | +0.22 |
| 2 | Zeri | +0.85 | +1.00 | +1.00 | +1.00 | +0.02 | +1.00 | +1.00 |
| 3 | Vayne | +0.85 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +1.00 |
| 4 | Kindred | +0.84 | +1.00 | +1.00 | +1.00 | +0.09 | +1.00 | +0.61 |
| 5 | Malphite | +0.84 | +1.00 | +1.00 | +1.00 | +0.11 | +1.00 | +0.55 |
| 6 | Jax | +0.84 | +1.00 | +1.00 | +1.00 | −0.00 | +1.00 | +0.84 |
| 7 | Fiora | +0.84 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.94 |
| 8 | Nasus | +0.84 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | +1.00 |
| 9 | Yorick | +0.84 | +1.00 | +1.00 | +1.00 | −0.08 | +1.00 | +1.00 |
| 10 | Poppy | +0.83 | +1.00 | +1.00 | +1.00 | +0.07 | +1.00 | +0.47 |
| 11 | K'Sante | +0.83 | +1.00 | +1.00 | +1.00 | −0.11 | +1.00 | +1.00 |
| 12 | Trundle | +0.83 | +1.00 | +1.00 | +1.00 | −0.15 | +1.00 | +1.00 |
| 13 | Diana | +0.83 | +1.00 | +1.00 | +1.00 | +0.14 | +1.00 | +0.11 |
| 14 | Shyvana | +0.83 | +1.00 | +1.00 | +1.00 | −0.08 | +1.00 | +0.73 |
| 15 | Renekton | +0.82 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.61 |
| 16 | Teemo | +0.82 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | +0.51 |
| 17 | Camille | +0.82 | +1.00 | +1.00 | +1.00 | −0.08 | +1.00 | +0.69 |
| 18 | Xin Zhao | +0.82 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | +0.66 |
| 19 | Vi | +0.82 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | +0.38 |
| 20 | Dr. Mundo | +0.82 | +1.00 | +1.00 | +1.00 | −0.08 | +1.00 | +0.65 |
| 21 | Sylas | +0.82 | +1.00 | +1.00 | +1.00 | −0.11 | +1.00 | +0.64 |
| 22 | Warwick | +0.81 | +1.00 | +1.00 | +1.00 | −0.22 | +1.00 | +0.95 |
| 23 | Ashe | +0.81 | +0.99 | +0.99 | +1.00 | −0.04 | – | +0.75 |
| 24 | Kog'Maw | +0.81 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | +0.35 |
| 25 | Zaahen | +0.81 | +1.00 | +1.00 | +1.00 | −0.11 | +1.00 | +0.52 |
| 26 | Azir | +0.81 | +1.00 | +1.00 | +1.00 | +0.05 | +1.00 | +0.05 |
| 27 | Tryndamere | +0.81 | +1.00 | +1.00 | +1.00 | −0.16 | +1.00 | +0.61 |
| 28 | Nocturne | +0.80 | +1.00 | +1.00 | +1.00 | −0.28 | +1.00 | +0.89 |
| 29 | Senna | +0.80 | +1.00 | +1.00 | +1.00 | +0.09 | – | +0.19 |
| 30 | Udyr | +0.80 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | +0.13 |
| 31 | Kayle | +0.80 | +1.00 | +1.00 | +1.00 | +0.01 | – | +0.32 |
| 32 | Xayah | +0.80 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | +0.06 |
| 33 | Rammus | +0.80 | +1.00 | +1.00 | +1.00 | −0.17 | +1.00 | +0.41 |
| 34 | Tristana | +0.79 | +1.00 | +1.00 | +1.00 | +0.00 | – | +0.18 |
| 35 | Mordekaiser | +0.78 | +0.98 | +0.98 | +0.99 | −0.15 | +0.98 | +0.42 |
| 36 | Darius | +0.78 | +1.00 | +0.88 | +1.00 | −0.06 | +0.95 | +0.50 |
| 37 | Yunara | +0.77 | +0.94 | +0.95 | +1.00 | −0.01 | – | +0.46 |
| 38 | Tahm Kench | +0.76 | +0.93 | +0.93 | +1.00 | −0.06 | +0.99 | +0.15 |
| 39 | Volibear | +0.76 | +1.00 | +0.90 | +1.00 | −0.13 | +0.55 | +0.99 |
| 40 | Sion | +0.74 | +0.94 | +0.77 | +1.00 | −0.08 | +0.99 | +0.45 |
| 41 | Rengar | +0.71 | +1.00 | +1.00 | +1.00 | +0.37 | −0.76 | +0.59 |
| 42 | Viego | +0.71 | +0.78 | +0.78 | +1.00 | −0.06 | +0.78 | +0.96 |
| 43 | Zac | +0.69 | +0.87 | +0.87 | +0.97 | −0.25 | +0.95 | +0.13 |
| 44 | Jinx | +0.68 | +1.00 | +1.00 | +0.37 | +0.02 | +1.00 | +0.04 |
| 45 | Ivern | +0.66 | +1.00 | +1.00 | +1.00 | −0.09 | −0.30 | +0.08 |
| 46 | Ambessa | +0.65 | +0.65 | +0.65 | +1.00 | −0.07 | +1.00 | +0.61 |
| 47 | Master Yi | +0.64 | +1.00 | +1.00 | +0.00 | +0.02 | +1.00 | +0.79 |
| 48 | Rumble | +0.63 | +0.99 | +0.99 | +1.00 | −0.12 | −0.83 | +0.64 |
| 49 | Olaf | +0.62 | +1.00 | +1.00 | +1.00 | −0.17 | −0.77 | +0.53 |
| 50 | Corki | +0.61 | +1.00 | +1.00 | +0.22 | +0.00 | +0.63 | +0.00 |
| 51 | Fizz | +0.60 | +0.35 | +0.80 | +1.00 | −0.13 | +1.00 | +0.56 |
| 52 | Lulu | +0.59 | +0.93 | +0.43 | +1.00 | +0.02 | +0.43 | +0.16 |
| 53 | Braum | +0.58 | +0.94 | +0.42 | +1.00 | −0.03 | +0.26 | +0.40 |
| 54 | Nilah | +0.58 | +1.00 | +0.21 | +1.00 | +0.04 | +0.54 | +0.30 |
| 55 | Leona | +0.57 | +0.56 | +0.78 | +0.80 | −0.04 | +0.80 | +0.01 |
| 56 | Sejuani | +0.55 | −0.04 | +1.00 | +1.00 | −0.08 | +1.00 | +0.38 |
| 57 | Irelia | +0.54 | +0.38 | +0.71 | +1.00 | −0.03 | +0.49 | +0.47 |
| 58 | Swain | +0.48 | +0.40 | +0.65 | +0.89 | +0.01 | +0.42 | +0.00 |
| 59 | Garen | +0.45 | +1.00 | +0.33 | +1.00 | −0.07 | −1.00 | +0.59 |
| 60 | Gangplank | +0.45 | +1.00 | +1.00 | −1.00 | +0.05 | +1.00 | +0.84 |
| 61 | Riven | +0.39 | +1.00 | −0.03 | +1.00 | +0.03 | −1.00 | +0.84 |
| 62 | Jarvan IV | +0.35 | +1.00 | −0.95 | +1.00 | −0.00 | +1.00 | +0.75 |
| 63 | Wukong | +0.33 | +1.00 | −0.18 | +1.00 | −0.01 | −1.00 | +0.60 |
| 64 | Orianna | +0.33 | +1.00 | −0.24 | +1.00 | +0.07 | −0.79 | +0.11 |
| 65 | Rek'Sai | +0.33 | +1.00 | −0.07 | +1.00 | −0.15 | −1.00 | +0.32 |
| 66 | Zed | +0.32 | +1.00 | −1.00 | +1.00 | −0.08 | +1.00 | +0.65 |
| 67 | Kalista | +0.30 | −0.40 | +0.33 | +0.99 | −0.03 | +0.95 | +0.51 |
| 68 | Naafiri | +0.29 | +1.00 | −1.00 | +1.00 | −0.10 | +0.83 | +0.45 |
| 69 | Graves | +0.29 | +1.00 | +1.00 | −1.00 | +0.35 | −0.71 | +0.11 |
| 70 | Rakan | +0.27 | +1.00 | −1.00 | +1.00 | −0.21 | +0.94 | +0.13 |
| 71 | Varus | +0.26 | −0.02 | +0.07 | +1.00 | +0.01 | – | +0.32 |
| 72 | Cho'Gath | +0.19 | −0.11 | −0.11 | +0.85 | −0.08 | +0.87 | +0.00 |
| 73 | Yasuo | +0.19 | +0.78 | +0.89 | −1.00 | +0.04 | −0.76 | +0.83 |
| 74 | Samira | +0.19 | +0.80 | +0.89 | −0.74 | +0.04 | −1.00 | +0.10 |
| 75 | Anivia | +0.15 | +0.22 | +0.22 | +0.13 | −0.07 | – | +0.18 |
| 76 | Kai'Sa | +0.11 | −0.33 | +0.25 | +1.00 | −0.07 | −0.85 | +0.54 |
| 77 | Galio | +0.09 | −0.03 | −0.06 | +0.58 | −0.12 | −0.02 | +0.30 |
| 78 | Lillia | +0.08 | −0.13 | −0.10 | +0.84 | −0.05 | −0.49 | +0.54 |
| 79 | Taric | +0.04 | +0.08 | +0.06 | +0.07 | +0.03 | −0.13 | +0.02 |
| 80 | Vel'Koz | +0.04 | −0.02 | −0.60 | +1.00 | +0.28 | −0.51 | +0.09 |
| 81 | Aphelios | +0.01 | −0.39 | −0.36 | +1.00 | −0.06 | +0.01 | +0.13 |
| 82 | Karthus | +0.00 | +0.00 | −0.00 | +0.00 | +0.02 | +0.00 | +0.03 |
| 83 | Amumu | −0.04 | −0.64 | −0.61 | +0.84 | +0.00 | +0.84 | +0.45 |
| 84 | Sona | −0.07 | +0.07 | +0.59 | −0.94 | +0.00 | −0.66 | +0.42 |
| 85 | Pantheon | −0.07 | −0.23 | −0.28 | +0.79 | −0.15 | −0.93 | +0.29 |
| 86 | Yone | −0.12 | −0.50 | −0.53 | +1.00 | −0.25 | −0.66 | +0.82 |
| 87 | Maokai | −0.12 | −1.00 | +1.00 | −1.00 | +0.04 | +0.63 | +0.14 |
| 88 | Lucian | −0.13 | −1.00 | −0.20 | +1.00 | −0.03 | −0.52 | +0.49 |
| 89 | Thresh | −0.18 | +0.03 | +0.43 | −1.00 | −0.01 | −1.00 | +0.17 |
| 90 | Kayn | −0.18 | −0.79 | +0.58 | −1.00 | −0.10 | +0.71 | +0.26 |
| 91 | Lee Sin | −0.19 | −1.00 | −1.00 | +1.00 | −0.07 | +1.00 | +0.44 |
| 92 | Kennen | −0.19 | −0.99 | −0.99 | +1.00 | −0.12 | +1.00 | +0.44 |
| 93 | Hecarim | −0.20 | −1.00 | −1.00 | +1.00 | −0.18 | +1.00 | +0.45 |
| 94 | Sett | −0.21 | −1.00 | −1.00 | +0.91 | +0.01 | +0.93 | +0.28 |
| 95 | Kled | −0.23 | −1.00 | −0.35 | +1.00 | −0.14 | −1.00 | +0.58 |
| 96 | Quinn | −0.23 | −0.23 | −0.24 | −0.07 | −0.04 | −1.00 | +0.10 |
| 97 | Zilean | −0.25 | −1.00 | −0.94 | +1.00 | +0.01 | +0.17 | +0.32 |
| 98 | Bel'Veth | −0.26 | −0.51 | −0.92 | +1.00 | −0.03 | −1.00 | +0.05 |
| 99 | Skarner | −0.28 | −1.00 | −1.00 | +1.00 | −0.13 | +0.24 | +0.33 |
| 100 | Briar | −0.28 | −0.88 | −0.88 | +1.00 | −0.15 | −0.43 | +0.48 |
| 101 | Gragas | −0.33 | −0.90 | −0.90 | +1.00 | −0.01 | −1.00 | +0.40 |
| 102 | Illaoi | −0.34 | −1.00 | −1.00 | +0.90 | −0.15 | −0.00 | +0.10 |
| 103 | Shaco | −0.37 | −1.00 | +0.01 | −1.00 | −0.21 | +1.00 | +0.15 |
| 104 | Alistar | −0.38 | −1.00 | −0.14 | −1.00 | +0.01 | +1.00 | +0.17 |
| 105 | Sivir | −0.39 | −1.00 | −1.00 | +1.00 | −0.09 | −1.00 | +0.53 |
| 106 | Aurelion Sol | −0.39 | −1.00 | −1.00 | +1.00 | +0.08 | −1.00 | −0.02 |
| 107 | Urgot | −0.41 | −1.00 | −1.00 | +0.96 | −0.13 | −1.00 | +0.38 |
| 108 | Elise | −0.41 | −1.00 | −1.00 | +0.93 | −0.01 | −1.00 | +0.09 |
| 109 | Twisted Fate | −0.43 | −1.00 | −1.00 | +0.92 | −0.07 | −1.00 | −0.09 |
| 110 | Neeko | −0.43 | −1.00 | −1.00 | +0.79 | −0.05 | −0.86 | +0.06 |
| 111 | Singed | −0.44 | −1.00 | −1.00 | +0.86 | −0.17 | −1.00 | +0.27 |
| 112 | Shen | −0.49 | −1.00 | −1.00 | +0.00 | −0.01 | +0.00 | +0.23 |
| 113 | Talon | −0.50 | −1.00 | −0.20 | −1.00 | −0.04 | −0.15 | +0.44 |
| 114 | Jayce | −0.51 | −0.88 | −0.29 | −0.82 | +0.07 | −1.00 | +0.71 |
| 115 | Twitch | −0.52 | −0.78 | −0.91 | −0.57 | +0.05 | +0.04 | +0.05 |
| 116 | Jhin | −0.55 | −0.94 | −0.92 | +0.04 | +0.05 | −1.00 | +0.02 |
| 117 | Evelynn | −0.69 | −0.78 | −0.78 | −1.00 | −0.05 | −1.00 | +0.20 |
| 118 | Ornn | −0.69 | −1.00 | −0.58 | −1.00 | −0.05 | −0.98 | +0.17 |
| 119 | Zoe | −0.70 | −0.98 | −1.00 | −0.63 | +0.09 | −1.00 | +0.09 |
| 120 | Smolder | −0.72 | −1.00 | −1.00 | −0.86 | +0.02 | −0.68 | +0.42 |
| 121 | Gnar | −0.74 | −0.94 | −0.94 | −1.00 | +0.03 | −0.92 | +0.43 |
| 122 | Kassadin | −0.75 | −1.00 | −0.81 | −1.00 | −0.20 | −1.00 | +0.69 |
| 123 | Mel | −0.75 | −0.90 | −0.99 | −1.00 | +0.09 | −1.00 | +0.13 |
| 124 | Akali | −0.75 | −0.99 | −0.98 | −0.98 | +0.06 | −0.96 | +0.48 |
| 125 | Aurora | −0.76 | −0.94 | −0.95 | −1.00 | +0.00 | −0.97 | +0.25 |
| 126 | Cassiopeia | −0.76 | −0.96 | −1.00 | −0.92 | +0.00 | −1.00 | +0.28 |
| 127 | Nunu & Willump | −0.76 | −1.00 | −1.00 | −1.00 | +0.14 | −1.00 | +0.37 |
| 128 | Draven | −0.77 | −1.00 | −1.00 | −0.91 | −0.03 | −0.97 | +0.33 |
| 129 | Lissandra | −0.77 | −1.00 | −1.00 | −1.00 | +0.09 | −1.00 | +0.34 |
| 130 | Nautilus | −0.77 | −1.00 | −1.00 | −1.00 | +0.08 | −1.00 | +0.35 |
| 131 | Ziggs | −0.77 | −1.00 | −1.00 | −1.00 | +0.13 | −1.00 | +0.15 |
| 132 | Kha'Zix | −0.77 | −1.00 | −1.00 | −1.00 | −0.05 | −1.00 | +0.68 |
| 133 | Annie | −0.78 | −1.00 | −1.00 | −1.00 | −0.08 | – | +0.27 |
| 134 | Rell | −0.78 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | +0.20 |
| 135 | Miss Fortune | −0.78 | −0.99 | −1.00 | −1.00 | +0.03 | −1.00 | +0.23 |
| 136 | Blitzcrank | −0.78 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | +0.15 |
| 137 | Xerath | −0.78 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | +0.25 |
| 138 | Veigar | −0.78 | −1.00 | −1.00 | −1.00 | +0.09 | −1.00 | +0.07 |
| 139 | Syndra | −0.78 | −1.00 | −1.00 | −1.00 | −0.02 | −1.00 | +0.38 |
| 140 | Janna | −0.78 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | +0.20 |
| 141 | Milio | −0.78 | −1.00 | −1.00 | −0.93 | −0.00 | −1.00 | +0.05 |
| 142 | Seraphine | −0.79 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | +0.32 |
| 143 | Malzahar | −0.79 | −1.00 | −1.00 | −1.00 | −0.02 | −1.00 | +0.26 |
| 144 | Vex | −0.79 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | +0.28 |
| 145 | Hwei | −0.79 | −1.00 | −0.99 | −0.99 | −0.02 | −1.00 | +0.12 |
| 146 | Nidalee | −0.79 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | +0.32 |
| 147 | Yuumi | −0.79 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | +0.15 |
| 148 | Lux | −0.80 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | +0.06 |
| 149 | Ahri | −0.80 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | +0.19 |
| 150 | Akshan | −0.80 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | +0.17 |
| 151 | Katarina | −0.80 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | +0.16 |
| 152 | Soraka | −0.80 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | +0.02 |
| 153 | Zyra | −0.80 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | +0.06 |
| 154 | Morgana | −0.80 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | +0.08 |
| 155 | Ezreal | −0.80 | −1.00 | −1.00 | −1.00 | −0.02 | −1.00 | +0.09 |
| 156 | Renata Glasc | −0.80 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | +0.10 |
| 157 | Heimerdinger | −0.80 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | +0.04 |
| 158 | LeBlanc | −0.80 | −1.00 | −1.00 | −1.00 | −0.12 | −1.00 | +0.34 |
| 159 | Taliyah | −0.80 | −1.00 | −1.00 | −1.00 | +0.00 | −1.00 | −0.01 |
| 160 | Karma | −0.80 | −1.00 | −1.00 | −1.00 | −0.08 | −1.00 | +0.21 |
| 161 | Nami | −0.80 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | +0.00 |
| 162 | Brand | −0.81 | −1.00 | −1.00 | −1.00 | −0.06 | −1.00 | +0.02 |
| 163 | Viktor | −0.81 | −1.00 | −1.00 | −1.00 | −0.09 | −1.00 | +0.11 |
| 164 | Locke | −0.81 | −1.00 | −1.00 | −1.00 | −0.10 | −1.00 | +0.00 |
| 165 | Ryze | −0.81 | −1.00 | −1.00 | −1.00 | −0.10 | −1.00 | +0.03 |
| 166 | Qiyana | −0.81 | −1.00 | −1.00 | −1.00 | −0.20 | −1.00 | +0.31 |
| 167 | Ekko | −0.82 | −1.00 | −1.00 | −1.00 | −0.12 | −1.00 | +0.03 |
| 168 | Aatrox | −0.82 | −1.00 | −1.00 | −1.00 | −0.23 | −0.95 | +0.21 |
| 169 | Vladimir | −0.82 | −1.00 | −1.00 | −1.00 | −0.17 | −1.00 | +0.09 |
| 170 | Fiddlesticks | −0.82 | −1.00 | −1.00 | −1.00 | −0.25 | −1.00 | +0.25 |
| 171 | Pyke | −0.83 | −0.99 | −1.00 | −1.00 | −0.23 | −1.00 | +0.04 |
| 172 | Bard | −0.84 | −1.00 | −1.00 | −1.00 | −0.23 | −1.00 | +0.00 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Caitlyn's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Caitlyn's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Caitlyn` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Braum (net +1.23)

- **0.60** projectile block: Unbreakable blocks Caitlyn's 90 Caliber Net, a projectile. Unbreakable for 4 s, long enough to use ahead of 90 Caliber Net. (Braum E Unbreakable → Caitlyn E 90 Caliber Net)
- **0.55** projectile block: Unbreakable blocks Caitlyn's Ace in the Hole, a projectile. Unbreakable for 4 s, long enough to use ahead of Ace in the Hole. (Braum E Unbreakable → Caitlyn R Ace in the Hole)
- **0.50** projectile block: Unbreakable blocks Caitlyn's basic attacks, which are projectiles. Unbreakable lasts 4 s on a 8 s cooldown. (Braum E Unbreakable → Caitlyn basic attacks)
- Watch out: Caitlyn's basic attacks reach 525 units farther than Braum's (650 vs 125 attack range).

#### 2. Yasuo (net +1.21)

- **0.55** projectile block: Wind Wall blocks Caitlyn's Ace in the Hole, a projectile. Wind Wall for 4 s, long enough to use ahead of Ace in the Hole. (Yasuo W Wind Wall → Caitlyn R Ace in the Hole)
- **0.41** projectile block: Wind Wall blocks Caitlyn's 90 Caliber Net, a projectile. Wind Wall for 4 s, long enough to use ahead of 90 Caliber Net. (Yasuo W Wind Wall → Caitlyn E 90 Caliber Net)
- **0.39** projectile block: Wind Wall blocks Caitlyn's basic attacks, which are projectiles. Wind Wall lasts 4 s on a 17 s cooldown. (Yasuo W Wind Wall → Caitlyn basic attacks)
- Watch out: Caitlyn's basic attacks reach 475 units farther than Yasuo's (650 vs 175 attack range).

#### 3. Rell (net +1.16)

- **0.28** interrupt: Ferromancy: Crash Down's airborne interrupts Caitlyn's Ace in the Hole (normal channel). Ferromancy: Crash Down must land during the channel. (Rell W Ferromancy: Crash Down → Caitlyn R Ace in the Hole)
- **0.28** interrupt: Ferromancy: Mount Up's airborne interrupts Caitlyn's Ace in the Hole (normal channel). Ferromancy: Mount Up must land during the channel. (Rell W Ferromancy: Mount Up → Caitlyn R Ace in the Hole)
- **0.28** interrupt: Full Tilt's stun interrupts Caitlyn's Ace in the Hole (normal channel). Full Tilt must land during the channel. (Rell E Full Tilt → Caitlyn R Ace in the Hole)
- Watch out: Caitlyn's basic attacks reach 475 units farther than Rell's (650 vs 175 attack range).

#### 4. Fizz (net +1.07)

- **0.70** untargetable: Playful makes Fizz untargetable, dodging Caitlyn's Yordle Snap Trap. Untargetable for 0.75 s; Yordle Snap Trap takes 0.25 s to land, enough to react. (Fizz E Playful → Caitlyn W Yordle Snap Trap)
- **0.55** untargetable: Playful makes Fizz untargetable, dodging Caitlyn's Ace in the Hole. Untargetable for 0.75 s; Ace in the Hole takes 1.47 s to land, enough to react. (Fizz E Playful → Caitlyn R Ace in the Hole)
- **0.28** interrupt: Chum the Waters's airborne interrupts Caitlyn's Ace in the Hole (normal channel). Chum the Waters must land during the channel. (Fizz R Chum the Waters → Caitlyn R Ace in the Hole)
- Watch out: Caitlyn's basic attacks reach 475 units farther than Fizz's (650 vs 175 attack range).

#### 5. Maokai (net +0.89)

- **0.70** untargetable: Twisted Advance makes Maokai untargetable, dodging Caitlyn's Yordle Snap Trap. Untargetable for 1.4 s; Yordle Snap Trap takes 0.25 s to land, enough to react. (Maokai W Twisted Advance → Caitlyn W Yordle Snap Trap)
- **0.55** untargetable: Twisted Advance makes Maokai untargetable, dodging Caitlyn's Ace in the Hole. Untargetable for 1.4 s; Ace in the Hole takes 1.47 s to land, enough to react. (Maokai W Twisted Advance → Caitlyn R Ace in the Hole)
- **0.28** interrupt: Bramble Smash's airborne interrupts Caitlyn's Ace in the Hole (normal channel). Bramble Smash must land during the channel. (Maokai Q Bramble Smash → Caitlyn R Ace in the Hole)
- Watch out: Caitlyn's basic attacks reach 525 units farther than Maokai's (650 vs 125 attack range).

#### 6. Camille (net +0.89)

- **0.55** untargetable: The Hextech Ultimatum makes Camille untargetable, dodging Caitlyn's Ace in the Hole. Untargetable for 0.5 s; Ace in the Hole takes 1.47 s to land, enough to react. (Camille R The Hextech Ultimatum → Caitlyn R Ace in the Hole)
- **0.33** untargetable: The Hextech Ultimatum makes Camille untargetable, dodging Caitlyn's Yordle Snap Trap. Untargetable for 0.5 s; Yordle Snap Trap takes 0.25 s to land, enough to react. (Camille R The Hextech Ultimatum → Caitlyn W Yordle Snap Trap)
- **0.28** interrupt: The Hextech Ultimatum's airborne interrupts Caitlyn's Ace in the Hole (normal channel). The Hextech Ultimatum must land during the channel. (Camille R The Hextech Ultimatum → Caitlyn R Ace in the Hole)
- Watch out: Caitlyn's basic attacks reach 525 units farther than Camille's (650 vs 125 attack range).

#### 7. Nocturne (net +0.83)

- **0.63** spell shield: Shroud of Darkness's spell shield blocks Caitlyn's Yordle Snap Trap. Spell shield for 1.5 s, long enough to use ahead of Yordle Snap Trap. A spell shield blocks only the first enemy ability that reaches it. (Nocturne W Shroud of Darkness → Caitlyn W Yordle Snap Trap)
- **0.55** spell shield: Shroud of Darkness's spell shield blocks Caitlyn's Ace in the Hole. Spell shield for 1.5 s, long enough to use ahead of Ace in the Hole. A spell shield blocks only the first enemy ability that reaches it. (Nocturne W Shroud of Darkness → Caitlyn R Ace in the Hole)
- **0.28** interrupt: Unspeakable Horror's fear interrupts Caitlyn's Ace in the Hole (normal channel). Unspeakable Horror must land during the channel. (Nocturne E Unspeakable Horror → Caitlyn R Ace in the Hole)
- Watch out: Caitlyn's basic attacks reach 525 units farther than Nocturne's (650 vs 125 attack range).

#### 8. Yuumi (net +0.78)

- **0.70** untargetable: You and Me! makes Yuumi untargetable, dodging Caitlyn's Yordle Snap Trap. Untargetable for ?; Yordle Snap Trap takes 0.25 s to land, enough to react. Does not destroy inbound projectiles, special cased to be targetable to turrets. (Yuumi W You and Me! → Caitlyn W Yordle Snap Trap)
- **0.55** untargetable: You and Me! makes Yuumi untargetable, dodging Caitlyn's Ace in the Hole. Untargetable for ?; Ace in the Hole takes 1.47 s to land, enough to react. Does not destroy inbound projectiles, special cased to be targetable to turrets. (Yuumi W You and Me! → Caitlyn R Ace in the Hole)
- Watch out: Caitlyn's basic attacks reach 225 units farther than Yuumi's (650 vs 425 attack range).

#### 9. Kayn (net +0.76)

- **0.55** untargetable: Umbral Trespass makes Kayn untargetable, dodging Caitlyn's Ace in the Hole. Untargetable for 0.25 s; Ace in the Hole takes 1.47 s to land, enough to react. (Kayn R Umbral Trespass → Caitlyn R Ace in the Hole)
- **0.33** untargetable: Umbral Trespass makes Kayn untargetable, dodging Caitlyn's Yordle Snap Trap. Untargetable for 0.25 s; Yordle Snap Trap takes 0.25 s to land, enough to react. (Kayn R Umbral Trespass → Caitlyn W Yordle Snap Trap)
- **0.28** interrupt: Blade's Reach's airborne interrupts Caitlyn's Ace in the Hole (normal channel). Blade's Reach must land during the channel. (Kayn W Blade's Reach → Caitlyn R Ace in the Hole)
- Watch out: Caitlyn's basic attacks reach 475 units farther than Kayn's (650 vs 175 attack range).

#### 10. Rek'Sai (net +0.76)

- **0.55** untargetable: Void Rush makes Rek'Sai untargetable, dodging Caitlyn's Ace in the Hole. Untargetable for 1.5 s, long enough to use ahead of Ace in the Hole. (Rek'Sai R Void Rush → Caitlyn R Ace in the Hole)
- **0.33** untargetable: Void Rush makes Rek'Sai untargetable, dodging Caitlyn's Yordle Snap Trap. Untargetable for 1.5 s, long enough to use ahead of Yordle Snap Trap. (Rek'Sai R Void Rush → Caitlyn W Yordle Snap Trap)
- **0.28** interrupt: Unburrow's airborne interrupts Caitlyn's Ace in the Hole (normal channel). Unburrow must land during the channel. (Rek'Sai W Unburrow → Caitlyn R Ace in the Hole)
- Watch out: Caitlyn's basic attacks reach 475 units farther than Rek'Sai's (650 vs 175 attack range).

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Braum | +1.23 | 1.59 | 0.36 | projectile block (Unbreakable), projectile block (Unbreakable), projectile block (Unbreakable) |
| 2 | Yasuo | +1.21 | 1.45 | 0.24 | projectile block (Wind Wall), projectile block (Wind Wall) |
| 3 | Rell | +1.16 | 1.40 | 0.24 |  |
| 4 | Fizz | +1.07 | 1.25 | 0.18 |  |
| 5 | Maokai | +0.89 | 1.25 | 0.36 |  |
| 6 | Camille | +0.89 | 1.07 | 0.18 |  |
| 7 | Nocturne | +0.83 | 1.19 | 0.36 |  |
| 8 | Yuumi | +0.78 | 0.98 | 0.20 |  |
| 9 | Kayn | +0.76 | 1.00 | 0.24 |  |
| 10 | Rek'Sai | +0.76 | 1.00 | 0.24 |  |
| 11 | Malzahar | +0.75 | 1.02 | 0.27 |  |
| 12 | Samira | +0.75 | 0.84 | 0.09 | projectile block (Blade Whirl) |
| 13 | Lissandra | +0.71 | 0.80 | 0.09 |  |
| 14 | Zaahen | +0.69 | 0.93 | 0.24 |  |
| 15 | Taliyah | +0.68 | 0.79 | 0.11 |  |
| 16 | K'Sante | +0.66 | 0.84 | 0.18 |  |
| 17 | Mel | +0.65 | 0.83 | 0.18 | projectile block (Rebuttal) |
| 18 | Bard | +0.65 | 0.79 | 0.14 |  |
| 19 | Zac | +0.64 | 1.00 | 0.36 |  |
| 20 | Evelynn | +0.60 | 1.00 | 0.40 |  |
| 21 | Fiora | +0.58 | 0.94 | 0.36 |  |
| 22 | Lulu | +0.58 | 0.76 | 0.18 |  |
| 23 | Rammus | +0.56 | 0.92 | 0.36 |  |
| 24 | Warwick | +0.56 | 0.80 | 0.24 |  |
| 25 | Kled | +0.56 | 0.74 | 0.18 |  |
| 26 | Anivia | +0.56 | 0.56 | 0.00 |  |
| 27 | Master Yi | +0.54 | 0.90 | 0.36 |  |
| 28 | Sivir | +0.54 | 0.81 | 0.27 |  |
| 29 | Galio | +0.54 | 0.78 | 0.24 |  |
| 30 | Udyr | +0.52 | 0.88 | 0.36 |  |
| 31 | Alistar | +0.50 | 0.86 | 0.36 |  |
| 32 | Sejuani | +0.48 | 0.84 | 0.36 |  |
| 33 | Tahm Kench | +0.48 | 0.84 | 0.36 |  |
| 34 | Gnar | +0.48 | 0.56 | 0.08 |  |
| 35 | Vladimir | +0.46 | 0.82 | 0.36 |  |
| 36 | Viktor | +0.46 | 0.68 | 0.22 |  |
| 37 | Xayah | +0.46 | 0.68 | 0.22 |  |
| 38 | Fiddlesticks | +0.46 | 0.56 | 0.10 |  |
| 39 | Gwen | +0.45 | 0.81 | 0.36 |  |
| 40 | Yone | +0.45 | 0.63 | 0.18 |  |
| 41 | Aurelion Sol | +0.45 | 0.54 | 0.09 |  |
| 42 | Zed | +0.44 | 0.68 | 0.24 |  |
| 43 | Heimerdinger | +0.44 | 0.62 | 0.18 |  |
| 44 | Thresh | +0.44 | 0.56 | 0.12 |  |
| 45 | Milio | +0.42 | 0.64 | 0.22 |  |
| 46 | Shen | +0.40 | 0.64 | 0.24 |  |
| 47 | Cassiopeia | +0.39 | 0.57 | 0.18 |  |
| 48 | Shaco | +0.36 | 1.00 | 0.64 |  |
| 49 | Janna | +0.36 | 0.54 | 0.18 |  |
| 50 | Nami | +0.36 | 0.54 | 0.18 |  |
| 51 | Rakan | +0.35 | 0.56 | 0.21 |  |
| 52 | Renata Glasc | +0.35 | 0.53 | 0.18 |  |
| 53 | Aurora | +0.33 | 0.68 | 0.35 |  |
| 54 | Riven | +0.32 | 0.56 | 0.24 |  |
| 55 | Vi | +0.32 | 0.56 | 0.24 |  |
| 56 | Xin Zhao | +0.31 | 0.67 | 0.36 |  |
| 57 | Ahri | +0.31 | 0.40 | 0.09 |  |
| 58 | Kalista | +0.31 | 0.38 | 0.07 |  |
| 59 | Ornn | +0.30 | 0.54 | 0.24 |  |
| 60 | Vex | +0.30 | 0.39 | 0.09 |  |
| 61 | Urgot | +0.29 | 0.56 | 0.27 |  |
| 62 | Seraphine | +0.29 | 0.51 | 0.22 |  |
| 63 | Poppy | +0.28 | 0.64 | 0.36 |  |
| 64 | Annie | +0.28 | 0.28 | 0.00 |  |
| 65 | Ashe | +0.28 | 0.28 | 0.00 |  |
| 66 | Kayle | +0.28 | 0.28 | 0.00 |  |
| 67 | Tristana | +0.26 | 0.26 | 0.00 |  |
| 68 | Amumu | +0.25 | 0.61 | 0.36 |  |
| 69 | Nilah | +0.25 | 0.61 | 0.36 |  |
| 70 | Morgana | +0.24 | 0.60 | 0.36 |  |
| 71 | Hwei | +0.23 | 0.41 | 0.18 |  |
| 72 | Azir | +0.22 | 0.28 | 0.06 |  |
| 73 | Elise | +0.22 | 0.28 | 0.06 |  |
| 74 | Veigar | +0.21 | 0.39 | 0.18 |  |
| 75 | Gragas | +0.20 | 0.56 | 0.36 |  |
| 76 | Leona | +0.20 | 0.56 | 0.36 |  |
| 77 | Sett | +0.20 | 0.56 | 0.36 |  |
| 78 | Ziggs | +0.19 | 0.28 | 0.09 |  |
| 79 | Zoe | +0.19 | 0.28 | 0.09 |  |
| 80 | Quinn | +0.17 | 0.28 | 0.11 |  |
| 81 | Twisted Fate | +0.17 | 0.28 | 0.11 |  |
| 82 | Viego | +0.16 | 0.56 | 0.40 |  |
| 83 | Jax | +0.16 | 0.52 | 0.36 |  |
| 84 | Malphite | +0.14 | 0.50 | 0.36 |  |
| 85 | Jayce | +0.14 | 0.28 | 0.14 |  |
| 86 | Zyra | +0.14 | 0.28 | 0.14 |  |
| 87 | Blitzcrank | +0.12 | 0.84 | 0.72 |  |
| 88 | Pyke | +0.10 | 0.56 | 0.46 |  |
| 89 | Brand | +0.10 | 0.28 | 0.18 |  |
| 90 | Briar | +0.10 | 0.28 | 0.18 |  |
| 91 | Draven | +0.10 | 0.28 | 0.18 |  |
| 92 | Jarvan IV | +0.10 | 0.28 | 0.18 |  |
| 93 | Kennen | +0.10 | 0.28 | 0.18 |  |
| 94 | Soraka | +0.10 | 0.28 | 0.18 |  |
| 95 | Sylas | +0.10 | 0.28 | 0.18 |  |
| 96 | Syndra | +0.10 | 0.28 | 0.18 |  |
| 97 | Zilean | +0.10 | 0.28 | 0.18 |  |
| 98 | Sona | +0.08 | 0.26 | 0.18 |  |
| 99 | Sion | +0.07 | 0.79 | 0.72 |  |
| 100 | Orianna | +0.06 | 0.28 | 0.22 |  |
| 101 | Swain | +0.06 | 0.28 | 0.22 |  |
| 102 | Vel'Koz | +0.06 | 0.28 | 0.22 |  |
| 103 | Xerath | +0.06 | 0.28 | 0.22 |  |
| 104 | Teemo | +0.04 | 0.47 | 0.43 | blind (Blinding Dart) |
| 105 | Bel'Veth | +0.04 | 0.28 | 0.24 |  |
| 106 | Lee Sin | +0.04 | 0.28 | 0.24 |  |
| 107 | Pantheon | +0.04 | 0.28 | 0.24 |  |
| 108 | Volibear | +0.04 | 0.28 | 0.24 |  |
| 109 | Jinx | +0.04 | 0.26 | 0.22 |  |
| 110 | Ambessa | +0.02 | 0.26 | 0.24 |  |
| 111 | Hecarim | +0.02 | 0.26 | 0.24 |  |
| 112 | Neeko | -0.03 | 0.28 | 0.31 |  |
| 113 | Lillia | -0.04 | 0.25 | 0.29 |  |
| 114 | Yunara | -0.07 | 0.00 | 0.07 |  |
| 115 | Aatrox | -0.08 | 0.28 | 0.36 |  |
| 116 | Diana | -0.08 | 0.28 | 0.36 |  |
| 117 | Irelia | -0.08 | 0.28 | 0.36 |  |
| 118 | Kassadin | -0.08 | 0.28 | 0.36 |  |
| 119 | Nautilus | -0.08 | 0.28 | 0.36 |  |
| 120 | Renekton | -0.08 | 0.28 | 0.36 |  |
| 121 | Shyvana | -0.08 | 0.28 | 0.36 |  |
| 122 | Vayne | -0.09 | 0.28 | 0.37 |  |
| 123 | Corki | -0.09 | 0.00 | 0.09 |  |
| 124 | Ezreal | -0.09 | 0.00 | 0.09 |  |
| 125 | Ryze | -0.09 | 0.00 | 0.09 |  |
| 126 | Zeri | -0.09 | 0.00 | 0.09 |  |
| 127 | Nidalee | -0.11 | 0.00 | 0.11 |  |
| 128 | Aphelios | -0.12 | 0.06 | 0.18 |  |
| 129 | Graves | -0.13 | 0.00 | 0.13 |  |
| 130 | Singed | -0.14 | 0.58 | 0.72 |  |
| 131 | Kindred | -0.14 | 0.00 | 0.14 |  |
| 132 | Lucian | -0.14 | 0.00 | 0.14 |  |
| 133 | Varus | -0.14 | 0.00 | 0.14 |  |
| 134 | Cho'Gath | -0.16 | 0.56 | 0.72 |  |
| 135 | Ivern | -0.16 | 0.00 | 0.16 |  |
| 136 | Garen | -0.18 | 0.54 | 0.72 |  |
| 137 | Jhin | -0.18 | 0.00 | 0.18 |  |
| 138 | Lux | -0.18 | 0.00 | 0.18 |  |
| 139 | Miss Fortune | -0.18 | 0.00 | 0.18 |  |
| 140 | Naafiri | -0.18 | 0.00 | 0.18 |  |
| 141 | Smolder | -0.18 | 0.00 | 0.18 |  |
| 142 | Gangplank | -0.21 | 0.51 | 0.72 |  |
| 143 | Karma | -0.22 | 0.00 | 0.22 |  |
| 144 | Senna | -0.22 | 0.00 | 0.22 |  |
| 145 | Ekko | -0.24 | 0.00 | 0.24 |  |
| 146 | Kog'Maw | -0.27 | 0.00 | 0.27 |  |
| 147 | LeBlanc | -0.27 | 0.00 | 0.27 |  |
| 148 | Kai'Sa | -0.33 | 0.00 | 0.33 |  |
| 149 | Mordekaiser | -0.35 | 0.37 | 0.72 |  |
| 150 | Olaf | -0.35 | 0.37 | 0.72 |  |
| 151 | Nasus | -0.36 | 0.36 | 0.72 |  |
| 152 | Nunu & Willump | -0.36 | 0.36 | 0.72 |  |
| 153 | Wukong | -0.36 | 0.28 | 0.64 |  |
| 154 | Illaoi | -0.36 | 0.00 | 0.36 |  |
| 155 | Karthus | -0.36 | 0.00 | 0.36 |  |
| 156 | Katarina | -0.36 | 0.00 | 0.36 |  |
| 157 | Locke | -0.36 | 0.00 | 0.36 |  |
| 158 | Tryndamere | -0.36 | 0.00 | 0.36 |  |
| 159 | Skarner | -0.37 | 0.35 | 0.72 |  |
| 160 | Qiyana | -0.37 | 0.23 | 0.60 |  |
| 161 | Rengar | -0.38 | 0.62 | 1.00 |  |
| 162 | Twitch | -0.40 | 0.00 | 0.40 |  |
| 163 | Akshan | -0.42 | 0.00 | 0.42 |  |
| 164 | Darius | -0.44 | 0.28 | 0.72 |  |
| 165 | Taric | -0.44 | 0.28 | 0.72 |  |
| 166 | Trundle | -0.44 | 0.28 | 0.72 |  |
| 167 | Yorick | -0.44 | 0.28 | 0.72 |  |
| 168 | Akali | -0.46 | 0.00 | 0.46 |  |
| 169 | Talon | -0.52 | 0.00 | 0.52 |  |
| 170 | Dr. Mundo | -0.72 | 0.00 | 0.72 |  |
| 171 | Rumble | -0.72 | 0.00 | 0.72 |  |
| 172 | Kha'Zix | -0.78 | 0.00 | 0.78 |  |

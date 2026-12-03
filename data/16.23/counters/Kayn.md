# Counters to Kayn (patch 26.23)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Kayn: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Kayn wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Kayn --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Fiora | +0.86 | +1.00 | +1.00 | +1.00 | +0.24 | – | +0.83 |
| 2 | Malphite | +0.86 | +1.00 | +1.00 | +1.00 | +0.21 | – | +0.76 |
| 3 | Vayne | +0.85 | +1.00 | +1.00 | +1.00 | +0.15 | +1.00 | +0.63 |
| 4 | Kayle | +0.85 | +1.00 | +1.00 | +1.00 | +0.40 | +1.00 | −0.13 |
| 5 | Poppy | +0.85 | +1.00 | +1.00 | +1.00 | +0.25 | – | +0.58 |
| 6 | Sivir | +0.84 | +1.00 | +1.00 | +1.00 | +0.18 | +1.00 | +0.28 |
| 7 | K'Sante | +0.84 | +1.00 | +1.00 | +1.00 | +0.24 | – | +0.34 |
| 8 | Yorick | +0.83 | +1.00 | +1.00 | +1.00 | +0.08 | – | +0.79 |
| 9 | Udyr | +0.83 | +1.00 | +1.00 | +1.00 | +0.03 | – | +0.89 |
| 10 | Riven | +0.83 | +1.00 | +1.00 | +1.00 | +0.23 | – | +0.31 |
| 11 | Darius | +0.82 | +1.00 | +1.00 | +1.00 | +0.21 | – | +0.17 |
| 12 | Kindred | +0.82 | +1.00 | +1.00 | +1.00 | +0.15 | +1.00 | −0.06 |
| 13 | Warwick | +0.82 | +1.00 | +1.00 | +1.00 | +0.13 | – | +0.32 |
| 14 | Kalista | +0.82 | +1.00 | +1.00 | +1.00 | +0.25 | +1.00 | −0.41 |
| 15 | Shyvana | +0.81 | +1.00 | +1.00 | +1.00 | +0.05 | – | +0.50 |
| 16 | Yasuo | +0.81 | +1.00 | +0.94 | +1.00 | +0.09 | – | +0.60 |
| 17 | Sion | +0.81 | +1.00 | +1.00 | +1.00 | +0.01 | – | +0.54 |
| 18 | Gwen | +0.81 | +1.00 | +1.00 | +1.00 | +0.15 | – | +0.14 |
| 19 | Gangplank | +0.81 | +1.00 | +1.00 | +1.00 | +0.19 | – | −0.00 |
| 20 | Lulu | +0.81 | +1.00 | +1.00 | +1.00 | +0.07 | +1.00 | −0.04 |
| 21 | Zaahen | +0.81 | +1.00 | +1.00 | +1.00 | +0.10 | – | +0.27 |
| 22 | Karma | +0.81 | +0.98 | +1.00 | +1.00 | +0.09 | +0.99 | +0.01 |
| 23 | Ivern | +0.80 | +1.00 | +1.00 | +1.00 | +0.10 | +1.00 | −0.19 |
| 24 | Garen | +0.80 | +1.00 | +1.00 | +1.00 | +0.21 | – | −0.14 |
| 25 | Nilah | +0.80 | +1.00 | +1.00 | +1.00 | +0.05 | – | +0.31 |
| 26 | Akshan | +0.80 | +1.00 | +1.00 | +1.00 | +0.07 | +1.00 | −0.18 |
| 27 | Aphelios | +0.80 | +1.00 | +1.00 | +1.00 | +0.14 | +1.00 | −0.39 |
| 28 | Graves | +0.80 | +1.00 | +1.00 | +1.00 | +0.15 | +1.00 | −0.40 |
| 29 | Volibear | +0.80 | +1.00 | +1.00 | +1.00 | −0.04 | – | +0.56 |
| 30 | Nasus | +0.80 | +1.00 | +1.00 | +1.00 | −0.05 | – | +0.59 |
| 31 | Malzahar | +0.80 | +0.99 | +1.00 | +1.00 | +0.07 | +1.00 | −0.10 |
| 32 | Rakan | +0.80 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | +0.07 |
| 33 | Kled | +0.80 | +1.00 | +1.00 | +1.00 | +0.09 | – | +0.11 |
| 34 | Sett | +0.80 | +1.00 | +1.00 | +1.00 | +0.01 | – | +0.30 |
| 35 | Lee Sin | +0.80 | +1.00 | +1.00 | +1.00 | +0.02 | – | +0.28 |
| 36 | Thresh | +0.79 | +1.00 | +1.00 | +1.00 | +0.06 | +0.93 | −0.19 |
| 37 | Trundle | +0.79 | +1.00 | +1.00 | +1.00 | −0.14 | – | +0.65 |
| 38 | Ornn | +0.79 | +1.00 | +1.00 | +1.00 | +0.07 | – | +0.02 |
| 39 | Taric | +0.79 | +1.00 | +1.00 | +1.00 | +0.07 | – | +0.03 |
| 40 | Maokai | +0.79 | +1.00 | +1.00 | +1.00 | +0.11 | – | −0.12 |
| 41 | Illaoi | +0.79 | +1.00 | +1.00 | +1.00 | +0.09 | – | −0.09 |
| 42 | Senna | +0.79 | +0.94 | +0.94 | +0.94 | +0.30 | +0.94 | −0.21 |
| 43 | Cho'Gath | +0.79 | +1.00 | +1.00 | +1.00 | −0.03 | – | +0.22 |
| 44 | Alistar | +0.78 | +1.00 | +1.00 | +1.00 | +0.06 | – | −0.05 |
| 45 | Jax | +0.78 | +1.00 | +1.00 | +1.00 | −0.03 | – | +0.21 |
| 46 | Mordekaiser | +0.78 | +1.00 | +1.00 | +1.00 | +0.01 | – | +0.04 |
| 47 | Braum | +0.78 | +1.00 | +1.00 | +1.00 | −0.01 | – | +0.07 |
| 48 | Rammus | +0.78 | +1.00 | +1.00 | +1.00 | −0.08 | – | +0.27 |
| 49 | Gragas | +0.78 | +1.00 | +1.00 | +1.00 | −0.02 | – | +0.04 |
| 50 | Wukong | +0.77 | +1.00 | +1.00 | +1.00 | −0.07 | – | +0.17 |
| 51 | Tryndamere | +0.77 | +1.00 | +1.00 | +1.00 | −0.17 | – | +0.44 |
| 52 | Olaf | +0.77 | +1.00 | +1.00 | +1.00 | +0.03 | – | −0.18 |
| 53 | Dr. Mundo | +0.77 | +1.00 | +1.00 | +1.00 | −0.08 | – | +0.02 |
| 54 | Bel'Veth | +0.76 | +1.00 | +1.00 | +1.00 | +0.05 | – | −0.43 |
| 55 | Twisted Fate | +0.76 | +1.00 | +0.85 | +1.00 | +0.04 | +1.00 | −0.19 |
| 56 | Camille | +0.76 | +1.00 | +1.00 | +1.00 | −0.06 | – | −0.15 |
| 57 | Renekton | +0.76 | +1.00 | +1.00 | +1.00 | −0.05 | – | −0.20 |
| 58 | Irelia | +0.75 | +1.00 | +1.00 | +0.71 | +0.22 | – | −0.04 |
| 59 | Xin Zhao | +0.74 | +1.00 | +1.00 | +1.00 | −0.11 | – | −0.39 |
| 60 | Aatrox | +0.74 | +1.00 | +1.00 | +1.00 | −0.08 | – | −0.52 |
| 61 | Orianna | +0.73 | +1.00 | +1.00 | +0.54 | +0.09 | +1.00 | +0.20 |
| 62 | Smolder | +0.71 | +1.00 | +1.00 | +1.00 | +0.19 | −0.09 | −0.14 |
| 63 | Annie | +0.67 | +1.00 | +1.00 | +0.26 | +0.15 | +1.00 | −0.02 |
| 64 | Cassiopeia | +0.65 | +0.21 | +1.00 | +1.00 | +0.33 | +1.00 | −0.08 |
| 65 | Zac | +0.63 | +0.98 | +0.66 | +0.92 | −0.07 | – | −0.28 |
| 66 | Elise | +0.63 | +1.00 | +1.00 | +1.00 | +0.15 | −1.00 | +0.08 |
| 67 | Urgot | +0.62 | +1.00 | +1.00 | +1.00 | +0.24 | −1.00 | −0.37 |
| 68 | Kog'Maw | +0.61 | +1.00 | +0.10 | +1.00 | +0.22 | +1.00 | +0.09 |
| 69 | Jayce | +0.56 | +1.00 | +0.10 | +0.85 | +0.18 | – | +0.68 |
| 70 | Tahm Kench | +0.56 | +1.00 | +1.00 | +0.04 | +0.06 | – | −0.35 |
| 71 | Hwei | +0.55 | +0.92 | +0.77 | +0.11 | +0.06 | +0.95 | +0.05 |
| 72 | Brand | +0.55 | +0.36 | +0.79 | +0.85 | +0.09 | +0.90 | −0.24 |
| 73 | Diana | +0.53 | +1.00 | +0.12 | +1.00 | +0.05 | – | −0.15 |
| 74 | Tristana | +0.52 | −0.08 | +1.00 | +1.00 | +0.02 | +1.00 | −0.34 |
| 75 | Singed | +0.51 | +0.12 | +1.00 | +0.95 | −0.03 | – | −0.15 |
| 76 | Teemo | +0.49 | +0.48 | +0.65 | +0.65 | +0.13 | +0.65 | −0.14 |
| 77 | Jhin | +0.47 | −0.00 | +1.00 | +1.00 | +0.24 | +0.00 | −0.36 |
| 78 | Mel | +0.46 | +0.69 | +0.34 | +0.93 | +0.03 | +0.15 | −0.03 |
| 79 | Heimerdinger | +0.46 | +0.91 | +0.82 | +0.54 | +0.20 | −1.00 | −0.22 |
| 80 | Kai'Sa | +0.44 | −0.16 | +0.88 | +0.88 | −0.00 | +1.00 | −0.30 |
| 81 | Pantheon | +0.42 | +1.00 | +1.00 | −0.78 | +0.23 | – | +0.07 |
| 82 | Ashe | +0.41 | +0.99 | +1.00 | −0.87 | +0.01 | +1.00 | −0.35 |
| 83 | Varus | +0.39 | +0.81 | +1.00 | −0.84 | +0.02 | +1.00 | −0.03 |
| 84 | Shen | +0.35 | −0.57 | +1.00 | +1.00 | +0.08 | – | −0.02 |
| 85 | Viego | +0.33 | +0.13 | +0.13 | +1.00 | +0.11 | – | +0.38 |
| 86 | Yone | +0.33 | +1.00 | +1.00 | −1.00 | −0.07 | – | +0.09 |
| 87 | Kennen | +0.25 | +1.00 | +1.00 | −0.72 | −0.08 | −0.78 | −0.26 |
| 88 | Gnar | +0.24 | −0.91 | +0.67 | +1.00 | +0.14 | +1.00 | −0.35 |
| 89 | Swain | +0.22 | +0.56 | −0.09 | +0.11 | +0.20 | +0.56 | −0.13 |
| 90 | Bard | +0.17 | +0.90 | +0.90 | −0.91 | +0.01 | −0.91 | −0.15 |
| 91 | Lillia | +0.15 | +0.10 | +0.86 | −1.00 | −0.01 | +0.98 | +0.29 |
| 92 | Aurora | +0.13 | −0.82 | +0.86 | +1.00 | +0.10 | −0.98 | +0.09 |
| 93 | Anivia | −0.00 | −0.02 | −0.03 | +0.04 | −0.06 | +0.09 | −0.02 |
| 94 | Rell | −0.01 | −0.15 | −0.15 | −0.15 | +0.05 | +1.00 | −0.21 |
| 95 | Lucian | −0.01 | +1.00 | −1.00 | −0.82 | +0.16 | +1.00 | +0.61 |
| 96 | Nocturne | −0.01 | −0.07 | −0.07 | −0.07 | +0.03 | – | +0.62 |
| 97 | Jinx | −0.04 | −0.76 | +0.14 | +1.00 | +0.15 | −0.91 | −0.30 |
| 98 | Corki | −0.09 | −1.00 | +1.00 | −1.00 | +0.07 | +1.00 | +0.07 |
| 99 | Fizz | −0.11 | +0.16 | −0.68 | +0.16 | −0.09 | – | +0.24 |
| 100 | Leona | −0.11 | −0.53 | +0.84 | −0.82 | −0.12 | – | +0.07 |
| 101 | Nautilus | −0.15 | −0.93 | −0.93 | +1.00 | +0.06 | +1.00 | +0.09 |
| 102 | Rumble | −0.16 | −0.69 | −0.66 | +0.96 | −0.01 | – | +0.14 |
| 103 | Sylas | −0.16 | +1.00 | −1.00 | −1.00 | +0.39 | – | +0.01 |
| 104 | Rengar | −0.18 | −0.34 | −0.34 | −0.39 | +0.41 | – | +0.54 |
| 105 | Neeko | −0.20 | −0.82 | +0.56 | −0.82 | +0.09 | +0.18 | −0.10 |
| 106 | Ezreal | −0.25 | −0.80 | −0.71 | +0.61 | +0.11 | −0.15 | +0.11 |
| 107 | Amumu | −0.28 | −1.00 | +0.76 | −1.00 | −0.00 | – | +0.17 |
| 108 | Caitlyn | −0.35 | −0.78 | −0.85 | +0.78 | +0.10 | −0.96 | −0.26 |
| 109 | Samira | −0.38 | −0.42 | −0.66 | −1.00 | +0.07 | +1.00 | −0.42 |
| 110 | Ambessa | −0.39 | −0.82 | −0.82 | −0.02 | +0.08 | – | +0.92 |
| 111 | Rek'Sai | −0.47 | −0.69 | −0.52 | −0.52 | +0.03 | – | −0.45 |
| 112 | Quinn | −0.48 | −1.00 | −1.00 | −0.58 | +0.23 | +1.00 | +0.02 |
| 113 | Vel'Koz | −0.52 | −0.83 | −0.87 | −0.24 | +0.22 | −0.81 | +0.06 |
| 114 | Akali | −0.52 | −0.79 | −0.48 | −0.85 | +0.10 | – | −0.02 |
| 115 | Karthus | −0.54 | +0.00 | −0.92 | −1.00 | +0.01 | −0.99 | −0.16 |
| 116 | Zeri | −0.57 | −1.00 | −1.00 | −1.00 | +0.06 | +1.00 | +0.46 |
| 117 | Draven | −0.59 | −0.21 | −1.00 | −1.00 | +0.18 | −1.00 | −0.30 |
| 118 | Azir | −0.59 | −0.69 | −0.69 | −0.84 | +0.12 | −0.84 | −0.32 |
| 119 | Jarvan IV | −0.61 | −0.80 | −0.80 | −0.80 | −0.00 | – | +0.31 |
| 120 | Xayah | −0.62 | −0.84 | −0.84 | −0.84 | +0.19 | −0.84 | +0.48 |
| 121 | Veigar | −0.62 | −0.79 | −0.82 | −0.73 | +0.10 | −0.78 | −0.23 |
| 122 | Briar | −0.64 | −0.75 | −0.75 | −1.00 | −0.02 | – | +0.08 |
| 123 | Sona | −0.67 | −0.85 | −0.74 | −0.86 | +0.00 | −0.99 | +0.09 |
| 124 | Lux | −0.67 | −0.72 | −0.91 | −0.85 | +0.07 | −0.84 | −0.27 |
| 125 | Vex | −0.68 | −0.98 | −0.98 | −0.65 | +0.04 | −0.72 | +0.13 |
| 126 | Yunara | −0.70 | −0.84 | −1.00 | −0.83 | +0.11 | −0.83 | −0.27 |
| 127 | Sejuani | −0.73 | −1.00 | −1.00 | −0.80 | +0.02 | – | +0.05 |
| 128 | Nami | −0.73 | −0.96 | −0.86 | −0.95 | +0.11 | −0.90 | −0.22 |
| 129 | Evelynn | −0.73 | −1.00 | −1.00 | −1.00 | +0.23 | – | +0.15 |
| 130 | Zed | −0.73 | −1.00 | −1.00 | −1.00 | −0.07 | – | +1.00 |
| 131 | Vi | −0.74 | −0.93 | −0.93 | −0.93 | −0.11 | – | +0.04 |
| 132 | Aurelion Sol | −0.74 | −1.00 | −1.00 | −1.00 | +0.46 | −1.00 | −0.17 |
| 133 | Lissandra | −0.74 | −1.00 | −1.00 | −1.00 | +0.27 | −1.00 | +0.33 |
| 134 | Kassadin | −0.75 | −1.00 | −1.00 | −1.00 | −0.03 | – | +0.54 |
| 135 | Skarner | −0.76 | −0.91 | −0.91 | −0.91 | −0.14 | – | −0.47 |
| 136 | Twitch | −0.76 | −0.81 | −1.00 | −1.00 | +0.05 | −1.00 | −0.25 |
| 137 | Master Yi | −0.76 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | +0.65 |
| 138 | Kha'Zix | −0.76 | −1.00 | −1.00 | −1.00 | −0.09 | – | +0.58 |
| 139 | Hecarim | −0.76 | −1.00 | −1.00 | −1.00 | +0.04 | – | +0.11 |
| 140 | Miss Fortune | −0.76 | −1.00 | −0.85 | −1.00 | +0.14 | −1.00 | −0.42 |
| 141 | Nunu & Willump | −0.77 | −1.00 | −1.00 | −1.00 | +0.09 | – | −0.11 |
| 142 | Shaco | −0.77 | −1.00 | −1.00 | −1.00 | +0.12 | – | −0.26 |
| 143 | Locke | −0.78 | −1.00 | −0.99 | −1.00 | −0.02 | – | +0.06 |
| 144 | Zilean | −0.78 | −1.00 | −1.00 | −1.00 | +0.15 | −1.00 | +0.02 |
| 145 | Zyra | −0.78 | −1.00 | −0.92 | −1.00 | −0.01 | −1.00 | +0.05 |
| 146 | Naafiri | −0.78 | −1.00 | −1.00 | −1.00 | +0.07 | – | −0.21 |
| 147 | Milio | −0.78 | −1.00 | −1.00 | −1.00 | +0.19 | −1.00 | −0.20 |
| 148 | Taliyah | −0.78 | −1.00 | −1.00 | −1.00 | +0.10 | −1.00 | +0.05 |
| 149 | Galio | −0.78 | −1.00 | −1.00 | −1.00 | +0.02 | – | −0.18 |
| 150 | Xerath | −0.79 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | +0.05 |
| 151 | Janna | −0.79 | −1.00 | −1.00 | −1.00 | +0.18 | −1.00 | −0.36 |
| 152 | Ziggs | −0.79 | −1.00 | −1.00 | −1.00 | +0.11 | −1.00 | −0.15 |
| 153 | Ekko | −0.79 | −1.00 | −1.00 | −1.00 | −0.07 | – | −0.08 |
| 154 | Fiddlesticks | −0.79 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | −0.07 |
| 155 | Zoe | −0.80 | −1.00 | −0.98 | −1.00 | +0.05 | −1.00 | −0.16 |
| 156 | Seraphine | −0.80 | −1.00 | −1.00 | −1.00 | +0.09 | −1.00 | −0.21 |
| 157 | Syndra | −0.80 | −1.00 | −1.00 | −1.00 | +0.11 | −1.00 | −0.27 |
| 158 | Ahri | −0.80 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −0.00 |
| 159 | Blitzcrank | −0.80 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.09 |
| 160 | Morgana | −0.80 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.26 |
| 161 | Katarina | −0.80 | −1.00 | −1.00 | −1.00 | −0.05 | – | −0.33 |
| 162 | Ryze | −0.81 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | −0.33 |
| 163 | Nidalee | −0.81 | −1.00 | −0.92 | −1.00 | −0.02 | −1.00 | −0.48 |
| 164 | Viktor | −0.81 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | −0.16 |
| 165 | Talon | −0.81 | −1.00 | −1.00 | −1.00 | −0.16 | – | −0.13 |
| 166 | LeBlanc | −0.81 | −1.00 | −0.98 | −1.00 | −0.03 | −1.00 | −0.26 |
| 167 | Qiyana | −0.81 | −1.00 | −1.00 | −1.00 | −0.11 | – | −0.31 |
| 168 | Soraka | −0.82 | −1.00 | −1.00 | −1.00 | −0.02 | −1.00 | −0.25 |
| 169 | Yuumi | −0.82 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | −0.49 |
| 170 | Pyke | −0.83 | −1.00 | −1.00 | −1.00 | −0.13 | – | −0.48 |
| 171 | Renata Glasc | −0.84 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.82 |
| 172 | Vladimir | −0.84 | −1.00 | −1.00 | −1.00 | −0.22 | −1.00 | −0.17 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Kayn's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Kayn's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Kayn` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Singed (net +1.37)

- **0.45** interrupt: Fling's airborne interrupts Kayn's Umbral Trespass (movement channel). Fling must land during the channel. (Singed E Fling → Kayn R Umbral Trespass)
- **0.44** grounding: Mega Adhesive grounds Kayn, who then can't cast Umbral Trespass. Grounded while in the area; 13 s cooldown. (Singed W Mega Adhesive → Kayn R Umbral Trespass)
- **0.39** grounding: Mega Adhesive grounds Kayn, who then can't cast Reaping Slash. Grounded while in the area; 13 s cooldown. (Singed W Mega Adhesive → Kayn Q Reaping Slash)
- Watch out: Umbral Trespass makes Kayn untargetable, dodging Singed's Fling.

#### 2. Rell (net +1.08)

- **0.45** interrupt: Ferromancy: Crash Down's airborne interrupts Kayn's Umbral Trespass (movement channel). Ferromancy: Crash Down must land during the channel. (Rell W Ferromancy: Crash Down → Kayn R Umbral Trespass)
- **0.45** interrupt: Ferromancy: Mount Up's airborne interrupts Kayn's Umbral Trespass (movement channel). Ferromancy: Mount Up must land during the channel. (Rell W Ferromancy: Mount Up → Kayn R Umbral Trespass)
- **0.45** interrupt: Full Tilt's stun interrupts Kayn's Umbral Trespass (movement channel). Full Tilt must land during the channel. (Rell E Full Tilt → Kayn R Umbral Trespass)
- Watch out: Umbral Trespass makes Kayn untargetable, dodging Rell's Magnet Storm.

#### 3. Sivir (net +0.99)

- **0.49** spell shield: Spell Shield's spell shield blocks Kayn's Blade's Reach. Spell shield for 1.5 s, long enough to use ahead of Blade's Reach. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Kayn W Blade's Reach)
- **0.45** spell shield: Spell Shield's spell shield blocks part of Kayn's Umbral Trespass. Spell shield for 1.5 s, long enough to use ahead of Umbral Trespass. A spell shield blocks only the first enemy ability that reaches it. If Umbral Trespass is targeted on an enemy with a spell shield or a Fiora with her Riposte active, the ability will fail to cast entirely, being placed on full cooldown without triggering the active's effects (as well as on-cast effects).
  - Spell shield will not block the damage from the recast. (Sivir E Spell Shield → Kayn R Umbral Trespass)
- **0.27** range: Sivir's basic attacks reach 325 units farther than Kayn's (500 vs 175 attack range). Kayn closes the gap with Reaping Slash, Umbral Trespass. (Sivir basic attacks → Kayn basic attacks)

#### 4. Blitzcrank (net +0.82)

- **0.45** interrupt: Power Fist's airborne interrupts Kayn's Umbral Trespass (movement channel). Power Fist must land during the channel. (Blitzcrank E Power Fist → Kayn R Umbral Trespass)
- **0.45** interrupt: Rocket Grab's airborne interrupts Kayn's Umbral Trespass (movement channel). Rocket Grab must land during the channel. (Blitzcrank Q Rocket Grab → Kayn R Umbral Trespass)
- **0.45** interrupt: Static Field's silence interrupts Kayn's Umbral Trespass (movement channel). Static Field must land during the channel. (Blitzcrank R Static Field → Kayn R Umbral Trespass)
- Watch out: Umbral Trespass makes Kayn untargetable, dodging Blitzcrank's Rocket Grab.

#### 5. Kayle (net +0.65)

- **0.45** invulnerable: Divine Judgment makes Kayle invulnerable to Kayn's Umbral Trespass (its crowd control still applies). Invulnerable for 2.5 s, long enough to use ahead of Umbral Trespass. (Kayle R Divine Judgment → Kayn R Umbral Trespass)
- **0.24** range: Kayle's basic attacks reach 450 units farther than Kayn's (625 vs 175 attack range). Kayn closes the gap with Reaping Slash, Umbral Trespass. (Kayle basic attacks → Kayn basic attacks)
- **0.16** invulnerable: Divine Judgment makes Kayle invulnerable to Kayn's Blade's Reach (its crowd control still applies). Invulnerable for 2.5 s, long enough to use ahead of Blade's Reach. (Kayle R Divine Judgment → Kayn W Blade's Reach)
- Watch out: Umbral Trespass makes Kayn untargetable, dodging Kayle's Starfire Spellblade.

#### 6. Fiora (net +0.62)

- **0.62** parry: Riposte parries Kayn's Blade's Reach and stuns back. Parry for 0.75 s; Blade's Reach takes 0.55 s to land, enough to react. Negating Blade's Reach's immobilizing effect turns Riposte's slow into a stun (2 s). (Fiora W Riposte → Kayn W Blade's Reach)
- **0.54** parry: Riposte parries Kayn's Umbral Trespass. Parry for 0.75 s; Umbral Trespass lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. (Fiora W Riposte → Kayn R Umbral Trespass)
- **0.06** attack speed slow: Riposte cuts Kayn's attack speed by 25% for 2 s. 2 s on a 16 s cooldown. (Fiora W Riposte → Kayn basic attacks)
- Watch out: Umbral Trespass makes Kayn untargetable, dodging Fiora's Riposte.

#### 7. Lulu (net +0.60)

- **0.45** interrupt: Whimsy's polymorph interrupts Kayn's Umbral Trespass (movement channel). Whimsy must land during the channel. (Lulu W Whimsy → Kayn R Umbral Trespass)
- **0.45** interrupt: Wild Growth's airborne interrupts Kayn's Umbral Trespass (movement channel). Wild Growth must land during the channel. (Lulu R Wild Growth → Kayn R Umbral Trespass)
- **0.22** disarm: Whimsy disarms Kayn for 2 s: no basic attacks. Disarm for 2 s on a 18 s cooldown. (Lulu W Whimsy → Kayn basic attacks)
- Watch out: Umbral Trespass makes Kayn untargetable, dodging Lulu's Wild Growth.

#### 8. Heimerdinger (net +0.58)

- **0.45** interrupt: CH-2 Electron Storm Grenade's stun interrupts Kayn's Umbral Trespass (movement channel). CH-2 Electron Storm Grenade must land during the channel. (Heimerdinger E CH-2 Electron Storm Grenade → Kayn R Umbral Trespass)
- **0.45** interrupt: CH-3X Lightning Grenade's stun interrupts Kayn's Umbral Trespass (movement channel). CH-3X Lightning Grenade must land during the channel. (Heimerdinger E CH-3X Lightning Grenade → Kayn R Umbral Trespass)
- **0.12** range: Heimerdinger's basic attacks reach 375 units farther than Kayn's (550 vs 175 attack range). Kayn closes the gap with Reaping Slash, Umbral Trespass. (Heimerdinger basic attacks → Kayn basic attacks)
- Watch out: Umbral Trespass makes Kayn untargetable, dodging Heimerdinger's CH-2 Electron Storm Grenade.

#### 9. Udyr (net +0.58)

- **0.70** cc immunity: Blazing Stampede makes Udyr immune to Kayn's Blade's Reach (airborne, slow). Immune for 1.5 s, long enough to use ahead of Blade's Reach. (Udyr E Blazing Stampede → Kayn W Blade's Reach)
- **0.45** interrupt: Blazing Stampede's stun interrupts Kayn's Umbral Trespass (movement channel). Blazing Stampede must land during the channel. (Udyr E Blazing Stampede → Kayn R Umbral Trespass)
- Watch out: Umbral Trespass makes Kayn untargetable, dodging Udyr's Blazing Stampede.

#### 10. Alistar (net +0.56)

- **0.45** interrupt: Pulverize's airborne interrupts Kayn's Umbral Trespass (movement channel). Pulverize must land during the channel. (Alistar Q Pulverize → Kayn R Umbral Trespass)
- **0.45** interrupt: Trample's stun interrupts Kayn's Umbral Trespass (movement channel). Trample must land during the channel. (Alistar E Trample → Kayn R Umbral Trespass)
- **0.26** cleanse: Unbreakable Will cleanses Kayn's Blade's Reach (airborne, slow) after it lands. 80 s cooldown; usable while crowd controlled. (Alistar R Unbreakable Will → Kayn W Blade's Reach)
- Watch out: Umbral Trespass makes Kayn untargetable, dodging Alistar's Headbutt.

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Singed | +1.37 | 1.80 | 0.43 | grounding (Mega Adhesive) |
| 2 | Rell | +1.08 | 2.25 | 1.17 |  |
| 3 | Sivir | +0.99 | 0.99 | 0.00 |  |
| 4 | Blitzcrank | +0.82 | 1.35 | 0.53 |  |
| 5 | Kayle | +0.65 | 0.77 | 0.12 |  |
| 6 | Fiora | +0.62 | 0.91 | 0.29 |  |
| 7 | Lulu | +0.60 | 1.23 | 0.63 |  |
| 8 | Heimerdinger | +0.58 | 1.09 | 0.51 |  |
| 9 | Udyr | +0.58 | 0.93 | 0.35 |  |
| 10 | Alistar | +0.56 | 1.16 | 0.60 |  |
| 11 | Anivia | +0.45 | 1.06 | 0.61 |  |
| 12 | Malzahar | +0.43 | 1.46 | 1.03 |  |
| 13 | Viktor | +0.43 | 1.21 | 0.78 |  |
| 14 | Gnar | +0.43 | 1.09 | 0.66 |  |
| 15 | Milio | +0.43 | 0.76 | 0.33 |  |
| 16 | Sion | +0.42 | 1.07 | 0.65 |  |
| 17 | Zilean | +0.42 | 0.65 | 0.23 |  |
| 18 | Shaco | +0.37 | 0.92 | 0.55 |  |
| 19 | Riven | +0.37 | 0.90 | 0.53 |  |
| 20 | Nocturne | +0.35 | 1.35 | 1.00 |  |
| 21 | Fizz | +0.35 | 1.29 | 0.94 |  |
| 22 | Xayah | +0.35 | 0.78 | 0.43 |  |
| 23 | Vladimir | +0.34 | 0.85 | 0.51 |  |
| 24 | Zoe | +0.30 | 0.65 | 0.35 |  |
| 25 | Soraka | +0.26 | 0.62 | 0.36 |  |
| 26 | Yasuo | +0.25 | 0.90 | 0.65 |  |
| 27 | Master Yi | +0.25 | 0.74 | 0.49 |  |
| 28 | Cassiopeia | +0.24 | 1.21 | 0.97 | grounding (Miasma) |
| 29 | Camille | +0.24 | 1.10 | 0.86 |  |
| 30 | Taric | +0.24 | 0.45 | 0.21 |  |
| 31 | Yunara | +0.24 | 0.24 | 0.00 |  |
| 32 | Aurelion Sol | +0.21 | 0.99 | 0.78 |  |
| 33 | Vayne | +0.20 | 0.72 | 0.52 |  |
| 34 | Sejuani | +0.19 | 1.32 | 1.13 |  |
| 35 | Cho'Gath | +0.19 | 0.90 | 0.71 |  |
| 36 | Jayce | +0.19 | 0.63 | 0.44 |  |
| 37 | Thresh | +0.18 | 1.01 | 0.83 |  |
| 38 | Yorick | +0.17 | 0.45 | 0.28 |  |
| 39 | Twisted Fate | +0.16 | 0.70 | 0.54 |  |
| 40 | Quinn | +0.16 | 0.67 | 0.51 |  |
| 41 | Twitch | +0.16 | 0.27 | 0.11 |  |
| 42 | Sett | +0.14 | 0.94 | 0.80 |  |
| 43 | Aurora | +0.14 | 0.64 | 0.50 |  |
| 44 | Maokai | +0.13 | 1.25 | 1.12 |  |
| 45 | Elise | +0.13 | 0.65 | 0.52 |  |
| 46 | Olaf | +0.13 | 0.33 | 0.20 |  |
| 47 | Bard | +0.12 | 0.97 | 0.85 |  |
| 48 | Zaahen | +0.11 | 1.23 | 1.12 |  |
| 49 | Vex | +0.11 | 0.81 | 0.70 |  |
| 50 | Kai'Sa | +0.11 | 0.22 | 0.11 |  |
| 51 | Sylas | +0.10 | 0.45 | 0.35 |  |
| 52 | K'Sante | +0.09 | 1.42 | 1.33 |  |
| 53 | Renata Glasc | +0.09 | 1.07 | 0.98 |  |
| 54 | Veigar | +0.08 | 0.73 | 0.65 |  |
| 55 | Gwen | +0.08 | 0.63 | 0.55 |  |
| 56 | Teemo | +0.06 | 0.50 | 0.44 |  |
| 57 | Kindred | +0.06 | 0.27 | 0.21 |  |
| 58 | Xin Zhao | +0.05 | 1.09 | 1.04 |  |
| 59 | Yuumi | +0.05 | 1.01 | 0.96 |  |
| 60 | Braum | +0.05 | 0.85 | 0.80 |  |
| 61 | Kalista | +0.04 | 0.68 | 0.64 |  |
| 62 | Aatrox | +0.03 | 0.45 | 0.42 |  |
| 63 | Urgot | +0.02 | 0.98 | 0.96 |  |
| 64 | Lissandra | +0.02 | 0.92 | 0.90 |  |
| 65 | Rek'Sai | +0.01 | 1.08 | 1.07 |  |
| 66 | Seraphine | +0.01 | 0.98 | 0.97 |  |
| 67 | Ashe | +0.01 | 0.69 | 0.68 |  |
| 68 | Rengar | 0.00 | 0.53 | 0.53 |  |
| 69 | Tryndamere | 0.00 | 0.00 | 0.00 |  |
| 70 | Nilah | -0.01 | 0.67 | 0.68 |  |
| 71 | Nami | -0.02 | 0.99 | 1.01 |  |
| 72 | Janna | -0.04 | 1.07 | 1.11 |  |
| 73 | Nidalee | -0.04 | 0.18 | 0.22 |  |
| 74 | Leona | -0.05 | 0.90 | 0.95 |  |
| 75 | Kennen | -0.05 | 0.63 | 0.68 |  |
| 76 | Shyvana | -0.05 | 0.49 | 0.54 |  |
| 77 | Nasus | -0.05 | 0.24 | 0.29 |  |
| 78 | Jinx | -0.06 | 0.45 | 0.51 |  |
| 79 | Garen | -0.07 | 0.57 | 0.64 |  |
| 80 | Draven | -0.08 | 0.67 | 0.75 |  |
| 81 | Morgana | -0.09 | 0.63 | 0.72 |  |
| 82 | Hwei | -0.10 | 0.73 | 0.83 |  |
| 83 | Ziggs | -0.10 | 0.62 | 0.72 |  |
| 84 | Kassadin | -0.10 | 0.45 | 0.55 |  |
| 85 | Zed | -0.10 | 0.44 | 0.54 |  |
| 86 | Corki | -0.10 | 0.20 | 0.30 |  |
| 87 | Kog'Maw | -0.10 | 0.16 | 0.26 |  |
| 88 | Fiddlesticks | -0.11 | 1.01 | 1.12 |  |
| 89 | Amumu | -0.11 | 0.94 | 1.05 |  |
| 90 | Rakan | -0.11 | 0.93 | 1.04 |  |
| 91 | Kled | -0.12 | 1.04 | 1.16 |  |
| 92 | Bel'Veth | -0.12 | 0.45 | 0.57 |  |
| 93 | Dr. Mundo | -0.12 | 0.00 | 0.12 |  |
| 94 | Varus | -0.13 | 0.66 | 0.79 |  |
| 95 | Zac | -0.14 | 1.48 | 1.62 |  |
| 96 | Katarina | -0.14 | 0.48 | 0.62 |  |
| 97 | Ahri | -0.15 | 0.72 | 0.87 |  |
| 98 | Yone | -0.16 | 1.06 | 1.22 |  |
| 99 | Annie | -0.16 | 0.60 | 0.76 |  |
| 100 | Vel'Koz | -0.17 | 0.61 | 0.78 |  |
| 101 | Brand | -0.17 | 0.59 | 0.76 |  |
| 102 | Syndra | -0.17 | 0.59 | 0.76 |  |
| 103 | Samira | -0.18 | 0.18 | 0.36 |  |
| 104 | Warwick | -0.20 | 1.18 | 1.38 |  |
| 105 | Sona | -0.20 | 0.66 | 0.86 |  |
| 106 | Mordekaiser | -0.20 | 0.51 | 0.71 |  |
| 107 | Renekton | -0.20 | 0.45 | 0.65 |  |
| 108 | Swain | -0.21 | 0.57 | 0.78 |  |
| 109 | Gangplank | -0.21 | 0.44 | 0.65 |  |
| 110 | LeBlanc | -0.21 | 0.13 | 0.34 |  |
| 111 | Tahm Kench | -0.22 | 1.35 | 1.57 |  |
| 112 | Poppy | -0.22 | 0.97 | 1.19 | dash stop (Steadfast Presence) |
| 113 | Tristana | -0.22 | 0.64 | 0.86 |  |
| 114 | Xerath | -0.22 | 0.61 | 0.83 |  |
| 115 | Jax | -0.23 | 0.57 | 0.80 |  |
| 116 | Lee Sin | -0.23 | 0.45 | 0.68 |  |
| 117 | Zeri | -0.23 | 0.28 | 0.51 |  |
| 118 | Galio | -0.24 | 1.23 | 1.47 |  |
| 119 | Wukong | -0.24 | 0.42 | 0.66 |  |
| 120 | Rammus | -0.26 | 1.14 | 1.40 |  |
| 121 | Taliyah | -0.27 | 1.42 | 1.69 |  |
| 122 | Gragas | -0.28 | 0.90 | 1.18 |  |
| 123 | Evelynn | -0.29 | 0.92 | 1.21 |  |
| 124 | Shen | -0.30 | 0.69 | 0.99 |  |
| 125 | Orianna | -0.30 | 0.61 | 0.91 |  |
| 126 | Azir | -0.31 | 0.59 | 0.90 |  |
| 127 | Darius | -0.31 | 0.45 | 0.76 |  |
| 128 | Irelia | -0.31 | 0.45 | 0.76 |  |
| 129 | Karma | -0.31 | 0.13 | 0.44 |  |
| 130 | Trundle | -0.32 | 0.45 | 0.77 |  |
| 131 | Pyke | -0.34 | 0.90 | 1.24 |  |
| 132 | Ornn | -0.36 | 0.92 | 1.28 |  |
| 133 | Skarner | -0.36 | 0.51 | 0.87 |  |
| 134 | Lillia | -0.37 | 0.43 | 0.80 |  |
| 135 | Lux | -0.38 | 0.18 | 0.56 |  |
| 136 | Zyra | -0.39 | 0.58 | 0.97 |  |
| 137 | Kha'Zix | -0.40 | 0.00 | 0.40 |  |
| 138 | Diana | -0.41 | 0.45 | 0.86 |  |
| 139 | Neeko | -0.43 | 0.56 | 0.99 |  |
| 140 | Ezreal | -0.46 | 0.20 | 0.66 |  |
| 141 | Graves | -0.46 | 0.14 | 0.60 |  |
| 142 | Smolder | -0.47 | 0.20 | 0.67 |  |
| 143 | Mel | -0.47 | 0.17 | 0.64 |  |
| 144 | Ivern | -0.50 | 0.11 | 0.61 |  |
| 145 | Miss Fortune | -0.53 | 0.20 | 0.73 |  |
| 146 | Malphite | -0.54 | 0.60 | 1.14 |  |
| 147 | Nautilus | -0.54 | 0.45 | 0.99 |  |
| 148 | Talon | -0.54 | 0.00 | 0.54 |  |
| 149 | Viego | -0.55 | 0.94 | 1.49 |  |
| 150 | Rumble | -0.55 | 0.00 | 0.55 |  |
| 151 | Nunu & Willump | -0.56 | 0.55 | 1.11 |  |
| 152 | Illaoi | -0.56 | 0.07 | 0.63 |  |
| 153 | Volibear | -0.58 | 0.52 | 1.10 |  |
| 154 | Senna | -0.58 | 0.22 | 0.80 |  |
| 155 | Pantheon | -0.59 | 0.57 | 1.16 |  |
| 156 | Ambessa | -0.60 | 0.40 | 1.00 |  |
| 157 | Ryze | -0.65 | 0.15 | 0.80 |  |
| 158 | Vi | -0.66 | 0.91 | 1.57 |  |
| 159 | Akshan | -0.67 | 0.19 | 0.86 |  |
| 160 | Hecarim | -0.69 | 0.44 | 1.13 |  |
| 161 | Aphelios | -0.69 | 0.31 | 1.00 |  |
| 162 | Lucian | -0.72 | 0.21 | 0.93 |  |
| 163 | Karthus | -0.72 | 0.11 | 0.83 |  |
| 164 | Jarvan IV | -0.73 | 0.45 | 1.18 |  |
| 165 | Qiyana | -0.73 | 0.36 | 1.09 |  |
| 166 | Locke | -0.74 | 0.00 | 0.74 |  |
| 167 | Caitlyn | -0.76 | 0.24 | 1.00 |  |
| 168 | Briar | -0.79 | 0.45 | 1.24 |  |
| 169 | Akali | -0.83 | 0.00 | 0.83 |  |
| 170 | Ekko | -0.87 | 0.00 | 0.87 |  |
| 171 | Jhin | -0.90 | 0.17 | 1.07 |  |
| 172 | Naafiri | -1.35 | 0.00 | 1.35 |  |

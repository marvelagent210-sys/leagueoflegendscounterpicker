# Counters to Hwei (patch 26.23)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Hwei: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Hwei wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Hwei --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Sylas | +0.89 | +1.00 | +1.00 | +1.00 | +0.50 | +1.00 | +0.31 |
| 2 | Rengar | +0.88 | +1.00 | +1.00 | +1.00 | +0.42 | +1.00 | +0.28 |
| 3 | Master Yi | +0.85 | +1.00 | +1.00 | +1.00 | +0.00 | +1.00 | +0.98 |
| 4 | Fiora | +0.84 | +1.00 | +1.00 | +1.00 | +0.12 | +1.00 | +0.55 |
| 5 | Gangplank | +0.83 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | +0.66 |
| 6 | Nocturne | +0.83 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | +0.67 |
| 7 | Udyr | +0.82 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.59 |
| 8 | K'Sante | +0.82 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.54 |
| 9 | Kayle | +0.82 | +1.00 | +1.00 | +1.00 | +0.06 | – | +0.53 |
| 10 | Jax | +0.81 | +1.00 | +1.00 | +1.00 | +0.06 | +1.00 | +0.11 |
| 11 | Trundle | +0.81 | +1.00 | +1.00 | +1.00 | −0.08 | +1.00 | +0.47 |
| 12 | Yorick | +0.81 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.37 |
| 13 | Jayce | +0.81 | +1.00 | +1.00 | +1.00 | +0.00 | +1.00 | +0.24 |
| 14 | Kindred | +0.81 | +1.00 | +1.00 | +1.00 | +0.14 | – | +0.19 |
| 15 | Poppy | +0.81 | +1.00 | +1.00 | +1.00 | +0.09 | +1.00 | −0.10 |
| 16 | Nasus | +0.81 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | +0.38 |
| 17 | Yasuo | +0.81 | +1.00 | +1.00 | +0.99 | +0.05 | +1.00 | +0.06 |
| 18 | Olaf | +0.81 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | +0.41 |
| 19 | Teemo | +0.80 | +1.00 | +1.00 | +1.00 | +0.01 | – | +0.44 |
| 20 | Fizz | +0.80 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.17 |
| 21 | Tryndamere | +0.80 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.14 |
| 22 | Dr. Mundo | +0.80 | +1.00 | +1.00 | +1.00 | −0.04 | +0.98 | +0.19 |
| 23 | Gnar | +0.80 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | −0.00 |
| 24 | Tristana | +0.80 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | −0.05 |
| 25 | Senna | +0.80 | +1.00 | +1.00 | +1.00 | +0.09 | – | +0.05 |
| 26 | Renekton | +0.79 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | −0.02 |
| 27 | Caitlyn | +0.79 | +0.99 | +1.00 | +0.99 | +0.02 | +1.00 | −0.12 |
| 28 | Lulu | +0.79 | +1.00 | +1.00 | +1.00 | +0.02 | – | +0.16 |
| 29 | Kog'Maw | +0.79 | +1.00 | +1.00 | +1.00 | −0.00 | – | +0.20 |
| 30 | Swain | +0.79 | +1.00 | +1.00 | +1.00 | +0.09 | – | −0.10 |
| 31 | Irelia | +0.79 | +1.00 | +1.00 | +0.90 | −0.01 | +1.00 | +0.18 |
| 32 | Heimerdinger | +0.78 | +1.00 | +1.00 | +1.00 | +0.02 | – | +0.07 |
| 33 | Yunara | +0.78 | +1.00 | +1.00 | +1.00 | +0.02 | – | +0.05 |
| 34 | Vayne | +0.78 | +1.00 | +1.00 | +1.00 | −0.02 | – | +0.16 |
| 35 | Aurora | +0.78 | +1.00 | +1.00 | +0.99 | +0.03 | – | +0.05 |
| 36 | Gwen | +0.78 | +1.00 | +1.00 | +0.79 | +0.03 | +0.99 | +0.45 |
| 37 | Kalista | +0.78 | +1.00 | +1.00 | +1.00 | +0.02 | – | −0.04 |
| 38 | Corki | +0.78 | +1.00 | +1.00 | +1.00 | −0.00 | – | −0.01 |
| 39 | Quinn | +0.77 | +1.00 | +1.00 | +1.00 | +0.02 | – | −0.16 |
| 40 | Mordekaiser | +0.77 | +1.00 | +1.00 | +0.88 | −0.08 | +1.00 | +0.09 |
| 41 | Twisted Fate | +0.76 | +1.00 | +1.00 | +1.00 | −0.04 | – | −0.16 |
| 42 | Ivern | +0.76 | +1.00 | +1.00 | +1.00 | −0.07 | – | −0.08 |
| 43 | Ashe | +0.75 | +1.00 | +1.00 | +0.73 | +0.04 | – | +0.37 |
| 44 | Kled | +0.74 | +1.00 | +1.00 | +0.67 | +0.07 | +1.00 | +0.01 |
| 45 | Volibear | +0.74 | +0.97 | +1.00 | +0.73 | −0.09 | +0.99 | +0.41 |
| 46 | Jhin | +0.74 | +1.00 | +0.89 | +0.96 | +0.02 | – | +0.01 |
| 47 | Twitch | +0.74 | +1.00 | +1.00 | +0.73 | +0.10 | – | +0.12 |
| 48 | Aphelios | +0.74 | +1.00 | +1.00 | +0.80 | +0.03 | – | −0.05 |
| 49 | Briar | +0.72 | +1.00 | +1.00 | +1.00 | −0.22 | +0.43 | +0.15 |
| 50 | Annie | +0.70 | +1.00 | +1.00 | +0.59 | +0.02 | – | +0.11 |
| 51 | Kennen | +0.70 | +1.00 | +1.00 | +0.61 | +0.04 | – | +0.00 |
| 52 | Sona | +0.69 | +1.00 | +1.00 | +0.54 | +0.02 | – | +0.18 |
| 53 | Shyvana | +0.66 | +1.00 | +1.00 | +0.39 | −0.10 | +1.00 | +0.01 |
| 54 | Xin Zhao | +0.65 | +0.39 | +1.00 | +1.00 | +0.10 | +1.00 | −0.19 |
| 55 | Camille | +0.63 | +1.00 | +0.31 | +1.00 | +0.01 | +1.00 | +0.03 |
| 56 | Wukong | +0.62 | +1.00 | +1.00 | +0.06 | −0.01 | +1.00 | +0.22 |
| 57 | Graves | +0.61 | +1.00 | +1.00 | +0.00 | +0.08 | +1.00 | −0.04 |
| 58 | Smolder | +0.60 | +0.83 | +0.83 | +0.49 | +0.11 | – | +0.30 |
| 59 | Alistar | +0.60 | +1.00 | +1.00 | +0.00 | −0.03 | +1.00 | +0.09 |
| 60 | Vi | +0.60 | +1.00 | +1.00 | +0.00 | −0.01 | +1.00 | −0.04 |
| 61 | Zaahen | +0.58 | +0.85 | +1.00 | +0.05 | −0.02 | +1.00 | +0.25 |
| 62 | Maokai | +0.58 | +1.00 | +1.00 | +1.00 | −0.14 | −1.00 | −0.05 |
| 63 | Lucian | +0.56 | +1.00 | +1.00 | +0.02 | −0.00 | – | −0.02 |
| 64 | Varus | +0.56 | +1.00 | +1.00 | +0.00 | −0.05 | – | +0.16 |
| 65 | Kayn | +0.56 | +0.89 | +0.39 | +0.73 | −0.06 | +1.00 | −0.01 |
| 66 | Xayah | +0.55 | +1.00 | +0.92 | −0.01 | +0.01 | – | +0.39 |
| 67 | Kai'Sa | +0.54 | +1.00 | +1.00 | +0.00 | −0.12 | – | +0.05 |
| 68 | Viego | +0.53 | +0.70 | +1.00 | +0.04 | −0.01 | +0.93 | +0.03 |
| 69 | Sion | +0.52 | +1.00 | +0.72 | −0.08 | +0.03 | +1.00 | +0.00 |
| 70 | Milio | +0.52 | +1.00 | +0.63 | +0.26 | +0.06 | – | −0.08 |
| 71 | Draven | +0.51 | +0.98 | +1.00 | −0.16 | +0.00 | – | −0.01 |
| 72 | Rakan | +0.49 | +1.00 | +0.54 | +0.00 | −0.01 | +1.00 | +0.11 |
| 73 | Ziggs | +0.49 | +1.00 | +1.00 | −0.39 | +0.10 | – | +0.04 |
| 74 | Orianna | +0.48 | +0.43 | +1.00 | +0.30 | −0.00 | – | +0.19 |
| 75 | Nilah | +0.45 | −0.41 | +1.00 | +1.00 | −0.01 | +1.00 | −0.02 |
| 76 | Rammus | +0.41 | +1.00 | +1.00 | −1.00 | −0.01 | +1.00 | +0.20 |
| 77 | Neeko | +0.40 | +0.82 | +0.81 | −0.26 | +0.04 | – | −0.01 |
| 78 | Leona | +0.39 | +0.93 | +0.69 | +0.45 | −0.04 | −0.89 | −0.07 |
| 79 | Pantheon | +0.39 | +1.00 | +1.00 | −0.95 | −0.02 | +1.00 | −0.36 |
| 80 | Bel'Veth | +0.39 | +1.00 | +1.00 | −1.00 | −0.01 | +1.00 | −0.21 |
| 81 | Akshan | +0.35 | +1.00 | +1.00 | −0.94 | −0.02 | – | +0.14 |
| 82 | Miss Fortune | +0.35 | +1.00 | +1.00 | −1.00 | +0.04 | – | +0.12 |
| 83 | Riven | +0.35 | +1.00 | −0.88 | +1.00 | +0.03 | +1.00 | +0.26 |
| 84 | Rumble | +0.33 | +0.83 | +0.94 | −1.00 | −0.06 | +0.81 | +0.29 |
| 85 | Lillia | +0.32 | +0.86 | +0.89 | −0.68 | +0.06 | −0.09 | +0.33 |
| 86 | Rek'Sai | +0.32 | −0.02 | +1.00 | +0.01 | −0.06 | +0.78 | −0.01 |
| 87 | Samira | +0.30 | +0.84 | −0.56 | +1.00 | −0.02 | – | +0.06 |
| 88 | Sett | +0.30 | +1.00 | −1.00 | +1.00 | −0.07 | +1.00 | +0.20 |
| 89 | Jinx | +0.28 | +0.91 | +0.83 | −0.96 | +0.04 | – | +0.01 |
| 90 | Diana | +0.25 | −0.01 | +1.00 | −0.01 | +0.09 | −0.07 | −0.16 |
| 91 | Singed | +0.22 | +1.00 | +0.05 | +0.16 | −0.26 | −0.37 | +0.01 |
| 92 | Sivir | +0.22 | +0.78 | +0.76 | −0.99 | −0.05 | – | +0.34 |
| 93 | Aurelion Sol | +0.21 | +0.12 | +0.16 | +0.45 | +0.21 | – | −0.01 |
| 94 | Vel'Koz | +0.19 | +0.59 | +0.60 | −0.71 | +0.24 | – | −0.32 |
| 95 | Zed | +0.16 | +0.00 | +1.00 | −1.00 | −0.04 | +1.00 | +0.43 |
| 96 | Malzahar | +0.13 | +1.00 | −0.14 | −0.49 | −0.02 | – | +0.00 |
| 97 | Warwick | +0.09 | −1.00 | +1.00 | +0.00 | −0.04 | +1.00 | +0.01 |
| 98 | Lee Sin | +0.09 | −1.00 | +1.00 | +0.00 | −0.07 | +1.00 | +0.08 |
| 99 | Zeri | +0.09 | −0.04 | +1.00 | −1.00 | +0.07 | – | +0.65 |
| 100 | Ezreal | +0.08 | +0.44 | +0.13 | −0.32 | −0.00 | – | −0.03 |
| 101 | Zilean | +0.08 | +0.86 | +0.19 | −1.00 | −0.04 | – | +0.21 |
| 102 | Aatrox | +0.08 | −0.31 | +1.00 | +0.03 | −0.01 | −0.97 | −0.08 |
| 103 | Shaco | +0.07 | −0.92 | +1.00 | +0.00 | −0.06 | +0.63 | −0.07 |
| 104 | Garen | +0.06 | +1.00 | −1.00 | +0.03 | −0.01 | +0.61 | −0.05 |
| 105 | Tahm Kench | +0.03 | +0.05 | +0.05 | −0.02 | +0.10 | +0.02 | −0.21 |
| 106 | Rell | +0.01 | −0.01 | +0.13 | −0.02 | +0.04 | −0.12 | −0.20 |
| 107 | Taric | +0.00 | −0.04 | +0.06 | −0.04 | −0.02 | +0.12 | −0.02 |
| 108 | Gragas | +0.00 | +0.02 | +0.92 | −0.68 | −0.01 | −1.00 | +0.07 |
| 109 | Yone | −0.03 | +1.00 | +0.07 | −0.87 | −0.09 | −0.95 | −0.26 |
| 110 | Anivia | −0.07 | −0.09 | −0.08 | −0.12 | −0.03 | – | +0.14 |
| 111 | Zoe | −0.07 | −0.17 | +0.41 | −0.65 | +0.01 | – | +0.07 |
| 112 | Shen | −0.08 | −0.08 | −0.12 | −0.10 | −0.01 | −0.12 | +0.05 |
| 113 | Braum | −0.09 | −0.05 | −0.04 | −0.34 | −0.04 | +0.03 | +0.08 |
| 114 | Kassadin | −0.09 | −1.00 | +1.00 | +0.00 | +0.00 | −1.00 | +0.17 |
| 115 | Ornn | −0.09 | −0.14 | −0.05 | −0.14 | −0.05 | −0.08 | −0.06 |
| 116 | Cho'Gath | −0.13 | −0.50 | −0.30 | −0.00 | −0.10 | +1.00 | −0.28 |
| 117 | Zac | −0.19 | −0.21 | −0.21 | −0.07 | −0.20 | −0.17 | −0.46 |
| 118 | Darius | −0.20 | −0.79 | +1.00 | −0.88 | −0.08 | −0.67 | +0.09 |
| 119 | Veigar | −0.20 | −0.12 | −0.14 | −0.59 | −0.01 | – | −0.00 |
| 120 | Nami | −0.21 | −0.06 | −0.06 | −0.78 | +0.00 | – | +0.04 |
| 121 | Ekko | −0.22 | −0.05 | −0.23 | −0.53 | −0.11 | −0.21 | −0.15 |
| 122 | Janna | −0.25 | −0.01 | −0.47 | −0.57 | +0.03 | – | +0.06 |
| 123 | Akali | −0.27 | −0.34 | −0.06 | −0.45 | −0.04 | −0.81 | +0.10 |
| 124 | Urgot | −0.28 | −0.66 | −0.74 | +0.93 | +0.00 | −1.00 | −0.29 |
| 125 | Amumu | −0.30 | +0.03 | −0.05 | −0.98 | −0.00 | −0.95 | −0.01 |
| 126 | Galio | −0.38 | −1.00 | −1.00 | +1.00 | +0.10 | −1.00 | −0.00 |
| 127 | Azir | −0.38 | −0.68 | +0.08 | −1.00 | −0.03 | – | +0.17 |
| 128 | Ambessa | −0.39 | −1.00 | −1.00 | +0.00 | −0.03 | +1.00 | +0.24 |
| 129 | Kha'Zix | −0.44 | −0.18 | −0.99 | −0.19 | −0.11 | −1.00 | +0.13 |
| 130 | Seraphine | −0.45 | −0.36 | −0.42 | −1.00 | −0.03 | – | −0.12 |
| 131 | Mel | −0.46 | −0.69 | −0.73 | −0.35 | +0.03 | – | +0.10 |
| 132 | Fiddlesticks | −0.50 | −1.00 | +0.05 | −1.00 | +0.01 | – | −0.23 |
| 133 | Karthus | −0.50 | −0.69 | −0.71 | −0.78 | +0.10 | −0.07 | +0.06 |
| 134 | Morgana | −0.53 | −0.93 | −0.94 | +0.15 | −0.03 | −0.92 | +0.12 |
| 135 | Malphite | −0.53 | −0.76 | −0.81 | −0.78 | −0.00 | +0.04 | +0.17 |
| 136 | Brand | −0.55 | −0.89 | −0.84 | −0.28 | −0.03 | – | −0.04 |
| 137 | Elise | −0.55 | −1.00 | −1.00 | +0.00 | +0.02 | – | −0.01 |
| 138 | Bard | −0.56 | −0.98 | −0.44 | −0.68 | −0.00 | – | −0.20 |
| 139 | Nunu & Willump | −0.57 | −0.97 | −0.10 | −1.00 | −0.02 | −1.00 | −0.00 |
| 140 | Illaoi | −0.60 | −0.66 | −0.45 | −1.00 | −0.08 | −1.00 | −0.16 |
| 141 | Locke | −0.60 | −0.93 | −0.92 | −0.11 | −0.09 | −0.99 | −0.03 |
| 142 | Karma | −0.61 | −0.99 | −1.00 | −0.30 | −0.01 | – | +0.23 |
| 143 | Cassiopeia | −0.63 | −1.00 | −1.00 | −0.28 | +0.02 | – | −0.20 |
| 144 | Thresh | −0.63 | −0.76 | −0.74 | −0.83 | −0.06 | −0.85 | +0.13 |
| 145 | Vladimir | −0.63 | −1.00 | −0.96 | −0.80 | −0.14 | +0.37 | −0.03 |
| 146 | Nidalee | −0.66 | −0.86 | −0.70 | −0.94 | −0.04 | – | −0.11 |
| 147 | Hecarim | −0.66 | −1.00 | −0.86 | −1.00 | +0.02 | +0.00 | +0.09 |
| 148 | Jarvan IV | −0.68 | −0.92 | −0.88 | −0.97 | +0.02 | −0.52 | +0.18 |
| 149 | Soraka | −0.69 | −0.85 | −0.95 | −0.87 | +0.04 | – | −0.12 |
| 150 | Zyra | −0.71 | −0.93 | −0.85 | −1.00 | +0.03 | – | +0.11 |
| 151 | Sejuani | −0.71 | −1.00 | −1.00 | −1.00 | −0.09 | +0.00 | +0.05 |
| 152 | Renata Glasc | −0.74 | −0.94 | −0.91 | −1.00 | +0.02 | – | −0.06 |
| 153 | Viktor | −0.74 | −1.00 | −1.00 | −0.81 | −0.04 | – | +0.08 |
| 154 | Xerath | −0.74 | −1.00 | −0.92 | −1.00 | +0.03 | – | +0.12 |
| 155 | Syndra | −0.74 | −1.00 | −0.98 | −0.94 | +0.05 | – | +0.13 |
| 156 | Taliyah | −0.75 | −1.00 | −1.00 | −1.00 | +0.13 | – | +0.10 |
| 157 | Ryze | −0.76 | −0.86 | −1.00 | −1.00 | −0.01 | – | −0.31 |
| 158 | Lux | −0.76 | −0.95 | −0.98 | −1.00 | +0.01 | – | −0.01 |
| 159 | Skarner | −0.77 | −1.00 | −1.00 | −0.71 | −0.12 | −1.00 | −0.24 |
| 160 | LeBlanc | −0.77 | −1.00 | −1.00 | −1.00 | −0.04 | – | +0.22 |
| 161 | Ahri | −0.77 | −1.00 | −1.00 | −1.00 | −0.02 | – | +0.17 |
| 162 | Evelynn | −0.77 | −1.00 | −1.00 | −1.00 | +0.17 | −1.00 | +0.04 |
| 163 | Vex | −0.77 | −1.00 | −1.00 | −1.00 | +0.00 | – | +0.08 |
| 164 | Lissandra | −0.78 | −1.00 | −1.00 | −1.00 | −0.02 | – | +0.10 |
| 165 | Nautilus | −0.79 | −1.00 | −1.00 | −1.00 | +0.10 | −1.00 | −0.12 |
| 166 | Blitzcrank | −0.80 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | +0.02 |
| 167 | Naafiri | −0.80 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | −0.11 |
| 168 | Yuumi | −0.81 | −1.00 | −1.00 | −1.00 | −0.02 | −1.00 | −0.07 |
| 169 | Katarina | −0.81 | −1.00 | −1.00 | −1.00 | −0.06 | −1.00 | −0.02 |
| 170 | Qiyana | −0.82 | −1.00 | −1.00 | −1.00 | −0.16 | −1.00 | +0.09 |
| 171 | Pyke | −0.82 | −1.00 | −1.00 | −1.00 | −0.14 | −1.00 | −0.02 |
| 172 | Talon | −0.82 | −1.00 | −1.00 | −1.00 | −0.15 | −1.00 | −0.01 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Hwei's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Hwei's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Hwei` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Maokai (net +1.03)

- **0.70** untargetable: Twisted Advance makes Maokai untargetable, dodging Hwei's Gaze of the Abyss. Untargetable for 1.4 s; Gaze of the Abyss takes 0.78 s to land, enough to react. (Maokai W Twisted Advance → Hwei W Gaze of the Abyss)
- **0.70** untargetable: Twisted Advance makes Maokai untargetable, dodging Hwei's Grim Visage. Untargetable for 1.4 s; Grim Visage takes 1.1 s to land, enough to react. (Maokai W Twisted Advance → Hwei Q Grim Visage)
- **0.55** untargetable: Twisted Advance makes Maokai untargetable, dodging Hwei's Spiraling Despair. Untargetable for 1.4 s; Spiraling Despair takes 1.21 s to land, enough to react. (Maokai W Twisted Advance → Hwei R Spiraling Despair)
- Watch out: Hwei's basic attacks reach 425 units farther than Maokai's (550 vs 125 attack range).

#### 2. Udyr (net +0.96)

- **0.70** cc immunity: Blazing Stampede makes Udyr immune to Hwei's Gaze of the Abyss (root). Immune for 1.5 s, long enough to use ahead of Gaze of the Abyss. (Udyr E Blazing Stampede → Hwei W Gaze of the Abyss)
- **0.70** cc immunity: Blazing Stampede makes Udyr immune to Hwei's Grim Visage (fear, knockdown, slow). Immune for 1.5 s, long enough to use ahead of Grim Visage. (Udyr E Blazing Stampede → Hwei Q Grim Visage)
- **0.45** cc immunity: Blazing Stampede makes Udyr immune to Hwei's Crushing Maw (airborne, slow). Immune for 1.5 s, long enough to use ahead of Crushing Maw. (Udyr E Blazing Stampede → Hwei E Crushing Maw)
- Watch out: Hwei's basic attacks reach 425 units farther than Udyr's (550 vs 125 attack range).

#### 3. Mel (net +0.95)

- **0.55** projectile block: Rebuttal blocks Hwei's Spiraling Despair, a projectile. Rebuttal for ?; Spiraling Despair takes 1.21 s to land, enough to react. (Mel W Rebuttal → Hwei R Spiraling Despair)
- **0.45** projectile block: Rebuttal blocks Hwei's Gaze of the Abyss, a projectile. Rebuttal for ?; Gaze of the Abyss takes 0.78 s to land, enough to react. (Mel W Rebuttal → Hwei W Gaze of the Abyss)
- **0.45** projectile block: Rebuttal blocks Hwei's Grim Visage, a projectile. Rebuttal for ?; Grim Visage takes 1.1 s to land, enough to react. (Mel W Rebuttal → Hwei Q Grim Visage)

#### 4. Nocturne (net +0.92)

- **0.63** spell shield: Shroud of Darkness's spell shield blocks Hwei's Gaze of the Abyss. Spell shield for 1.5 s, long enough to use ahead of Gaze of the Abyss. A spell shield blocks only the first enemy ability that reaches it. (Nocturne W Shroud of Darkness → Hwei W Gaze of the Abyss)
- **0.63** spell shield: Shroud of Darkness's spell shield blocks Hwei's Grim Visage. Spell shield for 1.5 s, long enough to use ahead of Grim Visage. A spell shield blocks only the first enemy ability that reaches it. (Nocturne W Shroud of Darkness → Hwei Q Grim Visage)
- **0.41** spell shield: Shroud of Darkness's spell shield blocks Hwei's Crushing Maw. Spell shield for 1.5 s, long enough to use ahead of Crushing Maw. A spell shield blocks only the first enemy ability that reaches it. (Nocturne W Shroud of Darkness → Hwei E Crushing Maw)
- Watch out: Hwei's basic attacks reach 425 units farther than Nocturne's (550 vs 125 attack range).

#### 5. Sivir (net +0.88)

- **0.51** spell shield: Spell Shield's spell shield blocks Hwei's Gaze of the Abyss. Spell shield for 1.5 s, long enough to use ahead of Gaze of the Abyss. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Hwei W Gaze of the Abyss)
- **0.51** spell shield: Spell Shield's spell shield blocks Hwei's Grim Visage. Spell shield for 1.5 s, long enough to use ahead of Grim Visage. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Hwei Q Grim Visage)
- **0.33** spell shield: Spell Shield's spell shield blocks Hwei's Crushing Maw. Spell shield for 1.5 s, long enough to use ahead of Crushing Maw. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Hwei E Crushing Maw)

#### 6. Lissandra (net +0.84)

- **0.55** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Hwei's Spiraling Despair. Untargetable for 2.5 s, long enough to use ahead of Spiraling Despair. (Lissandra R Frozen Tomb → Hwei R Spiraling Despair)
- **0.33** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Hwei's Gaze of the Abyss. Untargetable for 2.5 s, long enough to use ahead of Gaze of the Abyss. (Lissandra R Frozen Tomb → Hwei W Gaze of the Abyss)
- **0.33** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Hwei's Grim Visage. Untargetable for 2.5 s, long enough to use ahead of Grim Visage. (Lissandra R Frozen Tomb → Hwei Q Grim Visage)

#### 7. Vladimir (net +0.83)

- **0.55** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Hwei's Spiraling Despair. Untargetable for 2 s, long enough to use ahead of Spiraling Despair. (Vladimir W Sanguine Pool → Hwei R Spiraling Despair)
- **0.54** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Hwei's Gaze of the Abyss. Untargetable for 2 s, long enough to use ahead of Gaze of the Abyss. (Vladimir W Sanguine Pool → Hwei W Gaze of the Abyss)
- **0.54** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Hwei's Grim Visage. Untargetable for 2 s, long enough to use ahead of Grim Visage. (Vladimir W Sanguine Pool → Hwei Q Grim Visage)
- Watch out: Hwei's basic attacks reach 100 units farther than Vladimir's (550 vs 450 attack range).

#### 8. Morgana (net +0.81)

- **0.54** cc immunity: Black Shield makes Morgana immune to Hwei's Gaze of the Abyss (root). Immune for 5 s, long enough to use ahead of Gaze of the Abyss. (Morgana E Black Shield → Hwei W Gaze of the Abyss)
- **0.54** cc immunity: Black Shield makes Morgana immune to Hwei's Grim Visage (fear, knockdown, slow). Immune for 5 s, long enough to use ahead of Grim Visage. (Morgana E Black Shield → Hwei Q Grim Visage)
- **0.35** cc immunity: Black Shield makes Morgana immune to Hwei's Crushing Maw (airborne, slow). Immune for 5 s, long enough to use ahead of Crushing Maw. (Morgana E Black Shield → Hwei E Crushing Maw)
- Watch out: Hwei's basic attacks reach 100 units farther than Morgana's (550 vs 450 attack range).

#### 9. Yuumi (net +0.78)

- **0.70** untargetable: You and Me! makes Yuumi untargetable, dodging Hwei's Gaze of the Abyss. Untargetable for ?; Gaze of the Abyss takes 0.78 s to land, enough to react. Does not destroy inbound projectiles, special cased to be targetable to turrets. (Yuumi W You and Me! → Hwei W Gaze of the Abyss)
- **0.70** untargetable: You and Me! makes Yuumi untargetable, dodging Hwei's Grim Visage. Untargetable for ?; Grim Visage takes 1.1 s to land, enough to react. Does not destroy inbound projectiles, special cased to be targetable to turrets. (Yuumi W You and Me! → Hwei Q Grim Visage)
- **0.55** untargetable: You and Me! makes Yuumi untargetable, dodging Hwei's Spiraling Despair. Untargetable for ?; Spiraling Despair takes 1.21 s to land, enough to react. Does not destroy inbound projectiles, special cased to be targetable to turrets. (Yuumi W You and Me! → Hwei R Spiraling Despair)
- Watch out: Grim Visage's fear interrupts Yuumi's Final Chapter (normal channel).

#### 10. Xayah (net +0.76)

- **0.48** untargetable: Featherstorm makes Xayah untargetable, dodging Hwei's Spiraling Despair. Untargetable for 1.5 s, long enough to use ahead of Spiraling Despair. (Xayah R Featherstorm → Hwei R Spiraling Despair)
- **0.32** untargetable: Featherstorm makes Xayah untargetable, dodging Hwei's Gaze of the Abyss. Untargetable for 1.5 s, long enough to use ahead of Gaze of the Abyss. (Xayah R Featherstorm → Hwei W Gaze of the Abyss)
- **0.32** untargetable: Featherstorm makes Xayah untargetable, dodging Hwei's Grim Visage. Untargetable for 1.5 s, long enough to use ahead of Grim Visage. (Xayah R Featherstorm → Hwei Q Grim Visage)

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Maokai | +1.03 | 1.26 | 0.23 |  |
| 2 | Udyr | +0.96 | 1.19 | 0.23 |  |
| 3 | Mel | +0.95 | 0.95 | 0.00 | projectile block (Rebuttal), projectile block (Rebuttal), projectile block (Rebuttal) |
| 4 | Nocturne | +0.92 | 1.15 | 0.23 |  |
| 5 | Sivir | +0.88 | 0.88 | 0.00 |  |
| 6 | Lissandra | +0.84 | 0.84 | 0.00 |  |
| 7 | Vladimir | +0.83 | 1.02 | 0.19 |  |
| 8 | Morgana | +0.81 | 0.92 | 0.11 |  |
| 9 | Yuumi | +0.78 | 1.26 | 0.48 |  |
| 10 | Xayah | +0.76 | 0.76 | 0.00 |  |
| 11 | Master Yi | +0.73 | 1.17 | 0.44 |  |
| 12 | Braum | +0.70 | 1.28 | 0.58 | projectile block (Unbreakable), projectile block (Unbreakable), projectile block (Unbreakable), projectile block (Unbreakable), projectile block (Unbreakable) |
| 13 | Yasuo | +0.70 | 1.02 | 0.32 | projectile block (Wind Wall), projectile block (Wind Wall), projectile block (Wind Wall) |
| 14 | Fiora | +0.64 | 1.17 | 0.53 |  |
| 15 | Fizz | +0.60 | 1.26 | 0.66 |  |
| 16 | Zed | +0.60 | 0.75 | 0.15 |  |
| 17 | Kayle | +0.60 | 0.60 | 0.00 |  |
| 18 | Samira | +0.55 | 0.96 | 0.41 | projectile block (Blade Whirl), projectile block (Blade Whirl), projectile block (Blade Whirl) |
| 19 | Bard | +0.54 | 0.84 | 0.30 |  |
| 20 | Milio | +0.45 | 0.45 | 0.00 |  |
| 21 | Gwen | +0.36 | 0.99 | 0.63 |  |
| 22 | Gangplank | +0.32 | 0.78 | 0.46 |  |
| 23 | Rek'Sai | +0.30 | 0.84 | 0.54 |  |
| 24 | Shaco | +0.28 | 0.83 | 0.55 |  |
| 25 | Kalista | +0.21 | 0.43 | 0.22 |  |
| 26 | Lulu | +0.21 | 0.21 | 0.00 |  |
| 27 | Malzahar | +0.20 | 0.60 | 0.40 |  |
| 28 | Teemo | +0.14 | 0.30 | 0.16 |  |
| 29 | Evelynn | +0.12 | 0.83 | 0.71 |  |
| 30 | Aphelios | +0.12 | 0.12 | 0.00 |  |
| 31 | Heimerdinger | +0.12 | 0.12 | 0.00 |  |
| 32 | Olaf | +0.11 | 0.57 | 0.46 |  |
| 33 | Kayn | +0.10 | 0.83 | 0.73 |  |
| 34 | Zaahen | +0.08 | 0.57 | 0.49 |  |
| 35 | Garen | +0.08 | 0.51 | 0.43 |  |
| 36 | Annie | +0.08 | 0.08 | 0.00 |  |
| 37 | Vex | +0.07 | 0.07 | 0.00 |  |
| 38 | Sion | +0.04 | 0.60 | 0.56 |  |
| 39 | Aurora | +0.01 | 0.76 | 0.75 |  |
| 40 | Anivia | 0.00 | 0.00 | 0.00 |  |
| 41 | Ashe | 0.00 | 0.00 | 0.00 |  |
| 42 | Brand | 0.00 | 0.00 | 0.00 |  |
| 43 | Cassiopeia | 0.00 | 0.00 | 0.00 |  |
| 44 | Draven | 0.00 | 0.00 | 0.00 |  |
| 45 | Ezreal | 0.00 | 0.00 | 0.00 |  |
| 46 | Jinx | 0.00 | 0.00 | 0.00 |  |
| 47 | Karma | 0.00 | 0.00 | 0.00 |  |
| 48 | Kennen | 0.00 | 0.00 | 0.00 |  |
| 49 | Kog'Maw | 0.00 | 0.00 | 0.00 |  |
| 50 | Lux | 0.00 | 0.00 | 0.00 |  |
| 51 | Nami | 0.00 | 0.00 | 0.00 |  |
| 52 | Orianna | 0.00 | 0.00 | 0.00 |  |
| 53 | Renata Glasc | 0.00 | 0.00 | 0.00 |  |
| 54 | Seraphine | 0.00 | 0.00 | 0.00 |  |
| 55 | Smolder | 0.00 | 0.00 | 0.00 |  |
| 56 | Sona | 0.00 | 0.00 | 0.00 |  |
| 57 | Soraka | 0.00 | 0.00 | 0.00 |  |
| 58 | Swain | 0.00 | 0.00 | 0.00 |  |
| 59 | Syndra | 0.00 | 0.00 | 0.00 |  |
| 60 | Veigar | 0.00 | 0.00 | 0.00 |  |
| 61 | Viktor | 0.00 | 0.00 | 0.00 |  |
| 62 | Zilean | 0.00 | 0.00 | 0.00 |  |
| 63 | Zoe | 0.00 | 0.00 | 0.00 |  |
| 64 | Zyra | 0.00 | 0.00 | 0.00 |  |
| 65 | Malphite | -0.01 | 0.22 | 0.23 |  |
| 66 | Camille | -0.02 | 0.79 | 0.81 |  |
| 67 | Tristana | -0.03 | 0.27 | 0.30 |  |
| 68 | Rengar | -0.11 | 0.95 | 1.06 |  |
| 69 | Varus | -0.11 | 0.00 | 0.11 |  |
| 70 | Kled | -0.13 | 0.55 | 0.68 |  |
| 71 | Warwick | -0.14 | 0.66 | 0.80 |  |
| 72 | Mordekaiser | -0.14 | 0.29 | 0.43 |  |
| 73 | Sett | -0.16 | 0.07 | 0.23 |  |
| 74 | Shyvana | -0.16 | 0.07 | 0.23 |  |
| 75 | Alistar | -0.17 | 0.46 | 0.63 |  |
| 76 | Xin Zhao | -0.20 | 0.41 | 0.61 |  |
| 77 | Neeko | -0.22 | 0.00 | 0.22 |  |
| 78 | Senna | -0.22 | 0.00 | 0.22 |  |
| 79 | Twitch | -0.22 | 0.00 | 0.22 |  |
| 80 | Pantheon | -0.23 | 0.58 | 0.81 |  |
| 81 | Nasus | -0.23 | 0.23 | 0.46 |  |
| 82 | Caitlyn | -0.23 | 0.18 | 0.41 |  |
| 83 | Elise | -0.23 | 0.00 | 0.23 |  |
| 84 | Jayce | -0.23 | 0.00 | 0.23 |  |
| 85 | Kassadin | -0.23 | 0.00 | 0.23 |  |
| 86 | Nidalee | -0.23 | 0.00 | 0.23 |  |
| 87 | Rammus | -0.27 | 0.23 | 0.50 |  |
| 88 | Hecarim | -0.27 | 0.07 | 0.34 |  |
| 89 | Jhin | -0.28 | 0.00 | 0.28 |  |
| 90 | Kindred | -0.28 | 0.00 | 0.28 |  |
| 91 | Miss Fortune | -0.28 | 0.00 | 0.28 |  |
| 92 | Vel'Koz | -0.28 | 0.00 | 0.28 |  |
| 93 | Yunara | -0.28 | 0.00 | 0.28 |  |
| 94 | Jax | -0.29 | 0.24 | 0.53 |  |
| 95 | Illaoi | -0.30 | 0.07 | 0.37 |  |
| 96 | Corki | -0.30 | 0.00 | 0.30 |  |
| 97 | Zeri | -0.30 | 0.00 | 0.30 |  |
| 98 | Skarner | -0.31 | 0.15 | 0.46 |  |
| 99 | K'Sante | -0.32 | 0.14 | 0.46 |  |
| 100 | Xerath | -0.32 | 0.00 | 0.32 |  |
| 101 | Volibear | -0.33 | 0.07 | 0.40 |  |
| 102 | Aurelion Sol | -0.34 | 0.00 | 0.34 |  |
| 103 | Ahri | -0.35 | 0.00 | 0.35 |  |
| 104 | Ryze | -0.35 | 0.00 | 0.35 |  |
| 105 | Twisted Fate | -0.35 | 0.00 | 0.35 |  |
| 106 | Yone | -0.36 | 0.07 | 0.43 |  |
| 107 | Azir | -0.36 | 0.00 | 0.36 |  |
| 108 | Nilah | -0.38 | 0.21 | 0.59 |  |
| 109 | Karthus | -0.39 | 0.00 | 0.39 |  |
| 110 | Janna | -0.40 | 0.00 | 0.40 |  |
| 111 | Bel'Veth | -0.42 | 0.00 | 0.42 |  |
| 112 | Darius | -0.43 | 0.00 | 0.43 |  |
| 113 | Lillia | -0.43 | 0.00 | 0.43 |  |
| 114 | Trundle | -0.43 | 0.00 | 0.43 |  |
| 115 | Yorick | -0.43 | 0.00 | 0.43 |  |
| 116 | Ziggs | -0.43 | 0.00 | 0.43 |  |
| 117 | Jarvan IV | -0.44 | 0.07 | 0.51 |  |
| 118 | Lucian | -0.44 | 0.00 | 0.44 |  |
| 119 | Fiddlesticks | -0.45 | 0.00 | 0.45 |  |
| 120 | Gnar | -0.45 | 0.00 | 0.45 |  |
| 121 | Blitzcrank | -0.46 | 0.00 | 0.46 |  |
| 122 | Cho'Gath | -0.46 | 0.00 | 0.46 |  |
| 123 | Dr. Mundo | -0.46 | 0.00 | 0.46 |  |
| 124 | Rumble | -0.46 | 0.00 | 0.46 |  |
| 125 | Singed | -0.46 | 0.00 | 0.46 |  |
| 126 | Taric | -0.46 | 0.00 | 0.46 |  |
| 127 | Vayne | -0.46 | 0.00 | 0.46 |  |
| 128 | Ambessa | -0.47 | 0.00 | 0.47 |  |
| 129 | Quinn | -0.47 | 0.00 | 0.47 |  |
| 130 | Ekko | -0.48 | 0.00 | 0.48 |  |
| 131 | Aatrox | -0.49 | 0.00 | 0.49 |  |
| 132 | Irelia | -0.50 | 0.00 | 0.50 |  |
| 133 | Katarina | -0.51 | 0.00 | 0.51 |  |
| 134 | Thresh | -0.52 | 0.00 | 0.52 |  |
| 135 | Urgot | -0.54 | 0.00 | 0.54 |  |
| 136 | Graves | -0.55 | 0.00 | 0.55 |  |
| 137 | Ivern | -0.55 | 0.00 | 0.55 |  |
| 138 | LeBlanc | -0.55 | 0.00 | 0.55 |  |
| 139 | Tryndamere | -0.56 | 0.00 | 0.56 |  |
| 140 | Kai'Sa | -0.57 | 0.00 | 0.57 |  |
| 141 | Leona | -0.61 | 0.00 | 0.61 |  |
| 142 | Nautilus | -0.61 | 0.00 | 0.61 |  |
| 143 | Diana | -0.63 | 0.00 | 0.63 |  |
| 144 | Locke | -0.63 | 0.00 | 0.63 |  |
| 145 | Renekton | -0.63 | 0.00 | 0.63 |  |
| 146 | Shen | -0.65 | 0.23 | 0.88 |  |
| 147 | Vi | -0.65 | 0.07 | 0.72 |  |
| 148 | Nunu & Willump | -0.70 | 0.25 | 0.95 |  |
| 149 | Briar | -0.70 | 0.00 | 0.70 |  |
| 150 | Tahm Kench | -0.71 | 0.00 | 0.71 |  |
| 151 | Akshan | -0.72 | 0.00 | 0.72 |  |
| 152 | Taliyah | -0.72 | 0.00 | 0.72 |  |
| 153 | Amumu | -0.73 | 0.00 | 0.73 |  |
| 154 | Lee Sin | -0.73 | 0.00 | 0.73 |  |
| 155 | Poppy | -0.73 | 0.00 | 0.73 |  |
| 156 | Sejuani | -0.73 | 0.00 | 0.73 |  |
| 157 | Ornn | -0.77 | 0.07 | 0.84 |  |
| 158 | Rell | -0.77 | 0.00 | 0.77 |  |
| 159 | Rakan | -0.79 | 0.00 | 0.79 |  |
| 160 | Viego | -0.80 | 0.07 | 0.87 |  |
| 161 | Galio | -0.80 | 0.00 | 0.80 |  |
| 162 | Riven | -0.80 | 0.00 | 0.80 |  |
| 163 | Gragas | -0.81 | 0.00 | 0.81 |  |
| 164 | Talon | -0.85 | 0.00 | 0.85 |  |
| 165 | Naafiri | -0.87 | 0.00 | 0.87 |  |
| 166 | Sylas | -0.87 | 0.00 | 0.87 |  |
| 167 | Zac | -0.91 | 0.00 | 0.91 |  |
| 168 | Pyke | -0.95 | 0.00 | 0.95 |  |
| 169 | Qiyana | -1.00 | 0.00 | 1.00 |  |
| 170 | Akali | -1.02 | 0.00 | 1.02 |  |
| 171 | Kha'Zix | -1.05 | 0.00 | 1.05 |  |
| 172 | Wukong | -1.11 | 0.00 | 1.11 |  |

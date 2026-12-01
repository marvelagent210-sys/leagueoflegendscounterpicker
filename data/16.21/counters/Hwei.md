# Counters to Hwei (patch 26.21)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Hwei: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Hwei wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Hwei --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Rengar | +0.87 | +1.00 | +1.00 | +1.00 | +0.40 | +1.00 | +0.27 |
| 2 | Master Yi | +0.84 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.99 |
| 3 | Sylas | +0.84 | +1.00 | +1.00 | +1.00 | +0.16 | +1.00 | +0.22 |
| 4 | K'Sante | +0.83 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | +0.60 |
| 5 | Graves | +0.82 | +1.00 | +1.00 | +1.00 | +0.18 | +1.00 | −0.04 |
| 6 | Fiora | +0.82 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.47 |
| 7 | Nocturne | +0.82 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | +0.62 |
| 8 | Riven | +0.82 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | +0.28 |
| 9 | Trundle | +0.81 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | +0.45 |
| 10 | Yorick | +0.81 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | +0.34 |
| 11 | Yasuo | +0.81 | +1.00 | +1.00 | +1.00 | +0.03 | +1.00 | +0.04 |
| 12 | Kayle | +0.81 | +1.00 | +1.00 | +1.00 | +0.03 | – | +0.43 |
| 13 | Olaf | +0.80 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | +0.35 |
| 14 | Poppy | +0.80 | +1.00 | +1.00 | +1.00 | +0.07 | +1.00 | −0.14 |
| 15 | Tryndamere | +0.80 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | +0.20 |
| 16 | Dr. Mundo | +0.80 | +1.00 | +1.00 | +1.00 | −0.06 | +0.98 | +0.19 |
| 17 | Fizz | +0.80 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | +0.14 |
| 18 | Tristana | +0.80 | +1.00 | +1.00 | +1.00 | −0.00 | +1.00 | −0.05 |
| 19 | Lulu | +0.79 | +1.00 | +1.00 | +1.00 | +0.01 | – | +0.18 |
| 20 | Nasus | +0.79 | +1.00 | +1.00 | +1.00 | −0.10 | +1.00 | +0.06 |
| 21 | Kog'Maw | +0.79 | +1.00 | +1.00 | +1.00 | −0.01 | – | +0.18 |
| 22 | Yunara | +0.78 | +1.00 | +1.00 | +1.00 | +0.02 | – | +0.03 |
| 23 | Heimerdinger | +0.78 | +1.00 | +1.00 | +1.00 | +0.01 | – | +0.06 |
| 24 | Malzahar | +0.78 | +1.00 | +1.00 | +1.00 | +0.00 | – | −0.01 |
| 25 | Zaahen | +0.78 | +0.90 | +1.00 | +1.00 | −0.10 | +1.00 | +0.39 |
| 26 | Vayne | +0.78 | +1.00 | +1.00 | +1.00 | −0.03 | – | +0.09 |
| 27 | Akshan | +0.78 | +1.00 | +1.00 | +1.00 | −0.04 | – | +0.12 |
| 28 | Jhin | +0.78 | +1.00 | +1.00 | +1.00 | +0.00 | – | −0.03 |
| 29 | Pantheon | +0.78 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | −0.39 |
| 30 | Aphelios | +0.78 | +1.00 | +1.00 | +1.00 | +0.00 | – | −0.04 |
| 31 | Caitlyn | +0.77 | +1.00 | +1.00 | +0.93 | +0.01 | +0.94 | −0.13 |
| 32 | Swain | +0.77 | +1.00 | +1.00 | +1.00 | +0.03 | – | −0.18 |
| 33 | Corki | +0.77 | +1.00 | +1.00 | +0.99 | −0.04 | – | −0.01 |
| 34 | Ivern | +0.76 | +1.00 | +1.00 | +1.00 | −0.07 | – | −0.09 |
| 35 | Gwen | +0.74 | +1.00 | +1.00 | +0.84 | −0.15 | +0.85 | +0.26 |
| 36 | Kled | +0.73 | +1.00 | +1.00 | +0.63 | +0.03 | +1.00 | −0.01 |
| 37 | Xayah | +0.71 | +1.00 | +0.89 | +0.79 | −0.01 | – | +0.26 |
| 38 | Garen | +0.70 | +0.78 | +1.00 | +1.00 | −0.01 | +0.61 | −0.05 |
| 39 | Rakan | +0.70 | +1.00 | +1.00 | +0.48 | −0.02 | +1.00 | +0.11 |
| 40 | Gnar | +0.69 | +1.00 | +1.00 | +0.44 | −0.02 | +1.00 | −0.01 |
| 41 | Volibear | +0.67 | +0.92 | +1.00 | +0.55 | −0.16 | +0.87 | +0.28 |
| 42 | Teemo | +0.66 | +0.99 | +1.00 | +0.38 | +0.01 | – | +0.44 |
| 43 | Udyr | +0.66 | +1.00 | +1.00 | +0.20 | −0.05 | +1.00 | +0.44 |
| 44 | Milio | +0.65 | +1.00 | +1.00 | +0.43 | +0.04 | – | −0.08 |
| 45 | Orianna | +0.62 | +0.67 | +1.00 | +0.69 | −0.02 | – | +0.14 |
| 46 | Camille | +0.62 | +1.00 | +0.30 | +1.00 | −0.01 | +1.00 | −0.16 |
| 47 | Briar | +0.61 | +1.00 | +1.00 | +0.63 | −0.25 | +0.12 | +0.12 |
| 48 | Kayn | +0.60 | +0.83 | +0.69 | +0.70 | −0.07 | +0.92 | −0.13 |
| 49 | Renekton | +0.59 | +0.53 | +1.00 | +1.00 | −0.03 | +0.12 | +0.09 |
| 50 | Vi | +0.58 | +1.00 | +1.00 | +0.00 | −0.04 | +1.00 | −0.20 |
| 51 | Jax | +0.57 | +0.04 | +1.00 | +1.00 | +0.03 | +1.00 | +0.08 |
| 52 | Irelia | +0.56 | +0.98 | +0.59 | +0.43 | −0.01 | +0.81 | +0.14 |
| 53 | Quinn | +0.56 | +0.87 | +0.51 | +0.85 | −0.04 | – | −0.19 |
| 54 | Xin Zhao | +0.55 | +0.82 | +0.22 | +1.00 | +0.06 | +1.00 | −0.27 |
| 55 | Sona | +0.55 | +0.85 | +0.97 | +0.14 | +0.01 | – | +0.21 |
| 56 | Twisted Fate | +0.54 | +1.00 | +1.00 | −0.01 | −0.03 | – | −0.16 |
| 57 | Kennen | +0.53 | +1.00 | +0.87 | +0.07 | −0.01 | – | +0.00 |
| 58 | Lillia | +0.53 | +0.96 | +0.98 | −0.03 | +0.09 | +0.25 | +0.25 |
| 59 | Annie | +0.53 | +0.58 | +0.90 | +0.49 | +0.03 | – | +0.10 |
| 60 | Kalista | +0.50 | +0.98 | +0.85 | +0.00 | −0.03 | – | −0.07 |
| 61 | Mordekaiser | +0.49 | +1.00 | +0.33 | +0.38 | −0.09 | +0.93 | +0.07 |
| 62 | Gangplank | +0.49 | +1.00 | +1.00 | +0.15 | −0.05 | −0.58 | +0.54 |
| 63 | Bel'Veth | +0.49 | +1.00 | +1.00 | −0.50 | −0.02 | +1.00 | −0.22 |
| 64 | Samira | +0.48 | +0.75 | +0.58 | +0.48 | −0.03 | – | +0.14 |
| 65 | Jinx | +0.47 | +0.93 | +0.98 | −0.32 | +0.04 | – | +0.02 |
| 66 | Viego | +0.46 | +0.70 | +1.00 | −0.21 | −0.02 | +0.84 | +0.05 |
| 67 | Rammus | +0.40 | +1.00 | +1.00 | −1.00 | −0.04 | +1.00 | +0.14 |
| 68 | Aatrox | +0.39 | +0.92 | +0.96 | +0.07 | −0.16 | −0.64 | −0.09 |
| 69 | Ashe | +0.38 | +0.96 | +0.96 | −0.78 | −0.01 | – | +0.37 |
| 70 | Rumble | +0.37 | +1.00 | +1.00 | −1.00 | −0.04 | +0.72 | +0.15 |
| 71 | Varus | +0.37 | +0.89 | +0.81 | −0.47 | −0.03 | – | +0.09 |
| 72 | Twitch | +0.36 | +1.00 | +0.78 | −0.65 | +0.05 | – | +0.06 |
| 73 | Miss Fortune | +0.35 | +1.00 | +1.00 | −0.98 | +0.03 | – | +0.10 |
| 74 | Smolder | +0.33 | +0.73 | +1.00 | −0.70 | +0.02 | – | +0.11 |
| 75 | Draven | +0.33 | +0.90 | +0.93 | −0.79 | −0.01 | – | −0.03 |
| 76 | Jayce | +0.32 | −0.64 | +1.00 | +0.64 | −0.02 | +1.00 | +0.20 |
| 77 | Lucian | +0.31 | +0.83 | +1.00 | −0.90 | −0.02 | – | +0.06 |
| 78 | Zoe | +0.30 | +0.36 | +0.48 | +0.29 | −0.04 | – | +0.04 |
| 79 | Shaco | +0.29 | −0.19 | +1.00 | +0.00 | −0.07 | +1.00 | −0.05 |
| 80 | Darius | +0.28 | +0.32 | +1.00 | −0.67 | −0.08 | +0.96 | −0.03 |
| 81 | Singed | +0.27 | +1.00 | +0.02 | +0.13 | −0.15 | +0.04 | +0.27 |
| 82 | Nilah | +0.25 | +0.93 | +1.00 | −0.94 | −0.03 | −0.34 | −0.03 |
| 83 | Sivir | +0.25 | +0.89 | +0.74 | −0.96 | −0.04 | – | +0.27 |
| 84 | Aurora | +0.24 | +0.58 | +0.92 | −0.80 | +0.01 | – | +0.04 |
| 85 | Neeko | +0.23 | +0.76 | +0.86 | −0.97 | −0.01 | – | +0.00 |
| 86 | Shyvana | +0.20 | +1.00 | −0.65 | +0.18 | −0.14 | +1.00 | −0.04 |
| 87 | Karma | +0.18 | −0.94 | +0.82 | +0.89 | −0.01 | – | +0.21 |
| 88 | Azir | +0.17 | +0.44 | +1.00 | −1.00 | −0.06 | – | +0.12 |
| 89 | Lee Sin | +0.17 | +0.02 | −0.50 | +1.00 | −0.07 | +1.00 | +0.04 |
| 90 | Sion | +0.14 | −0.07 | +0.72 | −0.49 | −0.03 | +0.80 | +0.00 |
| 91 | Warwick | +0.14 | +0.08 | +0.06 | +0.06 | −0.07 | +1.00 | −0.01 |
| 92 | Sett | +0.11 | +1.00 | −1.00 | +0.32 | −0.11 | +0.62 | +0.10 |
| 93 | Gragas | +0.09 | +0.56 | +1.00 | −1.00 | +0.01 | −1.00 | +0.05 |
| 94 | Vel'Koz | +0.07 | +0.35 | +0.53 | −0.86 | +0.19 | – | −0.31 |
| 95 | Rek'Sai | +0.06 | +0.00 | +0.14 | +0.15 | −0.05 | +0.06 | −0.01 |
| 96 | Zac | +0.05 | −0.01 | −0.01 | +0.56 | −0.20 | −0.06 | −0.49 |
| 97 | Anivia | +0.04 | +0.00 | −0.02 | +0.23 | −0.09 | – | +0.12 |
| 98 | Braum | +0.01 | −0.05 | −0.09 | +0.16 | −0.05 | +0.16 | +0.05 |
| 99 | Ziggs | +0.01 | +1.00 | −0.41 | −0.78 | +0.08 | – | +0.04 |
| 100 | Aurelion Sol | −0.01 | +0.05 | −0.01 | −0.18 | +0.13 | – | +0.00 |
| 101 | Diana | −0.02 | −0.08 | +0.08 | −0.08 | +0.05 | +0.00 | −0.16 |
| 102 | Akali | −0.02 | −0.04 | −0.01 | −0.04 | −0.04 | +0.08 | +0.06 |
| 103 | Taric | −0.02 | −0.07 | −0.07 | +0.07 | −0.04 | +0.09 | −0.02 |
| 104 | Yone | −0.04 | +0.38 | +0.20 | −0.30 | −0.08 | −0.96 | −0.28 |
| 105 | Tahm Kench | −0.04 | −0.04 | −0.04 | +0.00 | −0.04 | −0.07 | −0.26 |
| 106 | Shen | −0.06 | −0.09 | −0.03 | −0.07 | −0.02 | −0.12 | +0.02 |
| 107 | Wukong | −0.07 | +1.00 | −0.89 | −1.00 | −0.04 | +1.00 | +0.20 |
| 108 | Kassadin | −0.10 | −1.00 | +1.00 | +0.00 | −0.02 | −1.00 | +0.14 |
| 109 | Ornn | −0.11 | −0.14 | −0.09 | −0.14 | −0.06 | −0.10 | −0.06 |
| 110 | Zeri | −0.14 | −0.85 | +1.00 | −1.00 | +0.03 | – | +0.57 |
| 111 | Ezreal | −0.14 | +0.36 | −0.47 | −0.49 | −0.01 | – | −0.02 |
| 112 | Zilean | −0.17 | +1.00 | −0.85 | −1.00 | −0.05 | – | +0.24 |
| 113 | Amumu | −0.19 | +0.00 | −0.50 | −0.20 | +0.00 | −0.32 | +0.04 |
| 114 | Nunu & Willump | −0.21 | −0.21 | −0.07 | −0.57 | −0.02 | −0.23 | −0.02 |
| 115 | Alistar | −0.21 | −1.00 | +1.00 | −0.53 | −0.05 | −1.00 | +0.01 |
| 116 | Janna | −0.23 | −0.78 | +0.72 | −1.00 | +0.02 | – | +0.05 |
| 117 | Rell | −0.24 | −0.47 | +0.01 | −0.48 | +0.01 | −0.20 | −0.22 |
| 118 | Nidalee | −0.25 | +0.73 | −0.90 | −0.84 | −0.04 | – | −0.10 |
| 119 | Kindred | −0.26 | −0.90 | +0.76 | −1.00 | −0.01 | – | +0.08 |
| 120 | Cho'Gath | −0.28 | −0.90 | +1.00 | −0.94 | −0.07 | −1.00 | −0.14 |
| 121 | Leona | −0.31 | −1.00 | +0.42 | −0.27 | −0.05 | −0.92 | −0.22 |
| 122 | Bard | −0.33 | −0.01 | −0.44 | −0.84 | −0.04 | – | −0.26 |
| 123 | Soraka | −0.37 | −0.25 | −0.72 | −0.44 | +0.02 | – | −0.10 |
| 124 | Urgot | −0.40 | −0.16 | −0.17 | −1.00 | −0.02 | −1.00 | −0.33 |
| 125 | Zed | −0.42 | −0.50 | +0.00 | −1.00 | −0.08 | −1.00 | +0.29 |
| 126 | Kai'Sa | −0.44 | +0.08 | −0.80 | −0.98 | −0.14 | – | −0.01 |
| 127 | Fiddlesticks | −0.47 | −0.06 | −0.81 | −1.00 | −0.01 | – | −0.19 |
| 128 | Brand | −0.49 | −0.42 | −0.59 | −0.91 | −0.02 | – | −0.05 |
| 129 | Zyra | −0.50 | −0.20 | −0.84 | −1.00 | +0.01 | – | +0.09 |
| 130 | Locke | −0.53 | −0.44 | −0.44 | −0.92 | −0.11 | −1.00 | −0.14 |
| 131 | Kha'Zix | −0.54 | −0.59 | −0.63 | −0.61 | −0.14 | −0.98 | +0.11 |
| 132 | Ekko | −0.55 | −0.79 | −0.27 | −0.81 | −0.12 | −0.94 | −0.21 |
| 133 | Elise | −0.56 | −0.99 | −0.99 | −0.03 | −0.01 | – | −0.04 |
| 134 | Galio | −0.59 | −1.00 | −0.97 | +0.00 | +0.05 | −1.00 | −0.00 |
| 135 | Ambessa | −0.60 | −1.00 | −1.00 | −1.00 | −0.10 | +1.00 | +0.22 |
| 136 | Illaoi | −0.64 | −0.56 | −0.70 | −1.00 | −0.07 | −1.00 | −0.23 |
| 137 | Jarvan IV | −0.65 | −0.93 | −0.89 | −0.91 | −0.03 | −0.14 | +0.22 |
| 138 | Karthus | −0.65 | −0.69 | −0.95 | −1.00 | +0.03 | −0.49 | −0.02 |
| 139 | Senna | −0.67 | −0.77 | −0.85 | −1.00 | +0.03 | – | −0.08 |
| 140 | Vladimir | −0.71 | −1.00 | −1.00 | −0.50 | −0.10 | −0.92 | −0.07 |
| 141 | Sejuani | −0.71 | −1.00 | −1.00 | −1.00 | −0.09 | +0.00 | +0.06 |
| 142 | Malphite | −0.71 | −0.93 | −0.86 | −0.89 | −0.04 | −0.89 | +0.13 |
| 143 | Seraphine | −0.72 | −0.84 | −0.84 | −1.00 | −0.10 | – | −0.18 |
| 144 | Nami | −0.72 | −0.90 | −0.88 | −1.00 | −0.01 | – | +0.02 |
| 145 | Syndra | −0.75 | −0.93 | −1.00 | −0.99 | −0.01 | – | +0.15 |
| 146 | Xerath | −0.75 | −1.00 | −0.93 | −1.00 | +0.02 | – | +0.07 |
| 147 | Taliyah | −0.76 | −1.00 | −1.00 | −1.00 | +0.10 | – | +0.04 |
| 148 | Mel | −0.77 | −0.99 | −1.00 | −1.00 | +0.03 | – | +0.04 |
| 149 | Vex | −0.77 | −1.00 | −1.00 | −1.00 | +0.00 | – | +0.10 |
| 150 | Morgana | −0.77 | −0.90 | −0.97 | −1.00 | −0.04 | −1.00 | −0.01 |
| 151 | Ahri | −0.77 | −1.00 | −1.00 | −1.00 | −0.02 | – | +0.14 |
| 152 | LeBlanc | −0.77 | −1.00 | −1.00 | −1.00 | −0.03 | – | +0.15 |
| 153 | Renata Glasc | −0.78 | −0.99 | −0.99 | −1.00 | +0.01 | – | −0.10 |
| 154 | Lux | −0.78 | −1.00 | −1.00 | −1.00 | −0.00 | – | −0.05 |
| 155 | Viktor | −0.78 | −1.00 | −1.00 | −1.00 | −0.04 | – | +0.06 |
| 156 | Evelynn | −0.78 | −1.00 | −1.00 | −1.00 | +0.11 | −1.00 | +0.04 |
| 157 | Veigar | −0.78 | −1.00 | −1.00 | −0.99 | −0.03 | – | −0.02 |
| 158 | Naafiri | −0.78 | −0.92 | −1.00 | −1.00 | +0.02 | −1.00 | −0.13 |
| 159 | Lissandra | −0.78 | −1.00 | −1.00 | −1.00 | −0.07 | – | +0.09 |
| 160 | Ryze | −0.79 | −0.97 | −0.98 | −1.00 | −0.03 | – | −0.32 |
| 161 | Cassiopeia | −0.79 | −1.00 | −1.00 | −1.00 | +0.02 | – | −0.21 |
| 162 | Hecarim | −0.79 | −1.00 | −1.00 | −1.00 | −0.01 | −0.92 | +0.06 |
| 163 | Blitzcrank | −0.80 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | +0.01 |
| 164 | Nautilus | −0.80 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | −0.25 |
| 165 | Yuumi | −0.81 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | −0.06 |
| 166 | Thresh | −0.81 | −1.00 | −1.00 | −1.00 | −0.09 | −1.00 | −0.01 |
| 167 | Katarina | −0.81 | −1.00 | −1.00 | −1.00 | −0.10 | −1.00 | −0.01 |
| 168 | Qiyana | −0.82 | −1.00 | −1.00 | −1.00 | −0.17 | −1.00 | +0.07 |
| 169 | Pyke | −0.82 | −1.00 | −1.00 | −1.00 | −0.16 | −1.00 | +0.01 |
| 170 | Skarner | −0.83 | −1.00 | −1.00 | −0.97 | −0.12 | −1.00 | −0.26 |
| 171 | Maokai | −0.83 | −1.00 | −1.00 | −1.00 | −0.17 | −1.00 | −0.08 |
| 172 | Talon | −0.83 | −1.00 | −1.00 | −1.00 | −0.19 | −1.00 | −0.06 |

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

#### 3. Mel (net +0.94)

- **0.55** projectile block: Rebuttal blocks Hwei's Spiraling Despair, a projectile. Rebuttal for 0.75 s; Spiraling Despair takes 1.21 s to land, enough to react. (Mel W Rebuttal → Hwei R Spiraling Despair)
- **0.44** projectile block: Rebuttal blocks Hwei's Gaze of the Abyss, a projectile. Rebuttal for 0.75 s; Gaze of the Abyss takes 0.78 s to land, enough to react. (Mel W Rebuttal → Hwei W Gaze of the Abyss)
- **0.44** projectile block: Rebuttal blocks Hwei's Grim Visage, a projectile. Rebuttal for 0.75 s; Grim Visage takes 1.1 s to land, enough to react. (Mel W Rebuttal → Hwei Q Grim Visage)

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
| 3 | Mel | +0.94 | 0.94 | 0.00 | projectile block (Rebuttal), projectile block (Rebuttal), projectile block (Rebuttal) |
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

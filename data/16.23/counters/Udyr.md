# Counters to Udyr (patch 26.23)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Udyr: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Udyr wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Udyr --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Yorick | +0.81 | +1.00 | +1.00 | +1.00 | +0.15 | – | +0.09 |
| 2 | Poppy | +0.77 | +1.00 | +1.00 | +1.00 | +0.13 | – | −0.48 |
| 3 | Vayne | +0.77 | +1.00 | +1.00 | +1.00 | +0.09 | +1.00 | −0.86 |
| 4 | Taric | +0.77 | +1.00 | +1.00 | +1.00 | +0.02 | – | −0.27 |
| 5 | Fiora | +0.77 | +1.00 | +1.00 | +1.00 | −0.07 | – | +0.00 |
| 6 | Sett | +0.76 | +1.00 | +1.00 | +1.00 | +0.12 | – | −0.59 |
| 7 | Ivern | +0.76 | +1.00 | +1.00 | +1.00 | +0.05 | +1.00 | −0.95 |
| 8 | Braum | +0.76 | +1.00 | +1.00 | +1.00 | −0.03 | +0.88 | −0.52 |
| 9 | Jax | +0.75 | +1.00 | +1.00 | +1.00 | −0.02 | – | −0.42 |
| 10 | K'Sante | +0.75 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | −1.00 |
| 11 | Shyvana | +0.74 | +1.00 | +1.00 | +1.00 | +0.11 | – | −0.94 |
| 12 | Dr. Mundo | +0.74 | +1.00 | +1.00 | +1.00 | −0.08 | – | −0.39 |
| 13 | Tryndamere | +0.74 | +1.00 | +1.00 | +1.00 | −0.01 | – | −0.60 |
| 14 | Nasus | +0.74 | +1.00 | +1.00 | +1.00 | −0.05 | – | −0.50 |
| 15 | Darius | +0.74 | +1.00 | +1.00 | +1.00 | +0.08 | – | −0.89 |
| 16 | Trundle | +0.74 | +1.00 | +1.00 | +1.00 | −0.09 | – | −0.46 |
| 17 | Renekton | +0.73 | +1.00 | +1.00 | +1.00 | −0.01 | – | −0.76 |
| 18 | Aatrox | +0.73 | +1.00 | +1.00 | +1.00 | +0.04 | – | −0.96 |
| 19 | Gwen | +0.73 | +1.00 | +1.00 | +1.00 | −0.06 | – | −0.66 |
| 20 | Zaahen | +0.71 | +1.00 | +1.00 | +1.00 | −0.12 | – | −0.78 |
| 21 | Bel'Veth | +0.66 | +1.00 | +1.00 | +0.85 | −0.17 | – | −0.95 |
| 22 | Kog'Maw | +0.61 | +1.00 | +1.00 | +0.00 | +0.40 | +1.00 | −0.97 |
| 23 | Gnar | +0.60 | +1.00 | +0.90 | +0.29 | +0.10 | +1.00 | −0.91 |
| 24 | Lulu | +0.60 | +1.00 | +1.00 | +1.00 | +0.11 | −1.00 | −0.25 |
| 25 | Twisted Fate | +0.59 | +1.00 | +1.00 | +1.00 | +0.13 | −1.00 | −0.53 |
| 26 | Olaf | +0.58 | +0.43 | +1.00 | +1.00 | −0.04 | – | −0.59 |
| 27 | Camille | +0.51 | +1.00 | +1.00 | +0.00 | +0.04 | – | −0.98 |
| 28 | Illaoi | +0.48 | +0.27 | +1.00 | +0.91 | −0.23 | – | −0.56 |
| 29 | Yone | +0.44 | +0.04 | +1.00 | +1.00 | −0.16 | – | −0.87 |
| 30 | Teemo | +0.38 | +1.00 | +1.00 | −1.00 | +0.08 | +1.00 | −0.57 |
| 31 | Jayce | +0.37 | +1.00 | +1.00 | −1.00 | +0.10 | +1.00 | −0.88 |
| 32 | Vi | +0.29 | +1.00 | +1.00 | −1.00 | +0.03 | – | −0.97 |
| 33 | Corki | +0.28 | −1.00 | +1.00 | +0.97 | +0.30 | +0.91 | −0.93 |
| 34 | Kalista | +0.27 | −1.00 | +1.00 | +1.00 | +0.13 | +1.00 | −0.99 |
| 35 | Aphelios | +0.26 | +1.00 | −1.00 | +1.00 | +0.09 | +1.00 | −0.97 |
| 36 | Wukong | +0.20 | +1.00 | −1.00 | +1.00 | +0.07 | – | −0.65 |
| 37 | Yasuo | +0.16 | −1.00 | +0.90 | +0.90 | −0.06 | – | +0.01 |
| 38 | Xin Zhao | +0.16 | +1.00 | −1.00 | +1.00 | −0.16 | – | −0.71 |
| 39 | Elise | −0.00 | +0.69 | −1.00 | +1.00 | +0.10 | −1.00 | −0.76 |
| 40 | Mordekaiser | −0.20 | −0.36 | −0.38 | −0.04 | +0.10 | −0.17 | −0.14 |
| 41 | Kayle | −0.25 | +0.53 | −1.00 | −1.00 | +0.49 | +0.46 | −0.98 |
| 42 | Lee Sin | −0.26 | −1.00 | +1.00 | −1.00 | +0.00 | – | −0.70 |
| 43 | Gangplank | −0.26 | −1.00 | +1.00 | −1.00 | +0.04 | – | −0.82 |
| 44 | Viego | −0.38 | +0.65 | −1.00 | −1.00 | −0.12 | – | −0.81 |
| 45 | Ashe | −0.40 | −0.14 | −1.00 | −1.00 | +0.10 | +1.00 | −0.64 |
| 46 | Warwick | −0.41 | −1.00 | −1.00 | +1.00 | +0.01 | −1.00 | −0.21 |
| 47 | Cho'Gath | −0.51 | −0.63 | −0.63 | −0.63 | +0.08 | – | −0.49 |
| 48 | Anivia | −0.51 | −1.00 | −0.07 | −1.00 | −0.26 | −0.12 | +0.20 |
| 49 | Sion | −0.51 | −0.95 | −0.92 | +0.00 | +0.04 | – | +0.02 |
| 50 | Yunara | −0.57 | −0.52 | −1.00 | −1.00 | +0.09 | +0.41 | −0.86 |
| 51 | Ezreal | −0.58 | −0.95 | −0.68 | −1.00 | +0.00 | +0.69 | −0.75 |
| 52 | Nilah | −0.61 | −1.00 | −1.00 | +0.00 | +0.23 | −1.00 | −0.83 |
| 53 | Zeri | −0.62 | −1.00 | −1.00 | −1.00 | +0.15 | +1.00 | −0.90 |
| 54 | Rell | −0.63 | −1.00 | −1.00 | −1.00 | +0.06 | +1.00 | −0.70 |
| 55 | Milio | −0.65 | −0.35 | −1.00 | −1.00 | +0.16 | −1.00 | −0.70 |
| 56 | Kayn | −0.66 | −0.40 | −1.00 | −1.00 | −0.03 | – | −0.72 |
| 57 | Tahm Kench | −0.66 | −0.36 | −1.00 | −0.96 | −0.10 | −0.91 | −0.50 |
| 58 | Zac | −0.67 | −0.52 | −1.00 | −0.97 | −0.16 | – | −0.04 |
| 59 | Volibear | −0.68 | −0.84 | −0.82 | −0.79 | +0.08 | – | −0.95 |
| 60 | Karma | −0.70 | −0.71 | −0.99 | −1.00 | +0.05 | −0.64 | −0.42 |
| 61 | Rengar | −0.73 | −1.00 | −1.00 | −1.00 | +0.31 | – | −0.12 |
| 62 | Jarvan IV | −0.74 | −1.00 | −1.00 | −1.00 | +0.06 | – | +0.55 |
| 63 | Jinx | −0.74 | −1.00 | −0.67 | −1.00 | +0.12 | −1.00 | −0.76 |
| 64 | Irelia | −0.74 | −0.95 | −0.87 | −0.87 | −0.04 | −0.57 | −0.97 |
| 65 | Aurelion Sol | −0.75 | −1.00 | −1.00 | −1.00 | +0.36 | −1.00 | +0.01 |
| 66 | Malphite | −0.77 | −1.00 | −1.00 | −1.00 | +0.09 | −1.00 | +0.25 |
| 67 | Ziggs | −0.78 | −1.00 | −1.00 | −1.00 | +0.16 | −1.00 | +0.01 |
| 68 | Nocturne | −0.78 | −1.00 | −1.00 | −1.00 | −0.05 | – | +0.15 |
| 69 | Rek'Sai | −0.78 | −1.00 | −1.00 | −1.00 | +0.00 | – | −0.00 |
| 70 | Ambessa | −0.78 | −1.00 | −1.00 | −1.00 | +0.23 | −1.00 | −0.30 |
| 71 | Kennen | −0.78 | −1.00 | −1.00 | −1.00 | +0.12 | −1.00 | −0.01 |
| 72 | Kassadin | −0.79 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | +0.30 |
| 73 | Singed | −0.79 | −1.00 | −1.00 | −1.00 | −0.03 | – | −0.16 |
| 74 | Rakan | −0.79 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | +0.07 |
| 75 | Hecarim | −0.79 | −1.00 | −1.00 | −1.00 | +0.01 | – | −0.28 |
| 76 | Kha'Zix | −0.79 | −1.00 | −1.00 | −1.00 | −0.12 | – | +0.07 |
| 77 | Veigar | −0.79 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.06 |
| 78 | Aurora | −0.80 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.04 |
| 79 | Ahri | −0.80 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.05 |
| 80 | Master Yi | −0.80 | −1.00 | −1.00 | −1.00 | −0.05 | – | −0.20 |
| 81 | Vex | −0.80 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | −0.10 |
| 82 | Riven | −0.80 | −1.00 | −1.00 | −1.00 | +0.05 | – | −0.49 |
| 83 | Azir | −0.80 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | −0.03 |
| 84 | Zilean | −0.80 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | −0.12 |
| 85 | Neeko | −0.80 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | −0.22 |
| 86 | Annie | −0.80 | −1.00 | −1.00 | −1.00 | +0.12 | −1.00 | −0.37 |
| 87 | Caitlyn | −0.80 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.13 |
| 88 | Alistar | −0.80 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −0.06 |
| 89 | Sejuani | −0.80 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.39 |
| 90 | Janna | −0.80 | −1.00 | −1.00 | −1.00 | +0.09 | −1.00 | −0.34 |
| 91 | Sylas | −0.81 | −1.00 | −1.00 | −1.00 | +0.00 | – | −0.51 |
| 92 | Karthus | −0.81 | −1.00 | −1.00 | −1.00 | +0.10 | −1.00 | −0.47 |
| 93 | Cassiopeia | −0.81 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.26 |
| 94 | Vel'Koz | −0.81 | −1.00 | −1.00 | −1.00 | +0.17 | −1.00 | −0.71 |
| 95 | Morgana | −0.81 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | −0.36 |
| 96 | Taliyah | −0.81 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | −0.41 |
| 97 | Diana | −0.81 | −1.00 | −1.00 | −1.00 | +0.04 | – | −0.71 |
| 98 | Heimerdinger | −0.81 | −1.00 | −1.00 | −1.00 | +0.16 | −1.00 | −0.69 |
| 99 | Zyra | −0.81 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.35 |
| 100 | Urgot | −0.81 | −1.00 | −1.00 | −1.00 | +0.23 | −1.00 | −0.93 |
| 101 | Nunu & Willump | −0.81 | −1.00 | −1.00 | −1.00 | +0.10 | – | −0.92 |
| 102 | Nautilus | −0.81 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | −0.24 |
| 103 | Pantheon | −0.82 | −1.00 | −1.00 | −1.00 | +0.01 | – | −0.75 |
| 104 | Mel | −0.82 | −1.00 | −1.00 | −1.00 | +0.08 | −1.00 | −0.59 |
| 105 | Akali | −0.82 | −1.00 | −1.00 | −1.00 | +0.08 | – | −0.97 |
| 106 | Hwei | −0.82 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.48 |
| 107 | Gragas | −0.82 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −0.41 |
| 108 | Syndra | −0.82 | −1.00 | −1.00 | −1.00 | +0.08 | −1.00 | −0.64 |
| 109 | Lux | −0.82 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | −0.58 |
| 110 | Viktor | −0.82 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | −0.51 |
| 111 | Smolder | −0.82 | −1.00 | −1.00 | −1.00 | +0.18 | −1.00 | −1.00 |
| 112 | Galio | −0.82 | −1.00 | −1.00 | −1.00 | −0.06 | – | −0.64 |
| 113 | Senna | −0.82 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | −0.64 |
| 114 | Malzahar | −0.82 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.56 |
| 115 | Rumble | −0.82 | −1.00 | −1.00 | −1.00 | +0.03 | – | −0.93 |
| 116 | Ornn | −0.83 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | −0.56 |
| 117 | Jhin | −0.83 | −1.00 | −1.00 | −1.00 | +0.11 | −1.00 | −0.86 |
| 118 | Lissandra | −0.83 | −1.00 | −1.00 | −1.00 | −0.15 | −1.00 | −0.07 |
| 119 | Blitzcrank | −0.83 | −1.00 | −1.00 | −1.00 | +0.00 | −1.00 | −0.54 |
| 120 | Renata Glasc | −0.83 | −1.00 | −1.00 | −1.00 | +0.11 | −1.00 | −0.86 |
| 121 | Leona | −0.83 | −1.00 | −1.00 | −0.96 | −0.08 | −1.00 | −0.48 |
| 122 | Seraphine | −0.83 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.67 |
| 123 | Orianna | −0.83 | −1.00 | −1.00 | −1.00 | +0.09 | −1.00 | −0.82 |
| 124 | Thresh | −0.83 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.70 |
| 125 | Soraka | −0.83 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.67 |
| 126 | Twitch | −0.83 | −1.00 | −1.00 | −1.00 | +0.08 | −1.00 | −0.80 |
| 127 | Lucian | −0.83 | −1.00 | −1.00 | −1.00 | +0.11 | −1.00 | −0.94 |
| 128 | Naafiri | −0.83 | −1.00 | −1.00 | −1.00 | −0.00 | – | −0.95 |
| 129 | Bard | −0.83 | −1.00 | −1.00 | −1.00 | +0.08 | −1.00 | −0.86 |
| 130 | Vladimir | −0.83 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | −0.69 |
| 131 | Kled | −0.83 | −1.00 | −1.00 | −1.00 | −0.10 | – | −0.66 |
| 132 | Xerath | −0.83 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −0.66 |
| 133 | Shen | −0.83 | −1.00 | −1.00 | −1.00 | −0.14 | – | −0.57 |
| 134 | Ryze | −0.83 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.74 |
| 135 | Draven | −0.83 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.74 |
| 136 | Miss Fortune | −0.84 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | −0.93 |
| 137 | Akshan | −0.84 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.90 |
| 138 | Lillia | −0.84 | −1.00 | −1.00 | −1.00 | −0.13 | −1.00 | −0.34 |
| 139 | Xayah | −0.84 | −1.00 | −1.00 | −1.00 | +0.09 | −1.00 | −0.99 |
| 140 | Zoe | −0.84 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | −0.90 |
| 141 | Sona | −0.84 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −0.80 |
| 142 | Maokai | −0.84 | −1.00 | −1.00 | −1.00 | +0.00 | −1.00 | −0.75 |
| 143 | Brand | −0.84 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | −0.92 |
| 144 | Shaco | −0.84 | −1.00 | −1.00 | −1.00 | −0.18 | – | −0.55 |
| 145 | Fiddlesticks | −0.84 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.99 |
| 146 | Swain | −0.84 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.97 |
| 147 | Varus | −0.84 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | −0.86 |
| 148 | Quinn | −0.84 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.98 |
| 149 | Graves | −0.84 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.94 |
| 150 | Kindred | −0.84 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | −0.90 |
| 151 | Nami | −0.84 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | −0.72 |
| 152 | LeBlanc | −0.84 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.96 |
| 153 | Evelynn | −0.84 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −1.00 |
| 154 | Yuumi | −0.84 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.98 |
| 155 | Fizz | −0.84 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −0.92 |
| 156 | Garen | −0.84 | −1.00 | −1.00 | −1.00 | −0.08 | – | −0.97 |
| 157 | Zed | −0.85 | −1.00 | −1.00 | −1.00 | −0.19 | – | −0.63 |
| 158 | Ekko | −0.85 | −1.00 | −1.00 | −1.00 | −0.15 | – | −0.76 |
| 159 | Amumu | −0.85 | −1.00 | −1.00 | −1.00 | −0.14 | −1.00 | −0.49 |
| 160 | Briar | −0.85 | −1.00 | −1.00 | −1.00 | −0.10 | – | −0.95 |
| 161 | Nidalee | −0.85 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | −1.00 |
| 162 | Tristana | −0.85 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −0.96 |
| 163 | Kai'Sa | −0.85 | −1.00 | −1.00 | −1.00 | +0.00 | −1.00 | −1.00 |
| 164 | Rammus | −0.85 | −1.00 | −1.00 | −1.00 | −0.13 | −1.00 | −0.63 |
| 165 | Locke | −0.85 | −1.00 | −1.00 | −1.00 | −0.27 | – | −0.59 |
| 166 | Sivir | −0.86 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | −0.99 |
| 167 | Skarner | −0.86 | −1.00 | −1.00 | −1.00 | −0.12 | −1.00 | −0.81 |
| 168 | Qiyana | −0.86 | −1.00 | −1.00 | −1.00 | −0.14 | −1.00 | −0.72 |
| 169 | Talon | −0.86 | −1.00 | −1.00 | −1.00 | −0.13 | −1.00 | −0.82 |
| 170 | Pyke | −0.86 | −1.00 | −1.00 | −1.00 | −0.08 | −1.00 | −0.98 |
| 171 | Katarina | −0.86 | −1.00 | −1.00 | −1.00 | −0.12 | −1.00 | −0.93 |
| 172 | Samira | −0.88 | −1.00 | −1.00 | −1.00 | −0.23 | −1.00 | −0.99 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Udyr's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Udyr's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Udyr` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Sivir (net +1.07)

- **0.60** spell shield: Spell Shield's spell shield blocks Udyr's Blazing Stampede. Spell shield for 1.5 s, long enough to use ahead of Blazing Stampede. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Udyr E Blazing Stampede)
- **0.47** range: Sivir's basic attacks reach 375 units farther than Udyr's (500 vs 125 attack range). Udyr closes the gap with Blazing Stampede. (Sivir basic attacks → Udyr basic attacks)

#### 2. Vladimir (net +0.79)

- **0.63** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Udyr's Blazing Stampede. Untargetable for 2 s, long enough to use ahead of Blazing Stampede. (Vladimir W Sanguine Pool → Udyr E Blazing Stampede)
- **0.34** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Udyr's Wingborne Storm. Untargetable for 2 s, long enough to use ahead of Wingborne Storm. (Vladimir W Sanguine Pool → Udyr R Wingborne Storm)
- **0.18** range: Vladimir's basic attacks reach 325 units farther than Udyr's (450 vs 125 attack range). Udyr closes the gap with Blazing Stampede. (Vladimir basic attacks → Udyr basic attacks)
- Watch out: Blazing Stampede makes Udyr immune to Vladimir's Sanguine Pool (slow).

#### 3. Yuumi (net +0.64)

- **0.60** untargetable: You and Me! makes Yuumi untargetable, dodging Udyr's Blazing Stampede. Untargetable for ?; Blazing Stampede lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. Does not destroy inbound projectiles, special cased to be targetable to turrets. (Yuumi W You and Me! → Udyr E Blazing Stampede)
- **0.33** untargetable: You and Me! makes Yuumi untargetable, dodging Udyr's Wingborne Storm. Untargetable for ?; Wingborne Storm lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. Does not destroy inbound projectiles, special cased to be targetable to turrets. (Yuumi W You and Me! → Udyr R Wingborne Storm)
- **0.32** range: Yuumi's basic attacks reach 300 units farther than Udyr's (425 vs 125 attack range). Udyr closes the gap with Blazing Stampede. (Yuumi basic attacks → Udyr basic attacks)
- Watch out: Blazing Stampede's stun interrupts Yuumi's Final Chapter (normal channel).

#### 4. Teemo (net +0.54)

- **0.54** blind: Blinding Dart's blind makes Udyr's basic attacks miss for 3 s. Blind for 3 s on a 7 s cooldown. (Teemo Q Blinding Dart → Udyr basic attacks)
- **0.34** range: Teemo's basic attacks reach 375 units farther than Udyr's (500 vs 125 attack range). Udyr closes the gap with Blazing Stampede. (Teemo basic attacks → Udyr basic attacks)
- Watch out: Blazing Stampede makes Udyr immune to Teemo's Blinding Dart (blind).

#### 5. Kai'Sa (net +0.38)

- **0.38** range: Kai'Sa's basic attacks reach 400 units farther than Udyr's (525 vs 125 attack range). Udyr closes the gap with Blazing Stampede. (Kai'Sa basic attacks → Udyr basic attacks)

#### 6. Gangplank (net +0.37)

- **0.53** cleanse: Remove Scurvy cleanses Udyr's Blazing Stampede (stun) after it lands. 14 s cooldown; usable while crowd controlled. (Gangplank W Remove Scurvy → Udyr E Blazing Stampede)
- **0.07** cleanse: Remove Scurvy cleanses Udyr's Wingborne Storm (slow) after it lands. 14 s cooldown; usable while crowd controlled. (Gangplank W Remove Scurvy → Udyr R Wingborne Storm)
- Watch out: Blazing Stampede makes Udyr immune to Gangplank's Cannon Barrage (slow).

#### 7. Kayle (net +0.37)

- **0.36** range: Kayle's basic attacks reach 500 units farther than Udyr's (625 vs 125 attack range). Udyr closes the gap with Blazing Stampede. (Kayle basic attacks → Udyr basic attacks)
- **0.12** invulnerable: Divine Judgment makes Kayle invulnerable to Udyr's Wingborne Storm (its crowd control still applies). Invulnerable for 2.5 s, long enough to use ahead of Wingborne Storm. (Kayle R Divine Judgment → Udyr R Wingborne Storm)
- Watch out: Blazing Stampede makes Udyr immune to Kayle's Radiant Blast (slow).

#### 8. Olaf (net +0.37)

- **0.45** cc immunity: Ragnarok makes Olaf immune to Udyr's Blazing Stampede (stun). Immune for 3 s, long enough to use ahead of Blazing Stampede. (Olaf R Ragnarok → Udyr E Blazing Stampede)
- **0.06** cc immunity: Ragnarok makes Olaf immune to Udyr's Wingborne Storm (slow). Immune for 3 s, long enough to use ahead of Wingborne Storm. (Olaf R Ragnarok → Udyr R Wingborne Storm)
- Watch out: Blazing Stampede makes Udyr immune to Olaf's Undertow (slow).

#### 9. Aurora (net +0.36)

- **0.29** range: Aurora's basic attacks reach 425 units farther than Udyr's (550 vs 125 attack range). Udyr closes the gap with Blazing Stampede. (Aurora basic attacks → Udyr basic attacks)
- **0.26** untargetable: Between Worlds makes Aurora untargetable, dodging Udyr's Blazing Stampede. Untargetable for 0.4 s; Blazing Stampede lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. Does not destroy inbound projectiles. (Aurora R Between Worlds → Udyr E Blazing Stampede)
- **0.14** untargetable: Between Worlds makes Aurora untargetable, dodging Udyr's Wingborne Storm. Untargetable for 0.4 s; Wingborne Storm lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. Does not destroy inbound projectiles. (Aurora R Between Worlds → Udyr R Wingborne Storm)
- Watch out: Blazing Stampede makes Udyr immune to Aurora's Between Worlds (slow).

#### 10. Kindred (net +0.36)

- **0.47** range: Kindred's basic attacks reach 375 units farther than Udyr's (500 vs 125 attack range). Udyr closes the gap with Blazing Stampede. (Kindred basic attacks → Udyr basic attacks)
- Watch out: Blazing Stampede makes Udyr immune to Kindred's Mounting Dread (slow).

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Sivir | +1.07 | 1.07 | 0.00 |  |
| 2 | Vladimir | +0.79 | 0.98 | 0.19 |  |
| 3 | Yuumi | +0.64 | 1.09 | 0.45 |  |
| 4 | Teemo | +0.54 | 0.88 | 0.34 | blind (Blinding Dart) |
| 5 | Kai'Sa | +0.38 | 0.38 | 0.00 |  |
| 6 | Gangplank | +0.37 | 0.57 | 0.20 |  |
| 7 | Kayle | +0.37 | 0.48 | 0.11 |  |
| 8 | Olaf | +0.37 | 0.48 | 0.11 |  |
| 9 | Aurora | +0.36 | 0.62 | 0.26 |  |
| 10 | Kindred | +0.36 | 0.47 | 0.11 |  |
| 11 | Zeri | +0.33 | 0.44 | 0.11 |  |
| 12 | Master Yi | +0.32 | 0.55 | 0.23 |  |
| 13 | Gwen | +0.32 | 0.46 | 0.14 |  |
| 14 | Twitch | +0.32 | 0.43 | 0.11 |  |
| 15 | Corki | +0.32 | 0.32 | 0.00 |  |
| 16 | Ezreal | +0.32 | 0.32 | 0.00 |  |
| 17 | Nasus | +0.31 | 0.42 | 0.11 | attack speed slow (Wither) |
| 18 | Nidalee | +0.30 | 0.30 | 0.00 |  |
| 19 | Xayah | +0.24 | 0.94 | 0.70 |  |
| 20 | Zed | +0.23 | 0.33 | 0.10 |  |
| 21 | Yunara | +0.19 | 0.36 | 0.17 |  |
| 22 | Milio | +0.17 | 0.87 | 0.70 |  |
| 23 | Rek'Sai | +0.17 | 0.57 | 0.40 |  |
| 24 | Kog'Maw | +0.16 | 0.27 | 0.11 |  |
| 25 | Graves | +0.13 | 0.24 | 0.11 |  |
| 26 | Smolder | +0.12 | 0.32 | 0.20 |  |
| 27 | Fiora | +0.10 | 0.61 | 0.51 |  |
| 28 | Garen | +0.10 | 0.37 | 0.27 |  |
| 29 | Lucian | +0.08 | 0.36 | 0.28 |  |
| 30 | Akshan | +0.06 | 0.34 | 0.28 |  |
| 31 | Jax | +0.05 | 0.75 | 0.70 | attack dodge (Counter Strike), attack dodge (Counter Strike) |
| 32 | Samira | 0.00 | 0.45 | 0.45 |  |
| 33 | Miss Fortune | -0.02 | 0.32 | 0.34 |  |
| 34 | Rengar | -0.05 | 0.65 | 0.70 |  |
| 35 | Nilah | -0.07 | 0.73 | 0.80 |  |
| 36 | Akali | -0.08 | 0.00 | 0.08 |  |
| 37 | Katarina | -0.10 | 0.18 | 0.28 |  |
| 38 | Morgana | -0.11 | 0.87 | 0.98 |  |
| 39 | Dr. Mundo | -0.11 | 0.00 | 0.11 |  |
| 40 | Illaoi | -0.11 | 0.00 | 0.11 |  |
| 41 | Talon | -0.11 | 0.00 | 0.11 |  |
| 42 | Tryndamere | -0.11 | 0.00 | 0.11 |  |
| 43 | Bard | -0.12 | 0.93 | 1.05 |  |
| 44 | Nocturne | -0.12 | 0.70 | 0.82 |  |
| 45 | Karthus | -0.15 | 0.19 | 0.34 |  |
| 46 | Kha'Zix | -0.15 | 0.00 | 0.15 |  |
| 47 | Locke | -0.20 | 0.00 | 0.20 |  |
| 48 | Rumble | -0.20 | 0.00 | 0.20 |  |
| 49 | Lulu | -0.21 | 0.75 | 0.96 |  |
| 50 | LeBlanc | -0.23 | 0.22 | 0.45 |  |
| 51 | Fizz | -0.25 | 0.65 | 0.90 |  |
| 52 | Kennen | -0.26 | 0.29 | 0.55 |  |
| 53 | Vayne | -0.27 | 0.43 | 0.70 |  |
| 54 | Mel | -0.28 | 0.42 | 0.70 |  |
| 55 | Kalista | -0.31 | 0.69 | 1.00 |  |
| 56 | Malzahar | -0.32 | 0.75 | 1.07 |  |
| 57 | Singed | -0.32 | 0.52 | 0.84 |  |
| 58 | Annie | -0.33 | 0.22 | 0.55 |  |
| 59 | Kassadin | -0.33 | 0.00 | 0.33 |  |
| 60 | Draven | -0.34 | 0.36 | 0.70 |  |
| 61 | Vex | -0.34 | 0.27 | 0.61 |  |
| 62 | Evelynn | -0.35 | 0.35 | 0.70 |  |
| 63 | Elise | -0.38 | 0.32 | 0.70 |  |
| 64 | Zoe | -0.38 | 0.32 | 0.70 |  |
| 65 | Lissandra | -0.39 | 0.79 | 1.18 |  |
| 66 | Sona | -0.39 | 0.41 | 0.80 |  |
| 67 | Shaco | -0.41 | 0.35 | 0.76 |  |
| 68 | Varus | -0.43 | 0.45 | 0.88 |  |
| 69 | Senna | -0.44 | 0.32 | 0.76 |  |
| 70 | Zilean | -0.44 | 0.32 | 0.76 |  |
| 71 | Twisted Fate | -0.45 | 0.43 | 0.88 |  |
| 72 | Veigar | -0.46 | 0.24 | 0.70 |  |
| 73 | Jayce | -0.47 | 0.30 | 0.77 |  |
| 74 | Jinx | -0.47 | 0.29 | 0.76 |  |
| 75 | Lux | -0.47 | 0.29 | 0.76 |  |
| 76 | Cassiopeia | -0.48 | 0.46 | 0.94 |  |
| 77 | Ashe | -0.48 | 0.36 | 0.84 |  |
| 78 | Ahri | -0.48 | 0.22 | 0.70 |  |
| 79 | Soraka | -0.49 | 0.27 | 0.76 |  |
| 80 | Ekko | -0.51 | 0.00 | 0.51 |  |
| 81 | Caitlyn | -0.52 | 0.36 | 0.88 |  |
| 82 | Tristana | -0.52 | 0.36 | 0.88 |  |
| 83 | Shen | -0.53 | 0.72 | 1.25 | attack block (Spirit's Refuge), attack block (Spirit's Refuge) |
| 84 | Syndra | -0.54 | 0.22 | 0.76 |  |
| 85 | Viktor | -0.55 | 0.32 | 0.87 |  |
| 86 | Brand | -0.55 | 0.22 | 0.77 |  |
| 87 | Naafiri | -0.57 | 0.00 | 0.57 |  |
| 88 | Kayn | -0.58 | 0.35 | 0.93 |  |
| 89 | Azir | -0.59 | 0.27 | 0.86 |  |
| 90 | Orianna | -0.59 | 0.27 | 0.86 |  |
| 91 | Swain | -0.59 | 0.21 | 0.80 |  |
| 92 | Quinn | -0.61 | 0.38 | 0.99 |  |
| 93 | Xerath | -0.61 | 0.27 | 0.88 |  |
| 94 | Jhin | -0.62 | 0.27 | 0.89 |  |
| 95 | Vel'Koz | -0.62 | 0.27 | 0.89 |  |
| 96 | Ziggs | -0.64 | 0.27 | 0.91 |  |
| 97 | Ryze | -0.64 | 0.24 | 0.88 |  |
| 98 | Mordekaiser | -0.67 | 0.10 | 0.77 |  |
| 99 | Renekton | -0.70 | 0.00 | 0.70 |  |
| 100 | Taric | -0.70 | 0.00 | 0.70 |  |
| 101 | Sion | -0.72 | 0.49 | 1.21 |  |
| 102 | Braum | -0.72 | 0.38 | 1.10 |  |
| 103 | Irelia | -0.72 | 0.05 | 0.77 |  |
| 104 | Aphelios | -0.73 | 0.44 | 1.17 |  |
| 105 | Karma | -0.74 | 0.22 | 0.96 |  |
| 106 | Lillia | -0.75 | 0.11 | 0.86 |  |
| 107 | Darius | -0.75 | 0.00 | 0.75 |  |
| 108 | Trundle | -0.75 | 0.00 | 0.75 |  |
| 109 | Zaahen | -0.76 | 0.29 | 1.05 |  |
| 110 | Ivern | -0.76 | 0.19 | 0.95 |  |
| 111 | Bel'Veth | -0.76 | 0.00 | 0.76 |  |
| 112 | Yorick | -0.76 | 0.00 | 0.76 |  |
| 113 | Fiddlesticks | -0.77 | 0.20 | 0.97 |  |
| 114 | Heimerdinger | -0.79 | 0.26 | 1.05 |  |
| 115 | Renata Glasc | -0.80 | 0.38 | 1.18 |  |
| 116 | Diana | -0.80 | 0.00 | 0.80 |  |
| 117 | Wukong | -0.80 | 0.00 | 0.80 |  |
| 118 | Malphite | -0.81 | 0.27 | 1.08 |  |
| 119 | Anivia | -0.83 | 0.24 | 1.07 |  |
| 120 | Seraphine | -0.86 | 0.29 | 1.15 |  |
| 121 | Cho'Gath | -0.86 | 0.00 | 0.86 |  |
| 122 | Lee Sin | -0.86 | 0.00 | 0.86 |  |
| 123 | Gnar | -0.89 | 0.33 | 1.22 |  |
| 124 | Janna | -0.90 | 0.36 | 1.26 |  |
| 125 | Zyra | -0.91 | 0.24 | 1.15 |  |
| 126 | Nami | -0.93 | 0.22 | 1.15 |  |
| 127 | Neeko | -0.93 | 0.22 | 1.15 |  |
| 128 | Pantheon | -0.93 | 0.17 | 1.10 |  |
| 129 | Aatrox | -0.93 | 0.00 | 0.93 |  |
| 130 | Kled | -0.94 | 0.41 | 1.35 |  |
| 131 | Alistar | -0.94 | 0.39 | 1.33 |  |
| 132 | Hwei | -0.96 | 0.23 | 1.19 |  |
| 133 | Maokai | -0.98 | 0.59 | 1.57 |  |
| 134 | Skarner | -1.00 | 0.07 | 1.07 |  |
| 135 | Aurelion Sol | -1.02 | 0.22 | 1.24 |  |
| 136 | Nunu & Willump | -1.03 | 0.15 | 1.18 |  |
| 137 | Yasuo | -1.04 | 0.28 | 1.32 |  |
| 138 | Thresh | -1.04 | 0.19 | 1.23 |  |
| 139 | Rammus | -1.06 | 0.41 | 1.47 | attack reflect (Defensive Ball Curl) |
| 140 | Xin Zhao | -1.06 | 0.12 | 1.18 |  |
| 141 | Ambessa | -1.06 | 0.00 | 1.06 |  |
| 142 | Shyvana | -1.06 | 0.00 | 1.06 |  |
| 143 | Sylas | -1.06 | 0.00 | 1.06 |  |
| 144 | Blitzcrank | -1.10 | 0.00 | 1.10 |  |
| 145 | Urgot | -1.13 | 0.15 | 1.28 |  |
| 146 | Volibear | -1.14 | 0.00 | 1.14 |  |
| 147 | Qiyana | -1.15 | 0.00 | 1.15 |  |
| 148 | Camille | -1.19 | 0.34 | 1.53 |  |
| 149 | Warwick | -1.24 | 0.29 | 1.53 |  |
| 150 | Poppy | -1.26 | 0.00 | 1.26 |  |
| 151 | Taliyah | -1.27 | 0.27 | 1.54 |  |
| 152 | Rakan | -1.27 | 0.13 | 1.40 |  |
| 153 | Nautilus | -1.35 | 0.00 | 1.35 |  |
| 154 | Riven | -1.35 | 0.00 | 1.35 |  |
| 155 | Sett | -1.35 | 0.00 | 1.35 |  |
| 156 | Amumu | -1.40 | 0.00 | 1.40 |  |
| 157 | Hecarim | -1.40 | 0.00 | 1.40 |  |
| 158 | Pyke | -1.40 | 0.00 | 1.40 |  |
| 159 | Yone | -1.40 | 0.00 | 1.40 |  |
| 160 | Tahm Kench | -1.42 | 0.00 | 1.42 |  |
| 161 | Jarvan IV | -1.43 | 0.00 | 1.43 |  |
| 162 | Gragas | -1.46 | 0.00 | 1.46 |  |
| 163 | Viego | -1.47 | 0.09 | 1.56 |  |
| 164 | Briar | -1.51 | 0.00 | 1.51 |  |
| 165 | Sejuani | -1.52 | 0.00 | 1.52 |  |
| 166 | Leona | -1.56 | 0.00 | 1.56 |  |
| 167 | Ornn | -1.58 | 0.00 | 1.58 |  |
| 168 | Vi | -1.63 | 0.00 | 1.63 |  |
| 169 | Zac | -1.64 | 0.00 | 1.64 |  |
| 170 | K'Sante | -1.65 | 0.00 | 1.65 |  |
| 171 | Galio | -1.75 | 0.00 | 1.75 |  |
| 172 | Rell | -1.83 | 0.00 | 1.83 |  |

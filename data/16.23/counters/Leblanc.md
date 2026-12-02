# Counters to LeBlanc (patch 26.23)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against LeBlanc: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (LeBlanc wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Leblanc --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Yorick | +0.86 | +1.00 | +1.00 | +1.00 | +0.07 | +1.00 | +0.96 |
| 2 | Master Yi | +0.85 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | +1.00 |
| 3 | Sylas | +0.85 | +1.00 | +1.00 | +1.00 | +0.24 | +1.00 | +0.19 |
| 4 | Udyr | +0.84 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.96 |
| 5 | Shyvana | +0.84 | +1.00 | +1.00 | +1.00 | +0.02 | +1.00 | +0.77 |
| 6 | Trundle | +0.84 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.96 |
| 7 | Gangplank | +0.84 | +1.00 | +1.00 | +1.00 | +0.06 | +1.00 | +0.63 |
| 8 | Rengar | +0.84 | +1.00 | +1.00 | +1.00 | +0.06 | +1.00 | +0.59 |
| 9 | Aurelion Sol | +0.84 | +1.00 | +1.00 | +1.00 | +0.35 | – | +0.00 |
| 10 | K'Sante | +0.83 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | +0.65 |
| 11 | Yasuo | +0.83 | +1.00 | +1.00 | +1.00 | +0.06 | +1.00 | +0.50 |
| 12 | Jayce | +0.83 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | +0.64 |
| 13 | Fiora | +0.83 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | +0.92 |
| 14 | Kayle | +0.83 | +1.00 | +1.00 | +1.00 | +0.18 | +1.00 | +0.10 |
| 15 | Rakan | +0.83 | +1.00 | +1.00 | +1.00 | +0.09 | +1.00 | +0.34 |
| 16 | Nasus | +0.83 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | +0.75 |
| 17 | Ashe | +0.83 | +1.00 | +1.00 | +1.00 | +0.14 | +1.00 | +0.18 |
| 18 | Viego | +0.83 | +1.00 | +1.00 | +1.00 | +0.03 | +1.00 | +0.48 |
| 19 | Rumble | +0.83 | +1.00 | +1.00 | +1.00 | +0.03 | +1.00 | +0.40 |
| 20 | Nocturne | +0.82 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | +0.53 |
| 21 | Jax | +0.82 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | +0.53 |
| 22 | Fizz | +0.82 | +1.00 | +1.00 | +1.00 | +0.03 | +1.00 | +0.39 |
| 23 | Sion | +0.82 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | +0.52 |
| 24 | Camille | +0.82 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | +0.51 |
| 25 | Kassadin | +0.82 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | +0.40 |
| 26 | Zeri | +0.82 | +1.00 | +1.00 | +1.00 | +0.03 | – | +0.69 |
| 27 | Malphite | +0.82 | +1.00 | +1.00 | +1.00 | +0.00 | +1.00 | +0.41 |
| 28 | Lee Sin | +0.82 | +1.00 | +1.00 | +1.00 | +0.02 | +1.00 | +0.35 |
| 29 | Warwick | +0.82 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | +0.29 |
| 30 | Kled | +0.82 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | +0.34 |
| 31 | Gwen | +0.82 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | +0.55 |
| 32 | Annie | +0.82 | +1.00 | +1.00 | +1.00 | +0.07 | +1.00 | +0.17 |
| 33 | Nautilus | +0.82 | +1.00 | +1.00 | +1.00 | +0.11 | +1.00 | +0.03 |
| 34 | Miss Fortune | +0.82 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | +0.22 |
| 35 | Dr. Mundo | +0.82 | +1.00 | +1.00 | +1.00 | +0.02 | +1.00 | +0.28 |
| 36 | Rammus | +0.82 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.46 |
| 37 | Volibear | +0.82 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | +0.53 |
| 38 | Sona | +0.82 | +1.00 | +1.00 | +1.00 | +0.02 | +1.00 | +0.27 |
| 39 | Rek'Sai | +0.82 | +1.00 | +1.00 | +1.00 | +0.02 | +1.00 | +0.25 |
| 40 | Sejuani | +0.81 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | +0.28 |
| 41 | Kayn | +0.81 | +1.00 | +1.00 | +1.00 | +0.02 | +1.00 | +0.25 |
| 42 | Poppy | +0.81 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | +0.34 |
| 43 | Riven | +0.81 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.40 |
| 44 | Braum | +0.81 | +1.00 | +1.00 | +1.00 | +0.00 | +1.00 | +0.29 |
| 45 | Yunara | +0.81 | +1.00 | +1.00 | +1.00 | +0.06 | +1.00 | +0.09 |
| 46 | Olaf | +0.81 | +1.00 | +1.00 | +1.00 | −0.00 | +1.00 | +0.28 |
| 47 | Aphelios | +0.81 | +1.00 | +1.00 | +1.00 | +0.12 | +1.00 | −0.09 |
| 48 | Nilah | +0.81 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | +0.25 |
| 49 | Maokai | +0.81 | +1.00 | +1.00 | +1.00 | +0.02 | +1.00 | +0.20 |
| 50 | Graves | +0.81 | +1.00 | +1.00 | +1.00 | +0.10 | +1.00 | −0.07 |
| 51 | Naafiri | +0.81 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.33 |
| 52 | Galio | +0.81 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | +0.10 |
| 53 | Gnar | +0.81 | +1.00 | +1.00 | +1.00 | +0.00 | +1.00 | +0.19 |
| 54 | Irelia | +0.81 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | +0.16 |
| 55 | Ambessa | +0.81 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | +0.19 |
| 56 | Amumu | +0.81 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | +0.32 |
| 57 | Orianna | +0.81 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | +0.30 |
| 58 | Tryndamere | +0.81 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | +0.34 |
| 59 | Zaahen | +0.81 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | +0.15 |
| 60 | Tristana | +0.81 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | +0.00 |
| 61 | Vayne | +0.81 | +1.00 | +1.00 | +1.00 | −0.02 | – | +0.59 |
| 62 | Shaco | +0.81 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.19 |
| 63 | Mordekaiser | +0.81 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | +0.15 |
| 64 | Diana | +0.81 | +1.00 | +1.00 | +1.00 | +0.06 | +1.00 | −0.07 |
| 65 | Sett | +0.81 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.22 |
| 66 | Corki | +0.80 | +1.00 | +1.00 | +1.00 | +0.11 | +1.00 | −0.23 |
| 67 | Rell | +0.80 | +1.00 | +1.00 | +1.00 | +0.06 | +1.00 | −0.07 |
| 68 | Skarner | +0.80 | +1.00 | +1.00 | +1.00 | −0.00 | +1.00 | +0.08 |
| 69 | Jinx | +0.80 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | +0.03 |
| 70 | Mel | +0.80 | +1.00 | +1.00 | +1.00 | +0.15 | – | +0.01 |
| 71 | Yone | +0.80 | +1.00 | +1.00 | +1.00 | +0.03 | +1.00 | −0.06 |
| 72 | Darius | +0.80 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | +0.08 |
| 73 | Gragas | +0.80 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.11 |
| 74 | Caitlyn | +0.80 | +1.00 | +1.00 | +1.00 | +0.09 | +1.00 | −0.31 |
| 75 | Singed | +0.80 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | +0.12 |
| 76 | Ezreal | +0.80 | +1.00 | +1.00 | +1.00 | −0.00 | +1.00 | −0.03 |
| 77 | Bel'Veth | +0.80 | +0.98 | +1.00 | +1.00 | +0.07 | +1.00 | −0.18 |
| 78 | Teemo | +0.80 | +1.00 | +1.00 | +1.00 | −0.03 | – | +0.43 |
| 79 | Vel'Koz | +0.80 | +1.00 | +1.00 | +1.00 | +0.13 | – | −0.03 |
| 80 | Kindred | +0.80 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.04 |
| 81 | Leona | +0.80 | +0.99 | +1.00 | +1.00 | −0.02 | +1.00 | +0.03 |
| 82 | Vi | +0.80 | +1.00 | +1.00 | +1.00 | +0.02 | +1.00 | −0.14 |
| 83 | Alistar | +0.80 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.01 |
| 84 | Renekton | +0.79 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | −0.04 |
| 85 | Lucian | +0.79 | +1.00 | +1.00 | +1.00 | +0.00 | – | +0.26 |
| 86 | Illaoi | +0.79 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | −0.11 |
| 87 | Milio | +0.79 | +1.00 | +1.00 | +1.00 | +0.10 | – | −0.05 |
| 88 | Heimerdinger | +0.79 | +1.00 | +1.00 | +1.00 | +0.05 | – | +0.09 |
| 89 | Zilean | +0.79 | +1.00 | +1.00 | +1.00 | −0.00 | – | +0.24 |
| 90 | Wukong | +0.79 | +1.00 | +1.00 | +1.00 | −0.10 | +1.00 | +0.10 |
| 91 | Fiddlesticks | +0.79 | +1.00 | +1.00 | +1.00 | +0.03 | – | +0.11 |
| 92 | Lillia | +0.79 | +0.97 | +1.00 | +0.87 | +0.05 | +0.97 | +0.38 |
| 93 | Kalista | +0.79 | +1.00 | +1.00 | +1.00 | +0.08 | – | −0.07 |
| 94 | Kog'Maw | +0.79 | +1.00 | +1.00 | +1.00 | +0.00 | – | +0.17 |
| 95 | Aurora | +0.79 | +1.00 | +1.00 | +1.00 | +0.01 | – | +0.15 |
| 96 | Aatrox | +0.79 | +1.00 | +1.00 | +1.00 | −0.08 | +1.00 | −0.02 |
| 97 | Lulu | +0.78 | +1.00 | +1.00 | +1.00 | +0.02 | – | +0.07 |
| 98 | Brand | +0.78 | +1.00 | +1.00 | +1.00 | +0.04 | – | −0.00 |
| 99 | Cho'Gath | +0.78 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | −0.26 |
| 100 | Samira | +0.78 | +1.00 | +1.00 | +1.00 | +0.04 | – | −0.04 |
| 101 | Akshan | +0.78 | +1.00 | +1.00 | +1.00 | +0.02 | – | +0.01 |
| 102 | Viktor | +0.78 | +1.00 | +1.00 | +1.00 | +0.00 | – | +0.06 |
| 103 | Elise | +0.78 | +1.00 | +1.00 | +1.00 | +0.01 | – | +0.01 |
| 104 | Jhin | +0.78 | +1.00 | +1.00 | +1.00 | +0.03 | – | −0.04 |
| 105 | Smolder | +0.78 | +1.00 | +1.00 | +1.00 | +0.03 | – | −0.05 |
| 106 | Kennen | +0.78 | +1.00 | +1.00 | +1.00 | −0.07 | – | +0.23 |
| 107 | Xayah | +0.78 | +1.00 | +1.00 | +1.00 | +0.01 | – | −0.04 |
| 108 | Karma | +0.78 | +1.00 | +1.00 | +1.00 | +0.03 | – | −0.10 |
| 109 | Cassiopeia | +0.78 | +1.00 | +1.00 | +1.00 | +0.03 | – | −0.12 |
| 110 | Kai'Sa | +0.78 | +1.00 | +1.00 | +1.00 | +0.03 | – | −0.10 |
| 111 | Swain | +0.78 | +1.00 | +1.00 | +1.00 | +0.03 | – | −0.11 |
| 112 | Ryze | +0.78 | +1.00 | +1.00 | +1.00 | +0.02 | – | −0.10 |
| 113 | Ivern | +0.77 | +1.00 | +1.00 | +1.00 | −0.02 | – | −0.00 |
| 114 | Neeko | +0.77 | +1.00 | +1.00 | +1.00 | −0.00 | – | −0.06 |
| 115 | Nidalee | +0.77 | +1.00 | +1.00 | +1.00 | −0.01 | – | −0.05 |
| 116 | Twitch | +0.77 | +1.00 | +1.00 | +1.00 | −0.01 | – | −0.06 |
| 117 | Quinn | +0.77 | +1.00 | +1.00 | +1.00 | −0.01 | – | −0.05 |
| 118 | Malzahar | +0.77 | +1.00 | +1.00 | +1.00 | +0.02 | – | −0.18 |
| 119 | Lux | +0.77 | +1.00 | +0.93 | +1.00 | +0.08 | – | −0.05 |
| 120 | Vex | +0.77 | +0.99 | +0.95 | +0.98 | +0.03 | – | +0.17 |
| 121 | Twisted Fate | +0.77 | +1.00 | +1.00 | +1.00 | −0.01 | – | −0.14 |
| 122 | Draven | +0.77 | +1.00 | +1.00 | +1.00 | +0.03 | – | −0.27 |
| 123 | Azir | +0.77 | +1.00 | +1.00 | +1.00 | −0.04 | – | −0.11 |
| 124 | Hwei | +0.77 | +1.00 | +1.00 | +1.00 | −0.01 | – | −0.19 |
| 125 | Varus | +0.76 | +1.00 | +1.00 | +1.00 | +0.01 | – | −0.28 |
| 126 | Seraphine | +0.76 | +1.00 | +1.00 | +1.00 | +0.06 | – | −0.50 |
| 127 | Briar | +0.76 | +1.00 | +1.00 | +1.00 | −0.33 | +1.00 | +0.14 |
| 128 | Zoe | +0.75 | +0.96 | +1.00 | +0.95 | −0.01 | – | −0.02 |
| 129 | Garen | +0.74 | +1.00 | +1.00 | +1.00 | +0.05 | +0.12 | +0.43 |
| 130 | Bard | +0.73 | +1.00 | +0.88 | +1.00 | +0.02 | – | −0.26 |
| 131 | Ahri | +0.73 | +1.00 | +1.00 | +0.77 | +0.00 | – | +0.10 |
| 132 | Anivia | +0.73 | +0.99 | +0.86 | +0.82 | −0.07 | +0.99 | +0.26 |
| 133 | Ornn | +0.73 | +1.00 | +1.00 | +1.00 | +0.08 | +0.10 | +0.12 |
| 134 | Tahm Kench | +0.72 | +1.00 | +1.00 | +1.00 | +0.03 | +0.09 | +0.17 |
| 135 | Urgot | +0.71 | +1.00 | +1.00 | +1.00 | +0.06 | +0.09 | −0.15 |
| 136 | Zac | +0.70 | +1.00 | +1.00 | +1.00 | −0.01 | +0.14 | −0.16 |
| 137 | Ekko | +0.69 | +1.00 | +1.00 | +1.00 | −0.01 | −0.17 | +0.10 |
| 138 | Renata Glasc | +0.68 | +0.69 | +1.00 | +1.00 | +0.05 | – | −0.36 |
| 139 | Pantheon | +0.63 | +1.00 | +1.00 | +0.04 | +0.10 | +1.00 | +0.09 |
| 140 | Ziggs | +0.62 | +0.49 | +1.00 | +0.73 | +0.05 | +1.00 | −0.04 |
| 141 | Zed | +0.62 | +1.00 | +1.00 | +1.00 | −0.01 | −1.00 | +0.40 |
| 142 | Shen | +0.58 | +0.10 | +1.00 | +1.00 | +0.03 | +1.00 | +0.10 |
| 143 | Nami | +0.58 | +0.88 | +0.51 | +0.88 | +0.07 | – | −0.23 |
| 144 | Xin Zhao | +0.57 | +1.00 | +1.00 | −0.13 | −0.04 | +1.00 | +0.09 |
| 145 | Taric | +0.54 | +0.36 | +0.99 | +0.96 | +0.01 | +0.04 | +0.08 |
| 146 | Janna | +0.44 | −0.02 | +0.72 | +0.97 | +0.04 | +0.62 | +0.00 |
| 147 | Akali | +0.41 | +0.19 | +1.00 | +0.15 | −0.01 | +0.75 | +0.27 |
| 148 | Zyra | +0.36 | +1.00 | +1.00 | −0.89 | +0.07 | – | −0.26 |
| 149 | Syndra | +0.35 | +1.00 | +0.53 | −0.33 | +0.02 | – | −0.04 |
| 150 | Hecarim | +0.31 | +1.00 | +1.00 | −1.00 | −0.02 | +0.00 | +0.23 |
| 151 | Blitzcrank | +0.21 | +1.00 | +0.95 | −0.90 | +0.04 | −1.00 | −0.14 |
| 152 | Soraka | +0.20 | −0.33 | +0.24 | +1.00 | +0.03 | +0.33 | −0.19 |
| 153 | Sivir | +0.06 | +0.52 | +0.33 | −0.84 | −0.01 | – | +0.35 |
| 154 | Xerath | +0.05 | +0.73 | −0.01 | −0.70 | −0.02 | – | +0.17 |
| 155 | Morgana | +0.03 | −0.02 | −0.25 | +0.49 | +0.01 | – | −0.02 |
| 156 | Evelynn | +0.02 | +0.10 | +1.00 | −1.00 | +0.01 | −0.67 | +0.19 |
| 157 | Vladimir | −0.00 | −1.00 | +1.00 | +0.03 | −0.05 | – | −0.02 |
| 158 | Jarvan IV | −0.02 | −0.90 | +1.00 | −0.90 | +0.05 | +1.00 | +0.45 |
| 159 | Karthus | −0.04 | −0.08 | −0.01 | −0.03 | −0.01 | – | −0.01 |
| 160 | Talon | −0.10 | −1.00 | +1.00 | −1.00 | −0.06 | +1.00 | +0.22 |
| 161 | Nunu & Willump | −0.11 | +0.03 | −0.95 | +0.01 | +0.01 | +1.00 | +0.28 |
| 162 | Senna | −0.20 | −0.67 | +0.73 | −0.98 | +0.01 | – | −0.07 |
| 163 | Katarina | −0.41 | −0.59 | −1.00 | −0.59 | −0.03 | +1.00 | +0.22 |
| 164 | Thresh | −0.47 | −0.94 | −0.80 | +0.14 | −0.07 | – | −0.04 |
| 165 | Kha'Zix | −0.49 | −0.78 | −0.95 | −0.83 | −0.13 | +1.00 | +0.53 |
| 166 | Taliyah | −0.61 | −0.74 | −0.64 | −1.00 | −0.00 | – | −0.06 |
| 167 | Locke | −0.62 | −0.97 | −0.73 | −0.66 | −0.05 | −0.60 | +0.12 |
| 168 | Veigar | −0.65 | −1.00 | −0.58 | −0.94 | −0.01 | – | −0.01 |
| 169 | Lissandra | −0.72 | −1.00 | −0.86 | −0.78 | −0.04 | −0.95 | +0.08 |
| 170 | Yuumi | −0.80 | −1.00 | −1.00 | −1.00 | −0.04 | −0.98 | +0.12 |
| 171 | Pyke | −0.82 | −1.00 | −1.00 | −1.00 | −0.13 | −1.00 | +0.02 |
| 172 | Qiyana | −0.82 | −1.00 | −1.00 | −1.00 | −0.06 | −1.00 | −0.23 |

## Interaction ledger estimates

Every champion ranked by what its kit does against LeBlanc's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in LeBlanc's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Leblanc` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Yuumi (net +0.63)

- **0.45** untargetable: You and Me! makes Yuumi untargetable, dodging LeBlanc's Ethereal Chains. Untargetable for ?; Ethereal Chains takes 0.79 s to land, enough to react. Does not destroy inbound projectiles, special cased to be targetable to turrets. (Yuumi W You and Me! → LeBlanc E Ethereal Chains)
- **0.45** untargetable: You and Me! makes Yuumi untargetable, dodging LeBlanc's Sigil of Malice. Untargetable for ?; Sigil of Malice takes 0.6 s to land, enough to react. Does not destroy inbound projectiles, special cased to be targetable to turrets. (Yuumi W You and Me! → LeBlanc Q Sigil of Malice)
- Watch out: LeBlanc's basic attacks reach 100 units farther than Yuumi's (525 vs 425 attack range).

#### 2. Fizz (net +0.62)

- **0.45** untargetable: Playful makes Fizz untargetable, dodging LeBlanc's Ethereal Chains. Untargetable for 0.75 s; Ethereal Chains takes 0.79 s to land, enough to react. (Fizz E Playful → LeBlanc E Ethereal Chains)
- **0.38** untargetable: Playful makes Fizz untargetable, dodging LeBlanc's Sigil of Malice. Untargetable for 0.75 s; Sigil of Malice takes 0.6 s to land, enough to react. (Fizz E Playful → LeBlanc Q Sigil of Malice)
- **0.08** reveal: Chum the Waters reveals LeBlanc through Mirror Image's stealth. (Fizz R Chum the Waters → LeBlanc I Mirror Image)
- Watch out: LeBlanc's basic attacks reach 350 units farther than Fizz's (525 vs 175 attack range).

#### 3. Hwei (net +0.55)

- **0.30** dash stop: Grim Visage's knockdown can stop LeBlanc's Distortion mid-dash. Must land during the dash. Fails if the dashing unit is crowd control immune, displacement immune, untargetable or spell shielded. The wiki marks this dash's knockdown interaction as special. (Hwei Q Grim Visage → LeBlanc W Distortion)
- **0.18** dash stop: Grim Visage's knockdown can stop LeBlanc's Mimic mid-dash. Must land during the dash. Fails if the dashing unit is crowd control immune, displacement immune, untargetable or spell shielded. The wiki marks this dash's knockdown interaction as special. (Hwei Q Grim Visage → LeBlanc R Mimic)
- **0.08** reveal: Gaze of the Abyss reveals LeBlanc through Mirror Image's stealth. (Hwei W Gaze of the Abyss → LeBlanc I Mirror Image)

#### 4. Braum (net +0.50)

- **0.45** projectile block: Unbreakable blocks LeBlanc's Ethereal Chains, a projectile. Unbreakable for 4 s, long enough to use ahead of Ethereal Chains. (Braum E Unbreakable → LeBlanc E Ethereal Chains)
- **0.38** projectile block: Unbreakable blocks LeBlanc's Sigil of Malice, a projectile. Unbreakable for 4 s, long enough to use ahead of Sigil of Malice. (Braum E Unbreakable → LeBlanc Q Sigil of Malice)
- **0.31** projectile block: Unbreakable blocks LeBlanc's basic attacks, which are projectiles. Unbreakable lasts 4 s on a 8 s cooldown. (Braum E Unbreakable → LeBlanc basic attacks)
- Watch out: LeBlanc's basic attacks reach 400 units farther than Braum's (525 vs 125 attack range).

#### 5. Yasuo (net +0.50)

- **0.35** projectile block: Wind Wall blocks LeBlanc's Ethereal Chains, a projectile. Wind Wall for 4 s, long enough to use ahead of Ethereal Chains. (Yasuo W Wind Wall → LeBlanc E Ethereal Chains)
- **0.28** projectile block: Wind Wall blocks LeBlanc's Sigil of Malice, a projectile. Wind Wall for 4 s, long enough to use ahead of Sigil of Malice. (Yasuo W Wind Wall → LeBlanc Q Sigil of Malice)
- **0.24** projectile block: Wind Wall blocks LeBlanc's basic attacks, which are projectiles. Wind Wall lasts 4 s on a 17 s cooldown. (Yasuo W Wind Wall → LeBlanc basic attacks)
- Watch out: LeBlanc's basic attacks reach 350 units farther than Yasuo's (525 vs 175 attack range).

#### 6. Samira (net +0.49)

- **0.32** projectile block: Blade Whirl blocks LeBlanc's Ethereal Chains, a projectile. Blade Whirl for 0.75 s; Ethereal Chains takes 0.79 s to land, enough to react. (Samira W Blade Whirl → LeBlanc E Ethereal Chains)
- **0.25** projectile block: Blade Whirl blocks LeBlanc's Sigil of Malice, a projectile. Blade Whirl for 0.75 s; Sigil of Malice takes 0.6 s to land, enough to react. (Samira W Blade Whirl → LeBlanc Q Sigil of Malice)
- **0.19** projectile block: Blade Whirl blocks LeBlanc's basic attacks, which are projectiles. Blade Whirl lasts 0.75 s on a 22 s cooldown. (Samira W Blade Whirl → LeBlanc basic attacks)

#### 7. Mel (net +0.47)

- **0.30** projectile block: Rebuttal blocks LeBlanc's Ethereal Chains, a projectile. Rebuttal for ?; Ethereal Chains takes 0.79 s to land, enough to react. (Mel W Rebuttal → LeBlanc E Ethereal Chains)
- **0.25** projectile block: Rebuttal blocks LeBlanc's Sigil of Malice, a projectile. Rebuttal for ?; Sigil of Malice takes 0.6 s to land, enough to react. (Mel W Rebuttal → LeBlanc Q Sigil of Malice)
- **0.18** projectile block: Rebuttal blocks LeBlanc's basic attacks, which are projectiles. Rebuttal lasts ? on a 24 s cooldown. (Mel W Rebuttal → LeBlanc basic attacks)

#### 8. Malzahar (net +0.44)

- **0.23** cc immunity: Void Shift makes Malzahar immune to LeBlanc's Ethereal Chains (root). Void Shift is up on its own and ends on the first damage or crowd control it takes. (Malzahar I Void Shift → LeBlanc E Ethereal Chains)
- **0.14** dash stop: Nether Grasp's knockdown can stop LeBlanc's Distortion mid-dash. Must land during the dash. Fails if the dashing unit is crowd control immune, displacement immune, untargetable or spell shielded. The wiki marks this dash's knockdown interaction as special. (Malzahar R Nether Grasp → LeBlanc W Distortion)
- **0.10** dash stop: Nether Grasp's knockdown can stop LeBlanc's Mimic mid-dash. Must land during the dash. Fails if the dashing unit is crowd control immune, displacement immune, untargetable or spell shielded. The wiki marks this dash's knockdown interaction as special. (Malzahar R Nether Grasp → LeBlanc R Mimic)

#### 9. Vladimir (net +0.43)

- **0.37** untargetable: Sanguine Pool makes Vladimir untargetable, dodging LeBlanc's Ethereal Chains. Untargetable for 2 s, long enough to use ahead of Ethereal Chains. (Vladimir W Sanguine Pool → LeBlanc E Ethereal Chains)
- **0.28** untargetable: Sanguine Pool makes Vladimir untargetable, dodging LeBlanc's Sigil of Malice. Untargetable for 2 s, long enough to use ahead of Sigil of Malice. (Vladimir W Sanguine Pool → LeBlanc Q Sigil of Malice)
- Watch out: LeBlanc's basic attacks reach 75 units farther than Vladimir's (525 vs 450 attack range).

#### 10. Fiora (net +0.41)

- **0.47** parry: Riposte parries LeBlanc's Ethereal Chains and stuns back. Parry for 0.75 s; Ethereal Chains takes 0.79 s to land, enough to react. Negating Ethereal Chains's immobilizing effect turns Riposte's slow into a stun (2 s). (Fiora W Riposte → LeBlanc E Ethereal Chains)
- **0.28** parry: Riposte parries LeBlanc's Sigil of Malice. Parry for 0.75 s; Sigil of Malice takes 0.6 s to land, enough to react. (Fiora W Riposte → LeBlanc Q Sigil of Malice)
- **0.05** attack speed slow: Riposte cuts LeBlanc's attack speed by 25% for 2 s. 2 s on a 16 s cooldown. (Fiora W Riposte → LeBlanc basic attacks)
- Watch out: LeBlanc's basic attacks reach 375 units farther than Fiora's (525 vs 150 attack range).

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Yuumi | +0.63 | 0.68 | 0.05 |  |
| 2 | Fizz | +0.62 | 0.72 | 0.10 |  |
| 3 | Hwei | +0.55 | 0.55 | 0.00 |  |
| 4 | Braum | +0.50 | 0.72 | 0.22 | projectile block (Unbreakable) |
| 5 | Yasuo | +0.50 | 0.63 | 0.13 |  |
| 6 | Samira | +0.49 | 0.49 | 0.00 |  |
| 7 | Mel | +0.47 | 0.47 | 0.00 |  |
| 8 | Malzahar | +0.44 | 0.44 | 0.00 |  |
| 9 | Vladimir | +0.43 | 0.51 | 0.08 |  |
| 10 | Fiora | +0.41 | 0.62 | 0.21 |  |
| 11 | Maokai | +0.40 | 0.62 | 0.22 |  |
| 12 | Vex | +0.40 | 0.40 | 0.00 |  |
| 13 | Jinx | +0.39 | 0.39 | 0.00 |  |
| 14 | Morgana | +0.37 | 0.45 | 0.08 |  |
| 15 | Lissandra | +0.37 | 0.37 | 0.00 |  |
| 16 | Ahri | +0.36 | 0.36 | 0.00 |  |
| 17 | Sivir | +0.36 | 0.36 | 0.00 |  |
| 18 | Kayle | +0.35 | 0.35 | 0.00 |  |
| 19 | Viktor | +0.35 | 0.35 | 0.00 |  |
| 20 | Veigar | +0.34 | 0.34 | 0.00 |  |
| 21 | Kled | +0.33 | 0.41 | 0.08 |  |
| 22 | Bard | +0.32 | 0.32 | 0.00 |  |
| 23 | Xayah | +0.31 | 0.31 | 0.00 |  |
| 24 | Master Yi | +0.30 | 0.49 | 0.19 |  |
| 25 | Cassiopeia | +0.29 | 0.29 | 0.00 |  |
| 26 | Lulu | +0.29 | 0.29 | 0.00 |  |
| 27 | Gwen | +0.28 | 0.49 | 0.21 |  |
| 28 | Caitlyn | +0.27 | 0.27 | 0.00 |  |
| 29 | Udyr | +0.23 | 0.45 | 0.22 |  |
| 30 | Pantheon | +0.23 | 0.36 | 0.13 |  |
| 31 | Zac | +0.22 | 0.41 | 0.19 |  |
| 32 | Milio | +0.22 | 0.22 | 0.00 |  |
| 33 | Nocturne | +0.21 | 0.43 | 0.22 |  |
| 34 | Poppy | +0.21 | 0.43 | 0.22 |  |
| 35 | Kayn | +0.21 | 0.34 | 0.13 |  |
| 36 | Rek'Sai | +0.21 | 0.34 | 0.13 |  |
| 37 | Teemo | +0.21 | 0.29 | 0.08 |  |
| 38 | Camille | +0.20 | 0.31 | 0.11 |  |
| 39 | Warwick | +0.18 | 0.33 | 0.15 |  |
| 40 | Aurora | +0.16 | 0.31 | 0.15 |  |
| 41 | Zed | +0.16 | 0.31 | 0.15 |  |
| 42 | Fiddlesticks | +0.16 | 0.16 | 0.00 |  |
| 43 | Kalista | +0.16 | 0.16 | 0.00 |  |
| 44 | Karma | +0.16 | 0.16 | 0.00 |  |
| 45 | Tristana | +0.16 | 0.16 | 0.00 |  |
| 46 | Evelynn | +0.09 | 0.32 | 0.23 |  |
| 47 | Zaahen | +0.09 | 0.22 | 0.13 |  |
| 48 | Yone | +0.09 | 0.19 | 0.10 |  |
| 49 | Elise | +0.08 | 0.08 | 0.00 |  |
| 50 | Nidalee | +0.08 | 0.08 | 0.00 |  |
| 51 | Renata Glasc | +0.08 | 0.08 | 0.00 |  |
| 52 | Twisted Fate | +0.08 | 0.08 | 0.00 |  |
| 53 | Zyra | +0.08 | 0.08 | 0.00 |  |
| 54 | Shen | +0.07 | 0.22 | 0.15 |  |
| 55 | Ashe | +0.07 | 0.07 | 0.00 |  |
| 56 | Xin Zhao | +0.06 | 0.25 | 0.19 |  |
| 57 | Thresh | +0.05 | 0.08 | 0.03 |  |
| 58 | Annie | +0.05 | 0.05 | 0.00 |  |
| 59 | Nilah | +0.04 | 0.20 | 0.16 |  |
| 60 | Anivia | +0.04 | 0.04 | 0.00 |  |
| 61 | Jax | +0.01 | 0.23 | 0.22 |  |
| 62 | Lee Sin | +0.01 | 0.16 | 0.15 |  |
| 63 | Rammus | 0.00 | 0.22 | 0.22 |  |
| 64 | Aphelios | 0.00 | 0.00 | 0.00 |  |
| 65 | Aurelion Sol | 0.00 | 0.00 | 0.00 |  |
| 66 | Azir | 0.00 | 0.00 | 0.00 |  |
| 67 | Brand | 0.00 | 0.00 | 0.00 |  |
| 68 | Corki | 0.00 | 0.00 | 0.00 |  |
| 69 | Draven | 0.00 | 0.00 | 0.00 |  |
| 70 | Ezreal | 0.00 | 0.00 | 0.00 |  |
| 71 | Gnar | 0.00 | 0.00 | 0.00 |  |
| 72 | Heimerdinger | 0.00 | 0.00 | 0.00 |  |
| 73 | Ivern | 0.00 | 0.00 | 0.00 |  |
| 74 | Janna | 0.00 | 0.00 | 0.00 |  |
| 75 | Jayce | 0.00 | 0.00 | 0.00 |  |
| 76 | Jhin | 0.00 | 0.00 | 0.00 |  |
| 77 | Kennen | 0.00 | 0.00 | 0.00 |  |
| 78 | Kindred | 0.00 | 0.00 | 0.00 |  |
| 79 | Kog'Maw | 0.00 | 0.00 | 0.00 |  |
| 80 | Lucian | 0.00 | 0.00 | 0.00 |  |
| 81 | Lux | 0.00 | 0.00 | 0.00 |  |
| 82 | Miss Fortune | 0.00 | 0.00 | 0.00 |  |
| 83 | Nami | 0.00 | 0.00 | 0.00 |  |
| 84 | Orianna | 0.00 | 0.00 | 0.00 |  |
| 85 | Quinn | 0.00 | 0.00 | 0.00 |  |
| 86 | Ryze | 0.00 | 0.00 | 0.00 |  |
| 87 | Seraphine | 0.00 | 0.00 | 0.00 |  |
| 88 | Smolder | 0.00 | 0.00 | 0.00 |  |
| 89 | Sona | 0.00 | 0.00 | 0.00 |  |
| 90 | Soraka | 0.00 | 0.00 | 0.00 |  |
| 91 | Swain | 0.00 | 0.00 | 0.00 |  |
| 92 | Syndra | 0.00 | 0.00 | 0.00 |  |
| 93 | Taliyah | 0.00 | 0.00 | 0.00 |  |
| 94 | Varus | 0.00 | 0.00 | 0.00 |  |
| 95 | Vel'Koz | 0.00 | 0.00 | 0.00 |  |
| 96 | Xerath | 0.00 | 0.00 | 0.00 |  |
| 97 | Yunara | 0.00 | 0.00 | 0.00 |  |
| 98 | Zeri | 0.00 | 0.00 | 0.00 |  |
| 99 | Ziggs | 0.00 | 0.00 | 0.00 |  |
| 100 | Zilean | 0.00 | 0.00 | 0.00 |  |
| 101 | Zoe | 0.00 | 0.00 | 0.00 |  |
| 102 | Sylas | -0.02 | 0.08 | 0.10 |  |
| 103 | Urgot | -0.02 | 0.08 | 0.10 |  |
| 104 | Shaco | -0.03 | 0.32 | 0.35 |  |
| 105 | Amumu | -0.03 | 0.19 | 0.22 |  |
| 106 | Briar | -0.03 | 0.08 | 0.11 |  |
| 107 | Kai'Sa | -0.03 | 0.08 | 0.11 |  |
| 108 | Naafiri | -0.03 | 0.08 | 0.11 |  |
| 109 | Graves | -0.04 | 0.00 | 0.04 |  |
| 110 | Alistar | -0.05 | 0.17 | 0.22 |  |
| 111 | Senna | -0.05 | 0.06 | 0.11 |  |
| 112 | Rengar | -0.06 | 0.52 | 0.58 |  |
| 113 | Akshan | -0.06 | 0.08 | 0.14 |  |
| 114 | Ambessa | -0.07 | 0.08 | 0.15 |  |
| 115 | Vi | -0.07 | 0.08 | 0.15 |  |
| 116 | Malphite | -0.08 | 0.14 | 0.22 |  |
| 117 | Karthus | -0.08 | 0.00 | 0.08 |  |
| 118 | Rakan | -0.08 | 0.00 | 0.08 |  |
| 119 | Jarvan IV | -0.10 | 0.00 | 0.10 |  |
| 120 | K'Sante | -0.10 | 0.00 | 0.10 |  |
| 121 | Aatrox | -0.11 | 0.08 | 0.19 |  |
| 122 | Lillia | -0.11 | 0.00 | 0.11 |  |
| 123 | Neeko | -0.11 | 0.00 | 0.11 |  |
| 124 | Twitch | -0.11 | 0.00 | 0.11 |  |
| 125 | Gangplank | -0.13 | 0.31 | 0.44 |  |
| 126 | Hecarim | -0.13 | 0.00 | 0.13 |  |
| 127 | Ornn | -0.13 | 0.00 | 0.13 |  |
| 128 | Rell | -0.13 | 0.00 | 0.13 |  |
| 129 | Singed | -0.14 | 0.30 | 0.44 |  |
| 130 | Illaoi | -0.14 | 0.08 | 0.22 |  |
| 131 | Sett | -0.14 | 0.08 | 0.22 |  |
| 132 | Bel'Veth | -0.14 | 0.00 | 0.14 |  |
| 133 | Galio | -0.14 | 0.00 | 0.14 |  |
| 134 | Vayne | -0.14 | 0.00 | 0.14 |  |
| 135 | Volibear | -0.14 | 0.00 | 0.14 |  |
| 136 | Sion | -0.15 | 0.23 | 0.38 |  |
| 137 | Ekko | -0.15 | 0.00 | 0.15 |  |
| 138 | Riven | -0.15 | 0.00 | 0.15 |  |
| 139 | Garen | -0.18 | 0.20 | 0.38 |  |
| 140 | Akali | -0.18 | 0.08 | 0.26 |  |
| 141 | Irelia | -0.18 | 0.00 | 0.18 |  |
| 142 | Nautilus | -0.19 | 0.00 | 0.19 |  |
| 143 | Tahm Kench | -0.19 | 0.00 | 0.19 |  |
| 144 | Tryndamere | -0.19 | 0.00 | 0.19 |  |
| 145 | Viego | -0.20 | 0.00 | 0.20 |  |
| 146 | Diana | -0.21 | 0.00 | 0.21 |  |
| 147 | Kassadin | -0.21 | 0.00 | 0.21 |  |
| 148 | Sejuani | -0.21 | 0.00 | 0.21 |  |
| 149 | Shyvana | -0.21 | 0.00 | 0.21 |  |
| 150 | Nasus | -0.22 | 0.22 | 0.44 |  |
| 151 | Olaf | -0.22 | 0.22 | 0.44 |  |
| 152 | Gragas | -0.22 | 0.00 | 0.22 |  |
| 153 | Katarina | -0.22 | 0.00 | 0.22 |  |
| 154 | Leona | -0.22 | 0.00 | 0.22 |  |
| 155 | Locke | -0.22 | 0.00 | 0.22 |  |
| 156 | Renekton | -0.22 | 0.00 | 0.22 |  |
| 157 | Skarner | -0.25 | 0.16 | 0.41 |  |
| 158 | Pyke | -0.25 | 0.00 | 0.25 |  |
| 159 | Mordekaiser | -0.27 | 0.11 | 0.38 |  |
| 160 | Talon | -0.29 | 0.00 | 0.29 |  |
| 161 | Qiyana | -0.32 | 0.00 | 0.32 |  |
| 162 | Wukong | -0.33 | 0.00 | 0.33 |  |
| 163 | Darius | -0.38 | 0.00 | 0.38 |  |
| 164 | Trundle | -0.38 | 0.00 | 0.38 |  |
| 165 | Yorick | -0.38 | 0.00 | 0.38 |  |
| 166 | Taric | -0.41 | 0.00 | 0.41 |  |
| 167 | Kha'Zix | -0.43 | 0.00 | 0.43 |  |
| 168 | Blitzcrank | -0.44 | 0.00 | 0.44 |  |
| 169 | Cho'Gath | -0.44 | 0.00 | 0.44 |  |
| 170 | Dr. Mundo | -0.44 | 0.00 | 0.44 |  |
| 171 | Nunu & Willump | -0.44 | 0.00 | 0.44 |  |
| 172 | Rumble | -0.44 | 0.00 | 0.44 |  |

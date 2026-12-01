# Counters to Yorick (patch 26.21)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Yorick: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Yorick wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Yorick --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Trundle | +0.73 | +1.00 | +1.00 | +1.00 | −0.09 | – | −0.65 |
| 2 | Darius | +0.66 | +1.00 | +0.82 | +1.00 | −0.17 | – | −0.69 |
| 3 | Shyvana | +0.31 | +1.00 | +1.00 | −1.00 | +0.06 | – | −0.53 |
| 4 | K'Sante | +0.31 | +1.00 | +1.00 | −1.00 | +0.10 | – | −0.77 |
| 5 | Taric | +0.23 | +1.00 | −0.82 | +1.00 | −0.08 | – | −0.52 |
| 6 | Sivir | +0.04 | +0.76 | −0.91 | +1.00 | +0.05 | −0.84 | −0.96 |
| 7 | Aatrox | −0.26 | +0.01 | +0.01 | −0.94 | +0.01 | – | −0.96 |
| 8 | Zaahen | −0.32 | −1.00 | +0.74 | −1.00 | +0.10 | – | −0.78 |
| 9 | Zeri | −0.33 | −1.00 | +1.00 | −1.00 | −0.05 | −1.00 | −0.46 |
| 10 | Vayne | −0.36 | −1.00 | +0.82 | −1.00 | +0.16 | −1.00 | −0.76 |
| 11 | Kog'Maw | −0.43 | −0.45 | +0.00 | −1.00 | +0.17 | −1.00 | −0.85 |
| 12 | Poppy | −0.44 | −0.04 | −0.91 | −0.96 | +0.16 | – | +0.12 |
| 13 | Ezreal | −0.52 | −0.94 | +0.02 | −1.00 | +0.07 | −1.00 | −0.12 |
| 14 | Corki | −0.58 | −1.00 | −1.00 | −1.00 | +0.18 | +1.00 | −0.12 |
| 15 | Ambessa | −0.75 | −1.00 | −1.00 | −1.00 | +0.17 | – | +0.09 |
| 16 | Tryndamere | −0.76 | −1.00 | −1.00 | −1.00 | +0.03 | – | +0.27 |
| 17 | Rengar | −0.76 | −1.00 | −1.00 | −1.00 | +0.24 | – | −0.45 |
| 18 | Kassadin | −0.77 | −1.00 | −1.00 | −1.00 | −0.05 | – | +0.35 |
| 19 | Jarvan IV | −0.77 | −1.00 | −1.00 | −1.00 | −0.09 | – | +0.41 |
| 20 | Zed | −0.77 | −1.00 | −1.00 | −1.00 | −0.07 | – | +0.34 |
| 21 | Rek'Sai | −0.77 | −1.00 | −1.00 | −1.00 | −0.01 | – | +0.12 |
| 22 | Zac | −0.78 | −1.00 | −0.61 | −1.00 | −0.33 | – | −0.90 |
| 23 | Sion | −0.78 | −1.00 | −1.00 | −1.00 | +0.03 | – | −0.06 |
| 24 | Aurelion Sol | −0.78 | −1.00 | −1.00 | −1.00 | +0.18 | −1.00 | −0.09 |
| 25 | Gnar | −0.78 | −1.00 | −1.00 | −1.00 | +0.13 | −1.00 | +0.01 |
| 26 | Lucian | −0.78 | −1.00 | −1.00 | −1.00 | +0.13 | −1.00 | −0.05 |
| 27 | Dr. Mundo | −0.78 | −1.00 | −1.00 | −1.00 | +0.01 | – | −0.15 |
| 28 | Leona | −0.78 | −1.00 | −1.00 | −1.00 | −0.00 | – | −0.12 |
| 29 | Amumu | −0.79 | −1.00 | −1.00 | −1.00 | +0.07 | – | −0.35 |
| 30 | Malphite | −0.79 | −1.00 | −1.00 | −1.00 | +0.04 | – | −0.29 |
| 31 | Rammus | −0.79 | −1.00 | −1.00 | −1.00 | −0.05 | – | −0.02 |
| 32 | Ziggs | −0.79 | −1.00 | −1.00 | −1.00 | +0.10 | −1.00 | −0.08 |
| 33 | Kha'Zix | −0.79 | −1.00 | −1.00 | −1.00 | −0.15 | – | +0.27 |
| 34 | Tahm Kench | −0.79 | −1.00 | −1.00 | −1.00 | +0.10 | – | −0.52 |
| 35 | Anivia | −0.79 | −0.92 | −1.00 | −1.00 | +0.02 | −1.00 | −0.23 |
| 36 | Ahri | −0.79 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | +0.08 |
| 37 | Udyr | −0.79 | −1.00 | −1.00 | −1.00 | −0.07 | – | −0.02 |
| 38 | Rakan | −0.79 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | +0.21 |
| 39 | Azir | −0.79 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | −0.05 |
| 40 | Ornn | −0.79 | −1.00 | −1.00 | −1.00 | +0.06 | – | −0.42 |
| 41 | Pantheon | −0.79 | −1.00 | −1.00 | −1.00 | −0.05 | – | −0.13 |
| 42 | Jax | −0.79 | −1.00 | −1.00 | −1.00 | −0.05 | – | −0.13 |
| 43 | Viego | −0.80 | −1.00 | −1.00 | −1.00 | +0.15 | – | −0.81 |
| 44 | Vex | −0.80 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.07 |
| 45 | Yasuo | −0.80 | −1.00 | −1.00 | −1.00 | −0.14 | – | +0.03 |
| 46 | Shen | −0.80 | −1.00 | −1.00 | −1.00 | +0.03 | – | −0.48 |
| 47 | Lillia | −0.80 | −1.00 | −1.00 | −1.00 | +0.12 | −1.00 | −0.36 |
| 48 | Wukong | −0.80 | −1.00 | −1.00 | −1.00 | −0.15 | – | +0.05 |
| 49 | Aurora | −0.80 | −1.00 | −1.00 | −1.00 | +0.11 | −1.00 | −0.35 |
| 50 | Twisted Fate | −0.80 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | −0.28 |
| 51 | Singed | −0.80 | −1.00 | −1.00 | −1.00 | −0.04 | – | −0.33 |
| 52 | Elise | −0.80 | −1.00 | −1.00 | −1.00 | +0.08 | −1.00 | −0.29 |
| 53 | Gragas | −0.80 | −1.00 | −1.00 | −1.00 | +0.07 | – | −0.67 |
| 54 | Renekton | −0.80 | −1.00 | −1.00 | −1.00 | +0.04 | – | −0.60 |
| 55 | Annie | −0.81 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.29 |
| 56 | Diana | −0.81 | −1.00 | −1.00 | −1.00 | +0.07 | – | −0.73 |
| 57 | Hwei | −0.81 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | −0.34 |
| 58 | Kalista | −0.81 | −1.00 | −1.00 | −1.00 | +0.15 | −1.00 | −0.59 |
| 59 | Mordekaiser | −0.81 | −1.00 | −1.00 | −1.00 | +0.07 | – | −0.75 |
| 60 | Cho'Gath | −0.81 | −1.00 | −1.00 | −1.00 | +0.03 | – | −0.64 |
| 61 | Nunu & Willump | −0.81 | −1.00 | −1.00 | −1.00 | +0.06 | – | −0.75 |
| 62 | Master Yi | −0.81 | −1.00 | −1.00 | −1.00 | −0.09 | −1.00 | +0.07 |
| 63 | Jayce | −0.81 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.58 |
| 64 | Hecarim | −0.81 | −1.00 | −1.00 | −1.00 | +0.09 | – | −0.88 |
| 65 | Rumble | −0.81 | −1.00 | −1.00 | −1.00 | +0.09 | – | −0.85 |
| 66 | Lulu | −0.81 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −0.27 |
| 67 | Heimerdinger | −0.81 | −1.00 | −1.00 | −1.00 | +0.14 | −1.00 | −0.69 |
| 68 | Lee Sin | −0.81 | −1.00 | −1.00 | −1.00 | +0.06 | – | −0.84 |
| 69 | Zilean | −0.81 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.46 |
| 70 | Milio | −0.81 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | −0.51 |
| 71 | Skarner | −0.81 | −1.00 | −1.00 | −1.00 | −0.11 | – | −0.35 |
| 72 | Fiddlesticks | −0.81 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | −0.46 |
| 73 | Syndra | −0.82 | −1.00 | −1.00 | −1.00 | +0.08 | −1.00 | −0.53 |
| 74 | Yunara | −0.82 | −1.00 | −1.00 | −1.00 | +0.18 | −1.00 | −0.84 |
| 75 | Karthus | −0.82 | −1.00 | −1.00 | −1.00 | +0.12 | −1.00 | −0.66 |
| 76 | Aphelios | −0.82 | −1.00 | −1.00 | −1.00 | +0.20 | −1.00 | −0.95 |
| 77 | Nasus | −0.82 | −1.00 | −1.00 | −1.00 | +0.00 | – | −0.71 |
| 78 | Warwick | −0.82 | −1.00 | −1.00 | −1.00 | +0.02 | – | −0.76 |
| 79 | Illaoi | −0.82 | −1.00 | −1.00 | −1.00 | +0.07 | – | −0.92 |
| 80 | Gangplank | −0.82 | −1.00 | −1.00 | −1.00 | +0.07 | – | −0.93 |
| 81 | Qiyana | −0.82 | −1.00 | −1.00 | −1.00 | −0.14 | – | −0.30 |
| 82 | Akali | −0.82 | −1.00 | −1.00 | −1.00 | +0.02 | – | −0.78 |
| 83 | Yone | −0.82 | −1.00 | −1.00 | −1.00 | +0.06 | – | −0.91 |
| 84 | Camille | −0.82 | −1.00 | −1.00 | −1.00 | −0.10 | – | −0.43 |
| 85 | Galio | −0.82 | −1.00 | −1.00 | −1.00 | +0.03 | – | −0.83 |
| 86 | Graves | −0.82 | −1.00 | −1.00 | −1.00 | +0.17 | −1.00 | −0.88 |
| 87 | Fizz | −0.82 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.72 |
| 88 | Taliyah | −0.82 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.57 |
| 89 | Karma | −0.82 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | −0.63 |
| 90 | Braum | −0.82 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.74 |
| 91 | Nocturne | −0.82 | −1.00 | −1.00 | −1.00 | −0.06 | – | −0.62 |
| 92 | Vel'Koz | −0.82 | −1.00 | −1.00 | −1.00 | +0.12 | −1.00 | −0.80 |
| 93 | Ashe | −0.82 | −1.00 | −1.00 | −1.00 | +0.13 | −1.00 | −0.86 |
| 94 | Naafiri | −0.82 | −1.00 | −1.00 | −1.00 | −0.00 | – | −0.82 |
| 95 | Twitch | −0.82 | −1.00 | −1.00 | −1.00 | +0.10 | −1.00 | −0.76 |
| 96 | Sejuani | −0.82 | −1.00 | −1.00 | −1.00 | −0.07 | – | −0.62 |
| 97 | Varus | −0.82 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.67 |
| 98 | Kled | −0.82 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.84 |
| 99 | Bel'Veth | −0.83 | −1.00 | −1.00 | −1.00 | +0.04 | – | −0.96 |
| 100 | Evelynn | −0.83 | −1.00 | −1.00 | −1.00 | +0.04 | – | −1.00 |
| 101 | Cassiopeia | −0.83 | −1.00 | −1.00 | −1.00 | +0.14 | −1.00 | −0.95 |
| 102 | Kayle | −0.83 | −1.00 | −1.00 | −1.00 | +0.15 | −1.00 | −0.99 |
| 103 | Gwen | −0.83 | −1.00 | −1.00 | −1.00 | −0.04 | – | −0.79 |
| 104 | Swain | −0.83 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | −0.55 |
| 105 | Volibear | −0.83 | −1.00 | −1.00 | −1.00 | −0.04 | – | −0.80 |
| 106 | Xayah | −0.83 | −1.00 | −1.00 | −1.00 | +0.12 | −1.00 | −0.93 |
| 107 | Garen | −0.83 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.89 |
| 108 | Neeko | −0.83 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | −0.78 |
| 109 | Miss Fortune | −0.83 | −1.00 | −1.00 | −1.00 | +0.12 | −1.00 | −0.94 |
| 110 | Kayn | −0.83 | −1.00 | −1.00 | −1.00 | −0.04 | – | −0.79 |
| 111 | Olaf | −0.83 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.91 |
| 112 | Riven | −0.83 | −1.00 | −1.00 | −1.00 | −0.07 | – | −0.73 |
| 113 | Irelia | −0.83 | −1.00 | −1.00 | −1.00 | −0.09 | – | −0.67 |
| 114 | Xerath | −0.83 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.77 |
| 115 | Sylas | −0.83 | −1.00 | −1.00 | −1.00 | −0.09 | – | −0.67 |
| 116 | Blitzcrank | −0.83 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.73 |
| 117 | Malzahar | −0.83 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | −0.70 |
| 118 | Senna | −0.83 | −1.00 | −1.00 | −1.00 | +0.09 | −1.00 | −0.92 |
| 119 | Mel | −0.83 | −1.00 | −1.00 | −1.00 | +0.09 | −1.00 | −0.92 |
| 120 | Jinx | −0.83 | −1.00 | −1.00 | −1.00 | +0.10 | −1.00 | −0.98 |
| 121 | Ryze | −0.83 | −1.00 | −1.00 | −1.00 | +0.10 | −1.00 | −0.98 |
| 122 | Xin Zhao | −0.83 | −1.00 | −1.00 | −1.00 | −0.10 | – | −0.69 |
| 123 | Nilah | −0.83 | −1.00 | −1.00 | −1.00 | −0.08 | – | −0.77 |
| 124 | Brand | −0.83 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | −0.89 |
| 125 | Nami | −0.83 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.81 |
| 126 | Tristana | −0.83 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | −0.82 |
| 127 | Locke | −0.83 | −1.00 | −1.00 | −1.00 | −0.06 | – | −0.83 |
| 128 | Maokai | −0.83 | −1.00 | −1.00 | −1.00 | −0.17 | – | −0.51 |
| 129 | Draven | −0.83 | −1.00 | −1.00 | −1.00 | +0.09 | −1.00 | −0.95 |
| 130 | Fiora | −0.83 | −1.00 | −1.00 | −1.00 | −0.06 | – | −0.86 |
| 131 | Lux | −0.83 | −1.00 | −1.00 | −1.00 | +0.08 | −1.00 | −0.95 |
| 132 | Renata Glasc | −0.84 | −1.00 | −1.00 | −1.00 | +0.10 | −1.00 | −0.99 |
| 133 | Caitlyn | −0.84 | −1.00 | −1.00 | −1.00 | +0.10 | −1.00 | −1.00 |
| 134 | Morgana | −0.84 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | −0.93 |
| 135 | Janna | −0.84 | −1.00 | −1.00 | −1.00 | +0.08 | −1.00 | −0.96 |
| 136 | Kai'Sa | −0.84 | −1.00 | −1.00 | −1.00 | +0.08 | −1.00 | −0.97 |
| 137 | Smolder | −0.84 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | −0.92 |
| 138 | Sona | −0.84 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | −0.87 |
| 139 | Urgot | −0.84 | −1.00 | −1.00 | −1.00 | +0.08 | −1.00 | −0.96 |
| 140 | Seraphine | −0.84 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.94 |
| 141 | Viktor | −0.84 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.94 |
| 142 | Akshan | −0.84 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | −0.98 |
| 143 | Thresh | −0.84 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.95 |
| 144 | Sett | −0.84 | −1.00 | −1.00 | −1.00 | −0.15 | – | −0.67 |
| 145 | Zoe | −0.84 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | −0.79 |
| 146 | Ivern | −0.84 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −1.00 |
| 147 | Bard | −0.84 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.99 |
| 148 | Alistar | −0.84 | −1.00 | −1.00 | −1.00 | −0.18 | – | −0.60 |
| 149 | Yuumi | −0.84 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.95 |
| 150 | Rell | −0.84 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | −0.90 |
| 151 | Shaco | −0.84 | −1.00 | −1.00 | −1.00 | −0.06 | – | −0.98 |
| 152 | Vladimir | −0.84 | −1.00 | −1.00 | −1.00 | −0.02 | −1.00 | −0.80 |
| 153 | Samira | −0.84 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.96 |
| 154 | Nidalee | −0.84 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −1.00 |
| 155 | Veigar | −0.84 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | −0.95 |
| 156 | Zyra | −0.84 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −0.93 |
| 157 | Jhin | −0.84 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | −0.86 |
| 158 | Kennen | −0.85 | −1.00 | −1.00 | −1.00 | −0.33 | −1.00 | +0.09 |
| 159 | Nautilus | −0.85 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | −0.82 |
| 160 | Teemo | −0.85 | −1.00 | −1.00 | −1.00 | −0.00 | −1.00 | −0.94 |
| 161 | Orianna | −0.85 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | −0.90 |
| 162 | Lissandra | −0.85 | −1.00 | −1.00 | −1.00 | −0.09 | −1.00 | −0.78 |
| 163 | Kindred | −0.85 | −1.00 | −1.00 | −1.00 | −0.11 | −1.00 | −0.72 |
| 164 | Vi | −0.86 | −1.00 | −1.00 | −1.00 | −0.19 | – | −0.82 |
| 165 | LeBlanc | −0.86 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | −0.97 |
| 166 | Pyke | −0.86 | −1.00 | −1.00 | −1.00 | −0.19 | – | −0.93 |
| 167 | Katarina | −0.86 | −1.00 | −1.00 | −1.00 | −0.22 | – | −0.89 |
| 168 | Briar | −0.86 | −1.00 | −1.00 | −1.00 | −0.20 | – | −0.98 |
| 169 | Quinn | −0.87 | −1.00 | −1.00 | −1.00 | −0.16 | −1.00 | −0.85 |
| 170 | Ekko | −0.87 | −1.00 | −1.00 | −1.00 | −0.23 | – | −0.99 |
| 171 | Soraka | −0.88 | −1.00 | −1.00 | −1.00 | −0.26 | −1.00 | −0.85 |
| 172 | Talon | −0.89 | −1.00 | −1.00 | −1.00 | −0.38 | – | −0.87 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Yorick's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Yorick's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Yorick` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Teemo (net +1.27)

- **0.59** range: Teemo's basic attacks reach 325 units farther than Yorick's (500 vs 175 attack range). Yorick has no dash or blink to close the gap. (Teemo basic attacks → Yorick basic attacks)
- **0.50** blind: Blinding Dart's blind makes Yorick's basic attacks miss for 3 s. Blind for 3 s on a 7 s cooldown. (Teemo Q Blinding Dart → Yorick basic attacks)
- **0.36** blind: Blinding Dart's blind makes Yorick's Last Rites, an empowered attack, miss. Blind for 3 s. (Teemo Q Blinding Dart → Yorick Q Last Rites)

#### 2. Xayah (net +1.12)

- **0.67** range: Xayah's basic attacks reach 350 units farther than Yorick's (525 vs 175 attack range). Yorick has no dash or blink to close the gap. (Xayah basic attacks → Yorick basic attacks)
- **0.33** untargetable: Featherstorm makes Xayah untargetable, dodging Yorick's Dark Procession. Untargetable for 1.5 s, long enough to use ahead of Dark Procession. (Xayah R Featherstorm → Yorick W Dark Procession)
- **0.23** untargetable: Featherstorm makes Xayah untargetable, dodging Yorick's Last Rites. Untargetable for 1.5 s, long enough to use ahead of Last Rites. (Xayah R Featherstorm → Yorick Q Last Rites)

#### 3. Bard (net +1.08)

- **0.62** range: Bard's basic attacks reach 325 units farther than Yorick's (500 vs 175 attack range). Yorick has no dash or blink to close the gap. (Bard basic attacks → Yorick basic attacks)
- **0.34** untargetable: Tempered Fate makes Bard untargetable, dodging Yorick's Dark Procession. Untargetable for 2.5 s, long enough to use ahead of Dark Procession. (Bard R Tempered Fate → Yorick W Dark Procession)
- **0.24** untargetable: Tempered Fate makes Bard untargetable, dodging Yorick's Last Rites. Untargetable for 2.5 s, long enough to use ahead of Last Rites. (Bard R Tempered Fate → Yorick Q Last Rites)

#### 4. Lulu (net +1.04)

- **0.68** range: Lulu's basic attacks reach 375 units farther than Yorick's (550 vs 175 attack range). Yorick has no dash or blink to close the gap. (Lulu basic attacks → Yorick basic attacks)
- **0.36** disarm: Whimsy disarms Yorick for 2 s: no basic attacks. Disarm for 2 s on a 18 s cooldown. (Lulu W Whimsy → Yorick basic attacks)

#### 5. Vladimir (net +0.98)

- **0.60** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Yorick's Dark Procession. Untargetable for 2 s, long enough to use ahead of Dark Procession. (Vladimir W Sanguine Pool → Yorick W Dark Procession)
- **0.30** range: Vladimir's basic attacks reach 275 units farther than Yorick's (450 vs 175 attack range). Yorick has no dash or blink to close the gap. (Vladimir basic attacks → Yorick basic attacks)
- **0.30** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Yorick's Last Rites. Untargetable for 2 s, long enough to use ahead of Last Rites. (Vladimir W Sanguine Pool → Yorick Q Last Rites)
- Watch out: Dark Procession's airborne interrupts Vladimir's Tides of Blood (charge-up).

#### 6. Morgana (net +0.97)

- **0.60** cc immunity: Black Shield makes Morgana immune to Yorick's Dark Procession (airborne). Immune for 5 s, long enough to use ahead of Dark Procession. (Morgana E Black Shield → Yorick W Dark Procession)
- **0.33** range: Morgana's basic attacks reach 275 units farther than Yorick's (450 vs 175 attack range). Yorick has no dash or blink to close the gap. (Morgana basic attacks → Yorick basic attacks)
- **0.08** cc immunity: Black Shield makes Morgana immune to Yorick's Mourning Mist (slow). Immune for 5 s, long enough to use ahead of Mourning Mist. (Morgana E Black Shield → Yorick E Mourning Mist)

#### 7. Kayle (net +0.96)

- **0.72** range: Kayle's basic attacks reach 450 units farther than Yorick's (625 vs 175 attack range). Yorick has no dash or blink to close the gap. (Kayle basic attacks → Yorick basic attacks)
- **0.24** invulnerable: Divine Judgment makes Kayle invulnerable to Yorick's Last Rites. Invulnerable for 2.5 s, long enough to use ahead of Last Rites. (Kayle R Divine Judgment → Yorick Q Last Rites)

#### 8. Lissandra (net +0.87)

- **0.41** range: Lissandra's basic attacks reach 375 units farther than Yorick's (550 vs 175 attack range). Yorick has no dash or blink to close the gap. (Lissandra basic attacks → Yorick basic attacks)
- **0.34** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Yorick's Dark Procession. Untargetable for 2.5 s, long enough to use ahead of Dark Procession. (Lissandra R Frozen Tomb → Yorick W Dark Procession)
- **0.24** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Yorick's Last Rites. Untargetable for 2.5 s, long enough to use ahead of Last Rites. (Lissandra R Frozen Tomb → Yorick Q Last Rites)

#### 9. Aurora (net +0.85)

- **0.54** range: Aurora's basic attacks reach 375 units farther than Yorick's (550 vs 175 attack range). Yorick has no dash or blink to close the gap. (Aurora basic attacks → Yorick basic attacks)
- **0.20** untargetable: Between Worlds makes Aurora untargetable, dodging Yorick's Dark Procession. Untargetable for 0.4 s; Dark Procession lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. Does not destroy inbound projectiles. (Aurora R Between Worlds → Yorick W Dark Procession)
- **0.14** cc immunity: Between Worlds is displacement immune, ignoring Yorick's Dark Procession (airborne) during it. Only during Between Worlds (0.4 s). (Aurora R Between Worlds → Yorick W Dark Procession)

#### 10. Kalista (net +0.85)

- **0.57** range: Kalista's basic attacks reach 350 units farther than Yorick's (525 vs 175 attack range). Yorick has no dash or blink to close the gap. (Kalista basic attacks → Yorick basic attacks)
- **0.26** cleanse: Fate's Call cleanses Yorick's Dark Procession (airborne) after it lands. 120 s cooldown; usable while crowd controlled. (Kalista R Fate's Call → Yorick W Dark Procession)
- **0.04** cleanse: Fate's Call cleanses Yorick's Mourning Mist (slow) after it lands. 120 s cooldown; usable while crowd controlled. (Kalista R Fate's Call → Yorick E Mourning Mist)

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Teemo | +1.27 | 1.27 | 0.00 | range (attacks), blind (Blinding Dart) |
| 2 | Xayah | +1.12 | 1.12 | 0.00 | range (attacks) |
| 3 | Bard | +1.08 | 1.08 | 0.00 | range (attacks) |
| 4 | Lulu | +1.04 | 1.04 | 0.00 | range (attacks) |
| 5 | Vladimir | +0.98 | 1.05 | 0.07 |  |
| 6 | Morgana | +0.97 | 0.97 | 0.00 |  |
| 7 | Kayle | +0.96 | 0.96 | 0.00 | range (attacks) |
| 8 | Lissandra | +0.87 | 0.87 | 0.00 |  |
| 9 | Aurora | +0.85 | 0.85 | 0.00 | range (attacks) |
| 10 | Kalista | +0.85 | 0.85 | 0.00 | range (attacks) |
| 11 | Zeri | +0.83 | 0.83 | 0.00 | range (attacks) |
| 12 | Kindred | +0.81 | 0.81 | 0.00 | range (attacks) |
| 13 | Samira | +0.81 | 0.81 | 0.00 | range (attacks) |
| 14 | Sivir | +0.81 | 0.81 | 0.00 | range (attacks) |
| 15 | Twitch | +0.81 | 0.81 | 0.00 | range (attacks) |
| 16 | Vayne | +0.81 | 0.81 | 0.00 | range (attacks) |
| 17 | Aphelios | +0.77 | 0.77 | 0.00 | range (attacks) |
| 18 | Sona | +0.77 | 0.77 | 0.00 | range (attacks) |
| 19 | Mel | +0.76 | 0.76 | 0.00 | range (attacks) |
| 20 | Udyr | +0.76 | 0.76 | 0.00 |  |
| 21 | Yuumi | +0.73 | 1.13 | 0.40 | range (attacks) |
| 22 | Milio | +0.73 | 0.73 | 0.00 | range (attacks) |
| 23 | Ashe | +0.72 | 0.72 | 0.00 | range (attacks) |
| 24 | Renata Glasc | +0.72 | 0.72 | 0.00 | range (attacks) |
| 25 | Tristana | +0.72 | 0.72 | 0.00 | range (attacks) |
| 26 | Yunara | +0.72 | 0.72 | 0.00 | range (attacks) |
| 27 | Draven | +0.68 | 0.68 | 0.00 | range (attacks) |
| 28 | Kai'Sa | +0.67 | 0.67 | 0.00 | range (attacks) |
| 29 | Senna | +0.65 | 0.65 | 0.00 | range (attacks) |
| 30 | Varus | +0.64 | 0.75 | 0.11 | range (attacks) |
| 31 | Vex | +0.64 | 0.64 | 0.00 | range (attacks) |
| 32 | Corki | +0.61 | 0.61 | 0.00 | range (attacks) |
| 33 | Elise | +0.61 | 0.61 | 0.00 | range (attacks) |
| 34 | Ezreal | +0.61 | 0.61 | 0.00 | range (attacks) |
| 35 | Smolder | +0.61 | 0.61 | 0.00 | range (attacks) |
| 36 | Zilean | +0.61 | 0.61 | 0.00 | range (attacks) |
| 37 | Zoe | +0.61 | 0.61 | 0.00 | range (attacks) |
| 38 | Jax | +0.60 | 0.60 | 0.00 | attack dodge (Counter Strike) |
| 39 | Rengar | +0.60 | 0.60 | 0.00 |  |
| 40 | Fiora | +0.57 | 0.57 | 0.00 |  |
| 41 | Gnar | +0.57 | 0.57 | 0.00 | range (attacks) |
| 42 | Viktor | +0.57 | 0.57 | 0.00 | range (attacks) |
| 43 | Gangplank | +0.55 | 0.55 | 0.00 |  |
| 44 | Fizz | +0.54 | 0.54 | 0.00 |  |
| 45 | Kennen | +0.54 | 0.54 | 0.00 | range (attacks) |
| 46 | Lux | +0.54 | 0.54 | 0.00 | range (attacks) |
| 47 | Jayce | +0.53 | 0.53 | 0.00 | range (attacks) |
| 48 | Maokai | +0.53 | 0.53 | 0.00 |  |
| 49 | Nidalee | +0.53 | 0.53 | 0.00 | range (attacks) |
| 50 | Jinx | +0.51 | 0.51 | 0.00 | range (attacks) |
| 51 | Seraphine | +0.51 | 0.51 | 0.00 | range (attacks) |
| 52 | Rek'Sai | +0.50 | 0.50 | 0.00 |  |
| 53 | Soraka | +0.50 | 0.50 | 0.00 | range (attacks) |
| 54 | Ziggs | +0.50 | 0.50 | 0.00 | range (attacks) |
| 55 | Quinn | +0.49 | 0.67 | 0.18 | range (attacks) |
| 56 | Nilah | +0.49 | 0.49 | 0.00 |  |
| 57 | Anivia | +0.48 | 0.48 | 0.00 |  |
| 58 | Zyra | +0.48 | 0.48 | 0.00 |  |
| 59 | Azir | +0.47 | 0.47 | 0.00 |  |
| 60 | Kog'Maw | +0.47 | 0.47 | 0.00 |  |
| 61 | Orianna | +0.47 | 0.47 | 0.00 |  |
| 62 | Braum | +0.45 | 0.45 | 0.00 | projectile block (Unbreakable) |
| 63 | Veigar | +0.45 | 0.45 | 0.00 |  |
| 64 | Caitlyn | +0.44 | 0.72 | 0.28 | range (attacks) |
| 65 | Annie | +0.44 | 0.44 | 0.00 |  |
| 66 | Gwen | +0.43 | 0.43 | 0.00 |  |
| 67 | Hwei | +0.43 | 0.43 | 0.00 |  |
| 68 | Heimerdinger | +0.42 | 0.42 | 0.00 |  |
| 69 | Ahri | +0.41 | 0.41 | 0.00 |  |
| 70 | Brand | +0.41 | 0.41 | 0.00 |  |
| 71 | Cassiopeia | +0.41 | 0.41 | 0.00 |  |
| 72 | Graves | +0.41 | 0.41 | 0.00 |  |
| 73 | Nami | +0.41 | 0.41 | 0.00 |  |
| 74 | Neeko | +0.41 | 0.41 | 0.00 |  |
| 75 | Syndra | +0.41 | 0.41 | 0.00 |  |
| 76 | Twisted Fate | +0.40 | 0.75 | 0.35 | range (attacks) |
| 77 | Malphite | +0.39 | 0.39 | 0.00 |  |
| 78 | Nasus | +0.39 | 0.39 | 0.00 |  |
| 79 | Karma | +0.38 | 0.38 | 0.00 |  |
| 80 | Kled | +0.38 | 0.38 | 0.00 |  |
| 81 | LeBlanc | +0.38 | 0.38 | 0.00 |  |
| 82 | Olaf | +0.37 | 0.37 | 0.00 |  |
| 83 | Swain | +0.36 | 0.36 | 0.00 |  |
| 84 | Malzahar | +0.34 | 0.74 | 0.40 |  |
| 85 | Lucian | +0.34 | 0.62 | 0.28 | range (attacks) |
| 86 | Miss Fortune | +0.33 | 0.61 | 0.28 | range (attacks) |
| 87 | Aurelion Sol | +0.33 | 0.41 | 0.08 |  |
| 88 | Singed | +0.33 | 0.33 | 0.00 |  |
| 89 | Thresh | +0.33 | 0.33 | 0.00 |  |
| 90 | Akshan | +0.31 | 0.59 | 0.28 | range (attacks) |
| 91 | Camille | +0.31 | 0.31 | 0.00 |  |
| 92 | Yasuo | +0.31 | 0.31 | 0.00 |  |
| 93 | Master Yi | +0.30 | 0.50 | 0.20 |  |
| 94 | Alistar | +0.29 | 0.29 | 0.00 |  |
| 95 | Janna | +0.28 | 0.68 | 0.40 | range (attacks) |
| 96 | Evelynn | +0.28 | 0.28 | 0.00 |  |
| 97 | K'Sante | +0.28 | 0.28 | 0.00 |  |
| 98 | Shaco | +0.28 | 0.28 | 0.00 |  |
| 99 | Sion | +0.27 | 0.39 | 0.12 |  |
| 100 | Zed | +0.27 | 0.27 | 0.00 |  |
| 101 | Zaahen | +0.24 | 0.24 | 0.00 |  |
| 102 | Urgot | +0.23 | 0.23 | 0.00 |  |
| 103 | Xin Zhao | +0.23 | 0.23 | 0.00 |  |
| 104 | Jhin | +0.22 | 0.50 | 0.28 | range (attacks) |
| 105 | Vel'Koz | +0.19 | 0.47 | 0.28 |  |
| 106 | Ivern | +0.19 | 0.33 | 0.14 |  |
| 107 | Rakan | +0.18 | 0.18 | 0.00 |  |
| 108 | Lillia | +0.16 | 0.16 | 0.00 |  |
| 109 | Xerath | +0.15 | 0.47 | 0.32 |  |
| 110 | Hecarim | +0.15 | 0.15 | 0.00 |  |
| 111 | Rammus | +0.14 | 0.38 | 0.24 |  |
| 112 | Illaoi | +0.14 | 0.14 | 0.00 |  |
| 113 | Jarvan IV | +0.14 | 0.14 | 0.00 |  |
| 114 | Nocturne | +0.14 | 0.14 | 0.00 |  |
| 115 | Ornn | +0.14 | 0.14 | 0.00 |  |
| 116 | Sett | +0.14 | 0.14 | 0.00 |  |
| 117 | Shyvana | +0.14 | 0.14 | 0.00 |  |
| 118 | Volibear | +0.14 | 0.14 | 0.00 |  |
| 119 | Yone | +0.14 | 0.14 | 0.00 |  |
| 120 | Garen | +0.12 | 0.12 | 0.00 |  |
| 121 | Shen | +0.11 | 0.56 | 0.45 |  |
| 122 | Ryze | +0.10 | 0.45 | 0.35 |  |
| 123 | Mordekaiser | +0.09 | 0.09 | 0.00 |  |
| 124 | Skarner | +0.06 | 0.06 | 0.00 |  |
| 125 | Karthus | +0.05 | 0.33 | 0.28 |  |
| 126 | Aatrox | 0.00 | 0.00 | 0.00 |  |
| 127 | Akali | 0.00 | 0.00 | 0.00 |  |
| 128 | Ambessa | 0.00 | 0.00 | 0.00 |  |
| 129 | Amumu | 0.00 | 0.00 | 0.00 |  |
| 130 | Bel'Veth | 0.00 | 0.00 | 0.00 |  |
| 131 | Blitzcrank | 0.00 | 0.00 | 0.00 |  |
| 132 | Briar | 0.00 | 0.00 | 0.00 |  |
| 133 | Cho'Gath | 0.00 | 0.00 | 0.00 |  |
| 134 | Darius | 0.00 | 0.00 | 0.00 |  |
| 135 | Diana | 0.00 | 0.00 | 0.00 |  |
| 136 | Dr. Mundo | 0.00 | 0.00 | 0.00 |  |
| 137 | Ekko | 0.00 | 0.00 | 0.00 |  |
| 138 | Irelia | 0.00 | 0.00 | 0.00 |  |
| 139 | Kassadin | 0.00 | 0.00 | 0.00 |  |
| 140 | Kha'Zix | 0.00 | 0.00 | 0.00 |  |
| 141 | Lee Sin | 0.00 | 0.00 | 0.00 |  |
| 142 | Leona | 0.00 | 0.00 | 0.00 |  |
| 143 | Locke | 0.00 | 0.00 | 0.00 |  |
| 144 | Wukong | 0.00 | 0.00 | 0.00 |  |
| 145 | Nautilus | 0.00 | 0.00 | 0.00 |  |
| 146 | Qiyana | 0.00 | 0.00 | 0.00 |  |
| 147 | Rell | 0.00 | 0.00 | 0.00 |  |
| 148 | Renekton | 0.00 | 0.00 | 0.00 |  |
| 149 | Riven | 0.00 | 0.00 | 0.00 |  |
| 150 | Rumble | 0.00 | 0.00 | 0.00 |  |
| 151 | Sejuani | 0.00 | 0.00 | 0.00 |  |
| 152 | Sylas | 0.00 | 0.00 | 0.00 |  |
| 153 | Talon | 0.00 | 0.00 | 0.00 |  |
| 154 | Taric | 0.00 | 0.00 | 0.00 |  |
| 155 | Trundle | 0.00 | 0.00 | 0.00 |  |
| 156 | Tryndamere | 0.00 | 0.00 | 0.00 |  |
| 157 | Taliyah | -0.01 | 0.47 | 0.48 |  |
| 158 | Katarina | -0.06 | 0.22 | 0.28 |  |
| 159 | Viego | -0.06 | 0.14 | 0.20 |  |
| 160 | Fiddlesticks | -0.10 | 0.34 | 0.44 |  |
| 161 | Pyke | -0.14 | 0.00 | 0.14 |  |
| 162 | Gragas | -0.15 | 0.00 | 0.15 |  |
| 163 | Kayn | -0.17 | 0.28 | 0.45 |  |
| 164 | Poppy | -0.20 | 0.00 | 0.20 |  |
| 165 | Pantheon | -0.21 | 0.29 | 0.50 |  |
| 166 | Vi | -0.21 | 0.14 | 0.35 |  |
| 167 | Warwick | -0.26 | 0.38 | 0.64 |  |
| 168 | Nunu & Willump | -0.36 | 0.13 | 0.49 |  |
| 169 | Zac | -0.43 | 0.00 | 0.43 |  |
| 170 | Naafiri | -0.45 | 0.00 | 0.45 |  |
| 171 | Tahm Kench | -0.50 | 0.00 | 0.50 |  |
| 172 | Galio | -0.59 | 0.00 | 0.59 |  |

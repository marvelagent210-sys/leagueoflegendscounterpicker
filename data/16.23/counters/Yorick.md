# Counters to Yorick (patch 26.23)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Yorick: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Yorick wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Yorick --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Jax | +0.76 | +1.00 | +1.00 | +1.00 | −0.07 | – | −0.14 |
| 2 | Taric | +0.74 | +1.00 | +1.00 | +1.00 | −0.06 | – | −0.45 |
| 3 | Trundle | +0.72 | +1.00 | +1.00 | +1.00 | −0.11 | – | −0.66 |
| 4 | Shyvana | +0.31 | +1.00 | +1.00 | −1.00 | +0.03 | – | −0.56 |
| 5 | Corki | +0.30 | +0.53 | +1.00 | −1.00 | +0.18 | +1.00 | −0.12 |
| 6 | Darius | +0.21 | +1.00 | +0.82 | −1.00 | −0.19 | – | −0.71 |
| 7 | Zaahen | +0.19 | −1.00 | +1.00 | +1.00 | +0.07 | – | −0.81 |
| 8 | Aatrox | +0.18 | +0.85 | +0.82 | −1.00 | −0.03 | – | −0.97 |
| 9 | Sivir | +0.10 | +0.75 | +1.00 | −1.00 | +0.06 | −1.00 | −0.96 |
| 10 | Dr. Mundo | −0.20 | +0.23 | −0.10 | −1.00 | −0.02 | – | −0.24 |
| 11 | K'Sante | −0.23 | +1.00 | −1.00 | −1.00 | +0.16 | – | −0.66 |
| 12 | Vayne | −0.26 | −1.00 | +1.00 | −1.00 | +0.20 | −0.50 | −0.72 |
| 13 | Lulu | −0.32 | −1.00 | +1.00 | −1.00 | +0.01 | −1.00 | −0.34 |
| 14 | Nasus | −0.37 | −1.00 | −1.00 | +1.00 | −0.01 | – | −0.70 |
| 15 | Anivia | −0.38 | −0.15 | −0.15 | −1.00 | +0.01 | −1.00 | −0.21 |
| 16 | Kog'Maw | −0.68 | −0.45 | −1.00 | −1.00 | +0.15 | −1.00 | −0.87 |
| 17 | Swain | −0.71 | −1.00 | −0.53 | −1.00 | +0.00 | −1.00 | −0.56 |
| 18 | Ambessa | −0.74 | −1.00 | −1.00 | −1.00 | +0.17 | – | +0.16 |
| 19 | Poppy | −0.75 | −1.00 | −1.00 | −1.00 | +0.14 | – | +0.15 |
| 20 | Tryndamere | −0.76 | −1.00 | −1.00 | −1.00 | +0.03 | – | +0.17 |
| 21 | Jarvan IV | −0.77 | −1.00 | −1.00 | −1.00 | −0.10 | – | +0.42 |
| 22 | Zed | −0.77 | −1.00 | −1.00 | −1.00 | −0.08 | – | +0.30 |
| 23 | Tahm Kench | −0.78 | −1.00 | −1.00 | −1.00 | +0.15 | – | −0.42 |
| 24 | Sion | −0.78 | −1.00 | −1.00 | −1.00 | +0.03 | – | −0.06 |
| 25 | Rengar | −0.78 | −1.00 | −1.00 | −1.00 | +0.19 | – | −0.56 |
| 26 | Aurelion Sol | −0.78 | −1.00 | −1.00 | −1.00 | +0.18 | −1.00 | −0.08 |
| 27 | Gnar | −0.78 | −0.96 | −1.00 | −1.00 | +0.12 | −1.00 | −0.12 |
| 28 | Zeri | −0.78 | −1.00 | −0.81 | −1.00 | −0.03 | −1.00 | −0.43 |
| 29 | Malphite | −0.78 | −1.00 | −1.00 | −1.00 | +0.02 | – | −0.14 |
| 30 | Kassadin | −0.78 | −1.00 | −1.00 | −1.00 | −0.10 | – | +0.21 |
| 31 | Lucian | −0.78 | −1.00 | −1.00 | −1.00 | +0.13 | −1.00 | −0.05 |
| 32 | Leona | −0.79 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.12 |
| 33 | Rek'Sai | −0.79 | −1.00 | −1.00 | −1.00 | −0.09 | – | +0.12 |
| 34 | Azir | −0.79 | −1.00 | −1.00 | −1.00 | +0.08 | −1.00 | −0.04 |
| 35 | Ziggs | −0.79 | −1.00 | −1.00 | −1.00 | +0.09 | −1.00 | −0.09 |
| 36 | Rakan | −0.79 | −1.00 | −1.00 | −1.00 | −0.00 | −1.00 | +0.20 |
| 37 | Rammus | −0.79 | −1.00 | −1.00 | −1.00 | −0.06 | – | −0.05 |
| 38 | Ahri | −0.79 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | +0.08 |
| 39 | Kha'Zix | −0.79 | −1.00 | −1.00 | −1.00 | −0.18 | – | +0.24 |
| 40 | Ezreal | −0.79 | −1.00 | −1.00 | −1.00 | +0.08 | −1.00 | −0.12 |
| 41 | Pantheon | −0.79 | −1.00 | −1.00 | −1.00 | −0.06 | – | −0.13 |
| 42 | Ornn | −0.80 | −1.00 | −1.00 | −1.00 | +0.04 | – | −0.44 |
| 43 | Viego | −0.80 | −1.00 | −1.00 | −1.00 | +0.15 | – | −0.80 |
| 44 | Singed | −0.80 | −1.00 | −1.00 | −1.00 | −0.04 | – | −0.30 |
| 45 | Aurora | −0.80 | −1.00 | −1.00 | −1.00 | +0.10 | −1.00 | −0.33 |
| 46 | Yasuo | −0.80 | −1.00 | −1.00 | −1.00 | −0.15 | – | +0.04 |
| 47 | Lillia | −0.80 | −1.00 | −1.00 | −1.00 | +0.10 | −1.00 | −0.33 |
| 48 | Wukong | −0.80 | −1.00 | −1.00 | −1.00 | −0.15 | – | +0.02 |
| 49 | Vex | −0.80 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.12 |
| 50 | Elise | −0.80 | −1.00 | −1.00 | −1.00 | +0.08 | −1.00 | −0.30 |
| 51 | Twisted Fate | −0.80 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | −0.26 |
| 52 | Annie | −0.80 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | −0.23 |
| 53 | Amumu | −0.81 | −1.00 | −1.00 | −1.00 | −0.02 | – | −0.46 |
| 54 | Hwei | −0.81 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | −0.36 |
| 55 | Nunu & Willump | −0.81 | −1.00 | −1.00 | −1.00 | +0.07 | – | −0.74 |
| 56 | Udyr | −0.81 | −1.00 | −1.00 | −1.00 | −0.15 | – | −0.09 |
| 57 | Skarner | −0.81 | −1.00 | −1.00 | −1.00 | −0.08 | – | −0.31 |
| 58 | Shen | −0.81 | −1.00 | −1.00 | −1.00 | +0.01 | – | −0.58 |
| 59 | Mordekaiser | −0.81 | −1.00 | −1.00 | −1.00 | +0.05 | – | −0.73 |
| 60 | Hecarim | −0.81 | −1.00 | −1.00 | −1.00 | +0.10 | – | −0.88 |
| 61 | Twitch | −0.81 | −1.00 | −1.00 | −1.00 | +0.16 | −1.00 | −0.68 |
| 62 | Renekton | −0.81 | −1.00 | −1.00 | −1.00 | +0.01 | – | −0.62 |
| 63 | Lee Sin | −0.81 | −1.00 | −1.00 | −1.00 | +0.06 | – | −0.81 |
| 64 | Diana | −0.81 | −1.00 | −1.00 | −1.00 | +0.02 | – | −0.70 |
| 65 | Jayce | −0.81 | −1.00 | −1.00 | −1.00 | +0.00 | – | −0.65 |
| 66 | Fiora | −0.81 | −1.00 | −1.00 | −1.00 | +0.07 | – | −0.86 |
| 67 | Vel'Koz | −0.81 | −1.00 | −1.00 | −1.00 | +0.18 | −1.00 | −0.82 |
| 68 | Heimerdinger | −0.81 | −1.00 | −1.00 | −1.00 | +0.15 | −1.00 | −0.74 |
| 69 | Aphelios | −0.82 | −1.00 | −1.00 | −1.00 | +0.21 | −1.00 | −0.95 |
| 70 | Braum | −0.82 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.67 |
| 71 | Karma | −0.82 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | −0.56 |
| 72 | Illaoi | −0.82 | −1.00 | −1.00 | −1.00 | +0.06 | – | −0.90 |
| 73 | Milio | −0.82 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.54 |
| 74 | Sejuani | −0.82 | −1.00 | −1.00 | −1.00 | −0.07 | – | −0.51 |
| 75 | Fiddlesticks | −0.82 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.47 |
| 76 | Yone | −0.82 | −1.00 | −1.00 | −1.00 | +0.06 | – | −0.91 |
| 77 | Master Yi | −0.82 | −1.00 | −1.00 | −1.00 | −0.11 | −1.00 | −0.04 |
| 78 | Karthus | −0.82 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | −0.58 |
| 79 | Neeko | −0.82 | −1.00 | −0.97 | −1.00 | +0.07 | −1.00 | −0.73 |
| 80 | Galio | −0.82 | −1.00 | −1.00 | −1.00 | +0.01 | – | −0.78 |
| 81 | Kled | −0.82 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.71 |
| 82 | Graves | −0.82 | −1.00 | −1.00 | −1.00 | +0.12 | −1.00 | −0.75 |
| 83 | Taliyah | −0.82 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | −0.55 |
| 84 | Syndra | −0.82 | −1.00 | −1.00 | −1.00 | +0.09 | −1.00 | −0.67 |
| 85 | Mel | −0.82 | −1.00 | −1.00 | −1.00 | +0.09 | −1.00 | −0.70 |
| 86 | Yunara | −0.82 | −1.00 | −1.00 | −1.00 | +0.14 | −1.00 | −0.87 |
| 87 | Xayah | −0.82 | −1.00 | −1.00 | −1.00 | +0.16 | −1.00 | −0.93 |
| 88 | Akali | −0.82 | −1.00 | −1.00 | −1.00 | −0.00 | – | −0.81 |
| 89 | Gangplank | −0.82 | −1.00 | −1.00 | −1.00 | +0.03 | – | −0.90 |
| 90 | Kalista | −0.82 | −1.00 | −1.00 | −1.00 | +0.11 | −1.00 | −0.79 |
| 91 | Kayle | −0.82 | −1.00 | −1.00 | −1.00 | +0.17 | −1.00 | −0.99 |
| 92 | Fizz | −0.82 | −1.00 | −1.00 | −1.00 | −0.03 | – | −0.76 |
| 93 | Ashe | −0.83 | −1.00 | −1.00 | −1.00 | +0.12 | −1.00 | −0.87 |
| 94 | Warwick | −0.83 | −1.00 | −1.00 | −1.00 | −0.03 | – | −0.76 |
| 95 | Qiyana | −0.83 | −1.00 | −1.00 | −1.00 | −0.18 | – | −0.33 |
| 96 | Zilean | −0.83 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | −0.68 |
| 97 | Naafiri | −0.83 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.82 |
| 98 | Camille | −0.83 | −1.00 | −1.00 | −1.00 | −0.14 | – | −0.48 |
| 99 | Cho'Gath | −0.83 | −1.00 | −1.00 | −1.00 | +0.03 | – | −0.97 |
| 100 | Nocturne | −0.83 | −1.00 | −1.00 | −1.00 | −0.07 | – | −0.67 |
| 101 | Gwen | −0.83 | −1.00 | −1.00 | −1.00 | −0.05 | – | −0.76 |
| 102 | Gragas | −0.83 | −1.00 | −1.00 | −1.00 | −0.07 | – | −0.69 |
| 103 | Evelynn | −0.83 | −1.00 | −1.00 | −1.00 | +0.03 | – | −1.00 |
| 104 | Bel'Veth | −0.83 | −1.00 | −1.00 | −1.00 | +0.01 | – | −0.96 |
| 105 | Xerath | −0.83 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | −0.75 |
| 106 | Cassiopeia | −0.83 | −1.00 | −1.00 | −1.00 | +0.12 | −1.00 | −0.95 |
| 107 | Malzahar | −0.83 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | −0.65 |
| 108 | Miss Fortune | −0.83 | −1.00 | −1.00 | −1.00 | +0.11 | −1.00 | −0.94 |
| 109 | Senna | −0.83 | −1.00 | −1.00 | −1.00 | +0.10 | −1.00 | −0.91 |
| 110 | Varus | −0.83 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.81 |
| 111 | Kayn | −0.83 | −1.00 | −1.00 | −1.00 | −0.06 | – | −0.80 |
| 112 | Olaf | −0.83 | −1.00 | −1.00 | −1.00 | −0.02 | – | −0.91 |
| 113 | Maokai | −0.83 | −1.00 | −1.00 | −1.00 | −0.20 | – | −0.38 |
| 114 | Nami | −0.83 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | −0.79 |
| 115 | Jinx | −0.83 | −1.00 | −1.00 | −1.00 | +0.10 | −1.00 | −0.96 |
| 116 | Ryze | −0.83 | −1.00 | −1.00 | −1.00 | +0.10 | −1.00 | −0.95 |
| 117 | Garen | −0.83 | −1.00 | −1.00 | −1.00 | −0.03 | – | −0.91 |
| 118 | Volibear | −0.83 | −1.00 | −1.00 | −1.00 | −0.03 | – | −0.91 |
| 119 | Riven | −0.83 | −1.00 | −1.00 | −1.00 | −0.08 | – | −0.76 |
| 120 | Xin Zhao | −0.83 | −1.00 | −1.00 | −1.00 | −0.12 | – | −0.65 |
| 121 | Brand | −0.83 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.85 |
| 122 | Rumble | −0.83 | −1.00 | −1.00 | −1.00 | −0.05 | – | −0.86 |
| 123 | Morgana | −0.83 | −1.00 | −1.00 | −1.00 | +0.08 | −1.00 | −0.92 |
| 124 | Caitlyn | −0.84 | −1.00 | −1.00 | −1.00 | +0.10 | −1.00 | −1.00 |
| 125 | Renata Glasc | −0.84 | −1.00 | −1.00 | −1.00 | +0.09 | −1.00 | −0.99 |
| 126 | Lux | −0.84 | −1.00 | −1.00 | −1.00 | +0.08 | −1.00 | −0.95 |
| 127 | Draven | −0.84 | −1.00 | −1.00 | −1.00 | +0.08 | −1.00 | −0.95 |
| 128 | Sona | −0.84 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | −0.87 |
| 129 | Nilah | −0.84 | −1.00 | −1.00 | −1.00 | −0.10 | – | −0.75 |
| 130 | Viktor | −0.84 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | −0.93 |
| 131 | Urgot | −0.84 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | −0.90 |
| 132 | Seraphine | −0.84 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | −0.94 |
| 133 | Blitzcrank | −0.84 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | −0.79 |
| 134 | Locke | −0.84 | −1.00 | −1.00 | −1.00 | −0.08 | – | −0.83 |
| 135 | Smolder | −0.84 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.93 |
| 136 | Zyra | −0.84 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | −0.84 |
| 137 | Janna | −0.84 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.96 |
| 138 | Bard | −0.84 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.98 |
| 139 | Irelia | −0.84 | −1.00 | −1.00 | −1.00 | −0.14 | – | −0.72 |
| 140 | Akshan | −0.84 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | −0.98 |
| 141 | Thresh | −0.84 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.95 |
| 142 | Shaco | −0.84 | −1.00 | −1.00 | −1.00 | −0.07 | – | −0.93 |
| 143 | Tristana | −0.84 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | −0.81 |
| 144 | Sylas | −0.84 | −1.00 | −1.00 | −1.00 | −0.14 | – | −0.71 |
| 145 | Veigar | −0.84 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | −0.91 |
| 146 | Yuumi | −0.84 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.95 |
| 147 | Ivern | −0.84 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | −1.00 |
| 148 | Kai'Sa | −0.84 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.98 |
| 149 | Sett | −0.84 | −1.00 | −1.00 | −1.00 | −0.15 | – | −0.71 |
| 150 | Zoe | −0.84 | −1.00 | −1.00 | −1.00 | −0.02 | −1.00 | −0.83 |
| 151 | Nidalee | −0.84 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −1.00 |
| 152 | Alistar | −0.84 | −1.00 | −1.00 | −1.00 | −0.21 | – | −0.59 |
| 153 | Rell | −0.85 | −1.00 | −1.00 | −1.00 | −0.00 | −1.00 | −0.90 |
| 154 | Vladimir | −0.85 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | −0.81 |
| 155 | Samira | −0.85 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −0.96 |
| 156 | Briar | −0.85 | −1.00 | −1.00 | −1.00 | −0.09 | – | −0.98 |
| 157 | Nautilus | −0.85 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | −0.82 |
| 158 | Jhin | −0.85 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | −0.88 |
| 159 | Teemo | −0.85 | −1.00 | −1.00 | −1.00 | −0.00 | −1.00 | −0.98 |
| 160 | Kennen | −0.85 | −1.00 | −1.00 | −1.00 | −0.36 | −1.00 | +0.10 |
| 161 | Orianna | −0.85 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | −0.93 |
| 162 | Vi | −0.85 | −1.00 | −1.00 | −1.00 | −0.18 | – | −0.81 |
| 163 | Kindred | −0.86 | −1.00 | −1.00 | −1.00 | −0.11 | −1.00 | −0.78 |
| 164 | LeBlanc | −0.86 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | −0.96 |
| 165 | Lissandra | −0.86 | −1.00 | −1.00 | −1.00 | −0.17 | −1.00 | −0.68 |
| 166 | Katarina | −0.86 | −1.00 | −1.00 | −1.00 | −0.22 | – | −0.88 |
| 167 | Ekko | −0.86 | −1.00 | −1.00 | −1.00 | −0.19 | – | −0.98 |
| 168 | Pyke | −0.86 | −1.00 | −1.00 | −1.00 | −0.19 | – | −0.98 |
| 169 | Quinn | −0.87 | −1.00 | −1.00 | −1.00 | −0.16 | −1.00 | −0.84 |
| 170 | Soraka | −0.87 | −1.00 | −1.00 | −1.00 | −0.20 | −1.00 | −0.77 |
| 171 | Zac | −0.87 | −1.00 | −1.00 | −1.00 | −0.30 | – | −0.85 |
| 172 | Talon | −0.88 | −1.00 | −1.00 | −1.00 | −0.35 | – | −0.87 |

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
| 18 | Mel | +0.77 | 0.77 | 0.00 | range (attacks) |
| 19 | Sona | +0.77 | 0.77 | 0.00 | range (attacks) |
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
| 52 | Azir | +0.50 | 0.50 | 0.00 | range (attacks) |
| 53 | Rek'Sai | +0.50 | 0.50 | 0.00 |  |
| 54 | Soraka | +0.50 | 0.50 | 0.00 | range (attacks) |
| 55 | Ziggs | +0.50 | 0.50 | 0.00 | range (attacks) |
| 56 | Quinn | +0.49 | 0.67 | 0.18 | range (attacks) |
| 57 | Nilah | +0.49 | 0.49 | 0.00 |  |
| 58 | Anivia | +0.48 | 0.48 | 0.00 |  |
| 59 | Zyra | +0.48 | 0.48 | 0.00 |  |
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

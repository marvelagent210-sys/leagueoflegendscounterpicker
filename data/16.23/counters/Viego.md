# Counters to Viego (patch 26.23)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Viego: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Viego wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Viego --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Fiora | +0.93 | +1.00 | +1.00 | +1.00 | +0.68 | – | +0.67 |
| 2 | Kayle | +0.89 | +1.00 | +1.00 | +1.00 | +0.72 | +1.00 | −0.39 |
| 3 | Vayne | +0.87 | +1.00 | +1.00 | +1.00 | +0.21 | +1.00 | +0.83 |
| 4 | Malphite | +0.87 | +1.00 | +1.00 | +1.00 | +0.35 | – | +0.61 |
| 5 | Nasus | +0.85 | +1.00 | +1.00 | +1.00 | +0.17 | – | +0.83 |
| 6 | Kog'Maw | +0.84 | +1.00 | +1.00 | +1.00 | +0.45 | +1.00 | −0.54 |
| 7 | Wukong | +0.84 | +1.00 | +1.00 | +1.00 | +0.20 | – | +0.49 |
| 8 | Poppy | +0.84 | +1.00 | +1.00 | +1.00 | +0.22 | – | +0.39 |
| 9 | Teemo | +0.83 | +1.00 | +1.00 | +1.00 | +0.14 | +1.00 | +0.27 |
| 10 | K'Sante | +0.83 | +1.00 | +1.00 | +1.00 | +0.19 | +1.00 | +0.00 |
| 11 | Aurora | +0.83 | +1.00 | +1.00 | +1.00 | +0.12 | +1.00 | +0.19 |
| 12 | Annie | +0.82 | +1.00 | +1.00 | +1.00 | +0.11 | +1.00 | +0.16 |
| 13 | Gnar | +0.82 | +1.00 | +1.00 | +1.00 | +0.28 | +1.00 | −0.45 |
| 14 | Nocturne | +0.81 | +1.00 | +1.00 | +1.00 | −0.07 | – | +0.80 |
| 15 | Bel'Veth | +0.81 | +1.00 | +0.96 | +1.00 | +0.10 | – | +0.48 |
| 16 | Corki | +0.81 | +1.00 | +1.00 | +1.00 | +0.19 | +1.00 | −0.42 |
| 17 | Yorick | +0.81 | +1.00 | +1.00 | +1.00 | −0.12 | – | +0.86 |
| 18 | Master Yi | +0.81 | +1.00 | +1.00 | +1.00 | −0.04 | – | +0.62 |
| 19 | Garen | +0.80 | +1.00 | +1.00 | +1.00 | +0.15 | – | +0.00 |
| 20 | Camille | +0.80 | +1.00 | +1.00 | +1.00 | −0.11 | – | +0.73 |
| 21 | Tryndamere | +0.79 | +1.00 | +1.00 | +1.00 | −0.14 | – | +0.72 |
| 22 | Graves | +0.79 | +1.00 | +1.00 | +1.00 | +0.19 | +1.00 | −0.85 |
| 23 | Darius | +0.78 | +1.00 | +1.00 | +1.00 | +0.05 | – | −0.09 |
| 24 | Kalista | +0.78 | +1.00 | +1.00 | +1.00 | +0.13 | +1.00 | −0.80 |
| 25 | Ivern | +0.78 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | −0.46 |
| 26 | Taric | +0.77 | +1.00 | +1.00 | +1.00 | +0.03 | – | −0.16 |
| 27 | Aphelios | +0.77 | +1.00 | +1.00 | +1.00 | +0.13 | +1.00 | −0.96 |
| 28 | Jax | +0.77 | +1.00 | +1.00 | +1.00 | −0.13 | – | +0.25 |
| 29 | Dr. Mundo | +0.77 | +1.00 | +1.00 | +1.00 | −0.13 | – | +0.25 |
| 30 | Braum | +0.77 | +1.00 | +1.00 | +1.00 | −0.10 | – | +0.18 |
| 31 | Irelia | +0.77 | +1.00 | +1.00 | +1.00 | +0.07 | – | −0.39 |
| 32 | Pantheon | +0.77 | +1.00 | +1.00 | +1.00 | −0.00 | – | −0.17 |
| 33 | Kled | +0.77 | +1.00 | +1.00 | +1.00 | −0.14 | – | +0.20 |
| 34 | Shyvana | +0.76 | +1.00 | +1.00 | +1.00 | −0.07 | – | −0.18 |
| 35 | Sion | +0.75 | +0.96 | +0.96 | +1.00 | −0.13 | – | +0.34 |
| 36 | Cho'Gath | +0.75 | +1.00 | +1.00 | +1.00 | −0.09 | – | −0.23 |
| 37 | Olaf | +0.75 | +1.00 | +1.00 | +1.00 | −0.02 | – | −0.44 |
| 38 | Trundle | +0.75 | +1.00 | +1.00 | +1.00 | −0.17 | – | +0.02 |
| 39 | Renekton | +0.75 | +1.00 | +1.00 | +1.00 | −0.09 | – | −0.27 |
| 40 | Mordekaiser | +0.74 | +1.00 | +0.95 | +1.00 | −0.13 | – | +0.04 |
| 41 | Xin Zhao | +0.74 | +1.00 | +1.00 | +1.00 | −0.13 | – | −0.22 |
| 42 | Zaahen | +0.72 | +1.00 | +1.00 | +0.83 | +0.03 | – | −0.37 |
| 43 | Gwen | +0.72 | +0.99 | +1.00 | +1.00 | −0.25 | – | −0.22 |
| 44 | Aatrox | +0.72 | +1.00 | +1.00 | +1.00 | −0.08 | – | −0.79 |
| 45 | Yasuo | +0.68 | +1.00 | +1.00 | +0.52 | +0.05 | – | +0.09 |
| 46 | Quinn | +0.67 | +1.00 | +1.00 | +1.00 | +0.18 | −0.10 | −0.96 |
| 47 | Illaoi | +0.65 | +0.73 | +0.73 | +1.00 | +0.10 | – | +0.03 |
| 48 | Karma | +0.62 | +0.80 | +0.89 | +0.85 | −0.34 | +1.00 | −0.40 |
| 49 | Lulu | +0.60 | +0.98 | +1.00 | +1.00 | +0.10 | −1.00 | −0.14 |
| 50 | Nilah | +0.57 | +1.00 | +1.00 | +0.00 | +0.11 | – | −0.06 |
| 51 | Zilean | +0.57 | +1.00 | +0.30 | +1.00 | +0.04 | +0.63 | −0.48 |
| 52 | Elise | +0.56 | +1.00 | +1.00 | +0.72 | +0.13 | −1.00 | −0.08 |
| 53 | Riven | +0.56 | +1.00 | +1.00 | +0.00 | +0.14 | – | −0.40 |
| 54 | Kai'Sa | +0.52 | +1.00 | +1.00 | +0.00 | −0.20 | +1.00 | −0.99 |
| 55 | Ashe | +0.50 | +1.00 | +1.00 | −0.81 | +0.42 | +1.00 | −0.08 |
| 56 | Cassiopeia | +0.42 | +1.00 | +1.00 | −1.00 | +0.30 | +0.98 | −0.51 |
| 57 | Udyr | +0.36 | +1.00 | −0.65 | +1.00 | −0.04 | – | +0.78 |
| 58 | Thresh | +0.34 | +0.83 | +0.82 | −0.14 | −0.12 | −0.03 | −0.50 |
| 59 | Volibear | +0.33 | +1.00 | −0.54 | +1.00 | −0.12 | – | +0.01 |
| 60 | Alistar | +0.33 | +1.00 | +1.00 | −1.00 | +0.03 | – | −0.14 |
| 61 | Milio | +0.31 | +1.00 | +1.00 | −1.00 | +0.39 | −0.27 | −0.46 |
| 62 | Yone | +0.30 | +1.00 | +1.00 | −1.00 | −0.16 | – | −0.12 |
| 63 | Rammus | +0.30 | +1.00 | +1.00 | −1.00 | −0.19 | – | −0.12 |
| 64 | Diana | +0.29 | +0.00 | +1.00 | +0.00 | +0.05 | – | +0.15 |
| 65 | Sett | +0.28 | +1.00 | −0.73 | +1.00 | −0.06 | – | −0.22 |
| 66 | Jayce | +0.24 | +1.00 | −1.00 | +1.00 | +0.06 | – | +0.05 |
| 67 | Heimerdinger | +0.22 | −1.00 | +0.80 | +1.00 | +0.16 | +0.90 | −0.77 |
| 68 | Twisted Fate | +0.21 | +1.00 | +1.00 | −1.00 | +0.20 | −1.00 | −0.44 |
| 69 | Miss Fortune | +0.19 | +1.00 | +1.00 | −1.00 | +0.15 | −1.00 | −0.73 |
| 70 | Orianna | +0.16 | −1.00 | +1.00 | +1.00 | +0.14 | −0.37 | −0.55 |
| 71 | Brand | +0.14 | +0.91 | +0.92 | −1.00 | +0.16 | −1.00 | −0.84 |
| 72 | Gangplank | +0.13 | +0.25 | +1.00 | −1.00 | −0.07 | – | +0.23 |
| 73 | Warwick | +0.09 | +0.50 | +0.50 | −1.00 | +0.33 | – | −0.30 |
| 74 | Xayah | +0.04 | −0.55 | +1.00 | −1.00 | +0.20 | +1.00 | +0.06 |
| 75 | Jinx | +0.01 | +1.00 | +0.29 | −1.00 | +0.06 | −1.00 | −0.49 |
| 76 | Samira | −0.02 | +0.22 | +0.32 | −1.00 | +0.12 | +0.73 | −0.94 |
| 77 | Tristana | −0.12 | +1.00 | −1.00 | −1.00 | +0.12 | +1.00 | −0.67 |
| 78 | Jarvan IV | −0.16 | +1.00 | −1.00 | −1.00 | +0.14 | – | +0.74 |
| 79 | Rakan | −0.16 | −1.00 | −1.00 | +1.00 | +0.05 | +1.00 | +0.62 |
| 80 | Neeko | −0.22 | −1.00 | +1.00 | −1.00 | +0.26 | −0.43 | −0.23 |
| 81 | Zeri | −0.23 | −1.00 | +1.00 | −1.00 | +0.07 | −0.42 | +0.00 |
| 82 | Varus | −0.24 | +0.19 | −0.60 | −1.00 | +0.06 | +0.80 | −0.60 |
| 83 | Ornn | −0.32 | −1.00 | −1.00 | +0.96 | +0.13 | – | −0.03 |
| 84 | Morgana | −0.33 | −1.00 | −0.75 | +1.00 | +0.18 | −1.00 | −0.42 |
| 85 | Kayn | −0.33 | −0.13 | −0.13 | −1.00 | −0.11 | – | −0.38 |
| 86 | Kindred | −0.35 | −0.81 | −1.00 | +1.00 | +0.14 | −1.00 | −0.32 |
| 87 | Lee Sin | −0.37 | −1.00 | −1.00 | +1.00 | −0.16 | – | −0.09 |
| 88 | Karthus | −0.37 | +0.00 | −1.00 | +0.00 | +0.15 | −1.00 | −0.78 |
| 89 | Tahm Kench | −0.37 | −0.65 | +0.18 | −1.00 | −0.10 | – | −0.00 |
| 90 | Mel | −0.39 | +0.62 | −1.00 | −1.00 | +0.24 | −1.00 | −0.56 |
| 91 | Sivir | −0.42 | −1.00 | −1.00 | −0.08 | +0.15 | +1.00 | −0.44 |
| 92 | Ezreal | −0.50 | −0.68 | −0.67 | −1.00 | +0.02 | +0.43 | −0.24 |
| 93 | Vel'Koz | −0.51 | +0.15 | −1.00 | −1.00 | +0.21 | −1.00 | −0.52 |
| 94 | Hwei | −0.53 | −1.00 | −0.68 | −0.10 | +0.02 | −0.82 | −0.18 |
| 95 | Sona | −0.57 | −0.53 | −0.48 | −1.00 | +0.06 | −1.00 | −0.45 |
| 96 | Swain | −0.57 | −0.95 | −0.05 | −0.95 | +0.02 | −0.95 | −0.82 |
| 97 | Draven | −0.58 | −1.00 | +0.14 | −1.00 | −0.17 | −1.00 | −0.77 |
| 98 | Lucian | −0.59 | −1.00 | −1.00 | −1.00 | +0.05 | +1.00 | +0.07 |
| 99 | Azir | −0.60 | −1.00 | −1.00 | −1.00 | +0.05 | +1.00 | −0.14 |
| 100 | Yunara | −0.63 | −1.00 | −1.00 | −1.00 | +0.24 | +0.69 | −0.70 |
| 101 | Kennen | −0.67 | −1.00 | −1.00 | −1.00 | −0.05 | +0.20 | +0.30 |
| 102 | Akali | −0.69 | −1.00 | −0.61 | −1.00 | −0.10 | – | −0.16 |
| 103 | Malzahar | −0.72 | −0.54 | −1.00 | −1.00 | +0.04 | −1.00 | −0.73 |
| 104 | Aurelion Sol | −0.72 | −1.00 | −1.00 | −1.00 | +0.54 | −1.00 | +0.08 |
| 105 | Ambessa | −0.73 | −1.00 | −1.00 | −1.00 | +0.03 | – | +0.81 |
| 106 | Rengar | −0.73 | −1.00 | −1.00 | −1.00 | +0.34 | – | −0.22 |
| 107 | Anivia | −0.73 | −1.00 | −0.96 | −1.00 | −0.17 | +0.10 | −0.55 |
| 108 | Kassadin | −0.74 | −1.00 | −1.00 | −1.00 | +0.00 | – | +0.68 |
| 109 | Lux | −0.75 | −1.00 | −0.72 | −1.00 | +0.11 | −1.00 | −0.75 |
| 110 | Evelynn | −0.75 | −1.00 | −1.00 | −1.00 | +0.15 | – | +0.03 |
| 111 | Hecarim | −0.75 | −1.00 | −1.00 | −1.00 | +0.01 | – | +0.43 |
| 112 | Zed | −0.76 | −1.00 | −1.00 | −1.00 | −0.15 | – | +0.84 |
| 113 | Veigar | −0.76 | −0.88 | −0.97 | −1.00 | +0.10 | −0.99 | −0.22 |
| 114 | Sylas | −0.76 | −1.00 | −1.00 | −1.00 | +0.23 | – | −0.40 |
| 115 | Kha'Zix | −0.77 | −1.00 | −1.00 | −1.00 | −0.16 | – | +0.71 |
| 116 | Shaco | −0.77 | −1.00 | −1.00 | −1.00 | +0.04 | – | +0.04 |
| 117 | Smolder | −0.77 | −1.00 | −1.00 | −1.00 | +0.18 | −0.72 | −0.46 |
| 118 | Rell | −0.77 | −1.00 | −1.00 | −1.00 | +0.12 | −1.00 | +0.24 |
| 119 | Shen | −0.77 | −1.00 | −1.00 | −1.00 | +0.00 | – | +0.12 |
| 120 | Maokai | −0.77 | −1.00 | −1.00 | −1.00 | +0.12 | – | −0.25 |
| 121 | Rek'Sai | −0.78 | −1.00 | −1.00 | −1.00 | −0.11 | – | +0.33 |
| 122 | Zac | −0.78 | −1.00 | −1.00 | −1.00 | −0.09 | – | +0.26 |
| 123 | Sejuani | −0.78 | −1.00 | −1.00 | −1.00 | −0.13 | – | +0.35 |
| 124 | Vex | −0.78 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | +0.34 |
| 125 | Nautilus | −0.78 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | +0.32 |
| 126 | Ahri | −0.78 | −1.00 | −1.00 | −1.00 | +0.09 | −1.00 | +0.10 |
| 127 | Bard | −0.78 | −1.00 | −1.00 | −1.00 | +0.17 | −1.00 | −0.15 |
| 128 | Singed | −0.78 | −1.00 | −1.00 | −1.00 | −0.10 | – | +0.20 |
| 129 | Amumu | −0.78 | −1.00 | −1.00 | −1.00 | −0.09 | – | +0.16 |
| 130 | Lissandra | −0.78 | −1.00 | −1.00 | −1.00 | +0.10 | −1.00 | −0.00 |
| 131 | Ziggs | −0.78 | −1.00 | −1.00 | −1.00 | +0.18 | −1.00 | −0.23 |
| 132 | Gragas | −0.78 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | +0.40 |
| 133 | Twitch | −0.79 | −0.84 | −1.00 | −1.00 | +0.14 | −1.00 | −0.97 |
| 134 | Naafiri | −0.79 | −1.00 | −1.00 | −1.00 | +0.04 | – | −0.29 |
| 135 | Blitzcrank | −0.79 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | +0.04 |
| 136 | Skarner | −0.79 | −1.00 | −1.00 | −1.00 | +0.09 | – | −0.56 |
| 137 | Qiyana | −0.80 | −1.00 | −1.00 | −1.00 | −0.11 | – | −0.02 |
| 138 | Lillia | −0.80 | −1.00 | −1.00 | −1.00 | −0.10 | −1.00 | +0.36 |
| 139 | Vi | −0.80 | −1.00 | −0.91 | −1.00 | −0.09 | – | −0.53 |
| 140 | Urgot | −0.80 | −1.00 | −1.00 | −1.00 | +0.14 | −1.00 | −0.41 |
| 141 | Locke | −0.81 | −1.00 | −1.00 | −1.00 | −0.10 | – | −0.22 |
| 142 | Fizz | −0.81 | −1.00 | −1.00 | −1.00 | −0.06 | – | −0.35 |
| 143 | Leona | −0.81 | −1.00 | −1.00 | −1.00 | −0.13 | – | −0.20 |
| 144 | Janna | −0.82 | −1.00 | −1.00 | −1.00 | +0.14 | −1.00 | −0.74 |
| 145 | Jhin | −0.82 | −1.00 | −1.00 | −1.00 | +0.10 | −1.00 | −0.65 |
| 146 | Vladimir | −0.82 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | −0.41 |
| 147 | Akshan | −0.82 | −1.00 | −1.00 | −1.00 | +0.11 | −1.00 | −0.75 |
| 148 | Taliyah | −0.82 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | −0.42 |
| 149 | Xerath | −0.82 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.60 |
| 150 | Zyra | −0.83 | −1.00 | −1.00 | −1.00 | +0.09 | −1.00 | −0.77 |
| 151 | Renata Glasc | −0.83 | −1.00 | −1.00 | −1.00 | +0.11 | −1.00 | −0.85 |
| 152 | Senna | −0.83 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | −0.41 |
| 153 | Galio | −0.83 | −1.00 | −1.00 | −1.00 | −0.10 | – | −0.62 |
| 154 | Syndra | −0.83 | −1.00 | −1.00 | −1.00 | +0.08 | −1.00 | −0.81 |
| 155 | Nunu & Willump | −0.83 | −1.00 | −1.00 | −1.00 | −0.13 | – | −0.54 |
| 156 | Fiddlesticks | −0.83 | −1.00 | −1.00 | −1.00 | −0.13 | −1.00 | −0.22 |
| 157 | Zoe | −0.83 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.74 |
| 158 | Seraphine | −0.83 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | −0.90 |
| 159 | Rumble | −0.83 | −1.00 | −1.00 | −1.00 | −0.15 | – | −0.58 |
| 160 | Talon | −0.84 | −1.00 | −1.00 | −1.00 | −0.18 | – | −0.53 |
| 161 | Ekko | −0.84 | −1.00 | −1.00 | −1.00 | −0.16 | – | −0.60 |
| 162 | Caitlyn | −0.84 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | −1.00 |
| 163 | Nami | −0.84 | −1.00 | −0.96 | −1.00 | +0.00 | −1.00 | −1.00 |
| 164 | Viktor | −0.84 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | −0.80 |
| 165 | Ryze | −0.84 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −1.00 |
| 166 | Yuumi | −0.84 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | −0.79 |
| 167 | Katarina | −0.84 | −1.00 | −1.00 | −1.00 | −0.18 | – | −0.64 |
| 168 | LeBlanc | −0.85 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | −0.82 |
| 169 | Briar | −0.85 | −1.00 | −1.00 | −1.00 | −0.24 | – | −0.54 |
| 170 | Nidalee | −0.85 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | −0.96 |
| 171 | Soraka | −0.86 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | −0.94 |
| 172 | Pyke | −0.88 | −1.00 | −1.00 | −1.00 | −0.21 | −1.00 | −0.99 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Viego's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Viego's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Viego` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Nocturne (net +1.62)

- **1.00** spell shield: Shroud of Darkness's spell shield blocks Viego's Heartbreaker. Spell shield for 1.5 s, long enough to use ahead of Heartbreaker. A spell shield blocks only the first enemy ability that reaches it. (Nocturne W Shroud of Darkness → Viego R Heartbreaker)
- **0.80** spell shield: Shroud of Darkness's spell shield blocks Viego's Spectral Maw. Spell shield for 1.5 s, long enough to use ahead of Spectral Maw. A spell shield blocks only the first enemy ability that reaches it. (Nocturne W Shroud of Darkness → Viego W Spectral Maw)
- **0.21** interrupt: Unspeakable Horror's fear interrupts Viego's Spectral Maw (charge-up). Unspeakable Horror must land during the charge-up. Viego can release Spectral Maw early instead of charging it fully. (Nocturne E Unspeakable Horror → Viego W Spectral Maw)
- Watch out: Viego's basic attacks reach 75 units farther than Nocturne's (200 vs 125 attack range).

#### 2. Fizz (net +1.60)

- **1.00** untargetable: Playful makes Fizz untargetable, dodging Viego's Heartbreaker. Untargetable for 0.75 s; Heartbreaker takes 0.5 s to land, enough to react. (Fizz E Playful → Viego R Heartbreaker)
- **1.00** untargetable: Playful makes Fizz untargetable, dodging Viego's Spectral Maw. Untargetable for 0.75 s; Spectral Maw takes 0.5 s to land, enough to react. (Fizz E Playful → Viego W Spectral Maw)
- **0.12** interrupt: Chum the Waters's airborne interrupts Viego's Spectral Maw (charge-up). Chum the Waters must land during the charge-up. Viego can release Spectral Maw early instead of charging it fully. (Fizz R Chum the Waters → Viego W Spectral Maw)
- Watch out: Heartbreaker is displacement immune, ignoring Fizz's Chum the Waters (airborne) during it.

#### 3. Maokai (net +1.53)

- **1.00** untargetable: Twisted Advance makes Maokai untargetable, dodging Viego's Heartbreaker. Untargetable for 1.4 s; Heartbreaker takes 0.5 s to land, enough to react. (Maokai W Twisted Advance → Viego R Heartbreaker)
- **0.88** untargetable: Twisted Advance makes Maokai untargetable, dodging Viego's Spectral Maw. Untargetable for 1.4 s; Spectral Maw takes 0.5 s to land, enough to react. (Maokai W Twisted Advance → Viego W Spectral Maw)
- **0.25** interrupt: Bramble Smash's airborne interrupts Viego's Spectral Maw (charge-up). Bramble Smash must land during the charge-up. Viego can release Spectral Maw early instead of charging it fully. (Maokai Q Bramble Smash → Viego W Spectral Maw)
- Watch out: Viego's basic attacks reach 75 units farther than Maokai's (200 vs 125 attack range).

#### 4. Morgana (net +1.53)

- **1.00** cc immunity: Black Shield makes Morgana immune to Viego's Heartbreaker (airborne, slow). Immune for 5 s, long enough to use ahead of Heartbreaker. (Morgana E Black Shield → Viego R Heartbreaker)
- **0.70** cc immunity: Black Shield makes Morgana immune to Viego's Spectral Maw (stun). Immune for 5 s, long enough to use ahead of Spectral Maw. (Morgana E Black Shield → Viego W Spectral Maw)
- **0.11** reveal: Soul Shackles reveals Viego through Harrowed Path's stealth. (Morgana R Soul Shackles → Viego E Harrowed Path)

#### 5. Sivir (net +1.53)

- **1.00** spell shield: Spell Shield's spell shield blocks Viego's Heartbreaker. Spell shield for 1.5 s, long enough to use ahead of Heartbreaker. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Viego R Heartbreaker)
- **0.67** spell shield: Spell Shield's spell shield blocks Viego's Spectral Maw. Spell shield for 1.5 s, long enough to use ahead of Spectral Maw. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Viego W Spectral Maw)
- **0.19** range: Sivir's basic attacks reach 300 units farther than Viego's (500 vs 200 attack range). Viego closes the gap with Heartbreaker, Sovereign's Domination, Spectral Maw. (Sivir basic attacks → Viego basic attacks)

#### 6. Zaahen (net +1.50)

- **1.00** cc immunity: Grim Deliverance makes Zaahen immune to Viego's Heartbreaker (airborne, slow). Immune for ?; Heartbreaker takes 0.5 s to land, enough to react. (Zaahen R Grim Deliverance → Viego R Heartbreaker)
- **0.46** cc immunity: Grim Deliverance makes Zaahen immune to Viego's Spectral Maw (stun). Immune for ?; Spectral Maw takes 0.5 s to land, enough to react. (Zaahen R Grim Deliverance → Viego W Spectral Maw)
- **0.25** interrupt: The Darkin Glaive's airborne interrupts Viego's Spectral Maw (charge-up). The Darkin Glaive must land during the charge-up. Viego can release Spectral Maw early instead of charging it fully. (Zaahen Q The Darkin Glaive → Viego W Spectral Maw)
- Watch out: Heartbreaker is displacement immune, ignoring Zaahen's The Darkin Glaive (airborne) during it.

#### 7. Udyr (net +1.47)

- **1.00** cc immunity: Blazing Stampede makes Udyr immune to Viego's Heartbreaker (airborne, slow). Immune for 1.5 s, long enough to use ahead of Heartbreaker. (Udyr E Blazing Stampede → Viego R Heartbreaker)
- **1.00** cc immunity: Blazing Stampede makes Udyr immune to Viego's Spectral Maw (stun). Immune for 1.5 s, long enough to use ahead of Spectral Maw. (Udyr E Blazing Stampede → Viego W Spectral Maw)
- **0.25** interrupt: Blazing Stampede's stun interrupts Viego's Spectral Maw (charge-up). Blazing Stampede must land during the charge-up. Viego can release Spectral Maw early instead of charging it fully. (Udyr E Blazing Stampede → Viego W Spectral Maw)
- Watch out: Viego's basic attacks reach 75 units farther than Udyr's (200 vs 125 attack range).

#### 8. Fiora (net +1.43)

- **1.00** parry: Riposte parries Viego's Heartbreaker and stuns back. Parry for 0.75 s; Heartbreaker takes 0.5 s to land, enough to react. Negating Heartbreaker's immobilizing effect turns Riposte's slow into a stun (2 s). (Fiora W Riposte → Viego R Heartbreaker)
- **0.80** parry: Riposte parries Viego's Spectral Maw and stuns back. Parry for 0.75 s; Spectral Maw takes 0.5 s to land, enough to react. Negating Spectral Maw's immobilizing effect turns Riposte's slow into a stun (2 s). (Fiora W Riposte → Viego W Spectral Maw)
- **0.12** attack speed slow: Riposte cuts Viego's attack speed by 25% for 2 s. 2 s on a 16 s cooldown. (Fiora W Riposte → Viego basic attacks)

#### 9. Evelynn (net +1.38)

- **1.00** untargetable: Last Caress makes Evelynn untargetable, dodging Viego's Heartbreaker. Untargetable for ?; Heartbreaker takes 0.5 s to land, enough to react. (Evelynn R Last Caress → Viego R Heartbreaker)
- **0.46** untargetable: Last Caress makes Evelynn untargetable, dodging Viego's Spectral Maw. Untargetable for ?; Spectral Maw takes 0.5 s to land, enough to react. (Evelynn R Last Caress → Viego W Spectral Maw)
- **0.21** interrupt: Allure's charm interrupts Viego's Spectral Maw (charge-up). Allure must land during the charge-up. Viego can release Spectral Maw early instead of charging it fully. (Evelynn W Allure → Viego W Spectral Maw)
- Watch out: Viego's basic attacks reach 75 units farther than Evelynn's (200 vs 125 attack range).

#### 10. Rek'Sai (net +1.36)

- **1.00** untargetable: Void Rush makes Rek'Sai untargetable, dodging Viego's Heartbreaker. Untargetable for 1.5 s, long enough to use ahead of Heartbreaker. (Rek'Sai R Void Rush → Viego R Heartbreaker)
- **0.46** untargetable: Void Rush makes Rek'Sai untargetable, dodging Viego's Spectral Maw. Untargetable for 1.5 s, long enough to use ahead of Spectral Maw. (Rek'Sai R Void Rush → Viego W Spectral Maw)
- **0.25** interrupt: Unburrow's airborne interrupts Viego's Spectral Maw (charge-up). Unburrow must land during the charge-up. Viego can release Spectral Maw early instead of charging it fully. (Rek'Sai W Unburrow → Viego W Spectral Maw)
- Watch out: Heartbreaker is displacement immune, ignoring Rek'Sai's Unburrow (airborne) during it.

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Nocturne | +1.62 | 1.71 | 0.09 |  |
| 2 | Fizz | +1.60 | 1.68 | 0.08 |  |
| 3 | Maokai | +1.53 | 1.69 | 0.16 |  |
| 4 | Morgana | +1.53 | 1.53 | 0.00 |  |
| 5 | Sivir | +1.53 | 1.53 | 0.00 |  |
| 6 | Zaahen | +1.50 | 1.68 | 0.18 |  |
| 7 | Udyr | +1.47 | 1.56 | 0.09 |  |
| 8 | Fiora | +1.43 | 1.43 | 0.00 |  |
| 9 | Evelynn | +1.38 | 1.44 | 0.06 |  |
| 10 | Rek'Sai | +1.36 | 1.52 | 0.16 |  |
| 11 | Shaco | +1.35 | 1.41 | 0.06 |  |
| 12 | Lissandra | +1.35 | 1.40 | 0.05 |  |
| 13 | Gwen | +1.34 | 1.34 | 0.00 |  |
| 14 | Bard | +1.32 | 1.40 | 0.08 |  |
| 15 | Singed | +1.28 | 1.54 | 0.26 | grounding (Mega Adhesive), grounding (Mega Adhesive) |
| 16 | Kled | +1.28 | 1.52 | 0.24 |  |
| 17 | Vladimir | +1.28 | 1.42 | 0.14 |  |
| 18 | Aurora | +1.26 | 1.26 | 0.00 |  |
| 19 | Xayah | +1.26 | 1.26 | 0.00 |  |
| 20 | Master Yi | +1.24 | 1.58 | 0.34 |  |
| 21 | Sion | +1.23 | 1.52 | 0.29 |  |
| 22 | Alistar | +1.22 | 1.43 | 0.21 |  |
| 23 | Camille | +1.22 | 1.42 | 0.20 |  |
| 24 | Rengar | +1.18 | 1.37 | 0.19 |  |
| 25 | Braum | +1.16 | 1.33 | 0.17 | projectile block (Unbreakable) |
| 26 | Zed | +1.05 | 1.11 | 0.06 |  |
| 27 | Olaf | +1.04 | 1.23 | 0.19 |  |
| 28 | Cassiopeia | +0.94 | 0.94 | 0.00 | grounding (Miasma), grounding (Miasma) |
| 29 | Gangplank | +0.91 | 1.10 | 0.19 |  |
| 30 | Lulu | +0.87 | 0.95 | 0.08 | disarm (Whimsy) |
| 31 | Yasuo | +0.85 | 1.13 | 0.28 | projectile block (Wind Wall) |
| 32 | Milio | +0.84 | 0.91 | 0.07 |  |
| 33 | Yuumi | +0.83 | 1.62 | 0.79 |  |
| 34 | Nilah | +0.80 | 0.88 | 0.08 | attack dodge (Jubilant Veil), attack dodge (Jubilant Veil) |
| 35 | Hwei | +0.80 | 0.87 | 0.07 | dash stop (Grim Visage) |
| 36 | Kayle | +0.80 | 0.80 | 0.00 |  |
| 37 | Teemo | +0.80 | 0.80 | 0.00 | blind (Blinding Dart) |
| 38 | Kalista | +0.78 | 0.97 | 0.19 |  |
| 39 | Rell | +0.77 | 1.01 | 0.24 |  |
| 40 | Jax | +0.77 | 0.86 | 0.09 | attack dodge (Counter Strike), attack dodge (Counter Strike) |
| 41 | Garen | +0.76 | 0.76 | 0.00 |  |
| 42 | Mel | +0.72 | 0.72 | 0.00 | projectile block (Rebuttal) |
| 43 | Viktor | +0.69 | 0.73 | 0.04 |  |
| 44 | Vex | +0.69 | 0.72 | 0.03 |  |
| 45 | Xin Zhao | +0.65 | 0.83 | 0.18 |  |
| 46 | Samira | +0.65 | 0.74 | 0.09 | projectile block (Blade Whirl) |
| 47 | Heimerdinger | +0.61 | 0.61 | 0.00 |  |
| 48 | Malzahar | +0.57 | 1.40 | 0.83 |  |
| 49 | Ahri | +0.56 | 0.60 | 0.04 | dash stop (Charm) |
| 50 | Kayn | +0.55 | 1.49 | 0.94 |  |
| 51 | K'Sante | +0.52 | 0.69 | 0.17 |  |
| 52 | Jinx | +0.52 | 0.56 | 0.04 | dash stop (Flame Chompers!) |
| 53 | Veigar | +0.52 | 0.56 | 0.04 |  |
| 54 | Renata Glasc | +0.45 | 0.52 | 0.07 |  |
| 55 | Thresh | +0.44 | 0.57 | 0.13 |  |
| 56 | Gnar | +0.44 | 0.52 | 0.08 |  |
| 57 | Seraphine | +0.44 | 0.44 | 0.00 |  |
| 58 | Elise | +0.42 | 0.42 | 0.00 |  |
| 59 | Anivia | +0.40 | 0.54 | 0.14 |  |
| 60 | Yone | +0.39 | 0.64 | 0.25 |  |
| 61 | Zilean | +0.39 | 0.39 | 0.00 |  |
| 62 | Brand | +0.35 | 0.35 | 0.00 |  |
| 63 | Kennen | +0.35 | 0.35 | 0.00 |  |
| 64 | Rammus | +0.34 | 0.95 | 0.61 | attack reflect (Defensive Ball Curl) |
| 65 | Amumu | +0.34 | 0.48 | 0.14 |  |
| 66 | Skarner | +0.34 | 0.34 | 0.00 |  |
| 67 | Varus | +0.33 | 0.50 | 0.17 |  |
| 68 | Urgot | +0.33 | 0.42 | 0.09 |  |
| 69 | Annie | +0.33 | 0.33 | 0.00 |  |
| 70 | Warwick | +0.32 | 1.62 | 1.30 |  |
| 71 | Sejuani | +0.32 | 0.56 | 0.24 |  |
| 72 | Vayne | +0.32 | 0.39 | 0.07 |  |
| 73 | Volibear | +0.32 | 0.32 | 0.00 |  |
| 74 | Nasus | +0.31 | 0.50 | 0.19 | attack speed slow (Wither) |
| 75 | Karma | +0.31 | 0.31 | 0.00 |  |
| 76 | Ornn | +0.30 | 0.46 | 0.16 |  |
| 77 | Ashe | +0.30 | 0.30 | 0.00 |  |
| 78 | Soraka | +0.30 | 0.30 | 0.00 |  |
| 79 | Mordekaiser | +0.29 | 0.43 | 0.14 |  |
| 80 | Draven | +0.29 | 0.36 | 0.07 |  |
| 81 | Sona | +0.29 | 0.29 | 0.00 |  |
| 82 | Nami | +0.28 | 0.46 | 0.18 |  |
| 83 | Leona | +0.28 | 0.37 | 0.09 |  |
| 84 | Jayce | +0.27 | 0.34 | 0.07 |  |
| 85 | Aphelios | +0.27 | 0.27 | 0.00 |  |
| 86 | Kai'Sa | +0.27 | 0.27 | 0.00 |  |
| 87 | Shyvana | +0.27 | 0.27 | 0.00 |  |
| 88 | Sett | +0.26 | 0.42 | 0.16 |  |
| 89 | Zoe | +0.26 | 0.33 | 0.07 |  |
| 90 | Kassadin | +0.25 | 0.25 | 0.00 |  |
| 91 | Sylas | +0.23 | 0.33 | 0.10 |  |
| 92 | Swain | +0.23 | 0.30 | 0.07 |  |
| 93 | Nidalee | +0.23 | 0.23 | 0.00 |  |
| 94 | Blitzcrank | +0.22 | 0.59 | 0.37 |  |
| 95 | Cho'Gath | +0.22 | 0.48 | 0.26 |  |
| 96 | Aurelion Sol | +0.22 | 0.43 | 0.21 |  |
| 97 | Irelia | +0.22 | 0.22 | 0.00 |  |
| 98 | Poppy | +0.21 | 0.80 | 0.59 | dash stop (Steadfast Presence) |
| 99 | Tristana | +0.21 | 0.29 | 0.08 |  |
| 100 | Syndra | +0.21 | 0.28 | 0.07 |  |
| 101 | Malphite | +0.20 | 0.49 | 0.29 |  |
| 102 | Lee Sin | +0.20 | 0.34 | 0.14 |  |
| 103 | LeBlanc | +0.20 | 0.20 | 0.00 |  |
| 104 | Taric | +0.20 | 0.20 | 0.00 |  |
| 105 | Aatrox | +0.19 | 0.36 | 0.17 |  |
| 106 | Kindred | +0.19 | 0.19 | 0.00 |  |
| 107 | Twitch | +0.19 | 0.19 | 0.00 |  |
| 108 | Zeri | +0.19 | 0.19 | 0.00 |  |
| 109 | Zac | +0.18 | 0.99 | 0.81 | dash stop (Stretching Strikes) |
| 110 | Riven | +0.18 | 0.44 | 0.26 |  |
| 111 | Bel'Veth | +0.18 | 0.25 | 0.07 |  |
| 112 | Rakan | +0.17 | 0.37 | 0.20 |  |
| 113 | Zyra | +0.17 | 0.33 | 0.16 |  |
| 114 | Yunara | +0.17 | 0.17 | 0.00 |  |
| 115 | Pyke | +0.16 | 0.46 | 0.30 |  |
| 116 | Renekton | +0.16 | 0.25 | 0.09 |  |
| 117 | Senna | +0.16 | 0.16 | 0.00 |  |
| 118 | Ziggs | +0.15 | 0.32 | 0.17 |  |
| 119 | Orianna | +0.15 | 0.23 | 0.08 |  |
| 120 | Corki | +0.14 | 0.14 | 0.00 |  |
| 121 | Ezreal | +0.14 | 0.14 | 0.00 |  |
| 122 | Smolder | +0.14 | 0.14 | 0.00 |  |
| 123 | Neeko | +0.13 | 0.21 | 0.08 |  |
| 124 | Lux | +0.13 | 0.13 | 0.00 |  |
| 125 | Illaoi | +0.12 | 0.21 | 0.09 |  |
| 126 | Darius | +0.11 | 0.18 | 0.07 |  |
| 127 | Trundle | +0.11 | 0.18 | 0.07 |  |
| 128 | Ambessa | +0.11 | 0.17 | 0.06 |  |
| 129 | Kog'Maw | +0.11 | 0.11 | 0.00 |  |
| 130 | Graves | +0.09 | 0.09 | 0.00 |  |
| 131 | Briar | +0.08 | 0.18 | 0.10 |  |
| 132 | Hecarim | +0.08 | 0.16 | 0.08 |  |
| 133 | Azir | +0.07 | 0.23 | 0.16 |  |
| 134 | Shen | +0.06 | 1.02 | 0.96 | attack block (Spirit's Refuge), attack block (Spirit's Refuge) |
| 135 | Yorick | +0.06 | 0.20 | 0.14 |  |
| 136 | Lillia | +0.06 | 0.14 | 0.08 |  |
| 137 | Akali | +0.05 | 0.11 | 0.06 |  |
| 138 | Diana | +0.04 | 0.12 | 0.08 |  |
| 139 | Qiyana | +0.03 | 0.11 | 0.08 |  |
| 140 | Quinn | +0.02 | 0.41 | 0.39 |  |
| 141 | Nautilus | 0.00 | 0.12 | 0.12 |  |
| 142 | Tryndamere | 0.00 | 0.00 | 0.00 |  |
| 143 | Wukong | -0.05 | 0.11 | 0.16 |  |
| 144 | Ekko | -0.06 | 0.00 | 0.06 |  |
| 145 | Talon | -0.06 | 0.00 | 0.06 |  |
| 146 | Kha'Zix | -0.09 | 0.00 | 0.09 |  |
| 147 | Locke | -0.09 | 0.00 | 0.09 |  |
| 148 | Jarvan IV | -0.12 | 0.16 | 0.28 |  |
| 149 | Fiddlesticks | -0.13 | 0.74 | 0.87 |  |
| 150 | Ivern | -0.14 | 0.08 | 0.22 |  |
| 151 | Caitlyn | -0.16 | 0.40 | 0.56 |  |
| 152 | Twisted Fate | -0.17 | 0.53 | 0.70 |  |
| 153 | Gragas | -0.18 | 0.32 | 0.50 |  |
| 154 | Dr. Mundo | -0.19 | 0.00 | 0.19 |  |
| 155 | Rumble | -0.19 | 0.00 | 0.19 |  |
| 156 | Katarina | -0.20 | 0.37 | 0.57 |  |
| 157 | Tahm Kench | -0.25 | 0.59 | 0.84 |  |
| 158 | Vel'Koz | -0.27 | 0.33 | 0.60 |  |
| 159 | Akshan | -0.28 | 0.25 | 0.53 |  |
| 160 | Pantheon | -0.31 | 0.67 | 0.98 |  |
| 161 | Xerath | -0.31 | 0.32 | 0.63 |  |
| 162 | Vi | -0.40 | 0.44 | 0.84 |  |
| 163 | Lucian | -0.42 | 0.14 | 0.56 |  |
| 164 | Miss Fortune | -0.42 | 0.14 | 0.56 |  |
| 165 | Taliyah | -0.44 | 0.66 | 1.10 |  |
| 166 | Jhin | -0.44 | 0.12 | 0.56 |  |
| 167 | Janna | -0.46 | 0.46 | 0.92 |  |
| 168 | Karthus | -0.49 | 0.07 | 0.56 |  |
| 169 | Ryze | -0.60 | 0.10 | 0.70 |  |
| 170 | Galio | -0.70 | 0.55 | 1.25 |  |
| 171 | Nunu & Willump | -0.71 | 0.36 | 1.07 |  |
| 172 | Naafiri | -0.84 | 0.11 | 0.95 |  |

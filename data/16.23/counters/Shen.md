# Counters to Shen (patch 26.23)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Shen: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Shen wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Shen --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Fiora | +0.89 | +1.00 | +1.00 | +1.00 | +0.35 | – | +0.96 |
| 2 | Vayne | +0.85 | +1.00 | +1.00 | +1.00 | +0.14 | +1.00 | +0.51 |
| 3 | K'Sante | +0.84 | +1.00 | +1.00 | +1.00 | +0.19 | – | +0.61 |
| 4 | Udyr | +0.84 | +1.00 | +1.00 | +1.00 | +0.14 | – | +0.62 |
| 5 | Nilah | +0.82 | +1.00 | +1.00 | +1.00 | +0.11 | +1.00 | +0.04 |
| 6 | Teemo | +0.81 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | +0.07 |
| 7 | Yorick | +0.81 | +1.00 | +1.00 | +1.00 | +0.02 | – | +0.50 |
| 8 | Nasus | +0.81 | +1.00 | +1.00 | +1.00 | −0.01 | – | +0.56 |
| 9 | Kalista | +0.80 | +1.00 | +1.00 | +1.00 | +0.05 | +1.00 | −0.07 |
| 10 | Poppy | +0.80 | +1.00 | +1.00 | +1.00 | +0.10 | – | +0.17 |
| 11 | Corki | +0.80 | +1.00 | +1.00 | +1.00 | +0.02 | +1.00 | −0.06 |
| 12 | Ashe | +0.80 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.07 |
| 13 | Lulu | +0.80 | +1.00 | +1.00 | +1.00 | +0.03 | +1.00 | −0.13 |
| 14 | Kog'Maw | +0.80 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | −0.19 |
| 15 | Orianna | +0.80 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | −0.06 |
| 16 | Twisted Fate | +0.79 | +1.00 | +1.00 | +1.00 | +0.02 | +1.00 | −0.19 |
| 17 | Yasuo | +0.79 | +1.00 | +1.00 | +1.00 | −0.00 | – | +0.27 |
| 18 | Rek'Sai | +0.79 | +1.00 | +1.00 | +1.00 | +0.03 | – | +0.16 |
| 19 | Sivir | +0.79 | +1.00 | +1.00 | +1.00 | −0.00 | +1.00 | −0.26 |
| 20 | Quinn | +0.79 | +1.00 | +1.00 | +1.00 | +0.03 | +1.00 | −0.37 |
| 21 | Neeko | +0.78 | +1.00 | +1.00 | +0.96 | +0.00 | +1.00 | −0.15 |
| 22 | Milio | +0.78 | +1.00 | +0.95 | +0.93 | +0.09 | +0.97 | +0.00 |
| 23 | Graves | +0.78 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | −0.46 |
| 24 | Xin Zhao | +0.78 | +1.00 | +1.00 | +1.00 | +0.04 | – | −0.07 |
| 25 | Mordekaiser | +0.78 | +1.00 | +1.00 | +1.00 | +0.00 | – | +0.05 |
| 26 | Gwen | +0.78 | +1.00 | +1.00 | +1.00 | −0.05 | – | +0.19 |
| 27 | Trundle | +0.78 | +1.00 | +1.00 | +1.00 | −0.13 | – | +0.43 |
| 28 | Warwick | +0.78 | +1.00 | +1.00 | +1.00 | −0.02 | – | +0.08 |
| 29 | Xayah | +0.78 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | −0.39 |
| 30 | Garen | +0.78 | +1.00 | +1.00 | +1.00 | +0.02 | – | −0.05 |
| 31 | Shyvana | +0.78 | +1.00 | +1.00 | +1.00 | +0.03 | – | −0.06 |
| 32 | Darius | +0.78 | +1.00 | +1.00 | +1.00 | +0.07 | – | −0.20 |
| 33 | Dr. Mundo | +0.78 | +1.00 | +1.00 | +1.00 | −0.06 | – | +0.19 |
| 34 | Bel'Veth | +0.77 | +1.00 | +1.00 | +1.00 | +0.11 | – | −0.38 |
| 35 | Olaf | +0.77 | +1.00 | +1.00 | +1.00 | −0.07 | – | +0.12 |
| 36 | Viego | +0.77 | +1.00 | +1.00 | +1.00 | −0.00 | – | −0.12 |
| 37 | Jax | +0.77 | +1.00 | +1.00 | +1.00 | −0.10 | – | +0.14 |
| 38 | Lee Sin | +0.77 | +1.00 | +1.00 | +1.00 | −0.07 | – | +0.05 |
| 39 | Irelia | +0.77 | +1.00 | +1.00 | +1.00 | −0.01 | – | −0.15 |
| 40 | Zaahen | +0.77 | +1.00 | +1.00 | +1.00 | −0.10 | – | +0.08 |
| 41 | Aatrox | +0.77 | +1.00 | +1.00 | +1.00 | −0.01 | – | −0.18 |
| 42 | Smolder | +0.76 | +1.00 | +1.00 | +1.00 | −0.10 | +1.00 | −0.42 |
| 43 | Volibear | +0.76 | +1.00 | +1.00 | +1.00 | −0.13 | – | +0.15 |
| 44 | Tryndamere | +0.76 | +1.00 | +1.00 | +1.00 | −0.15 | – | +0.15 |
| 45 | Kled | +0.76 | +1.00 | +1.00 | +1.00 | −0.12 | – | +0.01 |
| 46 | Illaoi | +0.76 | +1.00 | +0.95 | +1.00 | −0.02 | – | −0.05 |
| 47 | Aphelios | +0.76 | +1.00 | +1.00 | +1.00 | −0.12 | +1.00 | −0.50 |
| 48 | Wukong | +0.75 | +1.00 | +1.00 | +1.00 | −0.12 | – | −0.23 |
| 49 | Zac | +0.74 | +1.00 | +1.00 | +1.00 | −0.29 | – | +0.20 |
| 50 | Jinx | +0.73 | +1.00 | +0.99 | +0.76 | −0.02 | +0.99 | −0.24 |
| 51 | Cho'Gath | +0.72 | +1.00 | +1.00 | +0.83 | −0.06 | – | −0.22 |
| 52 | Thresh | +0.69 | +1.00 | +1.00 | +0.43 | +0.03 | +1.00 | −0.05 |
| 53 | Ezreal | +0.68 | +1.00 | +1.00 | +0.46 | −0.00 | +1.00 | −0.18 |
| 54 | Lillia | +0.67 | +0.52 | +1.00 | +1.00 | −0.08 | +1.00 | +0.13 |
| 55 | Master Yi | +0.63 | +1.00 | +1.00 | +0.00 | −0.04 | +1.00 | +0.69 |
| 56 | Rakan | +0.61 | +1.00 | +1.00 | +0.00 | +0.02 | +1.00 | +0.22 |
| 57 | Kayle | +0.60 | +1.00 | +1.00 | +0.00 | +0.09 | +1.00 | −0.16 |
| 58 | Ivern | +0.59 | +1.00 | +0.72 | +0.65 | +0.00 | +0.42 | −0.18 |
| 59 | Camille | +0.57 | +1.00 | +1.00 | +0.00 | −0.04 | – | +0.30 |
| 60 | Gangplank | +0.52 | +0.00 | +1.00 | +1.00 | +0.01 | – | +0.36 |
| 61 | Morgana | +0.42 | +0.60 | +0.54 | +0.44 | +0.06 | +0.51 | −0.25 |
| 62 | Gnar | +0.40 | +1.00 | +1.00 | −1.00 | −0.02 | +1.00 | +0.00 |
| 63 | Varus | +0.39 | +1.00 | +1.00 | −1.00 | −0.04 | +1.00 | −0.12 |
| 64 | Karma | +0.35 | +0.43 | +0.65 | +0.09 | +0.03 | +0.68 | −0.15 |
| 65 | Malphite | +0.35 | +1.00 | +1.00 | −1.00 | +0.02 | – | +0.20 |
| 66 | Sett | +0.34 | +1.00 | +1.00 | −1.00 | +0.01 | – | +0.10 |
| 67 | Zilean | +0.30 | −1.00 | +1.00 | +1.00 | +0.08 | +1.00 | −0.17 |
| 68 | Senna | +0.30 | +0.36 | +0.38 | +0.36 | +0.05 | +0.38 | −0.11 |
| 69 | Taric | +0.30 | +0.46 | +0.36 | +0.37 | −0.07 | – | +0.03 |
| 70 | Rumble | +0.28 | +0.89 | +1.00 | −1.00 | −0.10 | – | −0.00 |
| 71 | Janna | +0.28 | +0.39 | +0.11 | +0.29 | +0.04 | +1.00 | −0.11 |
| 72 | Braum | +0.27 | −0.01 | +1.00 | −0.01 | +0.00 | – | +0.04 |
| 73 | Sion | +0.25 | +0.00 | +1.00 | −0.08 | −0.09 | – | +0.15 |
| 74 | Heimerdinger | +0.23 | −0.02 | +0.07 | +1.00 | +0.04 | +0.12 | −0.03 |
| 75 | Samira | +0.11 | +0.55 | +0.00 | +0.00 | −0.03 | +0.00 | −0.38 |
| 76 | Swain | +0.10 | +0.15 | +0.15 | +0.09 | +0.03 | +0.15 | −0.18 |
| 77 | Hwei | +0.07 | +0.11 | +0.22 | −0.07 | +0.00 | +0.07 | −0.05 |
| 78 | Yunara | +0.07 | −1.00 | +1.00 | −0.09 | +0.01 | +1.00 | −0.33 |
| 79 | Jhin | +0.04 | +0.97 | −1.00 | +0.00 | −0.06 | +0.66 | −0.20 |
| 80 | Soraka | +0.03 | −0.04 | +0.09 | +0.10 | +0.03 | +0.03 | −0.11 |
| 81 | Ornn | +0.03 | +0.10 | +0.02 | +0.00 | +0.01 | – | −0.05 |
| 82 | Syndra | +0.01 | +0.01 | +0.08 | −0.08 | +0.04 | +0.07 | −0.28 |
| 83 | Elise | +0.00 | +0.94 | −0.03 | −1.00 | −0.02 | −0.16 | −0.18 |
| 84 | Nami | −0.00 | +0.13 | +0.04 | −0.13 | −0.01 | −0.07 | −0.22 |
| 85 | Viktor | −0.00 | +0.05 | −0.01 | +0.04 | −0.04 | −0.07 | −0.16 |
| 86 | Lux | −0.01 | +0.02 | +0.07 | −0.10 | −0.04 | +0.04 | −0.14 |
| 87 | Bard | −0.02 | −0.01 | −0.03 | −0.03 | −0.05 | +0.04 | −0.08 |
| 88 | Anivia | −0.03 | −0.07 | −0.07 | +0.12 | −0.03 | +0.01 | −0.22 |
| 89 | Veigar | −0.04 | −0.07 | −0.01 | −0.03 | +0.03 | −0.05 | −0.15 |
| 90 | Zyra | −0.04 | −0.05 | +0.02 | −0.02 | −0.11 | +0.00 | −0.17 |
| 91 | Renekton | −0.04 | −0.02 | −0.03 | +0.00 | −0.09 | – | −0.17 |
| 92 | Tahm Kench | −0.05 | −0.01 | −0.09 | −0.08 | −0.03 | – | −0.06 |
| 93 | Singed | −0.06 | −0.03 | −0.08 | −0.00 | −0.14 | – | −0.04 |
| 94 | Vex | −0.06 | −0.14 | +0.01 | −0.16 | +0.02 | −0.08 | +0.12 |
| 95 | Kennen | −0.07 | +0.04 | +0.55 | −1.00 | −0.15 | +0.10 | −0.01 |
| 96 | Aurora | −0.09 | −1.00 | +1.00 | −1.00 | +0.01 | +1.00 | +0.06 |
| 97 | Yone | −0.10 | +1.00 | −0.53 | −1.00 | −0.01 | – | −0.12 |
| 98 | Draven | −0.11 | +1.00 | −1.00 | −1.00 | +0.01 | +1.00 | −0.28 |
| 99 | Leona | −0.20 | −0.05 | −0.14 | −0.56 | −0.08 | – | −0.13 |
| 100 | Sona | −0.20 | +0.02 | −0.04 | −1.00 | +0.01 | +0.07 | −0.14 |
| 101 | Ambessa | −0.21 | −1.00 | +1.00 | −1.00 | +0.04 | – | +0.16 |
| 102 | Jarvan IV | −0.21 | −1.00 | +1.00 | −1.00 | −0.01 | – | +0.17 |
| 103 | Zoe | −0.26 | −0.08 | −0.10 | −1.00 | −0.01 | −0.08 | −0.24 |
| 104 | Caitlyn | −0.31 | −1.00 | +1.00 | −1.00 | −0.01 | −1.00 | −0.25 |
| 105 | Gragas | −0.32 | −0.24 | −0.13 | −1.00 | −0.03 | – | +0.11 |
| 106 | Kayn | −0.35 | −1.00 | +0.57 | −1.00 | −0.08 | – | +0.02 |
| 107 | Karthus | −0.38 | −0.22 | −0.32 | −0.61 | −0.10 | −1.00 | −0.18 |
| 108 | Lissandra | −0.40 | −0.58 | −0.20 | −1.00 | +0.08 | −0.15 | −0.05 |
| 109 | Malzahar | −0.44 | −0.20 | −0.52 | −1.00 | +0.01 | −0.54 | −0.17 |
| 110 | Akali | −0.51 | −0.97 | −0.08 | −0.94 | −0.03 | – | −0.03 |
| 111 | Fiddlesticks | −0.51 | −0.63 | −0.16 | −1.00 | −0.11 | −1.00 | +0.09 |
| 112 | Diana | −0.51 | −1.00 | +0.00 | −1.00 | −0.04 | – | −0.15 |
| 113 | Vel'Koz | −0.54 | +0.02 | −1.00 | −0.98 | +0.03 | −1.00 | −0.10 |
| 114 | Brand | −0.56 | +0.07 | −1.00 | −1.00 | −0.10 | −1.00 | −0.26 |
| 115 | Kindred | −0.56 | −1.00 | +0.00 | −1.00 | −0.05 | −1.00 | −0.11 |
| 116 | Twitch | −0.57 | +0.00 | −1.00 | −1.00 | −0.03 | −1.00 | −0.26 |
| 117 | Mel | −0.58 | −0.07 | −1.00 | −1.00 | +0.02 | −1.00 | −0.27 |
| 118 | Cassiopeia | −0.58 | −0.13 | −1.00 | −1.00 | +0.02 | −1.00 | −0.10 |
| 119 | Lucian | −0.60 | −1.00 | −1.00 | −1.00 | −0.00 | +1.00 | +0.03 |
| 120 | Zeri | −0.61 | −1.00 | −1.00 | −1.00 | −0.09 | +1.00 | +0.04 |
| 121 | Tristana | −0.64 | −1.00 | −1.00 | −1.00 | −0.10 | +1.00 | −0.44 |
| 122 | Rell | −0.64 | −1.00 | −1.00 | −1.00 | +0.05 | +0.55 | +0.00 |
| 123 | Maokai | −0.66 | −1.00 | −0.59 | −1.00 | +0.01 | – | +0.07 |
| 124 | Urgot | −0.67 | −0.48 | −1.00 | −1.00 | +0.10 | −1.00 | −0.29 |
| 125 | Briar | −0.73 | −0.87 | −0.87 | −0.86 | −0.26 | – | −0.24 |
| 126 | Ahri | −0.74 | −1.00 | −1.00 | −1.00 | +0.10 | −0.54 | +0.05 |
| 127 | Rengar | −0.74 | −1.00 | −1.00 | −1.00 | +0.20 | – | +0.14 |
| 128 | Aurelion Sol | −0.75 | −1.00 | −1.00 | −1.00 | +0.32 | −1.00 | −0.03 |
| 129 | Nocturne | −0.77 | −1.00 | −1.00 | −1.00 | +0.01 | – | +0.17 |
| 130 | Galio | −0.77 | −1.00 | −1.00 | −1.00 | −0.00 | – | +0.09 |
| 131 | Kassadin | −0.78 | −1.00 | −1.00 | −1.00 | −0.04 | – | +0.13 |
| 132 | Amumu | −0.78 | −1.00 | −1.00 | −1.00 | −0.06 | – | +0.15 |
| 133 | Nunu & Willump | −0.78 | −1.00 | −1.00 | −1.00 | −0.00 | – | −0.03 |
| 134 | Alistar | −0.78 | −1.00 | −1.00 | −1.00 | −0.04 | – | +0.06 |
| 135 | Evelynn | −0.78 | −1.00 | −1.00 | −1.00 | +0.07 | – | −0.28 |
| 136 | Hecarim | −0.78 | −1.00 | −1.00 | −1.00 | +0.03 | – | −0.19 |
| 137 | Riven | −0.78 | −1.00 | −1.00 | −1.00 | −0.02 | – | −0.05 |
| 138 | Sejuani | −0.79 | −1.00 | −1.00 | −1.00 | −0.05 | – | −0.01 |
| 139 | Jayce | −0.79 | −1.00 | −1.00 | −1.00 | −0.06 | – | +0.02 |
| 140 | Zed | −0.79 | −1.00 | −1.00 | −1.00 | −0.10 | – | +0.14 |
| 141 | Sylas | −0.79 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.15 |
| 142 | Kha'Zix | −0.79 | −1.00 | −1.00 | −1.00 | −0.15 | – | +0.27 |
| 143 | Naafiri | −0.79 | −1.00 | −1.00 | −1.00 | −0.04 | – | −0.10 |
| 144 | Pantheon | −0.79 | −1.00 | −1.00 | −1.00 | −0.00 | – | −0.25 |
| 145 | Blitzcrank | −0.80 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | +0.01 |
| 146 | Fizz | −0.80 | −1.00 | −1.00 | −1.00 | −0.07 | – | −0.16 |
| 147 | Annie | −0.80 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.11 |
| 148 | Locke | −0.80 | −1.00 | −1.00 | −1.00 | −0.12 | – | −0.02 |
| 149 | Ziggs | −0.80 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.12 |
| 150 | Taliyah | −0.80 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.18 |
| 151 | Nautilus | −0.80 | −1.00 | −1.00 | −1.00 | +0.00 | −1.00 | −0.05 |
| 152 | Rammus | −0.80 | −1.00 | −1.00 | −1.00 | −0.13 | – | −0.05 |
| 153 | Shaco | −0.81 | −1.00 | −1.00 | −1.00 | −0.15 | – | −0.09 |
| 154 | Akshan | −0.81 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.24 |
| 155 | Xerath | −0.81 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | −0.08 |
| 156 | Qiyana | −0.81 | −1.00 | −1.00 | −1.00 | −0.11 | – | −0.24 |
| 157 | Skarner | −0.81 | −1.00 | −1.00 | −1.00 | −0.13 | – | −0.20 |
| 158 | Azir | −0.81 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −0.23 |
| 159 | Ekko | −0.81 | −1.00 | −1.00 | −1.00 | −0.17 | – | −0.12 |
| 160 | Katarina | −0.81 | −1.00 | −1.00 | −1.00 | −0.13 | – | −0.23 |
| 161 | Vi | −0.81 | −1.00 | −1.00 | −1.00 | −0.18 | – | −0.09 |
| 162 | Talon | −0.81 | −1.00 | −1.00 | −1.00 | −0.17 | – | −0.11 |
| 163 | Seraphine | −0.81 | −1.00 | −1.00 | −1.00 | −0.02 | −1.00 | −0.23 |
| 164 | Miss Fortune | −0.82 | −1.00 | −1.00 | −1.00 | +0.00 | −1.00 | −0.31 |
| 165 | LeBlanc | −0.82 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | −0.28 |
| 166 | Yuumi | −0.82 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | −0.33 |
| 167 | Renata Glasc | −0.82 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | −0.59 |
| 168 | Pyke | −0.82 | −1.00 | −1.00 | −1.00 | −0.13 | – | −0.46 |
| 169 | Ryze | −0.83 | −1.00 | −1.00 | −1.00 | −0.08 | −1.00 | −0.45 |
| 170 | Nidalee | −0.83 | −1.00 | −1.00 | −1.00 | −0.11 | −1.00 | −0.35 |
| 171 | Vladimir | −0.85 | −1.00 | −1.00 | −1.00 | −0.26 | −1.00 | −0.13 |
| 172 | Kai'Sa | −0.85 | −1.00 | −1.00 | −1.00 | −0.17 | −1.00 | −0.41 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Shen's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Shen's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Shen` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Maokai (net +1.28)

- **1.00** untargetable: Twisted Advance makes Maokai untargetable, dodging Shen's Shadow Dash. Untargetable for 1.4 s; Shadow Dash takes 0.38 s to land, enough to react. (Maokai W Twisted Advance → Shen E Shadow Dash)
- **0.45** interrupt: Bramble Smash's airborne interrupts Shen's Stand United (movement channel). Bramble Smash must land during the channel. (Maokai Q Bramble Smash → Shen R Stand United)
- **0.19** untargetable: Twisted Advance makes Maokai untargetable, dodging Shen's Twilight Assault. Untargetable for 1.4 s; Twilight Assault lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. (Maokai W Twisted Advance → Shen Q Twilight Assault)
- Watch out: Spirit's Refuge blocks Maokai's basic attacks (with Sap Magic).

#### 2. Nocturne (net +1.11)

- **0.90** spell shield: Shroud of Darkness's spell shield blocks Shen's Shadow Dash. Spell shield for 1.5 s, long enough to use ahead of Shadow Dash. A spell shield blocks only the first enemy ability that reaches it. (Nocturne W Shroud of Darkness → Shen E Shadow Dash)
- **0.45** interrupt: Unspeakable Horror's fear interrupts Shen's Stand United (movement channel). Unspeakable Horror must land during the channel. (Nocturne E Unspeakable Horror → Shen R Stand United)
- **0.29** spell shield: Shroud of Darkness's spell shield blocks Shen's Twilight Assault. Spell shield for 1.5 s, long enough to use ahead of Twilight Assault. A spell shield blocks only the first enemy ability that reaches it. (Nocturne W Shroud of Darkness → Shen Q Twilight Assault)
- Watch out: Spirit's Refuge blocks Nocturne's basic attacks (with Umbra Blades).

#### 3. Cassiopeia (net +1.08)

- **0.48** grounding: Miasma grounds Shen, who then can't cast Shadow Dash. Grounded while in the area; 16 s cooldown. (Cassiopeia W Miasma → Shen E Shadow Dash)
- **0.45** interrupt: Petrifying Gaze's stun interrupts Shen's Stand United (movement channel). Petrifying Gaze must land during the channel. (Cassiopeia R Petrifying Gaze → Shen R Stand United)
- **0.43** grounding: Miasma grounds Shen, who then can't cast Stand United. Grounded while in the area; 16 s cooldown. (Cassiopeia W Miasma → Shen R Stand United)
- Watch out: Spirit's Refuge blocks Cassiopeia's basic attacks.

#### 4. Rell (net +1.07)

- **0.45** interrupt: Ferromancy: Crash Down's airborne interrupts Shen's Stand United (movement channel). Ferromancy: Crash Down must land during the channel. (Rell W Ferromancy: Crash Down → Shen R Stand United)
- **0.45** interrupt: Ferromancy: Mount Up's airborne interrupts Shen's Stand United (movement channel). Ferromancy: Mount Up must land during the channel. (Rell W Ferromancy: Mount Up → Shen R Stand United)
- **0.45** interrupt: Full Tilt's stun interrupts Shen's Stand United (movement channel). Full Tilt must land during the channel. (Rell E Full Tilt → Shen R Stand United)
- Watch out: Spirit's Refuge blocks Rell's Ferromancy: Mount Up, an empowered attack.

#### 5. Malzahar (net +1.07)

- **0.50** cc immunity: Void Shift makes Malzahar immune to Shen's Shadow Dash (taunt). Void Shift is up on its own and ends on the first damage or crowd control it takes. (Malzahar I Void Shift → Shen E Shadow Dash)
- **0.45** interrupt: Call of the Void's silence interrupts Shen's Stand United (movement channel). Call of the Void must land during the channel. (Malzahar Q Call of the Void → Shen R Stand United)
- **0.45** interrupt: Nether Grasp's suppression interrupts Shen's Stand United (movement channel). Nether Grasp must land during the channel. (Malzahar R Nether Grasp → Shen R Stand United)
- Watch out: Shadow Dash's taunt interrupts Malzahar's Nether Grasp (normal channel).

#### 6. Sejuani (net +1.02)

- **0.45** interrupt: Arctic Assault's airborne interrupts Shen's Stand United (movement channel). Arctic Assault must land during the channel. (Sejuani Q Arctic Assault → Shen R Stand United)
- **0.45** interrupt: Glacial Prison's stun interrupts Shen's Stand United (movement channel). Glacial Prison must land during the channel. (Sejuani R Glacial Prison → Shen R Stand United)
- **0.45** interrupt: Permafrost's airborne interrupts Shen's Stand United (movement channel). Permafrost must land during the channel. (Sejuani E Permafrost → Shen R Stand United)
- Watch out: Spirit's Refuge blocks Sejuani's basic attacks (with Fury of the North).

#### 7. Lulu (net +0.96)

- **0.45** interrupt: Whimsy's polymorph interrupts Shen's Stand United (movement channel). Whimsy must land during the channel. (Lulu W Whimsy → Shen R Stand United)
- **0.45** interrupt: Wild Growth's airborne interrupts Shen's Stand United (movement channel). Wild Growth must land during the channel. (Lulu R Wild Growth → Shen R Stand United)
- **0.36** disarm: Whimsy disarms Shen for 2 s: no basic attacks. Disarm for 2 s on a 18 s cooldown. (Lulu W Whimsy → Shen basic attacks)
- Watch out: Spirit's Refuge blocks Lulu's basic attacks (with Pix, Faerie Companion).

#### 8. K'Sante (net +0.92)

- **0.45** interrupt: All Out's airborne interrupts Shen's Stand United (movement channel). All Out must land during the channel. (K'Sante R All Out → Shen R Stand United)
- **0.45** interrupt: Ntofo Strikes's airborne interrupts Shen's Stand United (movement channel). Ntofo Strikes must land during the channel. (K'Sante Q Ntofo Strikes → Shen R Stand United)
- **0.45** interrupt: Path Maker's airborne interrupts Shen's Stand United (movement channel). Path Maker must land during the channel. (K'Sante W Path Maker → Shen R Stand United)
- Watch out: Spirit's Refuge blocks K'Sante's basic attacks (with Dauntless Instinct).

#### 9. Singed (net +0.89)

- **0.49** grounding: Mega Adhesive grounds Shen, who then can't cast Shadow Dash. Grounded while in the area; 13 s cooldown. (Singed W Mega Adhesive → Shen E Shadow Dash)
- **0.45** interrupt: Fling's airborne interrupts Shen's Stand United (movement channel). Fling must land during the channel. (Singed E Fling → Shen R Stand United)
- **0.44** grounding: Mega Adhesive grounds Shen, who then can't cast Stand United. Grounded while in the area; 13 s cooldown. (Singed W Mega Adhesive → Shen R Stand United)
- Watch out: Spirit's Refuge blocks Singed's basic attacks.

#### 10. Heimerdinger (net +0.88)

- **0.45** interrupt: CH-2 Electron Storm Grenade's stun interrupts Shen's Stand United (movement channel). CH-2 Electron Storm Grenade must land during the channel. (Heimerdinger E CH-2 Electron Storm Grenade → Shen R Stand United)
- **0.45** interrupt: CH-3X Lightning Grenade's stun interrupts Shen's Stand United (movement channel). CH-3X Lightning Grenade must land during the channel. (Heimerdinger E CH-3X Lightning Grenade → Shen R Stand United)
- **0.13** range: Heimerdinger's basic attacks reach 425 units farther than Shen's (550 vs 125 attack range). Shen closes the gap with Shadow Dash, Stand United. (Heimerdinger basic attacks → Shen basic attacks)
- Watch out: Spirit's Refuge blocks Heimerdinger's basic attacks.

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Maokai | +1.28 | 1.55 | 0.27 |  |
| 2 | Nocturne | +1.11 | 1.50 | 0.39 |  |
| 3 | Cassiopeia | +1.08 | 1.30 | 0.22 | grounding (Miasma), grounding (Miasma) |
| 4 | Rell | +1.07 | 2.25 | 1.18 |  |
| 5 | Malzahar | +1.07 | 1.69 | 0.62 |  |
| 6 | Sejuani | +1.02 | 1.35 | 0.33 |  |
| 7 | Lulu | +0.96 | 1.32 | 0.36 |  |
| 8 | K'Sante | +0.92 | 1.35 | 0.43 |  |
| 9 | Singed | +0.89 | 1.16 | 0.27 | grounding (Mega Adhesive), grounding (Mega Adhesive) |
| 10 | Heimerdinger | +0.88 | 1.08 | 0.20 |  |
| 11 | Viktor | +0.85 | 1.34 | 0.49 | dash stop (Gravity Field) |
| 12 | Milio | +0.83 | 1.22 | 0.39 |  |
| 13 | Nami | +0.83 | 1.05 | 0.22 |  |
| 14 | Anivia | +0.82 | 1.06 | 0.24 |  |
| 15 | Kled | +0.80 | 1.22 | 0.42 |  |
| 16 | Seraphine | +0.80 | 1.09 | 0.29 |  |
| 17 | Sion | +0.79 | 1.19 | 0.40 |  |
| 18 | Thresh | +0.79 | 1.03 | 0.24 |  |
| 19 | Taliyah | +0.78 | 1.53 | 0.75 |  |
| 20 | Alistar | +0.78 | 1.30 | 0.52 |  |
| 21 | Gnar | +0.78 | 1.12 | 0.34 |  |
| 22 | Fizz | +0.77 | 1.56 | 0.79 |  |
| 23 | Renata Glasc | +0.77 | 1.16 | 0.39 |  |
| 24 | Aurelion Sol | +0.75 | 1.05 | 0.30 |  |
| 25 | Amumu | +0.75 | 1.02 | 0.27 |  |
| 26 | Braum | +0.74 | 1.07 | 0.33 |  |
| 27 | Vladimir | +0.73 | 1.03 | 0.30 |  |
| 28 | Rammus | +0.72 | 1.28 | 0.56 |  |
| 29 | Lissandra | +0.72 | 0.94 | 0.22 |  |
| 30 | Morgana | +0.71 | 0.95 | 0.24 |  |
| 31 | Zaahen | +0.70 | 1.40 | 0.70 |  |
| 32 | Rakan | +0.69 | 0.98 | 0.29 |  |
| 33 | Sivir | +0.66 | 1.17 | 0.51 |  |
| 34 | Poppy | +0.66 | 1.13 | 0.47 | dash stop (Steadfast Presence) |
| 35 | Rek'Sai | +0.66 | 1.03 | 0.37 |  |
| 36 | Hwei | +0.65 | 0.88 | 0.23 | dash stop (Grim Visage) |
| 37 | Camille | +0.63 | 1.18 | 0.55 |  |
| 38 | Ornn | +0.63 | 0.90 | 0.27 |  |
| 39 | Urgot | +0.62 | 1.00 | 0.38 |  |
| 40 | Blitzcrank | +0.61 | 1.35 | 0.74 |  |
| 41 | Yasuo | +0.61 | 1.03 | 0.42 |  |
| 42 | Bard | +0.61 | 1.00 | 0.39 |  |
| 43 | Cho'Gath | +0.61 | 0.90 | 0.29 |  |
| 44 | Leona | +0.61 | 0.90 | 0.29 |  |
| 45 | Ahri | +0.61 | 0.83 | 0.22 | dash stop (Charm) |
| 46 | Veigar | +0.58 | 0.82 | 0.24 | dash stop (Event Horizon) |
| 47 | Tahm Kench | +0.56 | 1.35 | 0.79 |  |
| 48 | Yone | +0.56 | 1.02 | 0.46 |  |
| 49 | Vex | +0.56 | 0.83 | 0.27 |  |
| 50 | Mordekaiser | +0.54 | 0.87 | 0.33 |  |
| 51 | Udyr | +0.53 | 1.25 | 0.72 |  |
| 52 | Yuumi | +0.51 | 1.35 | 0.84 |  |
| 53 | Riven | +0.51 | 0.90 | 0.39 |  |
| 54 | Teemo | +0.51 | 0.87 | 0.36 | blind (Blinding Dart) |
| 55 | Galio | +0.49 | 1.35 | 0.86 |  |
| 56 | Sett | +0.49 | 0.90 | 0.41 |  |
| 57 | Pyke | +0.46 | 0.90 | 0.44 |  |
| 58 | Fiora | +0.45 | 0.98 | 0.53 |  |
| 59 | Gwen | +0.45 | 0.81 | 0.36 |  |
| 60 | Kalista | +0.43 | 0.86 | 0.43 |  |
| 61 | Xayah | +0.43 | 0.82 | 0.39 |  |
| 62 | Aurora | +0.42 | 0.71 | 0.29 |  |
| 63 | Zac | +0.40 | 1.63 | 1.23 | dash stop (Stretching Strikes) |
| 64 | Nilah | +0.40 | 1.00 | 0.60 |  |
| 65 | Evelynn | +0.40 | 0.99 | 0.59 |  |
| 66 | Jinx | +0.40 | 0.69 | 0.29 | dash stop (Flame Chompers!) |
| 67 | Janna | +0.38 | 1.14 | 0.76 |  |
| 68 | Annie | +0.38 | 0.60 | 0.22 |  |
| 69 | Brand | +0.38 | 0.60 | 0.22 |  |
| 70 | Neeko | +0.38 | 0.60 | 0.22 |  |
| 71 | Syndra | +0.38 | 0.60 | 0.22 |  |
| 72 | Swain | +0.38 | 0.59 | 0.21 |  |
| 73 | Zyra | +0.37 | 0.61 | 0.24 |  |
| 74 | Fiddlesticks | +0.36 | 1.03 | 0.67 |  |
| 75 | Orianna | +0.36 | 0.63 | 0.27 |  |
| 76 | Soraka | +0.36 | 0.63 | 0.27 |  |
| 77 | Ziggs | +0.36 | 0.63 | 0.27 |  |
| 78 | Kennen | +0.35 | 0.64 | 0.29 |  |
| 79 | Zilean | +0.34 | 0.67 | 0.33 |  |
| 80 | Zoe | +0.34 | 0.67 | 0.33 |  |
| 81 | Ashe | +0.33 | 0.69 | 0.36 |  |
| 82 | Xin Zhao | +0.32 | 1.04 | 0.72 |  |
| 83 | Kayn | +0.30 | 0.99 | 0.69 |  |
| 84 | Sona | +0.30 | 0.72 | 0.42 |  |
| 85 | Lillia | +0.30 | 0.52 | 0.22 |  |
| 86 | Gragas | +0.27 | 0.90 | 0.63 |  |
| 87 | Gangplank | +0.25 | 0.69 | 0.44 |  |
| 88 | Zed | +0.23 | 0.52 | 0.29 |  |
| 89 | Elise | +0.22 | 0.67 | 0.45 |  |
| 90 | Tristana | +0.21 | 0.69 | 0.48 |  |
| 91 | Ambessa | +0.20 | 0.45 | 0.25 |  |
| 92 | Jax | +0.18 | 0.74 | 0.56 | attack dodge (Counter Strike) |
| 93 | Skarner | +0.18 | 0.51 | 0.33 |  |
| 94 | Diana | +0.18 | 0.45 | 0.27 |  |
| 95 | Lee Sin | +0.18 | 0.45 | 0.27 |  |
| 96 | Jayce | +0.16 | 0.65 | 0.49 |  |
| 97 | Shyvana | +0.16 | 0.45 | 0.29 |  |
| 98 | Sylas | +0.16 | 0.45 | 0.29 |  |
| 99 | Malphite | +0.15 | 0.70 | 0.55 |  |
| 100 | Qiyana | +0.15 | 0.45 | 0.30 |  |
| 101 | Garen | +0.13 | 0.76 | 0.63 |  |
| 102 | Vayne | +0.13 | 0.74 | 0.61 |  |
| 103 | Quinn | +0.13 | 0.71 | 0.58 |  |
| 104 | Olaf | +0.12 | 0.51 | 0.39 |  |
| 105 | Nautilus | +0.12 | 0.45 | 0.33 |  |
| 106 | Draven | +0.11 | 0.69 | 0.58 |  |
| 107 | Jarvan IV | +0.09 | 0.45 | 0.36 |  |
| 108 | Rengar | +0.08 | 0.83 | 0.75 |  |
| 109 | Vel'Koz | +0.08 | 0.63 | 0.55 |  |
| 110 | Kayle | +0.08 | 0.53 | 0.45 |  |
| 111 | Kassadin | +0.07 | 0.45 | 0.38 |  |
| 112 | Aatrox | +0.06 | 0.45 | 0.39 |  |
| 113 | Taric | +0.06 | 0.45 | 0.39 |  |
| 114 | Master Yi | +0.05 | 0.88 | 0.83 |  |
| 115 | Xerath | +0.04 | 0.63 | 0.59 |  |
| 116 | Azir | +0.03 | 0.63 | 0.60 |  |
| 117 | Shaco | +0.02 | 0.99 | 0.97 |  |
| 118 | Mel | -0.02 | 0.25 | 0.27 |  |
| 119 | Viego | -0.06 | 0.96 | 1.02 |  |
| 120 | Vi | -0.06 | 0.90 | 0.96 |  |
| 121 | Trundle | -0.06 | 0.45 | 0.51 |  |
| 122 | Samira | -0.06 | 0.27 | 0.33 |  |
| 123 | Darius | -0.07 | 0.45 | 0.52 |  |
| 124 | Karma | -0.07 | 0.15 | 0.22 |  |
| 125 | LeBlanc | -0.07 | 0.15 | 0.22 |  |
| 126 | Nidalee | -0.10 | 0.20 | 0.30 |  |
| 127 | Lux | -0.10 | 0.19 | 0.29 |  |
| 128 | Yorick | -0.11 | 0.45 | 0.56 |  |
| 129 | Corki | -0.11 | 0.22 | 0.33 |  |
| 130 | Senna | -0.11 | 0.22 | 0.33 |  |
| 131 | Hecarim | -0.12 | 0.45 | 0.57 |  |
| 132 | Nasus | -0.12 | 0.39 | 0.51 |  |
| 133 | Yunara | -0.12 | 0.24 | 0.36 |  |
| 134 | Kai'Sa | -0.13 | 0.26 | 0.39 |  |
| 135 | Twitch | -0.14 | 0.29 | 0.43 |  |
| 136 | Graves | -0.17 | 0.16 | 0.33 |  |
| 137 | Briar | -0.20 | 0.45 | 0.65 |  |
| 138 | Kindred | -0.20 | 0.31 | 0.51 |  |
| 139 | Smolder | -0.20 | 0.22 | 0.42 |  |
| 140 | Wukong | -0.23 | 0.45 | 0.68 |  |
| 141 | Ivern | -0.24 | 0.13 | 0.37 |  |
| 142 | Kha'Zix | -0.24 | 0.00 | 0.24 |  |
| 143 | Nunu & Willump | -0.25 | 0.51 | 0.76 |  |
| 144 | Bel'Veth | -0.25 | 0.45 | 0.70 |  |
| 145 | Irelia | -0.27 | 0.48 | 0.75 |  |
| 146 | Akali | -0.29 | 0.00 | 0.29 |  |
| 147 | Rumble | -0.29 | 0.00 | 0.29 |  |
| 148 | Ezreal | -0.31 | 0.22 | 0.53 |  |
| 149 | Renekton | -0.34 | 0.45 | 0.79 |  |
| 150 | Twisted Fate | -0.36 | 0.74 | 1.10 |  |
| 151 | Talon | -0.36 | 0.00 | 0.36 |  |
| 152 | Jhin | -0.37 | 0.18 | 0.55 |  |
| 153 | Karthus | -0.39 | 0.13 | 0.52 |  |
| 154 | Caitlyn | -0.40 | 0.24 | 0.64 |  |
| 155 | Kog'Maw | -0.42 | 0.18 | 0.60 |  |
| 156 | Lucian | -0.43 | 0.24 | 0.67 |  |
| 157 | Ryze | -0.43 | 0.16 | 0.59 |  |
| 158 | Illaoi | -0.43 | 0.00 | 0.43 |  |
| 159 | Tryndamere | -0.43 | 0.00 | 0.43 |  |
| 160 | Aphelios | -0.44 | 0.31 | 0.75 |  |
| 161 | Dr. Mundo | -0.51 | 0.00 | 0.51 |  |
| 162 | Varus | -0.52 | 0.18 | 0.70 |  |
| 163 | Miss Fortune | -0.55 | 0.22 | 0.77 |  |
| 164 | Zeri | -0.57 | 0.29 | 0.86 |  |
| 165 | Locke | -0.60 | 0.00 | 0.60 |  |
| 166 | Katarina | -0.61 | 0.00 | 0.61 |  |
| 167 | Naafiri | -0.74 | 0.00 | 0.74 |  |
| 168 | Volibear | -0.76 | 0.45 | 1.21 |  |
| 169 | Warwick | -0.82 | 1.23 | 2.05 |  |
| 170 | Ekko | -0.83 | 0.00 | 0.83 |  |
| 171 | Akshan | -0.84 | 0.22 | 1.06 |  |
| 172 | Pantheon | -0.98 | 0.44 | 1.42 |  |

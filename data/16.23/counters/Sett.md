# Counters to Sett (patch 26.23)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Sett: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Sett wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Sett --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Gangplank | +0.86 | +1.00 | +1.00 | +1.00 | +0.18 | – | +0.87 |
| 2 | K'Sante | +0.85 | +1.00 | +1.00 | +1.00 | +0.24 | – | +0.55 |
| 3 | Yorick | +0.85 | +1.00 | +1.00 | +1.00 | +0.17 | – | +0.69 |
| 4 | Orianna | +0.84 | +1.00 | +1.00 | +1.00 | +0.21 | +1.00 | +0.13 |
| 5 | Ashe | +0.83 | +1.00 | +1.00 | +1.00 | +0.08 | +1.00 | +0.45 |
| 6 | Nasus | +0.82 | +1.00 | +1.00 | +1.00 | −0.03 | – | +0.82 |
| 7 | Sivir | +0.82 | +1.00 | +1.00 | +1.00 | +0.18 | +1.00 | −0.19 |
| 8 | Trundle | +0.81 | +1.00 | +1.00 | +1.00 | −0.09 | – | +0.79 |
| 9 | Ivern | +0.81 | +1.00 | +1.00 | +1.00 | +0.08 | +1.00 | −0.14 |
| 10 | Poppy | +0.80 | +1.00 | +1.00 | +1.00 | +0.14 | – | +0.06 |
| 11 | Malphite | +0.80 | +1.00 | +1.00 | +1.00 | +0.08 | – | +0.19 |
| 12 | Olaf | +0.80 | +1.00 | +1.00 | +1.00 | +0.02 | – | +0.34 |
| 13 | Yasuo | +0.80 | +1.00 | +1.00 | +1.00 | +0.04 | – | +0.28 |
| 14 | Taric | +0.80 | +1.00 | +1.00 | +1.00 | +0.07 | – | +0.18 |
| 15 | Nocturne | +0.80 | +1.00 | +1.00 | +1.00 | −0.05 | – | +0.50 |
| 16 | Fiora | +0.79 | +1.00 | +0.86 | +1.00 | +0.01 | – | +0.93 |
| 17 | Janna | +0.79 | +1.00 | +1.00 | +1.00 | +0.22 | +0.69 | −0.24 |
| 18 | Corki | +0.79 | +1.00 | +1.00 | +1.00 | +0.12 | +1.00 | −0.56 |
| 19 | Kalista | +0.79 | +1.00 | +1.00 | +1.00 | +0.03 | +1.00 | −0.31 |
| 20 | Tryndamere | +0.78 | +1.00 | +1.00 | +1.00 | −0.07 | – | +0.31 |
| 21 | Aphelios | +0.78 | +1.00 | +1.00 | +1.00 | +0.08 | +1.00 | −0.56 |
| 22 | Lee Sin | +0.78 | +1.00 | +1.00 | +1.00 | +0.01 | – | +0.04 |
| 23 | Garen | +0.78 | +1.00 | +1.00 | +1.00 | +0.01 | – | +0.01 |
| 24 | Jax | +0.78 | +1.00 | +1.00 | +1.00 | −0.07 | – | +0.25 |
| 25 | Xin Zhao | +0.78 | +1.00 | +1.00 | +1.00 | +0.07 | – | −0.21 |
| 26 | Pantheon | +0.77 | +1.00 | +1.00 | +1.00 | −0.01 | – | −0.03 |
| 27 | Dr. Mundo | +0.77 | +1.00 | +1.00 | +1.00 | −0.03 | – | −0.05 |
| 28 | Darius | +0.77 | +1.00 | +1.00 | +1.00 | +0.02 | – | −0.27 |
| 29 | Diana | +0.76 | +1.00 | +1.00 | +1.00 | −0.07 | – | −0.08 |
| 30 | Shyvana | +0.76 | +1.00 | +1.00 | +1.00 | −0.13 | – | +0.11 |
| 31 | Wukong | +0.76 | +1.00 | +1.00 | +1.00 | −0.07 | – | −0.12 |
| 32 | Braum | +0.76 | +0.95 | +1.00 | +1.00 | −0.07 | – | +0.05 |
| 33 | Renekton | +0.76 | +1.00 | +1.00 | +1.00 | −0.06 | – | −0.23 |
| 34 | Zaahen | +0.75 | +1.00 | +1.00 | +1.00 | −0.12 | – | −0.08 |
| 35 | Aatrox | +0.74 | +1.00 | +1.00 | +1.00 | −0.01 | – | −0.69 |
| 36 | Volibear | +0.73 | +1.00 | +0.84 | +1.00 | −0.10 | – | +0.24 |
| 37 | Thresh | +0.71 | +1.00 | +1.00 | +1.00 | +0.07 | −0.03 | +0.00 |
| 38 | Karma | +0.69 | +0.86 | +0.86 | +0.88 | +0.03 | +0.90 | −0.16 |
| 39 | Senna | +0.69 | +0.82 | +0.90 | +0.83 | +0.11 | +0.85 | −0.16 |
| 40 | Illaoi | +0.68 | +1.00 | +0.61 | +1.00 | +0.04 | – | +0.04 |
| 41 | Quinn | +0.66 | +1.00 | +1.00 | +1.00 | +0.20 | −0.56 | −0.37 |
| 42 | Elise | +0.60 | +1.00 | +1.00 | +1.00 | +0.10 | −1.00 | −0.28 |
| 43 | Lulu | +0.59 | +1.00 | +1.00 | +1.00 | +0.05 | −1.00 | −0.32 |
| 44 | Milio | +0.57 | +0.96 | +0.95 | +0.79 | +0.29 | −1.00 | −0.30 |
| 45 | Cho'Gath | +0.52 | +1.00 | +0.13 | +1.00 | −0.10 | – | −0.01 |
| 46 | Warwick | +0.50 | +0.00 | +1.00 | +1.00 | −0.07 | – | +0.21 |
| 47 | Kayle | +0.45 | +1.00 | +1.00 | −1.00 | +0.41 | +1.00 | −0.24 |
| 48 | Twisted Fate | +0.42 | +1.00 | +1.00 | −1.00 | +0.21 | +1.00 | −0.32 |
| 49 | Teemo | +0.41 | +1.00 | +1.00 | −1.00 | +0.08 | +1.00 | +0.01 |
| 50 | Graves | +0.33 | +1.00 | +0.00 | +0.00 | +0.04 | +1.00 | −0.58 |
| 51 | Bel'Veth | +0.32 | +0.97 | +1.00 | −1.00 | −0.03 | – | +0.02 |
| 52 | Jinx | +0.30 | −0.86 | +0.86 | +1.00 | +0.13 | +0.95 | −0.24 |
| 53 | Ezreal | +0.29 | +0.95 | +0.58 | −0.91 | +0.00 | +0.97 | −0.21 |
| 54 | Camille | +0.24 | −1.00 | +1.00 | +1.00 | −0.05 | – | +0.42 |
| 55 | Zac | +0.23 | −0.24 | +0.67 | +0.63 | −0.22 | – | +0.09 |
| 56 | Alistar | +0.21 | +1.00 | −1.00 | +1.00 | −0.09 | – | +0.02 |
| 57 | Rakan | +0.12 | −1.00 | +1.00 | +0.00 | +0.04 | +1.00 | +0.27 |
| 58 | Anivia | +0.06 | +0.14 | −0.15 | +0.22 | −0.01 | +0.12 | +0.18 |
| 59 | Hwei | +0.00 | −1.00 | +0.35 | +0.39 | +0.08 | +0.79 | −0.09 |
| 60 | Sion | −0.05 | −0.20 | +0.00 | +0.00 | −0.02 | – | +0.22 |
| 61 | Zeri | −0.08 | −1.00 | +1.00 | −1.00 | +0.10 | +1.00 | +0.11 |
| 62 | Yunara | −0.16 | +0.96 | −1.00 | −1.00 | +0.15 | +0.39 | −0.26 |
| 63 | Zilean | −0.17 | +1.00 | −1.00 | −1.00 | +0.18 | +0.00 | +0.01 |
| 64 | Irelia | −0.21 | −0.35 | +0.18 | −0.74 | +0.04 | – | −0.05 |
| 65 | Kog'Maw | −0.27 | +1.00 | −1.00 | −1.00 | +0.21 | −1.00 | −0.07 |
| 66 | Viego | −0.28 | +0.73 | −1.00 | −1.00 | +0.06 | – | +0.22 |
| 67 | Xayah | −0.28 | −1.00 | +1.00 | −1.00 | +0.25 | −1.00 | −0.29 |
| 68 | Lux | −0.28 | −0.21 | −1.00 | −0.24 | +0.14 | +0.53 | −0.15 |
| 69 | Draven | −0.29 | +1.00 | −1.00 | −1.00 | +0.16 | −1.00 | −0.24 |
| 70 | Vayne | −0.29 | −1.00 | +0.00 | −1.00 | +0.16 | +1.00 | +0.69 |
| 71 | Nilah | −0.30 | +1.00 | −1.00 | −1.00 | +0.09 | −1.00 | −0.22 |
| 72 | Mel | −0.33 | +0.88 | −1.00 | −1.00 | +0.08 | −1.00 | −0.27 |
| 73 | Udyr | −0.33 | −1.00 | −1.00 | +1.00 | −0.15 | – | +0.47 |
| 74 | Kai'Sa | −0.33 | −1.00 | +0.35 | −1.00 | −0.09 | +0.61 | −0.39 |
| 75 | Shen | −0.34 | −1.00 | −1.00 | +1.00 | −0.01 | – | −0.10 |
| 76 | Mordekaiser | −0.34 | −0.34 | −0.13 | −0.95 | −0.02 | – | +0.06 |
| 77 | Brand | −0.37 | +0.77 | −1.00 | −1.00 | +0.05 | −1.00 | −0.28 |
| 78 | Master Yi | −0.37 | −1.00 | −1.00 | +0.00 | −0.06 | +1.00 | +0.75 |
| 79 | Gnar | −0.38 | −1.00 | +0.60 | −1.00 | +0.20 | −1.00 | −0.15 |
| 80 | Morgana | −0.39 | −1.00 | −0.78 | +0.71 | +0.15 | −1.00 | −0.20 |
| 81 | Varus | −0.40 | +0.41 | −1.00 | −1.00 | +0.00 | −0.41 | −0.14 |
| 82 | Syndra | −0.40 | +0.20 | −1.00 | −1.00 | +0.15 | +0.05 | −0.53 |
| 83 | Veigar | −0.51 | −0.04 | −1.00 | −1.00 | +0.04 | −0.47 | −0.13 |
| 84 | Lillia | −0.51 | −0.75 | −1.00 | −1.00 | +0.08 | +1.00 | +0.30 |
| 85 | Zyra | −0.57 | −0.08 | −1.00 | −1.00 | +0.06 | −1.00 | −0.22 |
| 86 | Neeko | −0.58 | −1.00 | −1.00 | −1.00 | +0.25 | +1.00 | −0.28 |
| 87 | Smolder | −0.59 | −1.00 | −1.00 | −1.00 | +0.19 | +1.00 | −0.40 |
| 88 | Tristana | −0.60 | −1.00 | −1.00 | −1.00 | +0.01 | +1.00 | −0.09 |
| 89 | Heimerdinger | −0.61 | −0.30 | −1.00 | −1.00 | +0.14 | −1.00 | −0.21 |
| 90 | Aurelion Sol | −0.65 | −1.00 | −1.00 | −1.00 | +0.42 | −0.14 | −0.05 |
| 91 | Rengar | −0.71 | −1.00 | −1.00 | −1.00 | +0.33 | – | +0.24 |
| 92 | Ambessa | −0.74 | −1.00 | −1.00 | −1.00 | +0.05 | – | +0.62 |
| 93 | Riven | −0.74 | −1.00 | −1.00 | −1.00 | +0.12 | – | +0.25 |
| 94 | Caitlyn | −0.75 | −0.74 | −1.00 | −1.00 | −0.00 | −0.99 | −0.28 |
| 95 | Jarvan IV | −0.75 | −1.00 | −1.00 | −1.00 | +0.02 | – | +0.44 |
| 96 | Vel'Koz | −0.75 | −0.98 | −0.98 | −0.96 | +0.26 | −1.00 | −0.15 |
| 97 | Sylas | −0.76 | −1.00 | −1.00 | −1.00 | +0.10 | – | +0.04 |
| 98 | Maokai | −0.76 | −1.00 | −1.00 | −1.00 | +0.16 | – | −0.17 |
| 99 | Shaco | −0.76 | −1.00 | −1.00 | −1.00 | +0.14 | – | −0.17 |
| 100 | Zed | −0.76 | −1.00 | −1.00 | −1.00 | −0.07 | – | +0.47 |
| 101 | Ornn | −0.76 | −1.00 | −1.00 | −1.00 | +0.06 | – | +0.05 |
| 102 | Nunu & Willump | −0.77 | −1.00 | −1.00 | −1.00 | +0.11 | – | −0.10 |
| 103 | Sejuani | −0.77 | −1.00 | −1.00 | −1.00 | −0.01 | – | +0.22 |
| 104 | Aurora | −0.77 | −1.00 | −1.00 | −1.00 | +0.17 | −1.00 | +0.11 |
| 105 | Kha'Zix | −0.77 | −1.00 | −1.00 | −1.00 | −0.04 | – | +0.25 |
| 106 | Kassadin | −0.77 | −1.00 | −1.00 | −1.00 | −0.01 | – | +0.17 |
| 107 | Rumble | −0.77 | −1.00 | −1.00 | −1.00 | −0.01 | – | +0.13 |
| 108 | Jayce | −0.78 | −1.00 | −1.00 | −1.00 | −0.03 | – | +0.14 |
| 109 | Ziggs | −0.78 | −1.00 | −1.00 | −1.00 | +0.16 | −1.00 | +0.01 |
| 110 | Amumu | −0.78 | −1.00 | −1.00 | −1.00 | −0.03 | – | +0.10 |
| 111 | Naafiri | −0.78 | −1.00 | −1.00 | −1.00 | +0.02 | – | −0.04 |
| 112 | Kennen | −0.78 | −1.00 | −1.00 | −1.00 | −0.07 | −0.63 | −0.07 |
| 113 | Cassiopeia | −0.78 | −1.00 | −1.00 | −1.00 | +0.14 | −1.00 | +0.03 |
| 114 | Akali | −0.78 | −1.00 | −1.00 | −1.00 | −0.01 | – | +0.01 |
| 115 | Evelynn | −0.78 | −1.00 | −1.00 | −1.00 | +0.03 | – | −0.12 |
| 116 | Hecarim | −0.78 | −1.00 | −1.00 | −1.00 | +0.01 | – | −0.08 |
| 117 | Gragas | −0.78 | −1.00 | −1.00 | −1.00 | −0.04 | – | +0.08 |
| 118 | Miss Fortune | −0.78 | −1.00 | −1.00 | −1.00 | +0.23 | −1.00 | −0.33 |
| 119 | Sona | −0.78 | −1.00 | −1.00 | −1.00 | +0.11 | −1.00 | −0.00 |
| 120 | Seraphine | −0.78 | −1.00 | −1.00 | −1.00 | +0.16 | −1.00 | −0.16 |
| 121 | Ahri | −0.78 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | +0.15 |
| 122 | Jhin | −0.79 | −1.00 | −0.95 | −1.00 | +0.07 | −1.00 | −0.18 |
| 123 | Fizz | −0.79 | −1.00 | −1.00 | −1.00 | −0.02 | – | −0.09 |
| 124 | Rek'Sai | −0.79 | −1.00 | −1.00 | −1.00 | −0.02 | – | −0.08 |
| 125 | Vex | −0.79 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | +0.12 |
| 126 | Nautilus | −0.79 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | +0.07 |
| 127 | Twitch | −0.79 | −1.00 | −1.00 | −1.00 | +0.19 | −1.00 | −0.31 |
| 128 | Rammus | −0.79 | −1.00 | −1.00 | −1.00 | −0.08 | – | +0.07 |
| 129 | Locke | −0.79 | −1.00 | −1.00 | −1.00 | −0.07 | – | +0.02 |
| 130 | Yone | −0.79 | −1.00 | −1.00 | −1.00 | −0.05 | – | −0.04 |
| 131 | Lucian | −0.79 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | +0.30 |
| 132 | Gwen | −0.79 | −1.00 | −1.00 | −1.00 | −0.07 | – | +0.01 |
| 133 | Nami | −0.79 | −0.95 | −0.95 | −1.00 | +0.03 | −1.00 | −0.38 |
| 134 | Tahm Kench | −0.79 | −1.00 | −1.00 | −1.00 | −0.07 | – | −0.01 |
| 135 | Fiddlesticks | −0.79 | −1.00 | −1.00 | −1.00 | +0.09 | −1.00 | −0.09 |
| 136 | Kled | −0.79 | −1.00 | −1.00 | −1.00 | −0.11 | – | +0.08 |
| 137 | Leona | −0.79 | −1.00 | −1.00 | −1.00 | −0.09 | – | +0.00 |
| 138 | Akshan | −0.79 | −1.00 | −1.00 | −1.00 | +0.10 | −1.00 | −0.16 |
| 139 | Karthus | −0.79 | −1.00 | −1.00 | −1.00 | +0.09 | −1.00 | −0.15 |
| 140 | Qiyana | −0.79 | −1.00 | −1.00 | −1.00 | −0.05 | – | −0.14 |
| 141 | Viktor | −0.79 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.06 |
| 142 | Talon | −0.80 | −1.00 | −1.00 | −1.00 | −0.07 | – | −0.13 |
| 143 | Singed | −0.80 | −1.00 | −1.00 | −1.00 | −0.05 | – | −0.18 |
| 144 | Kayn | −0.80 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.30 |
| 145 | Urgot | −0.80 | −1.00 | −1.00 | −1.00 | +0.13 | −1.00 | −0.33 |
| 146 | Lissandra | −0.80 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | +0.14 |
| 147 | Bard | −0.80 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.11 |
| 148 | Xerath | −0.80 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | −0.06 |
| 149 | Vi | −0.80 | −1.00 | −1.00 | −1.00 | −0.13 | – | +0.01 |
| 150 | Kindred | −0.80 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | −0.16 |
| 151 | Katarina | −0.80 | −1.00 | −1.00 | −1.00 | −0.04 | – | −0.29 |
| 152 | Annie | −0.80 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.17 |
| 153 | Taliyah | −0.80 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.19 |
| 154 | Rell | −0.80 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.12 |
| 155 | Skarner | −0.80 | −1.00 | −1.00 | −1.00 | −0.09 | – | −0.18 |
| 156 | Azir | −0.80 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −0.08 |
| 157 | Galio | −0.81 | −1.00 | −1.00 | −1.00 | −0.13 | – | −0.13 |
| 158 | Soraka | −0.81 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | −0.18 |
| 159 | Malzahar | −0.81 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.26 |
| 160 | Zoe | −0.81 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.27 |
| 161 | LeBlanc | −0.81 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.28 |
| 162 | Swain | −0.81 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | −0.41 |
| 163 | Yuumi | −0.81 | −1.00 | −1.00 | −1.00 | +0.09 | −1.00 | −0.51 |
| 164 | Ekko | −0.82 | −1.00 | −1.00 | −1.00 | −0.12 | – | −0.34 |
| 165 | Samira | −0.82 | −1.00 | −1.00 | −1.00 | −0.00 | −1.00 | −0.34 |
| 166 | Nidalee | −0.82 | −1.00 | −1.00 | −1.00 | −0.02 | −1.00 | −0.30 |
| 167 | Pyke | −0.82 | −1.00 | −1.00 | −1.00 | −0.10 | – | −0.41 |
| 168 | Renata Glasc | −0.82 | −1.00 | −1.00 | −1.00 | +0.12 | −1.00 | −0.71 |
| 169 | Blitzcrank | −0.82 | −1.00 | −1.00 | −1.00 | −0.05 | −1.00 | −0.26 |
| 170 | Ryze | −0.82 | −1.00 | −1.00 | −1.00 | +0.09 | −1.00 | −0.69 |
| 171 | Vladimir | −0.82 | −1.00 | −1.00 | −1.00 | −0.02 | −1.00 | −0.38 |
| 172 | Briar | −0.83 | −1.00 | −1.00 | −1.00 | −0.21 | – | −0.22 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Sett's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Sett's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Sett` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Sivir (net +1.73)

- **1.00** spell shield: Spell Shield's spell shield blocks Sett's The Show Stopper. Spell shield for 1.5 s, long enough to use ahead of The Show Stopper. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Sett R The Show Stopper)
- **0.51** spell shield: Spell Shield's spell shield blocks Sett's Facebreaker. Spell shield for 1.5 s, long enough to use ahead of Facebreaker. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Sett E Facebreaker)
- **0.47** range: Sivir's basic attacks reach 375 units farther than Sett's (500 vs 125 attack range). Sett closes the gap with The Show Stopper. (Sivir basic attacks → Sett basic attacks)

#### 2. Bard (net +1.50)

- **1.00** untargetable: Tempered Fate makes Bard untargetable, dodging Sett's The Show Stopper. Untargetable for 2.5 s, long enough to use ahead of The Show Stopper. (Bard R Tempered Fate → Sett R The Show Stopper)
- **0.36** range: Bard's basic attacks reach 375 units farther than Sett's (500 vs 125 attack range). Sett closes the gap with The Show Stopper. (Bard basic attacks → Sett basic attacks)
- **0.33** untargetable: Tempered Fate makes Bard untargetable, dodging Sett's Facebreaker. Untargetable for 2.5 s, long enough to use ahead of Facebreaker. (Bard R Tempered Fate → Sett E Facebreaker)
- Watch out: The Show Stopper is displacement immune, ignoring Bard's Tempered Fate (stasis) during it.

#### 3. Xayah (net +1.47)

- **0.88** untargetable: Featherstorm makes Xayah untargetable, dodging Sett's The Show Stopper. Untargetable for 1.5 s, long enough to use ahead of The Show Stopper. (Xayah R Featherstorm → Sett R The Show Stopper)
- **0.38** range: Xayah's basic attacks reach 400 units farther than Sett's (525 vs 125 attack range). Sett closes the gap with The Show Stopper. (Xayah basic attacks → Sett basic attacks)
- **0.32** untargetable: Featherstorm makes Xayah untargetable, dodging Sett's Facebreaker. Untargetable for 1.5 s, long enough to use ahead of Facebreaker. (Xayah R Featherstorm → Sett E Facebreaker)

#### 4. Morgana (net +1.46)

- **1.00** cc immunity: Black Shield makes Morgana immune to Sett's The Show Stopper (slow, suppression). Immune for 5 s, long enough to use ahead of The Show Stopper. (Morgana E Black Shield → Sett R The Show Stopper)
- **0.54** cc immunity: Black Shield makes Morgana immune to Sett's Facebreaker (airborne, slow, stun). Immune for 5 s, long enough to use ahead of Facebreaker. (Morgana E Black Shield → Sett E Facebreaker)
- **0.19** range: Morgana's basic attacks reach 325 units farther than Sett's (450 vs 125 attack range). Sett closes the gap with The Show Stopper. (Morgana basic attacks → Sett basic attacks)

#### 5. Vladimir (net +1.39)

- **1.00** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Sett's The Show Stopper. Untargetable for 2 s, long enough to use ahead of The Show Stopper. (Vladimir W Sanguine Pool → Sett R The Show Stopper)
- **0.54** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Sett's Facebreaker. Untargetable for 2 s, long enough to use ahead of Facebreaker. (Vladimir W Sanguine Pool → Sett E Facebreaker)
- **0.26** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Sett's Knuckle Down. Untargetable for 2 s, long enough to use ahead of Knuckle Down. (Vladimir W Sanguine Pool → Sett Q Knuckle Down)
- Watch out: Facebreaker's airborne interrupts Vladimir's Tides of Blood (charge-up).

#### 6. Lissandra (net +1.39)

- **1.00** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Sett's The Show Stopper. Untargetable for 2.5 s, long enough to use ahead of The Show Stopper. (Lissandra R Frozen Tomb → Sett R The Show Stopper)
- **0.33** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Sett's Facebreaker. Untargetable for 2.5 s, long enough to use ahead of Facebreaker. (Lissandra R Frozen Tomb → Sett E Facebreaker)
- **0.22** range: Lissandra's basic attacks reach 425 units farther than Sett's (550 vs 125 attack range). Sett closes the gap with The Show Stopper. (Lissandra basic attacks → Sett basic attacks)
- Watch out: The Show Stopper is displacement immune, ignoring Lissandra's Frozen Tomb (knockdown) during it.

#### 7. Nocturne (net +1.39)

- **1.00** spell shield: Shroud of Darkness's spell shield blocks Sett's The Show Stopper. Spell shield for 1.5 s, long enough to use ahead of The Show Stopper. A spell shield blocks only the first enemy ability that reaches it. (Nocturne W Shroud of Darkness → Sett R The Show Stopper)
- **0.63** spell shield: Shroud of Darkness's spell shield blocks Sett's Facebreaker. Spell shield for 1.5 s, long enough to use ahead of Facebreaker. A spell shield blocks only the first enemy ability that reaches it. (Nocturne W Shroud of Darkness → Sett E Facebreaker)
- **0.07** cc immunity: Paranoia is displacement immune, ignoring Sett's Facebreaker (airborne) during it. Only during Paranoia. (Nocturne R Paranoia → Sett E Facebreaker)

#### 8. Udyr (net +1.35)

- **1.00** cc immunity: Blazing Stampede makes Udyr immune to Sett's The Show Stopper (slow, suppression). Immune for 1.5 s, long enough to use ahead of The Show Stopper. (Udyr E Blazing Stampede → Sett R The Show Stopper)
- **0.70** cc immunity: Blazing Stampede makes Udyr immune to Sett's Facebreaker (airborne, slow, stun). Immune for 1.5 s, long enough to use ahead of Facebreaker. (Udyr E Blazing Stampede → Sett E Facebreaker)

#### 9. Olaf (net +1.17)

- **1.00** cc immunity: Ragnarok makes Olaf immune to Sett's The Show Stopper (slow, suppression). Immune for 3 s, long enough to use ahead of The Show Stopper. (Olaf R Ragnarok → Sett R The Show Stopper)
- **0.33** cc immunity: Ragnarok makes Olaf immune to Sett's Facebreaker (airborne, slow, stun). Immune for 3 s, long enough to use ahead of Facebreaker. (Olaf R Ragnarok → Sett E Facebreaker)

#### 10. Milio (net +1.11)

- **0.62** cleanse: Breath of Life cleanses Sett's The Show Stopper (slow, suppression) after it lands. 130 s cooldown; usable while crowd controlled. (Milio R Breath of Life → Sett R The Show Stopper)
- **0.38** range: Milio's basic attacks reach 400 units farther than Sett's (525 vs 125 attack range). Sett closes the gap with The Show Stopper. (Milio basic attacks → Sett basic attacks)
- **0.25** cleanse: Breath of Life cleanses Sett's Facebreaker (slow, stun) after it lands. 130 s cooldown; usable while crowd controlled. Doesn't remove airborne. (Milio R Breath of Life → Sett E Facebreaker)
- Watch out: The Show Stopper is displacement immune, ignoring Milio's Ultra Mega Fire Kick (airborne) during it.

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Sivir | +1.73 | 1.73 | 0.00 |  |
| 2 | Bard | +1.50 | 1.58 | 0.08 |  |
| 3 | Xayah | +1.47 | 1.47 | 0.00 |  |
| 4 | Morgana | +1.46 | 1.46 | 0.00 |  |
| 5 | Vladimir | +1.39 | 1.52 | 0.13 |  |
| 6 | Lissandra | +1.39 | 1.44 | 0.05 |  |
| 7 | Nocturne | +1.39 | 1.39 | 0.00 |  |
| 8 | Udyr | +1.35 | 1.35 | 0.00 |  |
| 9 | Olaf | +1.17 | 1.17 | 0.00 |  |
| 10 | Milio | +1.11 | 1.18 | 0.07 |  |
| 11 | Fiora | +1.07 | 1.07 | 0.00 |  |
| 12 | Rek'Sai | +1.06 | 1.22 | 0.16 |  |
| 13 | Gangplank | +1.03 | 1.03 | 0.00 |  |
| 14 | Kayle | +1.00 | 1.00 | 0.00 |  |
| 15 | Maokai | +0.98 | 1.05 | 0.07 |  |
| 16 | Fizz | +0.97 | 1.05 | 0.08 |  |
| 17 | Rengar | +0.94 | 1.08 | 0.14 |  |
| 18 | Sion | +0.91 | 1.18 | 0.27 |  |
| 19 | Kalista | +0.90 | 1.09 | 0.19 |  |
| 20 | Gwen | +0.89 | 0.89 | 0.00 |  |
| 21 | Aurora | +0.87 | 1.02 | 0.15 |  |
| 22 | Master Yi | +0.83 | 1.17 | 0.34 |  |
| 23 | Alistar | +0.82 | 0.94 | 0.12 |  |
| 24 | Teemo | +0.77 | 0.85 | 0.08 | blind (Blinding Dart) |
| 25 | Evelynn | +0.72 | 0.80 | 0.08 |  |
| 26 | Zed | +0.72 | 0.72 | 0.00 |  |
| 27 | Cassiopeia | +0.70 | 0.70 | 0.00 | grounding (Miasma) |
| 28 | Yuumi | +0.61 | 1.39 | 0.78 |  |
| 29 | Camille | +0.61 | 0.76 | 0.15 |  |
| 30 | Shaco | +0.60 | 0.80 | 0.20 |  |
| 31 | Singed | +0.60 | 0.67 | 0.07 | grounding (Mega Adhesive) |
| 32 | Zaahen | +0.59 | 0.77 | 0.18 |  |
| 33 | Lulu | +0.58 | 0.66 | 0.08 |  |
| 34 | Kled | +0.55 | 0.79 | 0.24 |  |
| 35 | Aphelios | +0.52 | 0.52 | 0.00 |  |
| 36 | Garen | +0.49 | 0.49 | 0.00 |  |
| 37 | Kindred | +0.47 | 0.47 | 0.00 |  |
| 38 | Jax | +0.44 | 0.44 | 0.00 |  |
| 39 | Zeri | +0.44 | 0.44 | 0.00 |  |
| 40 | Nilah | +0.41 | 0.49 | 0.08 |  |
| 41 | Sona | +0.41 | 0.41 | 0.00 |  |
| 42 | Xin Zhao | +0.40 | 0.58 | 0.18 |  |
| 43 | Ashe | +0.36 | 0.36 | 0.00 |  |
| 44 | Yunara | +0.36 | 0.36 | 0.00 |  |
| 45 | Heimerdinger | +0.34 | 0.34 | 0.00 |  |
| 46 | Nasus | +0.33 | 0.33 | 0.00 |  |
| 47 | Twitch | +0.32 | 0.43 | 0.11 |  |
| 48 | Corki | +0.32 | 0.32 | 0.00 |  |
| 49 | Elise | +0.32 | 0.32 | 0.00 |  |
| 50 | Ezreal | +0.32 | 0.32 | 0.00 |  |
| 51 | Smolder | +0.32 | 0.32 | 0.00 |  |
| 52 | Zilean | +0.32 | 0.32 | 0.00 |  |
| 53 | Renata Glasc | +0.31 | 0.38 | 0.07 |  |
| 54 | Vex | +0.31 | 0.34 | 0.03 |  |
| 55 | Nidalee | +0.30 | 0.30 | 0.00 |  |
| 56 | Draven | +0.29 | 0.36 | 0.07 |  |
| 57 | Kennen | +0.29 | 0.29 | 0.00 |  |
| 58 | Lux | +0.29 | 0.29 | 0.00 |  |
| 59 | Seraphine | +0.29 | 0.29 | 0.00 |  |
| 60 | Tristana | +0.28 | 0.36 | 0.08 |  |
| 61 | Viktor | +0.28 | 0.32 | 0.04 |  |
| 62 | Kai'Sa | +0.27 | 0.38 | 0.11 |  |
| 63 | Kog'Maw | +0.27 | 0.27 | 0.00 |  |
| 64 | Mel | +0.27 | 0.27 | 0.00 |  |
| 65 | Soraka | +0.27 | 0.27 | 0.00 |  |
| 66 | Vayne | +0.25 | 0.43 | 0.18 |  |
| 67 | Gnar | +0.25 | 0.33 | 0.08 |  |
| 68 | Zoe | +0.25 | 0.32 | 0.07 |  |
| 69 | Jinx | +0.25 | 0.29 | 0.04 |  |
| 70 | Graves | +0.24 | 0.24 | 0.00 |  |
| 71 | Jayce | +0.23 | 0.30 | 0.07 |  |
| 72 | Varus | +0.22 | 0.39 | 0.17 |  |
| 73 | Annie | +0.22 | 0.22 | 0.00 |  |
| 74 | Brand | +0.22 | 0.22 | 0.00 |  |
| 75 | Karma | +0.22 | 0.22 | 0.00 |  |
| 76 | Senna | +0.21 | 0.32 | 0.11 |  |
| 77 | Samira | +0.21 | 0.30 | 0.09 |  |
| 78 | Veigar | +0.20 | 0.24 | 0.04 |  |
| 79 | Orianna | +0.19 | 0.27 | 0.08 |  |
| 80 | Ahri | +0.18 | 0.22 | 0.04 |  |
| 81 | Hwei | +0.16 | 0.23 | 0.07 |  |
| 82 | Skarner | +0.16 | 0.16 | 0.00 |  |
| 83 | Syndra | +0.15 | 0.22 | 0.07 |  |
| 84 | LeBlanc | +0.14 | 0.22 | 0.08 |  |
| 85 | Swain | +0.14 | 0.21 | 0.07 |  |
| 86 | Azir | +0.11 | 0.27 | 0.16 |  |
| 87 | Ziggs | +0.10 | 0.27 | 0.17 |  |
| 88 | Anivia | +0.10 | 0.24 | 0.14 |  |
| 89 | Malphite | +0.08 | 0.28 | 0.20 |  |
| 90 | Zyra | +0.08 | 0.24 | 0.16 |  |
| 91 | Neeko | +0.07 | 0.22 | 0.15 |  |
| 92 | Illaoi | +0.07 | 0.07 | 0.00 |  |
| 93 | Shyvana | +0.07 | 0.07 | 0.00 |  |
| 94 | Volibear | +0.07 | 0.07 | 0.00 |  |
| 95 | Malzahar | +0.06 | 0.89 | 0.83 |  |
| 96 | Thresh | +0.06 | 0.19 | 0.13 |  |
| 97 | Urgot | +0.06 | 0.15 | 0.09 |  |
| 98 | Irelia | +0.05 | 0.05 | 0.00 |  |
| 99 | Nami | +0.04 | 0.22 | 0.18 |  |
| 100 | Lillia | +0.03 | 0.11 | 0.08 |  |
| 101 | Aurelion Sol | +0.02 | 0.22 | 0.20 |  |
| 102 | Quinn | 0.00 | 0.38 | 0.38 |  |
| 103 | Ambessa | 0.00 | 0.00 | 0.00 |  |
| 104 | Dr. Mundo | 0.00 | 0.00 | 0.00 |  |
| 105 | Ekko | 0.00 | 0.00 | 0.00 |  |
| 106 | Kassadin | 0.00 | 0.00 | 0.00 |  |
| 107 | Leona | 0.00 | 0.00 | 0.00 |  |
| 108 | Locke | 0.00 | 0.00 | 0.00 |  |
| 109 | Renekton | 0.00 | 0.00 | 0.00 |  |
| 110 | Rumble | 0.00 | 0.00 | 0.00 |  |
| 111 | Taric | 0.00 | 0.00 | 0.00 |  |
| 112 | Tryndamere | 0.00 | 0.00 | 0.00 |  |
| 113 | Hecarim | -0.01 | 0.07 | 0.08 |  |
| 114 | Ivern | -0.03 | 0.19 | 0.22 |  |
| 115 | K'Sante | -0.03 | 0.14 | 0.17 |  |
| 116 | Amumu | -0.05 | 0.00 | 0.05 |  |
| 117 | Briar | -0.05 | 0.00 | 0.05 |  |
| 118 | Mordekaiser | -0.06 | 0.08 | 0.14 |  |
| 119 | Rakan | -0.07 | 0.13 | 0.20 |  |
| 120 | Bel'Veth | -0.07 | 0.00 | 0.07 |  |
| 121 | Cho'Gath | -0.07 | 0.00 | 0.07 |  |
| 122 | Darius | -0.07 | 0.00 | 0.07 |  |
| 123 | Trundle | -0.07 | 0.00 | 0.07 |  |
| 124 | Braum | -0.08 | 0.00 | 0.08 |  |
| 125 | Diana | -0.08 | 0.00 | 0.08 |  |
| 126 | Lee Sin | -0.08 | 0.00 | 0.08 |  |
| 127 | Ornn | -0.09 | 0.07 | 0.16 |  |
| 128 | Sylas | -0.10 | 0.00 | 0.10 |  |
| 129 | Akali | -0.11 | 0.00 | 0.11 |  |
| 130 | Nautilus | -0.12 | 0.00 | 0.12 |  |
| 131 | Kayn | -0.14 | 0.80 | 0.94 |  |
| 132 | Talon | -0.14 | 0.00 | 0.14 |  |
| 133 | Yorick | -0.14 | 0.00 | 0.14 |  |
| 134 | Rammus | -0.17 | 0.32 | 0.49 |  |
| 135 | Aatrox | -0.17 | 0.00 | 0.17 |  |
| 136 | Yone | -0.18 | 0.07 | 0.25 |  |
| 137 | Blitzcrank | -0.18 | 0.00 | 0.18 |  |
| 138 | Caitlyn | -0.20 | 0.36 | 0.56 |  |
| 139 | Lucian | -0.20 | 0.36 | 0.56 |  |
| 140 | Riven | -0.20 | 0.00 | 0.20 |  |
| 141 | Jarvan IV | -0.21 | 0.07 | 0.28 |  |
| 142 | Kha'Zix | -0.21 | 0.00 | 0.21 |  |
| 143 | Qiyana | -0.22 | 0.00 | 0.22 |  |
| 144 | Miss Fortune | -0.24 | 0.32 | 0.56 |  |
| 145 | Rell | -0.24 | 0.00 | 0.24 |  |
| 146 | Sejuani | -0.24 | 0.00 | 0.24 |  |
| 147 | Akshan | -0.26 | 0.34 | 0.60 |  |
| 148 | Viego | -0.26 | 0.16 | 0.42 |  |
| 149 | Twisted Fate | -0.27 | 0.43 | 0.70 |  |
| 150 | Pantheon | -0.28 | 0.70 | 0.98 |  |
| 151 | Wukong | -0.28 | 0.00 | 0.28 |  |
| 152 | Yasuo | -0.28 | 0.00 | 0.28 |  |
| 153 | Jhin | -0.29 | 0.27 | 0.56 |  |
| 154 | Pyke | -0.32 | 0.00 | 0.32 |  |
| 155 | Vel'Koz | -0.33 | 0.27 | 0.60 |  |
| 156 | Xerath | -0.36 | 0.27 | 0.63 |  |
| 157 | Katarina | -0.36 | 0.12 | 0.48 |  |
| 158 | Karthus | -0.37 | 0.19 | 0.56 |  |
| 159 | Warwick | -0.38 | 0.84 | 1.22 |  |
| 160 | Gragas | -0.40 | 0.00 | 0.40 |  |
| 161 | Ryze | -0.46 | 0.24 | 0.70 |  |
| 162 | Shen | -0.49 | 0.41 | 0.90 |  |
| 163 | Poppy | -0.50 | 0.00 | 0.50 |  |
| 164 | Nunu & Willump | -0.52 | 0.36 | 0.88 |  |
| 165 | Janna | -0.56 | 0.36 | 0.92 |  |
| 166 | Fiddlesticks | -0.65 | 0.20 | 0.85 |  |
| 167 | Vi | -0.66 | 0.07 | 0.73 |  |
| 168 | Zac | -0.78 | 0.00 | 0.78 |  |
| 169 | Taliyah | -0.83 | 0.27 | 1.10 |  |
| 170 | Tahm Kench | -0.84 | 0.00 | 0.84 |  |
| 171 | Naafiri | -0.90 | 0.00 | 0.90 |  |
| 172 | Galio | -1.25 | 0.00 | 1.25 |  |

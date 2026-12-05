# Counters to Kled (patch 26.23)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Kled: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Kled wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Kled --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Vayne | +0.87 | +1.00 | +1.00 | +1.00 | +0.26 | +1.00 | +0.53 |
| 2 | Nasus | +0.84 | +1.00 | +1.00 | +1.00 | +0.15 | – | +0.74 |
| 3 | K'Sante | +0.84 | +1.00 | +1.00 | +1.00 | +0.16 | +1.00 | +0.23 |
| 4 | Kayle | +0.83 | +1.00 | +1.00 | +1.00 | +0.37 | +1.00 | −0.44 |
| 5 | Ashe | +0.83 | +1.00 | +1.00 | +1.00 | +0.16 | +1.00 | +0.04 |
| 6 | Yorick | +0.82 | +1.00 | +1.00 | +1.00 | +0.01 | – | +0.80 |
| 7 | Gwen | +0.82 | +1.00 | +1.00 | +1.00 | +0.17 | – | +0.27 |
| 8 | Shyvana | +0.82 | +1.00 | +1.00 | +1.00 | +0.11 | – | +0.36 |
| 9 | Ivern | +0.81 | +1.00 | +1.00 | +1.00 | −0.00 | +1.00 | +0.14 |
| 10 | Trundle | +0.81 | +1.00 | +1.00 | +1.00 | −0.12 | – | +0.89 |
| 11 | Lulu | +0.80 | +1.00 | +1.00 | +1.00 | +0.10 | +0.96 | −0.31 |
| 12 | Darius | +0.80 | +1.00 | +1.00 | +1.00 | +0.17 | – | −0.20 |
| 13 | Zeri | +0.79 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.01 |
| 14 | Kog'Maw | +0.79 | +1.00 | +1.00 | +1.00 | +0.07 | +1.00 | −0.35 |
| 15 | Twisted Fate | +0.79 | +1.00 | +1.00 | +1.00 | +0.03 | +1.00 | −0.23 |
| 16 | Kalista | +0.79 | +1.00 | +1.00 | +1.00 | +0.10 | +1.00 | −0.47 |
| 17 | Smolder | +0.79 | +1.00 | +1.00 | +1.00 | +0.09 | +1.00 | −0.47 |
| 18 | Aphelios | +0.79 | +1.00 | +1.00 | +1.00 | +0.20 | +1.00 | −0.82 |
| 19 | Corki | +0.78 | +1.00 | +1.00 | +1.00 | +0.10 | +1.00 | −0.76 |
| 20 | Sivir | +0.75 | +1.00 | +1.00 | +1.00 | −0.23 | +1.00 | −0.31 |
| 21 | Fiora | +0.68 | +1.00 | +1.00 | +0.00 | +0.39 | – | +1.00 |
| 22 | Dr. Mundo | +0.67 | +0.98 | +0.78 | +0.97 | −0.21 | – | +0.12 |
| 23 | Yasuo | +0.65 | +1.00 | +1.00 | +0.31 | +0.10 | – | +0.26 |
| 24 | Aatrox | +0.64 | +0.93 | +0.93 | +0.69 | −0.00 | – | −0.40 |
| 25 | Viego | +0.63 | +0.50 | +1.00 | +1.00 | +0.09 | – | −0.43 |
| 26 | Quinn | +0.57 | +0.59 | +0.58 | +1.00 | +0.14 | +0.91 | −0.67 |
| 27 | Jax | +0.51 | +1.00 | +0.00 | +1.00 | +0.03 | – | +0.12 |
| 28 | Heimerdinger | +0.46 | +1.00 | −0.40 | +1.00 | +0.21 | +1.00 | −0.38 |
| 29 | Illaoi | +0.41 | +1.00 | +1.00 | −0.50 | −0.11 | – | −0.19 |
| 30 | Udyr | +0.39 | +1.00 | +1.00 | −1.00 | +0.12 | – | +0.65 |
| 31 | Kai'Sa | +0.37 | +1.00 | +1.00 | −1.00 | +0.04 | +1.00 | −0.69 |
| 32 | Jinx | +0.33 | +0.74 | +0.74 | −0.35 | +0.14 | +0.31 | −0.41 |
| 33 | Teemo | +0.32 | +1.00 | −1.00 | +1.00 | +0.14 | +1.00 | −0.05 |
| 34 | Orianna | +0.28 | +1.00 | −1.00 | +1.00 | −0.04 | +1.00 | −0.24 |
| 35 | Caitlyn | +0.23 | +0.35 | +1.00 | −1.00 | +0.14 | +1.00 | −0.58 |
| 36 | Senna | +0.21 | −0.20 | −0.20 | +1.00 | +0.19 | +1.00 | −0.33 |
| 37 | Yunara | +0.12 | +0.32 | −1.00 | +1.00 | +0.15 | +1.00 | −0.62 |
| 38 | Zilean | +0.08 | −1.00 | +1.00 | +1.00 | +0.06 | −1.00 | −0.50 |
| 39 | Taric | +0.08 | +0.09 | +0.08 | +0.13 | +0.01 | – | −0.06 |
| 40 | Poppy | +0.06 | +0.00 | +0.00 | +0.00 | +0.28 | – | +0.31 |
| 41 | Bel'Veth | +0.04 | +0.72 | −1.00 | +0.62 | +0.03 | – | −0.38 |
| 42 | Zaahen | −0.04 | +0.27 | −0.04 | −0.47 | +0.10 | – | −0.29 |
| 43 | Anivia | −0.04 | −0.12 | −0.12 | +0.12 | −0.03 | +0.01 | −0.09 |
| 44 | Tahm Kench | −0.11 | −0.13 | −0.13 | −0.04 | −0.13 | – | −0.22 |
| 45 | Xin Zhao | −0.12 | −0.67 | +1.00 | −1.00 | +0.16 | – | −0.34 |
| 46 | Thresh | −0.15 | +0.08 | −1.00 | +1.00 | +0.03 | −1.00 | −0.47 |
| 47 | Morgana | −0.19 | −0.70 | −0.33 | +0.21 | −0.02 | +0.32 | −0.12 |
| 48 | Varus | −0.20 | −1.00 | −1.00 | +1.00 | +0.04 | +1.00 | −0.22 |
| 49 | Tristana | −0.22 | −1.00 | −1.00 | +1.00 | +0.08 | +1.00 | −0.62 |
| 50 | Zac | −0.29 | −0.05 | −0.05 | −1.00 | −0.20 | – | −0.02 |
| 51 | Annie | −0.29 | +1.00 | −1.00 | −1.00 | +0.12 | −1.00 | −0.23 |
| 52 | Gangplank | −0.30 | −1.00 | −1.00 | +1.00 | +0.12 | – | +0.29 |
| 53 | Ezreal | −0.31 | −0.57 | −0.57 | −0.04 | +0.05 | +0.07 | −0.49 |
| 54 | Volibear | −0.31 | −0.95 | −1.00 | +1.00 | +0.01 | – | +0.15 |
| 55 | Neeko | −0.31 | −1.00 | −0.66 | +0.68 | +0.10 | −0.34 | −0.35 |
| 56 | Janna | −0.32 | +1.00 | −1.00 | −1.00 | +0.00 | −1.00 | −0.43 |
| 57 | Jhin | −0.33 | −1.00 | −1.00 | +1.00 | −0.06 | +0.00 | −0.36 |
| 58 | Camille | −0.33 | +0.00 | −1.00 | +0.00 | −0.17 | – | −0.48 |
| 59 | Kennen | −0.37 | −1.00 | +0.23 | −1.00 | +0.17 | +0.10 | −0.16 |
| 60 | Xayah | −0.37 | −1.00 | +0.00 | +0.00 | +0.08 | −1.00 | −0.57 |
| 61 | Malzahar | −0.38 | +0.78 | −1.00 | −1.00 | −0.08 | −1.00 | −0.32 |
| 62 | Lucian | −0.42 | −1.00 | −1.00 | +0.00 | −0.09 | +1.00 | −0.21 |
| 63 | Draven | −0.47 | +0.35 | −1.00 | −0.72 | −0.30 | −1.00 | −0.37 |
| 64 | Rumble | −0.47 | −1.00 | −1.00 | +0.39 | +0.01 | – | −0.12 |
| 65 | Swain | −0.48 | −0.86 | −1.00 | +0.42 | +0.05 | −0.86 | −0.36 |
| 66 | Kindred | −0.49 | −1.00 | −1.00 | +0.50 | +0.16 | −1.00 | −0.23 |
| 67 | Malphite | −0.51 | −1.00 | −1.00 | +0.00 | +0.17 | – | +0.37 |
| 68 | Sion | −0.53 | −1.00 | −0.11 | −1.00 | −0.05 | – | +0.20 |
| 69 | Mel | −0.60 | −1.00 | −1.00 | −0.07 | +0.11 | −1.00 | −0.10 |
| 70 | Aurora | −0.60 | −1.00 | −1.00 | −1.00 | −0.03 | +1.00 | +0.04 |
| 71 | Graves | −0.60 | +0.00 | −1.00 | −1.00 | −0.12 | −1.00 | −0.71 |
| 72 | Rakan | −0.63 | −1.00 | −1.00 | −1.00 | −0.13 | +1.00 | −0.24 |
| 73 | Gnar | −0.64 | −1.00 | −1.00 | −1.00 | −0.02 | +0.70 | −0.20 |
| 74 | Urgot | −0.67 | −1.00 | −1.00 | −0.39 | +0.24 | −1.00 | −0.50 |
| 75 | Karma | −0.67 | −1.00 | −0.96 | −1.00 | −0.16 | +0.55 | −0.31 |
| 76 | Irelia | −0.69 | −1.00 | −1.00 | −0.66 | +0.17 | – | −0.29 |
| 77 | Rengar | −0.69 | −1.00 | −1.00 | −1.00 | +0.48 | – | +0.13 |
| 78 | Samira | −0.70 | −1.00 | −1.00 | −1.00 | +0.13 | −0.09 | −0.29 |
| 79 | Jarvan IV | −0.70 | −1.00 | −1.00 | −1.00 | +0.22 | – | +0.66 |
| 80 | Master Yi | −0.71 | −1.00 | −1.00 | −1.00 | +0.15 | – | +0.82 |
| 81 | Braum | −0.72 | −1.00 | −1.00 | −0.67 | −0.02 | – | −0.13 |
| 82 | Ambessa | −0.72 | −1.00 | −1.00 | −1.00 | +0.24 | – | +0.26 |
| 83 | Jayce | −0.73 | −1.00 | −1.00 | −1.00 | +0.24 | – | +0.19 |
| 84 | Aurelion Sol | −0.73 | −1.00 | −1.00 | −1.00 | +0.29 | −0.57 | −0.27 |
| 85 | Mordekaiser | −0.74 | −1.00 | −1.00 | −0.85 | +0.04 | – | +0.00 |
| 86 | Hwei | −0.74 | −1.00 | −1.00 | −0.67 | −0.07 | −1.00 | −0.01 |
| 87 | Nocturne | −0.75 | −1.00 | −1.00 | −1.00 | −0.04 | – | +0.65 |
| 88 | Garen | −0.75 | −1.00 | −1.00 | −1.00 | +0.18 | – | −0.05 |
| 89 | Kassadin | −0.76 | −1.00 | −1.00 | −1.00 | +0.03 | – | +0.34 |
| 90 | Singed | −0.76 | −1.00 | −1.00 | −1.00 | +0.10 | – | +0.10 |
| 91 | Milio | −0.76 | −1.00 | −1.00 | −1.00 | +0.30 | −1.00 | −0.08 |
| 92 | Shen | −0.76 | −1.00 | −1.00 | −1.00 | +0.12 | – | −0.04 |
| 93 | Sett | −0.76 | −1.00 | −1.00 | −1.00 | +0.12 | – | −0.09 |
| 94 | Warwick | −0.76 | −1.00 | −1.00 | −1.00 | +0.12 | – | −0.10 |
| 95 | Nilah | −0.76 | −1.00 | −1.00 | −1.00 | +0.35 | −1.00 | −0.33 |
| 96 | Shaco | −0.77 | −1.00 | −1.00 | −1.00 | +0.10 | – | −0.07 |
| 97 | Sylas | −0.77 | −1.00 | −1.00 | −1.00 | +0.10 | – | −0.09 |
| 98 | Yone | −0.77 | −1.00 | −1.00 | −1.00 | +0.09 | – | −0.09 |
| 99 | Ornn | −0.77 | −1.00 | −1.00 | −1.00 | +0.08 | – | −0.08 |
| 100 | Cassiopeia | −0.77 | −1.00 | −1.00 | −1.00 | +0.16 | −1.00 | +0.14 |
| 101 | Diana | −0.77 | −1.00 | −1.00 | −1.00 | +0.11 | – | −0.18 |
| 102 | Akali | −0.77 | −1.00 | −1.00 | −1.00 | +0.06 | – | −0.04 |
| 103 | Tryndamere | −0.78 | −1.00 | −1.00 | −1.00 | +0.02 | – | −0.03 |
| 104 | Hecarim | −0.78 | −1.00 | −1.00 | −1.00 | +0.12 | – | −0.33 |
| 105 | Zed | −0.78 | −1.00 | −1.00 | −1.00 | +0.06 | – | −0.19 |
| 106 | Elise | −0.78 | −1.00 | −1.00 | −1.00 | +0.14 | −1.00 | −0.02 |
| 107 | Lee Sin | −0.78 | −1.00 | −1.00 | −1.00 | +0.03 | – | −0.13 |
| 108 | Naafiri | −0.78 | −1.00 | −1.00 | −1.00 | +0.03 | – | −0.13 |
| 109 | Lillia | −0.78 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | +0.21 |
| 110 | Rammus | −0.78 | −1.00 | −1.00 | −1.00 | −0.05 | – | +0.10 |
| 111 | Rek'Sai | −0.78 | −1.00 | −1.00 | −1.00 | +0.07 | – | −0.29 |
| 112 | Ahri | −0.78 | −1.00 | −1.00 | −1.00 | +0.08 | −1.00 | +0.10 |
| 113 | Riven | −0.78 | −1.00 | −1.00 | −1.00 | +0.07 | – | −0.32 |
| 114 | Fizz | −0.78 | −1.00 | −1.00 | −1.00 | +0.01 | – | −0.15 |
| 115 | Vi | −0.78 | −1.00 | −1.00 | −1.00 | +0.07 | – | −0.34 |
| 116 | Olaf | −0.79 | −1.00 | −1.00 | −1.00 | +0.03 | – | −0.22 |
| 117 | Evelynn | −0.79 | −1.00 | −1.00 | −1.00 | +0.07 | – | −0.34 |
| 118 | Maokai | −0.79 | −1.00 | −1.00 | −1.00 | −0.00 | – | −0.18 |
| 119 | Qiyana | −0.79 | −1.00 | −1.00 | −1.00 | −0.12 | – | +0.17 |
| 120 | Rell | −0.79 | −1.00 | −1.00 | −1.00 | +0.13 | −1.00 | −0.18 |
| 121 | Renekton | −0.79 | −1.00 | −1.00 | −1.00 | −0.00 | – | −0.21 |
| 122 | Alistar | −0.79 | −1.00 | −1.00 | −1.00 | +0.03 | – | −0.32 |
| 123 | Wukong | −0.79 | −1.00 | −1.00 | −1.00 | −0.02 | – | −0.18 |
| 124 | Pantheon | −0.79 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.21 |
| 125 | Galio | −0.79 | −1.00 | −1.00 | −1.00 | −0.06 | – | −0.09 |
| 126 | Fiddlesticks | −0.79 | −1.00 | −1.00 | −1.00 | +0.00 | −1.00 | +0.13 |
| 127 | Ekko | −0.79 | −1.00 | −1.00 | −1.00 | −0.09 | – | −0.04 |
| 128 | Katarina | −0.80 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.30 |
| 129 | Nautilus | −0.80 | −1.00 | −1.00 | −1.00 | −0.02 | −1.00 | +0.14 |
| 130 | Sejuani | −0.80 | −1.00 | −1.00 | −1.00 | −0.15 | – | +0.12 |
| 131 | Soraka | −0.80 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.05 |
| 132 | Leona | −0.80 | −1.00 | −1.00 | −1.00 | −0.04 | – | −0.27 |
| 133 | Xerath | −0.80 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | −0.15 |
| 134 | Ziggs | −0.80 | −1.00 | −1.00 | −1.00 | +0.13 | −1.00 | −0.37 |
| 135 | Taliyah | −0.80 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.08 |
| 136 | Kayn | −0.80 | −1.00 | −1.00 | −1.00 | −0.10 | – | −0.12 |
| 137 | Gragas | −0.80 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.20 |
| 138 | Amumu | −0.80 | −1.00 | −1.00 | −1.00 | −0.20 | – | +0.17 |
| 139 | Lux | −0.80 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | −0.19 |
| 140 | Locke | −0.80 | −1.00 | −1.00 | −1.00 | −0.12 | – | −0.09 |
| 141 | Kha'Zix | −0.80 | −1.00 | −1.00 | −1.00 | −0.09 | – | −0.21 |
| 142 | Veigar | −0.80 | −1.00 | −1.00 | −1.00 | +0.10 | −1.00 | −0.39 |
| 143 | Azir | −0.80 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.28 |
| 144 | Lissandra | −0.81 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | −0.08 |
| 145 | Zyra | −0.81 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.30 |
| 146 | Talon | −0.81 | −1.00 | −1.00 | −1.00 | −0.04 | – | −0.45 |
| 147 | Blitzcrank | −0.81 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.35 |
| 148 | Karthus | −0.81 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.34 |
| 149 | Skarner | −0.81 | −1.00 | −1.00 | −1.00 | −0.15 | – | −0.19 |
| 150 | Cho'Gath | −0.81 | −1.00 | −1.00 | −1.00 | −0.20 | – | −0.06 |
| 151 | Viktor | −0.81 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | −0.28 |
| 152 | Zoe | −0.82 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −0.36 |
| 153 | LeBlanc | −0.82 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | −0.38 |
| 154 | Bard | −0.82 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | −0.49 |
| 155 | Ryze | −0.82 | −1.00 | −1.00 | −1.00 | +0.09 | −1.00 | −0.64 |
| 156 | Brand | −0.82 | −1.00 | −1.00 | −1.00 | +0.00 | −1.00 | −0.39 |
| 157 | Nunu & Willump | −0.82 | −1.00 | −1.00 | −1.00 | −0.17 | – | −0.31 |
| 158 | Nami | −0.82 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | −0.37 |
| 159 | Vel'Koz | −0.82 | −1.00 | −1.00 | −1.00 | −0.14 | −1.00 | −0.05 |
| 160 | Sona | −0.83 | −1.00 | −1.00 | −1.00 | −0.08 | −1.00 | −0.27 |
| 161 | Vladimir | −0.83 | −1.00 | −1.00 | −1.00 | −0.08 | −1.00 | −0.32 |
| 162 | Akshan | −0.83 | −1.00 | −1.00 | −1.00 | −0.02 | −1.00 | −0.52 |
| 163 | Miss Fortune | −0.83 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | −0.36 |
| 164 | Vex | −0.83 | −1.00 | −1.00 | −1.00 | −0.12 | −1.00 | −0.32 |
| 165 | Seraphine | −0.83 | −1.00 | −1.00 | −1.00 | −0.13 | −1.00 | −0.30 |
| 166 | Nidalee | −0.84 | −1.00 | −1.00 | −1.00 | −0.06 | −1.00 | −0.57 |
| 167 | Twitch | −0.85 | −1.00 | −1.00 | −1.00 | −0.10 | −1.00 | −0.63 |
| 168 | Syndra | −0.85 | −1.00 | −1.00 | −1.00 | −0.18 | −1.00 | −0.48 |
| 169 | Briar | −0.85 | −1.00 | −1.00 | −1.00 | −0.24 | – | −0.62 |
| 170 | Renata Glasc | −0.86 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | −0.98 |
| 171 | Yuumi | −0.87 | −1.00 | −1.00 | −1.00 | −0.20 | −1.00 | −0.76 |
| 172 | Pyke | −0.87 | −1.00 | −1.00 | −1.00 | −0.25 | −1.00 | −0.70 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Kled's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Kled's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Kled` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Sivir (net +1.38)

- **1.00** spell shield: Spell Shield's spell shield blocks Kled's Chaaaaaaaarge!!!. Spell shield for 1.5 s, long enough to use ahead of Chaaaaaaaarge!!!. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Kled R Chaaaaaaaarge!!!)
- **0.44** spell shield: Spell Shield's spell shield blocks Kled's Bear Trap on a Rope. Spell shield for 1.5 s, long enough to use ahead of Bear Trap on a Rope. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Kled Q Bear Trap on a Rope)
- **0.16** range: Sivir's basic attacks reach 250 units farther than Kled's (500 vs 250 attack range). Kled closes the gap with Chaaaaaaaarge!!!, Jousting, Pocket Pistol. (Sivir basic attacks → Kled basic attacks)

#### 2. Vladimir (net +1.12)

- **1.00** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Kled's Chaaaaaaaarge!!!. Untargetable for 2 s, long enough to use ahead of Chaaaaaaaarge!!!. (Vladimir W Sanguine Pool → Kled R Chaaaaaaaarge!!!)
- **0.46** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Kled's Bear Trap on a Rope. Untargetable for 2 s, long enough to use ahead of Bear Trap on a Rope. (Vladimir W Sanguine Pool → Kled Q Bear Trap on a Rope)
- **0.05** range: Vladimir's basic attacks reach 200 units farther than Kled's (450 vs 250 attack range). Kled closes the gap with Chaaaaaaaarge!!!, Jousting, Pocket Pistol. (Vladimir basic attacks → Kled basic attacks)
- Watch out: Bear Trap on a Rope's airborne interrupts Vladimir's Tides of Blood (charge-up).

#### 3. Xayah (net +1.10)

- **1.00** untargetable: Featherstorm makes Xayah untargetable, dodging Kled's Chaaaaaaaarge!!!. Untargetable for 1.5 s, long enough to use ahead of Chaaaaaaaarge!!!. (Xayah R Featherstorm → Kled R Chaaaaaaaarge!!!)
- **0.31** untargetable: Featherstorm makes Xayah untargetable, dodging Kled's Bear Trap on a Rope. Untargetable for 1.5 s, long enough to use ahead of Bear Trap on a Rope. (Xayah R Featherstorm → Kled Q Bear Trap on a Rope)
- **0.13** range: Xayah's basic attacks reach 275 units farther than Kled's (525 vs 250 attack range). Kled closes the gap with Chaaaaaaaarge!!!, Jousting, Pocket Pistol. (Xayah basic attacks → Kled basic attacks)
- Watch out: Chaaaaaaaarge!!! makes Kled immune to Xayah's Bladecaller (root).

#### 4. Nocturne (net +1.06)

- **1.00** spell shield: Shroud of Darkness's spell shield blocks Kled's Chaaaaaaaarge!!!. Spell shield for 1.5 s, long enough to use ahead of Chaaaaaaaarge!!!. A spell shield blocks only the first enemy ability that reaches it. (Nocturne W Shroud of Darkness → Kled R Chaaaaaaaarge!!!)
- **0.52** spell shield: Shroud of Darkness's spell shield blocks Kled's Bear Trap on a Rope. Spell shield for 1.5 s, long enough to use ahead of Bear Trap on a Rope. A spell shield blocks only the first enemy ability that reaches it. (Nocturne W Shroud of Darkness → Kled Q Bear Trap on a Rope)
- **0.20** cc immunity: Paranoia is displacement immune, ignoring Kled's Chaaaaaaaarge!!! (airborne) during it. Only during Paranoia. (Nocturne R Paranoia → Kled R Chaaaaaaaarge!!!)
- Watch out: Chaaaaaaaarge!!! makes Kled immune to Nocturne's Paranoia (nearsight).

#### 5. Zed (net +1.04)

- **1.00** untargetable: Death Mark makes Zed untargetable, dodging Kled's Chaaaaaaaarge!!!. Untargetable for 0.6 s; Chaaaaaaaarge!!! takes 0.5 s to land, enough to react. (Zed R Death Mark → Kled R Chaaaaaaaarge!!!)
- **0.31** untargetable: Death Mark makes Zed untargetable, dodging Kled's Bear Trap on a Rope. Untargetable for 0.6 s; Bear Trap on a Rope takes 0.75 s to land, enough to react. (Zed R Death Mark → Kled Q Bear Trap on a Rope)
- Watch out: Kled's basic attacks reach 125 units farther than Zed's (250 vs 125 attack range).

#### 6. Gwen (net +1.00)

- **1.00** untargetable: Hallowed Mist makes Gwen untargetable, dodging Kled's Chaaaaaaaarge!!!. Untargetable for ?; Chaaaaaaaarge!!! takes 0.5 s to land, enough to react. Does not destroy inbound projectiles for non-champion missiles but does so for champion missiles that attempt to pass through the mist, special cased to be targetable to turrets and monsters as well as enemies inside the mist. (Gwen W Hallowed Mist → Kled R Chaaaaaaaarge!!!)
- **0.44** untargetable: Hallowed Mist makes Gwen untargetable, dodging Kled's Bear Trap on a Rope. Untargetable for ?; Bear Trap on a Rope takes 0.75 s to land, enough to react. Does not destroy inbound projectiles for non-champion missiles but does so for champion missiles that attempt to pass through the mist, special cased to be targetable to turrets and monsters as well as enemies inside the mist. (Gwen W Hallowed Mist → Kled Q Bear Trap on a Rope)
- Watch out: Chaaaaaaaarge!!! makes Kled immune to Gwen's Needlework (slow).

#### 7. Rek'Sai (net +0.98)

- **1.00** untargetable: Void Rush makes Rek'Sai untargetable, dodging Kled's Chaaaaaaaarge!!!. Untargetable for 1.5 s, long enough to use ahead of Chaaaaaaaarge!!!. (Rek'Sai R Void Rush → Kled R Chaaaaaaaarge!!!)
- **0.32** untargetable: Void Rush makes Rek'Sai untargetable, dodging Kled's Bear Trap on a Rope. Untargetable for 1.5 s, long enough to use ahead of Bear Trap on a Rope. (Rek'Sai R Void Rush → Kled Q Bear Trap on a Rope)
- **0.21** cc immunity: Void Rush is displacement immune, ignoring Kled's Chaaaaaaaarge!!! (airborne) during it. Only during Void Rush (1.5 s). (Rek'Sai R Void Rush → Kled R Chaaaaaaaarge!!!)
- Watch out: Chaaaaaaaarge!!! makes Kled immune to Rek'Sai's Unburrow (airborne).

#### 8. Fiora (net +0.97)

- **1.00** parry: Riposte parries Kled's Chaaaaaaaarge!!! and stuns back. Parry for 0.75 s; Chaaaaaaaarge!!! takes 0.5 s to land, enough to react. Negating Chaaaaaaaarge!!!'s immobilizing effect turns Riposte's slow into a stun (2 s). (Fiora W Riposte → Kled R Chaaaaaaaarge!!!)
- **0.56** parry: Riposte parries Kled's Bear Trap on a Rope and stuns back. Parry for 0.75 s; Bear Trap on a Rope takes 0.75 s to land, enough to react. Negating Bear Trap on a Rope's immobilizing effect turns Riposte's slow into a stun (2 s). (Fiora W Riposte → Kled Q Bear Trap on a Rope)
- **0.10** attack speed slow: Riposte cuts Kled's attack speed by 25% for 2 s. 2 s on a 16 s cooldown. (Fiora W Riposte → Kled basic attacks)
- Watch out: Chaaaaaaaarge!!! makes Kled immune to Fiora's Riposte (cripple, slow, stun).

#### 9. Udyr (net +0.94)

- **1.00** cc immunity: Blazing Stampede makes Udyr immune to Kled's Chaaaaaaaarge!!! (airborne). Immune for 1.5 s, long enough to use ahead of Chaaaaaaaarge!!!. (Udyr E Blazing Stampede → Kled R Chaaaaaaaarge!!!)
- **0.70** cc immunity: Blazing Stampede makes Udyr immune to Kled's Bear Trap on a Rope (airborne, slow). Immune for 1.5 s, long enough to use ahead of Bear Trap on a Rope. (Udyr E Blazing Stampede → Kled Q Bear Trap on a Rope)
- Watch out: Chaaaaaaaarge!!! makes Kled immune to Udyr's Blazing Stampede (stun).

#### 10. Master Yi (net +0.92)

- **1.00** untargetable: Alpha Strike makes Master Yi untargetable, dodging Kled's Chaaaaaaaarge!!!. Untargetable for ?; Chaaaaaaaarge!!! takes 0.5 s to land, enough to react. (Master Yi Q Alpha Strike → Kled R Chaaaaaaaarge!!!)
- **0.44** untargetable: Alpha Strike makes Master Yi untargetable, dodging Kled's Bear Trap on a Rope. Untargetable for ?; Bear Trap on a Rope takes 0.75 s to land, enough to react. (Master Yi Q Alpha Strike → Kled Q Bear Trap on a Rope)
- **0.08** cc immunity: Highlander makes Master Yi immune to Kled's Bear Trap on a Rope (slow). Highlander lasts 7 s on a 85 s cooldown. (Master Yi R Highlander → Kled Q Bear Trap on a Rope)
- Watch out: Bear Trap on a Rope's airborne interrupts Master Yi's Meditate (normal channel).

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Sivir | +1.38 | 1.38 | 0.00 |  |
| 2 | Vladimir | +1.12 | 1.28 | 0.16 |  |
| 3 | Xayah | +1.10 | 1.29 | 0.19 |  |
| 4 | Nocturne | +1.06 | 1.50 | 0.44 |  |
| 5 | Zed | +1.04 | 1.16 | 0.12 |  |
| 6 | Gwen | +1.00 | 1.22 | 0.22 |  |
| 7 | Rek'Sai | +0.98 | 1.22 | 0.24 |  |
| 8 | Fiora | +0.97 | 1.31 | 0.34 |  |
| 9 | Udyr | +0.94 | 1.35 | 0.41 |  |
| 10 | Master Yi | +0.92 | 1.33 | 0.41 |  |
| 11 | Olaf | +0.85 | 1.16 | 0.31 |  |
| 12 | Aurora | +0.80 | 1.32 | 0.52 |  |
| 13 | Zaahen | +0.69 | 1.16 | 0.47 |  |
| 14 | Samira | +0.65 | 0.85 | 0.20 | projectile block (Blade Whirl), projectile block (Blade Whirl) |
| 15 | Yuumi | +0.64 | 1.44 | 0.80 |  |
| 16 | Morgana | +0.61 | 1.29 | 0.68 |  |
| 17 | Fizz | +0.59 | 1.33 | 0.74 |  |
| 18 | Gangplank | +0.57 | 1.00 | 0.43 |  |
| 19 | Evelynn | +0.55 | 1.16 | 0.61 |  |
| 20 | Lissandra | +0.53 | 1.31 | 0.78 |  |
| 21 | Mel | +0.51 | 0.82 | 0.31 | projectile block (Rebuttal), projectile block (Rebuttal) |
| 22 | Bard | +0.50 | 1.28 | 0.78 |  |
| 23 | Vex | +0.50 | 0.80 | 0.30 |  |
| 24 | Jinx | +0.47 | 0.69 | 0.22 | dash stop (Flame Chompers!) |
| 25 | Camille | +0.39 | 1.21 | 0.82 |  |
| 26 | Sion | +0.39 | 1.17 | 0.78 |  |
| 27 | Kalista | +0.39 | 0.99 | 0.60 |  |
| 28 | Teemo | +0.31 | 0.65 | 0.34 | blind (Blinding Dart) |
| 29 | Singed | +0.28 | 0.92 | 0.64 | grounding (Mega Adhesive) |
| 30 | Ahri | +0.28 | 0.61 | 0.33 |  |
| 31 | Yasuo | +0.27 | 0.83 | 0.56 | projectile block (Wind Wall), projectile block (Wind Wall) |
| 32 | Veigar | +0.24 | 0.57 | 0.33 |  |
| 33 | Alistar | +0.23 | 0.93 | 0.70 |  |
| 34 | Shaco | +0.22 | 1.16 | 0.94 |  |
| 35 | Viktor | +0.15 | 0.62 | 0.47 |  |
| 36 | Maokai | +0.14 | 1.29 | 1.15 |  |
| 37 | Hwei | +0.13 | 0.68 | 0.55 | dash stop (Grim Visage) |
| 38 | Kayn | +0.12 | 1.16 | 1.04 |  |
| 39 | Jax | +0.12 | 0.44 | 0.32 | attack dodge (Counter Strike) |
| 40 | Kayle | +0.12 | 0.17 | 0.05 |  |
| 41 | Zeri | +0.12 | 0.17 | 0.05 |  |
| 42 | Corki | +0.12 | 0.12 | 0.00 |  |
| 43 | Ezreal | +0.12 | 0.12 | 0.00 |  |
| 44 | Nasus | +0.11 | 0.42 | 0.31 | attack speed slow (Wither) |
| 45 | Kindred | +0.11 | 0.16 | 0.05 |  |
| 46 | Braum | +0.10 | 1.13 | 1.03 | projectile block (Unbreakable), projectile block (Unbreakable) |
| 47 | Rengar | +0.10 | 1.03 | 0.93 |  |
| 48 | Nidalee | +0.10 | 0.10 | 0.00 |  |
| 49 | Yunara | +0.07 | 0.15 | 0.08 |  |
| 50 | Cassiopeia | +0.06 | 0.80 | 0.74 | grounding (Miasma) |
| 51 | Illaoi | +0.06 | 0.24 | 0.18 |  |
| 52 | Lulu | +0.05 | 0.53 | 0.48 |  |
| 53 | Kog'Maw | +0.04 | 0.09 | 0.05 |  |
| 54 | Malzahar | +0.03 | 1.03 | 1.00 |  |
| 55 | Graves | +0.01 | 0.07 | 0.06 |  |
| 56 | Nilah | -0.02 | 0.38 | 0.40 |  |
| 57 | Warwick | -0.04 | 1.47 | 1.51 |  |
| 58 | Garen | -0.04 | 0.18 | 0.22 |  |
| 59 | Smolder | -0.04 | 0.12 | 0.16 |  |
| 60 | Milio | -0.10 | 0.22 | 0.32 |  |
| 61 | Tryndamere | -0.13 | 0.00 | 0.13 |  |
| 62 | Kennen | -0.14 | 0.11 | 0.25 |  |
| 63 | Annie | -0.15 | 0.10 | 0.25 |  |
| 64 | Draven | -0.19 | 0.14 | 0.33 |  |
| 65 | Twitch | -0.20 | 0.16 | 0.36 |  |
| 66 | Kai'Sa | -0.20 | 0.13 | 0.33 |  |
| 67 | Elise | -0.20 | 0.12 | 0.32 |  |
| 68 | Zilean | -0.21 | 0.12 | 0.33 |  |
| 69 | Zoe | -0.21 | 0.12 | 0.33 |  |
| 70 | Volibear | -0.22 | 0.24 | 0.46 |  |
| 71 | Lux | -0.24 | 0.11 | 0.35 |  |
| 72 | Jayce | -0.24 | 0.10 | 0.34 |  |
| 73 | Kassadin | -0.25 | 0.00 | 0.25 |  |
| 74 | Soraka | -0.27 | 0.10 | 0.37 |  |
| 75 | Brand | -0.28 | 0.08 | 0.36 |  |
| 76 | Syndra | -0.28 | 0.08 | 0.36 |  |
| 77 | Locke | -0.28 | 0.00 | 0.28 |  |
| 78 | Swain | -0.29 | 0.07 | 0.36 |  |
| 79 | Dr. Mundo | -0.32 | 0.00 | 0.32 |  |
| 80 | Ekko | -0.32 | 0.00 | 0.32 |  |
| 81 | Renekton | -0.32 | 0.00 | 0.32 |  |
| 82 | Heimerdinger | -0.33 | 0.15 | 0.48 |  |
| 83 | Ziggs | -0.33 | 0.10 | 0.43 |  |
| 84 | LeBlanc | -0.33 | 0.08 | 0.41 |  |
| 85 | Shyvana | -0.34 | 0.24 | 0.58 |  |
| 86 | Karma | -0.36 | 0.08 | 0.44 |  |
| 87 | Irelia | -0.38 | 0.00 | 0.38 |  |
| 88 | Yorick | -0.38 | 0.00 | 0.38 |  |
| 89 | Quinn | -0.39 | 0.13 | 0.52 |  |
| 90 | Lucian | -0.41 | 0.12 | 0.53 |  |
| 91 | Anivia | -0.41 | 0.10 | 0.51 |  |
| 92 | Rumble | -0.41 | 0.00 | 0.41 |  |
| 93 | Taric | -0.41 | 0.00 | 0.41 |  |
| 94 | Mordekaiser | -0.43 | 0.10 | 0.53 |  |
| 95 | Akali | -0.43 | 0.00 | 0.43 |  |
| 96 | Bel'Veth | -0.43 | 0.00 | 0.43 |  |
| 97 | Ashe | -0.44 | 0.16 | 0.60 |  |
| 98 | Miss Fortune | -0.45 | 0.12 | 0.57 |  |
| 99 | Senna | -0.47 | 0.14 | 0.61 |  |
| 100 | Katarina | -0.47 | 0.12 | 0.59 |  |
| 101 | Varus | -0.49 | 0.23 | 0.72 |  |
| 102 | Aatrox | -0.49 | 0.00 | 0.49 |  |
| 103 | Thresh | -0.51 | 0.06 | 0.57 |  |
| 104 | Darius | -0.51 | 0.00 | 0.51 |  |
| 105 | Trundle | -0.51 | 0.00 | 0.51 |  |
| 106 | Vayne | -0.52 | 0.16 | 0.68 |  |
| 107 | Gnar | -0.52 | 0.11 | 0.63 |  |
| 108 | Ivern | -0.52 | 0.06 | 0.58 |  |
| 109 | Sylas | -0.52 | 0.00 | 0.52 |  |
| 110 | Karthus | -0.53 | 0.06 | 0.59 |  |
| 111 | Riven | -0.54 | 0.00 | 0.54 |  |
| 112 | Talon | -0.54 | 0.00 | 0.54 |  |
| 113 | Sett | -0.55 | 0.24 | 0.79 |  |
| 114 | Caitlyn | -0.56 | 0.18 | 0.74 |  |
| 115 | Yone | -0.57 | 0.52 | 1.09 |  |
| 116 | Malphite | -0.60 | 0.51 | 1.11 |  |
| 117 | Orianna | -0.60 | 0.09 | 0.69 |  |
| 118 | Sona | -0.61 | 0.15 | 0.76 |  |
| 119 | Tristana | -0.62 | 0.18 | 0.80 |  |
| 120 | Poppy | -0.63 | 0.69 | 1.32 | dash stop (Steadfast Presence), dash stop (Steadfast Presence) |
| 121 | Twisted Fate | -0.64 | 0.15 | 0.79 |  |
| 122 | Azir | -0.64 | 0.10 | 0.74 |  |
| 123 | Cho'Gath | -0.64 | 0.00 | 0.64 |  |
| 124 | Vel'Koz | -0.65 | 0.09 | 0.74 |  |
| 125 | Aurelion Sol | -0.66 | 0.08 | 0.74 |  |
| 126 | Akshan | -0.67 | 0.11 | 0.78 |  |
| 127 | Jhin | -0.67 | 0.10 | 0.77 |  |
| 128 | Lee Sin | -0.69 | 0.00 | 0.69 |  |
| 129 | Xerath | -0.70 | 0.09 | 0.79 |  |
| 130 | Aphelios | -0.72 | 0.21 | 0.93 |  |
| 131 | K'Sante | -0.73 | 0.47 | 1.20 |  |
| 132 | Blitzcrank | -0.73 | 0.00 | 0.73 |  |
| 133 | Zyra | -0.77 | 0.10 | 0.87 |  |
| 134 | Ryze | -0.77 | 0.09 | 0.86 |  |
| 135 | Diana | -0.77 | 0.00 | 0.77 |  |
| 136 | Kha'Zix | -0.78 | 0.00 | 0.78 |  |
| 137 | Shen | -0.80 | 0.42 | 1.22 | attack block (Spirit's Refuge) |
| 138 | Urgot | -0.81 | 0.03 | 0.84 |  |
| 139 | Lillia | -0.81 | 0.02 | 0.83 |  |
| 140 | Renata Glasc | -0.84 | 0.14 | 0.98 |  |
| 141 | Nami | -0.84 | 0.08 | 0.92 |  |
| 142 | Amumu | -0.86 | 0.27 | 1.13 |  |
| 143 | Seraphine | -0.86 | 0.10 | 0.96 |  |
| 144 | Hecarim | -0.87 | 0.25 | 1.12 |  |
| 145 | Jarvan IV | -0.87 | 0.24 | 1.11 |  |
| 146 | Pyke | -0.90 | 0.00 | 0.90 |  |
| 147 | Skarner | -0.92 | 0.09 | 1.01 |  |
| 148 | Fiddlesticks | -0.92 | 0.06 | 0.98 |  |
| 149 | Rakan | -0.94 | 0.00 | 0.94 |  |
| 150 | Xin Zhao | -0.96 | 0.00 | 0.96 |  |
| 151 | Leona | -0.97 | 0.00 | 0.97 |  |
| 152 | Wukong | -0.98 | 0.00 | 0.98 |  |
| 153 | Janna | -0.99 | 0.14 | 1.13 |  |
| 154 | Naafiri | -0.99 | 0.00 | 0.99 |  |
| 155 | Nautilus | -1.00 | 0.00 | 1.00 |  |
| 156 | Zac | -1.02 | 0.60 | 1.62 | dash stop (Stretching Strikes), dash stop (Stretching Strikes) |
| 157 | Ornn | -1.02 | 0.24 | 1.26 |  |
| 158 | Neeko | -1.04 | 0.08 | 1.12 |  |
| 159 | Ambessa | -1.06 | 0.00 | 1.06 |  |
| 160 | Rammus | -1.07 | 0.41 | 1.48 | attack reflect (Defensive Ball Curl) |
| 161 | Rell | -1.07 | 0.00 | 1.07 |  |
| 162 | Briar | -1.11 | 0.00 | 1.11 |  |
| 163 | Sejuani | -1.13 | 0.00 | 1.13 |  |
| 164 | Nunu & Willump | -1.14 | 0.19 | 1.33 |  |
| 165 | Pantheon | -1.16 | 0.00 | 1.16 |  |
| 166 | Gragas | -1.22 | 0.00 | 1.22 |  |
| 167 | Viego | -1.28 | 0.24 | 1.52 |  |
| 168 | Vi | -1.39 | 0.24 | 1.63 |  |
| 169 | Qiyana | -1.44 | 0.00 | 1.44 |  |
| 170 | Tahm Kench | -1.54 | 0.00 | 1.54 |  |
| 171 | Galio | -1.65 | 0.00 | 1.65 |  |
| 172 | Taliyah | -1.71 | 0.09 | 1.80 |  |

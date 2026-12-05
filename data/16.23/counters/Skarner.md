# Counters to Skarner (patch 26.23)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Skarner: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Skarner wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Skarner --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Udyr | +0.87 | +1.00 | +1.00 | +1.00 | +0.15 | +1.00 | +0.99 |
| 2 | Trundle | +0.84 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | +0.93 |
| 3 | Shyvana | +0.84 | +1.00 | +1.00 | +1.00 | +0.06 | +1.00 | +0.68 |
| 4 | Poppy | +0.84 | +1.00 | +1.00 | +1.00 | +0.25 | – | +0.38 |
| 5 | Fiora | +0.84 | +1.00 | +1.00 | +1.00 | +0.35 | – | +0.04 |
| 6 | Vayne | +0.84 | +1.00 | +1.00 | +1.00 | +0.24 | +1.00 | +0.04 |
| 7 | K'Sante | +0.84 | +1.00 | +1.00 | +1.00 | +0.34 | – | +0.05 |
| 8 | Nasus | +0.83 | +1.00 | +1.00 | +1.00 | +0.18 | +1.00 | +0.01 |
| 9 | Rakan | +0.83 | +1.00 | +1.00 | +1.00 | +0.10 | +1.00 | +0.27 |
| 10 | Ashe | +0.82 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | +0.70 |
| 11 | Darius | +0.82 | +1.00 | +1.00 | +1.00 | +0.14 | – | +0.41 |
| 12 | Aphelios | +0.82 | +1.00 | +1.00 | +1.00 | +0.17 | +1.00 | −0.12 |
| 13 | Warwick | +0.82 | +1.00 | +1.00 | +1.00 | +0.13 | – | +0.36 |
| 14 | Yorick | +0.82 | +1.00 | +1.00 | +1.00 | +0.13 | – | +0.35 |
| 15 | Jarvan IV | +0.82 | +1.00 | +1.00 | +1.00 | +0.14 | – | +0.30 |
| 16 | Morgana | +0.82 | +1.00 | +1.00 | +1.00 | +0.07 | +1.00 | +0.16 |
| 17 | Senna | +0.82 | +1.00 | +1.00 | +1.00 | +0.10 | +1.00 | +0.03 |
| 18 | Twisted Fate | +0.82 | +1.00 | +1.00 | +1.00 | +0.16 | +1.00 | −0.16 |
| 19 | Quinn | +0.82 | +1.00 | +1.00 | +1.00 | +0.08 | +1.00 | +0.08 |
| 20 | Neeko | +0.81 | +1.00 | +1.00 | +1.00 | +0.12 | +1.00 | −0.07 |
| 21 | Varus | +0.81 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | +0.50 |
| 22 | Camille | +0.81 | +1.00 | +1.00 | +1.00 | +0.03 | – | +0.55 |
| 23 | Kled | +0.81 | +1.00 | +1.00 | +1.00 | +0.15 | – | +0.19 |
| 24 | Milio | +0.81 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | +0.13 |
| 25 | Cho'Gath | +0.81 | +1.00 | +1.00 | +1.00 | +0.10 | – | +0.28 |
| 26 | Olaf | +0.81 | +1.00 | +1.00 | +1.00 | +0.09 | +1.00 | −0.08 |
| 27 | Zac | +0.81 | +1.00 | +1.00 | +1.00 | +0.12 | – | +0.19 |
| 28 | Shen | +0.81 | +1.00 | +1.00 | +1.00 | +0.12 | – | +0.20 |
| 29 | Hecarim | +0.81 | +1.00 | +1.00 | +1.00 | +0.07 | – | +0.31 |
| 30 | Zaahen | +0.81 | +1.00 | +1.00 | +1.00 | +0.08 | – | +0.26 |
| 31 | Sett | +0.80 | +1.00 | +1.00 | +1.00 | +0.11 | – | +0.16 |
| 32 | Aatrox | +0.80 | +1.00 | +1.00 | +1.00 | +0.08 | – | +0.23 |
| 33 | Aurora | +0.80 | +1.00 | +1.00 | +1.00 | +0.03 | +1.00 | −0.00 |
| 34 | Ambessa | +0.80 | +1.00 | +1.00 | +1.00 | +0.10 | – | +0.15 |
| 35 | Corki | +0.80 | +1.00 | +1.00 | +1.00 | +0.05 | +1.00 | −0.10 |
| 36 | Gangplank | +0.80 | +1.00 | +1.00 | +1.00 | +0.14 | – | +0.01 |
| 37 | Gwen | +0.80 | +1.00 | +1.00 | +1.00 | +0.13 | – | +0.04 |
| 38 | Kayle | +0.80 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | −0.08 |
| 39 | Malphite | +0.80 | +1.00 | +1.00 | +1.00 | +0.09 | – | +0.16 |
| 40 | Pantheon | +0.80 | +1.00 | +1.00 | +1.00 | +0.07 | – | +0.21 |
| 41 | Kog'Maw | +0.80 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | −0.01 |
| 42 | Sion | +0.80 | +1.00 | +1.00 | +1.00 | +0.10 | – | +0.10 |
| 43 | Mordekaiser | +0.80 | +1.00 | +1.00 | +1.00 | +0.04 | – | +0.29 |
| 44 | Ivern | +0.80 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | −0.13 |
| 45 | Smolder | +0.80 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.06 |
| 46 | Garen | +0.80 | +1.00 | +1.00 | +1.00 | +0.13 | – | −0.01 |
| 47 | Illaoi | +0.80 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | −0.07 |
| 48 | Volibear | +0.80 | +1.00 | +1.00 | +1.00 | +0.00 | – | +0.32 |
| 49 | Jax | +0.80 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | +0.12 |
| 50 | Kalista | +0.79 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.02 |
| 51 | Alistar | +0.79 | +1.00 | +1.00 | +1.00 | +0.04 | – | +0.14 |
| 52 | Taric | +0.79 | +1.00 | +1.00 | +1.00 | +0.03 | – | +0.13 |
| 53 | Sivir | +0.79 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | −0.05 |
| 54 | Nocturne | +0.79 | +1.00 | +1.00 | +1.00 | −0.01 | – | +0.26 |
| 55 | Rammus | +0.79 | +1.00 | +1.00 | +1.00 | +0.02 | – | +0.13 |
| 56 | Graves | +0.79 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | −0.25 |
| 57 | Bel'Veth | +0.79 | +1.00 | +1.00 | +1.00 | +0.03 | – | +0.07 |
| 58 | Briar | +0.79 | +1.00 | +1.00 | +1.00 | −0.04 | – | +0.26 |
| 59 | Yasuo | +0.78 | +1.00 | +1.00 | +1.00 | −0.00 | – | +0.13 |
| 60 | Dr. Mundo | +0.78 | +1.00 | +1.00 | +1.00 | +0.03 | – | +0.01 |
| 61 | Lulu | +0.78 | +1.00 | +1.00 | +1.00 | −0.14 | +1.00 | +0.03 |
| 62 | Diana | +0.78 | +1.00 | +1.00 | +1.00 | −0.02 | – | +0.02 |
| 63 | Viego | +0.77 | +1.00 | +1.00 | +1.00 | −0.10 | – | +0.25 |
| 64 | Kai'Sa | +0.77 | +1.00 | +1.00 | +1.00 | −0.15 | +1.00 | −0.10 |
| 65 | Hwei | +0.77 | +1.00 | +1.00 | +0.71 | +0.12 | +1.00 | +0.24 |
| 66 | Karma | +0.77 | +1.00 | +1.00 | +1.00 | −0.17 | +1.00 | −0.06 |
| 67 | Leona | +0.77 | +1.00 | +1.00 | +1.00 | −0.01 | – | −0.12 |
| 68 | Wukong | +0.76 | +1.00 | +1.00 | +1.00 | −0.08 | – | −0.06 |
| 69 | Renekton | +0.76 | +1.00 | +1.00 | +1.00 | −0.09 | – | −0.06 |
| 70 | Braum | +0.76 | +1.00 | +1.00 | +1.00 | −0.11 | – | −0.02 |
| 71 | Rek'Sai | +0.76 | +1.00 | +1.00 | +1.00 | −0.08 | – | −0.13 |
| 72 | Lee Sin | +0.76 | +1.00 | +1.00 | +1.00 | −0.13 | – | −0.02 |
| 73 | Rumble | +0.76 | +1.00 | +1.00 | +1.00 | −0.13 | – | −0.01 |
| 74 | Kayn | +0.75 | +0.91 | +0.91 | +0.91 | +0.13 | – | +0.42 |
| 75 | Tryndamere | +0.75 | +1.00 | +1.00 | +1.00 | −0.17 | – | −0.06 |
| 76 | Xin Zhao | +0.74 | +1.00 | +1.00 | +1.00 | −0.17 | – | −0.11 |
| 77 | Yunara | +0.74 | +0.94 | +0.94 | +1.00 | −0.14 | +1.00 | −0.07 |
| 78 | Elise | +0.71 | +1.00 | +1.00 | +1.00 | +0.03 | +0.04 | +0.09 |
| 79 | Ezreal | +0.69 | +0.93 | +0.93 | +0.69 | −0.03 | +0.97 | −0.09 |
| 80 | Zilean | +0.68 | +1.00 | +1.00 | +0.56 | −0.14 | +1.00 | −0.14 |
| 81 | Janna | +0.62 | +1.00 | +1.00 | +0.04 | +0.06 | +1.00 | +0.00 |
| 82 | Thresh | +0.61 | +1.00 | +1.00 | +0.00 | +0.04 | +1.00 | +0.09 |
| 83 | Nilah | +0.61 | +1.00 | +1.00 | +0.00 | +0.23 | – | +0.28 |
| 84 | Riven | +0.60 | +1.00 | +1.00 | +0.00 | +0.17 | – | +0.38 |
| 85 | Teemo | +0.59 | +1.00 | +1.00 | +0.04 | −0.04 | +1.00 | −0.26 |
| 86 | Xayah | +0.56 | +1.00 | +0.00 | +1.00 | +0.05 | +1.00 | −0.05 |
| 87 | Lillia | +0.54 | +1.00 | +1.00 | −0.29 | −0.09 | +1.00 | +0.24 |
| 88 | Zeri | +0.51 | +1.00 | +1.00 | −0.36 | −0.12 | +1.00 | +0.07 |
| 89 | Lux | +0.49 | +0.88 | +0.88 | +0.07 | +0.10 | +0.04 | +0.25 |
| 90 | Tristana | +0.42 | +1.00 | +1.00 | −0.83 | −0.07 | +1.00 | +0.01 |
| 91 | Kennen | +0.40 | +1.00 | +1.00 | −1.00 | −0.07 | +1.00 | +0.22 |
| 92 | Gnar | +0.39 | +1.00 | +1.00 | −1.00 | −0.06 | +1.00 | −0.08 |
| 93 | Gragas | +0.37 | +1.00 | +1.00 | −1.00 | +0.11 | – | +0.33 |
| 94 | Yone | +0.37 | +1.00 | +1.00 | −1.00 | +0.03 | – | +0.53 |
| 95 | Fizz | +0.34 | +1.00 | +1.00 | −1.00 | −0.01 | – | +0.24 |
| 96 | Draven | +0.33 | +0.58 | +0.14 | +0.20 | +0.06 | +1.00 | −0.07 |
| 97 | Maokai | +0.28 | +0.00 | +1.00 | +0.00 | −0.03 | – | +0.19 |
| 98 | Caitlyn | +0.28 | +1.00 | +1.00 | −1.00 | +0.13 | −0.24 | −0.33 |
| 99 | Jayce | +0.24 | +1.00 | −1.00 | +1.00 | +0.04 | – | +0.22 |
| 100 | Swain | +0.23 | +1.00 | +0.20 | −0.83 | +0.03 | +1.00 | −0.13 |
| 101 | Vi | +0.22 | +1.00 | −1.00 | +1.00 | −0.09 | – | +0.23 |
| 102 | Urgot | +0.21 | +1.00 | +1.00 | −1.00 | +0.17 | −1.00 | −0.29 |
| 103 | Lucian | +0.19 | +1.00 | +0.22 | −1.00 | −0.13 | +1.00 | +0.01 |
| 104 | Samira | +0.18 | +1.00 | +1.00 | −1.00 | −0.06 | −1.00 | −0.13 |
| 105 | Bard | +0.16 | −0.13 | +1.00 | −0.45 | +0.10 | +0.03 | +0.18 |
| 106 | Master Yi | +0.09 | −1.00 | +1.00 | +0.00 | −0.08 | +1.00 | +0.01 |
| 107 | Tahm Kench | +0.09 | +0.10 | +0.10 | +0.10 | +0.05 | – | +0.00 |
| 108 | Anivia | +0.07 | +0.10 | +0.13 | +0.01 | −0.07 | +0.10 | +0.19 |
| 109 | Singed | +0.05 | +0.07 | +0.09 | +0.07 | −0.08 | – | +0.08 |
| 110 | Irelia | +0.04 | +1.00 | −1.00 | +0.14 | −0.06 | – | +0.34 |
| 111 | Brand | −0.02 | −0.49 | +0.78 | −1.00 | +0.09 | +1.00 | −0.12 |
| 112 | Annie | −0.09 | −0.62 | +0.04 | −0.37 | +0.14 | +1.00 | +0.21 |
| 113 | Heimerdinger | −0.11 | +0.17 | −0.99 | +0.86 | +0.15 | −1.00 | −0.08 |
| 114 | Orianna | −0.16 | +0.00 | −1.00 | +0.00 | −0.14 | +1.00 | +0.19 |
| 115 | Soraka | −0.21 | −0.10 | −0.52 | −0.24 | +0.03 | −0.09 | +0.00 |
| 116 | Ornn | −0.21 | −1.00 | +1.00 | −1.00 | +0.09 | – | −0.03 |
| 117 | Zyra | −0.23 | +0.06 | −0.04 | −0.98 | +0.06 | −0.45 | +0.05 |
| 118 | Veigar | −0.24 | −0.57 | −0.16 | −0.13 | +0.12 | −0.51 | +0.04 |
| 119 | Nami | −0.34 | −0.29 | −0.29 | −0.32 | −0.17 | −0.86 | −0.23 |
| 120 | Sejuani | −0.35 | −1.00 | −1.00 | +1.00 | −0.14 | – | +0.18 |
| 121 | Sylas | −0.35 | −1.00 | −1.00 | +1.00 | −0.00 | – | −0.24 |
| 122 | Kindred | −0.35 | −0.50 | −0.50 | +0.00 | +0.00 | −1.00 | +0.00 |
| 123 | Zed | −0.49 | +0.00 | −1.00 | −1.00 | +0.02 | – | +0.13 |
| 124 | Syndra | −0.56 | −1.00 | −1.00 | +0.04 | +0.13 | −1.00 | +0.34 |
| 125 | Vel'Koz | −0.57 | −1.00 | −1.00 | +0.01 | +0.11 | −1.00 | +0.30 |
| 126 | Rell | −0.58 | −1.00 | −1.00 | −1.00 | +0.14 | +1.00 | −0.00 |
| 127 | Ahri | −0.67 | −1.00 | −1.00 | −1.00 | +0.13 | −0.07 | +0.32 |
| 128 | Mel | −0.69 | −1.00 | −1.00 | −1.00 | +0.08 | +0.00 | +0.03 |
| 129 | Lissandra | −0.69 | −1.00 | −1.00 | −1.00 | +0.12 | +0.00 | −0.19 |
| 130 | Vex | −0.69 | −1.00 | −1.00 | −0.40 | −0.14 | −0.97 | +0.12 |
| 131 | Rengar | −0.71 | −1.00 | −1.00 | −1.00 | +0.29 | – | +0.37 |
| 132 | Jhin | −0.72 | −0.98 | −0.98 | −0.83 | −0.07 | −0.34 | −0.28 |
| 133 | Kassadin | −0.75 | −1.00 | −1.00 | −1.00 | +0.08 | – | +0.34 |
| 134 | Amumu | −0.75 | −1.00 | −1.00 | −1.00 | +0.06 | – | +0.36 |
| 135 | Nautilus | −0.75 | −1.00 | −1.00 | −1.00 | +0.10 | – | +0.12 |
| 136 | Blitzcrank | −0.76 | −1.00 | −1.00 | −1.00 | +0.12 | – | +0.02 |
| 137 | Xerath | −0.77 | −1.00 | −1.00 | −1.00 | +0.10 | −1.00 | +0.32 |
| 138 | Ziggs | −0.78 | −1.00 | −1.00 | −1.00 | +0.13 | −1.00 | +0.07 |
| 139 | Nunu & Willump | −0.78 | −1.00 | −1.00 | −1.00 | +0.03 | – | −0.13 |
| 140 | Fiddlesticks | −0.78 | −1.00 | −1.00 | −1.00 | +0.09 | −1.00 | +0.09 |
| 141 | Cassiopeia | −0.78 | −1.00 | −1.00 | −1.00 | +0.11 | −1.00 | +0.01 |
| 142 | Pyke | −0.79 | −1.00 | −1.00 | −1.00 | −0.04 | – | −0.00 |
| 143 | Zoe | −0.79 | −1.00 | −1.00 | −1.00 | +0.08 | −1.00 | +0.02 |
| 144 | Shaco | −0.79 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.16 |
| 145 | Naafiri | −0.79 | −1.00 | −1.00 | −1.00 | −0.05 | – | −0.05 |
| 146 | Malzahar | −0.79 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | +0.09 |
| 147 | Taliyah | −0.79 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | +0.24 |
| 148 | Galio | −0.79 | −1.00 | −1.00 | −1.00 | −0.13 | – | +0.10 |
| 149 | Kha'Zix | −0.80 | −1.00 | −1.00 | −1.00 | −0.15 | – | +0.14 |
| 150 | Evelynn | −0.80 | −1.00 | −1.00 | −1.00 | −0.07 | – | −0.13 |
| 151 | Akshan | −0.80 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | −0.01 |
| 152 | Akali | −0.80 | −1.00 | −1.00 | −1.00 | −0.22 | – | +0.19 |
| 153 | LeBlanc | −0.81 | −1.00 | −1.00 | −1.00 | +0.00 | −1.00 | −0.11 |
| 154 | Katarina | −0.81 | −1.00 | −1.00 | −1.00 | −0.17 | – | +0.00 |
| 155 | Renata Glasc | −0.81 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.33 |
| 156 | Jinx | −0.81 | −1.00 | −1.00 | −0.86 | −0.16 | −1.00 | −0.25 |
| 157 | Ekko | −0.81 | −1.00 | −1.00 | −1.00 | −0.14 | – | −0.14 |
| 158 | Talon | −0.81 | −1.00 | −1.00 | −1.00 | −0.18 | – | +0.00 |
| 159 | Qiyana | −0.81 | −1.00 | −1.00 | −1.00 | −0.23 | – | +0.12 |
| 160 | Aurelion Sol | −0.81 | −1.00 | −1.00 | −1.00 | −0.09 | −1.00 | +0.03 |
| 161 | Twitch | −0.81 | −1.00 | −1.00 | −1.00 | −0.06 | −1.00 | −0.10 |
| 162 | Seraphine | −0.82 | −1.00 | −1.00 | −1.00 | −0.17 | −1.00 | +0.16 |
| 163 | Locke | −0.82 | −1.00 | −1.00 | −1.00 | −0.17 | – | −0.22 |
| 164 | Ryze | −0.82 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.55 |
| 165 | Karthus | −0.82 | −1.00 | −1.00 | −1.00 | −0.10 | −1.00 | −0.07 |
| 166 | Miss Fortune | −0.82 | −1.00 | −1.00 | −1.00 | −0.13 | −1.00 | −0.05 |
| 167 | Viktor | −0.82 | −1.00 | −1.00 | −1.00 | −0.15 | −1.00 | −0.01 |
| 168 | Sona | −0.82 | −1.00 | −1.00 | −1.00 | −0.17 | −1.00 | +0.06 |
| 169 | Azir | −0.83 | −1.00 | −0.98 | −1.00 | −0.19 | −1.00 | −0.05 |
| 170 | Nidalee | −0.84 | −1.00 | −1.00 | −1.00 | −0.17 | −1.00 | −0.21 |
| 171 | Vladimir | −0.85 | −1.00 | −1.00 | −1.00 | −0.29 | −1.00 | −0.10 |
| 172 | Yuumi | −0.86 | −1.00 | −1.00 | −1.00 | −0.32 | −1.00 | −0.19 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Skarner's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Skarner's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Skarner` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Sivir (net +1.91)

- **0.88** range: Sivir's basic attacks reach 350 units farther than Skarner's (500 vs 150 attack range). Skarner has no dash or blink to close the gap. (Sivir basic attacks → Skarner basic attacks)
- **0.80** spell shield: Spell Shield's spell shield blocks Skarner's Impale. Spell shield for 1.5 s, long enough to use ahead of Impale. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Skarner R Impale)
- **0.45** spell shield: Spell Shield's spell shield blocks Skarner's Ixtal's Impact. Spell shield for 1.5 s, long enough to use ahead of Ixtal's Impact. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Skarner E Ixtal's Impact)

#### 2. Xayah (net +1.59)

- **0.75** untargetable: Featherstorm makes Xayah untargetable, dodging Skarner's Impale. Untargetable for 1.5 s, long enough to use ahead of Impale. (Xayah R Featherstorm → Skarner R Impale)
- **0.72** range: Xayah's basic attacks reach 375 units farther than Skarner's (525 vs 150 attack range). Skarner has no dash or blink to close the gap. (Xayah basic attacks → Skarner basic attacks)
- **0.23** untargetable: Featherstorm makes Xayah untargetable, dodging Skarner's Ixtal's Impact. Untargetable for 1.5 s, long enough to use ahead of Ixtal's Impact. (Xayah R Featherstorm → Skarner E Ixtal's Impact)

#### 3. Bard (net +1.51)

- **0.80** untargetable: Tempered Fate makes Bard untargetable, dodging Skarner's Impale. Untargetable for 2.5 s, long enough to use ahead of Impale. (Bard R Tempered Fate → Skarner R Impale)
- **0.67** range: Bard's basic attacks reach 350 units farther than Skarner's (500 vs 150 attack range). Skarner has no dash or blink to close the gap. (Bard basic attacks → Skarner basic attacks)
- **0.24** untargetable: Tempered Fate makes Bard untargetable, dodging Skarner's Ixtal's Impact. Untargetable for 2.5 s, long enough to use ahead of Ixtal's Impact. (Bard R Tempered Fate → Skarner E Ixtal's Impact)
- Watch out: Ixtal's Impact makes Skarner immune to Bard's Cosmic Binding (slow).

#### 4. Morgana (net +1.35)

- **0.80** cc immunity: Black Shield makes Morgana immune to Skarner's Impale (suppression). Immune for 5 s, long enough to use ahead of Impale. (Morgana E Black Shield → Skarner R Impale)
- **0.45** cc immunity: Black Shield makes Morgana immune to Skarner's Ixtal's Impact (stun, suppression). Immune for 5 s, long enough to use ahead of Ixtal's Impact. (Morgana E Black Shield → Skarner E Ixtal's Impact)
- **0.36** range: Morgana's basic attacks reach 300 units farther than Skarner's (450 vs 150 attack range). Skarner has no dash or blink to close the gap. (Morgana basic attacks → Skarner basic attacks)
- Watch out: Ixtal's Impact makes Skarner immune to Morgana's Soul Shackles (slow).

#### 5. Milio (net +1.28)

- **0.72** range: Milio's basic attacks reach 375 units farther than Skarner's (525 vs 150 attack range). Skarner has no dash or blink to close the gap. (Milio basic attacks → Skarner basic attacks)
- **0.52** cleanse: Breath of Life cleanses Skarner's Impale (suppression) after it lands. 130 s cooldown; usable while crowd controlled. (Milio R Breath of Life → Skarner R Impale)
- **0.17** cleanse: Breath of Life cleanses Skarner's Ixtal's Impact (stun, suppression) after it lands. 130 s cooldown; usable while crowd controlled. (Milio R Breath of Life → Skarner E Ixtal's Impact)
- Watch out: Ixtal's Impact makes Skarner immune to Milio's Ultra Mega Fire Kick (slow).

#### 6. Vladimir (net +1.22)

- **0.80** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Skarner's Impale. Untargetable for 2 s, long enough to use ahead of Impale. (Vladimir W Sanguine Pool → Skarner R Impale)
- **0.45** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Skarner's Ixtal's Impact. Untargetable for 2 s, long enough to use ahead of Ixtal's Impact. (Vladimir W Sanguine Pool → Skarner E Ixtal's Impact)
- **0.33** range: Vladimir's basic attacks reach 300 units farther than Skarner's (450 vs 150 attack range). Skarner has no dash or blink to close the gap. (Vladimir basic attacks → Skarner basic attacks)
- Watch out: Ixtal's Impact makes Skarner immune to Vladimir's Sanguine Pool (slow).

#### 7. Lissandra (net +1.21)

- **0.80** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Skarner's Impale. Untargetable for 2.5 s, long enough to use ahead of Impale. (Lissandra R Frozen Tomb → Skarner R Impale)
- **0.44** range: Lissandra's basic attacks reach 400 units farther than Skarner's (550 vs 150 attack range). Skarner has no dash or blink to close the gap. (Lissandra basic attacks → Skarner basic attacks)
- **0.24** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Skarner's Ixtal's Impact. Untargetable for 2.5 s, long enough to use ahead of Ixtal's Impact. (Lissandra R Frozen Tomb → Skarner E Ixtal's Impact)
- Watch out: Ixtal's Impact makes Skarner immune to Lissandra's Frozen Tomb (slow).

#### 8. Kalista (net +1.20)

- **0.61** range: Kalista's basic attacks reach 375 units farther than Skarner's (525 vs 150 attack range). Skarner has no dash or blink to close the gap. (Kalista basic attacks → Skarner basic attacks)
- **0.54** cleanse: Fate's Call cleanses Skarner's Impale (suppression) after it lands. 120 s cooldown; usable while crowd controlled. (Kalista R Fate's Call → Skarner R Impale)
- **0.18** cleanse: Fate's Call cleanses Skarner's Ixtal's Impact (stun, suppression) after it lands. 120 s cooldown; usable while crowd controlled. (Kalista R Fate's Call → Skarner E Ixtal's Impact)
- Watch out: Ixtal's Impact makes Skarner immune to Kalista's Rend (slow).

#### 9. Kayle (net +1.12)

- **0.72** range: Kayle's basic attacks reach 475 units farther than Skarner's (625 vs 150 attack range). Skarner has no dash or blink to close the gap. (Kayle basic attacks → Skarner basic attacks)
- **0.40** invulnerable: Divine Judgment makes Kayle invulnerable to Skarner's Impale (its crowd control still applies). Invulnerable for 2.5 s, long enough to use ahead of Impale. (Kayle R Divine Judgment → Skarner R Impale)
- **0.12** invulnerable: Divine Judgment makes Kayle invulnerable to Skarner's Ixtal's Impact (its crowd control still applies). Invulnerable for 2.5 s, long enough to use ahead of Ixtal's Impact. (Kayle R Divine Judgment → Skarner E Ixtal's Impact)
- Watch out: Ixtal's Impact makes Skarner immune to Kayle's Radiant Blast (slow).

#### 10. Yuumi (net +1.05)

- **0.80** untargetable: You and Me! makes Yuumi untargetable, dodging Skarner's Impale. Untargetable for ?; Impale takes 0.75 s to land, enough to react. Does not destroy inbound projectiles, special cased to be targetable to turrets. (Yuumi W You and Me! → Skarner R Impale)
- **0.59** range: Yuumi's basic attacks reach 275 units farther than Skarner's (425 vs 150 attack range). Skarner has no dash or blink to close the gap. (Yuumi basic attacks → Skarner basic attacks)
- **0.27** untargetable: You and Me! makes Yuumi untargetable, dodging Skarner's Ixtal's Impact. Untargetable for ?; Ixtal's Impact lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. Does not destroy inbound projectiles, special cased to be targetable to turrets. (Yuumi W You and Me! → Skarner E Ixtal's Impact)
- Watch out: Impale's suppression interrupts Yuumi's Final Chapter (normal channel).

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Sivir | +1.91 | 1.91 | 0.00 | range (attacks) |
| 2 | Xayah | +1.59 | 1.59 | 0.00 | range (attacks) |
| 3 | Bard | +1.51 | 1.59 | 0.08 | range (attacks) |
| 4 | Morgana | +1.35 | 1.42 | 0.07 |  |
| 5 | Milio | +1.28 | 1.37 | 0.09 | range (attacks) |
| 6 | Vladimir | +1.22 | 1.36 | 0.14 |  |
| 7 | Lissandra | +1.21 | 1.36 | 0.15 |  |
| 8 | Kalista | +1.20 | 1.26 | 0.06 | range (attacks) |
| 9 | Kayle | +1.12 | 1.18 | 0.06 | range (attacks) |
| 10 | Yuumi | +1.05 | 1.53 | 0.48 | range (attacks) |
| 11 | Aurora | +1.04 | 1.40 | 0.36 | range (attacks) |
| 12 | Fiora | +1.02 | 1.11 | 0.09 |  |
| 13 | Udyr | +1.00 | 1.07 | 0.07 |  |
| 14 | Nocturne | +0.94 | 1.03 | 0.09 |  |
| 15 | Master Yi | +0.93 | 1.04 | 0.11 |  |
| 16 | Kled | +0.92 | 1.01 | 0.09 |  |
| 17 | Rek'Sai | +0.92 | 0.92 | 0.00 |  |
| 18 | Zaahen | +0.89 | 0.89 | 0.00 |  |
| 19 | Olaf | +0.88 | 0.94 | 0.06 |  |
| 20 | Lulu | +0.87 | 1.02 | 0.15 | range (attacks) |
| 21 | Gwen | +0.87 | 0.94 | 0.07 |  |
| 22 | Samira | +0.87 | 0.87 | 0.00 | range (attacks) |
| 23 | Teemo | +0.86 | 1.06 | 0.20 | range (attacks), blind (Blinding Dart) |
| 24 | Sona | +0.83 | 0.83 | 0.00 | range (attacks) |
| 25 | Maokai | +0.82 | 0.94 | 0.12 |  |
| 26 | Kindred | +0.82 | 0.88 | 0.06 | range (attacks) |
| 27 | Zeri | +0.82 | 0.88 | 0.06 | range (attacks) |
| 28 | Camille | +0.81 | 0.87 | 0.06 |  |
| 29 | Fizz | +0.79 | 0.94 | 0.15 |  |
| 30 | Gangplank | +0.75 | 0.85 | 0.10 |  |
| 31 | Zed | +0.75 | 0.82 | 0.07 |  |
| 32 | Alistar | +0.75 | 0.75 | 0.00 |  |
| 33 | Mel | +0.73 | 0.82 | 0.09 | range (attacks) |
| 34 | Sion | +0.72 | 0.96 | 0.24 |  |
| 35 | Aphelios | +0.71 | 0.87 | 0.16 | range (attacks) |
| 36 | Renata Glasc | +0.71 | 0.77 | 0.06 | range (attacks) |
| 37 | Ashe | +0.68 | 0.72 | 0.04 | range (attacks) |
| 38 | Evelynn | +0.66 | 0.87 | 0.21 |  |
| 39 | Tristana | +0.65 | 0.72 | 0.07 | range (attacks) |
| 40 | Corki | +0.65 | 0.65 | 0.00 | range (attacks) |
| 41 | Elise | +0.65 | 0.65 | 0.00 | range (attacks) |
| 42 | Ezreal | +0.65 | 0.65 | 0.00 | range (attacks) |
| 43 | Draven | +0.63 | 0.72 | 0.09 | range (attacks) |
| 44 | Yunara | +0.63 | 0.72 | 0.09 | range (attacks) |
| 45 | Twitch | +0.61 | 0.86 | 0.25 | range (attacks) |
| 46 | Zilean | +0.59 | 0.65 | 0.06 | range (attacks) |
| 47 | Vayne | +0.58 | 0.86 | 0.28 | range (attacks) |
| 48 | Kennen | +0.58 | 0.58 | 0.00 | range (attacks) |
| 49 | Zoe | +0.56 | 0.65 | 0.09 | range (attacks) |
| 50 | Nidalee | +0.56 | 0.56 | 0.00 | range (attacks) |
| 51 | Malzahar | +0.55 | 0.92 | 0.37 |  |
| 52 | Smolder | +0.55 | 0.65 | 0.10 | range (attacks) |
| 53 | Rengar | +0.53 | 0.86 | 0.33 |  |
| 54 | Viktor | +0.52 | 0.61 | 0.09 | range (attacks) |
| 55 | Lux | +0.52 | 0.58 | 0.06 | range (attacks) |
| 56 | Kai'Sa | +0.50 | 0.72 | 0.22 | range (attacks) |
| 57 | Jayce | +0.50 | 0.57 | 0.07 | range (attacks) |
| 58 | Quinn | +0.48 | 0.72 | 0.24 | range (attacks) |
| 59 | Veigar | +0.48 | 0.48 | 0.00 |  |
| 60 | Zyra | +0.48 | 0.48 | 0.00 |  |
| 61 | Jinx | +0.47 | 0.54 | 0.07 | range (attacks) |
| 62 | Azir | +0.47 | 0.53 | 0.06 | range (attacks) |
| 63 | Ziggs | +0.47 | 0.53 | 0.06 | range (attacks) |
| 64 | Gnar | +0.46 | 0.62 | 0.16 | range (attacks) |
| 65 | Soraka | +0.46 | 0.53 | 0.07 | range (attacks) |
| 66 | Kog'Maw | +0.45 | 0.51 | 0.06 | range (attacks) |
| 67 | Orianna | +0.44 | 0.50 | 0.06 | range (attacks) |
| 68 | Annie | +0.44 | 0.44 | 0.00 |  |
| 69 | Vex | +0.43 | 0.53 | 0.10 | range (attacks) |
| 70 | Varus | +0.42 | 0.53 | 0.11 | range (attacks) |
| 71 | Shaco | +0.41 | 0.87 | 0.46 |  |
| 72 | Senna | +0.40 | 0.65 | 0.25 | range (attacks) |
| 73 | Lucian | +0.39 | 0.67 | 0.28 | range (attacks) |
| 74 | Seraphine | +0.39 | 0.54 | 0.15 | range (attacks) |
| 75 | Nilah | +0.39 | 0.49 | 0.10 |  |
| 76 | Graves | +0.39 | 0.45 | 0.06 |  |
| 77 | Twisted Fate | +0.37 | 0.81 | 0.44 | range (attacks) |
| 78 | Caitlyn | +0.37 | 0.72 | 0.35 | range (attacks) |
| 79 | Brand | +0.37 | 0.44 | 0.07 |  |
| 80 | Kayn | +0.36 | 0.87 | 0.51 |  |
| 81 | Heimerdinger | +0.36 | 0.50 | 0.14 |  |
| 82 | Anivia | +0.35 | 0.48 | 0.13 |  |
| 83 | Ahri | +0.35 | 0.44 | 0.09 |  |
| 84 | Jax | +0.35 | 0.35 | 0.00 |  |
| 85 | Nami | +0.34 | 0.44 | 0.10 |  |
| 86 | Yasuo | +0.34 | 0.34 | 0.00 |  |
| 87 | Braum | +0.32 | 0.45 | 0.13 | projectile block (Unbreakable) |
| 88 | Syndra | +0.32 | 0.44 | 0.12 |  |
| 89 | Karma | +0.32 | 0.41 | 0.09 |  |
| 90 | Miss Fortune | +0.31 | 0.65 | 0.34 | range (attacks) |
| 91 | Hwei | +0.31 | 0.46 | 0.15 |  |
| 92 | Cassiopeia | +0.31 | 0.44 | 0.13 |  |
| 93 | Xin Zhao | +0.31 | 0.44 | 0.13 |  |
| 94 | Garen | +0.30 | 0.30 | 0.00 |  |
| 95 | Warwick | +0.29 | 0.90 | 0.61 |  |
| 96 | Swain | +0.29 | 0.39 | 0.10 |  |
| 97 | Aurelion Sol | +0.28 | 0.44 | 0.16 |  |
| 98 | Nasus | +0.27 | 0.33 | 0.06 |  |
| 99 | Janna | +0.26 | 0.72 | 0.46 | range (attacks) |
| 100 | LeBlanc | +0.25 | 0.41 | 0.16 |  |
| 101 | Ivern | +0.23 | 0.36 | 0.13 |  |
| 102 | Thresh | +0.23 | 0.36 | 0.13 |  |
| 103 | Neeko | +0.22 | 0.44 | 0.22 |  |
| 104 | Akshan | +0.18 | 0.63 | 0.45 | range (attacks) |
| 105 | Jhin | +0.15 | 0.53 | 0.38 | range (attacks) |
| 106 | Malphite | +0.15 | 0.21 | 0.06 |  |
| 107 | Vel'Koz | +0.14 | 0.50 | 0.36 | range (attacks) |
| 108 | Urgot | +0.14 | 0.27 | 0.13 |  |
| 109 | Xerath | +0.13 | 0.50 | 0.37 | range (attacks) |
| 110 | Rakan | +0.12 | 0.22 | 0.10 |  |
| 111 | Lillia | +0.06 | 0.19 | 0.13 |  |
| 112 | Ryze | +0.04 | 0.48 | 0.44 |  |
| 113 | Karthus | +0.02 | 0.36 | 0.34 |  |
| 114 | Rammus | +0.01 | 0.32 | 0.31 |  |
| 115 | Mordekaiser | +0.01 | 0.08 | 0.07 |  |
| 116 | Amumu | 0.00 | 0.00 | 0.00 |  |
| 117 | Blitzcrank | 0.00 | 0.00 | 0.00 |  |
| 118 | Rell | 0.00 | 0.00 | 0.00 |  |
| 119 | Renekton | 0.00 | 0.00 | 0.00 |  |
| 120 | Riven | 0.00 | 0.00 | 0.00 |  |
| 121 | Taric | 0.00 | 0.00 | 0.00 |  |
| 122 | Yone | 0.00 | 0.00 | 0.00 |  |
| 123 | Aatrox | -0.06 | 0.00 | 0.06 |  |
| 124 | Ambessa | -0.06 | 0.00 | 0.06 |  |
| 125 | Illaoi | -0.06 | 0.00 | 0.06 |  |
| 126 | Jarvan IV | -0.06 | 0.00 | 0.06 |  |
| 127 | Kassadin | -0.06 | 0.00 | 0.06 |  |
| 128 | Lee Sin | -0.06 | 0.00 | 0.06 |  |
| 129 | Nautilus | -0.06 | 0.00 | 0.06 |  |
| 130 | Singed | -0.06 | 0.00 | 0.06 |  |
| 131 | Sylas | -0.06 | 0.00 | 0.06 |  |
| 132 | Tryndamere | -0.06 | 0.00 | 0.06 |  |
| 133 | Yorick | -0.06 | 0.00 | 0.06 |  |
| 134 | Pantheon | -0.07 | 0.52 | 0.59 |  |
| 135 | Dr. Mundo | -0.07 | 0.00 | 0.07 |  |
| 136 | Irelia | -0.07 | 0.00 | 0.07 |  |
| 137 | Ekko | -0.09 | 0.00 | 0.09 |  |
| 138 | Diana | -0.10 | 0.00 | 0.10 |  |
| 139 | K'Sante | -0.10 | 0.00 | 0.10 |  |
| 140 | Leona | -0.10 | 0.00 | 0.10 |  |
| 141 | Locke | -0.10 | 0.00 | 0.10 |  |
| 142 | Rumble | -0.10 | 0.00 | 0.10 |  |
| 143 | Taliyah | -0.11 | 0.50 | 0.61 | range (attacks) |
| 144 | Darius | -0.12 | 0.00 | 0.12 |  |
| 145 | Hecarim | -0.12 | 0.00 | 0.12 |  |
| 146 | Cho'Gath | -0.13 | 0.00 | 0.13 |  |
| 147 | Sejuani | -0.13 | 0.00 | 0.13 |  |
| 148 | Trundle | -0.13 | 0.00 | 0.13 |  |
| 149 | Fiddlesticks | -0.14 | 0.36 | 0.50 |  |
| 150 | Volibear | -0.14 | 0.00 | 0.14 |  |
| 151 | Briar | -0.15 | 0.00 | 0.15 |  |
| 152 | Shyvana | -0.15 | 0.00 | 0.15 |  |
| 153 | Bel'Veth | -0.16 | 0.00 | 0.16 |  |
| 154 | Gragas | -0.16 | 0.00 | 0.16 |  |
| 155 | Ornn | -0.16 | 0.00 | 0.16 |  |
| 156 | Sett | -0.16 | 0.00 | 0.16 |  |
| 157 | Shen | -0.18 | 0.33 | 0.51 |  |
| 158 | Katarina | -0.19 | 0.00 | 0.19 |  |
| 159 | Vi | -0.22 | 0.00 | 0.22 |  |
| 160 | Akali | -0.26 | 0.00 | 0.26 |  |
| 161 | Poppy | -0.27 | 0.00 | 0.27 |  |
| 162 | Nunu & Willump | -0.30 | 0.19 | 0.49 |  |
| 163 | Pyke | -0.31 | 0.00 | 0.31 |  |
| 164 | Talon | -0.31 | 0.00 | 0.31 |  |
| 165 | Viego | -0.34 | 0.00 | 0.34 |  |
| 166 | Tahm Kench | -0.35 | 0.00 | 0.35 |  |
| 167 | Zac | -0.38 | 0.00 | 0.38 |  |
| 168 | Wukong | -0.40 | 0.00 | 0.40 |  |
| 169 | Qiyana | -0.41 | 0.00 | 0.41 |  |
| 170 | Kha'Zix | -0.44 | 0.00 | 0.44 |  |
| 171 | Naafiri | -0.53 | 0.00 | 0.53 |  |
| 172 | Galio | -0.64 | 0.00 | 0.64 |  |

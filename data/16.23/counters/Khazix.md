# Counters to Kha'Zix (patch 26.23)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Kha'Zix: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Kha'Zix wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Khazix --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Rengar | +0.86 | +1.00 | +1.00 | +1.00 | +0.46 | – | +0.14 |
| 2 | Malphite | +0.84 | +1.00 | +1.00 | +1.00 | +0.22 | – | +0.50 |
| 3 | Vayne | +0.83 | +1.00 | +1.00 | +1.00 | +0.30 | +1.00 | −0.24 |
| 4 | Heimerdinger | +0.83 | +1.00 | +1.00 | +1.00 | +0.29 | +1.00 | −0.31 |
| 5 | Urgot | +0.83 | +1.00 | +1.00 | +1.00 | +0.30 | +1.00 | −0.33 |
| 6 | Xayah | +0.82 | +1.00 | +1.00 | +1.00 | +0.17 | +1.00 | −0.04 |
| 7 | Bel'Veth | +0.82 | +1.00 | +1.00 | +1.00 | +0.37 | – | −0.42 |
| 8 | Rakan | +0.82 | +1.00 | +1.00 | +1.00 | +0.10 | +1.00 | +0.02 |
| 9 | Samira | +0.82 | +1.00 | +1.00 | +1.00 | +0.20 | +1.00 | −0.31 |
| 10 | Kalista | +0.81 | +1.00 | +1.00 | +1.00 | +0.19 | +1.00 | −0.30 |
| 11 | Nasus | +0.81 | +1.00 | +1.00 | +1.00 | +0.26 | – | −0.17 |
| 12 | Ambessa | +0.81 | +1.00 | +1.00 | +1.00 | +0.21 | – | −0.07 |
| 13 | Cassiopeia | +0.81 | +1.00 | +1.00 | +1.00 | +0.11 | +1.00 | −0.15 |
| 14 | Lillia | +0.81 | +1.00 | +1.00 | +1.00 | +0.10 | +1.00 | −0.13 |
| 15 | Ornn | +0.81 | +1.00 | +1.00 | +1.00 | +0.27 | – | −0.26 |
| 16 | Nilah | +0.81 | +1.00 | +1.00 | +1.00 | +0.33 | – | −0.47 |
| 17 | Kayle | +0.81 | +1.00 | +1.00 | +1.00 | +0.09 | +1.00 | −0.13 |
| 18 | Smolder | +0.81 | +1.00 | +1.00 | +1.00 | +0.30 | +1.00 | −0.77 |
| 19 | Poppy | +0.81 | +1.00 | +1.00 | +1.00 | +0.21 | – | −0.13 |
| 20 | Kog'Maw | +0.81 | +1.00 | +1.00 | +1.00 | +0.26 | +1.00 | −0.66 |
| 21 | Annie | +0.80 | +1.00 | +1.00 | +1.00 | +0.10 | +1.00 | −0.22 |
| 22 | Nautilus | +0.80 | +1.00 | +1.00 | +1.00 | +0.08 | +1.00 | −0.17 |
| 23 | Master Yi | +0.80 | +1.00 | +1.00 | +1.00 | +0.11 | – | +0.13 |
| 24 | Gangplank | +0.80 | +1.00 | +1.00 | +1.00 | +0.27 | – | −0.37 |
| 25 | Gnar | +0.80 | +1.00 | +1.00 | +1.00 | +0.13 | +1.00 | −0.34 |
| 26 | Vel'Koz | +0.80 | +1.00 | +1.00 | +1.00 | +0.13 | +1.00 | −0.36 |
| 27 | Corki | +0.80 | +1.00 | +1.00 | +1.00 | +0.26 | +1.00 | −0.75 |
| 28 | Neeko | +0.80 | +1.00 | +1.00 | +1.00 | +0.08 | +1.00 | −0.23 |
| 29 | Pantheon | +0.80 | +1.00 | +1.00 | +1.00 | +0.20 | – | −0.18 |
| 30 | Twisted Fate | +0.80 | +1.00 | +1.00 | +1.00 | +0.06 | +1.00 | −0.18 |
| 31 | Gragas | +0.80 | +1.00 | +1.00 | +1.00 | +0.12 | +1.00 | −0.35 |
| 32 | Thresh | +0.80 | +1.00 | +1.00 | +1.00 | +0.09 | +1.00 | −0.28 |
| 33 | Karma | +0.80 | +1.00 | +1.00 | +1.00 | +0.06 | +1.00 | −0.18 |
| 34 | Varus | +0.80 | +1.00 | +1.00 | +1.00 | +0.08 | +1.00 | −0.24 |
| 35 | Lux | +0.80 | +1.00 | +1.00 | +1.00 | +0.13 | +1.00 | −0.39 |
| 36 | Lulu | +0.80 | +1.00 | +1.00 | +1.00 | +0.11 | +1.00 | −0.36 |
| 37 | Nocturne | +0.80 | +1.00 | +1.00 | +1.00 | +0.07 | – | +0.15 |
| 38 | Jinx | +0.80 | +1.00 | +0.97 | +0.99 | +0.13 | +1.00 | −0.29 |
| 39 | Swain | +0.80 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | −0.18 |
| 40 | Yorick | +0.80 | +1.00 | +1.00 | +1.00 | +0.17 | – | −0.19 |
| 41 | Akshan | +0.80 | +1.00 | +1.00 | +1.00 | +0.18 | +1.00 | −0.63 |
| 42 | Rell | +0.80 | +1.00 | +1.00 | +1.00 | +0.16 | +1.00 | −0.57 |
| 43 | Kled | +0.80 | +1.00 | +1.00 | +1.00 | +0.04 | – | +0.20 |
| 44 | Tahm Kench | +0.80 | +1.00 | +1.00 | +1.00 | +0.17 | – | −0.20 |
| 45 | Mel | +0.80 | +1.00 | +1.00 | +1.00 | +0.03 | +1.00 | −0.19 |
| 46 | Graves | +0.79 | +1.00 | +1.00 | +1.00 | +0.21 | +1.00 | −0.74 |
| 47 | Warwick | +0.79 | +1.00 | +1.00 | +1.00 | +0.12 | – | −0.05 |
| 48 | Ezreal | +0.79 | +1.00 | +1.00 | +1.00 | +0.12 | +1.00 | −0.47 |
| 49 | Tristana | +0.79 | +1.00 | +1.00 | +1.00 | +0.21 | +1.00 | −0.75 |
| 50 | Zac | +0.79 | +1.00 | +1.00 | +1.00 | +0.16 | – | −0.19 |
| 51 | Skarner | +0.79 | +1.00 | +1.00 | +1.00 | +0.14 | – | −0.14 |
| 52 | Fiddlesticks | +0.79 | +1.00 | +1.00 | +1.00 | +0.12 | +1.00 | −0.52 |
| 53 | Mordekaiser | +0.79 | +1.00 | +1.00 | +1.00 | +0.13 | – | −0.12 |
| 54 | Senna | +0.79 | +1.00 | +1.00 | +1.00 | +0.17 | +1.00 | −0.66 |
| 55 | Bard | +0.79 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | −0.18 |
| 56 | Illaoi | +0.79 | +1.00 | +1.00 | +1.00 | +0.21 | – | −0.39 |
| 57 | K'Sante | +0.79 | +1.00 | +1.00 | +1.00 | +0.16 | +1.00 | −0.63 |
| 58 | Udyr | +0.79 | +1.00 | +1.00 | +1.00 | +0.12 | – | −0.11 |
| 59 | Olaf | +0.79 | +1.00 | +1.00 | +1.00 | +0.23 | – | −0.43 |
| 60 | Sejuani | +0.79 | +1.00 | +1.00 | +1.00 | +0.11 | – | −0.09 |
| 61 | Jarvan IV | +0.79 | +1.00 | +1.00 | +1.00 | +0.09 | – | −0.05 |
| 62 | Aphelios | +0.79 | +1.00 | +1.00 | +1.00 | +0.12 | +1.00 | −0.55 |
| 63 | Yasuo | +0.79 | +1.00 | +1.00 | +1.00 | +0.07 | – | −0.00 |
| 64 | Taric | +0.79 | +1.00 | +1.00 | +1.00 | +0.10 | – | −0.10 |
| 65 | Teemo | +0.79 | +1.00 | +1.00 | +1.00 | +0.02 | +1.00 | −0.26 |
| 66 | Riven | +0.79 | +1.00 | +1.00 | +1.00 | +0.26 | – | −0.58 |
| 67 | Morgana | +0.79 | +1.00 | +1.00 | +1.00 | +0.10 | +1.00 | −0.52 |
| 68 | Shen | +0.79 | +1.00 | +1.00 | +1.00 | +0.15 | – | −0.27 |
| 69 | Kennen | +0.79 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | −0.17 |
| 70 | Aurora | +0.79 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | −0.18 |
| 71 | Sion | +0.79 | +1.00 | +1.00 | +1.00 | +0.10 | – | −0.12 |
| 72 | Azir | +0.79 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | −0.23 |
| 73 | Wukong | +0.79 | +1.00 | +1.00 | +1.00 | +0.29 | – | −0.71 |
| 74 | Gwen | +0.79 | +1.00 | +1.00 | +1.00 | +0.14 | – | −0.25 |
| 75 | Hwei | +0.79 | +0.96 | +0.99 | +0.98 | +0.06 | +1.00 | −0.11 |
| 76 | Miss Fortune | +0.79 | +1.00 | +1.00 | +1.00 | +0.14 | +1.00 | −0.68 |
| 77 | Garen | +0.79 | +1.00 | +1.00 | +1.00 | +0.23 | – | −0.53 |
| 78 | Brand | +0.79 | +1.00 | +1.00 | +1.00 | +0.09 | +1.00 | −0.55 |
| 79 | Hecarim | +0.78 | +1.00 | +1.00 | +1.00 | +0.05 | – | −0.01 |
| 80 | Ivern | +0.78 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | −0.42 |
| 81 | Darius | +0.78 | +1.00 | +1.00 | +1.00 | +0.21 | – | −0.53 |
| 82 | Kassadin | +0.78 | +1.00 | +1.00 | +1.00 | +0.07 | – | −0.13 |
| 83 | Yunara | +0.78 | +1.00 | +1.00 | +1.00 | +0.12 | +1.00 | −0.72 |
| 84 | Jhin | +0.78 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | −0.49 |
| 85 | Jayce | +0.78 | +1.00 | +1.00 | +1.00 | +0.21 | – | −0.56 |
| 86 | Lee Sin | +0.78 | +1.00 | +1.00 | +1.00 | +0.04 | – | −0.10 |
| 87 | Jax | +0.78 | +1.00 | +1.00 | +1.00 | +0.03 | – | −0.06 |
| 88 | Draven | +0.78 | +1.00 | +1.00 | +1.00 | +0.05 | +1.00 | −0.55 |
| 89 | Sona | +0.78 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | −0.45 |
| 90 | Kai'Sa | +0.78 | +1.00 | +1.00 | +1.00 | +0.13 | +1.00 | −0.82 |
| 91 | Ashe | +0.78 | +1.00 | +1.00 | +1.00 | +0.06 | +1.00 | −0.60 |
| 92 | Xin Zhao | +0.78 | +1.00 | +1.00 | +1.00 | +0.15 | – | −0.45 |
| 93 | Orianna | +0.78 | +1.00 | +1.00 | +1.00 | +0.02 | +1.00 | −0.51 |
| 94 | Maokai | +0.78 | +1.00 | +1.00 | +1.00 | +0.13 | – | −0.38 |
| 95 | Zed | +0.78 | +1.00 | +1.00 | +1.00 | +0.09 | – | −0.27 |
| 96 | Dr. Mundo | +0.78 | +1.00 | +1.00 | +1.00 | +0.06 | – | −0.19 |
| 97 | Cho'Gath | +0.78 | +1.00 | +1.00 | +1.00 | +0.15 | – | −0.48 |
| 98 | Irelia | +0.78 | +1.00 | +1.00 | +1.00 | +0.09 | – | −0.32 |
| 99 | Amumu | +0.78 | +1.00 | +1.00 | +1.00 | +0.04 | – | −0.16 |
| 100 | Braum | +0.77 | +1.00 | +1.00 | +1.00 | +0.08 | – | −0.29 |
| 101 | Rammus | +0.77 | +1.00 | +1.00 | +1.00 | +0.08 | – | −0.31 |
| 102 | Sylas | +0.77 | +1.00 | +1.00 | +1.00 | +0.19 | – | −0.64 |
| 103 | Caitlyn | +0.77 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | −0.66 |
| 104 | Volibear | +0.77 | +1.00 | +1.00 | +1.00 | +0.07 | – | −0.28 |
| 105 | Diana | +0.77 | +1.00 | +1.00 | +1.00 | +0.13 | – | −0.48 |
| 106 | Quinn | +0.77 | +1.00 | +1.00 | +1.00 | +0.06 | +1.00 | −0.75 |
| 107 | Sivir | +0.77 | +1.00 | +1.00 | +1.00 | +0.05 | +1.00 | −0.73 |
| 108 | Fizz | +0.77 | +1.00 | +1.00 | +1.00 | +0.04 | – | −0.25 |
| 109 | Sett | +0.77 | +1.00 | +1.00 | +1.00 | +0.04 | – | −0.25 |
| 110 | Rek'Sai | +0.77 | +1.00 | +1.00 | +1.00 | +0.11 | – | −0.50 |
| 111 | Tryndamere | +0.77 | +1.00 | +1.00 | +1.00 | +0.11 | – | −0.50 |
| 112 | Vi | +0.77 | +1.00 | +1.00 | +1.00 | +0.06 | – | −0.36 |
| 113 | Zaahen | +0.77 | +1.00 | +1.00 | +1.00 | +0.16 | – | −0.68 |
| 114 | Locke | +0.77 | +1.00 | +1.00 | +1.00 | +0.01 | – | −0.23 |
| 115 | Leona | +0.77 | +1.00 | +1.00 | +1.00 | +0.02 | – | −0.27 |
| 116 | Shyvana | +0.77 | +1.00 | +1.00 | +1.00 | +0.09 | – | −0.49 |
| 117 | Viego | +0.77 | +1.00 | +1.00 | +1.00 | +0.16 | – | −0.71 |
| 118 | Renekton | +0.76 | +1.00 | +1.00 | +1.00 | +0.00 | – | −0.23 |
| 119 | Trundle | +0.76 | +1.00 | +1.00 | +1.00 | +0.02 | – | −0.29 |
| 120 | Fiora | +0.76 | +1.00 | +1.00 | +1.00 | +0.15 | – | −0.71 |
| 121 | Rumble | +0.76 | +1.00 | +1.00 | +1.00 | +0.13 | – | −0.65 |
| 122 | Camille | +0.76 | +1.00 | +1.00 | +1.00 | +0.02 | – | −0.33 |
| 123 | Zoe | +0.76 | +0.96 | +1.00 | +1.00 | −0.01 | +0.96 | −0.44 |
| 124 | Kayn | +0.76 | +1.00 | +1.00 | +1.00 | +0.09 | – | −0.58 |
| 125 | Zeri | +0.76 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | −0.73 |
| 126 | Alistar | +0.75 | +1.00 | +1.00 | +1.00 | +0.01 | – | −0.51 |
| 127 | Yone | +0.74 | +1.00 | +1.00 | +1.00 | −0.00 | – | −0.60 |
| 128 | Ekko | +0.74 | +1.00 | +1.00 | +1.00 | −0.04 | – | −0.58 |
| 129 | Aatrox | +0.72 | +1.00 | +1.00 | +1.00 | −0.06 | – | −0.91 |
| 130 | Akali | +0.68 | +0.90 | +0.84 | +0.90 | +0.10 | – | −0.43 |
| 131 | Lucian | +0.67 | +1.00 | +1.00 | +1.00 | +0.03 | +0.00 | −0.63 |
| 132 | Nami | +0.65 | +0.72 | +0.91 | +0.92 | +0.06 | +0.62 | −0.29 |
| 133 | Kindred | +0.60 | +1.00 | +1.00 | +1.00 | +0.17 | −1.00 | −0.59 |
| 134 | Janna | +0.59 | +1.00 | +1.00 | +1.00 | +0.09 | −1.00 | −0.45 |
| 135 | Elise | +0.59 | +1.00 | +1.00 | +1.00 | +0.06 | −1.00 | −0.42 |
| 136 | Soraka | +0.59 | +1.00 | +1.00 | +1.00 | −0.01 | −1.00 | −0.24 |
| 137 | Malzahar | +0.54 | +0.00 | +1.00 | +1.00 | +0.06 | +1.00 | −0.33 |
| 138 | Zilean | +0.51 | +1.00 | +0.00 | +1.00 | −0.05 | +1.00 | −0.62 |
| 139 | Briar | +0.49 | +1.00 | +0.37 | +0.53 | +0.06 | – | −0.39 |
| 140 | Viktor | +0.33 | +1.00 | +0.00 | +1.00 | +0.06 | −1.00 | −0.61 |
| 141 | Nidalee | +0.28 | −0.17 | +1.00 | +1.00 | −0.02 | −1.00 | −0.49 |
| 142 | Singed | +0.19 | +0.25 | +0.24 | +0.22 | +0.03 | – | −0.08 |
| 143 | Syndra | +0.13 | +1.00 | +0.00 | −1.00 | +0.10 | +1.00 | −0.62 |
| 144 | Ryze | +0.11 | −0.51 | +0.76 | +0.78 | +0.01 | −1.00 | −0.16 |
| 145 | LeBlanc | +0.11 | −0.51 | +0.78 | +0.78 | +0.09 | −1.00 | −0.54 |
| 146 | Veigar | +0.02 | −0.26 | +0.16 | +0.16 | +0.14 | −0.06 | −0.17 |
| 147 | Naafiri | +0.00 | +1.00 | −0.50 | −0.50 | +0.09 | – | −0.72 |
| 148 | Vex | +0.00 | +1.00 | −0.59 | −0.59 | +0.07 | +0.18 | −0.20 |
| 149 | Anivia | −0.01 | +0.06 | −0.09 | −0.04 | +0.02 | +0.08 | −0.06 |
| 150 | Lissandra | −0.07 | −0.52 | −1.00 | +1.00 | +0.07 | +1.00 | −0.03 |
| 151 | Ziggs | −0.08 | +1.00 | −1.00 | −1.00 | +0.27 | +1.00 | −0.45 |
| 152 | Karthus | −0.10 | −0.11 | −0.15 | −0.11 | +0.06 | −0.10 | −0.19 |
| 153 | Ahri | −0.28 | +0.71 | −0.97 | −1.00 | +0.12 | −0.34 | +0.08 |
| 154 | Blitzcrank | −0.30 | −1.00 | +1.00 | −1.00 | +0.10 | −1.00 | −0.23 |
| 155 | Zyra | −0.30 | +0.94 | −0.95 | −1.00 | +0.08 | −1.00 | −0.14 |
| 156 | Milio | −0.32 | +0.95 | −1.00 | −1.00 | +0.05 | −1.00 | −0.23 |
| 157 | Renata Glasc | −0.34 | +1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.90 |
| 158 | Qiyana | −0.54 | −1.00 | +0.00 | −1.00 | −0.01 | – | −0.65 |
| 159 | Xerath | −0.56 | +0.00 | −1.00 | −1.00 | +0.07 | −1.00 | −0.51 |
| 160 | Aurelion Sol | −0.60 | −0.45 | −1.00 | −1.00 | +0.48 | −1.00 | −0.07 |
| 161 | Vladimir | −0.63 | −1.00 | −1.00 | −1.00 | −0.07 | +1.00 | −0.41 |
| 162 | Evelynn | −0.76 | −1.00 | −1.00 | −1.00 | +0.13 | – | −0.04 |
| 163 | Nunu & Willump | −0.76 | −1.00 | −1.00 | −1.00 | +0.24 | – | −0.42 |
| 164 | Galio | −0.79 | −1.00 | −1.00 | −1.00 | +0.06 | – | −0.31 |
| 165 | Shaco | −0.79 | −1.00 | −1.00 | −1.00 | +0.03 | – | −0.36 |
| 166 | Taliyah | −0.80 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.13 |
| 167 | Katarina | −0.80 | −1.00 | −1.00 | −1.00 | +0.03 | – | −0.57 |
| 168 | Talon | −0.82 | −1.00 | −1.00 | −1.00 | −0.07 | – | −0.53 |
| 169 | Seraphine | −0.82 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.58 |
| 170 | Yuumi | −0.82 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | −0.29 |
| 171 | Twitch | −0.83 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.64 |
| 172 | Pyke | −0.84 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.80 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Kha'Zix's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Kha'Zix's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Khazix` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Yuumi (net +1.10)

- **0.55** untargetable: You and Me! makes Yuumi untargetable, dodging Kha'Zix's Taste Their Fear. Untargetable for ?; Taste Their Fear takes 0.25 s to land, enough to react. Does not destroy inbound projectiles, special cased to be targetable to turrets. (Yuumi W You and Me! → Kha'Zix Q Taste Their Fear)
- **0.45** untargetable: You and Me! makes Yuumi untargetable, dodging Kha'Zix's Evolved Reaper Claws. Untargetable for ?, timed to Evolved Reaper Claws. Does not destroy inbound projectiles, special cased to be targetable to turrets. (Yuumi W You and Me! → Kha'Zix Q Evolved Reaper Claws)
- **0.32** range: Yuumi's basic attacks reach 300 units farther than Kha'Zix's (425 vs 125 attack range). Kha'Zix closes the gap with Leap. (Yuumi basic attacks → Kha'Zix basic attacks)

#### 2. Hwei (net +1.05)

- **0.40** dash stop: Grim Visage's knockdown can stop Kha'Zix's Leap mid-dash. Must land during the dash. Fails if the dashing unit is crowd control immune, displacement immune, untargetable or spell shielded. (Hwei Q Grim Visage → Kha'Zix E Leap)
- **0.23** range: Hwei's basic attacks reach 425 units farther than Kha'Zix's (550 vs 125 attack range). Kha'Zix closes the gap with Leap. (Hwei basic attacks → Kha'Zix basic attacks)
- **0.14** reveal: Gaze of the Abyss reveals Kha'Zix through Evolved Adaptive Cloaking's stealth. (Hwei W Gaze of the Abyss → Kha'Zix R Evolved Adaptive Cloaking)

#### 3. Sivir (net +0.95)

- **0.47** range: Sivir's basic attacks reach 375 units farther than Kha'Zix's (500 vs 125 attack range). Kha'Zix closes the gap with Leap. (Sivir basic attacks → Kha'Zix basic attacks)
- **0.33** spell shield: Spell Shield's spell shield blocks Kha'Zix's Evolved Reaper Claws. Spell shield for 1.5 s, long enough to use ahead of Evolved Reaper Claws. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Kha'Zix Q Evolved Reaper Claws)
- **0.29** spell shield: Spell Shield's spell shield blocks Kha'Zix's Taste Their Fear. Spell shield for 1.5 s, long enough to use ahead of Taste Their Fear. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Kha'Zix Q Taste Their Fear)

#### 4. Fizz (net +0.86)

- **0.45** untargetable: Playful makes Fizz untargetable, dodging Kha'Zix's Evolved Reaper Claws. Untargetable for 0.75 s, timed to Evolved Reaper Claws. (Fizz E Playful → Kha'Zix Q Evolved Reaper Claws)
- **0.39** untargetable: Playful makes Fizz untargetable, dodging Kha'Zix's Taste Their Fear. Untargetable for 0.75 s; Taste Their Fear takes 0.25 s to land, enough to react. (Fizz E Playful → Kha'Zix Q Taste Their Fear)
- **0.14** reveal: Chum the Waters reveals Kha'Zix through Evolved Adaptive Cloaking's stealth. (Fizz R Chum the Waters → Kha'Zix R Evolved Adaptive Cloaking)

#### 5. Vex (net +0.82)

- **0.34** dash stop: Doom 'n Gloom's knockdown can stop Kha'Zix's Leap mid-dash. Must land during the dash. Fails if the dashing unit is crowd control immune, displacement immune, untargetable or spell shielded. (Vex I Doom 'n Gloom → Kha'Zix E Leap)
- **0.27** range: Vex's basic attacks reach 425 units farther than Kha'Zix's (550 vs 125 attack range). Kha'Zix closes the gap with Leap. (Vex basic attacks → Kha'Zix basic attacks)
- **0.14** reveal: Shadow Surge reveals Kha'Zix through Evolved Adaptive Cloaking's stealth. (Vex R Shadow Surge → Kha'Zix R Evolved Adaptive Cloaking)

#### 6. Lulu (net +0.79)

- **0.36** range: Lulu's basic attacks reach 425 units farther than Kha'Zix's (550 vs 125 attack range). Kha'Zix closes the gap with Leap. (Lulu basic attacks → Kha'Zix basic attacks)
- **0.22** disarm: Whimsy disarms Kha'Zix for 2 s: no basic attacks. Disarm for 2 s on a 18 s cooldown. (Lulu W Whimsy → Kha'Zix basic attacks)
- **0.14** reveal: Help, Pix! reveals Kha'Zix through Evolved Adaptive Cloaking's stealth. (Lulu E Help, Pix! → Kha'Zix R Evolved Adaptive Cloaking)

#### 7. Caitlyn (net +0.78)

- **0.36** range: Caitlyn's basic attacks reach 525 units farther than Kha'Zix's (650 vs 125 attack range). Kha'Zix closes the gap with Leap. (Caitlyn basic attacks → Kha'Zix basic attacks)
- **0.14** reveal: Ace in the Hole reveals Kha'Zix through Evolved Adaptive Cloaking's stealth. (Caitlyn R Ace in the Hole → Kha'Zix R Evolved Adaptive Cloaking)
- **0.14** reveal: Ace in the Hole reveals Kha'Zix through Void Assault's stealth. (Caitlyn R Ace in the Hole → Kha'Zix R Void Assault)

#### 8. Kled (net +0.78)

- **0.14** reveal: Bear Trap on a Rope reveals Kha'Zix through Evolved Adaptive Cloaking's stealth. (Kled Q Bear Trap on a Rope → Kha'Zix R Evolved Adaptive Cloaking)
- **0.14** reveal: Bear Trap on a Rope reveals Kha'Zix through Void Assault's stealth. (Kled Q Bear Trap on a Rope → Kha'Zix R Void Assault)
- **0.14** reveal: Chaaaaaaaarge!!! reveals Kha'Zix through Evolved Adaptive Cloaking's stealth. (Kled R Chaaaaaaaarge!!! → Kha'Zix R Evolved Adaptive Cloaking)

#### 9. Samira (net +0.74)

- **0.30** projectile block: Blade Whirl blocks Kha'Zix's Evolved Spike Racks, a projectile. Blade Whirl for 0.75 s, timed to Evolved Spike Racks. (Samira W Blade Whirl → Kha'Zix W Evolved Spike Racks)
- **0.30** range: Samira's basic attacks reach 375 units farther than Kha'Zix's (500 vs 125 attack range). Kha'Zix closes the gap with Leap. (Samira basic attacks → Kha'Zix basic attacks)
- **0.29** projectile block: Blade Whirl blocks Kha'Zix's Void Spike, a projectile. Blade Whirl for 0.75 s; Void Spike takes 0.85 s to land, enough to react. (Samira W Blade Whirl → Kha'Zix W Void Spike)

#### 10. Xayah (net +0.72)

- **0.38** range: Xayah's basic attacks reach 400 units farther than Kha'Zix's (525 vs 125 attack range). Kha'Zix closes the gap with Leap. (Xayah basic attacks → Kha'Zix basic attacks)
- **0.23** untargetable: Featherstorm makes Xayah untargetable, dodging Kha'Zix's Taste Their Fear. Untargetable for 1.5 s, long enough to use ahead of Taste Their Fear. (Xayah R Featherstorm → Kha'Zix Q Taste Their Fear)
- **0.21** untargetable: Featherstorm makes Xayah untargetable, dodging Kha'Zix's Evolved Reaper Claws. Untargetable for 1.5 s, long enough to use ahead of Evolved Reaper Claws. (Xayah R Featherstorm → Kha'Zix Q Evolved Reaper Claws)

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Yuumi | +1.10 | 1.10 | 0.00 |  |
| 2 | Hwei | +1.05 | 1.05 | 0.00 | dash stop (Grim Visage) |
| 3 | Sivir | +0.95 | 0.95 | 0.00 |  |
| 4 | Fizz | +0.86 | 0.86 | 0.00 |  |
| 5 | Vex | +0.82 | 0.82 | 0.00 |  |
| 6 | Lulu | +0.79 | 0.79 | 0.00 |  |
| 7 | Caitlyn | +0.78 | 0.78 | 0.00 |  |
| 8 | Kled | +0.78 | 0.78 | 0.00 |  |
| 9 | Samira | +0.74 | 0.74 | 0.00 |  |
| 10 | Xayah | +0.72 | 0.72 | 0.00 |  |
| 11 | Bard | +0.71 | 0.71 | 0.00 |  |
| 12 | Kayle | +0.71 | 0.71 | 0.00 |  |
| 13 | Yasuo | +0.71 | 0.71 | 0.00 |  |
| 14 | Mel | +0.70 | 0.70 | 0.00 |  |
| 15 | Viktor | +0.70 | 0.70 | 0.00 |  |
| 16 | Jinx | +0.69 | 0.69 | 0.00 | dash stop (Flame Chompers!) |
| 17 | Braum | +0.68 | 0.68 | 0.00 | projectile block (Unbreakable), projectile block (Unbreakable) |
| 18 | Vladimir | +0.68 | 0.68 | 0.00 |  |
| 19 | Singed | +0.66 | 0.66 | 0.00 |  |
| 20 | Teemo | +0.65 | 0.65 | 0.00 |  |
| 21 | Karma | +0.64 | 0.64 | 0.00 |  |
| 22 | Twisted Fate | +0.64 | 0.64 | 0.00 |  |
| 23 | Aurora | +0.63 | 0.63 | 0.00 |  |
| 24 | Maokai | +0.63 | 0.63 | 0.00 |  |
| 25 | Ahri | +0.62 | 0.62 | 0.00 | dash stop (Charm) |
| 26 | Fiddlesticks | +0.62 | 0.62 | 0.00 |  |
| 27 | Lissandra | +0.62 | 0.62 | 0.00 |  |
| 28 | Veigar | +0.61 | 0.61 | 0.00 |  |
| 29 | Cassiopeia | +0.60 | 0.60 | 0.00 |  |
| 30 | Malzahar | +0.60 | 0.60 | 0.00 |  |
| 31 | Kai'Sa | +0.59 | 0.59 | 0.00 |  |
| 32 | Renata Glasc | +0.59 | 0.59 | 0.00 |  |
| 33 | Nocturne | +0.57 | 0.57 | 0.00 |  |
| 34 | Master Yi | +0.56 | 0.56 | 0.00 |  |
| 35 | Akshan | +0.55 | 0.55 | 0.00 |  |
| 36 | Rengar | +0.54 | 0.54 | 0.00 |  |
| 37 | Elise | +0.53 | 0.53 | 0.00 |  |
| 38 | Fiora | +0.52 | 0.52 | 0.00 |  |
| 39 | Morgana | +0.52 | 0.52 | 0.00 |  |
| 40 | Nidalee | +0.51 | 0.51 | 0.00 |  |
| 41 | Zac | +0.51 | 0.51 | 0.00 | dash stop (Stretching Strikes) |
| 42 | Poppy | +0.50 | 0.50 | 0.00 | dash stop (Steadfast Presence) |
| 43 | Gwen | +0.48 | 0.48 | 0.00 |  |
| 44 | Pantheon | +0.48 | 0.48 | 0.00 |  |
| 45 | Kindred | +0.47 | 0.47 | 0.00 |  |
| 46 | Aphelios | +0.45 | 0.45 | 0.00 |  |
| 47 | Milio | +0.45 | 0.45 | 0.00 |  |
| 48 | Varus | +0.45 | 0.45 | 0.00 |  |
| 49 | Zyra | +0.45 | 0.45 | 0.00 |  |
| 50 | Skarner | +0.44 | 0.44 | 0.00 |  |
| 51 | Zeri | +0.44 | 0.44 | 0.00 |  |
| 52 | LeBlanc | +0.43 | 0.43 | 0.00 |  |
| 53 | Twitch | +0.43 | 0.43 | 0.00 |  |
| 54 | Vayne | +0.43 | 0.43 | 0.00 |  |
| 55 | Lee Sin | +0.42 | 0.42 | 0.00 |  |
| 56 | Sona | +0.41 | 0.41 | 0.00 |  |
| 57 | Kayn | +0.40 | 0.40 | 0.00 |  |
| 58 | Rek'Sai | +0.40 | 0.40 | 0.00 |  |
| 59 | Thresh | +0.40 | 0.40 | 0.00 |  |
| 60 | Kalista | +0.38 | 0.38 | 0.00 |  |
| 61 | Quinn | +0.38 | 0.38 | 0.00 |  |
| 62 | Garen | +0.37 | 0.37 | 0.00 |  |
| 63 | Ashe | +0.36 | 0.36 | 0.00 |  |
| 64 | Draven | +0.36 | 0.36 | 0.00 |  |
| 65 | Janna | +0.36 | 0.36 | 0.00 |  |
| 66 | Lucian | +0.36 | 0.36 | 0.00 |  |
| 67 | Tristana | +0.36 | 0.36 | 0.00 |  |
| 68 | Urgot | +0.36 | 0.36 | 0.00 |  |
| 69 | Yunara | +0.36 | 0.36 | 0.00 |  |
| 70 | Evelynn | +0.35 | 0.35 | 0.00 |  |
| 71 | Nilah | +0.35 | 0.35 | 0.00 |  |
| 72 | Shaco | +0.35 | 0.35 | 0.00 |  |
| 73 | Camille | +0.34 | 0.34 | 0.00 |  |
| 74 | Xin Zhao | +0.34 | 0.34 | 0.00 |  |
| 75 | Zed | +0.34 | 0.34 | 0.00 |  |
| 76 | Gnar | +0.33 | 0.33 | 0.00 |  |
| 77 | Corki | +0.32 | 0.32 | 0.00 |  |
| 78 | Ezreal | +0.32 | 0.32 | 0.00 |  |
| 79 | Miss Fortune | +0.32 | 0.32 | 0.00 |  |
| 80 | Senna | +0.32 | 0.32 | 0.00 |  |
| 81 | Smolder | +0.32 | 0.32 | 0.00 |  |
| 82 | Zilean | +0.32 | 0.32 | 0.00 |  |
| 83 | Zoe | +0.32 | 0.32 | 0.00 |  |
| 84 | Warwick | +0.31 | 0.31 | 0.00 |  |
| 85 | Jayce | +0.30 | 0.30 | 0.00 |  |
| 86 | Kennen | +0.29 | 0.29 | 0.00 |  |
| 87 | Lux | +0.29 | 0.29 | 0.00 |  |
| 88 | Seraphine | +0.29 | 0.29 | 0.00 |  |
| 89 | Azir | +0.27 | 0.27 | 0.00 |  |
| 90 | Heimerdinger | +0.27 | 0.27 | 0.00 |  |
| 91 | Jhin | +0.27 | 0.27 | 0.00 |  |
| 92 | Kog'Maw | +0.27 | 0.27 | 0.00 |  |
| 93 | Orianna | +0.27 | 0.27 | 0.00 |  |
| 94 | Soraka | +0.27 | 0.27 | 0.00 |  |
| 95 | Taliyah | +0.27 | 0.27 | 0.00 |  |
| 96 | Vel'Koz | +0.27 | 0.27 | 0.00 |  |
| 97 | Xerath | +0.27 | 0.27 | 0.00 |  |
| 98 | Ziggs | +0.27 | 0.27 | 0.00 |  |
| 99 | Jax | +0.25 | 0.25 | 0.00 |  |
| 100 | Anivia | +0.24 | 0.24 | 0.00 |  |
| 101 | Graves | +0.24 | 0.24 | 0.00 |  |
| 102 | Nasus | +0.24 | 0.24 | 0.00 |  |
| 103 | Rammus | +0.24 | 0.24 | 0.00 |  |
| 104 | Ryze | +0.24 | 0.24 | 0.00 |  |
| 105 | Shen | +0.24 | 0.24 | 0.00 |  |
| 106 | Mordekaiser | +0.23 | 0.23 | 0.00 |  |
| 107 | Annie | +0.22 | 0.22 | 0.00 |  |
| 108 | Aurelion Sol | +0.22 | 0.22 | 0.00 |  |
| 109 | Brand | +0.22 | 0.22 | 0.00 |  |
| 110 | Nami | +0.22 | 0.22 | 0.00 |  |
| 111 | Neeko | +0.22 | 0.22 | 0.00 |  |
| 112 | Syndra | +0.22 | 0.22 | 0.00 |  |
| 113 | Aatrox | +0.21 | 0.21 | 0.00 |  |
| 114 | Akali | +0.21 | 0.21 | 0.00 |  |
| 115 | Ambessa | +0.21 | 0.21 | 0.00 |  |
| 116 | Briar | +0.21 | 0.21 | 0.00 |  |
| 117 | Illaoi | +0.21 | 0.21 | 0.00 |  |
| 118 | Naafiri | +0.21 | 0.21 | 0.00 |  |
| 119 | Sett | +0.21 | 0.21 | 0.00 |  |
| 120 | Swain | +0.21 | 0.21 | 0.00 |  |
| 121 | Sylas | +0.21 | 0.21 | 0.00 |  |
| 122 | Vi | +0.21 | 0.21 | 0.00 |  |
| 123 | Yone | +0.20 | 0.20 | 0.00 |  |
| 124 | Amumu | +0.19 | 0.19 | 0.00 |  |
| 125 | Ivern | +0.19 | 0.19 | 0.00 |  |
| 126 | Karthus | +0.19 | 0.19 | 0.00 |  |
| 127 | Katarina | +0.18 | 0.18 | 0.00 |  |
| 128 | Malphite | +0.16 | 0.16 | 0.00 |  |
| 129 | Nunu & Willump | +0.15 | 0.15 | 0.00 |  |
| 130 | Udyr | +0.15 | 0.15 | 0.00 |  |
| 131 | Rakan | +0.13 | 0.13 | 0.00 |  |
| 132 | Lillia | +0.11 | 0.11 | 0.00 |  |
| 133 | Gangplank | +0.10 | 0.10 | 0.00 |  |
| 134 | Viego | +0.09 | 0.09 | 0.00 |  |
| 135 | Sion | +0.08 | 0.08 | 0.00 |  |
| 136 | Olaf | +0.07 | 0.07 | 0.00 |  |
| 137 | Zaahen | +0.07 | 0.07 | 0.00 |  |
| 138 | Alistar | +0.06 | 0.06 | 0.00 |  |
| 139 | Irelia | +0.05 | 0.05 | 0.00 |  |
| 140 | Bel'Veth | 0.00 | 0.00 | 0.00 |  |
| 141 | Blitzcrank | 0.00 | 0.00 | 0.00 |  |
| 142 | Cho'Gath | 0.00 | 0.00 | 0.00 |  |
| 143 | Darius | 0.00 | 0.00 | 0.00 |  |
| 144 | Diana | 0.00 | 0.00 | 0.00 |  |
| 145 | Dr. Mundo | 0.00 | 0.00 | 0.00 |  |
| 146 | Ekko | 0.00 | 0.00 | 0.00 |  |
| 147 | Galio | 0.00 | 0.00 | 0.00 |  |
| 148 | Gragas | 0.00 | 0.00 | 0.00 |  |
| 149 | Hecarim | 0.00 | 0.00 | 0.00 |  |
| 150 | Jarvan IV | 0.00 | 0.00 | 0.00 |  |
| 151 | Kassadin | 0.00 | 0.00 | 0.00 |  |
| 152 | K'Sante | 0.00 | 0.00 | 0.00 |  |
| 153 | Leona | 0.00 | 0.00 | 0.00 |  |
| 154 | Locke | 0.00 | 0.00 | 0.00 |  |
| 155 | Wukong | 0.00 | 0.00 | 0.00 |  |
| 156 | Nautilus | 0.00 | 0.00 | 0.00 |  |
| 157 | Ornn | 0.00 | 0.00 | 0.00 |  |
| 158 | Pyke | 0.00 | 0.00 | 0.00 |  |
| 159 | Qiyana | 0.00 | 0.00 | 0.00 |  |
| 160 | Rell | 0.00 | 0.00 | 0.00 |  |
| 161 | Renekton | 0.00 | 0.00 | 0.00 |  |
| 162 | Riven | 0.00 | 0.00 | 0.00 |  |
| 163 | Rumble | 0.00 | 0.00 | 0.00 |  |
| 164 | Sejuani | 0.00 | 0.00 | 0.00 |  |
| 165 | Shyvana | 0.00 | 0.00 | 0.00 |  |
| 166 | Tahm Kench | 0.00 | 0.00 | 0.00 |  |
| 167 | Talon | 0.00 | 0.00 | 0.00 |  |
| 168 | Taric | 0.00 | 0.00 | 0.00 |  |
| 169 | Trundle | 0.00 | 0.00 | 0.00 |  |
| 170 | Tryndamere | 0.00 | 0.00 | 0.00 |  |
| 171 | Volibear | 0.00 | 0.00 | 0.00 |  |
| 172 | Yorick | 0.00 | 0.00 | 0.00 |  |

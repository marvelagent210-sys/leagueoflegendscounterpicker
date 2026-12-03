# Counters to Milio (patch 26.23)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Milio: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Milio wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Milio --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Sylas | +0.87 | +1.00 | +1.00 | +1.00 | +0.23 | +1.00 | +0.79 |
| 2 | Fiora | +0.85 | +1.00 | +1.00 | +1.00 | +0.07 | +1.00 | +0.88 |
| 3 | Kayle | +0.84 | +1.00 | +1.00 | +1.00 | +0.28 | +1.00 | +0.00 |
| 4 | Zaahen | +0.83 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.80 |
| 5 | K'Sante | +0.83 | +1.00 | +1.00 | +1.00 | −0.16 | +1.00 | +0.98 |
| 6 | Jax | +0.83 | +1.00 | +1.00 | +1.00 | +0.05 | +1.00 | +0.35 |
| 7 | Tryndamere | +0.82 | +1.00 | +1.00 | +1.00 | −0.19 | +1.00 | +1.00 |
| 8 | Yorick | +0.82 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | +0.58 |
| 9 | Zeri | +0.82 | +1.00 | +1.00 | +1.00 | −0.06 | – | +0.94 |
| 10 | Rengar | +0.82 | +1.00 | +1.00 | +1.00 | −0.18 | +0.97 | +0.95 |
| 11 | Wukong | +0.82 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | +0.54 |
| 12 | Teemo | +0.82 | +1.00 | +1.00 | +1.00 | +0.00 | – | +0.67 |
| 13 | Kindred | +0.81 | +1.00 | +1.00 | +1.00 | +0.03 | – | +0.54 |
| 14 | Vel'Koz | +0.81 | +1.00 | +1.00 | +1.00 | +0.21 | – | −0.09 |
| 15 | Senna | +0.81 | +1.00 | +1.00 | +1.00 | +0.20 | – | −0.06 |
| 16 | Annie | +0.80 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | +0.31 |
| 17 | Ambessa | +0.80 | +1.00 | +1.00 | +1.00 | −0.33 | +1.00 | +1.00 |
| 18 | Orianna | +0.80 | +1.00 | +1.00 | +1.00 | +0.01 | – | +0.35 |
| 19 | Jarvan IV | +0.80 | +1.00 | +1.00 | +1.00 | −0.11 | +1.00 | +0.29 |
| 20 | Akshan | +0.80 | +1.00 | +1.00 | +1.00 | +0.02 | – | +0.28 |
| 21 | Warwick | +0.80 | +1.00 | +1.00 | +1.00 | −0.24 | +1.00 | +0.65 |
| 22 | Vayne | +0.79 | +1.00 | +1.00 | +1.00 | −0.16 | – | +0.79 |
| 23 | Trundle | +0.79 | +1.00 | +1.00 | +1.00 | −0.38 | +1.00 | +1.00 |
| 24 | Rammus | +0.79 | +1.00 | +1.00 | +1.00 | −0.17 | +1.00 | +0.33 |
| 25 | Kog'Maw | +0.79 | +1.00 | +1.00 | +1.00 | −0.09 | – | +0.46 |
| 26 | Tristana | +0.79 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | −0.11 |
| 27 | Dr. Mundo | +0.78 | +1.00 | +1.00 | +1.00 | −0.17 | +1.00 | +0.20 |
| 28 | Kassadin | +0.78 | +1.00 | +1.00 | +1.00 | −0.14 | +1.00 | +0.09 |
| 29 | Corki | +0.78 | +1.00 | +1.00 | +1.00 | +0.00 | – | +0.09 |
| 30 | Kayn | +0.78 | +1.00 | +1.00 | +1.00 | −0.19 | +1.00 | +0.20 |
| 31 | Aphelios | +0.78 | +1.00 | +1.00 | +1.00 | +0.00 | – | +0.02 |
| 32 | Nasus | +0.78 | +1.00 | +1.00 | +1.00 | −0.18 | +1.00 | +0.12 |
| 33 | Varus | +0.78 | +1.00 | +1.00 | +1.00 | +0.01 | – | −0.03 |
| 34 | Cassiopeia | +0.77 | +1.00 | +1.00 | +1.00 | −0.03 | – | +0.00 |
| 35 | Sona | +0.77 | +1.00 | +0.92 | +1.00 | −0.06 | – | +0.52 |
| 36 | Malzahar | +0.77 | +1.00 | +1.00 | +1.00 | −0.07 | – | +0.02 |
| 37 | Ashe | +0.76 | +1.00 | +1.00 | +1.00 | −0.14 | – | +0.09 |
| 38 | Draven | +0.76 | +0.97 | +1.00 | +1.00 | −0.08 | – | +0.05 |
| 39 | Lulu | +0.76 | +1.00 | +1.00 | +1.00 | −0.12 | – | +0.00 |
| 40 | Volibear | +0.75 | +1.00 | +0.83 | +1.00 | −0.34 | +1.00 | +0.95 |
| 41 | Ivern | +0.75 | +1.00 | +1.00 | +1.00 | −0.20 | – | +0.15 |
| 42 | Bel'Veth | +0.74 | +0.95 | +0.98 | +1.00 | −0.19 | +0.88 | −0.00 |
| 43 | Kalista | +0.74 | +1.00 | +1.00 | +1.00 | −0.21 | – | −0.02 |
| 44 | Camille | +0.73 | +1.00 | +1.00 | +1.00 | −0.03 | +0.12 | +0.51 |
| 45 | Swain | +0.62 | +1.00 | +0.71 | +0.77 | −0.10 | – | −0.21 |
| 46 | Sion | +0.62 | +0.85 | +0.73 | +0.66 | −0.08 | +0.99 | +0.00 |
| 47 | Azir | +0.59 | +1.00 | +0.32 | +1.00 | −0.04 | – | +0.07 |
| 48 | Graves | +0.58 | +1.00 | +1.00 | −0.27 | +0.24 | +1.00 | −0.03 |
| 49 | Twitch | +0.57 | +1.00 | +1.00 | +0.00 | +0.07 | – | +0.01 |
| 50 | Shyvana | +0.53 | +1.00 | +1.00 | −0.36 | −0.29 | +1.00 | +0.88 |
| 51 | Mel | +0.53 | +1.00 | +1.00 | −0.25 | +0.06 | – | +0.32 |
| 52 | Lucian | +0.52 | +1.00 | +1.00 | −0.35 | +0.02 | – | +0.60 |
| 53 | Kled | +0.51 | +1.00 | +1.00 | −0.16 | −0.32 | +0.83 | +0.05 |
| 54 | Udyr | +0.50 | +1.00 | −0.28 | +1.00 | −0.17 | +1.00 | +1.00 |
| 55 | Aurora | +0.47 | +0.88 | +0.92 | −0.17 | −0.04 | – | +0.27 |
| 56 | Jinx | +0.45 | +1.00 | +0.39 | +0.35 | −0.12 | – | +0.08 |
| 57 | Rumble | +0.45 | +0.58 | +0.91 | +0.58 | −0.16 | −0.22 | +0.14 |
| 58 | Caitlyn | +0.41 | +0.96 | +0.93 | −0.74 | −0.06 | +1.00 | −0.05 |
| 59 | Braum | +0.40 | +0.19 | +0.35 | +1.00 | −0.08 | +0.75 | +0.08 |
| 60 | Shaco | +0.38 | +1.00 | +1.00 | −0.97 | −0.14 | +1.00 | +0.01 |
| 61 | Vi | +0.38 | +1.00 | +1.00 | −1.00 | −0.28 | +1.00 | +0.36 |
| 62 | Anivia | +0.37 | +0.24 | +0.25 | +1.00 | −0.10 | – | +0.47 |
| 63 | Quinn | +0.36 | +0.32 | +0.32 | +1.00 | −0.19 | – | −0.06 |
| 64 | Miss Fortune | +0.34 | +1.00 | +1.00 | −1.00 | −0.10 | – | +0.35 |
| 65 | Kha'Zix | +0.32 | +1.00 | −0.95 | +1.00 | −0.05 | +1.00 | +0.23 |
| 66 | Hecarim | +0.31 | +1.00 | +1.00 | −0.81 | −0.26 | +0.00 | +0.21 |
| 67 | Renekton | +0.30 | −1.00 | +1.00 | +1.00 | −0.02 | +1.00 | +0.09 |
| 68 | Riven | +0.27 | −1.00 | +1.00 | +1.00 | −0.44 | +1.00 | +0.79 |
| 69 | Kai'Sa | +0.23 | +0.04 | +0.04 | +1.00 | −0.05 | – | −0.05 |
| 70 | Rakan | +0.22 | +1.00 | −1.00 | +0.55 | −0.13 | +1.00 | +0.52 |
| 71 | Xayah | +0.21 | +1.00 | −1.00 | +1.00 | −0.10 | – | +0.11 |
| 72 | Karma | +0.17 | +0.46 | +0.59 | −0.55 | −0.07 | – | +0.16 |
| 73 | Lee Sin | +0.15 | +0.57 | −0.34 | +0.00 | −0.16 | +1.00 | +0.44 |
| 74 | Yunara | +0.15 | −0.10 | −0.17 | +1.00 | −0.06 | – | +0.23 |
| 75 | Tahm Kench | +0.13 | −0.00 | +0.58 | −0.05 | −0.05 | +0.11 | −0.11 |
| 76 | Master Yi | +0.13 | −0.59 | +1.00 | −0.59 | −0.02 | +1.00 | +1.00 |
| 77 | Zed | +0.12 | +1.00 | −1.00 | +1.00 | −0.14 | −1.00 | +0.93 |
| 78 | Jayce | +0.10 | +1.00 | −0.98 | +0.17 | −0.05 | +0.66 | +0.09 |
| 79 | Yasuo | +0.07 | −1.00 | +0.53 | +0.73 | −0.22 | +0.69 | +0.12 |
| 80 | Zac | +0.05 | +0.58 | +0.94 | −1.00 | −0.21 | −0.96 | −0.12 |
| 81 | Aurelion Sol | −0.02 | −0.03 | −0.01 | −0.07 | +0.05 | – | −0.00 |
| 82 | Irelia | −0.03 | −0.35 | −0.35 | +1.00 | −0.01 | −0.47 | −0.08 |
| 83 | Morgana | −0.04 | −0.40 | −0.39 | +1.00 | −0.25 | – | −0.04 |
| 84 | Karthus | −0.08 | −0.14 | −0.15 | −0.01 | −0.00 | – | +0.04 |
| 85 | Gangplank | −0.09 | −0.35 | −0.56 | +1.00 | −0.22 | −0.50 | +0.37 |
| 86 | Taric | −0.12 | −0.14 | −0.20 | −0.11 | −0.03 | −0.10 | +0.08 |
| 87 | Naafiri | −0.13 | −0.01 | −1.00 | +1.00 | +0.04 | −0.80 | +0.04 |
| 88 | Nocturne | −0.13 | +0.00 | −1.00 | +0.03 | −0.20 | +1.00 | +0.95 |
| 89 | Malphite | −0.16 | −0.43 | −0.49 | −0.26 | +0.04 | +1.00 | +0.36 |
| 90 | Diana | −0.16 | −0.88 | +1.00 | −0.88 | +0.13 | −0.45 | +0.11 |
| 91 | Gragas | −0.18 | −0.21 | −0.15 | +0.03 | −0.10 | −1.00 | +0.35 |
| 92 | Ziggs | −0.21 | −1.00 | +1.00 | −1.00 | +0.04 | – | +0.15 |
| 93 | Olaf | −0.21 | −1.00 | −1.00 | +1.00 | −0.27 | +1.00 | +0.63 |
| 94 | Galio | −0.21 | +0.20 | +0.21 | −1.00 | −0.09 | −1.00 | −0.03 |
| 95 | Sejuani | −0.22 | +0.11 | −0.24 | −0.51 | −0.07 | −0.89 | +0.27 |
| 96 | Ornn | −0.25 | −0.30 | −0.29 | −0.27 | −0.09 | −0.33 | +0.04 |
| 97 | Garen | −0.26 | −0.95 | −0.56 | +1.00 | −0.08 | −0.79 | +0.14 |
| 98 | Hwei | −0.28 | −1.00 | −0.14 | +0.18 | −0.05 | – | +0.05 |
| 99 | Mordekaiser | −0.29 | −0.42 | −0.29 | −0.16 | −0.18 | −0.70 | +0.36 |
| 100 | Neeko | −0.31 | −0.94 | −0.94 | +1.00 | −0.05 | – | +0.04 |
| 101 | Viego | −0.31 | −1.00 | −1.00 | +1.00 | −0.39 | +0.27 | +0.46 |
| 102 | Maokai | −0.33 | −1.00 | +1.00 | −1.00 | −0.20 | −1.00 | −0.04 |
| 103 | Fizz | −0.34 | −0.71 | −1.00 | +1.00 | −0.29 | −0.85 | +0.37 |
| 104 | Twisted Fate | −0.34 | −1.00 | −1.00 | +1.00 | +0.03 | – | −0.29 |
| 105 | Zilean | −0.35 | −1.00 | −1.00 | +1.00 | −0.20 | – | +0.28 |
| 106 | Darius | −0.36 | −0.68 | −1.00 | +1.00 | −0.28 | −1.00 | +0.08 |
| 107 | Jhin | −0.38 | +0.00 | −0.67 | −0.94 | +0.09 | – | −0.06 |
| 108 | Nilah | −0.40 | −1.00 | −1.00 | +1.00 | −0.04 | −0.96 | +0.07 |
| 109 | Lillia | −0.41 | −0.31 | −0.33 | −1.00 | −0.18 | −0.49 | +0.62 |
| 110 | Akali | −0.41 | +0.11 | −0.96 | −0.93 | −0.02 | −0.34 | +0.48 |
| 111 | Gwen | −0.41 | −0.98 | −0.97 | +1.00 | −0.42 | −1.00 | +0.80 |
| 112 | Aatrox | −0.46 | −1.00 | −0.98 | +1.00 | −0.38 | −1.00 | −0.07 |
| 113 | Zoe | −0.48 | −1.00 | −0.15 | −0.76 | +0.02 | – | +0.04 |
| 114 | Cho'Gath | −0.49 | −0.66 | −0.64 | −0.28 | −0.13 | −0.83 | −0.09 |
| 115 | Samira | −0.49 | −0.91 | −0.90 | +0.04 | +0.02 | – | +0.03 |
| 116 | Gnar | −0.50 | −0.24 | −0.49 | −1.00 | −0.13 | −1.00 | +0.03 |
| 117 | Veigar | −0.51 | −1.00 | −0.31 | −0.61 | −0.05 | – | −0.00 |
| 118 | Leona | −0.52 | −1.00 | −1.00 | +0.45 | −0.13 | −0.95 | +0.13 |
| 119 | Sett | −0.57 | −0.95 | −0.96 | −0.79 | −0.29 | +1.00 | +0.30 |
| 120 | Kennen | −0.58 | −1.00 | −1.00 | +0.00 | −0.16 | – | +0.01 |
| 121 | Yone | −0.59 | −0.72 | −0.73 | −0.54 | −0.35 | −0.84 | +0.27 |
| 122 | Alistar | −0.62 | −1.00 | −1.00 | −1.00 | −0.15 | +1.00 | +0.13 |
| 123 | Qiyana | −0.62 | −1.00 | −1.00 | −0.05 | −0.24 | −0.97 | +0.39 |
| 124 | Poppy | −0.64 | −0.75 | −0.96 | −0.77 | −0.02 | −0.76 | +0.39 |
| 125 | Rell | −0.65 | −0.63 | −1.00 | −0.63 | −0.10 | −1.00 | +0.03 |
| 126 | Ezreal | −0.68 | −0.97 | −0.87 | −0.76 | +0.00 | – | +0.01 |
| 127 | Xin Zhao | −0.68 | −0.80 | −0.77 | −1.00 | +0.07 | −0.85 | −0.26 |
| 128 | Bard | −0.69 | −1.00 | −1.00 | −0.39 | −0.26 | – | −0.04 |
| 129 | Ekko | −0.70 | −0.68 | −1.00 | −0.67 | −0.29 | −1.00 | −0.03 |
| 130 | Sivir | −0.73 | −1.00 | −1.00 | −1.00 | −0.00 | – | +0.78 |
| 131 | Smolder | −0.74 | −1.00 | −1.00 | −0.88 | −0.03 | – | +0.21 |
| 132 | Heimerdinger | −0.76 | −1.00 | −1.00 | −0.98 | +0.10 | – | +0.01 |
| 133 | Xerath | −0.76 | −1.00 | −1.00 | −1.00 | +0.02 | – | +0.30 |
| 134 | Taliyah | −0.76 | −1.00 | −1.00 | −1.00 | +0.17 | – | −0.20 |
| 135 | Renata Glasc | −0.77 | −1.00 | −1.00 | −1.00 | +0.04 | – | +0.09 |
| 136 | Ahri | −0.77 | −1.00 | −1.00 | −1.00 | −0.06 | – | +0.41 |
| 137 | Syndra | −0.77 | −1.00 | −1.00 | −1.00 | +0.05 | – | +0.07 |
| 138 | Nidalee | −0.78 | −1.00 | −1.00 | −0.98 | −0.00 | – | −0.05 |
| 139 | Lissandra | −0.78 | −1.00 | −1.00 | −1.00 | −0.07 | – | +0.21 |
| 140 | Evelynn | −0.78 | −1.00 | −1.00 | −1.00 | +0.14 | −1.00 | −0.04 |
| 141 | Shen | −0.78 | −0.95 | −1.00 | −0.93 | −0.09 | −0.97 | +0.00 |
| 142 | Briar | −0.78 | −1.00 | −1.00 | −1.00 | −0.49 | −0.38 | +0.56 |
| 143 | Zyra | −0.78 | −1.00 | −1.00 | −1.00 | −0.07 | – | +0.07 |
| 144 | Katarina | −0.79 | −1.00 | −1.00 | −1.00 | −0.02 | −1.00 | +0.35 |
| 145 | Brand | −0.79 | −1.00 | −1.00 | −1.00 | −0.08 | – | +0.10 |
| 146 | Elise | −0.79 | −1.00 | −1.00 | −1.00 | −0.07 | – | +0.03 |
| 147 | Viktor | −0.79 | −1.00 | −1.00 | −1.00 | −0.06 | – | +0.01 |
| 148 | Vex | −0.79 | −1.00 | −1.00 | −1.00 | −0.14 | – | +0.16 |
| 149 | Lux | −0.79 | −1.00 | −1.00 | −1.00 | −0.09 | – | −0.00 |
| 150 | Fiddlesticks | −0.80 | −1.00 | −1.00 | −1.00 | −0.09 | – | −0.05 |
| 151 | Janna | −0.80 | −1.00 | −1.00 | −1.00 | −0.11 | – | +0.00 |
| 152 | Ryze | −0.80 | −1.00 | −1.00 | −1.00 | −0.09 | – | −0.05 |
| 153 | Singed | −0.80 | −0.86 | −1.00 | −0.90 | −0.38 | −0.97 | +0.08 |
| 154 | Nami | −0.80 | −1.00 | −1.00 | −1.00 | −0.12 | – | +0.00 |
| 155 | LeBlanc | −0.80 | −1.00 | −1.00 | −1.00 | −0.14 | – | +0.04 |
| 156 | Illaoi | −0.80 | −1.00 | −1.00 | −1.00 | −0.06 | −0.94 | +0.03 |
| 157 | Pantheon | −0.80 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | +0.09 |
| 158 | Blitzcrank | −0.80 | −1.00 | −1.00 | −1.00 | −0.09 | −1.00 | +0.23 |
| 159 | Soraka | −0.80 | −1.00 | −1.00 | −1.00 | −0.13 | – | −0.10 |
| 160 | Seraphine | −0.81 | −1.00 | −1.00 | −1.00 | −0.14 | – | −0.09 |
| 161 | Urgot | −0.81 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.27 |
| 162 | Nautilus | −0.81 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | +0.04 |
| 163 | Talon | −0.81 | −1.00 | −1.00 | −1.00 | −0.08 | −1.00 | +0.04 |
| 164 | Vladimir | −0.81 | −1.00 | −1.00 | −1.00 | −0.23 | – | +0.08 |
| 165 | Nunu & Willump | −0.81 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | −0.04 |
| 166 | Amumu | −0.81 | −1.00 | −1.00 | −1.00 | −0.10 | −1.00 | +0.03 |
| 167 | Skarner | −0.82 | −1.00 | −1.00 | −1.00 | −0.06 | −1.00 | −0.14 |
| 168 | Locke | −0.82 | −1.00 | −1.00 | −0.96 | −0.24 | −0.88 | −0.01 |
| 169 | Thresh | −0.82 | −1.00 | −1.00 | −1.00 | −0.28 | – | +0.00 |
| 170 | Yuumi | −0.83 | −1.00 | −1.00 | −1.00 | −0.24 | −1.00 | +0.14 |
| 171 | Pyke | −0.86 | −1.00 | −1.00 | −1.00 | −0.41 | −1.00 | +0.09 |
| 172 | Rek'Sai | −0.87 | −1.00 | −1.00 | −1.00 | −0.49 | −0.98 | +0.06 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Milio's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Milio's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Milio` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Samira (net +0.63)

- **0.47** projectile block: Blade Whirl blocks Milio's Ultra Mega Fire Kick, a projectile. Blade Whirl for 0.75 s; Ultra Mega Fire Kick takes 1 s to land, enough to react. (Samira W Blade Whirl → Milio Q Ultra Mega Fire Kick)
- **0.32** projectile block: Blade Whirl blocks Milio's basic attacks, which are projectiles. Blade Whirl lasts 0.75 s on a 22 s cooldown. (Samira W Blade Whirl → Milio basic attacks)

#### 2. Yasuo (net +0.52)

- **0.53** projectile block: Wind Wall blocks Milio's Ultra Mega Fire Kick, a projectile. Wind Wall for 4 s, long enough to use ahead of Ultra Mega Fire Kick. (Yasuo W Wind Wall → Milio Q Ultra Mega Fire Kick)
- **0.41** projectile block: Wind Wall blocks Milio's basic attacks, which are projectiles. Wind Wall lasts 4 s on a 17 s cooldown. (Yasuo W Wind Wall → Milio basic attacks)
- Watch out: Milio's basic attacks reach 350 units farther than Yasuo's (525 vs 175 attack range).

#### 3. Sivir (net +0.51)

- **0.51** spell shield: Spell Shield's spell shield blocks Milio's Ultra Mega Fire Kick. Spell shield for 1.5 s, long enough to use ahead of Ultra Mega Fire Kick. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Milio Q Ultra Mega Fire Kick)

#### 4. Fizz (net +0.36)

- **0.70** untargetable: Playful makes Fizz untargetable, dodging Milio's Ultra Mega Fire Kick. Untargetable for 0.75 s; Ultra Mega Fire Kick takes 1 s to land, enough to react. (Fizz E Playful → Milio Q Ultra Mega Fire Kick)
- Watch out: Milio's basic attacks reach 350 units farther than Fizz's (525 vs 175 attack range).

#### 5. Teemo (net +0.35)

- **0.50** blind: Blinding Dart's blind makes Milio's basic attacks miss for 3 s. Blind for 3 s on a 7 s cooldown. (Teemo Q Blinding Dart → Milio basic attacks)
- Watch out: Breath of Life cleanses Teemo's Blinding Dart (blind) after it lands.

#### 6. Kayle (net +0.29)

- **0.18** range: Kayle's basic attacks reach 100 units farther than Milio's (625 vs 525 attack range). Milio has no dash or blink to close the gap. (Kayle basic attacks → Milio basic attacks)
- **0.17** invulnerable: Divine Judgment makes Kayle invulnerable to Milio's Ultra Mega Fire Kick (its crowd control still applies). Invulnerable for 2.5 s, long enough to use ahead of Ultra Mega Fire Kick. (Kayle R Divine Judgment → Milio Q Ultra Mega Fire Kick)
- Watch out: Breath of Life cleanses Kayle's Radiant Blast (slow) after it lands.

#### 7. Braum (net +0.27)

- **0.70** projectile block: Unbreakable blocks Milio's Ultra Mega Fire Kick, a projectile. Unbreakable for 4 s, long enough to use ahead of Ultra Mega Fire Kick. (Braum E Unbreakable → Milio Q Ultra Mega Fire Kick)
- **0.54** projectile block: Unbreakable blocks Milio's basic attacks, which are projectiles. Unbreakable lasts 4 s on a 8 s cooldown. (Braum E Unbreakable → Milio basic attacks)
- Watch out: Milio's basic attacks reach 400 units farther than Braum's (525 vs 125 attack range).

#### 8. Mel (net +0.26)

- **0.45** projectile block: Rebuttal blocks Milio's Ultra Mega Fire Kick, a projectile. Rebuttal for ?; Ultra Mega Fire Kick takes 1 s to land, enough to react. (Mel W Rebuttal → Milio Q Ultra Mega Fire Kick)
- **0.31** projectile block: Rebuttal blocks Milio's basic attacks, which are projectiles. Rebuttal lasts ? on a 24 s cooldown. (Mel W Rebuttal → Milio basic attacks)
- Watch out: Breath of Life cleanses Mel's Solar Snare (slow, root) after it lands.

#### 9. Vladimir (net +0.25)

- **0.54** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Milio's Ultra Mega Fire Kick. Untargetable for 2 s, long enough to use ahead of Ultra Mega Fire Kick. (Vladimir W Sanguine Pool → Milio Q Ultra Mega Fire Kick)
- Watch out: Milio's basic attacks reach 75 units farther than Vladimir's (525 vs 450 attack range).

#### 10. Aurora (net +0.20)

- **0.32** untargetable: Between Worlds makes Aurora untargetable, dodging Milio's Ultra Mega Fire Kick. Untargetable for 0.4 s; Ultra Mega Fire Kick takes 1 s to land, enough to react. Does not destroy inbound projectiles. (Aurora R Between Worlds → Milio Q Ultra Mega Fire Kick)
- **0.07** cc immunity: Between Worlds is displacement immune, ignoring Milio's Ultra Mega Fire Kick (airborne) during it. Only during Between Worlds (0.4 s). (Aurora R Between Worlds → Milio Q Ultra Mega Fire Kick)
- Watch out: Breath of Life cleanses Aurora's Between Worlds (slow) after it lands.

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Samira | +0.63 | 0.63 | 0.00 | projectile block (Blade Whirl) |
| 2 | Yasuo | +0.52 | 0.74 | 0.22 | projectile block (Wind Wall), projectile block (Wind Wall) |
| 3 | Sivir | +0.51 | 0.51 | 0.00 |  |
| 4 | Fizz | +0.36 | 0.70 | 0.34 |  |
| 5 | Teemo | +0.35 | 0.50 | 0.15 | blind (Blinding Dart) |
| 6 | Kayle | +0.29 | 0.35 | 0.06 |  |
| 7 | Braum | +0.27 | 0.97 | 0.70 | projectile block (Unbreakable), projectile block (Unbreakable) |
| 8 | Mel | +0.26 | 0.61 | 0.35 | projectile block (Rebuttal) |
| 9 | Vladimir | +0.25 | 0.54 | 0.29 |  |
| 10 | Aurora | +0.20 | 0.36 | 0.16 |  |
| 11 | Kalista | +0.19 | 0.25 | 0.06 |  |
| 12 | Lulu | +0.16 | 0.36 | 0.20 |  |
| 13 | Rek'Sai | +0.15 | 0.37 | 0.22 |  |
| 14 | Kled | +0.10 | 0.32 | 0.22 |  |
| 15 | Fiora | +0.09 | 0.69 | 0.60 |  |
| 16 | Yuumi | +0.07 | 0.70 | 0.63 |  |
| 17 | Master Yi | +0.06 | 0.63 | 0.57 |  |
| 18 | Gwen | +0.05 | 0.51 | 0.46 |  |
| 19 | Corki | 0.00 | 0.00 | 0.00 |  |
| 20 | Ezreal | 0.00 | 0.00 | 0.00 |  |
| 21 | Kai'Sa | 0.00 | 0.00 | 0.00 |  |
| 22 | Nidalee | 0.00 | 0.00 | 0.00 |  |
| 23 | Zed | -0.01 | 0.32 | 0.33 |  |
| 24 | Xayah | -0.02 | 0.32 | 0.34 |  |
| 25 | Azir | -0.06 | 0.00 | 0.06 |  |
| 26 | Kindred | -0.06 | 0.00 | 0.06 |  |
| 27 | Kog'Maw | -0.06 | 0.00 | 0.06 |  |
| 28 | Twitch | -0.06 | 0.00 | 0.06 |  |
| 29 | Zeri | -0.06 | 0.00 | 0.06 |  |
| 30 | Ziggs | -0.06 | 0.00 | 0.06 |  |
| 31 | Nocturne | -0.07 | 0.70 | 0.77 |  |
| 32 | Yunara | -0.07 | 0.00 | 0.07 |  |
| 33 | Nilah | -0.09 | 0.35 | 0.44 |  |
| 34 | Draven | -0.09 | 0.00 | 0.09 |  |
| 35 | Graves | -0.12 | 0.00 | 0.12 |  |
| 36 | Smolder | -0.12 | 0.00 | 0.12 |  |
| 37 | Malphite | -0.13 | 0.32 | 0.45 |  |
| 38 | Jarvan IV | -0.16 | 0.07 | 0.23 |  |
| 39 | Udyr | -0.17 | 0.70 | 0.87 |  |
| 40 | Morgana | -0.17 | 0.54 | 0.71 |  |
| 41 | Annie | -0.17 | 0.11 | 0.28 |  |
| 42 | LeBlanc | -0.22 | 0.00 | 0.22 |  |
| 43 | Wukong | -0.22 | 0.00 | 0.22 |  |
| 44 | Vex | -0.23 | 0.07 | 0.30 |  |
| 45 | Zaahen | -0.24 | 0.33 | 0.57 |  |
| 46 | Senna | -0.24 | 0.12 | 0.36 |  |
| 47 | Anivia | -0.26 | 0.09 | 0.35 |  |
| 48 | Evelynn | -0.28 | 0.33 | 0.61 |  |
| 49 | Akshan | -0.28 | 0.00 | 0.28 |  |
| 50 | Kennen | -0.28 | 0.00 | 0.28 |  |
| 51 | Lucian | -0.28 | 0.00 | 0.28 |  |
| 52 | Shaco | -0.30 | 0.33 | 0.63 |  |
| 53 | Quinn | -0.30 | 0.00 | 0.30 |  |
| 54 | Jax | -0.32 | 0.41 | 0.73 | attack dodge (Counter Strike) |
| 55 | Akali | -0.32 | 0.00 | 0.32 |  |
| 56 | Talon | -0.32 | 0.00 | 0.32 |  |
| 57 | Camille | -0.33 | 0.37 | 0.70 |  |
| 58 | Bard | -0.33 | 0.33 | 0.66 |  |
| 59 | Miss Fortune | -0.34 | 0.00 | 0.34 |  |
| 60 | Elise | -0.35 | 0.00 | 0.35 |  |
| 61 | Zilean | -0.35 | 0.00 | 0.35 |  |
| 62 | Zyra | -0.35 | 0.00 | 0.35 |  |
| 63 | Lissandra | -0.36 | 0.33 | 0.69 |  |
| 64 | Tristana | -0.36 | 0.32 | 0.68 |  |
| 65 | Ahri | -0.36 | 0.00 | 0.36 |  |
| 66 | Brand | -0.36 | 0.00 | 0.36 |  |
| 67 | Jayce | -0.36 | 0.00 | 0.36 |  |
| 68 | Jinx | -0.36 | 0.00 | 0.36 |  |
| 69 | Lux | -0.36 | 0.00 | 0.36 |  |
| 70 | Vayne | -0.36 | 0.00 | 0.36 |  |
| 71 | Veigar | -0.36 | 0.00 | 0.36 |  |
| 72 | Viktor | -0.36 | 0.00 | 0.36 |  |
| 73 | Zoe | -0.36 | 0.00 | 0.36 |  |
| 74 | Illaoi | -0.37 | 0.07 | 0.44 |  |
| 75 | Swain | -0.37 | 0.00 | 0.37 |  |
| 76 | Syndra | -0.37 | 0.00 | 0.37 |  |
| 77 | Heimerdinger | -0.38 | 0.07 | 0.45 |  |
| 78 | Bel'Veth | -0.38 | 0.00 | 0.38 |  |
| 79 | Nami | -0.38 | 0.00 | 0.38 |  |
| 80 | Soraka | -0.38 | 0.00 | 0.38 |  |
| 81 | Aatrox | -0.40 | 0.00 | 0.40 |  |
| 82 | Karma | -0.40 | 0.00 | 0.40 |  |
| 83 | Tryndamere | -0.40 | 0.00 | 0.40 |  |
| 84 | Ashe | -0.41 | 0.14 | 0.55 |  |
| 85 | Caitlyn | -0.42 | 0.22 | 0.64 |  |
| 86 | Kassadin | -0.42 | 0.00 | 0.42 |  |
| 87 | Kayn | -0.43 | 0.33 | 0.76 |  |
| 88 | Gangplank | -0.44 | 0.46 | 0.90 |  |
| 89 | Nasus | -0.44 | 0.39 | 0.83 |  |
| 90 | Katarina | -0.44 | 0.22 | 0.66 |  |
| 91 | Varus | -0.44 | 0.22 | 0.66 |  |
| 92 | Hwei | -0.45 | 0.00 | 0.45 |  |
| 93 | Kha'Zix | -0.45 | 0.00 | 0.45 |  |
| 94 | Janna | -0.46 | 0.00 | 0.46 |  |
| 95 | Garen | -0.48 | 0.32 | 0.80 |  |
| 96 | Karthus | -0.48 | 0.00 | 0.48 |  |
| 97 | Locke | -0.49 | 0.00 | 0.49 |  |
| 98 | Maokai | -0.50 | 0.70 | 1.20 |  |
| 99 | Olaf | -0.50 | 0.33 | 0.83 |  |
| 100 | Ekko | -0.50 | 0.00 | 0.50 |  |
| 101 | Thresh | -0.50 | 0.00 | 0.50 |  |
| 102 | Diana | -0.51 | 0.00 | 0.51 |  |
| 103 | Gnar | -0.54 | 0.00 | 0.54 |  |
| 104 | Rengar | -0.56 | 0.56 | 1.12 |  |
| 105 | Ivern | -0.58 | 0.00 | 0.58 |  |
| 106 | Malzahar | -0.60 | 0.35 | 0.95 |  |
| 107 | Riven | -0.60 | 0.00 | 0.60 |  |
| 108 | Orianna | -0.61 | 0.00 | 0.61 |  |
| 109 | Cassiopeia | -0.62 | 0.00 | 0.62 |  |
| 110 | Alistar | -0.63 | 0.27 | 0.90 |  |
| 111 | Vel'Koz | -0.65 | 0.00 | 0.65 |  |
| 112 | Sona | -0.66 | 0.00 | 0.66 |  |
| 113 | Jhin | -0.67 | 0.00 | 0.67 |  |
| 114 | Irelia | -0.68 | 0.00 | 0.68 |  |
| 115 | Sylas | -0.68 | 0.00 | 0.68 |  |
| 116 | Xerath | -0.68 | 0.00 | 0.68 |  |
| 117 | Mordekaiser | -0.69 | 0.09 | 0.78 |  |
| 118 | Aphelios | -0.69 | 0.07 | 0.76 |  |
| 119 | Twisted Fate | -0.69 | 0.00 | 0.69 |  |
| 120 | Ryze | -0.70 | 0.00 | 0.70 |  |
| 121 | Volibear | -0.72 | 0.07 | 0.79 |  |
| 122 | Neeko | -0.72 | 0.00 | 0.72 |  |
| 123 | Renekton | -0.72 | 0.00 | 0.72 |  |
| 124 | Rammus | -0.73 | 0.38 | 1.11 |  |
| 125 | Yorick | -0.73 | 0.00 | 0.73 |  |
| 126 | Aurelion Sol | -0.76 | 0.00 | 0.76 |  |
| 127 | Rakan | -0.77 | 0.00 | 0.77 |  |
| 128 | Darius | -0.78 | 0.00 | 0.78 |  |
| 129 | Trundle | -0.78 | 0.00 | 0.78 |  |
| 130 | Singed | -0.79 | 0.33 | 1.12 |  |
| 131 | Shyvana | -0.80 | 0.07 | 0.87 |  |
| 132 | Renata Glasc | -0.80 | 0.00 | 0.80 |  |
| 133 | Lee Sin | -0.81 | 0.00 | 0.81 |  |
| 134 | Naafiri | -0.81 | 0.00 | 0.81 |  |
| 135 | Seraphine | -0.81 | 0.00 | 0.81 |  |
| 136 | Shen | -0.83 | 0.39 | 1.22 |  |
| 137 | Viego | -0.84 | 0.07 | 0.91 |  |
| 138 | Dr. Mundo | -0.84 | 0.00 | 0.84 |  |
| 139 | Fiddlesticks | -0.84 | 0.00 | 0.84 |  |
| 140 | Taliyah | -0.85 | 0.00 | 0.85 |  |
| 141 | Yone | -0.86 | 0.07 | 0.93 |  |
| 142 | Xin Zhao | -0.87 | 0.16 | 1.03 |  |
| 143 | Rumble | -0.88 | 0.00 | 0.88 |  |
| 144 | Urgot | -0.88 | 0.00 | 0.88 |  |
| 145 | Lillia | -0.89 | 0.00 | 0.89 |  |
| 146 | Rell | -0.89 | 0.00 | 0.89 |  |
| 147 | Pantheon | -0.90 | 0.26 | 1.16 |  |
| 148 | Pyke | -0.91 | 0.00 | 0.91 |  |
| 149 | Cho'Gath | -0.93 | 0.00 | 0.93 |  |
| 150 | K'Sante | -0.97 | 0.14 | 1.11 |  |
| 151 | Poppy | -1.00 | 0.00 | 1.00 |  |
| 152 | Gragas | -1.05 | 0.00 | 1.05 |  |
| 153 | Qiyana | -1.05 | 0.00 | 1.05 |  |
| 154 | Briar | -1.06 | 0.00 | 1.06 |  |
| 155 | Sion | -1.08 | 0.35 | 1.43 |  |
| 156 | Nautilus | -1.08 | 0.00 | 1.08 |  |
| 157 | Taric | -1.08 | 0.00 | 1.08 |  |
| 158 | Hecarim | -1.09 | 0.07 | 1.16 |  |
| 159 | Ornn | -1.09 | 0.07 | 1.16 |  |
| 160 | Ambessa | -1.10 | 0.00 | 1.10 |  |
| 161 | Leona | -1.10 | 0.00 | 1.10 |  |
| 162 | Sejuani | -1.10 | 0.00 | 1.10 |  |
| 163 | Sett | -1.11 | 0.07 | 1.18 |  |
| 164 | Blitzcrank | -1.18 | 0.00 | 1.18 |  |
| 165 | Galio | -1.19 | 0.00 | 1.19 |  |
| 166 | Amumu | -1.21 | 0.00 | 1.21 |  |
| 167 | Warwick | -1.25 | 0.41 | 1.66 |  |
| 168 | Skarner | -1.28 | 0.09 | 1.37 |  |
| 169 | Vi | -1.36 | 0.07 | 1.43 |  |
| 170 | Zac | -1.39 | 0.00 | 1.39 |  |
| 171 | Tahm Kench | -1.50 | 0.00 | 1.50 |  |
| 172 | Nunu & Willump | -1.52 | 0.20 | 1.72 |  |

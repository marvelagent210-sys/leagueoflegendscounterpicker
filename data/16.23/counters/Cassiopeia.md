# Counters to Cassiopeia (patch 26.23)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Cassiopeia: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Cassiopeia wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Cassiopeia --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | K'Sante | +0.83 | +1.00 | +1.00 | +1.00 | −0.08 | +1.00 | +0.93 |
| 2 | Yorick | +0.83 | +1.00 | +1.00 | +1.00 | −0.10 | +1.00 | +0.96 |
| 3 | Kayle | +0.82 | +1.00 | +1.00 | +1.00 | +0.25 | – | +0.04 |
| 4 | Fiora | +0.82 | +1.00 | +1.00 | +1.00 | −0.19 | +1.00 | +0.95 |
| 5 | Nasus | +0.82 | +1.00 | +1.00 | +1.00 | −0.20 | +1.00 | +0.92 |
| 6 | Poppy | +0.82 | +1.00 | +1.00 | +1.00 | +0.03 | +1.00 | +0.23 |
| 7 | Galio | +0.81 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | +0.23 |
| 8 | Jayce | +0.81 | +1.00 | +1.00 | +1.00 | +0.02 | +1.00 | +0.21 |
| 9 | Heimerdinger | +0.81 | +1.00 | +1.00 | +1.00 | +0.10 | – | +0.27 |
| 10 | Nocturne | +0.81 | +1.00 | +1.00 | +1.00 | −0.16 | +1.00 | +0.68 |
| 11 | Darius | +0.81 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | +0.43 |
| 12 | Senna | +0.80 | +1.00 | +1.00 | +1.00 | +0.13 | – | +0.05 |
| 13 | Fizz | +0.80 | +1.00 | +1.00 | +1.00 | −0.08 | +1.00 | +0.29 |
| 14 | Jax | +0.80 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.14 |
| 15 | Rell | +0.80 | +1.00 | +1.00 | +1.00 | +0.09 | +1.00 | −0.23 |
| 16 | Kindred | +0.80 | +1.00 | +1.00 | +1.00 | +0.07 | – | +0.21 |
| 17 | Renekton | +0.80 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | +0.01 |
| 18 | Udyr | +0.80 | +1.00 | +1.00 | +1.00 | −0.08 | +1.00 | +0.19 |
| 19 | Sion | +0.80 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | +0.12 |
| 20 | Kassadin | +0.80 | +1.00 | +1.00 | +1.00 | −0.18 | +1.00 | +0.50 |
| 21 | Vel'Koz | +0.80 | +1.00 | +1.00 | +1.00 | +0.24 | – | −0.35 |
| 22 | Diana | +0.80 | +1.00 | +1.00 | +1.00 | +0.02 | +1.00 | −0.12 |
| 23 | Rumble | +0.80 | +1.00 | +1.00 | +1.00 | −0.14 | +1.00 | +0.34 |
| 24 | Trundle | +0.80 | +1.00 | +1.00 | +1.00 | −0.32 | +1.00 | +0.88 |
| 25 | Dr. Mundo | +0.80 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | +0.14 |
| 26 | Aphelios | +0.79 | +1.00 | +1.00 | +1.00 | +0.13 | – | −0.09 |
| 27 | Singed | +0.79 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | +0.15 |
| 28 | Gragas | +0.79 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | +0.03 |
| 29 | Master Yi | +0.79 | +1.00 | +1.00 | +1.00 | −0.11 | +1.00 | +0.20 |
| 30 | Sejuani | +0.79 | +1.00 | +1.00 | +1.00 | −0.10 | +1.00 | +0.17 |
| 31 | Zac | +0.79 | +1.00 | +1.00 | +1.00 | +0.10 | +1.00 | −0.48 |
| 32 | Tryndamere | +0.79 | +1.00 | +1.00 | +1.00 | −0.13 | +1.00 | +0.19 |
| 33 | Gnar | +0.79 | +1.00 | +1.00 | +1.00 | −0.12 | +1.00 | +0.12 |
| 34 | Garen | +0.79 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | +0.01 |
| 35 | Braum | +0.79 | +1.00 | +1.00 | +1.00 | −0.08 | +1.00 | −0.02 |
| 36 | Vayne | +0.79 | +1.00 | +1.00 | +1.00 | −0.04 | – | +0.28 |
| 37 | Gwen | +0.79 | +1.00 | +0.90 | +1.00 | +0.06 | +1.00 | +0.03 |
| 38 | Alistar | +0.79 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | −0.08 |
| 39 | Maokai | +0.79 | +1.00 | +1.00 | +1.00 | −0.08 | +1.00 | −0.06 |
| 40 | Azir | +0.78 | +1.00 | +1.00 | +1.00 | −0.00 | – | +0.12 |
| 41 | Kog'Maw | +0.78 | +1.00 | +1.00 | +1.00 | −0.08 | – | +0.35 |
| 42 | Sona | +0.78 | +1.00 | +1.00 | +1.00 | −0.01 | – | +0.13 |
| 43 | Camille | +0.78 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | −0.25 |
| 44 | Lulu | +0.78 | +1.00 | +1.00 | +1.00 | −0.01 | – | +0.04 |
| 45 | Leona | +0.78 | +0.98 | +1.00 | +1.00 | −0.06 | +1.00 | −0.13 |
| 46 | Shyvana | +0.78 | +1.00 | +1.00 | +1.00 | −0.23 | +1.00 | +0.27 |
| 47 | Skarner | +0.78 | +1.00 | +1.00 | +1.00 | −0.14 | +1.00 | −0.02 |
| 48 | Sett | +0.78 | +1.00 | +1.00 | +1.00 | −0.14 | +1.00 | −0.03 |
| 49 | Orianna | +0.78 | +1.00 | +1.00 | +1.00 | −0.02 | – | +0.04 |
| 50 | Malzahar | +0.78 | +1.00 | +1.00 | +1.00 | −0.03 | – | +0.08 |
| 51 | Zoe | +0.78 | +1.00 | +1.00 | +1.00 | −0.01 | – | −0.00 |
| 52 | Aurora | +0.78 | +1.00 | +1.00 | +1.00 | −0.02 | – | +0.04 |
| 53 | Mordekaiser | +0.78 | +1.00 | +1.00 | +1.00 | −0.18 | +1.00 | +0.07 |
| 54 | Swain | +0.77 | +1.00 | +1.00 | +1.00 | +0.02 | – | −0.20 |
| 55 | Xin Zhao | +0.77 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | −0.41 |
| 56 | Cho'Gath | +0.77 | +1.00 | +1.00 | +1.00 | −0.10 | +1.00 | −0.32 |
| 57 | Sylas | +0.77 | +1.00 | +1.00 | +1.00 | −0.15 | +1.00 | −0.19 |
| 58 | Ekko | +0.76 | +1.00 | +1.00 | +1.00 | −0.17 | +1.00 | −0.36 |
| 59 | Kled | +0.76 | +1.00 | +1.00 | +1.00 | −0.23 | +1.00 | −0.18 |
| 60 | Warwick | +0.75 | +1.00 | +1.00 | +1.00 | −0.31 | +1.00 | −0.17 |
| 61 | Taric | +0.71 | +0.65 | +1.00 | +1.00 | +0.00 | +1.00 | −0.07 |
| 62 | Tahm Kench | +0.70 | +0.92 | +0.99 | +0.96 | +0.09 | +0.31 | −0.28 |
| 63 | Lillia | +0.70 | +1.00 | +1.00 | +0.51 | −0.09 | +1.00 | +0.20 |
| 64 | Olaf | +0.66 | +0.88 | +0.61 | +1.00 | −0.33 | +1.00 | +0.83 |
| 65 | Amumu | +0.64 | +1.00 | +1.00 | +0.26 | −0.09 | +1.00 | −0.07 |
| 66 | Rammus | +0.60 | +1.00 | +1.00 | +1.00 | −0.11 | −1.00 | +0.27 |
| 67 | Shen | +0.58 | +1.00 | +0.13 | +1.00 | −0.02 | +1.00 | +0.10 |
| 68 | Gangplank | +0.58 | +0.83 | +1.00 | +1.00 | −0.06 | −1.00 | +0.64 |
| 69 | Illaoi | +0.55 | +0.67 | +0.91 | +1.00 | −0.02 | −0.37 | +0.00 |
| 70 | Nunu & Willump | +0.53 | +1.00 | −0.00 | +1.00 | −0.10 | +1.00 | −0.06 |
| 71 | Akali | +0.53 | +0.37 | +1.00 | +0.45 | −0.04 | +0.94 | +0.16 |
| 72 | Anivia | +0.47 | +0.41 | +0.99 | +0.43 | −0.12 | – | +0.11 |
| 73 | Aurelion Sol | +0.42 | +1.00 | +1.00 | −1.00 | +0.49 | – | +0.04 |
| 74 | Urgot | +0.41 | +0.49 | +0.12 | +1.00 | −0.14 | +0.75 | +0.12 |
| 75 | Ziggs | +0.37 | +1.00 | +1.00 | −1.00 | +0.14 | – | +0.25 |
| 76 | Tristana | +0.36 | +1.00 | −0.84 | +1.00 | +0.17 | +1.00 | −0.01 |
| 77 | Zaahen | +0.35 | +1.00 | −0.64 | +1.00 | −0.22 | +1.00 | −0.10 |
| 78 | Jhin | +0.34 | +0.86 | +1.00 | −0.81 | +0.05 | – | −0.17 |
| 79 | Annie | +0.33 | +0.13 | +1.00 | +0.00 | +0.02 | – | +0.18 |
| 80 | Draven | +0.33 | +1.00 | +1.00 | −1.00 | −0.06 | – | +0.05 |
| 81 | Varus | +0.32 | +0.98 | +1.00 | −1.00 | +0.01 | – | −0.11 |
| 82 | Akshan | +0.32 | +1.00 | +1.00 | −1.00 | −0.07 | – | +0.01 |
| 83 | Fiddlesticks | +0.32 | +1.00 | +1.00 | −1.00 | +0.00 | – | −0.27 |
| 84 | Volibear | +0.28 | +1.00 | −1.00 | +1.00 | −0.17 | +1.00 | +0.09 |
| 85 | Vladimir | +0.27 | −1.00 | +1.00 | +1.00 | −0.19 | +1.00 | +0.04 |
| 86 | Hwei | +0.27 | +0.52 | +0.85 | −0.50 | −0.06 | – | +0.15 |
| 87 | Veigar | +0.25 | −0.06 | +0.32 | +0.80 | −0.01 | – | +0.10 |
| 88 | Lee Sin | +0.22 | +1.00 | +1.00 | −1.00 | +0.10 | −1.00 | +0.12 |
| 89 | Nautilus | +0.19 | +1.00 | +1.00 | −1.00 | +0.02 | −1.00 | −0.18 |
| 90 | Irelia | +0.19 | +1.00 | +1.00 | −1.00 | −0.16 | −0.95 | +0.14 |
| 91 | Locke | +0.18 | +1.00 | +1.00 | −1.00 | −0.24 | −0.72 | −0.22 |
| 92 | Ornn | +0.13 | +0.08 | +0.11 | +0.38 | −0.11 | +0.20 | +0.14 |
| 93 | Brand | +0.11 | −0.13 | −0.23 | +0.99 | −0.07 | – | +0.03 |
| 94 | Rek'Sai | +0.10 | +1.00 | −1.00 | +1.00 | −0.10 | −1.00 | +0.32 |
| 95 | Bel'Veth | +0.02 | −1.00 | +1.00 | +0.82 | −0.18 | −1.00 | −0.41 |
| 96 | Aatrox | +0.01 | +0.94 | −1.00 | +1.00 | −0.47 | −1.00 | −0.20 |
| 97 | Yasuo | −0.01 | +0.85 | −0.73 | −0.67 | +0.02 | +0.90 | +0.08 |
| 98 | Karthus | −0.07 | −0.07 | −0.09 | −0.08 | −0.03 | −0.11 | +0.07 |
| 99 | Caitlyn | −0.09 | +0.98 | −0.95 | −0.35 | −0.03 | −0.08 | −0.32 |
| 100 | Kennen | −0.11 | +0.20 | −0.12 | −0.71 | +0.09 | – | +0.26 |
| 101 | Blitzcrank | −0.17 | −0.06 | −0.07 | −0.11 | −0.06 | −1.00 | −0.21 |
| 102 | Kalista | −0.24 | +1.00 | −1.00 | −1.00 | −0.10 | – | −0.04 |
| 103 | Ivern | −0.25 | +1.00 | −1.00 | −1.00 | −0.16 | – | +0.01 |
| 104 | Kai'Sa | −0.26 | −1.00 | +1.00 | −1.00 | −0.21 | – | −0.13 |
| 105 | Twitch | −0.28 | −0.07 | −0.08 | −1.00 | −0.12 | – | +0.07 |
| 106 | Ambessa | −0.31 | +1.00 | −1.00 | −1.00 | −0.26 | −1.00 | +0.65 |
| 107 | Evelynn | −0.31 | −1.00 | +0.95 | −1.00 | +0.00 | −1.00 | +0.00 |
| 108 | Ashe | −0.35 | −0.21 | −0.23 | −1.00 | −0.02 | – | −0.03 |
| 109 | Elise | −0.35 | −1.00 | −1.00 | +1.00 | −0.11 | – | −0.01 |
| 110 | Soraka | −0.40 | −1.00 | −1.00 | +0.78 | −0.06 | – | −0.10 |
| 111 | Wukong | −0.41 | −1.00 | −1.00 | +1.00 | −0.17 | −1.00 | +0.32 |
| 112 | Viego | −0.42 | −1.00 | −1.00 | +1.00 | −0.30 | −0.98 | +0.51 |
| 113 | Samira | −0.44 | −1.00 | −1.00 | +0.55 | +0.02 | – | −0.11 |
| 114 | Pantheon | −0.44 | −1.00 | −1.00 | +1.00 | −0.27 | −1.00 | −0.09 |
| 115 | Miss Fortune | −0.50 | −1.00 | +0.00 | −1.00 | +0.02 | – | +0.01 |
| 116 | Yone | −0.50 | +0.06 | −0.88 | −1.00 | −0.35 | −0.45 | +0.07 |
| 117 | Lux | −0.51 | −0.67 | −0.34 | −1.00 | −0.00 | – | −0.19 |
| 118 | Kayn | −0.65 | −1.00 | −0.21 | −1.00 | −0.33 | −1.00 | +0.08 |
| 119 | Mel | −0.67 | −0.73 | −0.91 | −1.00 | +0.04 | – | +0.08 |
| 120 | Taliyah | −0.76 | −1.00 | −1.00 | −1.00 | +0.06 | – | +0.14 |
| 121 | Corki | −0.77 | −1.00 | −1.00 | −1.00 | +0.04 | – | +0.06 |
| 122 | Xerath | −0.77 | −1.00 | −1.00 | −1.00 | +0.04 | – | −0.01 |
| 123 | Nami | −0.77 | −1.00 | −1.00 | −1.00 | +0.01 | – | +0.06 |
| 124 | Milio | −0.77 | −1.00 | −1.00 | −1.00 | +0.03 | – | −0.00 |
| 125 | Hecarim | −0.77 | −0.87 | −0.99 | −1.00 | −0.07 | −1.00 | +0.06 |
| 126 | Xayah | −0.77 | −1.00 | −1.00 | −1.00 | −0.06 | – | +0.24 |
| 127 | Zeri | −0.77 | −1.00 | −1.00 | −1.00 | −0.01 | – | +0.10 |
| 128 | Janna | −0.78 | −1.00 | −1.00 | −1.00 | −0.00 | – | +0.05 |
| 129 | Malphite | −0.78 | −0.84 | −1.00 | −1.00 | −0.29 | −0.81 | +0.17 |
| 130 | Jarvan IV | −0.78 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | +0.33 |
| 131 | Yunara | −0.78 | −1.00 | −1.00 | −1.00 | +0.00 | – | +0.00 |
| 132 | Ezreal | −0.78 | −1.00 | −1.00 | −1.00 | −0.03 | – | +0.07 |
| 133 | Rengar | −0.78 | −0.91 | −0.99 | −1.00 | −0.13 | −0.99 | +0.29 |
| 134 | LeBlanc | −0.78 | −1.00 | −1.00 | −1.00 | −0.07 | – | +0.18 |
| 135 | Syndra | −0.78 | −1.00 | −1.00 | −1.00 | −0.02 | – | +0.00 |
| 136 | Ahri | −0.78 | −1.00 | −1.00 | −1.00 | −0.07 | – | +0.15 |
| 137 | Jinx | −0.78 | −1.00 | −1.00 | −1.00 | +0.04 | – | −0.21 |
| 138 | Vex | −0.78 | −1.00 | −1.00 | −1.00 | −0.08 | – | +0.11 |
| 139 | Karma | −0.79 | −1.00 | −1.00 | −1.00 | −0.07 | – | +0.06 |
| 140 | Viktor | −0.79 | −1.00 | −1.00 | −1.00 | −0.08 | – | +0.10 |
| 141 | Teemo | −0.79 | −1.00 | −1.00 | −1.00 | −0.04 | – | −0.01 |
| 142 | Zilean | −0.79 | −1.00 | −1.00 | −1.00 | −0.05 | – | −0.00 |
| 143 | Lissandra | −0.79 | −1.00 | −1.00 | −1.00 | −0.09 | – | +0.11 |
| 144 | Neeko | −0.79 | −1.00 | −1.00 | −0.95 | −0.13 | – | +0.02 |
| 145 | Lucian | −0.79 | −1.00 | −1.00 | −1.00 | −0.11 | – | +0.15 |
| 146 | Quinn | −0.79 | −0.97 | −0.97 | −1.00 | −0.09 | – | −0.16 |
| 147 | Smolder | −0.79 | −1.00 | −1.00 | −1.00 | −0.09 | – | +0.05 |
| 148 | Graves | −0.79 | −1.00 | −1.00 | −1.00 | +0.09 | −1.00 | −0.06 |
| 149 | Naafiri | −0.79 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | +0.25 |
| 150 | Zyra | −0.79 | −1.00 | −1.00 | −1.00 | −0.09 | – | −0.03 |
| 151 | Rakan | −0.80 | −1.00 | −1.00 | −1.00 | −0.05 | −1.00 | +0.22 |
| 152 | Sivir | −0.80 | −1.00 | −1.00 | −1.00 | −0.16 | – | +0.12 |
| 153 | Bard | −0.80 | −1.00 | −1.00 | −1.00 | −0.10 | – | −0.12 |
| 154 | Renata Glasc | −0.80 | −1.00 | −1.00 | −1.00 | −0.02 | – | −0.39 |
| 155 | Twisted Fate | −0.80 | −1.00 | −1.00 | −1.00 | −0.12 | – | −0.12 |
| 156 | Nidalee | −0.81 | −1.00 | −0.99 | −1.00 | −0.11 | – | −0.21 |
| 157 | Talon | −0.81 | −1.00 | −1.00 | −1.00 | −0.11 | −1.00 | +0.15 |
| 158 | Kha'Zix | −0.81 | −1.00 | −1.00 | −1.00 | −0.11 | −1.00 | +0.15 |
| 159 | Riven | −0.81 | −1.00 | −1.00 | −1.00 | −0.14 | −1.00 | +0.23 |
| 160 | Seraphine | −0.81 | −1.00 | −1.00 | −1.00 | −0.14 | – | −0.14 |
| 161 | Zed | −0.81 | −1.00 | −1.00 | −1.00 | −0.26 | −1.00 | +0.51 |
| 162 | Morgana | −0.81 | −1.00 | −1.00 | −1.00 | −0.13 | −1.00 | +0.10 |
| 163 | Qiyana | −0.82 | −1.00 | −1.00 | −1.00 | −0.12 | −1.00 | +0.03 |
| 164 | Nilah | −0.82 | −1.00 | −1.00 | −1.00 | −0.17 | −1.00 | +0.17 |
| 165 | Ryze | −0.82 | −1.00 | −1.00 | −1.00 | −0.05 | – | −0.61 |
| 166 | Thresh | −0.82 | −1.00 | −1.00 | −1.00 | −0.16 | −1.00 | +0.02 |
| 167 | Shaco | −0.82 | −1.00 | −1.00 | −1.00 | −0.21 | −1.00 | +0.14 |
| 168 | Katarina | −0.83 | −1.00 | −1.00 | −1.00 | −0.16 | −1.00 | −0.03 |
| 169 | Yuumi | −0.83 | −1.00 | −1.00 | −1.00 | −0.14 | −1.00 | −0.14 |
| 170 | Briar | −0.83 | −0.86 | −1.00 | −0.98 | −0.45 | −1.00 | −0.04 |
| 171 | Pyke | −0.87 | −1.00 | −1.00 | −1.00 | −0.45 | −1.00 | −0.06 |
| 172 | Vi | −0.88 | −1.00 | −1.00 | −1.00 | −0.44 | −1.00 | −0.33 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Cassiopeia's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Cassiopeia's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Cassiopeia` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Vladimir (net +0.93)

- **0.80** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Cassiopeia's Petrifying Gaze. Untargetable for 2 s, long enough to use ahead of Petrifying Gaze. (Vladimir W Sanguine Pool → Cassiopeia R Petrifying Gaze)
- **0.45** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Cassiopeia's Miasma. Untargetable for 2 s, long enough to use ahead of Miasma. (Vladimir W Sanguine Pool → Cassiopeia W Miasma)
- **0.24** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Cassiopeia's Twin Fang. Untargetable for 2 s, long enough to use ahead of Twin Fang. (Vladimir W Sanguine Pool → Cassiopeia E Twin Fang)
- Watch out: Cassiopeia's basic attacks reach 100 units farther than Vladimir's (550 vs 450 attack range).

#### 2. Sivir (net +0.92)

- **0.80** spell shield: Spell Shield's spell shield blocks Cassiopeia's Petrifying Gaze. Spell shield for 1.5 s, long enough to use ahead of Petrifying Gaze. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Cassiopeia R Petrifying Gaze)
- **0.23** spell shield: Spell Shield's spell shield blocks Cassiopeia's Twin Fang. Spell shield for 1.5 s, long enough to use ahead of Twin Fang. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Cassiopeia E Twin Fang)

#### 3. Xayah (net +0.87)

- **0.70** untargetable: Featherstorm makes Xayah untargetable, dodging Cassiopeia's Petrifying Gaze. Untargetable for 1.5 s, long enough to use ahead of Petrifying Gaze. (Xayah R Featherstorm → Cassiopeia R Petrifying Gaze)
- **0.22** untargetable: Featherstorm makes Xayah untargetable, dodging Cassiopeia's Miasma. Untargetable for 1.5 s, long enough to use ahead of Miasma. (Xayah R Featherstorm → Cassiopeia W Miasma)
- **0.22** untargetable: Featherstorm makes Xayah untargetable, dodging Cassiopeia's Twin Fang. Untargetable for 1.5 s, long enough to use ahead of Twin Fang. (Xayah R Featherstorm → Cassiopeia E Twin Fang)

#### 4. Bard (net +0.83)

- **0.80** untargetable: Tempered Fate makes Bard untargetable, dodging Cassiopeia's Petrifying Gaze. Untargetable for 2.5 s, long enough to use ahead of Petrifying Gaze. (Bard R Tempered Fate → Cassiopeia R Petrifying Gaze)
- **0.23** untargetable: Tempered Fate makes Bard untargetable, dodging Cassiopeia's Miasma. Untargetable for 2.5 s, long enough to use ahead of Miasma. (Bard R Tempered Fate → Cassiopeia W Miasma)
- **0.22** untargetable: Tempered Fate makes Bard untargetable, dodging Cassiopeia's Twin Fang. Untargetable for 2.5 s, long enough to use ahead of Twin Fang. (Bard R Tempered Fate → Cassiopeia E Twin Fang)
- Watch out: Miasma grounds Bard, who then can't cast Magical Journey.

#### 5. Lissandra (net +0.83)

- **0.80** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Cassiopeia's Petrifying Gaze. Untargetable for 2.5 s, long enough to use ahead of Petrifying Gaze. (Lissandra R Frozen Tomb → Cassiopeia R Petrifying Gaze)
- **0.23** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Cassiopeia's Miasma. Untargetable for 2.5 s, long enough to use ahead of Miasma. (Lissandra R Frozen Tomb → Cassiopeia W Miasma)
- **0.22** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Cassiopeia's Twin Fang. Untargetable for 2.5 s, long enough to use ahead of Twin Fang. (Lissandra R Frozen Tomb → Cassiopeia E Twin Fang)
- Watch out: Miasma grounds Lissandra, who then can't cast Glacial Path.

#### 6. Morgana (net +0.83)

- **0.80** cc immunity: Black Shield makes Morgana immune to Cassiopeia's Petrifying Gaze (slow, stun). Immune for 5 s, long enough to use ahead of Petrifying Gaze. (Morgana E Black Shield → Cassiopeia R Petrifying Gaze)
- **0.27** cc immunity: Black Shield makes Morgana immune to Cassiopeia's Miasma (ground, slow). Immune for 5 s, long enough to use ahead of Miasma. (Morgana E Black Shield → Cassiopeia W Miasma)
- Watch out: Cassiopeia's basic attacks reach 100 units farther than Morgana's (550 vs 450 attack range).

#### 7. Kayle (net +0.68)

- **0.40** invulnerable: Divine Judgment makes Kayle invulnerable to Cassiopeia's Petrifying Gaze (its crowd control still applies). Invulnerable for 2.5 s, long enough to use ahead of Petrifying Gaze. (Kayle R Divine Judgment → Cassiopeia R Petrifying Gaze)
- **0.22** invulnerable: Divine Judgment makes Kayle invulnerable to Cassiopeia's Twin Fang. Invulnerable for 2.5 s, long enough to use ahead of Twin Fang. (Kayle R Divine Judgment → Cassiopeia E Twin Fang)
- **0.14** range: Kayle's basic attacks reach 75 units farther than Cassiopeia's (625 vs 550 attack range). Cassiopeia has no dash or blink to close the gap. (Kayle basic attacks → Cassiopeia basic attacks)

#### 8. Milio (net +0.62)

- **0.49** cleanse: Breath of Life cleanses Cassiopeia's Petrifying Gaze (slow, stun) after it lands. 130 s cooldown; usable while crowd controlled. (Milio R Breath of Life → Cassiopeia R Petrifying Gaze)
- **0.22** tenacity: Breath of Life's 65% tenacity shortens Cassiopeia's Petrifying Gaze (slow, stun). Breath of Life lasts 3 s on a 130 s cooldown. (Milio R Breath of Life → Cassiopeia R Petrifying Gaze)
- **0.07** tenacity: Breath of Life's 65% tenacity shortens Cassiopeia's Miasma (ground, slow). Breath of Life lasts 3 s on a 130 s cooldown. (Milio R Breath of Life → Cassiopeia W Miasma)

#### 9. Fiora (net +0.59)

- **0.90** parry: Riposte parries Cassiopeia's Petrifying Gaze and stuns back. Parry for 0.75 s; Petrifying Gaze takes 0.5 s to land, enough to react. Negating Petrifying Gaze's immobilizing effect turns Riposte's slow into a stun (2 s). (Fiora W Riposte → Cassiopeia R Petrifying Gaze)
- **0.45** parry: Riposte parries Cassiopeia's Miasma. Parry for 0.75 s; Miasma takes 0.48 s to land, enough to react. (Fiora W Riposte → Cassiopeia W Miasma)
- **0.24** parry: Riposte parries Cassiopeia's Twin Fang. Parry for 0.75 s; Twin Fang takes 0.41 s to land, enough to react. (Fiora W Riposte → Cassiopeia E Twin Fang)
- Watch out: Miasma grounds Fiora, who then can't cast Lunge.

#### 10. Master Yi (net +0.57)

- **0.80** untargetable: Alpha Strike makes Master Yi untargetable, dodging Cassiopeia's Petrifying Gaze. Untargetable for ?; Petrifying Gaze takes 0.5 s to land, enough to react. (Master Yi Q Alpha Strike → Cassiopeia R Petrifying Gaze)
- **0.42** untargetable: Alpha Strike makes Master Yi untargetable, dodging Cassiopeia's Miasma. Untargetable for ?; Miasma takes 0.48 s to land, enough to react. (Master Yi Q Alpha Strike → Cassiopeia W Miasma)
- **0.23** untargetable: Alpha Strike makes Master Yi untargetable, dodging Cassiopeia's Twin Fang. Untargetable for ?; Twin Fang takes 0.41 s to land, enough to react. (Master Yi Q Alpha Strike → Cassiopeia E Twin Fang)
- Watch out: Miasma grounds Master Yi, who then can't cast Alpha Strike.

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Vladimir | +0.93 | 1.09 | 0.16 |  |
| 2 | Sivir | +0.92 | 0.92 | 0.00 |  |
| 3 | Xayah | +0.87 | 0.87 | 0.00 |  |
| 4 | Bard | +0.83 | 0.97 | 0.14 |  |
| 5 | Lissandra | +0.83 | 0.97 | 0.14 |  |
| 6 | Morgana | +0.83 | 0.94 | 0.11 |  |
| 7 | Kayle | +0.68 | 0.68 | 0.00 |  |
| 8 | Milio | +0.62 | 0.62 | 0.00 |  |
| 9 | Fiora | +0.59 | 1.19 | 0.60 |  |
| 10 | Master Yi | +0.57 | 1.27 | 0.70 |  |
| 11 | Mel | +0.52 | 0.52 | 0.00 |  |
| 12 | Nocturne | +0.49 | 0.92 | 0.43 |  |
| 13 | Udyr | +0.48 | 0.94 | 0.46 |  |
| 14 | Gwen | +0.47 | 1.07 | 0.60 |  |
| 15 | Aurora | +0.46 | 0.87 | 0.41 |  |
| 16 | Shaco | +0.44 | 0.97 | 0.53 |  |
| 17 | Olaf | +0.43 | 0.87 | 0.44 |  |
| 18 | Yuumi | +0.41 | 1.19 | 0.78 |  |
| 19 | Maokai | +0.39 | 1.09 | 0.70 |  |
| 20 | Fizz | +0.32 | 1.09 | 0.77 |  |
| 21 | Kalista | +0.30 | 0.51 | 0.21 |  |
| 22 | Teemo | +0.29 | 0.29 | 0.00 |  |
| 23 | Rek'Sai | +0.21 | 0.97 | 0.76 |  |
| 24 | Lulu | +0.21 | 0.21 | 0.00 |  |
| 25 | Evelynn | +0.20 | 0.97 | 0.77 |  |
| 26 | Gangplank | +0.20 | 0.64 | 0.44 |  |
| 27 | Zed | +0.19 | 0.87 | 0.68 |  |
| 28 | Samira | +0.19 | 0.54 | 0.35 |  |
| 29 | Camille | +0.16 | 0.92 | 0.76 |  |
| 30 | Varus | +0.16 | 0.22 | 0.06 |  |
| 31 | Zaahen | +0.11 | 0.87 | 0.76 |  |
| 32 | Aphelios | +0.11 | 0.11 | 0.00 |  |
| 33 | Heimerdinger | +0.11 | 0.11 | 0.00 |  |
| 34 | Annie | +0.08 | 0.08 | 0.00 |  |
| 35 | Braum | +0.07 | 0.67 | 0.60 | projectile block (Unbreakable) |
| 36 | Malzahar | +0.07 | 0.47 | 0.40 |  |
| 37 | Rengar | +0.05 | 0.64 | 0.59 |  |
| 38 | Alistar | +0.04 | 0.64 | 0.60 |  |
| 39 | Sion | +0.01 | 0.88 | 0.87 |  |
| 40 | Garen | 0.00 | 0.41 | 0.41 |  |
| 41 | Anivia | 0.00 | 0.00 | 0.00 |  |
| 42 | Ashe | 0.00 | 0.00 | 0.00 |  |
| 43 | Brand | 0.00 | 0.00 | 0.00 |  |
| 44 | Draven | 0.00 | 0.00 | 0.00 |  |
| 45 | Hwei | 0.00 | 0.00 | 0.00 |  |
| 46 | Jinx | 0.00 | 0.00 | 0.00 |  |
| 47 | Karma | 0.00 | 0.00 | 0.00 |  |
| 48 | Kennen | 0.00 | 0.00 | 0.00 |  |
| 49 | Kog'Maw | 0.00 | 0.00 | 0.00 |  |
| 50 | Lux | 0.00 | 0.00 | 0.00 |  |
| 51 | Nami | 0.00 | 0.00 | 0.00 |  |
| 52 | Neeko | 0.00 | 0.00 | 0.00 |  |
| 53 | Orianna | 0.00 | 0.00 | 0.00 |  |
| 54 | Renata Glasc | 0.00 | 0.00 | 0.00 |  |
| 55 | Senna | 0.00 | 0.00 | 0.00 |  |
| 56 | Seraphine | 0.00 | 0.00 | 0.00 |  |
| 57 | Smolder | 0.00 | 0.00 | 0.00 |  |
| 58 | Sona | 0.00 | 0.00 | 0.00 |  |
| 59 | Soraka | 0.00 | 0.00 | 0.00 |  |
| 60 | Swain | 0.00 | 0.00 | 0.00 |  |
| 61 | Syndra | 0.00 | 0.00 | 0.00 |  |
| 62 | Twitch | 0.00 | 0.00 | 0.00 |  |
| 63 | Veigar | 0.00 | 0.00 | 0.00 |  |
| 64 | Viktor | 0.00 | 0.00 | 0.00 |  |
| 65 | Zilean | 0.00 | 0.00 | 0.00 |  |
| 66 | Zyra | 0.00 | 0.00 | 0.00 |  |
| 67 | Tristana | -0.02 | 0.27 | 0.29 |  |
| 68 | Kled | -0.06 | 0.74 | 0.80 |  |
| 69 | Xin Zhao | -0.10 | 0.49 | 0.59 |  |
| 70 | Singed | -0.11 | 0.33 | 0.44 |  |
| 71 | Vex | -0.17 | 0.00 | 0.17 |  |
| 72 | Ziggs | -0.20 | 0.00 | 0.20 |  |
| 73 | Nasus | -0.22 | 0.22 | 0.44 |  |
| 74 | Yasuo | -0.23 | 0.61 | 0.84 | projectile block (Wind Wall) |
| 75 | Kayn | -0.24 | 0.97 | 1.21 |  |
| 76 | Thresh | -0.24 | 0.00 | 0.24 |  |
| 77 | Jhin | -0.28 | 0.00 | 0.28 |  |
| 78 | Miss Fortune | -0.28 | 0.00 | 0.28 |  |
| 79 | Vel'Koz | -0.28 | 0.00 | 0.28 |  |
| 80 | Azir | -0.29 | 0.00 | 0.29 |  |
| 81 | Corki | -0.29 | 0.00 | 0.29 |  |
| 82 | Ezreal | -0.29 | 0.00 | 0.29 |  |
| 83 | Jayce | -0.29 | 0.00 | 0.29 |  |
| 84 | Kindred | -0.29 | 0.00 | 0.29 |  |
| 85 | LeBlanc | -0.29 | 0.00 | 0.29 |  |
| 86 | Nidalee | -0.29 | 0.00 | 0.29 |  |
| 87 | Yunara | -0.29 | 0.00 | 0.29 |  |
| 88 | Zeri | -0.29 | 0.00 | 0.29 |  |
| 89 | Skarner | -0.31 | 0.13 | 0.44 |  |
| 90 | Ivern | -0.31 | 0.00 | 0.31 |  |
| 91 | Xerath | -0.31 | 0.00 | 0.31 |  |
| 92 | Ahri | -0.33 | 0.00 | 0.33 |  |
| 93 | Kai'Sa | -0.33 | 0.00 | 0.33 |  |
| 94 | Vayne | -0.33 | 0.00 | 0.33 |  |
| 95 | Zoe | -0.33 | 0.00 | 0.33 |  |
| 96 | Aurelion Sol | -0.35 | 0.00 | 0.35 |  |
| 97 | Nilah | -0.36 | 0.20 | 0.56 |  |
| 98 | Mordekaiser | -0.36 | 0.05 | 0.41 |  |
| 99 | Jax | -0.37 | 0.23 | 0.60 |  |
| 100 | Warwick | -0.39 | 0.88 | 1.27 |  |
| 101 | Caitlyn | -0.39 | 0.18 | 0.57 |  |
| 102 | Akshan | -0.39 | 0.00 | 0.39 |  |
| 103 | Karthus | -0.39 | 0.00 | 0.39 |  |
| 104 | Janna | -0.40 | 0.00 | 0.40 |  |
| 105 | Lillia | -0.41 | 0.00 | 0.41 |  |
| 106 | Trundle | -0.41 | 0.00 | 0.41 |  |
| 107 | Yorick | -0.41 | 0.00 | 0.41 |  |
| 108 | Elise | -0.43 | 0.00 | 0.43 |  |
| 109 | Gnar | -0.43 | 0.00 | 0.43 |  |
| 110 | Graves | -0.43 | 0.00 | 0.43 |  |
| 111 | Illaoi | -0.43 | 0.00 | 0.43 |  |
| 112 | Blitzcrank | -0.44 | 0.00 | 0.44 |  |
| 113 | Cho'Gath | -0.44 | 0.00 | 0.44 |  |
| 114 | Dr. Mundo | -0.44 | 0.00 | 0.44 |  |
| 115 | Rumble | -0.44 | 0.00 | 0.44 |  |
| 116 | Taric | -0.44 | 0.00 | 0.44 |  |
| 117 | Urgot | -0.51 | 0.00 | 0.51 |  |
| 118 | Twisted Fate | -0.52 | 0.00 | 0.52 |  |
| 119 | Nunu & Willump | -0.54 | 0.27 | 0.81 |  |
| 120 | Quinn | -0.54 | 0.00 | 0.54 |  |
| 121 | Malphite | -0.56 | 0.14 | 0.70 |  |
| 122 | Irelia | -0.57 | 0.00 | 0.57 |  |
| 123 | Lucian | -0.57 | 0.00 | 0.57 |  |
| 124 | Katarina | -0.58 | 0.22 | 0.80 |  |
| 125 | Jarvan IV | -0.58 | 0.00 | 0.58 |  |
| 126 | Volibear | -0.58 | 0.00 | 0.58 |  |
| 127 | Rammus | -0.59 | 0.22 | 0.81 |  |
| 128 | Aatrox | -0.59 | 0.00 | 0.59 |  |
| 129 | Nautilus | -0.59 | 0.00 | 0.59 |  |
| 130 | Tryndamere | -0.59 | 0.00 | 0.59 |  |
| 131 | Diana | -0.60 | 0.00 | 0.60 |  |
| 132 | Kha'Zix | -0.60 | 0.00 | 0.60 |  |
| 133 | Locke | -0.60 | 0.00 | 0.60 |  |
| 134 | Renekton | -0.60 | 0.00 | 0.60 |  |
| 135 | Rell | -0.62 | 0.00 | 0.62 |  |
| 136 | Ornn | -0.64 | 0.00 | 0.64 |  |
| 137 | Pantheon | -0.66 | 0.57 | 1.23 |  |
| 138 | Darius | -0.67 | 0.00 | 0.67 |  |
| 139 | Ryze | -0.68 | 0.00 | 0.68 |  |
| 140 | Talon | -0.68 | 0.00 | 0.68 |  |
| 141 | Amumu | -0.70 | 0.00 | 0.70 |  |
| 142 | Kassadin | -0.70 | 0.00 | 0.70 |  |
| 143 | Leona | -0.70 | 0.00 | 0.70 |  |
| 144 | Sejuani | -0.70 | 0.00 | 0.70 |  |
| 145 | Sett | -0.70 | 0.00 | 0.70 |  |
| 146 | Shyvana | -0.70 | 0.00 | 0.70 |  |
| 147 | Wukong | -0.71 | 0.00 | 0.71 |  |
| 148 | Taliyah | -0.71 | 0.00 | 0.71 |  |
| 149 | Hecarim | -0.72 | 0.00 | 0.72 |  |
| 150 | Lee Sin | -0.72 | 0.00 | 0.72 |  |
| 151 | Qiyana | -0.72 | 0.00 | 0.72 |  |
| 152 | Fiddlesticks | -0.73 | 0.00 | 0.73 |  |
| 153 | Rakan | -0.76 | 0.00 | 0.76 |  |
| 154 | Akali | -0.77 | 0.00 | 0.77 |  |
| 155 | Ekko | -0.77 | 0.00 | 0.77 |  |
| 156 | Ambessa | -0.79 | 0.00 | 0.79 |  |
| 157 | Gragas | -0.80 | 0.00 | 0.80 |  |
| 158 | Poppy | -0.80 | 0.00 | 0.80 |  |
| 159 | Riven | -0.82 | 0.00 | 0.82 |  |
| 160 | Yone | -0.83 | 0.00 | 0.83 |  |
| 161 | K'Sante | -0.84 | 0.00 | 0.84 |  |
| 162 | Bel'Veth | -0.85 | 0.00 | 0.85 |  |
| 163 | Sylas | -0.86 | 0.00 | 0.86 |  |
| 164 | Briar | -0.87 | 0.00 | 0.87 |  |
| 165 | Zac | -0.92 | 0.00 | 0.92 |  |
| 166 | Pyke | -0.93 | 0.00 | 0.93 |  |
| 167 | Viego | -0.94 | 0.00 | 0.94 |  |
| 168 | Tahm Kench | -0.95 | 0.00 | 0.95 |  |
| 169 | Shen | -1.08 | 0.22 | 1.30 |  |
| 170 | Vi | -1.09 | 0.00 | 1.09 |  |
| 171 | Naafiri | -1.18 | 0.00 | 1.18 |  |
| 172 | Galio | -1.41 | 0.00 | 1.41 |  |

# Counters to Darius (patch 26.23)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Darius: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Darius wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Darius --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Ashe | +0.86 | +1.00 | +1.00 | +1.00 | +0.29 | +1.00 | +0.25 |
| 2 | Teemo | +0.84 | +1.00 | +1.00 | +1.00 | +0.17 | +1.00 | +0.34 |
| 3 | Kayle | +0.84 | +1.00 | +1.00 | +1.00 | +0.35 | +1.00 | −0.22 |
| 4 | Orianna | +0.84 | +1.00 | +1.00 | +1.00 | +0.20 | +1.00 | +0.21 |
| 5 | Sivir | +0.84 | +1.00 | +1.00 | +1.00 | +0.17 | +1.00 | +0.28 |
| 6 | Corki | +0.82 | +1.00 | +1.00 | +1.00 | +0.20 | +1.00 | −0.22 |
| 7 | Rakan | +0.81 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | +0.30 |
| 8 | Quinn | +0.80 | +1.00 | +1.00 | +1.00 | +0.17 | +0.97 | −0.33 |
| 9 | Trundle | +0.80 | +1.00 | +1.00 | +1.00 | −0.12 | – | +0.85 |
| 10 | Nasus | +0.80 | +1.00 | +1.00 | +1.00 | −0.14 | – | +0.84 |
| 11 | Taric | +0.79 | +1.00 | +1.00 | +1.00 | +0.02 | – | +0.16 |
| 12 | Kog'Maw | +0.66 | +1.00 | +1.00 | +0.00 | +0.36 | +1.00 | +0.08 |
| 13 | Lulu | +0.62 | +1.00 | +1.00 | +1.00 | +0.10 | −1.00 | +0.02 |
| 14 | Karma | +0.55 | +0.99 | +0.88 | −0.02 | +0.04 | +1.00 | −0.34 |
| 15 | Vayne | +0.45 | +1.00 | +1.00 | −1.00 | +0.14 | +1.00 | +0.63 |
| 16 | Yunara | +0.41 | +1.00 | +1.00 | −1.00 | +0.21 | +1.00 | −0.46 |
| 17 | Twisted Fate | +0.40 | +1.00 | +1.00 | −1.00 | +0.17 | +1.00 | −0.62 |
| 18 | Bard | +0.37 | +1.00 | +0.21 | +0.91 | +0.06 | −1.00 | −0.43 |
| 19 | Smolder | +0.33 | +1.00 | −1.00 | +1.00 | +0.22 | +1.00 | −0.08 |
| 20 | Milio | +0.33 | +1.00 | −1.00 | +1.00 | +0.25 | +1.00 | −0.16 |
| 21 | Aphelios | +0.31 | +1.00 | −1.00 | +1.00 | +0.21 | +1.00 | −0.33 |
| 22 | Zilean | +0.30 | +1.00 | −1.00 | +1.00 | +0.13 | +1.00 | −0.36 |
| 23 | Neeko | +0.28 | +0.87 | −1.00 | +0.93 | +0.24 | +1.00 | −0.18 |
| 24 | Xayah | +0.22 | −1.00 | +1.00 | +1.00 | +0.20 | +0.00 | −0.20 |
| 25 | Tryndamere | +0.21 | −1.00 | +1.00 | +1.00 | −0.12 | – | +0.05 |
| 26 | Hwei | +0.20 | −1.00 | +0.79 | +0.88 | +0.08 | +0.67 | −0.09 |
| 27 | Fiora | +0.16 | +0.57 | −1.00 | +1.00 | +0.00 | – | +0.96 |
| 28 | Jinx | +0.09 | −0.91 | +0.86 | +0.09 | +0.17 | +0.86 | −0.62 |
| 29 | Senna | +0.08 | +0.43 | −1.00 | +0.67 | +0.07 | +0.93 | −0.21 |
| 30 | Zaahen | +0.04 | +0.53 | −1.00 | +0.73 | −0.00 | – | +0.20 |
| 31 | Shyvana | +0.03 | +1.00 | −1.00 | +0.00 | +0.01 | – | +0.51 |
| 32 | Varus | −0.06 | +0.94 | −0.77 | −1.00 | +0.03 | +1.00 | −0.29 |
| 33 | Tristana | −0.10 | −1.00 | +1.00 | −1.00 | +0.04 | +1.00 | −0.11 |
| 34 | Vel'Koz | −0.15 | −0.56 | +1.00 | −1.00 | +0.27 | −0.93 | −0.22 |
| 35 | Azir | −0.15 | +0.85 | −1.00 | −1.00 | +0.06 | +0.85 | −0.22 |
| 36 | Twitch | −0.19 | +1.00 | −1.00 | −1.00 | +0.16 | +0.00 | −0.33 |
| 37 | Sion | −0.24 | −1.00 | +0.92 | −1.00 | −0.08 | – | +0.43 |
| 38 | Draven | −0.31 | +0.66 | −0.77 | −1.00 | +0.10 | −1.00 | −0.02 |
| 39 | Dr. Mundo | −0.31 | −1.00 | −1.00 | +1.00 | −0.04 | – | +0.47 |
| 40 | Jax | −0.33 | −1.00 | −1.00 | +1.00 | −0.08 | – | +0.33 |
| 41 | Morgana | −0.34 | +0.78 | −0.95 | −1.00 | −0.01 | −0.95 | −0.04 |
| 42 | Gnar | −0.37 | −1.00 | +0.56 | −1.00 | +0.21 | −1.00 | +0.08 |
| 43 | Ivern | −0.42 | −1.00 | −1.00 | +1.00 | −0.00 | −1.00 | −0.45 |
| 44 | Malzahar | −0.43 | −0.85 | −0.07 | −1.00 | +0.04 | −0.06 | +0.00 |
| 45 | Brand | −0.43 | +0.11 | −0.57 | −1.00 | +0.02 | −1.00 | −0.35 |
| 46 | Heimerdinger | −0.46 | −1.00 | +0.09 | −1.00 | +0.26 | −0.70 | −0.03 |
| 47 | Anivia | −0.47 | −0.74 | −0.34 | −1.00 | −0.19 | +0.18 | +0.23 |
| 48 | Volibear | −0.49 | +0.09 | −1.00 | −1.00 | −0.17 | – | +0.28 |
| 49 | Lux | −0.51 | −0.42 | −1.00 | −1.00 | +0.12 | +0.43 | −0.31 |
| 50 | Nilah | −0.53 | −1.00 | −1.00 | +0.00 | +0.19 | – | −0.04 |
| 51 | Sona | −0.53 | −0.84 | −1.00 | −1.00 | +0.14 | +1.00 | +0.16 |
| 52 | Zyra | −0.57 | −0.16 | −0.95 | −0.98 | +0.10 | −1.00 | −0.24 |
| 53 | Zeri | −0.58 | −1.00 | −1.00 | −1.00 | −0.03 | +1.00 | +0.50 |
| 54 | Kalista | −0.58 | −1.00 | −1.00 | −1.00 | +0.02 | +1.00 | +0.30 |
| 55 | Aurora | −0.59 | −1.00 | −1.00 | −1.00 | +0.10 | +1.00 | −0.07 |
| 56 | Lissandra | −0.61 | −1.00 | −1.00 | −0.08 | +0.02 | −1.00 | +0.13 |
| 57 | Elise | −0.61 | −0.32 | −1.00 | −1.00 | +0.09 | −1.00 | +0.02 |
| 58 | Kai'Sa | −0.62 | −1.00 | −1.00 | −1.00 | −0.07 | +1.00 | −0.30 |
| 59 | Yorick | −0.64 | −0.82 | −1.00 | −1.00 | +0.22 | – | +0.83 |
| 60 | Soraka | −0.65 | −0.43 | −1.00 | −1.00 | +0.01 | −0.67 | −0.49 |
| 61 | Annie | −0.65 | −1.00 | −1.00 | −0.36 | +0.10 | −1.00 | +0.17 |
| 62 | Kennen | −0.66 | −1.00 | −1.00 | −1.00 | −0.01 | +0.41 | +0.06 |
| 63 | Syndra | −0.68 | −1.00 | −1.00 | −1.00 | +0.12 | +0.16 | −0.22 |
| 64 | Gangplank | −0.71 | −1.00 | −1.00 | −1.00 | +0.15 | – | +0.71 |
| 65 | Ezreal | −0.72 | −0.97 | −1.00 | −1.00 | −0.01 | −0.18 | −0.03 |
| 66 | Ahri | −0.74 | −0.98 | −1.00 | −1.00 | +0.03 | −0.54 | +0.16 |
| 67 | Udyr | −0.74 | −1.00 | −1.00 | −1.00 | −0.08 | – | +0.92 |
| 68 | Malphite | −0.74 | −1.00 | −1.00 | −1.00 | +0.09 | – | +0.34 |
| 69 | Jarvan IV | −0.75 | −1.00 | −1.00 | −1.00 | +0.02 | – | +0.49 |
| 70 | Aurelion Sol | −0.75 | −1.00 | −1.00 | −1.00 | +0.44 | −1.00 | −0.28 |
| 71 | Poppy | −0.75 | −1.00 | −1.00 | −1.00 | +0.09 | – | +0.27 |
| 72 | Riven | −0.75 | −1.00 | −1.00 | −1.00 | +0.09 | – | +0.25 |
| 73 | Rengar | −0.75 | −1.00 | −1.00 | −1.00 | +0.21 | – | −0.13 |
| 74 | Maokai | −0.75 | −1.00 | −1.00 | −1.00 | +0.10 | – | +0.13 |
| 75 | Ornn | −0.75 | −1.00 | −1.00 | −1.00 | +0.16 | – | −0.05 |
| 76 | Olaf | −0.75 | −1.00 | −1.00 | −1.00 | −0.10 | – | +0.73 |
| 77 | Camille | −0.76 | −1.00 | −1.00 | −1.00 | +0.00 | – | +0.35 |
| 78 | Yasuo | −0.76 | −1.00 | −1.00 | −1.00 | −0.02 | – | +0.39 |
| 79 | Nunu & Willump | −0.76 | −1.00 | −1.00 | −1.00 | +0.08 | – | +0.09 |
| 80 | Fizz | −0.76 | −1.00 | −1.00 | −1.00 | +0.03 | – | +0.17 |
| 81 | Pantheon | −0.77 | −1.00 | −1.00 | −1.00 | +0.03 | – | +0.15 |
| 82 | Sett | −0.77 | −1.00 | −1.00 | −1.00 | −0.03 | – | +0.28 |
| 83 | Diana | −0.77 | −1.00 | −1.00 | −1.00 | +0.01 | – | +0.14 |
| 84 | Evelynn | −0.77 | −1.00 | −1.00 | −1.00 | +0.02 | – | +0.11 |
| 85 | Sylas | −0.77 | −1.00 | −1.00 | −1.00 | +0.12 | – | −0.18 |
| 86 | Nautilus | −0.77 | −1.00 | −1.00 | −1.00 | +0.10 | −1.00 | +0.32 |
| 87 | Master Yi | −0.77 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | +0.67 |
| 88 | Zed | −0.77 | −1.00 | −1.00 | −1.00 | −0.18 | – | +0.68 |
| 89 | Kindred | −0.77 | −1.00 | −1.00 | −1.00 | +0.17 | −1.00 | +0.04 |
| 90 | Sejuani | −0.77 | −1.00 | −1.00 | −1.00 | −0.00 | – | +0.10 |
| 91 | Amumu | −0.77 | −1.00 | −1.00 | −1.00 | −0.10 | – | +0.39 |
| 92 | K'Sante | −0.77 | −1.00 | −1.00 | −1.00 | +0.03 | – | +0.00 |
| 93 | Irelia | −0.77 | −1.00 | −1.00 | −1.00 | −0.02 | – | +0.15 |
| 94 | Bel'Veth | −0.77 | −1.00 | −1.00 | −1.00 | +0.04 | – | −0.05 |
| 95 | Fiddlesticks | −0.78 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | +0.27 |
| 96 | Akshan | −0.78 | −1.00 | −1.00 | −1.00 | +0.17 | −1.00 | −0.07 |
| 97 | Nocturne | −0.78 | −1.00 | −1.00 | −1.00 | −0.18 | – | +0.55 |
| 98 | Warwick | −0.78 | −1.00 | −1.00 | −1.00 | −0.07 | – | +0.22 |
| 99 | Alistar | −0.78 | −1.00 | −1.00 | −1.00 | −0.03 | – | +0.09 |
| 100 | Mordekaiser | −0.78 | −1.00 | −1.00 | −1.00 | −0.05 | – | +0.15 |
| 101 | Lee Sin | −0.78 | −1.00 | −1.00 | −1.00 | −0.04 | – | +0.12 |
| 102 | Ziggs | −0.78 | −1.00 | −1.00 | −1.00 | +0.18 | −1.00 | −0.11 |
| 103 | Renekton | −0.78 | −1.00 | −1.00 | −1.00 | −0.12 | – | +0.32 |
| 104 | Caitlyn | −0.78 | −0.88 | −1.00 | −1.00 | +0.06 | −0.95 | −0.50 |
| 105 | Shen | −0.78 | −1.00 | −1.00 | −1.00 | −0.08 | – | +0.19 |
| 106 | Akali | −0.78 | −1.00 | −1.00 | −1.00 | −0.06 | – | +0.13 |
| 107 | Rumble | −0.78 | −1.00 | −1.00 | −1.00 | −0.11 | – | +0.24 |
| 108 | Miss Fortune | −0.78 | −1.00 | −1.00 | −1.00 | +0.20 | −1.00 | −0.25 |
| 109 | Viego | −0.78 | −1.00 | −1.00 | −1.00 | −0.02 | – | −0.03 |
| 110 | Ambessa | −0.78 | −1.00 | −1.00 | −1.00 | −0.14 | – | +0.32 |
| 111 | Gwen | −0.78 | −1.00 | −1.00 | −1.00 | −0.21 | – | +0.53 |
| 112 | Lucian | −0.78 | −1.00 | −1.00 | −1.00 | −0.02 | −1.00 | +0.36 |
| 113 | Hecarim | −0.79 | −1.00 | −1.00 | −1.00 | −0.04 | – | −0.05 |
| 114 | Vex | −0.79 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | +0.13 |
| 115 | Veigar | −0.79 | −0.97 | −1.00 | −1.00 | +0.07 | −1.00 | −0.17 |
| 116 | Taliyah | −0.79 | −1.00 | −1.00 | −1.00 | +0.13 | −1.00 | −0.23 |
| 117 | Kassadin | −0.79 | −1.00 | −1.00 | −1.00 | −0.22 | – | +0.38 |
| 118 | Gragas | −0.79 | −1.00 | −1.00 | −1.00 | −0.12 | – | +0.06 |
| 119 | Shaco | −0.79 | −1.00 | −1.00 | −1.00 | +0.00 | – | −0.31 |
| 120 | Tahm Kench | −0.80 | −1.00 | −1.00 | −1.00 | −0.04 | – | −0.20 |
| 121 | Kled | −0.80 | −1.00 | −1.00 | −1.00 | −0.17 | – | +0.20 |
| 122 | Illaoi | −0.80 | −1.00 | −1.00 | −1.00 | −0.14 | – | +0.09 |
| 123 | Braum | −0.80 | −1.00 | −1.00 | −1.00 | −0.07 | – | −0.12 |
| 124 | Rell | −0.80 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | +0.16 |
| 125 | Jayce | −0.80 | −1.00 | −1.00 | −1.00 | −0.18 | – | +0.19 |
| 126 | Katarina | −0.80 | −1.00 | −1.00 | −1.00 | −0.11 | – | −0.05 |
| 127 | Lillia | −0.80 | −1.00 | −1.00 | −1.00 | −0.08 | −1.00 | +0.24 |
| 128 | Urgot | −0.80 | −1.00 | −1.00 | −1.00 | +0.08 | −1.00 | −0.29 |
| 129 | Zoe | −0.80 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.14 |
| 130 | Janna | −0.80 | −1.00 | −1.00 | −1.00 | +0.12 | −1.00 | −0.41 |
| 131 | Blitzcrank | −0.80 | −1.00 | −1.00 | −1.00 | −0.06 | −1.00 | +0.11 |
| 132 | Xerath | −0.80 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | −0.14 |
| 133 | Leona | −0.81 | −1.00 | −1.00 | −1.00 | −0.15 | – | −0.03 |
| 134 | Karthus | −0.81 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | −0.02 |
| 135 | Aatrox | −0.81 | −1.00 | −1.00 | −1.00 | +0.06 | – | −0.67 |
| 136 | Jhin | −0.81 | −1.00 | −1.00 | −1.00 | +0.10 | −1.00 | −0.42 |
| 137 | Naafiri | −0.81 | −1.00 | −1.00 | −1.00 | −0.25 | – | +0.23 |
| 138 | Mel | −0.81 | −1.00 | −1.00 | −1.00 | +0.08 | −1.00 | −0.38 |
| 139 | Garen | −0.81 | −1.00 | −1.00 | −1.00 | −0.24 | – | +0.21 |
| 140 | LeBlanc | −0.81 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | −0.10 |
| 141 | Seraphine | −0.81 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | −0.40 |
| 142 | Viktor | −0.81 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | −0.24 |
| 143 | Pyke | −0.81 | −1.00 | −1.00 | −1.00 | −0.10 | – | −0.31 |
| 144 | Kha'Zix | −0.81 | −1.00 | −1.00 | −1.00 | −0.33 | – | +0.33 |
| 145 | Yuumi | −0.81 | −1.00 | −1.00 | −1.00 | +0.00 | −1.00 | −0.29 |
| 146 | Cho'Gath | −0.81 | −1.00 | −0.99 | −1.00 | −0.08 | – | −0.46 |
| 147 | Cassiopeia | −0.81 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.42 |
| 148 | Zac | −0.82 | −1.00 | −1.00 | −1.00 | −0.21 | – | −0.10 |
| 149 | Nidalee | −0.82 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −0.41 |
| 150 | Nami | −0.82 | −1.00 | −0.99 | −1.00 | +0.01 | −1.00 | −0.44 |
| 151 | Locke | −0.82 | −1.00 | −1.00 | −1.00 | −0.21 | – | −0.14 |
| 152 | Rek'Sai | −0.82 | −1.00 | −1.00 | −1.00 | −0.26 | – | +0.02 |
| 153 | Kayn | −0.82 | −1.00 | −1.00 | −1.00 | −0.21 | – | −0.16 |
| 154 | Vladimir | −0.82 | −1.00 | −1.00 | −1.00 | −0.09 | −1.00 | −0.17 |
| 155 | Rammus | −0.82 | −1.00 | −1.00 | −1.00 | −0.35 | – | +0.23 |
| 156 | Skarner | −0.82 | −1.00 | −1.00 | −1.00 | −0.14 | – | −0.41 |
| 157 | Swain | −0.82 | −1.00 | −1.00 | −1.00 | −0.02 | −1.00 | −0.44 |
| 158 | Yone | −0.83 | −1.00 | −1.00 | −1.00 | −0.23 | – | −0.17 |
| 159 | Vi | −0.83 | −1.00 | −1.00 | −1.00 | −0.39 | – | +0.31 |
| 160 | Talon | −0.83 | −1.00 | −1.00 | −1.00 | −0.20 | – | −0.34 |
| 161 | Qiyana | −0.83 | −1.00 | −1.00 | −1.00 | −0.34 | – | +0.08 |
| 162 | Singed | −0.83 | −1.00 | −1.00 | −1.00 | −0.26 | – | −0.18 |
| 163 | Xin Zhao | −0.84 | −1.00 | −1.00 | −1.00 | −0.21 | – | −0.42 |
| 164 | Renata Glasc | −0.84 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | −0.97 |
| 165 | Graves | −0.84 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.86 |
| 166 | Ryze | −0.84 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −1.00 |
| 167 | Ekko | −0.84 | −1.00 | −1.00 | −1.00 | −0.32 | – | −0.25 |
| 168 | Thresh | −0.86 | −1.00 | −1.00 | −1.00 | −0.36 | −1.00 | −0.10 |
| 169 | Samira | −0.86 | −1.00 | −1.00 | −1.00 | −0.34 | −1.00 | −0.22 |
| 170 | Wukong | −0.87 | −1.00 | −1.00 | −1.00 | −0.54 | – | −0.02 |
| 171 | Briar | −0.88 | −1.00 | −1.00 | −1.00 | −0.57 | – | −0.21 |
| 172 | Galio | −0.89 | −1.00 | −1.00 | −1.00 | −0.56 | – | −0.28 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Darius's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Darius's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Darius` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Sivir (net +1.80)

- **0.81** range: Sivir's basic attacks reach 325 units farther than Darius's (500 vs 175 attack range). Darius has no dash or blink to close the gap. (Sivir basic attacks → Darius basic attacks)
- **0.65** spell shield: Spell Shield's spell shield blocks Darius's Apprehend. Spell shield for 1.5 s, long enough to use ahead of Apprehend. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Darius E Apprehend)
- **0.55** spell shield: Spell Shield's spell shield blocks Darius's Noxian Guillotine. Spell shield for 1.5 s, long enough to use ahead of Noxian Guillotine. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Darius R Noxian Guillotine)

#### 2. Bard (net +1.40)

- **0.62** range: Bard's basic attacks reach 325 units farther than Darius's (500 vs 175 attack range). Darius has no dash or blink to close the gap. (Bard basic attacks → Darius basic attacks)
- **0.55** untargetable: Tempered Fate makes Bard untargetable, dodging Darius's Noxian Guillotine. Untargetable for 2.5 s, long enough to use ahead of Noxian Guillotine. (Bard R Tempered Fate → Darius R Noxian Guillotine)
- **0.36** untargetable: Tempered Fate makes Bard untargetable, dodging Darius's Apprehend. Untargetable for 2.5 s, long enough to use ahead of Apprehend. (Bard R Tempered Fate → Darius E Apprehend)

#### 3. Xayah (net +1.37)

- **0.67** range: Xayah's basic attacks reach 350 units farther than Darius's (525 vs 175 attack range). Darius has no dash or blink to close the gap. (Xayah basic attacks → Darius basic attacks)
- **0.48** untargetable: Featherstorm makes Xayah untargetable, dodging Darius's Noxian Guillotine. Untargetable for 1.5 s, long enough to use ahead of Noxian Guillotine. (Xayah R Featherstorm → Darius R Noxian Guillotine)
- **0.35** untargetable: Featherstorm makes Xayah untargetable, dodging Darius's Apprehend. Untargetable for 1.5 s, long enough to use ahead of Apprehend. (Xayah R Featherstorm → Darius E Apprehend)

#### 4. Kayle (net +1.32)

- **0.72** range: Kayle's basic attacks reach 450 units farther than Darius's (625 vs 175 attack range). Darius has no dash or blink to close the gap. (Kayle basic attacks → Darius basic attacks)
- **0.55** invulnerable: Divine Judgment makes Kayle invulnerable to Darius's Noxian Guillotine. Invulnerable for 2.5 s, long enough to use ahead of Noxian Guillotine. (Kayle R Divine Judgment → Darius R Noxian Guillotine)
- **0.10** invulnerable: Divine Judgment makes Kayle invulnerable to Darius's Crippling Strike (its crowd control still applies). Invulnerable for 2.5 s, long enough to use ahead of Crippling Strike. (Kayle R Divine Judgment → Darius W Crippling Strike)

#### 5. Vladimir (net +1.27)

- **0.70** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Darius's Apprehend. Untargetable for 2 s, long enough to use ahead of Apprehend. (Vladimir W Sanguine Pool → Darius E Apprehend)
- **0.55** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Darius's Noxian Guillotine. Untargetable for 2 s, long enough to use ahead of Noxian Guillotine. (Vladimir W Sanguine Pool → Darius R Noxian Guillotine)
- **0.30** range: Vladimir's basic attacks reach 275 units farther than Darius's (450 vs 175 attack range). Darius has no dash or blink to close the gap. (Vladimir basic attacks → Darius basic attacks)
- Watch out: Apprehend's airborne interrupts Vladimir's Tides of Blood (charge-up).

#### 6. Aurora (net +1.23)

- **0.54** range: Aurora's basic attacks reach 375 units farther than Darius's (550 vs 175 attack range). Darius has no dash or blink to close the gap. (Aurora basic attacks → Darius basic attacks)
- **0.48** untargetable: Between Worlds makes Aurora untargetable, dodging Darius's Noxian Guillotine. Untargetable for 0.4 s; Noxian Guillotine takes 0.37 s to land, enough to react. Does not destroy inbound projectiles. (Aurora R Between Worlds → Darius R Noxian Guillotine)
- **0.35** untargetable: Between Worlds makes Aurora untargetable, dodging Darius's Apprehend. Untargetable for 0.4 s; Apprehend takes 0.25 s to land, enough to react. Does not destroy inbound projectiles. (Aurora R Between Worlds → Darius E Apprehend)

#### 7. Teemo (net +1.21)

- **0.59** range: Teemo's basic attacks reach 325 units farther than Darius's (500 vs 175 attack range). Darius has no dash or blink to close the gap. (Teemo basic attacks → Darius basic attacks)
- **0.47** blind: Blinding Dart's blind makes Darius's basic attacks miss for 3 s. Blind for 3 s on a 7 s cooldown. (Teemo Q Blinding Dart → Darius basic attacks)
- **0.30** blind: Blinding Dart's blind makes Darius's Crippling Strike, an empowered attack, miss. Blind for 3 s. (Teemo Q Blinding Dart → Darius W Crippling Strike)

#### 8. Yuumi (net +1.19)

- **0.70** untargetable: You and Me! makes Yuumi untargetable, dodging Darius's Apprehend. Untargetable for ?; Apprehend takes 0.25 s to land, enough to react. Does not destroy inbound projectiles, special cased to be targetable to turrets. (Yuumi W You and Me! → Darius E Apprehend)
- **0.55** untargetable: You and Me! makes Yuumi untargetable, dodging Darius's Noxian Guillotine. Untargetable for ?; Noxian Guillotine takes 0.37 s to land, enough to react. Does not destroy inbound projectiles, special cased to be targetable to turrets. (Yuumi W You and Me! → Darius R Noxian Guillotine)
- **0.54** range: Yuumi's basic attacks reach 250 units farther than Darius's (425 vs 175 attack range). Darius has no dash or blink to close the gap. (Yuumi basic attacks → Darius basic attacks)
- Watch out: Apprehend's airborne interrupts Yuumi's Final Chapter (normal channel).

#### 9. Lissandra (net +1.19)

- **0.55** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Darius's Noxian Guillotine. Untargetable for 2.5 s, long enough to use ahead of Noxian Guillotine. (Lissandra R Frozen Tomb → Darius R Noxian Guillotine)
- **0.41** range: Lissandra's basic attacks reach 375 units farther than Darius's (550 vs 175 attack range). Darius has no dash or blink to close the gap. (Lissandra basic attacks → Darius basic attacks)
- **0.36** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Darius's Apprehend. Untargetable for 2.5 s, long enough to use ahead of Apprehend. (Lissandra R Frozen Tomb → Darius E Apprehend)

#### 10. Fiora (net +1.13)

- **0.80** parry: Riposte parries Darius's Apprehend and stuns back. Parry for 0.75 s; Apprehend takes 0.25 s to land, enough to react. Negating Apprehend's immobilizing effect turns Riposte's slow into a stun (2 s). (Fiora W Riposte → Darius E Apprehend)
- **0.55** parry: Riposte parries Darius's Noxian Guillotine. Parry for 0.75 s; Noxian Guillotine takes 0.37 s to land, enough to react. (Fiora W Riposte → Darius R Noxian Guillotine)
- **0.16** parry: Riposte parries Darius's Crippling Strike. Parry for 0.75 s; Crippling Strike lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. (Fiora W Riposte → Darius W Crippling Strike)

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Sivir | +1.80 | 1.80 | 0.00 | range (attacks) |
| 2 | Bard | +1.40 | 1.40 | 0.00 | range (attacks) |
| 3 | Xayah | +1.37 | 1.37 | 0.00 | range (attacks) |
| 4 | Kayle | +1.32 | 1.32 | 0.00 | range (attacks) |
| 5 | Vladimir | +1.27 | 1.34 | 0.07 |  |
| 6 | Aurora | +1.23 | 1.23 | 0.00 | range (attacks) |
| 7 | Teemo | +1.21 | 1.21 | 0.00 | range (attacks), blind (Blinding Dart) |
| 8 | Yuumi | +1.19 | 1.58 | 0.39 | range (attacks) |
| 9 | Lissandra | +1.19 | 1.19 | 0.00 |  |
| 10 | Fiora | +1.13 | 1.13 | 0.00 |  |
| 11 | Nocturne | +1.12 | 1.12 | 0.00 |  |
| 12 | Morgana | +1.07 | 1.07 | 0.00 |  |
| 13 | Fizz | +1.03 | 1.03 | 0.00 |  |
| 14 | Lulu | +1.02 | 1.02 | 0.00 | range (attacks) |
| 15 | Maokai | +1.02 | 1.02 | 0.00 |  |
| 16 | Gwen | +0.96 | 0.96 | 0.00 |  |
| 17 | Master Yi | +0.92 | 1.09 | 0.17 |  |
| 18 | Kalista | +0.86 | 0.86 | 0.00 | range (attacks) |
| 19 | Zeri | +0.83 | 0.83 | 0.00 | range (attacks) |
| 20 | Aphelios | +0.82 | 0.82 | 0.00 | range (attacks) |
| 21 | Kindred | +0.81 | 0.81 | 0.00 | range (attacks) |
| 22 | Twitch | +0.81 | 0.81 | 0.00 | range (attacks) |
| 23 | Vayne | +0.81 | 0.81 | 0.00 | range (attacks) |
| 24 | Rek'Sai | +0.79 | 0.79 | 0.00 |  |
| 25 | Milio | +0.78 | 0.78 | 0.00 | range (attacks) |
| 26 | Sona | +0.77 | 0.77 | 0.00 | range (attacks) |
| 27 | Evelynn | +0.76 | 0.76 | 0.00 |  |
| 28 | Shaco | +0.76 | 0.76 | 0.00 |  |
| 29 | Udyr | +0.75 | 0.75 | 0.00 |  |
| 30 | Ashe | +0.72 | 0.72 | 0.00 | range (attacks) |
| 31 | Camille | +0.72 | 0.72 | 0.00 |  |
| 32 | Renata Glasc | +0.72 | 0.72 | 0.00 | range (attacks) |
| 33 | Tristana | +0.72 | 0.72 | 0.00 | range (attacks) |
| 34 | Yunara | +0.72 | 0.72 | 0.00 | range (attacks) |
| 35 | Zed | +0.69 | 0.69 | 0.00 |  |
| 36 | Draven | +0.68 | 0.68 | 0.00 | range (attacks) |
| 37 | Cassiopeia | +0.67 | 0.67 | 0.00 |  |
| 38 | Kai'Sa | +0.67 | 0.67 | 0.00 | range (attacks) |
| 39 | Varus | +0.65 | 0.75 | 0.10 | range (attacks) |
| 40 | Senna | +0.65 | 0.65 | 0.00 | range (attacks) |
| 41 | Corki | +0.61 | 0.61 | 0.00 | range (attacks) |
| 42 | Elise | +0.61 | 0.61 | 0.00 | range (attacks) |
| 43 | Ezreal | +0.61 | 0.61 | 0.00 | range (attacks) |
| 44 | Smolder | +0.61 | 0.61 | 0.00 | range (attacks) |
| 45 | Zilean | +0.61 | 0.61 | 0.00 | range (attacks) |
| 46 | Zoe | +0.61 | 0.61 | 0.00 | range (attacks) |
| 47 | Singed | +0.60 | 0.60 | 0.00 |  |
| 48 | Gangplank | +0.59 | 0.59 | 0.00 |  |
| 49 | Rengar | +0.59 | 0.59 | 0.00 |  |
| 50 | Gnar | +0.57 | 0.57 | 0.00 | range (attacks) |
| 51 | Vex | +0.57 | 0.57 | 0.00 | range (attacks) |
| 52 | Viktor | +0.57 | 0.57 | 0.00 | range (attacks) |
| 53 | Jax | +0.55 | 0.55 | 0.00 |  |
| 54 | Kennen | +0.54 | 0.54 | 0.00 | range (attacks) |
| 55 | Lux | +0.54 | 0.54 | 0.00 | range (attacks) |
| 56 | Jayce | +0.53 | 0.53 | 0.00 | range (attacks) |
| 57 | Nidalee | +0.53 | 0.53 | 0.00 | range (attacks) |
| 58 | Samira | +0.53 | 0.53 | 0.00 | range (attacks) |
| 59 | Xin Zhao | +0.53 | 0.53 | 0.00 |  |
| 60 | Jinx | +0.51 | 0.51 | 0.00 | range (attacks) |
| 61 | Kled | +0.51 | 0.51 | 0.00 |  |
| 62 | Seraphine | +0.51 | 0.51 | 0.00 | range (attacks) |
| 63 | Quinn | +0.50 | 0.67 | 0.17 | range (attacks) |
| 64 | Azir | +0.50 | 0.50 | 0.00 | range (attacks) |
| 65 | Mel | +0.50 | 0.50 | 0.00 | range (attacks) |
| 66 | Soraka | +0.50 | 0.50 | 0.00 | range (attacks) |
| 67 | Ziggs | +0.50 | 0.50 | 0.00 | range (attacks) |
| 68 | Anivia | +0.48 | 0.48 | 0.00 |  |
| 69 | Zyra | +0.48 | 0.48 | 0.00 |  |
| 70 | Heimerdinger | +0.47 | 0.47 | 0.00 |  |
| 71 | Kog'Maw | +0.47 | 0.47 | 0.00 |  |
| 72 | Orianna | +0.47 | 0.47 | 0.00 |  |
| 73 | Nilah | +0.45 | 0.45 | 0.00 |  |
| 74 | Veigar | +0.45 | 0.45 | 0.00 |  |
| 75 | Caitlyn | +0.44 | 0.72 | 0.28 | range (attacks) |
| 76 | Annie | +0.44 | 0.44 | 0.00 |  |
| 77 | Hwei | +0.43 | 0.43 | 0.00 |  |
| 78 | Ahri | +0.41 | 0.41 | 0.00 |  |
| 79 | Brand | +0.41 | 0.41 | 0.00 |  |
| 80 | Graves | +0.41 | 0.41 | 0.00 |  |
| 81 | Nami | +0.41 | 0.41 | 0.00 |  |
| 82 | Neeko | +0.41 | 0.41 | 0.00 |  |
| 83 | Syndra | +0.41 | 0.41 | 0.00 |  |
| 84 | Twisted Fate | +0.40 | 0.75 | 0.35 | range (attacks) |
| 85 | Olaf | +0.39 | 0.39 | 0.00 |  |
| 86 | Karma | +0.38 | 0.38 | 0.00 |  |
| 87 | LeBlanc | +0.38 | 0.38 | 0.00 |  |
| 88 | Zaahen | +0.38 | 0.38 | 0.00 |  |
| 89 | Nasus | +0.36 | 0.36 | 0.00 |  |
| 90 | Swain | +0.36 | 0.36 | 0.00 |  |
| 91 | Malzahar | +0.34 | 0.74 | 0.40 |  |
| 92 | Lucian | +0.34 | 0.62 | 0.28 | range (attacks) |
| 93 | Aurelion Sol | +0.34 | 0.41 | 0.07 |  |
| 94 | Miss Fortune | +0.33 | 0.61 | 0.28 | range (attacks) |
| 95 | Thresh | +0.33 | 0.33 | 0.00 |  |
| 96 | Kayn | +0.31 | 0.76 | 0.45 |  |
| 97 | Akshan | +0.31 | 0.59 | 0.28 | range (attacks) |
| 98 | Sion | +0.31 | 0.42 | 0.11 |  |
| 99 | Alistar | +0.31 | 0.31 | 0.00 |  |
| 100 | Malphite | +0.31 | 0.31 | 0.00 |  |
| 101 | Janna | +0.28 | 0.68 | 0.40 | range (attacks) |
| 102 | Garen | +0.24 | 0.24 | 0.00 |  |
| 103 | Urgot | +0.23 | 0.23 | 0.00 |  |
| 104 | Jhin | +0.22 | 0.50 | 0.28 | range (attacks) |
| 105 | Ivern | +0.21 | 0.33 | 0.12 |  |
| 106 | Vel'Koz | +0.19 | 0.47 | 0.28 |  |
| 107 | Rakan | +0.18 | 0.18 | 0.00 |  |
| 108 | Lillia | +0.16 | 0.16 | 0.00 |  |
| 109 | Xerath | +0.15 | 0.47 | 0.32 |  |
| 110 | Rammus | +0.14 | 0.36 | 0.22 |  |
| 111 | K'Sante | +0.14 | 0.14 | 0.00 |  |
| 112 | Pantheon | +0.13 | 0.62 | 0.49 |  |
| 113 | Skarner | +0.12 | 0.12 | 0.00 |  |
| 114 | Ryze | +0.10 | 0.45 | 0.35 |  |
| 115 | Mordekaiser | +0.09 | 0.09 | 0.00 |  |
| 116 | Shen | +0.07 | 0.52 | 0.45 |  |
| 117 | Hecarim | +0.07 | 0.07 | 0.00 |  |
| 118 | Illaoi | +0.07 | 0.07 | 0.00 |  |
| 119 | Jarvan IV | +0.07 | 0.07 | 0.00 |  |
| 120 | Ornn | +0.07 | 0.07 | 0.00 |  |
| 121 | Sett | +0.07 | 0.07 | 0.00 |  |
| 122 | Shyvana | +0.07 | 0.07 | 0.00 |  |
| 123 | Volibear | +0.07 | 0.07 | 0.00 |  |
| 124 | Yone | +0.07 | 0.07 | 0.00 |  |
| 125 | Karthus | +0.05 | 0.33 | 0.28 |  |
| 126 | Aatrox | 0.00 | 0.00 | 0.00 |  |
| 127 | Akali | 0.00 | 0.00 | 0.00 |  |
| 128 | Ambessa | 0.00 | 0.00 | 0.00 |  |
| 129 | Amumu | 0.00 | 0.00 | 0.00 |  |
| 130 | Bel'Veth | 0.00 | 0.00 | 0.00 |  |
| 131 | Blitzcrank | 0.00 | 0.00 | 0.00 |  |
| 132 | Braum | 0.00 | 0.00 | 0.00 |  |
| 133 | Briar | 0.00 | 0.00 | 0.00 |  |
| 134 | Cho'Gath | 0.00 | 0.00 | 0.00 |  |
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
| 157 | Yasuo | 0.00 | 0.00 | 0.00 |  |
| 158 | Yorick | 0.00 | 0.00 | 0.00 |  |
| 159 | Taliyah | -0.01 | 0.47 | 0.48 |  |
| 160 | Katarina | -0.06 | 0.22 | 0.28 |  |
| 161 | Fiddlesticks | -0.09 | 0.34 | 0.43 |  |
| 162 | Viego | -0.11 | 0.07 | 0.18 |  |
| 163 | Pyke | -0.12 | 0.00 | 0.12 |  |
| 164 | Gragas | -0.13 | 0.00 | 0.13 |  |
| 165 | Warwick | -0.16 | 0.47 | 0.63 |  |
| 166 | Poppy | -0.20 | 0.00 | 0.20 |  |
| 167 | Nunu & Willump | -0.22 | 0.24 | 0.46 |  |
| 168 | Vi | -0.24 | 0.07 | 0.31 |  |
| 169 | Zac | -0.37 | 0.00 | 0.37 |  |
| 170 | Naafiri | -0.45 | 0.00 | 0.45 |  |
| 171 | Tahm Kench | -0.50 | 0.00 | 0.50 |  |
| 172 | Galio | -0.58 | 0.00 | 0.58 |  |

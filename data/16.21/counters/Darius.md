# Counters to Darius (patch 26.21)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Darius: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Darius wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Darius --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Ashe | +0.86 | +1.00 | +1.00 | +1.00 | +0.34 | +1.00 | +0.14 |
| 2 | Orianna | +0.85 | +1.00 | +1.00 | +1.00 | +0.24 | +1.00 | +0.36 |
| 3 | Corki | +0.85 | +1.00 | +1.00 | +1.00 | +0.44 | +1.00 | −0.27 |
| 4 | Teemo | +0.85 | +1.00 | +1.00 | +1.00 | +0.21 | +1.00 | +0.29 |
| 5 | Sivir | +0.84 | +1.00 | +1.00 | +1.00 | +0.16 | +1.00 | +0.26 |
| 6 | Rakan | +0.82 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | +0.36 |
| 7 | Taric | +0.79 | +1.00 | +1.00 | +1.00 | +0.04 | – | +0.16 |
| 8 | Twisted Fate | +0.79 | +1.00 | +1.00 | +1.00 | +0.18 | +1.00 | −0.69 |
| 9 | Shyvana | +0.79 | +1.00 | +1.00 | +1.00 | −0.03 | – | +0.34 |
| 10 | Nasus | +0.79 | +1.00 | +1.00 | +1.00 | −0.11 | – | +0.48 |
| 11 | Milio | +0.78 | +1.00 | +0.88 | +0.82 | +0.31 | +0.95 | −0.04 |
| 12 | Tryndamere | +0.76 | +1.00 | +1.00 | +1.00 | −0.13 | – | +0.14 |
| 13 | Kog'Maw | +0.67 | +1.00 | +1.00 | +0.00 | +0.40 | +1.00 | +0.15 |
| 14 | Kayle | +0.64 | +1.00 | +1.00 | +0.00 | +0.28 | +1.00 | −0.05 |
| 15 | Lulu | +0.63 | +1.00 | +1.00 | +1.00 | +0.14 | −1.00 | +0.08 |
| 16 | Vayne | +0.46 | +1.00 | +1.00 | −1.00 | +0.15 | +1.00 | +0.82 |
| 17 | Karma | +0.39 | +1.00 | +1.00 | −1.00 | +0.06 | +1.00 | −0.41 |
| 18 | Bard | +0.32 | +0.98 | −0.06 | +1.00 | +0.08 | −1.00 | −0.45 |
| 19 | Twitch | +0.32 | +1.00 | −1.00 | +1.00 | +0.25 | +1.00 | −0.39 |
| 20 | Aphelios | +0.31 | +1.00 | −1.00 | +1.00 | +0.21 | +1.00 | −0.34 |
| 21 | Quinn | +0.30 | +1.00 | −1.00 | +1.00 | +0.24 | +1.00 | −0.67 |
| 22 | Xayah | +0.23 | −1.00 | +1.00 | +1.00 | +0.24 | +0.00 | −0.22 |
| 23 | Syndra | +0.13 | −1.00 | +1.00 | +1.00 | +0.16 | −1.00 | +0.05 |
| 24 | Draven | +0.12 | +1.00 | −1.00 | +1.00 | +0.11 | −1.00 | +0.06 |
| 25 | Sona | +0.11 | +0.94 | −1.00 | +1.00 | +0.15 | −1.00 | +0.05 |
| 26 | Azir | +0.10 | −1.00 | +1.00 | +1.00 | +0.07 | −1.00 | −0.22 |
| 27 | Jinx | +0.08 | −0.34 | +1.00 | −1.00 | +0.21 | +0.99 | −0.33 |
| 28 | Anivia | +0.04 | +1.00 | −0.32 | −1.00 | −0.28 | +1.00 | +0.29 |
| 29 | Aurora | −0.03 | −0.69 | +0.89 | −0.94 | +0.10 | +1.00 | −0.17 |
| 30 | Yunara | −0.07 | −1.00 | +1.00 | −1.00 | +0.26 | +1.00 | −0.16 |
| 31 | Zeri | −0.08 | +1.00 | −1.00 | −1.00 | −0.02 | +1.00 | +0.49 |
| 32 | Neeko | −0.08 | +1.00 | −1.00 | −1.00 | +0.16 | +1.00 | −0.15 |
| 33 | Brand | −0.15 | +0.86 | −0.94 | −1.00 | +0.02 | +0.93 | −0.42 |
| 34 | Senna | −0.16 | −1.00 | +0.39 | +0.52 | +0.02 | −1.00 | −0.36 |
| 35 | Miss Fortune | −0.28 | +1.00 | −1.00 | −1.00 | +0.28 | −1.00 | −0.34 |
| 36 | Lucian | −0.28 | +1.00 | −1.00 | −1.00 | +0.03 | −1.00 | +0.37 |
| 37 | Hwei | −0.28 | −1.00 | −0.32 | +0.67 | +0.08 | −0.96 | +0.03 |
| 38 | Volibear | −0.33 | +0.69 | −1.00 | −1.00 | −0.24 | – | +0.28 |
| 39 | Annie | −0.38 | −1.00 | −1.00 | +0.30 | +0.13 | +0.28 | +0.17 |
| 40 | Morgana | −0.40 | −0.94 | −1.00 | +0.63 | −0.01 | −0.32 | −0.09 |
| 41 | Mel | −0.42 | +0.54 | −1.00 | −1.00 | +0.10 | −1.00 | −0.47 |
| 42 | Lux | −0.44 | −0.33 | −1.00 | −0.06 | +0.16 | −1.00 | −0.38 |
| 43 | Sion | −0.50 | −1.00 | +0.00 | −1.00 | −0.18 | – | +0.46 |
| 44 | Vel'Koz | −0.54 | −0.28 | −1.00 | −1.00 | +0.28 | −0.60 | −0.13 |
| 45 | Heimerdinger | −0.57 | −1.00 | −0.17 | −1.00 | +0.23 | −1.00 | −0.19 |
| 46 | Kled | −0.58 | −1.00 | −1.00 | +0.00 | −0.21 | – | +0.25 |
| 47 | Kalista | −0.58 | −1.00 | −1.00 | −1.00 | +0.03 | +1.00 | +0.23 |
| 48 | Tristana | −0.58 | −1.00 | −1.00 | −1.00 | +0.02 | +1.00 | +0.23 |
| 49 | Nilah | −0.59 | −1.00 | −1.00 | +0.00 | −0.18 | – | −0.10 |
| 50 | Zilean | −0.59 | −1.00 | −1.00 | −1.00 | +0.18 | +1.00 | −0.39 |
| 51 | Varus | −0.60 | −0.94 | −1.00 | −1.00 | +0.03 | +0.87 | −0.09 |
| 52 | Janna | −0.62 | −1.00 | −1.00 | −1.00 | +0.14 | +1.00 | −0.72 |
| 53 | Kai'Sa | −0.62 | −1.00 | −1.00 | −1.00 | −0.06 | +1.00 | −0.32 |
| 54 | Kennen | −0.64 | −1.00 | −1.00 | −1.00 | −0.01 | +0.57 | +0.05 |
| 55 | Soraka | −0.65 | −0.44 | −1.00 | −1.00 | +0.02 | −0.65 | −0.47 |
| 56 | Yorick | −0.66 | −0.82 | −1.00 | −1.00 | +0.17 | – | +0.69 |
| 57 | Malphite | −0.74 | −1.00 | −1.00 | −1.00 | +0.09 | – | +0.48 |
| 58 | Poppy | −0.74 | −1.00 | −1.00 | −1.00 | +0.14 | – | +0.27 |
| 59 | Camille | −0.74 | −1.00 | −1.00 | −1.00 | +0.06 | – | +0.49 |
| 60 | Olaf | −0.74 | −1.00 | −1.00 | −1.00 | −0.06 | – | +0.83 |
| 61 | Gangplank | −0.74 | −1.00 | −1.00 | −1.00 | +0.05 | – | +0.49 |
| 62 | Fiora | −0.74 | −1.00 | −1.00 | −1.00 | −0.12 | – | +0.96 |
| 63 | Diana | −0.75 | −1.00 | −1.00 | −1.00 | +0.04 | – | +0.45 |
| 64 | Jarvan IV | −0.75 | −1.00 | −1.00 | −1.00 | +0.02 | – | +0.48 |
| 65 | Rengar | −0.75 | −1.00 | −1.00 | −1.00 | +0.21 | – | −0.11 |
| 66 | Riven | −0.75 | −1.00 | −1.00 | −1.00 | +0.08 | – | +0.27 |
| 67 | Udyr | −0.75 | −1.00 | −1.00 | −1.00 | −0.12 | – | +0.85 |
| 68 | Yasuo | −0.75 | −1.00 | −1.00 | −1.00 | +0.00 | – | +0.45 |
| 69 | Zaahen | −0.75 | −1.00 | −1.00 | −1.00 | −0.06 | – | +0.63 |
| 70 | Ornn | −0.75 | −1.00 | −1.00 | −1.00 | +0.16 | – | −0.03 |
| 71 | Warwick | −0.75 | −1.00 | −1.00 | −1.00 | −0.03 | – | +0.54 |
| 72 | Aurelion Sol | −0.75 | −1.00 | −1.00 | −1.00 | +0.44 | −1.00 | −0.38 |
| 73 | Gnar | −0.75 | −1.00 | −1.00 | −1.00 | +0.24 | −1.00 | +0.18 |
| 74 | Nunu & Willump | −0.76 | −1.00 | −1.00 | −1.00 | +0.10 | – | +0.11 |
| 75 | Dr. Mundo | −0.76 | −1.00 | −1.00 | −1.00 | −0.03 | – | +0.49 |
| 76 | Trundle | −0.76 | −1.00 | −1.00 | −1.00 | −0.15 | – | +0.80 |
| 77 | Fizz | −0.76 | −1.00 | −1.00 | −1.00 | +0.04 | – | +0.22 |
| 78 | Amumu | −0.76 | −1.00 | −1.00 | −1.00 | −0.03 | – | +0.41 |
| 79 | Evelynn | −0.76 | −1.00 | −1.00 | −1.00 | +0.06 | – | +0.11 |
| 80 | Nocturne | −0.76 | −1.00 | −1.00 | −1.00 | −0.14 | – | +0.69 |
| 81 | Pantheon | −0.76 | −1.00 | −1.00 | −1.00 | +0.04 | – | +0.13 |
| 82 | Maokai | −0.76 | −1.00 | −1.00 | −1.00 | +0.06 | – | +0.07 |
| 83 | Bel'Veth | −0.76 | −1.00 | −1.00 | −1.00 | +0.10 | – | −0.04 |
| 84 | Renata Glasc | −0.76 | −0.69 | −1.00 | −1.00 | +0.01 | −1.00 | −0.89 |
| 85 | Sett | −0.77 | −1.00 | −1.00 | −1.00 | −0.01 | – | +0.22 |
| 86 | Mordekaiser | −0.77 | −1.00 | −1.00 | −1.00 | +0.01 | – | +0.14 |
| 87 | Alistar | −0.77 | −1.00 | −1.00 | −1.00 | −0.01 | – | +0.18 |
| 88 | Ahri | −0.77 | −1.00 | −1.00 | −1.00 | +0.07 | −0.89 | +0.19 |
| 89 | Sejuani | −0.77 | −1.00 | −1.00 | −1.00 | +0.02 | – | +0.10 |
| 90 | Gragas | −0.77 | −1.00 | −1.00 | −1.00 | +0.01 | – | +0.10 |
| 91 | Sylas | −0.77 | −1.00 | −1.00 | −1.00 | +0.11 | – | −0.20 |
| 92 | Illaoi | −0.77 | −1.00 | −1.00 | −1.00 | −0.01 | – | +0.15 |
| 93 | K'Sante | −0.77 | −1.00 | −1.00 | −1.00 | +0.04 | – | +0.00 |
| 94 | Fiddlesticks | −0.77 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | +0.33 |
| 95 | Nautilus | −0.77 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | +0.31 |
| 96 | Zed | −0.77 | −1.00 | −1.00 | −1.00 | −0.19 | – | +0.63 |
| 97 | Akali | −0.78 | −1.00 | −1.00 | −1.00 | −0.02 | – | +0.12 |
| 98 | Irelia | −0.78 | −1.00 | −1.00 | −1.00 | +0.02 | – | −0.03 |
| 99 | Seraphine | −0.78 | −1.00 | −1.00 | −1.00 | +0.12 | −0.76 | −0.39 |
| 100 | Akshan | −0.78 | −1.00 | −1.00 | −1.00 | +0.17 | −1.00 | −0.07 |
| 101 | Shen | −0.78 | −1.00 | −1.00 | −1.00 | −0.07 | – | +0.20 |
| 102 | Lee Sin | −0.78 | −1.00 | −1.00 | −1.00 | −0.04 | – | +0.08 |
| 103 | Lissandra | −0.78 | −1.00 | −1.00 | −1.00 | +0.04 | −0.92 | +0.13 |
| 104 | Smolder | −0.78 | −1.00 | −1.00 | −1.00 | +0.25 | −1.00 | −0.36 |
| 105 | Rumble | −0.78 | −1.00 | −1.00 | −1.00 | −0.11 | – | +0.26 |
| 106 | Ziggs | −0.78 | −1.00 | −1.00 | −1.00 | +0.15 | −1.00 | −0.09 |
| 107 | Renekton | −0.78 | −1.00 | −1.00 | −1.00 | −0.12 | – | +0.28 |
| 108 | Vex | −0.78 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | +0.18 |
| 109 | Jax | −0.78 | −1.00 | −1.00 | −1.00 | −0.16 | – | +0.35 |
| 110 | Hecarim | −0.78 | −1.00 | −1.00 | −1.00 | −0.02 | – | −0.06 |
| 111 | Katarina | −0.79 | −1.00 | −1.00 | −1.00 | −0.04 | – | −0.02 |
| 112 | Elise | −0.79 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | +0.03 |
| 113 | Shaco | −0.79 | −1.00 | −1.00 | −1.00 | +0.04 | – | −0.29 |
| 114 | Master Yi | −0.79 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | +0.44 |
| 115 | Viego | −0.79 | −1.00 | −1.00 | −1.00 | −0.05 | – | −0.06 |
| 116 | Malzahar | −0.79 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | +0.01 |
| 117 | Braum | −0.79 | −1.00 | −1.00 | −1.00 | −0.08 | – | +0.00 |
| 118 | Cho'Gath | −0.79 | −1.00 | −1.00 | −1.00 | +0.06 | – | −0.42 |
| 119 | Ezreal | −0.79 | −0.94 | −1.00 | −1.00 | −0.03 | −1.00 | −0.03 |
| 120 | Blitzcrank | −0.79 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | +0.14 |
| 121 | Kassadin | −0.79 | −1.00 | −1.00 | −1.00 | −0.20 | – | +0.37 |
| 122 | Jhin | −0.79 | −1.00 | −0.98 | −1.00 | +0.15 | −1.00 | −0.39 |
| 123 | Taliyah | −0.79 | −1.00 | −1.00 | −1.00 | +0.09 | −1.00 | −0.10 |
| 124 | Zyra | −0.79 | −1.00 | −1.00 | −0.95 | +0.11 | −1.00 | −0.38 |
| 125 | Lillia | −0.79 | −1.00 | −1.00 | −1.00 | −0.02 | −1.00 | +0.18 |
| 126 | Zoe | −0.80 | −1.00 | −0.99 | −1.00 | +0.06 | −1.00 | −0.14 |
| 127 | Jayce | −0.80 | −1.00 | −1.00 | −1.00 | −0.17 | – | +0.18 |
| 128 | Gwen | −0.80 | −1.00 | −1.00 | −1.00 | −0.35 | – | +0.71 |
| 129 | Tahm Kench | −0.80 | −1.00 | −1.00 | −1.00 | −0.04 | – | −0.25 |
| 130 | Urgot | −0.80 | −1.00 | −1.00 | −1.00 | +0.12 | −1.00 | −0.33 |
| 131 | Viktor | −0.80 | −1.00 | −1.00 | −1.00 | +0.10 | −1.00 | −0.28 |
| 132 | Xerath | −0.80 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.13 |
| 133 | Pyke | −0.80 | −1.00 | −1.00 | −1.00 | −0.04 | – | −0.34 |
| 134 | Kha'Zix | −0.81 | −1.00 | −1.00 | −1.00 | −0.34 | – | +0.50 |
| 135 | Nami | −0.81 | −0.94 | −1.00 | −0.99 | +0.02 | −0.99 | −0.55 |
| 136 | Karthus | −0.81 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | −0.05 |
| 137 | Cassiopeia | −0.81 | −1.00 | −1.00 | −1.00 | +0.10 | −1.00 | −0.47 |
| 138 | Leona | −0.81 | −1.00 | −1.00 | −1.00 | −0.16 | – | −0.08 |
| 139 | Rell | −0.81 | −1.00 | −1.00 | −1.00 | −0.12 | −1.00 | +0.15 |
| 140 | LeBlanc | −0.81 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | −0.17 |
| 141 | Caitlyn | −0.81 | −0.96 | −1.00 | −1.00 | +0.05 | −1.00 | −0.60 |
| 142 | Yuumi | −0.81 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.34 |
| 143 | Veigar | −0.81 | −1.00 | −1.00 | −1.00 | +0.00 | −1.00 | −0.24 |
| 144 | Ivern | −0.81 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | −0.31 |
| 145 | Rek'Sai | −0.82 | −1.00 | −1.00 | −1.00 | −0.23 | – | +0.02 |
| 146 | Aatrox | −0.82 | −1.00 | −1.00 | −1.00 | +0.02 | – | −0.75 |
| 147 | Garen | −0.82 | −1.00 | −1.00 | −1.00 | −0.30 | – | +0.22 |
| 148 | Zac | −0.82 | −1.00 | −1.00 | −1.00 | −0.19 | – | −0.13 |
| 149 | Vladimir | −0.82 | −1.00 | −1.00 | −1.00 | −0.09 | −1.00 | −0.09 |
| 150 | Naafiri | −0.82 | −1.00 | −1.00 | −1.00 | −0.28 | – | +0.09 |
| 151 | Kayn | −0.82 | −1.00 | −1.00 | −1.00 | −0.20 | – | −0.15 |
| 152 | Nidalee | −0.82 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | −0.43 |
| 153 | Ambessa | −0.82 | −1.00 | −1.00 | −1.00 | −0.38 | – | +0.38 |
| 154 | Yone | −0.82 | −1.00 | −1.00 | −1.00 | −0.21 | – | −0.17 |
| 155 | Kindred | −0.82 | −1.00 | −1.00 | −1.00 | −0.06 | −1.00 | −0.32 |
| 156 | Singed | −0.83 | −1.00 | −1.00 | −1.00 | −0.25 | – | −0.11 |
| 157 | Talon | −0.83 | −1.00 | −1.00 | −1.00 | −0.18 | – | −0.33 |
| 158 | Rammus | −0.83 | −1.00 | −1.00 | −1.00 | −0.38 | – | +0.24 |
| 159 | Locke | −0.83 | −1.00 | −1.00 | −1.00 | −0.25 | – | −0.17 |
| 160 | Skarner | −0.83 | −1.00 | −1.00 | −1.00 | −0.15 | – | −0.48 |
| 161 | Graves | −0.83 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | −0.83 |
| 162 | Swain | −0.84 | −1.00 | −1.00 | −1.00 | −0.06 | −1.00 | −0.55 |
| 163 | Ryze | −0.84 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −1.00 |
| 164 | Xin Zhao | −0.84 | −1.00 | −1.00 | −1.00 | −0.20 | – | −0.60 |
| 165 | Galio | −0.85 | −1.00 | −1.00 | −1.00 | −0.37 | – | −0.26 |
| 166 | Qiyana | −0.85 | −1.00 | −1.00 | −1.00 | −0.49 | – | +0.09 |
| 167 | Wukong | −0.86 | −1.00 | −1.00 | −1.00 | −0.52 | – | +0.01 |
| 168 | Samira | −0.86 | −1.00 | −1.00 | −1.00 | −0.35 | −1.00 | −0.23 |
| 169 | Vi | −0.87 | −1.00 | −1.00 | −1.00 | −0.60 | – | +0.22 |
| 170 | Ekko | −0.87 | −1.00 | −1.00 | −1.00 | −0.48 | – | −0.19 |
| 171 | Briar | −0.89 | −1.00 | −1.00 | −1.00 | −0.58 | – | −0.22 |
| 172 | Thresh | −0.92 | −1.00 | −1.00 | −1.00 | −0.64 | −1.00 | −0.44 |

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
| 64 | Mel | +0.50 | 0.50 | 0.00 | range (attacks) |
| 65 | Soraka | +0.50 | 0.50 | 0.00 | range (attacks) |
| 66 | Ziggs | +0.50 | 0.50 | 0.00 | range (attacks) |
| 67 | Anivia | +0.48 | 0.48 | 0.00 |  |
| 68 | Zyra | +0.48 | 0.48 | 0.00 |  |
| 69 | Azir | +0.47 | 0.47 | 0.00 |  |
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

# Counters to Annie (patch 26.23)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Annie: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Annie wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Annie --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Rengar | +0.87 | +1.00 | +1.00 | +1.00 | +0.44 | +1.00 | +0.12 |
| 2 | Aurelion Sol | +0.85 | +1.00 | +1.00 | +1.00 | +0.47 | – | −0.07 |
| 3 | Sylas | +0.85 | +1.00 | +1.00 | +1.00 | +0.27 | +1.00 | +0.20 |
| 4 | K'Sante | +0.83 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.62 |
| 5 | Galio | +0.81 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | +0.16 |
| 6 | Camille | +0.80 | +1.00 | +1.00 | +1.00 | −0.08 | +1.00 | +0.32 |
| 7 | Yorick | +0.80 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | +0.23 |
| 8 | Trundle | +0.80 | +1.00 | +1.00 | +1.00 | −0.18 | +1.00 | +0.56 |
| 9 | Udyr | +0.80 | +1.00 | +1.00 | +1.00 | −0.12 | +1.00 | +0.37 |
| 10 | Dr. Mundo | +0.80 | +0.99 | +0.99 | +1.00 | −0.09 | +1.00 | +0.29 |
| 11 | Yasuo | +0.79 | +1.00 | +1.00 | +0.99 | −0.03 | +1.00 | −0.01 |
| 12 | Jax | +0.79 | +1.00 | +1.00 | +1.00 | −0.08 | +1.00 | +0.09 |
| 13 | Nasus | +0.79 | +1.00 | +1.00 | +1.00 | −0.08 | +1.00 | +0.01 |
| 14 | Rakan | +0.79 | +1.00 | +1.00 | +1.00 | −0.08 | +1.00 | −0.00 |
| 15 | Nocturne | +0.79 | +1.00 | +1.00 | +1.00 | −0.18 | +1.00 | +0.25 |
| 16 | Kled | +0.78 | +1.00 | +1.00 | +1.00 | −0.18 | +1.00 | +0.21 |
| 17 | Aphelios | +0.78 | +1.00 | +1.00 | +1.00 | +0.12 | – | −0.27 |
| 18 | Kog'Maw | +0.78 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | −0.07 |
| 19 | Lee Sin | +0.77 | +1.00 | +1.00 | +1.00 | −0.13 | +1.00 | −0.13 |
| 20 | Tristana | +0.77 | +1.00 | +1.00 | +1.00 | −0.03 | – | −0.11 |
| 21 | Yunara | +0.75 | +1.00 | +1.00 | +1.00 | −0.07 | – | −0.22 |
| 22 | Lillia | +0.73 | +1.00 | +1.00 | +1.00 | −0.06 | +0.34 | +0.18 |
| 23 | Sejuani | +0.70 | +0.80 | +0.87 | +1.00 | −0.08 | +1.00 | −0.04 |
| 24 | Sett | +0.68 | +1.00 | +1.00 | +1.00 | −0.10 | −0.12 | +0.17 |
| 25 | Gragas | +0.68 | +1.00 | +1.00 | +0.98 | −0.03 | −0.13 | +0.02 |
| 26 | Gwen | +0.67 | +1.00 | +1.00 | +0.97 | −0.22 | +0.00 | +0.20 |
| 27 | Jayce | +0.64 | +1.00 | +0.62 | +0.74 | −0.05 | +0.96 | +0.09 |
| 28 | Gangplank | +0.63 | +1.00 | +1.00 | +0.00 | +0.10 | +1.00 | +0.39 |
| 29 | Master Yi | +0.63 | +1.00 | +1.00 | +1.00 | −0.09 | −1.00 | +0.85 |
| 30 | Rek'Sai | +0.63 | +1.00 | +1.00 | +0.51 | −0.13 | +0.47 | −0.07 |
| 31 | Fiora | +0.63 | +1.00 | +1.00 | +1.00 | +0.15 | −1.00 | +0.09 |
| 32 | Maokai | +0.61 | +1.00 | +1.00 | +0.61 | −0.07 | +0.06 | −0.07 |
| 33 | Zac | +0.60 | +0.69 | +1.00 | +1.00 | −0.18 | +0.21 | −0.27 |
| 34 | Fizz | +0.60 | +1.00 | +1.00 | +0.00 | −0.13 | +1.00 | +0.36 |
| 35 | Tryndamere | +0.59 | +1.00 | +1.00 | +1.00 | −0.13 | −1.00 | +0.19 |
| 36 | Naafiri | +0.59 | +1.00 | +1.00 | +0.00 | −0.03 | +1.00 | −0.14 |
| 37 | Xin Zhao | +0.59 | +1.00 | +1.00 | +1.00 | −0.17 | −0.87 | +0.01 |
| 38 | Akshan | +0.58 | +1.00 | +1.00 | +1.00 | −0.12 | −1.00 | −0.05 |
| 39 | Diana | +0.58 | +1.00 | +0.11 | +1.00 | +0.01 | +1.00 | −0.01 |
| 40 | Singed | +0.56 | +1.00 | +1.00 | +1.00 | −0.22 | −1.00 | −0.06 |
| 41 | Gnar | +0.55 | +0.87 | +0.18 | +0.98 | −0.06 | +1.00 | −0.09 |
| 42 | Azir | +0.54 | +1.00 | +1.00 | +0.00 | −0.02 | – | −0.12 |
| 43 | Vayne | +0.47 | +1.00 | +0.00 | +1.00 | −0.12 | – | −0.10 |
| 44 | Anivia | +0.45 | +0.38 | +1.00 | +0.37 | −0.07 | – | −0.01 |
| 45 | Graves | +0.39 | +1.00 | +1.00 | −1.00 | +0.02 | +1.00 | −0.21 |
| 46 | Jinx | +0.39 | +1.00 | +1.00 | −1.00 | −0.02 | +1.00 | −0.19 |
| 47 | Shyvana | +0.38 | +0.72 | +1.00 | +0.00 | −0.17 | −0.21 | −0.04 |
| 48 | Kayle | +0.38 | +1.00 | +1.00 | −1.00 | +0.35 | – | −0.22 |
| 49 | Pantheon | +0.38 | +1.00 | +1.00 | +0.00 | −0.14 | −1.00 | −0.00 |
| 50 | Renekton | +0.37 | +1.00 | +0.07 | +0.54 | −0.09 | +0.09 | +0.03 |
| 51 | Leona | +0.37 | +0.37 | +0.69 | +0.49 | −0.07 | +0.19 | −0.09 |
| 52 | Samira | +0.35 | +0.97 | +0.15 | +0.97 | −0.07 | −1.00 | −0.16 |
| 53 | Caitlyn | +0.33 | +1.00 | +1.00 | −1.00 | +0.07 | – | −0.28 |
| 54 | Shen | +0.32 | +0.06 | +0.02 | +1.00 | −0.04 | +1.00 | +0.07 |
| 55 | Kalista | +0.32 | +0.77 | +1.00 | +0.00 | −0.09 | −1.00 | −0.21 |
| 56 | Nautilus | +0.32 | +0.55 | +0.39 | +0.31 | −0.01 | +0.23 | −0.01 |
| 57 | Varus | +0.32 | +1.00 | +1.00 | −1.00 | −0.05 | – | −0.17 |
| 58 | Ashe | +0.31 | +1.00 | +1.00 | −1.00 | −0.06 | – | −0.23 |
| 59 | Poppy | +0.31 | +1.00 | −1.00 | +1.00 | −0.04 | +1.00 | +0.26 |
| 60 | Braum | +0.30 | −0.16 | +0.96 | +0.13 | −0.02 | +0.82 | +0.01 |
| 61 | Vi | +0.29 | +1.00 | −1.00 | +1.00 | −0.08 | +1.00 | +0.11 |
| 62 | Kayn | +0.26 | +0.08 | −0.06 | +0.90 | −0.13 | +0.97 | +0.00 |
| 63 | Tahm Kench | +0.24 | +0.20 | +0.19 | +0.58 | +0.12 | +0.22 | −0.21 |
| 64 | Sion | +0.19 | +0.38 | −0.14 | +0.41 | −0.11 | +0.65 | −0.02 |
| 65 | Zaahen | +0.17 | −0.28 | +0.12 | +1.00 | −0.23 | +0.31 | +0.30 |
| 66 | Swain | +0.14 | +0.20 | +0.09 | +0.34 | +0.01 | +0.03 | −0.21 |
| 67 | Rammus | +0.11 | +1.00 | −0.94 | +0.00 | −0.13 | +1.00 | +0.24 |
| 68 | Rumble | +0.10 | −0.96 | +0.99 | +1.00 | −0.12 | −1.00 | +0.27 |
| 69 | Irelia | +0.03 | −0.66 | +0.38 | +1.00 | −0.02 | −1.00 | +0.15 |
| 70 | Nunu & Willump | +0.02 | +0.04 | −0.01 | +0.04 | +0.05 | +0.05 | −0.09 |
| 71 | Taric | +0.00 | +0.01 | −0.01 | +0.06 | −0.02 | −0.03 | −0.03 |
| 72 | Kassadin | −0.05 | +0.00 | −1.00 | +1.00 | −0.07 | +0.00 | +0.24 |
| 73 | Ornn | −0.06 | −0.03 | −0.20 | +0.14 | −0.06 | −0.15 | −0.07 |
| 74 | Urgot | −0.12 | −0.31 | −0.04 | −0.07 | −0.04 | −0.21 | +0.12 |
| 75 | Wukong | −0.13 | +1.00 | −1.00 | +0.00 | −0.22 | −1.00 | +0.11 |
| 76 | Zed | −0.15 | +0.00 | −1.00 | +1.00 | −0.13 | −1.00 | +0.37 |
| 77 | Zyra | −0.17 | +0.13 | +0.09 | −1.00 | +0.02 | – | −0.18 |
| 78 | Riven | −0.17 | +0.00 | −1.00 | +1.00 | −0.27 | −1.00 | +0.33 |
| 79 | Karthus | −0.20 | −0.25 | −0.24 | −0.23 | −0.01 | −0.25 | −0.10 |
| 80 | Vladimir | −0.22 | −1.00 | −0.10 | +0.47 | −0.17 | −0.11 | −0.04 |
| 81 | Senna | −0.25 | −0.03 | −0.01 | −1.00 | −0.05 | – | −0.21 |
| 82 | Darius | −0.29 | −0.26 | −0.41 | −0.28 | −0.12 | −0.36 | −0.17 |
| 83 | Alistar | −0.29 | −1.00 | −0.08 | +0.43 | −0.04 | −1.00 | +0.03 |
| 84 | Mordekaiser | −0.30 | −0.39 | −0.09 | −0.54 | −0.10 | −0.60 | +0.07 |
| 85 | Heimerdinger | −0.32 | −1.00 | −1.00 | +1.00 | +0.11 | – | −0.15 |
| 86 | Briar | −0.33 | −0.86 | −0.87 | +1.00 | −0.05 | −1.00 | +0.13 |
| 87 | Rell | −0.36 | −0.03 | −1.00 | −0.03 | −0.00 | −1.00 | −0.02 |
| 88 | Vel'Koz | −0.37 | −1.00 | −1.00 | +1.00 | +0.17 | −1.00 | +0.02 |
| 89 | Olaf | −0.38 | −1.00 | −1.00 | +1.00 | −0.11 | −1.00 | +0.76 |
| 90 | Illaoi | −0.41 | −0.41 | −0.40 | −0.59 | −0.10 | −0.71 | −0.15 |
| 91 | Elise | −0.42 | −1.00 | −1.00 | +0.73 | −0.10 | – | −0.14 |
| 92 | Lulu | −0.42 | −0.74 | −0.40 | −0.40 | −0.01 | – | −0.20 |
| 93 | Ekko | −0.43 | −1.00 | −1.00 | +1.00 | −0.14 | −1.00 | −0.27 |
| 94 | Fiddlesticks | −0.44 | −0.17 | −1.00 | −0.59 | −0.02 | −0.13 | −0.35 |
| 95 | Skarner | −0.47 | −1.00 | −0.31 | −0.06 | −0.12 | −1.00 | −0.19 |
| 96 | Volibear | −0.48 | −1.00 | −0.29 | −0.60 | −0.13 | −0.13 | −0.16 |
| 97 | Yone | −0.52 | −1.00 | −0.14 | −0.57 | −0.15 | −1.00 | −0.04 |
| 98 | Ambessa | −0.55 | −1.00 | +0.00 | −1.00 | −0.13 | −1.00 | +0.42 |
| 99 | Thresh | −0.55 | −1.00 | −0.41 | −0.40 | −0.09 | −1.00 | −0.14 |
| 100 | Corki | −0.58 | −1.00 | −0.30 | −1.00 | +0.03 | – | −0.11 |
| 101 | Shaco | −0.62 | −1.00 | −1.00 | +0.00 | −0.08 | −1.00 | −0.08 |
| 102 | Bel'Veth | −0.63 | −1.00 | −1.00 | +0.02 | −0.15 | −1.00 | −0.21 |
| 103 | Cassiopeia | −0.65 | −0.61 | −0.87 | −1.00 | −0.03 | – | −0.21 |
| 104 | Jhin | −0.66 | −0.99 | −1.00 | −0.46 | +0.03 | – | −0.16 |
| 105 | Kennen | −0.69 | −1.00 | −0.97 | −0.63 | −0.15 | – | +0.38 |
| 106 | Brand | −0.70 | −0.71 | −0.95 | −1.00 | −0.05 | – | −0.16 |
| 107 | Malphite | −0.71 | −1.00 | −1.00 | −0.56 | −0.07 | −1.00 | +0.18 |
| 108 | Nilah | −0.72 | −1.00 | −1.00 | −1.00 | −0.08 | +0.00 | −0.20 |
| 109 | Ziggs | −0.77 | −1.00 | −1.00 | −1.00 | +0.09 | – | −0.15 |
| 110 | Syndra | −0.78 | −1.00 | −1.00 | −1.00 | +0.03 | – | −0.06 |
| 111 | Zeri | −0.78 | −1.00 | −1.00 | −1.00 | +0.05 | – | −0.20 |
| 112 | Ezreal | −0.78 | −1.00 | −0.99 | −1.00 | −0.02 | – | −0.11 |
| 113 | Vex | −0.78 | −1.00 | −1.00 | −1.00 | −0.02 | – | −0.05 |
| 114 | Ahri | −0.78 | −1.00 | −1.00 | −1.00 | −0.12 | – | +0.24 |
| 115 | Cho'Gath | −0.79 | −0.98 | −0.99 | −0.87 | −0.09 | −0.98 | −0.19 |
| 116 | Zoe | −0.79 | −1.00 | −1.00 | −1.00 | −0.00 | – | −0.16 |
| 117 | Mel | −0.79 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.17 |
| 118 | Hwei | −0.79 | −1.00 | −1.00 | −1.00 | −0.03 | – | −0.12 |
| 119 | Jarvan IV | −0.79 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | +0.37 |
| 120 | Soraka | −0.79 | −1.00 | −1.00 | −1.00 | −0.03 | – | −0.17 |
| 121 | Miss Fortune | −0.79 | −1.00 | −1.00 | −1.00 | −0.02 | – | −0.20 |
| 122 | Aurora | −0.79 | −1.00 | −1.00 | −1.00 | −0.03 | – | −0.18 |
| 123 | Sona | −0.80 | −1.00 | −1.00 | −1.00 | −0.06 | – | −0.17 |
| 124 | Zilean | −0.80 | −1.00 | −1.00 | −1.00 | −0.04 | – | −0.25 |
| 125 | Lux | −0.80 | −1.00 | −1.00 | −1.00 | −0.05 | – | −0.22 |
| 126 | Kha'Zix | −0.80 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | +0.23 |
| 127 | Veigar | −0.80 | −1.00 | −1.00 | −1.00 | −0.07 | – | −0.16 |
| 128 | Evelynn | −0.80 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | −0.13 |
| 129 | Nami | −0.80 | −1.00 | −1.00 | −1.00 | −0.07 | – | −0.19 |
| 130 | Draven | −0.80 | −1.00 | −1.00 | −1.00 | −0.06 | – | −0.24 |
| 131 | Lucian | −0.80 | −1.00 | −1.00 | −1.00 | −0.12 | −1.00 | +0.31 |
| 132 | Neeko | −0.80 | −1.00 | −1.00 | −1.00 | −0.09 | – | −0.15 |
| 133 | Karma | −0.80 | −1.00 | −0.98 | −1.00 | −0.02 | −1.00 | −0.07 |
| 134 | Ryze | −0.80 | −1.00 | −1.00 | −1.00 | −0.08 | – | −0.20 |
| 135 | Milio | −0.80 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.29 |
| 136 | Renata Glasc | −0.80 | −1.00 | −1.00 | −1.00 | −0.08 | – | −0.24 |
| 137 | Blitzcrank | −0.81 | −1.00 | −1.00 | −1.00 | −0.05 | −1.00 | +0.04 |
| 138 | Lissandra | −0.81 | −1.00 | −1.00 | −1.00 | −0.08 | – | −0.24 |
| 139 | Taliyah | −0.81 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −0.14 |
| 140 | Janna | −0.81 | −1.00 | −1.00 | −1.00 | −0.11 | – | −0.18 |
| 141 | Malzahar | −0.81 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | −0.02 |
| 142 | Amumu | −0.81 | −1.00 | −1.00 | −1.00 | −0.02 | −1.00 | −0.08 |
| 143 | Twitch | −0.81 | −1.00 | −1.00 | −1.00 | −0.12 | – | −0.21 |
| 144 | Nidalee | −0.81 | −1.00 | −1.00 | −0.95 | −0.08 | −1.00 | −0.20 |
| 145 | Akali | −0.81 | −1.00 | −1.00 | −0.98 | −0.07 | −1.00 | −0.16 |
| 146 | Morgana | −0.81 | −1.00 | −1.00 | −1.00 | −0.05 | −1.00 | −0.15 |
| 147 | Garen | −0.82 | −1.00 | −1.00 | −1.00 | −0.06 | −1.00 | −0.14 |
| 148 | Xerath | −0.82 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | −0.19 |
| 149 | Smolder | −0.82 | −1.00 | −1.00 | −1.00 | −0.17 | – | −0.20 |
| 150 | Orianna | −0.82 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | −0.27 |
| 151 | LeBlanc | −0.82 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | −0.17 |
| 152 | Xayah | −0.82 | −1.00 | −1.00 | −1.00 | −0.14 | −1.00 | +0.05 |
| 153 | Viktor | −0.82 | −1.00 | −1.00 | −1.00 | −0.06 | −1.00 | −0.20 |
| 154 | Teemo | −0.82 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | −0.18 |
| 155 | Locke | −0.82 | −1.00 | −1.00 | −1.00 | −0.15 | −1.00 | +0.05 |
| 156 | Twisted Fate | −0.82 | −1.00 | −1.00 | −1.00 | −0.08 | −1.00 | −0.18 |
| 157 | Viego | −0.82 | −1.00 | −1.00 | −1.00 | −0.10 | −1.00 | −0.14 |
| 158 | Warwick | −0.82 | −1.00 | −1.00 | −1.00 | −0.20 | −1.00 | +0.14 |
| 159 | Kindred | −0.82 | −1.00 | −1.00 | −1.00 | −0.09 | −1.00 | −0.20 |
| 160 | Talon | −0.82 | −1.00 | −1.00 | −1.00 | −0.15 | −1.00 | −0.03 |
| 161 | Ivern | −0.83 | −1.00 | −1.00 | −1.00 | −0.13 | −1.00 | −0.13 |
| 162 | Quinn | −0.83 | −1.00 | −1.00 | −1.00 | −0.10 | −1.00 | −0.24 |
| 163 | Katarina | −0.83 | −1.00 | −1.00 | −1.00 | −0.15 | −1.00 | −0.15 |
| 164 | Seraphine | −0.83 | −1.00 | −1.00 | −1.00 | −0.16 | −1.00 | −0.13 |
| 165 | Sivir | −0.83 | −1.00 | −1.00 | −1.00 | −0.12 | −1.00 | −0.28 |
| 166 | Qiyana | −0.83 | −1.00 | −1.00 | −1.00 | −0.19 | −1.00 | −0.06 |
| 167 | Yuumi | −0.84 | −1.00 | −1.00 | −1.00 | −0.13 | −1.00 | −0.32 |
| 168 | Hecarim | −0.84 | −1.00 | −1.00 | −1.00 | −0.21 | −1.00 | −0.09 |
| 169 | Kai'Sa | −0.84 | −1.00 | −1.00 | −1.00 | −0.15 | −1.00 | −0.30 |
| 170 | Bard | −0.84 | −1.00 | −1.00 | −1.00 | −0.18 | −1.00 | −0.22 |
| 171 | Pyke | −0.84 | −1.00 | −1.00 | −1.00 | −0.18 | −1.00 | −0.23 |
| 172 | Aatrox | −0.84 | −1.00 | −1.00 | −1.00 | −0.18 | −1.00 | −0.24 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Annie's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Annie's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Annie` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Fizz (net +0.85)

- **0.55** untargetable: Playful makes Fizz untargetable, dodging Annie's Pyromania. Untargetable for 0.75 s, timed to Pyromania. (Fizz E Playful → Annie I Pyromania)
- **0.55** untargetable: Playful makes Fizz untargetable, dodging Annie's Summon: Tibbers. Untargetable for 0.75 s; Summon: Tibbers takes 0.25 s to land, enough to react. (Fizz E Playful → Annie R Summon: Tibbers)
- **0.39** untargetable: Playful makes Fizz untargetable, dodging Annie's Disintegrate. Untargetable for 0.75 s; Disintegrate takes 0.7 s to land, enough to react. (Fizz E Playful → Annie Q Disintegrate)
- Watch out: Annie's basic attacks reach 450 units farther than Fizz's (625 vs 175 attack range).

#### 2. Maokai (net +0.73)

- **0.55** untargetable: Twisted Advance makes Maokai untargetable, dodging Annie's Pyromania. Untargetable for 1.4 s, timed to Pyromania. (Maokai W Twisted Advance → Annie I Pyromania)
- **0.55** untargetable: Twisted Advance makes Maokai untargetable, dodging Annie's Summon: Tibbers. Untargetable for 1.4 s; Summon: Tibbers takes 0.25 s to land, enough to react. (Maokai W Twisted Advance → Annie R Summon: Tibbers)
- **0.35** untargetable: Twisted Advance makes Maokai untargetable, dodging Annie's Disintegrate. Untargetable for 1.4 s; Disintegrate takes 0.7 s to land, enough to react. (Maokai W Twisted Advance → Annie Q Disintegrate)
- Watch out: Annie's basic attacks reach 500 units farther than Maokai's (625 vs 125 attack range).

#### 3. Lissandra (net +0.73)

- **0.55** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Annie's Summon: Tibbers. Untargetable for 2.5 s, long enough to use ahead of Summon: Tibbers. (Lissandra R Frozen Tomb → Annie R Summon: Tibbers)
- **0.26** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Annie's Pyromania. Untargetable for 2.5 s, long enough to use ahead of Pyromania. (Lissandra R Frozen Tomb → Annie I Pyromania)
- **0.24** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Annie's Disintegrate. Untargetable for 2.5 s, long enough to use ahead of Disintegrate. (Lissandra R Frozen Tomb → Annie Q Disintegrate)
- Watch out: Annie's basic attacks reach 75 units farther than Lissandra's (625 vs 550 attack range).

#### 4. Aurora (net +0.73)

- **0.55** untargetable: Between Worlds makes Aurora untargetable, dodging Annie's Summon: Tibbers. Untargetable for 0.4 s; Summon: Tibbers takes 0.25 s to land, enough to react. Does not destroy inbound projectiles. (Aurora R Between Worlds → Annie R Summon: Tibbers)
- **0.25** untargetable: Between Worlds makes Aurora untargetable, dodging Annie's Pyromania. Untargetable for 0.4 s, timed to Pyromania. Does not destroy inbound projectiles. (Aurora R Between Worlds → Annie I Pyromania)
- **0.23** untargetable: Between Worlds makes Aurora untargetable, dodging Annie's Disintegrate. Untargetable for 0.4 s; Disintegrate takes 0.7 s to land, enough to react. Does not destroy inbound projectiles. (Aurora R Between Worlds → Annie Q Disintegrate)
- Watch out: Annie's basic attacks reach 75 units farther than Aurora's (625 vs 550 attack range).

#### 5. Kayle (net +0.72)

- **0.55** invulnerable: Divine Judgment makes Kayle invulnerable to Annie's Summon: Tibbers. Invulnerable for 2.5 s, long enough to use ahead of Summon: Tibbers. (Kayle R Divine Judgment → Annie R Summon: Tibbers)
- **0.24** invulnerable: Divine Judgment makes Kayle invulnerable to Annie's Disintegrate. Invulnerable for 2.5 s, long enough to use ahead of Disintegrate. (Kayle R Divine Judgment → Annie Q Disintegrate)
- **0.21** invulnerable: Divine Judgment makes Kayle invulnerable to Annie's Molten Shield. Invulnerable for 2.5 s, long enough to use ahead of Molten Shield. (Kayle R Divine Judgment → Annie E Molten Shield)

#### 6. Fiora (net +0.70)

- **0.55** parry: Riposte parries Annie's Summon: Tibbers. Parry for 0.75 s; Summon: Tibbers takes 0.25 s to land, enough to react. (Fiora W Riposte → Annie R Summon: Tibbers)
- **0.53** parry: Riposte parries Annie's Pyromania and stuns back. Parry for 0.75 s, timed to Pyromania. Negating Pyromania's immobilizing effect turns Riposte's slow into a stun (2 s). (Fiora W Riposte → Annie I Pyromania)
- **0.30** parry: Riposte parries Annie's Disintegrate. Parry for 0.75 s; Disintegrate takes 0.7 s to land, enough to react. (Fiora W Riposte → Annie Q Disintegrate)
- Watch out: Annie's basic attacks reach 475 units farther than Fiora's (625 vs 150 attack range).

#### 7. Bard (net +0.70)

- **0.55** untargetable: Tempered Fate makes Bard untargetable, dodging Annie's Summon: Tibbers. Untargetable for 2.5 s, long enough to use ahead of Summon: Tibbers. (Bard R Tempered Fate → Annie R Summon: Tibbers)
- **0.26** untargetable: Tempered Fate makes Bard untargetable, dodging Annie's Pyromania. Untargetable for 2.5 s, long enough to use ahead of Pyromania. (Bard R Tempered Fate → Annie I Pyromania)
- **0.24** untargetable: Tempered Fate makes Bard untargetable, dodging Annie's Disintegrate. Untargetable for 2.5 s, long enough to use ahead of Disintegrate. (Bard R Tempered Fate → Annie Q Disintegrate)
- Watch out: Annie's basic attacks reach 125 units farther than Bard's (625 vs 500 attack range).

#### 8. Sivir (net +0.68)

- **0.55** spell shield: Spell Shield's spell shield blocks Annie's Summon: Tibbers. Spell shield for 1.5 s, long enough to use ahead of Summon: Tibbers. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Annie R Summon: Tibbers)
- **0.40** spell shield: Spell Shield's spell shield blocks Annie's Pyromania. Spell shield for 1.5 s, long enough to use ahead of Pyromania. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Annie I Pyromania)
- **0.29** spell shield: Spell Shield's spell shield blocks Annie's Disintegrate. Spell shield for 1.5 s, long enough to use ahead of Disintegrate. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Annie Q Disintegrate)
- Watch out: Annie's basic attacks reach 125 units farther than Sivir's (625 vs 500 attack range).

#### 9. Nocturne (net +0.66)

- **0.55** spell shield: Shroud of Darkness's spell shield blocks Annie's Summon: Tibbers. Spell shield for 1.5 s, long enough to use ahead of Summon: Tibbers. A spell shield blocks only the first enemy ability that reaches it. (Nocturne W Shroud of Darkness → Annie R Summon: Tibbers)
- **0.50** spell shield: Shroud of Darkness's spell shield blocks Annie's Pyromania. Spell shield for 1.5 s, long enough to use ahead of Pyromania. A spell shield blocks only the first enemy ability that reaches it. (Nocturne W Shroud of Darkness → Annie I Pyromania)
- **0.33** spell shield: Shroud of Darkness's spell shield blocks Annie's Disintegrate. Spell shield for 1.5 s, long enough to use ahead of Disintegrate. A spell shield blocks only the first enemy ability that reaches it. (Nocturne W Shroud of Darkness → Annie Q Disintegrate)
- Watch out: Annie's basic attacks reach 500 units farther than Nocturne's (625 vs 125 attack range).

#### 10. Xayah (net +0.65)

- **0.55** untargetable: Featherstorm makes Xayah untargetable, dodging Annie's Summon: Tibbers. Untargetable for 1.5 s, long enough to use ahead of Summon: Tibbers. (Xayah R Featherstorm → Annie R Summon: Tibbers)
- **0.25** untargetable: Featherstorm makes Xayah untargetable, dodging Annie's Pyromania. Untargetable for 1.5 s, long enough to use ahead of Pyromania. (Xayah R Featherstorm → Annie I Pyromania)
- **0.23** untargetable: Featherstorm makes Xayah untargetable, dodging Annie's Disintegrate. Untargetable for 1.5 s, long enough to use ahead of Disintegrate. (Xayah R Featherstorm → Annie Q Disintegrate)
- Watch out: Annie's basic attacks reach 100 units farther than Xayah's (625 vs 525 attack range).

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Fizz | +0.85 | 0.96 | 0.11 |  |
| 2 | Maokai | +0.73 | 0.95 | 0.22 |  |
| 3 | Lissandra | +0.73 | 0.77 | 0.04 |  |
| 4 | Aurora | +0.73 | 0.75 | 0.02 |  |
| 5 | Kayle | +0.72 | 0.72 | 0.00 |  |
| 6 | Fiora | +0.70 | 0.92 | 0.22 |  |
| 7 | Bard | +0.70 | 0.77 | 0.07 |  |
| 8 | Sivir | +0.68 | 0.82 | 0.14 |  |
| 9 | Nocturne | +0.66 | 0.88 | 0.22 |  |
| 10 | Xayah | +0.65 | 0.76 | 0.11 |  |
| 11 | Camille | +0.64 | 0.75 | 0.11 |  |
| 12 | Gwen | +0.63 | 0.85 | 0.22 |  |
| 13 | Vladimir | +0.62 | 0.89 | 0.27 |  |
| 14 | Rek'Sai | +0.62 | 0.77 | 0.15 |  |
| 15 | Evelynn | +0.61 | 0.76 | 0.15 |  |
| 16 | Shaco | +0.61 | 0.76 | 0.15 |  |
| 17 | Zed | +0.60 | 0.75 | 0.15 |  |
| 18 | Xin Zhao | +0.50 | 0.72 | 0.22 |  |
| 19 | Yuumi | +0.48 | 1.00 | 0.52 |  |
| 20 | Master Yi | +0.40 | 0.85 | 0.45 |  |
| 21 | Braum | +0.33 | 0.55 | 0.22 |  |
| 22 | Udyr | +0.33 | 0.55 | 0.22 |  |
| 23 | Samira | +0.33 | 0.38 | 0.05 |  |
| 24 | Mel | +0.29 | 0.37 | 0.08 |  |
| 25 | Yasuo | +0.27 | 0.42 | 0.15 |  |
| 26 | Morgana | +0.24 | 0.43 | 0.19 |  |
| 27 | Milio | +0.17 | 0.28 | 0.11 |  |
| 28 | Kayn | +0.16 | 0.76 | 0.60 |  |
| 29 | Kalista | +0.16 | 0.20 | 0.04 |  |
| 30 | Teemo | +0.15 | 0.29 | 0.14 |  |
| 31 | Kled | +0.15 | 0.25 | 0.10 |  |
| 32 | Pantheon | +0.14 | 0.79 | 0.65 |  |
| 33 | Tristana | +0.14 | 0.14 | 0.00 |  |
| 34 | Lulu | +0.13 | 0.21 | 0.08 |  |
| 35 | Zaahen | +0.11 | 0.26 | 0.15 |  |
| 36 | Jax | +0.01 | 0.23 | 0.22 |  |
| 37 | Rengar | 0.00 | 0.44 | 0.44 |  |
| 38 | Anivia | 0.00 | 0.00 | 0.00 |  |
| 39 | Ashe | 0.00 | 0.00 | 0.00 |  |
| 40 | Senna | 0.00 | 0.00 | 0.00 |  |
| 41 | Yunara | 0.00 | 0.00 | 0.00 |  |
| 42 | Zyra | 0.00 | 0.00 | 0.00 |  |
| 43 | Alistar | -0.01 | 0.21 | 0.22 |  |
| 44 | Nilah | -0.02 | 0.20 | 0.22 |  |
| 45 | Azir | -0.03 | 0.00 | 0.03 |  |
| 46 | Elise | -0.03 | 0.00 | 0.03 |  |
| 47 | Ahri | -0.04 | 0.00 | 0.04 |  |
| 48 | Corki | -0.04 | 0.00 | 0.04 |  |
| 49 | Ezreal | -0.04 | 0.00 | 0.04 |  |
| 50 | Gnar | -0.04 | 0.00 | 0.04 |  |
| 51 | Neeko | -0.04 | 0.00 | 0.04 |  |
| 52 | Vayne | -0.04 | 0.00 | 0.04 |  |
| 53 | Vex | -0.04 | 0.00 | 0.04 |  |
| 54 | Zeri | -0.04 | 0.00 | 0.04 |  |
| 55 | Ziggs | -0.04 | 0.00 | 0.04 |  |
| 56 | Zoe | -0.04 | 0.00 | 0.04 |  |
| 57 | Kai'Sa | -0.05 | 0.00 | 0.05 |  |
| 58 | LeBlanc | -0.05 | 0.00 | 0.05 |  |
| 59 | Nidalee | -0.05 | 0.00 | 0.05 |  |
| 60 | Thresh | -0.06 | 0.00 | 0.06 |  |
| 61 | Graves | -0.07 | 0.00 | 0.07 |  |
| 62 | Jayce | -0.07 | 0.00 | 0.07 |  |
| 63 | Kindred | -0.07 | 0.00 | 0.07 |  |
| 64 | Gangplank | -0.08 | 0.36 | 0.44 |  |
| 65 | Malphite | -0.08 | 0.14 | 0.22 |  |
| 66 | Aphelios | -0.08 | 0.00 | 0.08 |  |
| 67 | Brand | -0.08 | 0.00 | 0.08 |  |
| 68 | Cassiopeia | -0.08 | 0.00 | 0.08 |  |
| 69 | Draven | -0.08 | 0.00 | 0.08 |  |
| 70 | Heimerdinger | -0.08 | 0.00 | 0.08 |  |
| 71 | Hwei | -0.08 | 0.00 | 0.08 |  |
| 72 | Kennen | -0.08 | 0.00 | 0.08 |  |
| 73 | Lux | -0.08 | 0.00 | 0.08 |  |
| 74 | Nami | -0.08 | 0.00 | 0.08 |  |
| 75 | Renata Glasc | -0.08 | 0.00 | 0.08 |  |
| 76 | Smolder | -0.08 | 0.00 | 0.08 |  |
| 77 | Sona | -0.08 | 0.00 | 0.08 |  |
| 78 | Soraka | -0.08 | 0.00 | 0.08 |  |
| 79 | Syndra | -0.08 | 0.00 | 0.08 |  |
| 80 | Twitch | -0.08 | 0.00 | 0.08 |  |
| 81 | Veigar | -0.08 | 0.00 | 0.08 |  |
| 82 | Zilean | -0.08 | 0.00 | 0.08 |  |
| 83 | Briar | -0.11 | 0.00 | 0.11 |  |
| 84 | Jarvan IV | -0.11 | 0.00 | 0.11 |  |
| 85 | Jinx | -0.11 | 0.00 | 0.11 |  |
| 86 | Karma | -0.11 | 0.00 | 0.11 |  |
| 87 | K'Sante | -0.11 | 0.00 | 0.11 |  |
| 88 | Orianna | -0.11 | 0.00 | 0.11 |  |
| 89 | Seraphine | -0.11 | 0.00 | 0.11 |  |
| 90 | Swain | -0.11 | 0.00 | 0.11 |  |
| 91 | Sylas | -0.11 | 0.00 | 0.11 |  |
| 92 | Varus | -0.11 | 0.00 | 0.11 |  |
| 93 | Viktor | -0.11 | 0.00 | 0.11 |  |
| 94 | Yone | -0.11 | 0.00 | 0.11 |  |
| 95 | Aurelion Sol | -0.12 | 0.00 | 0.12 |  |
| 96 | Rakan | -0.12 | 0.00 | 0.12 |  |
| 97 | Kog'Maw | -0.14 | 0.00 | 0.14 |  |
| 98 | Akali | -0.15 | 0.00 | 0.15 |  |
| 99 | Ambessa | -0.15 | 0.00 | 0.15 |  |
| 100 | Bel'Veth | -0.15 | 0.00 | 0.15 |  |
| 101 | Ekko | -0.15 | 0.00 | 0.15 |  |
| 102 | Hecarim | -0.15 | 0.00 | 0.15 |  |
| 103 | Lee Sin | -0.15 | 0.00 | 0.15 |  |
| 104 | Wukong | -0.15 | 0.00 | 0.15 |  |
| 105 | Ornn | -0.15 | 0.00 | 0.15 |  |
| 106 | Qiyana | -0.15 | 0.00 | 0.15 |  |
| 107 | Rell | -0.15 | 0.00 | 0.15 |  |
| 108 | Riven | -0.15 | 0.00 | 0.15 |  |
| 109 | Talon | -0.15 | 0.00 | 0.15 |  |
| 110 | Urgot | -0.15 | 0.00 | 0.15 |  |
| 111 | Volibear | -0.15 | 0.00 | 0.15 |  |
| 112 | Lillia | -0.16 | 0.00 | 0.16 |  |
| 113 | Olaf | -0.18 | 0.26 | 0.44 |  |
| 114 | Nasus | -0.22 | 0.22 | 0.44 |  |
| 115 | Aatrox | -0.22 | 0.00 | 0.22 |  |
| 116 | Amumu | -0.22 | 0.00 | 0.22 |  |
| 117 | Diana | -0.22 | 0.00 | 0.22 |  |
| 118 | Illaoi | -0.22 | 0.00 | 0.22 |  |
| 119 | Irelia | -0.22 | 0.00 | 0.22 |  |
| 120 | Kassadin | -0.22 | 0.00 | 0.22 |  |
| 121 | Kha'Zix | -0.22 | 0.00 | 0.22 |  |
| 122 | Leona | -0.22 | 0.00 | 0.22 |  |
| 123 | Locke | -0.22 | 0.00 | 0.22 |  |
| 124 | Nautilus | -0.22 | 0.00 | 0.22 |  |
| 125 | Renekton | -0.22 | 0.00 | 0.22 |  |
| 126 | Sejuani | -0.22 | 0.00 | 0.22 |  |
| 127 | Sett | -0.22 | 0.00 | 0.22 |  |
| 128 | Shyvana | -0.22 | 0.00 | 0.22 |  |
| 129 | Tryndamere | -0.22 | 0.00 | 0.22 |  |
| 130 | Ivern | -0.23 | 0.00 | 0.23 |  |
| 131 | Quinn | -0.24 | 0.00 | 0.24 |  |
| 132 | Malzahar | -0.26 | 0.28 | 0.54 |  |
| 133 | Rammus | -0.27 | 0.22 | 0.49 |  |
| 134 | Caitlyn | -0.28 | 0.00 | 0.28 |  |
| 135 | Sion | -0.29 | 0.28 | 0.57 |  |
| 136 | Garen | -0.30 | 0.14 | 0.44 |  |
| 137 | Pyke | -0.30 | 0.00 | 0.30 |  |
| 138 | Viego | -0.33 | 0.00 | 0.33 |  |
| 139 | Akshan | -0.35 | 0.00 | 0.35 |  |
| 140 | Lucian | -0.35 | 0.00 | 0.35 |  |
| 141 | Jhin | -0.36 | 0.00 | 0.36 |  |
| 142 | Miss Fortune | -0.36 | 0.00 | 0.36 |  |
| 143 | Shen | -0.38 | 0.22 | 0.60 |  |
| 144 | Gragas | -0.38 | 0.00 | 0.38 |  |
| 145 | Mordekaiser | -0.39 | 0.05 | 0.44 |  |
| 146 | Ryze | -0.39 | 0.00 | 0.39 |  |
| 147 | Vel'Koz | -0.39 | 0.00 | 0.39 |  |
| 148 | Twisted Fate | -0.40 | 0.00 | 0.40 |  |
| 149 | Poppy | -0.42 | 0.00 | 0.42 |  |
| 150 | Xerath | -0.43 | 0.00 | 0.43 |  |
| 151 | Blitzcrank | -0.44 | 0.00 | 0.44 |  |
| 152 | Cho'Gath | -0.44 | 0.00 | 0.44 |  |
| 153 | Darius | -0.44 | 0.00 | 0.44 |  |
| 154 | Dr. Mundo | -0.44 | 0.00 | 0.44 |  |
| 155 | Rumble | -0.44 | 0.00 | 0.44 |  |
| 156 | Singed | -0.44 | 0.00 | 0.44 |  |
| 157 | Skarner | -0.44 | 0.00 | 0.44 |  |
| 158 | Taric | -0.44 | 0.00 | 0.44 |  |
| 159 | Trundle | -0.44 | 0.00 | 0.44 |  |
| 160 | Yorick | -0.44 | 0.00 | 0.44 |  |
| 161 | Karthus | -0.47 | 0.00 | 0.47 |  |
| 162 | Janna | -0.48 | 0.00 | 0.48 |  |
| 163 | Fiddlesticks | -0.50 | 0.00 | 0.50 |  |
| 164 | Katarina | -0.50 | 0.00 | 0.50 |  |
| 165 | Warwick | -0.53 | 0.27 | 0.80 |  |
| 166 | Taliyah | -0.53 | 0.00 | 0.53 |  |
| 167 | Vi | -0.53 | 0.00 | 0.53 |  |
| 168 | Naafiri | -0.56 | 0.00 | 0.56 |  |
| 169 | Zac | -0.69 | 0.00 | 0.69 |  |
| 170 | Tahm Kench | -0.72 | 0.00 | 0.72 |  |
| 171 | Galio | -0.74 | 0.00 | 0.74 |  |
| 172 | Nunu & Willump | -0.93 | 0.00 | 0.93 |  |

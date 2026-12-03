# Counters to Malzahar (patch 26.23)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Malzahar: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Malzahar wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Malzahar --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Fiora | +0.85 | +1.00 | +1.00 | +1.00 | +0.02 | +1.00 | +0.95 |
| 2 | Gangplank | +0.85 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | +0.93 |
| 3 | Olaf | +0.84 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.94 |
| 4 | Nasus | +0.84 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | +0.84 |
| 5 | Garen | +0.84 | +1.00 | +1.00 | +1.00 | +0.08 | +1.00 | +0.45 |
| 6 | Yorick | +0.83 | +1.00 | +1.00 | +1.00 | −0.00 | +1.00 | +0.69 |
| 7 | Nocturne | +0.83 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | +0.57 |
| 8 | K'Sante | +0.83 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | +0.78 |
| 9 | Trundle | +0.82 | +1.00 | +1.00 | +1.00 | −0.10 | +1.00 | +0.79 |
| 10 | Shyvana | +0.82 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.58 |
| 11 | Volibear | +0.82 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | +0.62 |
| 12 | Jax | +0.82 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | +0.42 |
| 13 | Jayce | +0.82 | +1.00 | +1.00 | +1.00 | +0.03 | +1.00 | +0.36 |
| 14 | Zaahen | +0.82 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | +0.58 |
| 15 | Aatrox | +0.82 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | +0.46 |
| 16 | Rammus | +0.82 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | +0.45 |
| 17 | Udyr | +0.82 | +1.00 | +1.00 | +1.00 | −0.10 | +1.00 | +0.71 |
| 18 | Lee Sin | +0.82 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | +0.45 |
| 19 | Poppy | +0.82 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | +0.26 |
| 20 | Rumble | +0.82 | +1.00 | +1.00 | +1.00 | −0.08 | +1.00 | +0.61 |
| 21 | Dr. Mundo | +0.82 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | +0.39 |
| 22 | Diana | +0.82 | +1.00 | +1.00 | +1.00 | +0.07 | +1.00 | +0.11 |
| 23 | Kayle | +0.81 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | +0.16 |
| 24 | Gnar | +0.81 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | +0.32 |
| 25 | Lillia | +0.81 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | +0.25 |
| 26 | Ziggs | +0.81 | +1.00 | +1.00 | +1.00 | +0.18 | – | +0.10 |
| 27 | Senna | +0.81 | +1.00 | +1.00 | +1.00 | +0.14 | +1.00 | −0.16 |
| 28 | Malphite | +0.81 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | +0.32 |
| 29 | Ambessa | +0.81 | +1.00 | +1.00 | +1.00 | −0.19 | +1.00 | +0.83 |
| 30 | Xin Zhao | +0.81 | +1.00 | +1.00 | +1.00 | +0.10 | +1.00 | −0.04 |
| 31 | Galio | +0.81 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | +0.27 |
| 32 | Bel'Veth | +0.81 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | +0.26 |
| 33 | Sett | +0.81 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.26 |
| 34 | Vayne | +0.81 | +1.00 | +1.00 | +1.00 | −0.06 | – | +0.70 |
| 35 | Nautilus | +0.81 | +1.00 | +1.00 | +1.00 | +0.06 | +1.00 | −0.07 |
| 36 | Xayah | +0.81 | +1.00 | +1.00 | +1.00 | +0.07 | – | +0.28 |
| 37 | Warwick | +0.81 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.23 |
| 38 | Orianna | +0.81 | +1.00 | +1.00 | +1.00 | +0.05 | – | +0.35 |
| 39 | Ashe | +0.80 | +1.00 | +1.00 | +1.00 | +0.10 | +1.00 | −0.19 |
| 40 | Ekko | +0.80 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.20 |
| 41 | Alistar | +0.80 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | +0.26 |
| 42 | Annie | +0.80 | +1.00 | +1.00 | +1.00 | +0.03 | +1.00 | −0.00 |
| 43 | Taliyah | +0.80 | +1.00 | +1.00 | +1.00 | +0.11 | – | +0.14 |
| 44 | Tristana | +0.80 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | −0.05 |
| 45 | Gwen | +0.80 | +1.00 | +1.00 | +1.00 | −0.14 | +1.00 | +0.49 |
| 46 | Katarina | +0.80 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.13 |
| 47 | Sion | +0.80 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.13 |
| 48 | Hecarim | +0.80 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | +0.06 |
| 49 | Tryndamere | +0.80 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | +0.21 |
| 50 | Riven | +0.80 | +1.00 | +1.00 | +1.00 | −0.14 | +1.00 | +0.43 |
| 51 | Kog'Maw | +0.80 | +1.00 | +1.00 | +1.00 | +0.06 | – | +0.19 |
| 52 | Mordekaiser | +0.80 | +0.98 | +0.99 | +1.00 | +0.05 | +0.94 | +0.07 |
| 53 | Wukong | +0.80 | +1.00 | +1.00 | +1.00 | −0.17 | +1.00 | +0.47 |
| 54 | Maokai | +0.80 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.06 |
| 55 | Jhin | +0.80 | +1.00 | +1.00 | +1.00 | +0.08 | – | +0.09 |
| 56 | Leona | +0.80 | +0.96 | +1.00 | +1.00 | −0.01 | +0.99 | +0.20 |
| 57 | Zeri | +0.79 | +1.00 | +1.00 | +1.00 | −0.05 | – | +0.46 |
| 58 | Smolder | +0.79 | +1.00 | +1.00 | +1.00 | +0.07 | – | +0.04 |
| 59 | Singed | +0.79 | +1.00 | +1.00 | +1.00 | −0.15 | +1.00 | +0.29 |
| 60 | Graves | +0.79 | +1.00 | +1.00 | +1.00 | +0.10 | – | −0.07 |
| 61 | Corki | +0.79 | +1.00 | +1.00 | +1.00 | +0.03 | – | +0.14 |
| 62 | Caitlyn | +0.79 | +1.00 | +1.00 | +1.00 | +0.02 | +1.00 | −0.27 |
| 63 | Skarner | +0.79 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | −0.10 |
| 64 | Renekton | +0.79 | +1.00 | +1.00 | +1.00 | −0.08 | +1.00 | +0.01 |
| 65 | Karma | +0.79 | +1.00 | +1.00 | +1.00 | +0.02 | – | +0.11 |
| 66 | Sivir | +0.79 | +1.00 | +1.00 | +1.00 | −0.01 | – | +0.20 |
| 67 | Heimerdinger | +0.79 | +1.00 | +1.00 | +1.00 | +0.00 | – | +0.13 |
| 68 | Varus | +0.78 | +1.00 | +1.00 | +1.00 | +0.06 | – | −0.10 |
| 69 | Lulu | +0.78 | +1.00 | +1.00 | +1.00 | +0.02 | – | +0.02 |
| 70 | Cho'Gath | +0.78 | +0.99 | +0.99 | +1.00 | −0.05 | +1.00 | −0.11 |
| 71 | Karthus | +0.78 | +1.00 | +1.00 | +1.00 | −0.01 | – | +0.07 |
| 72 | Jinx | +0.78 | +1.00 | +1.00 | +1.00 | +0.01 | – | +0.01 |
| 73 | Ezreal | +0.78 | +1.00 | +1.00 | +1.00 | +0.00 | – | +0.04 |
| 74 | Braum | +0.78 | +1.00 | +1.00 | +0.91 | −0.05 | +1.00 | +0.10 |
| 75 | Swain | +0.78 | +1.00 | +1.00 | +1.00 | −0.01 | – | +0.07 |
| 76 | Draven | +0.78 | +1.00 | +1.00 | +1.00 | +0.01 | – | +0.02 |
| 77 | Amumu | +0.78 | +1.00 | +1.00 | +1.00 | −0.09 | +0.84 | +0.12 |
| 78 | Samira | +0.78 | +1.00 | +1.00 | +1.00 | −0.03 | – | +0.07 |
| 79 | Illaoi | +0.77 | +1.00 | +0.90 | +1.00 | −0.03 | +1.00 | +0.10 |
| 80 | Lissandra | +0.77 | +1.00 | +1.00 | +1.00 | −0.01 | – | −0.04 |
| 81 | Thresh | +0.77 | +1.00 | +1.00 | +1.00 | −0.06 | – | −0.02 |
| 82 | Akshan | +0.76 | +0.92 | +1.00 | +1.00 | +0.01 | – | +0.12 |
| 83 | Camille | +0.76 | +0.84 | +1.00 | +1.00 | −0.00 | +1.00 | −0.04 |
| 84 | Xerath | +0.76 | +1.00 | +0.95 | +1.00 | −0.00 | – | −0.15 |
| 85 | Yunara | +0.75 | +1.00 | +0.87 | +1.00 | +0.11 | – | −0.13 |
| 86 | Darius | +0.75 | +1.00 | +0.85 | +1.00 | −0.07 | +1.00 | −0.01 |
| 87 | Twisted Fate | +0.75 | +1.00 | +1.00 | +1.00 | −0.01 | – | −0.48 |
| 88 | Fiddlesticks | +0.74 | +1.00 | +0.93 | +1.00 | −0.04 | – | −0.20 |
| 89 | Locke | +0.73 | +0.79 | +1.00 | +0.90 | −0.03 | +1.00 | +0.20 |
| 90 | Viego | +0.72 | +1.00 | +0.54 | +1.00 | −0.04 | +1.00 | +0.73 |
| 91 | Aphelios | +0.67 | +0.63 | +1.00 | +1.00 | +0.00 | – | −0.07 |
| 92 | Zed | +0.61 | +1.00 | +1.00 | +1.00 | −0.08 | −1.00 | +0.45 |
| 93 | Vex | +0.61 | +0.69 | +0.70 | +1.00 | −0.01 | – | −0.01 |
| 94 | Gragas | +0.60 | +0.25 | +0.95 | +1.00 | −0.09 | +1.00 | +0.21 |
| 95 | Ornn | +0.58 | +0.94 | +0.13 | +0.99 | −0.03 | +0.99 | +0.45 |
| 96 | Akali | +0.57 | +0.99 | +0.18 | +0.99 | −0.05 | +0.68 | +0.35 |
| 97 | Twitch | +0.56 | +1.00 | +1.00 | +0.00 | +0.00 | – | +0.04 |
| 98 | Yone | +0.53 | +0.97 | −0.11 | +1.00 | −0.04 | +1.00 | +0.46 |
| 99 | Shen | +0.44 | +0.52 | +0.20 | +1.00 | −0.01 | +0.54 | +0.17 |
| 100 | Rakan | +0.37 | −0.78 | +1.00 | +1.00 | +0.00 | +1.00 | +0.30 |
| 101 | Vel'Koz | +0.37 | +1.00 | +1.00 | −1.00 | +0.15 | – | +0.18 |
| 102 | Zac | +0.37 | +0.66 | +0.27 | +0.64 | −0.07 | +0.19 | −0.07 |
| 103 | Kled | +0.36 | +1.00 | −0.89 | +1.00 | +0.08 | +1.00 | +0.31 |
| 104 | Lucian | +0.33 | +0.95 | +1.00 | −1.00 | −0.02 | – | +0.30 |
| 105 | Hwei | +0.29 | −0.07 | +0.29 | +1.00 | +0.04 | – | +0.07 |
| 106 | Taric | +0.29 | +0.46 | +0.23 | +0.47 | −0.05 | +0.31 | +0.03 |
| 107 | Tahm Kench | +0.29 | +0.18 | +0.18 | +0.98 | −0.06 | +0.16 | −0.10 |
| 108 | Fizz | +0.29 | +1.00 | −1.00 | +1.00 | −0.17 | +1.00 | +0.28 |
| 109 | Syndra | +0.27 | −0.75 | +0.85 | +1.00 | +0.11 | – | +0.06 |
| 110 | Yasuo | +0.27 | −1.00 | +0.85 | +1.00 | −0.07 | +1.00 | +0.28 |
| 111 | Morgana | +0.25 | +1.00 | −1.00 | +1.00 | +0.04 | – | +0.48 |
| 112 | Kalista | +0.25 | +1.00 | −1.00 | +1.00 | +0.09 | – | +0.18 |
| 113 | Aurora | +0.24 | +1.00 | −1.00 | +1.00 | +0.04 | – | +0.14 |
| 114 | Kindred | +0.24 | −1.00 | +1.00 | +1.00 | +0.09 | – | −0.01 |
| 115 | Sejuani | +0.22 | +1.00 | +1.00 | −1.00 | −0.00 | −1.00 | +0.40 |
| 116 | Sylas | +0.19 | +1.00 | +0.85 | −1.00 | +0.17 | −1.00 | +0.10 |
| 117 | Evelynn | +0.18 | −0.09 | +0.02 | +1.00 | −0.03 | +0.06 | −0.01 |
| 118 | Kassadin | +0.18 | +1.00 | +0.85 | −1.00 | −0.01 | −1.00 | +0.33 |
| 119 | Naafiri | +0.16 | −0.05 | +1.00 | +0.00 | +0.06 | −1.00 | +0.25 |
| 120 | Ahri | +0.16 | −1.00 | +0.70 | +1.00 | +0.03 | – | +0.23 |
| 121 | Nunu & Willump | +0.13 | +0.16 | +0.17 | +0.16 | −0.06 | +0.15 | +0.10 |
| 122 | Nilah | +0.10 | −1.00 | +1.00 | +0.00 | −0.08 | +1.00 | +0.32 |
| 123 | Anivia | +0.04 | +0.13 | +0.08 | +0.04 | −0.14 | +0.04 | −0.01 |
| 124 | Urgot | +0.02 | −1.00 | −0.13 | +1.00 | −0.04 | +0.93 | +0.31 |
| 125 | Kai'Sa | +0.02 | +1.00 | −1.00 | +0.06 | −0.01 | – | +0.13 |
| 126 | Viktor | −0.07 | −1.00 | −0.08 | +1.00 | +0.02 | – | +0.14 |
| 127 | Irelia | −0.11 | +0.26 | −0.93 | −0.23 | +0.03 | +1.00 | +0.03 |
| 128 | Master Yi | −0.19 | −0.84 | +1.00 | −0.84 | +0.03 | −1.00 | +0.64 |
| 129 | Pantheon | −0.19 | −1.00 | −1.00 | +1.00 | +0.00 | +1.00 | +0.14 |
| 130 | Miss Fortune | −0.22 | −1.00 | +1.00 | −1.00 | +0.04 | – | −0.03 |
| 131 | Ryze | −0.23 | −0.74 | −0.85 | +1.00 | +0.00 | – | −0.14 |
| 132 | Zyra | −0.31 | −0.34 | −1.00 | +0.30 | +0.03 | – | −0.13 |
| 133 | Vi | −0.31 | −1.00 | +1.00 | −1.00 | −0.09 | −1.00 | +0.10 |
| 134 | Kennen | −0.31 | −1.00 | −1.00 | +1.00 | +0.07 | – | +0.17 |
| 135 | Neeko | −0.32 | −1.00 | −1.00 | +1.00 | +0.09 | – | +0.05 |
| 136 | Rengar | −0.33 | −1.00 | −1.00 | +1.00 | +0.38 | −1.00 | +0.33 |
| 137 | Nami | −0.33 | −1.00 | −1.00 | +1.00 | +0.01 | – | +0.09 |
| 138 | Lux | −0.33 | −1.00 | −1.00 | +1.00 | +0.02 | – | +0.01 |
| 139 | Brand | −0.34 | −1.00 | −1.00 | +1.00 | +0.00 | – | −0.08 |
| 140 | Soraka | −0.34 | −1.00 | −1.00 | +1.00 | −0.01 | – | −0.11 |
| 141 | Veigar | −0.38 | −1.00 | −1.00 | +0.76 | +0.07 | – | −0.07 |
| 142 | Briar | −0.44 | −1.00 | −1.00 | +1.00 | −0.22 | −1.00 | −0.05 |
| 143 | Kha'Zix | −0.54 | −1.00 | +0.00 | −1.00 | −0.06 | −1.00 | +0.33 |
| 144 | Jarvan IV | −0.56 | −1.00 | −1.00 | −1.00 | +0.08 | +1.00 | +0.55 |
| 145 | Shaco | −0.60 | −1.00 | −1.00 | −1.00 | −0.07 | +1.00 | +0.16 |
| 146 | Blitzcrank | −0.72 | −1.00 | −1.00 | −1.00 | −0.05 | −0.16 | +0.05 |
| 147 | Aurelion Sol | −0.74 | −1.00 | −1.00 | −1.00 | +0.20 | – | +0.13 |
| 148 | Teemo | −0.75 | −1.00 | −1.00 | −0.85 | +0.03 | – | −0.09 |
| 149 | Azir | −0.75 | −1.00 | −0.92 | −1.00 | −0.01 | – | +0.23 |
| 150 | Mel | −0.75 | −1.00 | −1.00 | −1.00 | +0.09 | – | +0.16 |
| 151 | Sona | −0.77 | −1.00 | −1.00 | −1.00 | +0.01 | – | +0.19 |
| 152 | Milio | −0.77 | −1.00 | −1.00 | −1.00 | +0.07 | – | −0.02 |
| 153 | Quinn | −0.77 | −1.00 | −1.00 | −1.00 | +0.01 | – | +0.08 |
| 154 | Renata Glasc | −0.77 | −1.00 | −1.00 | −1.00 | +0.05 | – | −0.06 |
| 155 | LeBlanc | −0.77 | −1.00 | −1.00 | −1.00 | −0.03 | – | +0.17 |
| 156 | Janna | −0.77 | −1.00 | −1.00 | −1.00 | +0.01 | – | +0.04 |
| 157 | Cassiopeia | −0.78 | −1.00 | −1.00 | −1.00 | +0.03 | – | −0.08 |
| 158 | Nidalee | −0.78 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.02 |
| 159 | Rell | −0.78 | −1.00 | −1.00 | −1.00 | +0.10 | −1.00 | +0.09 |
| 160 | Zoe | −0.78 | −1.00 | −1.00 | −1.00 | −0.03 | – | +0.02 |
| 161 | Ivern | −0.78 | −1.00 | −1.00 | −1.00 | −0.03 | – | +0.00 |
| 162 | Seraphine | −0.78 | −1.00 | −1.00 | −1.00 | +0.00 | – | −0.12 |
| 163 | Elise | −0.78 | −1.00 | −1.00 | −1.00 | +0.00 | – | −0.12 |
| 164 | Zilean | −0.79 | −1.00 | −1.00 | −1.00 | +0.01 | – | −0.16 |
| 165 | Yuumi | −0.79 | −1.00 | −1.00 | −1.00 | −0.03 | – | −0.05 |
| 166 | Vladimir | −0.79 | −1.00 | −1.00 | −1.00 | −0.08 | – | +0.07 |
| 167 | Bard | −0.80 | −1.00 | −1.00 | −1.00 | −0.05 | – | −0.16 |
| 168 | Talon | −0.80 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | +0.13 |
| 169 | Kayn | −0.80 | −1.00 | −0.99 | −1.00 | −0.07 | −1.00 | +0.10 |
| 170 | Pyke | −0.80 | −1.00 | −1.00 | −1.00 | −0.10 | −1.00 | +0.21 |
| 171 | Qiyana | −0.81 | −1.00 | −1.00 | −1.00 | −0.05 | −1.00 | +0.01 |
| 172 | Rek'Sai | −0.86 | −1.00 | −1.00 | −1.00 | −0.46 | −1.00 | +0.28 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Malzahar's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Malzahar's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Malzahar` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Vladimir (net +0.78)

- **0.80** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Malzahar's Nether Grasp. Untargetable for 2 s, long enough to use ahead of Nether Grasp. (Vladimir W Sanguine Pool → Malzahar R Nether Grasp)
- **0.30** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Malzahar's Malefic Visions. Untargetable for 2 s, long enough to use ahead of Malefic Visions. (Vladimir W Sanguine Pool → Malzahar E Malefic Visions)
- **0.28** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Malzahar's Call of the Void. Untargetable for 2 s, long enough to use ahead of Call of the Void. (Vladimir W Sanguine Pool → Malzahar Q Call of the Void)
- Watch out: Call of the Void's silence interrupts Vladimir's Tides of Blood (charge-up).

#### 2. Kayle (net +0.69)

- **0.40** invulnerable: Divine Judgment makes Kayle invulnerable to Malzahar's Nether Grasp (its crowd control still applies). Invulnerable for 2.5 s, long enough to use ahead of Nether Grasp. (Kayle R Divine Judgment → Malzahar R Nether Grasp)
- **0.22** range: Kayle's basic attacks reach 125 units farther than Malzahar's (625 vs 500 attack range). Malzahar has no dash or blink to close the gap. (Kayle basic attacks → Malzahar basic attacks)
- **0.20** invulnerable: Divine Judgment makes Kayle invulnerable to Malzahar's Malefic Visions. Invulnerable for 2.5 s, long enough to use ahead of Malefic Visions. (Kayle R Divine Judgment → Malzahar E Malefic Visions)
- Watch out: Void Shift makes Malzahar immune to Kayle's Radiant Blast (slow).

#### 3. Rell (net +0.66)

- **0.40** interrupt: Ferromancy: Crash Down's airborne interrupts Malzahar's Nether Grasp (normal channel). Ferromancy: Crash Down must land during the channel. (Rell W Ferromancy: Crash Down → Malzahar R Nether Grasp)
- **0.40** interrupt: Ferromancy: Mount Up's airborne interrupts Malzahar's Nether Grasp (normal channel). Ferromancy: Mount Up must land during the channel. (Rell W Ferromancy: Mount Up → Malzahar R Nether Grasp)
- **0.40** interrupt: Full Tilt's stun interrupts Malzahar's Nether Grasp (normal channel). Full Tilt must land during the channel. (Rell E Full Tilt → Malzahar R Nether Grasp)
- Watch out: Void Shift makes Malzahar immune to Rell's Ferromancy: Crash Down (airborne, stun).

#### 4. Rek'Sai (net +0.64)

- **0.80** untargetable: Void Rush makes Rek'Sai untargetable, dodging Malzahar's Nether Grasp. Untargetable for 1.5 s, long enough to use ahead of Nether Grasp. (Rek'Sai R Void Rush → Malzahar R Nether Grasp)
- **0.40** interrupt: Unburrow's airborne interrupts Malzahar's Nether Grasp (normal channel). Unburrow must land during the channel. (Rek'Sai W Unburrow → Malzahar R Nether Grasp)
- **0.20** untargetable: Void Rush makes Rek'Sai untargetable, dodging Malzahar's Call of the Void. Untargetable for 1.5 s, long enough to use ahead of Call of the Void. (Rek'Sai R Void Rush → Malzahar Q Call of the Void)
- Watch out: Void Shift makes Malzahar immune to Rek'Sai's Unburrow (airborne).

#### 5. Sivir (net +0.61)

- **0.40** spell shield: Spell Shield's spell shield blocks part of Malzahar's Nether Grasp. Spell shield for 1.5 s, long enough to use ahead of Nether Grasp. A spell shield blocks only the first enemy ability that reaches it. Spell shield prevents both the tether and the Null Zone from appearing, however Malzahar will continue to channel. [https://www.reddit.com/r/Sivir/comments/g7yt38/if_you_shield_malzahar_ult_he_ironically_gets_ccd/]. (Sivir E Spell Shield → Malzahar R Nether Grasp)
- **0.28** spell shield: Spell Shield's spell shield blocks Malzahar's Malefic Visions. Spell shield for 1.5 s, long enough to use ahead of Malefic Visions. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Malzahar E Malefic Visions)
- **0.27** spell shield: Spell Shield's spell shield blocks Malzahar's Call of the Void. Spell shield for 1.5 s, long enough to use ahead of Call of the Void. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Malzahar Q Call of the Void)

#### 6. Milio (net +0.60)

- **0.49** cleanse: Breath of Life cleanses Malzahar's Nether Grasp (suppression) after it lands. 130 s cooldown; usable while crowd controlled. Doesn't remove knockdown. (Milio R Breath of Life → Malzahar R Nether Grasp)
- **0.40** interrupt: Ultra Mega Fire Kick's airborne interrupts Malzahar's Nether Grasp (normal channel). Ultra Mega Fire Kick must land during the channel. (Milio Q Ultra Mega Fire Kick → Malzahar R Nether Grasp)
- **0.09** cleanse: Breath of Life cleanses Malzahar's Call of the Void (silence) after it lands. 130 s cooldown; usable while crowd controlled. (Milio R Breath of Life → Malzahar Q Call of the Void)
- Watch out: Void Shift makes Malzahar immune to Milio's Ultra Mega Fire Kick (airborne, slow, stun).

#### 7. Zaahen (net +0.52)

- **0.48** cc immunity: Grim Deliverance makes Zaahen immune to Malzahar's Nether Grasp (knockdown, suppression). Immune for ?; Nether Grasp lands within 0.01 s, faster than a 0.25 s reaction, so it needs prediction. (Zaahen R Grim Deliverance → Malzahar R Nether Grasp)
- **0.40** interrupt: Dreaded Return's airborne interrupts Malzahar's Nether Grasp (normal channel). Dreaded Return must land during the channel. (Zaahen W Dreaded Return → Malzahar R Nether Grasp)
- **0.40** interrupt: The Darkin Glaive's airborne interrupts Malzahar's Nether Grasp (normal channel). The Darkin Glaive must land during the channel. (Zaahen Q The Darkin Glaive → Malzahar R Nether Grasp)
- Watch out: Void Shift makes Malzahar immune to Zaahen's Dreaded Return (airborne, stun).

#### 8. Xayah (net +0.50)

- **0.70** untargetable: Featherstorm makes Xayah untargetable, dodging Malzahar's Nether Grasp. Untargetable for 1.5 s, long enough to use ahead of Nether Grasp. (Xayah R Featherstorm → Malzahar R Nether Grasp)
- **0.20** untargetable: Featherstorm makes Xayah untargetable, dodging Malzahar's Call of the Void. Untargetable for 1.5 s, long enough to use ahead of Call of the Void. (Xayah R Featherstorm → Malzahar Q Call of the Void)
- **0.20** untargetable: Featherstorm makes Xayah untargetable, dodging Malzahar's Malefic Visions. Untargetable for 1.5 s, long enough to use ahead of Malefic Visions. (Xayah R Featherstorm → Malzahar E Malefic Visions)
- Watch out: Void Shift makes Malzahar immune to Xayah's Bladecaller (root).

#### 9. Nocturne (net +0.48)

- **0.40** interrupt: Unspeakable Horror's fear interrupts Malzahar's Nether Grasp (normal channel). Unspeakable Horror must land during the channel. (Nocturne E Unspeakable Horror → Malzahar R Nether Grasp)
- **0.40** spell shield: Shroud of Darkness's spell shield blocks part of Malzahar's Nether Grasp. Spell shield for 1.5 s, long enough to use ahead of Nether Grasp. A spell shield blocks only the first enemy ability that reaches it. Spell shield prevents both the tether and the Null Zone from appearing, however Malzahar will continue to channel. [https://www.reddit.com/r/Sivir/comments/g7yt38/if_you_shield_malzahar_ult_he_ironically_gets_ccd/]. (Nocturne W Shroud of Darkness → Malzahar R Nether Grasp)
- **0.34** spell shield: Shroud of Darkness's spell shield blocks Malzahar's Malefic Visions. Spell shield for 1.5 s, long enough to use ahead of Malefic Visions. A spell shield blocks only the first enemy ability that reaches it. (Nocturne W Shroud of Darkness → Malzahar E Malefic Visions)
- Watch out: Void Shift makes Malzahar immune to Nocturne's Unspeakable Horror (fear, slow).

#### 10. Lissandra (net +0.48)

- **0.80** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Malzahar's Nether Grasp. Untargetable for 2.5 s, long enough to use ahead of Nether Grasp. (Lissandra R Frozen Tomb → Malzahar R Nether Grasp)
- **0.40** interrupt: Frozen Tomb's stun interrupts Malzahar's Nether Grasp (normal channel). Frozen Tomb must land during the channel. (Lissandra R Frozen Tomb → Malzahar R Nether Grasp)
- **0.20** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Malzahar's Call of the Void. Untargetable for 2.5 s, long enough to use ahead of Call of the Void. (Lissandra R Frozen Tomb → Malzahar Q Call of the Void)
- Watch out: Void Shift makes Malzahar immune to Lissandra's Frozen Tomb (knockdown, slow, stun).

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Vladimir | +0.78 | 1.02 | 0.24 |  |
| 2 | Kayle | +0.69 | 0.75 | 0.06 |  |
| 3 | Rell | +0.66 | 2.00 | 1.34 |  |
| 4 | Rek'Sai | +0.64 | 1.36 | 0.72 |  |
| 5 | Sivir | +0.61 | 0.61 | 0.00 |  |
| 6 | Milio | +0.60 | 0.95 | 0.35 |  |
| 7 | Zaahen | +0.52 | 1.34 | 0.82 |  |
| 8 | Xayah | +0.50 | 0.85 | 0.35 |  |
| 9 | Nocturne | +0.48 | 1.10 | 0.62 |  |
| 10 | Lissandra | +0.48 | 1.08 | 0.60 |  |
| 11 | Alistar | +0.43 | 1.49 | 1.06 |  |
| 12 | Lulu | +0.42 | 0.91 | 0.49 |  |
| 13 | Morgana | +0.40 | 0.89 | 0.49 |  |
| 14 | Bard | +0.39 | 1.08 | 0.69 |  |
| 15 | Olaf | +0.39 | 0.86 | 0.47 |  |
| 16 | Anivia | +0.38 | 0.92 | 0.54 |  |
| 17 | Fizz | +0.37 | 1.19 | 0.82 |  |
| 18 | Viktor | +0.36 | 0.80 | 0.44 |  |
| 19 | Zed | +0.36 | 0.57 | 0.21 |  |
| 20 | Udyr | +0.32 | 1.07 | 0.75 |  |
| 21 | Evelynn | +0.31 | 1.03 | 0.72 |  |
| 22 | Shaco | +0.31 | 1.03 | 0.72 |  |
| 23 | Heimerdinger | +0.28 | 0.80 | 0.52 |  |
| 24 | Annie | +0.26 | 0.54 | 0.28 |  |
| 25 | Gwen | +0.24 | 0.69 | 0.45 |  |
| 26 | Sion | +0.22 | 1.43 | 1.21 |  |
| 27 | Blitzcrank | +0.22 | 1.20 | 0.98 |  |
| 28 | Gangplank | +0.20 | 0.71 | 0.51 |  |
| 29 | Fiora | +0.18 | 0.81 | 0.63 |  |
| 30 | Nami | +0.18 | 0.75 | 0.57 |  |
| 31 | Aurora | +0.18 | 0.58 | 0.40 |  |
| 32 | Master Yi | +0.17 | 0.69 | 0.52 |  |
| 33 | Ashe | +0.16 | 0.58 | 0.42 |  |
| 34 | Maokai | +0.15 | 1.15 | 1.00 |  |
| 35 | Seraphine | +0.15 | 0.72 | 0.57 |  |
| 36 | Renata Glasc | +0.14 | 0.73 | 0.59 |  |
| 37 | Vex | +0.14 | 0.45 | 0.31 |  |
| 38 | K'Sante | +0.12 | 1.25 | 1.13 |  |
| 39 | Tristana | +0.12 | 0.71 | 0.59 |  |
| 40 | Kennen | +0.12 | 0.40 | 0.28 |  |
| 41 | Braum | +0.11 | 1.06 | 0.95 |  |
| 42 | Kalista | +0.07 | 0.69 | 0.62 |  |
| 43 | Draven | +0.05 | 0.40 | 0.35 |  |
| 44 | Veigar | +0.05 | 0.40 | 0.35 |  |
| 45 | Zoe | +0.05 | 0.40 | 0.35 |  |
| 46 | Yasuo | +0.04 | 1.04 | 1.00 |  |
| 47 | Kassadin | +0.04 | 0.40 | 0.36 |  |
| 48 | Teemo | +0.03 | 0.29 | 0.26 |  |
| 49 | Syndra | +0.02 | 0.40 | 0.38 |  |
| 50 | Zilean | +0.02 | 0.40 | 0.38 |  |
| 51 | Xin Zhao | +0.01 | 0.99 | 0.98 |  |
| 52 | Brand | +0.01 | 0.40 | 0.39 |  |
| 53 | Soraka | +0.01 | 0.40 | 0.39 |  |
| 54 | Swain | 0.00 | 0.40 | 0.40 |  |
| 55 | Ezreal | 0.00 | 0.00 | 0.00 |  |
| 56 | Kled | -0.03 | 1.00 | 1.03 |  |
| 57 | Garen | -0.03 | 0.47 | 0.50 |  |
| 58 | Orianna | -0.03 | 0.40 | 0.43 |  |
| 59 | Gnar | -0.04 | 0.80 | 0.84 |  |
| 60 | Cho'Gath | -0.05 | 0.80 | 0.85 |  |
| 61 | Sona | -0.05 | 0.35 | 0.40 |  |
| 62 | Sett | -0.06 | 0.83 | 0.89 |  |
| 63 | Thresh | -0.06 | 0.80 | 0.86 |  |
| 64 | Kog'Maw | -0.06 | 0.00 | 0.06 |  |
| 65 | Cassiopeia | -0.07 | 0.40 | 0.47 |  |
| 66 | Sejuani | -0.08 | 1.17 | 1.25 |  |
| 67 | Elise | -0.08 | 0.40 | 0.48 |  |
| 68 | Yunara | -0.09 | 0.14 | 0.23 |  |
| 69 | Camille | -0.10 | 1.11 | 1.21 |  |
| 70 | Smolder | -0.10 | 0.00 | 0.10 |  |
| 71 | Zyra | -0.11 | 0.46 | 0.57 |  |
| 72 | Jayce | -0.12 | 0.40 | 0.52 |  |
| 73 | Yuumi | -0.13 | 0.82 | 0.95 |  |
| 74 | Nidalee | -0.13 | 0.00 | 0.13 |  |
| 75 | Urgot | -0.14 | 0.80 | 0.94 |  |
| 76 | Aurelion Sol | -0.15 | 0.75 | 0.90 |  |
| 77 | Nilah | -0.15 | 0.60 | 0.75 |  |
| 78 | Corki | -0.15 | 0.00 | 0.15 |  |
| 79 | Vayne | -0.17 | 0.40 | 0.57 |  |
| 80 | Mel | -0.17 | 0.18 | 0.35 |  |
| 81 | Twitch | -0.17 | 0.00 | 0.17 |  |
| 82 | Hwei | -0.20 | 0.40 | 0.60 |  |
| 83 | Kindred | -0.20 | 0.00 | 0.20 |  |
| 84 | Yone | -0.21 | 0.85 | 1.06 |  |
| 85 | Jax | -0.22 | 0.52 | 0.74 |  |
| 86 | Zeri | -0.22 | 0.00 | 0.22 |  |
| 87 | Malphite | -0.24 | 0.52 | 0.76 |  |
| 88 | Samira | -0.24 | 0.19 | 0.43 |  |
| 89 | Nasus | -0.25 | 0.22 | 0.47 |  |
| 90 | Rengar | -0.26 | 0.72 | 0.98 |  |
| 91 | Azir | -0.26 | 0.37 | 0.63 |  |
| 92 | Ziggs | -0.27 | 0.40 | 0.67 |  |
| 93 | Shyvana | -0.29 | 0.43 | 0.72 |  |
| 94 | Mordekaiser | -0.30 | 0.45 | 0.75 |  |
| 95 | Ahri | -0.30 | 0.40 | 0.70 |  |
| 96 | Neeko | -0.32 | 0.37 | 0.69 |  |
| 97 | Illaoi | -0.32 | 0.05 | 0.37 |  |
| 98 | Irelia | -0.33 | 0.40 | 0.73 |  |
| 99 | Taric | -0.33 | 0.40 | 0.73 |  |
| 100 | Senna | -0.33 | 0.16 | 0.49 |  |
| 101 | Rakan | -0.34 | 0.77 | 1.11 |  |
| 102 | Darius | -0.34 | 0.40 | 0.74 |  |
| 103 | Yorick | -0.34 | 0.40 | 0.74 |  |
| 104 | Lillia | -0.34 | 0.33 | 0.67 |  |
| 105 | Renekton | -0.35 | 0.40 | 0.75 |  |
| 106 | Trundle | -0.35 | 0.40 | 0.75 |  |
| 107 | Riven | -0.36 | 0.80 | 1.16 |  |
| 108 | Volibear | -0.37 | 0.45 | 0.82 |  |
| 109 | Bel'Veth | -0.38 | 0.40 | 0.78 |  |
| 110 | Kai'Sa | -0.38 | 0.00 | 0.38 |  |
| 111 | Lux | -0.38 | 0.00 | 0.38 |  |
| 112 | Diana | -0.39 | 0.40 | 0.79 |  |
| 113 | Jinx | -0.39 | 0.00 | 0.39 |  |
| 114 | Rammus | -0.41 | 1.02 | 1.43 |  |
| 115 | Amumu | -0.41 | 0.75 | 1.16 |  |
| 116 | Leona | -0.42 | 0.80 | 1.22 |  |
| 117 | Tryndamere | -0.42 | 0.00 | 0.42 |  |
| 118 | Tahm Kench | -0.43 | 1.20 | 1.63 |  |
| 119 | Kayn | -0.43 | 1.03 | 1.46 |  |
| 120 | Aatrox | -0.43 | 0.40 | 0.83 |  |
| 121 | Singed | -0.43 | 0.40 | 0.83 |  |
| 122 | LeBlanc | -0.44 | 0.00 | 0.44 |  |
| 123 | Lee Sin | -0.45 | 0.40 | 0.85 |  |
| 124 | Ambessa | -0.47 | 0.35 | 0.82 |  |
| 125 | Graves | -0.47 | 0.00 | 0.47 |  |
| 126 | Dr. Mundo | -0.48 | 0.00 | 0.48 |  |
| 127 | Fiddlesticks | -0.49 | 0.80 | 1.29 |  |
| 128 | Karma | -0.49 | 0.00 | 0.49 |  |
| 129 | Pyke | -0.50 | 0.80 | 1.30 |  |
| 130 | Varus | -0.50 | 0.10 | 0.60 |  |
| 131 | Locke | -0.50 | 0.00 | 0.50 |  |
| 132 | Wukong | -0.51 | 0.37 | 0.88 |  |
| 133 | Rumble | -0.51 | 0.00 | 0.51 |  |
| 134 | Talon | -0.52 | 0.00 | 0.52 |  |
| 135 | Hecarim | -0.54 | 0.38 | 0.92 |  |
| 136 | Skarner | -0.55 | 0.37 | 0.92 |  |
| 137 | Quinn | -0.56 | 0.40 | 0.96 |  |
| 138 | Vel'Koz | -0.56 | 0.40 | 0.96 |  |
| 139 | Viego | -0.57 | 0.83 | 1.40 |  |
| 140 | Ekko | -0.58 | 0.00 | 0.58 |  |
| 141 | Aphelios | -0.59 | 0.00 | 0.59 |  |
| 142 | Sylas | -0.60 | 0.40 | 1.00 |  |
| 143 | Kha'Zix | -0.60 | 0.00 | 0.60 |  |
| 144 | Gragas | -0.62 | 0.80 | 1.42 |  |
| 145 | Xerath | -0.62 | 0.40 | 1.02 |  |
| 146 | Karthus | -0.62 | 0.00 | 0.62 |  |
| 147 | Miss Fortune | -0.62 | 0.00 | 0.62 |  |
| 148 | Zac | -0.64 | 1.17 | 1.81 |  |
| 149 | Janna | -0.64 | 0.75 | 1.39 |  |
| 150 | Jarvan IV | -0.64 | 0.40 | 1.04 |  |
| 151 | Akshan | -0.64 | 0.00 | 0.64 |  |
| 152 | Lucian | -0.64 | 0.00 | 0.64 |  |
| 153 | Nautilus | -0.65 | 0.40 | 1.05 |  |
| 154 | Twisted Fate | -0.65 | 0.40 | 1.05 |  |
| 155 | Katarina | -0.69 | 0.00 | 0.69 |  |
| 156 | Qiyana | -0.70 | 0.32 | 1.02 |  |
| 157 | Ornn | -0.71 | 0.80 | 1.51 |  |
| 158 | Akali | -0.71 | 0.00 | 0.71 |  |
| 159 | Briar | -0.74 | 0.40 | 1.14 |  |
| 160 | Caitlyn | -0.75 | 0.27 | 1.02 |  |
| 161 | Taliyah | -0.83 | 1.12 | 1.95 |  |
| 162 | Ivern | -0.85 | 0.00 | 0.85 |  |
| 163 | Warwick | -0.91 | 1.16 | 2.07 |  |
| 164 | Vi | -0.92 | 0.80 | 1.72 |  |
| 165 | Jhin | -0.96 | 0.00 | 0.96 |  |
| 166 | Poppy | -0.97 | 0.35 | 1.32 |  |
| 167 | Galio | -1.03 | 1.10 | 2.13 |  |
| 168 | Ryze | -1.05 | 0.00 | 1.05 |  |
| 169 | Pantheon | -1.06 | 0.58 | 1.64 |  |
| 170 | Shen | -1.07 | 0.62 | 1.69 |  |
| 171 | Naafiri | -1.38 | 0.00 | 1.38 |  |
| 172 | Nunu & Willump | -1.41 | 0.40 | 1.81 |  |

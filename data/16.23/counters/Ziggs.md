# Counters to Ziggs (patch 26.23)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Ziggs: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Ziggs wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Ziggs --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Rengar | +0.87 | +1.00 | +1.00 | +1.00 | +0.34 | +1.00 | +0.37 |
| 2 | Fiora | +0.83 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.76 |
| 3 | Sylas | +0.83 | +1.00 | +1.00 | +1.00 | +0.17 | +1.00 | +0.02 |
| 4 | Master Yi | +0.82 | +1.00 | +1.00 | +1.00 | −0.19 | +1.00 | +0.89 |
| 5 | Poppy | +0.82 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | +0.34 |
| 6 | Galio | +0.81 | +1.00 | +1.00 | +1.00 | +0.07 | +1.00 | +0.00 |
| 7 | Trundle | +0.81 | +1.00 | +1.00 | +1.00 | −0.23 | +1.00 | +0.92 |
| 8 | Jarvan IV | +0.80 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | +0.34 |
| 9 | Diana | +0.80 | +1.00 | +1.00 | +1.00 | +0.05 | +1.00 | −0.08 |
| 10 | Renekton | +0.80 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | +0.20 |
| 11 | Sejuani | +0.80 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | +0.20 |
| 12 | Shen | +0.80 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.12 |
| 13 | Jax | +0.80 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | +0.17 |
| 14 | Yasuo | +0.80 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | +0.03 |
| 15 | Alistar | +0.80 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | +0.15 |
| 16 | Gangplank | +0.80 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | −0.01 |
| 17 | Garen | +0.79 | +1.00 | +1.00 | +1.00 | −0.00 | +1.00 | −0.14 |
| 18 | Shyvana | +0.79 | +1.00 | +1.00 | +1.00 | −0.26 | +1.00 | +0.63 |
| 19 | Yorick | +0.79 | +1.00 | +1.00 | +1.00 | −0.08 | +1.00 | +0.09 |
| 20 | Braum | +0.79 | +1.00 | +1.00 | +1.00 | −0.05 | +0.99 | −0.01 |
| 21 | Kayn | +0.79 | +1.00 | +1.00 | +1.00 | −0.11 | +1.00 | +0.15 |
| 22 | Irelia | +0.79 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | −0.08 |
| 23 | Nocturne | +0.79 | +1.00 | +1.00 | +1.00 | −0.21 | +1.00 | +0.43 |
| 24 | Gwen | +0.79 | +1.00 | +1.00 | +1.00 | +0.04 | +0.85 | −0.01 |
| 25 | Volibear | +0.79 | +1.00 | +1.00 | +1.00 | −0.16 | +1.00 | +0.28 |
| 26 | Sion | +0.79 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | −0.03 |
| 27 | Kled | +0.79 | +1.00 | +1.00 | +1.00 | −0.17 | +1.00 | +0.22 |
| 28 | Mordekaiser | +0.79 | +1.00 | +1.00 | +1.00 | −0.19 | +1.00 | +0.28 |
| 29 | Xin Zhao | +0.79 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | −0.02 |
| 30 | Dr. Mundo | +0.79 | +1.00 | +1.00 | +1.00 | −0.12 | +1.00 | +0.08 |
| 31 | Viego | +0.78 | +1.00 | +1.00 | +1.00 | −0.18 | +1.00 | +0.23 |
| 32 | Nilah | +0.78 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | −0.18 |
| 33 | Tristana | +0.78 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | −0.16 |
| 34 | Lee Sin | +0.78 | +1.00 | +1.00 | +1.00 | −0.12 | +1.00 | +0.04 |
| 35 | Heimerdinger | +0.78 | +1.00 | +1.00 | +1.00 | −0.10 | +1.00 | −0.02 |
| 36 | Malphite | +0.78 | +1.00 | +1.00 | +1.00 | −0.19 | +1.00 | +0.24 |
| 37 | Jayce | +0.78 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | −0.21 |
| 38 | Nasus | +0.78 | +1.00 | +1.00 | +1.00 | −0.13 | +1.00 | +0.02 |
| 39 | Kassadin | +0.78 | +1.00 | +1.00 | +1.00 | −0.13 | +1.00 | +0.01 |
| 40 | Zac | +0.78 | +1.00 | +1.00 | +1.00 | −0.10 | +1.00 | −0.11 |
| 41 | Senna | +0.78 | +1.00 | +1.00 | +1.00 | +0.01 | – | +0.01 |
| 42 | Urgot | +0.78 | +1.00 | +1.00 | +1.00 | −0.11 | +1.00 | −0.08 |
| 43 | Wukong | +0.78 | +1.00 | +1.00 | +1.00 | −0.21 | +1.00 | +0.23 |
| 44 | Tryndamere | +0.78 | +1.00 | +1.00 | +1.00 | −0.12 | +1.00 | −0.06 |
| 45 | K'Sante | +0.78 | +1.00 | +1.00 | +1.00 | −0.10 | +1.00 | −0.13 |
| 46 | Maokai | +0.78 | +1.00 | +1.00 | +1.00 | −0.11 | +1.00 | −0.12 |
| 47 | Zeri | +0.78 | +1.00 | +1.00 | +1.00 | −0.20 | – | +0.59 |
| 48 | Pantheon | +0.78 | +1.00 | +1.00 | +1.00 | −0.24 | +1.00 | +0.26 |
| 49 | Gnar | +0.78 | +1.00 | +1.00 | +1.00 | −0.17 | +1.00 | +0.04 |
| 50 | Sett | +0.78 | +1.00 | +1.00 | +1.00 | −0.16 | +1.00 | −0.01 |
| 51 | Kindred | +0.78 | +1.00 | +1.00 | +1.00 | −0.07 | – | +0.17 |
| 52 | Olaf | +0.78 | +1.00 | +1.00 | +1.00 | −0.17 | +1.00 | +0.02 |
| 53 | Bel'Veth | +0.77 | +1.00 | +1.00 | +1.00 | −0.14 | +1.00 | −0.09 |
| 54 | Hecarim | +0.77 | +1.00 | +1.00 | +1.00 | −0.35 | +1.00 | +0.54 |
| 55 | Skarner | +0.77 | +1.00 | +1.00 | +1.00 | −0.14 | +1.00 | −0.11 |
| 56 | Zaahen | +0.77 | +1.00 | +1.00 | +1.00 | −0.19 | +1.00 | +0.03 |
| 57 | Teemo | +0.77 | +1.00 | +1.00 | +1.00 | −0.12 | – | +0.27 |
| 58 | Udyr | +0.77 | +1.00 | +1.00 | +1.00 | −0.18 | +1.00 | −0.01 |
| 59 | Caitlyn | +0.77 | +1.00 | +1.00 | +1.00 | −0.14 | +1.00 | −0.14 |
| 60 | Annie | +0.77 | +1.00 | +1.00 | +1.00 | −0.09 | – | +0.14 |
| 61 | Zoe | +0.77 | +1.00 | +1.00 | +1.00 | −0.16 | +1.00 | −0.13 |
| 62 | Varus | +0.77 | +1.00 | +1.00 | +1.00 | −0.09 | – | +0.08 |
| 63 | Cho'Gath | +0.77 | +1.00 | +1.00 | +1.00 | −0.15 | +1.00 | −0.22 |
| 64 | Darius | +0.77 | +1.00 | +1.00 | +1.00 | −0.21 | +1.00 | −0.05 |
| 65 | Graves | +0.76 | +1.00 | +1.00 | +1.00 | −0.19 | +1.00 | −0.13 |
| 66 | Lulu | +0.76 | +1.00 | +1.00 | +1.00 | −0.09 | – | +0.01 |
| 67 | Camille | +0.76 | +1.00 | +1.00 | +1.00 | −0.15 | +1.00 | −0.28 |
| 68 | Kog'Maw | +0.76 | +1.00 | +1.00 | +1.00 | −0.10 | – | +0.00 |
| 69 | Kayle | +0.76 | +1.00 | +1.00 | +1.00 | −0.12 | – | +0.05 |
| 70 | Rumble | +0.76 | +1.00 | +0.99 | +1.00 | −0.19 | +1.00 | −0.20 |
| 71 | Draven | +0.76 | +1.00 | +1.00 | +1.00 | −0.10 | – | −0.05 |
| 72 | Swain | +0.76 | +1.00 | +1.00 | +1.00 | −0.04 | – | −0.26 |
| 73 | Vayne | +0.76 | +1.00 | +1.00 | +1.00 | −0.10 | – | −0.10 |
| 74 | Aphelios | +0.75 | +1.00 | +1.00 | +1.00 | −0.08 | – | −0.17 |
| 75 | Warwick | +0.75 | +1.00 | +1.00 | +1.00 | −0.30 | +1.00 | −0.01 |
| 76 | Aatrox | +0.75 | +1.00 | +1.00 | +1.00 | −0.30 | +1.00 | −0.11 |
| 77 | Smolder | +0.75 | +1.00 | +1.00 | +1.00 | −0.18 | – | −0.05 |
| 78 | Kalista | +0.74 | +1.00 | +1.00 | +1.00 | −0.17 | – | −0.13 |
| 79 | Xayah | +0.74 | +1.00 | +1.00 | +1.00 | −0.19 | – | −0.07 |
| 80 | Gragas | +0.67 | +1.00 | +1.00 | +1.00 | −0.14 | −0.02 | −0.04 |
| 81 | Corki | +0.60 | +0.69 | +0.71 | +1.00 | −0.04 | – | +0.00 |
| 82 | Rakan | +0.59 | +1.00 | +1.00 | +1.00 | −0.08 | −1.00 | +0.07 |
| 83 | Illaoi | +0.59 | +0.94 | +0.93 | +1.00 | −0.10 | −0.55 | −0.18 |
| 84 | Vi | +0.57 | +1.00 | +1.00 | +1.00 | −0.25 | −1.00 | +0.11 |
| 85 | Taric | +0.55 | +1.00 | +0.31 | +1.00 | −0.03 | +0.29 | +0.01 |
| 86 | Fizz | +0.55 | +1.00 | +0.00 | +1.00 | −0.11 | +1.00 | +0.24 |
| 87 | Yone | +0.51 | +1.00 | −0.12 | +1.00 | −0.25 | +1.00 | +0.48 |
| 88 | Sona | +0.49 | +1.00 | +0.00 | +1.00 | −0.10 | – | +0.17 |
| 89 | Ashe | +0.47 | +0.08 | +0.95 | +1.00 | −0.19 | – | −0.07 |
| 90 | Akali | +0.47 | +1.00 | +0.15 | +1.00 | −0.06 | −0.01 | −0.10 |
| 91 | Ornn | +0.46 | +1.00 | +0.52 | +0.41 | −0.08 | +0.12 | −0.01 |
| 92 | Tahm Kench | +0.45 | +0.81 | +0.21 | +1.00 | −0.12 | +0.21 | −0.13 |
| 93 | Amumu | +0.35 | +1.00 | +0.04 | +1.00 | −0.15 | −1.00 | +0.32 |
| 94 | Azir | +0.32 | +1.00 | +1.00 | −1.00 | −0.07 | – | −0.04 |
| 95 | Jhin | +0.31 | +1.00 | +1.00 | −1.00 | −0.13 | – | −0.03 |
| 96 | Fiddlesticks | +0.30 | +1.00 | +1.00 | −1.00 | −0.18 | – | −0.14 |
| 97 | Aurelion Sol | +0.30 | +1.00 | +0.00 | −0.35 | +0.11 | +1.00 | −0.04 |
| 98 | Ambessa | +0.28 | −1.00 | +1.00 | +1.00 | −0.27 | +1.00 | +0.46 |
| 99 | Rammus | +0.28 | +1.00 | −1.00 | +1.00 | −0.17 | +1.00 | +0.14 |
| 100 | Riven | +0.28 | +1.00 | −1.00 | +1.00 | −0.14 | +1.00 | +0.06 |
| 101 | Rek'Sai | +0.28 | +1.00 | −1.00 | +1.00 | −0.14 | +1.00 | +0.02 |
| 102 | Locke | +0.27 | +1.00 | −0.93 | +1.00 | −0.28 | +1.00 | −0.04 |
| 103 | Anivia | +0.21 | +0.30 | +0.29 | +0.30 | −0.16 | – | +0.13 |
| 104 | Milio | +0.21 | −1.00 | +1.00 | +1.00 | −0.04 | – | −0.15 |
| 105 | Orianna | +0.20 | +1.00 | −1.00 | +1.00 | −0.13 | – | +0.01 |
| 106 | Yunara | +0.19 | +1.00 | −1.00 | +1.00 | −0.17 | – | −0.00 |
| 107 | Kennen | +0.19 | −1.00 | +1.00 | +1.00 | −0.19 | – | +0.02 |
| 108 | Kai'Sa | +0.17 | −1.00 | +1.00 | +1.00 | −0.23 | – | −0.23 |
| 109 | Quinn | +0.17 | +1.00 | −1.00 | +1.00 | −0.21 | – | −0.39 |
| 110 | Katarina | +0.12 | +1.00 | −1.00 | +1.00 | −0.17 | −0.50 | −0.12 |
| 111 | Ivern | +0.10 | +1.00 | −0.94 | +0.59 | −0.25 | – | −0.16 |
| 112 | Kha'Zix | +0.08 | +1.00 | −1.00 | +1.00 | −0.27 | −1.00 | +0.45 |
| 113 | Singed | +0.08 | +1.00 | −1.00 | +1.00 | −0.12 | −1.00 | −0.01 |
| 114 | Nunu & Willump | +0.08 | +1.00 | −1.00 | +1.00 | −0.11 | −1.00 | −0.15 |
| 115 | Rell | +0.06 | +1.00 | −1.00 | +0.00 | −0.10 | +1.00 | −0.50 |
| 116 | Leona | +0.04 | +0.01 | −0.85 | +1.00 | −0.18 | +0.78 | −0.02 |
| 117 | Nautilus | −0.05 | −0.30 | −1.00 | +1.00 | −0.12 | +1.00 | −0.16 |
| 118 | Zed | −0.10 | +1.00 | −1.00 | +0.00 | −0.12 | −1.00 | +0.43 |
| 119 | Twitch | −0.10 | −1.00 | +0.00 | +1.00 | −0.27 | – | −0.04 |
| 120 | Shaco | −0.11 | +1.00 | −1.00 | −1.00 | −0.08 | +1.00 | −0.00 |
| 121 | Qiyana | −0.12 | +1.00 | −1.00 | −1.00 | −0.13 | +1.00 | −0.04 |
| 122 | Ekko | −0.13 | +1.00 | −1.00 | −1.00 | −0.20 | +1.00 | −0.05 |
| 123 | Aurora | −0.14 | −0.62 | +1.00 | −1.00 | −0.13 | – | −0.03 |
| 124 | Briar | −0.16 | −1.00 | −0.30 | +1.00 | −0.46 | +0.19 | +0.25 |
| 125 | Thresh | −0.18 | −0.36 | −0.78 | +1.00 | −0.16 | −0.77 | +0.13 |
| 126 | Lillia | −0.22 | −1.00 | −1.00 | +1.00 | −0.24 | +1.00 | +0.38 |
| 127 | Karthus | −0.22 | +0.00 | +0.00 | −1.00 | −0.12 | +0.00 | −0.05 |
| 128 | Vladimir | −0.23 | −1.00 | −1.00 | +1.00 | −0.19 | +1.00 | −0.04 |
| 129 | Twisted Fate | −0.26 | +0.00 | +0.00 | −1.00 | −0.17 | – | −0.10 |
| 130 | Lissandra | −0.26 | +0.99 | −1.00 | −1.00 | −0.19 | – | +0.00 |
| 131 | Evelynn | −0.31 | +1.00 | −1.00 | −1.00 | −0.05 | −1.00 | −0.03 |
| 132 | Mel | −0.33 | −1.00 | −1.00 | +1.00 | +0.03 | – | +0.03 |
| 133 | Neeko | −0.34 | −1.00 | −1.00 | +1.00 | −0.19 | +0.00 | −0.18 |
| 134 | Samira | −0.35 | −1.00 | −1.00 | +1.00 | −0.08 | – | −0.13 |
| 135 | Miss Fortune | −0.36 | −1.00 | −1.00 | +1.00 | −0.14 | – | −0.04 |
| 136 | Lucian | −0.36 | −1.00 | −1.00 | +1.00 | −0.19 | – | +0.07 |
| 137 | Elise | −0.36 | −1.00 | −1.00 | +1.00 | −0.15 | – | −0.10 |
| 138 | Cassiopeia | −0.37 | −1.00 | −1.00 | +1.00 | −0.14 | – | −0.25 |
| 139 | Nidalee | −0.38 | −1.00 | −0.94 | +0.89 | −0.17 | – | −0.05 |
| 140 | Vel'Koz | −0.40 | −1.00 | −1.00 | +1.00 | +0.08 | −1.00 | −0.21 |
| 141 | Veigar | −0.43 | −0.63 | −0.99 | +0.23 | −0.09 | −0.54 | −0.05 |
| 142 | Jinx | −0.46 | +0.23 | −1.00 | −1.00 | −0.12 | – | −0.07 |
| 143 | Zilean | −0.53 | +0.00 | −1.00 | −1.00 | −0.20 | – | +0.05 |
| 144 | Naafiri | −0.57 | +0.00 | −1.00 | −1.00 | −0.07 | −1.00 | −0.14 |
| 145 | Vex | −0.57 | −1.00 | −1.00 | +0.00 | −0.09 | – | −0.07 |
| 146 | Akshan | −0.58 | −1.00 | −1.00 | +0.00 | −0.19 | – | +0.08 |
| 147 | Hwei | −0.60 | −1.00 | −1.00 | −0.10 | −0.12 | – | −0.07 |
| 148 | Zyra | −0.62 | −1.00 | −1.00 | −1.00 | −0.13 | +1.00 | −0.02 |
| 149 | Morgana | −0.72 | −1.00 | −1.00 | −0.63 | −0.12 | −0.74 | −0.10 |
| 150 | Brand | −0.79 | −1.00 | −1.00 | −0.76 | −0.18 | −1.00 | −0.16 |
| 151 | Lux | −0.79 | −1.00 | −1.00 | −1.00 | −0.06 | – | −0.04 |
| 152 | Taliyah | −0.79 | −1.00 | −1.00 | −1.00 | −0.07 | – | −0.06 |
| 153 | Syndra | −0.80 | −1.00 | −1.00 | −1.00 | −0.09 | – | −0.04 |
| 154 | Karma | −0.80 | −1.00 | −1.00 | −1.00 | −0.13 | – | +0.04 |
| 155 | Janna | −0.80 | −1.00 | −1.00 | −1.00 | −0.12 | – | +0.01 |
| 156 | Ezreal | −0.80 | −1.00 | −1.00 | −1.00 | −0.10 | – | −0.07 |
| 157 | Ahri | −0.80 | −1.00 | −1.00 | −1.00 | −0.20 | – | +0.20 |
| 158 | Xerath | −0.80 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | +0.15 |
| 159 | Seraphine | −0.80 | −1.00 | −1.00 | −1.00 | −0.18 | – | +0.08 |
| 160 | Sivir | −0.81 | −1.00 | −1.00 | −1.00 | −0.28 | – | +0.26 |
| 161 | Viktor | −0.81 | −1.00 | −1.00 | −1.00 | −0.18 | – | −0.05 |
| 162 | LeBlanc | −0.81 | −1.00 | −1.00 | −1.00 | −0.09 | −1.00 | +0.03 |
| 163 | Bard | −0.81 | −1.00 | −1.00 | −1.00 | −0.19 | – | −0.07 |
| 164 | Soraka | −0.81 | −1.00 | −1.00 | −1.00 | −0.15 | – | −0.18 |
| 165 | Malzahar | −0.81 | −1.00 | −1.00 | −1.00 | −0.18 | – | −0.10 |
| 166 | Nami | −0.82 | −1.00 | −1.00 | −1.00 | −0.17 | – | −0.16 |
| 167 | Renata Glasc | −0.82 | −1.00 | −1.00 | −1.00 | −0.22 | – | −0.04 |
| 168 | Blitzcrank | −0.83 | −1.00 | −1.00 | −1.00 | −0.12 | −1.00 | −0.16 |
| 169 | Ryze | −0.83 | −1.00 | −1.00 | −1.00 | −0.13 | −1.00 | −0.26 |
| 170 | Talon | −0.84 | −1.00 | −1.00 | −1.00 | −0.23 | −1.00 | −0.02 |
| 171 | Yuumi | −0.84 | −1.00 | −1.00 | −1.00 | −0.18 | −1.00 | −0.26 |
| 172 | Pyke | −0.85 | −1.00 | −1.00 | −1.00 | −0.29 | −1.00 | −0.23 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Ziggs's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Ziggs's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Ziggs` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Nocturne (net +1.03)

- **0.85** spell shield: Shroud of Darkness's spell shield blocks Ziggs's Satchel Charge. Spell shield for 1.5 s, long enough to use ahead of Satchel Charge. A spell shield blocks only the first enemy ability that reaches it. (Nocturne W Shroud of Darkness → Ziggs W Satchel Charge)
- **0.55** spell shield: Shroud of Darkness's spell shield blocks Ziggs's Mega Inferno Bomb. Spell shield for 1.5 s, long enough to use ahead of Mega Inferno Bomb. A spell shield blocks only the first enemy ability that reaches it. (Nocturne W Shroud of Darkness → Ziggs R Mega Inferno Bomb)
- **0.17** cc immunity: Paranoia is displacement immune, ignoring Ziggs's Satchel Charge (airborne) during it. Only during Paranoia. (Nocturne R Paranoia → Ziggs W Satchel Charge)
- Watch out: Ziggs's basic attacks reach 425 units farther than Nocturne's (550 vs 125 attack range).

#### 2. Fizz (net +1.00)

- **0.85** untargetable: Playful makes Fizz untargetable, dodging Ziggs's Satchel Charge. Untargetable for 0.75 s; Satchel Charge takes 0.82 s to land, enough to react. (Fizz E Playful → Ziggs W Satchel Charge)
- **0.55** untargetable: Playful makes Fizz untargetable, dodging Ziggs's Mega Inferno Bomb. Untargetable for 0.75 s; Mega Inferno Bomb takes 2.6 s to land, enough to react. (Fizz E Playful → Ziggs R Mega Inferno Bomb)
- Watch out: Ziggs's basic attacks reach 375 units farther than Fizz's (550 vs 175 attack range).

#### 3. Sivir (net +0.96)

- **0.68** spell shield: Spell Shield's spell shield blocks Ziggs's Satchel Charge. Spell shield for 1.5 s, long enough to use ahead of Satchel Charge. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Ziggs W Satchel Charge)
- **0.55** spell shield: Spell Shield's spell shield blocks Ziggs's Mega Inferno Bomb. Spell shield for 1.5 s, long enough to use ahead of Mega Inferno Bomb. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Ziggs R Mega Inferno Bomb)

#### 4. Braum (net +0.95)

- **0.85** projectile block: Unbreakable blocks Ziggs's Satchel Charge, a projectile. Unbreakable for 4 s, long enough to use ahead of Satchel Charge. (Braum E Unbreakable → Ziggs W Satchel Charge)
- **0.45** projectile block: Unbreakable blocks Ziggs's Hexplosive Minefield, a projectile. Unbreakable for 4 s, long enough to use ahead of Hexplosive Minefield. (Braum E Unbreakable → Ziggs E Hexplosive Minefield)
- **0.39** projectile block: Unbreakable blocks Ziggs's Bouncing Bomb, a projectile. Unbreakable for 4 s, long enough to use ahead of Bouncing Bomb. (Braum E Unbreakable → Ziggs Q Bouncing Bomb)
- Watch out: Ziggs's basic attacks reach 425 units farther than Braum's (550 vs 125 attack range).

#### 5. Samira (net +0.91)

- **0.62** projectile block: Blade Whirl blocks Ziggs's Satchel Charge, a projectile. Blade Whirl for 0.75 s; Satchel Charge takes 0.82 s to land, enough to react. (Samira W Blade Whirl → Ziggs W Satchel Charge)
- **0.38** projectile block: Blade Whirl blocks Ziggs's Hexplosive Minefield, a projectile. Blade Whirl for 0.75 s; Hexplosive Minefield takes 0.83 s to land, enough to react. (Samira W Blade Whirl → Ziggs E Hexplosive Minefield)
- **0.28** projectile block: Blade Whirl blocks Ziggs's Bouncing Bomb, a projectile. Blade Whirl for 0.75 s; Bouncing Bomb takes 1.07 s to land, enough to react. (Samira W Blade Whirl → Ziggs Q Bouncing Bomb)

#### 6. Mel (net +0.88)

- **0.60** projectile block: Rebuttal blocks Ziggs's Satchel Charge, a projectile. Rebuttal for ?; Satchel Charge takes 0.82 s to land, enough to react. (Mel W Rebuttal → Ziggs W Satchel Charge)
- **0.36** projectile block: Rebuttal blocks Ziggs's Hexplosive Minefield, a projectile. Rebuttal for ?; Hexplosive Minefield takes 0.83 s to land, enough to react. (Mel W Rebuttal → Ziggs E Hexplosive Minefield)
- **0.28** projectile block: Rebuttal blocks Ziggs's Bouncing Bomb, a projectile. Rebuttal for ?; Bouncing Bomb takes 1.07 s to land, enough to react. (Mel W Rebuttal → Ziggs Q Bouncing Bomb)

#### 7. Maokai (net +0.86)

- **0.85** untargetable: Twisted Advance makes Maokai untargetable, dodging Ziggs's Satchel Charge. Untargetable for 1.4 s; Satchel Charge takes 0.82 s to land, enough to react. (Maokai W Twisted Advance → Ziggs W Satchel Charge)
- **0.55** untargetable: Twisted Advance makes Maokai untargetable, dodging Ziggs's Mega Inferno Bomb. Untargetable for 1.4 s; Mega Inferno Bomb takes 2.6 s to land, enough to react. (Maokai W Twisted Advance → Ziggs R Mega Inferno Bomb)
- Watch out: Ziggs's basic attacks reach 425 units farther than Maokai's (550 vs 125 attack range).

#### 8. Yasuo (net +0.86)

- **0.70** projectile block: Wind Wall blocks Ziggs's Satchel Charge, a projectile. Wind Wall for 4 s, long enough to use ahead of Satchel Charge. (Yasuo W Wind Wall → Ziggs W Satchel Charge)
- **0.43** projectile block: Wind Wall blocks Ziggs's Hexplosive Minefield, a projectile. Wind Wall for 4 s, long enough to use ahead of Hexplosive Minefield. (Yasuo W Wind Wall → Ziggs E Hexplosive Minefield)
- **0.30** projectile block: Wind Wall blocks Ziggs's Bouncing Bomb, a projectile. Wind Wall for 4 s, long enough to use ahead of Bouncing Bomb. (Yasuo W Wind Wall → Ziggs Q Bouncing Bomb)
- Watch out: Ziggs's basic attacks reach 375 units farther than Yasuo's (550 vs 175 attack range).

#### 9. Fiora (net +0.84)

- **0.82** parry: Riposte parries Ziggs's Satchel Charge and stuns back. Parry for 0.75 s; Satchel Charge takes 0.82 s to land, enough to react. Negating Satchel Charge's immobilizing effect turns Riposte's slow into a stun (2 s). (Fiora W Riposte → Ziggs W Satchel Charge)
- **0.55** parry: Riposte parries Ziggs's Mega Inferno Bomb. Parry for 0.75 s; Mega Inferno Bomb takes 2.6 s to land, enough to react. (Fiora W Riposte → Ziggs R Mega Inferno Bomb)
- **0.06** attack speed slow: Riposte cuts Ziggs's attack speed by 25% for 2 s. 2 s on a 16 s cooldown. (Fiora W Riposte → Ziggs basic attacks)
- Watch out: Ziggs's basic attacks reach 400 units farther than Fiora's (550 vs 150 attack range).

#### 10. Vladimir (net +0.80)

- **0.72** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Ziggs's Satchel Charge. Untargetable for 2 s, long enough to use ahead of Satchel Charge. (Vladimir W Sanguine Pool → Ziggs W Satchel Charge)
- **0.55** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Ziggs's Mega Inferno Bomb. Untargetable for 2 s, long enough to use ahead of Mega Inferno Bomb. (Vladimir W Sanguine Pool → Ziggs R Mega Inferno Bomb)
- Watch out: Ziggs's basic attacks reach 100 units farther than Vladimir's (550 vs 450 attack range).

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Nocturne | +1.03 | 1.30 | 0.27 |  |
| 2 | Fizz | +1.00 | 1.13 | 0.13 |  |
| 3 | Sivir | +0.96 | 0.96 | 0.00 |  |
| 4 | Braum | +0.95 | 1.22 | 0.27 | projectile block (Unbreakable), projectile block (Unbreakable) |
| 5 | Samira | +0.91 | 0.91 | 0.00 | projectile block (Blade Whirl) |
| 6 | Mel | +0.88 | 0.88 | 0.00 | projectile block (Rebuttal) |
| 7 | Maokai | +0.86 | 1.13 | 0.27 |  |
| 8 | Yasuo | +0.86 | 1.03 | 0.17 | projectile block (Wind Wall), projectile block (Wind Wall) |
| 9 | Fiora | +0.84 | 1.11 | 0.27 |  |
| 10 | Vladimir | +0.80 | 1.00 | 0.20 |  |
| 11 | Lissandra | +0.77 | 0.77 | 0.00 |  |
| 12 | Bard | +0.72 | 0.72 | 0.00 |  |
| 13 | Gwen | +0.69 | 0.96 | 0.27 |  |
| 14 | Aurora | +0.69 | 0.69 | 0.00 |  |
| 15 | Kayle | +0.69 | 0.69 | 0.00 |  |
| 16 | Yuumi | +0.65 | 1.13 | 0.48 |  |
| 17 | Morgana | +0.65 | 0.78 | 0.13 |  |
| 18 | Xayah | +0.65 | 0.65 | 0.00 |  |
| 19 | Udyr | +0.64 | 0.91 | 0.27 |  |
| 20 | Camille | +0.60 | 0.73 | 0.13 |  |
| 21 | Rek'Sai | +0.59 | 0.76 | 0.17 |  |
| 22 | Master Yi | +0.58 | 1.03 | 0.45 |  |
| 23 | Evelynn | +0.54 | 0.72 | 0.18 |  |
| 24 | Shaco | +0.54 | 0.72 | 0.18 |  |
| 25 | Vex | +0.53 | 0.53 | 0.00 |  |
| 26 | Zed | +0.47 | 0.65 | 0.18 |  |
| 27 | Ahri | +0.43 | 0.43 | 0.00 | dash stop (Charm) |
| 28 | Hwei | +0.43 | 0.43 | 0.00 | dash stop (Grim Visage) |
| 29 | Jinx | +0.43 | 0.43 | 0.00 | dash stop (Flame Chompers!) |
| 30 | Viktor | +0.41 | 0.41 | 0.00 | dash stop (Gravity Field) |
| 31 | Veigar | +0.39 | 0.39 | 0.00 |  |
| 32 | Teemo | +0.35 | 0.35 | 0.00 |  |
| 33 | Kled | +0.33 | 0.43 | 0.10 |  |
| 34 | Kalista | +0.33 | 0.33 | 0.00 |  |
| 35 | Xin Zhao | +0.30 | 0.55 | 0.25 |  |
| 36 | Zaahen | +0.28 | 0.45 | 0.17 |  |
| 37 | Malzahar | +0.27 | 0.67 | 0.40 |  |
| 38 | Yone | +0.25 | 0.38 | 0.13 |  |
| 39 | Lulu | +0.25 | 0.25 | 0.00 |  |
| 40 | K'Sante | +0.21 | 0.34 | 0.13 |  |
| 41 | Rengar | +0.20 | 0.73 | 0.53 |  |
| 42 | Cassiopeia | +0.20 | 0.20 | 0.00 |  |
| 43 | Gangplank | +0.14 | 0.67 | 0.53 |  |
| 44 | Tristana | +0.14 | 0.14 | 0.00 |  |
| 45 | Kayn | +0.10 | 0.72 | 0.62 |  |
| 46 | Alistar | +0.09 | 0.36 | 0.27 |  |
| 47 | Malphite | +0.08 | 0.35 | 0.27 |  |
| 48 | Milio | +0.06 | 0.06 | 0.00 |  |
| 49 | Pantheon | +0.05 | 0.72 | 0.67 |  |
| 50 | Aphelios | +0.05 | 0.05 | 0.00 |  |
| 51 | Heimerdinger | +0.05 | 0.05 | 0.00 |  |
| 52 | Jarvan IV | +0.04 | 0.17 | 0.13 |  |
| 53 | Annie | +0.04 | 0.04 | 0.00 |  |
| 54 | Nilah | +0.03 | 0.25 | 0.22 |  |
| 55 | Poppy | +0.02 | 0.49 | 0.47 | dash stop (Steadfast Presence) |
| 56 | Jax | +0.01 | 0.28 | 0.27 |  |
| 57 | Hecarim | +0.01 | 0.18 | 0.17 |  |
| 58 | Ornn | 0.00 | 0.17 | 0.17 |  |
| 59 | Anivia | 0.00 | 0.00 | 0.00 |  |
| 60 | Ashe | 0.00 | 0.00 | 0.00 |  |
| 61 | Azir | 0.00 | 0.00 | 0.00 |  |
| 62 | Brand | 0.00 | 0.00 | 0.00 |  |
| 63 | Corki | 0.00 | 0.00 | 0.00 |  |
| 64 | Draven | 0.00 | 0.00 | 0.00 |  |
| 65 | Elise | 0.00 | 0.00 | 0.00 |  |
| 66 | Ezreal | 0.00 | 0.00 | 0.00 |  |
| 67 | Gnar | 0.00 | 0.00 | 0.00 |  |
| 68 | Jayce | 0.00 | 0.00 | 0.00 |  |
| 69 | Kai'Sa | 0.00 | 0.00 | 0.00 |  |
| 70 | Karma | 0.00 | 0.00 | 0.00 |  |
| 71 | Kennen | 0.00 | 0.00 | 0.00 |  |
| 72 | Kindred | 0.00 | 0.00 | 0.00 |  |
| 73 | Kog'Maw | 0.00 | 0.00 | 0.00 |  |
| 74 | LeBlanc | 0.00 | 0.00 | 0.00 |  |
| 75 | Lux | 0.00 | 0.00 | 0.00 |  |
| 76 | Nami | 0.00 | 0.00 | 0.00 |  |
| 77 | Neeko | 0.00 | 0.00 | 0.00 |  |
| 78 | Nidalee | 0.00 | 0.00 | 0.00 |  |
| 79 | Orianna | 0.00 | 0.00 | 0.00 |  |
| 80 | Renata Glasc | 0.00 | 0.00 | 0.00 |  |
| 81 | Senna | 0.00 | 0.00 | 0.00 |  |
| 82 | Seraphine | 0.00 | 0.00 | 0.00 |  |
| 83 | Smolder | 0.00 | 0.00 | 0.00 |  |
| 84 | Sona | 0.00 | 0.00 | 0.00 |  |
| 85 | Soraka | 0.00 | 0.00 | 0.00 |  |
| 86 | Swain | 0.00 | 0.00 | 0.00 |  |
| 87 | Syndra | 0.00 | 0.00 | 0.00 |  |
| 88 | Twitch | 0.00 | 0.00 | 0.00 |  |
| 89 | Vayne | 0.00 | 0.00 | 0.00 |  |
| 90 | Yunara | 0.00 | 0.00 | 0.00 |  |
| 91 | Zeri | 0.00 | 0.00 | 0.00 |  |
| 92 | Zilean | 0.00 | 0.00 | 0.00 |  |
| 93 | Zoe | 0.00 | 0.00 | 0.00 |  |
| 94 | Zyra | 0.00 | 0.00 | 0.00 |  |
| 95 | Volibear | -0.01 | 0.17 | 0.18 |  |
| 96 | Thresh | -0.04 | 0.00 | 0.04 |  |
| 97 | Graves | -0.06 | 0.00 | 0.06 |  |
| 98 | Amumu | -0.07 | 0.20 | 0.27 |  |
| 99 | Olaf | -0.08 | 0.45 | 0.53 |  |
| 100 | Aurelion Sol | -0.08 | 0.00 | 0.08 |  |
| 101 | Warwick | -0.10 | 0.72 | 0.82 |  |
| 102 | Illaoi | -0.10 | 0.17 | 0.27 |  |
| 103 | Sett | -0.10 | 0.17 | 0.27 |  |
| 104 | Shyvana | -0.10 | 0.17 | 0.27 |  |
| 105 | Rakan | -0.11 | 0.00 | 0.11 |  |
| 106 | Varus | -0.11 | 0.00 | 0.11 |  |
| 107 | Briar | -0.13 | 0.00 | 0.13 |  |
| 108 | Sylas | -0.13 | 0.00 | 0.13 |  |
| 109 | Urgot | -0.13 | 0.00 | 0.13 |  |
| 110 | Sion | -0.15 | 0.47 | 0.62 |  |
| 111 | Viego | -0.15 | 0.17 | 0.32 |  |
| 112 | Lillia | -0.15 | 0.00 | 0.15 |  |
| 113 | Wukong | -0.17 | 0.00 | 0.17 |  |
| 114 | Rell | -0.17 | 0.00 | 0.17 |  |
| 115 | Akali | -0.18 | 0.00 | 0.18 |  |
| 116 | Ambessa | -0.18 | 0.00 | 0.18 |  |
| 117 | Bel'Veth | -0.18 | 0.00 | 0.18 |  |
| 118 | Ekko | -0.18 | 0.00 | 0.18 |  |
| 119 | Lee Sin | -0.18 | 0.00 | 0.18 |  |
| 120 | Qiyana | -0.18 | 0.00 | 0.18 |  |
| 121 | Quinn | -0.18 | 0.00 | 0.18 |  |
| 122 | Riven | -0.18 | 0.00 | 0.18 |  |
| 123 | Talon | -0.18 | 0.00 | 0.18 |  |
| 124 | Caitlyn | -0.19 | 0.09 | 0.28 |  |
| 125 | Ivern | -0.19 | 0.00 | 0.19 |  |
| 126 | Irelia | -0.23 | 0.00 | 0.23 |  |
| 127 | Rammus | -0.24 | 0.27 | 0.51 |  |
| 128 | Zac | -0.25 | 0.43 | 0.68 | dash stop (Stretching Strikes) |
| 129 | Aatrox | -0.25 | 0.00 | 0.25 |  |
| 130 | Nautilus | -0.25 | 0.00 | 0.25 |  |
| 131 | Tryndamere | -0.25 | 0.00 | 0.25 |  |
| 132 | Nasus | -0.26 | 0.27 | 0.53 |  |
| 133 | Diana | -0.27 | 0.00 | 0.27 |  |
| 134 | Kassadin | -0.27 | 0.00 | 0.27 |  |
| 135 | Kha'Zix | -0.27 | 0.00 | 0.27 |  |
| 136 | Leona | -0.27 | 0.00 | 0.27 |  |
| 137 | Locke | -0.27 | 0.00 | 0.27 |  |
| 138 | Renekton | -0.27 | 0.00 | 0.27 |  |
| 139 | Sejuani | -0.27 | 0.00 | 0.27 |  |
| 140 | Akshan | -0.28 | 0.00 | 0.28 |  |
| 141 | Jhin | -0.28 | 0.00 | 0.28 |  |
| 142 | Lucian | -0.28 | 0.00 | 0.28 |  |
| 143 | Miss Fortune | -0.28 | 0.00 | 0.28 |  |
| 144 | Vel'Koz | -0.28 | 0.00 | 0.28 |  |
| 145 | Singed | -0.32 | 0.21 | 0.53 |  |
| 146 | Pyke | -0.32 | 0.00 | 0.32 |  |
| 147 | Xerath | -0.32 | 0.00 | 0.32 |  |
| 148 | Ryze | -0.35 | 0.00 | 0.35 |  |
| 149 | Twisted Fate | -0.35 | 0.00 | 0.35 |  |
| 150 | Shen | -0.36 | 0.27 | 0.63 |  |
| 151 | Vi | -0.36 | 0.17 | 0.53 |  |
| 152 | Garen | -0.38 | 0.12 | 0.50 |  |
| 153 | Janna | -0.40 | 0.00 | 0.40 |  |
| 154 | Karthus | -0.41 | 0.00 | 0.41 |  |
| 155 | Gragas | -0.42 | 0.00 | 0.42 |  |
| 156 | Mordekaiser | -0.44 | 0.06 | 0.50 |  |
| 157 | Fiddlesticks | -0.44 | 0.00 | 0.44 |  |
| 158 | Skarner | -0.47 | 0.06 | 0.53 |  |
| 159 | Taliyah | -0.48 | 0.00 | 0.48 |  |
| 160 | Darius | -0.50 | 0.00 | 0.50 |  |
| 161 | Trundle | -0.50 | 0.00 | 0.50 |  |
| 162 | Yorick | -0.50 | 0.00 | 0.50 |  |
| 163 | Blitzcrank | -0.53 | 0.00 | 0.53 |  |
| 164 | Cho'Gath | -0.53 | 0.00 | 0.53 |  |
| 165 | Dr. Mundo | -0.53 | 0.00 | 0.53 |  |
| 166 | Rumble | -0.53 | 0.00 | 0.53 |  |
| 167 | Taric | -0.53 | 0.00 | 0.53 |  |
| 168 | Katarina | -0.55 | 0.00 | 0.55 |  |
| 169 | Naafiri | -0.58 | 0.00 | 0.58 |  |
| 170 | Tahm Kench | -0.75 | 0.00 | 0.75 |  |
| 171 | Galio | -0.77 | 0.00 | 0.77 |  |
| 172 | Nunu & Willump | -0.88 | 0.14 | 1.02 |  |

# Counters to Ornn (patch 26.23)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Ornn: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Ornn wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Ornn --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Vayne | +0.84 | +1.00 | +1.00 | +1.00 | +0.13 | +1.00 | +0.47 |
| 2 | Gnar | +0.83 | +1.00 | +1.00 | +1.00 | +0.12 | +1.00 | +0.26 |
| 3 | K'Sante | +0.83 | +1.00 | +1.00 | +1.00 | +0.11 | – | +0.59 |
| 4 | Kayle | +0.83 | +1.00 | +1.00 | +1.00 | +0.15 | +1.00 | +0.12 |
| 5 | Udyr | +0.83 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | +0.60 |
| 6 | Kog'Maw | +0.83 | +1.00 | +1.00 | +1.00 | +0.16 | +1.00 | +0.02 |
| 7 | Corki | +0.82 | +1.00 | +1.00 | +1.00 | +0.16 | +1.00 | −0.03 |
| 8 | Aurora | +0.82 | +1.00 | +1.00 | +1.00 | +0.07 | +1.00 | +0.15 |
| 9 | Shyvana | +0.82 | +1.00 | +1.00 | +1.00 | −0.08 | +1.00 | +0.54 |
| 10 | Aphelios | +0.81 | +1.00 | +1.00 | +1.00 | +0.08 | +1.00 | +0.05 |
| 11 | Smolder | +0.81 | +1.00 | +1.00 | +1.00 | +0.10 | +1.00 | −0.01 |
| 12 | Fiora | +0.81 | +1.00 | +1.00 | +1.00 | +0.03 | – | +0.54 |
| 13 | Ashe | +0.81 | +1.00 | +1.00 | +1.00 | +0.06 | +1.00 | +0.07 |
| 14 | Nasus | +0.81 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | +0.41 |
| 15 | Lulu | +0.81 | +1.00 | +1.00 | +1.00 | +0.08 | +1.00 | −0.02 |
| 16 | Master Yi | +0.81 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | +0.43 |
| 17 | Varus | +0.81 | +0.97 | +1.00 | +1.00 | +0.04 | +1.00 | +0.23 |
| 18 | Neeko | +0.81 | +1.00 | +1.00 | +1.00 | +0.07 | +1.00 | −0.02 |
| 19 | Zeri | +0.81 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.32 |
| 20 | Yunara | +0.81 | +1.00 | +1.00 | +1.00 | +0.10 | +1.00 | −0.13 |
| 21 | Twisted Fate | +0.81 | +1.00 | +1.00 | +1.00 | +0.09 | +1.00 | −0.12 |
| 22 | Teemo | +0.81 | +1.00 | +1.00 | +0.92 | +0.12 | +1.00 | +0.09 |
| 23 | Trundle | +0.81 | +1.00 | +1.00 | +1.00 | −0.16 | +1.00 | +0.61 |
| 24 | Yorick | +0.80 | +1.00 | +1.00 | +1.00 | −0.03 | – | +0.44 |
| 25 | Jax | +0.79 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | +0.10 |
| 26 | Yasuo | +0.79 | +1.00 | +1.00 | +1.00 | −0.03 | – | +0.33 |
| 27 | Gangplank | +0.79 | +1.00 | +1.00 | +1.00 | −0.05 | – | +0.35 |
| 28 | Poppy | +0.79 | +1.00 | +1.00 | +1.00 | −0.01 | – | +0.22 |
| 29 | Ambessa | +0.79 | +1.00 | +1.00 | +1.00 | +0.01 | – | +0.15 |
| 30 | Pantheon | +0.78 | +1.00 | +1.00 | +1.00 | +0.02 | – | +0.01 |
| 31 | Olaf | +0.78 | +1.00 | +1.00 | +1.00 | −0.17 | +1.00 | +0.10 |
| 32 | Graves | +0.78 | +1.00 | +1.00 | +1.00 | −0.00 | +1.00 | −0.41 |
| 33 | Dr. Mundo | +0.77 | +1.00 | +1.00 | +1.00 | −0.10 | – | +0.24 |
| 34 | Jarvan IV | +0.77 | +1.00 | +1.00 | +1.00 | −0.10 | – | +0.25 |
| 35 | Illaoi | +0.77 | +1.00 | +1.00 | +1.00 | −0.12 | +1.00 | −0.16 |
| 36 | Camille | +0.77 | +1.00 | +1.00 | +1.00 | −0.18 | – | +0.46 |
| 37 | Briar | +0.77 | +1.00 | +1.00 | +1.00 | −0.02 | – | −0.01 |
| 38 | Mordekaiser | +0.77 | +1.00 | +1.00 | +1.00 | −0.09 | – | +0.18 |
| 39 | Irelia | +0.77 | +1.00 | +1.00 | +1.00 | −0.10 | – | +0.18 |
| 40 | Gwen | +0.77 | +1.00 | +1.00 | +1.00 | −0.12 | – | +0.26 |
| 41 | Aatrox | +0.77 | +1.00 | +1.00 | +1.00 | −0.06 | – | +0.05 |
| 42 | Yone | +0.77 | +1.00 | +1.00 | +1.00 | −0.03 | – | −0.06 |
| 43 | Kled | +0.77 | +1.00 | +1.00 | +1.00 | −0.08 | – | +0.08 |
| 44 | Jinx | +0.77 | +0.89 | +1.00 | +0.97 | +0.05 | +1.00 | −0.09 |
| 45 | Warwick | +0.77 | +1.00 | +1.00 | +1.00 | −0.05 | – | −0.02 |
| 46 | Rek'Sai | +0.77 | +1.00 | +1.00 | +1.00 | −0.11 | – | +0.12 |
| 47 | Sett | +0.77 | +1.00 | +1.00 | +1.00 | −0.05 | – | −0.05 |
| 48 | Diana | +0.76 | +1.00 | +1.00 | +1.00 | −0.03 | – | −0.16 |
| 49 | Cho'Gath | +0.76 | +1.00 | +1.00 | +1.00 | −0.04 | – | −0.15 |
| 50 | Sylas | +0.76 | +1.00 | +1.00 | +1.00 | −0.14 | – | +0.17 |
| 51 | Nilah | +0.76 | +1.00 | +1.00 | +1.00 | −0.16 | – | +0.21 |
| 52 | Nocturne | +0.76 | +1.00 | +1.00 | +1.00 | −0.19 | – | +0.26 |
| 53 | Lee Sin | +0.76 | +1.00 | +1.00 | +1.00 | −0.15 | – | +0.14 |
| 54 | Rammus | +0.76 | +1.00 | +1.00 | +1.00 | −0.18 | – | +0.21 |
| 55 | Ezreal | +0.76 | +1.00 | +0.82 | +1.00 | +0.06 | +0.96 | −0.02 |
| 56 | Zaahen | +0.76 | +1.00 | +1.00 | +1.00 | −0.11 | – | −0.01 |
| 57 | Wukong | +0.75 | +1.00 | +1.00 | +1.00 | −0.24 | – | +0.32 |
| 58 | Darius | +0.75 | +1.00 | +1.00 | +1.00 | −0.16 | – | +0.05 |
| 59 | Tryndamere | +0.75 | +1.00 | +1.00 | +1.00 | −0.23 | – | +0.25 |
| 60 | Xin Zhao | +0.75 | +1.00 | +1.00 | +1.00 | −0.17 | – | −0.07 |
| 61 | Kalista | +0.74 | +1.00 | +1.00 | +1.00 | −0.06 | +0.41 | +0.20 |
| 62 | Garen | +0.74 | +1.00 | +1.00 | +1.00 | −0.21 | – | −0.01 |
| 63 | Viego | +0.74 | +1.00 | +1.00 | +1.00 | −0.19 | – | −0.07 |
| 64 | Kayn | +0.73 | +1.00 | +1.00 | +0.87 | −0.07 | – | −0.04 |
| 65 | Bel'Veth | +0.73 | +1.00 | +1.00 | +1.00 | −0.27 | – | −0.02 |
| 66 | Elise | +0.71 | +1.00 | +1.00 | +1.00 | +0.03 | +0.01 | +0.00 |
| 67 | Orianna | +0.70 | +1.00 | +0.60 | +1.00 | +0.07 | +1.00 | −0.14 |
| 68 | Caitlyn | +0.69 | +0.58 | +1.00 | +1.00 | +0.05 | +0.98 | −0.17 |
| 69 | Sivir | +0.68 | +0.64 | +0.85 | +1.00 | +0.06 | +0.94 | +0.20 |
| 70 | Volibear | +0.65 | +1.00 | +0.55 | +1.00 | −0.07 | – | +0.07 |
| 71 | Xayah | +0.55 | −0.08 | +1.00 | +1.00 | +0.09 | +1.00 | +0.20 |
| 72 | Braum | +0.53 | +0.19 | +1.00 | +1.00 | −0.14 | – | +0.02 |
| 73 | Jayce | +0.52 | +1.00 | −0.08 | +1.00 | +0.13 | – | +0.32 |
| 74 | Lillia | +0.50 | +0.54 | +0.53 | +0.78 | −0.12 | +0.78 | +0.31 |
| 75 | Zac | +0.47 | +0.13 | +1.00 | +1.00 | −0.36 | – | −0.04 |
| 76 | Thresh | +0.45 | +0.61 | +1.00 | +0.15 | −0.10 | +0.33 | −0.01 |
| 77 | Quinn | +0.42 | +0.45 | +0.43 | +0.55 | +0.02 | +1.00 | −0.28 |
| 78 | Lucian | +0.41 | +1.00 | +0.00 | +0.27 | +0.03 | +0.98 | +0.08 |
| 79 | Taric | +0.36 | +0.45 | +0.48 | +0.46 | −0.05 | – | +0.07 |
| 80 | Ivern | +0.34 | +0.43 | +0.39 | +0.43 | +0.04 | +0.42 | +0.04 |
| 81 | Senna | +0.26 | +0.29 | +0.38 | +0.24 | +0.10 | +0.28 | −0.00 |
| 82 | Rumble | +0.26 | +0.13 | +0.04 | +1.00 | −0.09 | – | +0.07 |
| 83 | Rakan | +0.24 | +0.17 | +0.16 | +0.59 | +0.00 | +0.30 | +0.18 |
| 84 | Maokai | +0.22 | +0.34 | +0.19 | +0.37 | −0.07 | – | +0.03 |
| 85 | Milio | +0.22 | +0.26 | +0.27 | +0.24 | +0.09 | +0.25 | −0.04 |
| 86 | Skarner | +0.21 | −1.00 | +1.00 | +1.00 | −0.09 | – | +0.03 |
| 87 | Karma | +0.20 | +0.23 | +0.25 | +0.18 | +0.04 | +0.32 | +0.04 |
| 88 | Vi | +0.19 | −1.00 | +1.00 | +1.00 | −0.16 | – | −0.13 |
| 89 | Swain | +0.18 | +0.22 | +0.18 | +0.24 | +0.06 | +0.22 | +0.08 |
| 90 | Janna | +0.18 | +0.22 | +0.24 | +0.19 | +0.07 | +0.20 | −0.05 |
| 91 | Morgana | +0.16 | +0.17 | +0.19 | +0.23 | +0.07 | +0.15 | +0.03 |
| 92 | Sion | +0.14 | +0.05 | +0.03 | +0.59 | −0.10 | – | +0.14 |
| 93 | Heimerdinger | +0.13 | +0.12 | +0.13 | +0.16 | +0.14 | +0.18 | +0.02 |
| 94 | Bard | +0.12 | +0.15 | +0.24 | +0.11 | +0.05 | +0.01 | −0.08 |
| 95 | Draven | +0.12 | +0.23 | +0.15 | +0.05 | +0.03 | +0.14 | −0.05 |
| 96 | Annie | +0.11 | +0.13 | +0.14 | +0.09 | +0.06 | +0.18 | +0.06 |
| 97 | Viktor | +0.11 | +0.18 | +0.15 | +0.04 | +0.05 | +0.07 | +0.03 |
| 98 | Malphite | +0.10 | +0.12 | +0.11 | +0.11 | −0.01 | – | +0.22 |
| 99 | Hwei | +0.09 | +0.05 | +0.14 | +0.14 | +0.05 | +0.08 | +0.06 |
| 100 | Renekton | +0.09 | +0.13 | +0.15 | +0.13 | −0.13 | – | +0.04 |
| 101 | Sona | +0.07 | +0.12 | +0.10 | +0.05 | +0.05 | −0.03 | +0.02 |
| 102 | Soraka | +0.07 | +0.08 | +0.12 | +0.10 | −0.00 | +0.14 | −0.35 |
| 103 | Tahm Kench | +0.06 | +0.05 | +0.13 | +0.05 | +0.04 | – | −0.07 |
| 104 | Lux | +0.06 | +0.03 | +0.10 | +0.11 | +0.08 | +0.05 | −0.24 |
| 105 | Syndra | +0.06 | +0.04 | +0.07 | +0.04 | +0.04 | +0.09 | +0.14 |
| 106 | Jhin | +0.06 | −0.21 | +0.02 | +0.20 | +0.26 | +0.36 | −0.20 |
| 107 | Gragas | +0.04 | +0.06 | +0.05 | +0.02 | −0.02 | – | +0.18 |
| 108 | Mel | +0.04 | +0.05 | +0.05 | −0.03 | +0.07 | +0.04 | +0.06 |
| 109 | Singed | +0.03 | +0.07 | +0.07 | +0.04 | −0.11 | – | +0.05 |
| 110 | Nami | +0.02 | +0.07 | +0.05 | −0.04 | +0.04 | −0.04 | −0.13 |
| 111 | Zilean | +0.02 | +0.02 | +0.05 | −0.08 | +0.05 | +0.03 | +0.07 |
| 112 | Zyra | −0.02 | +0.00 | +0.03 | −0.13 | +0.03 | +0.04 | −0.18 |
| 113 | Brand | −0.02 | +0.00 | −0.00 | −0.11 | +0.05 | −0.01 | −0.09 |
| 114 | Anivia | −0.02 | +0.02 | −0.02 | −0.01 | −0.16 | −0.05 | +0.12 |
| 115 | Zoe | −0.02 | −0.03 | −0.02 | −0.08 | +0.06 | −0.03 | −0.03 |
| 116 | Yuumi | −0.03 | −0.02 | −0.02 | −0.07 | −0.01 | −0.03 | +0.01 |
| 117 | Veigar | −0.03 | −0.04 | +0.02 | −0.12 | +0.06 | −0.07 | −0.03 |
| 118 | Rell | −0.04 | −0.07 | −0.08 | −0.07 | −0.06 | +0.20 | −0.01 |
| 119 | Tristana | −0.05 | −0.97 | +1.00 | −0.73 | −0.08 | +1.00 | +0.01 |
| 120 | Vex | −0.06 | −0.08 | −0.07 | −0.04 | +0.03 | −0.18 | +0.09 |
| 121 | Leona | −0.07 | −0.04 | −0.08 | −0.07 | −0.06 | – | −0.23 |
| 122 | Urgot | −0.09 | −0.02 | −0.00 | +0.06 | +0.04 | −1.00 | −0.11 |
| 123 | Twitch | −0.11 | +0.11 | +0.10 | −0.91 | +0.07 | +0.11 | +0.04 |
| 124 | Rengar | −0.15 | −0.00 | +0.26 | −1.00 | −0.00 | – | +0.07 |
| 125 | Kai'Sa | −0.17 | −1.00 | −0.80 | +1.00 | −0.05 | +1.00 | −0.18 |
| 126 | Kindred | −0.17 | −0.89 | +0.96 | −1.00 | +0.06 | +0.04 | −0.04 |
| 127 | Shen | −0.18 | −0.08 | −0.57 | +0.00 | −0.02 | – | +0.04 |
| 128 | Vladimir | −0.19 | −0.44 | −0.16 | −0.11 | −0.04 | −0.12 | +0.03 |
| 129 | Fiddlesticks | −0.19 | −0.10 | −0.11 | −0.18 | −0.05 | −1.00 | +0.08 |
| 130 | Karthus | −0.20 | −0.26 | −0.26 | −0.24 | +0.03 | −0.26 | +0.03 |
| 131 | Samira | −0.21 | −1.00 | −1.00 | +1.00 | −0.07 | +1.00 | −0.06 |
| 132 | Vel'Koz | −0.21 | −0.02 | −0.39 | −0.20 | +0.15 | −0.89 | −0.16 |
| 133 | Seraphine | −0.30 | −0.06 | −0.29 | −0.96 | +0.04 | −0.07 | −0.32 |
| 134 | Ziggs | −0.33 | −0.08 | −1.00 | −0.33 | +0.08 | −0.08 | +0.00 |
| 135 | Sejuani | −0.34 | −1.00 | −1.00 | +1.00 | −0.13 | – | +0.21 |
| 136 | Ahri | −0.37 | −0.67 | −0.80 | −0.10 | +0.06 | +0.02 | +0.12 |
| 137 | Miss Fortune | −0.38 | −0.99 | +0.47 | −0.81 | +0.08 | −0.98 | +0.01 |
| 138 | LeBlanc | −0.47 | −0.99 | −0.10 | −0.86 | −0.09 | −0.10 | −0.09 |
| 139 | Kennen | −0.47 | −0.64 | −0.98 | +0.21 | −0.14 | −0.96 | +0.09 |
| 140 | Alistar | −0.51 | −1.00 | +0.01 | −1.00 | −0.09 | – | +0.04 |
| 141 | Blitzcrank | −0.55 | −1.00 | −0.79 | −0.16 | −0.10 | – | −0.00 |
| 142 | Malzahar | −0.58 | −0.13 | −0.94 | −0.99 | +0.03 | −0.99 | −0.45 |
| 143 | Cassiopeia | −0.62 | −0.99 | −0.74 | −0.45 | +0.10 | −0.97 | −0.26 |
| 144 | Lissandra | −0.63 | −0.81 | −1.00 | −0.98 | +0.04 | +0.04 | +0.16 |
| 145 | Nautilus | −0.64 | −0.51 | −1.00 | −1.00 | +0.03 | – | −0.10 |
| 146 | Aurelion Sol | −0.68 | −1.00 | −1.00 | −1.00 | +0.20 | −0.17 | +0.07 |
| 147 | Renata Glasc | −0.71 | −0.71 | −1.00 | −1.00 | +0.06 | −0.72 | −0.38 |
| 148 | Nidalee | −0.71 | −1.00 | −1.00 | −1.00 | +0.01 | −0.10 | −0.14 |
| 149 | Galio | −0.74 | −0.83 | −1.00 | −1.00 | −0.03 | – | +0.04 |
| 150 | Azir | −0.74 | −1.00 | −1.00 | −1.00 | +0.05 | −0.53 | +0.11 |
| 151 | Evelynn | −0.78 | −1.00 | −1.00 | −1.00 | −0.01 | – | +0.03 |
| 152 | Kassadin | −0.78 | −1.00 | −1.00 | −1.00 | −0.10 | – | +0.27 |
| 153 | Hecarim | −0.78 | −1.00 | −1.00 | −1.00 | −0.06 | – | +0.12 |
| 154 | Taliyah | −0.79 | −1.00 | −1.00 | −1.00 | +0.07 | −0.99 | +0.05 |
| 155 | Akshan | −0.79 | −0.99 | −1.00 | −0.99 | +0.07 | −0.99 | −0.06 |
| 156 | Amumu | −0.79 | −1.00 | −1.00 | −1.00 | −0.09 | – | +0.09 |
| 157 | Akali | −0.79 | −1.00 | −0.92 | −1.00 | −0.19 | – | +0.00 |
| 158 | Naafiri | −0.79 | −1.00 | −1.00 | −1.00 | −0.10 | – | +0.07 |
| 159 | Ryze | −0.80 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.09 |
| 160 | Qiyana | −0.80 | −1.00 | −1.00 | −1.00 | −0.15 | – | +0.08 |
| 161 | Xerath | −0.80 | −1.00 | −0.99 | −1.00 | +0.01 | −1.00 | −0.06 |
| 162 | Zed | −0.80 | −1.00 | −1.00 | −1.00 | −0.23 | – | +0.26 |
| 163 | Fizz | −0.80 | −1.00 | −1.00 | −1.00 | −0.17 | – | +0.07 |
| 164 | Riven | −0.80 | −1.00 | −1.00 | −1.00 | −0.19 | – | +0.09 |
| 165 | Katarina | −0.81 | −1.00 | −1.00 | −1.00 | −0.19 | – | +0.02 |
| 166 | Kha'Zix | −0.81 | −1.00 | −1.00 | −1.00 | −0.27 | – | +0.22 |
| 167 | Talon | −0.81 | −1.00 | −1.00 | −1.00 | −0.20 | – | −0.01 |
| 168 | Nunu & Willump | −0.82 | −1.00 | −1.00 | −1.00 | −0.24 | – | +0.03 |
| 169 | Shaco | −0.82 | −1.00 | −1.00 | −1.00 | −0.20 | – | −0.11 |
| 170 | Ekko | −0.82 | −1.00 | −1.00 | −1.00 | −0.18 | – | −0.22 |
| 171 | Locke | −0.82 | −1.00 | −1.00 | −1.00 | −0.22 | – | −0.11 |
| 172 | Pyke | −0.83 | −1.00 | −1.00 | −1.00 | −0.30 | – | −0.03 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Ornn's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Ornn's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Ornn` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Udyr (net +1.58)

- **1.00** cc immunity: Blazing Stampede makes Udyr immune to Ornn's Call of the Forge God (airborne, slow, stun). Immune for 1.5 s, long enough to use ahead of Call of the Forge God. (Udyr E Blazing Stampede → Ornn R Call of the Forge God)
- **0.80** cc immunity: Blazing Stampede makes Udyr immune to Ornn's Searing Charge (airborne, stun). Immune for 1.5 s, long enough to use ahead of Searing Charge. (Udyr E Blazing Stampede → Ornn E Searing Charge)
- **0.70** cc immunity: Blazing Stampede makes Udyr immune to Ornn's Volcanic Rupture (airborne, slow). Immune for 1.5 s, long enough to use ahead of Volcanic Rupture. (Udyr E Blazing Stampede → Ornn Q Volcanic Rupture)

#### 2. Morgana (net +1.57)

- **1.00** cc immunity: Black Shield makes Morgana immune to Ornn's Call of the Forge God (airborne, slow, stun). Immune for 5 s, long enough to use ahead of Call of the Forge God. (Morgana E Black Shield → Ornn R Call of the Forge God)
- **0.68** cc immunity: Black Shield makes Morgana immune to Ornn's Searing Charge (airborne, stun). Immune for 5 s, long enough to use ahead of Searing Charge. (Morgana E Black Shield → Ornn E Searing Charge)
- **0.46** cc immunity: Black Shield makes Morgana immune to Ornn's Volcanic Rupture (airborne, slow). Immune for 5 s, long enough to use ahead of Volcanic Rupture. (Morgana E Black Shield → Ornn Q Volcanic Rupture)

#### 3. Fiora (net +1.54)

- **1.00** parry: Riposte parries Ornn's Call of the Forge God and stuns back. Parry for 0.75 s; Call of the Forge God takes 0.69 s to land, enough to react. Negating Call of the Forge God's immobilizing effect turns Riposte's slow into a stun (2 s). (Fiora W Riposte → Ornn R Call of the Forge God)
- **0.78** parry: Riposte parries Ornn's Searing Charge and stuns back. Parry for 0.75 s; Searing Charge takes 0.85 s to land, enough to react. Negating Searing Charge's immobilizing effect turns Riposte's slow into a stun (2 s). (Fiora W Riposte → Ornn E Searing Charge)
- **0.56** parry: Riposte parries Ornn's Volcanic Rupture and stuns back. Parry for 0.75 s; Volcanic Rupture takes 0.67 s to land, enough to react. Negating Volcanic Rupture's immobilizing effect turns Riposte's slow into a stun (2 s). (Fiora W Riposte → Ornn Q Volcanic Rupture)

#### 4. Lissandra (net +1.49)

- **1.00** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Ornn's Call of the Forge God. Untargetable for 2.5 s, long enough to use ahead of Call of the Forge God. (Lissandra R Frozen Tomb → Ornn R Call of the Forge God)
- **0.50** dash stop: Frozen Tomb's knockdown can stop Ornn's Call of the Forge God mid-dash. Must land during the dash. Fails if the dashing unit is crowd control immune, displacement immune, untargetable or spell shielded. (Lissandra R Frozen Tomb → Ornn R Call of the Forge God)
- **0.39** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Ornn's Searing Charge. Untargetable for 2.5 s, long enough to use ahead of Searing Charge. (Lissandra R Frozen Tomb → Ornn E Searing Charge)
- Watch out: Bellows Breath is displacement immune, ignoring Lissandra's Frozen Tomb (knockdown) during it.

#### 5. Xayah (net +1.49)

- **1.00** untargetable: Featherstorm makes Xayah untargetable, dodging Ornn's Call of the Forge God. Untargetable for 1.5 s, long enough to use ahead of Call of the Forge God. (Xayah R Featherstorm → Ornn R Call of the Forge God)
- **0.38** untargetable: Featherstorm makes Xayah untargetable, dodging Ornn's Searing Charge. Untargetable for 1.5 s, long enough to use ahead of Searing Charge. (Xayah R Featherstorm → Ornn E Searing Charge)
- **0.31** untargetable: Featherstorm makes Xayah untargetable, dodging Ornn's Volcanic Rupture. Untargetable for 1.5 s, long enough to use ahead of Volcanic Rupture. (Xayah R Featherstorm → Ornn Q Volcanic Rupture)

#### 6. Fizz (net +1.48)

- **1.00** untargetable: Playful makes Fizz untargetable, dodging Ornn's Call of the Forge God. Untargetable for 0.75 s; Call of the Forge God takes 0.69 s to land, enough to react. (Fizz E Playful → Ornn R Call of the Forge God)
- **0.80** untargetable: Playful makes Fizz untargetable, dodging Ornn's Searing Charge. Untargetable for 0.75 s; Searing Charge takes 0.85 s to land, enough to react. (Fizz E Playful → Ornn E Searing Charge)
- **0.65** untargetable: Playful makes Fizz untargetable, dodging Ornn's Volcanic Rupture. Untargetable for 0.75 s; Volcanic Rupture takes 0.67 s to land, enough to react. (Fizz E Playful → Ornn Q Volcanic Rupture)
- Watch out: Bellows Breath is displacement immune, ignoring Fizz's Chum the Waters (airborne) during it.

#### 7. Maokai (net +1.47)

- **1.00** untargetable: Twisted Advance makes Maokai untargetable, dodging Ornn's Call of the Forge God. Untargetable for 1.4 s; Call of the Forge God takes 0.69 s to land, enough to react. (Maokai W Twisted Advance → Ornn R Call of the Forge God)
- **0.80** untargetable: Twisted Advance makes Maokai untargetable, dodging Ornn's Searing Charge. Untargetable for 1.4 s; Searing Charge takes 0.85 s to land, enough to react. (Maokai W Twisted Advance → Ornn E Searing Charge)
- **0.57** untargetable: Twisted Advance makes Maokai untargetable, dodging Ornn's Volcanic Rupture. Untargetable for 1.4 s; Volcanic Rupture takes 0.67 s to land, enough to react. (Maokai W Twisted Advance → Ornn Q Volcanic Rupture)
- Watch out: Bellows Breath is displacement immune, ignoring Maokai's Bramble Smash (airborne) during it.

#### 8. Aurora (net +1.47)

- **1.00** untargetable: Between Worlds makes Aurora untargetable, dodging Ornn's Call of the Forge God. Untargetable for 0.4 s; Call of the Forge God takes 0.69 s to land, enough to react. Does not destroy inbound projectiles. (Aurora R Between Worlds → Ornn R Call of the Forge God)
- **0.38** untargetable: Between Worlds makes Aurora untargetable, dodging Ornn's Searing Charge. Untargetable for 0.4 s; Searing Charge takes 0.85 s to land, enough to react. Does not destroy inbound projectiles. (Aurora R Between Worlds → Ornn E Searing Charge)
- **0.31** untargetable: Between Worlds makes Aurora untargetable, dodging Ornn's Volcanic Rupture. Untargetable for 0.4 s; Volcanic Rupture takes 0.67 s to land, enough to react. Does not destroy inbound projectiles. (Aurora R Between Worlds → Ornn Q Volcanic Rupture)

#### 9. Gwen (net +1.43)

- **1.00** untargetable: Hallowed Mist makes Gwen untargetable, dodging Ornn's Call of the Forge God. Untargetable for ?; Call of the Forge God takes 0.69 s to land, enough to react. Does not destroy inbound projectiles for non-champion missiles but does so for champion missiles that attempt to pass through the mist, special cased to be targetable to turrets and monsters as well as enemies inside the mist. (Gwen W Hallowed Mist → Ornn R Call of the Forge God)
- **0.64** untargetable: Hallowed Mist makes Gwen untargetable, dodging Ornn's Searing Charge. Untargetable for ?; Searing Charge takes 0.85 s to land, enough to react. Does not destroy inbound projectiles for non-champion missiles but does so for champion missiles that attempt to pass through the mist, special cased to be targetable to turrets and monsters as well as enemies inside the mist. (Gwen W Hallowed Mist → Ornn E Searing Charge)
- **0.44** untargetable: Hallowed Mist makes Gwen untargetable, dodging Ornn's Volcanic Rupture. Untargetable for ?; Volcanic Rupture takes 0.67 s to land, enough to react. Does not destroy inbound projectiles for non-champion missiles but does so for champion missiles that attempt to pass through the mist, special cased to be targetable to turrets and monsters as well as enemies inside the mist. (Gwen W Hallowed Mist → Ornn Q Volcanic Rupture)

#### 10. Vladimir (net +1.42)

- **1.00** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Ornn's Call of the Forge God. Untargetable for 2 s, long enough to use ahead of Call of the Forge God. (Vladimir W Sanguine Pool → Ornn R Call of the Forge God)
- **0.68** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Ornn's Searing Charge. Untargetable for 2 s, long enough to use ahead of Searing Charge. (Vladimir W Sanguine Pool → Ornn E Searing Charge)
- **0.46** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Ornn's Volcanic Rupture. Untargetable for 2 s, long enough to use ahead of Volcanic Rupture. (Vladimir W Sanguine Pool → Ornn Q Volcanic Rupture)
- Watch out: Volcanic Rupture's airborne interrupts Vladimir's Tides of Blood (charge-up).

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Udyr | +1.58 | 1.58 | 0.00 |  |
| 2 | Morgana | +1.57 | 1.57 | 0.00 |  |
| 3 | Fiora | +1.54 | 1.54 | 0.00 |  |
| 4 | Lissandra | +1.49 | 1.54 | 0.05 | dash stop (Frozen Tomb) |
| 5 | Xayah | +1.49 | 1.49 | 0.00 |  |
| 6 | Fizz | +1.48 | 1.56 | 0.08 |  |
| 7 | Maokai | +1.47 | 1.54 | 0.07 |  |
| 8 | Aurora | +1.47 | 1.47 | 0.00 |  |
| 9 | Gwen | +1.43 | 1.43 | 0.00 |  |
| 10 | Vladimir | +1.42 | 1.56 | 0.14 |  |
| 11 | Bard | +1.41 | 1.49 | 0.08 |  |
| 12 | Master Yi | +1.38 | 1.71 | 0.33 |  |
| 13 | Mel | +1.37 | 1.37 | 0.00 | projectile block (Rebuttal), projectile block (Rebuttal) |
| 14 | Samira | +1.30 | 1.39 | 0.09 | projectile block (Blade Whirl), projectile block (Blade Whirl) |
| 15 | Evelynn | +1.28 | 1.28 | 0.00 |  |
| 16 | Olaf | +1.28 | 1.28 | 0.00 |  |
| 17 | Shaco | +1.28 | 1.28 | 0.00 |  |
| 18 | Nocturne | +1.27 | 1.27 | 0.00 |  |
| 19 | Zed | +1.27 | 1.27 | 0.00 |  |
| 20 | Braum | +1.25 | 1.33 | 0.08 | projectile block (Unbreakable), projectile block (Unbreakable) |
| 21 | Rengar | +1.24 | 1.24 | 0.00 |  |
| 22 | Sivir | +1.22 | 1.22 | 0.00 |  |
| 23 | Gangplank | +1.19 | 1.19 | 0.00 |  |
| 24 | Camille | +1.14 | 1.29 | 0.15 |  |
| 25 | Rek'Sai | +1.13 | 1.29 | 0.16 |  |
| 26 | Zaahen | +1.10 | 1.28 | 0.18 |  |
| 27 | Milio | +1.09 | 1.16 | 0.07 |  |
| 28 | Kled | +1.02 | 1.26 | 0.24 |  |
| 29 | Vex | +0.97 | 1.00 | 0.03 | dash stop (Doom 'n Gloom) |
| 30 | Yuumi | +0.96 | 1.76 | 0.80 |  |
| 31 | Yasuo | +0.95 | 1.23 | 0.28 | projectile block (Wind Wall), projectile block (Wind Wall) |
| 32 | Sion | +0.93 | 1.29 | 0.36 |  |
| 33 | Kalista | +0.93 | 1.12 | 0.19 |  |
| 34 | Alistar | +0.90 | 1.02 | 0.12 |  |
| 35 | Kayle | +0.88 | 0.88 | 0.00 |  |
| 36 | Viktor | +0.84 | 0.88 | 0.04 | dash stop (Gravity Field) |
| 37 | Jinx | +0.83 | 0.87 | 0.04 | dash stop (Flame Chompers!), dash stop (Flame Chompers!) |
| 38 | Ahri | +0.80 | 0.84 | 0.04 | dash stop (Charm), dash stop (Charm) |
| 39 | Veigar | +0.80 | 0.84 | 0.04 | dash stop (Event Horizon) |
| 40 | Hwei | +0.77 | 0.84 | 0.07 | dash stop (Grim Visage), dash stop (Grim Visage) |
| 41 | Malzahar | +0.71 | 1.51 | 0.80 | dash stop (Nether Grasp) |
| 42 | Cassiopeia | +0.64 | 0.64 | 0.00 |  |
| 43 | Garen | +0.64 | 0.64 | 0.00 |  |
| 44 | Amumu | +0.55 | 0.60 | 0.05 | dash stop (Curse of the Sad Mummy) |
| 45 | Teemo | +0.54 | 0.54 | 0.00 |  |
| 46 | Yone | +0.51 | 0.76 | 0.25 | dash stop (Fate Sealed) |
| 47 | Xin Zhao | +0.45 | 0.63 | 0.18 |  |
| 48 | Singed | +0.45 | 0.52 | 0.07 |  |
| 49 | Lulu | +0.39 | 0.47 | 0.08 |  |
| 50 | Aphelios | +0.38 | 0.38 | 0.00 |  |
| 51 | Kayn | +0.36 | 1.28 | 0.92 |  |
| 52 | Warwick | +0.32 | 1.56 | 1.24 | dash stop (Infinite Duress) |
| 53 | Jax | +0.28 | 0.28 | 0.00 |  |
| 54 | Zeri | +0.28 | 0.28 | 0.00 |  |
| 55 | Kindred | +0.27 | 0.27 | 0.00 |  |
| 56 | Nasus | +0.27 | 0.27 | 0.00 |  |
| 57 | Twitch | +0.27 | 0.27 | 0.00 |  |
| 58 | Heimerdinger | +0.26 | 0.26 | 0.00 |  |
| 59 | Sona | +0.26 | 0.26 | 0.00 |  |
| 60 | Ashe | +0.24 | 0.24 | 0.00 |  |
| 61 | Yunara | +0.24 | 0.24 | 0.00 |  |
| 62 | Kai'Sa | +0.22 | 0.22 | 0.00 |  |
| 63 | Senna | +0.22 | 0.22 | 0.00 |  |
| 64 | Vayne | +0.20 | 0.27 | 0.07 |  |
| 65 | Corki | +0.20 | 0.20 | 0.00 |  |
| 66 | Elise | +0.20 | 0.20 | 0.00 |  |
| 67 | Ezreal | +0.20 | 0.20 | 0.00 |  |
| 68 | Smolder | +0.20 | 0.20 | 0.00 |  |
| 69 | Zilean | +0.20 | 0.20 | 0.00 |  |
| 70 | Kennen | +0.18 | 0.18 | 0.00 |  |
| 71 | Lux | +0.18 | 0.18 | 0.00 |  |
| 72 | Nidalee | +0.18 | 0.18 | 0.00 |  |
| 73 | Poppy | +0.17 | 0.77 | 0.60 | dash stop (Steadfast Presence), dash stop (Steadfast Presence) |
| 74 | Nilah | +0.17 | 0.25 | 0.08 |  |
| 75 | Renata Glasc | +0.17 | 0.24 | 0.07 |  |
| 76 | Seraphine | +0.17 | 0.17 | 0.00 |  |
| 77 | Soraka | +0.17 | 0.17 | 0.00 |  |
| 78 | Tristana | +0.16 | 0.24 | 0.08 |  |
| 79 | Illaoi | +0.16 | 0.16 | 0.00 |  |
| 80 | Kog'Maw | +0.16 | 0.16 | 0.00 |  |
| 81 | Shyvana | +0.16 | 0.16 | 0.00 |  |
| 82 | Skarner | +0.16 | 0.16 | 0.00 |  |
| 83 | Volibear | +0.16 | 0.16 | 0.00 |  |
| 84 | K'Sante | +0.15 | 0.32 | 0.17 |  |
| 85 | Draven | +0.15 | 0.22 | 0.07 |  |
| 86 | Annie | +0.15 | 0.15 | 0.00 |  |
| 87 | Malphite | +0.14 | 0.34 | 0.20 |  |
| 88 | Brand | +0.14 | 0.14 | 0.00 |  |
| 89 | Graves | +0.14 | 0.14 | 0.00 |  |
| 90 | Zoe | +0.13 | 0.20 | 0.07 |  |
| 91 | Karma | +0.13 | 0.13 | 0.00 |  |
| 92 | LeBlanc | +0.13 | 0.13 | 0.00 |  |
| 93 | Gnar | +0.11 | 0.19 | 0.08 |  |
| 94 | Jayce | +0.11 | 0.18 | 0.07 |  |
| 95 | Sett | +0.09 | 0.16 | 0.07 |  |
| 96 | Hecarim | +0.08 | 0.16 | 0.08 |  |
| 97 | Orianna | +0.08 | 0.16 | 0.08 |  |
| 98 | Syndra | +0.07 | 0.14 | 0.07 |  |
| 99 | Neeko | +0.06 | 0.14 | 0.08 |  |
| 100 | Swain | +0.05 | 0.12 | 0.07 |  |
| 101 | Varus | +0.02 | 0.18 | 0.16 |  |
| 102 | Anivia | +0.02 | 0.16 | 0.14 |  |
| 103 | Azir | +0.01 | 0.17 | 0.16 |  |
| 104 | Ziggs | 0.00 | 0.17 | 0.17 |  |
| 105 | Zyra | 0.00 | 0.16 | 0.16 |  |
| 106 | Akali | 0.00 | 0.00 | 0.00 |  |
| 107 | Ambessa | 0.00 | 0.00 | 0.00 |  |
| 108 | Dr. Mundo | 0.00 | 0.00 | 0.00 |  |
| 109 | Ekko | 0.00 | 0.00 | 0.00 |  |
| 110 | Irelia | 0.00 | 0.00 | 0.00 |  |
| 111 | Kassadin | 0.00 | 0.00 | 0.00 |  |
| 112 | Kha'Zix | 0.00 | 0.00 | 0.00 |  |
| 113 | Leona | 0.00 | 0.00 | 0.00 |  |
| 114 | Locke | 0.00 | 0.00 | 0.00 |  |
| 115 | Renekton | 0.00 | 0.00 | 0.00 |  |
| 116 | Rumble | 0.00 | 0.00 | 0.00 |  |
| 117 | Talon | 0.00 | 0.00 | 0.00 |  |
| 118 | Taric | 0.00 | 0.00 | 0.00 |  |
| 119 | Tryndamere | 0.00 | 0.00 | 0.00 |  |
| 120 | Urgot | -0.01 | 0.08 | 0.09 |  |
| 121 | Thresh | -0.02 | 0.11 | 0.13 |  |
| 122 | Lillia | -0.03 | 0.05 | 0.08 |  |
| 123 | Nami | -0.04 | 0.14 | 0.18 |  |
| 124 | Briar | -0.05 | 0.00 | 0.05 |  |
| 125 | Bel'Veth | -0.07 | 0.00 | 0.07 |  |
| 126 | Cho'Gath | -0.07 | 0.00 | 0.07 |  |
| 127 | Darius | -0.07 | 0.00 | 0.07 |  |
| 128 | Trundle | -0.07 | 0.00 | 0.07 |  |
| 129 | Mordekaiser | -0.08 | 0.06 | 0.14 |  |
| 130 | Diana | -0.08 | 0.00 | 0.08 |  |
| 131 | Lee Sin | -0.08 | 0.00 | 0.08 |  |
| 132 | Qiyana | -0.08 | 0.00 | 0.08 |  |
| 133 | Aurelion Sol | -0.10 | 0.14 | 0.24 |  |
| 134 | Sylas | -0.10 | 0.00 | 0.10 |  |
| 135 | Ivern | -0.11 | 0.11 | 0.22 |  |
| 136 | Jarvan IV | -0.12 | 0.16 | 0.28 |  |
| 137 | Nautilus | -0.12 | 0.00 | 0.12 |  |
| 138 | Rakan | -0.14 | 0.06 | 0.20 |  |
| 139 | Yorick | -0.14 | 0.00 | 0.14 |  |
| 140 | Wukong | -0.16 | 0.00 | 0.16 |  |
| 141 | Aatrox | -0.17 | 0.00 | 0.17 |  |
| 142 | Blitzcrank | -0.18 | 0.00 | 0.18 |  |
| 143 | Zac | -0.19 | 0.70 | 0.89 | dash stop (Stretching Strikes), dash stop (Stretching Strikes) |
| 144 | Riven | -0.20 | 0.00 | 0.20 |  |
| 145 | Quinn | -0.22 | 0.22 | 0.44 |  |
| 146 | Rell | -0.24 | 0.00 | 0.24 |  |
| 147 | Sejuani | -0.24 | 0.00 | 0.24 |  |
| 148 | Pantheon | -0.26 | 0.72 | 0.98 |  |
| 149 | Caitlyn | -0.30 | 0.24 | 0.54 |  |
| 150 | Viego | -0.30 | 0.16 | 0.46 |  |
| 151 | Akshan | -0.32 | 0.19 | 0.51 |  |
| 152 | Rammus | -0.33 | 0.27 | 0.60 |  |
| 153 | Lucian | -0.33 | 0.21 | 0.54 |  |
| 154 | Pyke | -0.33 | 0.00 | 0.33 |  |
| 155 | Miss Fortune | -0.36 | 0.20 | 0.56 |  |
| 156 | Jhin | -0.37 | 0.17 | 0.54 |  |
| 157 | Vel'Koz | -0.43 | 0.16 | 0.59 |  |
| 158 | Twisted Fate | -0.45 | 0.25 | 0.70 |  |
| 159 | Karthus | -0.45 | 0.11 | 0.56 |  |
| 160 | Katarina | -0.46 | 0.00 | 0.46 |  |
| 161 | Xerath | -0.47 | 0.16 | 0.63 |  |
| 162 | Gragas | -0.50 | 0.00 | 0.50 |  |
| 163 | Nunu & Willump | -0.55 | 0.36 | 0.91 |  |
| 164 | Ryze | -0.55 | 0.15 | 0.70 |  |
| 165 | Shen | -0.63 | 0.27 | 0.90 |  |
| 166 | Fiddlesticks | -0.72 | 0.11 | 0.83 |  |
| 167 | Vi | -0.77 | 0.16 | 0.93 |  |
| 168 | Janna | -0.81 | 0.22 | 1.03 |  |
| 169 | Naafiri | -0.85 | 0.00 | 0.85 |  |
| 170 | Tahm Kench | -0.91 | 0.00 | 0.91 |  |
| 171 | Taliyah | -1.08 | 0.16 | 1.24 |  |
| 172 | Galio | -1.43 | 0.00 | 1.43 |  |

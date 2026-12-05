# Counters to Vel'Koz (patch 26.23)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Vel'Koz: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Vel'Koz wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Velkoz --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Sylas | +0.88 | +1.00 | +1.00 | +1.00 | +0.42 | +1.00 | +0.24 |
| 2 | Gwen | +0.85 | +1.00 | +1.00 | +1.00 | +0.43 | +0.48 | +0.67 |
| 3 | Rengar | +0.84 | +1.00 | +1.00 | +0.92 | +0.31 | +1.00 | +0.20 |
| 4 | K'Sante | +0.83 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.77 |
| 5 | Kayle | +0.83 | +1.00 | +1.00 | +1.00 | +0.17 | +1.00 | +0.12 |
| 6 | Yorick | +0.82 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | +0.67 |
| 7 | Kled | +0.82 | +1.00 | +1.00 | +1.00 | +0.14 | +1.00 | +0.05 |
| 8 | Shyvana | +0.82 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.43 |
| 9 | Master Yi | +0.81 | +1.00 | +1.00 | +1.00 | −0.22 | +1.00 | +0.92 |
| 10 | Poppy | +0.81 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | +0.41 |
| 11 | Vayne | +0.81 | +1.00 | +1.00 | +1.00 | −0.09 | – | +0.83 |
| 12 | Fiora | +0.81 | +1.00 | +1.00 | +1.00 | −0.23 | +1.00 | +0.80 |
| 13 | Nasus | +0.81 | +1.00 | +1.00 | +1.00 | −0.20 | +1.00 | +0.70 |
| 14 | Kindred | +0.80 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | +0.13 |
| 15 | Jax | +0.80 | +1.00 | +1.00 | +1.00 | −0.08 | +1.00 | +0.24 |
| 16 | Gragas | +0.80 | +1.00 | +1.00 | +1.00 | −0.13 | +1.00 | +0.37 |
| 17 | Tristana | +0.80 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | +0.24 |
| 18 | Udyr | +0.80 | +1.00 | +1.00 | +1.00 | −0.20 | +1.00 | +0.57 |
| 19 | Sion | +0.79 | +1.00 | +1.00 | +1.00 | −0.15 | +1.00 | +0.31 |
| 20 | Bel'Veth | +0.79 | +1.00 | +1.00 | +1.00 | −0.20 | +1.00 | +0.43 |
| 21 | Dr. Mundo | +0.79 | +1.00 | +0.98 | +1.00 | −0.13 | +1.00 | +0.28 |
| 22 | Heimerdinger | +0.79 | +1.00 | +1.00 | +1.00 | −0.06 | – | +0.41 |
| 23 | Trundle | +0.79 | +1.00 | +1.00 | +1.00 | −0.29 | +1.00 | +0.66 |
| 24 | Camille | +0.79 | +1.00 | +1.00 | +1.00 | −0.23 | +1.00 | +0.47 |
| 25 | Sejuani | +0.79 | +1.00 | +1.00 | +1.00 | −0.15 | +1.00 | +0.22 |
| 26 | Tryndamere | +0.79 | +1.00 | +1.00 | +1.00 | −0.18 | +1.00 | +0.31 |
| 27 | Volibear | +0.79 | +1.00 | +1.00 | +1.00 | −0.23 | +1.00 | +0.42 |
| 28 | Corki | +0.79 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | −0.03 |
| 29 | Mordekaiser | +0.78 | +1.00 | +1.00 | +1.00 | −0.24 | +0.99 | +0.36 |
| 30 | Yasuo | +0.78 | +0.99 | +0.92 | +1.00 | −0.03 | +0.99 | +0.10 |
| 31 | Nocturne | +0.78 | +1.00 | +1.00 | +1.00 | −0.25 | +1.00 | +0.33 |
| 32 | Ashe | +0.78 | +1.00 | +1.00 | +1.00 | −0.21 | +1.00 | +0.16 |
| 33 | Gnar | +0.78 | +1.00 | +1.00 | +1.00 | −0.10 | +0.94 | −0.06 |
| 34 | Swain | +0.77 | +1.00 | +1.00 | +1.00 | −0.07 | – | +0.02 |
| 35 | Shaco | +0.76 | +1.00 | +1.00 | +1.00 | −0.26 | +1.00 | +0.03 |
| 36 | Kalista | +0.76 | +1.00 | +1.00 | +1.00 | −0.18 | – | +0.25 |
| 37 | Lulu | +0.75 | +1.00 | +1.00 | +1.00 | −0.22 | – | +0.23 |
| 38 | Kog'Maw | +0.75 | +1.00 | +1.00 | +1.00 | −0.27 | – | +0.30 |
| 39 | Senna | +0.75 | +1.00 | +1.00 | +1.00 | −0.17 | – | −0.01 |
| 40 | Rumble | +0.74 | +0.98 | +0.98 | +0.83 | −0.20 | +0.91 | +0.40 |
| 41 | Ivern | +0.74 | +1.00 | +1.00 | +1.00 | −0.22 | – | −0.08 |
| 42 | Aphelios | +0.74 | +1.00 | +1.00 | +1.00 | −0.34 | +1.00 | −0.25 |
| 43 | Briar | +0.73 | +1.00 | +1.00 | +1.00 | −0.44 | +1.00 | −0.04 |
| 44 | Wukong | +0.71 | +1.00 | +1.00 | +1.00 | −0.16 | +0.15 | +0.46 |
| 45 | Kai'Sa | +0.71 | +1.00 | +1.00 | +1.00 | −0.34 | – | −0.16 |
| 46 | Twisted Fate | +0.71 | +1.00 | +1.00 | +1.00 | −0.32 | – | −0.28 |
| 47 | Nilah | +0.65 | +1.00 | +0.98 | +0.39 | −0.23 | +1.00 | +0.25 |
| 48 | Warwick | +0.64 | +1.00 | +1.00 | +1.00 | +0.19 | −0.71 | −0.31 |
| 49 | Zac | +0.61 | +1.00 | +1.00 | +0.44 | +0.04 | +0.28 | −0.16 |
| 50 | Maokai | +0.61 | +1.00 | +0.32 | +1.00 | −0.11 | +1.00 | −0.08 |
| 51 | Sett | +0.59 | +1.00 | +0.26 | +1.00 | −0.19 | +1.00 | +0.07 |
| 52 | Lucian | +0.58 | +1.00 | +1.00 | +0.17 | −0.07 | – | −0.09 |
| 53 | Galio | +0.57 | +1.00 | +0.15 | +1.00 | −0.13 | +1.00 | −0.00 |
| 54 | Skarner | +0.57 | +1.00 | +1.00 | −0.01 | −0.11 | +1.00 | −0.30 |
| 55 | Jayce | +0.49 | +1.00 | −0.25 | +1.00 | −0.11 | +1.00 | +0.42 |
| 56 | Amumu | +0.48 | +0.98 | +0.68 | −0.12 | −0.14 | +0.98 | +0.22 |
| 57 | Rek'Sai | +0.47 | +1.00 | −0.01 | +1.00 | −0.22 | +0.49 | +0.18 |
| 58 | Zaahen | +0.43 | +0.26 | +0.33 | +1.00 | −0.20 | +1.00 | +0.23 |
| 59 | Yone | +0.40 | +1.00 | +0.05 | +1.00 | −0.14 | −0.51 | +0.27 |
| 60 | Gangplank | +0.40 | +0.14 | +0.14 | +1.00 | −0.03 | +1.00 | +0.75 |
| 61 | Ziggs | +0.39 | +1.00 | +1.00 | −1.00 | −0.11 | +1.00 | +0.15 |
| 62 | Malphite | +0.38 | +1.00 | +1.00 | −0.55 | +0.12 | −0.34 | +0.20 |
| 63 | Rammus | +0.38 | +1.00 | +1.00 | −1.00 | −0.21 | +1.00 | +0.12 |
| 64 | Diana | +0.37 | +0.53 | +0.16 | +0.46 | +0.10 | +1.00 | −0.21 |
| 65 | Akali | +0.36 | +0.67 | +0.01 | +0.50 | −0.07 | +1.00 | +0.10 |
| 66 | Alistar | +0.36 | +1.00 | −0.71 | +1.00 | −0.11 | +1.00 | +0.05 |
| 67 | Jhin | +0.35 | +1.00 | +1.00 | −0.90 | −0.06 | – | +0.14 |
| 68 | Mel | +0.35 | +1.00 | +1.00 | −1.00 | +0.06 | – | +0.14 |
| 69 | Ekko | +0.35 | +1.00 | −0.22 | +1.00 | −0.21 | −0.14 | −0.08 |
| 70 | Kassadin | +0.35 | +1.00 | −0.91 | +1.00 | +0.00 | +1.00 | +0.45 |
| 71 | Nautilus | +0.33 | +0.97 | −0.01 | +0.01 | −0.05 | +0.91 | +0.15 |
| 72 | Sona | +0.32 | +0.90 | +0.91 | −1.00 | −0.21 | +1.00 | +0.02 |
| 73 | Fizz | +0.32 | +0.63 | −0.48 | +1.00 | −0.14 | +1.00 | +0.12 |
| 74 | Jinx | +0.31 | +0.94 | +0.94 | −1.00 | −0.24 | +0.84 | −0.07 |
| 75 | Zeri | +0.31 | +0.86 | +1.00 | −0.94 | −0.10 | – | +0.33 |
| 76 | Teemo | +0.30 | +1.00 | +1.00 | −1.00 | −0.18 | – | −0.07 |
| 77 | Cho'Gath | +0.30 | +0.13 | −0.08 | +1.00 | −0.20 | +1.00 | +0.33 |
| 78 | Sivir | +0.30 | +1.00 | +1.00 | −1.00 | −0.22 | – | −0.04 |
| 79 | Orianna | +0.29 | +1.00 | −0.94 | +1.00 | −0.20 | +1.00 | +0.14 |
| 80 | Draven | +0.29 | +1.00 | +1.00 | −1.00 | −0.26 | – | +0.01 |
| 81 | Singed | +0.27 | +1.00 | −0.97 | +1.00 | −0.23 | +1.00 | +0.02 |
| 82 | Urgot | +0.25 | −0.01 | −0.01 | +0.96 | −0.19 | +0.92 | +0.00 |
| 83 | Ornn | +0.21 | +0.39 | +0.02 | +0.20 | −0.15 | +0.89 | +0.16 |
| 84 | Miss Fortune | +0.21 | +1.00 | +1.00 | −1.00 | −0.24 | −0.55 | −0.06 |
| 85 | Smolder | +0.20 | +0.02 | +0.02 | +1.00 | −0.17 | – | −0.07 |
| 86 | Viego | +0.19 | +1.00 | −0.71 | +1.00 | −0.38 | −0.40 | +0.33 |
| 87 | Taric | +0.18 | +0.31 | +0.10 | +0.31 | −0.07 | +0.22 | +0.07 |
| 88 | Lee Sin | +0.18 | +1.00 | −0.13 | −0.44 | −0.32 | +1.00 | −0.04 |
| 89 | Darius | +0.15 | −1.00 | +0.56 | +1.00 | −0.27 | +0.93 | +0.22 |
| 90 | Quinn | +0.14 | +0.42 | +1.00 | −0.97 | −0.06 | – | −0.47 |
| 91 | Tahm Kench | +0.14 | +0.19 | +0.19 | +0.16 | +0.02 | +0.08 | +0.08 |
| 92 | Samira | +0.13 | +0.71 | −1.00 | +1.00 | −0.02 | – | −0.07 |
| 93 | Janna | +0.13 | +0.83 | −1.00 | +0.60 | −0.26 | +0.89 | −0.01 |
| 94 | Rakan | +0.09 | +1.00 | −0.31 | −0.93 | −0.09 | +1.00 | +0.32 |
| 95 | Xayah | +0.09 | +1.00 | +0.00 | −0.94 | +0.04 | – | +0.19 |
| 96 | Braum | +0.08 | −0.13 | −0.20 | +0.66 | −0.09 | +0.41 | +0.05 |
| 97 | Shen | +0.07 | +0.19 | −0.03 | +0.08 | −0.03 | +0.14 | +0.08 |
| 98 | Rell | +0.06 | +0.02 | −0.40 | +0.36 | +0.03 | +0.79 | −0.08 |
| 99 | Renekton | +0.04 | +0.10 | +0.00 | +0.09 | −0.11 | +0.10 | +0.09 |
| 100 | Ezreal | +0.04 | +0.59 | +0.59 | −0.92 | −0.11 | −0.54 | −0.07 |
| 101 | Leona | +0.03 | −0.46 | −0.46 | +0.95 | −0.22 | +0.90 | +0.25 |
| 102 | Aatrox | +0.02 | +0.99 | −0.03 | −0.73 | −0.37 | −0.12 | −0.11 |
| 103 | Nunu & Willump | −0.01 | +0.01 | −0.09 | +0.04 | +0.04 | −0.04 | −0.01 |
| 104 | Pantheon | −0.03 | −0.21 | −0.98 | +1.00 | −0.22 | +1.00 | +0.03 |
| 105 | Zoe | −0.03 | −0.05 | +0.84 | −1.00 | −0.16 | – | −0.06 |
| 106 | Veigar | −0.04 | −0.09 | −0.13 | +0.20 | −0.18 | – | +0.14 |
| 107 | Caitlyn | −0.04 | +0.60 | +0.02 | −1.00 | −0.28 | +0.51 | −0.09 |
| 108 | Anivia | −0.04 | −0.13 | −0.14 | +0.34 | −0.19 | −0.12 | −0.03 |
| 109 | Riven | −0.07 | +1.00 | −0.88 | −0.88 | −0.18 | +1.00 | +0.09 |
| 110 | Graves | −0.07 | −0.98 | +1.00 | +0.15 | −0.02 | −0.91 | −0.20 |
| 111 | Olaf | −0.09 | −0.99 | +0.29 | +1.00 | −0.22 | −0.96 | +0.38 |
| 112 | Xin Zhao | −0.11 | −0.60 | −0.94 | +1.00 | −0.17 | +1.00 | −0.02 |
| 113 | Vi | −0.13 | +1.00 | −0.99 | −0.91 | −0.37 | +1.00 | +0.01 |
| 114 | Azir | −0.14 | +0.35 | +0.04 | −1.00 | −0.18 | – | +0.11 |
| 115 | Hwei | −0.19 | −0.60 | −0.59 | +0.71 | −0.24 | – | +0.32 |
| 116 | Illaoi | −0.20 | −0.68 | −0.06 | +0.41 | −0.28 | −0.51 | −0.09 |
| 117 | Kennen | −0.24 | −1.00 | −0.61 | +0.96 | −0.18 | – | +0.46 |
| 118 | Karthus | −0.25 | −0.10 | −0.35 | −0.45 | −0.12 | – | −0.04 |
| 119 | Blitzcrank | −0.34 | −0.07 | −0.30 | −1.00 | −0.15 | −0.17 | −0.09 |
| 120 | Yunara | −0.34 | −0.44 | −0.34 | −1.00 | −0.30 | +1.00 | +0.04 |
| 121 | Vladimir | −0.34 | −0.67 | −0.25 | −0.20 | −0.26 | – | −0.04 |
| 122 | Malzahar | −0.37 | −1.00 | −1.00 | +1.00 | −0.15 | – | −0.18 |
| 123 | Elise | −0.37 | −1.00 | −1.00 | +0.96 | −0.18 | – | −0.00 |
| 124 | Neeko | −0.37 | −1.00 | −1.00 | +1.00 | −0.23 | – | −0.07 |
| 125 | Soraka | −0.42 | −0.18 | −1.00 | −0.02 | −0.17 | −0.84 | −0.12 |
| 126 | Irelia | −0.47 | −1.00 | −1.00 | −0.04 | −0.22 | +0.63 | +0.06 |
| 127 | Garen | −0.49 | −0.34 | −0.55 | −0.79 | −0.13 | −1.00 | +0.17 |
| 128 | Zyra | −0.57 | −0.13 | −1.00 | −1.00 | −0.22 | – | +0.08 |
| 129 | Aurora | −0.61 | −0.97 | −1.00 | −0.13 | −0.14 | – | −0.16 |
| 130 | Kayn | −0.64 | −0.73 | −0.65 | −0.89 | −0.25 | −0.68 | −0.16 |
| 131 | LeBlanc | −0.71 | −1.00 | −1.00 | −0.58 | −0.16 | – | +0.03 |
| 132 | Nami | −0.71 | −0.81 | −0.81 | −1.00 | −0.22 | – | −0.05 |
| 133 | Zed | −0.72 | −0.96 | −1.00 | −1.00 | −0.30 | −0.17 | +0.61 |
| 134 | Evelynn | −0.75 | −0.93 | −0.93 | −1.00 | +0.09 | −0.97 | +0.06 |
| 135 | Ambessa | −0.75 | −0.97 | −1.00 | −0.80 | −0.43 | −0.45 | +0.33 |
| 136 | Jarvan IV | −0.75 | −1.00 | −1.00 | −0.96 | −0.01 | −0.80 | +0.46 |
| 137 | Ahri | −0.77 | −1.00 | −1.00 | −1.00 | −0.00 | – | +0.21 |
| 138 | Xerath | −0.78 | −1.00 | −1.00 | −1.00 | −0.10 | – | +0.27 |
| 139 | Kha'Zix | −0.78 | −0.93 | −1.00 | −1.00 | −0.13 | −0.97 | +0.32 |
| 140 | Thresh | −0.79 | −0.81 | −1.00 | −1.00 | −0.38 | – | −0.02 |
| 141 | Morgana | −0.79 | −1.00 | −0.97 | −1.00 | −0.09 | – | −0.12 |
| 142 | Lissandra | −0.79 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | +0.20 |
| 143 | Taliyah | −0.79 | −1.00 | −1.00 | −1.00 | −0.16 | – | +0.21 |
| 144 | Naafiri | −0.80 | −0.92 | −1.00 | −1.00 | −0.08 | −1.00 | −0.16 |
| 145 | Cassiopeia | −0.81 | −1.00 | −1.00 | −1.00 | −0.25 | – | +0.26 |
| 146 | Milio | −0.81 | −1.00 | −1.00 | −1.00 | −0.20 | – | +0.11 |
| 147 | Twitch | −0.81 | −1.00 | −1.00 | −1.00 | −0.20 | – | +0.05 |
| 148 | Aurelion Sol | −0.81 | −1.00 | −1.00 | −1.00 | −0.20 | – | −0.05 |
| 149 | Lux | −0.81 | −1.00 | −1.00 | −1.00 | −0.23 | – | +0.04 |
| 150 | Varus | −0.81 | −1.00 | −1.00 | −1.00 | −0.23 | – | +0.03 |
| 151 | Seraphine | −0.81 | −1.00 | −1.00 | −1.00 | −0.27 | – | +0.13 |
| 152 | Vex | −0.81 | −1.00 | −1.00 | −1.00 | −0.28 | – | +0.18 |
| 153 | Lillia | −0.82 | −0.98 | −0.98 | −1.00 | −0.26 | −1.00 | +0.23 |
| 154 | Karma | −0.82 | −1.00 | −0.99 | −1.00 | −0.27 | – | +0.06 |
| 155 | Katarina | −0.82 | −1.00 | −1.00 | −1.00 | −0.12 | −1.00 | +0.01 |
| 156 | Brand | −0.82 | −1.00 | −1.00 | −1.00 | −0.22 | – | −0.07 |
| 157 | Qiyana | −0.82 | −1.00 | −1.00 | −1.00 | −0.20 | −1.00 | +0.19 |
| 158 | Syndra | −0.82 | −1.00 | −1.00 | −1.00 | −0.18 | – | −0.26 |
| 159 | Hecarim | −0.82 | −1.00 | −1.00 | −1.00 | −0.32 | −1.00 | +0.46 |
| 160 | Ryze | −0.83 | −1.00 | −1.00 | −1.00 | −0.23 | – | −0.18 |
| 161 | Bard | −0.83 | −1.00 | −1.00 | −1.00 | −0.32 | – | +0.07 |
| 162 | Nidalee | −0.83 | −1.00 | −1.00 | −1.00 | −0.29 | – | −0.04 |
| 163 | Akshan | −0.83 | −1.00 | −1.00 | −1.00 | −0.28 | – | −0.11 |
| 164 | Annie | −0.83 | −1.00 | −1.00 | −1.00 | −0.21 | −1.00 | −0.03 |
| 165 | Zilean | −0.83 | −1.00 | −1.00 | −1.00 | −0.33 | – | −0.04 |
| 166 | Viktor | −0.84 | −1.00 | −1.00 | −1.00 | −0.37 | – | +0.04 |
| 167 | Renata Glasc | −0.84 | −1.00 | −1.00 | −1.00 | −0.30 | – | −0.25 |
| 168 | Locke | −0.84 | −1.00 | −1.00 | −1.00 | −0.26 | −1.00 | −0.09 |
| 169 | Talon | −0.85 | −1.00 | −1.00 | −1.00 | −0.31 | −1.00 | −0.02 |
| 170 | Yuumi | −0.85 | −1.00 | −1.00 | −1.00 | −0.28 | −1.00 | −0.24 |
| 171 | Fiddlesticks | −0.86 | −1.00 | −1.00 | −1.00 | −0.35 | – | −0.38 |
| 172 | Pyke | −0.88 | −1.00 | −1.00 | −1.00 | −0.34 | −1.00 | −0.57 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Vel'Koz's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Vel'Koz's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Velkoz` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Rell (net +1.24)

- **0.28** interrupt: Ferromancy: Crash Down's airborne interrupts Vel'Koz's Life Form Disintegration Ray (normal channel). Ferromancy: Crash Down must land during the channel. (Rell W Ferromancy: Crash Down → Vel'Koz R Life Form Disintegration Ray)
- **0.28** interrupt: Ferromancy: Mount Up's airborne interrupts Vel'Koz's Life Form Disintegration Ray (normal channel). Ferromancy: Mount Up must land during the channel. (Rell W Ferromancy: Mount Up → Vel'Koz R Life Form Disintegration Ray)
- **0.28** interrupt: Full Tilt's stun interrupts Vel'Koz's Life Form Disintegration Ray (normal channel). Full Tilt must land during the channel. (Rell E Full Tilt → Vel'Koz R Life Form Disintegration Ray)
- Watch out: Vel'Koz's basic attacks reach 350 units farther than Rell's (525 vs 175 attack range).

#### 2. Fizz (net +1.03)

- **0.70** untargetable: Playful makes Fizz untargetable, dodging Vel'Koz's Tectonic Disruption. Untargetable for 0.75 s; Tectonic Disruption takes 0.25 s to land, enough to react. (Fizz E Playful → Vel'Koz E Tectonic Disruption)
- **0.33** untargetable: Playful makes Fizz untargetable, dodging Vel'Koz's Life Form Disintegration Ray. Untargetable for 0.75 s; Life Form Disintegration Ray lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. (Fizz E Playful → Vel'Koz R Life Form Disintegration Ray)
- **0.28** interrupt: Chum the Waters's airborne interrupts Vel'Koz's Life Form Disintegration Ray (normal channel). Chum the Waters must land during the channel. (Fizz R Chum the Waters → Vel'Koz R Life Form Disintegration Ray)
- Watch out: Vel'Koz's basic attacks reach 350 units farther than Fizz's (525 vs 175 attack range).

#### 3. Braum (net +0.90)

- **0.42** projectile block: Unbreakable blocks Vel'Koz's Plasma Fission, a projectile. Unbreakable for 4 s, long enough to use ahead of Plasma Fission. (Braum E Unbreakable → Vel'Koz Q Plasma Fission)
- **0.35** projectile block: Unbreakable blocks part of Vel'Koz's Tectonic Disruption, a projectile. Unbreakable for 4 s, long enough to use ahead of Tectonic Disruption. Only part of the ability is a projectile. While the effect is fully prevented by blocking the missile (e.g. with Unbreakable and Wind Wall), the missile may not be destroyed visually. The area of effect indicator appears at the end of the cast time.
  - It will persist even if the cast cancels (e.g. Vel'Koz dies before cast time completes) despite the projectile not firing. (Braum E Unbreakable → Vel'Koz E Tectonic Disruption)
- **0.28** interrupt: Concussive Blows's stun interrupts Vel'Koz's Life Form Disintegration Ray (normal channel). Concussive Blows must land during the channel. (Braum I Concussive Blows → Vel'Koz R Life Form Disintegration Ray)
- Watch out: Vel'Koz's basic attacks reach 400 units farther than Braum's (525 vs 125 attack range).

#### 4. Maokai (net +0.88)

- **0.70** untargetable: Twisted Advance makes Maokai untargetable, dodging Vel'Koz's Tectonic Disruption. Untargetable for 1.4 s; Tectonic Disruption takes 0.25 s to land, enough to react. (Maokai W Twisted Advance → Vel'Koz E Tectonic Disruption)
- **0.33** untargetable: Twisted Advance makes Maokai untargetable, dodging Vel'Koz's Life Form Disintegration Ray. Untargetable for 1.4 s; Life Form Disintegration Ray lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. (Maokai W Twisted Advance → Vel'Koz R Life Form Disintegration Ray)
- **0.28** interrupt: Bramble Smash's airborne interrupts Vel'Koz's Life Form Disintegration Ray (normal channel). Bramble Smash must land during the channel. (Maokai Q Bramble Smash → Vel'Koz R Life Form Disintegration Ray)
- Watch out: Vel'Koz's basic attacks reach 400 units farther than Maokai's (525 vs 125 attack range).

#### 5. Yasuo (net +0.87)

- **0.29** projectile block: Wind Wall blocks Vel'Koz's Plasma Fission, a projectile. Wind Wall for 4 s, long enough to use ahead of Plasma Fission. (Yasuo W Wind Wall → Vel'Koz Q Plasma Fission)
- **0.28** interrupt: Last Breath's airborne interrupts Vel'Koz's Life Form Disintegration Ray (normal channel). Last Breath must land during the channel. (Yasuo R Last Breath → Vel'Koz R Life Form Disintegration Ray)
- **0.28** interrupt: Steel Tempest's airborne interrupts Vel'Koz's Life Form Disintegration Ray (normal channel). Steel Tempest must land during the channel. (Yasuo Q Steel Tempest → Vel'Koz R Life Form Disintegration Ray)
- Watch out: Vel'Koz's basic attacks reach 350 units farther than Yasuo's (525 vs 175 attack range).

#### 6. Rek'Sai (net +0.85)

- **0.55** untargetable: Void Rush makes Rek'Sai untargetable, dodging Vel'Koz's Life Form Disintegration Ray. Untargetable for 1.5 s, long enough to use ahead of Life Form Disintegration Ray. (Rek'Sai R Void Rush → Vel'Koz R Life Form Disintegration Ray)
- **0.33** untargetable: Void Rush makes Rek'Sai untargetable, dodging Vel'Koz's Tectonic Disruption. Untargetable for 1.5 s, long enough to use ahead of Tectonic Disruption. (Rek'Sai R Void Rush → Vel'Koz E Tectonic Disruption)
- **0.28** interrupt: Unburrow's airborne interrupts Vel'Koz's Life Form Disintegration Ray (normal channel). Unburrow must land during the channel. (Rek'Sai W Unburrow → Vel'Koz R Life Form Disintegration Ray)
- Watch out: Vel'Koz's basic attacks reach 350 units farther than Rek'Sai's (525 vs 175 attack range).

#### 7. Bard (net +0.79)

- **0.55** untargetable: Tempered Fate makes Bard untargetable, dodging Vel'Koz's Life Form Disintegration Ray. Untargetable for 2.5 s, long enough to use ahead of Life Form Disintegration Ray. (Bard R Tempered Fate → Vel'Koz R Life Form Disintegration Ray)
- **0.33** untargetable: Tempered Fate makes Bard untargetable, dodging Vel'Koz's Tectonic Disruption. Untargetable for 2.5 s, long enough to use ahead of Tectonic Disruption. (Bard R Tempered Fate → Vel'Koz E Tectonic Disruption)
- **0.28** interrupt: Tempered Fate's stasis interrupts Vel'Koz's Life Form Disintegration Ray (normal channel). Tempered Fate must land during the channel. (Bard R Tempered Fate → Vel'Koz R Life Form Disintegration Ray)

#### 8. Lissandra (net +0.79)

- **0.55** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Vel'Koz's Life Form Disintegration Ray. Untargetable for 2.5 s, long enough to use ahead of Life Form Disintegration Ray. (Lissandra R Frozen Tomb → Vel'Koz R Life Form Disintegration Ray)
- **0.33** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Vel'Koz's Tectonic Disruption. Untargetable for 2.5 s, long enough to use ahead of Tectonic Disruption. (Lissandra R Frozen Tomb → Vel'Koz E Tectonic Disruption)
- **0.28** interrupt: Frozen Tomb's stun interrupts Vel'Koz's Life Form Disintegration Ray (normal channel). Frozen Tomb must land during the channel. (Lissandra R Frozen Tomb → Vel'Koz R Life Form Disintegration Ray)

#### 9. Zaahen (net +0.78)

- **0.33** cc immunity: Grim Deliverance makes Zaahen immune to Vel'Koz's Tectonic Disruption (airborne, stun). Immune for ?; Tectonic Disruption takes 0.25 s to land, enough to react. (Zaahen R Grim Deliverance → Vel'Koz E Tectonic Disruption)
- **0.28** interrupt: Dreaded Return's airborne interrupts Vel'Koz's Life Form Disintegration Ray (normal channel). Dreaded Return must land during the channel. (Zaahen W Dreaded Return → Vel'Koz R Life Form Disintegration Ray)
- **0.28** interrupt: The Darkin Glaive's airborne interrupts Vel'Koz's Life Form Disintegration Ray (normal channel). The Darkin Glaive must land during the channel. (Zaahen Q The Darkin Glaive → Vel'Koz R Life Form Disintegration Ray)
- Watch out: Vel'Koz's basic attacks reach 350 units farther than Zaahen's (525 vs 175 attack range).

#### 10. K'Sante (net +0.78)

- **0.28** interrupt: All Out's airborne interrupts Vel'Koz's Life Form Disintegration Ray (normal channel). All Out must land during the channel. (K'Sante R All Out → Vel'Koz R Life Form Disintegration Ray)
- **0.28** interrupt: Ntofo Strikes's airborne interrupts Vel'Koz's Life Form Disintegration Ray (normal channel). Ntofo Strikes must land during the channel. (K'Sante Q Ntofo Strikes → Vel'Koz R Life Form Disintegration Ray)
- **0.28** interrupt: Path Maker's airborne interrupts Vel'Koz's Life Form Disintegration Ray (normal channel). Path Maker must land during the channel. (K'Sante W Path Maker → Vel'Koz R Life Form Disintegration Ray)
- Watch out: Vel'Koz's basic attacks reach 375 units farther than K'Sante's (525 vs 150 attack range).

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Rell | +1.24 | 1.40 | 0.16 |  |
| 2 | Fizz | +1.03 | 1.15 | 0.12 |  |
| 3 | Braum | +0.90 | 1.17 | 0.27 | projectile block (Unbreakable) |
| 4 | Maokai | +0.88 | 1.15 | 0.27 |  |
| 5 | Yasuo | +0.87 | 1.03 | 0.16 |  |
| 6 | Rek'Sai | +0.85 | 1.01 | 0.16 |  |
| 7 | Bard | +0.79 | 0.79 | 0.00 |  |
| 8 | Lissandra | +0.79 | 0.79 | 0.00 |  |
| 9 | Zaahen | +0.78 | 0.94 | 0.16 |  |
| 10 | K'Sante | +0.78 | 0.91 | 0.13 |  |
| 11 | Nocturne | +0.71 | 0.98 | 0.27 |  |
| 12 | Camille | +0.71 | 0.84 | 0.13 |  |
| 13 | Lulu | +0.69 | 0.69 | 0.00 |  |
| 14 | Kled | +0.65 | 0.74 | 0.09 |  |
| 15 | Anivia | +0.65 | 0.65 | 0.00 |  |
| 16 | Heimerdinger | +0.65 | 0.65 | 0.00 |  |
| 17 | Milio | +0.65 | 0.65 | 0.00 |  |
| 18 | Vladimir | +0.64 | 0.82 | 0.18 |  |
| 19 | Xayah | +0.64 | 0.64 | 0.00 |  |
| 20 | Alistar | +0.63 | 0.90 | 0.27 |  |
| 21 | Udyr | +0.62 | 0.89 | 0.27 |  |
| 22 | Evelynn | +0.60 | 0.78 | 0.18 |  |
| 23 | Shaco | +0.60 | 0.78 | 0.18 |  |
| 24 | Fiora | +0.57 | 0.82 | 0.25 |  |
| 25 | Sejuani | +0.57 | 0.82 | 0.25 |  |
| 26 | Malzahar | +0.56 | 0.96 | 0.40 |  |
| 27 | Gnar | +0.56 | 0.56 | 0.00 |  |
| 28 | Tristana | +0.56 | 0.56 | 0.00 |  |
| 29 | Viktor | +0.56 | 0.56 | 0.00 |  |
| 30 | Kayle | +0.55 | 0.55 | 0.00 |  |
| 31 | Morgana | +0.53 | 0.63 | 0.10 |  |
| 32 | Thresh | +0.53 | 0.56 | 0.03 |  |
| 33 | Nami | +0.52 | 0.52 | 0.00 |  |
| 34 | Yone | +0.51 | 0.63 | 0.12 |  |
| 35 | Renata Glasc | +0.51 | 0.51 | 0.00 |  |
| 36 | Sivir | +0.51 | 0.51 | 0.00 |  |
| 37 | Seraphine | +0.50 | 0.50 | 0.00 |  |
| 38 | Aurora | +0.48 | 0.48 | 0.00 |  |
| 39 | Xin Zhao | +0.45 | 0.68 | 0.23 |  |
| 40 | Urgot | +0.44 | 0.56 | 0.12 |  |
| 41 | Rakan | +0.44 | 0.54 | 0.10 |  |
| 42 | Aurelion Sol | +0.44 | 0.52 | 0.08 |  |
| 43 | Samira | +0.44 | 0.44 | 0.00 |  |
| 44 | Gwen | +0.43 | 0.68 | 0.25 |  |
| 45 | Ornn | +0.43 | 0.59 | 0.16 |  |
| 46 | Ashe | +0.42 | 0.42 | 0.00 |  |
| 47 | Mel | +0.42 | 0.42 | 0.00 |  |
| 48 | Yuumi | +0.39 | 0.87 | 0.48 |  |
| 49 | Annie | +0.39 | 0.39 | 0.00 |  |
| 50 | Kalista | +0.39 | 0.39 | 0.00 |  |
| 51 | Riven | +0.38 | 0.56 | 0.18 |  |
| 52 | Master Yi | +0.37 | 0.83 | 0.46 |  |
| 53 | Teemo | +0.35 | 0.35 | 0.00 |  |
| 54 | Vex | +0.35 | 0.35 | 0.00 |  |
| 55 | Sett | +0.33 | 0.60 | 0.27 |  |
| 56 | Nilah | +0.33 | 0.53 | 0.20 |  |
| 57 | Blitzcrank | +0.31 | 0.84 | 0.53 |  |
| 58 | Taliyah | +0.30 | 0.78 | 0.48 |  |
| 59 | Rammus | +0.29 | 0.83 | 0.54 |  |
| 60 | Leona | +0.29 | 0.56 | 0.27 |  |
| 61 | Zed | +0.29 | 0.47 | 0.18 |  |
| 62 | Ahri | +0.28 | 0.28 | 0.00 |  |
| 63 | Brand | +0.28 | 0.28 | 0.00 |  |
| 64 | Cassiopeia | +0.28 | 0.28 | 0.00 |  |
| 65 | Draven | +0.28 | 0.28 | 0.00 |  |
| 66 | Elise | +0.28 | 0.28 | 0.00 |  |
| 67 | Hwei | +0.28 | 0.28 | 0.00 |  |
| 68 | Jayce | +0.28 | 0.28 | 0.00 |  |
| 69 | Kennen | +0.28 | 0.28 | 0.00 |  |
| 70 | Orianna | +0.28 | 0.28 | 0.00 |  |
| 71 | Soraka | +0.28 | 0.28 | 0.00 |  |
| 72 | Swain | +0.28 | 0.28 | 0.00 |  |
| 73 | Syndra | +0.28 | 0.28 | 0.00 |  |
| 74 | Vayne | +0.28 | 0.28 | 0.00 |  |
| 75 | Veigar | +0.28 | 0.28 | 0.00 |  |
| 76 | Ziggs | +0.28 | 0.28 | 0.00 |  |
| 77 | Zilean | +0.28 | 0.28 | 0.00 |  |
| 78 | Zoe | +0.28 | 0.28 | 0.00 |  |
| 79 | Viego | +0.27 | 0.60 | 0.33 |  |
| 80 | Azir | +0.26 | 0.26 | 0.00 |  |
| 81 | Neeko | +0.26 | 0.26 | 0.00 |  |
| 82 | Zyra | +0.26 | 0.26 | 0.00 |  |
| 83 | Amumu | +0.25 | 0.52 | 0.27 |  |
| 84 | Pyke | +0.24 | 0.56 | 0.32 |  |
| 85 | Sona | +0.24 | 0.24 | 0.00 |  |
| 86 | Sion | +0.21 | 0.81 | 0.60 |  |
| 87 | Malphite | +0.19 | 0.46 | 0.27 |  |
| 88 | Volibear | +0.18 | 0.35 | 0.17 |  |
| 89 | Jarvan IV | +0.18 | 0.30 | 0.12 |  |
| 90 | Kayn | +0.17 | 0.78 | 0.61 |  |
| 91 | Sylas | +0.16 | 0.28 | 0.12 |  |
| 92 | Jax | +0.15 | 0.42 | 0.27 |  |
| 93 | Briar | +0.15 | 0.28 | 0.13 |  |
| 94 | Gragas | +0.13 | 0.56 | 0.43 |  |
| 95 | Zac | +0.12 | 0.82 | 0.70 |  |
| 96 | Janna | +0.12 | 0.52 | 0.40 |  |
| 97 | Hecarim | +0.12 | 0.28 | 0.16 |  |
| 98 | Senna | +0.12 | 0.12 | 0.00 |  |
| 99 | Tahm Kench | +0.11 | 0.84 | 0.73 |  |
| 100 | Fiddlesticks | +0.11 | 0.56 | 0.45 |  |
| 101 | Bel'Veth | +0.11 | 0.28 | 0.17 |  |
| 102 | Rengar | +0.10 | 0.63 | 0.53 |  |
| 103 | Lee Sin | +0.10 | 0.28 | 0.18 |  |
| 104 | Wukong | +0.10 | 0.26 | 0.16 |  |
| 105 | Lillia | +0.10 | 0.23 | 0.13 |  |
| 106 | Garen | +0.09 | 0.56 | 0.47 |  |
| 107 | Quinn | +0.09 | 0.28 | 0.19 |  |
| 108 | Aphelios | +0.09 | 0.09 | 0.00 |  |
| 109 | Shyvana | +0.07 | 0.32 | 0.25 |  |
| 110 | Irelia | +0.06 | 0.28 | 0.22 |  |
| 111 | Ambessa | +0.06 | 0.24 | 0.18 |  |
| 112 | Aatrox | +0.05 | 0.28 | 0.23 |  |
| 113 | Nautilus | +0.05 | 0.28 | 0.23 |  |
| 114 | Qiyana | +0.05 | 0.22 | 0.17 |  |
| 115 | Warwick | +0.03 | 0.86 | 0.83 |  |
| 116 | Cho'Gath | +0.03 | 0.56 | 0.53 |  |
| 117 | Diana | +0.03 | 0.28 | 0.25 |  |
| 118 | Kassadin | +0.03 | 0.28 | 0.25 |  |
| 119 | Vi | +0.02 | 0.58 | 0.56 |  |
| 120 | Renekton | +0.01 | 0.28 | 0.27 |  |
| 121 | Galio | 0.00 | 0.76 | 0.76 |  |
| 122 | Gangplank | 0.00 | 0.53 | 0.53 |  |
| 123 | Corki | 0.00 | 0.00 | 0.00 |  |
| 124 | Ezreal | 0.00 | 0.00 | 0.00 |  |
| 125 | Jinx | 0.00 | 0.00 | 0.00 |  |
| 126 | Kai'Sa | 0.00 | 0.00 | 0.00 |  |
| 127 | Karma | 0.00 | 0.00 | 0.00 |  |
| 128 | Kindred | 0.00 | 0.00 | 0.00 |  |
| 129 | Kog'Maw | 0.00 | 0.00 | 0.00 |  |
| 130 | LeBlanc | 0.00 | 0.00 | 0.00 |  |
| 131 | Lux | 0.00 | 0.00 | 0.00 |  |
| 132 | Nidalee | 0.00 | 0.00 | 0.00 |  |
| 133 | Smolder | 0.00 | 0.00 | 0.00 |  |
| 134 | Twitch | 0.00 | 0.00 | 0.00 |  |
| 135 | Yunara | 0.00 | 0.00 | 0.00 |  |
| 136 | Zeri | 0.00 | 0.00 | 0.00 |  |
| 137 | Xerath | -0.04 | 0.28 | 0.32 |  |
| 138 | Graves | -0.04 | 0.00 | 0.04 |  |
| 139 | Caitlyn | -0.06 | 0.22 | 0.28 |  |
| 140 | Twisted Fate | -0.07 | 0.28 | 0.35 |  |
| 141 | Shen | -0.08 | 0.55 | 0.63 |  |
| 142 | Varus | -0.11 | 0.00 | 0.11 |  |
| 143 | Olaf | -0.12 | 0.41 | 0.53 |  |
| 144 | Mordekaiser | -0.13 | 0.34 | 0.47 |  |
| 145 | Skarner | -0.14 | 0.36 | 0.50 |  |
| 146 | Ivern | -0.15 | 0.00 | 0.15 |  |
| 147 | Akali | -0.18 | 0.00 | 0.18 |  |
| 148 | Ekko | -0.18 | 0.00 | 0.18 |  |
| 149 | Talon | -0.18 | 0.00 | 0.18 |  |
| 150 | Darius | -0.19 | 0.28 | 0.47 |  |
| 151 | Trundle | -0.19 | 0.28 | 0.47 |  |
| 152 | Yorick | -0.19 | 0.28 | 0.47 |  |
| 153 | Illaoi | -0.20 | 0.07 | 0.27 |  |
| 154 | Taric | -0.22 | 0.28 | 0.50 |  |
| 155 | Poppy | -0.23 | 0.24 | 0.47 |  |
| 156 | Tryndamere | -0.23 | 0.00 | 0.23 |  |
| 157 | Pantheon | -0.25 | 0.41 | 0.66 |  |
| 158 | Singed | -0.25 | 0.28 | 0.53 |  |
| 159 | Nasus | -0.26 | 0.27 | 0.53 |  |
| 160 | Kha'Zix | -0.27 | 0.00 | 0.27 |  |
| 161 | Locke | -0.27 | 0.00 | 0.27 |  |
| 162 | Akshan | -0.28 | 0.00 | 0.28 |  |
| 163 | Jhin | -0.28 | 0.00 | 0.28 |  |
| 164 | Lucian | -0.28 | 0.00 | 0.28 |  |
| 165 | Miss Fortune | -0.28 | 0.00 | 0.28 |  |
| 166 | Ryze | -0.35 | 0.00 | 0.35 |  |
| 167 | Karthus | -0.38 | 0.00 | 0.38 |  |
| 168 | Dr. Mundo | -0.53 | 0.00 | 0.53 |  |
| 169 | Rumble | -0.53 | 0.00 | 0.53 |  |
| 170 | Katarina | -0.55 | 0.00 | 0.55 |  |
| 171 | Naafiri | -0.58 | 0.00 | 0.58 |  |
| 172 | Nunu & Willump | -0.64 | 0.38 | 1.02 |  |

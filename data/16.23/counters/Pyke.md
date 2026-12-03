# Counters to Pyke (patch 26.23)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Pyke: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Pyke wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Pyke --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Rengar | +0.91 | +1.00 | +1.00 | +1.00 | +0.45 | +1.00 | +0.94 |
| 2 | Ambessa | +0.90 | +1.00 | +1.00 | +1.00 | +0.43 | – | +0.98 |
| 3 | Fiora | +0.90 | +1.00 | +1.00 | +1.00 | +0.35 | +1.00 | +1.00 |
| 4 | Graves | +0.90 | +1.00 | +1.00 | +1.00 | +0.71 | +1.00 | −0.17 |
| 5 | Nilah | +0.89 | +1.00 | +1.00 | +1.00 | +0.70 | – | −0.09 |
| 6 | Sion | +0.89 | +1.00 | +1.00 | +1.00 | +0.39 | +1.00 | +0.57 |
| 7 | Sylas | +0.88 | +1.00 | +1.00 | +1.00 | +0.39 | – | +0.72 |
| 8 | Vel'Koz | +0.88 | +1.00 | +1.00 | +1.00 | +0.37 | +1.00 | +0.54 |
| 9 | Kog'Maw | +0.88 | +1.00 | +1.00 | +1.00 | +0.44 | +1.00 | +0.32 |
| 10 | Riven | +0.88 | +1.00 | +1.00 | +1.00 | +0.35 | – | +0.81 |
| 11 | Viego | +0.88 | +1.00 | +1.00 | +1.00 | +0.21 | +1.00 | +0.99 |
| 12 | Malphite | +0.88 | +1.00 | +1.00 | +1.00 | +0.31 | – | +0.91 |
| 13 | Yunara | +0.88 | +1.00 | +1.00 | +1.00 | +0.48 | +1.00 | +0.15 |
| 14 | Ashe | +0.88 | +1.00 | +1.00 | +1.00 | +0.40 | +1.00 | +0.38 |
| 15 | Miss Fortune | +0.88 | +1.00 | +1.00 | +1.00 | +0.36 | +1.00 | +0.52 |
| 16 | Poppy | +0.88 | +1.00 | +1.00 | +1.00 | +0.35 | +1.00 | +0.51 |
| 17 | Shyvana | +0.88 | +1.00 | +1.00 | +1.00 | +0.21 | +1.00 | +0.94 |
| 18 | Teemo | +0.88 | +1.00 | +1.00 | +1.00 | +0.37 | +1.00 | +0.44 |
| 19 | Jayce | +0.88 | +1.00 | +1.00 | +1.00 | +0.38 | – | +0.64 |
| 20 | Heimerdinger | +0.87 | +1.00 | +1.00 | +1.00 | +0.49 | +1.00 | +0.03 |
| 21 | Kled | +0.87 | +1.00 | +1.00 | +1.00 | +0.26 | +1.00 | +0.70 |
| 22 | Kayle | +0.87 | +1.00 | +1.00 | +1.00 | +0.51 | +1.00 | −0.06 |
| 23 | Cassiopeia | +0.87 | +1.00 | +1.00 | +1.00 | +0.45 | +1.00 | +0.06 |
| 24 | Neeko | +0.87 | +1.00 | +1.00 | +1.00 | +0.45 | +1.00 | +0.00 |
| 25 | Smolder | +0.87 | +1.00 | +1.00 | +1.00 | +0.44 | +1.00 | +0.03 |
| 26 | Lucian | +0.87 | +1.00 | +1.00 | +1.00 | +0.30 | +1.00 | +0.41 |
| 27 | Yorick | +0.87 | +1.00 | +1.00 | +1.00 | +0.20 | – | +0.98 |
| 28 | Akshan | +0.87 | +1.00 | +1.00 | +1.00 | +0.39 | +1.00 | +0.14 |
| 29 | Thresh | +0.87 | +1.00 | +1.00 | +1.00 | +0.43 | +1.00 | +0.01 |
| 30 | Kindred | +0.86 | +1.00 | +1.00 | +1.00 | +0.26 | +1.00 | +0.48 |
| 31 | Jarvan IV | +0.86 | +1.00 | +1.00 | +1.00 | +0.23 | – | +0.86 |
| 32 | Mel | +0.86 | +1.00 | +1.00 | +1.00 | +0.39 | +1.00 | +0.09 |
| 33 | Kalista | +0.86 | +1.00 | +1.00 | +1.00 | +0.43 | +1.00 | −0.03 |
| 34 | Nasus | +0.86 | +1.00 | +1.00 | +1.00 | +0.09 | +1.00 | +0.97 |
| 35 | Zed | +0.86 | +1.00 | +1.00 | +1.00 | +0.09 | +1.00 | +0.94 |
| 36 | Tryndamere | +0.86 | +1.00 | +1.00 | +1.00 | +0.12 | +1.00 | +0.79 |
| 37 | Milio | +0.86 | +1.00 | +1.00 | +1.00 | +0.41 | +1.00 | −0.09 |
| 38 | Warwick | +0.86 | +1.00 | +1.00 | +1.00 | +0.28 | – | +0.59 |
| 39 | Gwen | +0.86 | +1.00 | +1.00 | +1.00 | +0.26 | – | +0.66 |
| 40 | Udyr | +0.86 | +1.00 | +1.00 | +1.00 | +0.05 | +1.00 | +0.96 |
| 41 | Ziggs | +0.85 | +1.00 | +1.00 | +1.00 | +0.29 | +1.00 | +0.23 |
| 42 | Rakan | +0.85 | +1.00 | +1.00 | +1.00 | +0.15 | +1.00 | +0.63 |
| 43 | Xayah | +0.85 | +1.00 | +1.00 | +1.00 | +0.37 | +1.00 | −0.03 |
| 44 | Maokai | +0.85 | +1.00 | +1.00 | +1.00 | +0.38 | – | +0.24 |
| 45 | Hecarim | +0.85 | +1.00 | +1.00 | +1.00 | +0.15 | +1.00 | +0.64 |
| 46 | Pantheon | +0.85 | +1.00 | +1.00 | +1.00 | +0.25 | +1.00 | +0.32 |
| 47 | Diana | +0.85 | +1.00 | +1.00 | +1.00 | +0.23 | +1.00 | +0.40 |
| 48 | Gnar | +0.85 | +1.00 | +1.00 | +1.00 | +0.40 | +1.00 | −0.14 |
| 49 | Bel'Veth | +0.85 | +1.00 | +1.00 | +1.00 | +0.46 | – | −0.02 |
| 50 | Rell | +0.85 | +1.00 | +1.00 | +1.00 | +0.17 | +1.00 | +0.54 |
| 51 | Master Yi | +0.85 | +1.00 | +1.00 | +1.00 | +0.10 | +1.00 | +0.76 |
| 52 | Sona | +0.85 | +1.00 | +1.00 | +1.00 | +0.21 | +1.00 | +0.40 |
| 53 | Aphelios | +0.85 | +1.00 | +1.00 | +1.00 | +0.34 | +1.00 | −0.02 |
| 54 | Naafiri | +0.85 | +1.00 | +1.00 | +1.00 | +0.17 | – | +0.79 |
| 55 | Yasuo | +0.85 | +1.00 | +1.00 | +1.00 | +0.17 | +1.00 | +0.50 |
| 56 | Zeri | +0.85 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | +0.94 |
| 57 | Jax | +0.85 | +1.00 | +1.00 | +1.00 | +0.09 | +1.00 | +0.69 |
| 58 | Twitch | +0.85 | +1.00 | +1.00 | +1.00 | +0.33 | +1.00 | −0.02 |
| 59 | Vayne | +0.85 | +1.00 | +1.00 | +1.00 | +0.24 | +1.00 | +0.24 |
| 60 | Senna | +0.85 | +1.00 | +1.00 | +1.00 | +0.28 | +1.00 | +0.09 |
| 61 | Nocturne | +0.85 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | +0.95 |
| 62 | Trundle | +0.85 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | +0.93 |
| 63 | Lee Sin | +0.84 | +1.00 | +1.00 | +1.00 | +0.09 | +1.00 | +0.63 |
| 64 | Camille | +0.84 | +1.00 | +1.00 | +1.00 | +0.07 | – | +0.98 |
| 65 | Janna | +0.84 | +1.00 | +1.00 | +1.00 | +0.30 | +1.00 | −0.03 |
| 66 | Orianna | +0.84 | +1.00 | +1.00 | +1.00 | +0.29 | +1.00 | +0.00 |
| 67 | Zaahen | +0.84 | +1.00 | +1.00 | +1.00 | +0.23 | +1.00 | +0.17 |
| 68 | Sivir | +0.84 | +1.00 | +1.00 | +1.00 | +0.22 | +1.00 | +0.19 |
| 69 | Aurora | +0.84 | +1.00 | +1.00 | +1.00 | +0.20 | +1.00 | +0.23 |
| 70 | Lux | +0.84 | +1.00 | +1.00 | +1.00 | +0.26 | +1.00 | +0.05 |
| 71 | Dr. Mundo | +0.84 | +1.00 | +1.00 | +1.00 | +0.11 | +1.00 | +0.49 |
| 72 | Gangplank | +0.84 | +1.00 | +1.00 | +1.00 | +0.24 | +1.00 | +0.10 |
| 73 | Lulu | +0.84 | +1.00 | +1.00 | +1.00 | +0.28 | +1.00 | −0.03 |
| 74 | Jhin | +0.84 | +1.00 | +1.00 | +1.00 | +0.28 | +1.00 | −0.03 |
| 75 | Garen | +0.84 | +1.00 | +1.00 | +1.00 | +0.34 | – | +0.10 |
| 76 | Xin Zhao | +0.84 | +1.00 | +1.00 | +1.00 | +0.21 | +1.00 | +0.13 |
| 77 | Veigar | +0.84 | +1.00 | +1.00 | +1.00 | +0.26 | +1.00 | −0.03 |
| 78 | Varus | +0.84 | +1.00 | +1.00 | +1.00 | +0.25 | +1.00 | −0.01 |
| 79 | Nautilus | +0.84 | +1.00 | +1.00 | +1.00 | +0.23 | – | +0.36 |
| 80 | Rumble | +0.84 | +1.00 | +1.00 | +1.00 | +0.12 | +1.00 | +0.36 |
| 81 | Kha'Zix | +0.84 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.80 |
| 82 | Draven | +0.84 | +1.00 | +1.00 | +1.00 | +0.22 | +1.00 | +0.03 |
| 83 | Karma | +0.83 | +1.00 | +1.00 | +1.00 | +0.22 | +1.00 | +0.02 |
| 84 | Annie | +0.83 | +1.00 | +1.00 | +1.00 | +0.15 | +1.00 | +0.23 |
| 85 | Morgana | +0.83 | +1.00 | +1.00 | +1.00 | +0.27 | +1.00 | −0.12 |
| 86 | Corki | +0.83 | +1.00 | +1.00 | +1.00 | +0.25 | +1.00 | −0.08 |
| 87 | Illaoi | +0.83 | +1.00 | +1.00 | +1.00 | +0.19 | +1.00 | +0.11 |
| 88 | Kassadin | +0.83 | +1.00 | +1.00 | +1.00 | +0.12 | – | +0.66 |
| 89 | Tristana | +0.83 | +1.00 | +1.00 | +1.00 | +0.21 | +1.00 | +0.05 |
| 90 | Brand | +0.83 | +1.00 | +1.00 | +1.00 | +0.22 | +1.00 | −0.01 |
| 91 | Urgot | +0.83 | +1.00 | +1.00 | +1.00 | +0.30 | +1.00 | −0.26 |
| 92 | Kennen | +0.83 | +1.00 | +1.00 | +1.00 | +0.19 | +1.00 | +0.06 |
| 93 | Lillia | +0.83 | +1.00 | +1.00 | +1.00 | +0.09 | +1.00 | +0.36 |
| 94 | Zyra | +0.83 | +1.00 | +1.00 | +1.00 | +0.20 | +1.00 | +0.01 |
| 95 | Volibear | +0.83 | +1.00 | +1.00 | +1.00 | +0.04 | – | +0.81 |
| 96 | Amumu | +0.83 | +1.00 | +1.00 | +1.00 | +0.14 | – | +0.53 |
| 97 | Swain | +0.83 | +1.00 | +1.00 | +1.00 | +0.20 | +1.00 | −0.00 |
| 98 | Irelia | +0.83 | +1.00 | +1.00 | +1.00 | +0.19 | – | +0.37 |
| 99 | Ornn | +0.83 | +1.00 | +1.00 | +1.00 | +0.30 | – | +0.02 |
| 100 | Nunu & Willump | +0.83 | +1.00 | +1.00 | +1.00 | +0.17 | +1.00 | +0.05 |
| 101 | Aatrox | +0.83 | +1.00 | +1.00 | +1.00 | +0.18 | +1.00 | +0.01 |
| 102 | Lissandra | +0.83 | +1.00 | +1.00 | +1.00 | +0.22 | +1.00 | −0.10 |
| 103 | Mordekaiser | +0.83 | +1.00 | +1.00 | +1.00 | +0.16 | – | +0.41 |
| 104 | Tahm Kench | +0.83 | +1.00 | +1.00 | +1.00 | +0.22 | – | +0.24 |
| 105 | Wukong | +0.83 | +1.00 | +1.00 | +1.00 | +0.22 | – | +0.24 |
| 106 | Viktor | +0.83 | +1.00 | +1.00 | +1.00 | +0.19 | +1.00 | −0.02 |
| 107 | Ahri | +0.83 | +1.00 | +1.00 | +1.00 | +0.16 | +1.00 | +0.05 |
| 108 | Ryze | +0.83 | +1.00 | +1.00 | +1.00 | +0.22 | +1.00 | −0.14 |
| 109 | Kayn | +0.83 | +1.00 | +1.00 | +1.00 | +0.13 | – | +0.48 |
| 110 | Vex | +0.83 | +1.00 | +1.00 | +1.00 | +0.17 | +1.00 | +0.01 |
| 111 | Hwei | +0.83 | +1.00 | +1.00 | +1.00 | +0.18 | +1.00 | −0.03 |
| 112 | Shen | +0.82 | +1.00 | +1.00 | +1.00 | +0.13 | – | +0.46 |
| 113 | Samira | +0.82 | +1.00 | +1.00 | +1.00 | +0.17 | +1.00 | −0.04 |
| 114 | Yone | +0.82 | +1.00 | +1.00 | +1.00 | +0.16 | +1.00 | −0.00 |
| 115 | Twisted Fate | +0.82 | +1.00 | +1.00 | +1.00 | +0.27 | +1.00 | −0.35 |
| 116 | Ezreal | +0.82 | +1.00 | +1.00 | +1.00 | +0.15 | +1.00 | +0.00 |
| 117 | Azir | +0.82 | +1.00 | +1.00 | +1.00 | +0.13 | +1.00 | +0.06 |
| 118 | Nami | +0.82 | +1.00 | +1.00 | +1.00 | +0.15 | +1.00 | −0.01 |
| 119 | Soraka | +0.82 | +1.00 | +1.00 | +1.00 | +0.14 | +1.00 | +0.02 |
| 120 | Ivern | +0.82 | +1.00 | +1.00 | +1.00 | +0.13 | +1.00 | +0.04 |
| 121 | Zoe | +0.82 | +1.00 | +1.00 | +1.00 | +0.14 | +1.00 | +0.00 |
| 122 | Leona | +0.82 | +1.00 | +1.00 | +1.00 | +0.11 | – | +0.46 |
| 123 | K'Sante | +0.82 | +1.00 | +1.00 | +1.00 | +0.39 | – | −0.40 |
| 124 | Sejuani | +0.82 | +1.00 | +1.00 | +1.00 | +0.10 | – | +0.45 |
| 125 | Renekton | +0.82 | +1.00 | +1.00 | +1.00 | +0.10 | +1.00 | +0.08 |
| 126 | Fizz | +0.82 | +1.00 | +1.00 | +1.00 | +0.12 | – | +0.38 |
| 127 | Quinn | +0.82 | +1.00 | +1.00 | +1.00 | +0.14 | +1.00 | −0.04 |
| 128 | Sett | +0.82 | +1.00 | +1.00 | +1.00 | +0.10 | – | +0.41 |
| 129 | Elise | +0.82 | +1.00 | +1.00 | +1.00 | +0.11 | +0.99 | +0.01 |
| 130 | Zilean | +0.81 | +1.00 | +1.00 | +1.00 | +0.09 | +1.00 | +0.02 |
| 131 | Cho'Gath | +0.81 | +1.00 | +1.00 | +1.00 | +0.14 | +1.00 | −0.14 |
| 132 | Kai'Sa | +0.81 | +1.00 | +1.00 | +1.00 | +0.11 | +1.00 | −0.06 |
| 133 | Olaf | +0.81 | +1.00 | +1.00 | +1.00 | +0.09 | +1.00 | −0.02 |
| 134 | Darius | +0.81 | +1.00 | +1.00 | +1.00 | +0.09 | – | +0.34 |
| 135 | Bard | +0.81 | +1.00 | +1.00 | +1.00 | +0.10 | +1.00 | −0.11 |
| 136 | Syndra | +0.81 | +1.00 | +1.00 | +1.00 | +0.15 | +1.00 | −0.26 |
| 137 | Zac | +0.81 | +1.00 | +1.00 | +1.00 | +0.08 | – | +0.29 |
| 138 | Malzahar | +0.80 | +1.00 | +1.00 | +1.00 | +0.10 | +1.00 | −0.21 |
| 139 | Nidalee | +0.80 | +1.00 | +1.00 | +1.00 | +0.16 | +0.83 | −0.05 |
| 140 | Singed | +0.80 | +1.00 | +1.00 | +1.00 | +0.03 | +1.00 | −0.01 |
| 141 | Locke | +0.80 | +1.00 | +1.00 | +1.00 | +0.00 | – | +0.46 |
| 142 | Rammus | +0.80 | +1.00 | +1.00 | +1.00 | −0.12 | – | +0.78 |
| 143 | Qiyana | +0.80 | +1.00 | +1.00 | +1.00 | +0.04 | – | +0.30 |
| 144 | Ekko | +0.80 | +1.00 | +1.00 | +1.00 | +0.14 | – | −0.02 |
| 145 | Akali | +0.80 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | +0.03 |
| 146 | Talon | +0.80 | +1.00 | +1.00 | +1.00 | −0.01 | – | +0.40 |
| 147 | Vladimir | +0.80 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.07 |
| 148 | Rek'Sai | +0.79 | +1.00 | +1.00 | +1.00 | +0.08 | – | +0.03 |
| 149 | Taric | +0.79 | +1.00 | +1.00 | +1.00 | +0.04 | – | +0.14 |
| 150 | Alistar | +0.78 | +1.00 | +1.00 | +1.00 | +0.02 | – | +0.06 |
| 151 | Galio | +0.78 | +1.00 | +1.00 | +1.00 | +0.06 | – | −0.04 |
| 152 | Braum | +0.78 | +1.00 | +1.00 | +1.00 | +0.00 | – | +0.06 |
| 153 | Jinx | +0.78 | +0.96 | +0.84 | +1.00 | +0.25 | +1.00 | −0.11 |
| 154 | Skarner | +0.77 | +1.00 | +1.00 | +1.00 | −0.01 | – | −0.06 |
| 155 | Vi | +0.77 | +1.00 | +1.00 | +1.00 | −0.03 | – | −0.02 |
| 156 | Gragas | +0.73 | +1.00 | +0.71 | +1.00 | +0.01 | – | +0.59 |
| 157 | Karthus | +0.73 | +1.00 | +1.00 | +1.00 | +0.19 | +0.00 | −0.03 |
| 158 | Briar | +0.70 | +1.00 | +0.58 | +1.00 | +0.13 | – | +0.25 |
| 159 | Seraphine | +0.65 | +1.00 | +1.00 | +1.00 | +0.40 | −1.00 | −0.14 |
| 160 | Anivia | +0.60 | +0.23 | +0.95 | +1.00 | +0.06 | +0.93 | +0.10 |
| 161 | Caitlyn | +0.60 | +1.00 | +0.85 | +1.00 | +0.25 | −1.00 | −0.06 |
| 162 | Renata Glasc | +0.32 | +0.98 | −0.99 | +1.00 | +0.24 | +1.00 | −0.29 |
| 163 | LeBlanc | +0.30 | +1.00 | −1.00 | +1.00 | +0.04 | +1.00 | −0.05 |
| 164 | Fiddlesticks | +0.22 | +1.00 | +1.00 | −1.00 | +0.11 | −1.00 | +0.15 |
| 165 | Taliyah | −0.11 | +0.90 | −1.00 | −1.00 | +0.15 | +1.00 | −0.16 |
| 166 | Shaco | −0.16 | −1.00 | −1.00 | +1.00 | +0.20 | +1.00 | +0.21 |
| 167 | Yuumi | −0.26 | −1.00 | +1.00 | −1.00 | +0.20 | −0.89 | −0.03 |
| 168 | Xerath | −0.31 | −1.00 | −1.00 | +1.00 | +0.10 | −0.21 | −0.05 |
| 169 | Aurelion Sol | −0.70 | −1.00 | −1.00 | −1.00 | +0.02 | −0.04 | +0.01 |
| 170 | Blitzcrank | −0.74 | −1.00 | −1.00 | −1.00 | +0.19 | – | +0.18 |
| 171 | Evelynn | −0.74 | −1.00 | −1.00 | −1.00 | +0.10 | – | +0.36 |
| 172 | Katarina | −0.75 | −1.00 | −0.95 | −1.00 | −0.02 | – | +0.38 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Pyke's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Pyke's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Pyke` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Nocturne (net +1.76)

- **0.95** spell shield: Shroud of Darkness's spell shield blocks Pyke's Phantom Undertow. Spell shield for 1.5 s, long enough to use ahead of Phantom Undertow. A spell shield blocks only the first enemy ability that reaches it. (Nocturne W Shroud of Darkness → Pyke E Phantom Undertow)
- **0.90** spell shield: Shroud of Darkness's spell shield blocks Pyke's Death from Below. Spell shield for 1.5 s, long enough to use ahead of Death from Below. A spell shield blocks only the first enemy ability that reaches it. (Nocturne W Shroud of Darkness → Pyke R Death from Below)
- **0.56** spell shield: Shroud of Darkness's spell shield blocks Pyke's Bone Skewer. Spell shield for 1.5 s, long enough to use ahead of Bone Skewer. A spell shield blocks only the first enemy ability that reaches it. (Nocturne W Shroud of Darkness → Pyke Q Bone Skewer)

#### 2. Sivir (net +1.69)

- **0.90** spell shield: Spell Shield's spell shield blocks Pyke's Death from Below. Spell shield for 1.5 s, long enough to use ahead of Death from Below. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Pyke R Death from Below)
- **0.77** spell shield: Spell Shield's spell shield blocks Pyke's Phantom Undertow. Spell shield for 1.5 s, long enough to use ahead of Phantom Undertow. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Pyke E Phantom Undertow)
- **0.47** spell shield: Spell Shield's spell shield blocks Pyke's Bone Skewer. Spell shield for 1.5 s, long enough to use ahead of Bone Skewer. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Pyke Q Bone Skewer)

#### 3. Fizz (net +1.55)

- **0.90** untargetable: Playful makes Fizz untargetable, dodging Pyke's Death from Below. Untargetable for 0.75 s; Death from Below takes 0.5 s to land, enough to react. (Fizz E Playful → Pyke R Death from Below)
- **0.70** untargetable: Playful makes Fizz untargetable, dodging Pyke's Bone Skewer. Untargetable for 0.75 s; Bone Skewer takes 0.25 s to land, enough to react. (Fizz E Playful → Pyke Q Bone Skewer)
- **0.60** untargetable: Playful makes Fizz untargetable, dodging Pyke's Phantom Undertow. Untargetable for 0.75 s; Phantom Undertow lands within 0.18 s, faster than a 0.25 s reaction, so it needs prediction. (Fizz E Playful → Pyke E Phantom Undertow)

#### 4. Maokai (net +1.54)

- **0.90** untargetable: Twisted Advance makes Maokai untargetable, dodging Pyke's Death from Below. Untargetable for 1.4 s; Death from Below takes 0.5 s to land, enough to react. (Maokai W Twisted Advance → Pyke R Death from Below)
- **0.62** untargetable: Twisted Advance makes Maokai untargetable, dodging Pyke's Bone Skewer. Untargetable for 1.4 s; Bone Skewer takes 0.25 s to land, enough to react. (Maokai W Twisted Advance → Pyke Q Bone Skewer)
- **0.60** untargetable: Twisted Advance makes Maokai untargetable, dodging Pyke's Phantom Undertow. Untargetable for 1.4 s; Phantom Undertow lands within 0.18 s, faster than a 0.25 s reaction, so it needs prediction. (Maokai W Twisted Advance → Pyke E Phantom Undertow)

#### 5. Zaahen (net +1.51)

- **0.72** death prevention: Cultivation of War allows Zaahen to resurrect after fatal damage from Pyke's Death from Below. Cultivation of War lasts 4 s on a ? cooldown. Only after taking fatal damage. (Zaahen I Cultivation of War → Pyke R Death from Below)
- **0.32** cc immunity: Grim Deliverance makes Zaahen immune to Pyke's Bone Skewer (airborne, slow). Immune for ?; Bone Skewer takes 0.25 s to land, enough to react. (Zaahen R Grim Deliverance → Pyke Q Bone Skewer)
- **0.29** cc immunity: Grim Deliverance makes Zaahen immune to Pyke's Phantom Undertow (stun). Immune for ?; Phantom Undertow lands within 0.18 s, faster than a 0.25 s reaction, so it needs prediction. (Zaahen R Grim Deliverance → Pyke E Phantom Undertow)

#### 6. Kayle (net +1.49)

- **0.83** invulnerable: Divine Judgment makes Kayle invulnerable to Pyke's Death from Below. Invulnerable for 2.5 s, long enough to use ahead of Death from Below. (Kayle R Divine Judgment → Pyke R Death from Below)
- **0.67** death prevention: Pyke's Death from Below can't execute Kayle during Divine Judgment (invulnerable). Divine Judgment lasts 2.5 s on a 80 s cooldown. (Kayle R Divine Judgment → Pyke R Death from Below)
- **0.24** invulnerable: Divine Judgment makes Kayle invulnerable to Pyke's Phantom Undertow (its crowd control still applies). Invulnerable for 2.5 s, long enough to use ahead of Phantom Undertow. (Kayle R Divine Judgment → Pyke E Phantom Undertow)

#### 7. Braum (net +1.41)

- **1.00** projectile block: Unbreakable blocks Pyke's Phantom Undertow, a projectile. Unbreakable for 4 s, long enough to use ahead of Phantom Undertow. (Braum E Unbreakable → Pyke E Phantom Undertow)
- **0.35** projectile block: Unbreakable blocks part of Pyke's Bone Skewer, a projectile. Unbreakable for 4 s, long enough to use ahead of Bone Skewer. Only part of the ability is a projectile. Only the charged version of Bone Skewer will be intercepted. The following table refers for interactions while Pyke is locked out from the harpoon being in flight:
  - The lockout ends as soon as the missile fizzles from hitting a target or reaching maximum range, or being intercepted. (Braum E Unbreakable → Pyke Q Bone Skewer)
- **0.15** interrupt: Concussive Blows's stun interrupts Pyke's Bone Skewer (charge-up). Concussive Blows must land during the charge-up. Pyke can release Bone Skewer early instead of charging it fully. (Braum I Concussive Blows → Pyke Q Bone Skewer)

#### 8. Udyr (net +1.40)

- **1.00** cc immunity: Blazing Stampede makes Udyr immune to Pyke's Phantom Undertow (stun). Immune for 1.5 s, long enough to use ahead of Phantom Undertow. (Udyr E Blazing Stampede → Pyke E Phantom Undertow)
- **0.70** cc immunity: Blazing Stampede makes Udyr immune to Pyke's Bone Skewer (airborne, slow). Immune for 1.5 s, long enough to use ahead of Bone Skewer. (Udyr E Blazing Stampede → Pyke Q Bone Skewer)
- **0.18** interrupt: Blazing Stampede's stun interrupts Pyke's Bone Skewer (charge-up). Blazing Stampede must land during the charge-up. Pyke can release Bone Skewer early instead of charging it fully. (Udyr E Blazing Stampede → Pyke Q Bone Skewer)

#### 9. Bard (net +1.38)

- **0.83** untargetable: Tempered Fate makes Bard untargetable, dodging Pyke's Death from Below. Untargetable for 2.5 s, long enough to use ahead of Death from Below. (Bard R Tempered Fate → Pyke R Death from Below)
- **0.48** untargetable: Tempered Fate makes Bard untargetable, dodging Pyke's Phantom Undertow. Untargetable for 2.5 s, long enough to use ahead of Phantom Undertow. (Bard R Tempered Fate → Pyke E Phantom Undertow)
- **0.32** untargetable: Tempered Fate makes Bard untargetable, dodging Pyke's Bone Skewer. Untargetable for 2.5 s, long enough to use ahead of Bone Skewer. (Bard R Tempered Fate → Pyke Q Bone Skewer)

#### 10. Vladimir (net +1.37)

- **0.90** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Pyke's Death from Below. Untargetable for 2 s, long enough to use ahead of Death from Below. (Vladimir W Sanguine Pool → Pyke R Death from Below)
- **0.81** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Pyke's Phantom Undertow. Untargetable for 2 s, long enough to use ahead of Phantom Undertow. (Vladimir W Sanguine Pool → Pyke E Phantom Undertow)
- **0.49** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Pyke's Bone Skewer. Untargetable for 2 s, long enough to use ahead of Bone Skewer. (Vladimir W Sanguine Pool → Pyke Q Bone Skewer)
- Watch out: Bone Skewer's airborne interrupts Vladimir's Tides of Blood (charge-up).

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Nocturne | +1.76 | 1.76 | 0.00 |  |
| 2 | Sivir | +1.69 | 1.69 | 0.00 |  |
| 3 | Fizz | +1.55 | 1.55 | 0.00 |  |
| 4 | Maokai | +1.54 | 1.54 | 0.00 |  |
| 5 | Zaahen | +1.51 | 1.51 | 0.00 |  |
| 6 | Kayle | +1.49 | 1.49 | 0.00 |  |
| 7 | Braum | +1.41 | 1.41 | 0.00 | projectile block (Unbreakable) |
| 8 | Udyr | +1.40 | 1.40 | 0.00 |  |
| 9 | Bard | +1.38 | 1.38 | 0.00 |  |
| 10 | Vladimir | +1.37 | 1.54 | 0.17 |  |
| 11 | Fiora | +1.35 | 1.35 | 0.00 |  |
| 12 | Rek'Sai | +1.35 | 1.35 | 0.00 |  |
| 13 | Lissandra | +1.33 | 1.33 | 0.00 |  |
| 14 | Xin Zhao | +1.30 | 1.30 | 0.00 |  |
| 15 | Morgana | +1.29 | 1.29 | 0.00 |  |
| 16 | Xayah | +1.29 | 1.29 | 0.00 |  |
| 17 | Rengar | +1.27 | 1.27 | 0.00 |  |
| 18 | Gwen | +1.25 | 1.25 | 0.00 |  |
| 19 | Yasuo | +1.25 | 1.25 | 0.00 | projectile block (Wind Wall) |
| 20 | Evelynn | +1.21 | 1.21 | 0.00 |  |
| 21 | Shaco | +1.19 | 1.19 | 0.00 |  |
| 22 | Camille | +1.17 | 1.17 | 0.00 |  |
| 23 | Aurora | +1.16 | 1.16 | 0.00 |  |
| 24 | Zilean | +1.12 | 1.12 | 0.00 |  |
| 25 | Singed | +1.07 | 1.07 | 0.00 | grounding (Mega Adhesive), grounding (Mega Adhesive) |
| 26 | Zed | +0.97 | 0.97 | 0.00 |  |
| 27 | Hwei | +0.95 | 0.95 | 0.00 | dash stop (Grim Visage) |
| 28 | Cassiopeia | +0.93 | 0.93 | 0.00 | grounding (Miasma), grounding (Miasma) |
| 29 | Master Yi | +0.92 | 1.36 | 0.44 |  |
| 30 | Gangplank | +0.91 | 0.91 | 0.00 |  |
| 31 | Milio | +0.91 | 0.91 | 0.00 |  |
| 32 | Kled | +0.90 | 0.90 | 0.00 |  |
| 33 | Anivia | +0.87 | 0.87 | 0.00 |  |
| 34 | Kindred | +0.83 | 0.83 | 0.00 |  |
| 35 | Alistar | +0.82 | 0.82 | 0.00 |  |
| 36 | Vex | +0.80 | 0.80 | 0.00 | dash stop (Doom 'n Gloom) |
| 37 | Viktor | +0.80 | 0.80 | 0.00 | dash stop (Gravity Field) |
| 38 | Yuumi | +0.78 | 1.60 | 0.82 |  |
| 39 | Lulu | +0.76 | 0.76 | 0.00 |  |
| 40 | Samira | +0.72 | 0.72 | 0.00 | projectile block (Blade Whirl) |
| 41 | Kalista | +0.71 | 0.71 | 0.00 |  |
| 42 | Ahri | +0.70 | 0.70 | 0.00 | dash stop (Charm) |
| 43 | Mel | +0.70 | 0.70 | 0.00 | projectile block (Rebuttal) |
| 44 | Rell | +0.69 | 0.69 | 0.00 |  |
| 45 | Jinx | +0.68 | 0.68 | 0.00 | dash stop (Flame Chompers!) |
| 46 | Tryndamere | +0.67 | 0.67 | 0.00 |  |
| 47 | Veigar | +0.67 | 0.67 | 0.00 | dash stop (Event Horizon) |
| 48 | Garen | +0.65 | 0.65 | 0.00 |  |
| 49 | Olaf | +0.64 | 0.64 | 0.00 |  |
| 50 | Sion | +0.60 | 0.88 | 0.28 |  |
| 51 | Teemo | +0.59 | 0.59 | 0.00 |  |
| 52 | Yone | +0.53 | 0.53 | 0.00 |  |
| 53 | Renata Glasc | +0.52 | 0.52 | 0.00 |  |
| 54 | Malzahar | +0.50 | 1.30 | 0.80 |  |
| 55 | Heimerdinger | +0.50 | 0.50 | 0.00 |  |
| 56 | Gnar | +0.49 | 0.49 | 0.00 |  |
| 57 | Thresh | +0.49 | 0.49 | 0.00 |  |
| 58 | K'Sante | +0.48 | 0.48 | 0.00 |  |
| 59 | Elise | +0.43 | 0.43 | 0.00 |  |
| 60 | Vayne | +0.43 | 0.43 | 0.00 |  |
| 61 | Amumu | +0.41 | 0.41 | 0.00 |  |
| 62 | Blitzcrank | +0.41 | 0.41 | 0.00 |  |
| 63 | Nami | +0.41 | 0.41 | 0.00 |  |
| 64 | Nilah | +0.41 | 0.41 | 0.00 |  |
| 65 | Seraphine | +0.41 | 0.41 | 0.00 |  |
| 66 | Sejuani | +0.40 | 0.40 | 0.00 |  |
| 67 | Jax | +0.39 | 0.39 | 0.00 |  |
| 68 | Pantheon | +0.38 | 1.38 | 1.00 |  |
| 69 | Draven | +0.38 | 0.38 | 0.00 |  |
| 70 | Urgot | +0.37 | 0.37 | 0.00 |  |
| 71 | Poppy | +0.36 | 0.76 | 0.40 | dash stop (Steadfast Presence) |
| 72 | Karma | +0.36 | 0.36 | 0.00 |  |
| 73 | Kai'Sa | +0.35 | 0.35 | 0.00 |  |
| 74 | Sona | +0.35 | 0.35 | 0.00 |  |
| 75 | Zoe | +0.35 | 0.35 | 0.00 |  |
| 76 | Zyra | +0.35 | 0.35 | 0.00 |  |
| 77 | Kayn | +0.34 | 1.24 | 0.90 |  |
| 78 | Cho'Gath | +0.34 | 0.34 | 0.00 |  |
| 79 | Jayce | +0.34 | 0.34 | 0.00 |  |
| 80 | Kennen | +0.34 | 0.34 | 0.00 |  |
| 81 | Aphelios | +0.33 | 0.33 | 0.00 |  |
| 82 | Brand | +0.33 | 0.33 | 0.00 |  |
| 83 | Ornn | +0.33 | 0.33 | 0.00 |  |
| 84 | Ashe | +0.32 | 0.32 | 0.00 |  |
| 85 | Mordekaiser | +0.32 | 0.32 | 0.00 |  |
| 86 | Sett | +0.32 | 0.32 | 0.00 |  |
| 87 | Tristana | +0.32 | 0.32 | 0.00 |  |
| 88 | Ziggs | +0.32 | 0.32 | 0.00 |  |
| 89 | Malphite | +0.31 | 0.31 | 0.00 |  |
| 90 | Riven | +0.31 | 0.31 | 0.00 |  |
| 91 | Skarner | +0.31 | 0.31 | 0.00 |  |
| 92 | Zac | +0.30 | 1.25 | 0.95 | dash stop (Stretching Strikes) |
| 93 | Annie | +0.30 | 0.30 | 0.00 |  |
| 94 | Lee Sin | +0.30 | 0.30 | 0.00 |  |
| 95 | Nidalee | +0.30 | 0.30 | 0.00 |  |
| 96 | Rakan | +0.30 | 0.30 | 0.00 |  |
| 97 | Soraka | +0.30 | 0.30 | 0.00 |  |
| 98 | Aatrox | +0.29 | 0.29 | 0.00 |  |
| 99 | Nasus | +0.29 | 0.29 | 0.00 |  |
| 100 | Twitch | +0.29 | 0.29 | 0.00 |  |
| 101 | Zeri | +0.29 | 0.29 | 0.00 |  |
| 102 | Swain | +0.28 | 0.28 | 0.00 |  |
| 103 | Syndra | +0.28 | 0.28 | 0.00 |  |
| 104 | Azir | +0.26 | 0.26 | 0.00 |  |
| 105 | Leona | +0.26 | 0.26 | 0.00 |  |
| 106 | Sylas | +0.26 | 0.26 | 0.00 |  |
| 107 | LeBlanc | +0.25 | 0.25 | 0.00 |  |
| 108 | Orianna | +0.25 | 0.25 | 0.00 |  |
| 109 | Yunara | +0.24 | 0.24 | 0.00 |  |
| 110 | Neeko | +0.23 | 0.23 | 0.00 |  |
| 111 | Corki | +0.22 | 0.22 | 0.00 |  |
| 112 | Ezreal | +0.22 | 0.22 | 0.00 |  |
| 113 | Senna | +0.22 | 0.22 | 0.00 |  |
| 114 | Smolder | +0.22 | 0.22 | 0.00 |  |
| 115 | Volibear | +0.22 | 0.22 | 0.00 |  |
| 116 | Aurelion Sol | +0.21 | 0.38 | 0.17 |  |
| 117 | Lux | +0.19 | 0.19 | 0.00 |  |
| 118 | Shyvana | +0.19 | 0.19 | 0.00 |  |
| 119 | Bel'Veth | +0.18 | 0.18 | 0.00 |  |
| 120 | Illaoi | +0.18 | 0.18 | 0.00 |  |
| 121 | Kassadin | +0.18 | 0.18 | 0.00 |  |
| 122 | Renekton | +0.18 | 0.18 | 0.00 |  |
| 123 | Kog'Maw | +0.17 | 0.17 | 0.00 |  |
| 124 | Ambessa | +0.15 | 0.15 | 0.00 |  |
| 125 | Briar | +0.15 | 0.15 | 0.00 |  |
| 126 | Graves | +0.15 | 0.15 | 0.00 |  |
| 127 | Irelia | +0.15 | 0.15 | 0.00 |  |
| 128 | Lillia | +0.14 | 0.14 | 0.00 |  |
| 129 | Taric | +0.14 | 0.14 | 0.00 |  |
| 130 | Yorick | +0.14 | 0.14 | 0.00 |  |
| 131 | Trundle | +0.13 | 0.13 | 0.00 |  |
| 132 | Darius | +0.12 | 0.12 | 0.00 |  |
| 133 | Hecarim | +0.12 | 0.12 | 0.00 |  |
| 134 | Jarvan IV | +0.12 | 0.12 | 0.00 |  |
| 135 | Akali | +0.11 | 0.11 | 0.00 |  |
| 136 | Varus | +0.08 | 0.30 | 0.22 |  |
| 137 | Diana | +0.08 | 0.08 | 0.00 |  |
| 138 | Wukong | +0.08 | 0.08 | 0.00 |  |
| 139 | Nautilus | +0.08 | 0.08 | 0.00 |  |
| 140 | Qiyana | +0.08 | 0.08 | 0.00 |  |
| 141 | Rammus | +0.06 | 0.61 | 0.55 |  |
| 142 | Quinn | +0.04 | 0.42 | 0.38 |  |
| 143 | Dr. Mundo | 0.00 | 0.00 | 0.00 |  |
| 144 | Ekko | 0.00 | 0.00 | 0.00 |  |
| 145 | Kha'Zix | 0.00 | 0.00 | 0.00 |  |
| 146 | Locke | 0.00 | 0.00 | 0.00 |  |
| 147 | Rumble | 0.00 | 0.00 | 0.00 |  |
| 148 | Talon | 0.00 | 0.00 | 0.00 |  |
| 149 | Caitlyn | -0.10 | 0.46 | 0.56 |  |
| 150 | Gragas | -0.10 | 0.22 | 0.32 |  |
| 151 | Twisted Fate | -0.14 | 0.56 | 0.70 |  |
| 152 | Viego | -0.16 | 0.30 | 0.46 |  |
| 153 | Ivern | -0.17 | 0.12 | 0.29 |  |
| 154 | Akshan | -0.24 | 0.32 | 0.56 |  |
| 155 | Vel'Koz | -0.24 | 0.32 | 0.56 |  |
| 156 | Fiddlesticks | -0.26 | 0.65 | 0.91 |  |
| 157 | Xerath | -0.33 | 0.32 | 0.65 |  |
| 158 | Lucian | -0.34 | 0.22 | 0.56 |  |
| 159 | Miss Fortune | -0.34 | 0.22 | 0.56 |  |
| 160 | Janna | -0.35 | 0.45 | 0.80 |  |
| 161 | Jhin | -0.38 | 0.18 | 0.56 |  |
| 162 | Taliyah | -0.40 | 0.56 | 0.96 |  |
| 163 | Vi | -0.44 | 0.35 | 0.79 |  |
| 164 | Karthus | -0.44 | 0.12 | 0.56 |  |
| 165 | Katarina | -0.44 | 0.12 | 0.56 |  |
| 166 | Shen | -0.46 | 0.44 | 0.90 |  |
| 167 | Warwick | -0.54 | 0.78 | 1.32 |  |
| 168 | Ryze | -0.54 | 0.16 | 0.70 |  |
| 169 | Tahm Kench | -0.59 | 0.41 | 1.00 |  |
| 170 | Nunu & Willump | -0.75 | 0.23 | 0.98 |  |
| 171 | Galio | -0.79 | 0.39 | 1.18 |  |
| 172 | Naafiri | -0.79 | 0.11 | 0.90 |  |

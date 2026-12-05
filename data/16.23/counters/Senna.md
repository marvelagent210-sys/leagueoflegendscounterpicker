# Counters to Senna (patch 26.23)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Senna: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Senna wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Senna --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Sylas | +0.89 | +1.00 | +1.00 | +1.00 | +0.44 | +1.00 | +0.50 |
| 2 | Gwen | +0.85 | +1.00 | +1.00 | +1.00 | +0.26 | +1.00 | +0.27 |
| 3 | Fiora | +0.84 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.87 |
| 4 | Yorick | +0.83 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | +0.92 |
| 5 | K'Sante | +0.83 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | +0.84 |
| 6 | Jarvan IV | +0.83 | +1.00 | +1.00 | +1.00 | −0.00 | +1.00 | +0.57 |
| 7 | Dr. Mundo | +0.82 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | +0.42 |
| 8 | Jax | +0.81 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | +0.31 |
| 9 | Viego | +0.81 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | +0.25 |
| 10 | Shyvana | +0.81 | +1.00 | +1.00 | +1.00 | −0.11 | +1.00 | +0.46 |
| 11 | Udyr | +0.81 | +1.00 | +1.00 | +1.00 | −0.14 | +1.00 | +0.51 |
| 12 | Graves | +0.80 | +1.00 | +1.00 | +1.00 | +0.10 | +0.97 | −0.14 |
| 13 | Nocturne | +0.80 | +1.00 | +1.00 | +1.00 | −0.29 | +1.00 | +0.93 |
| 14 | Rengar | +0.80 | +1.00 | +1.00 | +1.00 | −0.10 | +1.00 | +0.33 |
| 15 | Wukong | +0.80 | +1.00 | +1.00 | +1.00 | −0.17 | +1.00 | +0.52 |
| 16 | Olaf | +0.80 | +1.00 | +1.00 | +1.00 | −0.20 | +1.00 | +0.57 |
| 17 | Riven | +0.80 | +1.00 | +1.00 | +1.00 | −0.16 | +1.00 | +0.46 |
| 18 | Poppy | +0.79 | +1.00 | +1.00 | +1.00 | −0.11 | +1.00 | +0.23 |
| 19 | Kog'Maw | +0.79 | +1.00 | +1.00 | +1.00 | −0.14 | +1.00 | +0.23 |
| 20 | Kayle | +0.79 | +1.00 | +1.00 | +1.00 | −0.01 | – | +0.19 |
| 21 | Trundle | +0.79 | +1.00 | +1.00 | +1.00 | −0.21 | +1.00 | +0.36 |
| 22 | Gragas | +0.79 | +1.00 | +1.00 | +1.00 | −0.15 | +1.00 | +0.18 |
| 23 | Fizz | +0.79 | +1.00 | +1.00 | +1.00 | −0.19 | +1.00 | +0.29 |
| 24 | Tryndamere | +0.79 | +1.00 | +1.00 | +1.00 | −0.18 | +1.00 | +0.25 |
| 25 | Zeri | +0.78 | +1.00 | +1.00 | +1.00 | −0.04 | – | +0.21 |
| 26 | Azir | +0.78 | +1.00 | +1.00 | +1.00 | −0.05 | – | +0.23 |
| 27 | Nasus | +0.78 | +1.00 | +1.00 | +1.00 | −0.11 | +1.00 | −0.05 |
| 28 | Vayne | +0.77 | +1.00 | +1.00 | +1.00 | −0.04 | – | +0.04 |
| 29 | Xin Zhao | +0.76 | +1.00 | +0.94 | +1.00 | −0.12 | +1.00 | −0.20 |
| 30 | Volibear | +0.73 | +1.00 | +0.75 | +1.00 | −0.23 | +1.00 | +0.50 |
| 31 | Zed | +0.70 | +1.00 | +1.00 | +0.50 | −0.18 | +1.00 | +0.52 |
| 32 | Zaahen | +0.67 | +0.62 | +0.80 | +1.00 | +0.06 | +1.00 | +0.06 |
| 33 | Renekton | +0.53 | +1.00 | +0.02 | +1.00 | −0.12 | +1.00 | −0.11 |
| 34 | Vi | +0.40 | +1.00 | −0.47 | +1.00 | −0.20 | +1.00 | −0.00 |
| 35 | Rammus | +0.39 | +1.00 | +1.00 | −1.00 | −0.17 | +1.00 | +0.28 |
| 36 | Rek'Sai | +0.28 | +1.00 | −0.38 | +1.00 | −0.12 | −0.64 | +0.19 |
| 37 | Pantheon | +0.28 | +1.00 | −1.00 | +1.00 | −0.14 | +1.00 | +0.03 |
| 38 | Maokai | +0.28 | +1.00 | −0.24 | +1.00 | −0.04 | −1.00 | −0.11 |
| 39 | Camille | +0.15 | −0.31 | −0.31 | +1.00 | +0.03 | +1.00 | −0.02 |
| 40 | Diana | +0.13 | +1.00 | −1.00 | +1.00 | +0.07 | −0.93 | +0.13 |
| 41 | Garen | +0.12 | +1.00 | −0.94 | +1.00 | −0.20 | −0.63 | −0.06 |
| 42 | Tahm Kench | +0.10 | +0.13 | +0.13 | +0.12 | −0.09 | +0.16 | +0.19 |
| 43 | Alistar | +0.10 | +1.00 | −1.00 | +1.00 | −0.03 | −1.00 | +0.00 |
| 44 | Gangplank | +0.09 | −0.53 | −0.53 | +1.00 | +0.07 | +1.00 | +0.90 |
| 45 | Taric | +0.09 | +0.14 | −0.02 | +0.24 | −0.01 | +0.04 | +0.06 |
| 46 | Anivia | +0.06 | +0.09 | +0.09 | +0.04 | −0.07 | – | +0.23 |
| 47 | Kindred | +0.06 | +0.02 | −1.00 | +1.00 | −0.02 | +1.00 | +0.08 |
| 48 | Lee Sin | +0.02 | −0.50 | −0.46 | +1.00 | −0.28 | +1.00 | +0.17 |
| 49 | Swain | +0.01 | +0.62 | −0.99 | +0.53 | +0.01 | – | −0.04 |
| 50 | Rumble | +0.01 | −0.47 | −0.47 | +1.00 | −0.12 | +0.54 | +0.05 |
| 51 | Aurelion Sol | +0.00 | −0.01 | +0.01 | −0.02 | +0.05 | – | −0.01 |
| 52 | Malphite | −0.03 | −0.32 | −0.32 | +0.01 | +0.10 | +1.00 | +0.29 |
| 53 | Sejuani | −0.07 | −0.44 | −0.98 | +1.00 | −0.14 | +1.00 | +0.17 |
| 54 | Sion | −0.07 | −0.30 | −0.27 | +0.40 | +0.00 | −0.30 | +0.41 |
| 55 | Darius | −0.08 | +1.00 | −0.43 | −0.67 | −0.07 | −0.93 | +0.21 |
| 56 | Zac | −0.09 | −0.12 | −0.12 | −0.02 | +0.07 | −0.15 | −0.34 |
| 57 | Irelia | −0.13 | −0.64 | −0.64 | +1.00 | −0.08 | −0.13 | +0.34 |
| 58 | Warwick | −0.13 | −1.00 | −1.00 | +1.00 | +0.32 | +1.00 | +0.40 |
| 59 | Tristana | −0.17 | −1.00 | −1.00 | +1.00 | +0.09 | +1.00 | +0.29 |
| 60 | Ashe | −0.19 | −0.70 | −0.70 | +1.00 | −0.17 | – | +0.05 |
| 61 | Kled | −0.21 | +0.20 | +0.20 | −1.00 | −0.19 | −1.00 | +0.33 |
| 62 | Ivern | −0.24 | −0.87 | −0.54 | +1.00 | −0.29 | −0.33 | −0.17 |
| 63 | Ornn | −0.26 | −0.38 | −0.29 | −0.24 | −0.10 | −0.28 | +0.00 |
| 64 | Xayah | −0.32 | −1.00 | −1.00 | +1.00 | −0.12 | – | +0.65 |
| 65 | Heimerdinger | −0.34 | −1.00 | −1.00 | +1.00 | −0.03 | – | −0.00 |
| 66 | Braum | −0.34 | −0.90 | −0.81 | +0.74 | −0.03 | −0.53 | −0.05 |
| 67 | Elise | −0.35 | −1.00 | −1.00 | +1.00 | −0.09 | – | +0.02 |
| 68 | Aphelios | −0.36 | −1.00 | −1.00 | +1.00 | −0.09 | – | −0.16 |
| 69 | Nilah | −0.37 | +0.70 | −1.00 | −1.00 | −0.22 | −0.64 | +0.13 |
| 70 | Leona | −0.38 | −0.89 | −0.89 | +0.32 | −0.08 | +0.18 | +0.01 |
| 71 | Urgot | −0.38 | −0.85 | −0.85 | +0.81 | −0.10 | −1.00 | −0.07 |
| 72 | Mordekaiser | −0.40 | −0.78 | −0.77 | +0.42 | −0.19 | −0.73 | +0.20 |
| 73 | Amumu | −0.40 | −1.00 | −1.00 | +1.00 | −0.13 | −0.98 | +0.27 |
| 74 | Rakan | −0.41 | +0.13 | −0.95 | −0.72 | −0.01 | −0.76 | +0.36 |
| 75 | Illaoi | −0.42 | −1.00 | −1.00 | +1.00 | −0.14 | −1.00 | +0.02 |
| 76 | Yunara | −0.44 | −1.00 | −1.00 | +0.57 | −0.10 | – | +0.11 |
| 77 | Briar | −0.46 | −0.98 | −0.98 | +0.68 | −0.40 | −0.46 | −0.02 |
| 78 | Master Yi | −0.51 | +0.00 | −1.00 | −1.00 | −0.05 | −1.00 | +0.97 |
| 79 | Karthus | −0.56 | −1.00 | −1.00 | −0.14 | −0.04 | −0.24 | −0.03 |
| 80 | Shaco | −0.62 | −1.00 | −1.00 | +0.00 | −0.18 | −0.90 | −0.16 |
| 81 | Ambessa | −0.64 | −1.00 | −1.00 | −1.00 | −0.35 | +1.00 | +0.24 |
| 82 | Yasuo | −0.65 | −0.81 | −0.51 | −0.99 | −0.19 | −0.99 | +0.05 |
| 83 | Cho'Gath | −0.66 | −0.95 | −0.95 | −0.49 | −0.10 | −0.65 | −0.14 |
| 84 | Shen | −0.67 | −1.00 | −0.70 | −0.70 | −0.05 | −1.00 | +0.07 |
| 85 | Teemo | −0.69 | −0.96 | −0.63 | −0.94 | −0.11 | −0.97 | +0.09 |
| 86 | Jayce | −0.74 | −1.00 | −0.87 | −1.00 | −0.00 | −0.84 | +0.26 |
| 87 | Samira | −0.74 | −1.00 | −1.00 | −0.70 | −0.16 | −0.78 | −0.06 |
| 88 | Vel'Koz | −0.75 | −1.00 | −1.00 | −1.00 | +0.17 | – | +0.01 |
| 89 | Lissandra | −0.76 | −1.00 | −1.00 | −1.00 | −0.02 | – | +0.38 |
| 90 | Bel'Veth | −0.76 | −0.87 | −1.00 | −1.00 | −0.13 | −0.70 | −0.14 |
| 91 | Jinx | −0.76 | −1.00 | −1.00 | −1.00 | +0.06 | – | +0.05 |
| 92 | Xerath | −0.77 | −1.00 | −1.00 | −1.00 | −0.01 | – | +0.21 |
| 93 | Orianna | −0.77 | −1.00 | −1.00 | −0.95 | −0.03 | – | +0.00 |
| 94 | Ziggs | −0.78 | −1.00 | −1.00 | −1.00 | +0.02 | – | −0.02 |
| 95 | Aurora | −0.78 | −1.00 | −1.00 | −1.00 | −0.05 | – | +0.18 |
| 96 | Mel | −0.78 | −1.00 | −1.00 | −1.00 | −0.04 | – | +0.13 |
| 97 | Varus | −0.78 | −1.00 | −1.00 | −1.00 | −0.08 | – | +0.21 |
| 98 | Rell | −0.78 | −1.00 | −1.00 | −1.00 | +0.12 | −1.00 | +0.03 |
| 99 | Ahri | −0.78 | −1.00 | −1.00 | −1.00 | −0.12 | – | +0.30 |
| 100 | Zoe | −0.78 | −1.00 | −1.00 | −1.00 | −0.03 | – | −0.00 |
| 101 | Lulu | −0.78 | −1.00 | −1.00 | −1.00 | −0.03 | – | −0.01 |
| 102 | Taliyah | −0.78 | −1.00 | −1.00 | −1.00 | −0.10 | – | +0.18 |
| 103 | Kai'Sa | −0.79 | −1.00 | −1.00 | −0.90 | −0.15 | – | −0.08 |
| 104 | Nautilus | −0.79 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | +0.14 |
| 105 | Sona | −0.79 | −1.00 | −1.00 | −1.00 | −0.12 | – | +0.21 |
| 106 | Ezreal | −0.79 | −1.00 | −1.00 | −1.00 | −0.04 | – | −0.07 |
| 107 | Lux | −0.79 | −1.00 | −1.00 | −1.00 | −0.07 | – | −0.00 |
| 108 | Corki | −0.79 | −1.00 | −1.00 | −1.00 | −0.05 | – | −0.07 |
| 109 | Sett | −0.79 | −1.00 | −1.00 | −0.91 | −0.10 | −1.00 | +0.13 |
| 110 | Draven | −0.79 | −1.00 | −1.00 | −1.00 | −0.06 | – | −0.09 |
| 111 | Zyra | −0.79 | −1.00 | −1.00 | −1.00 | −0.12 | – | +0.08 |
| 112 | Kalista | −0.79 | −0.99 | −0.99 | −1.00 | −0.14 | – | +0.05 |
| 113 | Kennen | −0.79 | −1.00 | −1.00 | −0.94 | −0.15 | – | −0.06 |
| 114 | Veigar | −0.79 | −1.00 | −1.00 | −1.00 | −0.08 | – | −0.07 |
| 115 | Syndra | −0.80 | −1.00 | −1.00 | −1.00 | −0.11 | – | +0.00 |
| 116 | Akali | −0.80 | −1.00 | −1.00 | −1.00 | −0.05 | −1.00 | +0.25 |
| 117 | Zilean | −0.80 | −1.00 | −1.00 | −1.00 | −0.18 | – | +0.20 |
| 118 | Hwei | −0.80 | −1.00 | −1.00 | −1.00 | −0.09 | – | −0.05 |
| 119 | Kha'Zix | −0.80 | −1.00 | −1.00 | −1.00 | −0.18 | −1.00 | +0.60 |
| 120 | Jhin | −0.80 | −1.00 | −1.00 | −0.98 | −0.15 | – | +0.01 |
| 121 | Nunu & Willump | −0.80 | −1.00 | −1.00 | −1.00 | −0.02 | −1.00 | +0.09 |
| 122 | Lillia | −0.80 | −1.00 | −1.00 | −1.00 | −0.14 | −1.00 | +0.43 |
| 123 | Karma | −0.80 | −1.00 | −1.00 | −1.00 | −0.15 | – | +0.07 |
| 124 | Miss Fortune | −0.80 | −1.00 | −1.00 | −1.00 | −0.19 | – | +0.18 |
| 125 | Milio | −0.80 | −1.00 | −1.00 | −1.00 | −0.15 | – | +0.05 |
| 126 | Soraka | −0.80 | −1.00 | −1.00 | −1.00 | −0.09 | – | −0.15 |
| 127 | Seraphine | −0.80 | −1.00 | −1.00 | −1.00 | −0.13 | – | −0.06 |
| 128 | Smolder | −0.80 | −1.00 | −1.00 | −1.00 | −0.17 | – | +0.07 |
| 129 | Caitlyn | −0.80 | −1.00 | −1.00 | −1.00 | −0.09 | – | −0.19 |
| 130 | Annie | −0.80 | −1.00 | −1.00 | −1.00 | −0.23 | – | +0.22 |
| 131 | Twitch | −0.80 | −1.00 | −1.00 | −1.00 | −0.15 | – | −0.03 |
| 132 | Nami | −0.80 | −1.00 | −1.00 | −1.00 | −0.13 | – | −0.08 |
| 133 | LeBlanc | −0.81 | −1.00 | −1.00 | −1.00 | −0.15 | – | −0.04 |
| 134 | Naafiri | −0.81 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | −0.00 |
| 135 | Brand | −0.81 | −1.00 | −1.00 | −1.00 | −0.15 | – | −0.06 |
| 136 | Cassiopeia | −0.81 | −1.00 | −1.00 | −1.00 | −0.14 | – | −0.08 |
| 137 | Vex | −0.81 | −1.00 | −1.00 | −1.00 | −0.19 | – | +0.05 |
| 138 | Janna | −0.81 | −1.00 | −1.00 | −1.00 | −0.18 | – | +0.01 |
| 139 | Twisted Fate | −0.81 | −1.00 | −1.00 | −1.00 | −0.13 | – | −0.16 |
| 140 | Nidalee | −0.81 | −1.00 | −1.00 | −1.00 | −0.12 | – | −0.24 |
| 141 | Morgana | −0.81 | −1.00 | −1.00 | −1.00 | −0.20 | −1.00 | +0.35 |
| 142 | Viktor | −0.81 | −1.00 | −1.00 | −1.00 | −0.18 | – | −0.07 |
| 143 | Evelynn | −0.81 | −1.00 | −1.00 | −1.00 | −0.10 | −1.00 | +0.06 |
| 144 | Quinn | −0.81 | −1.00 | −1.00 | −1.00 | −0.16 | – | −0.15 |
| 145 | Ryze | −0.81 | −1.00 | −1.00 | −1.00 | −0.18 | – | −0.09 |
| 146 | Malzahar | −0.81 | −1.00 | −1.00 | −1.00 | −0.14 | −1.00 | +0.16 |
| 147 | Galio | −0.81 | −1.00 | −1.00 | −1.00 | −0.17 | −1.00 | +0.23 |
| 148 | Neeko | −0.81 | −1.00 | −1.00 | −1.00 | −0.20 | – | −0.04 |
| 149 | Sivir | −0.82 | −1.00 | −1.00 | −1.00 | −0.25 | −1.00 | +0.43 |
| 150 | Katarina | −0.82 | −1.00 | −1.00 | −1.00 | −0.12 | −1.00 | +0.03 |
| 151 | Skarner | −0.82 | −1.00 | −1.00 | −1.00 | −0.10 | −1.00 | −0.03 |
| 152 | Kassadin | −0.82 | −1.00 | −1.00 | −1.00 | −0.15 | −1.00 | +0.11 |
| 153 | Lucian | −0.82 | −1.00 | −1.00 | −1.00 | −0.14 | −1.00 | +0.06 |
| 154 | Kayn | −0.82 | −0.94 | −1.00 | −1.00 | −0.24 | −1.00 | +0.02 |
| 155 | Qiyana | −0.82 | −1.00 | −1.00 | −1.00 | −0.14 | −1.00 | +0.01 |
| 156 | Aatrox | −0.82 | −0.92 | −1.00 | −1.00 | −0.20 | −1.00 | −0.19 |
| 157 | Gnar | −0.82 | −1.00 | −1.00 | −1.00 | −0.13 | −1.00 | −0.03 |
| 158 | Akshan | −0.82 | −1.00 | −1.00 | −1.00 | −0.19 | −1.00 | +0.08 |
| 159 | Renata Glasc | −0.82 | −1.00 | −1.00 | −1.00 | −0.18 | – | −0.31 |
| 160 | Blitzcrank | −0.83 | −1.00 | −1.00 | −1.00 | −0.13 | −1.00 | −0.12 |
| 161 | Vladimir | −0.83 | −1.00 | −1.00 | −1.00 | −0.18 | −1.00 | −0.01 |
| 162 | Locke | −0.83 | −1.00 | −1.00 | −1.00 | −0.18 | −1.00 | −0.02 |
| 163 | Hecarim | −0.83 | −1.00 | −1.00 | −1.00 | −0.30 | −1.00 | +0.23 |
| 164 | Ekko | −0.83 | −1.00 | −1.00 | −1.00 | −0.16 | −1.00 | −0.23 |
| 165 | Thresh | −0.84 | −1.00 | −0.99 | −1.00 | −0.23 | −1.00 | −0.15 |
| 166 | Fiddlesticks | −0.84 | −1.00 | −1.00 | −1.00 | −0.23 | −1.00 | −0.09 |
| 167 | Bard | −0.84 | −1.00 | −1.00 | −1.00 | −0.26 | −1.00 | −0.03 |
| 168 | Talon | −0.84 | −1.00 | −1.00 | −1.00 | −0.26 | −1.00 | −0.05 |
| 169 | Pyke | −0.85 | −1.00 | −1.00 | −1.00 | −0.26 | −1.00 | −0.13 |
| 170 | Yuumi | −0.86 | −1.00 | −1.00 | −1.00 | −0.33 | −1.00 | −0.12 |
| 171 | Yone | −0.86 | −1.00 | −1.00 | −1.00 | −0.41 | −1.00 | +0.04 |
| 172 | Singed | −0.86 | −1.00 | −1.00 | −1.00 | −0.41 | −1.00 | −0.03 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Senna's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Senna's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Senna` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Fizz (net +1.08)

- **0.70** untargetable: Playful makes Fizz untargetable, dodging Senna's Last Embrace. Untargetable for 0.75 s; Last Embrace takes 1.33 s to land, enough to react. (Fizz E Playful → Senna W Last Embrace)
- **0.55** untargetable: Playful makes Fizz untargetable, dodging Senna's Dawning Shadow. Untargetable for 0.75 s; Dawning Shadow takes 1 s to land, enough to react. (Fizz E Playful → Senna R Dawning Shadow)
- **0.45** untargetable: Playful makes Fizz untargetable, dodging Senna's Piercing Darkness. Untargetable for 0.75 s; Piercing Darkness takes 80 s to land, enough to react. (Fizz E Playful → Senna Q Piercing Darkness)
- Watch out: Senna's basic attacks reach 425 units farther than Fizz's (600 vs 175 attack range).

#### 2. Yuumi (net +0.99)

- **0.70** untargetable: You and Me! makes Yuumi untargetable, dodging Senna's Last Embrace. Untargetable for ?; Last Embrace takes 1.33 s to land, enough to react. Does not destroy inbound projectiles, special cased to be targetable to turrets. (Yuumi W You and Me! → Senna W Last Embrace)
- **0.55** untargetable: You and Me! makes Yuumi untargetable, dodging Senna's Dawning Shadow. Untargetable for ?; Dawning Shadow takes 1 s to land, enough to react. Does not destroy inbound projectiles, special cased to be targetable to turrets. (Yuumi W You and Me! → Senna R Dawning Shadow)
- **0.45** untargetable: You and Me! makes Yuumi untargetable, dodging Senna's Piercing Darkness. Untargetable for ?; Piercing Darkness takes 80 s to land, enough to react. Does not destroy inbound projectiles, special cased to be targetable to turrets. (Yuumi W You and Me! → Senna Q Piercing Darkness)
- Watch out: Senna's basic attacks reach 175 units farther than Yuumi's (600 vs 425 attack range).

#### 3. Maokai (net +0.81)

- **0.70** untargetable: Twisted Advance makes Maokai untargetable, dodging Senna's Last Embrace. Untargetable for 1.4 s; Last Embrace takes 1.33 s to land, enough to react. (Maokai W Twisted Advance → Senna W Last Embrace)
- **0.55** untargetable: Twisted Advance makes Maokai untargetable, dodging Senna's Dawning Shadow. Untargetable for 1.4 s; Dawning Shadow takes 1 s to land, enough to react. (Maokai W Twisted Advance → Senna R Dawning Shadow)
- **0.45** untargetable: Twisted Advance makes Maokai untargetable, dodging Senna's Piercing Darkness. Untargetable for 1.4 s; Piercing Darkness takes 80 s to land, enough to react. (Maokai W Twisted Advance → Senna Q Piercing Darkness)
- Watch out: Senna's basic attacks reach 475 units farther than Maokai's (600 vs 125 attack range).

#### 4. Lissandra (net +0.80)

- **0.55** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Senna's Dawning Shadow. Untargetable for 2.5 s, long enough to use ahead of Dawning Shadow. (Lissandra R Frozen Tomb → Senna R Dawning Shadow)
- **0.34** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Senna's Last Embrace. Untargetable for 2.5 s, long enough to use ahead of Last Embrace. (Lissandra R Frozen Tomb → Senna W Last Embrace)
- **0.23** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Senna's Piercing Darkness. Untargetable for 2.5 s, long enough to use ahead of Piercing Darkness. (Lissandra R Frozen Tomb → Senna Q Piercing Darkness)

#### 5. Aurora (net +0.79)

- **0.55** untargetable: Between Worlds makes Aurora untargetable, dodging Senna's Dawning Shadow. Untargetable for 0.4 s; Dawning Shadow takes 1 s to land, enough to react. Does not destroy inbound projectiles. (Aurora R Between Worlds → Senna R Dawning Shadow)
- **0.33** untargetable: Between Worlds makes Aurora untargetable, dodging Senna's Last Embrace. Untargetable for 0.4 s; Last Embrace takes 1.33 s to land, enough to react. Does not destroy inbound projectiles. (Aurora R Between Worlds → Senna W Last Embrace)
- **0.22** untargetable: Between Worlds makes Aurora untargetable, dodging Senna's Piercing Darkness. Untargetable for 0.4 s; Piercing Darkness takes 80 s to land, enough to react. Does not destroy inbound projectiles. (Aurora R Between Worlds → Senna Q Piercing Darkness)

#### 6. Mel (net +0.79)

- **0.55** projectile block: Rebuttal blocks Senna's Dawning Shadow, a projectile. Rebuttal for ?; Dawning Shadow takes 1 s to land, enough to react. (Mel W Rebuttal → Senna R Dawning Shadow)
- **0.47** projectile block: Rebuttal blocks Senna's Last Embrace, a projectile. Rebuttal for ?; Last Embrace takes 1.33 s to land, enough to react. (Mel W Rebuttal → Senna W Last Embrace)

#### 7. Fiora (net +0.77)

- **0.67** parry: Riposte parries Senna's Last Embrace and stuns back. Parry for 0.75 s; Last Embrace takes 1.33 s to land, enough to react. Negating Last Embrace's immobilizing effect turns Riposte's slow into a stun (2 s). (Fiora W Riposte → Senna W Last Embrace)
- **0.55** parry: Riposte parries Senna's Dawning Shadow. Parry for 0.75 s; Dawning Shadow takes 1 s to land, enough to react. (Fiora W Riposte → Senna R Dawning Shadow)
- **0.43** parry: Riposte parries Senna's Piercing Darkness. Parry for 0.75 s; Piercing Darkness takes 80 s to land, enough to react. (Fiora W Riposte → Senna Q Piercing Darkness)
- Watch out: Senna's basic attacks reach 450 units farther than Fiora's (600 vs 150 attack range).

#### 8. Samira (net +0.75)

- **0.55** projectile block: Blade Whirl blocks Senna's Dawning Shadow, a projectile. Blade Whirl for 0.75 s; Dawning Shadow takes 1 s to land, enough to react. (Samira W Blade Whirl → Senna R Dawning Shadow)
- **0.49** projectile block: Blade Whirl blocks Senna's Last Embrace, a projectile. Blade Whirl for 0.75 s; Last Embrace takes 1.33 s to land, enough to react. (Samira W Blade Whirl → Senna W Last Embrace)
- Watch out: Senna's basic attacks reach 100 units farther than Samira's (600 vs 500 attack range).

#### 9. Vladimir (net +0.74)

- **0.57** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Senna's Last Embrace. Untargetable for 2 s, long enough to use ahead of Last Embrace. (Vladimir W Sanguine Pool → Senna W Last Embrace)
- **0.55** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Senna's Dawning Shadow. Untargetable for 2 s, long enough to use ahead of Dawning Shadow. (Vladimir W Sanguine Pool → Senna R Dawning Shadow)
- **0.43** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Senna's Piercing Darkness. Untargetable for 2 s, long enough to use ahead of Piercing Darkness. (Vladimir W Sanguine Pool → Senna Q Piercing Darkness)
- Watch out: Senna's basic attacks reach 150 units farther than Vladimir's (600 vs 450 attack range).

#### 10. Yasuo (net +0.72)

- **0.55** projectile block: Wind Wall blocks Senna's Dawning Shadow, a projectile. Wind Wall for 4 s, long enough to use ahead of Dawning Shadow. (Yasuo W Wind Wall → Senna R Dawning Shadow)
- **0.55** projectile block: Wind Wall blocks Senna's Last Embrace, a projectile. Wind Wall for 4 s, long enough to use ahead of Last Embrace. (Yasuo W Wind Wall → Senna W Last Embrace)
- **0.11** reveal: Last Breath reveals Senna through Curse of the Black Mist's stealth. (Yasuo R Last Breath → Senna E Curse of the Black Mist)
- Watch out: Senna's basic attacks reach 425 units farther than Yasuo's (600 vs 175 attack range).

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Fizz | +1.08 | 1.24 | 0.16 |  |
| 2 | Yuumi | +0.99 | 1.13 | 0.14 |  |
| 3 | Maokai | +0.81 | 1.13 | 0.32 |  |
| 4 | Lissandra | +0.80 | 0.80 | 0.00 |  |
| 5 | Aurora | +0.79 | 0.79 | 0.00 |  |
| 6 | Mel | +0.79 | 0.79 | 0.00 | projectile block (Rebuttal), projectile block (Rebuttal) |
| 7 | Fiora | +0.77 | 1.09 | 0.32 |  |
| 8 | Samira | +0.75 | 0.80 | 0.05 | projectile block (Blade Whirl), projectile block (Blade Whirl) |
| 9 | Vladimir | +0.74 | 0.98 | 0.24 |  |
| 10 | Yasuo | +0.72 | 0.94 | 0.22 | projectile block (Wind Wall), projectile block (Wind Wall) |
| 11 | Bard | +0.72 | 0.80 | 0.08 |  |
| 12 | Sivir | +0.71 | 0.87 | 0.16 |  |
| 13 | Master Yi | +0.70 | 1.02 | 0.32 |  |
| 14 | Kayle | +0.69 | 0.69 | 0.00 |  |
| 15 | Nocturne | +0.67 | 0.99 | 0.32 |  |
| 16 | Xayah | +0.67 | 0.79 | 0.12 |  |
| 17 | Braum | +0.66 | 0.98 | 0.32 | projectile block (Unbreakable), projectile block (Unbreakable) |
| 18 | Gwen | +0.63 | 0.95 | 0.32 |  |
| 19 | Camille | +0.63 | 0.79 | 0.16 |  |
| 20 | Evelynn | +0.58 | 0.80 | 0.22 |  |
| 21 | Kayn | +0.58 | 0.80 | 0.22 |  |
| 22 | Rek'Sai | +0.58 | 0.80 | 0.22 |  |
| 23 | Shaco | +0.58 | 0.80 | 0.22 |  |
| 24 | Zed | +0.57 | 0.79 | 0.22 |  |
| 25 | Pantheon | +0.55 | 0.77 | 0.22 |  |
| 26 | Morgana | +0.50 | 0.74 | 0.24 |  |
| 27 | Kled | +0.47 | 0.61 | 0.14 |  |
| 28 | Udyr | +0.44 | 0.76 | 0.32 |  |
| 29 | Lulu | +0.41 | 0.41 | 0.00 |  |
| 30 | Xin Zhao | +0.36 | 0.68 | 0.32 |  |
| 31 | Malzahar | +0.33 | 0.49 | 0.16 |  |
| 32 | Teemo | +0.27 | 0.43 | 0.16 | blind (Blinding Dart) |
| 33 | Milio | +0.24 | 0.36 | 0.12 |  |
| 34 | Varus | +0.24 | 0.24 | 0.00 |  |
| 35 | Kalista | +0.23 | 0.27 | 0.04 |  |
| 36 | Caitlyn | +0.22 | 0.22 | 0.00 |  |
| 37 | Hwei | +0.22 | 0.22 | 0.00 |  |
| 38 | Warwick | +0.20 | 0.42 | 0.22 |  |
| 39 | Rengar | +0.18 | 0.83 | 0.65 |  |
| 40 | Tristana | +0.18 | 0.18 | 0.00 |  |
| 41 | Fiddlesticks | +0.16 | 0.22 | 0.06 |  |
| 42 | Zaahen | +0.15 | 0.37 | 0.22 |  |
| 43 | Shen | +0.11 | 0.33 | 0.22 |  |
| 44 | Elise | +0.11 | 0.11 | 0.00 |  |
| 45 | Renata Glasc | +0.11 | 0.11 | 0.00 |  |
| 46 | Vex | +0.11 | 0.11 | 0.00 |  |
| 47 | Zyra | +0.11 | 0.11 | 0.00 |  |
| 48 | Karma | +0.10 | 0.22 | 0.12 |  |
| 49 | Kai'Sa | +0.05 | 0.11 | 0.06 |  |
| 50 | LeBlanc | +0.05 | 0.11 | 0.06 |  |
| 51 | Nidalee | +0.05 | 0.11 | 0.06 |  |
| 52 | Twisted Fate | +0.05 | 0.11 | 0.06 |  |
| 53 | Aphelios | +0.05 | 0.05 | 0.00 |  |
| 54 | Heimerdinger | +0.05 | 0.05 | 0.00 |  |
| 55 | Jax | +0.03 | 0.35 | 0.32 |  |
| 56 | Akshan | +0.03 | 0.11 | 0.08 |  |
| 57 | Thresh | +0.03 | 0.11 | 0.08 |  |
| 58 | Rammus | 0.00 | 0.32 | 0.32 |  |
| 59 | Nilah | 0.00 | 0.30 | 0.30 |  |
| 60 | Lee Sin | 0.00 | 0.22 | 0.22 |  |
| 61 | Ahri | 0.00 | 0.00 | 0.00 |  |
| 62 | Anivia | 0.00 | 0.00 | 0.00 |  |
| 63 | Annie | 0.00 | 0.00 | 0.00 |  |
| 64 | Ashe | 0.00 | 0.00 | 0.00 |  |
| 65 | Aurelion Sol | 0.00 | 0.00 | 0.00 |  |
| 66 | Azir | 0.00 | 0.00 | 0.00 |  |
| 67 | Brand | 0.00 | 0.00 | 0.00 |  |
| 68 | Cassiopeia | 0.00 | 0.00 | 0.00 |  |
| 69 | Corki | 0.00 | 0.00 | 0.00 |  |
| 70 | Draven | 0.00 | 0.00 | 0.00 |  |
| 71 | Ezreal | 0.00 | 0.00 | 0.00 |  |
| 72 | Janna | 0.00 | 0.00 | 0.00 |  |
| 73 | Jhin | 0.00 | 0.00 | 0.00 |  |
| 74 | Kennen | 0.00 | 0.00 | 0.00 |  |
| 75 | Lux | 0.00 | 0.00 | 0.00 |  |
| 76 | Miss Fortune | 0.00 | 0.00 | 0.00 |  |
| 77 | Nami | 0.00 | 0.00 | 0.00 |  |
| 78 | Neeko | 0.00 | 0.00 | 0.00 |  |
| 79 | Ryze | 0.00 | 0.00 | 0.00 |  |
| 80 | Smolder | 0.00 | 0.00 | 0.00 |  |
| 81 | Sona | 0.00 | 0.00 | 0.00 |  |
| 82 | Soraka | 0.00 | 0.00 | 0.00 |  |
| 83 | Syndra | 0.00 | 0.00 | 0.00 |  |
| 84 | Twitch | 0.00 | 0.00 | 0.00 |  |
| 85 | Vayne | 0.00 | 0.00 | 0.00 |  |
| 86 | Veigar | 0.00 | 0.00 | 0.00 |  |
| 87 | Yunara | 0.00 | 0.00 | 0.00 |  |
| 88 | Zeri | 0.00 | 0.00 | 0.00 |  |
| 89 | Ziggs | 0.00 | 0.00 | 0.00 |  |
| 90 | Zilean | 0.00 | 0.00 | 0.00 |  |
| 91 | Zoe | 0.00 | 0.00 | 0.00 |  |
| 92 | Alistar | -0.02 | 0.30 | 0.32 |  |
| 93 | Briar | -0.05 | 0.11 | 0.16 |  |
| 94 | Naafiri | -0.05 | 0.11 | 0.16 |  |
| 95 | Sylas | -0.05 | 0.11 | 0.16 |  |
| 96 | Gnar | -0.05 | 0.00 | 0.05 |  |
| 97 | Quinn | -0.06 | 0.00 | 0.06 |  |
| 98 | Taliyah | -0.06 | 0.00 | 0.06 |  |
| 99 | Katarina | -0.08 | 0.24 | 0.32 |  |
| 100 | Jayce | -0.08 | 0.00 | 0.08 |  |
| 101 | Kindred | -0.08 | 0.00 | 0.08 |  |
| 102 | Lucian | -0.08 | 0.00 | 0.08 |  |
| 103 | Urgot | -0.09 | 0.11 | 0.20 |  |
| 104 | Graves | -0.09 | 0.00 | 0.09 |  |
| 105 | Ivern | -0.10 | 0.00 | 0.10 |  |
| 106 | Gangplank | -0.11 | 0.54 | 0.65 |  |
| 107 | Malphite | -0.11 | 0.21 | 0.32 |  |
| 108 | Akali | -0.11 | 0.11 | 0.22 |  |
| 109 | Ambessa | -0.11 | 0.11 | 0.22 |  |
| 110 | Vi | -0.11 | 0.11 | 0.22 |  |
| 111 | Jinx | -0.12 | 0.00 | 0.12 |  |
| 112 | Orianna | -0.12 | 0.00 | 0.12 |  |
| 113 | Seraphine | -0.12 | 0.00 | 0.12 |  |
| 114 | Swain | -0.12 | 0.00 | 0.12 |  |
| 115 | Vel'Koz | -0.12 | 0.00 | 0.12 |  |
| 116 | Viktor | -0.12 | 0.00 | 0.12 |  |
| 117 | Xerath | -0.12 | 0.00 | 0.12 |  |
| 118 | Jarvan IV | -0.16 | 0.00 | 0.16 |  |
| 119 | Kog'Maw | -0.16 | 0.00 | 0.16 |  |
| 120 | K'Sante | -0.16 | 0.00 | 0.16 |  |
| 121 | Rakan | -0.16 | 0.00 | 0.16 |  |
| 122 | Viego | -0.16 | 0.00 | 0.16 |  |
| 123 | Yone | -0.16 | 0.00 | 0.16 |  |
| 124 | Aatrox | -0.21 | 0.11 | 0.32 |  |
| 125 | Illaoi | -0.21 | 0.11 | 0.32 |  |
| 126 | Sett | -0.21 | 0.11 | 0.32 |  |
| 127 | Zac | -0.21 | 0.11 | 0.32 |  |
| 128 | Bel'Veth | -0.22 | 0.00 | 0.22 |  |
| 129 | Ekko | -0.22 | 0.00 | 0.22 |  |
| 130 | Galio | -0.22 | 0.00 | 0.22 |  |
| 131 | Hecarim | -0.22 | 0.00 | 0.22 |  |
| 132 | Lillia | -0.22 | 0.00 | 0.22 |  |
| 133 | Wukong | -0.22 | 0.00 | 0.22 |  |
| 134 | Ornn | -0.22 | 0.00 | 0.22 |  |
| 135 | Pyke | -0.22 | 0.00 | 0.22 |  |
| 136 | Qiyana | -0.22 | 0.00 | 0.22 |  |
| 137 | Rell | -0.22 | 0.00 | 0.22 |  |
| 138 | Riven | -0.22 | 0.00 | 0.22 |  |
| 139 | Talon | -0.22 | 0.00 | 0.22 |  |
| 140 | Volibear | -0.22 | 0.00 | 0.22 |  |
| 141 | Karthus | -0.24 | 0.00 | 0.24 |  |
| 142 | Garen | -0.25 | 0.40 | 0.65 |  |
| 143 | Sion | -0.26 | 0.39 | 0.65 |  |
| 144 | Olaf | -0.28 | 0.37 | 0.65 |  |
| 145 | Singed | -0.29 | 0.36 | 0.65 |  |
| 146 | Nasus | -0.32 | 0.33 | 0.65 |  |
| 147 | Amumu | -0.32 | 0.00 | 0.32 |  |
| 148 | Diana | -0.32 | 0.00 | 0.32 |  |
| 149 | Gragas | -0.32 | 0.00 | 0.32 |  |
| 150 | Irelia | -0.32 | 0.00 | 0.32 |  |
| 151 | Kassadin | -0.32 | 0.00 | 0.32 |  |
| 152 | Kha'Zix | -0.32 | 0.00 | 0.32 |  |
| 153 | Leona | -0.32 | 0.00 | 0.32 |  |
| 154 | Locke | -0.32 | 0.00 | 0.32 |  |
| 155 | Nautilus | -0.32 | 0.00 | 0.32 |  |
| 156 | Poppy | -0.32 | 0.00 | 0.32 |  |
| 157 | Renekton | -0.32 | 0.00 | 0.32 |  |
| 158 | Sejuani | -0.32 | 0.00 | 0.32 |  |
| 159 | Shyvana | -0.32 | 0.00 | 0.32 |  |
| 160 | Tahm Kench | -0.32 | 0.00 | 0.32 |  |
| 161 | Tryndamere | -0.32 | 0.00 | 0.32 |  |
| 162 | Skarner | -0.40 | 0.25 | 0.65 |  |
| 163 | Mordekaiser | -0.50 | 0.15 | 0.65 |  |
| 164 | Nunu & Willump | -0.51 | 0.14 | 0.65 |  |
| 165 | Blitzcrank | -0.65 | 0.00 | 0.65 |  |
| 166 | Cho'Gath | -0.65 | 0.00 | 0.65 |  |
| 167 | Darius | -0.65 | 0.00 | 0.65 |  |
| 168 | Dr. Mundo | -0.65 | 0.00 | 0.65 |  |
| 169 | Rumble | -0.65 | 0.00 | 0.65 |  |
| 170 | Taric | -0.65 | 0.00 | 0.65 |  |
| 171 | Trundle | -0.65 | 0.00 | 0.65 |  |
| 172 | Yorick | -0.65 | 0.00 | 0.65 |  |

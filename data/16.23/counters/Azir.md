# Counters to Azir (patch 26.23)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Azir: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Azir wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Azir --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Rengar | +0.88 | +1.00 | +1.00 | +1.00 | +0.43 | +1.00 | +0.20 |
| 2 | Sylas | +0.86 | +1.00 | +1.00 | +1.00 | +0.37 | +1.00 | +0.11 |
| 3 | Jarvan IV | +0.84 | +1.00 | +1.00 | +1.00 | +0.16 | +1.00 | +0.33 |
| 4 | Jayce | +0.83 | +1.00 | +1.00 | +1.00 | +0.09 | +1.00 | +0.40 |
| 5 | Master Yi | +0.83 | +1.00 | +1.00 | +1.00 | +0.02 | +1.00 | +0.59 |
| 6 | Skarner | +0.83 | +0.98 | +1.00 | +1.00 | +0.19 | +1.00 | +0.05 |
| 7 | Camille | +0.83 | +1.00 | +1.00 | +1.00 | +0.09 | +1.00 | +0.28 |
| 8 | Nocturne | +0.83 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | +0.79 |
| 9 | Poppy | +0.82 | +1.00 | +1.00 | +1.00 | +0.08 | +1.00 | +0.24 |
| 10 | Fizz | +0.82 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | +0.34 |
| 11 | Jax | +0.82 | +1.00 | +1.00 | +1.00 | +0.06 | +1.00 | +0.18 |
| 12 | Lee Sin | +0.82 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | +0.23 |
| 13 | Galio | +0.81 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | +0.16 |
| 14 | Vayne | +0.81 | +1.00 | +1.00 | +1.00 | −0.03 | – | +0.68 |
| 15 | Diana | +0.81 | +1.00 | +1.00 | +1.00 | +0.10 | +1.00 | −0.12 |
| 16 | Shen | +0.81 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | +0.22 |
| 17 | Kassadin | +0.81 | +1.00 | +1.00 | +1.00 | −0.13 | +1.00 | +0.54 |
| 18 | Xin Zhao | +0.81 | +1.00 | +1.00 | +1.00 | +0.10 | +1.00 | −0.14 |
| 19 | Alistar | +0.81 | +1.00 | +1.00 | +1.00 | +0.00 | +1.00 | +0.12 |
| 20 | Kled | +0.80 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | +0.28 |
| 21 | Garen | +0.80 | +1.00 | +1.00 | +1.00 | +0.05 | +1.00 | −0.06 |
| 22 | Sett | +0.80 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | +0.08 |
| 23 | Irelia | +0.80 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | +0.10 |
| 24 | Sejuani | +0.80 | +1.00 | +1.00 | +1.00 | +0.00 | +1.00 | +0.03 |
| 25 | Kennen | +0.80 | +1.00 | +1.00 | +1.00 | +0.09 | – | +0.14 |
| 26 | Yorick | +0.80 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | +0.14 |
| 27 | Gangplank | +0.80 | +1.00 | +1.00 | +1.00 | +0.02 | +1.00 | −0.06 |
| 28 | Yasuo | +0.80 | +1.00 | +1.00 | +0.99 | −0.01 | +1.00 | +0.03 |
| 29 | Rek'Sai | +0.80 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | +0.01 |
| 30 | Maokai | +0.80 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | +0.04 |
| 31 | Fiora | +0.80 | +1.00 | +1.00 | +1.00 | −0.27 | +1.00 | +0.78 |
| 32 | Tahm Kench | +0.80 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | −0.06 |
| 33 | Viego | +0.80 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | +0.16 |
| 34 | Rammus | +0.80 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | +0.22 |
| 35 | Volibear | +0.80 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.07 |
| 36 | Trundle | +0.80 | +1.00 | +1.00 | +1.00 | −0.10 | +1.00 | +0.24 |
| 37 | Udyr | +0.80 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.02 |
| 38 | Sion | +0.80 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | +0.09 |
| 39 | Warwick | +0.80 | +1.00 | +1.00 | +1.00 | −0.10 | +1.00 | +0.21 |
| 40 | Dr. Mundo | +0.79 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.02 |
| 41 | Zac | +0.79 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | +0.03 |
| 42 | Renekton | +0.79 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | +0.04 |
| 43 | Teemo | +0.79 | +1.00 | +1.00 | +1.00 | +0.00 | – | +0.23 |
| 44 | Tryndamere | +0.79 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | +0.00 |
| 45 | Shyvana | +0.79 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | +0.01 |
| 46 | Nasus | +0.79 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | −0.10 |
| 47 | Kog'Maw | +0.79 | +1.00 | +1.00 | +1.00 | −0.01 | – | +0.17 |
| 48 | Kindred | +0.79 | +1.00 | +1.00 | +1.00 | +0.06 | – | −0.02 |
| 49 | Gragas | +0.79 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | −0.09 |
| 50 | Urgot | +0.78 | +1.00 | +1.00 | +1.00 | +0.02 | +0.95 | −0.30 |
| 51 | Olaf | +0.78 | +1.00 | +1.00 | +1.00 | −0.11 | +1.00 | +0.00 |
| 52 | Bel'Veth | +0.78 | +1.00 | +1.00 | +1.00 | −0.11 | +1.00 | −0.03 |
| 53 | Lulu | +0.78 | +1.00 | +1.00 | +1.00 | +0.03 | – | −0.02 |
| 54 | Heimerdinger | +0.78 | +1.00 | +1.00 | +1.00 | +0.01 | – | −0.02 |
| 55 | Elise | +0.78 | +1.00 | +1.00 | +1.00 | +0.03 | – | −0.08 |
| 56 | Ivern | +0.77 | +1.00 | +1.00 | +1.00 | −0.04 | – | −0.01 |
| 57 | Kayle | +0.77 | +1.00 | +1.00 | +1.00 | −0.02 | – | −0.05 |
| 58 | Aphelios | +0.77 | +1.00 | +1.00 | +1.00 | −0.00 | – | −0.12 |
| 59 | Briar | +0.77 | +1.00 | +1.00 | +1.00 | −0.20 | +1.00 | −0.05 |
| 60 | Malzahar | +0.77 | +1.00 | +1.00 | +1.00 | −0.02 | – | −0.16 |
| 61 | Swain | +0.76 | +1.00 | +1.00 | +1.00 | +0.06 | – | −0.47 |
| 62 | Pantheon | +0.76 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | −0.54 |
| 63 | Illaoi | +0.75 | +0.99 | +0.96 | +0.99 | −0.07 | +0.90 | −0.28 |
| 64 | Ornn | +0.74 | +1.00 | +1.00 | +1.00 | −0.05 | +0.53 | −0.11 |
| 65 | Twisted Fate | +0.73 | +1.00 | +1.00 | +1.00 | −0.06 | – | −0.71 |
| 66 | Zaahen | +0.68 | +0.49 | +1.00 | +1.00 | −0.07 | +1.00 | +0.34 |
| 67 | Yone | +0.62 | +1.00 | +1.00 | +0.59 | −0.13 | +0.17 | +0.05 |
| 68 | Wukong | +0.61 | +1.00 | +1.00 | +1.00 | −0.02 | −1.00 | +0.33 |
| 69 | Kayn | +0.60 | +0.69 | +0.69 | +0.84 | −0.09 | +0.84 | +0.34 |
| 70 | Gnar | +0.60 | +1.00 | +1.00 | +1.00 | −0.03 | −1.00 | +0.03 |
| 71 | Nilah | +0.56 | +0.00 | +1.00 | +1.00 | +0.01 | +1.00 | +0.15 |
| 72 | Braum | +0.54 | +1.00 | +0.08 | +1.00 | −0.04 | +0.90 | −0.20 |
| 73 | Gwen | +0.51 | +0.97 | +0.22 | +1.00 | −0.10 | +0.22 | +0.15 |
| 74 | Leona | +0.47 | +0.96 | −0.11 | +0.93 | −0.03 | +0.72 | +0.09 |
| 75 | Quinn | +0.45 | −0.12 | +1.00 | +1.00 | +0.01 | – | −0.35 |
| 76 | Graves | +0.45 | +1.00 | +1.00 | −1.00 | +0.33 | +1.00 | −0.09 |
| 77 | Janna | +0.43 | +0.76 | +0.76 | +0.00 | +0.04 | – | −0.07 |
| 78 | Hecarim | +0.40 | +1.00 | +1.00 | −1.00 | −0.03 | +1.00 | +0.12 |
| 79 | Hwei | +0.38 | −0.08 | +0.68 | +1.00 | +0.03 | – | −0.17 |
| 80 | Mordekaiser | +0.38 | +0.11 | +0.58 | +0.87 | −0.09 | +0.43 | +0.11 |
| 81 | Cho'Gath | +0.34 | +1.00 | −0.77 | +1.00 | −0.06 | +1.00 | −0.16 |
| 82 | Amumu | +0.33 | +0.66 | −0.42 | +1.00 | +0.02 | +0.79 | −0.23 |
| 83 | Rakan | +0.32 | −1.00 | +1.00 | +1.00 | +0.08 | +1.00 | +0.26 |
| 84 | Ambessa | +0.32 | −1.00 | +1.00 | +1.00 | +0.04 | +1.00 | +0.26 |
| 85 | Malphite | +0.31 | −1.00 | +1.00 | +1.00 | +0.00 | +1.00 | +0.28 |
| 86 | Samira | +0.26 | −0.25 | +0.43 | +1.00 | −0.04 | – | −0.09 |
| 87 | Smolder | +0.24 | −1.00 | +1.00 | +1.00 | +0.14 | – | −0.04 |
| 88 | Corki | +0.23 | +1.00 | −1.00 | +1.00 | +0.02 | – | +0.00 |
| 89 | Kalista | +0.22 | −1.00 | +0.98 | +1.00 | +0.02 | – | −0.04 |
| 90 | Anivia | +0.22 | −0.00 | +0.00 | +1.00 | −0.09 | – | +0.17 |
| 91 | Taric | +0.21 | +0.07 | +0.58 | +0.46 | −0.01 | −0.45 | +0.01 |
| 92 | Draven | +0.19 | +0.65 | +0.83 | −1.00 | −0.02 | – | −0.01 |
| 93 | Darius | +0.15 | +1.00 | −0.85 | +1.00 | −0.06 | −0.85 | +0.22 |
| 94 | Vel'Koz | +0.14 | −0.04 | −0.35 | +1.00 | +0.18 | – | −0.11 |
| 95 | K'Sante | +0.09 | +0.00 | −1.00 | +1.00 | −0.02 | +1.00 | +0.93 |
| 96 | Riven | +0.05 | −1.00 | +0.00 | +1.00 | −0.02 | +1.00 | +0.10 |
| 97 | Vi | +0.05 | −1.00 | +0.00 | +1.00 | −0.01 | +1.00 | +0.01 |
| 98 | Lillia | +0.04 | +0.09 | −0.94 | +0.83 | −0.02 | +0.82 | +0.28 |
| 99 | Ziggs | −0.04 | +0.00 | −1.00 | +1.00 | +0.05 | – | +0.04 |
| 100 | Tristana | −0.12 | −1.00 | +0.00 | +1.00 | +0.24 | −1.00 | −0.03 |
| 101 | Neeko | −0.22 | +1.00 | −1.00 | −1.00 | +0.01 | – | −0.02 |
| 102 | Fiddlesticks | −0.24 | +1.00 | −1.00 | −1.00 | −0.07 | – | −0.11 |
| 103 | Rumble | −0.25 | −1.00 | −1.00 | +1.00 | −0.02 | +0.52 | −0.01 |
| 104 | Rell | −0.28 | +1.00 | −1.00 | −1.00 | +0.17 | −1.00 | −0.16 |
| 105 | Nautilus | −0.29 | +1.00 | −1.00 | −1.00 | +0.12 | −1.00 | −0.17 |
| 106 | Zeri | −0.29 | −1.00 | −1.00 | +1.00 | +0.10 | – | +0.44 |
| 107 | Brand | −0.30 | −0.83 | −1.00 | +1.00 | −0.01 | – | −0.22 |
| 108 | Ashe | −0.31 | −1.00 | −1.00 | +1.00 | +0.01 | – | +0.43 |
| 109 | Naafiri | −0.31 | −1.00 | +0.00 | −1.00 | +0.10 | +1.00 | +0.47 |
| 110 | Orianna | −0.34 | −1.00 | −1.00 | +1.00 | +0.00 | – | −0.04 |
| 111 | Syndra | −0.34 | −1.00 | −1.00 | +1.00 | +0.01 | – | −0.12 |
| 112 | Xayah | −0.34 | −1.00 | −1.00 | +1.00 | −0.01 | – | −0.10 |
| 113 | Cassiopeia | −0.34 | −1.00 | −1.00 | +1.00 | −0.01 | – | −0.13 |
| 114 | Aurora | −0.34 | −1.00 | −1.00 | +1.00 | −0.03 | – | −0.09 |
| 115 | Aatrox | −0.36 | −0.99 | +0.93 | −1.00 | −0.14 | −1.00 | −0.41 |
| 116 | Zed | −0.37 | −1.00 | −1.00 | +1.00 | −0.07 | −1.00 | +0.76 |
| 117 | Locke | −0.38 | −1.00 | −1.00 | +1.00 | −0.10 | −0.34 | −0.60 |
| 118 | Katarina | −0.41 | −1.00 | −1.00 | +1.00 | −0.04 | −1.00 | −0.02 |
| 119 | Veigar | −0.48 | −1.00 | −1.00 | +0.33 | +0.05 | – | −0.03 |
| 120 | Vladimir | −0.50 | −1.00 | +0.26 | −1.00 | −0.13 | −1.00 | +0.02 |
| 121 | Karthus | −0.50 | −1.00 | −1.00 | +0.00 | +0.03 | +0.00 | −0.17 |
| 122 | Twitch | −0.58 | −1.00 | −1.00 | +0.00 | −0.05 | – | −0.23 |
| 123 | Jhin | −0.60 | −1.00 | −1.00 | −0.02 | −0.03 | – | −0.70 |
| 124 | Akali | −0.68 | −1.00 | −0.98 | −0.88 | −0.01 | −0.18 | +0.20 |
| 125 | Aurelion Sol | −0.70 | −1.00 | −1.00 | −1.00 | +0.48 | – | +0.03 |
| 126 | Ezreal | −0.73 | −0.98 | −0.85 | −0.96 | −0.01 | – | +0.00 |
| 127 | Morgana | −0.76 | −1.00 | −1.00 | −1.00 | −0.00 | −0.65 | +0.03 |
| 128 | Lucian | −0.76 | −1.00 | −1.00 | −1.00 | −0.02 | – | +0.28 |
| 129 | Ahri | −0.77 | −1.00 | −1.00 | −1.00 | −0.00 | – | +0.20 |
| 130 | Annie | −0.77 | −1.00 | −1.00 | −1.00 | +0.01 | – | +0.12 |
| 131 | LeBlanc | −0.77 | −1.00 | −1.00 | −1.00 | +0.03 | – | +0.04 |
| 132 | Zoe | −0.77 | −1.00 | −1.00 | −1.00 | +0.04 | – | −0.04 |
| 133 | Sona | −0.77 | −1.00 | −1.00 | −1.00 | +0.03 | – | +0.00 |
| 134 | Karma | −0.77 | −1.00 | −1.00 | −1.00 | +0.03 | – | +0.00 |
| 135 | Milio | −0.77 | −1.00 | −1.00 | −1.00 | +0.04 | – | −0.04 |
| 136 | Jinx | −0.78 | −1.00 | −1.00 | −1.00 | +0.03 | – | −0.03 |
| 137 | Nunu & Willump | −0.78 | −1.00 | −1.00 | −1.00 | +0.15 | −1.00 | +0.02 |
| 138 | Xerath | −0.78 | −1.00 | −1.00 | −1.00 | +0.02 | – | −0.02 |
| 139 | Sivir | −0.78 | −1.00 | −1.00 | −1.00 | −0.05 | – | +0.19 |
| 140 | Taliyah | −0.78 | −1.00 | −1.00 | −1.00 | +0.02 | – | −0.04 |
| 141 | Akshan | −0.78 | −1.00 | −1.00 | −1.00 | −0.04 | – | +0.12 |
| 142 | Kha'Zix | −0.78 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | +0.41 |
| 143 | Vex | −0.78 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.03 |
| 144 | Senna | −0.78 | −1.00 | −1.00 | −1.00 | +0.05 | – | −0.23 |
| 145 | Nami | −0.78 | −1.00 | −1.00 | −1.00 | +0.01 | – | −0.13 |
| 146 | Nidalee | −0.78 | −1.00 | −1.00 | −0.94 | −0.04 | – | −0.23 |
| 147 | Ryze | −0.79 | −1.00 | −1.00 | −1.00 | −0.02 | – | −0.06 |
| 148 | Zilean | −0.79 | −1.00 | −1.00 | −1.00 | −0.06 | – | +0.01 |
| 149 | Lux | −0.79 | −1.00 | −1.00 | −1.00 | +0.02 | – | −0.22 |
| 150 | Soraka | −0.79 | −1.00 | −1.00 | −1.00 | −0.03 | – | −0.14 |
| 151 | Mel | −0.79 | −1.00 | −1.00 | −1.00 | −0.05 | – | −0.09 |
| 152 | Lissandra | −0.79 | −1.00 | −1.00 | −1.00 | −0.08 | – | −0.02 |
| 153 | Yunara | −0.79 | −1.00 | −1.00 | −1.00 | +0.00 | – | −0.28 |
| 154 | Varus | −0.79 | −1.00 | −1.00 | −1.00 | −0.03 | – | −0.19 |
| 155 | Miss Fortune | −0.79 | −1.00 | −1.00 | −1.00 | −0.02 | – | −0.24 |
| 156 | Zyra | −0.80 | −1.00 | −1.00 | −1.00 | −0.02 | – | −0.27 |
| 157 | Qiyana | −0.80 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | +0.04 |
| 158 | Evelynn | −0.80 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | +0.16 |
| 159 | Seraphine | −0.80 | −1.00 | −1.00 | −1.00 | −0.05 | – | −0.18 |
| 160 | Blitzcrank | −0.80 | −1.00 | −1.00 | −1.00 | +0.00 | −1.00 | +0.06 |
| 161 | Kai'Sa | −0.80 | −1.00 | −1.00 | −1.00 | −0.08 | – | −0.13 |
| 162 | Singed | −0.80 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | +0.01 |
| 163 | Bard | −0.80 | −1.00 | −1.00 | −1.00 | −0.07 | – | −0.20 |
| 164 | Yuumi | −0.80 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | +0.03 |
| 165 | Viktor | −0.81 | −1.00 | −1.00 | −1.00 | −0.06 | – | −0.30 |
| 166 | Caitlyn | −0.81 | −1.00 | −1.00 | −1.00 | −0.05 | −1.00 | −0.05 |
| 167 | Thresh | −0.81 | −1.00 | −1.00 | −1.00 | −0.12 | −1.00 | +0.06 |
| 168 | Talon | −0.82 | −1.00 | −1.00 | −1.00 | −0.06 | −1.00 | −0.17 |
| 169 | Shaco | −0.82 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | −0.26 |
| 170 | Ekko | −0.82 | −1.00 | −1.00 | −1.00 | −0.08 | −1.00 | −0.26 |
| 171 | Pyke | −0.83 | −1.00 | −1.00 | −1.00 | −0.15 | −1.00 | −0.06 |
| 172 | Renata Glasc | −0.83 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.91 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Azir's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Azir's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Azir` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Sivir (net +1.08)

- **0.80** spell shield: Spell Shield's spell shield blocks Azir's Emperor's Divide. Spell shield for 1.5 s, long enough to use ahead of Emperor's Divide. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Azir R Emperor's Divide)
- **0.56** spell shield: Spell Shield's spell shield blocks Azir's Shifting Sands. Spell shield for 1.5 s, long enough to use ahead of Shifting Sands. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Azir E Shifting Sands)

#### 2. Lissandra (net +1.00)

- **0.80** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Azir's Emperor's Divide. Untargetable for 2.5 s, long enough to use ahead of Emperor's Divide. (Lissandra R Frozen Tomb → Azir R Emperor's Divide)
- **0.31** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Azir's Shifting Sands. Untargetable for 2.5 s, long enough to use ahead of Shifting Sands. (Lissandra R Frozen Tomb → Azir E Shifting Sands)
- **0.16** dash stop: Frozen Tomb's knockdown can stop Azir's Shifting Sands mid-dash. Must land during the dash. Fails if the dashing unit is crowd control immune, displacement immune, untargetable or spell shielded. (Lissandra R Frozen Tomb → Azir E Shifting Sands)

#### 3. Nocturne (net +0.99)

- **0.80** spell shield: Shroud of Darkness's spell shield blocks Azir's Emperor's Divide. Spell shield for 1.5 s, long enough to use ahead of Emperor's Divide. A spell shield blocks only the first enemy ability that reaches it. (Nocturne W Shroud of Darkness → Azir R Emperor's Divide)
- **0.60** spell shield: Shroud of Darkness's spell shield blocks Azir's Shifting Sands. Spell shield for 1.5 s, long enough to use ahead of Shifting Sands. A spell shield blocks only the first enemy ability that reaches it. (Nocturne W Shroud of Darkness → Azir E Shifting Sands)
- **0.16** cc immunity: Paranoia is displacement immune, ignoring Azir's Emperor's Divide (airborne) during it. Only during Paranoia. (Nocturne R Paranoia → Azir R Emperor's Divide)
- Watch out: Azir's basic attacks reach 425 units farther than Nocturne's (550 vs 125 attack range).

#### 4. Bard (net +0.96)

- **0.80** untargetable: Tempered Fate makes Bard untargetable, dodging Azir's Emperor's Divide. Untargetable for 2.5 s, long enough to use ahead of Emperor's Divide. (Bard R Tempered Fate → Azir R Emperor's Divide)
- **0.31** untargetable: Tempered Fate makes Bard untargetable, dodging Azir's Shifting Sands. Untargetable for 2.5 s, long enough to use ahead of Shifting Sands. (Bard R Tempered Fate → Azir E Shifting Sands)

#### 5. Vladimir (net +0.92)

- **0.80** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Azir's Emperor's Divide. Untargetable for 2 s, long enough to use ahead of Emperor's Divide. (Vladimir W Sanguine Pool → Azir R Emperor's Divide)
- **0.60** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Azir's Shifting Sands. Untargetable for 2 s, long enough to use ahead of Shifting Sands. (Vladimir W Sanguine Pool → Azir E Shifting Sands)
- Watch out: Azir's basic attacks reach 100 units farther than Vladimir's (550 vs 450 attack range).

#### 6. Xayah (net +0.90)

- **0.75** untargetable: Featherstorm makes Xayah untargetable, dodging Azir's Emperor's Divide. Untargetable for 1.5 s, long enough to use ahead of Emperor's Divide. (Xayah R Featherstorm → Azir R Emperor's Divide)
- **0.30** untargetable: Featherstorm makes Xayah untargetable, dodging Azir's Shifting Sands. Untargetable for 1.5 s, long enough to use ahead of Shifting Sands. (Xayah R Featherstorm → Azir E Shifting Sands)

#### 7. Aurora (net +0.88)

- **0.75** untargetable: Between Worlds makes Aurora untargetable, dodging Azir's Emperor's Divide. Untargetable for 0.4 s; Emperor's Divide takes 0.9 s to land, enough to react. Does not destroy inbound projectiles. (Aurora R Between Worlds → Azir R Emperor's Divide)
- **0.18** untargetable: Between Worlds makes Aurora untargetable, dodging Azir's Shifting Sands. Untargetable for 0.4 s; Shifting Sands lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. Does not destroy inbound projectiles. (Aurora R Between Worlds → Azir E Shifting Sands)
- **0.16** cc immunity: Between Worlds is displacement immune, ignoring Azir's Emperor's Divide (airborne) during it. Only during Between Worlds (0.4 s). (Aurora R Between Worlds → Azir R Emperor's Divide)

#### 8. Fizz (net +0.85)

- **0.80** untargetable: Playful makes Fizz untargetable, dodging Azir's Emperor's Divide. Untargetable for 0.75 s; Emperor's Divide takes 0.9 s to land, enough to react. (Fizz E Playful → Azir R Emperor's Divide)
- **0.36** untargetable: Playful makes Fizz untargetable, dodging Azir's Shifting Sands. Untargetable for 0.75 s; Shifting Sands lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. (Fizz E Playful → Azir E Shifting Sands)
- Watch out: Azir's basic attacks reach 375 units farther than Fizz's (550 vs 175 attack range).

#### 9. Fiora (net +0.83)

- **0.90** parry: Riposte parries Azir's Emperor's Divide and stuns back. Parry for 0.75 s; Emperor's Divide takes 0.9 s to land, enough to react. Negating Emperor's Divide's immobilizing effect turns Riposte's slow into a stun (2 s). (Fiora W Riposte → Azir R Emperor's Divide)
- **0.36** parry: Riposte parries Azir's Shifting Sands. Parry for 0.75 s; Shifting Sands lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. (Fiora W Riposte → Azir E Shifting Sands)
- **0.06** attack speed slow: Riposte cuts Azir's attack speed by 25% for 2 s. 2 s on a 16 s cooldown. (Fiora W Riposte → Azir basic attacks)
- Watch out: Azir's basic attacks reach 400 units farther than Fiora's (550 vs 150 attack range).

#### 10. Rek'Sai (net +0.83)

- **0.80** untargetable: Void Rush makes Rek'Sai untargetable, dodging Azir's Emperor's Divide. Untargetable for 1.5 s, long enough to use ahead of Emperor's Divide. (Rek'Sai R Void Rush → Azir R Emperor's Divide)
- **0.31** untargetable: Void Rush makes Rek'Sai untargetable, dodging Azir's Shifting Sands. Untargetable for 1.5 s, long enough to use ahead of Shifting Sands. (Rek'Sai R Void Rush → Azir E Shifting Sands)
- **0.16** cc immunity: Void Rush is displacement immune, ignoring Azir's Emperor's Divide (airborne) during it. Only during Void Rush (1.5 s). (Rek'Sai R Void Rush → Azir R Emperor's Divide)
- Watch out: Azir's basic attacks reach 375 units farther than Rek'Sai's (550 vs 175 attack range).

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Sivir | +1.08 | 1.08 | 0.00 |  |
| 2 | Lissandra | +1.00 | 1.00 | 0.00 |  |
| 3 | Nocturne | +0.99 | 1.26 | 0.27 |  |
| 4 | Bard | +0.96 | 0.96 | 0.00 |  |
| 5 | Vladimir | +0.92 | 1.10 | 0.18 |  |
| 6 | Xayah | +0.90 | 0.90 | 0.00 |  |
| 7 | Aurora | +0.88 | 0.88 | 0.00 |  |
| 8 | Fizz | +0.85 | 0.98 | 0.13 |  |
| 9 | Fiora | +0.83 | 1.10 | 0.27 |  |
| 10 | Rek'Sai | +0.83 | 1.00 | 0.17 |  |
| 11 | Camille | +0.80 | 0.93 | 0.13 |  |
| 12 | Evelynn | +0.72 | 0.90 | 0.18 |  |
| 13 | Shaco | +0.72 | 0.90 | 0.18 |  |
| 14 | Maokai | +0.71 | 0.98 | 0.27 |  |
| 15 | Morgana | +0.71 | 0.84 | 0.13 |  |
| 16 | Gwen | +0.70 | 0.97 | 0.27 |  |
| 17 | Master Yi | +0.68 | 1.04 | 0.36 |  |
| 18 | Zed | +0.66 | 0.84 | 0.18 |  |
| 19 | Zaahen | +0.66 | 0.83 | 0.17 |  |
| 20 | Kled | +0.64 | 0.74 | 0.10 |  |
| 21 | Kayle | +0.61 | 0.61 | 0.00 |  |
| 22 | Udyr | +0.59 | 0.86 | 0.27 |  |
| 23 | Kalista | +0.56 | 0.56 | 0.00 |  |
| 24 | Yuumi | +0.52 | 0.98 | 0.46 |  |
| 25 | Vex | +0.51 | 0.51 | 0.00 |  |
| 26 | Samira | +0.47 | 0.47 | 0.00 | projectile block (Blade Whirl) |
| 27 | Mel | +0.46 | 0.46 | 0.00 | projectile block (Rebuttal) |
| 28 | Alistar | +0.39 | 0.66 | 0.27 |  |
| 29 | Warwick | +0.36 | 1.06 | 0.70 |  |
| 30 | Ahri | +0.36 | 0.36 | 0.00 |  |
| 31 | Hwei | +0.36 | 0.36 | 0.00 |  |
| 32 | Jinx | +0.36 | 0.36 | 0.00 |  |
| 33 | Jax | +0.35 | 0.62 | 0.27 | attack dodge (Counter Strike) |
| 34 | Teemo | +0.35 | 0.35 | 0.00 |  |
| 35 | Veigar | +0.35 | 0.35 | 0.00 |  |
| 36 | Viktor | +0.35 | 0.35 | 0.00 |  |
| 37 | Kayn | +0.31 | 0.90 | 0.59 |  |
| 38 | Olaf | +0.30 | 0.83 | 0.53 |  |
| 39 | Yasuo | +0.30 | 0.47 | 0.17 | projectile block (Wind Wall) |
| 40 | Cassiopeia | +0.29 | 0.29 | 0.00 |  |
| 41 | Xin Zhao | +0.28 | 0.53 | 0.25 |  |
| 42 | Malzahar | +0.26 | 0.63 | 0.37 |  |
| 43 | Sion | +0.25 | 0.83 | 0.58 |  |
| 44 | Nilah | +0.25 | 0.47 | 0.22 |  |
| 45 | Lulu | +0.25 | 0.25 | 0.00 |  |
| 46 | Braum | +0.23 | 0.50 | 0.27 | projectile block (Unbreakable) |
| 47 | Yone | +0.23 | 0.36 | 0.13 |  |
| 48 | K'Sante | +0.19 | 0.32 | 0.13 |  |
| 49 | Rengar | +0.15 | 0.68 | 0.53 |  |
| 50 | Gangplank | +0.14 | 0.67 | 0.53 |  |
| 51 | Pantheon | +0.11 | 0.76 | 0.65 |  |
| 52 | Tristana | +0.09 | 0.09 | 0.00 |  |
| 53 | Malphite | +0.07 | 0.34 | 0.27 |  |
| 54 | Milio | +0.06 | 0.06 | 0.00 |  |
| 55 | Aphelios | +0.05 | 0.05 | 0.00 |  |
| 56 | Heimerdinger | +0.05 | 0.05 | 0.00 |  |
| 57 | Jarvan IV | +0.03 | 0.16 | 0.13 |  |
| 58 | Annie | +0.03 | 0.03 | 0.00 |  |
| 59 | Hecarim | 0.00 | 0.17 | 0.17 |  |
| 60 | Anivia | 0.00 | 0.00 | 0.00 |  |
| 61 | Ashe | 0.00 | 0.00 | 0.00 |  |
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
| 92 | Ziggs | 0.00 | 0.00 | 0.00 |  |
| 93 | Zilean | 0.00 | 0.00 | 0.00 |  |
| 94 | Zoe | 0.00 | 0.00 | 0.00 |  |
| 95 | Zyra | 0.00 | 0.00 | 0.00 |  |
| 96 | Ornn | -0.01 | 0.16 | 0.17 |  |
| 97 | Volibear | -0.02 | 0.16 | 0.18 |  |
| 98 | Shen | -0.03 | 0.60 | 0.63 | attack block (Spirit's Refuge) |
| 99 | Thresh | -0.04 | 0.00 | 0.04 |  |
| 100 | Varus | -0.05 | 0.00 | 0.05 |  |
| 101 | Poppy | -0.06 | 0.41 | 0.47 |  |
| 102 | Aurelion Sol | -0.06 | 0.00 | 0.06 |  |
| 103 | Graves | -0.06 | 0.00 | 0.06 |  |
| 104 | Viego | -0.07 | 0.16 | 0.23 |  |
| 105 | Amumu | -0.08 | 0.19 | 0.27 |  |
| 106 | Zac | -0.11 | 0.37 | 0.48 |  |
| 107 | Illaoi | -0.11 | 0.16 | 0.27 |  |
| 108 | Sett | -0.11 | 0.16 | 0.27 |  |
| 109 | Shyvana | -0.11 | 0.16 | 0.27 |  |
| 110 | Rakan | -0.11 | 0.00 | 0.11 |  |
| 111 | Ivern | -0.12 | 0.00 | 0.12 |  |
| 112 | Briar | -0.13 | 0.00 | 0.13 |  |
| 113 | Sylas | -0.13 | 0.00 | 0.13 |  |
| 114 | Urgot | -0.13 | 0.00 | 0.13 |  |
| 115 | Quinn | -0.14 | 0.00 | 0.14 |  |
| 116 | Rammus | -0.15 | 0.27 | 0.42 |  |
| 117 | Lillia | -0.15 | 0.00 | 0.15 |  |
| 118 | Wukong | -0.17 | 0.00 | 0.17 |  |
| 119 | Rell | -0.17 | 0.00 | 0.17 |  |
| 120 | Akali | -0.18 | 0.00 | 0.18 |  |
| 121 | Ambessa | -0.18 | 0.00 | 0.18 |  |
| 122 | Bel'Veth | -0.18 | 0.00 | 0.18 |  |
| 123 | Ekko | -0.18 | 0.00 | 0.18 |  |
| 124 | Lee Sin | -0.18 | 0.00 | 0.18 |  |
| 125 | Qiyana | -0.18 | 0.00 | 0.18 |  |
| 126 | Riven | -0.18 | 0.00 | 0.18 |  |
| 127 | Talon | -0.18 | 0.00 | 0.18 |  |
| 128 | Caitlyn | -0.22 | 0.06 | 0.28 |  |
| 129 | Singed | -0.23 | 0.30 | 0.53 |  |
| 130 | Irelia | -0.23 | 0.00 | 0.23 |  |
| 131 | Vi | -0.24 | 0.16 | 0.40 |  |
| 132 | Akshan | -0.24 | 0.00 | 0.24 |  |
| 133 | Aatrox | -0.25 | 0.00 | 0.25 |  |
| 134 | Nautilus | -0.25 | 0.00 | 0.25 |  |
| 135 | Tryndamere | -0.25 | 0.00 | 0.25 |  |
| 136 | Nasus | -0.26 | 0.27 | 0.53 |  |
| 137 | Pyke | -0.26 | 0.00 | 0.26 |  |
| 138 | Vel'Koz | -0.26 | 0.00 | 0.26 |  |
| 139 | Diana | -0.27 | 0.00 | 0.27 |  |
| 140 | Kassadin | -0.27 | 0.00 | 0.27 |  |
| 141 | Kha'Zix | -0.27 | 0.00 | 0.27 |  |
| 142 | Leona | -0.27 | 0.00 | 0.27 |  |
| 143 | Locke | -0.27 | 0.00 | 0.27 |  |
| 144 | Renekton | -0.27 | 0.00 | 0.27 |  |
| 145 | Sejuani | -0.27 | 0.00 | 0.27 |  |
| 146 | Jhin | -0.28 | 0.00 | 0.28 |  |
| 147 | Lucian | -0.28 | 0.00 | 0.28 |  |
| 148 | Miss Fortune | -0.28 | 0.00 | 0.28 |  |
| 149 | Xerath | -0.31 | 0.00 | 0.31 |  |
| 150 | Ryze | -0.35 | 0.00 | 0.35 |  |
| 151 | Twisted Fate | -0.35 | 0.00 | 0.35 |  |
| 152 | Gragas | -0.37 | 0.00 | 0.37 |  |
| 153 | Fiddlesticks | -0.38 | 0.00 | 0.38 |  |
| 154 | Garen | -0.39 | 0.11 | 0.50 |  |
| 155 | Janna | -0.40 | 0.00 | 0.40 |  |
| 156 | Karthus | -0.41 | 0.00 | 0.41 |  |
| 157 | Mordekaiser | -0.44 | 0.06 | 0.50 |  |
| 158 | Katarina | -0.46 | 0.00 | 0.46 |  |
| 159 | Skarner | -0.47 | 0.06 | 0.53 |  |
| 160 | Taliyah | -0.48 | 0.00 | 0.48 |  |
| 161 | Darius | -0.50 | 0.00 | 0.50 |  |
| 162 | Trundle | -0.50 | 0.00 | 0.50 |  |
| 163 | Yorick | -0.50 | 0.00 | 0.50 |  |
| 164 | Tahm Kench | -0.51 | 0.00 | 0.51 |  |
| 165 | Blitzcrank | -0.53 | 0.00 | 0.53 |  |
| 166 | Cho'Gath | -0.53 | 0.00 | 0.53 |  |
| 167 | Dr. Mundo | -0.53 | 0.00 | 0.53 |  |
| 168 | Rumble | -0.53 | 0.00 | 0.53 |  |
| 169 | Taric | -0.53 | 0.00 | 0.53 |  |
| 170 | Naafiri | -0.55 | 0.00 | 0.55 |  |
| 171 | Galio | -0.73 | 0.00 | 0.73 |  |
| 172 | Nunu & Willump | -0.78 | 0.12 | 0.90 |  |

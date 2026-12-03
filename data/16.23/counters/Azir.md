# Counters to Azir (patch 26.23)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Azir: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Azir wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Azir --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Sylas | +0.86 | +1.00 | +1.00 | +1.00 | +0.38 | +1.00 | +0.04 |
| 2 | Jayce | +0.83 | +1.00 | +1.00 | +1.00 | +0.10 | +1.00 | +0.37 |
| 3 | Nocturne | +0.83 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | +0.74 |
| 4 | Camille | +0.83 | +1.00 | +1.00 | +1.00 | +0.07 | +1.00 | +0.31 |
| 5 | Fiora | +0.83 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | +0.78 |
| 6 | Poppy | +0.82 | +1.00 | +1.00 | +1.00 | +0.07 | +1.00 | +0.24 |
| 7 | Master Yi | +0.82 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.55 |
| 8 | Fizz | +0.82 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | +0.36 |
| 9 | Lee Sin | +0.82 | +1.00 | +1.00 | +1.00 | +0.02 | +1.00 | +0.33 |
| 10 | Jax | +0.82 | +1.00 | +1.00 | +1.00 | +0.06 | +1.00 | +0.19 |
| 11 | Kassadin | +0.82 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | +0.53 |
| 12 | Galio | +0.81 | +1.00 | +1.00 | +1.00 | +0.02 | +1.00 | +0.20 |
| 13 | Shen | +0.81 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | +0.23 |
| 14 | Riven | +0.81 | +1.00 | +1.00 | +1.00 | −0.00 | +1.00 | +0.20 |
| 15 | Vayne | +0.81 | +1.00 | +1.00 | +1.00 | −0.04 | – | +0.63 |
| 16 | Alistar | +0.80 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | +0.16 |
| 17 | Xin Zhao | +0.80 | +1.00 | +1.00 | +1.00 | +0.08 | +1.00 | −0.15 |
| 18 | Sett | +0.80 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | +0.08 |
| 19 | Yorick | +0.80 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | +0.14 |
| 20 | Irelia | +0.80 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | +0.04 |
| 21 | Rek'Sai | +0.80 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | +0.02 |
| 22 | Maokai | +0.80 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.07 |
| 23 | Volibear | +0.80 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.09 |
| 24 | Zac | +0.80 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.06 |
| 25 | Warwick | +0.80 | +1.00 | +1.00 | +1.00 | −0.11 | +1.00 | +0.24 |
| 26 | Darius | +0.80 | +1.00 | +1.00 | +1.00 | −0.10 | +1.00 | +0.22 |
| 27 | Tahm Kench | +0.79 | +1.00 | +1.00 | +1.00 | +0.01 | +0.95 | −0.03 |
| 28 | Gangplank | +0.79 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | −0.10 |
| 29 | Udyr | +0.79 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | +0.04 |
| 30 | Yasuo | +0.79 | +1.00 | +1.00 | +0.96 | −0.01 | +1.00 | +0.04 |
| 31 | Renekton | +0.79 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | +0.05 |
| 32 | Dr. Mundo | +0.79 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | +0.02 |
| 33 | Kog'Maw | +0.79 | +1.00 | +1.00 | +1.00 | +0.02 | – | +0.17 |
| 34 | Sion | +0.79 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | −0.02 |
| 35 | Tryndamere | +0.79 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | +0.00 |
| 36 | Teemo | +0.79 | +1.00 | +1.00 | +1.00 | −0.02 | – | +0.20 |
| 37 | Nasus | +0.79 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | −0.08 |
| 38 | Olaf | +0.78 | +1.00 | +1.00 | +1.00 | −0.11 | +1.00 | +0.03 |
| 39 | Bel'Veth | +0.78 | +1.00 | +1.00 | +1.00 | −0.10 | +1.00 | −0.04 |
| 40 | Lulu | +0.78 | +1.00 | +1.00 | +1.00 | +0.02 | – | −0.00 |
| 41 | Shyvana | +0.78 | +1.00 | +1.00 | +1.00 | −0.14 | +1.00 | −0.01 |
| 42 | Urgot | +0.78 | +1.00 | +1.00 | +1.00 | +0.00 | +0.90 | −0.29 |
| 43 | Ivern | +0.77 | +1.00 | +1.00 | +1.00 | −0.04 | – | +0.01 |
| 44 | Heimerdinger | +0.77 | +1.00 | +0.98 | +1.00 | −0.01 | – | −0.04 |
| 45 | Elise | +0.77 | +1.00 | +1.00 | +1.00 | −0.01 | – | −0.13 |
| 46 | Kennen | +0.77 | +1.00 | +1.00 | +0.83 | +0.12 | – | +0.15 |
| 47 | Aphelios | +0.77 | +1.00 | +1.00 | +1.00 | −0.05 | – | −0.05 |
| 48 | Pantheon | +0.76 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | −0.53 |
| 49 | Swain | +0.76 | +1.00 | +1.00 | +1.00 | +0.07 | – | −0.46 |
| 50 | Briar | +0.76 | +1.00 | +1.00 | +1.00 | −0.25 | +1.00 | +0.01 |
| 51 | Malzahar | +0.75 | +0.92 | +1.00 | +1.00 | +0.01 | – | −0.23 |
| 52 | Nilah | +0.71 | +1.00 | +1.00 | +1.00 | +0.01 | +0.00 | +0.18 |
| 53 | Wukong | +0.63 | +1.00 | +1.00 | +0.10 | −0.04 | +1.00 | +0.33 |
| 54 | Yone | +0.62 | +1.00 | +1.00 | +0.59 | −0.13 | +0.17 | +0.04 |
| 55 | Viego | +0.60 | +1.00 | +1.00 | +1.00 | −0.05 | −1.00 | +0.14 |
| 56 | Kayn | +0.59 | +0.69 | +0.69 | +0.84 | −0.12 | +0.84 | +0.32 |
| 57 | K'Sante | +0.59 | +0.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.95 |
| 58 | Trundle | +0.59 | +1.00 | +1.00 | +1.00 | −0.14 | −1.00 | +0.27 |
| 59 | Kled | +0.55 | +1.00 | +0.00 | +1.00 | −0.07 | +1.00 | +0.28 |
| 60 | Gragas | +0.54 | +0.00 | +1.00 | +1.00 | −0.07 | +1.00 | −0.07 |
| 61 | Zaahen | +0.51 | −0.14 | +1.00 | +1.00 | −0.12 | +1.00 | +0.34 |
| 62 | Mordekaiser | +0.49 | +0.56 | +0.38 | +0.99 | −0.09 | +0.62 | +0.14 |
| 63 | Graves | +0.45 | +1.00 | +1.00 | −1.00 | +0.33 | +1.00 | −0.06 |
| 64 | Gwen | +0.42 | +0.94 | −0.01 | +1.00 | −0.13 | −0.01 | +0.15 |
| 65 | Ornn | +0.42 | −0.04 | +0.88 | +0.95 | −0.06 | +0.28 | −0.08 |
| 66 | Hecarim | +0.40 | +1.00 | +1.00 | −1.00 | −0.04 | +1.00 | +0.12 |
| 67 | Quinn | +0.39 | −0.32 | +1.00 | +1.00 | −0.01 | – | −0.38 |
| 68 | Nautilus | +0.35 | +1.00 | +0.84 | −1.00 | +0.09 | +0.84 | −0.13 |
| 69 | Gnar | +0.35 | +0.49 | +0.53 | +1.00 | −0.06 | −1.00 | +0.01 |
| 70 | Jarvan IV | +0.34 | +1.00 | −1.00 | +1.00 | +0.15 | +1.00 | +0.29 |
| 71 | Rakan | +0.33 | −1.00 | +1.00 | +1.00 | +0.09 | +1.00 | +0.27 |
| 72 | Fiddlesticks | +0.32 | +1.00 | +1.00 | −1.00 | −0.03 | – | −0.09 |
| 73 | Sejuani | +0.30 | −1.00 | +1.00 | +1.00 | +0.01 | +1.00 | +0.06 |
| 74 | Garen | +0.30 | +1.00 | −1.00 | +1.00 | +0.03 | +1.00 | −0.04 |
| 75 | Malphite | +0.30 | −1.00 | +1.00 | +1.00 | −0.10 | +1.00 | +0.29 |
| 76 | Braum | +0.30 | +1.00 | −0.79 | +1.00 | −0.04 | +0.58 | −0.18 |
| 77 | Rammus | +0.30 | −1.00 | +1.00 | +1.00 | −0.12 | +1.00 | +0.28 |
| 78 | Kindred | +0.23 | −1.00 | +1.00 | +1.00 | +0.05 | – | −0.01 |
| 79 | Draven | +0.19 | +0.65 | +0.83 | −1.00 | −0.01 | – | −0.01 |
| 80 | Twisted Fate | +0.18 | −1.00 | +1.00 | +1.00 | −0.05 | – | −0.64 |
| 81 | Rumble | +0.15 | −1.00 | +0.43 | +1.00 | −0.05 | +1.00 | +0.00 |
| 82 | Taric | +0.13 | −0.05 | +0.10 | +0.59 | −0.01 | +0.03 | −0.01 |
| 83 | Skarner | +0.13 | +0.00 | +0.00 | +1.00 | +0.18 | −1.00 | +0.11 |
| 84 | Aatrox | +0.11 | +0.83 | +0.99 | −1.00 | −0.14 | −1.00 | −0.40 |
| 85 | Akali | +0.10 | +0.20 | −0.17 | +0.47 | −0.01 | −0.07 | +0.19 |
| 86 | Samira | +0.05 | +0.34 | −0.90 | +1.00 | −0.06 | – | −0.07 |
| 87 | Cho'Gath | +0.05 | +0.83 | −1.00 | +1.00 | −0.07 | −0.84 | −0.18 |
| 88 | Kayle | +0.01 | −1.00 | +0.26 | +1.00 | −0.03 | – | −0.05 |
| 89 | Kalista | −0.01 | −1.00 | +0.20 | +1.00 | −0.03 | – | −0.05 |
| 90 | Smolder | −0.03 | −1.00 | +0.00 | +1.00 | +0.14 | – | −0.02 |
| 91 | Hwei | −0.04 | −1.00 | +0.07 | +1.00 | +0.05 | – | −0.13 |
| 92 | Leona | −0.05 | +0.97 | −0.65 | −1.00 | −0.04 | +0.72 | +0.08 |
| 93 | Illaoi | −0.09 | +0.95 | −0.13 | −0.84 | −0.07 | −1.00 | −0.23 |
| 94 | Diana | −0.09 | −1.00 | +1.00 | −1.00 | +0.10 | +1.00 | −0.14 |
| 95 | Rengar | −0.12 | −1.00 | −1.00 | +1.00 | +0.45 | +1.00 | +0.20 |
| 96 | Amumu | −0.21 | +0.66 | −1.00 | −1.00 | +0.03 | +0.79 | −0.22 |
| 97 | Neeko | −0.22 | +1.00 | −1.00 | −1.00 | +0.01 | – | −0.02 |
| 98 | Rell | −0.28 | +1.00 | −1.00 | −1.00 | +0.17 | −1.00 | −0.19 |
| 99 | Brand | −0.29 | −0.80 | −1.00 | +1.00 | −0.01 | – | −0.21 |
| 100 | Ziggs | −0.32 | −1.00 | −1.00 | +1.00 | +0.07 | – | +0.04 |
| 101 | Syndra | −0.33 | −1.00 | −1.00 | +1.00 | −0.00 | – | +0.12 |
| 102 | Corki | −0.33 | −1.00 | −1.00 | +1.00 | +0.01 | – | +0.00 |
| 103 | Orianna | −0.33 | −1.00 | −1.00 | +1.00 | +0.01 | – | −0.04 |
| 104 | Aurora | −0.35 | −1.00 | −1.00 | +1.00 | −0.06 | – | −0.10 |
| 105 | Janna | −0.37 | −0.27 | −0.27 | −1.00 | +0.04 | – | −0.03 |
| 106 | Ambessa | −0.39 | −1.00 | −1.00 | +1.00 | +0.01 | −1.00 | +0.21 |
| 107 | Zed | −0.39 | −1.00 | −1.00 | +1.00 | −0.09 | −1.00 | +0.49 |
| 108 | Vi | −0.40 | −1.00 | −1.00 | +1.00 | −0.02 | −1.00 | +0.04 |
| 109 | Vel'Koz | −0.45 | −0.52 | −0.38 | −1.00 | +0.20 | – | −0.15 |
| 110 | Veigar | −0.48 | −1.00 | −1.00 | +0.34 | +0.03 | – | −0.03 |
| 111 | Naafiri | −0.57 | −1.00 | −1.00 | −1.00 | +0.07 | +1.00 | +0.44 |
| 112 | Milio | −0.59 | −0.32 | −1.00 | −1.00 | +0.04 | – | −0.07 |
| 113 | Aurelion Sol | −0.70 | −1.00 | −1.00 | −1.00 | +0.47 | – | +0.03 |
| 114 | Bard | −0.70 | −1.00 | −1.00 | −0.58 | −0.06 | – | −0.16 |
| 115 | Zeri | −0.74 | −1.00 | −1.00 | −1.00 | +0.09 | – | +0.41 |
| 116 | Ashe | −0.76 | −1.00 | −1.00 | −1.00 | −0.01 | – | +0.45 |
| 117 | Tristana | −0.77 | −1.00 | −1.00 | −1.00 | +0.23 | −1.00 | −0.00 |
| 118 | Lucian | −0.77 | −1.00 | −1.00 | −1.00 | −0.02 | – | +0.26 |
| 119 | LeBlanc | −0.77 | −1.00 | −1.00 | −1.00 | +0.03 | – | +0.10 |
| 120 | Ahri | −0.77 | −1.00 | −1.00 | −1.00 | −0.01 | – | +0.19 |
| 121 | Annie | −0.77 | −1.00 | −1.00 | −1.00 | +0.01 | – | +0.12 |
| 122 | Sona | −0.77 | −1.00 | −1.00 | −1.00 | +0.03 | – | +0.00 |
| 123 | Karma | −0.77 | −1.00 | −1.00 | −1.00 | +0.02 | – | +0.02 |
| 124 | Zoe | −0.77 | −1.00 | −1.00 | −1.00 | +0.03 | – | −0.05 |
| 125 | Sivir | −0.78 | −1.00 | −1.00 | −1.00 | −0.06 | – | +0.20 |
| 126 | Jinx | −0.78 | −1.00 | −1.00 | −1.00 | +0.02 | – | −0.04 |
| 127 | Akshan | −0.78 | −1.00 | −1.00 | −1.00 | −0.03 | – | +0.10 |
| 128 | Nunu & Willump | −0.78 | −1.00 | −1.00 | −1.00 | +0.14 | −1.00 | +0.03 |
| 129 | Xerath | −0.78 | −1.00 | −1.00 | −1.00 | +0.01 | – | −0.03 |
| 130 | Taliyah | −0.78 | −1.00 | −1.00 | −1.00 | +0.02 | – | −0.04 |
| 131 | Lillia | −0.78 | −1.00 | −1.00 | −0.91 | −0.02 | −1.00 | +0.14 |
| 132 | Ezreal | −0.78 | −1.00 | −1.00 | −1.00 | −0.01 | – | +0.00 |
| 133 | Anivia | −0.78 | −1.00 | −1.00 | −1.00 | −0.08 | – | +0.19 |
| 134 | Vex | −0.78 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.03 |
| 135 | Senna | −0.78 | −1.00 | −1.00 | −1.00 | +0.05 | – | −0.27 |
| 136 | Cassiopeia | −0.78 | −1.00 | −1.00 | −1.00 | +0.00 | – | −0.12 |
| 137 | Xayah | −0.78 | −1.00 | −1.00 | −1.00 | −0.02 | – | −0.07 |
| 138 | Ryze | −0.78 | −1.00 | −1.00 | −1.00 | −0.02 | – | −0.06 |
| 139 | Yunara | −0.78 | −1.00 | −1.00 | −1.00 | +0.02 | – | −0.19 |
| 140 | Nami | −0.79 | −1.00 | −1.00 | −1.00 | +0.01 | – | −0.17 |
| 141 | Lissandra | −0.79 | −1.00 | −1.00 | −1.00 | −0.05 | – | −0.02 |
| 142 | Kha'Zix | −0.79 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | +0.23 |
| 143 | Zilean | −0.79 | −1.00 | −1.00 | −1.00 | −0.06 | – | −0.00 |
| 144 | Mel | −0.79 | −1.00 | −1.00 | −1.00 | −0.04 | – | −0.06 |
| 145 | Lux | −0.79 | −1.00 | −1.00 | −1.00 | +0.00 | – | −0.21 |
| 146 | Soraka | −0.79 | −1.00 | −1.00 | −1.00 | −0.02 | – | −0.14 |
| 147 | Varus | −0.79 | −1.00 | −1.00 | −1.00 | −0.04 | – | −0.17 |
| 148 | Blitzcrank | −0.79 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | +0.04 |
| 149 | Miss Fortune | −0.80 | −1.00 | −1.00 | −1.00 | −0.02 | – | −0.27 |
| 150 | Qiyana | −0.80 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | +0.05 |
| 151 | Evelynn | −0.80 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | +0.16 |
| 152 | Seraphine | −0.80 | −1.00 | −1.00 | −1.00 | −0.06 | – | −0.19 |
| 153 | Viktor | −0.80 | −1.00 | −1.00 | −1.00 | −0.05 | – | −0.23 |
| 154 | Nidalee | −0.80 | −1.00 | −1.00 | −1.00 | −0.04 | – | −0.25 |
| 155 | Kai'Sa | −0.80 | −1.00 | −1.00 | −1.00 | −0.10 | – | −0.10 |
| 156 | Zyra | −0.80 | −1.00 | −1.00 | −1.00 | −0.05 | – | −0.25 |
| 157 | Twitch | −0.80 | −1.00 | −1.00 | −1.00 | −0.06 | – | −0.24 |
| 158 | Singed | −0.80 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | +0.01 |
| 159 | Morgana | −0.81 | −1.00 | −1.00 | −1.00 | −0.05 | −1.00 | +0.03 |
| 160 | Karthus | −0.81 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −0.16 |
| 161 | Yuumi | −0.81 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | +0.08 |
| 162 | Katarina | −0.81 | −1.00 | −1.00 | −1.00 | −0.06 | −1.00 | −0.00 |
| 163 | Caitlyn | −0.81 | −1.00 | −1.00 | −1.00 | −0.05 | −1.00 | −0.05 |
| 164 | Thresh | −0.81 | −1.00 | −1.00 | −1.00 | −0.11 | −1.00 | +0.04 |
| 165 | Shaco | −0.82 | −1.00 | −1.00 | −1.00 | −0.05 | −1.00 | −0.20 |
| 166 | Vladimir | −0.82 | −1.00 | −1.00 | −1.00 | −0.14 | −1.00 | +0.03 |
| 167 | Talon | −0.82 | −1.00 | −1.00 | −1.00 | −0.06 | −1.00 | −0.28 |
| 168 | Ekko | −0.82 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | −0.25 |
| 169 | Pyke | −0.82 | −1.00 | −1.00 | −1.00 | −0.13 | −1.00 | −0.06 |
| 170 | Jhin | −0.83 | −1.00 | −1.00 | −1.00 | −0.05 | – | −0.70 |
| 171 | Renata Glasc | −0.83 | −1.00 | −1.00 | −1.00 | −0.01 | – | −1.00 |
| 172 | Locke | −0.85 | −1.00 | −1.00 | −1.00 | −0.11 | −1.00 | −0.62 |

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

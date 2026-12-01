# Counters to Orianna (patch 26.21)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Orianna: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Orianna wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Orianna --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Yorick | +0.85 | +1.00 | +1.00 | +1.00 | +0.03 | +1.00 | +0.90 |
| 2 | Master Yi | +0.84 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | +1.00 |
| 3 | Poppy | +0.84 | +1.00 | +1.00 | +1.00 | +0.12 | +1.00 | +0.41 |
| 4 | Tryndamere | +0.83 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | +0.67 |
| 5 | Camille | +0.82 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | +0.54 |
| 6 | K'Sante | +0.82 | +1.00 | +1.00 | +1.00 | −0.10 | +1.00 | +0.74 |
| 7 | Zaahen | +0.82 | +1.00 | +1.00 | +1.00 | −0.21 | +1.00 | +1.00 |
| 8 | Annie | +0.81 | +1.00 | +1.00 | +1.00 | +0.02 | +1.00 | +0.24 |
| 9 | Nasus | +0.81 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | +0.47 |
| 10 | Kayle | +0.81 | +1.00 | +1.00 | +1.00 | +0.00 | +1.00 | +0.20 |
| 11 | Fiora | +0.81 | +1.00 | +1.00 | +1.00 | −0.20 | +1.00 | +0.76 |
| 12 | Trundle | +0.81 | +1.00 | +1.00 | +1.00 | −0.20 | +1.00 | +0.72 |
| 13 | Volibear | +0.80 | +1.00 | +1.00 | +1.00 | −0.13 | +1.00 | +0.45 |
| 14 | Dr. Mundo | +0.80 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.12 |
| 15 | Zac | +0.79 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | −0.04 |
| 16 | Tahm Kench | +0.79 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | −0.03 |
| 17 | Braum | +0.78 | +1.00 | +0.96 | +1.00 | −0.04 | +1.00 | +0.02 |
| 18 | Heimerdinger | +0.78 | +1.00 | +0.94 | +1.00 | +0.04 | +1.00 | −0.18 |
| 19 | Ashe | +0.78 | +1.00 | +1.00 | +1.00 | −0.03 | – | +0.05 |
| 20 | Renekton | +0.78 | +1.00 | +1.00 | +1.00 | −0.11 | +1.00 | −0.14 |
| 21 | Vayne | +0.77 | +1.00 | +1.00 | +1.00 | −0.03 | – | +0.00 |
| 22 | Kog'Maw | +0.76 | +1.00 | +1.00 | +1.00 | −0.05 | – | −0.24 |
| 23 | Ivern | +0.75 | +1.00 | +1.00 | +1.00 | −0.09 | – | −0.23 |
| 24 | Corki | +0.74 | +1.00 | +1.00 | +0.81 | +0.03 | – | +0.07 |
| 25 | Irelia | +0.69 | +1.00 | +1.00 | +0.45 | −0.01 | +1.00 | −0.01 |
| 26 | Jayce | +0.63 | +1.00 | +1.00 | +1.00 | −0.00 | −1.00 | +0.59 |
| 27 | Yasuo | +0.63 | +1.00 | +1.00 | −0.01 | −0.04 | +1.00 | +0.74 |
| 28 | Jax | +0.62 | +1.00 | +1.00 | +0.00 | +0.04 | +1.00 | +0.22 |
| 29 | Gragas | +0.58 | +0.92 | +1.00 | +1.00 | −0.01 | −1.00 | +0.14 |
| 30 | Olaf | +0.57 | +1.00 | +1.00 | +1.00 | −0.23 | −1.00 | +0.07 |
| 31 | Graves | +0.53 | +0.00 | +1.00 | +1.00 | −0.02 | +1.00 | −0.41 |
| 32 | Rengar | +0.49 | +1.00 | +1.00 | −1.00 | +0.45 | +1.00 | +0.48 |
| 33 | Gwen | +0.47 | +0.16 | +1.00 | +0.39 | −0.21 | +1.00 | +0.57 |
| 34 | Tristana | +0.46 | +0.50 | +1.00 | +0.00 | +0.06 | +1.00 | −0.47 |
| 35 | Jarvan IV | +0.44 | +1.00 | +1.00 | −1.00 | +0.10 | +1.00 | +0.55 |
| 36 | Udyr | +0.42 | +1.00 | +1.00 | −1.00 | −0.12 | +1.00 | +0.75 |
| 37 | Xin Zhao | +0.41 | +1.00 | +1.00 | −1.00 | +0.05 | +1.00 | +0.08 |
| 38 | Diana | +0.41 | +1.00 | +1.00 | −1.00 | +0.09 | +1.00 | −0.14 |
| 39 | Nilah | +0.41 | +1.00 | +1.00 | −1.00 | −0.03 | +1.00 | +0.23 |
| 40 | Shyvana | +0.40 | +1.00 | +1.00 | −1.00 | −0.18 | +1.00 | +0.57 |
| 41 | Malphite | +0.40 | +1.00 | +1.00 | −1.00 | −0.13 | +1.00 | +0.35 |
| 42 | Nocturne | +0.39 | +1.00 | +1.00 | −1.00 | −0.21 | +1.00 | +0.39 |
| 43 | Anivia | +0.35 | +0.35 | +0.16 | +1.00 | −0.14 | – | +0.13 |
| 44 | Azir | +0.33 | +1.00 | +1.00 | −1.00 | −0.01 | – | +0.04 |
| 45 | Lee Sin | +0.30 | −1.00 | +1.00 | +1.00 | −0.01 | +1.00 | +0.03 |
| 46 | Warwick | +0.28 | −1.00 | +1.00 | +1.00 | −0.23 | +1.00 | +0.29 |
| 47 | Gangplank | +0.28 | −1.00 | +1.00 | +1.00 | −0.10 | +1.00 | −0.17 |
| 48 | Aphelios | +0.21 | +1.00 | −1.00 | +1.00 | −0.02 | – | −0.12 |
| 49 | Teemo | +0.21 | +0.00 | +0.00 | +1.00 | −0.06 | – | −0.03 |
| 50 | Lulu | +0.20 | −0.20 | +0.18 | +1.00 | +0.02 | – | −0.33 |
| 51 | Kassadin | +0.20 | +1.00 | +1.00 | −1.00 | −0.20 | −1.00 | +0.57 |
| 52 | Garen | +0.19 | +1.00 | +1.00 | −1.00 | −0.01 | −1.00 | −0.20 |
| 53 | Sion | +0.17 | +0.23 | +0.89 | −1.00 | −0.09 | +0.77 | +0.55 |
| 54 | Vi | +0.14 | +1.00 | +0.00 | −1.00 | −0.02 | +1.00 | −0.16 |
| 55 | Kalista | +0.11 | +1.00 | +0.28 | −1.00 | −0.05 | – | −0.33 |
| 56 | Rammus | +0.10 | +1.00 | −1.00 | +1.00 | −0.06 | −1.00 | +0.08 |
| 57 | Sett | +0.07 | −1.00 | +1.00 | +1.00 | −0.18 | −1.00 | −0.13 |
| 58 | Yone | +0.00 | −0.25 | +1.00 | −0.88 | −0.28 | +0.24 | +0.16 |
| 59 | Mordekaiser | −0.01 | +0.80 | −0.59 | −0.28 | −0.19 | +0.18 | +0.08 |
| 60 | Hecarim | −0.09 | −1.00 | +1.00 | −1.00 | −0.07 | +1.00 | +0.47 |
| 61 | Sejuani | −0.10 | −1.00 | +1.00 | −1.00 | −0.06 | +1.00 | +0.17 |
| 62 | Wukong | −0.12 | +1.00 | −1.00 | +0.00 | −0.31 | −1.00 | +0.57 |
| 63 | Pantheon | −0.12 | −1.00 | +1.00 | −1.00 | −0.13 | +1.00 | +0.01 |
| 64 | Cho'Gath | −0.12 | −1.00 | +1.00 | −1.00 | −0.16 | +1.00 | −0.01 |
| 65 | Riven | −0.13 | +1.00 | −1.00 | +0.00 | −0.21 | −1.00 | +0.08 |
| 66 | Aatrox | −0.19 | +0.03 | −1.00 | +1.00 | −0.24 | −1.00 | −0.20 |
| 67 | Ziggs | −0.20 | +1.00 | −1.00 | −1.00 | +0.16 | – | −0.05 |
| 68 | Viego | −0.20 | −1.00 | +1.00 | −1.00 | −0.14 | +0.32 | −0.24 |
| 69 | Fiddlesticks | −0.22 | +1.00 | −1.00 | −1.00 | +0.00 | – | +0.12 |
| 70 | Elise | −0.24 | +1.00 | −1.00 | −1.00 | −0.03 | – | −0.24 |
| 71 | Zed | −0.29 | +1.00 | −1.00 | −1.00 | −0.18 | −1.00 | +0.70 |
| 72 | Alistar | −0.30 | −1.00 | +1.00 | −1.00 | −0.02 | −1.00 | +0.06 |
| 73 | Kindred | −0.35 | −1.00 | −1.00 | +1.00 | −0.03 | – | −0.24 |
| 74 | Twisted Fate | −0.36 | −1.00 | −1.00 | +1.00 | −0.04 | – | −0.28 |
| 75 | Shen | −0.39 | −1.00 | −1.00 | +1.00 | +0.02 | −1.00 | +0.05 |
| 76 | Bel'Veth | −0.41 | −1.00 | −1.00 | +0.99 | −0.06 | −1.00 | −0.03 |
| 77 | Maokai | −0.42 | −1.00 | −1.00 | +0.00 | −0.05 | +1.00 | −0.27 |
| 78 | Urgot | −0.43 | −1.00 | −1.00 | +0.96 | −0.06 | −1.00 | −0.29 |
| 79 | Skarner | −0.44 | +0.00 | −1.00 | −1.00 | +0.14 | +0.00 | −0.14 |
| 80 | Samira | −0.44 | −1.00 | −1.00 | +0.64 | −0.05 | – | −0.34 |
| 81 | Leona | −0.47 | +0.38 | −1.00 | −1.00 | −0.07 | −1.00 | −0.10 |
| 82 | Brand | −0.48 | −0.06 | −1.00 | −1.00 | −0.03 | +0.08 | −0.39 |
| 83 | Miss Fortune | −0.52 | +0.00 | −1.00 | −1.00 | −0.01 | – | −0.38 |
| 84 | Fizz | −0.60 | −1.00 | −1.00 | −1.00 | +0.01 | +1.00 | +0.01 |
| 85 | Hwei | −0.62 | −1.00 | −0.67 | −0.69 | +0.02 | – | −0.14 |
| 86 | Kayn | −0.64 | −0.57 | −1.00 | −1.00 | −0.10 | −0.14 | −0.30 |
| 87 | Quinn | −0.68 | −0.53 | −1.00 | −1.00 | −0.07 | – | −0.44 |
| 88 | Rakan | −0.70 | −1.00 | −1.00 | −0.50 | −0.07 | −1.00 | +0.26 |
| 89 | Zeri | −0.73 | −1.00 | −1.00 | −1.00 | +0.07 | – | +0.67 |
| 90 | Caitlyn | −0.74 | −1.00 | −1.00 | −1.00 | −0.10 | −0.16 | −0.11 |
| 91 | Swain | −0.74 | −0.92 | −0.92 | −1.00 | +0.04 | – | −0.33 |
| 92 | Kennen | −0.75 | −1.00 | −1.00 | −1.00 | +0.03 | – | +0.34 |
| 93 | Aurelion Sol | −0.75 | −1.00 | −1.00 | −1.00 | +0.30 | −1.00 | +0.00 |
| 94 | Sylas | −0.76 | −1.00 | −1.00 | −1.00 | +0.27 | −1.00 | −0.05 |
| 95 | Gnar | −0.76 | −1.00 | −0.81 | −1.00 | −0.07 | −1.00 | +0.02 |
| 96 | Yunara | −0.77 | −1.00 | −1.00 | −1.00 | +0.02 | – | +0.13 |
| 97 | Ahri | −0.77 | −1.00 | −1.00 | −1.00 | −0.00 | – | +0.14 |
| 98 | Kha'Zix | −0.78 | −1.00 | −1.00 | −1.00 | −0.02 | −1.00 | +0.55 |
| 99 | Vel'Koz | −0.78 | −1.00 | −1.00 | −1.00 | +0.20 | −1.00 | −0.11 |
| 100 | Lissandra | −0.78 | −1.00 | −1.00 | −1.00 | −0.05 | – | +0.17 |
| 101 | Kled | −0.78 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | +0.30 |
| 102 | Lucian | −0.78 | −1.00 | −1.00 | −1.00 | −0.11 | – | +0.31 |
| 103 | Jhin | −0.78 | −0.92 | −1.00 | −1.00 | −0.05 | – | −0.26 |
| 104 | Vex | −0.78 | −1.00 | −1.00 | −1.00 | −0.02 | – | +0.04 |
| 105 | Janna | −0.78 | −1.00 | −1.00 | −1.00 | −0.00 | – | −0.02 |
| 106 | Senna | −0.78 | −1.00 | −1.00 | −1.00 | −0.00 | – | −0.05 |
| 107 | Cassiopeia | −0.78 | −1.00 | −1.00 | −1.00 | +0.01 | – | −0.08 |
| 108 | Nunu & Willump | −0.78 | −1.00 | −1.00 | −1.00 | +0.11 | −1.00 | +0.04 |
| 109 | Ezreal | −0.78 | −1.00 | −1.00 | −1.00 | −0.04 | – | −0.01 |
| 110 | Zoe | −0.79 | −1.00 | −1.00 | −1.00 | +0.01 | −0.75 | −0.23 |
| 111 | Naafiri | −0.79 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | +0.13 |
| 112 | Sona | −0.79 | −1.00 | −1.00 | −1.00 | +0.02 | – | −0.21 |
| 113 | Lillia | −0.79 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | +0.28 |
| 114 | Taliyah | −0.79 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.15 |
| 115 | Zilean | −0.79 | −1.00 | −1.00 | −1.00 | −0.07 | – | +0.01 |
| 116 | Amumu | −0.79 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | +0.29 |
| 117 | Smolder | −0.79 | −1.00 | −1.00 | −1.00 | +0.09 | – | −0.49 |
| 118 | Aurora | −0.79 | −1.00 | −1.00 | −1.00 | −0.08 | – | +0.01 |
| 119 | Nautilus | −0.79 | −1.00 | −1.00 | −1.00 | +0.08 | −1.00 | −0.05 |
| 120 | Rell | −0.79 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.01 |
| 121 | Draven | −0.79 | −1.00 | −1.00 | −1.00 | −0.04 | – | −0.14 |
| 122 | Xerath | −0.79 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | +0.19 |
| 123 | Morgana | −0.79 | −1.00 | −1.00 | −1.00 | −0.08 | – | −0.03 |
| 124 | Rumble | −0.79 | −1.00 | −1.00 | −1.00 | −0.05 | −1.00 | +0.30 |
| 125 | Milio | −0.79 | −1.00 | −1.00 | −1.00 | −0.00 | – | −0.28 |
| 126 | Jinx | −0.79 | −1.00 | −1.00 | −1.00 | +0.03 | – | −0.38 |
| 127 | Varus | −0.79 | −1.00 | −1.00 | −1.00 | −0.05 | – | −0.16 |
| 128 | Malzahar | −0.79 | −1.00 | −1.00 | −1.00 | +0.00 | – | −0.31 |
| 129 | Twitch | −0.80 | −1.00 | −1.00 | −1.00 | +0.05 | – | −0.47 |
| 130 | Karthus | −0.80 | −1.00 | −1.00 | −1.00 | −0.05 | – | −0.17 |
| 131 | Sivir | −0.80 | −1.00 | −1.00 | −1.00 | −0.07 | – | −0.14 |
| 132 | Mel | −0.80 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.34 |
| 133 | Galio | −0.80 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | +0.06 |
| 134 | Karma | −0.80 | −1.00 | −1.00 | −1.00 | +0.00 | – | −0.37 |
| 135 | Nami | −0.80 | −1.00 | −1.00 | −1.00 | +0.01 | – | −0.41 |
| 136 | Akshan | −0.80 | −1.00 | −1.00 | −1.00 | −0.05 | – | −0.23 |
| 137 | Soraka | −0.80 | −1.00 | −1.00 | −1.00 | −0.04 | – | −0.27 |
| 138 | Syndra | −0.80 | −1.00 | −1.00 | −1.00 | +0.03 | – | −0.49 |
| 139 | Lux | −0.80 | −1.00 | −1.00 | −1.00 | +0.01 | – | −0.47 |
| 140 | Xayah | −0.80 | −1.00 | −1.00 | −1.00 | −0.00 | – | −0.44 |
| 141 | Ornn | −0.81 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | +0.12 |
| 142 | Viktor | −0.81 | −1.00 | −1.00 | −1.00 | −0.07 | – | −0.27 |
| 143 | Katarina | −0.81 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | −0.02 |
| 144 | Neeko | −0.81 | −1.00 | −1.00 | −1.00 | +0.00 | −1.00 | −0.18 |
| 145 | Yuumi | −0.81 | −1.00 | −1.00 | −1.00 | −0.09 | −1.00 | +0.07 |
| 146 | Taric | −0.81 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | −0.12 |
| 147 | Seraphine | −0.81 | −1.00 | −1.00 | −1.00 | −0.08 | – | −0.36 |
| 148 | Rek'Sai | −0.81 | −1.00 | −1.00 | −1.00 | −0.09 | −1.00 | +0.03 |
| 149 | Vladimir | −0.81 | −1.00 | −1.00 | −1.00 | −0.15 | – | −0.19 |
| 150 | Akali | −0.81 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | −0.20 |
| 151 | Nidalee | −0.81 | −1.00 | −1.00 | −1.00 | −0.07 | – | −0.44 |
| 152 | Blitzcrank | −0.81 | −1.00 | −1.00 | −1.00 | −0.02 | −1.00 | −0.23 |
| 153 | Locke | −0.82 | −1.00 | −1.00 | −1.00 | −0.14 | −1.00 | +0.08 |
| 154 | Bard | −0.82 | −1.00 | −1.00 | −1.00 | −0.13 | – | −0.30 |
| 155 | LeBlanc | −0.82 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −0.37 |
| 156 | Zyra | −0.82 | −1.00 | −1.00 | −1.00 | −0.05 | −1.00 | −0.23 |
| 157 | Kai'Sa | −0.82 | −1.00 | −1.00 | −1.00 | −0.10 | – | −0.55 |
| 158 | Veigar | −0.82 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | −0.42 |
| 159 | Evelynn | −0.83 | −1.00 | −1.00 | −1.00 | −0.12 | −1.00 | −0.19 |
| 160 | Singed | −0.83 | −1.00 | −1.00 | −1.00 | −0.15 | −1.00 | −0.11 |
| 161 | Thresh | −0.83 | −1.00 | −1.00 | −1.00 | −0.17 | – | −0.40 |
| 162 | Renata Glasc | −0.83 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.91 |
| 163 | Illaoi | −0.83 | −1.00 | −1.00 | −1.00 | −0.12 | −1.00 | −0.24 |
| 164 | Ambessa | −0.83 | −1.00 | −1.00 | −1.00 | −0.31 | −1.00 | +0.29 |
| 165 | Talon | −0.83 | −1.00 | −1.00 | −1.00 | −0.14 | −1.00 | −0.25 |
| 166 | Qiyana | −0.84 | −1.00 | −1.00 | −1.00 | −0.20 | −1.00 | −0.12 |
| 167 | Ryze | −0.84 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | −0.69 |
| 168 | Shaco | −0.84 | −1.00 | −1.00 | −1.00 | −0.21 | −1.00 | −0.21 |
| 169 | Pyke | −0.84 | −1.00 | −1.00 | −1.00 | −0.29 | −1.00 | +0.00 |
| 170 | Ekko | −0.85 | −1.00 | −1.00 | −1.00 | −0.20 | −1.00 | −0.36 |
| 171 | Darius | −0.85 | −1.00 | −1.00 | −1.00 | −0.24 | −1.00 | −0.36 |
| 172 | Briar | −0.86 | −1.00 | −1.00 | −1.00 | −0.35 | −1.00 | −0.11 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Orianna's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Orianna's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Orianna` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Sivir (net +0.96)

- **0.80** spell shield: Spell Shield's spell shield blocks Orianna's Command: Shockwave. Spell shield for 1.5 s, long enough to use ahead of Command: Shockwave. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Orianna R Command: Shockwave)
- **0.32** spell shield: Spell Shield's spell shield blocks Orianna's Command: Protect. Spell shield for 1.5 s, long enough to use ahead of Command: Protect. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Orianna E Command: Protect)

#### 2. Fizz (net +0.91)

- **0.80** untargetable: Playful makes Fizz untargetable, dodging Orianna's Command: Shockwave. Untargetable for 0.75 s; Command: Shockwave takes 0.5 s to land, enough to react. (Fizz E Playful → Orianna R Command: Shockwave)
- **0.45** untargetable: Playful makes Fizz untargetable, dodging Orianna's Command: Protect. Untargetable for 0.75 s; Command: Protect takes 0.61 s to land, enough to react. (Fizz E Playful → Orianna E Command: Protect)
- Watch out: Orianna's basic attacks reach 350 units farther than Fizz's (525 vs 175 attack range).

#### 3. Bard (net +0.91)

- **0.80** untargetable: Tempered Fate makes Bard untargetable, dodging Orianna's Command: Shockwave. Untargetable for 2.5 s, long enough to use ahead of Command: Shockwave. (Bard R Tempered Fate → Orianna R Command: Shockwave)
- **0.21** untargetable: Tempered Fate makes Bard untargetable, dodging Orianna's Command: Protect. Untargetable for 2.5 s, long enough to use ahead of Command: Protect. (Bard R Tempered Fate → Orianna E Command: Protect)

#### 4. Lissandra (net +0.91)

- **0.80** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Orianna's Command: Shockwave. Untargetable for 2.5 s, long enough to use ahead of Command: Shockwave. (Lissandra R Frozen Tomb → Orianna R Command: Shockwave)
- **0.21** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Orianna's Command: Protect. Untargetable for 2.5 s, long enough to use ahead of Command: Protect. (Lissandra R Frozen Tomb → Orianna E Command: Protect)

#### 5. Fiora (net +0.83)

- **0.90** parry: Riposte parries Orianna's Command: Shockwave and stuns back. Parry for 0.75 s; Command: Shockwave takes 0.5 s to land, enough to react. Negating Command: Shockwave's immobilizing effect turns Riposte's slow into a stun (2 s). (Fiora W Riposte → Orianna R Command: Shockwave)
- **0.33** parry: Riposte parries Orianna's Command: Protect. Parry for 0.75 s; Command: Protect takes 0.61 s to land, enough to react. (Fiora W Riposte → Orianna E Command: Protect)
- **0.06** attack speed slow: Riposte cuts Orianna's attack speed by 25% for 2 s. 2 s on a 16 s cooldown. (Fiora W Riposte → Orianna basic attacks)
- Watch out: Orianna's basic attacks reach 375 units farther than Fiora's (525 vs 150 attack range).

#### 6. Vladimir (net +0.82)

- **0.80** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Orianna's Command: Shockwave. Untargetable for 2 s, long enough to use ahead of Command: Shockwave. (Vladimir W Sanguine Pool → Orianna R Command: Shockwave)
- **0.33** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Orianna's Command: Protect. Untargetable for 2 s, long enough to use ahead of Command: Protect. (Vladimir W Sanguine Pool → Orianna E Command: Protect)
- Watch out: Orianna's basic attacks reach 75 units farther than Vladimir's (525 vs 450 attack range).

#### 7. Aurora (net +0.82)

- **0.70** untargetable: Between Worlds makes Aurora untargetable, dodging Orianna's Command: Shockwave. Untargetable for 0.4 s; Command: Shockwave takes 0.5 s to land, enough to react. Does not destroy inbound projectiles. (Aurora R Between Worlds → Orianna R Command: Shockwave)
- **0.20** untargetable: Between Worlds makes Aurora untargetable, dodging Orianna's Command: Protect. Untargetable for 0.4 s; Command: Protect takes 0.61 s to land, enough to react. Does not destroy inbound projectiles. (Aurora R Between Worlds → Orianna E Command: Protect)
- **0.08** cc immunity: Between Worlds is displacement immune, ignoring Orianna's Command: Shockwave (airborne) during it. Only during Between Worlds (0.4 s). (Aurora R Between Worlds → Orianna R Command: Shockwave)

#### 8. Nocturne (net +0.80)

- **0.80** spell shield: Shroud of Darkness's spell shield blocks Orianna's Command: Shockwave. Spell shield for 1.5 s, long enough to use ahead of Command: Shockwave. A spell shield blocks only the first enemy ability that reaches it. (Nocturne W Shroud of Darkness → Orianna R Command: Shockwave)
- **0.38** spell shield: Shroud of Darkness's spell shield blocks Orianna's Command: Protect. Spell shield for 1.5 s, long enough to use ahead of Command: Protect. A spell shield blocks only the first enemy ability that reaches it. (Nocturne W Shroud of Darkness → Orianna E Command: Protect)
- **0.08** cc immunity: Paranoia is displacement immune, ignoring Orianna's Command: Shockwave (airborne) during it. Only during Paranoia. (Nocturne R Paranoia → Orianna R Command: Shockwave)
- Watch out: Orianna's basic attacks reach 400 units farther than Nocturne's (525 vs 125 attack range).

#### 9. Xayah (net +0.80)

- **0.70** untargetable: Featherstorm makes Xayah untargetable, dodging Orianna's Command: Shockwave. Untargetable for 1.5 s, long enough to use ahead of Command: Shockwave. (Xayah R Featherstorm → Orianna R Command: Shockwave)
- **0.20** untargetable: Featherstorm makes Xayah untargetable, dodging Orianna's Command: Protect. Untargetable for 1.5 s, long enough to use ahead of Command: Protect. (Xayah R Featherstorm → Orianna E Command: Protect)

#### 10. Rek'Sai (net +0.77)

- **0.80** untargetable: Void Rush makes Rek'Sai untargetable, dodging Orianna's Command: Shockwave. Untargetable for 1.5 s, long enough to use ahead of Command: Shockwave. (Rek'Sai R Void Rush → Orianna R Command: Shockwave)
- **0.21** untargetable: Void Rush makes Rek'Sai untargetable, dodging Orianna's Command: Protect. Untargetable for 1.5 s, long enough to use ahead of Command: Protect. (Rek'Sai R Void Rush → Orianna E Command: Protect)
- **0.08** cc immunity: Void Rush is displacement immune, ignoring Orianna's Command: Shockwave (airborne) during it. Only during Void Rush (1.5 s). (Rek'Sai R Void Rush → Orianna R Command: Shockwave)
- Watch out: Orianna's basic attacks reach 350 units farther than Rek'Sai's (525 vs 175 attack range).

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Sivir | +0.96 | 0.96 | 0.00 |  |
| 2 | Fizz | +0.91 | 1.03 | 0.12 |  |
| 3 | Bard | +0.91 | 0.91 | 0.00 |  |
| 4 | Lissandra | +0.91 | 0.91 | 0.00 |  |
| 5 | Fiora | +0.83 | 1.08 | 0.25 |  |
| 6 | Vladimir | +0.82 | 0.97 | 0.15 |  |
| 7 | Aurora | +0.82 | 0.82 | 0.00 |  |
| 8 | Nocturne | +0.80 | 1.07 | 0.27 |  |
| 9 | Xayah | +0.80 | 0.80 | 0.00 |  |
| 10 | Rek'Sai | +0.77 | 0.93 | 0.16 |  |
| 11 | Camille | +0.75 | 0.88 | 0.13 |  |
| 12 | Maokai | +0.74 | 1.01 | 0.27 |  |
| 13 | Morgana | +0.74 | 0.84 | 0.10 |  |
| 14 | Evelynn | +0.73 | 0.91 | 0.18 |  |
| 15 | Shaco | +0.73 | 0.91 | 0.18 |  |
| 16 | Gwen | +0.71 | 0.96 | 0.25 |  |
| 17 | Master Yi | +0.69 | 1.03 | 0.34 |  |
| 18 | Kayle | +0.69 | 0.69 | 0.00 |  |
| 19 | Zaahen | +0.66 | 0.82 | 0.16 |  |
| 20 | Zed | +0.62 | 0.80 | 0.18 |  |
| 21 | Milio | +0.61 | 0.61 | 0.00 |  |
| 22 | Kled | +0.60 | 0.69 | 0.09 |  |
| 23 | Udyr | +0.59 | 0.86 | 0.27 |  |
| 24 | Yuumi | +0.58 | 1.03 | 0.45 |  |
| 25 | Kalista | +0.53 | 0.53 | 0.00 |  |
| 26 | Samira | +0.43 | 0.43 | 0.00 |  |
| 27 | Braum | +0.41 | 0.68 | 0.27 | projectile block (Unbreakable) |
| 28 | Mel | +0.41 | 0.41 | 0.00 |  |
| 29 | Alistar | +0.39 | 0.66 | 0.27 |  |
| 30 | Teemo | +0.35 | 0.35 | 0.00 |  |
| 31 | Yasuo | +0.34 | 0.50 | 0.16 |  |
| 32 | Tristana | +0.32 | 0.32 | 0.00 |  |
| 33 | Kayn | +0.30 | 0.91 | 0.61 |  |
| 34 | Olaf | +0.30 | 0.83 | 0.53 |  |
| 35 | Sion | +0.28 | 0.83 | 0.55 |  |
| 36 | Lulu | +0.25 | 0.25 | 0.00 |  |
| 37 | Xin Zhao | +0.22 | 0.45 | 0.23 |  |
| 38 | Warwick | +0.17 | 0.90 | 0.73 |  |
| 39 | Rengar | +0.15 | 0.68 | 0.53 |  |
| 40 | Gangplank | +0.14 | 0.67 | 0.53 |  |
| 41 | Ashe | +0.14 | 0.14 | 0.00 |  |
| 42 | Senna | +0.12 | 0.12 | 0.00 |  |
| 43 | Annie | +0.11 | 0.11 | 0.00 |  |
| 44 | Anivia | +0.09 | 0.09 | 0.00 |  |
| 45 | Vex | +0.08 | 0.08 | 0.00 |  |
| 46 | Nilah | +0.05 | 0.25 | 0.20 |  |
| 47 | Aphelios | +0.05 | 0.05 | 0.00 |  |
| 48 | Heimerdinger | +0.05 | 0.05 | 0.00 |  |
| 49 | Malzahar | +0.03 | 0.43 | 0.40 |  |
| 50 | K'Sante | +0.03 | 0.16 | 0.13 |  |
| 51 | Jax | +0.01 | 0.28 | 0.27 |  |
| 52 | Ahri | 0.00 | 0.00 | 0.00 |  |
| 53 | Azir | 0.00 | 0.00 | 0.00 |  |
| 54 | Brand | 0.00 | 0.00 | 0.00 |  |
| 55 | Cassiopeia | 0.00 | 0.00 | 0.00 |  |
| 56 | Corki | 0.00 | 0.00 | 0.00 |  |
| 57 | Draven | 0.00 | 0.00 | 0.00 |  |
| 58 | Elise | 0.00 | 0.00 | 0.00 |  |
| 59 | Ezreal | 0.00 | 0.00 | 0.00 |  |
| 60 | Gnar | 0.00 | 0.00 | 0.00 |  |
| 61 | Hwei | 0.00 | 0.00 | 0.00 |  |
| 62 | Jayce | 0.00 | 0.00 | 0.00 |  |
| 63 | Jinx | 0.00 | 0.00 | 0.00 |  |
| 64 | Kai'Sa | 0.00 | 0.00 | 0.00 |  |
| 65 | Karma | 0.00 | 0.00 | 0.00 |  |
| 66 | Kennen | 0.00 | 0.00 | 0.00 |  |
| 67 | Kindred | 0.00 | 0.00 | 0.00 |  |
| 68 | Kog'Maw | 0.00 | 0.00 | 0.00 |  |
| 69 | LeBlanc | 0.00 | 0.00 | 0.00 |  |
| 70 | Lux | 0.00 | 0.00 | 0.00 |  |
| 71 | Nami | 0.00 | 0.00 | 0.00 |  |
| 72 | Neeko | 0.00 | 0.00 | 0.00 |  |
| 73 | Nidalee | 0.00 | 0.00 | 0.00 |  |
| 74 | Renata Glasc | 0.00 | 0.00 | 0.00 |  |
| 75 | Seraphine | 0.00 | 0.00 | 0.00 |  |
| 76 | Smolder | 0.00 | 0.00 | 0.00 |  |
| 77 | Sona | 0.00 | 0.00 | 0.00 |  |
| 78 | Soraka | 0.00 | 0.00 | 0.00 |  |
| 79 | Swain | 0.00 | 0.00 | 0.00 |  |
| 80 | Syndra | 0.00 | 0.00 | 0.00 |  |
| 81 | Twitch | 0.00 | 0.00 | 0.00 |  |
| 82 | Vayne | 0.00 | 0.00 | 0.00 |  |
| 83 | Veigar | 0.00 | 0.00 | 0.00 |  |
| 84 | Viktor | 0.00 | 0.00 | 0.00 |  |
| 85 | Yunara | 0.00 | 0.00 | 0.00 |  |
| 86 | Zeri | 0.00 | 0.00 | 0.00 |  |
| 87 | Ziggs | 0.00 | 0.00 | 0.00 |  |
| 88 | Zilean | 0.00 | 0.00 | 0.00 |  |
| 89 | Zoe | 0.00 | 0.00 | 0.00 |  |
| 90 | Zyra | 0.00 | 0.00 | 0.00 |  |
| 91 | Malphite | -0.01 | 0.26 | 0.27 |  |
| 92 | Thresh | -0.03 | 0.00 | 0.03 |  |
| 93 | Jarvan IV | -0.04 | 0.08 | 0.12 |  |
| 94 | Yone | -0.04 | 0.08 | 0.12 |  |
| 95 | Graves | -0.04 | 0.00 | 0.04 |  |
| 96 | Caitlyn | -0.06 | 0.22 | 0.28 |  |
| 97 | Aurelion Sol | -0.06 | 0.00 | 0.06 |  |
| 98 | Varus | -0.06 | 0.00 | 0.06 |  |
| 99 | Ivern | -0.07 | 0.00 | 0.07 |  |
| 100 | Pantheon | -0.08 | 0.56 | 0.64 |  |
| 101 | Hecarim | -0.08 | 0.08 | 0.16 |  |
| 102 | Ornn | -0.08 | 0.08 | 0.16 |  |
| 103 | Volibear | -0.09 | 0.08 | 0.17 |  |
| 104 | Rakan | -0.10 | 0.00 | 0.10 |  |
| 105 | Sylas | -0.12 | 0.00 | 0.12 |  |
| 106 | Urgot | -0.12 | 0.00 | 0.12 |  |
| 107 | Briar | -0.13 | 0.00 | 0.13 |  |
| 108 | Lillia | -0.13 | 0.00 | 0.13 |  |
| 109 | Quinn | -0.14 | 0.00 | 0.14 |  |
| 110 | Viego | -0.15 | 0.08 | 0.23 |  |
| 111 | Garen | -0.16 | 0.31 | 0.47 |  |
| 112 | Rammus | -0.16 | 0.27 | 0.43 |  |
| 113 | Wukong | -0.16 | 0.00 | 0.16 |  |
| 114 | Rell | -0.16 | 0.00 | 0.16 |  |
| 115 | Shyvana | -0.17 | 0.08 | 0.25 |  |
| 116 | Bel'Veth | -0.17 | 0.00 | 0.17 |  |
| 117 | Qiyana | -0.17 | 0.00 | 0.17 |  |
| 118 | Akali | -0.18 | 0.00 | 0.18 |  |
| 119 | Ambessa | -0.18 | 0.00 | 0.18 |  |
| 120 | Ekko | -0.18 | 0.00 | 0.18 |  |
| 121 | Lee Sin | -0.18 | 0.00 | 0.18 |  |
| 122 | Riven | -0.18 | 0.00 | 0.18 |  |
| 123 | Talon | -0.18 | 0.00 | 0.18 |  |
| 124 | Illaoi | -0.19 | 0.08 | 0.27 |  |
| 125 | Sett | -0.19 | 0.08 | 0.27 |  |
| 126 | Irelia | -0.22 | 0.00 | 0.22 |  |
| 127 | Aatrox | -0.23 | 0.00 | 0.23 |  |
| 128 | Nautilus | -0.23 | 0.00 | 0.23 |  |
| 129 | Tryndamere | -0.23 | 0.00 | 0.23 |  |
| 130 | Akshan | -0.25 | 0.00 | 0.25 |  |
| 131 | Diana | -0.25 | 0.00 | 0.25 |  |
| 132 | Kassadin | -0.25 | 0.00 | 0.25 |  |
| 133 | Pyke | -0.25 | 0.00 | 0.25 |  |
| 134 | Sejuani | -0.25 | 0.00 | 0.25 |  |
| 135 | Nasus | -0.26 | 0.27 | 0.53 |  |
| 136 | Amumu | -0.27 | 0.00 | 0.27 |  |
| 137 | Kha'Zix | -0.27 | 0.00 | 0.27 |  |
| 138 | Leona | -0.27 | 0.00 | 0.27 |  |
| 139 | Locke | -0.27 | 0.00 | 0.27 |  |
| 140 | Renekton | -0.27 | 0.00 | 0.27 |  |
| 141 | Jhin | -0.28 | 0.00 | 0.28 |  |
| 142 | Lucian | -0.28 | 0.00 | 0.28 |  |
| 143 | Miss Fortune | -0.28 | 0.00 | 0.28 |  |
| 144 | Vel'Koz | -0.28 | 0.00 | 0.28 |  |
| 145 | Xerath | -0.31 | 0.00 | 0.31 |  |
| 146 | Vi | -0.32 | 0.08 | 0.40 |  |
| 147 | Ryze | -0.35 | 0.00 | 0.35 |  |
| 148 | Twisted Fate | -0.35 | 0.00 | 0.35 |  |
| 149 | Shen | -0.36 | 0.27 | 0.63 |  |
| 150 | Gragas | -0.37 | 0.00 | 0.37 |  |
| 151 | Karthus | -0.38 | 0.00 | 0.38 |  |
| 152 | Fiddlesticks | -0.40 | 0.00 | 0.40 |  |
| 153 | Janna | -0.40 | 0.00 | 0.40 |  |
| 154 | Mordekaiser | -0.41 | 0.06 | 0.47 |  |
| 155 | Skarner | -0.44 | 0.06 | 0.50 |  |
| 156 | Zac | -0.46 | 0.00 | 0.46 |  |
| 157 | Darius | -0.47 | 0.00 | 0.47 |  |
| 158 | Katarina | -0.47 | 0.00 | 0.47 |  |
| 159 | Poppy | -0.47 | 0.00 | 0.47 |  |
| 160 | Trundle | -0.47 | 0.00 | 0.47 |  |
| 161 | Yorick | -0.47 | 0.00 | 0.47 |  |
| 162 | Taliyah | -0.48 | 0.00 | 0.48 |  |
| 163 | Tahm Kench | -0.49 | 0.00 | 0.49 |  |
| 164 | Taric | -0.50 | 0.00 | 0.50 |  |
| 165 | Blitzcrank | -0.53 | 0.00 | 0.53 |  |
| 166 | Cho'Gath | -0.53 | 0.00 | 0.53 |  |
| 167 | Dr. Mundo | -0.53 | 0.00 | 0.53 |  |
| 168 | Rumble | -0.53 | 0.00 | 0.53 |  |
| 169 | Singed | -0.53 | 0.00 | 0.53 |  |
| 170 | Naafiri | -0.58 | 0.00 | 0.58 |  |
| 171 | Galio | -0.72 | 0.00 | 0.72 |  |
| 172 | Nunu & Willump | -0.78 | 0.12 | 0.90 |  |

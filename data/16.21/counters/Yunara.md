# Counters to Yunara (patch 26.21)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Yunara: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Yunara wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Yunara --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Master Yi | +0.84 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.85 |
| 2 | Jax | +0.83 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.76 |
| 3 | K'Sante | +0.83 | +1.00 | +1.00 | +1.00 | −0.11 | +1.00 | +0.88 |
| 4 | Graves | +0.82 | +1.00 | +1.00 | +1.00 | +0.21 | +1.00 | −0.16 |
| 5 | Camille | +0.82 | +1.00 | +1.00 | +1.00 | −0.14 | +1.00 | +0.84 |
| 6 | Poppy | +0.82 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | +0.52 |
| 7 | Vayne | +0.82 | +1.00 | +1.00 | +1.00 | −0.05 | – | +0.83 |
| 8 | Yorick | +0.82 | +1.00 | +1.00 | +1.00 | −0.18 | +1.00 | +0.84 |
| 9 | Nasus | +0.81 | +1.00 | +1.00 | +1.00 | −0.19 | +1.00 | +0.84 |
| 10 | Dr. Mundo | +0.81 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | +0.49 |
| 11 | Tryndamere | +0.81 | +1.00 | +1.00 | +1.00 | −0.23 | +1.00 | +0.93 |
| 12 | Sion | +0.81 | +0.98 | +1.00 | +1.00 | −0.09 | +0.97 | +0.64 |
| 13 | Malphite | +0.81 | +1.00 | +1.00 | +1.00 | −0.18 | +1.00 | +0.74 |
| 14 | Heimerdinger | +0.81 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | +0.03 |
| 15 | Trundle | +0.81 | +1.00 | +1.00 | +1.00 | −0.26 | +1.00 | +0.90 |
| 16 | Nocturne | +0.80 | +1.00 | +1.00 | +1.00 | −0.29 | +1.00 | +0.94 |
| 17 | Kayle | +0.80 | +1.00 | +1.00 | +1.00 | +0.00 | – | +0.44 |
| 18 | Leona | +0.79 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | +0.03 |
| 19 | Aphelios | +0.78 | +1.00 | +1.00 | +1.00 | −0.07 | – | +0.32 |
| 20 | Kog'Maw | +0.78 | +1.00 | +1.00 | +1.00 | −0.10 | – | +0.41 |
| 21 | Miss Fortune | +0.78 | +1.00 | +1.00 | +1.00 | −0.04 | – | +0.19 |
| 22 | Pantheon | +0.78 | +1.00 | +1.00 | +1.00 | −0.20 | +1.00 | +0.23 |
| 23 | Tahm Kench | +0.78 | +0.95 | +0.95 | +1.00 | −0.03 | +1.00 | +0.07 |
| 24 | Rammus | +0.77 | +1.00 | +1.00 | +1.00 | −0.34 | +1.00 | +0.49 |
| 25 | Warwick | +0.77 | +1.00 | +1.00 | +1.00 | −0.46 | +1.00 | +0.81 |
| 26 | Lulu | +0.77 | +0.99 | +1.00 | +1.00 | −0.02 | – | −0.07 |
| 27 | Orianna | +0.77 | +1.00 | +1.00 | +1.00 | −0.02 | – | −0.13 |
| 28 | Jhin | +0.77 | +1.00 | +1.00 | +1.00 | −0.00 | – | −0.20 |
| 29 | Anivia | +0.76 | +1.00 | +1.00 | +1.00 | −0.20 | – | +0.28 |
| 30 | Fiora | +0.76 | +1.00 | +1.00 | +1.00 | −0.56 | +1.00 | +0.85 |
| 31 | Gwen | +0.76 | +1.00 | +1.00 | +1.00 | −0.47 | +1.00 | +0.56 |
| 32 | Twisted Fate | +0.75 | +1.00 | +1.00 | +1.00 | −0.07 | – | −0.31 |
| 33 | Braum | +0.75 | +0.90 | +0.92 | +0.97 | −0.07 | +0.93 | +0.35 |
| 34 | Gangplank | +0.73 | +0.96 | +0.60 | +1.00 | −0.00 | +1.00 | +0.80 |
| 35 | Taric | +0.72 | +1.00 | +1.00 | +1.00 | +0.01 | +0.13 | +0.19 |
| 36 | Elise | +0.68 | +0.85 | +0.84 | +1.00 | −0.03 | – | −0.21 |
| 37 | Riven | +0.62 | +1.00 | +1.00 | +1.00 | −0.14 | −0.98 | +0.74 |
| 38 | Nilah | +0.62 | +1.00 | +1.00 | +1.00 | −0.13 | −1.00 | +0.71 |
| 39 | Vi | +0.60 | +1.00 | +1.00 | +1.00 | −0.09 | −0.95 | +0.16 |
| 40 | Mordekaiser | +0.58 | +0.81 | +0.79 | +1.00 | −0.23 | −0.12 | +0.60 |
| 41 | Wukong | +0.58 | +1.00 | +1.00 | +1.00 | −0.40 | −1.00 | +0.76 |
| 42 | Zaahen | +0.57 | +0.63 | +0.63 | +1.00 | −0.38 | +0.70 | +0.78 |
| 43 | Corki | +0.53 | +0.14 | +0.99 | +1.00 | −0.00 | – | −0.03 |
| 44 | Xin Zhao | +0.52 | +0.35 | +0.69 | +1.00 | +0.02 | +0.46 | +0.27 |
| 45 | Volibear | +0.51 | +0.79 | +0.99 | +0.79 | −0.19 | −1.00 | +0.81 |
| 46 | Rengar | +0.51 | +1.00 | +1.00 | −0.32 | +0.38 | −0.17 | +0.56 |
| 47 | Sylas | +0.45 | +1.00 | +1.00 | +0.00 | +0.19 | −0.98 | +0.32 |
| 48 | Azir | +0.42 | +1.00 | −0.31 | +1.00 | −0.04 | – | +0.30 |
| 49 | Yasuo | +0.40 | +0.93 | −0.64 | +0.94 | +0.00 | +0.92 | +0.95 |
| 50 | Cassiopeia | +0.36 | +0.42 | +0.10 | +1.00 | −0.02 | – | −0.05 |
| 51 | Udyr | +0.33 | +1.00 | −0.48 | +1.00 | −0.15 | −0.23 | +0.90 |
| 52 | Ashe | +0.32 | −0.42 | +0.68 | +1.00 | −0.00 | – | +0.54 |
| 53 | Irelia | +0.24 | −0.86 | +1.00 | +1.00 | −0.05 | −0.13 | +0.42 |
| 54 | Gragas | +0.23 | +1.00 | +1.00 | −0.94 | −0.02 | −1.00 | +0.36 |
| 55 | Kayn | +0.21 | +0.85 | −1.00 | +0.85 | −0.13 | +0.85 | +0.26 |
| 56 | Sejuani | +0.20 | +1.00 | +1.00 | −1.00 | −0.15 | −1.00 | +0.47 |
| 57 | Lee Sin | +0.20 | −0.47 | +0.08 | +1.00 | −0.20 | +1.00 | +0.45 |
| 58 | Sett | +0.16 | +1.00 | −1.00 | +1.00 | −0.16 | −0.39 | +0.47 |
| 59 | Kled | +0.16 | −0.30 | −0.30 | +1.00 | −0.18 | +1.00 | +0.66 |
| 60 | Zed | +0.15 | +1.00 | −0.84 | +1.00 | −0.29 | −1.00 | +1.00 |
| 61 | Viego | +0.14 | +1.00 | −1.00 | +1.00 | −0.27 | −0.51 | +0.69 |
| 62 | Diana | +0.14 | +1.00 | −1.00 | +1.00 | +0.12 | −1.00 | +0.42 |
| 63 | Jayce | +0.13 | +1.00 | −1.00 | +1.00 | +0.02 | −1.00 | +0.64 |
| 64 | Tristana | +0.08 | +0.00 | −1.00 | +1.00 | +0.01 | +1.00 | +0.49 |
| 65 | Darius | +0.07 | −1.00 | +1.00 | +1.00 | −0.26 | −1.00 | +0.16 |
| 66 | Varus | +0.02 | −1.00 | +0.27 | +1.00 | −0.01 | – | +0.05 |
| 67 | Xayah | +0.00 | +0.06 | −1.00 | +1.00 | −0.02 | – | +0.79 |
| 68 | Lucian | −0.02 | +0.10 | −1.00 | +1.00 | −0.10 | – | +0.34 |
| 69 | Kai'Sa | −0.05 | +0.11 | −0.89 | +1.00 | −0.22 | – | −0.30 |
| 70 | Garen | −0.09 | +0.00 | −1.00 | +1.00 | −0.10 | −0.36 | +0.15 |
| 71 | Shyvana | −0.11 | −0.81 | −0.84 | +1.00 | −0.22 | +1.00 | +0.73 |
| 72 | Yone | −0.14 | −1.00 | +1.00 | +0.00 | −0.38 | −1.00 | +0.33 |
| 73 | Rek'Sai | −0.18 | −0.78 | +1.00 | −0.59 | −0.13 | −1.00 | +0.06 |
| 74 | Naafiri | −0.21 | −0.09 | −0.47 | +0.00 | −0.01 | −1.00 | +0.55 |
| 75 | Briar | −0.25 | +0.19 | +0.19 | −1.00 | −0.39 | −1.00 | +0.27 |
| 76 | Illaoi | −0.26 | −1.00 | −1.00 | +1.00 | −0.09 | +0.51 | −0.03 |
| 77 | Vel'Koz | −0.26 | −0.76 | −0.81 | +1.00 | +0.24 | −1.00 | −0.13 |
| 78 | Zac | −0.28 | −0.42 | −0.31 | −0.12 | −0.03 | −0.78 | +0.13 |
| 79 | Quinn | −0.29 | −0.16 | −0.14 | −1.00 | −0.07 | – | +0.52 |
| 80 | Shen | −0.30 | −1.00 | −0.67 | +1.00 | −0.01 | −1.00 | +0.46 |
| 81 | Milio | −0.31 | +0.10 | −0.38 | −1.00 | +0.02 | – | −0.19 |
| 82 | Ekko | −0.33 | +1.00 | −1.00 | −1.00 | −0.27 | −1.00 | +0.18 |
| 83 | Bel'Veth | −0.36 | −1.00 | −0.76 | +1.00 | −0.08 | −1.00 | −0.13 |
| 84 | Brand | −0.37 | +0.73 | −0.95 | −1.00 | −0.08 | −1.00 | −0.17 |
| 85 | Renekton | −0.39 | −1.00 | −0.96 | +1.00 | −0.23 | −0.92 | +0.44 |
| 86 | Olaf | −0.43 | −0.99 | −0.99 | +1.00 | −0.31 | −1.00 | +0.21 |
| 87 | Ziggs | −0.44 | +0.12 | −1.00 | −1.00 | +0.17 | – | +0.00 |
| 88 | Cho'Gath | −0.45 | −1.00 | −1.00 | +1.00 | −0.29 | −1.00 | −0.04 |
| 89 | Jarvan IV | −0.48 | −1.00 | +0.07 | −1.00 | +0.01 | −0.85 | +0.75 |
| 90 | Akali | −0.49 | −1.00 | −0.03 | −0.72 | −0.06 | −1.00 | +0.41 |
| 91 | Annie | −0.49 | −0.95 | −0.90 | +0.00 | +0.03 | – | +0.27 |
| 92 | Hecarim | −0.50 | −0.54 | −0.54 | −0.92 | −0.20 | −0.54 | +0.70 |
| 93 | Ambessa | −0.55 | −0.86 | −0.86 | +0.00 | −0.30 | −1.00 | +0.57 |
| 94 | Karthus | −0.59 | −1.00 | −1.00 | +0.00 | +0.03 | −1.00 | +0.05 |
| 95 | Swain | −0.61 | −0.84 | −0.56 | −0.98 | +0.01 | – | −0.11 |
| 96 | Zeri | −0.61 | −1.00 | −0.55 | −1.00 | +0.01 | – | +0.70 |
| 97 | Aurelion Sol | −0.73 | −1.00 | −1.00 | −1.00 | +0.45 | −1.00 | −0.01 |
| 98 | Kennen | −0.74 | −0.98 | −0.98 | −1.00 | −0.08 | – | +0.64 |
| 99 | Zilean | −0.75 | −1.00 | −1.00 | −0.86 | −0.11 | – | +0.33 |
| 100 | Taliyah | −0.76 | −1.00 | −1.00 | −1.00 | +0.10 | – | +0.09 |
| 101 | Kalista | −0.76 | −0.96 | −0.97 | −0.87 | −0.15 | – | −0.09 |
| 102 | Nunu & Willump | −0.76 | −1.00 | −1.00 | −0.96 | +0.08 | −1.00 | +0.40 |
| 103 | Samira | −0.76 | −0.99 | −0.99 | −1.00 | +0.01 | – | +0.09 |
| 104 | Sona | −0.77 | −1.00 | −1.00 | −1.00 | −0.01 | – | +0.23 |
| 105 | Lissandra | −0.77 | −1.00 | −1.00 | −1.00 | −0.10 | – | +0.46 |
| 106 | Mel | −0.77 | −1.00 | −1.00 | −1.00 | +0.05 | – | −0.00 |
| 107 | Aurora | −0.77 | −1.00 | −1.00 | −1.00 | −0.05 | – | +0.27 |
| 108 | Amumu | −0.77 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | +0.46 |
| 109 | Syndra | −0.77 | −1.00 | −1.00 | −1.00 | −0.04 | – | +0.17 |
| 110 | Ahri | −0.77 | −1.00 | −1.00 | −1.00 | −0.07 | – | +0.26 |
| 111 | Caitlyn | −0.78 | −0.99 | −0.90 | −1.00 | +0.00 | – | −0.53 |
| 112 | Kha'Zix | −0.78 | −1.00 | −1.00 | −1.00 | −0.13 | −1.00 | +0.80 |
| 113 | Vex | −0.78 | −1.00 | −1.00 | −1.00 | −0.05 | – | +0.10 |
| 114 | Ezreal | −0.78 | −1.00 | −1.00 | −1.00 | −0.03 | – | +0.04 |
| 115 | Nautilus | −0.78 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | +0.30 |
| 116 | Sivir | −0.78 | −1.00 | −1.00 | −1.00 | −0.18 | – | +0.49 |
| 117 | Rumble | −0.78 | −0.98 | −0.96 | −1.00 | −0.15 | −1.00 | +0.47 |
| 118 | Hwei | −0.78 | −1.00 | −1.00 | −1.00 | −0.02 | – | −0.03 |
| 119 | Teemo | −0.78 | −1.00 | −1.00 | −1.00 | −0.14 | – | +0.31 |
| 120 | Jinx | −0.79 | −1.00 | −1.00 | −1.00 | +0.04 | – | −0.27 |
| 121 | Twitch | −0.79 | −1.00 | −1.00 | −1.00 | +0.01 | – | −0.18 |
| 122 | Xerath | −0.79 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | +0.24 |
| 123 | Janna | −0.79 | −1.00 | −1.00 | −1.00 | −0.06 | – | −0.01 |
| 124 | Evelynn | −0.79 | −1.00 | −1.00 | −1.00 | −0.02 | −1.00 | +0.31 |
| 125 | Draven | −0.79 | −0.99 | −1.00 | −1.00 | −0.07 | – | −0.04 |
| 126 | Fiddlesticks | −0.79 | −1.00 | −1.00 | −1.00 | −0.09 | – | +0.09 |
| 127 | Senna | −0.79 | −1.00 | −1.00 | −1.00 | +0.03 | – | −0.29 |
| 128 | Malzahar | −0.79 | −1.00 | −1.00 | −1.00 | −0.09 | – | +0.05 |
| 129 | Karma | −0.79 | −1.00 | −1.00 | −1.00 | −0.05 | – | −0.08 |
| 130 | Katarina | −0.79 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | +0.30 |
| 131 | Viktor | −0.79 | −1.00 | −1.00 | −1.00 | −0.07 | – | −0.07 |
| 132 | Galio | −0.79 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | +0.24 |
| 133 | Gnar | −0.79 | −1.00 | −1.00 | −1.00 | −0.11 | −1.00 | +0.44 |
| 134 | Blitzcrank | −0.79 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | +0.19 |
| 135 | Soraka | −0.80 | −1.00 | −1.00 | −1.00 | +0.02 | – | −0.36 |
| 136 | Lillia | −0.80 | −1.00 | −1.00 | −1.00 | −0.13 | −1.00 | +0.49 |
| 137 | Skarner | −0.80 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.01 |
| 138 | Akshan | −0.80 | −1.00 | −1.00 | −1.00 | −0.14 | – | +0.07 |
| 139 | Nami | −0.80 | −1.00 | −1.00 | −1.00 | −0.04 | – | −0.23 |
| 140 | Lux | −0.80 | −1.00 | −1.00 | −1.00 | −0.04 | – | −0.23 |
| 141 | Rell | −0.80 | −1.00 | −1.00 | −1.00 | +0.00 | −1.00 | +0.02 |
| 142 | Kassadin | −0.80 | −1.00 | −1.00 | −1.00 | −0.28 | −0.97 | +0.79 |
| 143 | Maokai | −0.80 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | +0.20 |
| 144 | Alistar | −0.80 | −1.00 | −1.00 | −1.00 | −0.06 | −1.00 | +0.15 |
| 145 | Zoe | −0.80 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | −0.02 |
| 146 | Ornn | −0.80 | −1.00 | −1.00 | −1.00 | −0.09 | −1.00 | +0.22 |
| 147 | Nidalee | −0.80 | −1.00 | −1.00 | −1.00 | −0.07 | – | −0.24 |
| 148 | Fizz | −0.80 | −1.00 | −1.00 | −1.00 | −0.20 | −1.00 | +0.53 |
| 149 | Kindred | −0.81 | −1.00 | −1.00 | −1.00 | −0.22 | – | +0.17 |
| 150 | Smolder | −0.81 | −1.00 | −1.00 | −1.00 | −0.14 | – | −0.12 |
| 151 | Talon | −0.81 | −1.00 | −1.00 | −1.00 | −0.19 | −1.00 | +0.28 |
| 152 | Seraphine | −0.82 | −1.00 | −1.00 | −1.00 | −0.14 | – | −0.28 |
| 153 | Shaco | −0.82 | −1.00 | −0.92 | −1.00 | −0.31 | −1.00 | +0.14 |
| 154 | Rakan | −0.82 | −1.00 | −1.00 | −1.00 | −0.34 | −1.00 | +0.64 |
| 155 | Veigar | −0.82 | −1.00 | −1.00 | −1.00 | −0.05 | −1.00 | −0.23 |
| 156 | Locke | −0.82 | −1.00 | −0.99 | −1.00 | −0.24 | −1.00 | +0.26 |
| 157 | Singed | −0.82 | −1.00 | −1.00 | −1.00 | −0.18 | −1.00 | +0.15 |
| 158 | Morgana | −0.82 | −1.00 | −1.00 | −1.00 | −0.18 | −1.00 | +0.11 |
| 159 | Ryze | −0.82 | −1.00 | −1.00 | −1.00 | −0.08 | −1.00 | −0.23 |
| 160 | Neeko | −0.82 | −1.00 | −0.97 | −1.00 | −0.17 | −1.00 | −0.14 |
| 161 | Renata Glasc | −0.83 | −1.00 | −1.00 | −1.00 | −0.02 | – | −0.80 |
| 162 | Zyra | −0.83 | −1.00 | −1.00 | −1.00 | −0.12 | −1.00 | −0.15 |
| 163 | LeBlanc | −0.83 | −1.00 | −1.00 | −1.00 | −0.11 | −1.00 | −0.19 |
| 164 | Vladimir | −0.83 | −1.00 | −1.00 | −1.00 | −0.17 | −1.00 | −0.01 |
| 165 | Bard | −0.83 | −1.00 | −0.99 | −1.00 | −0.31 | – | +0.01 |
| 166 | Qiyana | −0.83 | −1.00 | −1.00 | −1.00 | −0.24 | −1.00 | +0.16 |
| 167 | Yuumi | −0.83 | −1.00 | −1.00 | −1.00 | −0.19 | −1.00 | −0.01 |
| 168 | Ivern | −0.83 | −1.00 | −1.00 | −1.00 | −0.31 | −1.00 | +0.25 |
| 169 | Urgot | −0.84 | −1.00 | −1.00 | −1.00 | −0.17 | −1.00 | −0.26 |
| 170 | Thresh | −0.84 | −1.00 | −1.00 | −1.00 | −0.24 | −1.00 | −0.10 |
| 171 | Aatrox | −0.86 | −1.00 | −1.00 | −1.00 | −0.35 | −1.00 | −0.18 |
| 172 | Pyke | −0.88 | −1.00 | −1.00 | −1.00 | −0.49 | −1.00 | −0.15 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Yunara's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Yunara's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Yunara` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Braum (net +0.48)

- **0.50** projectile block: Unbreakable blocks Yunara's basic attacks, which are projectiles. Unbreakable lasts 4 s on a 8 s cooldown. (Braum E Unbreakable → Yunara basic attacks)
- **0.45** projectile block: Unbreakable blocks Yunara's Arc of Judgment, a projectile. Unbreakable for 4 s, long enough to use ahead of Arc of Judgment. (Braum E Unbreakable → Yunara W Arc of Judgment)
- **0.45** projectile block: Unbreakable blocks Yunara's Cultivation of Spirit, a projectile. Unbreakable for 4 s, long enough to use ahead of Cultivation of Spirit. (Braum E Unbreakable → Yunara Q Cultivation of Spirit)
- Watch out: Yunara's basic attacks reach 450 units farther than Braum's (575 vs 125 attack range).

#### 2. Mel (net +0.48)

- **0.30** projectile block: Rebuttal blocks Yunara's basic attacks, which are projectiles. Rebuttal lasts 0.75 s on a 26 s cooldown. (Mel W Rebuttal → Yunara basic attacks)
- **0.28** projectile block: Rebuttal blocks Yunara's Arc of Judgment, a projectile. Rebuttal for 0.75 s; Arc of Judgment takes 0.98 s to land, enough to react. (Mel W Rebuttal → Yunara W Arc of Judgment)
- **0.17** projectile block: Rebuttal blocks Yunara's Cultivation of Spirit, a projectile. Rebuttal for 0.75 s; Cultivation of Spirit lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. (Mel W Rebuttal → Yunara Q Cultivation of Spirit)

#### 3. Samira (net +0.44)

- **0.30** projectile block: Blade Whirl blocks Yunara's Arc of Judgment, a projectile. Blade Whirl for 0.75 s; Arc of Judgment takes 0.98 s to land, enough to react. (Samira W Blade Whirl → Yunara W Arc of Judgment)
- **0.30** projectile block: Blade Whirl blocks Yunara's basic attacks, which are projectiles. Blade Whirl lasts 0.75 s on a 22 s cooldown. (Samira W Blade Whirl → Yunara basic attacks)
- **0.18** projectile block: Blade Whirl blocks Yunara's Cultivation of Spirit, a projectile. Blade Whirl for 0.75 s; Cultivation of Spirit lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. (Samira W Blade Whirl → Yunara Q Cultivation of Spirit)
- Watch out: Yunara's basic attacks reach 75 units farther than Samira's (575 vs 500 attack range).

#### 4. Yasuo (net +0.41)

- **0.39** projectile block: Wind Wall blocks Yunara's basic attacks, which are projectiles. Wind Wall lasts 4 s on a 17 s cooldown. (Yasuo W Wind Wall → Yunara basic attacks)
- **0.34** projectile block: Wind Wall blocks Yunara's Arc of Judgment, a projectile. Wind Wall for 4 s, long enough to use ahead of Arc of Judgment. (Yasuo W Wind Wall → Yunara W Arc of Judgment)
- **0.34** projectile block: Wind Wall blocks Yunara's Cultivation of Spirit, a projectile. Wind Wall for 4 s, long enough to use ahead of Cultivation of Spirit. (Yasuo W Wind Wall → Yunara Q Cultivation of Spirit)
- Watch out: Yunara's basic attacks reach 400 units farther than Yasuo's (575 vs 175 attack range).

#### 5. Lulu (net +0.34)

- **0.34** disarm: Whimsy disarms Yunara for 2 s: no basic attacks. Disarm for 2 s on a 18 s cooldown. (Lulu W Whimsy → Yunara basic attacks)

#### 6. Teemo (net +0.33)

- **0.47** blind: Blinding Dart's blind makes Yunara's basic attacks miss for 3 s. Blind for 3 s on a 7 s cooldown. (Teemo Q Blinding Dart → Yunara basic attacks)
- Watch out: Yunara's basic attacks reach 75 units farther than Teemo's (575 vs 500 attack range).

#### 7. Cassiopeia (net +0.29)

- **0.29** grounding: Miasma grounds Yunara, who then can't cast Untouchable Shadow. Grounded while in the area; 16 s cooldown. (Cassiopeia W Miasma → Yunara E Untouchable Shadow)

#### 8. Hwei (net +0.28)

- **0.28** dash stop: Grim Visage's knockdown can stop Yunara's Untouchable Shadow mid-dash. Must land during the dash. Fails if the dashing unit is crowd control immune, displacement immune, untargetable or spell shielded. (Hwei Q Grim Visage → Yunara E Untouchable Shadow)

#### 9. Jinx (net +0.28)

- **0.28** dash stop: Flame Chompers!'s knockdown can stop Yunara's Untouchable Shadow mid-dash. Must land during the dash. Fails if the dashing unit is crowd control immune, displacement immune, untargetable or spell shielded. (Jinx E Flame Chompers! → Yunara E Untouchable Shadow)

#### 10. Ahri (net +0.26)

- **0.26** dash stop: Charm's knockdown can stop Yunara's Untouchable Shadow mid-dash. Must land during the dash. Fails if the dashing unit is crowd control immune, displacement immune, untargetable or spell shielded. (Ahri E Charm → Yunara E Untouchable Shadow)

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Braum | +0.48 | 0.84 | 0.36 | projectile block (Unbreakable), projectile block (Unbreakable), projectile block (Unbreakable) |
| 2 | Mel | +0.48 | 0.48 | 0.00 |  |
| 3 | Samira | +0.44 | 0.49 | 0.05 |  |
| 4 | Yasuo | +0.41 | 0.65 | 0.24 |  |
| 5 | Lulu | +0.34 | 0.34 | 0.00 |  |
| 6 | Teemo | +0.33 | 0.47 | 0.14 | blind (Blinding Dart) |
| 7 | Cassiopeia | +0.29 | 0.29 | 0.00 |  |
| 8 | Hwei | +0.28 | 0.28 | 0.00 |  |
| 9 | Jinx | +0.28 | 0.28 | 0.00 |  |
| 10 | Ahri | +0.26 | 0.26 | 0.00 |  |
| 11 | Veigar | +0.24 | 0.24 | 0.00 |  |
| 12 | Viktor | +0.24 | 0.24 | 0.00 |  |
| 13 | Vex | +0.22 | 0.22 | 0.00 |  |
| 14 | Varus | +0.18 | 0.18 | 0.00 |  |
| 15 | Lissandra | +0.14 | 0.14 | 0.00 |  |
| 16 | Shen | +0.12 | 0.36 | 0.24 |  |
| 17 | Tristana | +0.11 | 0.11 | 0.00 |  |
| 18 | Malzahar | +0.09 | 0.23 | 0.14 |  |
| 19 | Aphelios | +0.08 | 0.08 | 0.00 |  |
| 20 | Heimerdinger | +0.08 | 0.08 | 0.00 |  |
| 21 | Caitlyn | +0.07 | 0.07 | 0.00 |  |
| 22 | Milio | +0.07 | 0.07 | 0.00 |  |
| 23 | Kalista | +0.06 | 0.06 | 0.00 |  |
| 24 | Jax | +0.02 | 0.38 | 0.36 |  |
| 25 | Poppy | +0.02 | 0.38 | 0.36 |  |
| 26 | Nilah | +0.01 | 0.33 | 0.32 |  |
| 27 | Rammus | 0.00 | 0.36 | 0.36 |  |
| 28 | Anivia | 0.00 | 0.00 | 0.00 |  |
| 29 | Annie | 0.00 | 0.00 | 0.00 |  |
| 30 | Ashe | 0.00 | 0.00 | 0.00 |  |
| 31 | Aurelion Sol | 0.00 | 0.00 | 0.00 |  |
| 32 | Aurora | 0.00 | 0.00 | 0.00 |  |
| 33 | Azir | 0.00 | 0.00 | 0.00 |  |
| 34 | Brand | 0.00 | 0.00 | 0.00 |  |
| 35 | Corki | 0.00 | 0.00 | 0.00 |  |
| 36 | Draven | 0.00 | 0.00 | 0.00 |  |
| 37 | Elise | 0.00 | 0.00 | 0.00 |  |
| 38 | Ezreal | 0.00 | 0.00 | 0.00 |  |
| 39 | Gnar | 0.00 | 0.00 | 0.00 |  |
| 40 | Janna | 0.00 | 0.00 | 0.00 |  |
| 41 | Jhin | 0.00 | 0.00 | 0.00 |  |
| 42 | Kai'Sa | 0.00 | 0.00 | 0.00 |  |
| 43 | Karma | 0.00 | 0.00 | 0.00 |  |
| 44 | Kayle | 0.00 | 0.00 | 0.00 |  |
| 45 | Kennen | 0.00 | 0.00 | 0.00 |  |
| 46 | LeBlanc | 0.00 | 0.00 | 0.00 |  |
| 47 | Lux | 0.00 | 0.00 | 0.00 |  |
| 48 | Miss Fortune | 0.00 | 0.00 | 0.00 |  |
| 49 | Nami | 0.00 | 0.00 | 0.00 |  |
| 50 | Neeko | 0.00 | 0.00 | 0.00 |  |
| 51 | Nidalee | 0.00 | 0.00 | 0.00 |  |
| 52 | Orianna | 0.00 | 0.00 | 0.00 |  |
| 53 | Quinn | 0.00 | 0.00 | 0.00 |  |
| 54 | Renata Glasc | 0.00 | 0.00 | 0.00 |  |
| 55 | Ryze | 0.00 | 0.00 | 0.00 |  |
| 56 | Senna | 0.00 | 0.00 | 0.00 |  |
| 57 | Seraphine | 0.00 | 0.00 | 0.00 |  |
| 58 | Smolder | 0.00 | 0.00 | 0.00 |  |
| 59 | Sona | 0.00 | 0.00 | 0.00 |  |
| 60 | Soraka | 0.00 | 0.00 | 0.00 |  |
| 61 | Swain | 0.00 | 0.00 | 0.00 |  |
| 62 | Syndra | 0.00 | 0.00 | 0.00 |  |
| 63 | Taliyah | 0.00 | 0.00 | 0.00 |  |
| 64 | Twisted Fate | 0.00 | 0.00 | 0.00 |  |
| 65 | Twitch | 0.00 | 0.00 | 0.00 |  |
| 66 | Vayne | 0.00 | 0.00 | 0.00 |  |
| 67 | Vel'Koz | 0.00 | 0.00 | 0.00 |  |
| 68 | Xayah | 0.00 | 0.00 | 0.00 |  |
| 69 | Xerath | 0.00 | 0.00 | 0.00 |  |
| 70 | Zeri | 0.00 | 0.00 | 0.00 |  |
| 71 | Ziggs | 0.00 | 0.00 | 0.00 |  |
| 72 | Zilean | 0.00 | 0.00 | 0.00 |  |
| 73 | Zoe | 0.00 | 0.00 | 0.00 |  |
| 74 | Zyra | 0.00 | 0.00 | 0.00 |  |
| 75 | Yone | -0.04 | 0.14 | 0.18 |  |
| 76 | Zac | -0.06 | 0.30 | 0.36 |  |
| 77 | Warwick | -0.06 | 0.18 | 0.24 |  |
| 78 | Fiddlesticks | -0.06 | 0.00 | 0.06 |  |
| 79 | Kled | -0.07 | 0.08 | 0.15 |  |
| 80 | Akshan | -0.07 | 0.00 | 0.07 |  |
| 81 | Bard | -0.07 | 0.00 | 0.07 |  |
| 82 | Jayce | -0.07 | 0.00 | 0.07 |  |
| 83 | Kindred | -0.07 | 0.00 | 0.07 |  |
| 84 | Lucian | -0.07 | 0.00 | 0.07 |  |
| 85 | Thresh | -0.07 | 0.00 | 0.07 |  |
| 86 | Morgana | -0.08 | 0.14 | 0.22 |  |
| 87 | Graves | -0.09 | 0.00 | 0.09 |  |
| 88 | Ivern | -0.09 | 0.00 | 0.09 |  |
| 89 | Malphite | -0.12 | 0.24 | 0.36 |  |
| 90 | Kog'Maw | -0.14 | 0.00 | 0.14 |  |
| 91 | Sivir | -0.14 | 0.00 | 0.14 |  |
| 92 | Yuumi | -0.14 | 0.00 | 0.14 |  |
| 93 | Singed | -0.15 | 0.57 | 0.72 |  |
| 94 | Zaahen | -0.16 | 0.08 | 0.24 |  |
| 95 | Rakan | -0.16 | 0.00 | 0.16 |  |
| 96 | Viego | -0.17 | 0.00 | 0.17 |  |
| 97 | Katarina | -0.18 | 0.18 | 0.36 |  |
| 98 | Briar | -0.18 | 0.00 | 0.18 |  |
| 99 | Camille | -0.18 | 0.00 | 0.18 |  |
| 100 | Fizz | -0.18 | 0.00 | 0.18 |  |
| 101 | Jarvan IV | -0.18 | 0.00 | 0.18 |  |
| 102 | K'Sante | -0.18 | 0.00 | 0.18 |  |
| 103 | Naafiri | -0.18 | 0.00 | 0.18 |  |
| 104 | Sylas | -0.18 | 0.00 | 0.18 |  |
| 105 | Udyr | -0.19 | 0.17 | 0.36 |  |
| 106 | Urgot | -0.20 | 0.00 | 0.20 |  |
| 107 | Amumu | -0.22 | 0.14 | 0.36 |  |
| 108 | Karthus | -0.22 | 0.00 | 0.22 |  |
| 109 | Lillia | -0.22 | 0.00 | 0.22 |  |
| 110 | Vladimir | -0.22 | 0.00 | 0.22 |  |
| 111 | Akali | -0.24 | 0.00 | 0.24 |  |
| 112 | Ambessa | -0.24 | 0.00 | 0.24 |  |
| 113 | Bel'Veth | -0.24 | 0.00 | 0.24 |  |
| 114 | Ekko | -0.24 | 0.00 | 0.24 |  |
| 115 | Evelynn | -0.24 | 0.00 | 0.24 |  |
| 116 | Galio | -0.24 | 0.00 | 0.24 |  |
| 117 | Hecarim | -0.24 | 0.00 | 0.24 |  |
| 118 | Kayn | -0.24 | 0.00 | 0.24 |  |
| 119 | Lee Sin | -0.24 | 0.00 | 0.24 |  |
| 120 | Wukong | -0.24 | 0.00 | 0.24 |  |
| 121 | Ornn | -0.24 | 0.00 | 0.24 |  |
| 122 | Pantheon | -0.24 | 0.00 | 0.24 |  |
| 123 | Pyke | -0.24 | 0.00 | 0.24 |  |
| 124 | Qiyana | -0.24 | 0.00 | 0.24 |  |
| 125 | Rek'Sai | -0.24 | 0.00 | 0.24 |  |
| 126 | Rell | -0.24 | 0.00 | 0.24 |  |
| 127 | Riven | -0.24 | 0.00 | 0.24 |  |
| 128 | Shaco | -0.24 | 0.00 | 0.24 |  |
| 129 | Talon | -0.24 | 0.00 | 0.24 |  |
| 130 | Vi | -0.24 | 0.00 | 0.24 |  |
| 131 | Volibear | -0.24 | 0.00 | 0.24 |  |
| 132 | Zed | -0.24 | 0.00 | 0.24 |  |
| 133 | Fiora | -0.27 | 0.09 | 0.36 |  |
| 134 | Master Yi | -0.27 | 0.09 | 0.36 |  |
| 135 | Alistar | -0.30 | 0.06 | 0.36 |  |
| 136 | Irelia | -0.34 | 0.00 | 0.34 |  |
| 137 | Nasus | -0.36 | 0.36 | 0.72 |  |
| 138 | Aatrox | -0.36 | 0.00 | 0.36 |  |
| 139 | Diana | -0.36 | 0.00 | 0.36 |  |
| 140 | Gragas | -0.36 | 0.00 | 0.36 |  |
| 141 | Gwen | -0.36 | 0.00 | 0.36 |  |
| 142 | Illaoi | -0.36 | 0.00 | 0.36 |  |
| 143 | Kassadin | -0.36 | 0.00 | 0.36 |  |
| 144 | Kha'Zix | -0.36 | 0.00 | 0.36 |  |
| 145 | Leona | -0.36 | 0.00 | 0.36 |  |
| 146 | Locke | -0.36 | 0.00 | 0.36 |  |
| 147 | Maokai | -0.36 | 0.00 | 0.36 |  |
| 148 | Nautilus | -0.36 | 0.00 | 0.36 |  |
| 149 | Nocturne | -0.36 | 0.00 | 0.36 |  |
| 150 | Renekton | -0.36 | 0.00 | 0.36 |  |
| 151 | Sejuani | -0.36 | 0.00 | 0.36 |  |
| 152 | Sett | -0.36 | 0.00 | 0.36 |  |
| 153 | Shyvana | -0.36 | 0.00 | 0.36 |  |
| 154 | Tahm Kench | -0.36 | 0.00 | 0.36 |  |
| 155 | Tryndamere | -0.36 | 0.00 | 0.36 |  |
| 156 | Xin Zhao | -0.36 | 0.00 | 0.36 |  |
| 157 | Garen | -0.54 | 0.18 | 0.72 |  |
| 158 | Nunu & Willump | -0.56 | 0.16 | 0.72 |  |
| 159 | Rengar | -0.58 | 0.14 | 0.72 |  |
| 160 | Gangplank | -0.61 | 0.11 | 0.72 |  |
| 161 | Mordekaiser | -0.63 | 0.09 | 0.72 |  |
| 162 | Sion | -0.63 | 0.09 | 0.72 |  |
| 163 | Skarner | -0.63 | 0.09 | 0.72 |  |
| 164 | Olaf | -0.64 | 0.08 | 0.72 |  |
| 165 | Blitzcrank | -0.72 | 0.00 | 0.72 |  |
| 166 | Cho'Gath | -0.72 | 0.00 | 0.72 |  |
| 167 | Darius | -0.72 | 0.00 | 0.72 |  |
| 168 | Dr. Mundo | -0.72 | 0.00 | 0.72 |  |
| 169 | Rumble | -0.72 | 0.00 | 0.72 |  |
| 170 | Taric | -0.72 | 0.00 | 0.72 |  |
| 171 | Trundle | -0.72 | 0.00 | 0.72 |  |
| 172 | Yorick | -0.72 | 0.00 | 0.72 |  |

# Counters to Mel (patch 26.23)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Mel: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Mel wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Mel --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Rengar | +0.87 | +1.00 | +1.00 | +1.00 | +0.37 | +1.00 | +0.33 |
| 2 | Jarvan IV | +0.85 | +1.00 | +1.00 | +1.00 | +0.14 | +1.00 | +0.64 |
| 3 | Poppy | +0.85 | +1.00 | +1.00 | +1.00 | +0.18 | +1.00 | +0.40 |
| 4 | Master Yi | +0.85 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | +0.89 |
| 5 | K'Sante | +0.84 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | +0.93 |
| 6 | Gangplank | +0.84 | +1.00 | +1.00 | +1.00 | +0.07 | +1.00 | +0.57 |
| 7 | Camille | +0.83 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | +0.81 |
| 8 | Galio | +0.83 | +1.00 | +1.00 | +1.00 | +0.10 | +1.00 | +0.26 |
| 9 | Warwick | +0.83 | +1.00 | +1.00 | +1.00 | +0.07 | +1.00 | +0.30 |
| 10 | Yorick | +0.82 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | +0.69 |
| 11 | Jax | +0.82 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | +0.34 |
| 12 | Sylas | +0.82 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | +0.43 |
| 13 | Nasus | +0.82 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | +0.70 |
| 14 | Trundle | +0.82 | +1.00 | +1.00 | +1.00 | −0.14 | +1.00 | +0.87 |
| 15 | Udyr | +0.82 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.50 |
| 16 | Shyvana | +0.82 | +1.00 | +1.00 | +1.00 | −0.15 | +1.00 | +0.81 |
| 17 | Volibear | +0.82 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.42 |
| 18 | Renekton | +0.82 | +1.00 | +1.00 | +1.00 | +0.00 | +1.00 | +0.32 |
| 19 | Wukong | +0.82 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.39 |
| 20 | Pantheon | +0.81 | +1.00 | +1.00 | +1.00 | +0.03 | +1.00 | +0.20 |
| 21 | Xin Zhao | +0.81 | +1.00 | +1.00 | +1.00 | +0.05 | +1.00 | +0.10 |
| 22 | Jayce | +0.81 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | +0.24 |
| 23 | Yasuo | +0.81 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | +0.20 |
| 24 | Kassadin | +0.81 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | +0.37 |
| 25 | Alistar | +0.81 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | +0.21 |
| 26 | Darius | +0.81 | +1.00 | +1.00 | +1.00 | −0.08 | +1.00 | +0.38 |
| 27 | Tryndamere | +0.81 | +1.00 | +1.00 | +1.00 | −0.12 | +1.00 | +0.46 |
| 28 | Fiora | +0.81 | +1.00 | +1.00 | +1.00 | −0.21 | +1.00 | +0.74 |
| 29 | Vi | +0.80 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.22 |
| 30 | Rammus | +0.80 | +1.00 | +1.00 | +1.00 | −0.10 | +1.00 | +0.41 |
| 31 | Maokai | +0.80 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.15 |
| 32 | Zaahen | +0.80 | +1.00 | +0.99 | +1.00 | −0.01 | +1.00 | +0.14 |
| 33 | Garen | +0.80 | +1.00 | +1.00 | +1.00 | −0.00 | +1.00 | +0.03 |
| 34 | Zeri | +0.80 | +1.00 | +1.00 | +1.00 | −0.07 | – | +0.60 |
| 35 | Fizz | +0.80 | +1.00 | +1.00 | +1.00 | −0.12 | +1.00 | +0.32 |
| 36 | Nocturne | +0.80 | +1.00 | +1.00 | +1.00 | −0.15 | +1.00 | +0.41 |
| 37 | Bel'Veth | +0.79 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | −0.12 |
| 38 | Azir | +0.79 | +1.00 | +1.00 | +1.00 | +0.05 | – | +0.09 |
| 39 | Mordekaiser | +0.79 | +1.00 | +0.95 | +1.00 | −0.11 | +1.00 | +0.38 |
| 40 | Annie | +0.79 | +1.00 | +1.00 | +1.00 | +0.01 | – | +0.17 |
| 41 | Orianna | +0.78 | +1.00 | +1.00 | +1.00 | −0.02 | – | +0.18 |
| 42 | Tristana | +0.78 | +1.00 | +1.00 | +1.00 | −0.10 | +1.00 | −0.04 |
| 43 | Aphelios | +0.78 | +1.00 | +1.00 | +1.00 | +0.06 | – | −0.12 |
| 44 | Lulu | +0.78 | +1.00 | +1.00 | +1.00 | +0.03 | – | −0.05 |
| 45 | Heimerdinger | +0.78 | +1.00 | +1.00 | +1.00 | +0.01 | – | −0.01 |
| 46 | Corki | +0.78 | +1.00 | +1.00 | +1.00 | +0.03 | – | −0.06 |
| 47 | Senna | +0.78 | +1.00 | +1.00 | +1.00 | +0.04 | – | −0.13 |
| 48 | Dr. Mundo | +0.78 | +1.00 | +1.00 | +1.00 | −0.16 | +1.00 | +0.03 |
| 49 | Kindred | +0.78 | +1.00 | +1.00 | +1.00 | +0.03 | – | −0.11 |
| 50 | Vayne | +0.78 | +1.00 | +1.00 | +1.00 | −0.13 | – | +0.36 |
| 51 | Olaf | +0.78 | +1.00 | +1.00 | +1.00 | −0.18 | +1.00 | +0.06 |
| 52 | Kog'Maw | +0.77 | +1.00 | +1.00 | +1.00 | −0.04 | – | +0.07 |
| 53 | Aurora | +0.77 | +1.00 | +1.00 | +1.00 | −0.07 | – | +0.14 |
| 54 | Rumble | +0.77 | +1.00 | +1.00 | +1.00 | −0.09 | +0.93 | −0.10 |
| 55 | Teemo | +0.77 | +1.00 | +1.00 | +1.00 | −0.06 | – | +0.08 |
| 56 | Zilean | +0.77 | +1.00 | +1.00 | +1.00 | −0.07 | – | +0.05 |
| 57 | Ashe | +0.77 | +1.00 | +1.00 | +1.00 | +0.01 | – | −0.22 |
| 58 | Yunara | +0.77 | +1.00 | +1.00 | +1.00 | +0.00 | – | −0.20 |
| 59 | Varus | +0.77 | +1.00 | +1.00 | +1.00 | −0.02 | – | −0.14 |
| 60 | Ivern | +0.77 | +1.00 | +1.00 | +1.00 | −0.07 | – | −0.01 |
| 61 | Miss Fortune | +0.77 | +1.00 | +1.00 | +1.00 | −0.07 | – | −0.03 |
| 62 | Sion | +0.76 | +0.91 | +0.91 | +1.00 | −0.07 | +1.00 | +0.41 |
| 63 | Kalista | +0.76 | +1.00 | +1.00 | +1.00 | −0.06 | – | −0.08 |
| 64 | Neeko | +0.76 | +1.00 | +1.00 | +1.00 | −0.04 | – | −0.12 |
| 65 | Leona | +0.76 | +0.98 | +1.00 | +0.94 | −0.08 | +0.93 | −0.06 |
| 66 | Kayle | +0.76 | +1.00 | +1.00 | +1.00 | −0.05 | – | −0.18 |
| 67 | Malzahar | +0.76 | +1.00 | +1.00 | +1.00 | −0.06 | – | −0.14 |
| 68 | Swain | +0.76 | +1.00 | +1.00 | +1.00 | −0.09 | – | −0.09 |
| 69 | Xayah | +0.75 | +1.00 | +1.00 | +1.00 | −0.11 | – | −0.11 |
| 70 | Caitlyn | +0.75 | +0.99 | +0.90 | +1.00 | −0.09 | +1.00 | −0.13 |
| 71 | Irelia | +0.75 | +1.00 | +1.00 | +1.00 | −0.17 | +0.81 | −0.12 |
| 72 | Smolder | +0.75 | +1.00 | +1.00 | +1.00 | −0.14 | – | −0.14 |
| 73 | Kennen | +0.75 | +1.00 | +1.00 | +1.00 | −0.17 | – | −0.06 |
| 74 | Twisted Fate | +0.75 | +1.00 | +1.00 | +1.00 | −0.08 | – | −0.33 |
| 75 | Taric | +0.71 | +0.96 | +0.66 | +1.00 | +0.01 | +0.96 | +0.12 |
| 76 | Gwen | +0.70 | +0.82 | +0.81 | +1.00 | −0.21 | +1.00 | +0.39 |
| 77 | Skarner | +0.69 | +1.00 | +1.00 | +1.00 | −0.08 | +0.00 | −0.03 |
| 78 | Jhin | +0.62 | +1.00 | +0.50 | +1.00 | −0.06 | – | −0.08 |
| 79 | Kled | +0.60 | +1.00 | +1.00 | +0.07 | −0.11 | +1.00 | +0.10 |
| 80 | Sejuani | +0.59 | +1.00 | +0.14 | +1.00 | −0.03 | +1.00 | +0.11 |
| 81 | Quinn | +0.58 | +0.74 | +0.74 | +0.87 | −0.08 | – | −0.14 |
| 82 | Cho'Gath | +0.58 | +0.43 | +1.00 | +1.00 | −0.08 | +0.40 | −0.14 |
| 83 | Nilah | +0.55 | +1.00 | −0.13 | +1.00 | +0.04 | +1.00 | +0.56 |
| 84 | Samira | +0.53 | +0.31 | +0.89 | +1.00 | −0.13 | – | −0.10 |
| 85 | Kai'Sa | +0.52 | +1.00 | +1.00 | +0.00 | −0.18 | – | −0.14 |
| 86 | Lucian | +0.48 | +0.00 | +1.00 | +1.00 | −0.14 | – | +0.11 |
| 87 | Zed | +0.47 | +0.50 | +1.00 | +0.00 | −0.15 | +1.00 | +0.40 |
| 88 | Rek'Sai | +0.47 | +1.00 | −0.30 | +1.00 | −0.07 | +1.00 | +0.02 |
| 89 | Hwei | +0.46 | +0.73 | +0.69 | +0.35 | −0.03 | – | −0.10 |
| 90 | Braum | +0.46 | +0.04 | +0.67 | +1.00 | −0.06 | +0.95 | −0.12 |
| 91 | Aurelion Sol | +0.46 | +0.10 | +0.72 | +1.00 | +0.04 | – | +0.01 |
| 92 | Malphite | +0.39 | −0.74 | +1.00 | +1.00 | −0.00 | +1.00 | +0.43 |
| 93 | Zac | +0.35 | +1.00 | +0.33 | +0.14 | −0.20 | +0.20 | −0.05 |
| 94 | Diana | +0.35 | +1.00 | −0.82 | +1.00 | −0.00 | +1.00 | +0.05 |
| 95 | Ziggs | +0.33 | +1.00 | +1.00 | −1.00 | −0.02 | – | −0.04 |
| 96 | Yone | +0.32 | +0.19 | +0.21 | +1.00 | −0.14 | +0.35 | +0.17 |
| 97 | Riven | +0.32 | +1.00 | −1.00 | +1.00 | −0.05 | +1.00 | +0.52 |
| 98 | Rell | +0.32 | −0.17 | +1.00 | +0.41 | +0.10 | +0.06 | +0.13 |
| 99 | Draven | +0.32 | +1.00 | +1.00 | −1.00 | −0.04 | – | −0.22 |
| 100 | Milio | +0.31 | +1.00 | +1.00 | −1.00 | −0.03 | – | −0.28 |
| 101 | Tahm Kench | +0.30 | +0.13 | +0.13 | +0.88 | −0.11 | +0.88 | −0.18 |
| 102 | Ambessa | +0.30 | +1.00 | +1.00 | −0.95 | −0.18 | +0.00 | +0.42 |
| 103 | Shen | +0.30 | +1.00 | −1.00 | +0.93 | −0.02 | +1.00 | +0.27 |
| 104 | Viego | +0.29 | +0.88 | −0.88 | +1.00 | −0.20 | +1.00 | +0.33 |
| 105 | Rakan | +0.29 | +1.00 | −1.00 | +1.00 | −0.17 | +1.00 | +0.26 |
| 106 | Anivia | +0.22 | +0.31 | +0.30 | +0.29 | −0.12 | – | +0.07 |
| 107 | Aatrox | +0.19 | −0.34 | +0.39 | +1.00 | −0.22 | +0.20 | −0.23 |
| 108 | Singed | +0.14 | +1.00 | −0.88 | +1.00 | −0.08 | −0.91 | +0.25 |
| 109 | Kayn | +0.06 | −0.30 | +0.79 | −0.33 | −0.00 | −0.00 | +0.11 |
| 110 | Twitch | +0.05 | +0.00 | +1.00 | −1.00 | +0.06 | – | −0.20 |
| 111 | Gnar | +0.05 | +0.61 | +0.64 | −0.93 | −0.08 | −0.59 | −0.04 |
| 112 | Sett | +0.05 | +1.00 | −0.64 | −0.69 | −0.03 | +0.87 | +0.29 |
| 113 | Gragas | +0.03 | −0.54 | −0.54 | +1.00 | −0.07 | +1.00 | +0.19 |
| 114 | Ornn | −0.04 | −0.05 | −0.05 | +0.03 | −0.07 | −0.04 | −0.06 |
| 115 | Ezreal | −0.04 | −0.48 | +0.21 | +0.24 | −0.08 | – | +0.00 |
| 116 | Karthus | −0.06 | −0.10 | −0.09 | −0.03 | −0.01 | −0.09 | −0.03 |
| 117 | Lillia | −0.20 | −1.00 | −0.57 | +1.00 | −0.12 | −0.01 | +0.18 |
| 118 | Urgot | −0.21 | −1.00 | −1.00 | +0.95 | +0.12 | +1.00 | −0.25 |
| 119 | Lee Sin | −0.22 | −0.64 | −0.64 | +1.00 | −0.11 | −1.00 | +0.22 |
| 120 | Briar | −0.26 | −1.00 | −1.00 | +1.00 | −0.42 | +1.00 | +0.09 |
| 121 | Illaoi | −0.28 | −0.44 | −0.98 | +1.00 | −0.09 | −1.00 | −0.19 |
| 122 | Fiddlesticks | −0.28 | −0.75 | +0.51 | −1.00 | −0.01 | – | +0.09 |
| 123 | Brand | −0.29 | −0.94 | −0.83 | +1.00 | −0.06 | – | −0.14 |
| 124 | Graves | −0.30 | −1.00 | +1.00 | −1.00 | +0.02 | −0.95 | −0.12 |
| 125 | Jinx | −0.31 | +0.49 | −0.74 | −1.00 | −0.05 | – | −0.19 |
| 126 | Elise | −0.35 | −1.00 | −1.00 | +1.00 | −0.06 | – | −0.10 |
| 127 | Vel'Koz | −0.35 | −1.00 | −1.00 | +1.00 | −0.06 | – | −0.14 |
| 128 | Shaco | −0.39 | −1.00 | −0.88 | +1.00 | −0.13 | −1.00 | +0.02 |
| 129 | Locke | −0.40 | −1.00 | −1.00 | +1.00 | −0.13 | −0.73 | −0.06 |
| 130 | Akali | −0.45 | +0.34 | −1.00 | −1.00 | −0.03 | −0.81 | −0.03 |
| 131 | Zoe | −0.48 | −1.00 | +0.15 | −1.00 | −0.09 | – | −0.04 |
| 132 | Thresh | −0.51 | −1.00 | −0.08 | −0.59 | −0.13 | −1.00 | +0.06 |
| 133 | Naafiri | −0.53 | −1.00 | +0.00 | −1.00 | −0.07 | −0.65 | −0.05 |
| 134 | Ekko | −0.64 | −1.00 | −1.00 | −1.00 | −0.19 | +1.00 | −0.22 |
| 135 | Morgana | −0.68 | −0.48 | −1.00 | −1.00 | −0.04 | −1.00 | −0.12 |
| 136 | Nidalee | −0.73 | −1.00 | −0.84 | −0.92 | −0.07 | – | −0.11 |
| 137 | Karma | −0.74 | −1.00 | −0.83 | −1.00 | −0.03 | – | −0.03 |
| 138 | Xerath | −0.77 | −1.00 | −1.00 | −1.00 | −0.01 | – | +0.19 |
| 139 | Viktor | −0.78 | −1.00 | −1.00 | −1.00 | −0.06 | – | +0.15 |
| 140 | Ahri | −0.78 | −1.00 | −1.00 | −1.00 | −0.03 | – | +0.04 |
| 141 | Taliyah | −0.78 | −1.00 | −1.00 | −1.00 | +0.02 | – | −0.11 |
| 142 | Lux | −0.78 | −1.00 | −1.00 | −1.00 | +0.01 | – | −0.09 |
| 143 | Hecarim | −0.78 | −0.96 | −1.00 | −0.94 | −0.09 | −1.00 | +0.20 |
| 144 | Veigar | −0.78 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.07 |
| 145 | Sona | −0.78 | −1.00 | −1.00 | −1.00 | −0.03 | – | +0.01 |
| 146 | Nami | −0.78 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.07 |
| 147 | Cassiopeia | −0.79 | −1.00 | −1.00 | −1.00 | −0.02 | – | −0.10 |
| 148 | Zyra | −0.79 | −1.00 | −1.00 | −1.00 | −0.04 | – | −0.03 |
| 149 | Syndra | −0.79 | −1.00 | −1.00 | −1.00 | −0.06 | – | +0.01 |
| 150 | Janna | −0.79 | −1.00 | −1.00 | −1.00 | −0.03 | – | −0.09 |
| 151 | Sivir | −0.79 | −1.00 | −1.00 | −1.00 | −0.15 | – | +0.22 |
| 152 | Kha'Zix | −0.80 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | +0.18 |
| 153 | Vex | −0.80 | −1.00 | −1.00 | −1.00 | −0.07 | – | −0.15 |
| 154 | Amumu | −0.80 | −1.00 | −0.95 | −0.95 | −0.14 | −1.00 | −0.00 |
| 155 | Akshan | −0.80 | −1.00 | −1.00 | −1.00 | −0.14 | – | +0.06 |
| 156 | Ryze | −0.80 | −1.00 | −1.00 | −1.00 | −0.07 | – | −0.17 |
| 157 | Lissandra | −0.80 | −1.00 | −1.00 | −1.00 | −0.10 | – | −0.09 |
| 158 | Bard | −0.80 | −1.00 | −1.00 | −1.00 | −0.09 | – | −0.16 |
| 159 | Renata Glasc | −0.80 | −1.00 | −1.00 | −1.00 | −0.08 | – | −0.25 |
| 160 | Soraka | −0.80 | −1.00 | −1.00 | −1.00 | −0.04 | – | −0.36 |
| 161 | LeBlanc | −0.81 | −1.00 | −1.00 | −1.00 | −0.17 | – | −0.01 |
| 162 | Nunu & Willump | −0.81 | −1.00 | −1.00 | −1.00 | −0.02 | −1.00 | −0.08 |
| 163 | Seraphine | −0.81 | −1.00 | −1.00 | −1.00 | −0.10 | – | −0.24 |
| 164 | Nautilus | −0.81 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | −0.03 |
| 165 | Blitzcrank | −0.81 | −1.00 | −1.00 | −1.00 | −0.09 | −1.00 | +0.07 |
| 166 | Katarina | −0.82 | −1.00 | −1.00 | −1.00 | −0.08 | −1.00 | −0.08 |
| 167 | Evelynn | −0.82 | −1.00 | −1.00 | −1.00 | −0.09 | −1.00 | −0.06 |
| 168 | Yuumi | −0.82 | −1.00 | −1.00 | −1.00 | −0.11 | −1.00 | −0.01 |
| 169 | Talon | −0.82 | −1.00 | −1.00 | −1.00 | −0.13 | −0.98 | −0.11 |
| 170 | Vladimir | −0.83 | −1.00 | −1.00 | −1.00 | −0.18 | −1.00 | −0.00 |
| 171 | Qiyana | −0.83 | −1.00 | −1.00 | −1.00 | −0.21 | −1.00 | +0.03 |
| 172 | Pyke | −0.85 | −1.00 | −1.00 | −1.00 | −0.33 | −1.00 | −0.10 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Mel's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Mel's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Mel` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Master Yi (net +0.66)

- **0.55** untargetable: Alpha Strike makes Master Yi untargetable, dodging Mel's Golden Eclipse. Untargetable for ?; Golden Eclipse takes 0.75 s to land, enough to react. (Master Yi Q Alpha Strike → Mel R Golden Eclipse)
- **0.49** untargetable: Alpha Strike makes Master Yi untargetable, dodging Mel's Solar Snare. Untargetable for ?; Solar Snare takes 1.16 s to land, enough to react. (Master Yi Q Alpha Strike → Mel E Solar Snare)
- **0.08** cc immunity: Highlander makes Master Yi immune to Mel's Solar Snare (slow). Highlander lasts 7 s on a 85 s cooldown. (Master Yi R Highlander → Mel E Solar Snare)
- Watch out: Mel's basic attacks reach 375 units farther than Master Yi's (550 vs 175 attack range).

#### 2. Kayn (net +0.47)

- **0.47** untargetable: Umbral Trespass makes Kayn untargetable, dodging Mel's Golden Eclipse. Untargetable for 0.25 s; Golden Eclipse takes 0.75 s to land, enough to react. (Kayn R Umbral Trespass → Mel R Golden Eclipse)
- **0.33** untargetable: Umbral Trespass makes Kayn untargetable, dodging Mel's Solar Snare. Untargetable for 0.25 s; Solar Snare takes 1.16 s to land, enough to react. (Kayn R Umbral Trespass → Mel E Solar Snare)
- Watch out: Mel's basic attacks reach 375 units farther than Kayn's (550 vs 175 attack range).

#### 3. Camille (net +0.47)

- **0.44** untargetable: The Hextech Ultimatum makes Camille untargetable, dodging Mel's Golden Eclipse. Untargetable for 0.5 s; Golden Eclipse takes 0.75 s to land, enough to react. (Camille R The Hextech Ultimatum → Mel R Golden Eclipse)
- **0.32** untargetable: The Hextech Ultimatum makes Camille untargetable, dodging Mel's Solar Snare. Untargetable for 0.5 s; Solar Snare takes 1.16 s to land, enough to react. (Camille R The Hextech Ultimatum → Mel E Solar Snare)
- Watch out: Mel's basic attacks reach 425 units farther than Camille's (550 vs 125 attack range).

#### 4. Yasuo (net +0.46)

- **0.50** projectile block: Wind Wall blocks Mel's Solar Snare, a projectile. Wind Wall for 4 s, long enough to use ahead of Solar Snare. (Yasuo W Wind Wall → Mel E Solar Snare)
- **0.45** projectile block: Wind Wall blocks Mel's Rebuttal, a projectile. Wind Wall for 4 s, long enough to use ahead of Rebuttal. (Yasuo W Wind Wall → Mel W Rebuttal)
- **0.29** projectile block: Wind Wall blocks Mel's basic attacks, which are projectiles. Wind Wall lasts 4 s on a 17 s cooldown. (Yasuo W Wind Wall → Mel basic attacks)
- Watch out: Rebuttal blocks part of Yasuo's Steel Tempest, a projectile.

#### 5. Fizz (net +0.45)

- **0.70** untargetable: Playful makes Fizz untargetable, dodging Mel's Solar Snare. Untargetable for 0.75 s; Solar Snare takes 1.16 s to land, enough to react. (Fizz E Playful → Mel E Solar Snare)
- **0.55** untargetable: Playful makes Fizz untargetable, dodging Mel's Golden Eclipse. Untargetable for 0.75 s; Golden Eclipse takes 0.75 s to land, enough to react. (Fizz E Playful → Mel R Golden Eclipse)
- Watch out: Rebuttal blocks part of Fizz's Chum the Waters, a projectile.

#### 6. Vladimir (net +0.43)

- **0.55** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Mel's Golden Eclipse. Untargetable for 2 s, long enough to use ahead of Golden Eclipse. (Vladimir W Sanguine Pool → Mel R Golden Eclipse)
- **0.52** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Mel's Solar Snare. Untargetable for 2 s, long enough to use ahead of Solar Snare. (Vladimir W Sanguine Pool → Mel E Solar Snare)
- Watch out: Rebuttal blocks Vladimir's basic attacks, which are projectiles.

#### 7. Pantheon (net +0.42)

- **0.55** invulnerable: Aegis Assault makes Pantheon invulnerable to Mel's Golden Eclipse. Invulnerable for 1.5 s, long enough to use ahead of Golden Eclipse. Only invulnerable to non-turret damage coming from a specific direction. (Pantheon E Aegis Assault → Mel R Golden Eclipse)
- **0.24** invulnerable: Aegis Assault makes Pantheon invulnerable to Mel's Solar Snare (its crowd control still applies). Invulnerable for 1.5 s, long enough to use ahead of Solar Snare. Only invulnerable to non-turret damage coming from a specific direction. (Pantheon E Aegis Assault → Mel E Solar Snare)
- Watch out: Mel's basic attacks reach 375 units farther than Pantheon's (550 vs 175 attack range).

#### 8. Samira (net +0.30)

- **0.45** projectile block: Blade Whirl blocks Mel's Solar Snare, a projectile. Blade Whirl for 0.75 s; Solar Snare takes 1.16 s to land, enough to react. (Samira W Blade Whirl → Mel E Solar Snare)
- **0.27** projectile block: Blade Whirl blocks Mel's Rebuttal, a projectile. Blade Whirl for 0.75 s; Rebuttal lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. (Samira W Blade Whirl → Mel W Rebuttal)
- **0.25** projectile block: Blade Whirl blocks Mel's Radiant Barrage, a projectile. Blade Whirl for 0.75 s; Radiant Barrage takes 0.65 s to land, enough to react. (Samira W Blade Whirl → Mel Q Radiant Barrage)
- Watch out: Rebuttal blocks Samira's basic attacks, which are projectiles.

#### 9. Fiora (net +0.28)

- **0.62** parry: Riposte parries Mel's Solar Snare and stuns back. Parry for 0.75 s; Solar Snare takes 1.16 s to land, enough to react. Negating Solar Snare's immobilizing effect turns Riposte's slow into a stun (2 s). (Fiora W Riposte → Mel E Solar Snare)
- **0.55** parry: Riposte parries Mel's Golden Eclipse. Parry for 0.75 s; Golden Eclipse takes 0.75 s to land, enough to react. (Fiora W Riposte → Mel R Golden Eclipse)
- **0.06** attack speed slow: Riposte cuts Mel's attack speed by 25% for 2 s. 2 s on a 16 s cooldown. (Fiora W Riposte → Mel basic attacks)
- Watch out: Rebuttal blocks Fiora's Riposte, a projectile.

#### 10. Udyr (net +0.28)

- **0.70** cc immunity: Blazing Stampede makes Udyr immune to Mel's Solar Snare (slow, root). Immune for 1.5 s, long enough to use ahead of Solar Snare. (Udyr E Blazing Stampede → Mel E Solar Snare)
- Watch out: Mel's basic attacks reach 425 units farther than Udyr's (550 vs 125 attack range).

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Master Yi | +0.66 | 0.91 | 0.25 |  |
| 2 | Kayn | +0.47 | 0.64 | 0.17 |  |
| 3 | Camille | +0.47 | 0.60 | 0.13 |  |
| 4 | Yasuo | +0.46 | 0.83 | 0.37 | projectile block (Wind Wall), projectile block (Wind Wall) |
| 5 | Fizz | +0.45 | 0.98 | 0.53 |  |
| 6 | Vladimir | +0.43 | 0.81 | 0.38 |  |
| 7 | Pantheon | +0.42 | 0.67 | 0.25 |  |
| 8 | Samira | +0.30 | 0.68 | 0.38 | projectile block (Blade Whirl) |
| 9 | Fiora | +0.28 | 0.91 | 0.63 |  |
| 10 | Udyr | +0.28 | 0.70 | 0.42 |  |
| 11 | Xin Zhao | +0.25 | 0.50 | 0.25 |  |
| 12 | Kayle | +0.23 | 0.69 | 0.46 |  |
| 13 | Bard | +0.20 | 0.64 | 0.44 |  |
| 14 | Aurora | +0.20 | 0.58 | 0.38 |  |
| 15 | Shaco | +0.19 | 0.64 | 0.45 |  |
| 16 | Evelynn | +0.18 | 0.64 | 0.46 |  |
| 17 | Rek'Sai | +0.18 | 0.64 | 0.46 |  |
| 18 | Malzahar | +0.17 | 0.35 | 0.18 |  |
| 19 | Nocturne | +0.16 | 0.70 | 0.54 |  |
| 20 | Zed | +0.15 | 0.58 | 0.43 |  |
| 21 | Warwick | +0.15 | 0.33 | 0.18 |  |
| 22 | Sivir | +0.13 | 0.67 | 0.54 |  |
| 23 | Yuumi | +0.12 | 0.98 | 0.86 |  |
| 24 | Xayah | +0.08 | 0.58 | 0.50 |  |
| 25 | Lissandra | +0.04 | 0.64 | 0.60 |  |
| 26 | Nilah | +0.03 | 0.25 | 0.22 |  |
| 27 | Shen | +0.02 | 0.27 | 0.25 |  |
| 28 | Jax | +0.01 | 0.28 | 0.27 |  |
| 29 | Rammus | 0.00 | 0.27 | 0.27 |  |
| 30 | Alistar | -0.01 | 0.26 | 0.27 |  |
| 31 | Gwen | -0.02 | 0.80 | 0.82 |  |
| 32 | Braum | -0.13 | 1.07 | 1.20 | projectile block (Unbreakable), projectile block (Unbreakable) |
| 33 | Jarvan IV | -0.13 | 0.00 | 0.13 |  |
| 34 | Morgana | -0.16 | 0.52 | 0.68 |  |
| 35 | Wukong | -0.17 | 0.00 | 0.17 |  |
| 36 | Rell | -0.17 | 0.00 | 0.17 |  |
| 37 | Garen | -0.18 | 0.32 | 0.50 |  |
| 38 | Ambessa | -0.18 | 0.00 | 0.18 |  |
| 39 | Aurelion Sol | -0.18 | 0.00 | 0.18 |  |
| 40 | Bel'Veth | -0.18 | 0.00 | 0.18 |  |
| 41 | Vi | -0.18 | 0.00 | 0.18 |  |
| 42 | Volibear | -0.18 | 0.00 | 0.18 |  |
| 43 | Kalista | -0.21 | 0.25 | 0.46 |  |
| 44 | Tryndamere | -0.25 | 0.00 | 0.25 |  |
| 45 | Milio | -0.26 | 0.35 | 0.61 |  |
| 46 | Nasus | -0.26 | 0.27 | 0.53 |  |
| 47 | Renekton | -0.27 | 0.00 | 0.27 |  |
| 48 | Sett | -0.27 | 0.00 | 0.27 |  |
| 49 | Annie | -0.29 | 0.08 | 0.37 |  |
| 50 | Sion | -0.30 | 0.34 | 0.64 |  |
| 51 | Zeri | -0.30 | 0.00 | 0.30 |  |
| 52 | Nidalee | -0.31 | 0.00 | 0.31 |  |
| 53 | Gangplank | -0.32 | 0.44 | 0.76 |  |
| 54 | Karthus | -0.32 | 0.00 | 0.32 |  |
| 55 | Zaahen | -0.33 | 0.33 | 0.66 |  |
| 56 | K'Sante | -0.33 | 0.00 | 0.33 |  |
| 57 | Olaf | -0.34 | 0.33 | 0.67 |  |
| 58 | Lulu | -0.34 | 0.25 | 0.59 |  |
| 59 | Jayce | -0.34 | 0.00 | 0.34 |  |
| 60 | Malphite | -0.36 | 0.18 | 0.54 |  |
| 61 | Rakan | -0.37 | 0.00 | 0.37 |  |
| 62 | Ryze | -0.37 | 0.00 | 0.37 |  |
| 63 | Yone | -0.38 | 0.00 | 0.38 |  |
| 64 | Naafiri | -0.39 | 0.00 | 0.39 |  |
| 65 | Soraka | -0.39 | 0.00 | 0.39 |  |
| 66 | Maokai | -0.40 | 0.94 | 1.34 |  |
| 67 | Kennen | -0.40 | 0.00 | 0.40 |  |
| 68 | Teemo | -0.41 | 0.35 | 0.76 |  |
| 69 | Orianna | -0.42 | 0.00 | 0.42 |  |
| 70 | Vel'Koz | -0.42 | 0.00 | 0.42 |  |
| 71 | Illaoi | -0.43 | 0.00 | 0.43 |  |
| 72 | Lee Sin | -0.43 | 0.00 | 0.43 |  |
| 73 | Viktor | -0.43 | 0.00 | 0.43 |  |
| 74 | Mordekaiser | -0.44 | 0.06 | 0.50 |  |
| 75 | Ekko | -0.44 | 0.00 | 0.44 |  |
| 76 | Galio | -0.44 | 0.00 | 0.44 |  |
| 77 | Rengar | -0.45 | 0.53 | 0.98 |  |
| 78 | Karma | -0.45 | 0.00 | 0.45 |  |
| 79 | Quinn | -0.45 | 0.00 | 0.45 |  |
| 80 | Azir | -0.46 | 0.00 | 0.46 |  |
| 81 | Gnar | -0.47 | 0.00 | 0.47 |  |
| 82 | LeBlanc | -0.47 | 0.00 | 0.47 |  |
| 83 | Twitch | -0.48 | 0.00 | 0.48 |  |
| 84 | Yunara | -0.48 | 0.00 | 0.48 |  |
| 85 | Darius | -0.50 | 0.00 | 0.50 |  |
| 86 | Trundle | -0.50 | 0.00 | 0.50 |  |
| 87 | Kled | -0.51 | 0.31 | 0.82 |  |
| 88 | Kog'Maw | -0.51 | 0.00 | 0.51 |  |
| 89 | Cassiopeia | -0.52 | 0.00 | 0.52 |  |
| 90 | Twisted Fate | -0.52 | 0.00 | 0.52 |  |
| 91 | Kai'Sa | -0.53 | 0.00 | 0.53 |  |
| 92 | Kassadin | -0.53 | 0.00 | 0.53 |  |
| 93 | Miss Fortune | -0.53 | 0.00 | 0.53 |  |
| 94 | Taric | -0.53 | 0.00 | 0.53 |  |
| 95 | Riven | -0.54 | 0.00 | 0.54 |  |
| 96 | Shyvana | -0.54 | 0.00 | 0.54 |  |
| 97 | Zilean | -0.55 | 0.00 | 0.55 |  |
| 98 | Zyra | -0.56 | 0.00 | 0.56 |  |
| 99 | Aatrox | -0.57 | 0.00 | 0.57 |  |
| 100 | Thresh | -0.57 | 0.00 | 0.57 |  |
| 101 | Xerath | -0.57 | 0.00 | 0.57 |  |
| 102 | Anivia | -0.59 | 0.00 | 0.59 |  |
| 103 | Aphelios | -0.60 | 0.07 | 0.67 |  |
| 104 | Diana | -0.61 | 0.00 | 0.61 |  |
| 105 | Elise | -0.61 | 0.00 | 0.61 |  |
| 106 | Tahm Kench | -0.62 | 0.00 | 0.62 |  |
| 107 | Fiddlesticks | -0.63 | 0.00 | 0.63 |  |
| 108 | Neeko | -0.63 | 0.00 | 0.63 |  |
| 109 | Lux | -0.64 | 0.00 | 0.64 |  |
| 110 | Talon | -0.64 | 0.00 | 0.64 |  |
| 111 | Caitlyn | -0.65 | 0.18 | 0.83 |  |
| 112 | Kindred | -0.66 | 0.00 | 0.66 |  |
| 113 | Swain | -0.66 | 0.00 | 0.66 |  |
| 114 | Vayne | -0.66 | 0.00 | 0.66 |  |
| 115 | Zac | -0.67 | 0.00 | 0.67 |  |
| 116 | Locke | -0.68 | 0.00 | 0.68 |  |
| 117 | Ivern | -0.69 | 0.00 | 0.69 |  |
| 118 | Corki | -0.70 | 0.00 | 0.70 |  |
| 119 | Kha'Zix | -0.70 | 0.00 | 0.70 |  |
| 120 | Pyke | -0.70 | 0.00 | 0.70 |  |
| 121 | Viego | -0.72 | 0.00 | 0.72 |  |
| 122 | Skarner | -0.73 | 0.09 | 0.82 |  |
| 123 | Janna | -0.73 | 0.00 | 0.73 |  |
| 124 | Katarina | -0.73 | 0.00 | 0.73 |  |
| 125 | Syndra | -0.73 | 0.00 | 0.73 |  |
| 126 | Veigar | -0.74 | 0.00 | 0.74 |  |
| 127 | Zoe | -0.74 | 0.00 | 0.74 |  |
| 128 | Tristana | -0.77 | 0.27 | 1.04 |  |
| 129 | Akali | -0.77 | 0.00 | 0.77 |  |
| 130 | Jinx | -0.77 | 0.00 | 0.77 |  |
| 131 | Nautilus | -0.77 | 0.00 | 0.77 |  |
| 132 | Yorick | -0.77 | 0.00 | 0.77 |  |
| 133 | Lucian | -0.78 | 0.00 | 0.78 |  |
| 134 | Rumble | -0.78 | 0.00 | 0.78 |  |
| 135 | Sylas | -0.78 | 0.00 | 0.78 |  |
| 136 | Brand | -0.79 | 0.00 | 0.79 |  |
| 137 | Senna | -0.79 | 0.00 | 0.79 |  |
| 138 | Heimerdinger | -0.80 | 0.07 | 0.87 |  |
| 139 | Smolder | -0.80 | 0.00 | 0.80 |  |
| 140 | Cho'Gath | -0.81 | 0.00 | 0.81 |  |
| 141 | Dr. Mundo | -0.81 | 0.00 | 0.81 |  |
| 142 | Leona | -0.82 | 0.00 | 0.82 |  |
| 143 | Qiyana | -0.83 | 0.00 | 0.83 |  |
| 144 | Akshan | -0.86 | 0.00 | 0.86 |  |
| 145 | Singed | -0.86 | 0.00 | 0.86 |  |
| 146 | Draven | -0.88 | 0.00 | 0.88 |  |
| 147 | Ziggs | -0.88 | 0.00 | 0.88 |  |
| 148 | Ezreal | -0.89 | 0.00 | 0.89 |  |
| 149 | Jhin | -0.90 | 0.00 | 0.90 |  |
| 150 | Nunu & Willump | -0.91 | 0.20 | 1.11 |  |
| 151 | Hwei | -0.95 | 0.00 | 0.95 |  |
| 152 | Vex | -0.96 | 0.00 | 0.96 |  |
| 153 | Amumu | -0.97 | 0.00 | 0.97 |  |
| 154 | Irelia | -1.01 | 0.00 | 1.01 |  |
| 155 | Sona | -1.01 | 0.00 | 1.01 |  |
| 156 | Ashe | -1.02 | 0.00 | 1.02 |  |
| 157 | Graves | -1.03 | 0.00 | 1.03 |  |
| 158 | Lillia | -1.03 | 0.00 | 1.03 |  |
| 159 | Ahri | -1.04 | 0.00 | 1.04 |  |
| 160 | Varus | -1.04 | 0.00 | 1.04 |  |
| 161 | Poppy | -1.07 | 0.00 | 1.07 |  |
| 162 | Blitzcrank | -1.09 | 0.00 | 1.09 |  |
| 163 | Nami | -1.11 | 0.00 | 1.11 |  |
| 164 | Seraphine | -1.13 | 0.00 | 1.13 |  |
| 165 | Taliyah | -1.13 | 0.00 | 1.13 |  |
| 166 | Urgot | -1.13 | 0.00 | 1.13 |  |
| 167 | Hecarim | -1.17 | 0.00 | 1.17 |  |
| 168 | Renata Glasc | -1.19 | 0.00 | 1.19 |  |
| 169 | Gragas | -1.20 | 0.00 | 1.20 |  |
| 170 | Briar | -1.24 | 0.00 | 1.24 |  |
| 171 | Sejuani | -1.25 | 0.00 | 1.25 |  |
| 172 | Ornn | -1.37 | 0.00 | 1.37 |  |

# Counters to Mel (patch 26.23)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Mel: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Mel wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Mel --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Rengar | +0.87 | +1.00 | +1.00 | +1.00 | +0.34 | +1.00 | +0.38 |
| 2 | Poppy | +0.84 | +1.00 | +1.00 | +1.00 | +0.17 | +1.00 | +0.38 |
| 3 | K'Sante | +0.84 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | +0.92 |
| 4 | Master Yi | +0.83 | +1.00 | +1.00 | +1.00 | −0.08 | +1.00 | +0.80 |
| 5 | Camille | +0.83 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | +0.76 |
| 6 | Gangplank | +0.83 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | +0.45 |
| 7 | Shyvana | +0.82 | +1.00 | +1.00 | +1.00 | −0.12 | +1.00 | +0.79 |
| 8 | Sylas | +0.82 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | +0.46 |
| 9 | Jax | +0.82 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | +0.31 |
| 10 | Wukong | +0.82 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.41 |
| 11 | Malphite | +0.81 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | +0.48 |
| 12 | Galio | +0.81 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | +0.27 |
| 13 | Trundle | +0.81 | +1.00 | +1.00 | +1.00 | −0.20 | +1.00 | +0.87 |
| 14 | Fiora | +0.81 | +1.00 | +1.00 | +1.00 | −0.16 | +1.00 | +0.72 |
| 15 | Yorick | +0.81 | +1.00 | +1.00 | +1.00 | −0.10 | +1.00 | +0.55 |
| 16 | Udyr | +0.81 | +1.00 | +1.00 | +1.00 | −0.10 | +1.00 | +0.50 |
| 17 | Riven | +0.81 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | +0.42 |
| 18 | Warwick | +0.81 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | +0.20 |
| 19 | Sion | +0.81 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | +0.42 |
| 20 | Volibear | +0.81 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | +0.33 |
| 21 | Renekton | +0.81 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | +0.17 |
| 22 | Kassadin | +0.81 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | +0.33 |
| 23 | Alistar | +0.80 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.20 |
| 24 | Mordekaiser | +0.80 | +1.00 | +1.00 | +1.00 | −0.10 | +1.00 | +0.38 |
| 25 | Nasus | +0.80 | +1.00 | +1.00 | +1.00 | −0.13 | +1.00 | +0.43 |
| 26 | Rammus | +0.80 | +1.00 | +1.00 | +1.00 | −0.12 | +1.00 | +0.41 |
| 27 | Taric | +0.80 | +1.00 | +1.00 | +0.97 | −0.00 | +1.00 | +0.10 |
| 28 | Fizz | +0.80 | +1.00 | +1.00 | +1.00 | −0.10 | +1.00 | +0.30 |
| 29 | Tryndamere | +0.80 | +1.00 | +1.00 | +1.00 | −0.14 | +1.00 | +0.40 |
| 30 | Nocturne | +0.79 | +1.00 | +1.00 | +1.00 | −0.17 | +1.00 | +0.38 |
| 31 | Bel'Veth | +0.79 | +1.00 | +1.00 | +1.00 | +0.00 | +1.00 | −0.16 |
| 32 | Maokai | +0.79 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | +0.09 |
| 33 | Annie | +0.79 | +1.00 | +1.00 | +1.00 | +0.01 | – | +0.17 |
| 34 | Azir | +0.79 | +1.00 | +1.00 | +1.00 | +0.04 | – | +0.06 |
| 35 | Tristana | +0.78 | +1.00 | +1.00 | +1.00 | −0.10 | +1.00 | −0.04 |
| 36 | Orianna | +0.78 | +1.00 | +1.00 | +1.00 | −0.02 | – | +0.15 |
| 37 | Senna | +0.78 | +1.00 | +1.00 | +1.00 | +0.05 | – | −0.14 |
| 38 | Lulu | +0.78 | +1.00 | +1.00 | +1.00 | +0.02 | – | −0.05 |
| 39 | Aphelios | +0.78 | +1.00 | +1.00 | +1.00 | +0.03 | – | −0.12 |
| 40 | Heimerdinger | +0.78 | +1.00 | +1.00 | +1.00 | −0.00 | – | −0.02 |
| 41 | Kindred | +0.77 | +1.00 | +1.00 | +1.00 | +0.01 | – | −0.14 |
| 42 | Olaf | +0.77 | +1.00 | +1.00 | +1.00 | −0.21 | +1.00 | +0.05 |
| 43 | Dr. Mundo | +0.77 | +1.00 | +1.00 | +1.00 | −0.20 | +1.00 | +0.01 |
| 44 | Zac | +0.77 | +1.00 | +1.00 | +1.00 | −0.21 | +1.00 | +0.02 |
| 45 | Kog'Maw | +0.77 | +1.00 | +1.00 | +1.00 | −0.08 | – | +0.08 |
| 46 | Corki | +0.77 | +1.00 | +1.00 | +1.00 | −0.04 | – | −0.06 |
| 47 | Vayne | +0.76 | +1.00 | +1.00 | +1.00 | −0.20 | – | +0.32 |
| 48 | Tahm Kench | +0.76 | +1.00 | +1.00 | +1.00 | −0.13 | +0.90 | −0.20 |
| 49 | Ivern | +0.76 | +1.00 | +1.00 | +1.00 | −0.10 | – | −0.02 |
| 50 | Teemo | +0.76 | +1.00 | +1.00 | +1.00 | −0.11 | – | −0.01 |
| 51 | Kayle | +0.76 | +1.00 | +1.00 | +1.00 | −0.04 | – | −0.20 |
| 52 | Varus | +0.76 | +1.00 | +1.00 | +1.00 | −0.06 | – | −0.16 |
| 53 | Kalista | +0.76 | +1.00 | +1.00 | +1.00 | −0.09 | – | −0.10 |
| 54 | Gwen | +0.76 | +0.93 | +1.00 | +1.00 | −0.25 | +1.00 | +0.18 |
| 55 | Malzahar | +0.75 | +1.00 | +1.00 | +1.00 | −0.09 | – | −0.16 |
| 56 | Swain | +0.75 | +1.00 | +1.00 | +1.00 | −0.10 | – | −0.16 |
| 57 | Xayah | +0.75 | +1.00 | +1.00 | +1.00 | −0.14 | – | −0.11 |
| 58 | Ashe | +0.75 | +1.00 | +1.00 | +1.00 | −0.08 | – | −0.31 |
| 59 | Smolder | +0.74 | +1.00 | +1.00 | +1.00 | −0.17 | – | −0.17 |
| 60 | Xin Zhao | +0.71 | +1.00 | +1.00 | +0.58 | +0.02 | +1.00 | −0.09 |
| 61 | Garen | +0.71 | +1.00 | +0.66 | +1.00 | −0.01 | +1.00 | +0.03 |
| 62 | Zeri | +0.71 | +0.68 | +1.00 | +1.00 | −0.07 | – | +0.55 |
| 63 | Ambessa | +0.69 | +1.00 | +1.00 | +1.00 | −0.24 | +0.00 | +0.56 |
| 64 | Cassiopeia | +0.67 | +0.91 | +0.73 | +1.00 | −0.04 | – | −0.08 |
| 65 | Yunara | +0.63 | +0.63 | +0.91 | +1.00 | −0.03 | – | −0.19 |
| 66 | Fiddlesticks | +0.63 | +1.00 | +0.51 | +1.00 | −0.10 | – | +0.05 |
| 67 | Leona | +0.59 | +0.72 | +1.00 | +0.81 | −0.12 | +0.26 | −0.11 |
| 68 | Skarner | +0.58 | +1.00 | +1.00 | +0.00 | −0.11 | +1.00 | −0.03 |
| 69 | Shen | +0.58 | +1.00 | +0.07 | +1.00 | −0.02 | +1.00 | +0.27 |
| 70 | Kled | +0.55 | +0.04 | +1.00 | +1.00 | −0.13 | +1.00 | +0.09 |
| 71 | Jhin | +0.49 | +1.00 | +0.04 | +1.00 | −0.07 | – | −0.10 |
| 72 | Aatrox | +0.48 | +0.06 | +0.87 | +1.00 | −0.24 | +1.00 | −0.27 |
| 73 | Aurelion Sol | +0.46 | +0.10 | +0.73 | +1.00 | +0.04 | – | +0.01 |
| 74 | Nilah | +0.44 | +1.00 | −0.59 | +1.00 | +0.01 | +1.00 | +0.68 |
| 75 | Braum | +0.44 | −0.34 | +1.00 | +0.97 | −0.06 | +0.96 | −0.11 |
| 76 | Jarvan IV | +0.39 | +1.00 | +1.00 | −1.00 | +0.15 | +0.38 | +0.59 |
| 77 | Viego | +0.39 | +1.00 | −0.62 | +1.00 | −0.24 | +1.00 | +0.56 |
| 78 | Darius | +0.35 | +0.94 | +0.02 | +1.00 | −0.12 | −0.95 | +0.47 |
| 79 | Yasuo | +0.34 | +1.00 | −0.86 | +1.00 | −0.01 | +0.96 | +0.16 |
| 80 | Sett | +0.33 | +1.00 | −0.88 | +1.00 | −0.08 | +1.00 | +0.27 |
| 81 | Ziggs | +0.33 | +1.00 | +1.00 | −1.00 | −0.03 | – | −0.03 |
| 82 | Sona | +0.33 | +1.00 | +1.00 | −1.00 | −0.05 | – | +0.01 |
| 83 | Yone | +0.32 | +0.59 | +0.12 | +1.00 | −0.18 | −0.36 | +0.15 |
| 84 | Miss Fortune | +0.32 | +1.00 | +1.00 | −1.00 | −0.09 | – | −0.03 |
| 85 | Draven | +0.31 | +1.00 | +1.00 | −1.00 | −0.05 | – | −0.20 |
| 86 | Irelia | +0.31 | +1.00 | −0.78 | +1.00 | −0.15 | +0.81 | −0.11 |
| 87 | Sejuani | +0.31 | +1.00 | −1.00 | +1.00 | −0.01 | +1.00 | +0.15 |
| 88 | Zed | +0.30 | +1.00 | −0.95 | +1.00 | −0.19 | +1.00 | +0.43 |
| 89 | Twisted Fate | +0.30 | +1.00 | +1.00 | −1.00 | −0.09 | – | −0.36 |
| 90 | Hwei | +0.29 | −0.08 | +0.98 | +0.21 | +0.00 | – | −0.08 |
| 91 | Kai'Sa | +0.28 | +1.00 | +1.00 | −1.00 | −0.27 | – | −0.14 |
| 92 | Cho'Gath | +0.28 | −0.75 | +0.81 | +0.93 | −0.09 | +0.99 | −0.17 |
| 93 | Rek'Sai | +0.26 | +1.00 | −0.72 | +1.00 | −0.10 | +0.05 | +0.01 |
| 94 | Jayce | +0.21 | +1.00 | +1.00 | −0.95 | −0.05 | −1.00 | +0.21 |
| 95 | Vel'Koz | +0.21 | +0.07 | +0.06 | +0.92 | −0.12 | – | −0.18 |
| 96 | Anivia | +0.19 | +0.30 | +0.28 | +0.27 | −0.19 | – | +0.07 |
| 97 | Singed | +0.15 | +1.00 | −0.89 | +1.00 | −0.15 | −0.67 | +0.27 |
| 98 | Graves | +0.14 | +0.81 | +1.00 | −1.00 | −0.03 | −1.00 | −0.11 |
| 99 | Briar | +0.12 | −0.35 | −0.11 | +1.00 | −0.42 | +1.00 | +0.04 |
| 100 | Gnar | +0.04 | +0.79 | +0.60 | −1.00 | −0.13 | −0.88 | −0.08 |
| 101 | Ornn | −0.02 | −0.10 | −0.08 | +0.06 | −0.09 | +0.30 | −0.07 |
| 102 | Aurora | −0.06 | +0.06 | +0.54 | −1.00 | −0.11 | – | +0.20 |
| 103 | Vi | −0.11 | +1.00 | −1.00 | −1.00 | −0.11 | +1.00 | +0.15 |
| 104 | Lillia | −0.12 | −1.00 | −0.08 | +0.92 | −0.15 | −0.19 | +0.15 |
| 105 | Zaahen | −0.14 | −0.90 | −0.82 | +1.00 | −0.04 | +1.00 | −0.01 |
| 106 | Quinn | −0.14 | −0.10 | −0.98 | +0.87 | −0.08 | – | −0.29 |
| 107 | Pantheon | −0.14 | −0.93 | −0.93 | +1.00 | +0.08 | +1.00 | +0.28 |
| 108 | Rell | −0.20 | −0.22 | −0.28 | −0.20 | +0.09 | −0.54 | +0.11 |
| 109 | Lee Sin | −0.20 | −0.60 | −0.60 | +1.00 | −0.08 | −0.96 | +0.21 |
| 110 | Kennen | −0.21 | −0.61 | −0.82 | +1.00 | −0.17 | – | −0.07 |
| 111 | Zilean | −0.24 | −1.00 | +1.00 | −1.00 | −0.13 | – | +0.10 |
| 112 | Brand | −0.26 | −0.75 | −0.91 | +1.00 | −0.09 | – | −0.16 |
| 113 | Illaoi | −0.29 | −0.99 | −0.50 | +1.00 | −0.08 | −1.00 | −0.17 |
| 114 | Nautilus | −0.35 | −1.00 | +0.84 | −1.00 | −0.06 | −1.00 | −0.12 |
| 115 | Elise | −0.36 | −1.00 | −1.00 | +1.00 | −0.12 | – | −0.12 |
| 116 | Samira | −0.36 | −1.00 | −1.00 | +1.00 | −0.15 | – | −0.11 |
| 117 | Caitlyn | −0.39 | −0.12 | −0.12 | −1.00 | −0.13 | −1.00 | −0.13 |
| 118 | Rakan | −0.41 | −1.00 | −0.98 | +1.00 | −0.19 | −1.00 | +0.25 |
| 119 | Rumble | −0.42 | −1.00 | −1.00 | +1.00 | −0.12 | −1.00 | −0.10 |
| 120 | Karma | −0.44 | −1.00 | +0.25 | −1.00 | −0.02 | – | −0.04 |
| 121 | Neeko | −0.45 | −1.00 | +0.27 | −1.00 | −0.07 | – | −0.13 |
| 122 | Diana | −0.45 | −0.78 | −0.79 | −0.80 | −0.00 | +1.00 | +0.07 |
| 123 | Thresh | −0.45 | −1.00 | −0.02 | −0.64 | −0.15 | −0.48 | +0.05 |
| 124 | Kayn | −0.46 | −0.34 | −0.69 | −0.93 | −0.03 | −0.15 | +0.03 |
| 125 | Karthus | −0.50 | −0.82 | −0.18 | −0.81 | −0.01 | −0.86 | −0.03 |
| 126 | Twitch | −0.51 | −1.00 | +0.00 | −1.00 | +0.02 | – | −0.24 |
| 127 | Ekko | −0.52 | −0.97 | −1.00 | +0.39 | −0.22 | −0.65 | −0.24 |
| 128 | Milio | −0.53 | −1.00 | −1.00 | +0.25 | −0.06 | – | −0.32 |
| 129 | Gragas | −0.59 | −1.00 | −1.00 | −0.93 | −0.06 | +1.00 | +0.15 |
| 130 | Hecarim | −0.68 | −0.77 | −0.77 | −1.00 | −0.15 | −0.79 | +0.17 |
| 131 | Zoe | −0.71 | −1.00 | −0.69 | −1.00 | −0.07 | – | −0.07 |
| 132 | Akali | −0.77 | −0.94 | −1.00 | −1.00 | −0.04 | −0.77 | −0.03 |
| 133 | Xerath | −0.77 | −1.00 | −1.00 | −1.00 | −0.02 | – | +0.18 |
| 134 | Veigar | −0.77 | −0.95 | −1.00 | −1.00 | −0.03 | – | −0.08 |
| 135 | Viktor | −0.77 | −1.00 | −1.00 | −1.00 | −0.03 | – | +0.17 |
| 136 | Ahri | −0.78 | −1.00 | −1.00 | −1.00 | −0.01 | – | +0.04 |
| 137 | Jinx | −0.78 | −0.91 | −1.00 | −1.00 | −0.10 | – | −0.20 |
| 138 | Ryze | −0.78 | −0.99 | −0.93 | −1.00 | −0.10 | – | −0.16 |
| 139 | Locke | −0.78 | −0.89 | −1.00 | −0.91 | −0.15 | −1.00 | −0.10 |
| 140 | Lux | −0.78 | −1.00 | −1.00 | −1.00 | +0.02 | – | −0.15 |
| 141 | Taliyah | −0.78 | −1.00 | −1.00 | −1.00 | −0.00 | – | −0.10 |
| 142 | Zyra | −0.79 | −1.00 | −1.00 | −1.00 | −0.05 | – | −0.03 |
| 143 | Amumu | −0.79 | −0.97 | −0.95 | −0.94 | −0.15 | −1.00 | +0.04 |
| 144 | Janna | −0.79 | −1.00 | −1.00 | −1.00 | −0.04 | – | −0.11 |
| 145 | Ezreal | −0.79 | −1.00 | −0.99 | −1.00 | −0.09 | – | +0.00 |
| 146 | Nami | −0.79 | −1.00 | −1.00 | −1.00 | −0.07 | – | −0.09 |
| 147 | Kha'Zix | −0.80 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | +0.19 |
| 148 | Sivir | −0.80 | −1.00 | −1.00 | −1.00 | −0.18 | – | +0.20 |
| 149 | Nidalee | −0.80 | −1.00 | −0.98 | −0.99 | −0.11 | – | −0.12 |
| 150 | Lissandra | −0.80 | −1.00 | −1.00 | −1.00 | −0.09 | – | −0.09 |
| 151 | Syndra | −0.80 | −1.00 | −1.00 | −1.00 | −0.09 | – | −0.12 |
| 152 | Lucian | −0.80 | −1.00 | −1.00 | −1.00 | −0.17 | – | +0.10 |
| 153 | Bard | −0.80 | −1.00 | −1.00 | −1.00 | −0.10 | – | −0.13 |
| 154 | Akshan | −0.80 | −1.00 | −1.00 | −1.00 | −0.17 | – | +0.02 |
| 155 | Vex | −0.80 | −1.00 | −1.00 | −1.00 | −0.10 | – | −0.19 |
| 156 | Urgot | −0.80 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.27 |
| 157 | Soraka | −0.81 | −1.00 | −1.00 | −1.00 | −0.08 | – | −0.32 |
| 158 | Seraphine | −0.81 | −1.00 | −1.00 | −1.00 | −0.10 | – | −0.26 |
| 159 | LeBlanc | −0.81 | −1.00 | −1.00 | −1.00 | −0.18 | – | −0.04 |
| 160 | Morgana | −0.81 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | −0.13 |
| 161 | Yuumi | −0.81 | −1.00 | −1.00 | −1.00 | −0.08 | −1.00 | −0.04 |
| 162 | Blitzcrank | −0.81 | −1.00 | −1.00 | −1.00 | −0.11 | −1.00 | +0.05 |
| 163 | Renata Glasc | −0.82 | −1.00 | −1.00 | −1.00 | −0.12 | – | −0.32 |
| 164 | Nunu & Willump | −0.82 | −1.00 | −1.00 | −1.00 | −0.08 | −1.00 | −0.09 |
| 165 | Shaco | −0.82 | −1.00 | −1.00 | −1.00 | −0.13 | −1.00 | +0.06 |
| 166 | Katarina | −0.82 | −1.00 | −1.00 | −1.00 | −0.09 | −1.00 | −0.09 |
| 167 | Naafiri | −0.82 | −1.00 | −1.00 | −1.00 | −0.13 | −1.00 | −0.06 |
| 168 | Evelynn | −0.82 | −1.00 | −1.00 | −1.00 | −0.14 | −1.00 | −0.07 |
| 169 | Qiyana | −0.83 | −1.00 | −1.00 | −1.00 | −0.21 | −1.00 | −0.02 |
| 170 | Vladimir | −0.83 | −1.00 | −1.00 | −1.00 | −0.22 | −1.00 | −0.01 |
| 171 | Talon | −0.83 | −1.00 | −1.00 | −1.00 | −0.16 | −1.00 | −0.20 |
| 172 | Pyke | −0.86 | −1.00 | −1.00 | −1.00 | −0.39 | −1.00 | −0.09 |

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

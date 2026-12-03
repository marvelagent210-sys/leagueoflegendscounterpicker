# Counters to Yunara (patch 26.23)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Yunara: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Yunara wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Yunara --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Sylas | +0.85 | +1.00 | +1.00 | +1.00 | +0.21 | +1.00 | +0.45 |
| 2 | Tristana | +0.83 | +1.00 | +1.00 | +1.00 | +0.07 | +1.00 | +0.43 |
| 3 | Jax | +0.83 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.77 |
| 4 | K'Sante | +0.83 | +1.00 | +1.00 | +1.00 | −0.10 | +1.00 | +0.84 |
| 5 | Xayah | +0.82 | +1.00 | +1.00 | +1.00 | −0.02 | – | +0.85 |
| 6 | Yorick | +0.82 | +1.00 | +1.00 | +1.00 | −0.14 | +1.00 | +0.87 |
| 7 | Sion | +0.82 | +0.99 | +1.00 | +1.00 | −0.06 | +1.00 | +0.63 |
| 8 | Nasus | +0.82 | +1.00 | +1.00 | +1.00 | −0.16 | +1.00 | +0.87 |
| 9 | Camille | +0.82 | +1.00 | +1.00 | +1.00 | −0.18 | +1.00 | +0.83 |
| 10 | Poppy | +0.81 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | +0.43 |
| 11 | Vayne | +0.81 | +1.00 | +1.00 | +1.00 | −0.04 | – | +0.77 |
| 12 | Nocturne | +0.81 | +1.00 | +1.00 | +1.00 | −0.23 | +1.00 | +0.95 |
| 13 | Hecarim | +0.81 | +1.00 | +1.00 | +1.00 | −0.19 | +1.00 | +0.81 |
| 14 | Graves | +0.81 | +1.00 | +1.00 | +1.00 | +0.12 | +1.00 | −0.16 |
| 15 | Tryndamere | +0.81 | +1.00 | +1.00 | +1.00 | −0.24 | +1.00 | +0.89 |
| 16 | Ambessa | +0.81 | +1.00 | +1.00 | +1.00 | −0.28 | +1.00 | +1.00 |
| 17 | Malphite | +0.81 | +1.00 | +1.00 | +1.00 | −0.17 | +1.00 | +0.66 |
| 18 | Heimerdinger | +0.81 | +1.00 | +1.00 | +1.00 | +0.05 | +1.00 | −0.01 |
| 19 | Trundle | +0.80 | +1.00 | +1.00 | +1.00 | −0.27 | +1.00 | +0.90 |
| 20 | Dr. Mundo | +0.80 | +1.00 | +1.00 | +1.00 | −0.08 | +1.00 | +0.32 |
| 21 | Kayle | +0.80 | +1.00 | +1.00 | +1.00 | +0.01 | – | +0.41 |
| 22 | Leona | +0.80 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.14 |
| 23 | Yasuo | +0.80 | +0.92 | +1.00 | +0.92 | −0.02 | +0.91 | +0.95 |
| 24 | Pantheon | +0.80 | +1.00 | +1.00 | +1.00 | −0.15 | +1.00 | +0.35 |
| 25 | Lee Sin | +0.79 | +1.00 | +1.00 | +1.00 | −0.21 | +1.00 | +0.53 |
| 26 | Kindred | +0.79 | +1.00 | +1.00 | +1.00 | +0.07 | – | +0.05 |
| 27 | Kassadin | +0.79 | +1.00 | +1.00 | +1.00 | −0.27 | +1.00 | +0.62 |
| 28 | Xin Zhao | +0.79 | +0.88 | +1.00 | +1.00 | +0.04 | +1.00 | +0.22 |
| 29 | Azir | +0.78 | +1.00 | +1.00 | +1.00 | −0.02 | – | +0.19 |
| 30 | Kog'Maw | +0.78 | +1.00 | +1.00 | +1.00 | −0.09 | – | +0.30 |
| 31 | Senna | +0.78 | +1.00 | +1.00 | +1.00 | +0.07 | – | −0.19 |
| 32 | Fiora | +0.78 | +1.00 | +1.00 | +1.00 | −0.43 | +1.00 | +0.86 |
| 33 | Cassiopeia | +0.78 | +1.00 | +1.00 | +1.00 | −0.00 | – | +0.00 |
| 34 | Aphelios | +0.78 | +1.00 | +1.00 | +1.00 | −0.08 | – | +0.19 |
| 35 | Miss Fortune | +0.78 | +1.00 | +1.00 | +1.00 | −0.03 | – | +0.04 |
| 36 | Wukong | +0.77 | +1.00 | +1.00 | +1.00 | −0.42 | +0.90 | +0.90 |
| 37 | Lulu | +0.77 | +1.00 | +1.00 | +1.00 | −0.01 | – | −0.09 |
| 38 | Anivia | +0.77 | +1.00 | +1.00 | +1.00 | −0.13 | – | +0.26 |
| 39 | Corki | +0.77 | +0.98 | +0.99 | +1.00 | +0.00 | – | −0.03 |
| 40 | Draven | +0.76 | +1.00 | +1.00 | +1.00 | −0.06 | – | −0.13 |
| 41 | Jhin | +0.76 | +1.00 | +1.00 | +1.00 | −0.02 | – | −0.26 |
| 42 | Orianna | +0.76 | +1.00 | +1.00 | +1.00 | −0.02 | – | −0.30 |
| 43 | Gwen | +0.73 | +1.00 | +1.00 | +1.00 | −0.54 | +0.95 | +0.38 |
| 44 | Braum | +0.71 | +0.94 | +0.71 | +0.99 | −0.05 | +0.90 | +0.28 |
| 45 | Kayn | +0.70 | +1.00 | +0.84 | +0.83 | −0.11 | +0.83 | +0.27 |
| 46 | Zeri | +0.70 | +1.00 | +0.56 | +1.00 | +0.03 | – | +0.64 |
| 47 | Elise | +0.69 | +0.92 | +0.91 | +1.00 | −0.13 | – | −0.24 |
| 48 | Tahm Kench | +0.63 | +1.00 | +1.00 | +0.98 | −0.02 | −0.68 | +0.18 |
| 49 | Viego | +0.63 | +1.00 | +1.00 | +1.00 | −0.24 | −0.69 | +0.70 |
| 50 | Nilah | +0.62 | +1.00 | +1.00 | +1.00 | −0.11 | −1.00 | +0.67 |
| 51 | Ashe | +0.61 | +0.78 | +0.51 | +1.00 | +0.00 | – | +0.45 |
| 52 | Zed | +0.57 | +1.00 | +0.08 | +1.00 | −0.28 | +1.00 | +0.86 |
| 53 | Rengar | +0.57 | +1.00 | +1.00 | −0.30 | +0.35 | +0.46 | +0.54 |
| 54 | Annie | +0.56 | +0.14 | +1.00 | +1.00 | +0.06 | – | +0.24 |
| 55 | Swain | +0.56 | +0.42 | +0.97 | +0.78 | +0.03 | – | −0.13 |
| 56 | Volibear | +0.54 | +1.00 | +0.71 | +1.00 | −0.17 | −1.00 | +0.81 |
| 57 | Master Yi | +0.53 | +1.00 | −0.22 | +1.00 | −0.02 | +1.00 | +0.85 |
| 58 | Sona | +0.46 | −0.13 | +0.96 | +1.00 | +0.00 | – | +0.21 |
| 59 | Mordekaiser | +0.40 | −0.13 | +0.98 | +1.00 | −0.22 | −0.08 | +0.57 |
| 60 | Rammus | +0.38 | +1.00 | +1.00 | −1.00 | −0.30 | +1.00 | +0.57 |
| 61 | Quinn | +0.38 | +0.24 | +0.28 | +1.00 | −0.05 | – | +0.41 |
| 62 | Twisted Fate | +0.36 | +1.00 | +1.00 | −0.73 | −0.06 | – | −0.30 |
| 63 | Zaahen | +0.35 | +0.15 | +0.15 | +1.00 | −0.36 | +1.00 | +0.49 |
| 64 | Udyr | +0.34 | +1.00 | −0.44 | +1.00 | −0.15 | −0.20 | +0.91 |
| 65 | Gangplank | +0.34 | +0.08 | −0.10 | +1.00 | −0.01 | +1.00 | +0.82 |
| 66 | Naafiri | +0.31 | −0.27 | +1.00 | +1.00 | +0.01 | −1.00 | +0.59 |
| 67 | Warwick | +0.30 | +0.05 | +0.05 | +1.00 | −0.42 | +1.00 | +0.67 |
| 68 | Kai'Sa | +0.27 | +0.13 | +0.22 | +1.00 | −0.18 | – | −0.30 |
| 69 | Jarvan IV | +0.24 | −1.00 | +1.00 | +1.00 | +0.06 | +0.00 | +0.72 |
| 70 | Varus | +0.23 | −0.96 | +1.00 | +1.00 | −0.00 | – | −0.10 |
| 71 | Yone | +0.19 | +1.00 | +1.00 | −1.00 | −0.41 | −0.61 | +0.27 |
| 72 | Sett | +0.16 | +1.00 | −0.96 | +1.00 | −0.15 | −0.39 | +0.26 |
| 73 | Jayce | +0.14 | +1.00 | −1.00 | +1.00 | +0.02 | −1.00 | +0.66 |
| 74 | Riven | +0.13 | +1.00 | −1.00 | +1.00 | −0.09 | −0.97 | +0.76 |
| 75 | Ekko | +0.11 | +1.00 | −0.68 | +1.00 | −0.33 | −1.00 | −0.34 |
| 76 | Neeko | +0.09 | +0.11 | −0.03 | +1.00 | −0.14 | −1.00 | −0.17 |
| 77 | Bel'Veth | +0.09 | −1.00 | +1.00 | +1.00 | −0.04 | −1.00 | −0.12 |
| 78 | Brand | +0.08 | +0.74 | +0.72 | −0.85 | −0.07 | −1.00 | −0.16 |
| 79 | Veigar | −0.00 | −0.09 | −0.34 | +1.00 | −0.00 | −0.92 | −0.11 |
| 80 | Kalista | −0.02 | −0.41 | −0.43 | +1.00 | −0.13 | – | +0.25 |
| 81 | Lucian | −0.03 | +0.10 | −1.00 | +1.00 | −0.10 | – | +0.35 |
| 82 | Kled | −0.06 | −0.32 | −0.32 | +1.00 | −0.18 | −1.00 | +0.53 |
| 83 | Shen | −0.07 | −1.00 | +1.00 | +0.09 | −0.01 | −1.00 | +0.33 |
| 84 | Shyvana | −0.10 | −0.83 | −0.81 | +1.00 | −0.21 | +1.00 | +0.80 |
| 85 | Milio | −0.15 | +0.17 | +0.10 | −1.00 | +0.06 | – | −0.23 |
| 86 | Taric | −0.18 | −0.07 | +0.09 | −0.93 | +0.02 | −0.04 | +0.10 |
| 87 | Ziggs | −0.19 | +1.00 | −1.00 | −1.00 | +0.17 | – | +0.00 |
| 88 | Vel'Koz | −0.20 | −0.44 | −0.87 | +1.00 | +0.26 | −1.00 | −0.14 |
| 89 | Illaoi | −0.21 | −1.00 | −1.00 | +1.00 | −0.08 | +1.00 | +0.01 |
| 90 | Rell | −0.22 | −0.34 | −1.00 | +1.00 | +0.01 | −1.00 | +0.30 |
| 91 | Karthus | −0.23 | −0.95 | +0.00 | +0.00 | +0.04 | +0.00 | +0.01 |
| 92 | Zilean | −0.24 | −0.02 | −0.04 | −0.86 | −0.25 | – | +0.21 |
| 93 | Kennen | −0.27 | −0.71 | −0.74 | +0.55 | −0.04 | – | +0.32 |
| 94 | Vi | −0.31 | −1.00 | +1.00 | −1.00 | −0.14 | −0.94 | +0.14 |
| 95 | Irelia | −0.33 | −0.86 | −0.86 | +0.92 | −0.03 | −1.00 | +0.34 |
| 96 | Cho'Gath | −0.36 | −0.87 | −0.87 | +1.00 | −0.14 | −0.92 | −0.22 |
| 97 | Garen | −0.36 | −1.00 | −1.00 | +1.00 | −0.09 | −0.53 | +0.09 |
| 98 | Renekton | −0.39 | −1.00 | −0.92 | +1.00 | −0.24 | −0.92 | +0.34 |
| 99 | Aurelion Sol | −0.40 | −1.00 | −1.00 | +0.64 | +0.51 | −1.00 | +0.01 |
| 100 | Rumble | −0.40 | −1.00 | −0.97 | +0.96 | −0.16 | −0.99 | +0.46 |
| 101 | Gragas | −0.40 | −1.00 | −1.00 | +1.00 | −0.08 | −1.00 | +0.23 |
| 102 | Urgot | −0.44 | −1.00 | −1.00 | +1.00 | −0.16 | −1.00 | −0.29 |
| 103 | Olaf | −0.44 | −0.99 | −0.99 | +1.00 | −0.32 | −1.00 | +0.10 |
| 104 | Alistar | −0.55 | −1.00 | +0.00 | −1.00 | −0.06 | −0.87 | −0.03 |
| 105 | Hwei | −0.57 | −1.00 | −1.00 | +0.00 | −0.04 | – | −0.09 |
| 106 | Akali | −0.57 | −1.00 | −0.31 | −0.80 | −0.06 | −1.00 | +0.46 |
| 107 | Briar | −0.63 | −0.16 | −1.00 | −1.00 | −0.35 | −1.00 | +0.17 |
| 108 | Mel | −0.63 | −0.91 | −0.63 | −1.00 | +0.03 | – | +0.19 |
| 109 | Galio | −0.70 | −0.98 | −0.69 | −1.00 | −0.06 | −0.93 | +0.28 |
| 110 | Zac | −0.71 | −0.89 | −0.88 | −0.92 | −0.03 | −0.85 | +0.17 |
| 111 | Malzahar | −0.75 | −0.87 | −1.00 | −1.00 | −0.11 | – | +0.13 |
| 112 | Viktor | −0.76 | −0.94 | −0.94 | −1.00 | −0.04 | – | −0.09 |
| 113 | Samira | −0.76 | −0.97 | −0.97 | −1.00 | +0.01 | – | −0.01 |
| 114 | Teemo | −0.77 | −1.00 | −1.00 | −0.92 | −0.13 | – | +0.20 |
| 115 | Ahri | −0.77 | −1.00 | −1.00 | −1.00 | −0.05 | – | +0.29 |
| 116 | Diana | −0.77 | −1.00 | −1.00 | −1.00 | +0.14 | −1.00 | +0.14 |
| 117 | Taliyah | −0.77 | −1.00 | −1.00 | −1.00 | +0.02 | – | +0.03 |
| 118 | Aurora | −0.78 | −1.00 | −1.00 | −1.00 | −0.04 | – | +0.15 |
| 119 | Caitlyn | −0.78 | −0.95 | −0.95 | −1.00 | +0.00 | – | −0.50 |
| 120 | Ezreal | −0.78 | −1.00 | −0.99 | −1.00 | −0.02 | – | +0.04 |
| 121 | Syndra | −0.78 | −1.00 | −1.00 | −1.00 | −0.03 | – | +0.07 |
| 122 | Jinx | −0.78 | −0.98 | −0.98 | −1.00 | +0.04 | – | −0.31 |
| 123 | Sivir | −0.78 | −1.00 | −1.00 | −1.00 | −0.22 | – | +0.61 |
| 124 | Twitch | −0.78 | −0.97 | −1.00 | −1.00 | −0.01 | – | −0.17 |
| 125 | Janna | −0.78 | −1.00 | −1.00 | −1.00 | −0.02 | – | +0.01 |
| 126 | Kha'Zix | −0.78 | −1.00 | −1.00 | −1.00 | −0.12 | −1.00 | +0.72 |
| 127 | Nunu & Willump | −0.78 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | +0.25 |
| 128 | Nautilus | −0.78 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | +0.24 |
| 129 | Lissandra | −0.78 | −1.00 | −1.00 | −1.00 | −0.07 | – | +0.13 |
| 130 | Lillia | −0.79 | −1.00 | −1.00 | −1.00 | −0.12 | −1.00 | +0.63 |
| 131 | Vex | −0.79 | −1.00 | −1.00 | −1.00 | −0.06 | – | −0.01 |
| 132 | Karma | −0.79 | −1.00 | −1.00 | −1.00 | −0.04 | – | −0.08 |
| 133 | Xerath | −0.79 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | +0.18 |
| 134 | Skarner | −0.79 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | +0.03 |
| 135 | Sejuani | −0.79 | −1.00 | −1.00 | −1.00 | −0.11 | −1.00 | +0.49 |
| 136 | Fiddlesticks | −0.79 | −1.00 | −1.00 | −1.00 | −0.08 | – | −0.02 |
| 137 | Blitzcrank | −0.79 | −1.00 | −1.00 | −1.00 | −0.02 | −1.00 | +0.20 |
| 138 | Katarina | −0.79 | −1.00 | −1.00 | −1.00 | −0.05 | −1.00 | +0.29 |
| 139 | Rek'Sai | −0.79 | −1.00 | −0.96 | −1.00 | −0.12 | −1.00 | +0.30 |
| 140 | Lux | −0.79 | −1.00 | −1.00 | −1.00 | −0.02 | – | −0.26 |
| 141 | Smolder | −0.80 | −1.00 | −1.00 | −1.00 | −0.09 | – | −0.05 |
| 142 | Evelynn | −0.80 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | +0.22 |
| 143 | Nami | −0.80 | −1.00 | −1.00 | −1.00 | −0.03 | – | −0.24 |
| 144 | Soraka | −0.80 | −1.00 | −1.00 | −1.00 | +0.01 | – | −0.39 |
| 145 | Talon | −0.80 | −0.93 | −1.00 | −1.00 | −0.19 | −1.00 | +0.24 |
| 146 | Amumu | −0.80 | −1.00 | −1.00 | −1.00 | −0.13 | −1.00 | +0.34 |
| 147 | Fizz | −0.80 | −1.00 | −1.00 | −1.00 | −0.16 | −1.00 | +0.43 |
| 148 | Akshan | −0.80 | −1.00 | −1.00 | −1.00 | −0.14 | – | −0.03 |
| 149 | Zoe | −0.80 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | −0.03 |
| 150 | Maokai | −0.81 | −1.00 | −1.00 | −1.00 | −0.08 | −1.00 | +0.13 |
| 151 | Rakan | −0.81 | −1.00 | −0.96 | −1.00 | −0.32 | −1.00 | +0.65 |
| 152 | Nidalee | −0.81 | −1.00 | −1.00 | −1.00 | −0.09 | – | −0.26 |
| 153 | Singed | −0.81 | −1.00 | −0.89 | −1.00 | −0.25 | −1.00 | −0.01 |
| 154 | Ornn | −0.81 | −1.00 | −1.00 | −1.00 | −0.10 | −1.00 | +0.11 |
| 155 | Seraphine | −0.82 | −1.00 | −1.00 | −1.00 | −0.15 | – | −0.26 |
| 156 | LeBlanc | −0.82 | −1.00 | −1.00 | −1.00 | −0.11 | −1.00 | −0.09 |
| 157 | Zyra | −0.82 | −1.00 | −1.00 | −1.00 | −0.10 | −1.00 | −0.14 |
| 158 | Ryze | −0.82 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | −0.23 |
| 159 | Thresh | −0.82 | −1.00 | −1.00 | −1.00 | −0.15 | −1.00 | −0.01 |
| 160 | Gnar | −0.82 | −1.00 | −1.00 | −1.00 | −0.17 | −1.00 | +0.01 |
| 161 | Yuumi | −0.83 | −1.00 | −1.00 | −1.00 | −0.17 | −1.00 | +0.02 |
| 162 | Bard | −0.83 | −1.00 | −1.00 | −1.00 | −0.28 | – | −0.01 |
| 163 | Locke | −0.83 | −1.00 | −1.00 | −1.00 | −0.24 | −1.00 | +0.20 |
| 164 | Ivern | −0.83 | −1.00 | −1.00 | −1.00 | −0.25 | −1.00 | +0.22 |
| 165 | Darius | −0.83 | −1.00 | −1.00 | −1.00 | −0.25 | −1.00 | +0.19 |
| 166 | Renata Glasc | −0.83 | −1.00 | −1.00 | −1.00 | −0.02 | – | −0.85 |
| 167 | Morgana | −0.83 | −1.00 | −1.00 | −1.00 | −0.18 | −1.00 | −0.03 |
| 168 | Vladimir | −0.83 | −1.00 | −1.00 | −1.00 | −0.19 | −1.00 | −0.03 |
| 169 | Qiyana | −0.83 | −1.00 | −1.00 | −1.00 | −0.24 | −1.00 | +0.07 |
| 170 | Shaco | −0.84 | −1.00 | −1.00 | −1.00 | −0.29 | −1.00 | +0.14 |
| 171 | Aatrox | −0.86 | −1.00 | −1.00 | −1.00 | −0.36 | −1.00 | −0.18 |
| 172 | Pyke | −0.88 | −1.00 | −1.00 | −1.00 | −0.48 | −1.00 | −0.15 |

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

- **0.29** projectile block: Rebuttal blocks Yunara's Arc of Judgment, a projectile. Rebuttal for ?; Arc of Judgment takes 0.98 s to land, enough to react. (Mel W Rebuttal → Yunara W Arc of Judgment)
- **0.29** projectile block: Rebuttal blocks Yunara's basic attacks, which are projectiles. Rebuttal lasts ? on a 24 s cooldown. (Mel W Rebuttal → Yunara basic attacks)
- **0.18** projectile block: Rebuttal blocks Yunara's Cultivation of Spirit, a projectile. Rebuttal for ?; Cultivation of Spirit lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. (Mel W Rebuttal → Yunara Q Cultivation of Spirit)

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

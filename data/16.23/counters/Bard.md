# Counters to Bard (patch 26.23)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Bard: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Bard wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Bard --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Rengar | +0.90 | +1.00 | +1.00 | +1.00 | +0.41 | +1.00 | +0.74 |
| 2 | Kayle | +0.88 | +1.00 | +1.00 | +1.00 | +0.51 | +1.00 | +0.13 |
| 3 | Poppy | +0.88 | +1.00 | +1.00 | +1.00 | +0.37 | +1.00 | +0.43 |
| 4 | Xayah | +0.86 | +1.00 | +1.00 | +1.00 | +0.18 | – | +0.88 |
| 5 | Irelia | +0.86 | +1.00 | +1.00 | +1.00 | +0.18 | +1.00 | +0.56 |
| 6 | Teemo | +0.85 | +1.00 | +1.00 | +1.00 | +0.33 | – | +0.28 |
| 7 | Camille | +0.85 | +1.00 | +1.00 | +1.00 | −0.00 | +1.00 | +0.98 |
| 8 | Yunara | +0.84 | +1.00 | +1.00 | +1.00 | +0.38 | – | +0.07 |
| 9 | Ashe | +0.84 | +1.00 | +1.00 | +1.00 | +0.30 | +1.00 | −0.02 |
| 10 | Yorick | +0.84 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | +0.98 |
| 11 | Kog'Maw | +0.84 | +1.00 | +1.00 | +1.00 | +0.28 | – | +0.28 |
| 12 | Annie | +0.84 | +1.00 | +1.00 | +1.00 | +0.18 | +1.00 | +0.22 |
| 13 | Olaf | +0.84 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | +0.99 |
| 14 | Tristana | +0.84 | +1.00 | +1.00 | +1.00 | +0.12 | +1.00 | +0.36 |
| 15 | Aphelios | +0.84 | +1.00 | +1.00 | +1.00 | +0.29 | – | +0.17 |
| 16 | Fiora | +0.83 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | +0.82 |
| 17 | Udyr | +0.83 | +1.00 | +1.00 | +1.00 | −0.08 | +1.00 | +0.86 |
| 18 | Nasus | +0.83 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.68 |
| 19 | Kassadin | +0.83 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | +0.61 |
| 20 | Jayce | +0.83 | +1.00 | +1.00 | +1.00 | +0.14 | +1.00 | +0.13 |
| 21 | Morgana | +0.83 | +1.00 | +1.00 | +1.00 | +0.10 | – | +0.57 |
| 22 | Fizz | +0.83 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.63 |
| 23 | Ziggs | +0.82 | +1.00 | +1.00 | +1.00 | +0.24 | – | +0.10 |
| 24 | K'Sante | +0.82 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | +0.65 |
| 25 | Zeri | +0.82 | +1.00 | +1.00 | +1.00 | +0.14 | – | +0.31 |
| 26 | Nocturne | +0.82 | +1.00 | +1.00 | +1.00 | −0.14 | +1.00 | +0.79 |
| 27 | Heimerdinger | +0.82 | +1.00 | +1.00 | +1.00 | +0.20 | – | +0.12 |
| 28 | Graves | +0.82 | +1.00 | +1.00 | +1.00 | +0.18 | – | +0.17 |
| 29 | Orianna | +0.82 | +1.00 | +1.00 | +1.00 | +0.14 | – | +0.32 |
| 30 | Trundle | +0.81 | +1.00 | +1.00 | +1.00 | −0.24 | +1.00 | +0.99 |
| 31 | Jax | +0.81 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | +0.33 |
| 32 | Aurora | +0.81 | +1.00 | +1.00 | +1.00 | +0.11 | – | +0.31 |
| 33 | Samira | +0.81 | +1.00 | +1.00 | +1.00 | +0.18 | – | +0.08 |
| 34 | Miss Fortune | +0.81 | +1.00 | +1.00 | +1.00 | +0.15 | – | +0.17 |
| 35 | Cassiopeia | +0.81 | +1.00 | +1.00 | +1.00 | +0.14 | – | +0.19 |
| 36 | Shaco | +0.81 | +1.00 | +1.00 | +1.00 | +0.02 | +1.00 | +0.14 |
| 37 | Jhin | +0.81 | +1.00 | +1.00 | +1.00 | +0.20 | – | −0.04 |
| 38 | Pantheon | +0.81 | +1.00 | +1.00 | +1.00 | +0.10 | +1.00 | −0.15 |
| 39 | Twitch | +0.81 | +1.00 | +1.00 | +1.00 | +0.18 | – | −0.02 |
| 40 | Dr. Mundo | +0.81 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.23 |
| 41 | Varus | +0.81 | +1.00 | +1.00 | +1.00 | +0.09 | – | +0.22 |
| 42 | Mel | +0.81 | +1.00 | +1.00 | +1.00 | +0.11 | – | +0.17 |
| 43 | Corki | +0.81 | +1.00 | +1.00 | +1.00 | +0.14 | – | +0.08 |
| 44 | Neeko | +0.80 | +1.00 | +1.00 | +1.00 | +0.12 | – | +0.11 |
| 45 | Vayne | +0.80 | +1.00 | +1.00 | +1.00 | +0.09 | – | +0.18 |
| 46 | Lillia | +0.80 | +0.98 | +1.00 | +1.00 | −0.04 | +1.00 | +0.31 |
| 47 | Zyra | +0.80 | +1.00 | +1.00 | +1.00 | +0.10 | – | +0.15 |
| 48 | Akshan | +0.80 | +1.00 | +1.00 | +1.00 | +0.09 | – | +0.18 |
| 49 | Azir | +0.80 | +1.00 | +1.00 | +1.00 | +0.08 | – | +0.19 |
| 50 | Lulu | +0.80 | +1.00 | +1.00 | +1.00 | +0.08 | – | +0.14 |
| 51 | Jinx | +0.80 | +1.00 | +1.00 | +1.00 | +0.09 | – | +0.11 |
| 52 | Twisted Fate | +0.80 | +1.00 | +1.00 | +1.00 | +0.13 | – | −0.02 |
| 53 | Shyvana | +0.80 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | +0.15 |
| 54 | Karma | +0.79 | +0.99 | +0.99 | +1.00 | +0.08 | – | +0.16 |
| 55 | Swain | +0.79 | +1.00 | +1.00 | +1.00 | +0.09 | – | +0.01 |
| 56 | Gwen | +0.79 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | +0.13 |
| 57 | Smolder | +0.79 | +1.00 | +1.00 | +1.00 | +0.12 | – | −0.08 |
| 58 | Malzahar | +0.79 | +1.00 | +1.00 | +1.00 | +0.02 | – | +0.19 |
| 59 | Rumble | +0.79 | +0.89 | +0.99 | +1.00 | −0.00 | +1.00 | +0.45 |
| 60 | Kalista | +0.79 | +1.00 | +1.00 | +1.00 | +0.04 | – | +0.10 |
| 61 | Maokai | +0.79 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | −0.04 |
| 62 | Draven | +0.79 | +1.00 | +1.00 | +1.00 | +0.05 | – | +0.05 |
| 63 | Brand | +0.79 | +0.98 | +1.00 | +1.00 | +0.09 | – | +0.03 |
| 64 | Kindred | +0.79 | +1.00 | +1.00 | +1.00 | +0.06 | – | −0.03 |
| 65 | Quinn | +0.78 | +1.00 | +1.00 | +1.00 | +0.06 | – | −0.12 |
| 66 | Kai'Sa | +0.78 | +1.00 | +1.00 | +1.00 | −0.05 | – | +0.17 |
| 67 | Ivern | +0.78 | +1.00 | +1.00 | +1.00 | −0.01 | – | +0.00 |
| 68 | Kennen | +0.77 | +1.00 | +1.00 | +1.00 | −0.05 | – | +0.08 |
| 69 | Hwei | +0.77 | +0.98 | +0.98 | +0.95 | +0.02 | – | +0.22 |
| 70 | Vel'Koz | +0.74 | +1.00 | +0.70 | +1.00 | +0.34 | – | −0.15 |
| 71 | Rakan | +0.73 | +1.00 | +1.00 | +0.48 | +0.03 | +1.00 | +0.64 |
| 72 | Ryze | +0.73 | +0.89 | +0.88 | +1.00 | +0.10 | – | −0.12 |
| 73 | Caitlyn | +0.71 | +1.00 | +1.00 | +0.36 | +0.25 | +1.00 | +0.00 |
| 74 | Renekton | +0.71 | +1.00 | +1.00 | +1.00 | +0.02 | +0.03 | +0.10 |
| 75 | Syndra | +0.70 | +1.00 | +1.00 | +0.52 | +0.15 | – | +0.02 |
| 76 | Rell | +0.69 | +0.91 | +0.99 | +0.99 | +0.11 | +0.08 | −0.08 |
| 77 | Milio | +0.69 | +1.00 | +1.00 | +0.33 | +0.35 | – | +0.07 |
| 78 | Sion | +0.69 | +1.00 | +1.00 | +0.96 | −0.01 | +0.00 | +0.00 |
| 79 | Gangplank | +0.68 | +1.00 | +1.00 | +1.00 | +0.17 | −0.66 | +0.33 |
| 80 | Braum | +0.66 | +0.99 | +0.87 | +0.64 | −0.03 | +0.70 | +0.09 |
| 81 | Senna | +0.65 | +0.96 | +0.96 | +0.20 | +0.22 | +0.96 | −0.10 |
| 82 | Volibear | +0.64 | +0.99 | +1.00 | +0.99 | −0.09 | −0.56 | +0.21 |
| 83 | Ezreal | +0.63 | +0.46 | +1.00 | +0.94 | +0.07 | – | +0.10 |
| 84 | Ahri | +0.62 | +0.79 | +0.99 | +0.47 | +0.04 | – | +0.30 |
| 85 | Leona | +0.62 | +0.60 | +0.83 | +0.98 | −0.04 | +0.66 | +0.14 |
| 86 | Anivia | +0.61 | +0.89 | +0.73 | +0.92 | −0.05 | +0.22 | +0.19 |
| 87 | Zaahen | +0.60 | +0.49 | +0.60 | +1.00 | −0.11 | +1.00 | +1.00 |
| 88 | Jarvan IV | +0.60 | +0.00 | +1.00 | +1.00 | +0.14 | +1.00 | +0.50 |
| 89 | Sejuani | +0.59 | +1.00 | +0.09 | +1.00 | −0.02 | +1.00 | +0.30 |
| 90 | Master Yi | +0.58 | +1.00 | +1.00 | +0.00 | −0.20 | +1.00 | +0.22 |
| 91 | Nidalee | +0.57 | +0.50 | +0.77 | +1.00 | +0.00 | – | −0.12 |
| 92 | Lucian | +0.56 | +0.38 | +0.70 | +1.00 | +0.01 | – | +0.61 |
| 93 | Tryndamere | +0.55 | +1.00 | +0.03 | +1.00 | −0.11 | +1.00 | +0.11 |
| 94 | Riven | +0.50 | +1.00 | −0.20 | +1.00 | −0.18 | +1.00 | +0.47 |
| 95 | Tahm Kench | +0.48 | +0.94 | +0.95 | +0.06 | +0.01 | +0.05 | −0.14 |
| 96 | Xin Zhao | +0.47 | +0.44 | +0.82 | +1.00 | −0.15 | −0.04 | −0.31 |
| 97 | Gnar | +0.47 | +1.00 | −0.14 | +1.00 | +0.09 | +0.37 | +0.10 |
| 98 | Yasuo | +0.43 | −0.06 | +0.86 | +0.94 | −0.11 | +0.55 | +0.11 |
| 99 | Gragas | +0.43 | +1.00 | +1.00 | −1.00 | +0.13 | +1.00 | +0.11 |
| 100 | Zed | +0.39 | +1.00 | +0.03 | +0.00 | −0.11 | +1.00 | +1.00 |
| 101 | Zilean | +0.38 | +1.00 | +1.00 | −1.00 | +0.13 | – | +0.43 |
| 102 | Sylas | +0.37 | −0.95 | +1.00 | +1.00 | +0.27 | +1.00 | +0.30 |
| 103 | Yone | +0.36 | +0.45 | +0.45 | +1.00 | −0.14 | −0.50 | +0.15 |
| 104 | Sona | +0.36 | +1.00 | +1.00 | −1.00 | +0.10 | – | +0.14 |
| 105 | Zoe | +0.36 | +1.00 | +1.00 | −1.00 | +0.08 | – | +0.17 |
| 106 | Vi | +0.33 | +1.00 | −0.01 | +1.00 | −0.10 | −1.00 | −0.01 |
| 107 | Wukong | +0.29 | +1.00 | −0.98 | +1.00 | −0.24 | +1.00 | +0.35 |
| 108 | Nilah | +0.23 | +0.65 | +1.00 | −1.00 | +0.02 | +0.11 | +0.01 |
| 109 | Mordekaiser | +0.22 | −0.18 | +0.20 | +0.84 | +0.07 | +0.25 | +0.22 |
| 110 | Bel'Veth | +0.18 | −1.00 | +1.00 | +1.00 | +0.02 | −0.10 | −0.24 |
| 111 | Soraka | +0.12 | +0.00 | −0.37 | +1.00 | +0.03 | – | −0.07 |
| 112 | Nami | +0.11 | +0.63 | +0.42 | −0.87 | +0.02 | – | +0.10 |
| 113 | Lux | +0.09 | +0.31 | +0.69 | −1.00 | +0.17 | – | +0.12 |
| 114 | Kled | +0.07 | +1.00 | −0.31 | −0.47 | +0.07 | −0.34 | +0.28 |
| 115 | Shen | +0.02 | +0.00 | +0.00 | +0.04 | +0.06 | −0.01 | +0.11 |
| 116 | Xerath | +0.02 | −0.14 | +0.89 | −1.00 | +0.04 | – | +0.42 |
| 117 | Galio | −0.01 | −0.28 | −0.20 | +1.00 | +0.06 | −1.00 | +0.00 |
| 118 | Vladimir | −0.01 | −0.26 | +1.00 | −1.00 | −0.01 | – | +0.17 |
| 119 | Diana | −0.06 | −0.93 | +1.00 | −1.00 | +0.15 | +1.00 | −0.07 |
| 120 | Urgot | −0.07 | −0.89 | −0.60 | +1.00 | +0.00 | +0.91 | +0.25 |
| 121 | Ornn | −0.07 | −0.16 | −0.09 | −0.05 | −0.03 | +0.03 | +0.04 |
| 122 | Karthus | −0.07 | −0.13 | −0.15 | −0.06 | +0.10 | – | +0.04 |
| 123 | Taric | −0.08 | −0.13 | −0.14 | +0.01 | +0.01 | −0.20 | +0.09 |
| 124 | Kayn | −0.08 | −0.75 | −0.75 | +0.91 | +0.04 | +0.91 | +0.23 |
| 125 | Briar | −0.12 | −0.79 | −0.79 | +1.00 | −0.32 | +1.00 | +0.53 |
| 126 | Lee Sin | −0.14 | −0.88 | −1.00 | +1.00 | −0.05 | +1.00 | +0.66 |
| 127 | Malphite | −0.17 | −0.24 | −0.24 | −0.21 | −0.01 | −0.10 | +0.15 |
| 128 | Zac | −0.19 | −0.13 | −0.23 | −0.15 | −0.21 | −0.17 | −0.39 |
| 129 | Fiddlesticks | −0.25 | +1.00 | −1.00 | −1.00 | −0.04 | – | −0.37 |
| 130 | Kha'Zix | −0.25 | −0.82 | +0.94 | −1.00 | −0.01 | −0.92 | +0.17 |
| 131 | Viktor | −0.30 | −1.00 | −1.00 | +1.00 | +0.07 | – | +0.40 |
| 132 | Elise | −0.32 | −1.00 | −1.00 | +1.00 | +0.09 | – | +0.04 |
| 133 | Seraphine | −0.33 | −0.54 | +0.03 | −1.00 | +0.17 | – | +0.05 |
| 134 | Darius | −0.36 | −0.21 | −0.85 | −1.00 | −0.08 | +1.00 | +0.46 |
| 135 | Alistar | −0.38 | −0.94 | −0.23 | −1.00 | +0.01 | +1.00 | +0.16 |
| 136 | Garen | −0.39 | −0.76 | −0.35 | −1.00 | −0.09 | +0.91 | +0.31 |
| 137 | Viego | −0.40 | −0.74 | −0.73 | −0.59 | −0.14 | +1.00 | +0.20 |
| 138 | Ambessa | −0.41 | −1.00 | −0.90 | +1.00 | −0.23 | −1.00 | +0.09 |
| 139 | Illaoi | −0.42 | −0.98 | −0.98 | +0.49 | +0.06 | −0.44 | +0.10 |
| 140 | Renata Glasc | −0.45 | −0.43 | −0.47 | −1.00 | +0.14 | – | −0.05 |
| 141 | Naafiri | −0.49 | −0.87 | −0.87 | −0.87 | +0.09 | +1.00 | +0.09 |
| 142 | Akali | −0.49 | −0.01 | −0.88 | −0.86 | −0.12 | −1.00 | +0.38 |
| 143 | Rammus | −0.50 | −0.69 | −0.71 | −0.73 | −0.02 | −0.09 | +0.30 |
| 144 | Locke | −0.58 | −0.99 | −0.73 | −0.63 | −0.01 | −0.20 | −0.01 |
| 145 | Vex | −0.59 | −1.00 | −0.93 | −0.37 | +0.05 | – | +0.29 |
| 146 | Cho'Gath | −0.60 | −0.94 | −0.76 | −0.43 | −0.02 | −0.83 | −0.16 |
| 147 | Aatrox | −0.61 | −0.98 | −0.96 | −0.25 | −0.13 | −0.58 | +0.03 |
| 148 | Veigar | −0.64 | −0.92 | −0.91 | −0.62 | +0.02 | – | +0.05 |
| 149 | Sivir | −0.64 | −1.00 | −0.69 | −1.00 | +0.04 | – | +0.75 |
| 150 | Amumu | −0.64 | −0.72 | −0.90 | −0.81 | −0.04 | −0.83 | +0.29 |
| 151 | Janna | −0.65 | −0.93 | −0.76 | −1.00 | +0.18 | – | +0.14 |
| 152 | Taliyah | −0.68 | −0.94 | −0.94 | −1.00 | +0.29 | – | +0.38 |
| 153 | Sett | −0.68 | −0.84 | −1.00 | −0.63 | −0.03 | −0.94 | +0.12 |
| 154 | Aurelion Sol | −0.70 | −1.00 | −1.00 | −1.00 | +0.44 | – | +0.10 |
| 155 | Ekko | −0.73 | −0.97 | −0.86 | −0.96 | −0.10 | −0.69 | +0.01 |
| 156 | LeBlanc | −0.73 | −0.88 | −1.00 | −1.00 | −0.02 | – | +0.26 |
| 157 | Qiyana | −0.74 | −1.00 | −0.96 | −0.96 | −0.14 | −0.49 | +0.17 |
| 158 | Nunu & Willump | −0.76 | −1.00 | −1.00 | −1.00 | +0.17 | −1.00 | +0.22 |
| 159 | Lissandra | −0.77 | −1.00 | −1.00 | −1.00 | −0.08 | – | +0.38 |
| 160 | Nautilus | −0.77 | −0.96 | −0.92 | −1.00 | +0.03 | −1.00 | −0.14 |
| 161 | Hecarim | −0.78 | −0.95 | −0.95 | −1.00 | −0.10 | −1.00 | +0.29 |
| 162 | Katarina | −0.78 | −0.95 | −1.00 | −1.00 | −0.10 | −1.00 | +0.38 |
| 163 | Yuumi | −0.78 | −1.00 | −1.00 | −1.00 | −0.07 | – | +0.08 |
| 164 | Talon | −0.80 | −1.00 | −0.96 | −1.00 | −0.09 | −1.00 | +0.14 |
| 165 | Evelynn | −0.80 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | +0.04 |
| 166 | Warwick | −0.80 | −1.00 | −1.00 | −1.00 | −0.18 | −1.00 | +0.46 |
| 167 | Blitzcrank | −0.81 | −1.00 | −1.00 | −1.00 | −0.00 | −1.00 | −0.10 |
| 168 | Pyke | −0.81 | −1.00 | −0.98 | −1.00 | −0.12 | −1.00 | +0.10 |
| 169 | Thresh | −0.81 | −1.00 | −1.00 | −1.00 | −0.24 | – | +0.12 |
| 170 | Rek'Sai | −0.82 | −1.00 | −1.00 | −1.00 | −0.21 | −0.86 | +0.04 |
| 171 | Singed | −0.82 | −0.94 | −0.97 | −1.00 | −0.40 | −1.00 | +0.42 |
| 172 | Skarner | −0.83 | −1.00 | −1.00 | −1.00 | −0.09 | −1.00 | −0.22 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Bard's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Bard's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Bard` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Sivir (net +0.87)

- **0.80** spell shield: Spell Shield's spell shield blocks Bard's Tempered Fate. Spell shield for 1.5 s, long enough to use ahead of Tempered Fate. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Bard R Tempered Fate)
- **0.14** spell shield: Spell Shield's spell shield blocks part of Bard's Cosmic Binding. Spell shield for 1.5 s, long enough to use ahead of Cosmic Binding. A spell shield blocks only the first enemy ability that reaches it. Cosmic Binding's interaction with spell shields:
  - If the first target has a spell shield, they will block the damage but the bolt will still pass through them.
    - If the bolt hits a second target, only they will be stunned.
    - If the bolt hits terrain, the first target will be stunned.
  - If the second target has a spell shield, they will block the stun and damage.
    - The first target will still be stunned.
  - If the first target gains a spell shield after being hit, the stun will not be blocked. (Sivir E Spell Shield → Bard Q Cosmic Binding)

#### 2. Fiora (net +0.45)

- **0.90** parry: Riposte parries Bard's Tempered Fate and stuns back. Parry for 0.75 s; Tempered Fate takes 0.5 s to land, enough to react. Negating Tempered Fate's immobilizing effect turns Riposte's slow into a stun (2 s). (Fiora W Riposte → Bard R Tempered Fate)
- **0.40** parry: Riposte parries Bard's Cosmic Binding and stuns back. Parry for 0.75 s; Cosmic Binding takes 0.82 s to land, enough to react. Negating Cosmic Binding's immobilizing effect turns Riposte's slow into a stun (2 s). (Fiora W Riposte → Bard Q Cosmic Binding)
- **0.09** attack speed slow: Riposte cuts Bard's attack speed by 25% for 2 s. 2 s on a 16 s cooldown. (Fiora W Riposte → Bard basic attacks)
- Watch out: Bard's basic attacks reach 350 units farther than Fiora's (500 vs 150 attack range).

#### 3. Milio (net +0.33)

- **0.49** cleanse: Breath of Life cleanses Bard's Tempered Fate (stun) after it lands. 130 s cooldown; usable while crowd controlled. Doesn't remove stasis. (Milio R Breath of Life → Bard R Tempered Fate)
- **0.22** tenacity: Breath of Life's 65% tenacity shortens Bard's Tempered Fate (stun). Breath of Life lasts 3 s on a 130 s cooldown. (Milio R Breath of Life → Bard R Tempered Fate)
- **0.16** cleanse: Breath of Life cleanses Bard's Cosmic Binding (slow, stun) after it lands. 130 s cooldown; usable while crowd controlled. (Milio R Breath of Life → Bard Q Cosmic Binding)
- Watch out: Tempered Fate makes Bard untargetable, dodging Milio's Ultra Mega Fire Kick.

#### 4. Morgana (net +0.25)

- **0.80** cc immunity: Black Shield makes Morgana immune to Bard's Tempered Fate (stasis, stun). Immune for 5 s, long enough to use ahead of Tempered Fate. (Morgana E Black Shield → Bard R Tempered Fate)
- **0.30** cc immunity: Black Shield makes Morgana immune to Bard's Cosmic Binding (slow, stun). Immune for 5 s, long enough to use ahead of Cosmic Binding. (Morgana E Black Shield → Bard Q Cosmic Binding)
- **0.08** cc immunity: Black Shield makes Morgana immune to Bard's Traveler's Call (slow). Immune for 5 s, long enough to use ahead of Traveler's Call. (Morgana E Black Shield → Bard I Traveler's Call)
- Watch out: Tempered Fate makes Bard untargetable, dodging Morgana's Soul Shackles.

#### 5. Vladimir (net +0.22)

- **0.80** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Bard's Tempered Fate. Untargetable for 2 s, long enough to use ahead of Tempered Fate. (Vladimir W Sanguine Pool → Bard R Tempered Fate)
- **0.15** untargetable: Sanguine Pool can deny the initial targeting of Bard's Cosmic Binding, but untargetability does not stop its committed effect. Must be used before the enemy commits the attack, dash or mark. The stun will apply even if the first target becomes untargetable. (Vladimir W Sanguine Pool → Bard Q Cosmic Binding)
- Watch out: Tempered Fate makes Bard untargetable, dodging Vladimir's Hemoplague.

#### 6. Master Yi (net +0.16)

- **0.80** untargetable: Alpha Strike makes Master Yi untargetable, dodging Bard's Tempered Fate. Untargetable for ?; Tempered Fate takes 0.5 s to land, enough to react. (Master Yi Q Alpha Strike → Bard R Tempered Fate)
- **0.14** untargetable: Alpha Strike can deny the initial targeting of Bard's Cosmic Binding, but untargetability does not stop its committed effect. Must be used before the enemy commits the attack, dash or mark. The stun will apply even if the first target becomes untargetable. (Master Yi Q Alpha Strike → Bard Q Cosmic Binding)
- **0.05** cc immunity: Highlander makes Master Yi immune to Bard's Cosmic Binding (slow). Highlander lasts 7 s on a 85 s cooldown. (Master Yi R Highlander → Bard Q Cosmic Binding)
- Watch out: Tempered Fate makes Bard untargetable, dodging Master Yi's Alpha Strike.

#### 7. Udyr (net +0.12)

- **0.80** cc immunity: Blazing Stampede makes Udyr immune to Bard's Tempered Fate (stasis, stun). Immune for 1.5 s, long enough to use ahead of Tempered Fate. (Udyr E Blazing Stampede → Bard R Tempered Fate)
- **0.45** cc immunity: Blazing Stampede makes Udyr immune to Bard's Cosmic Binding (slow, stun). Immune for 1.5 s, long enough to use ahead of Cosmic Binding. (Udyr E Blazing Stampede → Bard Q Cosmic Binding)
- **0.08** cc immunity: Blazing Stampede makes Udyr immune to Bard's Traveler's Call (slow). Immune for 1.5 s, long enough to use ahead of Traveler's Call. (Udyr E Blazing Stampede → Bard I Traveler's Call)
- Watch out: Tempered Fate makes Bard untargetable, dodging Udyr's Blazing Stampede.

#### 8. Yuumi (net +0.11)

- **0.80** untargetable: You and Me! makes Yuumi untargetable, dodging Bard's Tempered Fate. Untargetable for ?; Tempered Fate takes 0.5 s to land, enough to react. Does not destroy inbound projectiles, special cased to be targetable to turrets. (Yuumi W You and Me! → Bard R Tempered Fate)
- **0.23** untargetable: You and Me! can deny the initial targeting of Bard's Cosmic Binding, but untargetability does not stop its committed effect. Must be used before the enemy commits the attack, dash or mark. Does not destroy inbound projectiles, special cased to be targetable to turrets. The stun will apply even if the first target becomes untargetable. (Yuumi W You and Me! → Bard Q Cosmic Binding)
- Watch out: Tempered Fate makes Bard untargetable, dodging Yuumi's Final Chapter.

#### 9. Teemo (net +0.08)

- **0.50** blind: Blinding Dart's blind makes Bard's basic attacks miss for 3 s. Blind for 3 s on a 7 s cooldown. (Teemo Q Blinding Dart → Bard basic attacks)
- Watch out: Tempered Fate makes Bard untargetable, dodging Teemo's Noxious Trap.

#### 10. Aurora (net +0.07)

- **0.70** untargetable: Between Worlds makes Aurora untargetable, dodging Bard's Tempered Fate. Untargetable for 0.4 s; Tempered Fate takes 0.5 s to land, enough to react. Does not destroy inbound projectiles. (Aurora R Between Worlds → Bard R Tempered Fate)
- **0.10** untargetable: Between Worlds can deny the initial targeting of Bard's Cosmic Binding, but untargetability does not stop its committed effect. Must be used before the enemy commits the attack, dash or mark. Does not destroy inbound projectiles. The stun will apply even if the first target becomes untargetable. (Aurora R Between Worlds → Bard Q Cosmic Binding)
- **0.08** cc immunity: Between Worlds is displacement immune, ignoring Bard's Tempered Fate (stasis) during it. Only during Between Worlds (0.4 s). (Aurora R Between Worlds → Bard R Tempered Fate)
- Watch out: Tempered Fate makes Bard untargetable, dodging Aurora's Between Worlds.

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Sivir | +0.87 | 0.87 | 0.00 |  |
| 2 | Fiora | +0.45 | 1.12 | 0.67 |  |
| 3 | Milio | +0.33 | 0.66 | 0.33 |  |
| 4 | Morgana | +0.25 | 0.97 | 0.72 |  |
| 5 | Vladimir | +0.22 | 0.88 | 0.66 |  |
| 6 | Master Yi | +0.16 | 0.96 | 0.80 |  |
| 7 | Udyr | +0.12 | 1.05 | 0.93 |  |
| 8 | Yuumi | +0.11 | 0.92 | 0.81 |  |
| 9 | Teemo | +0.08 | 0.50 | 0.42 | blind (Blinding Dart) |
| 10 | Aurora | +0.07 | 0.77 | 0.70 |  |
| 11 | Yunara | +0.07 | 0.07 | 0.00 |  |
| 12 | Samira | +0.05 | 0.46 | 0.41 |  |
| 13 | Xayah | +0.04 | 0.75 | 0.71 |  |
| 14 | Kayle | +0.01 | 0.21 | 0.20 |  |
| 15 | Olaf | 0.00 | 0.92 | 0.92 |  |
| 16 | Kai'Sa | 0.00 | 0.00 | 0.00 |  |
| 17 | Twitch | 0.00 | 0.00 | 0.00 |  |
| 18 | Shaco | -0.01 | 0.85 | 0.86 |  |
| 19 | Gwen | -0.02 | 0.87 | 0.89 |  |
| 20 | Lissandra | -0.05 | 0.91 | 0.96 |  |
| 21 | Kayn | -0.12 | 0.85 | 0.97 |  |
| 22 | Mel | -0.20 | 0.44 | 0.64 |  |
| 23 | Kindred | -0.21 | 0.00 | 0.21 |  |
| 24 | Alistar | -0.26 | 0.73 | 0.99 |  |
| 25 | Kog'Maw | -0.26 | 0.00 | 0.26 |  |
| 26 | Jinx | -0.27 | 0.30 | 0.57 |  |
| 27 | Fizz | -0.29 | 0.91 | 1.20 |  |
| 28 | Corki | -0.30 | 0.00 | 0.30 |  |
| 29 | Tryndamere | -0.31 | 0.00 | 0.31 |  |
| 30 | Zilean | -0.31 | 0.00 | 0.31 |  |
| 31 | Vex | -0.32 | 0.38 | 0.70 |  |
| 32 | LeBlanc | -0.32 | 0.00 | 0.32 |  |
| 33 | Veigar | -0.35 | 0.30 | 0.65 |  |
| 34 | Zoe | -0.35 | 0.00 | 0.35 |  |
| 35 | Soraka | -0.36 | 0.00 | 0.36 |  |
| 36 | Nidalee | -0.37 | 0.00 | 0.37 |  |
| 37 | Zed | -0.39 | 0.75 | 1.14 |  |
| 38 | Malzahar | -0.39 | 0.69 | 1.08 |  |
| 39 | Braum | -0.41 | 0.75 | 1.16 | projectile block (Unbreakable), projectile block (Unbreakable) |
| 40 | Kalista | -0.42 | 0.60 | 1.02 |  |
| 41 | Zaahen | -0.44 | 0.92 | 1.36 |  |
| 42 | Heimerdinger | -0.44 | 0.07 | 0.51 |  |
| 43 | Karma | -0.44 | 0.00 | 0.44 |  |
| 44 | Nocturne | -0.46 | 0.97 | 1.43 |  |
| 45 | Viktor | -0.48 | 0.30 | 0.78 |  |
| 46 | Varus | -0.48 | 0.23 | 0.71 |  |
| 47 | Rek'Sai | -0.49 | 0.87 | 1.36 |  |
| 48 | Vayne | -0.49 | 0.00 | 0.49 |  |
| 49 | Kled | -0.50 | 0.78 | 1.28 |  |
| 50 | Warwick | -0.51 | 1.03 | 1.54 |  |
| 51 | Twisted Fate | -0.51 | 0.00 | 0.51 |  |
| 52 | Zeri | -0.51 | 0.00 | 0.51 |  |
| 53 | Elise | -0.52 | 0.00 | 0.52 |  |
| 54 | Ivern | -0.52 | 0.00 | 0.52 |  |
| 55 | Jayce | -0.52 | 0.00 | 0.52 |  |
| 56 | Hwei | -0.54 | 0.30 | 0.84 |  |
| 57 | Sion | -0.56 | 0.92 | 1.48 |  |
| 58 | Yasuo | -0.56 | 0.55 | 1.11 | projectile block (Wind Wall) |
| 59 | Lux | -0.56 | 0.00 | 0.56 |  |
| 60 | Quinn | -0.56 | 0.00 | 0.56 |  |
| 61 | Ahri | -0.57 | 0.30 | 0.87 |  |
| 62 | Anivia | -0.57 | 0.06 | 0.63 |  |
| 63 | Ryze | -0.57 | 0.00 | 0.57 |  |
| 64 | Maokai | -0.59 | 0.89 | 1.48 |  |
| 65 | Evelynn | -0.59 | 0.85 | 1.44 |  |
| 66 | Gangplank | -0.59 | 0.78 | 1.37 |  |
| 67 | Ashe | -0.59 | 0.09 | 0.68 |  |
| 68 | Shen | -0.61 | 0.39 | 1.00 |  |
| 69 | Lulu | -0.61 | 0.36 | 0.97 |  |
| 70 | Camille | -0.62 | 0.82 | 1.44 |  |
| 71 | Rengar | -0.63 | 0.81 | 1.44 |  |
| 72 | Akshan | -0.64 | 0.00 | 0.64 |  |
| 73 | Sylas | -0.64 | 0.00 | 0.64 |  |
| 74 | Caitlyn | -0.65 | 0.14 | 0.79 |  |
| 75 | Graves | -0.65 | 0.00 | 0.65 |  |
| 76 | Ezreal | -0.66 | 0.00 | 0.66 |  |
| 77 | Gnar | -0.66 | 0.00 | 0.66 |  |
| 78 | Nasus | -0.67 | 0.39 | 1.06 |  |
| 79 | Smolder | -0.67 | 0.00 | 0.67 |  |
| 80 | Tristana | -0.68 | 0.18 | 0.86 |  |
| 81 | Kennen | -0.68 | 0.00 | 0.68 |  |
| 82 | Karthus | -0.69 | 0.00 | 0.69 |  |
| 83 | Annie | -0.70 | 0.07 | 0.77 |  |
| 84 | Kha'Zix | -0.71 | 0.00 | 0.71 |  |
| 85 | Senna | -0.72 | 0.08 | 0.80 |  |
| 86 | Ziggs | -0.72 | 0.00 | 0.72 |  |
| 87 | Singed | -0.73 | 0.42 | 1.15 |  |
| 88 | Aatrox | -0.73 | 0.00 | 0.73 |  |
| 89 | Katarina | -0.74 | 0.18 | 0.92 |  |
| 90 | Lucian | -0.74 | 0.00 | 0.74 |  |
| 91 | Miss Fortune | -0.75 | 0.00 | 0.75 |  |
| 92 | Brand | -0.76 | 0.00 | 0.76 |  |
| 93 | Draven | -0.77 | 0.00 | 0.77 |  |
| 94 | Swain | -0.78 | 0.00 | 0.78 |  |
| 95 | Syndra | -0.78 | 0.00 | 0.78 |  |
| 96 | Jax | -0.79 | 0.41 | 1.20 | attack dodge (Counter Strike) |
| 97 | Bel'Veth | -0.79 | 0.00 | 0.79 |  |
| 98 | Vel'Koz | -0.79 | 0.00 | 0.79 |  |
| 99 | Xerath | -0.80 | 0.00 | 0.80 |  |
| 100 | Jhin | -0.82 | 0.00 | 0.82 |  |
| 101 | Cassiopeia | -0.83 | 0.14 | 0.97 |  |
| 102 | Thresh | -0.83 | 0.00 | 0.83 |  |
| 103 | Shyvana | -0.84 | 0.08 | 0.92 |  |
| 104 | Garen | -0.87 | 0.39 | 1.26 |  |
| 105 | Talon | -0.89 | 0.00 | 0.89 |  |
| 106 | Nilah | -0.91 | 0.35 | 1.26 |  |
| 107 | Kassadin | -0.91 | 0.00 | 0.91 |  |
| 108 | Orianna | -0.91 | 0.00 | 0.91 |  |
| 109 | Sona | -0.91 | 0.00 | 0.91 |  |
| 110 | Dr. Mundo | -0.92 | 0.00 | 0.92 |  |
| 111 | Lee Sin | -0.92 | 0.00 | 0.92 |  |
| 112 | Aphelios | -0.93 | 0.07 | 1.00 |  |
| 113 | Zyra | -0.93 | 0.04 | 0.97 |  |
| 114 | Azir | -0.96 | 0.00 | 0.96 |  |
| 115 | Lillia | -0.97 | 0.00 | 0.97 |  |
| 116 | Neeko | -0.97 | 0.00 | 0.97 |  |
| 117 | Riven | -0.97 | 0.00 | 0.97 |  |
| 118 | Seraphine | -0.97 | 0.00 | 0.97 |  |
| 119 | Renata Glasc | -0.98 | 0.00 | 0.98 |  |
| 120 | Illaoi | -0.99 | 0.08 | 1.07 |  |
| 121 | Fiddlesticks | -1.00 | 0.00 | 1.00 |  |
| 122 | Akali | -1.01 | 0.00 | 1.01 |  |
| 123 | Nami | -1.01 | 0.00 | 1.01 |  |
| 124 | Taric | -1.01 | 0.00 | 1.01 |  |
| 125 | Aurelion Sol | -1.05 | 0.00 | 1.05 |  |
| 126 | Irelia | -1.05 | 0.00 | 1.05 |  |
| 127 | Poppy | -1.06 | 0.34 | 1.40 |  |
| 128 | Renekton | -1.07 | 0.00 | 1.07 |  |
| 129 | Yorick | -1.08 | 0.00 | 1.08 |  |
| 130 | Locke | -1.10 | 0.00 | 1.10 |  |
| 131 | Urgot | -1.10 | 0.00 | 1.10 |  |
| 132 | Janna | -1.11 | 0.00 | 1.11 |  |
| 133 | Yone | -1.14 | 0.24 | 1.38 |  |
| 134 | Rammus | -1.15 | 0.38 | 1.53 |  |
| 135 | Zac | -1.15 | 0.30 | 1.45 |  |
| 136 | Rakan | -1.17 | 0.00 | 1.17 |  |
| 137 | Ekko | -1.18 | 0.00 | 1.18 |  |
| 138 | Malphite | -1.19 | 0.33 | 1.52 |  |
| 139 | Mordekaiser | -1.24 | 0.09 | 1.33 |  |
| 140 | Ambessa | -1.24 | 0.00 | 1.24 |  |
| 141 | Diana | -1.24 | 0.00 | 1.24 |  |
| 142 | Wukong | -1.24 | 0.00 | 1.24 |  |
| 143 | Amumu | -1.25 | 0.15 | 1.40 |  |
| 144 | Jarvan IV | -1.26 | 0.08 | 1.34 |  |
| 145 | Blitzcrank | -1.27 | 0.00 | 1.27 |  |
| 146 | Rumble | -1.27 | 0.00 | 1.27 |  |
| 147 | Xin Zhao | -1.28 | 0.10 | 1.38 |  |
| 148 | Qiyana | -1.28 | 0.00 | 1.28 |  |
| 149 | Pantheon | -1.29 | 0.14 | 1.43 |  |
| 150 | Nautilus | -1.30 | 0.00 | 1.30 |  |
| 151 | Naafiri | -1.31 | 0.00 | 1.31 |  |
| 152 | Viego | -1.32 | 0.08 | 1.40 |  |
| 153 | Taliyah | -1.32 | 0.00 | 1.32 |  |
| 154 | Volibear | -1.33 | 0.08 | 1.41 |  |
| 155 | K'Sante | -1.34 | 0.16 | 1.50 |  |
| 156 | Hecarim | -1.34 | 0.08 | 1.42 |  |
| 157 | Leona | -1.34 | 0.00 | 1.34 |  |
| 158 | Pyke | -1.38 | 0.00 | 1.38 |  |
| 159 | Darius | -1.40 | 0.00 | 1.40 |  |
| 160 | Ornn | -1.41 | 0.08 | 1.49 |  |
| 161 | Gragas | -1.41 | 0.00 | 1.41 |  |
| 162 | Tahm Kench | -1.41 | 0.00 | 1.41 |  |
| 163 | Trundle | -1.41 | 0.00 | 1.41 |  |
| 164 | Cho'Gath | -1.43 | 0.00 | 1.43 |  |
| 165 | Rell | -1.43 | 0.00 | 1.43 |  |
| 166 | Nunu & Willump | -1.44 | 0.14 | 1.58 |  |
| 167 | Briar | -1.45 | 0.00 | 1.45 |  |
| 168 | Vi | -1.47 | 0.08 | 1.55 |  |
| 169 | Sejuani | -1.47 | 0.00 | 1.47 |  |
| 170 | Sett | -1.50 | 0.08 | 1.58 |  |
| 171 | Skarner | -1.51 | 0.08 | 1.59 |  |
| 172 | Galio | -1.63 | 0.00 | 1.63 |  |

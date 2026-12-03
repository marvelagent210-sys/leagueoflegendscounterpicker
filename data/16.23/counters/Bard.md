# Counters to Bard (patch 26.23)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Bard: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Bard wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Bard --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Rengar | +0.88 | +1.00 | +1.00 | +1.00 | +0.35 | +1.00 | +0.62 |
| 2 | Poppy | +0.86 | +1.00 | +1.00 | +1.00 | +0.31 | +1.00 | +0.31 |
| 3 | Kayle | +0.86 | +1.00 | +1.00 | +1.00 | +0.34 | +1.00 | +0.16 |
| 4 | Sylas | +0.86 | +1.00 | +1.00 | +1.00 | +0.32 | +1.00 | +0.20 |
| 5 | Yorick | +0.84 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.98 |
| 6 | Irelia | +0.84 | +1.00 | +1.00 | +1.00 | +0.14 | +1.00 | +0.38 |
| 7 | Xayah | +0.84 | +1.00 | +1.00 | +1.00 | +0.13 | – | +0.73 |
| 8 | Ashe | +0.84 | +1.00 | +1.00 | +1.00 | +0.25 | +1.00 | +0.03 |
| 9 | Camille | +0.84 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | +0.80 |
| 10 | Kog'Maw | +0.84 | +1.00 | +1.00 | +1.00 | +0.26 | – | +0.34 |
| 11 | Senna | +0.83 | +1.00 | +1.00 | +1.00 | +0.21 | +1.00 | +0.05 |
| 12 | Nasus | +0.83 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.74 |
| 13 | Teemo | +0.83 | +1.00 | +1.00 | +1.00 | +0.26 | – | +0.20 |
| 14 | Annie | +0.83 | +1.00 | +1.00 | +1.00 | +0.15 | +1.00 | +0.18 |
| 15 | Udyr | +0.83 | +1.00 | +1.00 | +1.00 | −0.11 | +1.00 | +0.95 |
| 16 | K'Sante | +0.83 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.67 |
| 17 | Kassadin | +0.83 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | +0.59 |
| 18 | Olaf | +0.83 | +1.00 | +1.00 | +1.00 | −0.11 | +1.00 | +0.85 |
| 19 | Yunara | +0.83 | +1.00 | +1.00 | +1.00 | +0.28 | – | +0.01 |
| 20 | Tristana | +0.82 | +1.00 | +1.00 | +1.00 | +0.09 | +1.00 | +0.23 |
| 21 | Fiora | +0.82 | +1.00 | +1.00 | +1.00 | −0.12 | +1.00 | +0.85 |
| 22 | Nocturne | +0.82 | +1.00 | +1.00 | +1.00 | −0.10 | +1.00 | +0.67 |
| 23 | Trundle | +0.82 | +1.00 | +1.00 | +1.00 | −0.21 | +1.00 | +0.99 |
| 24 | Ziggs | +0.81 | +1.00 | +1.00 | +1.00 | +0.19 | – | +0.07 |
| 25 | Jayce | +0.81 | +1.00 | +1.00 | +1.00 | +0.02 | +1.00 | +0.18 |
| 26 | Rumble | +0.81 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.32 |
| 27 | Jhin | +0.81 | +1.00 | +1.00 | +1.00 | +0.21 | – | −0.05 |
| 28 | Graves | +0.81 | +1.00 | +1.00 | +1.00 | +0.14 | – | +0.13 |
| 29 | Jax | +0.81 | +1.00 | +1.00 | +1.00 | −0.00 | +1.00 | +0.18 |
| 30 | Orianna | +0.81 | +1.00 | +1.00 | +1.00 | +0.10 | – | +0.22 |
| 31 | Lillia | +0.81 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | +0.27 |
| 32 | Zeri | +0.81 | +1.00 | +1.00 | +1.00 | +0.09 | – | +0.22 |
| 33 | Heimerdinger | +0.81 | +1.00 | +1.00 | +1.00 | +0.14 | – | +0.09 |
| 34 | Kled | +0.81 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | +0.30 |
| 35 | Shaco | +0.80 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | +0.15 |
| 36 | Dr. Mundo | +0.80 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | +0.18 |
| 37 | Cassiopeia | +0.80 | +1.00 | +1.00 | +1.00 | +0.10 | – | +0.12 |
| 38 | Mel | +0.80 | +1.00 | +1.00 | +1.00 | +0.10 | – | +0.13 |
| 39 | Samira | +0.80 | +1.00 | +1.00 | +1.00 | +0.12 | – | +0.06 |
| 40 | Varus | +0.80 | +1.00 | +1.00 | +1.00 | +0.08 | – | +0.17 |
| 41 | Sett | +0.80 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.11 |
| 42 | Sion | +0.80 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | +0.00 |
| 43 | Caitlyn | +0.80 | +1.00 | +1.00 | +0.86 | +0.20 | +0.97 | +0.00 |
| 44 | Aphelios | +0.80 | +0.94 | +1.00 | +1.00 | +0.17 | – | +0.12 |
| 45 | Kindred | +0.80 | +1.00 | +1.00 | +1.00 | +0.08 | – | +0.09 |
| 46 | Volibear | +0.80 | +1.00 | +1.00 | +1.00 | −0.10 | +1.00 | +0.22 |
| 47 | Corki | +0.80 | +1.00 | +1.00 | +1.00 | +0.09 | – | +0.05 |
| 48 | Malzahar | +0.80 | +1.00 | +1.00 | +1.00 | +0.05 | – | +0.16 |
| 49 | Zoe | +0.80 | +1.00 | +1.00 | +1.00 | +0.06 | – | +0.13 |
| 50 | Twisted Fate | +0.79 | +1.00 | +1.00 | +1.00 | +0.11 | – | −0.02 |
| 51 | Pantheon | +0.79 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | −0.16 |
| 52 | Akshan | +0.79 | +1.00 | +1.00 | +1.00 | +0.05 | – | +0.14 |
| 53 | Shyvana | +0.79 | +1.00 | +1.00 | +1.00 | −0.08 | +1.00 | +0.11 |
| 54 | Vayne | +0.79 | +1.00 | +1.00 | +1.00 | +0.06 | – | +0.10 |
| 55 | Smolder | +0.79 | +1.00 | +1.00 | +1.00 | +0.10 | – | −0.01 |
| 56 | Lulu | +0.79 | +1.00 | +1.00 | +1.00 | +0.05 | – | +0.10 |
| 57 | Neeko | +0.79 | +0.98 | +1.00 | +1.00 | +0.09 | – | +0.08 |
| 58 | Swain | +0.79 | +1.00 | +1.00 | +1.00 | +0.07 | – | −0.01 |
| 59 | Sona | +0.79 | +1.00 | +1.00 | +1.00 | +0.04 | – | +0.09 |
| 60 | Tryndamere | +0.79 | +1.00 | +1.00 | +1.00 | −0.15 | +1.00 | +0.18 |
| 61 | Kalista | +0.78 | +1.00 | +1.00 | +1.00 | +0.02 | – | +0.07 |
| 62 | Viego | +0.78 | +1.00 | +1.00 | +1.00 | −0.17 | +1.00 | +0.15 |
| 63 | Draven | +0.78 | +1.00 | +1.00 | +1.00 | +0.02 | – | +0.01 |
| 64 | Ezreal | +0.78 | +0.98 | +0.99 | +0.97 | +0.05 | – | +0.08 |
| 65 | Quinn | +0.78 | +1.00 | +1.00 | +1.00 | +0.02 | – | −0.07 |
| 66 | Master Yi | +0.78 | +1.00 | +1.00 | +1.00 | −0.23 | +1.00 | +0.20 |
| 67 | Ivern | +0.78 | +1.00 | +1.00 | +1.00 | −0.01 | – | −0.01 |
| 68 | Twitch | +0.77 | +0.99 | +0.98 | +0.94 | +0.11 | – | −0.03 |
| 69 | Kennen | +0.77 | +1.00 | +1.00 | +1.00 | −0.05 | – | +0.05 |
| 70 | Gnar | +0.76 | +1.00 | +1.00 | +1.00 | +0.06 | +0.52 | +0.08 |
| 71 | Thresh | +0.76 | +1.00 | +1.00 | +1.00 | −0.17 | – | +0.12 |
| 72 | Kai'Sa | +0.76 | +0.92 | +1.00 | +1.00 | −0.08 | – | +0.25 |
| 73 | Nidalee | +0.75 | +0.92 | +1.00 | +1.00 | −0.00 | – | −0.10 |
| 74 | Azir | +0.70 | +1.00 | +1.00 | +0.58 | +0.06 | – | +0.16 |
| 75 | Zaahen | +0.70 | +0.47 | +1.00 | +1.00 | −0.12 | +1.00 | +0.98 |
| 76 | Milio | +0.69 | +1.00 | +1.00 | +0.39 | +0.26 | – | +0.04 |
| 77 | Gangplank | +0.64 | +1.00 | +1.00 | +1.00 | +0.10 | −0.83 | +0.21 |
| 78 | Alistar | +0.61 | +1.00 | +0.23 | +1.00 | −0.01 | +1.00 | +0.11 |
| 79 | Mordekaiser | +0.59 | +0.66 | +0.76 | +0.95 | +0.00 | +0.37 | +0.21 |
| 80 | Rammus | +0.58 | +1.00 | +1.00 | −0.10 | −0.11 | +1.00 | +0.29 |
| 81 | Ryze | +0.55 | +0.56 | +0.62 | +1.00 | +0.06 | – | −0.15 |
| 82 | Vel'Koz | +0.54 | +1.00 | −0.01 | +1.00 | +0.28 | – | −0.08 |
| 83 | Gwen | +0.50 | −0.10 | +0.96 | +1.00 | −0.13 | +1.00 | +0.09 |
| 84 | Aurora | +0.50 | +1.00 | +1.00 | −0.39 | +0.09 | – | +0.25 |
| 85 | Yasuo | +0.47 | +0.48 | +0.49 | +0.98 | −0.11 | +0.47 | +0.07 |
| 86 | Vi | +0.47 | +1.00 | −0.28 | +1.00 | −0.12 | +1.00 | +0.15 |
| 87 | Hwei | +0.40 | +0.73 | +0.23 | +0.54 | +0.00 | – | +0.19 |
| 88 | Lee Sin | +0.38 | +1.00 | +0.00 | +1.00 | −0.06 | −0.93 | +0.58 |
| 89 | Zilean | +0.37 | +1.00 | +1.00 | −1.00 | +0.08 | – | +0.36 |
| 90 | Yone | +0.36 | +0.45 | +0.45 | +1.00 | −0.15 | −0.48 | +0.09 |
| 91 | Jarvan IV | +0.35 | +0.04 | +0.79 | +0.04 | +0.08 | +1.00 | +0.41 |
| 92 | Jinx | +0.34 | +0.99 | +0.99 | −1.00 | +0.05 | – | +0.10 |
| 93 | Riven | +0.34 | +1.00 | +0.00 | +0.00 | −0.20 | +1.00 | +0.39 |
| 94 | Morgana | +0.34 | +0.08 | +0.23 | +1.00 | +0.07 | – | +0.34 |
| 95 | Karma | +0.30 | +0.86 | +0.89 | −0.90 | +0.05 | – | +0.12 |
| 96 | Ambessa | +0.29 | −0.94 | +1.00 | +1.00 | −0.19 | +1.00 | +0.08 |
| 97 | Braum | +0.25 | +0.24 | +0.45 | +0.51 | −0.03 | −0.21 | +0.06 |
| 98 | Bel'Veth | +0.21 | −0.82 | +1.00 | +1.00 | −0.01 | −0.16 | −0.29 |
| 99 | Zyra | +0.20 | +0.20 | +0.29 | +0.20 | +0.08 | – | +0.11 |
| 100 | Maokai | +0.19 | +0.09 | +0.27 | +0.09 | −0.08 | +1.00 | −0.06 |
| 101 | Urgot | +0.19 | −0.07 | −0.07 | +1.00 | +0.02 | +0.10 | +0.20 |
| 102 | Wukong | +0.19 | +1.00 | −0.60 | +0.00 | −0.22 | +1.00 | +0.38 |
| 103 | Nilah | +0.15 | +0.00 | +1.00 | +0.00 | −0.02 | −1.00 | +0.00 |
| 104 | Miss Fortune | +0.13 | +1.00 | +0.14 | −0.98 | +0.09 | – | +0.17 |
| 105 | Aatrox | +0.12 | +1.00 | +0.73 | −1.00 | −0.17 | −0.92 | +0.09 |
| 106 | Anivia | +0.10 | +0.16 | +0.14 | +0.07 | −0.05 | +0.16 | +0.14 |
| 107 | Renekton | +0.09 | +0.13 | +0.16 | +0.08 | −0.01 | +0.04 | +0.07 |
| 108 | Xin Zhao | +0.08 | −0.63 | +0.25 | +1.00 | −0.13 | −0.02 | −0.14 |
| 109 | Rell | +0.05 | +0.08 | +0.04 | +0.08 | +0.09 | −0.09 | −0.09 |
| 110 | Taric | +0.04 | +0.02 | +0.06 | +0.04 | +0.03 | +0.02 | +0.06 |
| 111 | Leona | +0.03 | +0.00 | +0.01 | +0.09 | −0.05 | +0.05 | +0.14 |
| 112 | Shen | +0.02 | +0.03 | +0.01 | +0.03 | +0.05 | −0.04 | +0.08 |
| 113 | Sejuani | +0.02 | −0.06 | +0.05 | +0.02 | −0.03 | +0.04 | +0.26 |
| 114 | Fizz | +0.01 | +1.00 | −0.81 | −0.75 | −0.09 | +1.00 | +0.53 |
| 115 | Veigar | +0.01 | −0.02 | −0.05 | +0.12 | −0.00 | – | +0.04 |
| 116 | Tahm Kench | −0.01 | +0.07 | −0.08 | +0.03 | −0.03 | −0.04 | −0.13 |
| 117 | Lucian | −0.01 | +0.33 | +0.37 | −1.00 | −0.05 | – | +0.48 |
| 118 | Zac | −0.02 | −0.12 | +0.04 | +0.23 | −0.19 | −0.04 | −0.26 |
| 119 | Nami | −0.04 | −0.08 | +0.02 | −0.11 | +0.01 | – | +0.06 |
| 120 | Soraka | −0.06 | −0.15 | −0.06 | −0.01 | +0.01 | – | −0.08 |
| 121 | Karthus | −0.07 | −0.09 | −0.13 | −0.09 | +0.06 | – | +0.02 |
| 122 | Amumu | −0.07 | −0.11 | −0.13 | −0.06 | −0.02 | −0.07 | +0.23 |
| 123 | Ornn | −0.09 | −0.12 | −0.11 | −0.11 | −0.04 | −0.06 | +0.04 |
| 124 | Malphite | −0.10 | −0.18 | −0.17 | −0.10 | −0.01 | −0.02 | +0.28 |
| 125 | Kayn | −0.17 | −0.90 | −0.90 | +0.91 | −0.01 | +0.91 | +0.15 |
| 126 | Briar | −0.24 | −1.00 | −1.00 | +1.00 | −0.35 | +1.00 | +0.36 |
| 127 | Fiddlesticks | −0.24 | +1.00 | −1.00 | −1.00 | −0.05 | – | −0.22 |
| 128 | Zed | −0.28 | +1.00 | −1.00 | −1.00 | −0.15 | −1.00 | +0.92 |
| 129 | Galio | −0.30 | −1.00 | −1.00 | +1.00 | +0.01 | +0.00 | +0.00 |
| 130 | Elise | −0.32 | −1.00 | −1.00 | +1.00 | +0.05 | – | +0.02 |
| 131 | Vladimir | −0.34 | −1.00 | −1.00 | +1.00 | −0.06 | – | +0.12 |
| 132 | Syndra | −0.36 | −0.33 | −0.21 | −1.00 | +0.10 | – | +0.00 |
| 133 | Brand | −0.36 | −0.98 | −0.36 | +0.00 | +0.06 | – | +0.01 |
| 134 | Illaoi | −0.39 | −0.65 | −0.59 | +0.01 | +0.02 | −0.89 | +0.01 |
| 135 | Darius | −0.40 | −0.24 | −1.00 | −0.96 | −0.10 | +1.00 | +0.37 |
| 136 | Rakan | −0.42 | −0.94 | −0.81 | +0.02 | −0.02 | +0.00 | +0.35 |
| 137 | Janna | −0.42 | −0.86 | +0.04 | −1.00 | +0.15 | – | +0.09 |
| 138 | Aurelion Sol | −0.42 | +0.00 | −1.00 | −1.00 | +0.44 | – | +0.09 |
| 139 | Cho'Gath | −0.50 | −0.91 | −0.65 | −0.40 | −0.03 | −0.16 | −0.11 |
| 140 | Xerath | −0.51 | −0.69 | −0.42 | −1.00 | +0.01 | – | +0.31 |
| 141 | Ahri | −0.54 | −0.94 | −0.33 | −0.94 | +0.02 | – | +0.30 |
| 142 | Diana | −0.58 | −0.79 | −0.86 | −0.86 | +0.11 | −0.09 | −0.04 |
| 143 | Lux | −0.58 | −0.82 | −0.59 | −0.97 | +0.13 | – | +0.09 |
| 144 | Gragas | −0.59 | −1.00 | −1.00 | −1.00 | +0.03 | +1.00 | +0.10 |
| 145 | Nautilus | −0.60 | −0.98 | −1.00 | −1.00 | +0.01 | +1.00 | −0.12 |
| 146 | Garen | −0.61 | −0.90 | −0.37 | −1.00 | −0.04 | −0.97 | +0.17 |
| 147 | Seraphine | −0.64 | −0.76 | −0.80 | −1.00 | +0.10 | – | +0.06 |
| 148 | Naafiri | −0.72 | −0.87 | −0.87 | −1.00 | +0.06 | −1.00 | +0.07 |
| 149 | Taliyah | −0.73 | −1.00 | −1.00 | −1.00 | +0.19 | – | +0.23 |
| 150 | Skarner | −0.73 | −0.95 | −1.00 | −1.00 | −0.10 | −0.24 | −0.17 |
| 151 | Sivir | −0.74 | −1.00 | −1.00 | −1.00 | −0.01 | – | +0.62 |
| 152 | Locke | −0.76 | −1.00 | −0.91 | −0.87 | −0.04 | −0.95 | −0.05 |
| 153 | Viktor | −0.76 | −1.00 | −1.00 | −1.00 | +0.03 | – | +0.24 |
| 154 | Vex | −0.76 | −1.00 | −1.00 | −1.00 | +0.02 | – | +0.23 |
| 155 | Renata Glasc | −0.77 | −1.00 | −1.00 | −1.00 | +0.10 | – | −0.11 |
| 156 | Nunu & Willump | −0.77 | −1.00 | −1.00 | −1.00 | +0.17 | −1.00 | +0.14 |
| 157 | Lissandra | −0.77 | −1.00 | −1.00 | −1.00 | −0.08 | – | +0.41 |
| 158 | LeBlanc | −0.77 | −1.00 | −1.00 | −1.00 | −0.04 | – | +0.23 |
| 159 | Yuumi | −0.79 | −1.00 | −1.00 | −1.00 | −0.07 | – | +0.05 |
| 160 | Kha'Zix | −0.79 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | +0.18 |
| 161 | Rek'Sai | −0.79 | −0.92 | −0.99 | −1.00 | −0.18 | −0.92 | +0.02 |
| 162 | Akali | −0.80 | −1.00 | −1.00 | −0.96 | −0.11 | −0.99 | +0.27 |
| 163 | Hecarim | −0.80 | −1.00 | −1.00 | −1.00 | −0.09 | −0.95 | +0.20 |
| 164 | Blitzcrank | −0.80 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −0.01 |
| 165 | Katarina | −0.80 | −0.97 | −1.00 | −1.00 | −0.12 | −1.00 | +0.25 |
| 166 | Evelynn | −0.80 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | +0.00 |
| 167 | Ekko | −0.81 | −0.95 | −1.00 | −1.00 | −0.13 | −0.99 | −0.04 |
| 168 | Pyke | −0.81 | −1.00 | −1.00 | −1.00 | −0.10 | −1.00 | +0.11 |
| 169 | Qiyana | −0.81 | −1.00 | −1.00 | −0.98 | −0.14 | −1.00 | +0.13 |
| 170 | Warwick | −0.81 | −1.00 | −1.00 | −1.00 | −0.20 | −1.00 | +0.34 |
| 171 | Talon | −0.82 | −1.00 | −1.00 | −1.00 | −0.15 | −1.00 | +0.02 |
| 172 | Singed | −0.85 | −1.00 | −1.00 | −1.00 | −0.48 | −1.00 | +0.41 |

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

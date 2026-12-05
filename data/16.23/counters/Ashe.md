# Counters to Ashe (patch 26.23)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Ashe: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Ashe wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Ashe --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Sylas | +0.87 | +1.00 | +1.00 | +1.00 | +0.41 | +1.00 | +0.14 |
| 2 | Yorick | +0.83 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | +0.91 |
| 3 | Jax | +0.83 | +1.00 | +1.00 | +1.00 | +0.03 | +1.00 | +0.43 |
| 4 | Trundle | +0.81 | +1.00 | +1.00 | +1.00 | −0.22 | +1.00 | +0.88 |
| 5 | K'Sante | +0.81 | +1.00 | +1.00 | +1.00 | −0.13 | +1.00 | +0.51 |
| 6 | Vayne | +0.80 | +1.00 | +1.00 | +1.00 | −0.02 | – | +0.51 |
| 7 | Kennen | +0.79 | +1.00 | +1.00 | +1.00 | −0.06 | – | +0.47 |
| 8 | Malphite | +0.79 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | +0.09 |
| 9 | Kayle | +0.78 | +1.00 | +1.00 | +1.00 | +0.09 | – | −0.28 |
| 10 | Kog'Maw | +0.78 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | −0.34 |
| 11 | Wukong | +0.76 | +1.00 | +1.00 | +1.00 | −0.40 | +1.00 | +0.36 |
| 12 | Gwen | +0.75 | +1.00 | +1.00 | +1.00 | −0.44 | +1.00 | +0.25 |
| 13 | Heimerdinger | +0.60 | +0.61 | +0.59 | +1.00 | +0.02 | +0.97 | +0.02 |
| 14 | Sion | +0.56 | +0.67 | +0.37 | +1.00 | −0.08 | +1.00 | +0.32 |
| 15 | Tahm Kench | +0.53 | +0.89 | +0.89 | +0.96 | −0.04 | −0.90 | −0.23 |
| 16 | Master Yi | +0.49 | +1.00 | −0.24 | +1.00 | −0.32 | +1.00 | +0.92 |
| 17 | Udyr | +0.42 | +1.00 | −0.50 | +1.00 | −0.12 | +1.00 | +0.30 |
| 18 | Kindred | +0.32 | −1.00 | +1.00 | +1.00 | +0.20 | +1.00 | −0.21 |
| 19 | Azir | +0.31 | +1.00 | +1.00 | −1.00 | −0.01 | – | −0.43 |
| 20 | Poppy | +0.30 | +1.00 | −1.00 | +1.00 | −0.08 | +1.00 | +0.17 |
| 21 | Aurelion Sol | +0.28 | +1.00 | +1.00 | −1.00 | +0.51 | −1.00 | −0.01 |
| 22 | Lulu | +0.26 | −0.20 | +0.42 | +1.00 | +0.01 | – | −0.53 |
| 23 | Senna | +0.19 | +0.70 | +0.70 | −1.00 | +0.17 | – | −0.05 |
| 24 | Dr. Mundo | +0.15 | +0.36 | −0.59 | +1.00 | −0.05 | −0.01 | +0.36 |
| 25 | Olaf | +0.07 | +0.15 | −1.00 | +1.00 | −0.33 | +0.81 | +0.90 |
| 26 | Corki | +0.06 | −0.24 | −0.20 | +1.00 | −0.02 | – | −0.61 |
| 27 | Fizz | +0.03 | +0.51 | +1.00 | −1.00 | −0.28 | −1.00 | −0.07 |
| 28 | Tryndamere | +0.03 | −1.00 | +0.00 | +1.00 | −0.25 | +1.00 | +0.31 |
| 29 | Zaahen | −0.01 | +0.27 | −0.24 | −0.14 | −0.28 | +0.59 | −0.12 |
| 30 | Nasus | −0.09 | −0.60 | −0.15 | +1.00 | −0.13 | −1.00 | +0.28 |
| 31 | Veigar | −0.11 | −0.04 | −0.51 | +0.68 | −0.01 | −0.80 | −0.48 |
| 32 | Nocturne | −0.13 | +0.27 | −0.35 | −1.00 | −0.25 | +0.86 | +0.90 |
| 33 | Cassiopeia | −0.19 | −0.55 | −0.92 | +1.00 | −0.04 | – | −0.01 |
| 34 | Yasuo | −0.19 | −1.00 | −0.25 | +1.00 | −0.12 | −1.00 | +0.72 |
| 35 | Yone | −0.20 | +0.24 | −1.00 | +0.24 | −0.40 | +0.24 | −0.37 |
| 36 | Fiora | −0.25 | −1.00 | −1.00 | +1.00 | −0.45 | +1.00 | +0.30 |
| 37 | Anivia | −0.27 | −0.01 | −0.00 | −1.00 | −0.15 | – | −0.27 |
| 38 | Camille | −0.29 | −1.00 | +1.00 | −1.00 | −0.24 | −1.00 | +0.86 |
| 39 | Elise | −0.37 | −1.00 | −1.00 | +0.96 | −0.00 | – | −0.44 |
| 40 | Aphelios | −0.38 | −1.00 | −1.00 | +1.00 | −0.02 | – | −0.84 |
| 41 | Warwick | −0.40 | +1.00 | −1.00 | −1.00 | −0.56 | −1.00 | −0.28 |
| 42 | Xin Zhao | −0.40 | −1.00 | +0.65 | −0.98 | −0.13 | −0.78 | −0.37 |
| 43 | Gragas | −0.40 | −1.00 | −1.00 | +1.00 | −0.04 | −1.00 | +0.07 |
| 44 | Tristana | −0.42 | −1.00 | −1.00 | +0.00 | +0.05 | +1.00 | −0.54 |
| 45 | Graves | −0.42 | −1.00 | −1.00 | +1.00 | +0.10 | −1.00 | −0.80 |
| 46 | Urgot | −0.43 | −1.00 | −1.00 | +0.96 | −0.12 | −1.00 | +0.02 |
| 47 | Kayn | −0.45 | −1.00 | −1.00 | +0.72 | −0.04 | −1.00 | +0.31 |
| 48 | Karthus | −0.45 | −1.00 | +0.00 | −0.53 | −0.02 | −1.00 | +0.10 |
| 49 | Zilean | −0.48 | −0.95 | +0.05 | −1.00 | −0.06 | – | −0.02 |
| 50 | Bel'Veth | −0.51 | −1.00 | +0.33 | −1.00 | −0.21 | −1.00 | −0.15 |
| 51 | Ziggs | −0.51 | −0.17 | −0.95 | −1.00 | +0.13 | – | +0.04 |
| 52 | Taric | −0.52 | −0.90 | −0.68 | −0.10 | +0.02 | −0.98 | −0.14 |
| 53 | Sejuani | −0.62 | −1.00 | −1.00 | −1.00 | −0.21 | +1.00 | +0.28 |
| 54 | Nilah | −0.62 | −1.00 | −1.00 | +0.00 | −0.15 | −1.00 | +0.12 |
| 55 | Vi | −0.62 | −1.00 | −0.19 | −1.00 | −0.10 | −1.00 | −0.25 |
| 56 | Riven | −0.63 | −1.00 | −1.00 | +0.00 | −0.17 | −1.00 | −0.05 |
| 57 | Renekton | −0.65 | −1.00 | −1.00 | −1.00 | −0.22 | +1.00 | −0.38 |
| 58 | Irelia | −0.67 | −1.00 | −0.46 | −1.00 | +0.01 | −1.00 | −0.15 |
| 59 | Sona | −0.69 | −1.00 | −0.65 | −1.00 | −0.01 | – | −0.20 |
| 60 | Swain | −0.71 | −1.00 | −0.70 | −1.00 | +0.03 | – | −0.30 |
| 61 | Varus | −0.71 | −0.89 | −0.89 | −1.00 | −0.01 | – | +0.09 |
| 62 | Teemo | −0.73 | −0.99 | −0.74 | −1.00 | −0.00 | −1.00 | +0.05 |
| 63 | Hwei | −0.75 | −1.00 | −1.00 | −0.73 | −0.04 | – | −0.37 |
| 64 | Taliyah | −0.75 | −1.00 | −1.00 | −1.00 | +0.15 | – | +0.12 |
| 65 | Rengar | −0.75 | −1.00 | −1.00 | −1.00 | +0.29 | −1.00 | +0.06 |
| 66 | Jinx | −0.76 | −0.99 | −0.99 | −1.00 | +0.03 | – | +0.18 |
| 67 | Jarvan IV | −0.76 | −1.00 | −1.00 | −1.00 | +0.08 | −1.00 | +0.56 |
| 68 | Zeri | −0.76 | −1.00 | −0.97 | −1.00 | +0.03 | – | +0.07 |
| 69 | Annie | −0.76 | −1.00 | −1.00 | −1.00 | +0.04 | – | +0.19 |
| 70 | Milio | −0.76 | −1.00 | −1.00 | −1.00 | +0.11 | – | −0.07 |
| 71 | Jayce | −0.77 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | +0.58 |
| 72 | Mel | −0.77 | −1.00 | −1.00 | −1.00 | −0.01 | – | +0.22 |
| 73 | Xayah | −0.77 | −1.00 | −1.00 | −1.00 | −0.18 | – | +0.74 |
| 74 | Cho'Gath | −0.77 | −1.00 | −1.00 | −0.73 | −0.13 | −1.00 | −0.13 |
| 75 | Vel'Koz | −0.78 | −1.00 | −1.00 | −1.00 | +0.21 | −1.00 | −0.16 |
| 76 | Ahri | −0.78 | −1.00 | −1.00 | −1.00 | −0.07 | – | +0.20 |
| 77 | Vex | −0.78 | −1.00 | −1.00 | −1.00 | −0.06 | – | +0.12 |
| 78 | Nautilus | −0.78 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | +0.25 |
| 79 | Volibear | −0.78 | −1.00 | −1.00 | −0.94 | −0.11 | −0.89 | +0.23 |
| 80 | Aurora | −0.78 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.04 |
| 81 | Twitch | −0.78 | −1.00 | −1.00 | −1.00 | −0.06 | – | +0.05 |
| 82 | Soraka | −0.78 | −1.00 | −1.00 | −1.00 | +0.04 | – | −0.23 |
| 83 | Sivir | −0.79 | −1.00 | −1.00 | −1.00 | −0.13 | −1.00 | +0.67 |
| 84 | Lissandra | −0.79 | −1.00 | −1.00 | −1.00 | −0.15 | – | +0.28 |
| 85 | Orianna | −0.79 | −1.00 | −1.00 | −1.00 | −0.02 | – | −0.10 |
| 86 | Viktor | −0.79 | −1.00 | −1.00 | −1.00 | −0.08 | – | +0.06 |
| 87 | Ezreal | −0.79 | −1.00 | −1.00 | −1.00 | −0.03 | – | −0.14 |
| 88 | Xerath | −0.79 | −1.00 | −1.00 | −1.00 | +0.00 | −1.00 | +0.21 |
| 89 | Syndra | −0.79 | −1.00 | −1.00 | −1.00 | +0.03 | – | −0.30 |
| 90 | Samira | −0.79 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | +0.27 |
| 91 | Evelynn | −0.79 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | +0.07 |
| 92 | Lillia | −0.79 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | +0.34 |
| 93 | Lux | −0.80 | −1.00 | −1.00 | −1.00 | −0.03 | – | −0.22 |
| 94 | Zed | −0.80 | −1.00 | −1.00 | −1.00 | −0.27 | −1.00 | +0.89 |
| 95 | Kha'Zix | −0.80 | −1.00 | −1.00 | −1.00 | −0.08 | −1.00 | +0.32 |
| 96 | Diana | −0.80 | −1.00 | −1.00 | −1.00 | +0.10 | −1.00 | −0.28 |
| 97 | Draven | −0.80 | −1.00 | −1.00 | −1.00 | −0.02 | – | −0.31 |
| 98 | Malzahar | −0.80 | −1.00 | −1.00 | −1.00 | −0.10 | −0.96 | +0.14 |
| 99 | Jhin | −0.80 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.43 |
| 100 | Alistar | −0.81 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | −0.03 |
| 101 | Karma | −0.81 | −1.00 | −1.00 | −1.00 | −0.09 | – | −0.28 |
| 102 | Rumble | −0.81 | −1.00 | −1.00 | −1.00 | −0.13 | −1.00 | +0.20 |
| 103 | Pantheon | −0.81 | −1.00 | −1.00 | −1.00 | +0.08 | −1.00 | −0.42 |
| 104 | Nami | −0.81 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.52 |
| 105 | Caitlyn | −0.81 | −0.99 | −0.99 | −1.00 | +0.04 | – | −0.75 |
| 106 | Shen | −0.81 | −1.00 | −1.00 | −1.00 | +0.00 | −1.00 | −0.22 |
| 107 | Nunu & Willump | −0.81 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | −0.27 |
| 108 | Zyra | −0.81 | −1.00 | −1.00 | −1.00 | −0.09 | −1.00 | +0.04 |
| 109 | Ornn | −0.81 | −1.00 | −1.00 | −1.00 | −0.06 | −1.00 | −0.07 |
| 110 | Smolder | −0.81 | −1.00 | −1.00 | −1.00 | −0.03 | – | −0.56 |
| 111 | Hecarim | −0.81 | −1.00 | −1.00 | −1.00 | −0.11 | −1.00 | +0.03 |
| 112 | Talon | −0.82 | −1.00 | −1.00 | −1.00 | −0.15 | −1.00 | +0.15 |
| 113 | Brand | −0.82 | −1.00 | −0.91 | −1.00 | −0.06 | −1.00 | −0.57 |
| 114 | Zoe | −0.82 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | −0.29 |
| 115 | Janna | −0.82 | −1.00 | −1.00 | −1.00 | −0.02 | – | −0.63 |
| 116 | Amumu | −0.82 | −1.00 | −1.00 | −1.00 | −0.10 | −1.00 | −0.01 |
| 117 | Leona | −0.82 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | −0.10 |
| 118 | Yunara | −0.82 | −1.00 | −1.00 | −1.00 | −0.04 | – | −0.58 |
| 119 | Seraphine | −0.82 | −1.00 | −1.00 | −1.00 | −0.16 | – | −0.23 |
| 120 | Miss Fortune | −0.82 | −1.00 | −1.00 | −1.00 | −0.04 | – | −0.61 |
| 121 | Rell | −0.82 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | −0.55 |
| 122 | Gangplank | −0.82 | −1.00 | −1.00 | −1.00 | −0.36 | −1.00 | +0.69 |
| 123 | Kassadin | −0.82 | −1.00 | −1.00 | −1.00 | −0.28 | −1.00 | +0.43 |
| 124 | Illaoi | −0.82 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | −0.30 |
| 125 | Blitzcrank | −0.82 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −0.43 |
| 126 | Zac | −0.82 | −1.00 | −1.00 | −1.00 | −0.00 | −1.00 | −0.44 |
| 127 | Vladimir | −0.82 | −1.00 | −1.00 | −1.00 | −0.19 | −1.00 | +0.11 |
| 128 | Braum | −0.82 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | −0.26 |
| 129 | Quinn | −0.82 | −1.00 | −1.00 | −1.00 | −0.02 | – | −0.77 |
| 130 | Skarner | −0.82 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | −0.70 |
| 131 | Kled | −0.83 | −1.00 | −1.00 | −1.00 | −0.16 | −1.00 | −0.04 |
| 132 | Gnar | −0.83 | −1.00 | −1.00 | −1.00 | −0.06 | −1.00 | −0.35 |
| 133 | Neeko | −0.83 | −1.00 | −1.00 | −1.00 | −0.10 | −1.00 | −0.25 |
| 134 | Garen | −0.83 | −1.00 | −1.00 | −1.00 | −0.05 | −1.00 | −0.42 |
| 135 | Akali | −0.83 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | −0.34 |
| 136 | Renata Glasc | −0.83 | −1.00 | −1.00 | −1.00 | −0.05 | – | −0.77 |
| 137 | Morgana | −0.83 | −1.00 | −1.00 | −1.00 | −0.27 | −1.00 | +0.23 |
| 138 | Sett | −0.83 | −1.00 | −1.00 | −1.00 | −0.10 | −1.00 | −0.29 |
| 139 | Naafiri | −0.83 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | −0.55 |
| 140 | Maokai | −0.83 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | −0.40 |
| 141 | Kalista | −0.83 | −1.00 | −1.00 | −1.00 | −0.13 | – | −0.57 |
| 142 | Nidalee | −0.83 | −1.00 | −1.00 | −1.00 | −0.08 | – | −0.73 |
| 143 | Akshan | −0.83 | −1.00 | −1.00 | −1.00 | −0.06 | −1.00 | −0.49 |
| 144 | Mordekaiser | −0.83 | −1.00 | −1.00 | −1.00 | −0.18 | −1.00 | −0.14 |
| 145 | LeBlanc | −0.84 | −1.00 | −1.00 | −1.00 | −0.19 | −1.00 | −0.17 |
| 146 | Katarina | −0.84 | −1.00 | −1.00 | −1.00 | −0.10 | −1.00 | −0.47 |
| 147 | Shyvana | −0.84 | −1.00 | −1.00 | −1.00 | −0.17 | −1.00 | −0.27 |
| 148 | Rammus | −0.84 | −1.00 | −1.00 | −1.00 | −0.23 | −1.00 | −0.10 |
| 149 | Locke | −0.84 | −1.00 | −1.00 | −1.00 | −0.28 | −1.00 | +0.04 |
| 150 | Ryze | −0.84 | −1.00 | −1.00 | −1.00 | −0.05 | −1.00 | −0.66 |
| 151 | Rakan | −0.84 | −1.00 | −1.00 | −1.00 | −0.34 | −1.00 | +0.22 |
| 152 | Qiyana | −0.84 | −1.00 | −1.00 | −1.00 | −0.37 | −1.00 | +0.27 |
| 153 | Rek'Sai | −0.84 | −1.00 | −1.00 | −1.00 | −0.29 | −1.00 | +0.02 |
| 154 | Thresh | −0.84 | −1.00 | −1.00 | −1.00 | −0.16 | −1.00 | −0.41 |
| 155 | Twisted Fate | −0.84 | −1.00 | −1.00 | −1.00 | −0.13 | – | −0.82 |
| 156 | Kai'Sa | −0.84 | −1.00 | −1.00 | −1.00 | −0.11 | – | −0.87 |
| 157 | Shaco | −0.85 | −1.00 | −1.00 | −1.00 | −0.30 | −1.00 | −0.02 |
| 158 | Lee Sin | −0.85 | −1.00 | −1.00 | −1.00 | −0.17 | −0.98 | −0.50 |
| 159 | Lucian | −0.85 | −1.00 | −1.00 | −1.00 | −0.26 | −1.00 | −0.22 |
| 160 | Bard | −0.85 | −1.00 | −1.00 | −1.00 | −0.34 | −1.00 | −0.01 |
| 161 | Darius | −0.86 | −1.00 | −1.00 | −1.00 | −0.29 | −1.00 | −0.25 |
| 162 | Galio | −0.86 | −1.00 | −1.00 | −1.00 | −0.21 | −1.00 | −0.50 |
| 163 | Fiddlesticks | −0.86 | −1.00 | −1.00 | −1.00 | −0.20 | −1.00 | −0.60 |
| 164 | Ekko | −0.87 | −1.00 | −1.00 | −1.00 | −0.27 | −1.00 | −0.54 |
| 165 | Viego | −0.87 | −1.00 | −1.00 | −1.00 | −0.38 | −1.00 | −0.20 |
| 166 | Aatrox | −0.87 | −1.00 | −1.00 | −1.00 | −0.36 | −1.00 | −0.29 |
| 167 | Ambessa | −0.87 | −1.00 | −1.00 | −1.00 | −0.57 | −1.00 | +0.24 |
| 168 | Singed | −0.88 | −1.00 | −1.00 | −1.00 | −0.51 | −1.00 | −0.01 |
| 169 | Pyke | −0.88 | −1.00 | −1.00 | −1.00 | −0.39 | −1.00 | −0.42 |
| 170 | Ivern | −0.90 | −1.00 | −1.00 | −1.00 | −0.53 | −1.00 | −0.41 |
| 171 | Briar | −0.90 | −1.00 | −1.00 | −1.00 | −0.52 | −1.00 | −0.49 |
| 172 | Yuumi | −0.90 | −1.00 | −1.00 | −1.00 | −0.43 | −1.00 | −0.77 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Ashe's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Ashe's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Ashe` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Mel (net +1.02)

- **0.80** projectile block: Rebuttal blocks Ashe's Enchanted Crystal Arrow, a projectile. Rebuttal for ?; Enchanted Crystal Arrow takes 0.25 s to land, enough to react. (Mel W Rebuttal → Ashe R Enchanted Crystal Arrow)
- **0.29** projectile block: Rebuttal blocks Ashe's basic attacks, which are projectiles. Rebuttal lasts ? on a 24 s cooldown. (Mel W Rebuttal → Ashe basic attacks)
- **0.28** projectile block: Rebuttal blocks Ashe's Volley, a projectile. Rebuttal for ?; Volley takes 0.25 s to land, enough to react. (Mel W Rebuttal → Ashe W Volley)

#### 2. Samira (net +0.96)

- **0.80** projectile block: Blade Whirl blocks Ashe's Enchanted Crystal Arrow, a projectile. Blade Whirl for 0.75 s; Enchanted Crystal Arrow takes 0.25 s to land, enough to react. (Samira W Blade Whirl → Ashe R Enchanted Crystal Arrow)
- **0.30** projectile block: Blade Whirl blocks Ashe's basic attacks, which are projectiles. Blade Whirl lasts 0.75 s on a 22 s cooldown. (Samira W Blade Whirl → Ashe basic attacks)
- **0.28** projectile block: Blade Whirl blocks Ashe's Volley, a projectile. Blade Whirl for 0.75 s; Volley takes 0.25 s to land, enough to react. (Samira W Blade Whirl → Ashe W Volley)
- Watch out: Ashe's basic attacks reach 100 units farther than Samira's (600 vs 500 attack range).

#### 3. Yasuo (net +0.83)

- **0.80** projectile block: Wind Wall blocks Ashe's Enchanted Crystal Arrow, a projectile. Wind Wall for 4 s, long enough to use ahead of Enchanted Crystal Arrow. (Yasuo W Wind Wall → Ashe R Enchanted Crystal Arrow)
- **0.39** projectile block: Wind Wall blocks Ashe's basic attacks, which are projectiles. Wind Wall lasts 4 s on a 17 s cooldown. (Yasuo W Wind Wall → Ashe basic attacks)
- **0.30** projectile block: Wind Wall blocks Ashe's Volley, a projectile. Wind Wall for 4 s, long enough to use ahead of Volley. (Yasuo W Wind Wall → Ashe W Volley)
- Watch out: Ashe's basic attacks reach 425 units farther than Yasuo's (600 vs 175 attack range).

#### 4. Braum (net +0.79)

- **0.80** projectile block: Unbreakable blocks Ashe's Enchanted Crystal Arrow, a projectile. Unbreakable for 4 s, long enough to use ahead of Enchanted Crystal Arrow. (Braum E Unbreakable → Ashe R Enchanted Crystal Arrow)
- **0.50** projectile block: Unbreakable blocks Ashe's basic attacks, which are projectiles. Unbreakable lasts 4 s on a 8 s cooldown. (Braum E Unbreakable → Ashe basic attacks)
- **0.39** projectile block: Unbreakable blocks Ashe's Volley, a projectile. Unbreakable for 4 s, long enough to use ahead of Volley. (Braum E Unbreakable → Ashe W Volley)
- Watch out: Ashe's basic attacks reach 475 units farther than Braum's (600 vs 125 attack range).

#### 5. Lissandra (net +0.68)

- **0.68** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Ashe's Enchanted Crystal Arrow. Untargetable for 2.5 s, long enough to use ahead of Enchanted Crystal Arrow. (Lissandra R Frozen Tomb → Ashe R Enchanted Crystal Arrow)

#### 6. Fizz (net +0.62)

- **0.80** untargetable: Playful makes Fizz untargetable, dodging Ashe's Enchanted Crystal Arrow. Untargetable for 0.75 s; Enchanted Crystal Arrow takes 0.25 s to land, enough to react. (Fizz E Playful → Ashe R Enchanted Crystal Arrow)
- Watch out: Ashe's basic attacks reach 425 units farther than Fizz's (600 vs 175 attack range).

#### 7. Sivir (net +0.62)

- **0.80** spell shield: Spell Shield's spell shield blocks Ashe's Enchanted Crystal Arrow. Spell shield for 1.5 s, long enough to use ahead of Enchanted Crystal Arrow. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Ashe R Enchanted Crystal Arrow)
- Watch out: Ashe's basic attacks reach 100 units farther than Sivir's (600 vs 500 attack range).

#### 8. Aurora (net +0.61)

- **0.61** untargetable: Between Worlds makes Aurora untargetable, dodging Ashe's Enchanted Crystal Arrow. Untargetable for 0.4 s; Enchanted Crystal Arrow takes 0.25 s to land, enough to react. Does not destroy inbound projectiles. (Aurora R Between Worlds → Ashe R Enchanted Crystal Arrow)

#### 9. Fiora (net +0.59)

- **0.90** parry: Riposte parries Ashe's Enchanted Crystal Arrow and stuns back. Parry for 0.75 s; Enchanted Crystal Arrow takes 0.25 s to land, enough to react. Negating Enchanted Crystal Arrow's immobilizing effect turns Riposte's slow into a stun (2 s). (Fiora W Riposte → Ashe R Enchanted Crystal Arrow)
- **0.09** attack speed slow: Riposte cuts Ashe's attack speed by 25% for 2 s. 2 s on a 16 s cooldown. (Fiora W Riposte → Ashe basic attacks)
- Watch out: Ashe's basic attacks reach 450 units farther than Fiora's (600 vs 150 attack range).

#### 10. Bard (net +0.59)

- **0.68** untargetable: Tempered Fate makes Bard untargetable, dodging Ashe's Enchanted Crystal Arrow. Untargetable for 2.5 s, long enough to use ahead of Enchanted Crystal Arrow. (Bard R Tempered Fate → Ashe R Enchanted Crystal Arrow)
- Watch out: Ashe's basic attacks reach 100 units farther than Bard's (600 vs 500 attack range).

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Mel | +1.02 | 1.02 | 0.00 | projectile block (Rebuttal) |
| 2 | Samira | +0.96 | 1.02 | 0.06 | projectile block (Blade Whirl) |
| 3 | Yasuo | +0.83 | 1.07 | 0.24 | projectile block (Wind Wall) |
| 4 | Braum | +0.79 | 1.15 | 0.36 | projectile block (Unbreakable), projectile block (Unbreakable) |
| 5 | Lissandra | +0.68 | 0.68 | 0.00 |  |
| 6 | Fizz | +0.62 | 0.80 | 0.18 |  |
| 7 | Sivir | +0.62 | 0.80 | 0.18 |  |
| 8 | Aurora | +0.61 | 0.61 | 0.00 |  |
| 9 | Fiora | +0.59 | 0.95 | 0.36 |  |
| 10 | Bard | +0.59 | 0.68 | 0.09 |  |
| 11 | Morgana | +0.56 | 0.83 | 0.27 |  |
| 12 | Udyr | +0.48 | 0.84 | 0.36 |  |
| 13 | Vladimir | +0.48 | 0.80 | 0.32 |  |
| 14 | Xayah | +0.47 | 0.61 | 0.14 |  |
| 15 | Zaahen | +0.46 | 0.70 | 0.24 |  |
| 16 | Camille | +0.46 | 0.64 | 0.18 |  |
| 17 | Gwen | +0.44 | 0.80 | 0.36 |  |
| 18 | Maokai | +0.44 | 0.80 | 0.36 |  |
| 19 | Nocturne | +0.44 | 0.80 | 0.36 |  |
| 20 | Evelynn | +0.44 | 0.68 | 0.24 |  |
| 21 | Rek'Sai | +0.44 | 0.68 | 0.24 |  |
| 22 | Shaco | +0.44 | 0.68 | 0.24 |  |
| 23 | Kled | +0.44 | 0.60 | 0.16 |  |
| 24 | Kalista | +0.42 | 0.47 | 0.05 |  |
| 25 | Milio | +0.41 | 0.55 | 0.14 |  |
| 26 | Master Yi | +0.38 | 0.85 | 0.47 |  |
| 27 | Zed | +0.37 | 0.61 | 0.24 |  |
| 28 | Kayle | +0.34 | 0.34 | 0.00 |  |
| 29 | Lulu | +0.34 | 0.34 | 0.00 |  |
| 30 | Teemo | +0.29 | 0.47 | 0.18 | blind (Blinding Dart) |
| 31 | Yuumi | +0.26 | 0.80 | 0.54 |  |
| 32 | Alistar | +0.20 | 0.56 | 0.36 |  |
| 33 | Tristana | +0.18 | 0.18 | 0.00 |  |
| 34 | Varus | +0.12 | 0.18 | 0.06 |  |
| 35 | Aphelios | +0.03 | 0.03 | 0.00 |  |
| 36 | Heimerdinger | +0.03 | 0.03 | 0.00 |  |
| 37 | Sion | +0.02 | 0.82 | 0.80 |  |
| 38 | Jax | +0.02 | 0.38 | 0.36 |  |
| 39 | Ahri | 0.00 | 0.00 | 0.00 |  |
| 40 | Anivia | 0.00 | 0.00 | 0.00 |  |
| 41 | Annie | 0.00 | 0.00 | 0.00 |  |
| 42 | Azir | 0.00 | 0.00 | 0.00 |  |
| 43 | Brand | 0.00 | 0.00 | 0.00 |  |
| 44 | Cassiopeia | 0.00 | 0.00 | 0.00 |  |
| 45 | Corki | 0.00 | 0.00 | 0.00 |  |
| 46 | Draven | 0.00 | 0.00 | 0.00 |  |
| 47 | Elise | 0.00 | 0.00 | 0.00 |  |
| 48 | Ezreal | 0.00 | 0.00 | 0.00 |  |
| 49 | Hwei | 0.00 | 0.00 | 0.00 |  |
| 50 | Kennen | 0.00 | 0.00 | 0.00 |  |
| 51 | Lux | 0.00 | 0.00 | 0.00 |  |
| 52 | Nami | 0.00 | 0.00 | 0.00 |  |
| 53 | Neeko | 0.00 | 0.00 | 0.00 |  |
| 54 | Renata Glasc | 0.00 | 0.00 | 0.00 |  |
| 55 | Senna | 0.00 | 0.00 | 0.00 |  |
| 56 | Smolder | 0.00 | 0.00 | 0.00 |  |
| 57 | Sona | 0.00 | 0.00 | 0.00 |  |
| 58 | Soraka | 0.00 | 0.00 | 0.00 |  |
| 59 | Syndra | 0.00 | 0.00 | 0.00 |  |
| 60 | Twitch | 0.00 | 0.00 | 0.00 |  |
| 61 | Vayne | 0.00 | 0.00 | 0.00 |  |
| 62 | Veigar | 0.00 | 0.00 | 0.00 |  |
| 63 | Vex | 0.00 | 0.00 | 0.00 |  |
| 64 | Yunara | 0.00 | 0.00 | 0.00 |  |
| 65 | Zeri | 0.00 | 0.00 | 0.00 |  |
| 66 | Ziggs | 0.00 | 0.00 | 0.00 |  |
| 67 | Zilean | 0.00 | 0.00 | 0.00 |  |
| 68 | Zoe | 0.00 | 0.00 | 0.00 |  |
| 69 | Zyra | 0.00 | 0.00 | 0.00 |  |
| 70 | Kayn | -0.01 | 0.68 | 0.69 |  |
| 71 | Nilah | -0.01 | 0.33 | 0.34 |  |
| 72 | Olaf | -0.02 | 0.70 | 0.72 |  |
| 73 | Gangplank | -0.05 | 0.67 | 0.72 |  |
| 74 | Rengar | -0.05 | 0.67 | 0.72 |  |
| 75 | Gnar | -0.05 | 0.00 | 0.05 |  |
| 76 | Xin Zhao | -0.06 | 0.30 | 0.36 |  |
| 77 | Aurelion Sol | -0.06 | 0.00 | 0.06 |  |
| 78 | Kai'Sa | -0.07 | 0.00 | 0.07 |  |
| 79 | LeBlanc | -0.07 | 0.00 | 0.07 |  |
| 80 | Nidalee | -0.07 | 0.00 | 0.07 |  |
| 81 | Warwick | -0.08 | 0.75 | 0.83 |  |
| 82 | Jayce | -0.09 | 0.00 | 0.09 |  |
| 83 | Kindred | -0.09 | 0.00 | 0.09 |  |
| 84 | Thresh | -0.09 | 0.00 | 0.09 |  |
| 85 | Graves | -0.11 | 0.00 | 0.11 |  |
| 86 | Malphite | -0.12 | 0.24 | 0.36 |  |
| 87 | Jinx | -0.14 | 0.00 | 0.14 |  |
| 88 | Karma | -0.14 | 0.00 | 0.14 |  |
| 89 | Orianna | -0.14 | 0.00 | 0.14 |  |
| 90 | Seraphine | -0.14 | 0.00 | 0.14 |  |
| 91 | Swain | -0.14 | 0.00 | 0.14 |  |
| 92 | Viktor | -0.14 | 0.00 | 0.14 |  |
| 93 | Malzahar | -0.16 | 0.42 | 0.58 |  |
| 94 | Rammus | -0.16 | 0.36 | 0.52 |  |
| 95 | Briar | -0.18 | 0.00 | 0.18 |  |
| 96 | Jarvan IV | -0.18 | 0.00 | 0.18 |  |
| 97 | Kog'Maw | -0.18 | 0.00 | 0.18 |  |
| 98 | K'Sante | -0.18 | 0.00 | 0.18 |  |
| 99 | Rakan | -0.18 | 0.00 | 0.18 |  |
| 100 | Sylas | -0.18 | 0.00 | 0.18 |  |
| 101 | Yone | -0.18 | 0.00 | 0.18 |  |
| 102 | Ivern | -0.19 | 0.00 | 0.19 |  |
| 103 | Quinn | -0.21 | 0.00 | 0.21 |  |
| 104 | Urgot | -0.22 | 0.00 | 0.22 |  |
| 105 | Akali | -0.24 | 0.00 | 0.24 |  |
| 106 | Ambessa | -0.24 | 0.00 | 0.24 |  |
| 107 | Bel'Veth | -0.24 | 0.00 | 0.24 |  |
| 108 | Ekko | -0.24 | 0.00 | 0.24 |  |
| 109 | Hecarim | -0.24 | 0.00 | 0.24 |  |
| 110 | Lee Sin | -0.24 | 0.00 | 0.24 |  |
| 111 | Wukong | -0.24 | 0.00 | 0.24 |  |
| 112 | Ornn | -0.24 | 0.00 | 0.24 |  |
| 113 | Qiyana | -0.24 | 0.00 | 0.24 |  |
| 114 | Rell | -0.24 | 0.00 | 0.24 |  |
| 115 | Riven | -0.24 | 0.00 | 0.24 |  |
| 116 | Talon | -0.24 | 0.00 | 0.24 |  |
| 117 | Volibear | -0.24 | 0.00 | 0.24 |  |
| 118 | Lillia | -0.25 | 0.00 | 0.25 |  |
| 119 | Caitlyn | -0.28 | 0.00 | 0.28 |  |
| 120 | Jhin | -0.28 | 0.00 | 0.28 |  |
| 121 | Miss Fortune | -0.28 | 0.00 | 0.28 |  |
| 122 | Viego | -0.30 | 0.00 | 0.30 |  |
| 123 | Pantheon | -0.32 | 0.40 | 0.72 |  |
| 124 | Pyke | -0.32 | 0.00 | 0.32 |  |
| 125 | Shen | -0.33 | 0.36 | 0.69 |  |
| 126 | Ryze | -0.35 | 0.00 | 0.35 |  |
| 127 | Nasus | -0.36 | 0.36 | 0.72 |  |
| 128 | Aatrox | -0.36 | 0.00 | 0.36 |  |
| 129 | Amumu | -0.36 | 0.00 | 0.36 |  |
| 130 | Diana | -0.36 | 0.00 | 0.36 |  |
| 131 | Illaoi | -0.36 | 0.00 | 0.36 |  |
| 132 | Irelia | -0.36 | 0.00 | 0.36 |  |
| 133 | Kassadin | -0.36 | 0.00 | 0.36 |  |
| 134 | Kha'Zix | -0.36 | 0.00 | 0.36 |  |
| 135 | Leona | -0.36 | 0.00 | 0.36 |  |
| 136 | Locke | -0.36 | 0.00 | 0.36 |  |
| 137 | Nautilus | -0.36 | 0.00 | 0.36 |  |
| 138 | Renekton | -0.36 | 0.00 | 0.36 |  |
| 139 | Sejuani | -0.36 | 0.00 | 0.36 |  |
| 140 | Sett | -0.36 | 0.00 | 0.36 |  |
| 141 | Shyvana | -0.36 | 0.00 | 0.36 |  |
| 142 | Tryndamere | -0.36 | 0.00 | 0.36 |  |
| 143 | Akshan | -0.37 | 0.00 | 0.37 |  |
| 144 | Lucian | -0.37 | 0.00 | 0.37 |  |
| 145 | Janna | -0.40 | 0.00 | 0.40 |  |
| 146 | Katarina | -0.41 | 0.18 | 0.59 |  |
| 147 | Twisted Fate | -0.42 | 0.00 | 0.42 |  |
| 148 | Vel'Koz | -0.42 | 0.00 | 0.42 |  |
| 149 | Garen | -0.44 | 0.28 | 0.72 |  |
| 150 | Singed | -0.45 | 0.27 | 0.72 |  |
| 151 | Xerath | -0.45 | 0.00 | 0.45 |  |
| 152 | Gragas | -0.46 | 0.00 | 0.46 |  |
| 153 | Vi | -0.47 | 0.00 | 0.47 |  |
| 154 | Fiddlesticks | -0.48 | 0.00 | 0.48 |  |
| 155 | Karthus | -0.55 | 0.00 | 0.55 |  |
| 156 | Taliyah | -0.55 | 0.00 | 0.55 |  |
| 157 | Poppy | -0.56 | 0.00 | 0.56 |  |
| 158 | Zac | -0.61 | 0.00 | 0.61 |  |
| 159 | Mordekaiser | -0.63 | 0.09 | 0.72 |  |
| 160 | Naafiri | -0.63 | 0.00 | 0.63 |  |
| 161 | Tahm Kench | -0.65 | 0.00 | 0.65 |  |
| 162 | Skarner | -0.68 | 0.04 | 0.72 |  |
| 163 | Blitzcrank | -0.72 | 0.00 | 0.72 |  |
| 164 | Cho'Gath | -0.72 | 0.00 | 0.72 |  |
| 165 | Darius | -0.72 | 0.00 | 0.72 |  |
| 166 | Dr. Mundo | -0.72 | 0.00 | 0.72 |  |
| 167 | Rumble | -0.72 | 0.00 | 0.72 |  |
| 168 | Taric | -0.72 | 0.00 | 0.72 |  |
| 169 | Trundle | -0.72 | 0.00 | 0.72 |  |
| 170 | Yorick | -0.72 | 0.00 | 0.72 |  |
| 171 | Galio | -0.79 | 0.00 | 0.79 |  |
| 172 | Nunu & Willump | -1.01 | 0.09 | 1.10 |  |

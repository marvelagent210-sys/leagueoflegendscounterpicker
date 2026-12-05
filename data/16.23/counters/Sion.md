# Counters to Sion (patch 26.23)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Sion: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Sion wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Sion --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Fiora | +0.82 | +1.00 | +1.00 | +1.00 | +0.42 | – | −0.46 |
| 2 | Yorick | +0.78 | +1.00 | +1.00 | +1.00 | −0.02 | – | +0.07 |
| 3 | Trundle | +0.77 | +1.00 | +1.00 | +1.00 | −0.07 | – | +0.16 |
| 4 | Vayne | +0.77 | +1.00 | +0.92 | +1.00 | +0.07 | +1.00 | −0.35 |
| 5 | Olaf | +0.77 | +1.00 | +1.00 | +1.00 | −0.02 | – | −0.05 |
| 6 | Dr. Mundo | +0.76 | +1.00 | +1.00 | +1.00 | −0.08 | – | −0.08 |
| 7 | Nasus | +0.76 | +1.00 | +1.00 | +1.00 | −0.04 | – | −0.23 |
| 8 | Aatrox | +0.74 | +1.00 | +1.00 | +1.00 | −0.02 | – | −0.56 |
| 9 | K'Sante | +0.73 | +1.00 | +1.00 | +1.00 | +0.08 | +0.50 | −0.71 |
| 10 | Taric | +0.70 | +0.70 | +1.00 | +1.00 | +0.04 | – | −0.01 |
| 11 | Jax | +0.66 | +1.00 | +1.00 | +0.50 | +0.03 | – | −0.16 |
| 12 | Warwick | +0.63 | +1.00 | +0.50 | +1.00 | +0.08 | – | −0.37 |
| 13 | Morgana | +0.63 | +0.91 | +0.49 | +0.98 | −0.08 | +1.00 | −0.07 |
| 14 | Aphelios | +0.58 | +1.00 | +1.00 | +0.00 | +0.05 | +1.00 | −0.64 |
| 15 | Quinn | +0.56 | +0.97 | +0.99 | +0.96 | +0.07 | −1.00 | −0.61 |
| 16 | Heimerdinger | +0.56 | +0.59 | +0.60 | +1.00 | +0.18 | +0.32 | −0.01 |
| 17 | Poppy | +0.55 | +0.43 | +0.56 | +1.00 | +0.28 | – | +0.16 |
| 18 | Kled | +0.53 | +0.11 | +1.00 | +1.00 | +0.05 | – | −0.20 |
| 19 | Udyr | +0.50 | +1.00 | +0.01 | +1.00 | −0.04 | – | −0.03 |
| 20 | Illaoi | +0.49 | +0.00 | +1.00 | +1.00 | +0.04 | – | −0.23 |
| 21 | Zaahen | +0.48 | +0.00 | +1.00 | +1.00 | −0.05 | – | −0.28 |
| 22 | Zac | +0.44 | +0.52 | +0.52 | +0.95 | −0.38 | – | +0.00 |
| 23 | Ivern | +0.35 | +0.33 | +0.31 | +0.92 | −0.06 | +0.37 | −0.51 |
| 24 | Sivir | +0.33 | +0.02 | +1.00 | −0.09 | +0.05 | +1.00 | −0.24 |
| 25 | Ezreal | +0.33 | +0.54 | +0.60 | −0.26 | +0.05 | +0.90 | −0.05 |
| 26 | Yasuo | +0.27 | +0.00 | +0.10 | +1.00 | +0.10 | – | +0.10 |
| 27 | Malphite | +0.24 | +0.00 | +0.00 | +1.00 | +0.10 | – | +0.06 |
| 28 | Darius | +0.24 | −0.92 | +1.00 | +1.00 | +0.08 | – | −0.43 |
| 29 | Nocturne | +0.23 | +0.39 | +0.50 | +0.00 | +0.01 | – | −0.33 |
| 30 | Shyvana | +0.19 | +0.00 | +0.72 | +0.00 | +0.06 | – | −0.36 |
| 31 | Xin Zhao | +0.18 | +0.72 | +0.00 | +0.00 | −0.04 | – | −0.27 |
| 32 | Mordekaiser | +0.17 | +0.08 | +0.13 | +0.50 | +0.02 | – | +0.05 |
| 33 | Braum | +0.15 | +0.03 | +1.00 | −0.50 | −0.03 | – | −0.30 |
| 34 | Renekton | +0.12 | +0.50 | −0.39 | +0.50 | −0.03 | – | −0.26 |
| 35 | Lulu | +0.12 | −0.76 | +0.79 | +1.00 | +0.06 | −0.98 | −0.02 |
| 36 | Twisted Fate | +0.09 | −0.18 | −0.55 | +1.00 | −0.06 | +1.00 | −0.33 |
| 37 | Senna | +0.07 | +0.27 | +0.30 | −0.40 | +0.00 | +0.30 | −0.41 |
| 38 | Anivia | +0.05 | +0.12 | +0.06 | +0.03 | −0.03 | +0.04 | −0.01 |
| 39 | Tahm Kench | +0.04 | +0.07 | +0.03 | +0.12 | −0.02 | – | −0.26 |
| 40 | Ambessa | +0.03 | +0.00 | +0.00 | +0.00 | +0.11 | – | +0.15 |
| 41 | Sett | +0.00 | +0.00 | +0.00 | +0.00 | +0.10 | – | −0.21 |
| 42 | Viego | +0.00 | +0.00 | +0.00 | +0.00 | +0.11 | – | −0.32 |
| 43 | Gwen | −0.00 | +0.00 | +0.00 | +0.00 | −0.00 | – | −0.03 |
| 44 | Tryndamere | −0.01 | +0.00 | +0.00 | +0.00 | −0.06 | – | +0.05 |
| 45 | Kayle | −0.03 | +0.86 | −0.56 | −0.45 | +0.18 | −0.20 | −0.42 |
| 46 | Volibear | −0.04 | −0.17 | +0.20 | −0.17 | +0.01 | – | −0.24 |
| 47 | Wukong | −0.04 | +0.00 | +0.00 | +0.00 | −0.17 | – | −0.27 |
| 48 | Cho'Gath | −0.05 | −0.03 | −0.17 | +0.07 | −0.00 | – | −0.11 |
| 49 | Neeko | −0.06 | −0.17 | −0.20 | +0.08 | +0.01 | +0.37 | −0.41 |
| 50 | Ornn | −0.14 | −0.03 | −0.05 | −0.59 | +0.10 | – | −0.14 |
| 51 | Jinx | −0.18 | −0.22 | −0.45 | −0.22 | +0.05 | +0.43 | −0.41 |
| 52 | Kennen | −0.20 | −1.00 | +0.29 | +0.40 | −0.01 | −1.00 | −0.06 |
| 53 | Alistar | −0.22 | +0.00 | −0.81 | +0.00 | +0.06 | – | −0.06 |
| 54 | Gangplank | −0.29 | −1.00 | +0.00 | +0.00 | +0.02 | – | −0.35 |
| 55 | Xayah | −0.30 | −1.00 | +1.00 | −1.00 | +0.10 | −1.00 | −0.28 |
| 56 | Kog'Maw | −0.32 | +0.00 | −0.45 | −0.50 | +0.11 | −1.00 | −0.42 |
| 57 | Corki | −0.32 | +0.32 | −0.83 | −0.50 | +0.06 | −1.00 | +0.00 |
| 58 | Camille | −0.33 | −0.31 | +0.00 | −1.00 | +0.03 | – | −0.48 |
| 59 | Rakan | −0.35 | −0.45 | −1.00 | +0.00 | +0.08 | +0.00 | +0.10 |
| 60 | Jayce | −0.45 | −0.38 | −1.00 | −0.30 | +0.12 | – | −0.28 |
| 61 | Irelia | −0.49 | −0.75 | −0.82 | −0.21 | +0.07 | – | −0.36 |
| 62 | Bel'Veth | −0.51 | −1.00 | +0.00 | −1.00 | +0.03 | – | −0.34 |
| 63 | Hwei | −0.52 | −0.72 | −1.00 | +0.08 | −0.03 | −1.00 | +0.00 |
| 64 | Elise | −0.52 | −0.60 | −0.72 | −0.50 | +0.06 | −1.00 | +0.00 |
| 65 | Annie | −0.54 | −0.39 | −0.78 | −0.89 | +0.09 | −0.88 | +0.10 |
| 66 | Lux | −0.55 | −0.24 | −0.77 | −1.00 | +0.09 | −0.95 | −0.23 |
| 67 | Ashe | −0.56 | −0.37 | −0.67 | −1.00 | +0.08 | −1.00 | −0.32 |
| 68 | Kalista | −0.57 | −0.72 | −0.78 | −1.00 | +0.05 | +0.19 | −0.44 |
| 69 | Yone | −0.57 | −1.00 | −1.00 | +0.00 | +0.04 | – | −0.42 |
| 70 | Varus | −0.60 | −0.54 | −1.00 | −0.99 | +0.02 | +0.00 | −0.28 |
| 71 | Rek'Sai | −0.60 | −1.00 | −0.34 | −1.00 | −0.04 | – | +0.02 |
| 72 | Smolder | −0.63 | −0.85 | −0.47 | −0.94 | +0.10 | −1.00 | −0.53 |
| 73 | Malzahar | −0.63 | −0.32 | −1.00 | −1.00 | +0.03 | −1.00 | −0.14 |
| 74 | Pantheon | −0.64 | −0.74 | −0.74 | −1.00 | +0.11 | – | −0.37 |
| 75 | Garen | −0.64 | −1.00 | −0.32 | −1.00 | −0.17 | – | −0.43 |
| 76 | Brand | −0.65 | −0.73 | −0.68 | −0.92 | +0.03 | −0.98 | −0.35 |
| 77 | Aurelion Sol | −0.66 | −1.00 | −1.00 | −1.00 | +0.32 | −0.01 | −0.24 |
| 78 | Gnar | −0.67 | −1.00 | −1.00 | −1.00 | +0.09 | +0.16 | +0.03 |
| 79 | Orianna | −0.67 | −1.00 | −1.00 | −0.34 | +0.08 | −0.96 | −0.42 |
| 80 | Nami | −0.68 | −0.77 | −0.99 | −0.88 | +0.06 | −0.74 | +0.00 |
| 81 | Shen | −0.69 | −1.00 | −0.69 | −1.00 | +0.08 | – | −0.16 |
| 82 | Teemo | −0.69 | −0.83 | −0.85 | −1.00 | +0.08 | −0.62 | −0.44 |
| 83 | Fiddlesticks | −0.70 | −1.00 | −1.00 | −0.42 | −0.08 | −1.00 | +0.00 |
| 84 | Singed | −0.70 | −0.91 | −0.84 | −0.91 | −0.06 | – | −0.11 |
| 85 | Diana | −0.70 | −1.00 | −0.74 | −1.00 | +0.11 | – | −0.30 |
| 86 | Jhin | −0.71 | −0.69 | −0.98 | −0.96 | +0.09 | −0.94 | −0.36 |
| 87 | Kai'Sa | −0.71 | −1.00 | −1.00 | −0.50 | +0.01 | −0.89 | −0.57 |
| 88 | Lee Sin | −0.72 | −0.74 | −1.00 | −1.00 | +0.04 | – | −0.27 |
| 89 | Karma | −0.72 | −0.93 | −0.73 | −0.80 | −0.12 | −1.00 | −0.54 |
| 90 | Rengar | −0.73 | −1.00 | −1.00 | −1.00 | +0.34 | – | −0.14 |
| 91 | Nilah | −0.73 | −1.00 | −0.70 | −0.99 | −0.01 | – | −0.69 |
| 92 | Jarvan IV | −0.73 | −1.00 | −1.00 | −1.00 | +0.13 | – | +0.40 |
| 93 | Caitlyn | −0.74 | −0.77 | −0.94 | −1.00 | +0.08 | −0.99 | −0.45 |
| 94 | Zeri | −0.74 | −0.81 | −1.00 | −1.00 | +0.01 | −0.71 | −0.43 |
| 95 | Evelynn | −0.75 | −1.00 | −1.00 | −1.00 | +0.17 | – | +0.00 |
| 96 | Lillia | −0.76 | −1.00 | −0.97 | −1.00 | −0.00 | −0.53 | −0.35 |
| 97 | Mel | −0.76 | −0.91 | −0.91 | −1.00 | +0.07 | −1.00 | −0.41 |
| 98 | Kassadin | −0.77 | −1.00 | −1.00 | −1.00 | +0.00 | – | +0.22 |
| 99 | Vex | −0.77 | −1.00 | −1.00 | −1.00 | +0.03 | −0.75 | +0.04 |
| 100 | Sejuani | −0.77 | −1.00 | −1.00 | −1.00 | +0.06 | – | −0.10 |
| 101 | Janna | −0.78 | −0.99 | −0.89 | −1.00 | +0.10 | −1.00 | −0.44 |
| 102 | Maokai | −0.78 | −1.00 | −1.00 | −1.00 | +0.04 | – | −0.09 |
| 103 | Milio | −0.78 | −1.00 | −1.00 | −0.95 | +0.10 | −1.00 | +0.00 |
| 104 | Zilean | −0.78 | −1.00 | −1.00 | −0.79 | +0.07 | −0.98 | −0.62 |
| 105 | Aurora | −0.78 | −1.00 | −1.00 | −0.89 | +0.07 | −1.00 | −0.20 |
| 106 | Riven | −0.78 | −1.00 | −1.00 | −1.00 | +0.16 | – | −0.47 |
| 107 | Zed | −0.78 | −1.00 | −1.00 | −1.00 | −0.06 | – | +0.17 |
| 108 | Bard | −0.78 | −1.00 | −1.00 | −0.97 | +0.07 | −1.00 | +0.00 |
| 109 | Lissandra | −0.78 | −1.00 | −1.00 | −1.00 | +0.11 | −1.00 | +0.00 |
| 110 | Veigar | −0.78 | −1.00 | −1.00 | −1.00 | +0.10 | −1.00 | +0.00 |
| 111 | Ziggs | −0.79 | −1.00 | −1.00 | −1.00 | +0.08 | −1.00 | +0.03 |
| 112 | Swain | −0.79 | −1.00 | −1.00 | −0.94 | +0.10 | −1.00 | −0.33 |
| 113 | Xerath | −0.79 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | +0.00 |
| 114 | Gragas | −0.79 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | +0.03 |
| 115 | Vel'Koz | −0.79 | −1.00 | −1.00 | −1.00 | +0.15 | −1.00 | −0.31 |
| 116 | Kha'Zix | −0.79 | −1.00 | −1.00 | −1.00 | −0.13 | – | +0.12 |
| 117 | Leona | −0.79 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.27 |
| 118 | Fizz | −0.79 | −1.00 | −1.00 | −1.00 | +0.01 | – | −0.33 |
| 119 | Rumble | −0.80 | −1.00 | −1.00 | −1.00 | +0.03 | – | −0.40 |
| 120 | Azir | −0.80 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.09 |
| 121 | Nautilus | −0.80 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.11 |
| 122 | Shaco | −0.80 | −1.00 | −1.00 | −1.00 | +0.05 | – | −0.51 |
| 123 | Seraphine | −0.80 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | +0.00 |
| 124 | Amumu | −0.80 | −1.00 | −1.00 | −1.00 | −0.05 | – | −0.21 |
| 125 | Cassiopeia | −0.80 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.04 |
| 126 | Vi | −0.80 | −1.00 | −1.00 | −1.00 | +0.00 | – | −0.37 |
| 127 | Rammus | −0.80 | −1.00 | −1.00 | −1.00 | −0.04 | – | −0.27 |
| 128 | Hecarim | −0.80 | −1.00 | −1.00 | −1.00 | +0.09 | – | −0.65 |
| 129 | Skarner | −0.80 | −1.00 | −1.00 | −1.00 | −0.10 | – | −0.10 |
| 130 | Lucian | −0.80 | −1.00 | −1.00 | −1.00 | +0.03 | −0.99 | −0.12 |
| 131 | Sylas | −0.80 | −1.00 | −1.00 | −1.00 | +0.04 | – | −0.56 |
| 132 | Rell | −0.80 | −1.00 | −1.00 | −1.00 | +0.11 | −1.00 | −0.40 |
| 133 | Akali | −0.80 | −1.00 | −1.00 | −1.00 | −0.03 | – | −0.38 |
| 134 | Qiyana | −0.80 | −1.00 | −1.00 | −1.00 | −0.17 | – | +0.06 |
| 135 | Zyra | −0.81 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.30 |
| 136 | Nunu & Willump | −0.81 | −1.00 | −1.00 | −1.00 | −0.05 | – | −0.37 |
| 137 | Karthus | −0.81 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | −0.39 |
| 138 | Master Yi | −0.81 | −1.00 | −1.00 | −1.00 | −0.10 | – | −0.26 |
| 139 | Galio | −0.81 | −1.00 | −1.00 | −1.00 | +0.00 | – | −0.56 |
| 140 | Zoe | −0.81 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.38 |
| 141 | Urgot | −0.81 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.38 |
| 142 | Syndra | −0.81 | −1.00 | −1.00 | −1.00 | +0.08 | −1.00 | −0.43 |
| 143 | Kayn | −0.81 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.55 |
| 144 | Ekko | −0.81 | −1.00 | −1.00 | −1.00 | −0.14 | – | −0.17 |
| 145 | Blitzcrank | −0.81 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −0.25 |
| 146 | Kindred | −0.81 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | −0.32 |
| 147 | Talon | −0.81 | −1.00 | −1.00 | −1.00 | −0.09 | – | −0.36 |
| 148 | Sona | −0.81 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.40 |
| 149 | Naafiri | −0.81 | −1.00 | −1.00 | −1.00 | −0.02 | – | −0.60 |
| 150 | Miss Fortune | −0.81 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | −0.52 |
| 151 | Locke | −0.81 | −1.00 | −1.00 | −1.00 | −0.08 | – | −0.43 |
| 152 | Katarina | −0.82 | −1.00 | −1.00 | −1.00 | −0.10 | – | −0.37 |
| 153 | Twitch | −0.82 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −0.41 |
| 154 | Samira | −0.82 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.49 |
| 155 | Nidalee | −0.82 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −0.46 |
| 156 | Tristana | −0.82 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.62 |
| 157 | Yunara | −0.82 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.64 |
| 158 | Akshan | −0.82 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.56 |
| 159 | Thresh | −0.82 | −1.00 | −1.00 | −1.00 | +0.02 | −0.99 | −0.56 |
| 160 | Graves | −0.83 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.65 |
| 161 | LeBlanc | −0.83 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | −0.50 |
| 162 | Ahri | −0.83 | −1.00 | −1.00 | −1.00 | −0.18 | −1.00 | +0.00 |
| 163 | Soraka | −0.83 | −1.00 | −1.00 | −1.00 | −0.05 | −1.00 | −0.44 |
| 164 | Ryze | −0.84 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −0.76 |
| 165 | Viktor | −0.84 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | −0.65 |
| 166 | Vladimir | −0.84 | −1.00 | −1.00 | −1.00 | −0.18 | −1.00 | −0.33 |
| 167 | Taliyah | −0.84 | −1.00 | −1.00 | −1.00 | −0.22 | −1.00 | −0.24 |
| 168 | Yuumi | −0.85 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | −0.80 |
| 169 | Draven | −0.85 | −1.00 | −1.00 | −1.00 | −0.21 | −1.00 | −0.45 |
| 170 | Briar | −0.87 | −1.00 | −1.00 | −1.00 | −0.31 | – | −0.71 |
| 171 | Renata Glasc | −0.88 | −1.00 | −1.00 | −1.00 | −0.27 | −1.00 | −0.75 |
| 172 | Pyke | −0.88 | −1.00 | −1.00 | −1.00 | −0.35 | −1.00 | −0.60 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Sion's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Sion's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Sion` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Sivir (net +1.82)

- **0.81** range: Sivir's basic attacks reach 325 units farther than Sion's (500 vs 175 attack range). Sion has no dash or blink to close the gap. (Sivir basic attacks → Sion basic attacks)
- **0.80** spell shield: Spell Shield's spell shield blocks Sion's Unstoppable Onslaught. Spell shield for 1.5 s, long enough to use ahead of Unstoppable Onslaught. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Sion R Unstoppable Onslaught)
- **0.42** spell shield: Spell Shield's spell shield blocks Sion's Decimating Smash. Spell shield for 1.5 s, long enough to use ahead of Decimating Smash. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Sion Q Decimating Smash)

#### 2. Vladimir (net +1.12)

- **0.80** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Sion's Unstoppable Onslaught. Untargetable for 2 s, long enough to use ahead of Unstoppable Onslaught. (Vladimir W Sanguine Pool → Sion R Unstoppable Onslaught)
- **0.44** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Sion's Decimating Smash. Untargetable for 2 s, long enough to use ahead of Decimating Smash. (Vladimir W Sanguine Pool → Sion Q Decimating Smash)
- **0.30** range: Vladimir's basic attacks reach 275 units farther than Sion's (450 vs 175 attack range). Sion has no dash or blink to close the gap. (Vladimir basic attacks → Sion basic attacks)
- Watch out: Decimating Smash's airborne interrupts Vladimir's Tides of Blood (charge-up).

#### 3. Xayah (net +1.10)

- **0.67** range: Xayah's basic attacks reach 350 units farther than Sion's (525 vs 175 attack range). Sion has no dash or blink to close the gap. (Xayah basic attacks → Sion basic attacks)
- **0.61** untargetable: Featherstorm makes Xayah untargetable, dodging Sion's Unstoppable Onslaught. Untargetable for 1.5 s, long enough to use ahead of Unstoppable Onslaught. (Xayah R Featherstorm → Sion R Unstoppable Onslaught)
- **0.31** untargetable: Featherstorm makes Xayah untargetable, dodging Sion's Decimating Smash. Untargetable for 1.5 s, long enough to use ahead of Decimating Smash. (Xayah R Featherstorm → Sion Q Decimating Smash)
- Watch out: Unstoppable Onslaught makes Sion immune to Xayah's Bladecaller (root).

#### 4. Kayle (net +1.09)

- **0.72** range: Kayle's basic attacks reach 450 units farther than Sion's (625 vs 175 attack range). Sion has no dash or blink to close the gap. (Kayle basic attacks → Sion basic attacks)
- **0.34** invulnerable: Divine Judgment makes Kayle invulnerable to Sion's Unstoppable Onslaught (its crowd control still applies). Invulnerable for 2.5 s, long enough to use ahead of Unstoppable Onslaught. (Kayle R Divine Judgment → Sion R Unstoppable Onslaught)
- **0.16** invulnerable: Divine Judgment makes Kayle invulnerable to Sion's Decimating Smash (its crowd control still applies). Invulnerable for 2.5 s, long enough to use ahead of Decimating Smash. (Kayle R Divine Judgment → Sion Q Decimating Smash)
- Watch out: Unstoppable Onslaught makes Sion immune to Kayle's Radiant Blast (slow).

#### 5. Milio (net +1.08)

- **0.67** range: Milio's basic attacks reach 350 units farther than Sion's (525 vs 175 attack range). Sion has no dash or blink to close the gap. (Milio basic attacks → Sion basic attacks)
- **0.43** cleanse: Breath of Life cleanses Sion's Unstoppable Onslaught (slow, stun) after it lands. 130 s cooldown; usable while crowd controlled. Doesn't remove airborne. (Milio R Breath of Life → Sion R Unstoppable Onslaught)
- **0.24** cleanse: Breath of Life cleanses Sion's Decimating Smash (slow, stun) after it lands. 130 s cooldown; usable while crowd controlled. Doesn't remove airborne. (Milio R Breath of Life → Sion Q Decimating Smash)
- Watch out: Unstoppable Onslaught makes Sion immune to Milio's Ultra Mega Fire Kick (airborne, slow, stun).

#### 6. Nocturne (net +0.81)

- **0.80** spell shield: Shroud of Darkness's spell shield blocks Sion's Unstoppable Onslaught. Spell shield for 1.5 s, long enough to use ahead of Unstoppable Onslaught. A spell shield blocks only the first enemy ability that reaches it. (Nocturne W Shroud of Darkness → Sion R Unstoppable Onslaught)
- **0.49** spell shield: Shroud of Darkness's spell shield blocks Sion's Decimating Smash. Spell shield for 1.5 s, long enough to use ahead of Decimating Smash. A spell shield blocks only the first enemy ability that reaches it. (Nocturne W Shroud of Darkness → Sion Q Decimating Smash)
- **0.13** interrupt: Unspeakable Horror's fear interrupts Sion's Decimating Smash (charge-up). Unspeakable Horror must land during the charge-up. Sion can release Decimating Smash early instead of charging it fully. (Nocturne E Unspeakable Horror → Sion Q Decimating Smash)
- Watch out: Unstoppable Onslaught makes Sion immune to Nocturne's Unspeakable Horror (fear, slow).

#### 7. Aurora (net +0.80)

- **0.54** range: Aurora's basic attacks reach 375 units farther than Sion's (550 vs 175 attack range). Sion has no dash or blink to close the gap. (Aurora basic attacks → Sion basic attacks)
- **0.36** untargetable: Between Worlds makes Aurora untargetable, dodging Sion's Unstoppable Onslaught. Untargetable for 0.4 s; Unstoppable Onslaught lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. Does not destroy inbound projectiles. (Aurora R Between Worlds → Sion R Unstoppable Onslaught)
- **0.18** untargetable: Between Worlds makes Aurora untargetable, dodging Sion's Decimating Smash. Untargetable for 0.4 s; Decimating Smash lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. Does not destroy inbound projectiles. (Aurora R Between Worlds → Sion Q Decimating Smash)
- Watch out: Unstoppable Onslaught makes Sion immune to Aurora's Between Worlds (slow).

#### 8. Olaf (net +0.79)

- **0.68** cc immunity: Ragnarok makes Olaf immune to Sion's Unstoppable Onslaught (airborne, slow, stun). Immune for 3 s, long enough to use ahead of Unstoppable Onslaught. (Olaf R Ragnarok → Sion R Unstoppable Onslaught)
- **0.31** cc immunity: Ragnarok makes Olaf immune to Sion's Decimating Smash (airborne, slow, stun). Immune for 3 s, long enough to use ahead of Decimating Smash. (Olaf R Ragnarok → Sion Q Decimating Smash)
- **0.05** cc immunity: Ragnarok makes Olaf immune to Sion's Roar of the Slayer (slow). Immune for 3 s, long enough to use ahead of Roar of the Slayer. (Olaf R Ragnarok → Sion E Roar of the Slayer)
- Watch out: Unstoppable Onslaught makes Sion immune to Olaf's Undertow (slow).

#### 9. Zeri (net +0.78)

- **0.83** range: Zeri's basic attacks reach 375 units farther than Sion's (550 vs 175 attack range). Sion has no dash or blink to close the gap. (Zeri basic attacks → Sion basic attacks)
- Watch out: Unstoppable Onslaught makes Sion immune to Zeri's Ultrashock Laser (slow).

#### 10. Teemo (net +0.76)

- **0.59** range: Teemo's basic attacks reach 325 units farther than Sion's (500 vs 175 attack range). Sion has no dash or blink to close the gap. (Teemo basic attacks → Sion basic attacks)
- **0.35** blind: Blinding Dart's blind makes Sion's basic attacks miss for 3 s. Blind for 3 s on a 7 s cooldown. (Teemo Q Blinding Dart → Sion basic attacks)
- Watch out: Unstoppable Onslaught makes Sion immune to Teemo's Blinding Dart (blind).

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Sivir | +1.82 | 1.82 | 0.00 | range (attacks) |
| 2 | Vladimir | +1.12 | 1.32 | 0.20 |  |
| 3 | Xayah | +1.10 | 1.44 | 0.34 | range (attacks) |
| 4 | Kayle | +1.09 | 1.14 | 0.05 | range (attacks) |
| 5 | Milio | +1.08 | 1.43 | 0.35 | range (attacks) |
| 6 | Nocturne | +0.81 | 1.29 | 0.48 |  |
| 7 | Aurora | +0.80 | 1.02 | 0.22 | range (attacks) |
| 8 | Olaf | +0.79 | 0.85 | 0.06 |  |
| 9 | Zeri | +0.78 | 0.83 | 0.05 | range (attacks) |
| 10 | Teemo | +0.76 | 0.94 | 0.18 | range (attacks) |
| 11 | Kindred | +0.76 | 0.81 | 0.05 | range (attacks) |
| 12 | Twitch | +0.75 | 0.81 | 0.06 | range (attacks) |
| 13 | Udyr | +0.72 | 1.21 | 0.49 |  |
| 14 | Rek'Sai | +0.71 | 1.04 | 0.33 |  |
| 15 | Gangplank | +0.67 | 0.84 | 0.17 |  |
| 16 | Kai'Sa | +0.67 | 0.67 | 0.00 | range (attacks) |
| 17 | Morgana | +0.64 | 1.37 | 0.73 |  |
| 18 | Yunara | +0.63 | 0.72 | 0.09 | range (attacks) |
| 19 | Corki | +0.61 | 0.61 | 0.00 | range (attacks) |
| 20 | Ezreal | +0.61 | 0.61 | 0.00 | range (attacks) |
| 21 | Vayne | +0.57 | 0.93 | 0.36 | range (attacks) |
| 22 | Bard | +0.56 | 1.48 | 0.92 | range (attacks) |
| 23 | Rengar | +0.53 | 0.88 | 0.35 |  |
| 24 | Nidalee | +0.53 | 0.53 | 0.00 | range (attacks) |
| 25 | Fiora | +0.50 | 0.78 | 0.28 |  |
| 26 | Master Yi | +0.47 | 0.81 | 0.34 |  |
| 27 | Gwen | +0.47 | 0.61 | 0.14 |  |
| 28 | Samira | +0.45 | 0.67 | 0.22 | range (attacks) |
| 29 | Garen | +0.45 | 0.58 | 0.13 |  |
| 30 | Draven | +0.44 | 0.80 | 0.36 | range (attacks) |
| 31 | Smolder | +0.44 | 0.61 | 0.17 | range (attacks) |
| 32 | Kog'Maw | +0.41 | 0.47 | 0.06 |  |
| 33 | Yuumi | +0.40 | 1.23 | 0.83 | range (attacks) |
| 34 | Zilean | +0.39 | 0.76 | 0.37 | range (attacks) |
| 35 | Elise | +0.39 | 0.74 | 0.35 | range (attacks) |
| 36 | Vex | +0.39 | 0.73 | 0.34 | range (attacks) |
| 37 | Kennen | +0.39 | 0.67 | 0.28 | range (attacks) |
| 38 | Zed | +0.39 | 0.45 | 0.06 |  |
| 39 | Zoe | +0.35 | 0.73 | 0.38 | range (attacks) |
| 40 | Graves | +0.34 | 0.41 | 0.07 |  |
| 41 | Singed | +0.31 | 0.72 | 0.41 |  |
| 42 | Zaahen | +0.30 | 0.82 | 0.52 |  |
| 43 | Mel | +0.30 | 0.64 | 0.34 | range (attacks) |
| 44 | Annie | +0.29 | 0.57 | 0.28 |  |
| 45 | Lissandra | +0.28 | 1.27 | 0.99 |  |
| 46 | Alistar | +0.28 | 0.94 | 0.66 |  |
| 47 | Evelynn | +0.28 | 0.64 | 0.36 |  |
| 48 | Jayce | +0.27 | 0.66 | 0.39 | range (attacks) |
| 49 | Senna | +0.26 | 0.65 | 0.39 | range (attacks) |
| 50 | Viktor | +0.23 | 0.77 | 0.54 | range (attacks) |
| 51 | Heimerdinger | +0.22 | 0.76 | 0.54 |  |
| 52 | Nasus | +0.21 | 0.27 | 0.06 |  |
| 53 | Shaco | +0.20 | 0.62 | 0.42 |  |
| 54 | Brand | +0.20 | 0.59 | 0.39 |  |
| 55 | Kalista | +0.19 | 1.17 | 0.98 | range (attacks) |
| 56 | Soraka | +0.19 | 0.61 | 0.42 | range (attacks) |
| 57 | Veigar | +0.19 | 0.57 | 0.38 |  |
| 58 | Lulu | +0.18 | 1.07 | 0.89 | range (attacks) |
| 59 | Anivia | +0.17 | 0.75 | 0.58 |  |
| 60 | Ahri | +0.17 | 0.53 | 0.36 |  |
| 61 | Lux | +0.16 | 0.54 | 0.38 | range (attacks) |
| 62 | Ziggs | +0.15 | 0.62 | 0.47 | range (attacks) |
| 63 | LeBlanc | +0.15 | 0.38 | 0.23 |  |
| 64 | Jinx | +0.13 | 0.51 | 0.38 | range (attacks) |
| 65 | Syndra | +0.10 | 0.52 | 0.42 |  |
| 66 | Quinn | +0.09 | 0.82 | 0.73 | range (attacks) |
| 67 | Swain | +0.09 | 0.49 | 0.40 |  |
| 68 | Twisted Fate | +0.07 | 0.93 | 0.86 | range (attacks) |
| 69 | Gnar | +0.06 | 0.82 | 0.76 | range (attacks) |
| 70 | Lucian | +0.06 | 0.62 | 0.56 | range (attacks) |
| 71 | Illaoi | +0.06 | 0.12 | 0.06 |  |
| 72 | Sona | +0.05 | 0.85 | 0.80 | range (attacks) |
| 73 | Akshan | +0.03 | 0.59 | 0.56 | range (attacks) |
| 74 | Miss Fortune | +0.02 | 0.61 | 0.59 | range (attacks) |
| 75 | Jax | +0.01 | 0.35 | 0.34 |  |
| 76 | Kassadin | 0.00 | 0.16 | 0.16 |  |
| 77 | Cassiopeia | -0.01 | 0.87 | 0.88 |  |
| 78 | Ashe | -0.02 | 0.80 | 0.82 | range (attacks) |
| 79 | Thresh | -0.03 | 0.60 | 0.63 |  |
| 80 | Tristana | -0.04 | 0.80 | 0.84 | range (attacks) |
| 81 | Hwei | -0.04 | 0.56 | 0.60 |  |
| 82 | Talon | -0.05 | 0.00 | 0.05 |  |
| 83 | Akali | -0.06 | 0.00 | 0.06 |  |
| 84 | Dr. Mundo | -0.06 | 0.00 | 0.06 |  |
| 85 | Tryndamere | -0.06 | 0.00 | 0.06 |  |
| 86 | Caitlyn | -0.07 | 0.72 | 0.79 | range (attacks) |
| 87 | Cho'Gath | -0.08 | 0.32 | 0.40 |  |
| 88 | Kha'Zix | -0.08 | 0.00 | 0.08 |  |
| 89 | Renata Glasc | -0.10 | 0.91 | 1.01 | range (attacks) |
| 90 | Fizz | -0.11 | 0.74 | 0.85 |  |
| 91 | Karma | -0.11 | 0.38 | 0.49 |  |
| 92 | Aphelios | -0.14 | 0.85 | 0.99 | range (attacks) |
| 93 | Locke | -0.17 | 0.00 | 0.17 |  |
| 94 | Rumble | -0.17 | 0.00 | 0.17 |  |
| 95 | Renekton | -0.19 | 0.15 | 0.34 |  |
| 96 | Mordekaiser | -0.20 | 0.21 | 0.41 |  |
| 97 | Vel'Koz | -0.21 | 0.60 | 0.81 |  |
| 98 | Blitzcrank | -0.21 | 0.39 | 0.60 |  |
| 99 | Malzahar | -0.22 | 1.21 | 1.43 |  |
| 100 | Bel'Veth | -0.24 | 0.15 | 0.39 |  |
| 101 | Taric | -0.24 | 0.12 | 0.36 |  |
| 102 | Xerath | -0.25 | 0.60 | 0.85 |  |
| 103 | Azir | -0.25 | 0.58 | 0.83 | range (attacks) |
| 104 | Seraphine | -0.26 | 0.72 | 0.98 | range (attacks) |
| 105 | Karthus | -0.26 | 0.33 | 0.59 |  |
| 106 | Aatrox | -0.26 | 0.18 | 0.44 |  |
| 107 | Yorick | -0.27 | 0.12 | 0.39 |  |
| 108 | Ekko | -0.27 | 0.00 | 0.27 |  |
| 109 | Orianna | -0.28 | 0.55 | 0.83 |  |
| 110 | Irelia | -0.29 | 0.13 | 0.42 |  |
| 111 | Ivern | -0.30 | 0.33 | 0.63 |  |
| 112 | Varus | -0.31 | 0.65 | 0.96 | range (attacks) |
| 113 | Darius | -0.31 | 0.11 | 0.42 |  |
| 114 | Trundle | -0.31 | 0.11 | 0.42 |  |
| 115 | Maokai | -0.32 | 0.82 | 1.14 |  |
| 116 | Jhin | -0.32 | 0.50 | 0.82 | range (attacks) |
| 117 | Nami | -0.33 | 0.64 | 0.97 |  |
| 118 | Shyvana | -0.34 | 0.19 | 0.53 |  |
| 119 | Volibear | -0.38 | 0.25 | 0.63 |  |
| 120 | Kled | -0.39 | 0.78 | 1.17 |  |
| 121 | Katarina | -0.39 | 0.12 | 0.51 |  |
| 122 | Sylas | -0.40 | 0.13 | 0.53 |  |
| 123 | Fiddlesticks | -0.41 | 0.64 | 1.05 |  |
| 124 | Kayn | -0.42 | 0.65 | 1.07 |  |
| 125 | Xin Zhao | -0.42 | 0.57 | 0.99 |  |
| 126 | Zyra | -0.42 | 0.56 | 0.98 |  |
| 127 | Ryze | -0.42 | 0.45 | 0.87 |  |
| 128 | Riven | -0.42 | 0.28 | 0.70 |  |
| 129 | Yasuo | -0.46 | 0.42 | 0.88 |  |
| 130 | Nilah | -0.47 | 0.33 | 0.80 |  |
| 131 | Neeko | -0.49 | 0.49 | 0.98 |  |
| 132 | Aurelion Sol | -0.50 | 0.62 | 1.12 |  |
| 133 | Braum | -0.51 | 0.44 | 0.95 |  |
| 134 | Lillia | -0.59 | 0.24 | 0.83 |  |
| 135 | Pyke | -0.60 | 0.28 | 0.88 |  |
| 136 | Urgot | -0.61 | 0.43 | 1.04 |  |
| 137 | Janna | -0.62 | 0.88 | 1.50 | range (attacks) |
| 138 | Camille | -0.63 | 0.63 | 1.26 |  |
| 139 | Rell | -0.63 | 0.61 | 1.24 |  |
| 140 | Rakan | -0.66 | 0.39 | 1.05 |  |
| 141 | Pantheon | -0.70 | 0.51 | 1.21 |  |
| 142 | Malphite | -0.72 | 0.32 | 1.04 |  |
| 143 | Skarner | -0.72 | 0.24 | 0.96 |  |
| 144 | Diana | -0.72 | 0.08 | 0.80 |  |
| 145 | Wukong | -0.72 | 0.08 | 0.80 |  |
| 146 | Lee Sin | -0.75 | 0.08 | 0.83 |  |
| 147 | Sejuani | -0.77 | 0.38 | 1.15 |  |
| 148 | Shen | -0.79 | 0.40 | 1.19 |  |
| 149 | K'Sante | -0.83 | 0.51 | 1.34 |  |
| 150 | Yone | -0.84 | 0.38 | 1.22 |  |
| 151 | Nunu & Willump | -0.84 | 0.31 | 1.15 |  |
| 152 | Leona | -0.85 | 0.26 | 1.11 |  |
| 153 | Amumu | -0.86 | 0.20 | 1.06 |  |
| 154 | Qiyana | -0.90 | 0.08 | 0.98 |  |
| 155 | Sett | -0.91 | 0.27 | 1.18 |  |
| 156 | Ornn | -0.93 | 0.36 | 1.29 |  |
| 157 | Ambessa | -0.95 | 0.08 | 1.03 |  |
| 158 | Rammus | -0.96 | 0.57 | 1.53 |  |
| 159 | Taliyah | -0.99 | 0.82 | 1.81 |  |
| 160 | Nautilus | -1.00 | 0.08 | 1.08 |  |
| 161 | Naafiri | -1.02 | 0.00 | 1.02 |  |
| 162 | Jarvan IV | -1.06 | 0.14 | 1.20 |  |
| 163 | Gragas | -1.09 | 0.20 | 1.29 |  |
| 164 | Hecarim | -1.09 | 0.14 | 1.23 |  |
| 165 | Briar | -1.18 | 0.08 | 1.26 |  |
| 166 | Poppy | -1.18 | 0.08 | 1.26 |  |
| 167 | Tahm Kench | -1.23 | 0.39 | 1.62 |  |
| 168 | Viego | -1.23 | 0.29 | 1.52 |  |
| 169 | Warwick | -1.25 | 0.81 | 2.06 |  |
| 170 | Zac | -1.29 | 0.37 | 1.66 |  |
| 171 | Vi | -1.47 | 0.32 | 1.79 |  |
| 172 | Galio | -1.66 | 0.35 | 2.01 |  |

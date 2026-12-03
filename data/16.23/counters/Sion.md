# Counters to Sion (patch 26.23)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Sion: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Sion wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Sion --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Fiora | +0.81 | +1.00 | +1.00 | +1.00 | +0.38 | – | −0.49 |
| 2 | Vayne | +0.79 | +1.00 | +1.00 | +1.00 | +0.08 | +1.00 | −0.42 |
| 3 | Yorick | +0.78 | +1.00 | +1.00 | +1.00 | −0.01 | – | +0.07 |
| 4 | Illaoi | +0.78 | +1.00 | +1.00 | +1.00 | +0.07 | – | −0.20 |
| 5 | Nasus | +0.76 | +1.00 | +1.00 | +1.00 | −0.04 | – | −0.23 |
| 6 | Olaf | +0.76 | +0.98 | +0.96 | +1.00 | −0.02 | – | −0.05 |
| 7 | Aatrox | +0.73 | +1.00 | +1.00 | +1.00 | −0.06 | – | −0.62 |
| 8 | K'Sante | +0.67 | +1.00 | +1.00 | +0.50 | −0.01 | +1.00 | −0.49 |
| 9 | Trundle | +0.67 | +1.00 | +0.61 | +1.00 | −0.06 | – | +0.16 |
| 10 | Jax | +0.66 | +1.00 | +1.00 | +0.50 | +0.00 | – | −0.20 |
| 11 | Dr. Mundo | +0.64 | +0.58 | +1.00 | +1.00 | −0.08 | – | −0.10 |
| 12 | Poppy | +0.60 | +1.00 | +1.00 | +0.00 | +0.21 | – | +0.16 |
| 13 | Quinn | +0.60 | +0.99 | +1.00 | +1.00 | +0.10 | −0.84 | −0.62 |
| 14 | Kayle | +0.59 | +1.00 | +1.00 | +0.00 | +0.17 | +0.94 | −0.49 |
| 15 | Ashe | +0.59 | +0.38 | +0.92 | +0.90 | +0.07 | +1.00 | −0.47 |
| 16 | Xin Zhao | +0.56 | +0.72 | +0.51 | +1.00 | +0.03 | – | −0.25 |
| 17 | Taric | +0.50 | +0.43 | +0.53 | +1.00 | +0.07 | – | −0.03 |
| 18 | Aphelios | +0.49 | +0.69 | +1.00 | +0.00 | +0.02 | +1.00 | −0.65 |
| 19 | Morgana | +0.48 | +1.00 | +0.96 | −0.41 | −0.08 | +0.85 | −0.03 |
| 20 | Udyr | +0.48 | +0.95 | +0.40 | +0.50 | −0.05 | – | −0.02 |
| 21 | Zaahen | +0.46 | +0.00 | +1.00 | +1.00 | −0.12 | – | −0.37 |
| 22 | Kled | +0.46 | +1.00 | −0.13 | +1.00 | +0.04 | – | −0.19 |
| 23 | Mordekaiser | +0.43 | +0.29 | +0.68 | +0.68 | +0.05 | – | +0.08 |
| 24 | Shyvana | +0.40 | +0.50 | +1.00 | +0.00 | +0.03 | – | −0.40 |
| 25 | Kalista | +0.37 | +0.22 | +0.42 | +1.00 | +0.04 | +0.23 | −0.42 |
| 26 | Heimerdinger | +0.35 | −0.07 | +0.48 | +1.00 | +0.19 | +0.39 | −0.30 |
| 27 | Warwick | +0.35 | +0.00 | +0.51 | +1.00 | +0.08 | – | −0.45 |
| 28 | Renekton | +0.35 | +1.00 | −0.47 | +1.00 | −0.02 | – | −0.27 |
| 29 | Braum | +0.34 | +0.28 | +1.00 | +0.01 | −0.02 | – | −0.32 |
| 30 | Nocturne | +0.25 | +0.46 | +0.50 | +0.00 | +0.01 | – | −0.31 |
| 31 | Ivern | +0.24 | +0.33 | +0.33 | +0.56 | −0.21 | +0.24 | −0.56 |
| 32 | Malphite | +0.20 | +0.17 | +0.50 | +0.00 | +0.10 | – | +0.06 |
| 33 | Darius | +0.15 | −0.77 | +0.52 | +1.00 | +0.12 | – | −0.44 |
| 34 | Zac | +0.14 | +0.09 | +0.14 | +0.61 | −0.36 | – | +0.00 |
| 35 | Volibear | +0.10 | +0.00 | +0.50 | +0.00 | −0.17 | – | −0.25 |
| 36 | Lulu | +0.05 | +0.08 | +0.47 | +0.03 | +0.07 | −1.00 | +0.00 |
| 37 | Sivir | +0.05 | −0.19 | −0.01 | −0.06 | +0.05 | +1.00 | +0.05 |
| 38 | Sett | +0.05 | +0.00 | +0.20 | +0.00 | +0.02 | – | −0.22 |
| 39 | Anivia | +0.05 | +0.08 | +0.05 | +0.05 | −0.01 | +0.05 | −0.02 |
| 40 | Yasuo | +0.02 | +0.00 | +0.00 | +0.00 | +0.07 | – | +0.10 |
| 41 | Alistar | +0.00 | +0.00 | +0.00 | +0.00 | +0.05 | – | −0.07 |
| 42 | Wukong | −0.00 | +0.00 | +0.17 | +0.00 | −0.19 | – | −0.28 |
| 43 | Gwen | −0.00 | +0.00 | +0.00 | +0.00 | −0.02 | – | +0.02 |
| 44 | Bel'Veth | −0.00 | +0.00 | +0.00 | +0.00 | +0.12 | – | −0.43 |
| 45 | Tryndamere | −0.00 | +0.00 | +0.00 | +0.00 | −0.05 | – | +0.05 |
| 46 | Tahm Kench | −0.02 | +0.00 | −0.01 | −0.02 | −0.00 | – | −0.28 |
| 47 | Camille | −0.03 | +0.00 | +0.00 | +0.00 | −0.02 | – | −0.46 |
| 48 | Garen | −0.05 | +0.00 | +0.00 | +0.00 | −0.16 | – | −0.41 |
| 49 | Ornn | −0.08 | −0.07 | −0.09 | −0.17 | +0.08 | – | −0.14 |
| 50 | Corki | −0.16 | −0.53 | −0.15 | −0.01 | +0.06 | +0.00 | +0.00 |
| 51 | Cho'Gath | −0.18 | −0.61 | +0.00 | +0.00 | +0.00 | – | −0.12 |
| 52 | Ezreal | −0.19 | +0.22 | −0.53 | −0.95 | +0.04 | +0.61 | +0.08 |
| 53 | Gangplank | −0.21 | −0.69 | +0.00 | +0.00 | +0.04 | – | −0.42 |
| 54 | Kog'Maw | −0.22 | +0.00 | −0.08 | −0.50 | +0.12 | −0.98 | −0.46 |
| 55 | Graves | −0.25 | +0.00 | −0.50 | −0.50 | +0.05 | +0.00 | −0.61 |
| 56 | Shen | −0.25 | −1.00 | −0.00 | +0.08 | +0.09 | – | −0.15 |
| 57 | Ambessa | −0.25 | −1.00 | +0.00 | +0.00 | +0.09 | – | +0.16 |
| 58 | Irelia | −0.25 | −0.52 | −0.38 | +0.00 | +0.10 | – | −0.39 |
| 59 | Neeko | −0.26 | −0.37 | −0.46 | +0.13 | +0.01 | −0.62 | −0.35 |
| 60 | Lee Sin | −0.30 | +0.00 | −0.26 | −1.00 | +0.04 | – | −0.24 |
| 61 | Elise | −0.30 | +0.00 | +0.00 | −1.00 | −0.00 | −1.00 | +0.00 |
| 62 | Smolder | −0.37 | −1.00 | −0.07 | −0.43 | +0.07 | +0.00 | −0.58 |
| 63 | Kennen | −0.38 | −0.77 | +0.46 | −1.00 | +0.03 | −0.98 | −0.07 |
| 64 | Jinx | −0.40 | −0.21 | −0.21 | −1.00 | +0.06 | −0.82 | −0.43 |
| 65 | Rumble | −0.42 | −0.45 | −1.00 | +0.00 | +0.01 | – | −0.34 |
| 66 | Singed | −0.43 | −0.81 | −0.03 | −0.81 | −0.05 | – | −0.09 |
| 67 | Xayah | −0.45 | −1.00 | +0.00 | −1.00 | +0.11 | +0.00 | −0.23 |
| 68 | Twisted Fate | −0.45 | −0.98 | −0.33 | +0.00 | −0.05 | −1.00 | −0.31 |
| 69 | Pantheon | −0.49 | −0.48 | −0.48 | −1.00 | +0.10 | – | −0.34 |
| 70 | Hwei | −0.51 | −0.82 | −0.60 | −0.78 | −0.01 | +0.03 | −0.03 |
| 71 | Yone | −0.57 | −0.99 | −1.00 | +0.00 | +0.04 | – | −0.44 |
| 72 | Orianna | −0.57 | −1.00 | −1.00 | +0.17 | +0.08 | −1.00 | −0.39 |
| 73 | Gnar | −0.61 | −0.83 | −0.82 | −1.00 | +0.09 | −0.12 | +0.03 |
| 74 | Milio | −0.62 | −0.73 | −0.85 | −0.66 | +0.08 | −0.99 | +0.00 |
| 75 | Jayce | −0.62 | −0.63 | −0.82 | −1.00 | +0.11 | – | −0.27 |
| 76 | Nami | −0.64 | −0.82 | −1.00 | −0.54 | +0.05 | −0.80 | +0.00 |
| 77 | Nilah | −0.65 | −0.94 | −0.85 | −0.49 | +0.01 | – | −0.72 |
| 78 | Lucian | −0.65 | −1.00 | −0.61 | −1.00 | +0.04 | −0.56 | +0.07 |
| 79 | Zeri | −0.65 | −0.70 | −0.80 | −1.00 | +0.01 | −0.61 | −0.40 |
| 80 | Rakan | −0.66 | −1.00 | −1.00 | −0.77 | +0.09 | −0.25 | +0.10 |
| 81 | Annie | −0.66 | −0.90 | −0.78 | −0.77 | +0.10 | −1.00 | −0.13 |
| 82 | Caitlyn | −0.67 | −0.80 | −0.65 | −1.00 | +0.07 | −1.00 | −0.46 |
| 83 | Aurelion Sol | −0.67 | −1.00 | −1.00 | −1.00 | +0.27 | −0.04 | −0.23 |
| 84 | Senna | −0.68 | −0.99 | −0.99 | −0.39 | −0.02 | −0.86 | −0.43 |
| 85 | Lillia | −0.68 | −1.00 | −0.98 | −1.00 | −0.00 | +0.32 | −0.38 |
| 86 | Swain | −0.69 | −0.80 | −1.00 | −0.80 | +0.10 | −0.80 | −0.40 |
| 87 | Teemo | −0.71 | −0.60 | −0.98 | −0.99 | +0.11 | −1.00 | −0.59 |
| 88 | Varus | −0.71 | −1.00 | −1.00 | −1.00 | +0.02 | +0.00 | −0.31 |
| 89 | Kai'Sa | −0.71 | −1.00 | −0.69 | −1.00 | +0.02 | −0.64 | −0.60 |
| 90 | Rengar | −0.73 | −1.00 | −1.00 | −1.00 | +0.34 | – | −0.08 |
| 91 | Jarvan IV | −0.73 | −1.00 | −1.00 | −1.00 | +0.13 | – | +0.43 |
| 92 | Viego | −0.75 | −0.96 | −0.96 | −1.00 | +0.13 | – | −0.34 |
| 93 | Riven | −0.76 | −1.00 | −1.00 | −1.00 | +0.21 | – | −0.40 |
| 94 | Kassadin | −0.77 | −1.00 | −1.00 | −1.00 | +0.01 | – | +0.20 |
| 95 | Evelynn | −0.77 | −1.00 | −1.00 | −1.00 | +0.07 | – | +0.00 |
| 96 | Lux | −0.77 | −0.86 | −1.00 | −1.00 | +0.10 | −1.00 | −0.29 |
| 97 | Veigar | −0.77 | −0.92 | −1.00 | −1.00 | +0.07 | −1.00 | +0.04 |
| 98 | Karma | −0.77 | −1.00 | −0.77 | −0.91 | −0.12 | −1.00 | −0.49 |
| 99 | Sejuani | −0.77 | −1.00 | −1.00 | −1.00 | +0.08 | – | −0.08 |
| 100 | Diana | −0.77 | −1.00 | −1.00 | −1.00 | +0.11 | – | −0.28 |
| 101 | Zed | −0.78 | −1.00 | −1.00 | −1.00 | −0.04 | – | +0.17 |
| 102 | Samira | −0.78 | −0.83 | −1.00 | −1.00 | +0.03 | −1.00 | −0.49 |
| 103 | Brand | −0.78 | −0.97 | −0.89 | −0.99 | +0.01 | −1.00 | −0.36 |
| 104 | Lissandra | −0.78 | −1.00 | −1.00 | −1.00 | +0.13 | −1.00 | +0.00 |
| 105 | Maokai | −0.78 | −1.00 | −1.00 | −1.00 | +0.03 | – | −0.18 |
| 106 | Rek'Sai | −0.78 | −1.00 | −1.00 | −1.00 | −0.05 | – | +0.02 |
| 107 | Ziggs | −0.79 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | +0.03 |
| 108 | Kha'Zix | −0.79 | −1.00 | −1.00 | −1.00 | −0.10 | – | +0.12 |
| 109 | Azir | −0.79 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | +0.02 |
| 110 | Vex | −0.79 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | +0.04 |
| 111 | Xerath | −0.79 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | +0.02 |
| 112 | Gragas | −0.79 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | +0.03 |
| 113 | Leona | −0.79 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.28 |
| 114 | Vel'Koz | −0.79 | −1.00 | −1.00 | −1.00 | +0.15 | −1.00 | −0.34 |
| 115 | Seraphine | −0.79 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | +0.03 |
| 116 | Fizz | −0.80 | −1.00 | −1.00 | −1.00 | +0.01 | – | −0.36 |
| 117 | Amumu | −0.80 | −1.00 | −1.00 | −1.00 | −0.05 | – | −0.19 |
| 118 | Shaco | −0.80 | −1.00 | −1.00 | −1.00 | +0.01 | – | −0.37 |
| 119 | Sylas | −0.80 | −1.00 | −1.00 | −1.00 | +0.04 | – | −0.48 |
| 120 | Bard | −0.80 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | +0.00 |
| 121 | Cassiopeia | −0.80 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.12 |
| 122 | Qiyana | −0.80 | −1.00 | −1.00 | −1.00 | −0.16 | – | +0.11 |
| 123 | Vi | −0.80 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.35 |
| 124 | Akali | −0.80 | −1.00 | −1.00 | −1.00 | −0.02 | – | −0.33 |
| 125 | Nautilus | −0.80 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | −0.23 |
| 126 | Aurora | −0.80 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | −0.24 |
| 127 | Malzahar | −0.80 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.13 |
| 128 | Thresh | −0.80 | −0.95 | −0.96 | −1.00 | −0.01 | −0.99 | −0.48 |
| 129 | Fiddlesticks | −0.80 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | +0.03 |
| 130 | Hecarim | −0.80 | −1.00 | −1.00 | −1.00 | +0.07 | – | −0.67 |
| 131 | Zoe | −0.80 | −1.00 | −0.99 | −1.00 | +0.07 | −1.00 | −0.33 |
| 132 | Rell | −0.80 | −1.00 | −1.00 | −1.00 | +0.11 | −1.00 | −0.40 |
| 133 | Skarner | −0.80 | −1.00 | −1.00 | −1.00 | −0.13 | – | −0.10 |
| 134 | Mel | −0.81 | −1.00 | −1.00 | −1.00 | +0.09 | −1.00 | −0.42 |
| 135 | Rammus | −0.81 | −1.00 | −1.00 | −1.00 | −0.09 | – | −0.27 |
| 136 | Ekko | −0.81 | −1.00 | −1.00 | −1.00 | −0.14 | – | −0.13 |
| 137 | Tristana | −0.81 | −1.00 | −1.00 | −1.00 | +0.06 | −0.89 | −0.59 |
| 138 | Zyra | −0.81 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | −0.34 |
| 139 | Jhin | −0.81 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.37 |
| 140 | Karthus | −0.81 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | −0.40 |
| 141 | Kayn | −0.81 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.54 |
| 142 | Galio | −0.81 | −1.00 | −1.00 | −1.00 | +0.00 | – | −0.59 |
| 143 | Syndra | −0.81 | −1.00 | −1.00 | −1.00 | +0.08 | −1.00 | −0.45 |
| 144 | Naafiri | −0.81 | −1.00 | −1.00 | −1.00 | −0.02 | – | −0.54 |
| 145 | Kindred | −0.81 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.35 |
| 146 | Twitch | −0.81 | −1.00 | −1.00 | −1.00 | +0.08 | −1.00 | −0.47 |
| 147 | Urgot | −0.81 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | −0.39 |
| 148 | Miss Fortune | −0.81 | −1.00 | −1.00 | −1.00 | +0.09 | −1.00 | −0.52 |
| 149 | Sona | −0.81 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.38 |
| 150 | Janna | −0.81 | −1.00 | −1.00 | −1.00 | +0.09 | −1.00 | −0.52 |
| 151 | Master Yi | −0.81 | −1.00 | −1.00 | −1.00 | −0.12 | – | −0.31 |
| 152 | Blitzcrank | −0.82 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | −0.28 |
| 153 | Locke | −0.82 | −1.00 | −1.00 | −1.00 | −0.09 | – | −0.45 |
| 154 | Yunara | −0.82 | −1.00 | −0.99 | −1.00 | +0.06 | −1.00 | −0.63 |
| 155 | Katarina | −0.82 | −1.00 | −1.00 | −1.00 | −0.12 | – | −0.42 |
| 156 | Talon | −0.82 | −1.00 | −1.00 | −1.00 | −0.10 | – | −0.47 |
| 157 | Nunu & Willump | −0.82 | −1.00 | −1.00 | −1.00 | −0.13 | – | −0.39 |
| 158 | Nidalee | −0.82 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | −0.51 |
| 159 | Akshan | −0.82 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.54 |
| 160 | Draven | −0.82 | −1.00 | −1.00 | −1.00 | −0.02 | −1.00 | −0.41 |
| 161 | Zilean | −0.82 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −0.53 |
| 162 | Soraka | −0.82 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | −0.41 |
| 163 | Ryze | −0.83 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.63 |
| 164 | Viktor | −0.83 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | −0.52 |
| 165 | LeBlanc | −0.83 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | −0.54 |
| 166 | Ahri | −0.83 | −1.00 | −1.00 | −1.00 | −0.19 | −1.00 | +0.00 |
| 167 | Taliyah | −0.83 | −1.00 | −1.00 | −1.00 | −0.13 | −1.00 | −0.23 |
| 168 | Vladimir | −0.84 | −1.00 | −1.00 | −1.00 | −0.17 | −1.00 | −0.31 |
| 169 | Yuumi | −0.84 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | −0.81 |
| 170 | Briar | −0.86 | −1.00 | −1.00 | −1.00 | −0.27 | – | −0.62 |
| 171 | Renata Glasc | −0.87 | −1.00 | −1.00 | −1.00 | −0.16 | −1.00 | −0.95 |
| 172 | Pyke | −0.89 | −1.00 | −1.00 | −1.00 | −0.39 | −1.00 | −0.57 |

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

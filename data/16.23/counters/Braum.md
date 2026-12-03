# Counters to Braum (patch 26.23)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Braum: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Braum wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Braum --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Nasus | +0.86 | +1.00 | +1.00 | +1.00 | +0.12 | +1.00 | +0.91 |
| 2 | Trundle | +0.85 | +1.00 | +1.00 | +1.00 | −0.00 | +1.00 | +0.91 |
| 3 | Vayne | +0.84 | +1.00 | +1.00 | +1.00 | +0.07 | +1.00 | +0.66 |
| 4 | Shyvana | +0.82 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | +0.34 |
| 5 | Yorick | +0.82 | +1.00 | +1.00 | +1.00 | +0.01 | – | +0.76 |
| 6 | Olaf | +0.82 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | +0.28 |
| 7 | Poppy | +0.82 | +1.00 | +1.00 | +1.00 | +0.17 | – | +0.24 |
| 8 | Ashe | +0.82 | +1.00 | +1.00 | +1.00 | +0.07 | +1.00 | +0.13 |
| 9 | Kalista | +0.82 | +1.00 | +1.00 | +1.00 | +0.12 | +1.00 | −0.03 |
| 10 | Tryndamere | +0.81 | +1.00 | +1.00 | +1.00 | +0.00 | – | +0.56 |
| 11 | Sivir | +0.80 | +1.00 | +1.00 | +1.00 | +0.03 | +1.00 | −0.06 |
| 12 | Volibear | +0.80 | +1.00 | +1.00 | +1.00 | +0.06 | – | +0.24 |
| 13 | Twisted Fate | +0.80 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | −0.11 |
| 14 | Darius | +0.80 | +1.00 | +1.00 | +1.00 | +0.08 | – | +0.08 |
| 15 | Kled | +0.79 | +1.00 | +1.00 | +1.00 | +0.02 | – | +0.12 |
| 16 | Zaahen | +0.78 | +1.00 | +1.00 | +1.00 | +0.05 | – | −0.06 |
| 17 | Ivern | +0.78 | +1.00 | +0.92 | +1.00 | +0.03 | +0.99 | −0.12 |
| 18 | Dr. Mundo | +0.78 | +1.00 | +1.00 | +1.00 | −0.05 | – | +0.12 |
| 19 | Zac | +0.77 | +1.00 | +1.00 | +1.00 | −0.11 | – | +0.11 |
| 20 | Aatrox | +0.77 | +1.00 | +0.99 | +1.00 | +0.10 | – | −0.45 |
| 21 | Jinx | +0.74 | +0.94 | +0.97 | +0.88 | +0.04 | +0.94 | −0.26 |
| 22 | Jax | +0.72 | +1.00 | +1.00 | +1.00 | +0.02 | +0.04 | +0.20 |
| 23 | Corki | +0.70 | +1.00 | +1.00 | +0.50 | +0.02 | +1.00 | −0.05 |
| 24 | Lulu | +0.68 | +1.00 | +0.52 | +1.00 | +0.05 | +0.94 | −0.03 |
| 25 | Neeko | +0.66 | +1.00 | +0.80 | +0.58 | +0.04 | +0.92 | +0.01 |
| 26 | Morgana | +0.65 | +0.76 | +0.85 | +0.70 | +0.04 | +1.00 | +0.06 |
| 27 | Fiora | +0.64 | +0.27 | +1.00 | +1.00 | +0.11 | – | +0.89 |
| 28 | Quinn | +0.59 | +1.00 | +1.00 | +1.00 | +0.04 | −1.00 | −0.41 |
| 29 | Karma | +0.47 | +0.97 | +0.93 | −0.48 | +0.06 | +1.00 | −0.27 |
| 30 | Aphelios | +0.46 | +1.00 | +1.00 | +0.04 | +0.05 | −0.29 | −0.41 |
| 31 | Senna | +0.46 | +0.81 | +0.95 | −0.13 | +0.04 | +0.36 | +0.04 |
| 32 | Kayle | +0.44 | +0.97 | +0.91 | −0.68 | +0.04 | +1.00 | −0.09 |
| 33 | Kog'Maw | +0.41 | +1.00 | +1.00 | −0.97 | +0.05 | +1.00 | −0.03 |
| 34 | Gangplank | +0.38 | +1.00 | +1.00 | −1.00 | +0.10 | – | +0.53 |
| 35 | Udyr | +0.36 | −0.45 | +1.00 | +0.43 | +0.02 | +1.00 | +0.66 |
| 36 | Ezreal | +0.36 | +1.00 | +0.82 | −0.98 | +0.01 | +1.00 | +0.00 |
| 37 | Zeri | +0.36 | +0.75 | +1.00 | −1.00 | +0.04 | +1.00 | +0.25 |
| 38 | Orianna | +0.30 | +1.00 | +1.00 | −0.50 | +0.03 | −1.00 | −0.06 |
| 39 | Taric | +0.29 | +0.33 | +0.38 | +0.41 | +0.00 | – | +0.05 |
| 40 | Bel'Veth | +0.22 | +1.00 | −1.00 | +1.00 | +0.16 | – | −0.43 |
| 41 | Gnar | +0.21 | −0.36 | −0.05 | +1.00 | +0.03 | +1.00 | +0.25 |
| 42 | Hwei | +0.17 | +0.26 | +0.16 | −0.20 | +0.08 | +1.00 | −0.06 |
| 43 | Heimerdinger | +0.10 | −0.09 | −0.09 | +0.82 | +0.04 | −0.33 | +0.08 |
| 44 | Mordekaiser | +0.06 | +0.61 | +0.11 | −0.73 | +0.05 | – | +0.15 |
| 45 | Singed | +0.03 | −0.01 | +0.06 | +0.07 | −0.01 | – | +0.01 |
| 46 | Anivia | +0.02 | +0.02 | −0.01 | +0.07 | −0.08 | +0.05 | +0.22 |
| 47 | Maokai | −0.01 | +0.01 | −0.07 | +0.01 | +0.07 | – | −0.13 |
| 48 | Annie | −0.02 | −0.59 | +0.30 | +0.22 | +0.03 | −0.01 | +0.10 |
| 49 | Tahm Kench | −0.02 | −0.04 | −0.05 | −0.08 | +0.10 | – | +0.01 |
| 50 | Aurora | −0.09 | −0.88 | +0.87 | −1.00 | +0.06 | +1.00 | +0.21 |
| 51 | Lux | −0.10 | +0.11 | +0.14 | −0.93 | +0.05 | +0.20 | −0.15 |
| 52 | Rumble | −0.14 | +0.87 | −0.60 | −1.00 | +0.04 | – | +0.12 |
| 53 | Zyra | −0.19 | −0.14 | −0.06 | −0.51 | +0.02 | −0.33 | −0.08 |
| 54 | Vel'Koz | −0.21 | +0.05 | +0.17 | −0.91 | +0.10 | −0.88 | −0.09 |
| 55 | Miss Fortune | −0.25 | +0.59 | −0.39 | −1.00 | +0.02 | −1.00 | −0.06 |
| 56 | Bard | −0.25 | −0.45 | −0.24 | −0.51 | +0.03 | +0.21 | −0.06 |
| 57 | Syndra | −0.26 | −0.84 | +0.00 | −0.20 | +0.06 | −0.21 | +0.01 |
| 58 | Teemo | −0.27 | −1.00 | +1.00 | −0.91 | +0.02 | −0.99 | +0.18 |
| 59 | Illaoi | −0.27 | +0.57 | −0.95 | −1.00 | +0.08 | +0.23 | −0.25 |
| 60 | Shen | −0.27 | −1.00 | +0.01 | +0.01 | +0.00 | – | −0.04 |
| 61 | Soraka | −0.27 | −0.11 | −0.07 | −0.79 | +0.02 | −0.67 | −0.15 |
| 62 | Nocturne | −0.29 | −0.99 | −0.99 | +1.00 | +0.01 | – | +0.57 |
| 63 | Azir | −0.30 | +0.79 | −1.00 | −1.00 | +0.04 | −0.58 | +0.18 |
| 64 | Yasuo | −0.30 | −1.00 | −1.00 | +1.00 | +0.04 | – | +0.51 |
| 65 | Smolder | −0.32 | −0.43 | −0.31 | −0.95 | +0.14 | +0.57 | −0.32 |
| 66 | Nami | −0.33 | −0.00 | −0.77 | −0.62 | +0.02 | −0.04 | −0.12 |
| 67 | Ornn | −0.33 | −0.26 | −0.19 | −1.00 | +0.14 | – | −0.04 |
| 68 | Sion | −0.34 | −1.00 | −0.28 | −0.01 | +0.02 | – | +0.32 |
| 69 | Varus | −0.35 | −0.42 | +0.08 | −1.00 | +0.02 | −0.84 | +0.24 |
| 70 | Brand | −0.36 | −0.02 | −0.54 | −0.83 | +0.02 | −0.44 | −0.24 |
| 71 | Jhin | −0.37 | +0.49 | −0.98 | −0.98 | +0.01 | −0.45 | −0.23 |
| 72 | Milio | −0.40 | −0.35 | −0.19 | −1.00 | +0.08 | −0.75 | −0.08 |
| 73 | Lucian | −0.43 | −0.48 | −0.92 | −1.00 | +0.06 | +1.00 | +0.20 |
| 74 | Mel | −0.44 | −1.00 | +0.34 | −0.97 | +0.06 | −0.96 | +0.11 |
| 75 | Cho'Gath | −0.47 | −0.76 | −0.10 | −0.96 | +0.03 | – | −0.33 |
| 76 | Lissandra | −0.47 | −0.99 | −0.67 | −0.43 | +0.05 | +0.09 | +0.28 |
| 77 | Lillia | −0.50 | −0.91 | −1.00 | −0.73 | +0.06 | +1.00 | +0.40 |
| 78 | Elise | −0.51 | −1.00 | +0.13 | −1.00 | +0.02 | −0.91 | −0.03 |
| 79 | Wukong | −0.53 | −1.00 | −1.00 | +0.00 | +0.04 | – | +0.40 |
| 80 | Veigar | −0.53 | −0.86 | −0.51 | −0.70 | +0.03 | −0.51 | −0.04 |
| 81 | Nilah | −0.53 | −1.00 | −0.03 | −1.00 | +0.12 | −1.00 | +0.11 |
| 82 | Master Yi | −0.54 | −1.00 | −1.00 | −1.00 | +0.09 | +1.00 | +0.98 |
| 83 | Malphite | −0.54 | −1.00 | −1.00 | +0.00 | +0.03 | – | +0.11 |
| 84 | Irelia | −0.56 | −0.97 | −0.96 | −0.12 | +0.05 | – | −0.04 |
| 85 | Zilean | −0.62 | −1.00 | −1.00 | −0.89 | +0.03 | +0.38 | +0.23 |
| 86 | Zoe | −0.63 | −0.69 | −0.72 | −1.00 | +0.01 | −0.69 | −0.17 |
| 87 | Xayah | −0.67 | −0.97 | −0.54 | −1.00 | +0.07 | −1.00 | −0.10 |
| 88 | Caitlyn | −0.67 | −0.73 | −0.86 | −1.00 | +0.04 | −0.58 | −0.41 |
| 89 | Aurelion Sol | −0.68 | −1.00 | −1.00 | −1.00 | +0.30 | −0.15 | −0.24 |
| 90 | Rengar | −0.69 | −1.00 | −1.00 | −1.00 | +0.48 | – | +0.07 |
| 91 | Yunara | −0.71 | −0.71 | −0.94 | −0.99 | +0.05 | −0.90 | −0.28 |
| 92 | Kennen | −0.71 | −1.00 | −1.00 | −1.00 | +0.07 | −0.24 | +0.09 |
| 93 | Tristana | −0.72 | −1.00 | −1.00 | −1.00 | +0.07 | −0.28 | +0.01 |
| 94 | Gwen | −0.72 | −0.96 | −1.00 | −1.00 | +0.10 | – | +0.49 |
| 95 | Riven | −0.73 | −1.00 | −1.00 | −0.96 | +0.22 | – | +0.07 |
| 96 | K'Sante | −0.73 | −1.00 | −1.00 | −1.00 | +0.16 | – | +0.32 |
| 97 | Ambessa | −0.74 | −1.00 | −1.00 | −1.00 | +0.15 | – | +0.28 |
| 98 | Sylas | −0.74 | −1.00 | −1.00 | −1.00 | +0.17 | – | +0.19 |
| 99 | Gragas | −0.74 | −1.00 | −1.00 | −1.00 | +0.18 | – | +0.15 |
| 100 | Jarvan IV | −0.74 | −1.00 | −1.00 | −1.00 | +0.09 | – | +0.41 |
| 101 | Jayce | −0.74 | −1.00 | −1.00 | −1.00 | +0.10 | – | +0.33 |
| 102 | Camille | −0.74 | −1.00 | −0.99 | −0.99 | +0.02 | – | +0.45 |
| 103 | Zed | −0.75 | −1.00 | −1.00 | −1.00 | +0.00 | – | +0.55 |
| 104 | Pantheon | −0.75 | −1.00 | −1.00 | −1.00 | +0.17 | – | −0.02 |
| 105 | Kassadin | −0.75 | −1.00 | −1.00 | −1.00 | +0.03 | – | +0.41 |
| 106 | Evelynn | −0.75 | −1.00 | −1.00 | −1.00 | +0.13 | – | +0.08 |
| 107 | Viktor | −0.76 | −0.99 | −1.00 | −0.99 | +0.01 | −0.64 | +0.08 |
| 108 | Sejuani | −0.76 | −1.00 | −1.00 | −1.00 | +0.05 | – | +0.26 |
| 109 | Sett | −0.76 | −1.00 | −0.95 | −1.00 | +0.07 | – | −0.05 |
| 110 | Rammus | −0.76 | −1.00 | −1.00 | −1.00 | +0.08 | – | +0.12 |
| 111 | Skarner | −0.76 | −1.00 | −1.00 | −1.00 | +0.10 | – | +0.02 |
| 112 | Lee Sin | −0.76 | −1.00 | −1.00 | −1.00 | +0.08 | – | +0.07 |
| 113 | Fizz | −0.76 | −1.00 | −1.00 | −1.00 | +0.08 | – | +0.06 |
| 114 | Nautilus | −0.76 | −1.00 | −1.00 | −1.00 | +0.08 | – | +0.05 |
| 115 | Hecarim | −0.76 | −1.00 | −1.00 | −1.00 | +0.10 | – | −0.01 |
| 116 | Naafiri | −0.76 | −1.00 | −1.00 | −1.00 | +0.03 | – | +0.18 |
| 117 | Amumu | −0.76 | −1.00 | −1.00 | −1.00 | +0.02 | – | +0.21 |
| 118 | Shaco | −0.76 | −1.00 | −1.00 | −1.00 | +0.08 | – | +0.01 |
| 119 | Alistar | −0.77 | −1.00 | −1.00 | −1.00 | +0.06 | – | +0.05 |
| 120 | Galio | −0.77 | −1.00 | −1.00 | −1.00 | +0.09 | – | −0.05 |
| 121 | Garen | −0.77 | −1.00 | −1.00 | −1.00 | +0.12 | – | −0.17 |
| 122 | Rek'Sai | −0.77 | −1.00 | −1.00 | −1.00 | +0.03 | – | +0.08 |
| 123 | Vi | −0.77 | −1.00 | −1.00 | −1.00 | +0.04 | – | +0.04 |
| 124 | Swain | −0.77 | −0.95 | −0.99 | −1.00 | +0.08 | −0.95 | −0.04 |
| 125 | Qiyana | −0.77 | −1.00 | −1.00 | −1.00 | +0.01 | – | +0.10 |
| 126 | Viego | −0.77 | −1.00 | −1.00 | −1.00 | +0.10 | – | −0.18 |
| 127 | Leona | −0.77 | −1.00 | −1.00 | −1.00 | −0.00 | – | +0.12 |
| 128 | Yone | −0.77 | −1.00 | −1.00 | −1.00 | +0.07 | – | −0.11 |
| 129 | Vex | −0.77 | −0.97 | −0.95 | −1.00 | +0.01 | −1.00 | +0.12 |
| 130 | Nunu & Willump | −0.77 | −1.00 | −1.00 | −1.00 | +0.06 | – | −0.08 |
| 131 | Warwick | −0.77 | −1.00 | −1.00 | −1.00 | +0.03 | – | −0.04 |
| 132 | Diana | −0.77 | −1.00 | −1.00 | −1.00 | +0.07 | – | −0.13 |
| 133 | Kha'Zix | −0.77 | −1.00 | −1.00 | −1.00 | −0.08 | – | +0.29 |
| 134 | Twitch | −0.78 | −0.99 | −0.98 | −1.00 | +0.09 | −0.84 | −0.28 |
| 135 | Ahri | −0.78 | −1.00 | −1.00 | −0.97 | +0.03 | −0.95 | +0.17 |
| 136 | Xin Zhao | −0.78 | −1.00 | −1.00 | −1.00 | +0.03 | – | −0.11 |
| 137 | Renekton | −0.78 | −1.00 | −1.00 | −1.00 | +0.00 | – | −0.02 |
| 138 | Akali | −0.78 | −1.00 | −1.00 | −1.00 | +0.00 | – | −0.03 |
| 139 | Locke | −0.78 | −1.00 | −1.00 | −1.00 | +0.02 | – | −0.08 |
| 140 | Rakan | −0.78 | −1.00 | −1.00 | −1.00 | +0.02 | −0.94 | +0.24 |
| 141 | Kayn | −0.78 | −1.00 | −1.00 | −1.00 | +0.01 | – | −0.07 |
| 142 | Malzahar | −0.78 | −1.00 | −1.00 | −0.91 | +0.05 | −1.00 | −0.10 |
| 143 | Pyke | −0.78 | −1.00 | −1.00 | −1.00 | +0.00 | – | −0.06 |
| 144 | Taliyah | −0.78 | −1.00 | −1.00 | −1.00 | +0.08 | −1.00 | +0.07 |
| 145 | Kindred | −0.79 | −1.00 | −1.00 | −1.00 | +0.09 | −1.00 | +0.01 |
| 146 | Blitzcrank | −0.79 | −1.00 | −1.00 | −1.00 | +0.05 | – | −0.27 |
| 147 | Cassiopeia | −0.79 | −1.00 | −1.00 | −1.00 | +0.08 | −1.00 | +0.02 |
| 148 | Briar | −0.79 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.16 |
| 149 | Fiddlesticks | −0.79 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | +0.11 |
| 150 | Karthus | −0.79 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | −0.02 |
| 151 | Ziggs | −0.79 | −1.00 | −1.00 | −1.00 | +0.05 | −0.99 | +0.01 |
| 152 | Samira | −0.79 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | +0.07 |
| 153 | Urgot | −0.80 | −1.00 | −1.00 | −1.00 | +0.10 | −1.00 | −0.20 |
| 154 | Sona | −0.80 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | +0.02 |
| 155 | Xerath | −0.80 | −1.00 | −1.00 | −1.00 | +0.03 | −0.99 | −0.11 |
| 156 | Thresh | −0.80 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | −0.16 |
| 157 | Rell | −0.80 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | −0.20 |
| 158 | Talon | −0.80 | −1.00 | −1.00 | −1.00 | −0.03 | – | −0.33 |
| 159 | Katarina | −0.80 | −1.00 | −1.00 | −1.00 | −0.10 | – | −0.15 |
| 160 | Akshan | −0.80 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | −0.19 |
| 161 | Janna | −0.80 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.16 |
| 162 | Yuumi | −0.81 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | −0.15 |
| 163 | Draven | −0.81 | −1.00 | −0.99 | −1.00 | +0.03 | −1.00 | −0.23 |
| 164 | Ekko | −0.81 | −1.00 | −1.00 | −1.00 | −0.08 | – | −0.29 |
| 165 | Graves | −0.81 | −1.00 | −1.00 | −1.00 | +0.11 | −1.00 | −0.52 |
| 166 | Kai'Sa | −0.81 | −1.00 | −1.00 | −1.00 | +0.04 | −0.99 | −0.40 |
| 167 | Seraphine | −0.81 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | −0.33 |
| 168 | LeBlanc | −0.82 | −1.00 | −1.00 | −1.00 | +0.00 | −1.00 | −0.36 |
| 169 | Nidalee | −0.82 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −0.45 |
| 170 | Vladimir | −0.82 | −1.00 | −1.00 | −1.00 | −0.09 | −1.00 | −0.20 |
| 171 | Ryze | −0.82 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.57 |
| 172 | Renata Glasc | −0.84 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.84 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Braum's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Braum's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Braum` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Camille (net +0.84)

- **0.80** untargetable: The Hextech Ultimatum makes Camille untargetable, dodging Braum's Glacial Fissure. Untargetable for 0.5 s; Glacial Fissure takes 1.36 s to land, enough to react. (Camille R The Hextech Ultimatum → Braum R Glacial Fissure)
- **0.08** cc immunity: The Hextech Ultimatum is displacement immune, ignoring Braum's Glacial Fissure (airborne) during it. Only during The Hextech Ultimatum (0.5 s). (Camille R The Hextech Ultimatum → Braum R Glacial Fissure)

#### 2. Alistar (net +0.76)

- **0.64** cleanse: Unbreakable Will cleanses Braum's Glacial Fissure (airborne, slow) after it lands. 80 s cooldown; usable while crowd controlled. (Alistar R Unbreakable Will → Braum R Glacial Fissure)
- **0.21** cleanse: Unbreakable Will cleanses Braum's Concussive Blows (stun) after it lands. 80 s cooldown; usable while crowd controlled. (Alistar R Unbreakable Will → Braum I Concussive Blows)
- **0.04** cleanse: Unbreakable Will cleanses Braum's Winter's Bite (slow) after it lands. 80 s cooldown; usable while crowd controlled. (Alistar R Unbreakable Will → Braum Q Winter's Bite)

#### 3. Udyr (net +0.72)

- **0.80** cc immunity: Blazing Stampede makes Udyr immune to Braum's Glacial Fissure (airborne, slow). Immune for 1.5 s, long enough to use ahead of Glacial Fissure. (Udyr E Blazing Stampede → Braum R Glacial Fissure)
- **0.55** cc immunity: Blazing Stampede makes Udyr immune to Braum's Concussive Blows (stun). Immune for 1.5 s, long enough to use ahead of Concussive Blows. (Udyr E Blazing Stampede → Braum I Concussive Blows)
- **0.11** cc immunity: Blazing Stampede makes Udyr immune to Braum's Winter's Bite (slow). Immune for 1.5 s, long enough to use ahead of Winter's Bite. (Udyr E Blazing Stampede → Braum Q Winter's Bite)
- Watch out: Unbreakable blocks Udyr's Wilding Claw, a projectile.

#### 4. Olaf (net +0.71)

- **0.80** cc immunity: Ragnarok makes Olaf immune to Braum's Glacial Fissure (airborne, slow). Immune for 3 s, long enough to use ahead of Glacial Fissure. (Olaf R Ragnarok → Braum R Glacial Fissure)
- **0.26** cc immunity: Ragnarok makes Olaf immune to Braum's Concussive Blows (stun). Immune for 3 s, long enough to use ahead of Concussive Blows. (Olaf R Ragnarok → Braum I Concussive Blows)
- **0.05** cc immunity: Ragnarok makes Olaf immune to Braum's Winter's Bite (slow). Immune for 3 s, long enough to use ahead of Winter's Bite. (Olaf R Ragnarok → Braum Q Winter's Bite)
- Watch out: Unbreakable blocks part of Olaf's Undertow, a projectile.

#### 5. Master Yi (net +0.69)

- **0.80** untargetable: Alpha Strike makes Master Yi untargetable, dodging Braum's Glacial Fissure. Untargetable for ?; Glacial Fissure takes 1.36 s to land, enough to react. (Master Yi Q Alpha Strike → Braum R Glacial Fissure)
- **0.16** cleanse: Highlander cleanses Braum's Glacial Fissure (slow) after it lands. 85 s cooldown; usable while crowd controlled. Doesn't remove airborne. (Master Yi R Highlander → Braum R Glacial Fissure)
- **0.09** cc immunity: Highlander makes Master Yi immune to Braum's Glacial Fissure (slow). Highlander lasts 7 s on a 85 s cooldown. (Master Yi R Highlander → Braum R Glacial Fissure)
- Watch out: Concussive Blows's stun interrupts Master Yi's Meditate (normal channel).

#### 6. Yasuo (net +0.66)

- **0.80** projectile block: Wind Wall blocks Braum's Glacial Fissure, a projectile. Wind Wall for 4 s, long enough to use ahead of Glacial Fissure. (Yasuo W Wind Wall → Braum R Glacial Fissure)
- **0.28** projectile block: Wind Wall blocks Braum's Winter's Bite, a projectile. Wind Wall for 4 s, long enough to use ahead of Winter's Bite. (Yasuo W Wind Wall → Braum Q Winter's Bite)
- Watch out: Unbreakable blocks part of Yasuo's Steel Tempest, a projectile.

#### 7. Samira (net +0.53)

- **0.80** projectile block: Blade Whirl blocks Braum's Glacial Fissure, a projectile. Blade Whirl for 0.75 s; Glacial Fissure takes 1.36 s to land, enough to react. (Samira W Blade Whirl → Braum R Glacial Fissure)
- **0.30** range: Samira's basic attacks reach 375 units farther than Braum's (500 vs 125 attack range). Braum closes the gap with Stand Behind Me. (Samira basic attacks → Braum basic attacks)
- **0.25** projectile block: Blade Whirl blocks Braum's Winter's Bite, a projectile. Blade Whirl for 0.75 s; Winter's Bite takes 0.87 s to land, enough to react. (Samira W Blade Whirl → Braum Q Winter's Bite)
- Watch out: Unbreakable blocks Samira's basic attacks, which are projectiles.

#### 8. Sion (net +0.51)

- **0.80** cc immunity: Unstoppable Onslaught makes Sion immune to Braum's Glacial Fissure (airborne, slow). Immune for 8 s, long enough to use ahead of Glacial Fissure. (Sion R Unstoppable Onslaught → Braum R Glacial Fissure)
- **0.28** cc immunity: Unstoppable Onslaught makes Sion immune to Braum's Concussive Blows (stun). Immune for 8 s, long enough to use ahead of Concussive Blows. (Sion R Unstoppable Onslaught → Braum I Concussive Blows)
- **0.05** cc immunity: Unstoppable Onslaught makes Sion immune to Braum's Winter's Bite (slow). Immune for 8 s, long enough to use ahead of Winter's Bite. (Sion R Unstoppable Onslaught → Braum Q Winter's Bite)
- Watch out: Unbreakable blocks part of Sion's Roar of the Slayer, a projectile.

#### 9. Gangplank (net +0.51)

- **0.64** cleanse: Remove Scurvy cleanses Braum's Glacial Fissure (airborne, slow) after it lands. 14 s cooldown; usable while crowd controlled. (Gangplank W Remove Scurvy → Braum R Glacial Fissure)
- **0.36** cleanse: Remove Scurvy cleanses Braum's Concussive Blows (stun) after it lands. 14 s cooldown; usable while crowd controlled. (Gangplank W Remove Scurvy → Braum I Concussive Blows)
- **0.06** cleanse: Remove Scurvy cleanses Braum's Winter's Bite (slow) after it lands. 14 s cooldown; usable while crowd controlled. (Gangplank W Remove Scurvy → Braum Q Winter's Bite)
- Watch out: Unbreakable blocks Gangplank's Parrrley, a projectile.

#### 10. Aurora (net +0.50)

- **0.80** untargetable: Between Worlds makes Aurora untargetable, dodging Braum's Glacial Fissure. Untargetable for 0.4 s; Glacial Fissure takes 1.36 s to land, enough to react. Does not destroy inbound projectiles. (Aurora R Between Worlds → Braum R Glacial Fissure)
- **0.29** range: Aurora's basic attacks reach 425 units farther than Braum's (550 vs 125 attack range). Braum closes the gap with Stand Behind Me. (Aurora basic attacks → Braum basic attacks)
- **0.08** cc immunity: Between Worlds is displacement immune, ignoring Braum's Glacial Fissure (airborne) during it. Only during Between Worlds (0.4 s). (Aurora R Between Worlds → Braum R Glacial Fissure)
- Watch out: Unbreakable blocks Aurora's Twofold Hex, a projectile.

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Camille | +0.84 | 0.84 | 0.00 |  |
| 2 | Alistar | +0.76 | 0.76 | 0.00 |  |
| 3 | Udyr | +0.72 | 1.10 | 0.38 |  |
| 4 | Olaf | +0.71 | 0.94 | 0.23 |  |
| 5 | Master Yi | +0.69 | 1.02 | 0.33 |  |
| 6 | Yasuo | +0.66 | 0.94 | 0.28 | projectile block (Wind Wall) |
| 7 | Samira | +0.53 | 1.23 | 0.70 | projectile block (Blade Whirl) |
| 8 | Sion | +0.51 | 0.95 | 0.44 |  |
| 9 | Gangplank | +0.51 | 0.84 | 0.33 |  |
| 10 | Aurora | +0.50 | 1.13 | 0.63 |  |
| 11 | Fiora | +0.49 | 0.94 | 0.45 |  |
| 12 | Nocturne | +0.43 | 0.88 | 0.45 |  |
| 13 | Nilah | +0.43 | 0.43 | 0.00 |  |
| 14 | Zed | +0.42 | 0.80 | 0.38 |  |
| 15 | Bard | +0.41 | 1.16 | 0.75 |  |
| 16 | Evelynn | +0.41 | 0.80 | 0.39 |  |
| 17 | Fizz | +0.40 | 0.80 | 0.40 |  |
| 18 | Xin Zhao | +0.40 | 0.40 | 0.00 |  |
| 19 | Rek'Sai | +0.39 | 0.84 | 0.45 |  |
| 20 | Garen | +0.37 | 0.37 | 0.00 |  |
| 21 | Morgana | +0.35 | 1.22 | 0.87 |  |
| 22 | Shaco | +0.35 | 0.80 | 0.45 |  |
| 23 | Jax | +0.35 | 0.35 | 0.00 |  |
| 24 | Sivir | +0.34 | 1.27 | 0.93 |  |
| 25 | Vladimir | +0.34 | 0.98 | 0.64 |  |
| 26 | Nasus | +0.33 | 0.33 | 0.00 |  |
| 27 | Lissandra | +0.26 | 1.11 | 0.85 |  |
| 28 | Kalista | +0.26 | 1.01 | 0.75 |  |
| 29 | Gwen | +0.25 | 0.80 | 0.55 |  |
| 30 | Zaahen | +0.24 | 0.94 | 0.70 |  |
| 31 | Rengar | +0.18 | 0.88 | 0.70 |  |
| 32 | Mel | +0.13 | 1.20 | 1.07 | projectile block (Rebuttal) |
| 33 | Xayah | +0.11 | 1.18 | 1.07 |  |
| 34 | Jarvan IV | +0.08 | 0.08 | 0.00 |  |
| 35 | Mordekaiser | +0.08 | 0.08 | 0.00 |  |
| 36 | Sett | +0.08 | 0.08 | 0.00 |  |
| 37 | Volibear | +0.08 | 0.08 | 0.00 |  |
| 38 | Zeri | +0.06 | 0.44 | 0.38 |  |
| 39 | Ambessa | 0.00 | 0.00 | 0.00 |  |
| 40 | Bel'Veth | 0.00 | 0.00 | 0.00 |  |
| 41 | Darius | 0.00 | 0.00 | 0.00 |  |
| 42 | Wukong | 0.00 | 0.00 | 0.00 |  |
| 43 | Rell | 0.00 | 0.00 | 0.00 |  |
| 44 | Renekton | 0.00 | 0.00 | 0.00 |  |
| 45 | Taric | 0.00 | 0.00 | 0.00 |  |
| 46 | Trundle | 0.00 | 0.00 | 0.00 |  |
| 47 | Tryndamere | 0.00 | 0.00 | 0.00 |  |
| 48 | Kayn | -0.05 | 0.80 | 0.85 |  |
| 49 | Kayle | -0.06 | 0.76 | 0.82 |  |
| 50 | Singed | -0.06 | 0.39 | 0.45 |  |
| 51 | Cassiopeia | -0.07 | 0.60 | 0.67 |  |
| 52 | Warwick | -0.08 | 1.07 | 1.15 |  |
| 53 | Viktor | -0.09 | 0.63 | 0.72 |  |
| 54 | Yone | -0.09 | 0.26 | 0.35 |  |
| 55 | Kled | -0.10 | 1.03 | 1.13 |  |
| 56 | Rammus | -0.10 | 0.32 | 0.42 |  |
| 57 | Malzahar | -0.11 | 0.95 | 1.06 |  |
| 58 | K'Sante | -0.11 | 0.16 | 0.27 |  |
| 59 | Teemo | -0.14 | 0.77 | 0.91 | blind (Blinding Dart) |
| 60 | Illaoi | -0.15 | 0.08 | 0.23 |  |
| 61 | Malphite | -0.16 | 0.29 | 0.45 |  |
| 62 | Lulu | -0.17 | 0.66 | 0.83 |  |
| 63 | Nidalee | -0.19 | 0.30 | 0.49 |  |
| 64 | Azir | -0.23 | 0.27 | 0.50 |  |
| 65 | Aurelion Sol | -0.23 | 0.22 | 0.45 |  |
| 66 | Jinx | -0.26 | 0.64 | 0.90 |  |
| 67 | Milio | -0.27 | 0.70 | 0.97 |  |
| 68 | Jayce | -0.27 | 0.30 | 0.57 |  |
| 69 | Veigar | -0.29 | 0.54 | 0.83 |  |
| 70 | Rakan | -0.29 | 0.13 | 0.42 |  |
| 71 | Soraka | -0.30 | 0.27 | 0.57 |  |
| 72 | Kennen | -0.32 | 0.29 | 0.61 |  |
| 73 | Skarner | -0.32 | 0.13 | 0.45 |  |
| 74 | Annie | -0.33 | 0.22 | 0.55 |  |
| 75 | Shyvana | -0.37 | 0.08 | 0.45 |  |
| 76 | Maokai | -0.38 | 0.80 | 1.18 |  |
| 77 | Lee Sin | -0.38 | 0.00 | 0.38 |  |
| 78 | Rumble | -0.38 | 0.00 | 0.38 |  |
| 79 | Cho'Gath | -0.39 | 0.00 | 0.39 |  |
| 80 | Dr. Mundo | -0.39 | 0.00 | 0.39 |  |
| 81 | Twitch | -0.40 | 0.43 | 0.83 |  |
| 82 | Gnar | -0.41 | 0.33 | 0.74 |  |
| 83 | Orianna | -0.41 | 0.27 | 0.68 |  |
| 84 | Ekko | -0.42 | 0.00 | 0.42 |  |
| 85 | Kassadin | -0.42 | 0.00 | 0.42 |  |
| 86 | Vex | -0.44 | 0.63 | 1.07 |  |
| 87 | Aphelios | -0.45 | 0.49 | 0.94 |  |
| 88 | Aatrox | -0.45 | 0.00 | 0.45 |  |
| 89 | Yorick | -0.45 | 0.00 | 0.45 |  |
| 90 | Kai'Sa | -0.48 | 0.38 | 0.86 |  |
| 91 | Yunara | -0.48 | 0.36 | 0.84 |  |
| 92 | Karma | -0.48 | 0.22 | 0.70 |  |
| 93 | Kog'Maw | -0.49 | 0.27 | 0.76 |  |
| 94 | LeBlanc | -0.50 | 0.22 | 0.72 |  |
| 95 | Vi | -0.52 | 0.08 | 0.60 |  |
| 96 | Locke | -0.52 | 0.00 | 0.52 |  |
| 97 | Riven | -0.55 | 0.00 | 0.55 |  |
| 98 | Corki | -0.56 | 0.32 | 0.88 |  |
| 99 | Vayne | -0.57 | 0.43 | 1.00 |  |
| 100 | Syndra | -0.58 | 0.22 | 0.80 |  |
| 101 | Smolder | -0.61 | 0.32 | 0.93 |  |
| 102 | Zilean | -0.61 | 0.32 | 0.93 |  |
| 103 | Elise | -0.63 | 0.32 | 0.95 |  |
| 104 | Zyra | -0.63 | 0.24 | 0.87 |  |
| 105 | Yuumi | -0.64 | 1.12 | 1.76 |  |
| 106 | Kindred | -0.64 | 0.47 | 1.11 |  |
| 107 | Diana | -0.64 | 0.00 | 0.64 |  |
| 108 | Senna | -0.66 | 0.32 | 0.98 |  |
| 109 | Thresh | -0.66 | 0.19 | 0.85 |  |
| 110 | Ahri | -0.68 | 0.54 | 1.22 |  |
| 111 | Kha'Zix | -0.68 | 0.00 | 0.68 |  |
| 112 | Anivia | -0.69 | 0.24 | 0.93 |  |
| 113 | Hwei | -0.70 | 0.58 | 1.28 |  |
| 114 | Poppy | -0.70 | 0.50 | 1.20 | dash stop (Steadfast Presence) |
| 115 | Karthus | -0.70 | 0.19 | 0.89 |  |
| 116 | Blitzcrank | -0.70 | 0.00 | 0.70 |  |
| 117 | Quinn | -0.72 | 0.38 | 1.10 |  |
| 118 | Zoe | -0.73 | 0.32 | 1.05 |  |
| 119 | Brand | -0.73 | 0.22 | 0.95 |  |
| 120 | Shen | -0.74 | 0.33 | 1.07 |  |
| 121 | Ezreal | -0.74 | 0.32 | 1.06 |  |
| 122 | Lux | -0.74 | 0.29 | 1.03 |  |
| 123 | Talon | -0.76 | 0.00 | 0.76 |  |
| 124 | Draven | -0.77 | 0.36 | 1.13 |  |
| 125 | Neeko | -0.77 | 0.22 | 0.99 |  |
| 126 | Sona | -0.79 | 0.41 | 1.20 |  |
| 127 | Ashe | -0.79 | 0.36 | 1.15 |  |
| 128 | Tristana | -0.80 | 0.36 | 1.16 |  |
| 129 | Nautilus | -0.80 | 0.00 | 0.80 |  |
| 130 | Pantheon | -0.81 | 0.40 | 1.21 |  |
| 131 | Lillia | -0.81 | 0.11 | 0.92 |  |
| 132 | Graves | -0.82 | 0.24 | 1.06 |  |
| 133 | Amumu | -0.82 | 0.18 | 1.00 |  |
| 134 | Swain | -0.84 | 0.21 | 1.05 |  |
| 135 | Leona | -0.85 | 0.00 | 0.85 |  |
| 136 | Vel'Koz | -0.90 | 0.27 | 1.17 |  |
| 137 | Qiyana | -0.90 | 0.00 | 0.90 |  |
| 138 | Hecarim | -0.92 | 0.08 | 1.00 |  |
| 139 | Irelia | -0.93 | 0.05 | 0.98 |  |
| 140 | Heimerdinger | -0.94 | 0.31 | 1.25 |  |
| 141 | Akali | -0.94 | 0.00 | 0.94 |  |
| 142 | Ziggs | -0.95 | 0.27 | 1.22 |  |
| 143 | Renata Glasc | -0.96 | 0.38 | 1.34 |  |
| 144 | Zac | -1.00 | 0.40 | 1.40 | dash stop (Stretching Strikes) |
| 145 | Urgot | -1.00 | 0.15 | 1.15 |  |
| 146 | Sylas | -1.00 | 0.00 | 1.00 |  |
| 147 | Seraphine | -1.01 | 0.29 | 1.30 |  |
| 148 | Ryze | -1.01 | 0.24 | 1.25 |  |
| 149 | Sejuani | -1.01 | 0.00 | 1.01 |  |
| 150 | Ivern | -1.03 | 0.19 | 1.22 |  |
| 151 | Varus | -1.07 | 0.27 | 1.34 |  |
| 152 | Nami | -1.08 | 0.22 | 1.30 |  |
| 153 | Miss Fortune | -1.10 | 0.32 | 1.42 |  |
| 154 | Lucian | -1.11 | 0.36 | 1.47 |  |
| 155 | Viego | -1.16 | 0.17 | 1.33 |  |
| 156 | Akshan | -1.21 | 0.34 | 1.55 |  |
| 157 | Katarina | -1.22 | 0.00 | 1.22 |  |
| 158 | Caitlyn | -1.23 | 0.36 | 1.59 |  |
| 159 | Briar | -1.23 | 0.00 | 1.23 |  |
| 160 | Xerath | -1.24 | 0.27 | 1.51 |  |
| 161 | Ornn | -1.25 | 0.08 | 1.33 |  |
| 162 | Gragas | -1.25 | 0.00 | 1.25 |  |
| 163 | Twisted Fate | -1.26 | 0.43 | 1.69 |  |
| 164 | Naafiri | -1.27 | 0.00 | 1.27 |  |
| 165 | Tahm Kench | -1.29 | 0.00 | 1.29 |  |
| 166 | Jhin | -1.41 | 0.27 | 1.68 |  |
| 167 | Pyke | -1.41 | 0.00 | 1.41 |  |
| 168 | Nunu & Willump | -1.43 | 0.28 | 1.71 |  |
| 169 | Janna | -1.48 | 0.36 | 1.84 |  |
| 170 | Fiddlesticks | -1.50 | 0.20 | 1.70 |  |
| 171 | Galio | -1.55 | 0.00 | 1.55 |  |
| 172 | Taliyah | -1.91 | 0.27 | 2.18 |  |

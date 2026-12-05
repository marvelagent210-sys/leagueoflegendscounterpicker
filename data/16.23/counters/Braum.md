# Counters to Braum (patch 26.23)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Braum: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Braum wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Braum --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Nasus | +0.87 | +1.00 | +1.00 | +1.00 | +0.13 | +1.00 | +0.94 |
| 2 | Vayne | +0.85 | +1.00 | +1.00 | +1.00 | +0.08 | +1.00 | +0.69 |
| 3 | Trundle | +0.85 | +1.00 | +1.00 | +1.00 | +0.00 | +1.00 | +0.91 |
| 4 | Shyvana | +0.83 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | +0.42 |
| 5 | Ashe | +0.82 | +1.00 | +1.00 | +1.00 | +0.07 | +1.00 | +0.26 |
| 6 | Yorick | +0.82 | +1.00 | +1.00 | +1.00 | +0.01 | – | +0.76 |
| 7 | Kalista | +0.82 | +1.00 | +1.00 | +1.00 | +0.12 | +1.00 | +0.07 |
| 8 | Olaf | +0.82 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | +0.25 |
| 9 | Poppy | +0.82 | +1.00 | +1.00 | +1.00 | +0.17 | – | +0.23 |
| 10 | Wukong | +0.81 | +1.00 | +1.00 | +1.00 | +0.05 | – | +0.52 |
| 11 | Jax | +0.81 | +1.00 | +1.00 | +1.00 | +0.02 | +1.00 | +0.21 |
| 12 | Sivir | +0.81 | +1.00 | +1.00 | +1.00 | +0.03 | +1.00 | +0.00 |
| 13 | Volibear | +0.80 | +1.00 | +1.00 | +1.00 | +0.06 | – | +0.22 |
| 14 | Twisted Fate | +0.80 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | −0.13 |
| 15 | Corki | +0.80 | +1.00 | +1.00 | +1.00 | +0.00 | +1.00 | −0.05 |
| 16 | Darius | +0.80 | +1.00 | +1.00 | +1.00 | +0.07 | – | +0.12 |
| 17 | Ivern | +0.80 | +1.00 | +1.00 | +1.00 | +0.03 | +0.98 | −0.12 |
| 18 | Zaahen | +0.78 | +1.00 | +1.00 | +1.00 | +0.05 | – | −0.05 |
| 19 | Karma | +0.78 | +0.97 | +1.00 | +0.97 | +0.06 | +1.00 | −0.27 |
| 20 | Dr. Mundo | +0.78 | +1.00 | +1.00 | +1.00 | −0.05 | – | +0.17 |
| 21 | Aatrox | +0.77 | +1.00 | +1.00 | +1.00 | +0.10 | – | −0.37 |
| 22 | Fiora | +0.75 | +0.65 | +1.00 | +1.00 | +0.13 | – | +0.89 |
| 23 | Morgana | +0.75 | +0.74 | +1.00 | +1.00 | +0.05 | +1.00 | +0.06 |
| 24 | Kled | +0.72 | +1.00 | +1.00 | +0.67 | +0.02 | – | +0.13 |
| 25 | Neeko | +0.71 | +1.00 | +0.88 | +0.66 | +0.04 | +1.00 | +0.01 |
| 26 | Jinx | +0.71 | +0.99 | +0.99 | +0.64 | +0.04 | +0.89 | −0.26 |
| 27 | Lulu | +0.64 | +1.00 | +1.00 | +1.00 | +0.06 | −0.70 | −0.04 |
| 28 | Aphelios | +0.61 | +1.00 | +1.00 | +0.07 | +0.15 | +0.97 | −0.46 |
| 29 | Kayle | +0.60 | +1.00 | +0.76 | +0.26 | +0.04 | +1.00 | −0.05 |
| 30 | Udyr | +0.58 | +0.84 | +1.00 | +0.66 | +0.03 | −0.52 | +0.65 |
| 31 | Cho'Gath | +0.58 | +0.95 | +0.90 | +0.33 | +0.03 | – | −0.29 |
| 32 | Quinn | +0.49 | +1.00 | +1.00 | +0.46 | +0.04 | −0.91 | −0.37 |
| 33 | Ezreal | +0.48 | +0.81 | +1.00 | −0.34 | +0.01 | +1.00 | +0.00 |
| 34 | Zac | +0.47 | +0.98 | +0.05 | +0.97 | −0.12 | – | −0.17 |
| 35 | Illaoi | +0.44 | +0.21 | +0.69 | +0.58 | +0.08 | +1.00 | −0.27 |
| 36 | Gangplank | +0.39 | +1.00 | +1.00 | −0.94 | +0.09 | – | +0.52 |
| 37 | Zilean | +0.38 | +0.38 | +0.02 | +0.90 | +0.03 | +0.84 | +0.22 |
| 38 | Senna | +0.34 | +0.81 | +0.90 | −0.74 | +0.03 | +0.53 | +0.05 |
| 39 | Warwick | +0.34 | +1.00 | +1.00 | −1.00 | +0.04 | – | +0.01 |
| 40 | Kog'Maw | +0.31 | +1.00 | +1.00 | −1.00 | +0.05 | +0.03 | −0.05 |
| 41 | Bard | +0.30 | +0.19 | +0.72 | +0.01 | +0.02 | +0.74 | −0.06 |
| 42 | Taric | +0.30 | +0.37 | +0.37 | +0.41 | +0.01 | – | +0.10 |
| 43 | Maokai | +0.29 | +0.54 | +0.03 | +0.54 | +0.06 | – | −0.05 |
| 44 | Xin Zhao | +0.28 | +0.97 | +0.83 | −1.00 | +0.04 | – | −0.04 |
| 45 | Zeri | +0.28 | +0.44 | +1.00 | −1.00 | +0.04 | +1.00 | +0.28 |
| 46 | Yasuo | +0.27 | +1.00 | −0.95 | +1.00 | +0.04 | – | +0.46 |
| 47 | Hwei | +0.09 | +0.04 | +0.05 | +0.34 | +0.04 | −0.03 | −0.08 |
| 48 | Annie | +0.08 | −0.11 | +0.24 | +0.13 | +0.03 | +0.10 | +0.07 |
| 49 | Singed | +0.05 | −0.03 | +0.08 | +0.16 | +0.00 | – | +0.02 |
| 50 | Nami | +0.04 | +0.06 | +0.13 | +0.04 | +0.02 | −0.08 | −0.10 |
| 51 | Lux | +0.03 | +0.21 | +0.19 | −0.44 | +0.05 | +0.14 | −0.11 |
| 52 | Tahm Kench | +0.02 | −0.01 | +0.02 | −0.01 | +0.09 | – | +0.00 |
| 53 | Anivia | −0.02 | +0.02 | −0.01 | −0.10 | −0.11 | +0.01 | +0.23 |
| 54 | Gnar | −0.08 | −0.63 | −0.97 | +1.00 | +0.03 | +1.00 | +0.31 |
| 55 | Vel'Koz | −0.08 | +0.20 | +0.13 | −0.66 | +0.09 | −0.41 | −0.05 |
| 56 | Sion | −0.15 | −1.00 | −0.03 | +0.50 | +0.03 | – | +0.30 |
| 57 | Syndra | −0.16 | −0.44 | +0.01 | −0.25 | +0.05 | −0.17 | +0.06 |
| 58 | Heimerdinger | −0.18 | −0.09 | −0.09 | −0.55 | +0.04 | −0.35 | +0.07 |
| 59 | K'Sante | −0.20 | −1.00 | +0.85 | −1.00 | +0.26 | – | +0.29 |
| 60 | Zyra | −0.20 | −0.09 | −0.04 | −0.76 | +0.02 | −0.20 | −0.08 |
| 61 | Elise | −0.25 | −0.10 | +0.06 | −1.00 | +0.03 | −0.44 | −0.02 |
| 62 | Malphite | −0.28 | −0.06 | −0.99 | +0.00 | +0.03 | – | +0.14 |
| 63 | Jayce | −0.29 | −1.00 | −1.00 | +1.00 | +0.09 | – | +0.48 |
| 64 | Soraka | −0.30 | −0.13 | −0.03 | −0.81 | +0.02 | −0.98 | −0.09 |
| 65 | Brand | −0.32 | −0.47 | −0.11 | −0.81 | +0.02 | −0.04 | −0.23 |
| 66 | Bel'Veth | −0.33 | −1.00 | −1.00 | +1.00 | +0.13 | – | −0.37 |
| 67 | Varus | −0.35 | +0.02 | −0.69 | −1.00 | +0.02 | +0.02 | +0.26 |
| 68 | Lissandra | −0.40 | −0.60 | −0.47 | −0.86 | +0.03 | +0.28 | +0.24 |
| 69 | Mordekaiser | −0.42 | −0.72 | −0.04 | −1.00 | +0.05 | – | +0.14 |
| 70 | Gwen | −0.43 | −0.95 | +0.01 | −0.97 | +0.10 | – | +0.51 |
| 71 | Mel | −0.46 | −0.67 | −0.04 | −1.00 | +0.06 | −0.95 | +0.12 |
| 72 | Miss Fortune | −0.47 | −0.04 | −0.64 | −1.00 | +0.02 | −1.00 | −0.03 |
| 73 | Xayah | −0.50 | −0.95 | +0.15 | −1.00 | +0.06 | −1.00 | −0.11 |
| 74 | Lucian | −0.51 | −0.64 | −0.94 | −0.99 | +0.05 | +0.64 | +0.20 |
| 75 | Aurora | −0.53 | −0.80 | −0.99 | −1.00 | +0.06 | +1.00 | +0.21 |
| 76 | Ornn | −0.53 | −1.00 | −0.19 | −1.00 | +0.14 | – | −0.02 |
| 77 | Jhin | −0.53 | −0.06 | −0.88 | −0.99 | +0.03 | −0.95 | −0.22 |
| 78 | Irelia | −0.54 | −0.97 | −0.97 | −0.02 | +0.04 | – | +0.03 |
| 79 | Master Yi | −0.54 | −1.00 | −1.00 | −1.00 | +0.09 | +1.00 | +0.98 |
| 80 | Orianna | −0.54 | −0.04 | −0.94 | −1.00 | +0.04 | −1.00 | −0.00 |
| 81 | Azir | −0.54 | −0.08 | −1.00 | −1.00 | +0.04 | −0.90 | +0.20 |
| 82 | Janna | −0.55 | −0.54 | −0.64 | −0.93 | +0.04 | −0.64 | −0.20 |
| 83 | Veigar | −0.56 | −0.75 | −0.56 | −0.99 | +0.04 | −0.35 | −0.04 |
| 84 | Lillia | −0.57 | −1.00 | −1.00 | −1.00 | +0.05 | +1.00 | +0.40 |
| 85 | Caitlyn | −0.58 | −0.42 | −0.94 | −1.00 | +0.03 | −0.26 | −0.40 |
| 86 | Smolder | −0.60 | −0.94 | −0.83 | −0.78 | +0.11 | −0.08 | −0.25 |
| 87 | Nocturne | −0.61 | −0.83 | −0.83 | −0.82 | +0.01 | – | +0.61 |
| 88 | Riven | −0.62 | −1.00 | −1.00 | −0.48 | +0.19 | – | +0.21 |
| 89 | Tristana | −0.65 | −1.00 | −1.00 | −1.00 | +0.07 | +0.38 | +0.02 |
| 90 | Zoe | −0.65 | −0.97 | −0.47 | −0.97 | +0.03 | −0.97 | −0.15 |
| 91 | Aurelion Sol | −0.67 | −1.00 | −1.00 | −1.00 | +0.36 | −0.11 | −0.26 |
| 92 | Twitch | −0.67 | −0.97 | −0.94 | −1.00 | +0.09 | +0.02 | −0.19 |
| 93 | Draven | −0.69 | −0.70 | −0.82 | −1.00 | +0.04 | −1.00 | −0.24 |
| 94 | Rengar | −0.69 | −1.00 | −1.00 | −1.00 | +0.48 | – | +0.12 |
| 95 | Kennen | −0.70 | −1.00 | −1.00 | −1.00 | +0.07 | −0.12 | +0.11 |
| 96 | Teemo | −0.72 | −1.00 | −0.73 | −1.00 | +0.02 | −1.00 | +0.20 |
| 97 | Ambessa | −0.74 | −1.00 | −1.00 | −1.00 | +0.15 | – | +0.27 |
| 98 | Jarvan IV | −0.74 | −1.00 | −1.00 | −1.00 | +0.08 | – | +0.47 |
| 99 | Sylas | −0.74 | −1.00 | −1.00 | −1.00 | +0.16 | – | +0.21 |
| 100 | Gragas | −0.74 | −1.00 | −1.00 | −1.00 | +0.16 | – | +0.15 |
| 101 | Viktor | −0.74 | −0.98 | −1.00 | −1.00 | +0.01 | −0.51 | +0.06 |
| 102 | Zed | −0.74 | −1.00 | −1.00 | −1.00 | +0.02 | – | +0.55 |
| 103 | Kassadin | −0.75 | −1.00 | −1.00 | −1.00 | +0.03 | – | +0.43 |
| 104 | Nautilus | −0.75 | −1.00 | −1.00 | −1.00 | +0.11 | – | +0.19 |
| 105 | Camille | −0.75 | −1.00 | −1.00 | −1.00 | +0.02 | – | +0.40 |
| 106 | Evelynn | −0.75 | −1.00 | −1.00 | −1.00 | +0.12 | – | +0.07 |
| 107 | Rammus | −0.75 | −1.00 | −1.00 | −0.96 | +0.06 | – | +0.10 |
| 108 | Skarner | −0.76 | −1.00 | −1.00 | −1.00 | +0.11 | – | +0.02 |
| 109 | Tryndamere | −0.76 | −1.00 | −1.00 | −1.00 | +0.00 | – | +0.34 |
| 110 | Pantheon | −0.76 | −1.00 | −1.00 | −1.00 | +0.15 | – | −0.11 |
| 111 | Naafiri | −0.76 | −1.00 | −1.00 | −1.00 | +0.03 | – | +0.24 |
| 112 | Ahri | −0.76 | −1.00 | −1.00 | −0.91 | +0.03 | −0.90 | +0.13 |
| 113 | Sejuani | −0.76 | −1.00 | −1.00 | −1.00 | +0.03 | – | +0.22 |
| 114 | Hecarim | −0.76 | −1.00 | −1.00 | −1.00 | +0.10 | – | −0.01 |
| 115 | Fizz | −0.76 | −1.00 | −1.00 | −1.00 | +0.07 | – | +0.06 |
| 116 | Vex | −0.76 | −0.89 | −0.99 | −1.00 | +0.01 | −1.00 | +0.11 |
| 117 | Amumu | −0.76 | −1.00 | −1.00 | −1.00 | +0.03 | – | +0.19 |
| 118 | Viego | −0.76 | −1.00 | −1.00 | −0.96 | +0.11 | – | −0.23 |
| 119 | Nilah | −0.76 | −0.97 | −1.00 | −1.00 | +0.12 | −1.00 | +0.18 |
| 120 | Garen | −0.76 | −1.00 | −1.00 | −1.00 | +0.12 | – | −0.12 |
| 121 | Rumble | −0.77 | −1.00 | −1.00 | −0.98 | +0.03 | – | +0.04 |
| 122 | Vi | −0.77 | −1.00 | −1.00 | −1.00 | +0.04 | – | +0.09 |
| 123 | Lee Sin | −0.77 | −1.00 | −1.00 | −1.00 | +0.08 | – | −0.04 |
| 124 | Sett | −0.77 | −1.00 | −1.00 | −1.00 | +0.07 | – | −0.01 |
| 125 | Galio | −0.77 | −1.00 | −1.00 | −1.00 | +0.09 | – | −0.05 |
| 126 | Rek'Sai | −0.77 | −1.00 | −1.00 | −1.00 | +0.03 | – | +0.08 |
| 127 | Alistar | −0.77 | −1.00 | −1.00 | −1.00 | +0.07 | – | −0.02 |
| 128 | Qiyana | −0.77 | −1.00 | −1.00 | −1.00 | +0.01 | – | +0.14 |
| 129 | Leona | −0.77 | −1.00 | −1.00 | −1.00 | −0.00 | – | +0.12 |
| 130 | Nunu & Willump | −0.77 | −1.00 | −1.00 | −1.00 | +0.06 | – | −0.05 |
| 131 | Yone | −0.77 | −1.00 | −1.00 | −1.00 | +0.07 | – | −0.11 |
| 132 | Locke | −0.77 | −1.00 | −1.00 | −1.00 | +0.01 | – | +0.06 |
| 133 | Swain | −0.77 | −1.00 | −0.93 | −1.00 | +0.08 | −1.00 | −0.03 |
| 134 | Shen | −0.77 | −1.00 | −0.98 | −1.00 | −0.00 | – | −0.03 |
| 135 | Rakan | −0.78 | −1.00 | −1.00 | −0.95 | +0.02 | −1.00 | +0.23 |
| 136 | Renekton | −0.78 | −1.00 | −1.00 | −1.00 | −0.00 | – | +0.05 |
| 137 | Kayn | −0.78 | −1.00 | −1.00 | −1.00 | +0.02 | – | −0.03 |
| 138 | Shaco | −0.78 | −1.00 | −1.00 | −1.00 | +0.05 | – | −0.12 |
| 139 | Akali | −0.78 | −1.00 | −1.00 | −1.00 | +0.00 | – | −0.01 |
| 140 | Milio | −0.78 | −1.00 | −1.00 | −0.96 | +0.08 | −0.95 | −0.08 |
| 141 | Diana | −0.78 | −1.00 | −1.00 | −1.00 | +0.04 | – | −0.18 |
| 142 | Kha'Zix | −0.78 | −1.00 | −1.00 | −1.00 | −0.16 | – | +0.38 |
| 143 | Taliyah | −0.78 | −1.00 | −1.00 | −1.00 | +0.09 | −1.00 | +0.05 |
| 144 | Pyke | −0.79 | −1.00 | −1.00 | −1.00 | −0.03 | – | −0.05 |
| 145 | Kindred | −0.79 | −1.00 | −1.00 | −1.00 | +0.09 | −1.00 | +0.00 |
| 146 | Blitzcrank | −0.79 | −1.00 | −1.00 | −1.00 | +0.03 | – | −0.26 |
| 147 | Briar | −0.79 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.17 |
| 148 | Karthus | −0.79 | −1.00 | −1.00 | −1.00 | +0.08 | −1.00 | +0.00 |
| 149 | Fiddlesticks | −0.79 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | +0.09 |
| 150 | Ziggs | −0.79 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | +0.01 |
| 151 | Urgot | −0.79 | −1.00 | −1.00 | −1.00 | +0.12 | −1.00 | −0.20 |
| 152 | Sona | −0.79 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | +0.08 |
| 153 | Samira | −0.79 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | +0.07 |
| 154 | Talon | −0.79 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.26 |
| 155 | Cassiopeia | −0.79 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.07 |
| 156 | Xerath | −0.80 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.07 |
| 157 | Rell | −0.80 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | −0.16 |
| 158 | Malzahar | −0.80 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | −0.11 |
| 159 | Katarina | −0.80 | −1.00 | −1.00 | −1.00 | −0.09 | – | −0.11 |
| 160 | Thresh | −0.80 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.15 |
| 161 | Akshan | −0.80 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | −0.17 |
| 162 | Ekko | −0.81 | −1.00 | −1.00 | −1.00 | −0.07 | – | −0.29 |
| 163 | Yuumi | −0.81 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −0.16 |
| 164 | Yunara | −0.81 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | −0.30 |
| 165 | Graves | −0.81 | −1.00 | −1.00 | −1.00 | +0.11 | −1.00 | −0.49 |
| 166 | Seraphine | −0.81 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | −0.29 |
| 167 | LeBlanc | −0.81 | −1.00 | −1.00 | −1.00 | +0.00 | −0.99 | −0.25 |
| 168 | Kai'Sa | −0.81 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | −0.40 |
| 169 | Vladimir | −0.82 | −1.00 | −1.00 | −1.00 | −0.09 | −1.00 | −0.08 |
| 170 | Nidalee | −0.82 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | −0.44 |
| 171 | Ryze | −0.83 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.62 |
| 172 | Renata Glasc | −0.83 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.79 |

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

# Counters to Rammus (patch 26.23)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Rammus: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Rammus wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Rammus --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Fiora | +0.87 | +1.00 | +1.00 | +1.00 | +0.53 | – | +0.00 |
| 2 | Udyr | +0.85 | +1.00 | +1.00 | +1.00 | +0.13 | +1.00 | +0.63 |
| 3 | Vayne | +0.84 | +1.00 | +1.00 | +1.00 | +0.30 | +1.00 | −0.03 |
| 4 | Olaf | +0.83 | +1.00 | +1.00 | +1.00 | +0.22 | +1.00 | +0.03 |
| 5 | Trundle | +0.83 | +1.00 | +1.00 | +1.00 | +0.06 | +1.00 | +0.51 |
| 6 | Darius | +0.83 | +1.00 | +1.00 | +1.00 | +0.41 | – | −0.25 |
| 7 | Master Yi | +0.83 | +1.00 | +1.00 | +1.00 | +0.15 | +1.00 | +0.12 |
| 8 | Nasus | +0.82 | +1.00 | +1.00 | +1.00 | +0.18 | +1.00 | −0.11 |
| 9 | Yasuo | +0.82 | +1.00 | +1.00 | +1.00 | +0.17 | – | +0.22 |
| 10 | Volibear | +0.81 | +1.00 | +1.00 | +1.00 | +0.20 | – | +0.02 |
| 11 | Malphite | +0.81 | +1.00 | +1.00 | +1.00 | +0.12 | – | +0.16 |
| 12 | Poppy | +0.80 | +1.00 | +1.00 | +1.00 | +0.08 | – | +0.20 |
| 13 | Diana | +0.80 | +1.00 | +1.00 | +1.00 | +0.20 | – | −0.21 |
| 14 | Kalista | +0.80 | +1.00 | +1.00 | +1.00 | +0.11 | +1.00 | −0.39 |
| 15 | Jax | +0.80 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | +0.09 |
| 16 | Yorick | +0.79 | +1.00 | +1.00 | +1.00 | +0.06 | – | +0.05 |
| 17 | Ivern | +0.79 | +1.00 | +1.00 | +1.00 | +0.11 | +1.00 | −0.51 |
| 18 | Gwen | +0.79 | +1.00 | +1.00 | +1.00 | +0.10 | – | −0.06 |
| 19 | Xin Zhao | +0.79 | +1.00 | +1.00 | +1.00 | +0.17 | – | −0.28 |
| 20 | Aphelios | +0.79 | +1.00 | +1.00 | +1.00 | +0.10 | +1.00 | −0.50 |
| 21 | Renekton | +0.79 | +1.00 | +1.00 | +1.00 | +0.07 | – | −0.00 |
| 22 | Kled | +0.79 | +1.00 | +1.00 | +1.00 | +0.11 | – | −0.13 |
| 23 | Quinn | +0.79 | +1.00 | +1.00 | +1.00 | +0.09 | +1.00 | −0.52 |
| 24 | Cho'Gath | +0.79 | +1.00 | +1.00 | +1.00 | +0.17 | – | −0.33 |
| 25 | Illaoi | +0.79 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | −0.19 |
| 26 | Zaahen | +0.79 | +1.00 | +1.00 | +1.00 | +0.20 | – | −0.46 |
| 27 | Wukong | +0.78 | +1.00 | +1.00 | +1.00 | +0.21 | – | −0.53 |
| 28 | Camille | +0.78 | +1.00 | +1.00 | +1.00 | +0.11 | – | −0.23 |
| 29 | Dr. Mundo | +0.78 | +1.00 | +1.00 | +1.00 | +0.07 | – | −0.13 |
| 30 | Aatrox | +0.78 | +1.00 | +1.00 | +1.00 | +0.12 | – | −0.31 |
| 31 | K'Sante | +0.78 | +1.00 | +1.00 | +1.00 | +0.16 | – | −0.44 |
| 32 | Tahm Kench | +0.78 | +1.00 | +1.00 | +1.00 | +0.08 | – | −0.22 |
| 33 | Vel'Koz | +0.78 | +1.00 | +0.94 | +1.00 | +0.22 | +0.65 | −0.10 |
| 34 | Taric | +0.77 | +1.00 | +1.00 | +1.00 | −0.03 | – | +0.01 |
| 35 | Tryndamere | +0.77 | +1.00 | +1.00 | +1.00 | +0.00 | – | −0.12 |
| 36 | Garen | +0.76 | +1.00 | +1.00 | +1.00 | +0.07 | – | −0.46 |
| 37 | Brand | +0.76 | +0.96 | +0.94 | +0.99 | +0.07 | +1.00 | −0.38 |
| 38 | Braum | +0.76 | +1.00 | +1.00 | +1.00 | −0.06 | – | −0.21 |
| 39 | Rumble | +0.75 | +1.00 | +1.00 | +1.00 | +0.01 | – | −0.51 |
| 40 | Mordekaiser | +0.74 | +0.93 | +0.93 | +0.93 | +0.11 | – | −0.10 |
| 41 | Karma | +0.72 | +0.89 | +1.00 | +1.00 | −0.11 | +0.84 | −0.45 |
| 42 | Zac | +0.67 | +0.97 | +0.98 | +0.87 | −0.35 | – | −0.18 |
| 43 | Shyvana | +0.65 | +1.00 | +1.00 | +1.00 | +0.25 | −1.00 | +0.21 |
| 44 | Lulu | +0.60 | +1.00 | +1.00 | +1.00 | +0.11 | −1.00 | −0.23 |
| 45 | Ashe | +0.57 | +0.46 | +0.49 | +1.00 | +0.25 | +1.00 | −0.09 |
| 46 | Jinx | +0.51 | +0.72 | +0.72 | +0.50 | +0.09 | +0.64 | −0.51 |
| 47 | Bard | +0.50 | +0.71 | +0.69 | +0.73 | +0.02 | +0.09 | −0.30 |
| 48 | Ezreal | +0.41 | +0.59 | +0.05 | +0.94 | +0.00 | +0.98 | −0.71 |
| 49 | Sett | +0.35 | +1.00 | +1.00 | −1.00 | +0.10 | – | +0.04 |
| 50 | Morgana | +0.34 | +0.92 | +0.92 | −1.00 | +0.13 | +0.85 | −0.42 |
| 51 | Kog'Maw | +0.31 | +0.00 | +0.00 | +1.00 | +0.20 | +1.00 | −0.39 |
| 52 | Orianna | +0.30 | +1.00 | −1.00 | +1.00 | +0.07 | +1.00 | −0.12 |
| 53 | Singed | +0.27 | +0.06 | +0.13 | +1.00 | +0.01 | – | −0.11 |
| 54 | Jayce | +0.26 | +1.00 | −0.87 | +1.00 | +0.12 | – | −0.30 |
| 55 | Maokai | +0.25 | +0.00 | +0.00 | +1.00 | +0.16 | – | +0.07 |
| 56 | Sion | +0.24 | +0.00 | +0.00 | +1.00 | +0.02 | – | +0.21 |
| 57 | Bel'Veth | +0.22 | +1.00 | −1.00 | +1.00 | +0.18 | – | −0.54 |
| 58 | Anivia | −0.04 | −0.07 | −0.09 | +0.12 | −0.07 | −0.07 | −0.12 |
| 59 | Vi | −0.07 | +0.00 | −1.00 | +1.00 | −0.03 | – | −0.27 |
| 60 | Zeri | −0.09 | +1.00 | −1.00 | −1.00 | +0.09 | +1.00 | −0.17 |
| 61 | Annie | −0.11 | +0.94 | −1.00 | +0.00 | +0.13 | −1.00 | −0.24 |
| 62 | Aurora | −0.18 | −1.00 | −1.00 | +1.00 | +0.20 | +1.00 | −0.25 |
| 63 | Kennen | −0.19 | −1.00 | −1.00 | +1.00 | +0.16 | +1.00 | −0.29 |
| 64 | Corki | −0.19 | −1.00 | −1.00 | +1.00 | +0.27 | +1.00 | −0.65 |
| 65 | Lillia | −0.23 | −1.00 | −1.00 | +0.89 | +0.08 | +1.00 | −0.28 |
| 66 | Ambessa | −0.25 | −1.00 | −1.00 | +1.00 | +0.44 | – | +0.21 |
| 67 | Jarvan IV | −0.28 | −1.00 | −1.00 | +1.00 | +0.19 | – | +0.46 |
| 68 | Neeko | −0.28 | −1.00 | −0.93 | +1.00 | +0.14 | +0.00 | −0.31 |
| 69 | Warwick | −0.29 | −1.00 | −1.00 | +1.00 | +0.18 | – | +0.20 |
| 70 | Janna | −0.30 | −1.00 | +0.07 | +0.21 | +0.06 | −1.00 | −0.43 |
| 71 | Shen | −0.31 | −1.00 | −1.00 | +1.00 | +0.11 | – | +0.05 |
| 72 | Yone | −0.32 | −1.00 | −1.00 | +1.00 | +0.26 | – | −0.52 |
| 73 | Gangplank | −0.32 | −1.00 | −1.00 | +1.00 | +0.11 | – | −0.10 |
| 74 | Viego | −0.32 | −1.00 | −1.00 | +1.00 | +0.16 | – | −0.28 |
| 75 | Pantheon | −0.35 | −1.00 | −1.00 | +1.00 | +0.05 | – | −0.44 |
| 76 | Heimerdinger | −0.36 | −1.00 | −1.00 | +1.00 | +0.34 | −1.00 | −0.28 |
| 77 | Kayle | −0.37 | −1.00 | −1.00 | +1.00 | +0.45 | −1.00 | −0.66 |
| 78 | Yunara | −0.38 | −1.00 | −1.00 | +0.99 | +0.32 | −1.00 | −0.50 |
| 79 | Teemo | −0.38 | −1.00 | −1.00 | +1.00 | +0.21 | −1.00 | −0.26 |
| 80 | Xayah | −0.39 | −1.00 | −1.00 | +1.00 | +0.26 | −1.00 | −0.53 |
| 81 | Twisted Fate | −0.40 | −1.00 | −1.00 | +1.00 | +0.13 | −1.00 | −0.30 |
| 82 | Swain | −0.41 | −1.00 | −1.00 | +0.99 | +0.05 | −1.00 | −0.33 |
| 83 | Hwei | −0.41 | −1.00 | −1.00 | +1.00 | −0.00 | −1.00 | −0.24 |
| 84 | Milio | −0.41 | −1.00 | −1.00 | +0.94 | +0.12 | −1.00 | −0.39 |
| 85 | Lissandra | −0.42 | −1.00 | −1.00 | +0.94 | +0.06 | −1.00 | −0.34 |
| 86 | Irelia | −0.45 | −1.00 | −0.61 | +0.13 | −0.02 | – | −0.43 |
| 87 | Soraka | −0.50 | −1.00 | −0.53 | −0.02 | −0.03 | −1.00 | −0.22 |
| 88 | Nami | −0.50 | −0.19 | −0.91 | −0.93 | −0.05 | −0.18 | −0.33 |
| 89 | Riven | −0.54 | −1.00 | −1.00 | +0.00 | +0.15 | – | −0.14 |
| 90 | Nilah | −0.56 | −1.00 | −1.00 | +0.00 | +0.26 | −1.00 | −0.04 |
| 91 | Gnar | −0.58 | −1.00 | −1.00 | −1.00 | +0.29 | +1.00 | −0.50 |
| 92 | Rell | −0.59 | −1.00 | −1.00 | −1.00 | +0.14 | +1.00 | −0.21 |
| 93 | Lucian | −0.60 | −1.00 | −1.00 | −1.00 | +0.14 | +1.00 | −0.39 |
| 94 | Smolder | −0.62 | −1.00 | −1.00 | +0.00 | +0.07 | −1.00 | −0.56 |
| 95 | Lee Sin | −0.62 | −0.50 | −1.00 | −1.00 | +0.14 | – | −0.10 |
| 96 | Graves | −0.62 | −1.00 | −1.00 | +0.00 | +0.11 | −1.00 | −0.82 |
| 97 | Briar | −0.67 | −0.46 | −1.00 | −1.00 | −0.18 | – | −0.22 |
| 98 | Sylas | −0.70 | −1.00 | −1.00 | −1.00 | +0.43 | – | +0.09 |
| 99 | Aurelion Sol | −0.73 | −1.00 | −1.00 | −1.00 | +0.05 | −0.35 | −0.10 |
| 100 | Nautilus | −0.75 | −1.00 | −1.00 | −1.00 | +0.17 | – | +0.01 |
| 101 | Kassadin | −0.75 | −1.00 | −1.00 | −1.00 | +0.09 | – | +0.26 |
| 102 | Rengar | −0.75 | −1.00 | −1.00 | −1.00 | +0.17 | – | −0.02 |
| 103 | Nocturne | −0.75 | −1.00 | −1.00 | −1.00 | +0.07 | – | +0.27 |
| 104 | Ornn | −0.75 | −1.00 | −1.00 | −1.00 | +0.22 | – | −0.25 |
| 105 | Qiyana | −0.76 | −1.00 | −1.00 | −1.00 | +0.09 | – | +0.09 |
| 106 | Amumu | −0.76 | −1.00 | −1.00 | −1.00 | +0.07 | – | +0.08 |
| 107 | Rek'Sai | −0.77 | −1.00 | −1.00 | −1.00 | +0.20 | – | −0.40 |
| 108 | Zed | −0.77 | −1.00 | −1.00 | −1.00 | −0.04 | – | +0.32 |
| 109 | Sejuani | −0.77 | −1.00 | −1.00 | −1.00 | +0.07 | – | −0.04 |
| 110 | Kha'Zix | −0.77 | −1.00 | −1.00 | −1.00 | −0.06 | – | +0.32 |
| 111 | Naafiri | −0.77 | −1.00 | −1.00 | −1.00 | +0.11 | – | −0.19 |
| 112 | Hecarim | −0.77 | −1.00 | −1.00 | −1.00 | +0.08 | – | −0.15 |
| 113 | Galio | −0.78 | −1.00 | −1.00 | −1.00 | +0.11 | – | −0.29 |
| 114 | Rakan | −0.78 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | +0.32 |
| 115 | Blitzcrank | −0.78 | −1.00 | −1.00 | −1.00 | +0.12 | – | −0.35 |
| 116 | Nunu & Willump | −0.78 | −1.00 | −1.00 | −1.00 | +0.07 | – | −0.23 |
| 117 | Alistar | −0.78 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.02 |
| 118 | Kayn | −0.78 | −1.00 | −1.00 | −1.00 | +0.10 | – | −0.38 |
| 119 | Jhin | −0.78 | −1.00 | −1.00 | −0.94 | +0.16 | −1.00 | −0.39 |
| 120 | Elise | −0.78 | −1.00 | −1.00 | −1.00 | +0.21 | −1.00 | −0.32 |
| 121 | Shaco | −0.79 | −1.00 | −1.00 | −1.00 | +0.05 | – | −0.30 |
| 122 | Skarner | −0.79 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.11 |
| 123 | Fizz | −0.79 | −1.00 | −1.00 | −1.00 | −0.02 | – | −0.13 |
| 124 | Leona | −0.79 | −1.00 | −1.00 | −1.00 | −0.03 | – | −0.10 |
| 125 | Gragas | −0.79 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.19 |
| 126 | Ziggs | −0.79 | −1.00 | −1.00 | −1.00 | +0.10 | −1.00 | −0.10 |
| 127 | Locke | −0.79 | −1.00 | −1.00 | −1.00 | −0.03 | – | −0.16 |
| 128 | Akshan | −0.79 | −1.00 | −1.00 | −1.00 | +0.15 | −1.00 | −0.30 |
| 129 | Miss Fortune | −0.79 | −1.00 | −1.00 | −1.00 | +0.18 | −1.00 | −0.40 |
| 130 | Mel | −0.79 | −1.00 | −1.00 | −1.00 | +0.15 | −1.00 | −0.33 |
| 131 | Varus | −0.79 | −1.00 | −1.00 | −1.00 | +0.14 | −1.00 | −0.31 |
| 132 | Thresh | −0.80 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | −0.13 |
| 133 | Kindred | −0.80 | −1.00 | −1.00 | −1.00 | +0.19 | −1.00 | −0.51 |
| 134 | Vex | −0.80 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | +0.11 |
| 135 | Viktor | −0.80 | −1.00 | −1.00 | −1.00 | +0.11 | −1.00 | −0.28 |
| 136 | Azir | −0.80 | −1.00 | −1.00 | −1.00 | +0.10 | −1.00 | −0.23 |
| 137 | Cassiopeia | −0.80 | −1.00 | −1.00 | −1.00 | +0.09 | −1.00 | −0.22 |
| 138 | Tristana | −0.80 | −1.00 | −1.00 | −1.00 | +0.15 | −1.00 | −0.42 |
| 139 | Zyra | −0.80 | −1.00 | −1.00 | −1.00 | +0.11 | −1.00 | −0.32 |
| 140 | Twitch | −0.80 | −1.00 | −1.00 | −1.00 | +0.17 | −1.00 | −0.50 |
| 141 | Caitlyn | −0.80 | −1.00 | −1.00 | −1.00 | +0.15 | −1.00 | −0.44 |
| 142 | Ahri | −0.80 | −1.00 | −1.00 | −1.00 | +0.09 | −1.00 | −0.26 |
| 143 | Talon | −0.80 | −1.00 | −1.00 | −1.00 | −0.03 | – | −0.37 |
| 144 | Syndra | −0.81 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | −0.16 |
| 145 | Evelynn | −0.81 | −1.00 | −1.00 | −1.00 | +0.01 | – | −0.54 |
| 146 | Ekko | −0.81 | −1.00 | −1.00 | −1.00 | −0.03 | – | −0.43 |
| 147 | Urgot | −0.81 | −1.00 | −1.00 | −1.00 | +0.21 | −1.00 | −0.77 |
| 148 | Senna | −0.81 | −1.00 | −1.00 | −1.00 | +0.11 | −1.00 | −0.49 |
| 149 | Malzahar | −0.81 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.36 |
| 150 | Draven | −0.81 | −1.00 | −1.00 | −1.00 | +0.09 | −1.00 | −0.45 |
| 151 | Lux | −0.81 | −1.00 | −1.00 | −1.00 | +0.10 | −1.00 | −0.52 |
| 152 | Sona | −0.81 | −1.00 | −1.00 | −1.00 | −0.00 | −1.00 | −0.20 |
| 153 | Katarina | −0.81 | −1.00 | −1.00 | −1.00 | −0.08 | – | −0.38 |
| 154 | Xerath | −0.81 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | −0.39 |
| 155 | Zilean | −0.81 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.42 |
| 156 | Veigar | −0.81 | −1.00 | −1.00 | −1.00 | +0.08 | −1.00 | −0.50 |
| 157 | Taliyah | −0.81 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −0.29 |
| 158 | Ryze | −0.81 | −1.00 | −1.00 | −1.00 | +0.14 | −1.00 | −0.70 |
| 159 | Fiddlesticks | −0.81 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.36 |
| 160 | Seraphine | −0.82 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.50 |
| 161 | Samira | −0.82 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.49 |
| 162 | Pyke | −0.82 | −1.00 | −1.00 | −1.00 | −0.00 | – | −0.68 |
| 163 | Zoe | −0.82 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.42 |
| 164 | LeBlanc | −0.82 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.46 |
| 165 | Karthus | −0.82 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −0.38 |
| 166 | Akali | −0.82 | −1.00 | −1.00 | −1.00 | −0.11 | – | −0.38 |
| 167 | Renata Glasc | −0.82 | −1.00 | −1.00 | −1.00 | +0.19 | −1.00 | −0.94 |
| 168 | Vladimir | −0.82 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | −0.33 |
| 169 | Kai'Sa | −0.82 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.53 |
| 170 | Sivir | −0.82 | −1.00 | −1.00 | −1.00 | +0.08 | −1.00 | −0.70 |
| 171 | Nidalee | −0.83 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | −0.57 |
| 172 | Yuumi | −0.83 | −1.00 | −1.00 | −1.00 | −0.02 | −1.00 | −0.55 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Rammus's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Rammus's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Rammus` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Maokai (net +1.41)

- **0.90** untargetable: Twisted Advance makes Maokai untargetable, dodging Rammus's Soaring Slam. Untargetable for 1.4 s; Soaring Slam takes 0.89 s to land, enough to react. (Maokai W Twisted Advance → Rammus R Soaring Slam)
- **0.70** untargetable: Twisted Advance makes Maokai untargetable, dodging Rammus's Frenzying Taunt. Untargetable for 1.4 s; Frenzying Taunt takes 0.25 s to land, enough to react. (Maokai W Twisted Advance → Rammus E Frenzying Taunt)
- **0.35** interrupt: Bramble Smash's airborne interrupts Rammus's Powerball (normal channel). Bramble Smash must land during the channel. (Maokai Q Bramble Smash → Rammus Q Powerball)
- Watch out: Defensive Ball Curl deals damage back to Maokai for each basic attack.

#### 2. Zaahen (net +1.39)

- **0.90** cc immunity: Grim Deliverance makes Zaahen immune to Rammus's Soaring Slam (airborne, slow). Immune for ?; Soaring Slam takes 0.89 s to land, enough to react. (Zaahen R Grim Deliverance → Rammus R Soaring Slam)
- **0.35** interrupt: The Darkin Glaive's airborne interrupts Rammus's Powerball (normal channel). The Darkin Glaive must land during the channel. (Zaahen Q The Darkin Glaive → Rammus Q Powerball)
- **0.34** cc immunity: Grim Deliverance makes Zaahen immune to Rammus's Frenzying Taunt (taunt). Immune for ?; Frenzying Taunt takes 0.25 s to land, enough to react. (Zaahen R Grim Deliverance → Rammus E Frenzying Taunt)
- Watch out: Defensive Ball Curl deals damage back to Zaahen for each basic attack.

#### 3. Morgana (net +1.26)

- **0.90** cc immunity: Black Shield makes Morgana immune to Rammus's Soaring Slam (airborne, slow). Immune for 5 s, long enough to use ahead of Soaring Slam. (Morgana E Black Shield → Rammus R Soaring Slam)
- **0.60** cc immunity: Black Shield makes Morgana immune to Rammus's Frenzying Taunt (taunt). Immune for 5 s, long enough to use ahead of Frenzying Taunt. (Morgana E Black Shield → Rammus E Frenzying Taunt)
- **0.44** cc immunity: Black Shield makes Morgana immune to Rammus's Powerball (airborne, slow, stun). Immune for 5 s, long enough to use ahead of Powerball. (Morgana E Black Shield → Rammus Q Powerball)
- Watch out: Defensive Ball Curl deals damage back to Morgana for each basic attack.

#### 4. Fizz (net +1.23)

- **0.90** untargetable: Playful makes Fizz untargetable, dodging Rammus's Soaring Slam. Untargetable for 0.75 s; Soaring Slam takes 0.89 s to land, enough to react. (Fizz E Playful → Rammus R Soaring Slam)
- **0.70** untargetable: Playful makes Fizz untargetable, dodging Rammus's Frenzying Taunt. Untargetable for 0.75 s; Frenzying Taunt takes 0.25 s to land, enough to react. (Fizz E Playful → Rammus E Frenzying Taunt)
- **0.36** untargetable: Playful makes Fizz untargetable, dodging Rammus's Powerball. Untargetable for 0.75 s; Powerball lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. (Fizz E Playful → Rammus Q Powerball)
- Watch out: Defensive Ball Curl deals damage back to Fizz for each basic attack.

#### 5. Rek'Sai (net +1.21)

- **0.90** untargetable: Void Rush makes Rek'Sai untargetable, dodging Rammus's Soaring Slam. Untargetable for 1.5 s, long enough to use ahead of Soaring Slam. (Rek'Sai R Void Rush → Rammus R Soaring Slam)
- **0.35** interrupt: Unburrow's airborne interrupts Rammus's Powerball (normal channel). Unburrow must land during the channel. (Rek'Sai W Unburrow → Rammus Q Powerball)
- **0.34** untargetable: Void Rush makes Rek'Sai untargetable, dodging Rammus's Frenzying Taunt. Untargetable for 1.5 s, long enough to use ahead of Frenzying Taunt. (Rek'Sai R Void Rush → Rammus E Frenzying Taunt)
- Watch out: Defensive Ball Curl deals damage back to Rek'Sai for each basic attack.

#### 6. Lissandra (net +1.17)

- **0.90** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Rammus's Soaring Slam. Untargetable for 2.5 s, long enough to use ahead of Soaring Slam. (Lissandra R Frozen Tomb → Rammus R Soaring Slam)
- **0.34** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Rammus's Frenzying Taunt. Untargetable for 2.5 s, long enough to use ahead of Frenzying Taunt. (Lissandra R Frozen Tomb → Rammus E Frenzying Taunt)
- **0.31** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Rammus's Powerball. Untargetable for 2.5 s, long enough to use ahead of Powerball. (Lissandra R Frozen Tomb → Rammus Q Powerball)
- Watch out: Defensive Ball Curl deals damage back to Lissandra for each basic attack.

#### 7. Bard (net +1.15)

- **0.90** untargetable: Tempered Fate makes Bard untargetable, dodging Rammus's Soaring Slam. Untargetable for 2.5 s, long enough to use ahead of Soaring Slam. (Bard R Tempered Fate → Rammus R Soaring Slam)
- **0.36** range: Bard's basic attacks reach 375 units farther than Rammus's (500 vs 125 attack range). Rammus closes the gap with Soaring Slam. (Bard basic attacks → Rammus basic attacks)
- **0.34** untargetable: Tempered Fate makes Bard untargetable, dodging Rammus's Frenzying Taunt. Untargetable for 2.5 s, long enough to use ahead of Frenzying Taunt. (Bard R Tempered Fate → Rammus E Frenzying Taunt)
- Watch out: Defensive Ball Curl deals damage back to Bard for each basic attack.

#### 8. Alistar (net +1.14)

- **0.72** cleanse: Unbreakable Will cleanses Rammus's Soaring Slam (airborne, slow) after it lands. 80 s cooldown; usable while crowd controlled. (Alistar R Unbreakable Will → Rammus R Soaring Slam)
- **0.27** cleanse: Unbreakable Will cleanses Rammus's Frenzying Taunt (taunt) after it lands. 80 s cooldown; usable while crowd controlled. (Alistar R Unbreakable Will → Rammus E Frenzying Taunt)
- **0.27** interrupt: Pulverize's airborne interrupts Rammus's Powerball (normal channel). Pulverize must land during the channel. (Alistar Q Pulverize → Rammus Q Powerball)
- Watch out: Defensive Ball Curl deals damage back to Alistar for each basic attack.

#### 9. Fiora (net +1.13)

- **1.00** parry: Riposte parries Rammus's Soaring Slam and stuns back. Parry for 0.75 s; Soaring Slam takes 0.89 s to land, enough to react. Negating Soaring Slam's immobilizing effect turns Riposte's slow into a stun (2 s). (Fiora W Riposte → Rammus R Soaring Slam)
- **0.70** parry: Riposte parries Rammus's Frenzying Taunt and stuns back. Parry for 0.75 s; Frenzying Taunt takes 0.25 s to land, enough to react. Negating Frenzying Taunt's immobilizing effect turns Riposte's slow into a stun (2 s). (Fiora W Riposte → Rammus E Frenzying Taunt)
- **0.36** parry: Riposte parries Rammus's Powerball and stuns back. Parry for 0.75 s; Powerball lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. Negating Powerball's immobilizing effect turns Riposte's slow into a stun (2 s). (Fiora W Riposte → Rammus Q Powerball)
- Watch out: Defensive Ball Curl deals damage back to Fiora for each basic attack.

#### 10. Vladimir (net +1.10)

- **0.90** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Rammus's Soaring Slam. Untargetable for 2 s, long enough to use ahead of Soaring Slam. (Vladimir W Sanguine Pool → Rammus R Soaring Slam)
- **0.60** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Rammus's Frenzying Taunt. Untargetable for 2 s, long enough to use ahead of Frenzying Taunt. (Vladimir W Sanguine Pool → Rammus E Frenzying Taunt)
- **0.44** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Rammus's Powerball. Untargetable for 2 s, long enough to use ahead of Powerball. (Vladimir W Sanguine Pool → Rammus Q Powerball)
- Watch out: Defensive Ball Curl deals damage back to Vladimir for each basic attack.

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Maokai | +1.41 | 1.68 | 0.27 |  |
| 2 | Zaahen | +1.39 | 1.71 | 0.32 |  |
| 3 | Morgana | +1.26 | 1.50 | 0.24 |  |
| 4 | Fizz | +1.23 | 1.50 | 0.27 |  |
| 5 | Rek'Sai | +1.21 | 1.51 | 0.30 |  |
| 6 | Lissandra | +1.17 | 1.39 | 0.22 |  |
| 7 | Bard | +1.15 | 1.53 | 0.38 |  |
| 8 | Alistar | +1.14 | 1.46 | 0.32 |  |
| 9 | Fiora | +1.13 | 1.45 | 0.32 |  |
| 10 | Vladimir | +1.10 | 1.49 | 0.39 |  |
| 11 | Evelynn | +1.10 | 1.37 | 0.27 |  |
| 12 | Xayah | +1.09 | 1.47 | 0.38 |  |
| 13 | Aurora | +1.08 | 1.37 | 0.29 |  |
| 14 | Kled | +1.07 | 1.48 | 0.41 |  |
| 15 | Udyr | +1.06 | 1.47 | 0.41 |  |
| 16 | Nocturne | +1.05 | 1.43 | 0.38 |  |
| 17 | Camille | +1.03 | 1.41 | 0.38 |  |
| 18 | Shaco | +1.02 | 1.34 | 0.32 |  |
| 19 | Sion | +0.96 | 1.53 | 0.57 |  |
| 20 | Rell | +0.90 | 1.25 | 0.35 |  |
| 21 | Gwen | +0.88 | 1.24 | 0.36 |  |
| 22 | Sivir | +0.86 | 1.36 | 0.50 |  |
| 23 | Kalista | +0.82 | 1.14 | 0.32 |  |
| 24 | Gangplank | +0.78 | 1.07 | 0.29 |  |
| 25 | Olaf | +0.77 | 1.15 | 0.38 |  |
| 26 | Zed | +0.77 | 1.06 | 0.29 |  |
| 27 | Milio | +0.73 | 1.11 | 0.38 |  |
| 28 | Rengar | +0.73 | 1.11 | 0.38 |  |
| 29 | Master Yi | +0.69 | 1.50 | 0.81 |  |
| 30 | Heimerdinger | +0.63 | 0.83 | 0.20 |  |
| 31 | Cassiopeia | +0.59 | 0.81 | 0.22 | grounding (Miasma) |
| 32 | Lulu | +0.54 | 0.90 | 0.36 |  |
| 33 | Kayle | +0.53 | 0.89 | 0.36 |  |
| 34 | Anivia | +0.53 | 0.77 | 0.24 |  |
| 35 | Thresh | +0.50 | 0.74 | 0.24 |  |
| 36 | Gnar | +0.49 | 0.83 | 0.34 |  |
| 37 | K'Sante | +0.48 | 0.91 | 0.43 |  |
| 38 | Singed | +0.47 | 0.74 | 0.27 | grounding (Mega Adhesive) |
| 39 | Nami | +0.45 | 0.67 | 0.22 |  |
| 40 | Xin Zhao | +0.44 | 0.88 | 0.44 |  |
| 41 | Yuumi | +0.43 | 1.68 | 1.25 |  |
| 42 | Sejuani | +0.42 | 0.74 | 0.32 |  |
| 43 | Malzahar | +0.41 | 1.43 | 1.02 |  |
| 44 | Blitzcrank | +0.41 | 0.77 | 0.36 |  |
| 45 | Viktor | +0.40 | 0.72 | 0.32 |  |
| 46 | Seraphine | +0.40 | 0.69 | 0.29 |  |
| 47 | Renata Glasc | +0.37 | 0.75 | 0.38 |  |
| 48 | Yone | +0.37 | 0.64 | 0.27 |  |
| 49 | Teemo | +0.36 | 0.72 | 0.36 |  |
| 50 | Vex | +0.35 | 0.62 | 0.27 |  |
| 51 | Brand | +0.35 | 0.57 | 0.22 |  |
| 52 | Cho'Gath | +0.34 | 0.63 | 0.29 |  |
| 53 | Ornn | +0.33 | 0.60 | 0.27 |  |
| 54 | Zilean | +0.30 | 0.62 | 0.32 |  |
| 55 | Garen | +0.28 | 0.71 | 0.43 |  |
| 56 | Mordekaiser | +0.28 | 0.60 | 0.32 |  |
| 57 | Elise | +0.27 | 0.59 | 0.32 |  |
| 58 | Kennen | +0.27 | 0.56 | 0.29 |  |
| 59 | Urgot | +0.27 | 0.54 | 0.27 |  |
| 60 | Hwei | +0.27 | 0.50 | 0.23 |  |
| 61 | Annie | +0.27 | 0.49 | 0.22 |  |
| 62 | Swain | +0.27 | 0.48 | 0.21 |  |
| 63 | Kayn | +0.26 | 1.40 | 1.14 |  |
| 64 | Rakan | +0.26 | 0.55 | 0.29 |  |
| 65 | Jayce | +0.25 | 0.57 | 0.32 |  |
| 66 | Vayne | +0.24 | 0.67 | 0.43 |  |
| 67 | Aurelion Sol | +0.24 | 0.64 | 0.40 |  |
| 68 | Draven | +0.24 | 0.60 | 0.36 |  |
| 69 | Yasuo | +0.24 | 0.53 | 0.29 |  |
| 70 | Ziggs | +0.24 | 0.51 | 0.27 |  |
| 71 | Ahri | +0.24 | 0.46 | 0.22 |  |
| 72 | Zoe | +0.23 | 0.55 | 0.32 |  |
| 73 | Veigar | +0.23 | 0.47 | 0.24 |  |
| 74 | Leona | +0.22 | 0.51 | 0.29 |  |
| 75 | Soraka | +0.22 | 0.49 | 0.27 |  |
| 76 | Syndra | +0.22 | 0.44 | 0.22 |  |
| 77 | Riven | +0.18 | 0.56 | 0.38 |  |
| 78 | Sett | +0.17 | 0.49 | 0.32 |  |
| 79 | Ashe | +0.16 | 0.52 | 0.36 |  |
| 80 | Orianna | +0.16 | 0.43 | 0.27 |  |
| 81 | Sona | +0.15 | 0.56 | 0.41 |  |
| 82 | Tristana | +0.15 | 0.51 | 0.36 |  |
| 83 | Azir | +0.15 | 0.42 | 0.27 |  |
| 84 | Zyra | +0.15 | 0.39 | 0.24 |  |
| 85 | Neeko | +0.15 | 0.37 | 0.22 |  |
| 86 | Aphelios | +0.13 | 0.51 | 0.38 |  |
| 87 | Jax | +0.13 | 0.45 | 0.32 |  |
| 88 | Amumu | +0.12 | 0.39 | 0.27 |  |
| 89 | Malphite | +0.11 | 0.40 | 0.29 |  |
| 90 | Braum | +0.10 | 0.42 | 0.32 |  |
| 91 | Volibear | +0.08 | 0.40 | 0.32 |  |
| 92 | Nilah | +0.06 | 0.56 | 0.50 |  |
| 93 | Irelia | +0.05 | 0.32 | 0.27 |  |
| 94 | Shyvana | +0.04 | 0.33 | 0.29 |  |
| 95 | Lillia | +0.04 | 0.26 | 0.22 |  |
| 96 | Kassadin | +0.03 | 0.32 | 0.29 |  |
| 97 | Zeri | 0.00 | 0.44 | 0.44 |  |
| 98 | Twitch | 0.00 | 0.43 | 0.43 |  |
| 99 | Kai'Sa | 0.00 | 0.38 | 0.38 |  |
| 100 | Yunara | 0.00 | 0.36 | 0.36 |  |
| 101 | Corki | 0.00 | 0.32 | 0.32 |  |
| 102 | Ezreal | 0.00 | 0.32 | 0.32 |  |
| 103 | Senna | 0.00 | 0.32 | 0.32 |  |
| 104 | Smolder | 0.00 | 0.32 | 0.32 |  |
| 105 | Nidalee | 0.00 | 0.30 | 0.30 |  |
| 106 | Jinx | 0.00 | 0.29 | 0.29 |  |
| 107 | Lux | 0.00 | 0.29 | 0.29 |  |
| 108 | Mel | 0.00 | 0.27 | 0.27 |  |
| 109 | Karma | 0.00 | 0.22 | 0.22 |  |
| 110 | LeBlanc | 0.00 | 0.22 | 0.22 |  |
| 111 | Skarner | -0.01 | 0.31 | 0.32 |  |
| 112 | Renekton | -0.02 | 0.30 | 0.32 |  |
| 113 | Samira | -0.02 | 0.30 | 0.32 |  |
| 114 | Kog'Maw | -0.02 | 0.27 | 0.29 |  |
| 115 | Sylas | -0.02 | 0.27 | 0.29 |  |
| 116 | Kindred | -0.03 | 0.47 | 0.50 |  |
| 117 | Aatrox | -0.03 | 0.35 | 0.38 |  |
| 118 | Nasus | -0.03 | 0.29 | 0.32 |  |
| 119 | Pyke | -0.06 | 0.55 | 0.61 |  |
| 120 | Bel'Veth | -0.08 | 0.30 | 0.38 |  |
| 121 | Graves | -0.08 | 0.24 | 0.32 |  |
| 122 | Ambessa | -0.10 | 0.15 | 0.25 |  |
| 123 | Quinn | -0.11 | 0.68 | 0.79 |  |
| 124 | Hecarim | -0.11 | 0.21 | 0.32 |  |
| 125 | Diana | -0.11 | 0.16 | 0.27 |  |
| 126 | Lee Sin | -0.11 | 0.16 | 0.27 |  |
| 127 | Taric | -0.14 | 0.24 | 0.38 |  |
| 128 | Yorick | -0.14 | 0.24 | 0.38 |  |
| 129 | Darius | -0.14 | 0.22 | 0.36 |  |
| 130 | Jarvan IV | -0.15 | 0.21 | 0.36 |  |
| 131 | Qiyana | -0.15 | 0.15 | 0.30 |  |
| 132 | Nautilus | -0.16 | 0.16 | 0.32 |  |
| 133 | Illaoi | -0.16 | 0.13 | 0.29 |  |
| 134 | Warwick | -0.18 | 1.52 | 1.70 |  |
| 135 | Trundle | -0.19 | 0.22 | 0.41 |  |
| 136 | Varus | -0.22 | 0.27 | 0.49 |  |
| 137 | Gragas | -0.24 | 0.40 | 0.64 |  |
| 138 | Briar | -0.24 | 0.16 | 0.40 |  |
| 139 | Kha'Zix | -0.24 | 0.00 | 0.24 |  |
| 140 | Taliyah | -0.28 | 0.95 | 1.23 |  |
| 141 | Vel'Koz | -0.29 | 0.54 | 0.83 |  |
| 142 | Akali | -0.29 | 0.00 | 0.29 |  |
| 143 | Rumble | -0.29 | 0.00 | 0.29 |  |
| 144 | Ivern | -0.32 | 0.19 | 0.51 |  |
| 145 | Dr. Mundo | -0.32 | 0.00 | 0.32 |  |
| 146 | Ekko | -0.32 | 0.00 | 0.32 |  |
| 147 | Fiddlesticks | -0.34 | 0.79 | 1.13 |  |
| 148 | Viego | -0.34 | 0.61 | 0.95 |  |
| 149 | Twisted Fate | -0.35 | 0.78 | 1.13 |  |
| 150 | Wukong | -0.35 | 0.15 | 0.50 |  |
| 151 | Talon | -0.36 | 0.00 | 0.36 |  |
| 152 | Locke | -0.38 | 0.00 | 0.38 |  |
| 153 | Xerath | -0.40 | 0.52 | 0.92 |  |
| 154 | Janna | -0.42 | 0.74 | 1.16 |  |
| 155 | Tryndamere | -0.43 | 0.00 | 0.43 |  |
| 156 | Zac | -0.49 | 0.73 | 1.22 |  |
| 157 | Tahm Kench | -0.51 | 0.78 | 1.29 |  |
| 158 | Poppy | -0.52 | 0.15 | 0.67 |  |
| 159 | Caitlyn | -0.56 | 0.36 | 0.92 |  |
| 160 | Miss Fortune | -0.56 | 0.32 | 0.88 |  |
| 161 | Jhin | -0.56 | 0.27 | 0.83 |  |
| 162 | Lucian | -0.58 | 0.36 | 0.94 |  |
| 163 | Akshan | -0.58 | 0.34 | 0.92 |  |
| 164 | Karthus | -0.61 | 0.19 | 0.80 |  |
| 165 | Vi | -0.65 | 0.56 | 1.21 |  |
| 166 | Ryze | -0.70 | 0.24 | 0.94 |  |
| 167 | Shen | -0.72 | 0.56 | 1.28 |  |
| 168 | Galio | -0.75 | 0.70 | 1.45 |  |
| 169 | Pantheon | -0.76 | 0.56 | 1.32 |  |
| 170 | Nunu & Willump | -0.86 | 0.39 | 1.25 |  |
| 171 | Katarina | -0.88 | 0.00 | 0.88 |  |
| 172 | Naafiri | -1.19 | 0.00 | 1.19 |  |

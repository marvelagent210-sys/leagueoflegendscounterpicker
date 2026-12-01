# Counters to Braum (patch 26.21)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Braum: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Braum wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Braum --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Vayne | +0.85 | +1.00 | +1.00 | +1.00 | +0.07 | +1.00 | +0.82 |
| 2 | Trundle | +0.85 | +1.00 | +1.00 | +1.00 | +0.03 | +1.00 | +0.91 |
| 3 | Nasus | +0.84 | +1.00 | +1.00 | +1.00 | +0.08 | +1.00 | +0.56 |
| 4 | Fiora | +0.83 | +1.00 | +1.00 | +1.00 | +0.10 | – | +0.71 |
| 5 | Shyvana | +0.83 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | +0.39 |
| 6 | Yorick | +0.82 | +1.00 | +1.00 | +1.00 | +0.01 | – | +0.74 |
| 7 | Olaf | +0.82 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | +0.28 |
| 8 | Ashe | +0.82 | +1.00 | +1.00 | +1.00 | +0.07 | +1.00 | +0.16 |
| 9 | Poppy | +0.82 | +1.00 | +1.00 | +1.00 | +0.15 | – | +0.22 |
| 10 | Kalista | +0.81 | +1.00 | +1.00 | +1.00 | +0.11 | +1.00 | −0.03 |
| 11 | Yasuo | +0.81 | +1.00 | +1.00 | +1.00 | +0.04 | – | +0.38 |
| 12 | Tryndamere | +0.81 | +1.00 | +1.00 | +1.00 | +0.00 | – | +0.50 |
| 13 | Darius | +0.79 | +1.00 | +1.00 | +1.00 | +0.08 | – | +0.00 |
| 14 | Ivern | +0.79 | +1.00 | +1.00 | +1.00 | +0.02 | +1.00 | −0.32 |
| 15 | Kled | +0.79 | +1.00 | +1.00 | +1.00 | +0.02 | – | +0.07 |
| 16 | Volibear | +0.78 | +1.00 | +1.00 | +1.00 | +0.03 | – | −0.01 |
| 17 | Zaahen | +0.78 | +1.00 | +1.00 | +1.00 | +0.06 | – | −0.20 |
| 18 | Zac | +0.77 | +1.00 | +1.00 | +1.00 | −0.10 | – | +0.19 |
| 19 | Dr. Mundo | +0.77 | +1.00 | +1.00 | +1.00 | −0.06 | – | +0.04 |
| 20 | Aatrox | +0.77 | +1.00 | +1.00 | +1.00 | +0.07 | – | −0.43 |
| 21 | Ezreal | +0.69 | +1.00 | +0.96 | +0.48 | +0.01 | +1.00 | +0.00 |
| 22 | Morgana | +0.66 | +0.75 | +0.83 | +0.76 | +0.05 | +1.00 | +0.06 |
| 23 | Illaoi | +0.65 | +0.71 | +0.72 | +1.00 | +0.08 | +1.00 | −0.31 |
| 24 | Karma | +0.65 | +1.00 | +1.00 | +0.29 | +0.06 | +1.00 | −0.38 |
| 25 | Lulu | +0.65 | +1.00 | +1.00 | +1.00 | +0.06 | −0.55 | −0.12 |
| 26 | Jax | +0.61 | +1.00 | +1.00 | +1.00 | +0.02 | −1.00 | +0.15 |
| 27 | Sivir | +0.59 | +1.00 | +1.00 | +0.29 | +0.04 | +0.26 | −0.04 |
| 28 | Taric | +0.55 | +0.99 | +0.41 | +0.72 | −0.00 | – | +0.02 |
| 29 | Twisted Fate | +0.53 | +1.00 | +1.00 | −0.34 | +0.03 | +0.96 | −0.10 |
| 30 | Neeko | +0.48 | +1.00 | +1.00 | −0.62 | +0.04 | +0.93 | −0.00 |
| 31 | Aphelios | +0.47 | +1.00 | +1.00 | −0.58 | +0.03 | +1.00 | −0.35 |
| 32 | Corki | +0.40 | +1.00 | +1.00 | −0.98 | +0.02 | +1.00 | −0.06 |
| 33 | Mordekaiser | +0.40 | +0.88 | +0.76 | −0.31 | +0.05 | – | +0.12 |
| 34 | Gnar | +0.39 | +0.06 | +0.22 | +1.00 | +0.03 | +1.00 | +0.25 |
| 35 | Jinx | +0.37 | +0.99 | +1.00 | −0.99 | +0.04 | +0.82 | −0.35 |
| 36 | Kog'Maw | +0.35 | +1.00 | +1.00 | −1.00 | +0.05 | +0.52 | −0.09 |
| 37 | Quinn | +0.32 | +1.00 | +1.00 | −0.68 | +0.05 | −0.25 | −0.56 |
| 38 | Bel'Veth | +0.23 | +1.00 | −1.00 | +1.00 | +0.16 | – | −0.40 |
| 39 | Cho'Gath | +0.18 | +0.58 | +0.87 | −1.00 | +0.12 | – | −0.33 |
| 40 | Gwen | +0.10 | +0.03 | +0.95 | −1.00 | +0.14 | – | +0.43 |
| 41 | Singed | +0.09 | +0.04 | +0.10 | +0.23 | −0.02 | – | +0.05 |
| 42 | Wukong | +0.04 | −1.00 | +1.00 | +0.00 | +0.10 | – | +0.38 |
| 43 | Anivia | +0.03 | −0.08 | +0.08 | +0.13 | −0.14 | +0.09 | +0.23 |
| 44 | Hwei | −0.01 | +0.09 | +0.05 | −0.16 | +0.05 | −0.16 | −0.05 |
| 45 | Shen | −0.05 | −1.00 | +0.02 | +1.00 | +0.00 | – | −0.03 |
| 46 | Milio | −0.05 | +0.28 | +0.17 | −0.77 | +0.09 | −0.19 | −0.11 |
| 47 | Kayle | −0.08 | +0.83 | −0.76 | −1.00 | +0.04 | +0.98 | −0.07 |
| 48 | Tahm Kench | −0.12 | −0.04 | −0.02 | −0.54 | +0.12 | – | −0.07 |
| 49 | Heimerdinger | −0.20 | +0.01 | +0.01 | −0.90 | +0.04 | −0.27 | +0.07 |
| 50 | Zilean | −0.20 | −0.87 | −0.94 | +0.66 | +0.03 | +1.00 | +0.26 |
| 51 | Annie | −0.22 | −0.47 | −0.06 | −0.34 | +0.03 | −0.25 | +0.07 |
| 52 | Senna | −0.22 | +0.10 | +0.05 | −1.00 | +0.03 | −0.58 | −0.12 |
| 53 | Vel'Koz | −0.23 | +0.13 | +0.01 | −0.96 | +0.10 | −0.85 | −0.04 |
| 54 | Brand | −0.27 | −0.48 | −0.32 | −0.11 | +0.02 | −0.29 | −0.31 |
| 55 | Syndra | −0.28 | −0.49 | +0.02 | −0.55 | +0.06 | −0.63 | −0.01 |
| 56 | Elise | −0.29 | −0.11 | +0.13 | −1.00 | +0.02 | −1.00 | −0.05 |
| 57 | Zyra | −0.31 | −0.23 | −0.18 | −0.76 | +0.01 | −0.50 | −0.09 |
| 58 | Miss Fortune | −0.35 | +0.35 | −0.54 | −1.00 | +0.04 | −1.00 | −0.18 |
| 59 | Xin Zhao | −0.40 | −0.39 | −0.26 | −1.00 | +0.03 | – | −0.11 |
| 60 | Zeri | −0.45 | −0.55 | −0.93 | −1.00 | +0.04 | +1.00 | +0.31 |
| 61 | Lucian | −0.47 | −0.84 | −0.73 | −0.97 | +0.06 | +1.00 | +0.20 |
| 62 | Rammus | −0.48 | +0.00 | −1.00 | −1.00 | +0.05 | – | +0.19 |
| 63 | Lillia | −0.48 | −0.83 | −1.00 | −0.75 | +0.05 | +1.00 | +0.35 |
| 64 | Bard | −0.49 | −0.64 | −0.96 | −0.95 | +0.03 | +0.98 | −0.12 |
| 65 | Renekton | −0.50 | +0.00 | −1.00 | −1.00 | −0.02 | – | +0.02 |
| 66 | Maokai | −0.50 | −1.00 | −0.01 | −1.00 | +0.04 | – | −0.10 |
| 67 | Udyr | −0.52 | −1.00 | +0.00 | −1.00 | +0.03 | −1.00 | +0.56 |
| 68 | Sion | −0.54 | −1.00 | −0.63 | −0.50 | +0.02 | – | +0.32 |
| 69 | Mel | −0.56 | −1.00 | −0.33 | −0.77 | +0.06 | −0.94 | +0.11 |
| 70 | Lux | −0.58 | −0.80 | −0.34 | −1.00 | +0.05 | −0.92 | −0.24 |
| 71 | Soraka | −0.60 | −0.93 | −0.23 | −0.98 | +0.02 | −1.00 | −0.30 |
| 72 | Nami | −0.62 | −0.35 | −0.94 | −0.99 | +0.02 | −0.91 | −0.21 |
| 73 | Aurora | −0.63 | −1.00 | −0.98 | −1.00 | +0.05 | +0.52 | +0.16 |
| 74 | Lissandra | −0.68 | −1.00 | −1.00 | −1.00 | +0.04 | +0.07 | +0.24 |
| 75 | Jhin | −0.69 | −0.89 | −0.63 | −1.00 | +0.01 | −0.99 | −0.21 |
| 76 | Rengar | −0.69 | −1.00 | −1.00 | −1.00 | +0.49 | – | +0.10 |
| 77 | Aurelion Sol | −0.70 | −1.00 | −1.00 | −1.00 | +0.26 | −0.25 | −0.27 |
| 78 | Caitlyn | −0.70 | −0.89 | −0.80 | −1.00 | +0.03 | −0.67 | −0.43 |
| 79 | Gangplank | −0.72 | −0.95 | −1.00 | −1.00 | +0.09 | – | +0.45 |
| 80 | Master Yi | −0.72 | −1.00 | −1.00 | −1.00 | +0.10 | −0.87 | +0.98 |
| 81 | Riven | −0.73 | −1.00 | −1.00 | −0.96 | +0.20 | – | +0.15 |
| 82 | K'Sante | −0.74 | −1.00 | −1.00 | −1.00 | +0.14 | – | +0.34 |
| 83 | Gragas | −0.74 | −1.00 | −1.00 | −1.00 | +0.17 | – | +0.25 |
| 84 | Jayce | −0.74 | −1.00 | −1.00 | −1.00 | +0.10 | – | +0.37 |
| 85 | Jarvan IV | −0.74 | −1.00 | −1.00 | −1.00 | +0.09 | – | +0.41 |
| 86 | Ambessa | −0.74 | −1.00 | −1.00 | −1.00 | +0.15 | – | +0.22 |
| 87 | Teemo | −0.74 | −1.00 | −0.80 | −1.00 | +0.06 | −1.00 | −0.04 |
| 88 | Nocturne | −0.75 | −1.00 | −1.00 | −1.00 | +0.01 | – | +0.54 |
| 89 | Kassadin | −0.75 | −1.00 | −1.00 | −1.00 | +0.06 | – | +0.39 |
| 90 | Yunara | −0.75 | −0.92 | −0.90 | −0.97 | +0.07 | −0.93 | −0.35 |
| 91 | Sylas | −0.75 | −1.00 | −1.00 | −1.00 | +0.16 | – | +0.04 |
| 92 | Zed | −0.75 | −1.00 | −1.00 | −1.00 | +0.02 | – | +0.42 |
| 93 | Tristana | −0.75 | −1.00 | −1.00 | −1.00 | +0.06 | −0.55 | −0.14 |
| 94 | Kennen | −0.75 | −1.00 | −1.00 | −1.00 | +0.06 | −0.68 | +0.09 |
| 95 | Camille | −0.76 | −1.00 | −1.00 | −1.00 | +0.02 | – | +0.35 |
| 96 | Evelynn | −0.76 | −1.00 | −1.00 | −1.00 | +0.12 | – | +0.05 |
| 97 | Pantheon | −0.76 | −1.00 | −1.00 | −1.00 | +0.14 | – | −0.06 |
| 98 | Ornn | −0.76 | −1.00 | −1.00 | −1.00 | +0.13 | – | −0.05 |
| 99 | Nautilus | −0.76 | −1.00 | −1.00 | −1.00 | +0.07 | – | +0.13 |
| 100 | Naafiri | −0.76 | −1.00 | −1.00 | −1.00 | +0.04 | – | +0.20 |
| 101 | Varus | −0.76 | −0.95 | −0.96 | −1.00 | +0.02 | −0.93 | +0.11 |
| 102 | Sejuani | −0.76 | −1.00 | −1.00 | −1.00 | +0.03 | – | +0.22 |
| 103 | Skarner | −0.76 | −1.00 | −1.00 | −1.00 | +0.10 | – | −0.01 |
| 104 | Hecarim | −0.76 | −1.00 | −1.00 | −1.00 | +0.10 | – | −0.01 |
| 105 | Amumu | −0.76 | −1.00 | −1.00 | −1.00 | +0.02 | – | +0.19 |
| 106 | Fizz | −0.76 | −1.00 | −1.00 | −1.00 | +0.07 | – | +0.02 |
| 107 | Malphite | −0.76 | −1.00 | −1.00 | −1.00 | +0.03 | – | +0.14 |
| 108 | Alistar | −0.77 | −1.00 | −1.00 | −1.00 | +0.08 | – | −0.01 |
| 109 | Nunu & Willump | −0.77 | −1.00 | −1.00 | −1.00 | +0.08 | – | −0.03 |
| 110 | Galio | −0.77 | −1.00 | −1.00 | −1.00 | +0.09 | – | −0.07 |
| 111 | Rek'Sai | −0.77 | −1.00 | −1.00 | −1.00 | +0.03 | – | +0.08 |
| 112 | Lee Sin | −0.77 | −1.00 | −1.00 | −1.00 | +0.08 | – | −0.06 |
| 113 | Rumble | −0.77 | −1.00 | −1.00 | −1.00 | +0.03 | – | +0.05 |
| 114 | Vi | −0.77 | −1.00 | −1.00 | −1.00 | +0.03 | – | +0.05 |
| 115 | Qiyana | −0.77 | −1.00 | −1.00 | −1.00 | +0.01 | – | +0.11 |
| 116 | Garen | −0.77 | −1.00 | −1.00 | −1.00 | +0.10 | – | −0.15 |
| 117 | Sett | −0.77 | −1.00 | −1.00 | −1.00 | +0.06 | – | −0.08 |
| 118 | Irelia | −0.77 | −1.00 | −1.00 | −1.00 | +0.05 | – | −0.05 |
| 119 | Yone | −0.77 | −1.00 | −1.00 | −1.00 | +0.07 | – | −0.11 |
| 120 | Leona | −0.77 | −1.00 | −1.00 | −1.00 | −0.00 | – | +0.07 |
| 121 | Xayah | −0.77 | −0.99 | −0.96 | −1.00 | +0.04 | −0.87 | −0.11 |
| 122 | Warwick | −0.77 | −1.00 | −1.00 | −1.00 | +0.04 | – | −0.06 |
| 123 | Nilah | −0.78 | −1.00 | −1.00 | −1.00 | +0.13 | −1.00 | +0.12 |
| 124 | Pyke | −0.78 | −1.00 | −1.00 | −1.00 | +0.01 | – | +0.00 |
| 125 | Shaco | −0.78 | −1.00 | −1.00 | −1.00 | +0.04 | – | −0.10 |
| 126 | Diana | −0.78 | −1.00 | −1.00 | −1.00 | +0.07 | – | −0.19 |
| 127 | Kayn | −0.78 | −1.00 | −1.00 | −1.00 | +0.02 | – | −0.06 |
| 128 | Viego | −0.78 | −1.00 | −1.00 | −1.00 | +0.10 | – | −0.31 |
| 129 | Akali | −0.78 | −1.00 | −1.00 | −1.00 | +0.00 | – | −0.01 |
| 130 | Rakan | −0.78 | −1.00 | −1.00 | −0.97 | +0.02 | −1.00 | +0.23 |
| 131 | Azir | −0.78 | −0.98 | −1.00 | −1.00 | +0.04 | −0.99 | +0.17 |
| 132 | Locke | −0.78 | −1.00 | −1.00 | −1.00 | +0.02 | – | −0.12 |
| 133 | Orianna | −0.78 | −0.96 | −1.00 | −1.00 | +0.04 | −1.00 | −0.02 |
| 134 | Blitzcrank | −0.79 | −1.00 | −1.00 | −1.00 | +0.04 | – | −0.26 |
| 135 | Taliyah | −0.79 | −1.00 | −1.00 | −1.00 | +0.08 | −1.00 | +0.03 |
| 136 | Kha'Zix | −0.79 | −1.00 | −1.00 | −1.00 | −0.10 | – | +0.13 |
| 137 | Ziggs | −0.79 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | +0.01 |
| 138 | Karthus | −0.79 | −1.00 | −1.00 | −1.00 | +0.09 | −1.00 | −0.05 |
| 139 | Briar | −0.79 | −1.00 | −1.00 | −0.96 | −0.03 | – | −0.28 |
| 140 | Ahri | −0.79 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | +0.12 |
| 141 | Fiddlesticks | −0.79 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | +0.04 |
| 142 | Samira | −0.79 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | +0.08 |
| 143 | Cassiopeia | −0.79 | −1.00 | −1.00 | −1.00 | +0.09 | −1.00 | −0.15 |
| 144 | Sona | −0.80 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | −0.02 |
| 145 | Viktor | −0.80 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | +0.01 |
| 146 | Xerath | −0.80 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | −0.03 |
| 147 | Katarina | −0.80 | −1.00 | −1.00 | −1.00 | −0.08 | – | −0.14 |
| 148 | Talon | −0.80 | −1.00 | −1.00 | −1.00 | −0.03 | – | −0.29 |
| 149 | Smolder | −0.80 | −0.98 | −1.00 | −1.00 | +0.09 | −1.00 | −0.32 |
| 150 | Urgot | −0.80 | −1.00 | −1.00 | −1.00 | +0.11 | −1.00 | −0.32 |
| 151 | Vex | −0.80 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −0.02 |
| 152 | Swain | −0.80 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | −0.22 |
| 153 | Veigar | −0.80 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | −0.08 |
| 154 | Kindred | −0.80 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | −0.18 |
| 155 | Twitch | −0.80 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | −0.27 |
| 156 | Akshan | −0.80 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | −0.19 |
| 157 | Zoe | −0.80 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.15 |
| 158 | Malzahar | −0.80 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.17 |
| 159 | Rell | −0.80 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.24 |
| 160 | Yuumi | −0.80 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | −0.14 |
| 161 | Draven | −0.81 | −0.98 | −1.00 | −1.00 | +0.03 | −1.00 | −0.28 |
| 162 | Kai'Sa | −0.81 | −0.99 | −1.00 | −1.00 | +0.04 | −0.93 | −0.43 |
| 163 | Graves | −0.81 | −1.00 | −1.00 | −1.00 | +0.12 | −1.00 | −0.57 |
| 164 | Janna | −0.81 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.33 |
| 165 | Ekko | −0.81 | −1.00 | −1.00 | −1.00 | −0.09 | – | −0.34 |
| 166 | Thresh | −0.81 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | −0.32 |
| 167 | Seraphine | −0.81 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.36 |
| 168 | LeBlanc | −0.82 | −1.00 | −1.00 | −1.00 | +0.00 | −1.00 | −0.31 |
| 169 | Nidalee | −0.82 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | −0.42 |
| 170 | Vladimir | −0.82 | −1.00 | −1.00 | −1.00 | −0.09 | −1.00 | −0.20 |
| 171 | Ryze | −0.83 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.70 |
| 172 | Renata Glasc | −0.84 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.86 |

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
| 31 | Mel | +0.18 | 1.19 | 1.01 | projectile block (Rebuttal) |
| 32 | Rengar | +0.18 | 0.88 | 0.70 |  |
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

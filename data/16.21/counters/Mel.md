# Counters to Mel (patch 26.21)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Mel: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Mel wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Mel --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Rengar | +0.87 | +1.00 | +1.00 | +1.00 | +0.41 | +1.00 | +0.19 |
| 2 | Jarvan IV | +0.86 | +1.00 | +1.00 | +1.00 | +0.17 | +1.00 | +0.70 |
| 3 | Zaahen | +0.85 | +1.00 | +1.00 | +1.00 | +0.10 | +1.00 | +0.81 |
| 4 | Poppy | +0.85 | +1.00 | +1.00 | +1.00 | +0.20 | +1.00 | +0.43 |
| 5 | Gangplank | +0.85 | +1.00 | +1.00 | +1.00 | +0.13 | +1.00 | +0.60 |
| 6 | Sylas | +0.85 | +1.00 | +1.00 | +1.00 | +0.13 | +1.00 | +0.57 |
| 7 | K'Sante | +0.84 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | +0.93 |
| 8 | Master Yi | +0.84 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | +0.86 |
| 9 | Nilah | +0.84 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | +0.65 |
| 10 | Camille | +0.84 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | +0.86 |
| 11 | Volibear | +0.83 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.74 |
| 12 | Yorick | +0.83 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | +0.92 |
| 13 | Warwick | +0.83 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | +0.46 |
| 14 | Diana | +0.83 | +1.00 | +1.00 | +1.00 | +0.06 | +1.00 | +0.34 |
| 15 | Pantheon | +0.82 | +1.00 | +1.00 | +1.00 | +0.08 | +1.00 | +0.24 |
| 16 | Udyr | +0.82 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | +0.75 |
| 17 | Trundle | +0.82 | +1.00 | +1.00 | +1.00 | −0.14 | +1.00 | +0.88 |
| 18 | Riven | +0.82 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.57 |
| 19 | Jax | +0.82 | +1.00 | +1.00 | +1.00 | +0.03 | +1.00 | +0.38 |
| 20 | Fiora | +0.82 | +1.00 | +1.00 | +1.00 | −0.12 | +1.00 | +0.73 |
| 21 | Shyvana | +0.82 | +1.00 | +1.00 | +1.00 | −0.15 | +1.00 | +0.79 |
| 22 | Rammus | +0.82 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.44 |
| 23 | Tryndamere | +0.82 | +1.00 | +1.00 | +1.00 | −0.12 | +1.00 | +0.70 |
| 24 | Renekton | +0.82 | +1.00 | +1.00 | +1.00 | +0.00 | +1.00 | +0.33 |
| 25 | Wukong | +0.82 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.41 |
| 26 | Kassadin | +0.81 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.39 |
| 27 | Vi | +0.81 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | +0.31 |
| 28 | Nocturne | +0.81 | +1.00 | +1.00 | +1.00 | −0.12 | +1.00 | +0.59 |
| 29 | Xin Zhao | +0.81 | +1.00 | +1.00 | +1.00 | +0.08 | +1.00 | −0.01 |
| 30 | Alistar | +0.81 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | +0.22 |
| 31 | Mordekaiser | +0.81 | +1.00 | +1.00 | +1.00 | −0.10 | +1.00 | +0.48 |
| 32 | Sett | +0.81 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | +0.32 |
| 33 | Kled | +0.81 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | +0.20 |
| 34 | Jayce | +0.81 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.27 |
| 35 | Fizz | +0.81 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | +0.33 |
| 36 | Zeri | +0.81 | +1.00 | +1.00 | +1.00 | −0.09 | – | +0.75 |
| 37 | Nasus | +0.80 | +1.00 | +1.00 | +1.00 | −0.11 | +1.00 | +0.42 |
| 38 | Zed | +0.80 | +1.00 | +1.00 | +1.00 | −0.14 | +1.00 | +0.44 |
| 39 | Vayne | +0.80 | +1.00 | +1.00 | +1.00 | −0.08 | – | +0.66 |
| 40 | Olaf | +0.80 | +1.00 | +1.00 | +1.00 | −0.17 | +1.00 | +0.46 |
| 41 | Orianna | +0.80 | +1.00 | +1.00 | +1.00 | +0.01 | – | +0.34 |
| 42 | Lee Sin | +0.80 | +1.00 | +1.00 | +1.00 | −0.10 | +1.00 | +0.25 |
| 43 | Maokai | +0.80 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.05 |
| 44 | Bel'Veth | +0.80 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | −0.10 |
| 45 | Annie | +0.80 | +1.00 | +1.00 | +1.00 | +0.05 | – | +0.18 |
| 46 | Yasuo | +0.80 | +0.96 | +0.99 | +1.00 | −0.01 | +1.00 | +0.21 |
| 47 | Ziggs | +0.79 | +1.00 | +1.00 | +1.00 | +0.07 | – | +0.09 |
| 48 | Azir | +0.79 | +1.00 | +1.00 | +1.00 | +0.04 | – | +0.11 |
| 49 | Sion | +0.79 | +1.00 | +1.00 | +0.90 | −0.09 | +1.00 | +0.49 |
| 50 | Jhin | +0.79 | +1.00 | +1.00 | +1.00 | +0.08 | – | −0.05 |
| 51 | Tristana | +0.79 | +1.00 | +1.00 | +1.00 | −0.11 | +1.00 | +0.09 |
| 52 | Rumble | +0.79 | +1.00 | +1.00 | +1.00 | −0.08 | +0.88 | +0.20 |
| 53 | Gwen | +0.79 | +1.00 | +1.00 | +1.00 | −0.24 | +1.00 | +0.43 |
| 54 | Cho'Gath | +0.78 | +1.00 | +1.00 | +1.00 | −0.08 | +1.00 | −0.09 |
| 55 | Cassiopeia | +0.78 | +1.00 | +1.00 | +1.00 | +0.06 | – | −0.07 |
| 56 | Heimerdinger | +0.78 | +1.00 | +1.00 | +1.00 | +0.01 | – | +0.06 |
| 57 | Aurora | +0.78 | +1.00 | +1.00 | +1.00 | −0.09 | – | +0.36 |
| 58 | Corki | +0.78 | +1.00 | +1.00 | +1.00 | +0.04 | – | −0.06 |
| 59 | Aphelios | +0.78 | +1.00 | +1.00 | +1.00 | +0.07 | – | −0.15 |
| 60 | Caitlyn | +0.78 | +1.00 | +1.00 | +1.00 | −0.07 | +0.99 | −0.15 |
| 61 | Twitch | +0.78 | +1.00 | +1.00 | +1.00 | +0.06 | – | −0.14 |
| 62 | Fiddlesticks | +0.78 | +1.00 | +1.00 | +1.00 | −0.06 | – | +0.18 |
| 63 | Lucian | +0.78 | +1.00 | +1.00 | +1.00 | −0.07 | – | +0.22 |
| 64 | Milio | +0.78 | +1.00 | +1.00 | +1.00 | +0.06 | – | −0.20 |
| 65 | Vel'Koz | +0.78 | +1.00 | +0.98 | +1.00 | +0.04 | – | −0.05 |
| 66 | Irelia | +0.78 | +1.00 | +1.00 | +1.00 | −0.13 | +1.00 | −0.11 |
| 67 | Kennen | +0.77 | +1.00 | +1.00 | +1.00 | −0.12 | – | +0.29 |
| 68 | Kog'Maw | +0.77 | +1.00 | +1.00 | +1.00 | −0.08 | – | +0.17 |
| 69 | Zac | +0.77 | +1.00 | +1.00 | +1.00 | −0.20 | +1.00 | +0.07 |
| 70 | Yunara | +0.77 | +1.00 | +1.00 | +1.00 | −0.05 | – | +0.00 |
| 71 | Malzahar | +0.77 | +1.00 | +1.00 | +1.00 | −0.05 | – | −0.01 |
| 72 | Hwei | +0.77 | +1.00 | +0.99 | +1.00 | −0.03 | – | −0.04 |
| 73 | Neeko | +0.77 | +1.00 | +1.00 | +1.00 | −0.01 | – | −0.16 |
| 74 | Lulu | +0.77 | +1.00 | +1.00 | +1.00 | −0.02 | – | −0.12 |
| 75 | Miss Fortune | +0.77 | +1.00 | +1.00 | +1.00 | −0.11 | – | +0.14 |
| 76 | Smolder | +0.77 | +1.00 | +1.00 | +1.00 | −0.08 | – | +0.01 |
| 77 | Dr. Mundo | +0.77 | +1.00 | +1.00 | +1.00 | −0.21 | +1.00 | −0.06 |
| 78 | Ashe | +0.76 | +1.00 | +1.00 | +1.00 | +0.06 | – | −0.40 |
| 79 | Zoe | +0.76 | +1.00 | +1.00 | +1.00 | −0.07 | – | −0.02 |
| 80 | Kalista | +0.76 | +1.00 | +1.00 | +1.00 | −0.05 | – | −0.10 |
| 81 | Sejuani | +0.76 | +1.00 | +0.99 | +1.00 | −0.03 | +0.60 | +0.19 |
| 82 | Akshan | +0.76 | +1.00 | +1.00 | +1.00 | −0.09 | – | +0.02 |
| 83 | Anivia | +0.76 | +1.00 | +1.00 | +1.00 | −0.14 | – | +0.16 |
| 84 | Swain | +0.76 | +1.00 | +1.00 | +1.00 | −0.07 | – | −0.05 |
| 85 | Xayah | +0.76 | +1.00 | +1.00 | +1.00 | −0.08 | – | −0.06 |
| 86 | Kayle | +0.76 | +1.00 | +1.00 | +1.00 | −0.04 | – | −0.19 |
| 87 | Varus | +0.76 | +1.00 | +1.00 | +1.00 | −0.01 | – | −0.30 |
| 88 | Yone | +0.76 | +1.00 | +1.00 | +1.00 | −0.11 | +0.59 | +0.34 |
| 89 | Jinx | +0.76 | +1.00 | +1.00 | +1.00 | −0.01 | – | −0.30 |
| 90 | Kindred | +0.76 | +1.00 | +1.00 | +1.00 | −0.13 | – | +0.04 |
| 91 | Tahm Kench | +0.75 | +0.96 | +0.96 | +1.00 | −0.12 | +1.00 | −0.18 |
| 92 | Samira | +0.75 | +1.00 | +1.00 | +1.00 | −0.12 | – | −0.07 |
| 93 | Teemo | +0.75 | +1.00 | +1.00 | +1.00 | −0.14 | – | −0.03 |
| 94 | Ivern | +0.75 | +1.00 | +1.00 | +1.00 | −0.12 | – | −0.12 |
| 95 | Aatrox | +0.75 | +1.00 | +0.94 | +1.00 | −0.20 | +1.00 | −0.18 |
| 96 | Twisted Fate | +0.75 | +1.00 | +1.00 | +1.00 | −0.10 | – | −0.26 |
| 97 | Ryze | +0.74 | +0.95 | +0.96 | +1.00 | +0.00 | – | −0.17 |
| 98 | Lillia | +0.74 | +0.88 | +0.90 | +1.00 | −0.13 | +1.00 | +0.32 |
| 99 | Kai'Sa | +0.73 | +1.00 | +1.00 | +1.00 | −0.23 | – | −0.14 |
| 100 | Singed | +0.72 | +1.00 | +0.69 | +1.00 | −0.09 | +1.00 | +0.30 |
| 101 | Ambessa | +0.70 | +1.00 | +1.00 | +1.00 | −0.16 | +0.00 | +0.47 |
| 102 | Rell | +0.68 | +1.00 | +1.00 | +1.00 | +0.11 | −0.40 | +0.13 |
| 103 | Quinn | +0.68 | +0.75 | +1.00 | +1.00 | −0.09 | – | −0.32 |
| 104 | Nautilus | +0.67 | +0.92 | +0.92 | +1.00 | +0.00 | +0.05 | +0.11 |
| 105 | Leona | +0.67 | +0.72 | +0.98 | +0.84 | −0.06 | +0.85 | −0.01 |
| 106 | Locke | +0.62 | +1.00 | +1.00 | +0.82 | −0.13 | −0.35 | +0.13 |
| 107 | Taric | +0.61 | +1.00 | +0.22 | +1.00 | +0.01 | +1.00 | +0.09 |
| 108 | Skarner | +0.60 | +1.00 | +1.00 | +0.03 | −0.08 | +1.00 | +0.03 |
| 109 | Bard | +0.58 | +1.00 | +0.41 | +1.00 | −0.13 | – | −0.18 |
| 110 | Braum | +0.56 | +0.33 | +1.00 | +0.77 | −0.06 | +0.94 | −0.11 |
| 111 | Karma | +0.56 | +1.00 | +1.00 | +0.04 | −0.02 | – | −0.06 |
| 112 | Brand | +0.55 | +0.63 | +0.61 | +1.00 | −0.07 | – | −0.07 |
| 113 | Nidalee | +0.53 | +0.95 | +0.20 | +1.00 | −0.07 | – | −0.09 |
| 114 | Gnar | +0.52 | +1.00 | +1.00 | −0.07 | −0.12 | +0.55 | −0.04 |
| 115 | Galio | +0.44 | −0.47 | +1.00 | +1.00 | +0.01 | +1.00 | +0.08 |
| 116 | Illaoi | +0.44 | +0.04 | +0.84 | +1.00 | −0.08 | +0.32 | −0.12 |
| 117 | Darius | +0.42 | +1.00 | −0.54 | +1.00 | −0.10 | +1.00 | +0.47 |
| 118 | Rek'Sai | +0.42 | +1.00 | −0.51 | +1.00 | −0.05 | +1.00 | +0.02 |
| 119 | Malphite | +0.39 | −0.72 | +1.00 | +1.00 | −0.03 | +1.00 | +0.48 |
| 120 | Sivir | +0.36 | +1.00 | +1.00 | −0.91 | −0.08 | – | +0.32 |
| 121 | Ezreal | +0.35 | +0.19 | +0.72 | +0.47 | −0.03 | – | +0.00 |
| 122 | Zilean | +0.34 | +1.00 | +1.00 | −1.00 | −0.05 | – | +0.19 |
| 123 | Xerath | +0.33 | +1.00 | +0.93 | −1.00 | −0.02 | – | +0.26 |
| 124 | Shen | +0.32 | +1.00 | −0.99 | +1.00 | −0.01 | +1.00 | +0.32 |
| 125 | Aurelion Sol | +0.31 | +0.14 | +0.16 | +1.00 | +0.04 | – | −0.06 |
| 126 | Graves | +0.30 | +1.00 | +1.00 | −0.91 | +0.37 | −0.68 | −0.12 |
| 127 | Rakan | +0.29 | +1.00 | −0.99 | +1.00 | −0.14 | +1.00 | +0.25 |
| 128 | Shaco | +0.29 | +1.00 | −0.96 | +1.00 | −0.14 | +1.00 | +0.02 |
| 129 | Viego | +0.28 | +1.00 | −1.00 | +1.00 | −0.23 | +1.00 | +0.21 |
| 130 | Lux | +0.27 | +0.10 | +0.94 | +0.00 | −0.02 | – | −0.29 |
| 131 | Draven | +0.20 | −1.00 | +1.00 | +1.00 | −0.06 | – | −0.16 |
| 132 | Ornn | +0.18 | +0.38 | +0.07 | +0.06 | −0.08 | +0.71 | −0.03 |
| 133 | Briar | +0.14 | +0.10 | −0.50 | +1.00 | −0.39 | +1.00 | −0.11 |
| 134 | Garen | +0.11 | +0.99 | −0.96 | +1.00 | −0.01 | −1.00 | +0.04 |
| 135 | Kayn | +0.09 | +0.05 | −0.63 | +0.69 | +0.01 | +0.85 | +0.09 |
| 136 | Sona | +0.05 | +0.00 | +1.00 | −1.00 | −0.04 | – | −0.01 |
| 137 | Zyra | −0.00 | +0.41 | +0.41 | −1.00 | −0.00 | – | −0.15 |
| 138 | Nunu & Willump | −0.04 | +0.13 | −0.68 | +0.94 | +0.06 | −1.00 | +0.01 |
| 139 | Akali | −0.06 | −0.25 | +0.91 | −0.95 | −0.03 | −0.24 | −0.02 |
| 140 | Karthus | −0.11 | −0.14 | −0.14 | −0.14 | +0.00 | −0.11 | −0.02 |
| 141 | Amumu | −0.12 | −0.09 | −0.85 | +1.00 | −0.06 | −0.74 | +0.01 |
| 142 | Veigar | −0.12 | +0.46 | −1.00 | +0.19 | −0.04 | – | −0.08 |
| 143 | Urgot | −0.20 | −1.00 | −1.00 | +1.00 | +0.11 | +0.95 | −0.21 |
| 144 | Gragas | −0.20 | −1.00 | −1.00 | +1.00 | −0.05 | +1.00 | +0.14 |
| 145 | Syndra | −0.22 | +1.00 | −1.00 | −1.00 | −0.01 | – | +0.14 |
| 146 | Ekko | −0.23 | −0.98 | −1.00 | +1.00 | −0.18 | +1.00 | −0.19 |
| 147 | Viktor | −0.33 | −1.00 | −1.00 | +1.00 | −0.06 | – | +0.20 |
| 148 | Vex | −0.34 | −1.00 | −1.00 | +1.00 | −0.04 | – | +0.05 |
| 149 | Naafiri | −0.35 | −1.00 | −0.93 | +1.00 | −0.04 | −0.59 | +0.04 |
| 150 | Morgana | −0.35 | −0.07 | −0.07 | −1.00 | −0.03 | −1.00 | −0.17 |
| 151 | Elise | −0.36 | −1.00 | −1.00 | +1.00 | −0.10 | – | −0.18 |
| 152 | Seraphine | −0.37 | −1.00 | +0.55 | −1.00 | −0.04 | – | −0.27 |
| 153 | Blitzcrank | −0.41 | −1.00 | −1.00 | +1.00 | −0.10 | −1.00 | +0.18 |
| 154 | Hecarim | −0.52 | −0.04 | −0.95 | −1.00 | −0.06 | −0.85 | +0.43 |
| 155 | Kha'Zix | −0.52 | −0.96 | −0.02 | −0.94 | −0.07 | −0.96 | +0.34 |
| 156 | Nami | −0.67 | −0.65 | −0.98 | −1.00 | +0.05 | – | −0.01 |
| 157 | Katarina | −0.68 | −0.95 | −1.00 | −0.95 | −0.01 | +0.00 | +0.01 |
| 158 | Janna | −0.75 | −0.93 | −1.00 | −0.85 | −0.07 | – | −0.30 |
| 159 | Taliyah | −0.75 | −1.00 | −1.00 | −1.00 | +0.12 | – | +0.07 |
| 160 | Lissandra | −0.76 | −1.00 | −1.00 | −1.00 | +0.01 | – | +0.23 |
| 161 | Ahri | −0.77 | −1.00 | −1.00 | −1.00 | +0.01 | – | +0.19 |
| 162 | Soraka | −0.79 | −1.00 | −1.00 | −1.00 | −0.02 | – | −0.12 |
| 163 | Senna | −0.79 | −1.00 | −1.00 | −1.00 | −0.05 | – | −0.14 |
| 164 | Talon | −0.80 | −1.00 | −0.91 | −1.00 | −0.13 | −0.96 | −0.12 |
| 165 | LeBlanc | −0.80 | −1.00 | −1.00 | −1.00 | −0.15 | – | −0.02 |
| 166 | Yuumi | −0.81 | −1.00 | −1.00 | −1.00 | −0.05 | −1.00 | −0.04 |
| 167 | Renata Glasc | −0.81 | −1.00 | −1.00 | −1.00 | −0.06 | – | −0.45 |
| 168 | Evelynn | −0.81 | −1.00 | −1.00 | −1.00 | −0.09 | −1.00 | −0.01 |
| 169 | Qiyana | −0.82 | −1.00 | −1.00 | −1.00 | −0.17 | −1.00 | −0.01 |
| 170 | Thresh | −0.83 | −1.00 | −1.00 | −1.00 | −0.16 | −1.00 | −0.06 |
| 171 | Pyke | −0.83 | −1.00 | −1.00 | −1.00 | −0.20 | −1.00 | −0.08 |
| 172 | Vladimir | −0.84 | −1.00 | −1.00 | −1.00 | −0.26 | −1.00 | +0.01 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Mel's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Mel's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Mel` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Master Yi (net +0.66)

- **0.55** untargetable: Alpha Strike makes Master Yi untargetable, dodging Mel's Golden Eclipse. Untargetable for ?; Golden Eclipse takes 0.75 s to land, enough to react. (Master Yi Q Alpha Strike → Mel R Golden Eclipse)
- **0.49** untargetable: Alpha Strike makes Master Yi untargetable, dodging Mel's Solar Snare. Untargetable for ?; Solar Snare takes 1.16 s to land, enough to react. (Master Yi Q Alpha Strike → Mel E Solar Snare)
- **0.08** cc immunity: Highlander makes Master Yi immune to Mel's Solar Snare (slow). Highlander lasts 7 s on a 85 s cooldown. (Master Yi R Highlander → Mel E Solar Snare)
- Watch out: Mel's basic attacks reach 375 units farther than Master Yi's (550 vs 175 attack range).

#### 2. Kayn (net +0.55)

- **0.55** untargetable: Umbral Trespass makes Kayn untargetable, dodging Mel's Golden Eclipse. Untargetable for 0.25 s; Golden Eclipse takes 0.75 s to land, enough to react. (Kayn R Umbral Trespass → Mel R Golden Eclipse)
- **0.33** untargetable: Umbral Trespass makes Kayn untargetable, dodging Mel's Solar Snare. Untargetable for 0.25 s; Solar Snare takes 1.16 s to land, enough to react. (Kayn R Umbral Trespass → Mel E Solar Snare)
- Watch out: Mel's basic attacks reach 375 units farther than Kayn's (550 vs 175 attack range).

#### 3. Camille (net +0.54)

- **0.51** untargetable: The Hextech Ultimatum makes Camille untargetable, dodging Mel's Golden Eclipse. Untargetable for 0.5 s; Golden Eclipse takes 0.75 s to land, enough to react. (Camille R The Hextech Ultimatum → Mel R Golden Eclipse)
- **0.32** untargetable: The Hextech Ultimatum makes Camille untargetable, dodging Mel's Solar Snare. Untargetable for 0.5 s; Solar Snare takes 1.16 s to land, enough to react. (Camille R The Hextech Ultimatum → Mel E Solar Snare)
- Watch out: Mel's basic attacks reach 425 units farther than Camille's (550 vs 125 attack range).

#### 4. Fizz (net +0.45)

- **0.70** untargetable: Playful makes Fizz untargetable, dodging Mel's Solar Snare. Untargetable for 0.75 s; Solar Snare takes 1.16 s to land, enough to react. (Fizz E Playful → Mel E Solar Snare)
- **0.55** untargetable: Playful makes Fizz untargetable, dodging Mel's Golden Eclipse. Untargetable for 0.75 s; Golden Eclipse takes 0.75 s to land, enough to react. (Fizz E Playful → Mel R Golden Eclipse)
- Watch out: Rebuttal blocks part of Fizz's Chum the Waters, a projectile.

#### 5. Vladimir (net +0.43)

- **0.55** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Mel's Golden Eclipse. Untargetable for 2 s, long enough to use ahead of Golden Eclipse. (Vladimir W Sanguine Pool → Mel R Golden Eclipse)
- **0.52** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Mel's Solar Snare. Untargetable for 2 s, long enough to use ahead of Solar Snare. (Vladimir W Sanguine Pool → Mel E Solar Snare)
- Watch out: Rebuttal blocks Vladimir's basic attacks, which are projectiles.

#### 6. Pantheon (net +0.42)

- **0.55** invulnerable: Aegis Assault makes Pantheon invulnerable to Mel's Golden Eclipse. Invulnerable for 1.5 s, long enough to use ahead of Golden Eclipse. Only invulnerable to non-turret damage coming from a specific direction. (Pantheon E Aegis Assault → Mel R Golden Eclipse)
- **0.24** invulnerable: Aegis Assault makes Pantheon invulnerable to Mel's Solar Snare (its crowd control still applies). Invulnerable for 1.5 s, long enough to use ahead of Solar Snare. Only invulnerable to non-turret damage coming from a specific direction. (Pantheon E Aegis Assault → Mel E Solar Snare)
- Watch out: Mel's basic attacks reach 375 units farther than Pantheon's (550 vs 175 attack range).

#### 7. Yasuo (net +0.37)

- **0.50** projectile block: Wind Wall blocks Mel's Solar Snare, a projectile. Wind Wall for 4 s, long enough to use ahead of Solar Snare. (Yasuo W Wind Wall → Mel E Solar Snare)
- **0.29** projectile block: Wind Wall blocks Mel's basic attacks, which are projectiles. Wind Wall lasts 4 s on a 17 s cooldown. (Yasuo W Wind Wall → Mel basic attacks)
- **0.28** projectile block: Wind Wall blocks Mel's Radiant Volley, a projectile. Wind Wall for 4 s, long enough to use ahead of Radiant Volley. (Yasuo W Wind Wall → Mel Q Radiant Volley)
- Watch out: Rebuttal blocks part of Yasuo's Steel Tempest, a projectile.

#### 8. Xin Zhao (net +0.31)

- **0.48** invulnerable: Crescent Guard makes Xin Zhao invulnerable to Mel's Golden Eclipse. Invulnerable for 4 s, long enough to use ahead of Golden Eclipse. Only invulnerable to champions a certain distance away. (Xin Zhao R Crescent Guard → Mel R Golden Eclipse)
- **0.16** invulnerable: Crescent Guard makes Xin Zhao invulnerable to Mel's Solar Snare (its crowd control still applies). Invulnerable for 4 s, long enough to use ahead of Solar Snare. Only invulnerable to champions a certain distance away. (Xin Zhao R Crescent Guard → Mel E Solar Snare)
- Watch out: Mel's basic attacks reach 375 units farther than Xin Zhao's (550 vs 175 attack range).

#### 9. Kayle (net +0.30)

- **0.55** invulnerable: Divine Judgment makes Kayle invulnerable to Mel's Golden Eclipse. Invulnerable for 2.5 s, long enough to use ahead of Golden Eclipse. (Kayle R Divine Judgment → Mel R Golden Eclipse)
- **0.16** invulnerable: Divine Judgment makes Kayle invulnerable to Mel's Solar Snare (its crowd control still applies). Invulnerable for 2.5 s, long enough to use ahead of Solar Snare. (Kayle R Divine Judgment → Mel E Solar Snare)
- **0.14** range: Kayle's basic attacks reach 75 units farther than Mel's (625 vs 550 attack range). Mel has no dash or blink to close the gap. (Kayle basic attacks → Mel basic attacks)
- Watch out: Rebuttal blocks Kayle's basic attacks, which are projectiles.

#### 10. Fiora (net +0.29)

- **0.62** parry: Riposte parries Mel's Solar Snare and stuns back. Parry for 0.75 s; Solar Snare takes 1.16 s to land, enough to react. Negating Solar Snare's immobilizing effect turns Riposte's slow into a stun (2 s). (Fiora W Riposte → Mel E Solar Snare)
- **0.55** parry: Riposte parries Mel's Golden Eclipse. Parry for 0.75 s; Golden Eclipse takes 0.75 s to land, enough to react. (Fiora W Riposte → Mel R Golden Eclipse)
- **0.06** attack speed slow: Riposte cuts Mel's attack speed by 25% for 2 s. 2 s on a 16 s cooldown. (Fiora W Riposte → Mel basic attacks)
- Watch out: Rebuttal blocks Fiora's Riposte, a projectile.

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Master Yi | +0.66 | 0.91 | 0.25 |  |
| 2 | Kayn | +0.55 | 0.72 | 0.17 |  |
| 3 | Camille | +0.54 | 0.67 | 0.13 |  |
| 4 | Fizz | +0.45 | 0.98 | 0.53 |  |
| 5 | Vladimir | +0.43 | 0.81 | 0.38 |  |
| 6 | Pantheon | +0.42 | 0.67 | 0.25 |  |
| 7 | Yasuo | +0.37 | 0.74 | 0.37 | projectile block (Wind Wall) |
| 8 | Xin Zhao | +0.31 | 0.56 | 0.25 |  |
| 9 | Kayle | +0.30 | 0.77 | 0.47 |  |
| 10 | Fiora | +0.29 | 0.91 | 0.62 |  |
| 11 | Shaco | +0.28 | 0.72 | 0.44 |  |
| 12 | Udyr | +0.28 | 0.70 | 0.42 |  |
| 13 | Bard | +0.27 | 0.72 | 0.45 |  |
| 14 | Evelynn | +0.27 | 0.72 | 0.45 |  |
| 15 | Rek'Sai | +0.27 | 0.72 | 0.45 |  |
| 16 | Aurora | +0.27 | 0.64 | 0.37 |  |
| 17 | Samira | +0.26 | 0.65 | 0.39 | projectile block (Blade Whirl) |
| 18 | Zed | +0.22 | 0.64 | 0.42 |  |
| 19 | Nocturne | +0.17 | 0.70 | 0.53 |  |
| 20 | Malzahar | +0.17 | 0.35 | 0.18 |  |
| 21 | Warwick | +0.15 | 0.33 | 0.18 |  |
| 22 | Xayah | +0.14 | 0.64 | 0.50 |  |
| 23 | Lissandra | +0.13 | 0.72 | 0.59 |  |
| 24 | Sivir | +0.12 | 0.67 | 0.55 |  |
| 25 | Yuumi | +0.11 | 0.98 | 0.87 |  |
| 26 | Nilah | +0.03 | 0.25 | 0.22 |  |
| 27 | Shen | +0.02 | 0.27 | 0.25 |  |
| 28 | Jax | +0.01 | 0.28 | 0.27 |  |
| 29 | Rammus | 0.00 | 0.27 | 0.27 |  |
| 30 | Alistar | -0.01 | 0.26 | 0.27 |  |
| 31 | Gwen | -0.02 | 0.80 | 0.82 |  |
| 32 | Jarvan IV | -0.13 | 0.00 | 0.13 |  |
| 33 | Morgana | -0.15 | 0.52 | 0.67 |  |
| 34 | Wukong | -0.17 | 0.00 | 0.17 |  |
| 35 | Rell | -0.17 | 0.00 | 0.17 |  |
| 36 | Braum | -0.18 | 1.01 | 1.19 | projectile block (Unbreakable) |
| 37 | Garen | -0.18 | 0.32 | 0.50 |  |
| 38 | Ambessa | -0.18 | 0.00 | 0.18 |  |
| 39 | Aurelion Sol | -0.18 | 0.00 | 0.18 |  |
| 40 | Bel'Veth | -0.18 | 0.00 | 0.18 |  |
| 41 | Vi | -0.18 | 0.00 | 0.18 |  |
| 42 | Volibear | -0.18 | 0.00 | 0.18 |  |
| 43 | Kalista | -0.20 | 0.25 | 0.45 |  |
| 44 | Milio | -0.25 | 0.35 | 0.60 |  |
| 45 | Tryndamere | -0.25 | 0.00 | 0.25 |  |
| 46 | Nasus | -0.26 | 0.27 | 0.53 |  |
| 47 | Renekton | -0.27 | 0.00 | 0.27 |  |
| 48 | Sett | -0.27 | 0.00 | 0.27 |  |
| 49 | Annie | -0.28 | 0.08 | 0.36 |  |
| 50 | Sion | -0.29 | 0.34 | 0.63 |  |
| 51 | Zeri | -0.30 | 0.00 | 0.30 |  |
| 52 | Zaahen | -0.31 | 0.33 | 0.64 |  |
| 53 | Nidalee | -0.31 | 0.00 | 0.31 |  |
| 54 | Gangplank | -0.32 | 0.44 | 0.76 |  |
| 55 | K'Sante | -0.32 | 0.00 | 0.32 |  |
| 56 | Lulu | -0.33 | 0.25 | 0.58 |  |
| 57 | Jayce | -0.33 | 0.00 | 0.33 |  |
| 58 | Karthus | -0.33 | 0.00 | 0.33 |  |
| 59 | Olaf | -0.34 | 0.33 | 0.67 |  |
| 60 | Malphite | -0.35 | 0.18 | 0.53 |  |
| 61 | Rakan | -0.36 | 0.00 | 0.36 |  |
| 62 | Ryze | -0.36 | 0.00 | 0.36 |  |
| 63 | Naafiri | -0.38 | 0.00 | 0.38 |  |
| 64 | Soraka | -0.38 | 0.00 | 0.38 |  |
| 65 | Yone | -0.38 | 0.00 | 0.38 |  |
| 66 | Maokai | -0.39 | 0.94 | 1.33 |  |
| 67 | Kennen | -0.39 | 0.00 | 0.39 |  |
| 68 | Teemo | -0.40 | 0.35 | 0.75 |  |
| 69 | Vel'Koz | -0.40 | 0.00 | 0.40 |  |
| 70 | Orianna | -0.41 | 0.00 | 0.41 |  |
| 71 | Illaoi | -0.42 | 0.00 | 0.42 |  |
| 72 | Lee Sin | -0.42 | 0.00 | 0.42 |  |
| 73 | Ekko | -0.43 | 0.00 | 0.43 |  |
| 74 | Galio | -0.43 | 0.00 | 0.43 |  |
| 75 | Viktor | -0.43 | 0.00 | 0.43 |  |
| 76 | Rengar | -0.44 | 0.53 | 0.97 |  |
| 77 | Mordekaiser | -0.44 | 0.06 | 0.50 |  |
| 78 | Karma | -0.44 | 0.00 | 0.44 |  |
| 79 | LeBlanc | -0.45 | 0.00 | 0.45 |  |
| 80 | Azir | -0.46 | 0.00 | 0.46 |  |
| 81 | Gnar | -0.46 | 0.00 | 0.46 |  |
| 82 | Quinn | -0.46 | 0.00 | 0.46 |  |
| 83 | Yunara | -0.48 | 0.00 | 0.48 |  |
| 84 | Kled | -0.49 | 0.31 | 0.80 |  |
| 85 | Kog'Maw | -0.49 | 0.00 | 0.49 |  |
| 86 | Darius | -0.50 | 0.00 | 0.50 |  |
| 87 | Trundle | -0.50 | 0.00 | 0.50 |  |
| 88 | Twitch | -0.50 | 0.00 | 0.50 |  |
| 89 | Cassiopeia | -0.51 | 0.00 | 0.51 |  |
| 90 | Kassadin | -0.52 | 0.00 | 0.52 |  |
| 91 | Kai'Sa | -0.53 | 0.00 | 0.53 |  |
| 92 | Miss Fortune | -0.53 | 0.00 | 0.53 |  |
| 93 | Riven | -0.53 | 0.00 | 0.53 |  |
| 94 | Shyvana | -0.53 | 0.00 | 0.53 |  |
| 95 | Taric | -0.53 | 0.00 | 0.53 |  |
| 96 | Twisted Fate | -0.53 | 0.00 | 0.53 |  |
| 97 | Zilean | -0.54 | 0.00 | 0.54 |  |
| 98 | Aatrox | -0.55 | 0.00 | 0.55 |  |
| 99 | Thresh | -0.56 | 0.00 | 0.56 |  |
| 100 | Zyra | -0.56 | 0.00 | 0.56 |  |
| 101 | Xerath | -0.57 | 0.00 | 0.57 |  |
| 102 | Anivia | -0.58 | 0.00 | 0.58 |  |
| 103 | Diana | -0.59 | 0.00 | 0.59 |  |
| 104 | Aphelios | -0.60 | 0.07 | 0.67 |  |
| 105 | Elise | -0.60 | 0.00 | 0.60 |  |
| 106 | Fiddlesticks | -0.60 | 0.00 | 0.60 |  |
| 107 | Neeko | -0.61 | 0.00 | 0.61 |  |
| 108 | Tahm Kench | -0.61 | 0.00 | 0.61 |  |
| 109 | Lux | -0.63 | 0.00 | 0.63 |  |
| 110 | Swain | -0.64 | 0.00 | 0.64 |  |
| 111 | Talon | -0.64 | 0.00 | 0.64 |  |
| 112 | Caitlyn | -0.65 | 0.18 | 0.83 |  |
| 113 | Vayne | -0.65 | 0.00 | 0.65 |  |
| 114 | Zac | -0.66 | 0.00 | 0.66 |  |
| 115 | Corki | -0.67 | 0.00 | 0.67 |  |
| 116 | Kindred | -0.67 | 0.00 | 0.67 |  |
| 117 | Locke | -0.67 | 0.00 | 0.67 |  |
| 118 | Pyke | -0.67 | 0.00 | 0.67 |  |
| 119 | Ivern | -0.68 | 0.00 | 0.68 |  |
| 120 | Kha'Zix | -0.69 | 0.00 | 0.69 |  |
| 121 | Viego | -0.70 | 0.00 | 0.70 |  |
| 122 | Skarner | -0.72 | 0.09 | 0.81 |  |
| 123 | Janna | -0.72 | 0.00 | 0.72 |  |
| 124 | Katarina | -0.73 | 0.00 | 0.73 |  |
| 125 | Syndra | -0.73 | 0.00 | 0.73 |  |
| 126 | Veigar | -0.74 | 0.00 | 0.74 |  |
| 127 | Zoe | -0.74 | 0.00 | 0.74 |  |
| 128 | Akali | -0.75 | 0.00 | 0.75 |  |
| 129 | Nautilus | -0.75 | 0.00 | 0.75 |  |
| 130 | Jinx | -0.76 | 0.00 | 0.76 |  |
| 131 | Sylas | -0.76 | 0.00 | 0.76 |  |
| 132 | Yorick | -0.76 | 0.00 | 0.76 |  |
| 133 | Tristana | -0.77 | 0.27 | 1.04 |  |
| 134 | Heimerdinger | -0.77 | 0.07 | 0.84 |  |
| 135 | Rumble | -0.77 | 0.00 | 0.77 |  |
| 136 | Lucian | -0.78 | 0.00 | 0.78 |  |
| 137 | Senna | -0.78 | 0.00 | 0.78 |  |
| 138 | Brand | -0.79 | 0.00 | 0.79 |  |
| 139 | Smolder | -0.79 | 0.00 | 0.79 |  |
| 140 | Cho'Gath | -0.80 | 0.00 | 0.80 |  |
| 141 | Dr. Mundo | -0.80 | 0.00 | 0.80 |  |
| 142 | Leona | -0.81 | 0.00 | 0.81 |  |
| 143 | Qiyana | -0.82 | 0.00 | 0.82 |  |
| 144 | Singed | -0.85 | 0.00 | 0.85 |  |
| 145 | Ziggs | -0.85 | 0.00 | 0.85 |  |
| 146 | Akshan | -0.86 | 0.00 | 0.86 |  |
| 147 | Draven | -0.87 | 0.00 | 0.87 |  |
| 148 | Ezreal | -0.88 | 0.00 | 0.88 |  |
| 149 | Jhin | -0.89 | 0.00 | 0.89 |  |
| 150 | Nunu & Willump | -0.90 | 0.20 | 1.10 |  |
| 151 | Hwei | -0.94 | 0.00 | 0.94 |  |
| 152 | Amumu | -0.95 | 0.00 | 0.95 |  |
| 153 | Vex | -0.95 | 0.00 | 0.95 |  |
| 154 | Irelia | -1.00 | 0.00 | 1.00 |  |
| 155 | Sona | -1.01 | 0.00 | 1.01 |  |
| 156 | Ashe | -1.02 | 0.00 | 1.02 |  |
| 157 | Lillia | -1.02 | 0.00 | 1.02 |  |
| 158 | Ahri | -1.03 | 0.00 | 1.03 |  |
| 159 | Graves | -1.03 | 0.00 | 1.03 |  |
| 160 | Varus | -1.03 | 0.00 | 1.03 |  |
| 161 | Blitzcrank | -1.07 | 0.00 | 1.07 |  |
| 162 | Poppy | -1.07 | 0.00 | 1.07 |  |
| 163 | Nami | -1.10 | 0.00 | 1.10 |  |
| 164 | Seraphine | -1.12 | 0.00 | 1.12 |  |
| 165 | Urgot | -1.13 | 0.00 | 1.13 |  |
| 166 | Taliyah | -1.14 | 0.00 | 1.14 |  |
| 167 | Hecarim | -1.17 | 0.00 | 1.17 |  |
| 168 | Gragas | -1.19 | 0.00 | 1.19 |  |
| 169 | Renata Glasc | -1.19 | 0.00 | 1.19 |  |
| 170 | Briar | -1.23 | 0.00 | 1.23 |  |
| 171 | Sejuani | -1.25 | 0.00 | 1.25 |  |
| 172 | Ornn | -1.37 | 0.00 | 1.37 |  |

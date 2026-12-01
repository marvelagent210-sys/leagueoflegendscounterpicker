# Counters to Illaoi (patch 26.21)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Illaoi: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Illaoi wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Illaoi --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Vayne | +0.86 | +1.00 | +1.00 | +1.00 | +0.19 | +1.00 | +0.69 |
| 2 | Malphite | +0.86 | +1.00 | +1.00 | +1.00 | +0.26 | +1.00 | +0.47 |
| 3 | Teemo | +0.86 | +1.00 | +1.00 | +1.00 | +0.28 | +1.00 | +0.27 |
| 4 | Kayle | +0.85 | +1.00 | +1.00 | +1.00 | +0.38 | +1.00 | −0.10 |
| 5 | Fiora | +0.84 | +1.00 | +1.00 | +0.98 | +0.07 | – | +0.96 |
| 6 | Kog'Maw | +0.83 | +1.00 | +1.00 | +1.00 | +0.07 | +1.00 | +0.43 |
| 7 | Orianna | +0.83 | +1.00 | +1.00 | +1.00 | +0.12 | +1.00 | +0.24 |
| 8 | Gangplank | +0.82 | +1.00 | +1.00 | +1.00 | +0.06 | – | +0.66 |
| 9 | Karma | +0.82 | +1.00 | +1.00 | +1.00 | +0.10 | +1.00 | +0.17 |
| 10 | Aurora | +0.82 | +1.00 | +1.00 | +1.00 | +0.09 | +1.00 | +0.18 |
| 11 | K'Sante | +0.82 | +1.00 | +1.00 | +1.00 | +0.05 | +1.00 | +0.31 |
| 12 | Sivir | +0.82 | +1.00 | +1.00 | +1.00 | +0.07 | +1.00 | +0.23 |
| 13 | Lulu | +0.82 | +1.00 | +1.00 | +1.00 | +0.08 | +1.00 | +0.19 |
| 14 | Zilean | +0.82 | +1.00 | +1.00 | +1.00 | +0.12 | +0.91 | +0.23 |
| 15 | Yorick | +0.82 | +1.00 | +1.00 | +1.00 | −0.07 | – | +0.92 |
| 16 | Neeko | +0.81 | +1.00 | +1.00 | +1.00 | +0.06 | +1.00 | +0.03 |
| 17 | Corki | +0.81 | +1.00 | +1.00 | +1.00 | +0.10 | +1.00 | −0.12 |
| 18 | Twisted Fate | +0.81 | +1.00 | +1.00 | +1.00 | +0.07 | +1.00 | −0.03 |
| 19 | Ashe | +0.81 | +1.00 | +1.00 | +1.00 | +0.05 | +1.00 | +0.04 |
| 20 | Nasus | +0.81 | +1.00 | +1.00 | +1.00 | −0.02 | – | +0.60 |
| 21 | Taric | +0.81 | +1.00 | +1.00 | +1.00 | +0.10 | – | +0.20 |
| 22 | Milio | +0.80 | +1.00 | +1.00 | +1.00 | −0.00 | +1.00 | +0.04 |
| 23 | Yasuo | +0.80 | +1.00 | +1.00 | +1.00 | +0.02 | – | +0.34 |
| 24 | Ivern | +0.80 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.12 |
| 25 | Shyvana | +0.80 | +1.00 | +1.00 | +1.00 | +0.02 | – | +0.28 |
| 26 | Dr. Mundo | +0.80 | +1.00 | +1.00 | +1.00 | −0.01 | – | +0.33 |
| 27 | Twitch | +0.79 | +1.00 | +1.00 | +0.83 | +0.10 | +1.00 | +0.27 |
| 28 | Cho'Gath | +0.77 | +1.00 | +1.00 | +1.00 | −0.00 | – | −0.09 |
| 29 | Darius | +0.77 | +1.00 | +1.00 | +1.00 | +0.01 | – | −0.15 |
| 30 | Tryndamere | +0.77 | +1.00 | +1.00 | +1.00 | −0.08 | – | +0.11 |
| 31 | Volibear | +0.76 | +0.91 | +1.00 | +1.00 | −0.06 | – | +0.28 |
| 32 | Brand | +0.73 | +0.88 | +0.94 | +0.88 | +0.03 | +0.92 | +0.08 |
| 33 | Aatrox | +0.72 | +1.00 | +1.00 | +1.00 | −0.25 | – | −0.22 |
| 34 | Bard | +0.70 | +1.00 | +1.00 | +0.56 | −0.06 | +1.00 | −0.09 |
| 35 | Zac | +0.69 | +0.74 | +0.95 | +1.00 | −0.07 | – | +0.15 |
| 36 | Hwei | +0.64 | +0.70 | +0.56 | +1.00 | +0.07 | +1.00 | +0.23 |
| 37 | Annie | +0.63 | +0.70 | +0.82 | +0.84 | +0.09 | +0.56 | +0.15 |
| 38 | Xayah | +0.62 | +1.00 | +1.00 | −0.05 | +0.11 | +1.00 | +0.25 |
| 39 | Syndra | +0.62 | +0.55 | +0.79 | +1.00 | +0.09 | +0.57 | +0.21 |
| 40 | Caitlyn | +0.61 | +1.00 | +1.00 | +0.43 | +0.15 | +0.03 | −0.11 |
| 41 | Heimerdinger | +0.59 | +0.40 | +0.65 | +1.00 | +0.20 | +1.00 | −0.02 |
| 42 | Kai'Sa | +0.59 | +0.91 | +0.55 | +0.68 | −0.03 | +1.00 | −0.10 |
| 43 | Azir | +0.57 | +0.01 | +0.95 | +1.00 | +0.10 | +1.00 | +0.32 |
| 44 | Sona | +0.54 | +0.97 | +0.48 | +1.00 | +0.05 | −0.40 | +0.10 |
| 45 | Zeri | +0.43 | +1.00 | +1.00 | −1.00 | −0.02 | +1.00 | +0.62 |
| 46 | Aphelios | +0.41 | +1.00 | +1.00 | −1.00 | +0.09 | +1.00 | −0.02 |
| 47 | Jinx | +0.41 | +1.00 | +1.00 | −1.00 | +0.04 | +1.00 | −0.01 |
| 48 | Kalista | +0.40 | −0.60 | +1.00 | +1.00 | −0.01 | +1.00 | +0.01 |
| 49 | Trundle | +0.37 | +1.00 | +1.00 | −1.00 | −0.02 | – | +0.80 |
| 50 | Swain | +0.36 | +1.00 | +0.90 | −1.00 | +0.06 | +1.00 | −0.46 |
| 51 | Anivia | +0.33 | +0.50 | +0.50 | +0.24 | −0.11 | +0.40 | +0.19 |
| 52 | Ezreal | +0.32 | +0.76 | +0.60 | −0.51 | +0.04 | +0.77 | −0.04 |
| 53 | Kled | +0.30 | +0.05 | +1.00 | −0.08 | +0.11 | – | +0.23 |
| 54 | Morgana | +0.30 | +0.64 | +1.00 | −1.00 | +0.08 | +0.78 | −0.02 |
| 55 | Miss Fortune | +0.27 | +0.57 | +1.00 | −1.00 | +0.21 | +0.39 | +0.15 |
| 56 | Yunara | +0.26 | +1.00 | +1.00 | −1.00 | +0.09 | −0.51 | +0.03 |
| 57 | Zaahen | +0.26 | +1.00 | +0.70 | −1.00 | +0.06 | – | +0.04 |
| 58 | Nami | +0.26 | +0.77 | +0.12 | +0.07 | +0.06 | +0.09 | +0.06 |
| 59 | Senna | +0.24 | +0.65 | +0.69 | −1.00 | +0.10 | +0.98 | −0.16 |
| 60 | Varus | +0.17 | +0.05 | +1.00 | −1.00 | +0.03 | +0.90 | +0.20 |
| 61 | Jax | +0.11 | +0.16 | +0.16 | +0.00 | +0.05 | – | +0.25 |
| 62 | Olaf | +0.10 | +0.58 | +0.58 | −1.00 | −0.05 | – | +0.18 |
| 63 | Quinn | +0.10 | +1.00 | +0.03 | −1.00 | −0.05 | +0.74 | −0.59 |
| 64 | Graves | +0.03 | +0.27 | −0.92 | +1.00 | +0.09 | +0.13 | −0.64 |
| 65 | Viktor | +0.03 | +0.41 | +0.55 | −1.00 | +0.04 | −0.22 | +0.08 |
| 66 | Janna | +0.01 | −0.34 | +0.97 | −1.00 | +0.09 | +0.34 | +0.01 |
| 67 | Elise | +0.01 | +0.45 | +0.46 | −1.00 | +0.03 | −0.23 | −0.07 |
| 68 | Zoe | −0.00 | +0.20 | +0.45 | −1.00 | +0.09 | +0.20 | +0.01 |
| 69 | Vel'Koz | −0.02 | +0.16 | +0.13 | −1.00 | +0.30 | +0.57 | +0.07 |
| 70 | Malzahar | −0.04 | +0.67 | −0.91 | +0.49 | +0.03 | −0.78 | −0.09 |
| 71 | Draven | −0.09 | +0.86 | −0.43 | −0.98 | +0.03 | −0.07 | −0.06 |
| 72 | Veigar | −0.12 | −0.04 | −0.14 | −0.29 | +0.04 | −0.22 | −0.01 |
| 73 | Jayce | −0.16 | −0.74 | +0.41 | −0.40 | +0.22 | −0.50 | +0.42 |
| 74 | Lux | −0.17 | −0.33 | −0.03 | −1.00 | +0.08 | +0.96 | +0.17 |
| 75 | Jhin | −0.18 | −0.95 | +1.00 | −1.00 | +0.04 | +0.03 | −0.01 |
| 76 | Xin Zhao | −0.21 | +0.17 | −0.13 | −1.00 | −0.01 | – | +0.08 |
| 77 | Smolder | −0.27 | +0.18 | −0.18 | −1.00 | +0.19 | −1.00 | −0.05 |
| 78 | Tahm Kench | −0.31 | +1.00 | −1.00 | −1.00 | +0.00 | −1.00 | −0.28 |
| 79 | Viego | −0.32 | −0.22 | −0.14 | −1.00 | +0.04 | – | −0.02 |
| 80 | Zyra | −0.33 | −0.36 | −0.06 | −0.91 | +0.02 | −0.48 | +0.07 |
| 81 | Vex | −0.36 | +0.08 | −0.99 | −0.39 | +0.03 | −0.65 | +0.10 |
| 82 | Samira | −0.39 | −1.00 | −1.00 | +1.00 | +0.00 | −0.99 | +0.09 |
| 83 | Irelia | −0.39 | −0.61 | −0.40 | −1.00 | +0.02 | +0.51 | +0.12 |
| 84 | Udyr | −0.40 | −0.63 | −0.26 | −1.00 | +0.19 | – | +0.65 |
| 85 | Lillia | −0.42 | −0.56 | −0.19 | −1.00 | −0.05 | −0.48 | +0.38 |
| 86 | Renata Glasc | −0.43 | −0.38 | −0.37 | −1.00 | +0.03 | −0.21 | −0.47 |
| 87 | Mel | −0.44 | −0.84 | −0.04 | −1.00 | +0.08 | −0.32 | +0.12 |
| 88 | Ziggs | −0.47 | −0.32 | −0.91 | −1.00 | +0.15 | +0.10 | +0.19 |
| 89 | Cassiopeia | −0.49 | −0.85 | −0.02 | −1.00 | +0.13 | −0.93 | −0.00 |
| 90 | Garen | −0.49 | −0.75 | −0.33 | −1.00 | +0.08 | – | +0.34 |
| 91 | Seraphine | −0.51 | −0.62 | −0.99 | −1.00 | +0.04 | +0.90 | +0.02 |
| 92 | Wukong | −0.54 | −1.00 | −1.00 | +0.00 | +0.05 | – | +0.16 |
| 93 | Lissandra | −0.56 | −1.00 | −0.94 | −0.96 | +0.10 | +0.93 | +0.23 |
| 94 | Kindred | −0.56 | −0.99 | −0.92 | +0.07 | −0.02 | −1.00 | +0.08 |
| 95 | Rell | −0.57 | −0.83 | −1.00 | −0.07 | −0.01 | −0.89 | −0.07 |
| 96 | Lucian | −0.58 | −1.00 | −1.00 | −1.00 | +0.06 | +0.88 | +0.55 |
| 97 | Rakan | −0.58 | −1.00 | −0.97 | −0.48 | +0.05 | −0.16 | +0.34 |
| 98 | Gnar | −0.58 | −0.61 | −1.00 | −1.00 | +0.23 | −0.23 | +0.22 |
| 99 | Tristana | −0.59 | −1.00 | −1.00 | −1.00 | −0.00 | +1.00 | +0.26 |
| 100 | Rumble | −0.61 | −0.63 | −0.76 | −1.00 | −0.09 | – | +0.19 |
| 101 | Soraka | −0.63 | −0.59 | −0.75 | −1.00 | +0.02 | −0.93 | −0.07 |
| 102 | Ryze | −0.65 | −0.49 | −0.97 | −1.00 | +0.06 | −1.00 | +0.03 |
| 103 | Braum | −0.65 | −0.72 | −0.71 | −1.00 | −0.08 | −1.00 | +0.31 |
| 104 | Mordekaiser | −0.66 | −0.85 | −0.59 | −1.00 | −0.07 | −1.00 | +0.33 |
| 105 | Kennen | −0.66 | −1.00 | −1.00 | −1.00 | −0.10 | +0.41 | +0.20 |
| 106 | Sett | −0.66 | −0.69 | −0.90 | −1.00 | −0.02 | – | +0.06 |
| 107 | Nilah | −0.67 | −0.43 | −1.00 | −1.00 | −0.22 | −0.94 | +0.32 |
| 108 | Rengar | −0.68 | −1.00 | −1.00 | −1.00 | +0.44 | – | +0.43 |
| 109 | Akshan | −0.68 | −0.84 | −1.00 | −1.00 | +0.05 | −0.32 | +0.01 |
| 110 | Poppy | −0.68 | −0.93 | −0.93 | −0.95 | +0.17 | – | +0.30 |
| 111 | Warwick | −0.70 | −1.00 | −0.83 | −1.00 | +0.21 | −1.00 | +0.48 |
| 112 | Camille | −0.71 | −1.00 | −0.78 | −1.00 | +0.08 | – | −0.16 |
| 113 | Nidalee | −0.72 | −1.00 | −1.00 | −1.00 | −0.00 | −0.21 | −0.04 |
| 114 | Nocturne | −0.73 | −1.00 | −1.00 | −0.93 | +0.04 | – | +0.50 |
| 115 | Singed | −0.73 | −1.00 | −1.00 | −0.82 | +0.00 | – | +0.07 |
| 116 | Master Yi | −0.73 | −1.00 | −1.00 | −1.00 | +0.02 | – | +0.73 |
| 117 | Diana | −0.73 | −1.00 | −1.00 | −1.00 | +0.14 | – | +0.36 |
| 118 | Vi | −0.74 | −1.00 | −0.83 | −1.00 | −0.07 | – | +0.07 |
| 119 | Gwen | −0.74 | −1.00 | −1.00 | −1.00 | +0.07 | – | +0.40 |
| 120 | Shen | −0.76 | −1.00 | −0.94 | −1.00 | +0.03 | – | +0.05 |
| 121 | Nunu & Willump | −0.76 | −1.00 | −1.00 | −1.00 | +0.06 | – | +0.22 |
| 122 | Bel'Veth | −0.76 | −0.97 | −1.00 | −0.96 | −0.11 | – | +0.41 |
| 123 | Jarvan IV | −0.76 | −1.00 | −1.00 | −1.00 | +0.06 | – | +0.19 |
| 124 | Yone | −0.76 | −1.00 | −1.00 | −1.00 | −0.06 | – | +0.55 |
| 125 | Riven | −0.76 | −1.00 | −1.00 | −0.97 | +0.02 | – | +0.16 |
| 126 | Naafiri | −0.76 | −1.00 | −1.00 | −1.00 | +0.04 | – | +0.19 |
| 127 | Zed | −0.76 | −1.00 | −1.00 | −1.00 | −0.04 | – | +0.41 |
| 128 | Aurelion Sol | −0.77 | −1.00 | −1.00 | −1.00 | +0.21 | −1.00 | +0.04 |
| 129 | Sylas | −0.77 | −1.00 | −1.00 | −1.00 | −0.02 | – | +0.25 |
| 130 | Evelynn | −0.77 | −1.00 | −1.00 | −1.00 | +0.15 | −1.00 | +0.19 |
| 131 | Taliyah | −0.77 | −1.00 | −1.00 | −1.00 | +0.14 | −1.00 | +0.21 |
| 132 | Hecarim | −0.77 | −1.00 | −1.00 | −1.00 | +0.05 | – | +0.02 |
| 133 | Lee Sin | −0.77 | −1.00 | −1.00 | −1.00 | −0.02 | – | +0.13 |
| 134 | Fizz | −0.77 | −1.00 | −1.00 | −1.00 | +0.09 | −1.00 | +0.23 |
| 135 | Ornn | −0.77 | −1.00 | −1.00 | −1.00 | +0.12 | −1.00 | +0.15 |
| 136 | Shaco | −0.78 | −1.00 | −1.00 | −1.00 | −0.02 | – | +0.11 |
| 137 | Sion | −0.78 | −1.00 | −1.00 | −1.00 | −0.08 | – | +0.29 |
| 138 | Locke | −0.78 | −1.00 | −1.00 | −1.00 | −0.05 | – | +0.16 |
| 139 | Rek'Sai | −0.78 | −1.00 | −1.00 | −1.00 | −0.05 | – | +0.14 |
| 140 | Renekton | −0.78 | −1.00 | −1.00 | −1.00 | −0.00 | – | +0.00 |
| 141 | Akali | −0.78 | −1.00 | −1.00 | −1.00 | −0.04 | – | +0.12 |
| 142 | Ahri | −0.78 | −1.00 | −0.99 | −0.99 | +0.02 | −1.00 | +0.24 |
| 143 | Gragas | −0.78 | −1.00 | −1.00 | −1.00 | +0.08 | −1.00 | +0.15 |
| 144 | Sejuani | −0.78 | −1.00 | −1.00 | −1.00 | −0.07 | – | +0.16 |
| 145 | Kha'Zix | −0.78 | −1.00 | −1.00 | −1.00 | −0.12 | – | +0.28 |
| 146 | Amumu | −0.78 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | +0.31 |
| 147 | Kayn | −0.78 | −1.00 | −1.00 | −1.00 | −0.07 | – | +0.12 |
| 148 | Pantheon | −0.78 | −1.00 | −1.00 | −1.00 | −0.03 | – | −0.02 |
| 149 | Rammus | −0.79 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | +0.18 |
| 150 | Xerath | −0.79 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | +0.24 |
| 151 | Karthus | −0.79 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | +0.01 |
| 152 | Maokai | −0.79 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | −0.02 |
| 153 | Blitzcrank | −0.79 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | +0.02 |
| 154 | Nautilus | −0.79 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | +0.01 |
| 155 | Katarina | −0.80 | −1.00 | −1.00 | −1.00 | −0.06 | −1.00 | +0.25 |
| 156 | Kassadin | −0.80 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | +0.28 |
| 157 | Skarner | −0.80 | −1.00 | −1.00 | −1.00 | −0.00 | −1.00 | +0.08 |
| 158 | Ambessa | −0.80 | −1.00 | −1.00 | −1.00 | −0.06 | −1.00 | +0.24 |
| 159 | LeBlanc | −0.80 | −1.00 | −1.00 | −1.00 | +0.00 | −1.00 | +0.06 |
| 160 | Yuumi | −0.80 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.09 |
| 161 | Fiddlesticks | −0.80 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | +0.10 |
| 162 | Galio | −0.80 | −1.00 | −1.00 | −1.00 | −0.13 | – | −0.09 |
| 163 | Talon | −0.81 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | +0.10 |
| 164 | Urgot | −0.81 | −1.00 | −1.00 | −1.00 | −0.08 | −1.00 | +0.04 |
| 165 | Ekko | −0.81 | −1.00 | −1.00 | −1.00 | −0.15 | – | −0.16 |
| 166 | Alistar | −0.81 | −1.00 | −1.00 | −1.00 | −0.06 | −1.00 | −0.08 |
| 167 | Vladimir | −0.81 | −1.00 | −1.00 | −1.00 | −0.09 | −0.99 | −0.01 |
| 168 | Leona | −0.81 | −1.00 | −1.00 | −1.00 | −0.10 | −1.00 | −0.00 |
| 169 | Qiyana | −0.82 | −1.00 | −1.00 | −1.00 | −0.13 | −1.00 | +0.09 |
| 170 | Briar | −0.83 | −1.00 | −1.00 | −1.00 | −0.29 | – | −0.07 |
| 171 | Pyke | −0.83 | −1.00 | −1.00 | −1.00 | −0.19 | −1.00 | −0.06 |
| 172 | Thresh | −0.83 | −1.00 | −1.00 | −1.00 | −0.14 | −1.00 | −0.28 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Illaoi's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Illaoi's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Illaoi` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Yuumi (net +1.14)

- **0.55** untargetable: You and Me! makes Yuumi untargetable, dodging Illaoi's Leap of Faith. Untargetable for ?; Leap of Faith takes 0.5 s to land, enough to react. Does not destroy inbound projectiles, special cased to be targetable to turrets. (Yuumi W You and Me! → Illaoi R Leap of Faith)
- **0.54** untargetable: You and Me! makes Yuumi untargetable, dodging Illaoi's Harsh Lesson. Untargetable for ?; Harsh Lesson lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. Does not destroy inbound projectiles, special cased to be targetable to turrets. (Yuumi W You and Me! → Illaoi W Harsh Lesson)
- **0.32** range: Yuumi's basic attacks reach 300 units farther than Illaoi's (425 vs 125 attack range). Illaoi closes the gap with Harsh Lesson. (Yuumi basic attacks → Illaoi basic attacks)

#### 2. Kayle (net +1.07)

- **0.51** invulnerable: Divine Judgment makes Kayle invulnerable to Illaoi's Leap of Faith. Invulnerable for 2.5 s, long enough to use ahead of Leap of Faith. (Kayle R Divine Judgment → Illaoi R Leap of Faith)
- **0.39** invulnerable: Divine Judgment makes Kayle invulnerable to Illaoi's Harsh Lesson. Invulnerable for 2.5 s, long enough to use ahead of Harsh Lesson. (Kayle R Divine Judgment → Illaoi W Harsh Lesson)
- **0.36** range: Kayle's basic attacks reach 500 units farther than Illaoi's (625 vs 125 attack range). Illaoi closes the gap with Harsh Lesson. (Kayle basic attacks → Illaoi basic attacks)

#### 3. Xayah (net +1.02)

- **0.45** untargetable: Featherstorm makes Xayah untargetable, dodging Illaoi's Leap of Faith. Untargetable for 1.5 s, long enough to use ahead of Leap of Faith. (Xayah R Featherstorm → Illaoi R Leap of Faith)
- **0.38** range: Xayah's basic attacks reach 400 units farther than Illaoi's (525 vs 125 attack range). Illaoi closes the gap with Harsh Lesson. (Xayah basic attacks → Illaoi basic attacks)
- **0.38** untargetable: Featherstorm makes Xayah untargetable, dodging Illaoi's Harsh Lesson. Untargetable for 1.5 s, long enough to use ahead of Harsh Lesson. (Xayah R Featherstorm → Illaoi W Harsh Lesson)

#### 4. Bard (net +0.99)

- **0.51** untargetable: Tempered Fate makes Bard untargetable, dodging Illaoi's Leap of Faith. Untargetable for 2.5 s, long enough to use ahead of Leap of Faith. (Bard R Tempered Fate → Illaoi R Leap of Faith)
- **0.39** untargetable: Tempered Fate makes Bard untargetable, dodging Illaoi's Harsh Lesson. Untargetable for 2.5 s, long enough to use ahead of Harsh Lesson. (Bard R Tempered Fate → Illaoi W Harsh Lesson)
- **0.36** range: Bard's basic attacks reach 375 units farther than Illaoi's (500 vs 125 attack range). Illaoi closes the gap with Harsh Lesson. (Bard basic attacks → Illaoi basic attacks)
- Watch out: Leap of Faith is displacement immune, ignoring Bard's Tempered Fate (stasis) during it.

#### 5. Vladimir (net +0.98)

- **0.55** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Illaoi's Leap of Faith. Untargetable for 2 s, long enough to use ahead of Leap of Faith. (Vladimir W Sanguine Pool → Illaoi R Leap of Faith)
- **0.50** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Illaoi's Harsh Lesson. Untargetable for 2 s, long enough to use ahead of Harsh Lesson. (Vladimir W Sanguine Pool → Illaoi W Harsh Lesson)
- **0.18** range: Vladimir's basic attacks reach 325 units farther than Illaoi's (450 vs 125 attack range). Illaoi closes the gap with Harsh Lesson. (Vladimir basic attacks → Illaoi basic attacks)

#### 6. Lissandra (net +0.90)

- **0.51** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Illaoi's Leap of Faith. Untargetable for 2.5 s, long enough to use ahead of Leap of Faith. (Lissandra R Frozen Tomb → Illaoi R Leap of Faith)
- **0.39** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Illaoi's Harsh Lesson. Untargetable for 2.5 s, long enough to use ahead of Harsh Lesson. (Lissandra R Frozen Tomb → Illaoi W Harsh Lesson)
- **0.22** range: Lissandra's basic attacks reach 425 units farther than Illaoi's (550 vs 125 attack range). Illaoi closes the gap with Harsh Lesson. (Lissandra basic attacks → Illaoi basic attacks)
- Watch out: Leap of Faith is displacement immune, ignoring Lissandra's Frozen Tomb (knockdown) during it.

#### 7. Sivir (net +0.87)

- **0.47** range: Sivir's basic attacks reach 375 units farther than Illaoi's (500 vs 125 attack range). Illaoi closes the gap with Harsh Lesson. (Sivir basic attacks → Illaoi basic attacks)
- **0.28** spell shield: Spell Shield's spell shield blocks part of Illaoi's Leap of Faith. Spell shield for 1.5 s, long enough to use ahead of Leap of Faith. A spell shield blocks only the first enemy ability that reaches it. Spell shields will block the ability's damage but will not prevent Tentacles from spawning. (Sivir E Spell Shield → Illaoi R Leap of Faith)
- **0.24** spell shield: Spell Shield's spell shield blocks part of Illaoi's Harsh Lesson. Spell shield for 1.5 s, long enough to use ahead of Harsh Lesson. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Illaoi W Harsh Lesson)

#### 8. Teemo (net +0.79)

- **0.38** blind: Blinding Dart's blind makes Illaoi's basic attacks miss for 3 s. Blind for 3 s on a 7 s cooldown. (Teemo Q Blinding Dart → Illaoi basic attacks)
- **0.34** range: Teemo's basic attacks reach 375 units farther than Illaoi's (500 vs 125 attack range). Illaoi closes the gap with Harsh Lesson. (Teemo basic attacks → Illaoi basic attacks)
- **0.30** blind: Blinding Dart's blind makes Illaoi's Harsh Lesson, an empowered attack, miss. Blind for 3 s. (Teemo Q Blinding Dart → Illaoi W Harsh Lesson)
- Watch out: Test of Spirit reveals Teemo through Guerrilla Warfare's stealth.

#### 9. Pantheon (net +0.79)

- **0.55** invulnerable: Aegis Assault makes Pantheon invulnerable to Illaoi's Leap of Faith. Invulnerable for 1.5 s, long enough to use ahead of Leap of Faith. Only invulnerable to non-turret damage coming from a specific direction. (Pantheon E Aegis Assault → Illaoi R Leap of Faith)
- **0.48** invulnerable: Aegis Assault makes Pantheon invulnerable to Illaoi's Harsh Lesson. Invulnerable for 1.5 s, long enough to use ahead of Harsh Lesson. Only invulnerable to non-turret damage coming from a specific direction. (Pantheon E Aegis Assault → Illaoi W Harsh Lesson)

#### 10. Master Yi (net +0.77)

- **0.55** untargetable: Alpha Strike makes Master Yi untargetable, dodging Illaoi's Leap of Faith. Untargetable for ?; Leap of Faith takes 0.5 s to land, enough to react. (Master Yi Q Alpha Strike → Illaoi R Leap of Faith)
- **0.29** untargetable: Alpha Strike makes Master Yi untargetable, dodging Illaoi's Harsh Lesson. Untargetable for ?; Harsh Lesson lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. (Master Yi Q Alpha Strike → Illaoi W Harsh Lesson)
- **0.05** cc immunity: Highlander makes Master Yi immune to Illaoi's Test of Spirit (slow). Highlander lasts 7 s on a 85 s cooldown. (Master Yi R Highlander → Illaoi E Test of Spirit)

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Yuumi | +1.14 | 1.14 | 0.00 |  |
| 2 | Kayle | +1.07 | 1.07 | 0.00 |  |
| 3 | Xayah | +1.02 | 1.02 | 0.00 |  |
| 4 | Bard | +0.99 | 1.07 | 0.08 |  |
| 5 | Vladimir | +0.98 | 0.98 | 0.00 |  |
| 6 | Lissandra | +0.90 | 0.95 | 0.05 |  |
| 7 | Sivir | +0.87 | 0.87 | 0.00 |  |
| 8 | Teemo | +0.79 | 0.87 | 0.08 |  |
| 9 | Pantheon | +0.79 | 0.79 | 0.00 |  |
| 10 | Master Yi | +0.77 | 0.77 | 0.00 |  |
| 11 | Fiora | +0.72 | 0.72 | 0.00 |  |
| 12 | Aurora | +0.71 | 0.86 | 0.15 |  |
| 13 | Gwen | +0.70 | 0.70 | 0.00 |  |
| 14 | Fizz | +0.66 | 0.74 | 0.08 |  |
| 15 | Maokai | +0.66 | 0.73 | 0.07 |  |
| 16 | Zed | +0.57 | 0.57 | 0.00 |  |
| 17 | Kayn | +0.56 | 0.63 | 0.07 |  |
| 18 | Rek'Sai | +0.55 | 0.71 | 0.16 |  |
| 19 | Evelynn | +0.55 | 0.63 | 0.08 |  |
| 20 | Lulu | +0.55 | 0.63 | 0.08 |  |
| 21 | Kindred | +0.47 | 0.47 | 0.00 |  |
| 22 | Xin Zhao | +0.46 | 0.64 | 0.18 |  |
| 23 | Jax | +0.46 | 0.46 | 0.00 |  |
| 24 | Camille | +0.45 | 0.60 | 0.15 |  |
| 25 | Nilah | +0.44 | 0.52 | 0.08 |  |
| 26 | Zeri | +0.44 | 0.44 | 0.00 |  |
| 27 | Shaco | +0.43 | 0.63 | 0.20 |  |
| 28 | Aphelios | +0.43 | 0.43 | 0.00 |  |
| 29 | Cassiopeia | +0.43 | 0.43 | 0.00 |  |
| 30 | Shen | +0.43 | 0.43 | 0.00 |  |
| 31 | Twisted Fate | +0.43 | 0.43 | 0.00 |  |
| 32 | Mel | +0.42 | 0.42 | 0.00 |  |
| 33 | Nocturne | +0.42 | 0.42 | 0.00 |  |
| 34 | Viktor | +0.41 | 0.45 | 0.04 |  |
| 35 | Sona | +0.41 | 0.41 | 0.00 |  |
| 36 | Jinx | +0.39 | 0.43 | 0.04 |  |
| 37 | Varus | +0.39 | 0.39 | 0.00 |  |
| 38 | Samira | +0.37 | 0.46 | 0.09 |  |
| 39 | Milio | +0.37 | 0.44 | 0.07 |  |
| 40 | Vex | +0.36 | 0.39 | 0.03 |  |
| 41 | Ashe | +0.36 | 0.36 | 0.00 |  |
| 42 | Caitlyn | +0.36 | 0.36 | 0.00 |  |
| 43 | Lucian | +0.36 | 0.36 | 0.00 |  |
| 44 | Yunara | +0.36 | 0.36 | 0.00 |  |
| 45 | Singed | +0.33 | 0.40 | 0.07 |  |
| 46 | Veigar | +0.33 | 0.37 | 0.04 |  |
| 47 | Twitch | +0.32 | 0.43 | 0.11 |  |
| 48 | Malzahar | +0.32 | 0.37 | 0.05 |  |
| 49 | Ahri | +0.32 | 0.36 | 0.04 |  |
| 50 | Corki | +0.32 | 0.32 | 0.00 |  |
| 51 | Elise | +0.32 | 0.32 | 0.00 |  |
| 52 | Ezreal | +0.32 | 0.32 | 0.00 |  |
| 53 | Miss Fortune | +0.32 | 0.32 | 0.00 |  |
| 54 | Smolder | +0.32 | 0.32 | 0.00 |  |
| 55 | Zilean | +0.32 | 0.32 | 0.00 |  |
| 56 | Renata Glasc | +0.31 | 0.38 | 0.07 |  |
| 57 | Hwei | +0.30 | 0.37 | 0.07 |  |
| 58 | Nidalee | +0.30 | 0.30 | 0.00 |  |
| 59 | Quinn | +0.29 | 0.38 | 0.09 |  |
| 60 | Draven | +0.29 | 0.36 | 0.07 |  |
| 61 | Kennen | +0.29 | 0.29 | 0.00 |  |
| 62 | Lux | +0.29 | 0.29 | 0.00 |  |
| 63 | Morgana | +0.29 | 0.29 | 0.00 |  |
| 64 | Nasus | +0.29 | 0.29 | 0.00 |  |
| 65 | Seraphine | +0.29 | 0.29 | 0.00 |  |
| 66 | Tristana | +0.28 | 0.36 | 0.08 |  |
| 67 | Kai'Sa | +0.27 | 0.38 | 0.11 |  |
| 68 | Jhin | +0.27 | 0.27 | 0.00 |  |
| 69 | Kog'Maw | +0.27 | 0.27 | 0.00 |  |
| 70 | Soraka | +0.27 | 0.27 | 0.00 |  |
| 71 | Xerath | +0.27 | 0.27 | 0.00 |  |
| 72 | Gnar | +0.25 | 0.33 | 0.08 |  |
| 73 | Zoe | +0.25 | 0.32 | 0.07 |  |
| 74 | Heimerdinger | +0.25 | 0.25 | 0.00 |  |
| 75 | Graves | +0.24 | 0.24 | 0.00 |  |
| 76 | Ryze | +0.24 | 0.24 | 0.00 |  |
| 77 | Jayce | +0.23 | 0.30 | 0.07 |  |
| 78 | Vayne | +0.22 | 0.43 | 0.21 |  |
| 79 | Annie | +0.22 | 0.22 | 0.00 |  |
| 80 | Brand | +0.22 | 0.22 | 0.00 |  |
| 81 | Karma | +0.22 | 0.22 | 0.00 |  |
| 82 | Senna | +0.21 | 0.32 | 0.11 |  |
| 83 | Akshan | +0.20 | 0.34 | 0.14 |  |
| 84 | Vel'Koz | +0.20 | 0.27 | 0.07 |  |
| 85 | Fiddlesticks | +0.20 | 0.20 | 0.00 |  |
| 86 | Orianna | +0.19 | 0.27 | 0.08 |  |
| 87 | Ivern | +0.19 | 0.19 | 0.00 |  |
| 88 | Karthus | +0.19 | 0.19 | 0.00 |  |
| 89 | Kalista | +0.17 | 0.36 | 0.19 |  |
| 90 | Rammus | +0.16 | 0.29 | 0.13 |  |
| 91 | Braum | +0.15 | 0.23 | 0.08 |  |
| 92 | Syndra | +0.15 | 0.22 | 0.07 |  |
| 93 | LeBlanc | +0.14 | 0.22 | 0.08 |  |
| 94 | Swain | +0.14 | 0.21 | 0.07 |  |
| 95 | Janna | +0.13 | 0.36 | 0.23 |  |
| 96 | Aurelion Sol | +0.13 | 0.22 | 0.09 |  |
| 97 | Garen | +0.12 | 0.12 | 0.00 |  |
| 98 | Katarina | +0.12 | 0.12 | 0.00 |  |
| 99 | Azir | +0.11 | 0.27 | 0.16 |  |
| 100 | Udyr | +0.11 | 0.11 | 0.00 |  |
| 101 | Ziggs | +0.10 | 0.27 | 0.17 |  |
| 102 | Anivia | +0.10 | 0.24 | 0.14 |  |
| 103 | Poppy | +0.09 | 0.29 | 0.20 |  |
| 104 | Zyra | +0.08 | 0.24 | 0.16 |  |
| 105 | Gangplank | +0.08 | 0.08 | 0.00 |  |
| 106 | Warwick | +0.07 | 0.13 | 0.06 |  |
| 107 | Thresh | +0.06 | 0.19 | 0.13 |  |
| 108 | Urgot | +0.06 | 0.15 | 0.09 |  |
| 109 | Nunu & Willump | +0.06 | 0.13 | 0.07 |  |
| 110 | Olaf | +0.06 | 0.06 | 0.00 |  |
| 111 | Skarner | +0.06 | 0.06 | 0.00 |  |
| 112 | Amumu | +0.05 | 0.10 | 0.05 |  |
| 113 | Irelia | +0.05 | 0.05 | 0.00 |  |
| 114 | Nami | +0.04 | 0.22 | 0.18 |  |
| 115 | Neeko | +0.03 | 0.22 | 0.19 |  |
| 116 | Lillia | +0.03 | 0.11 | 0.08 |  |
| 117 | Zac | 0.00 | 0.16 | 0.16 |  |
| 118 | Ambessa | 0.00 | 0.00 | 0.00 |  |
| 119 | Dr. Mundo | 0.00 | 0.00 | 0.00 |  |
| 120 | Ekko | 0.00 | 0.00 | 0.00 |  |
| 121 | Kassadin | 0.00 | 0.00 | 0.00 |  |
| 122 | Leona | 0.00 | 0.00 | 0.00 |  |
| 123 | Locke | 0.00 | 0.00 | 0.00 |  |
| 124 | Naafiri | 0.00 | 0.00 | 0.00 |  |
| 125 | Renekton | 0.00 | 0.00 | 0.00 |  |
| 126 | Rumble | 0.00 | 0.00 | 0.00 |  |
| 127 | Shyvana | 0.00 | 0.00 | 0.00 |  |
| 128 | Taric | 0.00 | 0.00 | 0.00 |  |
| 129 | Tryndamere | 0.00 | 0.00 | 0.00 |  |
| 130 | Volibear | 0.00 | 0.00 | 0.00 |  |
| 131 | Taliyah | -0.01 | 0.27 | 0.28 |  |
| 132 | Malphite | -0.01 | 0.19 | 0.20 |  |
| 133 | Rengar | -0.05 | 0.09 | 0.14 |  |
| 134 | Briar | -0.05 | 0.00 | 0.05 |  |
| 135 | Kled | -0.06 | 0.18 | 0.24 |  |
| 136 | Sion | -0.06 | 0.06 | 0.12 |  |
| 137 | Rakan | -0.07 | 0.13 | 0.20 |  |
| 138 | Mordekaiser | -0.07 | 0.07 | 0.14 |  |
| 139 | Bel'Veth | -0.07 | 0.00 | 0.07 |  |
| 140 | Cho'Gath | -0.07 | 0.00 | 0.07 |  |
| 141 | Darius | -0.07 | 0.00 | 0.07 |  |
| 142 | Sett | -0.07 | 0.00 | 0.07 |  |
| 143 | Trundle | -0.07 | 0.00 | 0.07 |  |
| 144 | Alistar | -0.08 | 0.04 | 0.12 |  |
| 145 | Diana | -0.08 | 0.00 | 0.08 |  |
| 146 | Hecarim | -0.08 | 0.00 | 0.08 |  |
| 147 | Lee Sin | -0.08 | 0.00 | 0.08 |  |
| 148 | Yasuo | -0.09 | 0.19 | 0.28 |  |
| 149 | Sylas | -0.10 | 0.00 | 0.10 |  |
| 150 | Akali | -0.11 | 0.00 | 0.11 |  |
| 151 | Viego | -0.12 | 0.09 | 0.21 |  |
| 152 | Zaahen | -0.12 | 0.06 | 0.18 |  |
| 153 | Nautilus | -0.12 | 0.00 | 0.12 |  |
| 154 | Talon | -0.14 | 0.00 | 0.14 |  |
| 155 | Yorick | -0.14 | 0.00 | 0.14 |  |
| 156 | Yone | -0.15 | 0.10 | 0.25 |  |
| 157 | Ornn | -0.16 | 0.00 | 0.16 |  |
| 158 | Tahm Kench | -0.16 | 0.00 | 0.16 |  |
| 159 | Aatrox | -0.17 | 0.00 | 0.17 |  |
| 160 | K'Sante | -0.17 | 0.00 | 0.17 |  |
| 161 | Blitzcrank | -0.18 | 0.00 | 0.18 |  |
| 162 | Pyke | -0.18 | 0.00 | 0.18 |  |
| 163 | Riven | -0.20 | 0.00 | 0.20 |  |
| 164 | Gragas | -0.21 | 0.00 | 0.21 |  |
| 165 | Kha'Zix | -0.21 | 0.00 | 0.21 |  |
| 166 | Rell | -0.24 | 0.00 | 0.24 |  |
| 167 | Sejuani | -0.24 | 0.00 | 0.24 |  |
| 168 | Vi | -0.25 | 0.00 | 0.25 |  |
| 169 | Qiyana | -0.26 | 0.00 | 0.26 |  |
| 170 | Jarvan IV | -0.28 | 0.00 | 0.28 |  |
| 171 | Galio | -0.30 | 0.00 | 0.30 |  |
| 172 | Wukong | -0.36 | 0.00 | 0.36 |  |

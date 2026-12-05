# Counters to Shen (patch 26.23)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Shen: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Shen wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Shen --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Fiora | +0.90 | +1.00 | +1.00 | +1.00 | +0.39 | – | +0.96 |
| 2 | Vayne | +0.86 | +1.00 | +1.00 | +1.00 | +0.17 | +1.00 | +0.61 |
| 3 | K'Sante | +0.85 | +1.00 | +1.00 | +1.00 | +0.22 | – | +0.59 |
| 4 | Udyr | +0.84 | +1.00 | +1.00 | +1.00 | +0.17 | – | +0.66 |
| 5 | Nilah | +0.83 | +1.00 | +1.00 | +1.00 | +0.13 | +1.00 | +0.13 |
| 6 | Rengar | +0.82 | +1.00 | +1.00 | +1.00 | +0.22 | – | +0.11 |
| 7 | Rakan | +0.81 | +1.00 | +1.00 | +1.00 | +0.02 | +1.00 | +0.21 |
| 8 | Yorick | +0.81 | +1.00 | +1.00 | +1.00 | +0.03 | – | +0.56 |
| 9 | Teemo | +0.81 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | +0.12 |
| 10 | Ashe | +0.81 | +1.00 | +1.00 | +1.00 | −0.00 | +1.00 | +0.22 |
| 11 | Nasus | +0.81 | +1.00 | +1.00 | +1.00 | −0.03 | – | +0.66 |
| 12 | Gwen | +0.81 | +1.00 | +1.00 | +1.00 | +0.00 | – | +0.55 |
| 13 | Gnar | +0.81 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | +0.20 |
| 14 | Gangplank | +0.81 | +1.00 | +1.00 | +1.00 | +0.05 | – | +0.39 |
| 15 | Kayle | +0.81 | +1.00 | +1.00 | +1.00 | +0.10 | +1.00 | −0.15 |
| 16 | Kalista | +0.81 | +1.00 | +1.00 | +1.00 | +0.07 | +1.00 | −0.06 |
| 17 | Poppy | +0.81 | +1.00 | +1.00 | +1.00 | +0.11 | – | +0.19 |
| 18 | Zilean | +0.80 | +1.00 | +1.00 | +1.00 | +0.08 | +1.00 | −0.14 |
| 19 | Aurora | +0.80 | +1.00 | +1.00 | +1.00 | +0.02 | +1.00 | +0.01 |
| 20 | Corki | +0.80 | +1.00 | +1.00 | +1.00 | +0.02 | +1.00 | −0.05 |
| 21 | Lulu | +0.80 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | −0.16 |
| 22 | Quinn | +0.80 | +1.00 | +1.00 | +1.00 | +0.09 | +1.00 | −0.33 |
| 23 | Twisted Fate | +0.80 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | −0.18 |
| 24 | Orianna | +0.80 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | −0.03 |
| 25 | Shyvana | +0.79 | +1.00 | +1.00 | +1.00 | +0.09 | – | +0.02 |
| 26 | Rek'Sai | +0.79 | +1.00 | +1.00 | +1.00 | +0.04 | – | +0.18 |
| 27 | Yasuo | +0.79 | +1.00 | +1.00 | +1.00 | −0.01 | – | +0.29 |
| 28 | Kog'Maw | +0.79 | +1.00 | +1.00 | +1.00 | +0.03 | +1.00 | −0.25 |
| 29 | Trundle | +0.79 | +1.00 | +1.00 | +1.00 | −0.08 | – | +0.46 |
| 30 | Ezreal | +0.79 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | −0.20 |
| 31 | Neeko | +0.79 | +1.00 | +1.00 | +0.98 | +0.01 | +1.00 | −0.15 |
| 32 | Mordekaiser | +0.79 | +1.00 | +1.00 | +1.00 | +0.01 | – | +0.18 |
| 33 | Sivir | +0.79 | +1.00 | +1.00 | +1.00 | −0.00 | +1.00 | −0.22 |
| 34 | Ambessa | +0.79 | +1.00 | +1.00 | +1.00 | +0.05 | – | +0.05 |
| 35 | Milio | +0.79 | +1.00 | +0.95 | +0.94 | +0.12 | +0.98 | −0.08 |
| 36 | Warwick | +0.78 | +1.00 | +1.00 | +1.00 | +0.02 | – | +0.06 |
| 37 | Xin Zhao | +0.78 | +1.00 | +1.00 | +1.00 | +0.04 | – | −0.01 |
| 38 | Dr. Mundo | +0.78 | +1.00 | +1.00 | +1.00 | −0.04 | – | +0.22 |
| 39 | Garen | +0.78 | +1.00 | +1.00 | +1.00 | +0.03 | – | −0.03 |
| 40 | Darius | +0.78 | +1.00 | +1.00 | +1.00 | +0.08 | – | −0.19 |
| 41 | Yunara | +0.78 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | −0.37 |
| 42 | Morgana | +0.78 | +0.99 | +1.00 | +0.95 | +0.05 | +0.97 | −0.25 |
| 43 | Samira | +0.78 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | −0.36 |
| 44 | Jax | +0.78 | +1.00 | +1.00 | +1.00 | −0.06 | – | +0.18 |
| 45 | Bel'Veth | +0.78 | +1.00 | +1.00 | +1.00 | +0.13 | – | −0.40 |
| 46 | Olaf | +0.77 | +1.00 | +1.00 | +1.00 | −0.06 | – | +0.13 |
| 47 | Braum | +0.77 | +0.98 | +1.00 | +1.00 | +0.00 | – | +0.03 |
| 48 | Zaahen | +0.77 | +1.00 | +1.00 | +1.00 | −0.07 | – | +0.11 |
| 49 | Aphelios | +0.77 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | −0.54 |
| 50 | Illaoi | +0.77 | +1.00 | +1.00 | +1.00 | −0.03 | – | −0.04 |
| 51 | Volibear | +0.77 | +1.00 | +1.00 | +1.00 | −0.12 | – | +0.20 |
| 52 | Lee Sin | +0.77 | +1.00 | +1.00 | +1.00 | −0.06 | – | +0.02 |
| 53 | Aatrox | +0.77 | +1.00 | +1.00 | +1.00 | −0.01 | – | −0.17 |
| 54 | Irelia | +0.77 | +1.00 | +1.00 | +1.00 | −0.02 | – | −0.16 |
| 55 | Tryndamere | +0.76 | +1.00 | +1.00 | +1.00 | −0.14 | – | +0.15 |
| 56 | Kled | +0.76 | +1.00 | +1.00 | +1.00 | −0.12 | – | +0.04 |
| 57 | Viego | +0.76 | +1.00 | +1.00 | +1.00 | −0.04 | – | −0.18 |
| 58 | Rumble | +0.76 | +1.00 | +1.00 | +1.00 | −0.10 | – | −0.00 |
| 59 | Cho'Gath | +0.76 | +1.00 | +1.00 | +1.00 | −0.05 | – | −0.24 |
| 60 | Jinx | +0.75 | +1.00 | +1.00 | +0.83 | −0.02 | +0.99 | −0.25 |
| 61 | Wukong | +0.75 | +1.00 | +1.00 | +1.00 | −0.11 | – | −0.17 |
| 62 | Zac | +0.75 | +1.00 | +1.00 | +1.00 | −0.20 | – | +0.07 |
| 63 | Ivern | +0.73 | +1.00 | +1.00 | +0.68 | +0.01 | +1.00 | −0.17 |
| 64 | Sion | +0.69 | +0.69 | +1.00 | +1.00 | −0.08 | – | +0.16 |
| 65 | Senna | +0.67 | +0.70 | +1.00 | +0.70 | +0.05 | +1.00 | −0.07 |
| 66 | Thresh | +0.66 | +1.00 | +1.00 | +0.30 | +0.04 | +1.00 | −0.05 |
| 67 | Master Yi | +0.64 | +1.00 | +1.00 | +0.00 | −0.02 | +1.00 | +0.77 |
| 68 | Karma | +0.62 | +0.95 | +1.00 | +0.19 | +0.03 | +1.00 | −0.15 |
| 69 | Draven | +0.59 | +1.00 | +1.00 | +0.00 | +0.01 | +1.00 | −0.33 |
| 70 | Xayah | +0.58 | +1.00 | +1.00 | +0.00 | −0.01 | +1.00 | −0.39 |
| 71 | Smolder | +0.57 | +1.00 | +1.00 | +0.00 | −0.09 | +1.00 | −0.28 |
| 72 | Renekton | +0.55 | +1.00 | +1.00 | +0.08 | −0.09 | – | −0.11 |
| 73 | Diana | +0.54 | +1.00 | +1.00 | +0.00 | −0.03 | – | −0.14 |
| 74 | Vi | +0.53 | +1.00 | +1.00 | +0.00 | −0.16 | – | −0.02 |
| 75 | Camille | +0.52 | +0.00 | +1.00 | +1.00 | −0.02 | – | +0.33 |
| 76 | Lillia | +0.51 | −0.03 | +0.96 | +0.90 | −0.06 | +1.00 | +0.18 |
| 77 | Caitlyn | +0.49 | +1.00 | +1.00 | +0.00 | +0.01 | +0.00 | −0.23 |
| 78 | Janna | +0.43 | +0.70 | +0.63 | +0.15 | +0.07 | +0.60 | −0.14 |
| 79 | Graves | +0.41 | −0.50 | +1.00 | +1.00 | +0.04 | +1.00 | −0.50 |
| 80 | Taric | +0.40 | +0.73 | +0.42 | +0.41 | −0.06 | – | −0.04 |
| 81 | Varus | +0.39 | +1.00 | +1.00 | −1.00 | −0.04 | +1.00 | −0.11 |
| 82 | Sett | +0.34 | +1.00 | +1.00 | −1.00 | +0.02 | – | +0.04 |
| 83 | Kindred | +0.33 | +0.00 | +1.00 | +1.00 | −0.04 | −1.00 | −0.17 |
| 84 | Yone | +0.33 | +1.00 | +1.00 | −1.00 | −0.01 | – | −0.03 |
| 85 | Heimerdinger | +0.30 | +0.08 | +0.21 | +1.00 | +0.05 | +0.18 | −0.01 |
| 86 | Kennen | +0.29 | +1.00 | +1.00 | −1.00 | −0.15 | +0.08 | +0.02 |
| 87 | Malphite | +0.19 | +0.55 | +0.10 | −0.04 | +0.02 | – | +0.23 |
| 88 | Elise | +0.19 | +0.94 | +0.97 | −1.00 | +0.07 | −1.00 | −0.01 |
| 89 | Twitch | +0.18 | +1.00 | +1.00 | −1.00 | −0.03 | −1.00 | −0.23 |
| 90 | Ornn | +0.18 | +0.57 | +0.08 | +0.00 | +0.02 | – | −0.04 |
| 91 | Swain | +0.15 | +0.21 | +0.20 | +0.15 | +0.03 | +0.21 | −0.18 |
| 92 | Bard | +0.12 | +0.20 | +0.22 | +0.08 | −0.01 | +0.07 | −0.09 |
| 93 | Jhin | +0.10 | +0.96 | −0.92 | −0.04 | +0.02 | +1.00 | −0.17 |
| 94 | Kayn | +0.09 | −1.00 | +1.00 | +0.47 | −0.08 | – | +0.05 |
| 95 | Hwei | +0.08 | +0.12 | +0.08 | +0.10 | +0.01 | +0.12 | −0.05 |
| 96 | Syndra | +0.06 | +0.08 | +0.18 | −0.05 | +0.05 | +0.19 | −0.30 |
| 97 | Singed | +0.05 | +0.09 | +0.02 | +0.14 | −0.10 | – | −0.01 |
| 98 | Tahm Kench | +0.04 | +0.10 | +0.03 | +0.04 | −0.02 | – | −0.04 |
| 99 | Lux | +0.03 | +0.06 | +0.13 | −0.08 | −0.03 | +0.11 | −0.12 |
| 100 | Nami | −0.01 | +0.17 | +0.03 | −0.19 | −0.00 | −0.10 | −0.19 |
| 101 | Zyra | −0.01 | −0.02 | +0.04 | +0.01 | −0.11 | +0.03 | −0.16 |
| 102 | Soraka | −0.03 | −0.04 | −0.03 | −0.03 | +0.04 | −0.08 | −0.09 |
| 103 | Vex | −0.04 | −0.07 | −0.03 | −0.11 | +0.02 | −0.01 | +0.12 |
| 104 | Veigar | −0.05 | −0.04 | −0.09 | −0.05 | +0.05 | −0.04 | −0.16 |
| 105 | Anivia | −0.06 | −0.02 | −0.06 | −0.15 | −0.03 | +0.04 | −0.21 |
| 106 | Rell | −0.06 | +0.50 | −1.00 | +0.01 | +0.06 | +0.54 | +0.01 |
| 107 | Vel'Koz | −0.07 | +0.03 | −0.19 | −0.08 | +0.03 | −0.14 | −0.08 |
| 108 | Annie | −0.11 | +0.07 | −0.05 | −0.05 | +0.03 | −1.00 | −0.06 |
| 109 | Sona | −0.14 | +0.05 | −0.02 | −1.00 | +0.01 | +0.55 | −0.05 |
| 110 | Zeri | −0.15 | −1.00 | +0.00 | +0.00 | −0.07 | +1.00 | +0.12 |
| 111 | Leona | −0.16 | +0.00 | −0.09 | −0.53 | −0.08 | – | −0.11 |
| 112 | Tristana | −0.18 | −1.00 | +0.00 | +0.00 | −0.08 | +1.00 | −0.43 |
| 113 | Lucian | −0.20 | −1.00 | +1.00 | −1.00 | +0.00 | +0.00 | +0.05 |
| 114 | Pantheon | −0.24 | +0.00 | +0.00 | −1.00 | −0.01 | – | −0.27 |
| 115 | Viktor | −0.24 | −0.02 | −0.07 | −1.00 | −0.04 | −0.04 | −0.18 |
| 116 | Kai'Sa | −0.27 | −1.00 | −1.00 | +0.91 | −0.16 | +0.89 | −0.41 |
| 117 | Mel | −0.30 | +1.00 | −1.00 | −0.93 | +0.02 | −1.00 | −0.27 |
| 118 | Malzahar | −0.32 | −0.17 | −0.49 | −1.00 | +0.01 | +0.49 | −0.17 |
| 119 | Brand | −0.36 | +0.01 | −0.54 | −1.00 | −0.08 | −0.03 | −0.24 |
| 120 | Lissandra | −0.46 | −1.00 | −0.13 | −1.00 | +0.08 | +0.12 | +0.06 |
| 121 | Karthus | −0.46 | −0.24 | −0.31 | −1.00 | −0.09 | −1.00 | −0.18 |
| 122 | Renata Glasc | −0.49 | +0.31 | −1.00 | −1.00 | +0.06 | −1.00 | −0.47 |
| 123 | Zed | −0.50 | +0.00 | −1.00 | −1.00 | −0.09 | – | +0.18 |
| 124 | Fizz | −0.52 | −1.00 | +0.00 | −1.00 | −0.07 | – | −0.16 |
| 125 | Urgot | −0.55 | +0.00 | −1.00 | −1.00 | +0.13 | −1.00 | −0.30 |
| 126 | Jayce | −0.56 | −1.00 | −1.00 | +0.00 | −0.05 | – | +0.15 |
| 127 | Maokai | −0.62 | −1.00 | −0.45 | −1.00 | +0.03 | – | −0.01 |
| 128 | Gragas | −0.64 | −0.52 | −1.00 | −1.00 | −0.02 | – | +0.13 |
| 129 | Briar | −0.65 | −0.72 | −0.72 | −0.86 | −0.24 | – | −0.25 |
| 130 | Ahri | −0.69 | −1.00 | −1.00 | −1.00 | +0.11 | −0.09 | +0.06 |
| 131 | Seraphine | −0.71 | −1.00 | −1.00 | −1.00 | −0.01 | +0.03 | −0.23 |
| 132 | LeBlanc | −0.73 | −1.00 | −1.00 | −1.00 | −0.03 | −0.10 | −0.31 |
| 133 | Aurelion Sol | −0.75 | −1.00 | −1.00 | −1.00 | +0.37 | −1.00 | −0.03 |
| 134 | Jarvan IV | −0.77 | −1.00 | −1.00 | −1.00 | −0.01 | – | +0.24 |
| 135 | Nocturne | −0.77 | −1.00 | −1.00 | −1.00 | −0.01 | – | +0.18 |
| 136 | Galio | −0.77 | −1.00 | −1.00 | −1.00 | +0.01 | – | +0.08 |
| 137 | Amumu | −0.77 | −1.00 | −1.00 | −1.00 | −0.04 | – | +0.21 |
| 138 | Akali | −0.77 | −1.00 | −0.94 | −1.00 | −0.04 | – | −0.10 |
| 139 | Nunu & Willump | −0.78 | −1.00 | −1.00 | −1.00 | +0.01 | – | −0.01 |
| 140 | Evelynn | −0.78 | −1.00 | −1.00 | −1.00 | +0.07 | – | −0.25 |
| 141 | Hecarim | −0.78 | −1.00 | −1.00 | −1.00 | +0.03 | – | −0.18 |
| 142 | Alistar | −0.78 | −1.00 | −1.00 | −1.00 | −0.04 | – | +0.01 |
| 143 | Kassadin | −0.78 | −1.00 | −1.00 | −1.00 | −0.06 | – | +0.09 |
| 144 | Sylas | −0.78 | −1.00 | −1.00 | −1.00 | −0.00 | – | −0.10 |
| 145 | Naafiri | −0.79 | −1.00 | −1.00 | −1.00 | −0.03 | – | −0.06 |
| 146 | Riven | −0.79 | −1.00 | −1.00 | −1.00 | −0.04 | – | −0.04 |
| 147 | Sejuani | −0.79 | −1.00 | −1.00 | −1.00 | −0.06 | – | −0.01 |
| 148 | Kha'Zix | −0.79 | −1.00 | −1.00 | −1.00 | −0.16 | – | +0.29 |
| 149 | Locke | −0.79 | −1.00 | −1.00 | −1.00 | −0.12 | – | +0.07 |
| 150 | Taliyah | −0.80 | −1.00 | −1.00 | −1.00 | +0.09 | −1.00 | −0.17 |
| 151 | Ziggs | −0.80 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.14 |
| 152 | Nautilus | −0.80 | −1.00 | −1.00 | −1.00 | +0.00 | −1.00 | +0.01 |
| 153 | Rammus | −0.80 | −1.00 | −1.00 | −1.00 | −0.13 | – | −0.02 |
| 154 | Blitzcrank | −0.80 | −1.00 | −1.00 | −1.00 | −0.00 | −1.00 | −0.02 |
| 155 | Cassiopeia | −0.80 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −0.10 |
| 156 | Katarina | −0.81 | −1.00 | −1.00 | −1.00 | −0.11 | – | −0.18 |
| 157 | Shaco | −0.81 | −1.00 | −1.00 | −1.00 | −0.15 | – | −0.08 |
| 158 | Skarner | −0.81 | −1.00 | −1.00 | −1.00 | −0.12 | – | −0.20 |
| 159 | Akshan | −0.81 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | −0.26 |
| 160 | Azir | −0.81 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −0.22 |
| 161 | Xerath | −0.81 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | −0.11 |
| 162 | Qiyana | −0.81 | −1.00 | −1.00 | −1.00 | −0.12 | – | −0.23 |
| 163 | Ekko | −0.81 | −1.00 | −1.00 | −1.00 | −0.16 | – | −0.13 |
| 164 | Miss Fortune | −0.81 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −0.28 |
| 165 | Zoe | −0.81 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | −0.27 |
| 166 | Talon | −0.82 | −1.00 | −1.00 | −1.00 | −0.16 | – | −0.20 |
| 167 | Fiddlesticks | −0.82 | −1.00 | −1.00 | −1.00 | −0.16 | −1.00 | +0.09 |
| 168 | Yuumi | −0.83 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | −0.43 |
| 169 | Pyke | −0.83 | −1.00 | −1.00 | −1.00 | −0.16 | – | −0.45 |
| 170 | Nidalee | −0.83 | −1.00 | −1.00 | −1.00 | −0.09 | −1.00 | −0.36 |
| 171 | Ryze | −0.84 | −1.00 | −1.00 | −1.00 | −0.09 | −1.00 | −0.47 |
| 172 | Vladimir | −0.84 | −1.00 | −1.00 | −1.00 | −0.26 | −1.00 | −0.10 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Shen's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Shen's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Shen` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Maokai (net +1.28)

- **1.00** untargetable: Twisted Advance makes Maokai untargetable, dodging Shen's Shadow Dash. Untargetable for 1.4 s; Shadow Dash takes 0.38 s to land, enough to react. (Maokai W Twisted Advance → Shen E Shadow Dash)
- **0.45** interrupt: Bramble Smash's airborne interrupts Shen's Stand United (movement channel). Bramble Smash must land during the channel. (Maokai Q Bramble Smash → Shen R Stand United)
- **0.19** untargetable: Twisted Advance makes Maokai untargetable, dodging Shen's Twilight Assault. Untargetable for 1.4 s; Twilight Assault lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. (Maokai W Twisted Advance → Shen Q Twilight Assault)
- Watch out: Spirit's Refuge blocks Maokai's basic attacks (with Sap Magic).

#### 2. Nocturne (net +1.11)

- **0.90** spell shield: Shroud of Darkness's spell shield blocks Shen's Shadow Dash. Spell shield for 1.5 s, long enough to use ahead of Shadow Dash. A spell shield blocks only the first enemy ability that reaches it. (Nocturne W Shroud of Darkness → Shen E Shadow Dash)
- **0.45** interrupt: Unspeakable Horror's fear interrupts Shen's Stand United (movement channel). Unspeakable Horror must land during the channel. (Nocturne E Unspeakable Horror → Shen R Stand United)
- **0.29** spell shield: Shroud of Darkness's spell shield blocks Shen's Twilight Assault. Spell shield for 1.5 s, long enough to use ahead of Twilight Assault. A spell shield blocks only the first enemy ability that reaches it. (Nocturne W Shroud of Darkness → Shen Q Twilight Assault)
- Watch out: Spirit's Refuge blocks Nocturne's basic attacks (with Umbra Blades).

#### 3. Cassiopeia (net +1.08)

- **0.48** grounding: Miasma grounds Shen, who then can't cast Shadow Dash. Grounded while in the area; 16 s cooldown. (Cassiopeia W Miasma → Shen E Shadow Dash)
- **0.45** interrupt: Petrifying Gaze's stun interrupts Shen's Stand United (movement channel). Petrifying Gaze must land during the channel. (Cassiopeia R Petrifying Gaze → Shen R Stand United)
- **0.43** grounding: Miasma grounds Shen, who then can't cast Stand United. Grounded while in the area; 16 s cooldown. (Cassiopeia W Miasma → Shen R Stand United)
- Watch out: Spirit's Refuge blocks Cassiopeia's basic attacks.

#### 4. Rell (net +1.07)

- **0.45** interrupt: Ferromancy: Crash Down's airborne interrupts Shen's Stand United (movement channel). Ferromancy: Crash Down must land during the channel. (Rell W Ferromancy: Crash Down → Shen R Stand United)
- **0.45** interrupt: Ferromancy: Mount Up's airborne interrupts Shen's Stand United (movement channel). Ferromancy: Mount Up must land during the channel. (Rell W Ferromancy: Mount Up → Shen R Stand United)
- **0.45** interrupt: Full Tilt's stun interrupts Shen's Stand United (movement channel). Full Tilt must land during the channel. (Rell E Full Tilt → Shen R Stand United)
- Watch out: Spirit's Refuge blocks Rell's Ferromancy: Mount Up, an empowered attack.

#### 5. Malzahar (net +1.07)

- **0.50** cc immunity: Void Shift makes Malzahar immune to Shen's Shadow Dash (taunt). Void Shift is up on its own and ends on the first damage or crowd control it takes. (Malzahar I Void Shift → Shen E Shadow Dash)
- **0.45** interrupt: Call of the Void's silence interrupts Shen's Stand United (movement channel). Call of the Void must land during the channel. (Malzahar Q Call of the Void → Shen R Stand United)
- **0.45** interrupt: Nether Grasp's suppression interrupts Shen's Stand United (movement channel). Nether Grasp must land during the channel. (Malzahar R Nether Grasp → Shen R Stand United)
- Watch out: Shadow Dash's taunt interrupts Malzahar's Nether Grasp (normal channel).

#### 6. Sejuani (net +1.02)

- **0.45** interrupt: Arctic Assault's airborne interrupts Shen's Stand United (movement channel). Arctic Assault must land during the channel. (Sejuani Q Arctic Assault → Shen R Stand United)
- **0.45** interrupt: Glacial Prison's stun interrupts Shen's Stand United (movement channel). Glacial Prison must land during the channel. (Sejuani R Glacial Prison → Shen R Stand United)
- **0.45** interrupt: Permafrost's airborne interrupts Shen's Stand United (movement channel). Permafrost must land during the channel. (Sejuani E Permafrost → Shen R Stand United)
- Watch out: Spirit's Refuge blocks Sejuani's basic attacks (with Fury of the North).

#### 7. Lulu (net +0.96)

- **0.45** interrupt: Whimsy's polymorph interrupts Shen's Stand United (movement channel). Whimsy must land during the channel. (Lulu W Whimsy → Shen R Stand United)
- **0.45** interrupt: Wild Growth's airborne interrupts Shen's Stand United (movement channel). Wild Growth must land during the channel. (Lulu R Wild Growth → Shen R Stand United)
- **0.36** disarm: Whimsy disarms Shen for 2 s: no basic attacks. Disarm for 2 s on a 18 s cooldown. (Lulu W Whimsy → Shen basic attacks)
- Watch out: Spirit's Refuge blocks Lulu's basic attacks (with Pix, Faerie Companion).

#### 8. K'Sante (net +0.92)

- **0.45** interrupt: All Out's airborne interrupts Shen's Stand United (movement channel). All Out must land during the channel. (K'Sante R All Out → Shen R Stand United)
- **0.45** interrupt: Ntofo Strikes's airborne interrupts Shen's Stand United (movement channel). Ntofo Strikes must land during the channel. (K'Sante Q Ntofo Strikes → Shen R Stand United)
- **0.45** interrupt: Path Maker's airborne interrupts Shen's Stand United (movement channel). Path Maker must land during the channel. (K'Sante W Path Maker → Shen R Stand United)
- Watch out: Spirit's Refuge blocks K'Sante's basic attacks (with Dauntless Instinct).

#### 9. Singed (net +0.89)

- **0.49** grounding: Mega Adhesive grounds Shen, who then can't cast Shadow Dash. Grounded while in the area; 13 s cooldown. (Singed W Mega Adhesive → Shen E Shadow Dash)
- **0.45** interrupt: Fling's airborne interrupts Shen's Stand United (movement channel). Fling must land during the channel. (Singed E Fling → Shen R Stand United)
- **0.44** grounding: Mega Adhesive grounds Shen, who then can't cast Stand United. Grounded while in the area; 13 s cooldown. (Singed W Mega Adhesive → Shen R Stand United)
- Watch out: Spirit's Refuge blocks Singed's basic attacks.

#### 10. Heimerdinger (net +0.88)

- **0.45** interrupt: CH-2 Electron Storm Grenade's stun interrupts Shen's Stand United (movement channel). CH-2 Electron Storm Grenade must land during the channel. (Heimerdinger E CH-2 Electron Storm Grenade → Shen R Stand United)
- **0.45** interrupt: CH-3X Lightning Grenade's stun interrupts Shen's Stand United (movement channel). CH-3X Lightning Grenade must land during the channel. (Heimerdinger E CH-3X Lightning Grenade → Shen R Stand United)
- **0.13** range: Heimerdinger's basic attacks reach 425 units farther than Shen's (550 vs 125 attack range). Shen closes the gap with Shadow Dash, Stand United. (Heimerdinger basic attacks → Shen basic attacks)
- Watch out: Spirit's Refuge blocks Heimerdinger's basic attacks.

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Maokai | +1.28 | 1.55 | 0.27 |  |
| 2 | Nocturne | +1.11 | 1.50 | 0.39 |  |
| 3 | Cassiopeia | +1.08 | 1.30 | 0.22 | grounding (Miasma), grounding (Miasma) |
| 4 | Rell | +1.07 | 2.25 | 1.18 |  |
| 5 | Malzahar | +1.07 | 1.69 | 0.62 |  |
| 6 | Sejuani | +1.02 | 1.35 | 0.33 |  |
| 7 | Lulu | +0.96 | 1.32 | 0.36 |  |
| 8 | K'Sante | +0.92 | 1.35 | 0.43 |  |
| 9 | Singed | +0.89 | 1.16 | 0.27 | grounding (Mega Adhesive), grounding (Mega Adhesive) |
| 10 | Heimerdinger | +0.88 | 1.08 | 0.20 |  |
| 11 | Viktor | +0.85 | 1.34 | 0.49 | dash stop (Gravity Field) |
| 12 | Milio | +0.83 | 1.22 | 0.39 |  |
| 13 | Nami | +0.83 | 1.05 | 0.22 |  |
| 14 | Anivia | +0.82 | 1.06 | 0.24 |  |
| 15 | Kled | +0.80 | 1.22 | 0.42 |  |
| 16 | Seraphine | +0.80 | 1.09 | 0.29 |  |
| 17 | Sion | +0.79 | 1.19 | 0.40 |  |
| 18 | Thresh | +0.79 | 1.03 | 0.24 |  |
| 19 | Taliyah | +0.78 | 1.53 | 0.75 |  |
| 20 | Alistar | +0.78 | 1.30 | 0.52 |  |
| 21 | Gnar | +0.78 | 1.12 | 0.34 |  |
| 22 | Fizz | +0.77 | 1.56 | 0.79 |  |
| 23 | Renata Glasc | +0.77 | 1.16 | 0.39 |  |
| 24 | Aurelion Sol | +0.75 | 1.05 | 0.30 |  |
| 25 | Amumu | +0.75 | 1.02 | 0.27 |  |
| 26 | Braum | +0.74 | 1.07 | 0.33 |  |
| 27 | Vladimir | +0.73 | 1.03 | 0.30 |  |
| 28 | Rammus | +0.72 | 1.28 | 0.56 |  |
| 29 | Lissandra | +0.72 | 0.94 | 0.22 |  |
| 30 | Morgana | +0.71 | 0.95 | 0.24 |  |
| 31 | Zaahen | +0.70 | 1.40 | 0.70 |  |
| 32 | Rakan | +0.69 | 0.98 | 0.29 |  |
| 33 | Sivir | +0.66 | 1.17 | 0.51 |  |
| 34 | Poppy | +0.66 | 1.13 | 0.47 | dash stop (Steadfast Presence) |
| 35 | Rek'Sai | +0.66 | 1.03 | 0.37 |  |
| 36 | Hwei | +0.65 | 0.88 | 0.23 | dash stop (Grim Visage) |
| 37 | Camille | +0.63 | 1.18 | 0.55 |  |
| 38 | Ornn | +0.63 | 0.90 | 0.27 |  |
| 39 | Urgot | +0.62 | 1.00 | 0.38 |  |
| 40 | Blitzcrank | +0.61 | 1.35 | 0.74 |  |
| 41 | Yasuo | +0.61 | 1.03 | 0.42 |  |
| 42 | Bard | +0.61 | 1.00 | 0.39 |  |
| 43 | Cho'Gath | +0.61 | 0.90 | 0.29 |  |
| 44 | Leona | +0.61 | 0.90 | 0.29 |  |
| 45 | Ahri | +0.61 | 0.83 | 0.22 | dash stop (Charm) |
| 46 | Veigar | +0.58 | 0.82 | 0.24 | dash stop (Event Horizon) |
| 47 | Tahm Kench | +0.56 | 1.35 | 0.79 |  |
| 48 | Yone | +0.56 | 1.02 | 0.46 |  |
| 49 | Vex | +0.56 | 0.83 | 0.27 |  |
| 50 | Mordekaiser | +0.54 | 0.87 | 0.33 |  |
| 51 | Udyr | +0.53 | 1.25 | 0.72 |  |
| 52 | Yuumi | +0.51 | 1.35 | 0.84 |  |
| 53 | Riven | +0.51 | 0.90 | 0.39 |  |
| 54 | Teemo | +0.51 | 0.87 | 0.36 | blind (Blinding Dart) |
| 55 | Galio | +0.49 | 1.35 | 0.86 |  |
| 56 | Sett | +0.49 | 0.90 | 0.41 |  |
| 57 | Pyke | +0.46 | 0.90 | 0.44 |  |
| 58 | Fiora | +0.45 | 0.98 | 0.53 |  |
| 59 | Gwen | +0.45 | 0.81 | 0.36 |  |
| 60 | Kalista | +0.43 | 0.86 | 0.43 |  |
| 61 | Xayah | +0.43 | 0.82 | 0.39 |  |
| 62 | Aurora | +0.42 | 0.71 | 0.29 |  |
| 63 | Zac | +0.40 | 1.63 | 1.23 | dash stop (Stretching Strikes) |
| 64 | Nilah | +0.40 | 1.00 | 0.60 |  |
| 65 | Evelynn | +0.40 | 0.99 | 0.59 |  |
| 66 | Jinx | +0.40 | 0.69 | 0.29 | dash stop (Flame Chompers!) |
| 67 | Janna | +0.38 | 1.14 | 0.76 |  |
| 68 | Annie | +0.38 | 0.60 | 0.22 |  |
| 69 | Brand | +0.38 | 0.60 | 0.22 |  |
| 70 | Neeko | +0.38 | 0.60 | 0.22 |  |
| 71 | Syndra | +0.38 | 0.60 | 0.22 |  |
| 72 | Swain | +0.38 | 0.59 | 0.21 |  |
| 73 | Zyra | +0.37 | 0.61 | 0.24 |  |
| 74 | Fiddlesticks | +0.36 | 1.03 | 0.67 |  |
| 75 | Orianna | +0.36 | 0.63 | 0.27 |  |
| 76 | Soraka | +0.36 | 0.63 | 0.27 |  |
| 77 | Ziggs | +0.36 | 0.63 | 0.27 |  |
| 78 | Kennen | +0.35 | 0.64 | 0.29 |  |
| 79 | Zilean | +0.34 | 0.67 | 0.33 |  |
| 80 | Zoe | +0.34 | 0.67 | 0.33 |  |
| 81 | Ashe | +0.33 | 0.69 | 0.36 |  |
| 82 | Xin Zhao | +0.32 | 1.04 | 0.72 |  |
| 83 | Kayn | +0.30 | 0.99 | 0.69 |  |
| 84 | Sona | +0.30 | 0.72 | 0.42 |  |
| 85 | Lillia | +0.30 | 0.52 | 0.22 |  |
| 86 | Gragas | +0.27 | 0.90 | 0.63 |  |
| 87 | Gangplank | +0.25 | 0.69 | 0.44 |  |
| 88 | Zed | +0.23 | 0.52 | 0.29 |  |
| 89 | Elise | +0.22 | 0.67 | 0.45 |  |
| 90 | Tristana | +0.21 | 0.69 | 0.48 |  |
| 91 | Ambessa | +0.20 | 0.45 | 0.25 |  |
| 92 | Jax | +0.18 | 0.74 | 0.56 | attack dodge (Counter Strike) |
| 93 | Skarner | +0.18 | 0.51 | 0.33 |  |
| 94 | Diana | +0.18 | 0.45 | 0.27 |  |
| 95 | Lee Sin | +0.18 | 0.45 | 0.27 |  |
| 96 | Jayce | +0.16 | 0.65 | 0.49 |  |
| 97 | Shyvana | +0.16 | 0.45 | 0.29 |  |
| 98 | Sylas | +0.16 | 0.45 | 0.29 |  |
| 99 | Malphite | +0.15 | 0.70 | 0.55 |  |
| 100 | Qiyana | +0.15 | 0.45 | 0.30 |  |
| 101 | Garen | +0.13 | 0.76 | 0.63 |  |
| 102 | Vayne | +0.13 | 0.74 | 0.61 |  |
| 103 | Quinn | +0.13 | 0.71 | 0.58 |  |
| 104 | Olaf | +0.12 | 0.51 | 0.39 |  |
| 105 | Nautilus | +0.12 | 0.45 | 0.33 |  |
| 106 | Draven | +0.11 | 0.69 | 0.58 |  |
| 107 | Jarvan IV | +0.09 | 0.45 | 0.36 |  |
| 108 | Rengar | +0.08 | 0.83 | 0.75 |  |
| 109 | Vel'Koz | +0.08 | 0.63 | 0.55 |  |
| 110 | Kayle | +0.08 | 0.53 | 0.45 |  |
| 111 | Kassadin | +0.07 | 0.45 | 0.38 |  |
| 112 | Aatrox | +0.06 | 0.45 | 0.39 |  |
| 113 | Taric | +0.06 | 0.45 | 0.39 |  |
| 114 | Master Yi | +0.05 | 0.88 | 0.83 |  |
| 115 | Xerath | +0.04 | 0.63 | 0.59 |  |
| 116 | Azir | +0.03 | 0.63 | 0.60 |  |
| 117 | Shaco | +0.02 | 0.99 | 0.97 |  |
| 118 | Mel | -0.02 | 0.25 | 0.27 |  |
| 119 | Viego | -0.06 | 0.96 | 1.02 |  |
| 120 | Vi | -0.06 | 0.90 | 0.96 |  |
| 121 | Trundle | -0.06 | 0.45 | 0.51 |  |
| 122 | Samira | -0.06 | 0.27 | 0.33 |  |
| 123 | Darius | -0.07 | 0.45 | 0.52 |  |
| 124 | Karma | -0.07 | 0.15 | 0.22 |  |
| 125 | LeBlanc | -0.07 | 0.15 | 0.22 |  |
| 126 | Nidalee | -0.10 | 0.20 | 0.30 |  |
| 127 | Lux | -0.10 | 0.19 | 0.29 |  |
| 128 | Yorick | -0.11 | 0.45 | 0.56 |  |
| 129 | Corki | -0.11 | 0.22 | 0.33 |  |
| 130 | Senna | -0.11 | 0.22 | 0.33 |  |
| 131 | Hecarim | -0.12 | 0.45 | 0.57 |  |
| 132 | Nasus | -0.12 | 0.39 | 0.51 |  |
| 133 | Yunara | -0.12 | 0.24 | 0.36 |  |
| 134 | Kai'Sa | -0.13 | 0.26 | 0.39 |  |
| 135 | Twitch | -0.14 | 0.29 | 0.43 |  |
| 136 | Graves | -0.17 | 0.16 | 0.33 |  |
| 137 | Briar | -0.20 | 0.45 | 0.65 |  |
| 138 | Kindred | -0.20 | 0.31 | 0.51 |  |
| 139 | Smolder | -0.20 | 0.22 | 0.42 |  |
| 140 | Wukong | -0.23 | 0.45 | 0.68 |  |
| 141 | Ivern | -0.24 | 0.13 | 0.37 |  |
| 142 | Kha'Zix | -0.24 | 0.00 | 0.24 |  |
| 143 | Nunu & Willump | -0.25 | 0.51 | 0.76 |  |
| 144 | Bel'Veth | -0.25 | 0.45 | 0.70 |  |
| 145 | Irelia | -0.27 | 0.48 | 0.75 |  |
| 146 | Akali | -0.29 | 0.00 | 0.29 |  |
| 147 | Rumble | -0.29 | 0.00 | 0.29 |  |
| 148 | Ezreal | -0.31 | 0.22 | 0.53 |  |
| 149 | Renekton | -0.34 | 0.45 | 0.79 |  |
| 150 | Twisted Fate | -0.36 | 0.74 | 1.10 |  |
| 151 | Talon | -0.36 | 0.00 | 0.36 |  |
| 152 | Jhin | -0.37 | 0.18 | 0.55 |  |
| 153 | Karthus | -0.39 | 0.13 | 0.52 |  |
| 154 | Caitlyn | -0.40 | 0.24 | 0.64 |  |
| 155 | Kog'Maw | -0.42 | 0.18 | 0.60 |  |
| 156 | Lucian | -0.43 | 0.24 | 0.67 |  |
| 157 | Ryze | -0.43 | 0.16 | 0.59 |  |
| 158 | Illaoi | -0.43 | 0.00 | 0.43 |  |
| 159 | Tryndamere | -0.43 | 0.00 | 0.43 |  |
| 160 | Aphelios | -0.44 | 0.31 | 0.75 |  |
| 161 | Dr. Mundo | -0.51 | 0.00 | 0.51 |  |
| 162 | Varus | -0.52 | 0.18 | 0.70 |  |
| 163 | Miss Fortune | -0.55 | 0.22 | 0.77 |  |
| 164 | Zeri | -0.57 | 0.29 | 0.86 |  |
| 165 | Locke | -0.60 | 0.00 | 0.60 |  |
| 166 | Katarina | -0.61 | 0.00 | 0.61 |  |
| 167 | Naafiri | -0.74 | 0.00 | 0.74 |  |
| 168 | Volibear | -0.76 | 0.45 | 1.21 |  |
| 169 | Warwick | -0.82 | 1.23 | 2.05 |  |
| 170 | Ekko | -0.83 | 0.00 | 0.83 |  |
| 171 | Akshan | -0.84 | 0.22 | 1.06 |  |
| 172 | Pantheon | -0.98 | 0.44 | 1.42 |  |

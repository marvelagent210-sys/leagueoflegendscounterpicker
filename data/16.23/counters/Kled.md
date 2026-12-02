# Counters to Kled (patch 26.23)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Kled: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Kled wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Kled --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Vayne | +0.86 | +1.00 | +1.00 | +1.00 | +0.27 | +1.00 | +0.38 |
| 2 | Fiora | +0.86 | +1.00 | +1.00 | +1.00 | +0.15 | – | +1.00 |
| 3 | Kayle | +0.84 | +1.00 | +1.00 | +1.00 | +0.45 | +1.00 | −0.48 |
| 4 | Poppy | +0.84 | +1.00 | +1.00 | +1.00 | +0.25 | – | +0.36 |
| 5 | K'Sante | +0.84 | +1.00 | +1.00 | +1.00 | +0.17 | +1.00 | +0.27 |
| 6 | Udyr | +0.83 | +1.00 | +1.00 | +1.00 | +0.10 | – | +0.66 |
| 7 | Teemo | +0.83 | +1.00 | +1.00 | +1.00 | +0.18 | +1.00 | −0.01 |
| 8 | Yorick | +0.82 | +1.00 | +1.00 | +1.00 | +0.01 | – | +0.71 |
| 9 | Nasus | +0.81 | +1.00 | +1.00 | +1.00 | +0.03 | – | +0.56 |
| 10 | Lulu | +0.81 | +1.00 | +1.00 | +1.00 | +0.06 | +1.00 | +0.07 |
| 11 | Ashe | +0.81 | +1.00 | +1.00 | +1.00 | +0.09 | +1.00 | −0.08 |
| 12 | Gwen | +0.81 | +1.00 | +1.00 | +1.00 | +0.03 | – | +0.45 |
| 13 | Zeri | +0.80 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | +0.16 |
| 14 | Shyvana | +0.80 | +1.00 | +1.00 | +1.00 | −0.00 | – | +0.39 |
| 15 | Trundle | +0.80 | +1.00 | +1.00 | +1.00 | −0.18 | – | +0.86 |
| 16 | Sett | +0.80 | +1.00 | +1.00 | +1.00 | +0.10 | – | −0.00 |
| 17 | Darius | +0.79 | +1.00 | +1.00 | +1.00 | +0.17 | – | −0.20 |
| 18 | Ivern | +0.79 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | +0.15 |
| 19 | Yunara | +0.79 | +1.00 | +1.00 | +1.00 | +0.12 | +1.00 | −0.51 |
| 20 | Aphelios | +0.79 | +1.00 | +1.00 | +1.00 | +0.17 | +1.00 | −0.67 |
| 21 | Kog'Maw | +0.79 | +1.00 | +1.00 | +1.00 | +0.00 | +1.00 | −0.21 |
| 22 | Tristana | +0.79 | +1.00 | +1.00 | +1.00 | +0.05 | +1.00 | −0.46 |
| 23 | Xin Zhao | +0.78 | +1.00 | +1.00 | +1.00 | +0.14 | – | −0.36 |
| 24 | Kalista | +0.78 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | −0.52 |
| 25 | Orianna | +0.78 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | −0.14 |
| 26 | Varus | +0.78 | +0.96 | +0.96 | +1.00 | +0.00 | +1.00 | −0.02 |
| 27 | Corki | +0.78 | +1.00 | +1.00 | +1.00 | +0.07 | +1.00 | −0.66 |
| 28 | Janna | +0.77 | +1.00 | +1.00 | +1.00 | −0.05 | +0.95 | −0.41 |
| 29 | Smolder | +0.77 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | −0.51 |
| 30 | Zaahen | +0.76 | +1.00 | +1.00 | +1.00 | +0.01 | – | −0.38 |
| 31 | Yasuo | +0.62 | +0.76 | +0.57 | +0.98 | +0.08 | – | +0.30 |
| 32 | Draven | +0.60 | +0.70 | +0.95 | +1.00 | −0.32 | +0.60 | −0.39 |
| 33 | Twisted Fate | +0.59 | +1.00 | +1.00 | +1.00 | +0.04 | −1.00 | −0.23 |
| 34 | Illaoi | +0.59 | +1.00 | +1.00 | +0.31 | −0.15 | – | −0.22 |
| 35 | Heimerdinger | +0.57 | +0.07 | +1.00 | +0.96 | +0.17 | +1.00 | −0.27 |
| 36 | Bel'Veth | +0.56 | +1.00 | +0.54 | +0.68 | −0.01 | – | −0.26 |
| 37 | Karma | +0.55 | +0.97 | +0.88 | +0.28 | −0.19 | +0.73 | −0.27 |
| 38 | Neeko | +0.52 | +0.11 | +1.00 | +0.97 | +0.04 | +0.57 | −0.29 |
| 39 | Xayah | +0.52 | +1.00 | +0.00 | +1.00 | −0.01 | +1.00 | −0.56 |
| 40 | Caitlyn | +0.50 | −0.01 | +1.00 | +0.97 | +0.11 | +0.71 | −0.57 |
| 41 | Kennen | +0.50 | +0.32 | +0.51 | +1.00 | +0.14 | +0.79 | −0.21 |
| 42 | Kai'Sa | +0.48 | +0.42 | +0.42 | +1.00 | −0.01 | +1.00 | −0.62 |
| 43 | Gnar | +0.44 | +1.00 | +1.00 | −0.66 | −0.06 | +1.00 | −0.34 |
| 44 | Dr. Mundo | +0.44 | +0.62 | +0.46 | +0.78 | −0.22 | – | +0.14 |
| 45 | Twitch | +0.40 | +0.00 | +1.00 | +1.00 | −0.13 | +0.00 | −0.59 |
| 46 | Taric | +0.16 | +0.11 | +0.43 | +0.09 | −0.00 | – | −0.06 |
| 47 | Urgot | +0.08 | −0.05 | −0.05 | +1.00 | +0.16 | −1.00 | −0.36 |
| 48 | Tahm Kench | +0.07 | +0.17 | +0.17 | +0.04 | −0.16 | – | −0.20 |
| 49 | Master Yi | +0.06 | −1.00 | +1.00 | +0.00 | +0.10 | – | +0.80 |
| 50 | Zac | +0.00 | +0.02 | +0.02 | +0.18 | −0.31 | – | −0.01 |
| 51 | Quinn | −0.00 | +0.00 | −1.00 | +1.00 | +0.13 | +0.65 | −0.73 |
| 52 | Morgana | −0.02 | −0.49 | +0.01 | +0.20 | +0.01 | +0.63 | −0.11 |
| 53 | Jax | −0.05 | +0.00 | −1.00 | +1.00 | −0.02 | – | +0.10 |
| 54 | Viego | −0.06 | +0.00 | −1.00 | +1.00 | +0.04 | – | −0.26 |
| 55 | Nilah | −0.07 | +0.00 | +0.00 | −1.00 | +0.26 | +1.00 | −0.15 |
| 56 | Bard | −0.07 | +0.31 | −1.00 | +0.47 | −0.07 | +0.34 | −0.28 |
| 57 | Lucian | −0.13 | −1.00 | +1.00 | −1.00 | −0.12 | +1.00 | −0.21 |
| 58 | Jinx | −0.14 | −0.17 | −0.17 | −0.31 | +0.12 | +0.12 | −0.37 |
| 59 | Anivia | −0.21 | −0.29 | −0.30 | −0.22 | −0.09 | −0.03 | +0.00 |
| 60 | Cassiopeia | −0.24 | +0.99 | −1.00 | −0.88 | +0.19 | −1.00 | +0.22 |
| 61 | Volibear | −0.24 | −1.00 | +0.90 | −1.00 | +0.01 | – | +0.15 |
| 62 | Camille | −0.28 | +0.00 | +0.00 | −1.00 | −0.19 | – | −0.41 |
| 63 | Gangplank | −0.31 | −1.00 | −1.00 | +1.00 | +0.04 | – | +0.25 |
| 64 | Jhin | −0.33 | −1.00 | −1.00 | +1.00 | −0.06 | +0.00 | −0.34 |
| 65 | Aatrox | −0.36 | −1.00 | −1.00 | +1.00 | −0.10 | – | −0.23 |
| 66 | Olaf | −0.36 | −1.00 | −1.00 | +0.85 | +0.01 | – | +0.03 |
| 67 | Azir | −0.41 | −1.00 | −1.00 | +1.00 | +0.04 | −1.00 | −0.25 |
| 68 | Mordekaiser | −0.41 | −0.68 | −0.01 | −0.97 | −0.01 | – | +0.01 |
| 69 | Mel | −0.42 | −0.18 | −1.00 | −0.12 | +0.07 | −1.00 | −0.22 |
| 70 | Milio | −0.47 | −1.00 | −1.00 | −0.02 | +0.27 | −0.09 | −0.07 |
| 71 | Sion | −0.52 | −1.00 | −0.06 | −1.00 | −0.08 | – | +0.21 |
| 72 | Sivir | −0.55 | −1.00 | −1.00 | +0.00 | −0.25 | +0.00 | −0.29 |
| 73 | Yone | −0.55 | −1.00 | −1.00 | +0.00 | +0.05 | – | −0.14 |
| 74 | Rakan | −0.62 | −1.00 | −1.00 | −1.00 | −0.12 | +1.00 | −0.03 |
| 75 | Brand | −0.63 | −1.00 | −1.00 | −0.06 | −0.04 | −0.94 | −0.34 |
| 76 | Ornn | −0.67 | −0.61 | −1.00 | −1.00 | +0.03 | – | −0.04 |
| 77 | Rengar | −0.68 | −1.00 | −1.00 | −1.00 | +0.54 | – | +0.20 |
| 78 | Ezreal | −0.68 | −0.94 | −0.94 | −0.51 | +0.03 | −0.85 | −0.55 |
| 79 | Jarvan IV | −0.71 | −1.00 | −1.00 | −1.00 | +0.17 | – | +0.71 |
| 80 | Ambessa | −0.72 | −1.00 | −1.00 | −1.00 | +0.26 | – | +0.33 |
| 81 | Malphite | −0.74 | −1.00 | −1.00 | −1.00 | +0.13 | – | +0.35 |
| 82 | Jayce | −0.75 | −1.00 | −1.00 | −1.00 | +0.13 | – | +0.04 |
| 83 | Shen | −0.75 | −1.00 | −1.00 | −1.00 | +0.12 | – | +0.06 |
| 84 | Shaco | −0.76 | −1.00 | −1.00 | −1.00 | +0.12 | – | +0.02 |
| 85 | Garen | −0.76 | −1.00 | −1.00 | −1.00 | +0.14 | – | −0.05 |
| 86 | Samira | −0.76 | −1.00 | −0.83 | −1.00 | +0.09 | −1.00 | −0.27 |
| 87 | Kassadin | −0.76 | −1.00 | −1.00 | −1.00 | −0.02 | – | +0.33 |
| 88 | Singed | −0.76 | −1.00 | −1.00 | −1.00 | +0.05 | – | +0.09 |
| 89 | Nocturne | −0.76 | −1.00 | −1.00 | −1.00 | −0.07 | – | +0.47 |
| 90 | Sylas | −0.77 | −1.00 | −1.00 | −1.00 | +0.04 | – | +0.07 |
| 91 | Irelia | −0.77 | −1.00 | −1.00 | −1.00 | +0.13 | – | −0.22 |
| 92 | Malzahar | −0.77 | −1.00 | −1.00 | −0.71 | −0.10 | −1.00 | −0.22 |
| 93 | Warwick | −0.77 | −1.00 | −1.00 | −1.00 | +0.09 | – | −0.11 |
| 94 | Diana | −0.77 | −1.00 | −1.00 | −1.00 | +0.08 | – | −0.17 |
| 95 | Elise | −0.78 | −1.00 | −1.00 | −1.00 | +0.18 | −1.00 | −0.04 |
| 96 | Aurelion Sol | −0.78 | −1.00 | −1.00 | −1.00 | +0.25 | −1.00 | −0.33 |
| 97 | Tryndamere | −0.78 | −1.00 | −1.00 | −1.00 | +0.00 | – | −0.04 |
| 98 | Lee Sin | −0.78 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.02 |
| 99 | Akali | −0.78 | −1.00 | −1.00 | −1.00 | +0.04 | – | −0.14 |
| 100 | Zed | −0.78 | −1.00 | −1.00 | −1.00 | +0.01 | – | −0.10 |
| 101 | Riven | −0.78 | −1.00 | −1.00 | −1.00 | +0.04 | – | −0.20 |
| 102 | Evelynn | −0.78 | −1.00 | −1.00 | −1.00 | +0.02 | – | −0.16 |
| 103 | Rumble | −0.78 | −1.00 | −1.00 | −1.00 | −0.03 | – | −0.02 |
| 104 | Annie | −0.78 | −1.00 | −1.00 | −1.00 | +0.18 | −1.00 | −0.21 |
| 105 | Hecarim | −0.78 | −1.00 | −1.00 | −1.00 | +0.08 | – | −0.37 |
| 106 | Fizz | −0.78 | −1.00 | −1.00 | −1.00 | −0.05 | – | +0.02 |
| 107 | Naafiri | −0.79 | −1.00 | −1.00 | −1.00 | −0.02 | – | −0.07 |
| 108 | Maokai | −0.79 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.12 |
| 109 | Braum | −0.79 | −1.00 | −1.00 | −1.00 | −0.05 | – | −0.03 |
| 110 | Lillia | −0.79 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | +0.20 |
| 111 | Rammus | −0.79 | −1.00 | −1.00 | −1.00 | −0.11 | – | +0.13 |
| 112 | Vi | −0.79 | −1.00 | −1.00 | −1.00 | +0.04 | – | −0.32 |
| 113 | Ahri | −0.79 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | +0.10 |
| 114 | Wukong | −0.79 | −1.00 | −1.00 | −1.00 | −0.09 | – | +0.03 |
| 115 | Qiyana | −0.79 | −1.00 | −1.00 | −1.00 | −0.13 | – | +0.16 |
| 116 | Rek'Sai | −0.79 | −1.00 | −1.00 | −1.00 | +0.05 | – | −0.37 |
| 117 | Ekko | −0.79 | −1.00 | −1.00 | −1.00 | −0.11 | – | +0.06 |
| 118 | Galio | −0.79 | −1.00 | −1.00 | −1.00 | −0.03 | – | −0.17 |
| 119 | Pantheon | −0.79 | −1.00 | −1.00 | −1.00 | −0.05 | – | −0.12 |
| 120 | Zyra | −0.79 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | −0.02 |
| 121 | Rell | −0.79 | −1.00 | −1.00 | −1.00 | +0.11 | −1.00 | −0.22 |
| 122 | Lissandra | −0.79 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | −0.09 |
| 123 | Sejuani | −0.80 | −1.00 | −1.00 | −1.00 | −0.14 | – | +0.09 |
| 124 | Alistar | −0.80 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.29 |
| 125 | Leona | −0.80 | −1.00 | −1.00 | −1.00 | −0.09 | – | −0.07 |
| 126 | Aurora | −0.80 | −1.00 | −1.00 | −0.92 | −0.09 | −1.00 | +0.03 |
| 127 | Katarina | −0.80 | −1.00 | −1.00 | −1.00 | −0.06 | – | −0.20 |
| 128 | Renekton | −0.80 | −1.00 | −1.00 | −1.00 | −0.03 | – | −0.28 |
| 129 | Cho'Gath | −0.80 | −1.00 | −1.00 | −0.93 | −0.20 | – | −0.09 |
| 130 | Ziggs | −0.80 | −1.00 | −1.00 | −1.00 | +0.09 | −1.00 | −0.26 |
| 131 | Talon | −0.80 | −1.00 | −1.00 | −1.00 | −0.07 | – | −0.18 |
| 132 | Locke | −0.80 | −1.00 | −1.00 | −1.00 | −0.13 | – | −0.00 |
| 133 | Kayn | −0.80 | −1.00 | −1.00 | −1.00 | −0.16 | – | +0.05 |
| 134 | Taliyah | −0.80 | −1.00 | −1.00 | −1.00 | +0.00 | −1.00 | −0.04 |
| 135 | Amumu | −0.80 | −1.00 | −1.00 | −1.00 | −0.19 | – | +0.11 |
| 136 | Soraka | −0.80 | −1.00 | −1.00 | −1.00 | −0.00 | −1.00 | −0.05 |
| 137 | Gragas | −0.80 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | −0.14 |
| 138 | Lux | −0.80 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −0.14 |
| 139 | Fiddlesticks | −0.81 | −1.00 | −1.00 | −1.00 | −0.09 | −1.00 | +0.16 |
| 140 | Kha'Zix | −0.81 | −1.00 | −1.00 | −1.00 | −0.10 | – | −0.20 |
| 141 | Nautilus | −0.81 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | −0.04 |
| 142 | Swain | −0.81 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | −0.25 |
| 143 | Blitzcrank | −0.81 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | −0.27 |
| 144 | Skarner | −0.81 | −1.00 | −1.00 | −1.00 | −0.15 | – | −0.19 |
| 145 | Veigar | −0.81 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.47 |
| 146 | Hwei | −0.82 | −1.00 | −1.00 | −1.00 | −0.13 | −1.00 | +0.06 |
| 147 | Nunu & Willump | −0.82 | −1.00 | −1.00 | −1.00 | −0.14 | – | −0.26 |
| 148 | Karthus | −0.82 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | −0.29 |
| 149 | Viktor | −0.82 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | −0.24 |
| 150 | Senna | −0.82 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −0.36 |
| 151 | Xerath | −0.82 | −1.00 | −1.00 | −1.00 | −0.08 | −1.00 | −0.11 |
| 152 | Zilean | −0.82 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | −0.41 |
| 153 | LeBlanc | −0.82 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | −0.34 |
| 154 | Ryze | −0.82 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | −0.48 |
| 155 | Akshan | −0.82 | −1.00 | −1.00 | −1.00 | −0.06 | −1.00 | −0.29 |
| 156 | Zoe | −0.82 | −1.00 | −1.00 | −1.00 | −0.05 | −1.00 | −0.33 |
| 157 | Kindred | −0.83 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | −0.36 |
| 158 | Thresh | −0.83 | −1.00 | −1.00 | −1.00 | −0.02 | −1.00 | −0.56 |
| 159 | Vel'Koz | −0.83 | −1.00 | −1.00 | −1.00 | −0.20 | −1.00 | −0.06 |
| 160 | Nami | −0.83 | −1.00 | −1.00 | −1.00 | −0.09 | −1.00 | −0.40 |
| 161 | Miss Fortune | −0.83 | −1.00 | −1.00 | −1.00 | −0.11 | −1.00 | −0.37 |
| 162 | Seraphine | −0.83 | −1.00 | −1.00 | −1.00 | −0.13 | −1.00 | −0.30 |
| 163 | Vladimir | −0.84 | −1.00 | −1.00 | −1.00 | −0.13 | −1.00 | −0.32 |
| 164 | Syndra | −0.84 | −1.00 | −1.00 | −1.00 | −0.15 | −1.00 | −0.33 |
| 165 | Nidalee | −0.84 | −1.00 | −1.00 | −1.00 | −0.10 | −1.00 | −0.48 |
| 166 | Vex | −0.84 | −1.00 | −1.00 | −1.00 | −0.19 | −1.00 | −0.26 |
| 167 | Sona | −0.84 | −1.00 | −1.00 | −1.00 | −0.16 | −1.00 | −0.35 |
| 168 | Briar | −0.85 | −1.00 | −1.00 | −1.00 | −0.30 | – | −0.44 |
| 169 | Renata Glasc | −0.85 | −1.00 | −1.00 | −1.00 | −0.08 | −1.00 | −0.84 |
| 170 | Graves | −0.85 | −1.00 | −1.00 | −1.00 | −0.16 | −1.00 | −0.60 |
| 171 | Yuumi | −0.88 | −1.00 | −1.00 | −1.00 | −0.27 | −1.00 | −0.71 |
| 172 | Pyke | −0.88 | −1.00 | −1.00 | −1.00 | −0.29 | −1.00 | −0.73 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Kled's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Kled's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Kled` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Sivir (net +1.38)

- **1.00** spell shield: Spell Shield's spell shield blocks Kled's Chaaaaaaaarge!!!. Spell shield for 1.5 s, long enough to use ahead of Chaaaaaaaarge!!!. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Kled R Chaaaaaaaarge!!!)
- **0.44** spell shield: Spell Shield's spell shield blocks Kled's Bear Trap on a Rope. Spell shield for 1.5 s, long enough to use ahead of Bear Trap on a Rope. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Kled Q Bear Trap on a Rope)
- **0.16** range: Sivir's basic attacks reach 250 units farther than Kled's (500 vs 250 attack range). Kled closes the gap with Chaaaaaaaarge!!!, Jousting, Pocket Pistol. (Sivir basic attacks → Kled basic attacks)

#### 2. Vladimir (net +1.12)

- **1.00** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Kled's Chaaaaaaaarge!!!. Untargetable for 2 s, long enough to use ahead of Chaaaaaaaarge!!!. (Vladimir W Sanguine Pool → Kled R Chaaaaaaaarge!!!)
- **0.46** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Kled's Bear Trap on a Rope. Untargetable for 2 s, long enough to use ahead of Bear Trap on a Rope. (Vladimir W Sanguine Pool → Kled Q Bear Trap on a Rope)
- **0.05** range: Vladimir's basic attacks reach 200 units farther than Kled's (450 vs 250 attack range). Kled closes the gap with Chaaaaaaaarge!!!, Jousting, Pocket Pistol. (Vladimir basic attacks → Kled basic attacks)
- Watch out: Bear Trap on a Rope's airborne interrupts Vladimir's Tides of Blood (charge-up).

#### 3. Xayah (net +1.10)

- **1.00** untargetable: Featherstorm makes Xayah untargetable, dodging Kled's Chaaaaaaaarge!!!. Untargetable for 1.5 s, long enough to use ahead of Chaaaaaaaarge!!!. (Xayah R Featherstorm → Kled R Chaaaaaaaarge!!!)
- **0.31** untargetable: Featherstorm makes Xayah untargetable, dodging Kled's Bear Trap on a Rope. Untargetable for 1.5 s, long enough to use ahead of Bear Trap on a Rope. (Xayah R Featherstorm → Kled Q Bear Trap on a Rope)
- **0.13** range: Xayah's basic attacks reach 275 units farther than Kled's (525 vs 250 attack range). Kled closes the gap with Chaaaaaaaarge!!!, Jousting, Pocket Pistol. (Xayah basic attacks → Kled basic attacks)
- Watch out: Chaaaaaaaarge!!! makes Kled immune to Xayah's Bladecaller (root).

#### 4. Nocturne (net +1.06)

- **1.00** spell shield: Shroud of Darkness's spell shield blocks Kled's Chaaaaaaaarge!!!. Spell shield for 1.5 s, long enough to use ahead of Chaaaaaaaarge!!!. A spell shield blocks only the first enemy ability that reaches it. (Nocturne W Shroud of Darkness → Kled R Chaaaaaaaarge!!!)
- **0.52** spell shield: Shroud of Darkness's spell shield blocks Kled's Bear Trap on a Rope. Spell shield for 1.5 s, long enough to use ahead of Bear Trap on a Rope. A spell shield blocks only the first enemy ability that reaches it. (Nocturne W Shroud of Darkness → Kled Q Bear Trap on a Rope)
- **0.20** cc immunity: Paranoia is displacement immune, ignoring Kled's Chaaaaaaaarge!!! (airborne) during it. Only during Paranoia. (Nocturne R Paranoia → Kled R Chaaaaaaaarge!!!)
- Watch out: Chaaaaaaaarge!!! makes Kled immune to Nocturne's Paranoia (nearsight).

#### 5. Zed (net +1.04)

- **1.00** untargetable: Death Mark makes Zed untargetable, dodging Kled's Chaaaaaaaarge!!!. Untargetable for 0.6 s; Chaaaaaaaarge!!! takes 0.5 s to land, enough to react. (Zed R Death Mark → Kled R Chaaaaaaaarge!!!)
- **0.31** untargetable: Death Mark makes Zed untargetable, dodging Kled's Bear Trap on a Rope. Untargetable for 0.6 s; Bear Trap on a Rope takes 0.75 s to land, enough to react. (Zed R Death Mark → Kled Q Bear Trap on a Rope)
- Watch out: Kled's basic attacks reach 125 units farther than Zed's (250 vs 125 attack range).

#### 6. Gwen (net +1.00)

- **1.00** untargetable: Hallowed Mist makes Gwen untargetable, dodging Kled's Chaaaaaaaarge!!!. Untargetable for ?; Chaaaaaaaarge!!! takes 0.5 s to land, enough to react. Does not destroy inbound projectiles for non-champion missiles but does so for champion missiles that attempt to pass through the mist, special cased to be targetable to turrets and monsters as well as enemies inside the mist. (Gwen W Hallowed Mist → Kled R Chaaaaaaaarge!!!)
- **0.44** untargetable: Hallowed Mist makes Gwen untargetable, dodging Kled's Bear Trap on a Rope. Untargetable for ?; Bear Trap on a Rope takes 0.75 s to land, enough to react. Does not destroy inbound projectiles for non-champion missiles but does so for champion missiles that attempt to pass through the mist, special cased to be targetable to turrets and monsters as well as enemies inside the mist. (Gwen W Hallowed Mist → Kled Q Bear Trap on a Rope)
- Watch out: Chaaaaaaaarge!!! makes Kled immune to Gwen's Needlework (slow).

#### 7. Rek'Sai (net +0.98)

- **1.00** untargetable: Void Rush makes Rek'Sai untargetable, dodging Kled's Chaaaaaaaarge!!!. Untargetable for 1.5 s, long enough to use ahead of Chaaaaaaaarge!!!. (Rek'Sai R Void Rush → Kled R Chaaaaaaaarge!!!)
- **0.32** untargetable: Void Rush makes Rek'Sai untargetable, dodging Kled's Bear Trap on a Rope. Untargetable for 1.5 s, long enough to use ahead of Bear Trap on a Rope. (Rek'Sai R Void Rush → Kled Q Bear Trap on a Rope)
- **0.21** cc immunity: Void Rush is displacement immune, ignoring Kled's Chaaaaaaaarge!!! (airborne) during it. Only during Void Rush (1.5 s). (Rek'Sai R Void Rush → Kled R Chaaaaaaaarge!!!)
- Watch out: Chaaaaaaaarge!!! makes Kled immune to Rek'Sai's Unburrow (airborne).

#### 8. Fiora (net +0.97)

- **1.00** parry: Riposte parries Kled's Chaaaaaaaarge!!! and stuns back. Parry for 0.75 s; Chaaaaaaaarge!!! takes 0.5 s to land, enough to react. Negating Chaaaaaaaarge!!!'s immobilizing effect turns Riposte's slow into a stun (2 s). (Fiora W Riposte → Kled R Chaaaaaaaarge!!!)
- **0.56** parry: Riposte parries Kled's Bear Trap on a Rope and stuns back. Parry for 0.75 s; Bear Trap on a Rope takes 0.75 s to land, enough to react. Negating Bear Trap on a Rope's immobilizing effect turns Riposte's slow into a stun (2 s). (Fiora W Riposte → Kled Q Bear Trap on a Rope)
- **0.10** attack speed slow: Riposte cuts Kled's attack speed by 25% for 2 s. 2 s on a 16 s cooldown. (Fiora W Riposte → Kled basic attacks)
- Watch out: Chaaaaaaaarge!!! makes Kled immune to Fiora's Riposte (cripple, slow, stun).

#### 9. Udyr (net +0.94)

- **1.00** cc immunity: Blazing Stampede makes Udyr immune to Kled's Chaaaaaaaarge!!! (airborne). Immune for 1.5 s, long enough to use ahead of Chaaaaaaaarge!!!. (Udyr E Blazing Stampede → Kled R Chaaaaaaaarge!!!)
- **0.70** cc immunity: Blazing Stampede makes Udyr immune to Kled's Bear Trap on a Rope (airborne, slow). Immune for 1.5 s, long enough to use ahead of Bear Trap on a Rope. (Udyr E Blazing Stampede → Kled Q Bear Trap on a Rope)
- Watch out: Chaaaaaaaarge!!! makes Kled immune to Udyr's Blazing Stampede (stun).

#### 10. Master Yi (net +0.92)

- **1.00** untargetable: Alpha Strike makes Master Yi untargetable, dodging Kled's Chaaaaaaaarge!!!. Untargetable for ?; Chaaaaaaaarge!!! takes 0.5 s to land, enough to react. (Master Yi Q Alpha Strike → Kled R Chaaaaaaaarge!!!)
- **0.44** untargetable: Alpha Strike makes Master Yi untargetable, dodging Kled's Bear Trap on a Rope. Untargetable for ?; Bear Trap on a Rope takes 0.75 s to land, enough to react. (Master Yi Q Alpha Strike → Kled Q Bear Trap on a Rope)
- **0.08** cc immunity: Highlander makes Master Yi immune to Kled's Bear Trap on a Rope (slow). Highlander lasts 7 s on a 85 s cooldown. (Master Yi R Highlander → Kled Q Bear Trap on a Rope)
- Watch out: Bear Trap on a Rope's airborne interrupts Master Yi's Meditate (normal channel).

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Sivir | +1.38 | 1.38 | 0.00 |  |
| 2 | Vladimir | +1.12 | 1.28 | 0.16 |  |
| 3 | Xayah | +1.10 | 1.29 | 0.19 |  |
| 4 | Nocturne | +1.06 | 1.50 | 0.44 |  |
| 5 | Zed | +1.04 | 1.16 | 0.12 |  |
| 6 | Gwen | +1.00 | 1.22 | 0.22 |  |
| 7 | Rek'Sai | +0.98 | 1.22 | 0.24 |  |
| 8 | Fiora | +0.97 | 1.31 | 0.34 |  |
| 9 | Udyr | +0.94 | 1.35 | 0.41 |  |
| 10 | Master Yi | +0.92 | 1.33 | 0.41 |  |
| 11 | Olaf | +0.85 | 1.16 | 0.31 |  |
| 12 | Aurora | +0.80 | 1.32 | 0.52 |  |
| 13 | Zaahen | +0.69 | 1.16 | 0.47 |  |
| 14 | Samira | +0.65 | 0.85 | 0.20 | projectile block (Blade Whirl), projectile block (Blade Whirl) |
| 15 | Yuumi | +0.64 | 1.44 | 0.80 |  |
| 16 | Morgana | +0.61 | 1.29 | 0.68 |  |
| 17 | Fizz | +0.59 | 1.33 | 0.74 |  |
| 18 | Gangplank | +0.57 | 1.00 | 0.43 |  |
| 19 | Evelynn | +0.55 | 1.16 | 0.61 |  |
| 20 | Lissandra | +0.53 | 1.31 | 0.78 |  |
| 21 | Mel | +0.51 | 0.82 | 0.31 | projectile block (Rebuttal), projectile block (Rebuttal) |
| 22 | Bard | +0.50 | 1.28 | 0.78 |  |
| 23 | Vex | +0.50 | 0.80 | 0.30 |  |
| 24 | Jinx | +0.47 | 0.69 | 0.22 | dash stop (Flame Chompers!) |
| 25 | Camille | +0.39 | 1.21 | 0.82 |  |
| 26 | Sion | +0.39 | 1.17 | 0.78 |  |
| 27 | Kalista | +0.39 | 0.99 | 0.60 |  |
| 28 | Teemo | +0.31 | 0.65 | 0.34 | blind (Blinding Dart) |
| 29 | Singed | +0.28 | 0.92 | 0.64 | grounding (Mega Adhesive) |
| 30 | Ahri | +0.28 | 0.61 | 0.33 |  |
| 31 | Yasuo | +0.27 | 0.83 | 0.56 | projectile block (Wind Wall), projectile block (Wind Wall) |
| 32 | Veigar | +0.24 | 0.57 | 0.33 |  |
| 33 | Alistar | +0.23 | 0.93 | 0.70 |  |
| 34 | Shaco | +0.22 | 1.16 | 0.94 |  |
| 35 | Viktor | +0.15 | 0.62 | 0.47 |  |
| 36 | Maokai | +0.14 | 1.29 | 1.15 |  |
| 37 | Hwei | +0.13 | 0.68 | 0.55 | dash stop (Grim Visage) |
| 38 | Kayn | +0.12 | 1.16 | 1.04 |  |
| 39 | Jax | +0.12 | 0.44 | 0.32 | attack dodge (Counter Strike) |
| 40 | Kayle | +0.12 | 0.17 | 0.05 |  |
| 41 | Zeri | +0.12 | 0.17 | 0.05 |  |
| 42 | Corki | +0.12 | 0.12 | 0.00 |  |
| 43 | Ezreal | +0.12 | 0.12 | 0.00 |  |
| 44 | Nasus | +0.11 | 0.42 | 0.31 | attack speed slow (Wither) |
| 45 | Kindred | +0.11 | 0.16 | 0.05 |  |
| 46 | Braum | +0.10 | 1.13 | 1.03 | projectile block (Unbreakable), projectile block (Unbreakable) |
| 47 | Rengar | +0.10 | 1.03 | 0.93 |  |
| 48 | Nidalee | +0.10 | 0.10 | 0.00 |  |
| 49 | Yunara | +0.07 | 0.15 | 0.08 |  |
| 50 | Cassiopeia | +0.06 | 0.80 | 0.74 | grounding (Miasma) |
| 51 | Illaoi | +0.06 | 0.24 | 0.18 |  |
| 52 | Lulu | +0.05 | 0.53 | 0.48 |  |
| 53 | Kog'Maw | +0.04 | 0.09 | 0.05 |  |
| 54 | Malzahar | +0.03 | 1.03 | 1.00 |  |
| 55 | Graves | +0.01 | 0.07 | 0.06 |  |
| 56 | Nilah | -0.02 | 0.38 | 0.40 |  |
| 57 | Warwick | -0.04 | 1.47 | 1.51 |  |
| 58 | Garen | -0.04 | 0.18 | 0.22 |  |
| 59 | Smolder | -0.04 | 0.12 | 0.16 |  |
| 60 | Milio | -0.10 | 0.22 | 0.32 |  |
| 61 | Tryndamere | -0.13 | 0.00 | 0.13 |  |
| 62 | Kennen | -0.14 | 0.11 | 0.25 |  |
| 63 | Annie | -0.15 | 0.10 | 0.25 |  |
| 64 | Draven | -0.19 | 0.14 | 0.33 |  |
| 65 | Twitch | -0.20 | 0.16 | 0.36 |  |
| 66 | Kai'Sa | -0.20 | 0.13 | 0.33 |  |
| 67 | Elise | -0.20 | 0.12 | 0.32 |  |
| 68 | Zilean | -0.21 | 0.12 | 0.33 |  |
| 69 | Zoe | -0.21 | 0.12 | 0.33 |  |
| 70 | Volibear | -0.22 | 0.24 | 0.46 |  |
| 71 | Lux | -0.24 | 0.11 | 0.35 |  |
| 72 | Jayce | -0.24 | 0.10 | 0.34 |  |
| 73 | Kassadin | -0.25 | 0.00 | 0.25 |  |
| 74 | Soraka | -0.27 | 0.10 | 0.37 |  |
| 75 | Brand | -0.28 | 0.08 | 0.36 |  |
| 76 | Syndra | -0.28 | 0.08 | 0.36 |  |
| 77 | Locke | -0.28 | 0.00 | 0.28 |  |
| 78 | Swain | -0.29 | 0.07 | 0.36 |  |
| 79 | Dr. Mundo | -0.32 | 0.00 | 0.32 |  |
| 80 | Ekko | -0.32 | 0.00 | 0.32 |  |
| 81 | Renekton | -0.32 | 0.00 | 0.32 |  |
| 82 | Heimerdinger | -0.33 | 0.15 | 0.48 |  |
| 83 | Ziggs | -0.33 | 0.10 | 0.43 |  |
| 84 | LeBlanc | -0.33 | 0.08 | 0.41 |  |
| 85 | Shyvana | -0.34 | 0.24 | 0.58 |  |
| 86 | Karma | -0.36 | 0.08 | 0.44 |  |
| 87 | Irelia | -0.38 | 0.00 | 0.38 |  |
| 88 | Yorick | -0.38 | 0.00 | 0.38 |  |
| 89 | Quinn | -0.39 | 0.13 | 0.52 |  |
| 90 | Lucian | -0.41 | 0.12 | 0.53 |  |
| 91 | Anivia | -0.41 | 0.10 | 0.51 |  |
| 92 | Rumble | -0.41 | 0.00 | 0.41 |  |
| 93 | Taric | -0.41 | 0.00 | 0.41 |  |
| 94 | Mordekaiser | -0.43 | 0.10 | 0.53 |  |
| 95 | Akali | -0.43 | 0.00 | 0.43 |  |
| 96 | Bel'Veth | -0.43 | 0.00 | 0.43 |  |
| 97 | Ashe | -0.44 | 0.16 | 0.60 |  |
| 98 | Miss Fortune | -0.45 | 0.12 | 0.57 |  |
| 99 | Senna | -0.47 | 0.14 | 0.61 |  |
| 100 | Katarina | -0.47 | 0.12 | 0.59 |  |
| 101 | Varus | -0.49 | 0.23 | 0.72 |  |
| 102 | Aatrox | -0.49 | 0.00 | 0.49 |  |
| 103 | Thresh | -0.51 | 0.06 | 0.57 |  |
| 104 | Darius | -0.51 | 0.00 | 0.51 |  |
| 105 | Trundle | -0.51 | 0.00 | 0.51 |  |
| 106 | Vayne | -0.52 | 0.16 | 0.68 |  |
| 107 | Gnar | -0.52 | 0.11 | 0.63 |  |
| 108 | Ivern | -0.52 | 0.06 | 0.58 |  |
| 109 | Sylas | -0.52 | 0.00 | 0.52 |  |
| 110 | Karthus | -0.53 | 0.06 | 0.59 |  |
| 111 | Riven | -0.54 | 0.00 | 0.54 |  |
| 112 | Talon | -0.54 | 0.00 | 0.54 |  |
| 113 | Sett | -0.55 | 0.24 | 0.79 |  |
| 114 | Caitlyn | -0.56 | 0.18 | 0.74 |  |
| 115 | Yone | -0.57 | 0.52 | 1.09 |  |
| 116 | Malphite | -0.60 | 0.51 | 1.11 |  |
| 117 | Orianna | -0.60 | 0.09 | 0.69 |  |
| 118 | Sona | -0.61 | 0.15 | 0.76 |  |
| 119 | Tristana | -0.62 | 0.18 | 0.80 |  |
| 120 | Poppy | -0.63 | 0.69 | 1.32 | dash stop (Steadfast Presence), dash stop (Steadfast Presence) |
| 121 | Twisted Fate | -0.64 | 0.15 | 0.79 |  |
| 122 | Azir | -0.64 | 0.10 | 0.74 |  |
| 123 | Cho'Gath | -0.64 | 0.00 | 0.64 |  |
| 124 | Vel'Koz | -0.65 | 0.09 | 0.74 |  |
| 125 | Aurelion Sol | -0.66 | 0.08 | 0.74 |  |
| 126 | Akshan | -0.67 | 0.11 | 0.78 |  |
| 127 | Jhin | -0.67 | 0.10 | 0.77 |  |
| 128 | Lee Sin | -0.69 | 0.00 | 0.69 |  |
| 129 | Xerath | -0.70 | 0.09 | 0.79 |  |
| 130 | Aphelios | -0.72 | 0.21 | 0.93 |  |
| 131 | K'Sante | -0.73 | 0.47 | 1.20 |  |
| 132 | Blitzcrank | -0.73 | 0.00 | 0.73 |  |
| 133 | Zyra | -0.77 | 0.10 | 0.87 |  |
| 134 | Ryze | -0.77 | 0.09 | 0.86 |  |
| 135 | Diana | -0.77 | 0.00 | 0.77 |  |
| 136 | Kha'Zix | -0.78 | 0.00 | 0.78 |  |
| 137 | Shen | -0.80 | 0.42 | 1.22 | attack block (Spirit's Refuge) |
| 138 | Urgot | -0.81 | 0.03 | 0.84 |  |
| 139 | Lillia | -0.81 | 0.02 | 0.83 |  |
| 140 | Renata Glasc | -0.84 | 0.14 | 0.98 |  |
| 141 | Nami | -0.84 | 0.08 | 0.92 |  |
| 142 | Amumu | -0.86 | 0.27 | 1.13 |  |
| 143 | Seraphine | -0.86 | 0.10 | 0.96 |  |
| 144 | Hecarim | -0.87 | 0.25 | 1.12 |  |
| 145 | Jarvan IV | -0.87 | 0.24 | 1.11 |  |
| 146 | Pyke | -0.90 | 0.00 | 0.90 |  |
| 147 | Skarner | -0.92 | 0.09 | 1.01 |  |
| 148 | Fiddlesticks | -0.92 | 0.06 | 0.98 |  |
| 149 | Rakan | -0.94 | 0.00 | 0.94 |  |
| 150 | Xin Zhao | -0.96 | 0.00 | 0.96 |  |
| 151 | Leona | -0.97 | 0.00 | 0.97 |  |
| 152 | Wukong | -0.98 | 0.00 | 0.98 |  |
| 153 | Janna | -0.99 | 0.14 | 1.13 |  |
| 154 | Naafiri | -0.99 | 0.00 | 0.99 |  |
| 155 | Nautilus | -1.00 | 0.00 | 1.00 |  |
| 156 | Zac | -1.02 | 0.60 | 1.62 | dash stop (Stretching Strikes), dash stop (Stretching Strikes) |
| 157 | Ornn | -1.02 | 0.24 | 1.26 |  |
| 158 | Neeko | -1.04 | 0.08 | 1.12 |  |
| 159 | Ambessa | -1.06 | 0.00 | 1.06 |  |
| 160 | Rammus | -1.07 | 0.41 | 1.48 | attack reflect (Defensive Ball Curl) |
| 161 | Rell | -1.07 | 0.00 | 1.07 |  |
| 162 | Briar | -1.11 | 0.00 | 1.11 |  |
| 163 | Sejuani | -1.13 | 0.00 | 1.13 |  |
| 164 | Nunu & Willump | -1.14 | 0.19 | 1.33 |  |
| 165 | Pantheon | -1.16 | 0.00 | 1.16 |  |
| 166 | Gragas | -1.22 | 0.00 | 1.22 |  |
| 167 | Viego | -1.28 | 0.24 | 1.52 |  |
| 168 | Vi | -1.39 | 0.24 | 1.63 |  |
| 169 | Qiyana | -1.44 | 0.00 | 1.44 |  |
| 170 | Tahm Kench | -1.54 | 0.00 | 1.54 |  |
| 171 | Galio | -1.65 | 0.00 | 1.65 |  |
| 172 | Taliyah | -1.71 | 0.09 | 1.80 |  |

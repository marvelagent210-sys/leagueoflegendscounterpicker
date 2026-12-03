# Counters to Ekko (patch 26.23)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Ekko: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Ekko wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Ekko --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Nilah | +0.89 | +1.00 | +1.00 | +1.00 | +0.42 | +1.00 | +0.45 |
| 2 | Darius | +0.88 | +1.00 | +1.00 | +1.00 | +0.50 | – | +0.29 |
| 3 | Ashe | +0.87 | +1.00 | +1.00 | +1.00 | +0.31 | +1.00 | +0.57 |
| 4 | Yorick | +0.87 | +1.00 | +1.00 | +1.00 | +0.25 | – | +0.98 |
| 5 | Gwen | +0.87 | +1.00 | +1.00 | +1.00 | +0.35 | – | +0.68 |
| 6 | Nasus | +0.87 | +1.00 | +1.00 | +1.00 | +0.24 | – | +0.98 |
| 7 | Master Yi | +0.87 | +1.00 | +1.00 | +1.00 | +0.12 | +1.00 | +0.94 |
| 8 | Ambessa | +0.86 | +1.00 | +1.00 | +1.00 | +0.36 | – | +0.48 |
| 9 | Kayle | +0.86 | +1.00 | +1.00 | +1.00 | +0.31 | +1.00 | +0.30 |
| 10 | Lillia | +0.86 | +1.00 | +1.00 | +1.00 | +0.16 | +1.00 | +0.66 |
| 11 | Udyr | +0.85 | +1.00 | +1.00 | +1.00 | +0.13 | – | +0.97 |
| 12 | Heimerdinger | +0.85 | +1.00 | +1.00 | +1.00 | +0.31 | +1.00 | +0.13 |
| 13 | Jayce | +0.85 | +1.00 | +1.00 | +1.00 | +0.20 | – | +0.75 |
| 14 | Kog'Maw | +0.85 | +1.00 | +1.00 | +1.00 | +0.35 | +1.00 | +0.01 |
| 15 | Gangplank | +0.85 | +1.00 | +1.00 | +1.00 | +0.14 | – | +0.87 |
| 16 | Riven | +0.85 | +1.00 | +1.00 | +1.00 | +0.24 | – | +0.53 |
| 17 | Volibear | +0.85 | +1.00 | +1.00 | +1.00 | +0.18 | – | +0.68 |
| 18 | Aurora | +0.84 | +1.00 | +1.00 | +1.00 | +0.16 | +1.00 | +0.41 |
| 19 | Orianna | +0.84 | +1.00 | +1.00 | +1.00 | +0.19 | +1.00 | +0.32 |
| 20 | Jarvan IV | +0.84 | +1.00 | +1.00 | +1.00 | +0.23 | – | +0.48 |
| 21 | Vayne | +0.84 | +1.00 | +1.00 | +1.00 | +0.13 | +1.00 | +0.45 |
| 22 | Kalista | +0.84 | +1.00 | +1.00 | +1.00 | +0.22 | +1.00 | +0.18 |
| 23 | Quinn | +0.84 | +1.00 | +1.00 | +1.00 | +0.21 | +1.00 | +0.16 |
| 24 | Smolder | +0.84 | +1.00 | +1.00 | +1.00 | +0.33 | +1.00 | −0.19 |
| 25 | Kindred | +0.84 | +1.00 | +1.00 | +1.00 | +0.23 | +1.00 | +0.11 |
| 26 | Annie | +0.84 | +1.00 | +1.00 | +1.00 | +0.16 | +1.00 | +0.32 |
| 27 | Aatrox | +0.84 | +1.00 | +1.00 | +1.00 | +0.35 | – | +0.05 |
| 28 | Trundle | +0.84 | +1.00 | +1.00 | +1.00 | +0.07 | – | +0.86 |
| 29 | Viego | +0.84 | +1.00 | +1.00 | +1.00 | +0.16 | – | +0.60 |
| 30 | Kennen | +0.84 | +1.00 | +1.00 | +1.00 | +0.15 | +1.00 | +0.28 |
| 31 | Malphite | +0.84 | +1.00 | +1.00 | +1.00 | +0.18 | – | +0.53 |
| 32 | Shyvana | +0.84 | +1.00 | +1.00 | +1.00 | +0.25 | – | +0.31 |
| 33 | Kassadin | +0.84 | +1.00 | +1.00 | +1.00 | +0.16 | – | +0.56 |
| 34 | Ornn | +0.83 | +1.00 | +1.00 | +1.00 | +0.27 | – | +0.22 |
| 35 | Corki | +0.83 | +1.00 | +1.00 | +1.00 | +0.21 | +1.00 | +0.06 |
| 36 | Draven | +0.83 | +1.00 | +1.00 | +1.00 | +0.18 | +1.00 | +0.14 |
| 37 | Yasuo | +0.83 | +1.00 | +1.00 | +1.00 | +0.13 | – | +0.62 |
| 38 | Poppy | +0.83 | +1.00 | +1.00 | +1.00 | +0.27 | – | +0.18 |
| 39 | Nocturne | +0.83 | +1.00 | +1.00 | +1.00 | +0.07 | – | +0.79 |
| 40 | Fiora | +0.83 | +1.00 | +1.00 | +1.00 | +0.09 | – | +0.74 |
| 41 | Rakan | +0.83 | +1.00 | +1.00 | +1.00 | +0.10 | +1.00 | +0.35 |
| 42 | Karma | +0.83 | +1.00 | +1.00 | +1.00 | +0.11 | +1.00 | +0.32 |
| 43 | Wukong | +0.83 | +1.00 | +1.00 | +1.00 | +0.06 | – | +0.79 |
| 44 | Lulu | +0.83 | +1.00 | +1.00 | +1.00 | +0.14 | +1.00 | +0.17 |
| 45 | Tryndamere | +0.83 | +1.00 | +1.00 | +1.00 | +0.05 | – | +0.78 |
| 46 | Rell | +0.83 | +1.00 | +1.00 | +1.00 | +0.18 | +1.00 | +0.07 |
| 47 | Ivern | +0.83 | +1.00 | +1.00 | +1.00 | +0.08 | +1.00 | +0.34 |
| 48 | Xin Zhao | +0.83 | +1.00 | +1.00 | +1.00 | +0.14 | – | +0.50 |
| 49 | Pantheon | +0.83 | +1.00 | +1.00 | +1.00 | +0.15 | – | +0.44 |
| 50 | Jinx | +0.83 | +1.00 | +0.98 | +1.00 | +0.17 | +1.00 | +0.11 |
| 51 | Irelia | +0.83 | +1.00 | +1.00 | +1.00 | +0.18 | – | +0.34 |
| 52 | Camille | +0.83 | +1.00 | +1.00 | +1.00 | +0.05 | – | +0.71 |
| 53 | Olaf | +0.83 | +1.00 | +1.00 | +1.00 | +0.16 | – | +0.37 |
| 54 | Swain | +0.83 | +1.00 | +1.00 | +1.00 | +0.10 | +1.00 | +0.21 |
| 55 | Zaahen | +0.82 | +1.00 | +1.00 | +1.00 | +0.14 | – | +0.43 |
| 56 | Morgana | +0.82 | +1.00 | +1.00 | +0.99 | +0.13 | +1.00 | +0.10 |
| 57 | Azir | +0.82 | +1.00 | +1.00 | +1.00 | +0.07 | +1.00 | +0.25 |
| 58 | Caitlyn | +0.82 | +1.00 | +1.00 | +1.00 | +0.14 | +1.00 | −0.04 |
| 59 | Bel'Veth | +0.82 | +1.00 | +1.00 | +1.00 | +0.23 | – | +0.06 |
| 60 | Warwick | +0.82 | +1.00 | +1.00 | +1.00 | +0.06 | – | +0.55 |
| 61 | Zilean | +0.82 | +1.00 | +1.00 | +1.00 | +0.10 | +1.00 | +0.05 |
| 62 | Aphelios | +0.82 | +1.00 | +1.00 | +1.00 | +0.11 | +1.00 | +0.00 |
| 63 | Sett | +0.82 | +1.00 | +1.00 | +1.00 | +0.12 | – | +0.34 |
| 64 | Rammus | +0.82 | +1.00 | +1.00 | +1.00 | +0.06 | – | +0.51 |
| 65 | Syndra | +0.81 | +1.00 | +1.00 | +1.00 | +0.06 | +1.00 | +0.11 |
| 66 | Jax | +0.81 | +1.00 | +1.00 | +1.00 | +0.08 | – | +0.42 |
| 67 | Twisted Fate | +0.81 | +1.00 | +1.00 | +1.00 | +0.12 | +1.00 | −0.08 |
| 68 | Teemo | +0.81 | +1.00 | +1.00 | +1.00 | +0.15 | +1.00 | −0.16 |
| 69 | Thresh | +0.81 | +1.00 | +1.00 | +1.00 | +0.13 | +1.00 | −0.14 |
| 70 | Illaoi | +0.81 | +1.00 | +1.00 | +1.00 | +0.16 | – | +0.15 |
| 71 | Rek'Sai | +0.81 | +1.00 | +1.00 | +1.00 | +0.12 | – | +0.25 |
| 72 | Shen | +0.81 | +1.00 | +1.00 | +1.00 | +0.17 | – | +0.12 |
| 73 | Sona | +0.81 | +1.00 | +1.00 | +1.00 | +0.07 | +1.00 | +0.02 |
| 74 | Ezreal | +0.81 | +1.00 | +1.00 | +1.00 | +0.06 | +1.00 | +0.05 |
| 75 | Sejuani | +0.81 | +1.00 | +1.00 | +1.00 | +0.05 | – | +0.42 |
| 76 | Sion | +0.81 | +1.00 | +1.00 | +1.00 | +0.14 | – | +0.13 |
| 77 | Bard | +0.81 | +1.00 | +0.95 | +1.00 | +0.13 | +0.99 | +0.04 |
| 78 | Lee Sin | +0.81 | +1.00 | +1.00 | +1.00 | +0.16 | – | +0.08 |
| 79 | Dr. Mundo | +0.81 | +1.00 | +1.00 | +1.00 | +0.00 | – | +0.55 |
| 80 | Diana | +0.81 | +1.00 | +1.00 | +1.00 | +0.14 | – | +0.13 |
| 81 | Braum | +0.81 | +1.00 | +1.00 | +1.00 | +0.08 | – | +0.29 |
| 82 | Graves | +0.81 | +1.00 | +1.00 | +1.00 | +0.17 | +1.00 | −0.39 |
| 83 | Yone | +0.81 | +1.00 | +1.00 | +1.00 | +0.17 | – | −0.00 |
| 84 | Garen | +0.81 | +1.00 | +1.00 | +1.00 | +0.12 | – | +0.14 |
| 85 | Zac | +0.81 | +1.00 | +1.00 | +1.00 | +0.15 | – | +0.05 |
| 86 | Vi | +0.80 | +1.00 | +1.00 | +1.00 | +0.13 | – | +0.08 |
| 87 | Mordekaiser | +0.80 | +1.00 | +1.00 | +1.00 | +0.15 | – | −0.03 |
| 88 | Leona | +0.80 | +1.00 | +1.00 | +1.00 | +0.08 | – | +0.18 |
| 89 | Alistar | +0.80 | +1.00 | +1.00 | +1.00 | +0.06 | – | +0.23 |
| 90 | Kai'Sa | +0.80 | +1.00 | +1.00 | +1.00 | +0.13 | +1.00 | −0.43 |
| 91 | Gragas | +0.80 | +1.00 | +1.00 | +1.00 | +0.04 | – | +0.23 |
| 92 | Singed | +0.79 | +1.00 | +1.00 | +1.00 | +0.07 | – | +0.09 |
| 93 | Kled | +0.79 | +1.00 | +1.00 | +1.00 | +0.09 | – | +0.02 |
| 94 | Kayn | +0.79 | +1.00 | +1.00 | +1.00 | +0.07 | – | +0.08 |
| 95 | Cho'Gath | +0.79 | +1.00 | +1.00 | +1.00 | +0.04 | – | +0.13 |
| 96 | Neeko | +0.79 | +1.00 | +1.00 | +0.78 | +0.22 | +1.00 | +0.04 |
| 97 | Taric | +0.79 | +1.00 | +1.00 | +1.00 | +0.07 | – | +0.04 |
| 98 | Fizz | +0.79 | +1.00 | +1.00 | +1.00 | +0.10 | – | −0.09 |
| 99 | Renekton | +0.78 | +1.00 | +1.00 | +1.00 | +0.08 | – | −0.21 |
| 100 | Elise | +0.77 | +1.00 | +1.00 | +1.00 | +0.13 | +0.52 | +0.04 |
| 101 | Maokai | +0.77 | +1.00 | +1.00 | +1.00 | +0.03 | – | −0.18 |
| 102 | K'Sante | +0.77 | +1.00 | +1.00 | +1.00 | +0.16 | – | −0.63 |
| 103 | Gnar | +0.75 | +1.00 | +1.00 | +0.60 | +0.15 | +1.00 | +0.09 |
| 104 | Brand | +0.73 | +0.96 | +0.92 | +0.86 | +0.04 | +0.85 | −0.11 |
| 105 | Senna | +0.70 | +1.00 | +0.50 | +1.00 | +0.16 | +1.00 | +0.06 |
| 106 | Milio | +0.70 | +1.00 | +0.68 | +0.67 | +0.29 | +1.00 | +0.03 |
| 107 | Urgot | +0.63 | +1.00 | +1.00 | +1.00 | +0.20 | −1.00 | +0.03 |
| 108 | Tahm Kench | +0.60 | +1.00 | +0.55 | +0.55 | +0.25 | – | +0.14 |
| 109 | Skarner | +0.53 | +1.00 | +0.00 | +1.00 | +0.14 | – | +0.18 |
| 110 | Mel | +0.52 | +1.00 | +0.97 | −0.39 | +0.22 | +0.65 | +0.24 |
| 111 | Zeri | +0.45 | −0.50 | +1.00 | +1.00 | +0.05 | +1.00 | +0.37 |
| 112 | Varus | +0.42 | +1.00 | +1.00 | −1.00 | +0.05 | +1.00 | +0.24 |
| 113 | Viktor | +0.41 | +1.00 | +1.00 | −1.00 | +0.06 | +1.00 | +0.11 |
| 114 | Zoe | +0.40 | −0.03 | +0.97 | +0.78 | +0.09 | −0.03 | −0.16 |
| 115 | Janna | +0.34 | +1.00 | −1.00 | +1.00 | +0.20 | +1.00 | +0.24 |
| 116 | Samira | +0.33 | +1.00 | −1.00 | +1.00 | +0.12 | +1.00 | +0.24 |
| 117 | Sivir | +0.30 | +1.00 | −1.00 | +1.00 | +0.08 | +1.00 | −0.24 |
| 118 | Lux | +0.29 | +0.93 | −0.98 | +0.85 | +0.14 | +1.00 | +0.16 |
| 119 | Rumble | +0.26 | +1.00 | −1.00 | +1.00 | +0.12 | – | +0.42 |
| 120 | Anivia | +0.18 | +0.03 | +0.35 | +0.27 | +0.06 | +0.01 | +0.32 |
| 121 | Xayah | +0.14 | +1.00 | −1.00 | +0.00 | +0.19 | +1.00 | +0.19 |
| 122 | Ziggs | +0.13 | +1.00 | −1.00 | +1.00 | +0.20 | −1.00 | +0.05 |
| 123 | Briar | +0.01 | −0.03 | −0.68 | +1.00 | −0.08 | – | +0.06 |
| 124 | Miss Fortune | −0.06 | +1.00 | −1.00 | −1.00 | +0.18 | +1.00 | +0.29 |
| 125 | Twitch | −0.07 | +1.00 | −1.00 | −1.00 | +0.14 | +1.00 | +0.16 |
| 126 | Hwei | −0.07 | +0.05 | −0.37 | −0.52 | +0.12 | +0.84 | +0.22 |
| 127 | Ryze | −0.07 | +0.99 | −1.00 | −1.00 | +0.22 | +0.92 | +0.09 |
| 128 | Nami | −0.08 | +0.13 | −0.86 | +0.92 | +0.06 | −0.94 | +0.01 |
| 129 | Ahri | −0.09 | −0.03 | −0.29 | −0.32 | +0.13 | +0.22 | +0.27 |
| 130 | Rengar | −0.11 | +1.00 | −1.00 | −1.00 | +0.44 | – | +0.71 |
| 131 | Yunara | −0.11 | +0.68 | −1.00 | −1.00 | +0.33 | +1.00 | +0.34 |
| 132 | Jhin | −0.12 | +1.00 | −0.94 | −1.00 | +0.09 | +0.67 | −0.25 |
| 133 | Galio | −0.19 | +1.00 | −1.00 | −1.00 | +0.12 | – | +0.16 |
| 134 | Zyra | −0.21 | +0.09 | −1.00 | −0.02 | +0.09 | −0.04 | +0.24 |
| 135 | Naafiri | −0.22 | +1.00 | −1.00 | −1.00 | +0.08 | – | −0.19 |
| 136 | Soraka | −0.28 | −0.47 | −1.00 | +0.77 | +0.09 | −0.76 | −0.10 |
| 137 | Nidalee | −0.30 | +1.00 | −1.00 | −1.00 | +0.01 | −0.85 | −0.24 |
| 138 | Xerath | −0.47 | +0.23 | −1.00 | −1.00 | +0.08 | −1.00 | +0.23 |
| 139 | Shaco | −0.48 | +0.00 | −1.00 | −1.00 | +0.06 | – | +0.18 |
| 140 | Renata Glasc | −0.49 | −0.28 | −1.00 | −1.00 | +0.12 | +0.16 | −0.00 |
| 141 | Vel'Koz | −0.49 | −1.00 | −0.39 | −1.00 | +0.25 | +0.18 | +0.07 |
| 142 | Amumu | −0.55 | −0.23 | −1.00 | −1.00 | +0.03 | – | +0.22 |
| 143 | Lucian | −0.56 | −1.00 | −1.00 | −1.00 | +0.11 | +1.00 | +0.40 |
| 144 | Nautilus | −0.57 | −1.00 | −1.00 | −1.00 | +0.14 | +1.00 | +0.13 |
| 145 | Tristana | −0.58 | −1.00 | −1.00 | −1.00 | +0.08 | +1.00 | +0.20 |
| 146 | Seraphine | −0.61 | −1.00 | −1.00 | −1.00 | +0.11 | +0.62 | +0.17 |
| 147 | LeBlanc | −0.62 | −1.00 | −1.00 | −0.06 | −0.00 | −1.00 | −0.12 |
| 148 | Lissandra | −0.65 | −1.00 | −1.00 | −1.00 | +0.08 | +0.20 | +0.28 |
| 149 | Akali | −0.67 | −0.69 | −1.00 | −1.00 | +0.09 | – | +0.16 |
| 150 | Aurelion Sol | −0.72 | −1.00 | −1.00 | −1.00 | +0.51 | −1.00 | +0.14 |
| 151 | Hecarim | −0.72 | −1.00 | −1.00 | −1.00 | +0.12 | – | +0.73 |
| 152 | Vex | −0.72 | −0.78 | −1.00 | −1.00 | +0.11 | −1.00 | +0.22 |
| 153 | Zed | −0.73 | −1.00 | −1.00 | −1.00 | +0.03 | – | +0.75 |
| 154 | Sylas | −0.73 | −1.00 | −1.00 | −1.00 | +0.18 | – | +0.28 |
| 155 | Kha'Zix | −0.74 | −1.00 | −1.00 | −1.00 | +0.04 | – | +0.58 |
| 156 | Locke | −0.75 | −1.00 | −1.00 | −1.00 | +0.06 | – | +0.34 |
| 157 | Qiyana | −0.75 | −1.00 | −1.00 | −1.00 | +0.06 | – | +0.26 |
| 158 | Cassiopeia | −0.76 | −1.00 | −1.00 | −1.00 | +0.17 | −1.00 | +0.36 |
| 159 | Nunu & Willump | −0.76 | −1.00 | −1.00 | −1.00 | +0.14 | – | −0.18 |
| 160 | Karthus | −0.77 | −1.00 | −1.00 | −1.00 | +0.17 | −1.00 | +0.15 |
| 161 | Fiddlesticks | −0.77 | −1.00 | −1.00 | −1.00 | +0.11 | −1.00 | +0.33 |
| 162 | Veigar | −0.77 | −1.00 | −1.00 | −1.00 | +0.08 | −0.78 | −0.02 |
| 163 | Blitzcrank | −0.77 | −1.00 | −1.00 | −1.00 | +0.10 | −1.00 | +0.28 |
| 164 | Talon | −0.78 | −1.00 | −1.00 | −1.00 | −0.02 | – | +0.07 |
| 165 | Evelynn | −0.78 | −1.00 | −1.00 | −1.00 | −0.06 | – | +0.16 |
| 166 | Yuumi | −0.78 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | +0.16 |
| 167 | Taliyah | −0.79 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | +0.11 |
| 168 | Katarina | −0.79 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.18 |
| 169 | Akshan | −0.79 | −1.00 | −1.00 | −1.00 | +0.11 | −1.00 | −0.22 |
| 170 | Vladimir | −0.80 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | +0.03 |
| 171 | Pyke | −0.80 | −1.00 | −1.00 | −1.00 | −0.14 | – | +0.02 |
| 172 | Malzahar | −0.80 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.20 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Ekko's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Ekko's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Ekko` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Sivir (net +1.56)

- **0.90** spell shield: Spell Shield's spell shield blocks Ekko's Chronobreak. Spell shield for 1.5 s, long enough to use ahead of Chronobreak. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Ekko R Chronobreak)
- **0.51** spell shield: Spell Shield's spell shield blocks Ekko's Phase Dive. Spell shield for 1.5 s, long enough to use ahead of Phase Dive. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Ekko E Phase Dive)
- **0.39** spell shield: Spell Shield's spell shield blocks Ekko's Parallel Convergence. Spell shield for 1.5 s, long enough to use ahead of Parallel Convergence. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Ekko W Parallel Convergence)

#### 2. Yuumi (net +1.46)

- **0.90** untargetable: You and Me! makes Yuumi untargetable, dodging Ekko's Chronobreak. Untargetable for ?; Chronobreak takes 0.5 s to land, enough to react. Does not destroy inbound projectiles, special cased to be targetable to turrets. (Yuumi W You and Me! → Ekko R Chronobreak)
- **0.48** untargetable: You and Me! makes Yuumi untargetable, dodging Ekko's Phase Dive. Untargetable for ?; Phase Dive lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. Does not destroy inbound projectiles, special cased to be targetable to turrets. (Yuumi W You and Me! → Ekko E Phase Dive)
- **0.45** untargetable: You and Me! makes Yuumi untargetable, dodging Ekko's Parallel Convergence. Untargetable for ?; Parallel Convergence takes 0.25 s to land, enough to react. Does not destroy inbound projectiles, special cased to be targetable to turrets. (Yuumi W You and Me! → Ekko W Parallel Convergence)

#### 3. Vladimir (net +1.39)

- **0.90** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Ekko's Chronobreak. Untargetable for 2 s, long enough to use ahead of Chronobreak. (Vladimir W Sanguine Pool → Ekko R Chronobreak)
- **0.53** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Ekko's Phase Dive. Untargetable for 2 s, long enough to use ahead of Phase Dive. (Vladimir W Sanguine Pool → Ekko E Phase Dive)
- **0.42** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Ekko's Parallel Convergence. Untargetable for 2 s, long enough to use ahead of Parallel Convergence. (Vladimir W Sanguine Pool → Ekko W Parallel Convergence)

#### 4. Nocturne (net +1.31)

- **0.90** spell shield: Shroud of Darkness's spell shield blocks Ekko's Chronobreak. Spell shield for 1.5 s, long enough to use ahead of Chronobreak. A spell shield blocks only the first enemy ability that reaches it. (Nocturne W Shroud of Darkness → Ekko R Chronobreak)
- **0.60** spell shield: Shroud of Darkness's spell shield blocks Ekko's Phase Dive. Spell shield for 1.5 s, long enough to use ahead of Phase Dive. A spell shield blocks only the first enemy ability that reaches it. (Nocturne W Shroud of Darkness → Ekko E Phase Dive)
- **0.45** spell shield: Shroud of Darkness's spell shield blocks Ekko's Parallel Convergence. Spell shield for 1.5 s, long enough to use ahead of Parallel Convergence. A spell shield blocks only the first enemy ability that reaches it. (Nocturne W Shroud of Darkness → Ekko W Parallel Convergence)

#### 5. Master Yi (net +1.26)

- **0.90** untargetable: Alpha Strike makes Master Yi untargetable, dodging Ekko's Chronobreak. Untargetable for ?; Chronobreak takes 0.5 s to land, enough to react. (Master Yi Q Alpha Strike → Ekko R Chronobreak)
- **0.39** untargetable: Alpha Strike makes Master Yi untargetable, dodging Ekko's Parallel Convergence. Untargetable for ?; Parallel Convergence takes 0.25 s to land, enough to react. (Master Yi Q Alpha Strike → Ekko W Parallel Convergence)
- **0.30** untargetable: Alpha Strike makes Master Yi untargetable, dodging Ekko's Phase Dive. Untargetable for ?; Phase Dive lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. (Master Yi Q Alpha Strike → Ekko E Phase Dive)

#### 6. Fiora (net +1.25)

- **0.90** parry: Riposte parries Ekko's Chronobreak. Parry for 0.75 s; Chronobreak takes 0.5 s to land, enough to react. (Fiora W Riposte → Ekko R Chronobreak)
- **0.52** parry: Riposte parries Ekko's Parallel Convergence and stuns back. Parry for 0.75 s; Parallel Convergence takes 0.25 s to land, enough to react. Negating Parallel Convergence's immobilizing effect turns Riposte's slow into a stun (2 s). (Fiora W Riposte → Ekko W Parallel Convergence)
- **0.32** parry: Riposte parries Ekko's Phase Dive. Parry for 0.75 s; Phase Dive lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. (Fiora W Riposte → Ekko E Phase Dive)

#### 7. Fizz (net +1.24)

- **0.90** untargetable: Playful makes Fizz untargetable, dodging Ekko's Chronobreak. Untargetable for 0.75 s; Chronobreak takes 0.5 s to land, enough to react. (Fizz E Playful → Ekko R Chronobreak)
- **0.45** untargetable: Playful makes Fizz untargetable, dodging Ekko's Parallel Convergence. Untargetable for 0.75 s; Parallel Convergence takes 0.25 s to land, enough to react. (Fizz E Playful → Ekko W Parallel Convergence)
- **0.44** untargetable: Playful makes Fizz untargetable, dodging Ekko's Phase Dive. Untargetable for 0.75 s; Phase Dive lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. (Fizz E Playful → Ekko E Phase Dive)

#### 8. Maokai (net +1.22)

- **0.90** untargetable: Twisted Advance makes Maokai untargetable, dodging Ekko's Chronobreak. Untargetable for 1.4 s; Chronobreak takes 0.5 s to land, enough to react. (Maokai W Twisted Advance → Ekko R Chronobreak)
- **0.45** untargetable: Twisted Advance makes Maokai untargetable, dodging Ekko's Parallel Convergence. Untargetable for 1.4 s; Parallel Convergence takes 0.25 s to land, enough to react. (Maokai W Twisted Advance → Ekko W Parallel Convergence)
- **0.39** untargetable: Twisted Advance makes Maokai untargetable, dodging Ekko's Phase Dive. Untargetable for 1.4 s; Phase Dive lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. (Maokai W Twisted Advance → Ekko E Phase Dive)

#### 9. Pantheon (net +1.21)

- **0.90** invulnerable: Aegis Assault makes Pantheon invulnerable to Ekko's Chronobreak. Invulnerable for 1.5 s, long enough to use ahead of Chronobreak. Only invulnerable to non-turret damage coming from a specific direction. (Pantheon E Aegis Assault → Ekko R Chronobreak)
- **0.51** invulnerable: Aegis Assault makes Pantheon invulnerable to Ekko's Phase Dive. Invulnerable for 1.5 s, long enough to use ahead of Phase Dive. Only invulnerable to non-turret damage coming from a specific direction. (Pantheon E Aegis Assault → Ekko E Phase Dive)
- **0.20** invulnerable: Aegis Assault makes Pantheon invulnerable to Ekko's Parallel Convergence (its crowd control still applies). Invulnerable for 1.5 s, long enough to use ahead of Parallel Convergence. Only invulnerable to non-turret damage coming from a specific direction. (Pantheon E Aegis Assault → Ekko W Parallel Convergence)

#### 10. Bard (net +1.18)

- **0.70** untargetable: Tempered Fate makes Bard untargetable, dodging Ekko's Chronobreak. Untargetable for 2.5 s, long enough to use ahead of Chronobreak. (Bard R Tempered Fate → Ekko R Chronobreak)
- **0.36** untargetable: Tempered Fate makes Bard untargetable, dodging Ekko's Phase Dive. Untargetable for 2.5 s, long enough to use ahead of Phase Dive. (Bard R Tempered Fate → Ekko E Phase Dive)
- **0.24** range: Bard's basic attacks reach 375 units farther than Ekko's (500 vs 125 attack range). Ekko closes the gap with Chronobreak, Phase Dive. (Bard basic attacks → Ekko basic attacks)

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Sivir | +1.56 | 1.56 | 0.00 |  |
| 2 | Yuumi | +1.46 | 1.46 | 0.00 |  |
| 3 | Vladimir | +1.39 | 1.39 | 0.00 |  |
| 4 | Nocturne | +1.31 | 1.31 | 0.00 |  |
| 5 | Master Yi | +1.26 | 1.26 | 0.00 |  |
| 6 | Fiora | +1.25 | 1.25 | 0.00 |  |
| 7 | Fizz | +1.24 | 1.24 | 0.00 |  |
| 8 | Maokai | +1.22 | 1.22 | 0.00 |  |
| 9 | Pantheon | +1.21 | 1.21 | 0.00 |  |
| 10 | Bard | +1.18 | 1.18 | 0.00 |  |
| 11 | Singed | +1.18 | 1.18 | 0.00 | grounding (Mega Adhesive) |
| 12 | Gwen | +1.17 | 1.17 | 0.00 |  |
| 13 | Kayle | +1.15 | 1.15 | 0.00 |  |
| 14 | Xayah | +1.12 | 1.12 | 0.00 |  |
| 15 | Lissandra | +1.11 | 1.11 | 0.00 |  |
| 16 | Aurora | +0.98 | 0.98 | 0.00 |  |
| 17 | Teemo | +0.97 | 0.97 | 0.00 | blind (Blinding Dart), blind (Blinding Dart) |
| 18 | Rek'Sai | +0.94 | 0.94 | 0.00 |  |
| 19 | Evelynn | +0.87 | 0.87 | 0.00 |  |
| 20 | Jax | +0.87 | 0.87 | 0.00 | attack dodge (Counter Strike) |
| 21 | Kayn | +0.87 | 0.87 | 0.00 |  |
| 22 | Shaco | +0.87 | 0.87 | 0.00 |  |
| 23 | Shen | +0.83 | 0.83 | 0.00 | attack block (Spirit's Refuge) |
| 24 | Xin Zhao | +0.83 | 0.83 | 0.00 |  |
| 25 | Camille | +0.82 | 0.82 | 0.00 |  |
| 26 | Zed | +0.79 | 0.79 | 0.00 |  |
| 27 | Cassiopeia | +0.77 | 0.77 | 0.00 | grounding (Miasma) |
| 28 | Nilah | +0.70 | 0.70 | 0.00 | attack dodge (Jubilant Veil) |
| 29 | Morgana | +0.59 | 0.59 | 0.00 |  |
| 30 | Malzahar | +0.58 | 0.58 | 0.00 |  |
| 31 | Poppy | +0.57 | 0.57 | 0.00 | dash stop (Steadfast Presence) |
| 32 | Lulu | +0.54 | 0.54 | 0.00 |  |
| 33 | Varus | +0.54 | 0.54 | 0.00 |  |
| 34 | Jinx | +0.52 | 0.52 | 0.00 |  |
| 35 | Udyr | +0.51 | 0.51 | 0.00 |  |
| 36 | Viktor | +0.51 | 0.51 | 0.00 |  |
| 37 | Milio | +0.50 | 0.50 | 0.00 |  |
| 38 | Hwei | +0.48 | 0.48 | 0.00 |  |
| 39 | Samira | +0.47 | 0.47 | 0.00 |  |
| 40 | Ahri | +0.45 | 0.45 | 0.00 |  |
| 41 | Vex | +0.45 | 0.45 | 0.00 |  |
| 42 | Mel | +0.44 | 0.44 | 0.00 |  |
| 43 | Veigar | +0.44 | 0.44 | 0.00 |  |
| 44 | Braum | +0.42 | 0.42 | 0.00 | projectile block (Unbreakable) |
| 45 | Kalista | +0.41 | 0.41 | 0.00 |  |
| 46 | Rengar | +0.40 | 0.40 | 0.00 |  |
| 47 | Gangplank | +0.39 | 0.39 | 0.00 |  |
| 48 | Zac | +0.37 | 0.37 | 0.00 |  |
| 49 | Katarina | +0.36 | 0.36 | 0.00 |  |
| 50 | Aphelios | +0.34 | 0.34 | 0.00 |  |
| 51 | Nasus | +0.33 | 0.33 | 0.00 |  |
| 52 | Warwick | +0.33 | 0.33 | 0.00 |  |
| 53 | Kled | +0.32 | 0.32 | 0.00 |  |
| 54 | Rammus | +0.32 | 0.32 | 0.00 |  |
| 55 | Kindred | +0.31 | 0.31 | 0.00 |  |
| 56 | Twisted Fate | +0.29 | 0.29 | 0.00 |  |
| 57 | Twitch | +0.29 | 0.29 | 0.00 |  |
| 58 | Vayne | +0.29 | 0.29 | 0.00 |  |
| 59 | Yasuo | +0.29 | 0.29 | 0.00 |  |
| 60 | Zeri | +0.29 | 0.29 | 0.00 |  |
| 61 | Garen | +0.27 | 0.27 | 0.00 |  |
| 62 | Sion | +0.27 | 0.27 | 0.00 |  |
| 63 | Sona | +0.27 | 0.27 | 0.00 |  |
| 64 | Kai'Sa | +0.26 | 0.26 | 0.00 |  |
| 65 | Olaf | +0.26 | 0.26 | 0.00 |  |
| 66 | Quinn | +0.26 | 0.26 | 0.00 |  |
| 67 | Renata Glasc | +0.26 | 0.26 | 0.00 |  |
| 68 | Zaahen | +0.26 | 0.26 | 0.00 |  |
| 69 | Ashe | +0.24 | 0.24 | 0.00 |  |
| 70 | Caitlyn | +0.24 | 0.24 | 0.00 |  |
| 71 | Draven | +0.24 | 0.24 | 0.00 |  |
| 72 | Janna | +0.24 | 0.24 | 0.00 |  |
| 73 | Lucian | +0.24 | 0.24 | 0.00 |  |
| 74 | Tristana | +0.24 | 0.24 | 0.00 |  |
| 75 | Yunara | +0.24 | 0.24 | 0.00 |  |
| 76 | Akshan | +0.22 | 0.22 | 0.00 |  |
| 77 | Corki | +0.22 | 0.22 | 0.00 |  |
| 78 | Elise | +0.22 | 0.22 | 0.00 |  |
| 79 | Ezreal | +0.22 | 0.22 | 0.00 |  |
| 80 | Gnar | +0.22 | 0.22 | 0.00 |  |
| 81 | Miss Fortune | +0.22 | 0.22 | 0.00 |  |
| 82 | Senna | +0.22 | 0.22 | 0.00 |  |
| 83 | Smolder | +0.22 | 0.22 | 0.00 |  |
| 84 | Zilean | +0.22 | 0.22 | 0.00 |  |
| 85 | Zoe | +0.22 | 0.22 | 0.00 |  |
| 86 | Heimerdinger | +0.21 | 0.21 | 0.00 |  |
| 87 | Malphite | +0.21 | 0.21 | 0.00 |  |
| 88 | Alistar | +0.20 | 0.20 | 0.00 |  |
| 89 | Jayce | +0.20 | 0.20 | 0.00 |  |
| 90 | Nidalee | +0.20 | 0.20 | 0.00 |  |
| 91 | Kennen | +0.19 | 0.19 | 0.00 |  |
| 92 | Lux | +0.19 | 0.19 | 0.00 |  |
| 93 | Seraphine | +0.19 | 0.19 | 0.00 |  |
| 94 | Amumu | +0.18 | 0.18 | 0.00 |  |
| 95 | Azir | +0.18 | 0.18 | 0.00 |  |
| 96 | Jhin | +0.18 | 0.18 | 0.00 |  |
| 97 | Kog'Maw | +0.18 | 0.18 | 0.00 |  |
| 98 | Orianna | +0.18 | 0.18 | 0.00 |  |
| 99 | Soraka | +0.18 | 0.18 | 0.00 |  |
| 100 | Taliyah | +0.18 | 0.18 | 0.00 |  |
| 101 | Vel'Koz | +0.18 | 0.18 | 0.00 |  |
| 102 | Xerath | +0.18 | 0.18 | 0.00 |  |
| 103 | Yone | +0.18 | 0.18 | 0.00 |  |
| 104 | Ziggs | +0.18 | 0.18 | 0.00 |  |
| 105 | Nunu & Willump | +0.17 | 0.17 | 0.00 |  |
| 106 | Anivia | +0.16 | 0.16 | 0.00 |  |
| 107 | Graves | +0.16 | 0.16 | 0.00 |  |
| 108 | Ryze | +0.16 | 0.16 | 0.00 |  |
| 109 | Zyra | +0.16 | 0.16 | 0.00 |  |
| 110 | Annie | +0.15 | 0.15 | 0.00 |  |
| 111 | Aurelion Sol | +0.15 | 0.15 | 0.00 |  |
| 112 | Brand | +0.15 | 0.15 | 0.00 |  |
| 113 | Karma | +0.15 | 0.15 | 0.00 |  |
| 114 | LeBlanc | +0.15 | 0.15 | 0.00 |  |
| 115 | Nami | +0.15 | 0.15 | 0.00 |  |
| 116 | Neeko | +0.15 | 0.15 | 0.00 |  |
| 117 | Syndra | +0.15 | 0.15 | 0.00 |  |
| 118 | Swain | +0.14 | 0.14 | 0.00 |  |
| 119 | Fiddlesticks | +0.13 | 0.13 | 0.00 |  |
| 120 | Ivern | +0.13 | 0.13 | 0.00 |  |
| 121 | Karthus | +0.13 | 0.13 | 0.00 |  |
| 122 | Thresh | +0.13 | 0.13 | 0.00 |  |
| 123 | Urgot | +0.10 | 0.10 | 0.00 |  |
| 124 | Skarner | +0.09 | 0.09 | 0.00 |  |
| 125 | Mordekaiser | +0.08 | 0.08 | 0.00 |  |
| 126 | Rakan | +0.08 | 0.08 | 0.00 |  |
| 127 | Lillia | +0.07 | 0.07 | 0.00 |  |
| 128 | Viego | +0.06 | 0.06 | 0.00 |  |
| 129 | Irelia | +0.03 | 0.03 | 0.00 |  |
| 130 | Aatrox | 0.00 | 0.00 | 0.00 |  |
| 131 | Akali | 0.00 | 0.00 | 0.00 |  |
| 132 | Ambessa | 0.00 | 0.00 | 0.00 |  |
| 133 | Bel'Veth | 0.00 | 0.00 | 0.00 |  |
| 134 | Blitzcrank | 0.00 | 0.00 | 0.00 |  |
| 135 | Briar | 0.00 | 0.00 | 0.00 |  |
| 136 | Cho'Gath | 0.00 | 0.00 | 0.00 |  |
| 137 | Darius | 0.00 | 0.00 | 0.00 |  |
| 138 | Diana | 0.00 | 0.00 | 0.00 |  |
| 139 | Dr. Mundo | 0.00 | 0.00 | 0.00 |  |
| 140 | Galio | 0.00 | 0.00 | 0.00 |  |
| 141 | Gragas | 0.00 | 0.00 | 0.00 |  |
| 142 | Hecarim | 0.00 | 0.00 | 0.00 |  |
| 143 | Illaoi | 0.00 | 0.00 | 0.00 |  |
| 144 | Jarvan IV | 0.00 | 0.00 | 0.00 |  |
| 145 | Kassadin | 0.00 | 0.00 | 0.00 |  |
| 146 | Kha'Zix | 0.00 | 0.00 | 0.00 |  |
| 147 | K'Sante | 0.00 | 0.00 | 0.00 |  |
| 148 | Lee Sin | 0.00 | 0.00 | 0.00 |  |
| 149 | Leona | 0.00 | 0.00 | 0.00 |  |
| 150 | Locke | 0.00 | 0.00 | 0.00 |  |
| 151 | Wukong | 0.00 | 0.00 | 0.00 |  |
| 152 | Naafiri | 0.00 | 0.00 | 0.00 |  |
| 153 | Nautilus | 0.00 | 0.00 | 0.00 |  |
| 154 | Ornn | 0.00 | 0.00 | 0.00 |  |
| 155 | Pyke | 0.00 | 0.00 | 0.00 |  |
| 156 | Qiyana | 0.00 | 0.00 | 0.00 |  |
| 157 | Rell | 0.00 | 0.00 | 0.00 |  |
| 158 | Renekton | 0.00 | 0.00 | 0.00 |  |
| 159 | Riven | 0.00 | 0.00 | 0.00 |  |
| 160 | Rumble | 0.00 | 0.00 | 0.00 |  |
| 161 | Sejuani | 0.00 | 0.00 | 0.00 |  |
| 162 | Sett | 0.00 | 0.00 | 0.00 |  |
| 163 | Shyvana | 0.00 | 0.00 | 0.00 |  |
| 164 | Sylas | 0.00 | 0.00 | 0.00 |  |
| 165 | Tahm Kench | 0.00 | 0.00 | 0.00 |  |
| 166 | Talon | 0.00 | 0.00 | 0.00 |  |
| 167 | Taric | 0.00 | 0.00 | 0.00 |  |
| 168 | Trundle | 0.00 | 0.00 | 0.00 |  |
| 169 | Tryndamere | 0.00 | 0.00 | 0.00 |  |
| 170 | Vi | 0.00 | 0.00 | 0.00 |  |
| 171 | Volibear | 0.00 | 0.00 | 0.00 |  |
| 172 | Yorick | 0.00 | 0.00 | 0.00 |  |

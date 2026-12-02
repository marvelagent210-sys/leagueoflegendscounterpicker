# Counters to Fiddlesticks (patch 26.21)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Fiddlesticks: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Fiddlesticks wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Fiddlesticks --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Fiora | +0.91 | +1.00 | +1.00 | +1.00 | +0.50 | +1.00 | +0.62 |
| 2 | K'Sante | +0.87 | +1.00 | +1.00 | +1.00 | +0.28 | +1.00 | +0.67 |
| 3 | Jarvan IV | +0.86 | +1.00 | +1.00 | +1.00 | +0.11 | +1.00 | +0.81 |
| 4 | Camille | +0.85 | +1.00 | +1.00 | +1.00 | +0.14 | +1.00 | +0.68 |
| 5 | Zaahen | +0.85 | +1.00 | +1.00 | +1.00 | +0.40 | +1.00 | −0.15 |
| 6 | Gangplank | +0.85 | +1.00 | +1.00 | +1.00 | +0.09 | +1.00 | +0.77 |
| 7 | Ashe | +0.85 | +1.00 | +1.00 | +1.00 | +0.09 | +1.00 | +0.78 |
| 8 | Diana | +0.85 | +1.00 | +1.00 | +1.00 | +0.14 | +1.00 | +0.53 |
| 9 | Rengar | +0.84 | +1.00 | +1.00 | +1.00 | +0.15 | +1.00 | +0.46 |
| 10 | Kayle | +0.84 | +1.00 | +1.00 | +1.00 | +0.15 | +1.00 | +0.44 |
| 11 | Ambessa | +0.84 | +1.00 | +1.00 | +1.00 | +0.12 | +1.00 | +0.50 |
| 12 | Poppy | +0.84 | +1.00 | +1.00 | +1.00 | +0.20 | +1.00 | +0.26 |
| 13 | Galio | +0.84 | +1.00 | +1.00 | +1.00 | +0.19 | +1.00 | +0.19 |
| 14 | Briar | +0.84 | +1.00 | +1.00 | +1.00 | +0.10 | +1.00 | +0.43 |
| 15 | Olaf | +0.84 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | +0.91 |
| 16 | Master Yi | +0.84 | +1.00 | +1.00 | +1.00 | +0.20 | +1.00 | +0.10 |
| 17 | Udyr | +0.83 | +1.00 | +1.00 | +1.00 | −0.08 | +1.00 | +0.92 |
| 18 | Pantheon | +0.83 | +1.00 | +1.00 | +1.00 | +0.29 | +1.00 | −0.19 |
| 19 | Irelia | +0.83 | +1.00 | +1.00 | +1.00 | +0.14 | +1.00 | +0.25 |
| 20 | Gragas | +0.83 | +1.00 | +1.00 | +1.00 | +0.07 | +1.00 | +0.43 |
| 21 | Gwen | +0.83 | +1.00 | +1.00 | +1.00 | +0.26 | +1.00 | −0.13 |
| 22 | Trundle | +0.83 | +1.00 | +1.00 | +1.00 | −0.11 | +1.00 | +0.96 |
| 23 | Nocturne | +0.83 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | +0.82 |
| 24 | Jayce | +0.83 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | +0.48 |
| 25 | Morgana | +0.83 | +1.00 | +1.00 | +1.00 | +0.20 | – | +0.31 |
| 26 | Gnar | +0.83 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | +0.41 |
| 27 | Rell | +0.83 | +1.00 | +1.00 | +1.00 | +0.16 | +1.00 | +0.02 |
| 28 | Nautilus | +0.82 | +1.00 | +1.00 | +1.00 | +0.05 | +1.00 | +0.32 |
| 29 | Zeri | +0.82 | +1.00 | +1.00 | +1.00 | +0.03 | – | +0.72 |
| 30 | Viego | +0.82 | +1.00 | +1.00 | +1.00 | +0.12 | +1.00 | +0.06 |
| 31 | Kog'Maw | +0.82 | +1.00 | +1.00 | +1.00 | +0.08 | – | +0.54 |
| 32 | Leona | +0.82 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | +0.30 |
| 33 | Yorick | +0.81 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | +0.46 |
| 34 | Mordekaiser | +0.81 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | +0.31 |
| 35 | Xin Zhao | +0.81 | +1.00 | +1.00 | +1.00 | +0.07 | +1.00 | +0.07 |
| 36 | Warwick | +0.81 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.37 |
| 37 | Rammus | +0.81 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.34 |
| 38 | Malphite | +0.81 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | +0.18 |
| 39 | Tryndamere | +0.81 | +1.00 | +1.00 | +1.00 | −0.00 | +1.00 | +0.20 |
| 40 | Kennen | +0.81 | +1.00 | +1.00 | +1.00 | +0.13 | – | +0.17 |
| 41 | Lulu | +0.81 | +1.00 | +1.00 | +1.00 | +0.07 | – | +0.36 |
| 42 | Dr. Mundo | +0.81 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | +0.23 |
| 43 | Kled | +0.81 | +1.00 | +1.00 | +1.00 | +0.10 | +1.00 | −0.14 |
| 44 | Caitlyn | +0.81 | +1.00 | +1.00 | +1.00 | +0.14 | +1.00 | −0.27 |
| 45 | Alistar | +0.81 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | +0.21 |
| 46 | Cho'Gath | +0.81 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | +0.03 |
| 47 | Yasuo | +0.80 | +1.00 | +0.95 | +1.00 | +0.08 | +1.00 | +0.06 |
| 48 | Ivern | +0.80 | +1.00 | +1.00 | +1.00 | +0.09 | – | +0.17 |
| 49 | Yone | +0.80 | +1.00 | +1.00 | +1.00 | +0.03 | +1.00 | −0.07 |
| 50 | Shaco | +0.80 | +1.00 | +1.00 | +1.00 | +0.05 | +1.00 | −0.14 |
| 51 | Illaoi | +0.80 | +1.00 | +1.00 | +1.00 | +0.03 | +1.00 | −0.10 |
| 52 | Milio | +0.80 | +1.00 | +1.00 | +1.00 | +0.10 | – | +0.06 |
| 53 | Volibear | +0.80 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.10 |
| 54 | Jax | +0.80 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.08 |
| 55 | Lee Sin | +0.80 | +1.00 | +1.00 | +1.00 | +0.02 | +1.00 | −0.10 |
| 56 | Rek'Sai | +0.80 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.03 |
| 57 | Bard | +0.80 | +1.00 | +1.00 | +1.00 | +0.03 | – | +0.26 |
| 58 | Smolder | +0.80 | +1.00 | +1.00 | +1.00 | +0.18 | – | −0.20 |
| 59 | Renekton | +0.79 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | −0.06 |
| 60 | Vi | +0.79 | +1.00 | +1.00 | +1.00 | −0.11 | +1.00 | +0.20 |
| 61 | Tristana | +0.79 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | −0.26 |
| 62 | Varus | +0.79 | +1.00 | +1.00 | +1.00 | −0.00 | – | +0.27 |
| 63 | Braum | +0.79 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | −0.04 |
| 64 | Garen | +0.79 | +1.00 | +1.00 | +1.00 | −0.00 | +1.00 | −0.15 |
| 65 | Urgot | +0.79 | +0.95 | +0.98 | +1.00 | +0.05 | +1.00 | −0.00 |
| 66 | Shyvana | +0.79 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | −0.15 |
| 67 | Sett | +0.79 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | +0.08 |
| 68 | Malzahar | +0.79 | +1.00 | +1.00 | +1.00 | +0.03 | – | +0.16 |
| 69 | Miss Fortune | +0.79 | +1.00 | +1.00 | +1.00 | +0.07 | – | +0.04 |
| 70 | Rakan | +0.79 | +1.00 | +1.00 | +1.00 | −0.10 | +1.00 | +0.12 |
| 71 | Riven | +0.79 | +1.00 | +1.00 | +1.00 | −0.08 | +1.00 | +0.06 |
| 72 | Bel'Veth | +0.79 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | −0.05 |
| 73 | Singed | +0.79 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | −0.04 |
| 74 | Sejuani | +0.79 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | +0.05 |
| 75 | Draven | +0.79 | +1.00 | +1.00 | +1.00 | −0.02 | – | +0.24 |
| 76 | Heimerdinger | +0.79 | +1.00 | +1.00 | +1.00 | +0.01 | – | +0.16 |
| 77 | Yunara | +0.79 | +1.00 | +1.00 | +1.00 | +0.09 | – | −0.09 |
| 78 | Kayn | +0.79 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | −0.04 |
| 79 | Sona | +0.79 | +1.00 | +0.95 | +1.00 | +0.02 | – | +0.35 |
| 80 | Rumble | +0.78 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | −0.05 |
| 81 | Elise | +0.78 | +1.00 | +1.00 | +1.00 | −0.00 | – | +0.11 |
| 82 | Maokai | +0.78 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | −0.23 |
| 83 | Swain | +0.78 | +1.00 | +1.00 | +1.00 | +0.06 | – | −0.08 |
| 84 | Corki | +0.78 | +1.00 | +1.00 | +1.00 | +0.01 | – | +0.05 |
| 85 | Fizz | +0.78 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | −0.14 |
| 86 | Aatrox | +0.78 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | −0.25 |
| 87 | Wukong | +0.78 | +1.00 | +1.00 | +1.00 | −0.16 | +1.00 | +0.09 |
| 88 | Vayne | +0.78 | +1.00 | +1.00 | +1.00 | −0.00 | – | +0.04 |
| 89 | Nasus | +0.78 | +1.00 | +1.00 | +1.00 | −0.11 | +1.00 | −0.12 |
| 90 | Akshan | +0.78 | +1.00 | +1.00 | +1.00 | −0.03 | – | +0.08 |
| 91 | Graves | +0.77 | +1.00 | +1.00 | +1.00 | +0.06 | – | −0.25 |
| 92 | Darius | +0.77 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | −0.33 |
| 93 | Aurora | +0.76 | +1.00 | +0.87 | +1.00 | +0.10 | – | +0.11 |
| 94 | Aphelios | +0.76 | +1.00 | +1.00 | +1.00 | −0.02 | – | −0.28 |
| 95 | Zac | +0.75 | +0.97 | +1.00 | +1.00 | −0.23 | +1.00 | −0.14 |
| 96 | Quinn | +0.75 | +1.00 | +1.00 | +1.00 | −0.05 | – | −0.39 |
| 97 | Ezreal | +0.74 | +1.00 | +0.95 | +0.86 | +0.04 | – | +0.03 |
| 98 | Tahm Kench | +0.74 | +1.00 | +1.00 | +0.61 | +0.17 | +1.00 | −0.22 |
| 99 | Zoe | +0.65 | +0.72 | +0.83 | +1.00 | +0.02 | – | −0.02 |
| 100 | Taric | +0.61 | +1.00 | +0.24 | +1.00 | −0.01 | +1.00 | −0.01 |
| 101 | Amumu | +0.60 | +0.17 | +1.00 | +1.00 | +0.01 | +1.00 | +0.23 |
| 102 | Hecarim | +0.60 | +1.00 | +1.00 | +1.00 | −0.02 | −1.00 | +0.09 |
| 103 | Sion | +0.60 | +1.00 | +1.00 | +0.00 | +0.01 | +1.00 | −0.04 |
| 104 | Qiyana | +0.58 | +1.00 | +0.91 | +1.00 | +0.01 | −1.00 | +0.13 |
| 105 | Brand | +0.58 | +0.94 | +0.95 | +0.29 | +0.03 | – | −0.16 |
| 106 | Skarner | +0.58 | +1.00 | +1.00 | +1.00 | −0.09 | −1.00 | −0.08 |
| 107 | Zed | +0.57 | +1.00 | +0.00 | +1.00 | −0.13 | +1.00 | +0.69 |
| 108 | Vel'Koz | +0.56 | +1.00 | +1.00 | −0.34 | +0.31 | – | +0.47 |
| 109 | Shen | +0.51 | +0.16 | +0.63 | +1.00 | +0.11 | +1.00 | −0.09 |
| 110 | Hwei | +0.47 | +0.81 | +0.06 | +1.00 | +0.01 | – | +0.19 |
| 111 | Ornn | +0.44 | +0.17 | +0.97 | +0.23 | +0.11 | +1.00 | −0.08 |
| 112 | Sylas | +0.33 | +1.00 | −1.00 | +1.00 | +0.21 | +1.00 | +0.03 |
| 113 | Nilah | +0.32 | +1.00 | −1.00 | +1.00 | +0.19 | +1.00 | −0.26 |
| 114 | Syndra | +0.25 | −1.00 | +1.00 | +1.00 | +0.05 | – | +0.33 |
| 115 | Janna | +0.25 | +1.00 | −1.00 | +1.00 | +0.07 | – | +0.23 |
| 116 | Twisted Fate | +0.23 | −1.00 | +1.00 | +1.00 | +0.15 | – | −0.23 |
| 117 | Jhin | +0.23 | −0.94 | +1.00 | +1.00 | +0.03 | – | −0.22 |
| 118 | Zilean | +0.22 | +1.00 | −1.00 | +1.00 | −0.07 | – | +0.22 |
| 119 | Orianna | +0.22 | +1.00 | −1.00 | +1.00 | −0.00 | – | −0.12 |
| 120 | Kindred | +0.20 | +1.00 | −1.00 | +1.00 | −0.07 | – | −0.25 |
| 121 | Veigar | +0.20 | −1.00 | +0.91 | +0.98 | +0.01 | – | +0.04 |
| 122 | Blitzcrank | +0.18 | +0.05 | +1.00 | −0.03 | +0.08 | −1.00 | +0.20 |
| 123 | Kassadin | +0.10 | +1.00 | −1.00 | +1.00 | −0.03 | −1.00 | +0.13 |
| 124 | Nami | +0.08 | +0.45 | −0.99 | +0.99 | −0.02 | – | +0.20 |
| 125 | Ekko | +0.07 | +1.00 | −1.00 | +1.00 | −0.12 | −1.00 | −0.33 |
| 126 | Akali | +0.02 | +0.00 | −1.00 | +1.00 | −0.07 | +0.94 | −0.19 |
| 127 | Soraka | −0.03 | −0.05 | −0.15 | +0.08 | +0.03 | – | +0.06 |
| 128 | Anivia | −0.03 | −0.03 | −0.03 | −0.09 | −0.05 | −0.07 | +0.25 |
| 129 | Annie | −0.04 | −0.15 | −0.14 | +0.07 | +0.02 | +0.04 | +0.31 |
| 130 | Thresh | −0.12 | −0.44 | +0.45 | −0.54 | −0.00 | – | −0.07 |
| 131 | Vladimir | −0.13 | −0.16 | −0.16 | −0.09 | −0.12 | – | +0.01 |
| 132 | Nunu & Willump | −0.17 | −0.25 | −0.17 | −0.25 | +0.11 | −0.27 | −0.12 |
| 133 | Twitch | −0.22 | +1.00 | −1.00 | −1.00 | +0.04 | – | −0.11 |
| 134 | Karthus | −0.23 | −0.27 | −0.30 | −0.38 | +0.09 | – | −0.07 |
| 135 | Ahri | −0.28 | −0.08 | −1.00 | −0.04 | +0.06 | – | +0.29 |
| 136 | Ziggs | −0.29 | −1.00 | −1.00 | +1.00 | +0.19 | – | +0.14 |
| 137 | Kai'Sa | −0.32 | −1.00 | −0.94 | +1.00 | +0.05 | – | −0.15 |
| 138 | Azir | −0.33 | −1.00 | −1.00 | +1.00 | +0.01 | – | +0.09 |
| 139 | Viktor | −0.33 | −1.00 | −1.00 | +1.00 | +0.07 | – | −0.10 |
| 140 | Naafiri | −0.33 | −1.00 | +1.00 | −1.00 | −0.10 | −1.00 | −0.27 |
| 141 | Zyra | −0.33 | −0.23 | −0.15 | −1.00 | +0.01 | – | −0.12 |
| 142 | Neeko | −0.34 | −1.00 | −1.00 | +1.00 | +0.00 | – | −0.12 |
| 143 | Renata Glasc | −0.35 | −1.00 | −1.00 | +1.00 | +0.03 | – | −0.31 |
| 144 | Samira | −0.35 | −1.00 | −1.00 | +1.00 | −0.04 | – | −0.14 |
| 145 | Lillia | −0.45 | −0.45 | −1.00 | −1.00 | +0.08 | +1.00 | +0.12 |
| 146 | Aurelion Sol | −0.53 | −0.47 | −0.72 | −1.00 | +0.13 | – | +0.02 |
| 147 | Karma | −0.55 | −1.00 | −1.00 | +0.00 | +0.01 | – | +0.03 |
| 148 | Cassiopeia | −0.55 | −1.00 | −1.00 | −0.09 | +0.03 | – | +0.26 |
| 149 | Xerath | −0.57 | −1.00 | −0.35 | −1.00 | +0.03 | – | +0.36 |
| 150 | Talon | −0.61 | −1.00 | −1.00 | −1.00 | −0.07 | +1.00 | −0.03 |
| 151 | Pyke | −0.62 | −1.00 | −1.00 | −1.00 | −0.13 | +1.00 | −0.13 |
| 152 | Vex | −0.65 | −1.00 | −1.00 | −0.47 | +0.00 | – | +0.18 |
| 153 | Evelynn | −0.68 | −1.00 | −1.00 | −1.00 | +0.08 | −0.02 | +0.14 |
| 154 | Taliyah | −0.73 | −1.00 | −1.00 | −1.00 | +0.24 | – | +0.11 |
| 155 | Xayah | −0.74 | −1.00 | −1.00 | −1.00 | +0.09 | – | +0.38 |
| 156 | Lucian | −0.75 | −1.00 | −1.00 | −1.00 | +0.05 | – | +0.42 |
| 157 | Jinx | −0.75 | −1.00 | −1.00 | −1.00 | +0.17 | – | −0.07 |
| 158 | Lissandra | −0.76 | −1.00 | −1.00 | −1.00 | +0.09 | – | +0.14 |
| 159 | Sivir | −0.76 | −1.00 | −1.00 | −1.00 | +0.04 | – | +0.22 |
| 160 | Seraphine | −0.76 | −1.00 | −1.00 | −1.00 | +0.04 | – | +0.20 |
| 161 | Teemo | −0.76 | −1.00 | −1.00 | −1.00 | +0.07 | – | +0.08 |
| 162 | Mel | −0.78 | −1.00 | −1.00 | −1.00 | +0.06 | – | −0.18 |
| 163 | Lux | −0.79 | −1.00 | −1.00 | −1.00 | +0.01 | – | −0.19 |
| 164 | Kalista | −0.79 | −1.00 | −1.00 | −1.00 | −0.02 | – | −0.19 |
| 165 | LeBlanc | −0.80 | −1.00 | −1.00 | −1.00 | −0.06 | – | −0.16 |
| 166 | Nidalee | −0.80 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.31 |
| 167 | Ryze | −0.80 | −1.00 | −1.00 | −1.00 | +0.02 | – | −0.40 |
| 168 | Senna | −0.80 | −1.00 | −1.00 | −1.00 | +0.10 | −1.00 | −0.25 |
| 169 | Kha'Zix | −0.80 | −1.00 | −1.00 | −1.00 | −0.14 | −1.00 | +0.44 |
| 170 | Yuumi | −0.80 | −1.00 | −1.00 | −1.00 | −0.02 | – | −0.36 |
| 171 | Locke | −0.81 | −1.00 | −1.00 | −1.00 | −0.02 | −1.00 | −0.08 |
| 172 | Katarina | −0.82 | −1.00 | −1.00 | −1.00 | −0.11 | −1.00 | −0.05 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Fiddlesticks's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Fiddlesticks's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Fiddlesticks` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Rell (net +2.10)

- **0.35** interrupt: Ferromancy: Crash Down's airborne interrupts Fiddlesticks's Crowstorm (movement channel). Ferromancy: Crash Down must land during the channel. (Rell W Ferromancy: Crash Down → Fiddlesticks R Crowstorm)
- **0.35** interrupt: Ferromancy: Mount Up's airborne interrupts Fiddlesticks's Crowstorm (movement channel). Ferromancy: Mount Up must land during the channel. (Rell W Ferromancy: Mount Up → Fiddlesticks R Crowstorm)
- **0.35** interrupt: Full Tilt's stun interrupts Fiddlesticks's Crowstorm (movement channel). Full Tilt must land during the channel. (Rell E Full Tilt → Fiddlesticks R Crowstorm)
- Watch out: Fiddlesticks's basic attacks reach 305 units farther than Rell's (480 vs 175 attack range).

#### 2. Yasuo (net +1.52)

- **0.60** projectile block: Wind Wall blocks Fiddlesticks's Terrify, a projectile. Wind Wall for 4 s, long enough to use ahead of Terrify. (Yasuo W Wind Wall → Fiddlesticks Q Terrify)
- **0.35** interrupt: Last Breath's airborne interrupts Fiddlesticks's Crowstorm (movement channel). Last Breath must land during the channel. (Yasuo R Last Breath → Fiddlesticks R Crowstorm)
- **0.35** interrupt: Steel Tempest's airborne interrupts Fiddlesticks's Crowstorm (movement channel). Steel Tempest must land during the channel. (Yasuo Q Steel Tempest → Fiddlesticks R Crowstorm)
- Watch out: Fiddlesticks's basic attacks reach 305 units farther than Yasuo's (480 vs 175 attack range).

#### 3. Braum (net +1.50)

- **0.70** projectile block: Unbreakable blocks Fiddlesticks's Terrify, a projectile. Unbreakable for 4 s, long enough to use ahead of Terrify. (Braum E Unbreakable → Fiddlesticks Q Terrify)
- **0.35** interrupt: Concussive Blows's stun interrupts Fiddlesticks's Crowstorm (movement channel). Concussive Blows must land during the channel. (Braum I Concussive Blows → Fiddlesticks R Crowstorm)
- **0.31** interrupt: Glacial Fissure's airborne interrupts Fiddlesticks's Crowstorm (movement channel). Glacial Fissure must land during the channel. (Braum R Glacial Fissure → Fiddlesticks R Crowstorm)
- Watch out: Fiddlesticks's basic attacks reach 355 units farther than Braum's (480 vs 125 attack range).

#### 4. Fizz (net +1.36)

- **0.70** untargetable: Playful makes Fizz untargetable, dodging Fiddlesticks's Terrify. Untargetable for 0.75 s; Terrify takes 0.35 s to land, enough to react. (Fizz E Playful → Fiddlesticks Q Terrify)
- **0.42** untargetable: Playful makes Fizz untargetable, dodging Fiddlesticks's Crowstorm. Untargetable for 0.75 s; Crowstorm lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. (Fizz E Playful → Fiddlesticks R Crowstorm)
- **0.38** untargetable: Playful makes Fizz untargetable, dodging Fiddlesticks's Reap. Untargetable for 0.75 s; Reap takes 0.4 s to land, enough to react. (Fizz E Playful → Fiddlesticks E Reap)
- Watch out: Fiddlesticks's basic attacks reach 305 units farther than Fizz's (480 vs 175 attack range).

#### 5. Maokai (net +1.30)

- **0.70** untargetable: Twisted Advance makes Maokai untargetable, dodging Fiddlesticks's Terrify. Untargetable for 1.4 s; Terrify takes 0.35 s to land, enough to react. (Maokai W Twisted Advance → Fiddlesticks Q Terrify)
- **0.42** untargetable: Twisted Advance makes Maokai untargetable, dodging Fiddlesticks's Crowstorm. Untargetable for 1.4 s; Crowstorm lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. (Maokai W Twisted Advance → Fiddlesticks R Crowstorm)
- **0.35** interrupt: Bramble Smash's airborne interrupts Fiddlesticks's Crowstorm (movement channel). Bramble Smash must land during the channel. (Maokai Q Bramble Smash → Fiddlesticks R Crowstorm)
- Watch out: Fiddlesticks's basic attacks reach 355 units farther than Maokai's (480 vs 125 attack range).

#### 6. Rek'Sai (net +1.30)

- **0.70** untargetable: Void Rush makes Rek'Sai untargetable, dodging Fiddlesticks's Crowstorm. Untargetable for 1.5 s, long enough to use ahead of Crowstorm. (Rek'Sai R Void Rush → Fiddlesticks R Crowstorm)
- **0.35** interrupt: Unburrow's airborne interrupts Fiddlesticks's Crowstorm (movement channel). Unburrow must land during the channel. (Rek'Sai W Unburrow → Fiddlesticks R Crowstorm)
- **0.35** untargetable: Void Rush makes Rek'Sai untargetable, dodging Fiddlesticks's Terrify. Untargetable for 1.5 s, long enough to use ahead of Terrify. (Rek'Sai R Void Rush → Fiddlesticks Q Terrify)
- Watch out: Fiddlesticks's basic attacks reach 305 units farther than Rek'Sai's (480 vs 175 attack range).

#### 7. K'Sante (net +1.23)

- **0.35** interrupt: All Out's airborne interrupts Fiddlesticks's Crowstorm (movement channel). All Out must land during the channel. (K'Sante R All Out → Fiddlesticks R Crowstorm)
- **0.35** interrupt: Ntofo Strikes's airborne interrupts Fiddlesticks's Crowstorm (movement channel). Ntofo Strikes must land during the channel. (K'Sante Q Ntofo Strikes → Fiddlesticks R Crowstorm)
- **0.35** interrupt: Path Maker's airborne interrupts Fiddlesticks's Crowstorm (movement channel). Path Maker must land during the channel. (K'Sante W Path Maker → Fiddlesticks R Crowstorm)
- Watch out: Fiddlesticks's basic attacks reach 330 units farther than K'Sante's (480 vs 150 attack range).

#### 8. Zaahen (net +1.21)

- **0.35** cc immunity: Grim Deliverance makes Zaahen immune to Fiddlesticks's Terrify (fear, slow). Immune for ?; Terrify takes 0.35 s to land, enough to react. (Zaahen R Grim Deliverance → Fiddlesticks Q Terrify)
- **0.35** interrupt: Dreaded Return's airborne interrupts Fiddlesticks's Crowstorm (movement channel). Dreaded Return must land during the channel. (Zaahen W Dreaded Return → Fiddlesticks R Crowstorm)
- **0.35** interrupt: The Darkin Glaive's airborne interrupts Fiddlesticks's Crowstorm (movement channel). The Darkin Glaive must land during the channel. (Zaahen Q The Darkin Glaive → Fiddlesticks R Crowstorm)
- Watch out: Fiddlesticks's basic attacks reach 305 units farther than Zaahen's (480 vs 175 attack range).

#### 9. Xin Zhao (net +1.14)

- **0.62** invulnerable: Crescent Guard makes Xin Zhao invulnerable to Fiddlesticks's Crowstorm. Invulnerable for 4 s, long enough to use ahead of Crowstorm. Only invulnerable to champions a certain distance away. (Xin Zhao R Crescent Guard → Fiddlesticks R Crowstorm)
- **0.35** interrupt: Three Talon Strike's airborne interrupts Fiddlesticks's Crowstorm (movement channel). Three Talon Strike must land during the channel. (Xin Zhao Q Three Talon Strike → Fiddlesticks R Crowstorm)
- **0.31** interrupt: Crescent Guard's airborne interrupts Fiddlesticks's Crowstorm (movement channel). Crescent Guard must land during the channel. (Xin Zhao R Crescent Guard → Fiddlesticks R Crowstorm)
- Watch out: Fiddlesticks's basic attacks reach 305 units farther than Xin Zhao's (480 vs 175 attack range).

#### 10. Nocturne (net +1.11)

- **0.70** spell shield: Shroud of Darkness's spell shield blocks Fiddlesticks's Terrify. Spell shield for 1.5 s, long enough to use ahead of Terrify. A spell shield blocks only the first enemy ability that reaches it. (Nocturne W Shroud of Darkness → Fiddlesticks Q Terrify)
- **0.35** interrupt: Unspeakable Horror's fear interrupts Fiddlesticks's Crowstorm (movement channel). Unspeakable Horror must land during the channel. (Nocturne E Unspeakable Horror → Fiddlesticks R Crowstorm)
- **0.32** spell shield: Shroud of Darkness's spell shield blocks Fiddlesticks's Reap. Spell shield for 1.5 s, long enough to use ahead of Reap. A spell shield blocks only the first enemy ability that reaches it. (Nocturne W Shroud of Darkness → Fiddlesticks E Reap)
- Watch out: Fiddlesticks's basic attacks reach 355 units farther than Nocturne's (480 vs 125 attack range).

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Rell | +2.10 | 2.21 | 0.11 |  |
| 2 | Yasuo | +1.52 | 1.63 | 0.11 | projectile block (Wind Wall) |
| 3 | Braum | +1.50 | 1.70 | 0.20 | projectile block (Unbreakable) |
| 4 | Fizz | +1.36 | 1.44 | 0.08 |  |
| 5 | Maokai | +1.30 | 1.50 | 0.20 |  |
| 6 | Rek'Sai | +1.30 | 1.41 | 0.11 |  |
| 7 | K'Sante | +1.23 | 1.32 | 0.09 |  |
| 8 | Zaahen | +1.21 | 1.32 | 0.11 |  |
| 9 | Xin Zhao | +1.14 | 1.31 | 0.17 |  |
| 10 | Nocturne | +1.11 | 1.31 | 0.20 |  |
| 11 | Sejuani | +1.11 | 1.29 | 0.18 |  |
| 12 | Alistar | +1.03 | 1.23 | 0.20 |  |
| 13 | Camille | +1.03 | 1.13 | 0.10 |  |
| 14 | Bard | +1.00 | 1.00 | 0.00 |  |
| 15 | Lissandra | +1.00 | 1.00 | 0.00 |  |
| 16 | Heimerdinger | +0.99 | 0.99 | 0.00 |  |
| 17 | Vladimir | +0.94 | 1.11 | 0.17 |  |
| 18 | Anivia | +0.94 | 0.94 | 0.00 |  |
| 19 | Blitzcrank | +0.93 | 1.32 | 0.39 |  |
| 20 | Kled | +0.92 | 0.98 | 0.06 |  |
| 21 | Kayle | +0.92 | 0.92 | 0.00 |  |
| 22 | Thresh | +0.90 | 0.90 | 0.00 |  |
| 23 | Lulu | +0.89 | 0.89 | 0.00 |  |
| 24 | Gnar | +0.88 | 0.88 | 0.00 |  |
| 25 | Fiora | +0.85 | 1.03 | 0.18 |  |
| 26 | Xayah | +0.85 | 0.85 | 0.00 |  |
| 27 | Milio | +0.84 | 0.84 | 0.00 |  |
| 28 | Viktor | +0.84 | 0.84 | 0.00 |  |
| 29 | Nami | +0.83 | 0.83 | 0.00 |  |
| 30 | Evelynn | +0.82 | 1.11 | 0.29 |  |
| 31 | Yone | +0.79 | 0.87 | 0.08 |  |
| 32 | Seraphine | +0.78 | 0.78 | 0.00 |  |
| 33 | Udyr | +0.77 | 0.97 | 0.20 |  |
| 34 | Riven | +0.77 | 0.90 | 0.13 |  |
| 35 | Urgot | +0.77 | 0.84 | 0.07 |  |
| 36 | Renata Glasc | +0.77 | 0.77 | 0.00 |  |
| 37 | Rakan | +0.76 | 0.83 | 0.07 |  |
| 38 | Cassiopeia | +0.73 | 0.73 | 0.00 |  |
| 39 | Ornn | +0.72 | 0.83 | 0.11 |  |
| 40 | Sivir | +0.72 | 0.72 | 0.00 |  |
| 41 | Morgana | +0.71 | 0.71 | 0.00 |  |
| 42 | Gwen | +0.70 | 0.88 | 0.18 |  |
| 43 | Singed | +0.69 | 1.08 | 0.39 |  |
| 44 | Leona | +0.67 | 0.87 | 0.20 |  |
| 45 | Sett | +0.65 | 0.85 | 0.20 |  |
| 46 | Samira | +0.65 | 0.65 | 0.00 | projectile block (Blade Whirl) |
| 47 | Aurelion Sol | +0.64 | 0.81 | 0.17 |  |
| 48 | Amumu | +0.60 | 0.80 | 0.20 |  |
| 49 | Mel | +0.60 | 0.60 | 0.00 | projectile block (Rebuttal) |
| 50 | Shaco | +0.56 | 1.09 | 0.53 |  |
| 51 | Nilah | +0.56 | 0.70 | 0.14 |  |
| 52 | Cho'Gath | +0.53 | 0.92 | 0.39 |  |
| 53 | Annie | +0.50 | 0.50 | 0.00 |  |
| 54 | Malzahar | +0.49 | 1.29 | 0.80 |  |
| 55 | Tristana | +0.49 | 0.49 | 0.00 |  |
| 56 | Ashe | +0.48 | 0.48 | 0.00 |  |
| 57 | Zed | +0.47 | 0.60 | 0.13 |  |
| 58 | Brand | +0.47 | 0.47 | 0.00 |  |
| 59 | Zilean | +0.47 | 0.47 | 0.00 |  |
| 60 | Elise | +0.45 | 0.45 | 0.00 |  |
| 61 | Hwei | +0.45 | 0.45 | 0.00 |  |
| 62 | Jayce | +0.45 | 0.45 | 0.00 |  |
| 63 | Kalista | +0.45 | 0.45 | 0.00 |  |
| 64 | Kennen | +0.45 | 0.45 | 0.00 |  |
| 65 | Swain | +0.45 | 0.45 | 0.00 |  |
| 66 | Ahri | +0.44 | 0.44 | 0.00 |  |
| 67 | Draven | +0.44 | 0.44 | 0.00 |  |
| 68 | Veigar | +0.44 | 0.44 | 0.00 |  |
| 69 | Ziggs | +0.44 | 0.44 | 0.00 |  |
| 70 | Zoe | +0.44 | 0.44 | 0.00 |  |
| 71 | Master Yi | +0.43 | 1.02 | 0.59 |  |
| 72 | Soraka | +0.43 | 0.43 | 0.00 |  |
| 73 | Syndra | +0.43 | 0.43 | 0.00 |  |
| 74 | Vex | +0.43 | 0.43 | 0.00 |  |
| 75 | Mordekaiser | +0.42 | 0.76 | 0.34 |  |
| 76 | Zyra | +0.42 | 0.42 | 0.00 |  |
| 77 | Sion | +0.41 | 1.05 | 0.64 |  |
| 78 | Orianna | +0.40 | 0.40 | 0.00 |  |
| 79 | Garen | +0.39 | 0.73 | 0.34 |  |
| 80 | Jax | +0.38 | 0.58 | 0.20 |  |
| 81 | Azir | +0.38 | 0.38 | 0.00 |  |
| 82 | Sylas | +0.37 | 0.45 | 0.08 |  |
| 83 | Sona | +0.36 | 0.36 | 0.00 |  |
| 84 | Bel'Veth | +0.35 | 0.47 | 0.12 |  |
| 85 | Rammus | +0.34 | 1.13 | 0.79 |  |
| 86 | Volibear | +0.33 | 0.45 | 0.12 |  |
| 87 | Gragas | +0.31 | 0.85 | 0.54 |  |
| 88 | Aurora | +0.30 | 0.60 | 0.30 |  |
| 89 | Malphite | +0.30 | 0.50 | 0.20 |  |
| 90 | Aatrox | +0.30 | 0.47 | 0.17 |  |
| 91 | Irelia | +0.30 | 0.45 | 0.15 |  |
| 92 | Briar | +0.30 | 0.40 | 0.10 |  |
| 93 | Jarvan IV | +0.30 | 0.38 | 0.08 |  |
| 94 | Kassadin | +0.29 | 0.47 | 0.18 |  |
| 95 | Lee Sin | +0.28 | 0.41 | 0.13 |  |
| 96 | Taliyah | +0.27 | 1.23 | 0.96 |  |
| 97 | Renekton | +0.27 | 0.47 | 0.20 |  |
| 98 | Shyvana | +0.27 | 0.45 | 0.18 |  |
| 99 | Pyke | +0.26 | 0.91 | 0.65 |  |
| 100 | Hecarim | +0.25 | 0.36 | 0.11 |  |
| 101 | Lillia | +0.25 | 0.34 | 0.09 |  |
| 102 | Yuumi | +0.24 | 1.07 | 0.83 |  |
| 103 | Nautilus | +0.23 | 0.40 | 0.17 |  |
| 104 | Ambessa | +0.23 | 0.36 | 0.13 |  |
| 105 | Zac | +0.22 | 1.30 | 1.08 |  |
| 106 | Gangplank | +0.22 | 0.61 | 0.39 |  |
| 107 | Diana | +0.22 | 0.40 | 0.18 |  |
| 108 | Vayne | +0.16 | 0.44 | 0.28 |  |
| 109 | Neeko | +0.16 | 0.38 | 0.22 |  |
| 110 | Tahm Kench | +0.15 | 1.32 | 1.17 |  |
| 111 | Skarner | +0.14 | 0.50 | 0.36 |  |
| 112 | Viego | +0.13 | 0.87 | 0.74 |  |
| 113 | Teemo | +0.13 | 0.29 | 0.16 |  |
| 114 | Kayn | +0.11 | 1.12 | 1.01 |  |
| 115 | Yorick | +0.10 | 0.44 | 0.34 |  |
| 116 | Aphelios | +0.10 | 0.10 | 0.00 |  |
| 117 | Darius | +0.09 | 0.43 | 0.34 |  |
| 118 | Trundle | +0.09 | 0.43 | 0.34 |  |
| 119 | Taric | +0.08 | 0.44 | 0.36 |  |
| 120 | Quinn | +0.06 | 0.47 | 0.41 |  |
| 121 | Yunara | +0.06 | 0.06 | 0.00 |  |
| 122 | Olaf | +0.02 | 0.41 | 0.39 |  |
| 123 | Janna | 0.00 | 0.80 | 0.80 |  |
| 124 | Varus | 0.00 | 0.22 | 0.22 |  |
| 125 | Corki | 0.00 | 0.00 | 0.00 |  |
| 126 | Ezreal | 0.00 | 0.00 | 0.00 |  |
| 127 | Graves | 0.00 | 0.00 | 0.00 |  |
| 128 | Jinx | 0.00 | 0.00 | 0.00 |  |
| 129 | Karma | 0.00 | 0.00 | 0.00 |  |
| 130 | Kindred | 0.00 | 0.00 | 0.00 |  |
| 131 | Kog'Maw | 0.00 | 0.00 | 0.00 |  |
| 132 | Lux | 0.00 | 0.00 | 0.00 |  |
| 133 | Nidalee | 0.00 | 0.00 | 0.00 |  |
| 134 | Smolder | 0.00 | 0.00 | 0.00 |  |
| 135 | Zeri | 0.00 | 0.00 | 0.00 |  |
| 136 | Rengar | -0.03 | 0.64 | 0.67 |  |
| 137 | Galio | -0.09 | 1.21 | 1.30 |  |
| 138 | Vel'Koz | -0.11 | 0.45 | 0.56 |  |
| 139 | Vi | -0.12 | 0.85 | 0.97 |  |
| 140 | Wukong | -0.13 | 0.38 | 0.51 |  |
| 141 | Ekko | -0.13 | 0.00 | 0.13 |  |
| 142 | Qiyana | -0.15 | 0.33 | 0.48 |  |
| 143 | Senna | -0.16 | 0.06 | 0.22 |  |
| 144 | LeBlanc | -0.16 | 0.00 | 0.16 |  |
| 145 | Shen | -0.17 | 0.86 | 1.03 |  |
| 146 | Nasus | -0.17 | 0.22 | 0.39 |  |
| 147 | Tryndamere | -0.17 | 0.00 | 0.17 |  |
| 148 | Pantheon | -0.19 | 0.92 | 1.11 |  |
| 149 | Illaoi | -0.20 | 0.00 | 0.20 |  |
| 150 | Locke | -0.20 | 0.00 | 0.20 |  |
| 151 | Xerath | -0.21 | 0.44 | 0.65 |  |
| 152 | Kai'Sa | -0.22 | 0.00 | 0.22 |  |
| 153 | Twitch | -0.22 | 0.00 | 0.22 |  |
| 154 | Twisted Fate | -0.23 | 0.47 | 0.70 |  |
| 155 | Poppy | -0.24 | 0.36 | 0.60 |  |
| 156 | Ivern | -0.28 | 0.00 | 0.28 |  |
| 157 | Akali | -0.35 | 0.00 | 0.35 |  |
| 158 | Dr. Mundo | -0.39 | 0.00 | 0.39 |  |
| 159 | Rumble | -0.39 | 0.00 | 0.39 |  |
| 160 | Talon | -0.41 | 0.00 | 0.41 |  |
| 161 | Warwick | -0.45 | 1.02 | 1.47 |  |
| 162 | Caitlyn | -0.46 | 0.10 | 0.56 |  |
| 163 | Jhin | -0.56 | 0.00 | 0.56 |  |
| 164 | Karthus | -0.56 | 0.00 | 0.56 |  |
| 165 | Lucian | -0.56 | 0.00 | 0.56 |  |
| 166 | Miss Fortune | -0.56 | 0.00 | 0.56 |  |
| 167 | Katarina | -0.58 | 0.18 | 0.76 |  |
| 168 | Kha'Zix | -0.62 | 0.00 | 0.62 |  |
| 169 | Ryze | -0.70 | 0.00 | 0.70 |  |
| 170 | Akshan | -0.84 | 0.00 | 0.84 |  |
| 171 | Nunu & Willump | -0.88 | 0.49 | 1.37 |  |
| 172 | Naafiri | -1.00 | 0.00 | 1.00 |  |

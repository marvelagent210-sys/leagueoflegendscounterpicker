# Counters to Skarner (patch 26.21)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Skarner: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Skarner wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Skarner --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Poppy | +0.85 | +1.00 | +1.00 | +1.00 | +0.27 | – | +0.42 |
| 2 | Shyvana | +0.84 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | +0.76 |
| 3 | Trundle | +0.84 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | +0.86 |
| 4 | Vayne | +0.84 | +1.00 | +1.00 | +1.00 | +0.25 | +1.00 | +0.05 |
| 5 | Udyr | +0.84 | +1.00 | +1.00 | +1.00 | +0.06 | +1.00 | +0.57 |
| 6 | Warwick | +0.83 | +1.00 | +1.00 | +1.00 | +0.17 | – | +0.50 |
| 7 | Annie | +0.83 | +1.00 | +1.00 | +1.00 | +0.14 | +1.00 | +0.21 |
| 8 | Morgana | +0.83 | +1.00 | +1.00 | +1.00 | +0.08 | +1.00 | +0.38 |
| 9 | Darius | +0.83 | +1.00 | +1.00 | +1.00 | +0.15 | – | +0.48 |
| 10 | Rakan | +0.83 | +1.00 | +1.00 | +1.00 | +0.10 | +1.00 | +0.24 |
| 11 | Jarvan IV | +0.83 | +1.00 | +1.00 | +1.00 | +0.17 | – | +0.39 |
| 12 | Hwei | +0.83 | +1.00 | +1.00 | +0.97 | +0.12 | +1.00 | +0.26 |
| 13 | Bard | +0.82 | +1.00 | +1.00 | +1.00 | +0.09 | +1.00 | +0.20 |
| 14 | Fiora | +0.82 | +1.00 | +1.00 | +1.00 | +0.25 | – | +0.03 |
| 15 | Quinn | +0.82 | +1.00 | +1.00 | +1.00 | +0.10 | +1.00 | +0.06 |
| 16 | Aphelios | +0.82 | +1.00 | +1.00 | +1.00 | +0.16 | +1.00 | −0.12 |
| 17 | Rell | +0.82 | +1.00 | +1.00 | +1.00 | +0.13 | +1.00 | −0.04 |
| 18 | Twisted Fate | +0.82 | +1.00 | +1.00 | +1.00 | +0.16 | +1.00 | −0.13 |
| 19 | Zac | +0.82 | +1.00 | +1.00 | +1.00 | +0.15 | – | +0.24 |
| 20 | Camille | +0.82 | +1.00 | +1.00 | +1.00 | +0.02 | – | +0.62 |
| 21 | Draven | +0.82 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | +0.18 |
| 22 | Kled | +0.82 | +1.00 | +1.00 | +1.00 | +0.16 | – | +0.20 |
| 23 | Zaahen | +0.81 | +1.00 | +1.00 | +1.00 | +0.06 | – | +0.49 |
| 24 | Yorick | +0.81 | +1.00 | +1.00 | +1.00 | +0.11 | – | +0.35 |
| 25 | Yone | +0.81 | +1.00 | +1.00 | +1.00 | +0.02 | – | +0.58 |
| 26 | Ashe | +0.81 | +1.00 | +1.00 | +1.00 | −0.16 | +1.00 | +0.73 |
| 27 | Olaf | +0.81 | +1.00 | +1.00 | +1.00 | +0.09 | +1.00 | −0.04 |
| 28 | Milio | +0.81 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | +0.09 |
| 29 | Neeko | +0.81 | +1.00 | +1.00 | +1.00 | +0.12 | +1.00 | −0.17 |
| 30 | Malzahar | +0.81 | +1.00 | +1.00 | +1.00 | +0.03 | +1.00 | +0.10 |
| 31 | Brand | +0.81 | +1.00 | +1.00 | +1.00 | +0.11 | +1.00 | −0.14 |
| 32 | Ambessa | +0.81 | +1.00 | +1.00 | +1.00 | +0.11 | – | +0.22 |
| 33 | Nasus | +0.81 | +1.00 | +1.00 | +1.00 | +0.07 | +1.00 | −0.04 |
| 34 | Sion | +0.81 | +1.00 | +1.00 | +1.00 | +0.15 | – | +0.09 |
| 35 | Garen | +0.80 | +1.00 | +1.00 | +1.00 | +0.17 | – | −0.02 |
| 36 | Shen | +0.80 | +1.00 | +1.00 | +1.00 | +0.10 | – | +0.15 |
| 37 | Malphite | +0.80 | +1.00 | +1.00 | +1.00 | +0.09 | – | +0.19 |
| 38 | Corki | +0.80 | +1.00 | +1.00 | +1.00 | +0.06 | +1.00 | −0.13 |
| 39 | Sett | +0.80 | +1.00 | +1.00 | +1.00 | +0.10 | – | +0.17 |
| 40 | Kayle | +0.80 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | −0.10 |
| 41 | Zilean | +0.80 | +1.00 | +1.00 | +1.00 | +0.06 | +1.00 | −0.18 |
| 42 | Zeri | +0.80 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | +0.21 |
| 43 | Lillia | +0.80 | +1.00 | +1.00 | +0.96 | −0.03 | +1.00 | +0.24 |
| 44 | Kog'Maw | +0.80 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | −0.04 |
| 45 | Briar | +0.80 | +1.00 | +1.00 | +1.00 | +0.03 | – | +0.27 |
| 46 | K'Sante | +0.80 | +1.00 | +1.00 | +1.00 | +0.12 | – | +0.01 |
| 47 | Aurora | +0.80 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | −0.01 |
| 48 | Mordekaiser | +0.80 | +1.00 | +1.00 | +0.99 | +0.04 | – | +0.26 |
| 49 | Illaoi | +0.80 | +1.00 | +1.00 | +1.00 | +0.00 | +1.00 | −0.08 |
| 50 | Pantheon | +0.80 | +1.00 | +1.00 | +1.00 | +0.06 | – | +0.16 |
| 51 | Yunara | +0.80 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.01 |
| 52 | Graves | +0.80 | +1.00 | +1.00 | +1.00 | +0.05 | +1.00 | −0.26 |
| 53 | Sivir | +0.79 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | −0.06 |
| 54 | Cho'Gath | +0.79 | +1.00 | +1.00 | +1.00 | +0.08 | – | +0.06 |
| 55 | Aatrox | +0.79 | +1.00 | +1.00 | +1.00 | +0.07 | – | +0.10 |
| 56 | Ivern | +0.79 | +1.00 | +1.00 | +1.00 | +0.03 | +1.00 | −0.19 |
| 57 | Volibear | +0.79 | +1.00 | +1.00 | +1.00 | +0.00 | – | +0.29 |
| 58 | Bel'Veth | +0.79 | +1.00 | +1.00 | +1.00 | +0.07 | – | +0.06 |
| 59 | Tahm Kench | +0.79 | +1.00 | +1.00 | +1.00 | +0.09 | – | −0.03 |
| 60 | Taric | +0.79 | +1.00 | +1.00 | +1.00 | +0.02 | – | +0.15 |
| 61 | Fizz | +0.79 | +1.00 | +1.00 | +1.00 | +0.00 | – | +0.21 |
| 62 | Jax | +0.79 | +1.00 | +1.00 | +1.00 | −0.12 | +1.00 | +0.11 |
| 63 | Yasuo | +0.79 | +1.00 | +1.00 | +1.00 | +0.01 | – | +0.15 |
| 64 | Irelia | +0.79 | +1.00 | +1.00 | +1.00 | −0.10 | – | +0.47 |
| 65 | Kalista | +0.78 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | −0.03 |
| 66 | Dr. Mundo | +0.78 | +1.00 | +1.00 | +1.00 | +0.02 | – | +0.00 |
| 67 | Kai'Sa | +0.78 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | −0.11 |
| 68 | Rammus | +0.78 | +1.00 | +1.00 | +1.00 | −0.01 | – | +0.09 |
| 69 | Lulu | +0.78 | +1.00 | +1.00 | +1.00 | −0.14 | +1.00 | +0.03 |
| 70 | Smolder | +0.78 | +1.00 | +1.00 | +1.00 | −0.10 | +1.00 | −0.08 |
| 71 | Vi | +0.78 | +1.00 | +1.00 | +1.00 | −0.10 | – | +0.32 |
| 72 | Viego | +0.77 | +1.00 | +1.00 | +1.00 | −0.10 | – | +0.21 |
| 73 | Leona | +0.77 | +1.00 | +1.00 | +1.00 | −0.02 | – | −0.03 |
| 74 | Gnar | +0.77 | +1.00 | +0.95 | +1.00 | −0.08 | +0.99 | −0.12 |
| 75 | Teemo | +0.77 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | −0.37 |
| 76 | Karma | +0.77 | +1.00 | +1.00 | +1.00 | −0.18 | +1.00 | −0.08 |
| 77 | Gwen | +0.77 | +1.00 | +1.00 | +1.00 | −0.07 | – | +0.00 |
| 78 | Sejuani | +0.77 | +1.00 | +1.00 | +1.00 | −0.13 | – | +0.17 |
| 79 | Renekton | +0.76 | +1.00 | +1.00 | +1.00 | −0.06 | – | −0.06 |
| 80 | Braum | +0.76 | +1.00 | +1.00 | +1.00 | −0.10 | – | +0.01 |
| 81 | Rek'Sai | +0.76 | +1.00 | +1.00 | +1.00 | −0.05 | – | −0.14 |
| 82 | Wukong | +0.76 | +1.00 | +1.00 | +1.00 | −0.06 | – | −0.14 |
| 83 | Kayn | +0.76 | +0.91 | +0.91 | +0.91 | +0.15 | – | +0.49 |
| 84 | Lee Sin | +0.76 | +1.00 | +1.00 | +1.00 | −0.13 | – | −0.02 |
| 85 | Xin Zhao | +0.75 | +1.00 | +1.00 | +1.00 | −0.14 | – | −0.07 |
| 86 | Tryndamere | +0.74 | +1.00 | +1.00 | +1.00 | −0.17 | – | −0.12 |
| 87 | Ezreal | +0.72 | +0.98 | +0.98 | +0.66 | +0.06 | +0.98 | −0.13 |
| 88 | Riven | +0.72 | +1.00 | +1.00 | +0.50 | +0.17 | – | +0.41 |
| 89 | Elise | +0.66 | +1.00 | +1.00 | +1.00 | +0.04 | −0.49 | +0.13 |
| 90 | Janna | +0.62 | +1.00 | +1.00 | +0.04 | +0.07 | +1.00 | +0.00 |
| 91 | Nilah | +0.61 | +1.00 | +1.00 | +0.00 | +0.23 | – | +0.38 |
| 92 | Urgot | +0.61 | +1.00 | +1.00 | +1.00 | +0.18 | −1.00 | −0.29 |
| 93 | Xayah | +0.56 | +1.00 | +0.00 | +1.00 | +0.10 | +1.00 | −0.04 |
| 94 | Varus | +0.50 | +1.00 | +1.00 | −0.50 | −0.07 | +1.00 | +0.28 |
| 95 | Diana | +0.50 | +1.00 | +0.00 | +1.00 | −0.01 | – | +0.05 |
| 96 | Orianna | +0.44 | +1.00 | +0.00 | +1.00 | −0.14 | +0.00 | +0.14 |
| 97 | Tristana | +0.39 | +1.00 | +1.00 | −0.95 | −0.10 | +1.00 | −0.03 |
| 98 | Lucian | +0.39 | +1.00 | +1.00 | −1.00 | −0.10 | +1.00 | +0.01 |
| 99 | Miss Fortune | +0.38 | +1.00 | +1.00 | −1.00 | −0.14 | +1.00 | −0.08 |
| 100 | Gragas | +0.37 | +1.00 | +1.00 | −1.00 | +0.10 | – | +0.26 |
| 101 | Rumble | +0.32 | +1.00 | +1.00 | −1.00 | −0.10 | – | +0.00 |
| 102 | Rengar | +0.30 | +0.00 | +0.00 | +1.00 | +0.34 | – | +0.42 |
| 103 | Singed | +0.18 | +0.26 | +0.20 | +0.26 | −0.07 | – | +0.08 |
| 104 | Master Yi | +0.09 | −1.00 | +1.00 | +0.00 | −0.09 | +1.00 | +0.04 |
| 105 | Anivia | +0.09 | +0.02 | +0.26 | −0.02 | −0.09 | +0.23 | +0.21 |
| 106 | Jayce | −0.03 | +0.00 | −1.00 | +1.00 | +0.03 | – | +0.31 |
| 107 | Nocturne | −0.05 | −1.00 | +0.00 | +1.00 | +0.01 | – | +0.09 |
| 108 | Soraka | −0.11 | +0.00 | +0.00 | −0.20 | +0.04 | −0.79 | −0.03 |
| 109 | Caitlyn | −0.12 | −0.41 | +1.00 | −1.00 | +0.17 | −0.70 | −0.40 |
| 110 | Viktor | −0.18 | +0.09 | +0.03 | −1.00 | −0.14 | +0.11 | −0.05 |
| 111 | Zyra | −0.18 | −0.19 | −0.19 | −0.20 | +0.07 | −0.59 | +0.02 |
| 112 | Jinx | −0.20 | −0.94 | −0.94 | +1.00 | −0.08 | +0.93 | −0.18 |
| 113 | Heimerdinger | −0.26 | −0.04 | +0.12 | −1.00 | +0.14 | −1.00 | −0.11 |
| 114 | Zed | −0.27 | +0.00 | −1.00 | +0.00 | +0.04 | – | +0.08 |
| 115 | Ziggs | −0.27 | −1.00 | +1.00 | −1.00 | +0.15 | −1.00 | +0.12 |
| 116 | Lux | −0.28 | −0.82 | −0.82 | +0.97 | +0.12 | −0.98 | +0.27 |
| 117 | Kennen | −0.30 | −0.62 | −0.18 | −1.00 | −0.08 | +0.98 | +0.18 |
| 118 | Gangplank | −0.31 | −1.00 | −1.00 | +1.00 | +0.13 | – | −0.01 |
| 119 | Senna | −0.40 | −1.00 | −1.00 | +0.95 | +0.06 | −1.00 | +0.00 |
| 120 | Azir | −0.42 | −0.36 | +0.00 | −1.00 | −0.18 | −1.00 | −0.11 |
| 121 | Fiddlesticks | −0.58 | −1.00 | −1.00 | −1.00 | +0.09 | +1.00 | +0.08 |
| 122 | Mel | −0.60 | −1.00 | −1.00 | −0.03 | +0.08 | −1.00 | −0.03 |
| 123 | Jhin | −0.61 | −0.98 | −0.98 | −1.00 | −0.04 | +1.00 | −0.24 |
| 124 | Ryze | −0.62 | −1.00 | −1.00 | −1.00 | +0.05 | +1.00 | −0.50 |
| 125 | Vex | −0.68 | −1.00 | −1.00 | −0.91 | −0.11 | +0.08 | +0.12 |
| 126 | Veigar | −0.73 | −1.00 | −1.00 | −1.00 | +0.12 | −0.45 | +0.03 |
| 127 | Swain | −0.74 | −0.89 | −0.88 | −0.99 | +0.04 | −0.89 | −0.21 |
| 128 | Amumu | −0.74 | −1.00 | −1.00 | −1.00 | +0.08 | – | +0.42 |
| 129 | Kassadin | −0.75 | −1.00 | −1.00 | −1.00 | +0.07 | – | +0.34 |
| 130 | Hecarim | −0.75 | −1.00 | −1.00 | −1.00 | +0.09 | – | +0.27 |
| 131 | Syndra | −0.75 | −0.97 | −1.00 | −1.00 | +0.14 | −1.00 | +0.39 |
| 132 | Ahri | −0.75 | −1.00 | −1.00 | −1.00 | +0.13 | −0.90 | +0.32 |
| 133 | Blitzcrank | −0.75 | −1.00 | −1.00 | −1.00 | +0.15 | – | −0.04 |
| 134 | Nautilus | −0.76 | −1.00 | −1.00 | −1.00 | +0.07 | – | +0.09 |
| 135 | Alistar | −0.76 | −1.00 | −1.00 | −1.00 | +0.02 | – | +0.22 |
| 136 | Ornn | −0.76 | −1.00 | −1.00 | −1.00 | +0.10 | – | −0.04 |
| 137 | Xerath | −0.77 | −1.00 | −1.00 | −1.00 | +0.10 | −1.00 | +0.35 |
| 138 | Vel'Koz | −0.77 | −1.00 | −1.00 | −1.00 | +0.11 | −0.99 | +0.31 |
| 139 | Nunu & Willump | −0.77 | −1.00 | −1.00 | −1.00 | +0.07 | – | −0.12 |
| 140 | Pyke | −0.77 | −1.00 | −1.00 | −1.00 | +0.01 | – | +0.06 |
| 141 | Lissandra | −0.78 | −1.00 | −1.00 | −1.00 | +0.14 | −1.00 | +0.04 |
| 142 | Maokai | −0.78 | −1.00 | −1.00 | −1.00 | −0.04 | – | +0.12 |
| 143 | Cassiopeia | −0.78 | −1.00 | −1.00 | −1.00 | +0.15 | −1.00 | −0.07 |
| 144 | Evelynn | −0.78 | −1.00 | −1.00 | −1.00 | +0.02 | – | −0.16 |
| 145 | Galio | −0.78 | −1.00 | −1.00 | −1.00 | −0.06 | – | +0.08 |
| 146 | Shaco | −0.79 | −1.00 | −1.00 | −1.00 | +0.01 | – | −0.16 |
| 147 | Zoe | −0.79 | −0.99 | −1.00 | −1.00 | +0.08 | −0.99 | −0.03 |
| 148 | Naafiri | −0.79 | −1.00 | −1.00 | −1.00 | −0.04 | – | −0.06 |
| 149 | Taliyah | −0.79 | −1.00 | −1.00 | −1.00 | −0.02 | −1.00 | +0.20 |
| 150 | Kha'Zix | −0.79 | −1.00 | −1.00 | −1.00 | −0.14 | – | +0.14 |
| 151 | Sylas | −0.79 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.25 |
| 152 | Akali | −0.80 | −1.00 | −1.00 | −1.00 | −0.17 | – | +0.19 |
| 153 | Akshan | −0.80 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | −0.01 |
| 154 | Katarina | −0.80 | −1.00 | −1.00 | −1.00 | −0.13 | – | +0.02 |
| 155 | Renata Glasc | −0.80 | −1.00 | −1.00 | −1.00 | +0.08 | −1.00 | −0.27 |
| 156 | Qiyana | −0.80 | −1.00 | −1.00 | −1.00 | −0.19 | – | +0.10 |
| 157 | Nami | −0.81 | −0.95 | −0.95 | −1.00 | −0.19 | −0.92 | −0.18 |
| 158 | LeBlanc | −0.81 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | −0.12 |
| 159 | Ekko | −0.81 | −1.00 | −1.00 | −1.00 | −0.14 | – | −0.14 |
| 160 | Talon | −0.81 | −1.00 | −1.00 | −1.00 | −0.18 | – | −0.08 |
| 161 | Aurelion Sol | −0.81 | −1.00 | −1.00 | −1.00 | −0.10 | −1.00 | +0.03 |
| 162 | Seraphine | −0.81 | −1.00 | −1.00 | −1.00 | −0.15 | −1.00 | +0.15 |
| 163 | Locke | −0.81 | −1.00 | −1.00 | −1.00 | −0.15 | – | −0.21 |
| 164 | Twitch | −0.82 | −1.00 | −1.00 | −1.00 | −0.06 | −1.00 | −0.13 |
| 165 | Karthus | −0.82 | −1.00 | −1.00 | −1.00 | −0.09 | −1.00 | −0.08 |
| 166 | Thresh | −0.82 | −1.00 | −1.00 | −1.00 | −0.09 | −1.00 | −0.08 |
| 167 | Samira | −0.82 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | −0.16 |
| 168 | Sona | −0.82 | −1.00 | −1.00 | −1.00 | −0.16 | −1.00 | +0.05 |
| 169 | Nidalee | −0.83 | −1.00 | −1.00 | −1.00 | −0.12 | −1.00 | −0.20 |
| 170 | Kindred | −0.83 | −1.00 | −1.00 | −1.00 | −0.17 | −1.00 | −0.11 |
| 171 | Vladimir | −0.85 | −1.00 | −1.00 | −1.00 | −0.29 | −1.00 | −0.20 |
| 172 | Yuumi | −0.86 | −1.00 | −1.00 | −1.00 | −0.31 | −1.00 | −0.23 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Skarner's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Skarner's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Skarner` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Sivir (net +1.91)

- **0.88** range: Sivir's basic attacks reach 350 units farther than Skarner's (500 vs 150 attack range). Skarner has no dash or blink to close the gap. (Sivir basic attacks → Skarner basic attacks)
- **0.80** spell shield: Spell Shield's spell shield blocks Skarner's Impale. Spell shield for 1.5 s, long enough to use ahead of Impale. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Skarner R Impale)
- **0.45** spell shield: Spell Shield's spell shield blocks Skarner's Ixtal's Impact. Spell shield for 1.5 s, long enough to use ahead of Ixtal's Impact. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Skarner E Ixtal's Impact)

#### 2. Xayah (net +1.59)

- **0.75** untargetable: Featherstorm makes Xayah untargetable, dodging Skarner's Impale. Untargetable for 1.5 s, long enough to use ahead of Impale. (Xayah R Featherstorm → Skarner R Impale)
- **0.72** range: Xayah's basic attacks reach 375 units farther than Skarner's (525 vs 150 attack range). Skarner has no dash or blink to close the gap. (Xayah basic attacks → Skarner basic attacks)
- **0.23** untargetable: Featherstorm makes Xayah untargetable, dodging Skarner's Ixtal's Impact. Untargetable for 1.5 s, long enough to use ahead of Ixtal's Impact. (Xayah R Featherstorm → Skarner E Ixtal's Impact)

#### 3. Bard (net +1.51)

- **0.80** untargetable: Tempered Fate makes Bard untargetable, dodging Skarner's Impale. Untargetable for 2.5 s, long enough to use ahead of Impale. (Bard R Tempered Fate → Skarner R Impale)
- **0.67** range: Bard's basic attacks reach 350 units farther than Skarner's (500 vs 150 attack range). Skarner has no dash or blink to close the gap. (Bard basic attacks → Skarner basic attacks)
- **0.24** untargetable: Tempered Fate makes Bard untargetable, dodging Skarner's Ixtal's Impact. Untargetable for 2.5 s, long enough to use ahead of Ixtal's Impact. (Bard R Tempered Fate → Skarner E Ixtal's Impact)
- Watch out: Ixtal's Impact makes Skarner immune to Bard's Cosmic Binding (slow).

#### 4. Morgana (net +1.35)

- **0.80** cc immunity: Black Shield makes Morgana immune to Skarner's Impale (suppression). Immune for 5 s, long enough to use ahead of Impale. (Morgana E Black Shield → Skarner R Impale)
- **0.45** cc immunity: Black Shield makes Morgana immune to Skarner's Ixtal's Impact (stun, suppression). Immune for 5 s, long enough to use ahead of Ixtal's Impact. (Morgana E Black Shield → Skarner E Ixtal's Impact)
- **0.36** range: Morgana's basic attacks reach 300 units farther than Skarner's (450 vs 150 attack range). Skarner has no dash or blink to close the gap. (Morgana basic attacks → Skarner basic attacks)
- Watch out: Ixtal's Impact makes Skarner immune to Morgana's Soul Shackles (slow).

#### 5. Milio (net +1.28)

- **0.72** range: Milio's basic attacks reach 375 units farther than Skarner's (525 vs 150 attack range). Skarner has no dash or blink to close the gap. (Milio basic attacks → Skarner basic attacks)
- **0.52** cleanse: Breath of Life cleanses Skarner's Impale (suppression) after it lands. 130 s cooldown; usable while crowd controlled. (Milio R Breath of Life → Skarner R Impale)
- **0.17** cleanse: Breath of Life cleanses Skarner's Ixtal's Impact (stun, suppression) after it lands. 130 s cooldown; usable while crowd controlled. (Milio R Breath of Life → Skarner E Ixtal's Impact)
- Watch out: Ixtal's Impact makes Skarner immune to Milio's Ultra Mega Fire Kick (slow).

#### 6. Vladimir (net +1.22)

- **0.80** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Skarner's Impale. Untargetable for 2 s, long enough to use ahead of Impale. (Vladimir W Sanguine Pool → Skarner R Impale)
- **0.45** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Skarner's Ixtal's Impact. Untargetable for 2 s, long enough to use ahead of Ixtal's Impact. (Vladimir W Sanguine Pool → Skarner E Ixtal's Impact)
- **0.33** range: Vladimir's basic attacks reach 300 units farther than Skarner's (450 vs 150 attack range). Skarner has no dash or blink to close the gap. (Vladimir basic attacks → Skarner basic attacks)
- Watch out: Ixtal's Impact makes Skarner immune to Vladimir's Sanguine Pool (slow).

#### 7. Lissandra (net +1.21)

- **0.80** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Skarner's Impale. Untargetable for 2.5 s, long enough to use ahead of Impale. (Lissandra R Frozen Tomb → Skarner R Impale)
- **0.44** range: Lissandra's basic attacks reach 400 units farther than Skarner's (550 vs 150 attack range). Skarner has no dash or blink to close the gap. (Lissandra basic attacks → Skarner basic attacks)
- **0.24** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Skarner's Ixtal's Impact. Untargetable for 2.5 s, long enough to use ahead of Ixtal's Impact. (Lissandra R Frozen Tomb → Skarner E Ixtal's Impact)
- Watch out: Ixtal's Impact makes Skarner immune to Lissandra's Frozen Tomb (slow).

#### 8. Kalista (net +1.20)

- **0.61** range: Kalista's basic attacks reach 375 units farther than Skarner's (525 vs 150 attack range). Skarner has no dash or blink to close the gap. (Kalista basic attacks → Skarner basic attacks)
- **0.54** cleanse: Fate's Call cleanses Skarner's Impale (suppression) after it lands. 120 s cooldown; usable while crowd controlled. (Kalista R Fate's Call → Skarner R Impale)
- **0.18** cleanse: Fate's Call cleanses Skarner's Ixtal's Impact (stun, suppression) after it lands. 120 s cooldown; usable while crowd controlled. (Kalista R Fate's Call → Skarner E Ixtal's Impact)
- Watch out: Ixtal's Impact makes Skarner immune to Kalista's Rend (slow).

#### 9. Kayle (net +1.12)

- **0.72** range: Kayle's basic attacks reach 475 units farther than Skarner's (625 vs 150 attack range). Skarner has no dash or blink to close the gap. (Kayle basic attacks → Skarner basic attacks)
- **0.40** invulnerable: Divine Judgment makes Kayle invulnerable to Skarner's Impale (its crowd control still applies). Invulnerable for 2.5 s, long enough to use ahead of Impale. (Kayle R Divine Judgment → Skarner R Impale)
- **0.12** invulnerable: Divine Judgment makes Kayle invulnerable to Skarner's Ixtal's Impact (its crowd control still applies). Invulnerable for 2.5 s, long enough to use ahead of Ixtal's Impact. (Kayle R Divine Judgment → Skarner E Ixtal's Impact)
- Watch out: Ixtal's Impact makes Skarner immune to Kayle's Radiant Blast (slow).

#### 10. Yuumi (net +1.05)

- **0.80** untargetable: You and Me! makes Yuumi untargetable, dodging Skarner's Impale. Untargetable for ?; Impale takes 0.75 s to land, enough to react. Does not destroy inbound projectiles, special cased to be targetable to turrets. (Yuumi W You and Me! → Skarner R Impale)
- **0.59** range: Yuumi's basic attacks reach 275 units farther than Skarner's (425 vs 150 attack range). Skarner has no dash or blink to close the gap. (Yuumi basic attacks → Skarner basic attacks)
- **0.27** untargetable: You and Me! makes Yuumi untargetable, dodging Skarner's Ixtal's Impact. Untargetable for ?; Ixtal's Impact lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. Does not destroy inbound projectiles, special cased to be targetable to turrets. (Yuumi W You and Me! → Skarner E Ixtal's Impact)
- Watch out: Impale's suppression interrupts Yuumi's Final Chapter (normal channel).

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Sivir | +1.91 | 1.91 | 0.00 | range (attacks) |
| 2 | Xayah | +1.59 | 1.59 | 0.00 | range (attacks) |
| 3 | Bard | +1.51 | 1.59 | 0.08 | range (attacks) |
| 4 | Morgana | +1.35 | 1.42 | 0.07 |  |
| 5 | Milio | +1.28 | 1.37 | 0.09 | range (attacks) |
| 6 | Vladimir | +1.22 | 1.36 | 0.14 |  |
| 7 | Lissandra | +1.21 | 1.36 | 0.15 |  |
| 8 | Kalista | +1.20 | 1.26 | 0.06 | range (attacks) |
| 9 | Kayle | +1.12 | 1.18 | 0.06 | range (attacks) |
| 10 | Yuumi | +1.05 | 1.53 | 0.48 | range (attacks) |
| 11 | Aurora | +1.04 | 1.40 | 0.36 | range (attacks) |
| 12 | Fiora | +1.02 | 1.11 | 0.09 |  |
| 13 | Udyr | +1.00 | 1.07 | 0.07 |  |
| 14 | Nocturne | +0.94 | 1.03 | 0.09 |  |
| 15 | Master Yi | +0.93 | 1.04 | 0.11 |  |
| 16 | Kled | +0.92 | 1.01 | 0.09 |  |
| 17 | Rek'Sai | +0.92 | 0.92 | 0.00 |  |
| 18 | Zaahen | +0.89 | 0.89 | 0.00 |  |
| 19 | Olaf | +0.88 | 0.94 | 0.06 |  |
| 20 | Lulu | +0.87 | 1.02 | 0.15 | range (attacks) |
| 21 | Gwen | +0.87 | 0.94 | 0.07 |  |
| 22 | Samira | +0.87 | 0.87 | 0.00 | range (attacks) |
| 23 | Teemo | +0.86 | 1.06 | 0.20 | range (attacks), blind (Blinding Dart) |
| 24 | Sona | +0.83 | 0.83 | 0.00 | range (attacks) |
| 25 | Maokai | +0.82 | 0.94 | 0.12 |  |
| 26 | Kindred | +0.82 | 0.88 | 0.06 | range (attacks) |
| 27 | Zeri | +0.82 | 0.88 | 0.06 | range (attacks) |
| 28 | Camille | +0.81 | 0.87 | 0.06 |  |
| 29 | Fizz | +0.79 | 0.94 | 0.15 |  |
| 30 | Gangplank | +0.75 | 0.85 | 0.10 |  |
| 31 | Zed | +0.75 | 0.82 | 0.07 |  |
| 32 | Alistar | +0.75 | 0.75 | 0.00 |  |
| 33 | Sion | +0.72 | 0.96 | 0.24 |  |
| 34 | Mel | +0.72 | 0.81 | 0.09 | range (attacks) |
| 35 | Aphelios | +0.71 | 0.87 | 0.16 | range (attacks) |
| 36 | Renata Glasc | +0.71 | 0.77 | 0.06 | range (attacks) |
| 37 | Ashe | +0.68 | 0.72 | 0.04 | range (attacks) |
| 38 | Evelynn | +0.66 | 0.87 | 0.21 |  |
| 39 | Tristana | +0.65 | 0.72 | 0.07 | range (attacks) |
| 40 | Corki | +0.65 | 0.65 | 0.00 | range (attacks) |
| 41 | Elise | +0.65 | 0.65 | 0.00 | range (attacks) |
| 42 | Ezreal | +0.65 | 0.65 | 0.00 | range (attacks) |
| 43 | Draven | +0.63 | 0.72 | 0.09 | range (attacks) |
| 44 | Yunara | +0.63 | 0.72 | 0.09 | range (attacks) |
| 45 | Twitch | +0.61 | 0.86 | 0.25 | range (attacks) |
| 46 | Zilean | +0.59 | 0.65 | 0.06 | range (attacks) |
| 47 | Vayne | +0.58 | 0.86 | 0.28 | range (attacks) |
| 48 | Kennen | +0.58 | 0.58 | 0.00 | range (attacks) |
| 49 | Zoe | +0.56 | 0.65 | 0.09 | range (attacks) |
| 50 | Nidalee | +0.56 | 0.56 | 0.00 | range (attacks) |
| 51 | Malzahar | +0.55 | 0.92 | 0.37 |  |
| 52 | Smolder | +0.55 | 0.65 | 0.10 | range (attacks) |
| 53 | Rengar | +0.53 | 0.86 | 0.33 |  |
| 54 | Viktor | +0.52 | 0.61 | 0.09 | range (attacks) |
| 55 | Lux | +0.52 | 0.58 | 0.06 | range (attacks) |
| 56 | Kai'Sa | +0.50 | 0.72 | 0.22 | range (attacks) |
| 57 | Jayce | +0.50 | 0.57 | 0.07 | range (attacks) |
| 58 | Quinn | +0.48 | 0.72 | 0.24 | range (attacks) |
| 59 | Veigar | +0.48 | 0.48 | 0.00 |  |
| 60 | Zyra | +0.48 | 0.48 | 0.00 |  |
| 61 | Jinx | +0.47 | 0.54 | 0.07 | range (attacks) |
| 62 | Ziggs | +0.47 | 0.53 | 0.06 | range (attacks) |
| 63 | Gnar | +0.46 | 0.62 | 0.16 | range (attacks) |
| 64 | Soraka | +0.46 | 0.53 | 0.07 | range (attacks) |
| 65 | Kog'Maw | +0.45 | 0.51 | 0.06 | range (attacks) |
| 66 | Azir | +0.44 | 0.50 | 0.06 | range (attacks) |
| 67 | Orianna | +0.44 | 0.50 | 0.06 | range (attacks) |
| 68 | Annie | +0.44 | 0.44 | 0.00 |  |
| 69 | Vex | +0.43 | 0.53 | 0.10 | range (attacks) |
| 70 | Varus | +0.42 | 0.53 | 0.11 | range (attacks) |
| 71 | Shaco | +0.41 | 0.87 | 0.46 |  |
| 72 | Senna | +0.40 | 0.65 | 0.25 | range (attacks) |
| 73 | Lucian | +0.39 | 0.67 | 0.28 | range (attacks) |
| 74 | Seraphine | +0.39 | 0.54 | 0.15 | range (attacks) |
| 75 | Nilah | +0.39 | 0.49 | 0.10 |  |
| 76 | Graves | +0.39 | 0.45 | 0.06 |  |
| 77 | Twisted Fate | +0.37 | 0.81 | 0.44 | range (attacks) |
| 78 | Caitlyn | +0.37 | 0.72 | 0.35 | range (attacks) |
| 79 | Brand | +0.37 | 0.44 | 0.07 |  |
| 80 | Kayn | +0.36 | 0.87 | 0.51 |  |
| 81 | Heimerdinger | +0.36 | 0.50 | 0.14 |  |
| 82 | Anivia | +0.35 | 0.48 | 0.13 |  |
| 83 | Ahri | +0.35 | 0.44 | 0.09 |  |
| 84 | Jax | +0.35 | 0.35 | 0.00 |  |
| 85 | Nami | +0.34 | 0.44 | 0.10 |  |
| 86 | Yasuo | +0.34 | 0.34 | 0.00 |  |
| 87 | Braum | +0.32 | 0.45 | 0.13 | projectile block (Unbreakable) |
| 88 | Syndra | +0.32 | 0.44 | 0.12 |  |
| 89 | Karma | +0.32 | 0.41 | 0.09 |  |
| 90 | Miss Fortune | +0.31 | 0.65 | 0.34 | range (attacks) |
| 91 | Hwei | +0.31 | 0.46 | 0.15 |  |
| 92 | Cassiopeia | +0.31 | 0.44 | 0.13 |  |
| 93 | Xin Zhao | +0.31 | 0.44 | 0.13 |  |
| 94 | Garen | +0.30 | 0.30 | 0.00 |  |
| 95 | Warwick | +0.29 | 0.90 | 0.61 |  |
| 96 | Swain | +0.29 | 0.39 | 0.10 |  |
| 97 | Aurelion Sol | +0.28 | 0.44 | 0.16 |  |
| 98 | Nasus | +0.27 | 0.33 | 0.06 |  |
| 99 | Janna | +0.26 | 0.72 | 0.46 | range (attacks) |
| 100 | LeBlanc | +0.25 | 0.41 | 0.16 |  |
| 101 | Ivern | +0.23 | 0.36 | 0.13 |  |
| 102 | Thresh | +0.23 | 0.36 | 0.13 |  |
| 103 | Neeko | +0.22 | 0.44 | 0.22 |  |
| 104 | Akshan | +0.18 | 0.63 | 0.45 | range (attacks) |
| 105 | Jhin | +0.15 | 0.53 | 0.38 | range (attacks) |
| 106 | Malphite | +0.15 | 0.21 | 0.06 |  |
| 107 | Vel'Koz | +0.14 | 0.50 | 0.36 | range (attacks) |
| 108 | Urgot | +0.14 | 0.27 | 0.13 |  |
| 109 | Xerath | +0.13 | 0.50 | 0.37 | range (attacks) |
| 110 | Rakan | +0.12 | 0.22 | 0.10 |  |
| 111 | Lillia | +0.06 | 0.19 | 0.13 |  |
| 112 | Ryze | +0.04 | 0.48 | 0.44 |  |
| 113 | Karthus | +0.02 | 0.36 | 0.34 |  |
| 114 | Rammus | +0.01 | 0.32 | 0.31 |  |
| 115 | Mordekaiser | +0.01 | 0.08 | 0.07 |  |
| 116 | Amumu | 0.00 | 0.00 | 0.00 |  |
| 117 | Blitzcrank | 0.00 | 0.00 | 0.00 |  |
| 118 | Rell | 0.00 | 0.00 | 0.00 |  |
| 119 | Renekton | 0.00 | 0.00 | 0.00 |  |
| 120 | Riven | 0.00 | 0.00 | 0.00 |  |
| 121 | Taric | 0.00 | 0.00 | 0.00 |  |
| 122 | Yone | 0.00 | 0.00 | 0.00 |  |
| 123 | Aatrox | -0.06 | 0.00 | 0.06 |  |
| 124 | Ambessa | -0.06 | 0.00 | 0.06 |  |
| 125 | Illaoi | -0.06 | 0.00 | 0.06 |  |
| 126 | Jarvan IV | -0.06 | 0.00 | 0.06 |  |
| 127 | Kassadin | -0.06 | 0.00 | 0.06 |  |
| 128 | Lee Sin | -0.06 | 0.00 | 0.06 |  |
| 129 | Nautilus | -0.06 | 0.00 | 0.06 |  |
| 130 | Singed | -0.06 | 0.00 | 0.06 |  |
| 131 | Sylas | -0.06 | 0.00 | 0.06 |  |
| 132 | Tryndamere | -0.06 | 0.00 | 0.06 |  |
| 133 | Yorick | -0.06 | 0.00 | 0.06 |  |
| 134 | Pantheon | -0.07 | 0.52 | 0.59 |  |
| 135 | Dr. Mundo | -0.07 | 0.00 | 0.07 |  |
| 136 | Irelia | -0.07 | 0.00 | 0.07 |  |
| 137 | Ekko | -0.09 | 0.00 | 0.09 |  |
| 138 | Diana | -0.10 | 0.00 | 0.10 |  |
| 139 | K'Sante | -0.10 | 0.00 | 0.10 |  |
| 140 | Leona | -0.10 | 0.00 | 0.10 |  |
| 141 | Locke | -0.10 | 0.00 | 0.10 |  |
| 142 | Rumble | -0.10 | 0.00 | 0.10 |  |
| 143 | Taliyah | -0.11 | 0.50 | 0.61 | range (attacks) |
| 144 | Darius | -0.12 | 0.00 | 0.12 |  |
| 145 | Hecarim | -0.12 | 0.00 | 0.12 |  |
| 146 | Cho'Gath | -0.13 | 0.00 | 0.13 |  |
| 147 | Sejuani | -0.13 | 0.00 | 0.13 |  |
| 148 | Trundle | -0.13 | 0.00 | 0.13 |  |
| 149 | Fiddlesticks | -0.14 | 0.36 | 0.50 |  |
| 150 | Volibear | -0.14 | 0.00 | 0.14 |  |
| 151 | Briar | -0.15 | 0.00 | 0.15 |  |
| 152 | Shyvana | -0.15 | 0.00 | 0.15 |  |
| 153 | Bel'Veth | -0.16 | 0.00 | 0.16 |  |
| 154 | Gragas | -0.16 | 0.00 | 0.16 |  |
| 155 | Ornn | -0.16 | 0.00 | 0.16 |  |
| 156 | Sett | -0.16 | 0.00 | 0.16 |  |
| 157 | Shen | -0.18 | 0.33 | 0.51 |  |
| 158 | Katarina | -0.19 | 0.00 | 0.19 |  |
| 159 | Vi | -0.22 | 0.00 | 0.22 |  |
| 160 | Akali | -0.26 | 0.00 | 0.26 |  |
| 161 | Poppy | -0.27 | 0.00 | 0.27 |  |
| 162 | Nunu & Willump | -0.30 | 0.19 | 0.49 |  |
| 163 | Pyke | -0.31 | 0.00 | 0.31 |  |
| 164 | Talon | -0.31 | 0.00 | 0.31 |  |
| 165 | Viego | -0.34 | 0.00 | 0.34 |  |
| 166 | Tahm Kench | -0.35 | 0.00 | 0.35 |  |
| 167 | Zac | -0.38 | 0.00 | 0.38 |  |
| 168 | Wukong | -0.40 | 0.00 | 0.40 |  |
| 169 | Qiyana | -0.41 | 0.00 | 0.41 |  |
| 170 | Kha'Zix | -0.44 | 0.00 | 0.44 |  |
| 171 | Naafiri | -0.53 | 0.00 | 0.53 |  |
| 172 | Galio | -0.64 | 0.00 | 0.64 |  |

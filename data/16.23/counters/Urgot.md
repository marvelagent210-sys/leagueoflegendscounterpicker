# Counters to Urgot (patch 26.23)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Urgot: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Urgot wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Urgot --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Fiora | +0.88 | +1.00 | +1.00 | +1.00 | +0.39 | +1.00 | +0.38 |
| 2 | Vayne | +0.86 | +1.00 | +1.00 | +1.00 | +0.14 | +1.00 | +0.78 |
| 3 | Kayle | +0.85 | +1.00 | +1.00 | +1.00 | +0.20 | +1.00 | +0.48 |
| 4 | Zaahen | +0.85 | +1.00 | +1.00 | +1.00 | +0.07 | +1.00 | +0.71 |
| 5 | Poppy | +0.84 | +1.00 | +1.00 | +1.00 | +0.11 | +1.00 | +0.47 |
| 6 | Yorick | +0.84 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | +0.93 |
| 7 | Xayah | +0.83 | +1.00 | +1.00 | +1.00 | +0.08 | +1.00 | +0.41 |
| 8 | Kog'Maw | +0.83 | +1.00 | +1.00 | +1.00 | +0.07 | +1.00 | +0.36 |
| 9 | Malphite | +0.83 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | +0.53 |
| 10 | Wukong | +0.83 | +1.00 | +1.00 | +1.00 | −0.12 | +1.00 | +0.93 |
| 11 | Olaf | +0.83 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | +0.80 |
| 12 | Aurora | +0.82 | +1.00 | +1.00 | +1.00 | +0.07 | +1.00 | +0.29 |
| 13 | Warwick | +0.82 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | +0.55 |
| 14 | Nasus | +0.82 | +1.00 | +1.00 | +1.00 | −0.13 | +1.00 | +0.83 |
| 15 | Nocturne | +0.82 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | +0.64 |
| 16 | Ashe | +0.82 | +1.00 | +1.00 | +1.00 | +0.12 | +1.00 | +0.07 |
| 17 | Sona | +0.82 | +1.00 | +1.00 | +1.00 | +0.03 | +1.00 | +0.32 |
| 18 | Aphelios | +0.82 | +1.00 | +1.00 | +1.00 | +0.07 | +1.00 | +0.17 |
| 19 | Yasuo | +0.82 | +1.00 | +1.00 | +1.00 | −0.14 | +1.00 | +0.77 |
| 20 | Xin Zhao | +0.82 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | +0.48 |
| 21 | Sivir | +0.82 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | +0.40 |
| 22 | Draven | +0.82 | +1.00 | +1.00 | +1.00 | +0.02 | +1.00 | +0.28 |
| 23 | Gangplank | +0.82 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | +0.49 |
| 24 | Teemo | +0.82 | +1.00 | +1.00 | +1.00 | +0.03 | +1.00 | +0.23 |
| 25 | Mordekaiser | +0.82 | +1.00 | +1.00 | +1.00 | −0.08 | +1.00 | +0.55 |
| 26 | Gwen | +0.81 | +1.00 | +1.00 | +1.00 | −0.14 | +1.00 | +0.73 |
| 27 | Janna | +0.81 | +1.00 | +1.00 | +1.00 | +0.05 | +1.00 | +0.15 |
| 28 | Taric | +0.81 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.34 |
| 29 | Udyr | +0.81 | +1.00 | +1.00 | +1.00 | −0.21 | +1.00 | +0.89 |
| 30 | Sion | +0.81 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | +0.39 |
| 31 | Master Yi | +0.81 | +1.00 | +1.00 | +1.00 | −0.17 | +1.00 | +0.73 |
| 32 | Lulu | +0.81 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | +0.11 |
| 33 | Rumble | +0.81 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | +0.38 |
| 34 | Pantheon | +0.81 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | +0.33 |
| 35 | Rek'Sai | +0.81 | +1.00 | +1.00 | +1.00 | −0.11 | +1.00 | +0.51 |
| 36 | Jax | +0.81 | +1.00 | +1.00 | +1.00 | −0.15 | +1.00 | +0.63 |
| 37 | Milio | +0.81 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.27 |
| 38 | Neeko | +0.81 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.24 |
| 39 | Darius | +0.81 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | +0.30 |
| 40 | Shyvana | +0.81 | +1.00 | +1.00 | +1.00 | −0.19 | +1.00 | +0.67 |
| 41 | Tryndamere | +0.80 | +1.00 | +1.00 | +1.00 | −0.24 | +1.00 | +0.81 |
| 42 | Lee Sin | +0.80 | +1.00 | +1.00 | +1.00 | −0.12 | +1.00 | +0.45 |
| 43 | Mel | +0.80 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | +0.27 |
| 44 | K'Sante | +0.80 | +1.00 | +1.00 | +1.00 | +0.02 | +1.00 | +0.00 |
| 45 | Bel'Veth | +0.80 | +1.00 | +1.00 | +1.00 | −0.31 | +1.00 | +0.94 |
| 46 | Zac | +0.80 | +1.00 | +1.00 | +1.00 | −0.08 | +1.00 | +0.26 |
| 47 | Dr. Mundo | +0.80 | +1.00 | +1.00 | +1.00 | −0.12 | +1.00 | +0.37 |
| 48 | Illaoi | +0.80 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | +0.01 |
| 49 | Irelia | +0.80 | +1.00 | +1.00 | +1.00 | −0.21 | +1.00 | +0.61 |
| 50 | Ivern | +0.80 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | +0.21 |
| 51 | Trundle | +0.80 | +1.00 | +1.00 | +1.00 | −0.28 | +1.00 | +0.82 |
| 52 | Viego | +0.80 | +1.00 | +1.00 | +1.00 | −0.14 | +1.00 | +0.41 |
| 53 | Twisted Fate | +0.80 | +1.00 | +1.00 | +1.00 | +0.05 | +1.00 | −0.18 |
| 54 | Sett | +0.80 | +1.00 | +1.00 | +1.00 | −0.13 | +1.00 | +0.33 |
| 55 | Volibear | +0.80 | +1.00 | +1.00 | +1.00 | −0.22 | +1.00 | +0.58 |
| 56 | Thresh | +0.80 | +1.00 | +1.00 | +1.00 | −0.16 | +1.00 | +0.41 |
| 57 | Braum | +0.80 | +1.00 | +1.00 | +1.00 | −0.10 | +1.00 | +0.20 |
| 58 | Renekton | +0.79 | +1.00 | +1.00 | +1.00 | −0.13 | +1.00 | +0.29 |
| 59 | Camille | +0.79 | +1.00 | +1.00 | +1.00 | −0.17 | +1.00 | +0.40 |
| 60 | Tristana | +0.79 | +1.00 | +1.00 | +1.00 | −0.15 | +1.00 | +0.28 |
| 61 | Garen | +0.79 | +1.00 | +1.00 | +1.00 | −0.19 | +1.00 | +0.37 |
| 62 | Cho'Gath | +0.78 | +1.00 | +1.00 | +1.00 | −0.14 | +1.00 | +0.08 |
| 63 | Yone | +0.78 | +1.00 | +1.00 | +1.00 | −0.21 | +1.00 | +0.23 |
| 64 | Quinn | +0.77 | +1.00 | +1.00 | +1.00 | −0.17 | +1.00 | −0.02 |
| 65 | Zeri | +0.76 | +1.00 | +1.00 | +1.00 | −0.40 | +1.00 | +0.38 |
| 66 | Aatrox | +0.76 | +1.00 | +1.00 | +1.00 | −0.29 | +1.00 | +0.02 |
| 67 | Corki | +0.70 | +1.00 | +1.00 | +0.50 | +0.03 | +1.00 | −0.08 |
| 68 | Elise | +0.68 | +1.00 | +1.00 | +1.00 | −0.05 | −0.14 | +0.11 |
| 69 | Shen | +0.67 | +1.00 | +0.48 | +1.00 | −0.10 | +1.00 | +0.29 |
| 70 | Hwei | +0.64 | +1.00 | +1.00 | +0.08 | +0.01 | +1.00 | +0.35 |
| 71 | Kled | +0.62 | +1.00 | +1.00 | +0.14 | −0.21 | +1.00 | +0.48 |
| 72 | Heimerdinger | +0.61 | +0.94 | +0.94 | +1.00 | +0.08 | −0.84 | +0.24 |
| 73 | Rakan | +0.56 | +1.00 | +1.00 | +0.01 | −0.12 | – | +0.44 |
| 74 | Yunara | +0.44 | +1.00 | +1.00 | −1.00 | +0.16 | +1.00 | +0.29 |
| 75 | Zilean | +0.43 | +1.00 | +1.00 | −0.94 | +0.04 | +1.00 | +0.24 |
| 76 | Orianna | +0.43 | +1.00 | +1.00 | −0.96 | +0.05 | +1.00 | +0.28 |
| 77 | Ambessa | +0.43 | +1.00 | +1.00 | −0.94 | −0.10 | +1.00 | +0.63 |
| 78 | Kindred | +0.43 | +1.00 | +1.00 | −1.00 | +0.07 | +1.00 | +0.34 |
| 79 | Varus | +0.42 | +1.00 | +1.00 | −1.00 | +0.08 | +1.00 | +0.12 |
| 80 | Gnar | +0.41 | +1.00 | +1.00 | −1.00 | −0.01 | +1.00 | +0.31 |
| 81 | Senna | +0.41 | +0.84 | +0.84 | −0.63 | +0.09 | +1.00 | +0.06 |
| 82 | Caitlyn | +0.41 | +1.00 | +1.00 | −0.96 | +0.14 | +1.00 | −0.36 |
| 83 | Akshan | +0.41 | +1.00 | +1.00 | −0.97 | −0.01 | +1.00 | +0.11 |
| 84 | Twitch | +0.41 | +1.00 | +1.00 | −1.00 | +0.05 | +1.00 | −0.00 |
| 85 | Jinx | +0.40 | +1.00 | +1.00 | −0.94 | −0.01 | +1.00 | −0.20 |
| 86 | Graves | +0.36 | +1.00 | +1.00 | −1.00 | +0.30 | – | −0.41 |
| 87 | Ezreal | +0.23 | +0.65 | +0.65 | −1.00 | +0.10 | +0.99 | −0.10 |
| 88 | Miss Fortune | +0.22 | +1.00 | +1.00 | −1.00 | +0.12 | −0.94 | −0.05 |
| 89 | Karma | +0.20 | +0.25 | +0.29 | +0.19 | +0.04 | +0.19 | −0.02 |
| 90 | Annie | +0.13 | +0.15 | +0.21 | +0.08 | +0.04 | +0.27 | −0.12 |
| 91 | Nami | +0.11 | +0.22 | +0.22 | −0.02 | −0.02 | +0.07 | −0.08 |
| 92 | Zoe | +0.10 | +0.09 | +0.23 | +0.06 | −0.04 | +0.09 | +0.18 |
| 93 | Brand | +0.09 | +0.14 | +0.14 | +0.06 | −0.01 | +0.11 | −0.16 |
| 94 | Swain | +0.08 | +0.02 | +0.18 | +0.06 | +0.05 | +0.02 | +0.17 |
| 95 | Ornn | +0.08 | −0.02 | +0.00 | −0.08 | −0.03 | +1.00 | +0.11 |
| 96 | Tahm Kench | +0.07 | +0.01 | +0.01 | −0.07 | −0.15 | +1.00 | −0.00 |
| 97 | Lux | +0.06 | +0.14 | +0.14 | −0.04 | −0.01 | −0.07 | +0.04 |
| 98 | Zyra | +0.03 | +0.06 | +0.07 | −0.04 | −0.06 | +0.07 | +0.00 |
| 99 | Jhin | +0.02 | +0.38 | +0.38 | −1.00 | −0.00 | +0.43 | −0.29 |
| 100 | Diana | −0.01 | −0.79 | +1.00 | −0.79 | −0.07 | +1.00 | +0.20 |
| 101 | Malzahar | −0.02 | +0.13 | +1.00 | −1.00 | +0.04 | −0.93 | −0.31 |
| 102 | Soraka | −0.04 | +0.30 | +0.26 | −0.90 | +0.02 | +0.05 | −0.22 |
| 103 | Syndra | −0.05 | +0.17 | +0.24 | −0.93 | +0.04 | +0.13 | +0.18 |
| 104 | Briar | −0.07 | +0.02 | +0.02 | −1.00 | +0.03 | +1.00 | +0.31 |
| 105 | Anivia | −0.08 | −0.03 | −0.08 | −0.22 | −0.11 | −0.01 | +0.20 |
| 106 | Vi | −0.11 | −1.00 | +1.00 | −1.00 | −0.16 | +1.00 | +0.27 |
| 107 | Maokai | −0.11 | −1.00 | +1.00 | −1.00 | −0.10 | +1.00 | +0.05 |
| 108 | Rammus | −0.16 | −0.93 | −0.95 | +1.00 | −0.20 | +1.00 | +0.75 |
| 109 | Veigar | −0.18 | −0.12 | +0.04 | −0.85 | +0.12 | −0.03 | −0.09 |
| 110 | Morgana | −0.19 | +1.00 | −0.84 | −1.00 | −0.10 | −0.15 | +0.07 |
| 111 | Bard | −0.19 | +0.07 | +0.07 | −1.00 | −0.02 | −0.10 | −0.20 |
| 112 | Smolder | −0.20 | −0.97 | −0.97 | +1.00 | −0.05 | +1.00 | −0.13 |
| 113 | Skarner | −0.21 | −1.00 | −1.00 | +1.00 | −0.15 | +1.00 | +0.31 |
| 114 | Vel'Koz | −0.27 | −0.01 | −0.01 | −1.00 | +0.21 | −0.96 | +0.03 |
| 115 | Lucian | −0.28 | −0.36 | −0.36 | −0.98 | −0.15 | +1.00 | +0.38 |
| 116 | Cassiopeia | −0.41 | −0.12 | −0.49 | −1.00 | +0.14 | −0.75 | −0.12 |
| 117 | Ahri | −0.44 | −0.05 | −0.98 | −0.97 | −0.06 | +0.09 | +0.30 |
| 118 | Fiddlesticks | −0.46 | −0.54 | −0.08 | −1.00 | −0.04 | −1.00 | −0.01 |
| 119 | Renata Glasc | −0.47 | −0.28 | −0.28 | −1.00 | −0.06 | −0.94 | −0.52 |
| 120 | Jarvan IV | −0.58 | −1.00 | −1.00 | −1.00 | −0.09 | +1.00 | +0.61 |
| 121 | Rell | −0.59 | −1.00 | −1.00 | −1.00 | +0.06 | +1.00 | +0.01 |
| 122 | Jayce | −0.59 | −1.00 | −1.00 | −1.00 | −0.07 | +1.00 | +0.40 |
| 123 | Nilah | −0.60 | −0.89 | −0.89 | −1.00 | −0.30 | +1.00 | −0.13 |
| 124 | Sejuani | −0.60 | −1.00 | −1.00 | −1.00 | −0.15 | +1.00 | +0.46 |
| 125 | Alistar | −0.60 | −1.00 | −1.00 | −1.00 | −0.08 | +1.00 | +0.21 |
| 126 | Sylas | −0.60 | −1.00 | −1.00 | −1.00 | −0.01 | +1.00 | +0.01 |
| 127 | Amumu | −0.60 | −0.98 | −0.98 | −1.00 | −0.15 | +1.00 | +0.17 |
| 128 | Kalista | −0.61 | −1.00 | −1.00 | −1.00 | −0.10 | +1.00 | +0.17 |
| 129 | Gragas | −0.61 | −1.00 | −1.00 | −1.00 | −0.09 | +1.00 | +0.06 |
| 130 | Kayn | −0.62 | −1.00 | −1.00 | −1.00 | −0.24 | +1.00 | +0.37 |
| 131 | Kennen | −0.62 | −1.00 | −1.00 | −0.95 | −0.14 | +0.68 | +0.37 |
| 132 | Ekko | −0.63 | −1.00 | −1.00 | −1.00 | −0.20 | +1.00 | −0.03 |
| 133 | Leona | −0.63 | −1.00 | −1.00 | −1.00 | −0.20 | +1.00 | −0.06 |
| 134 | Kai'Sa | −0.63 | −0.99 | −0.99 | −1.00 | −0.33 | +1.00 | +0.22 |
| 135 | Nidalee | −0.63 | −1.00 | −1.00 | −1.00 | −0.03 | +0.72 | −0.05 |
| 136 | Taliyah | −0.72 | −1.00 | −1.00 | −1.00 | +0.02 | −0.19 | −0.14 |
| 137 | Vex | −0.73 | −0.91 | −0.91 | −0.97 | −0.01 | −0.91 | +0.20 |
| 138 | Aurelion Sol | −0.75 | −1.00 | −1.00 | −1.00 | +0.31 | −1.00 | +0.13 |
| 139 | Evelynn | −0.77 | −1.00 | −1.00 | −1.00 | +0.11 | −1.00 | +0.32 |
| 140 | Lissandra | −0.77 | −1.00 | −1.00 | −1.00 | +0.07 | −0.99 | +0.27 |
| 141 | Azir | −0.78 | −1.00 | −1.00 | −1.00 | −0.00 | −0.90 | +0.29 |
| 142 | Yuumi | −0.78 | −1.00 | −1.00 | −1.00 | −0.05 | – | +0.13 |
| 143 | Ziggs | −0.78 | −1.00 | −1.00 | −1.00 | +0.11 | −1.00 | +0.08 |
| 144 | Viktor | −0.79 | −0.97 | −0.97 | −1.00 | +0.02 | −1.00 | −0.02 |
| 145 | Zed | −0.79 | −1.00 | −1.00 | −1.00 | −0.22 | −0.91 | +0.69 |
| 146 | Lillia | −0.79 | −1.00 | −1.00 | −1.00 | −0.13 | – | +0.17 |
| 147 | LeBlanc | −0.79 | −1.00 | −1.00 | −1.00 | −0.06 | −0.92 | +0.15 |
| 148 | Nunu & Willump | −0.80 | −1.00 | −1.00 | −1.00 | −0.05 | −1.00 | +0.17 |
| 149 | Samira | −0.80 | −0.97 | −0.97 | −1.00 | −0.17 | −1.00 | +0.17 |
| 150 | Seraphine | −0.80 | −0.98 | −0.98 | −1.00 | −0.04 | −0.98 | −0.17 |
| 151 | Xerath | −0.80 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −0.12 |
| 152 | Riven | −0.81 | −1.00 | −1.00 | −1.00 | −0.20 | −1.00 | +0.49 |
| 153 | Kassadin | −0.81 | −1.00 | −1.00 | −1.00 | −0.17 | −1.00 | +0.39 |
| 154 | Rengar | −0.81 | −1.00 | −1.00 | −1.00 | −0.14 | −1.00 | +0.25 |
| 155 | Akali | −0.81 | −1.00 | −1.00 | −1.00 | −0.23 | −0.90 | +0.30 |
| 156 | Fizz | −0.81 | −1.00 | −1.00 | −1.00 | −0.22 | −0.99 | +0.40 |
| 157 | Hecarim | −0.81 | −1.00 | −1.00 | −1.00 | −0.26 | −1.00 | +0.51 |
| 158 | Naafiri | −0.81 | −1.00 | −1.00 | −1.00 | −0.21 | −1.00 | +0.35 |
| 159 | Nautilus | −0.82 | −1.00 | −1.00 | −1.00 | −0.12 | −1.00 | +0.06 |
| 160 | Singed | −0.82 | −1.00 | −1.00 | −1.00 | −0.20 | −1.00 | +0.28 |
| 161 | Ryze | −0.82 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.49 |
| 162 | Blitzcrank | −0.82 | −1.00 | −1.00 | −1.00 | −0.15 | −1.00 | +0.01 |
| 163 | Karthus | −0.82 | −1.00 | −1.00 | −1.00 | −0.12 | −1.00 | −0.11 |
| 164 | Locke | −0.82 | −1.00 | −1.00 | −1.00 | −0.20 | −0.96 | +0.06 |
| 165 | Galio | −0.83 | −1.00 | −1.00 | −1.00 | −0.26 | −1.00 | +0.23 |
| 166 | Kha'Zix | −0.83 | −1.00 | −1.00 | −1.00 | −0.30 | −1.00 | +0.33 |
| 167 | Shaco | −0.83 | −1.00 | −1.00 | −1.00 | −0.21 | −1.00 | +0.00 |
| 168 | Katarina | −0.83 | −1.00 | −1.00 | −1.00 | −0.32 | −1.00 | +0.33 |
| 169 | Pyke | −0.83 | −1.00 | −1.00 | −1.00 | −0.30 | −1.00 | +0.26 |
| 170 | Talon | −0.84 | −1.00 | −1.00 | −1.00 | −0.32 | −1.00 | +0.20 |
| 171 | Vladimir | −0.84 | −1.00 | −1.00 | −1.00 | −0.28 | −1.00 | +0.04 |
| 172 | Qiyana | −0.84 | −1.00 | −1.00 | −1.00 | −0.42 | −1.00 | +0.39 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Urgot's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Urgot's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Urgot` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Morgana (net +1.28)

- **0.80** cc immunity: Black Shield makes Morgana immune to Urgot's Fear Beyond Death (fear, slow, suppression). Immune for 5 s, long enough to use ahead of Fear Beyond Death. (Morgana E Black Shield → Urgot R Fear Beyond Death)
- **0.79** cc immunity: Black Shield makes Morgana immune to Urgot's Disdain (airborne, stun). Immune for 5 s, long enough to use ahead of Disdain. (Morgana E Black Shield → Urgot E Disdain)
- **0.08** cc immunity: Black Shield makes Morgana immune to Urgot's Corrosive Charge (slow). Immune for 5 s, long enough to use ahead of Corrosive Charge. (Morgana E Black Shield → Urgot Q Corrosive Charge)

#### 2. Fiora (net +1.23)

- **0.90** parry: Riposte parries Urgot's Fear Beyond Death and stuns back. Parry for 0.75 s; Fear Beyond Death takes 1.28 s to land, enough to react. Negating Fear Beyond Death's immobilizing effect turns Riposte's slow into a stun (2 s). (Fiora W Riposte → Urgot R Fear Beyond Death)
- **0.89** parry: Riposte parries Urgot's Disdain and stuns back. Parry for 0.75 s; Disdain takes 0.85 s to land, enough to react. Negating Disdain's immobilizing effect turns Riposte's slow into a stun (2 s). (Fiora W Riposte → Urgot E Disdain)
- **0.06** attack speed slow: Riposte cuts Urgot's attack speed by 25% for 2 s. 2 s on a 16 s cooldown. (Fiora W Riposte → Urgot basic attacks)
- Watch out: Urgot's basic attacks reach 200 units farther than Fiora's (350 vs 150 attack range).

#### 3. Fizz (net +1.19)

- **0.85** untargetable: Playful makes Fizz untargetable, dodging Urgot's Disdain. Untargetable for 0.75 s; Disdain takes 0.85 s to land, enough to react. (Fizz E Playful → Urgot E Disdain)
- **0.80** untargetable: Playful makes Fizz untargetable, dodging Urgot's Fear Beyond Death. Untargetable for 0.75 s; Fear Beyond Death takes 1.28 s to land, enough to react. (Fizz E Playful → Urgot R Fear Beyond Death)
- Watch out: Urgot's basic attacks reach 175 units farther than Fizz's (350 vs 175 attack range).

#### 4. Udyr (net +1.13)

- **0.85** cc immunity: Blazing Stampede makes Udyr immune to Urgot's Disdain (airborne, stun). Immune for 1.5 s, long enough to use ahead of Disdain. (Udyr E Blazing Stampede → Urgot E Disdain)
- **0.80** cc immunity: Blazing Stampede makes Udyr immune to Urgot's Fear Beyond Death (fear, slow, suppression). Immune for 1.5 s, long enough to use ahead of Fear Beyond Death. (Udyr E Blazing Stampede → Urgot R Fear Beyond Death)
- **0.11** cc immunity: Blazing Stampede makes Udyr immune to Urgot's Corrosive Charge (slow). Immune for 1.5 s, long enough to use ahead of Corrosive Charge. (Udyr E Blazing Stampede → Urgot Q Corrosive Charge)
- Watch out: Urgot's basic attacks reach 225 units farther than Udyr's (350 vs 125 attack range).

#### 5. Vladimir (net +1.13)

- **0.80** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Urgot's Fear Beyond Death. Untargetable for 2 s, long enough to use ahead of Fear Beyond Death. (Vladimir W Sanguine Pool → Urgot R Fear Beyond Death)
- **0.79** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Urgot's Disdain. Untargetable for 2 s, long enough to use ahead of Disdain. (Vladimir W Sanguine Pool → Urgot E Disdain)
- **0.05** range: Vladimir's basic attacks reach 100 units farther than Urgot's (450 vs 350 attack range). Urgot closes the gap with Disdain. (Vladimir basic attacks → Urgot basic attacks)
- Watch out: Disdain's airborne interrupts Vladimir's Tides of Blood (charge-up).

#### 6. Mel (net +1.13)

- **0.80** projectile block: Rebuttal blocks Urgot's Fear Beyond Death, a projectile. Rebuttal for ?; Fear Beyond Death takes 1.28 s to land, enough to react. (Mel W Rebuttal → Urgot R Fear Beyond Death)
- **0.27** projectile block: Rebuttal blocks Urgot's Corrosive Charge, a projectile. Rebuttal for ?; Corrosive Charge takes 0.25 s to land, enough to react. (Mel W Rebuttal → Urgot Q Corrosive Charge)
- **0.21** projectile block: Rebuttal blocks Urgot's basic attacks, which are projectiles. Rebuttal lasts ? on a 24 s cooldown. (Mel W Rebuttal → Urgot basic attacks)

#### 7. Samira (net +1.13)

- **0.80** projectile block: Blade Whirl blocks Urgot's Fear Beyond Death, a projectile. Blade Whirl for 0.75 s; Fear Beyond Death takes 1.28 s to land, enough to react. (Samira W Blade Whirl → Urgot R Fear Beyond Death)
- **0.28** projectile block: Blade Whirl blocks Urgot's Corrosive Charge, a projectile. Blade Whirl for 0.75 s; Corrosive Charge takes 0.25 s to land, enough to react. (Samira W Blade Whirl → Urgot Q Corrosive Charge)
- **0.22** projectile block: Blade Whirl blocks Urgot's basic attacks, which are projectiles. Blade Whirl lasts 0.75 s on a 22 s cooldown. (Samira W Blade Whirl → Urgot basic attacks)

#### 8. Sivir (net +1.13)

- **0.74** spell shield: Spell Shield's spell shield blocks Urgot's Disdain. Spell shield for 1.5 s, long enough to use ahead of Disdain. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Urgot E Disdain)
- **0.40** spell shield: Spell Shield's spell shield blocks part of Urgot's Fear Beyond Death. Spell shield for 1.5 s, long enough to use ahead of Fear Beyond Death. A spell shield blocks only the first enemy ability that reaches it. Spell shield will not block the recast's chains. (Sivir E Spell Shield → Urgot R Fear Beyond Death)
- **0.19** range: Sivir's basic attacks reach 150 units farther than Urgot's (500 vs 350 attack range). Urgot closes the gap with Disdain. (Sivir basic attacks → Urgot basic attacks)

#### 9. Lissandra (net +1.12)

- **0.74** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Urgot's Fear Beyond Death. Untargetable for 2.5 s, long enough to use ahead of Fear Beyond Death. (Lissandra R Frozen Tomb → Urgot R Fear Beyond Death)
- **0.43** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Urgot's Disdain. Untargetable for 2.5 s, long enough to use ahead of Disdain. (Lissandra R Frozen Tomb → Urgot E Disdain)
- **0.21** dash stop: Frozen Tomb's knockdown can stop Urgot's Disdain mid-dash. Must land during the dash. Fails if the dashing unit is crowd control immune, displacement immune, untargetable or spell shielded. (Lissandra R Frozen Tomb → Urgot E Disdain)

#### 10. Maokai (net +1.10)

- **0.85** untargetable: Twisted Advance makes Maokai untargetable, dodging Urgot's Disdain. Untargetable for 1.4 s; Disdain takes 0.85 s to land, enough to react. (Maokai W Twisted Advance → Urgot E Disdain)
- **0.80** untargetable: Twisted Advance makes Maokai untargetable, dodging Urgot's Fear Beyond Death. Untargetable for 1.4 s; Fear Beyond Death takes 1.28 s to land, enough to react. (Maokai W Twisted Advance → Urgot R Fear Beyond Death)
- Watch out: Urgot's basic attacks reach 225 units farther than Maokai's (350 vs 125 attack range).

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Morgana | +1.28 | 1.28 | 0.00 |  |
| 2 | Fiora | +1.23 | 1.36 | 0.13 |  |
| 3 | Fizz | +1.19 | 1.25 | 0.06 |  |
| 4 | Udyr | +1.13 | 1.28 | 0.15 |  |
| 5 | Vladimir | +1.13 | 1.25 | 0.12 |  |
| 6 | Mel | +1.13 | 1.13 | 0.00 | projectile block (Rebuttal) |
| 7 | Samira | +1.13 | 1.13 | 0.00 | projectile block (Blade Whirl) |
| 8 | Sivir | +1.13 | 1.13 | 0.00 |  |
| 9 | Lissandra | +1.12 | 1.12 | 0.00 |  |
| 10 | Maokai | +1.10 | 1.25 | 0.15 |  |
| 11 | Bard | +1.10 | 1.10 | 0.00 |  |
| 12 | Gwen | +1.04 | 1.17 | 0.13 |  |
| 13 | Xayah | +1.03 | 1.03 | 0.00 |  |
| 14 | Braum | +1.00 | 1.15 | 0.15 | projectile block (Unbreakable), projectile block (Unbreakable) |
| 15 | Nocturne | +0.99 | 1.14 | 0.15 |  |
| 16 | Yasuo | +0.98 | 1.06 | 0.08 | projectile block (Wind Wall) |
| 17 | Master Yi | +0.95 | 1.37 | 0.42 |  |
| 18 | Rek'Sai | +0.90 | 0.98 | 0.08 |  |
| 19 | Zaahen | +0.89 | 0.97 | 0.08 |  |
| 20 | Aurora | +0.88 | 1.03 | 0.15 |  |
| 21 | Milio | +0.88 | 0.88 | 0.00 |  |
| 22 | Camille | +0.84 | 0.92 | 0.08 |  |
| 23 | Kled | +0.81 | 0.84 | 0.03 |  |
| 24 | Kalista | +0.79 | 0.79 | 0.00 |  |
| 25 | Evelynn | +0.78 | 0.96 | 0.18 |  |
| 26 | Zed | +0.77 | 0.87 | 0.10 |  |
| 27 | Kayle | +0.73 | 0.73 | 0.00 |  |
| 28 | Gangplank | +0.72 | 1.02 | 0.30 |  |
| 29 | Olaf | +0.67 | 0.97 | 0.30 |  |
| 30 | Shaco | +0.66 | 0.96 | 0.30 |  |
| 31 | Alistar | +0.62 | 0.77 | 0.15 |  |
| 32 | Sion | +0.61 | 1.04 | 0.43 |  |
| 33 | Vex | +0.61 | 0.61 | 0.00 |  |
| 34 | Rengar | +0.58 | 1.02 | 0.44 |  |
| 35 | Viktor | +0.57 | 0.57 | 0.00 | dash stop (Gravity Field) |
| 36 | Yuumi | +0.56 | 1.33 | 0.77 |  |
| 37 | Jinx | +0.56 | 0.56 | 0.00 | dash stop (Flame Chompers!) |
| 38 | Veigar | +0.55 | 0.55 | 0.00 | dash stop (Event Horizon) |
| 39 | Ahri | +0.54 | 0.54 | 0.00 | dash stop (Charm) |
| 40 | Hwei | +0.54 | 0.54 | 0.00 | dash stop (Grim Visage) |
| 41 | Cassiopeia | +0.51 | 0.51 | 0.00 | grounding (Miasma) |
| 42 | Lulu | +0.43 | 0.43 | 0.00 |  |
| 43 | Teemo | +0.41 | 0.49 | 0.08 |  |
| 44 | Mordekaiser | +0.32 | 0.55 | 0.23 |  |
| 45 | Xin Zhao | +0.32 | 0.44 | 0.12 |  |
| 46 | Tristana | +0.32 | 0.32 | 0.00 |  |
| 47 | Garen | +0.31 | 0.54 | 0.23 |  |
| 48 | Aphelios | +0.30 | 0.30 | 0.00 |  |
| 49 | Nilah | +0.28 | 0.36 | 0.08 |  |
| 50 | Jax | +0.24 | 0.39 | 0.15 |  |
| 51 | Yone | +0.24 | 0.30 | 0.06 |  |
| 52 | Ashe | +0.22 | 0.22 | 0.00 |  |
| 53 | Zeri | +0.22 | 0.22 | 0.00 |  |
| 54 | Heimerdinger | +0.21 | 0.21 | 0.00 |  |
| 55 | Sona | +0.21 | 0.21 | 0.00 |  |
| 56 | Yunara | +0.20 | 0.20 | 0.00 |  |
| 57 | Kindred | +0.19 | 0.19 | 0.00 |  |
| 58 | Renata Glasc | +0.19 | 0.19 | 0.00 |  |
| 59 | Draven | +0.18 | 0.18 | 0.00 |  |
| 60 | Corki | +0.16 | 0.16 | 0.00 |  |
| 61 | Elise | +0.16 | 0.16 | 0.00 |  |
| 62 | Ezreal | +0.16 | 0.16 | 0.00 |  |
| 63 | Smolder | +0.16 | 0.16 | 0.00 |  |
| 64 | Zilean | +0.16 | 0.16 | 0.00 |  |
| 65 | Zoe | +0.16 | 0.16 | 0.00 |  |
| 66 | Anivia | +0.15 | 0.15 | 0.00 |  |
| 67 | Annie | +0.15 | 0.15 | 0.00 |  |
| 68 | Malzahar | +0.14 | 0.94 | 0.80 |  |
| 69 | Gnar | +0.14 | 0.14 | 0.00 |  |
| 70 | Kennen | +0.14 | 0.14 | 0.00 |  |
| 71 | Lux | +0.14 | 0.14 | 0.00 |  |
| 72 | Azir | +0.13 | 0.13 | 0.00 |  |
| 73 | Nidalee | +0.13 | 0.13 | 0.00 |  |
| 74 | Seraphine | +0.13 | 0.13 | 0.00 |  |
| 75 | Soraka | +0.13 | 0.13 | 0.00 |  |
| 76 | Ziggs | +0.13 | 0.13 | 0.00 |  |
| 77 | Zyra | +0.13 | 0.13 | 0.00 |  |
| 78 | Singed | +0.12 | 0.42 | 0.30 | grounding (Mega Adhesive) |
| 79 | Malphite | +0.12 | 0.27 | 0.15 |  |
| 80 | Jayce | +0.12 | 0.12 | 0.00 |  |
| 81 | Orianna | +0.12 | 0.12 | 0.00 |  |
| 82 | K'Sante | +0.11 | 0.18 | 0.07 |  |
| 83 | Brand | +0.11 | 0.11 | 0.00 |  |
| 84 | Kog'Maw | +0.11 | 0.11 | 0.00 |  |
| 85 | Nami | +0.11 | 0.11 | 0.00 |  |
| 86 | Syndra | +0.11 | 0.11 | 0.00 |  |
| 87 | Twitch | +0.10 | 0.21 | 0.11 |  |
| 88 | Karma | +0.10 | 0.10 | 0.00 |  |
| 89 | Senna | +0.09 | 0.20 | 0.11 |  |
| 90 | Swain | +0.09 | 0.09 | 0.00 |  |
| 91 | Vayne | +0.07 | 0.21 | 0.14 |  |
| 92 | Amumu | +0.06 | 0.21 | 0.15 |  |
| 93 | Kai'Sa | +0.06 | 0.17 | 0.11 |  |
| 94 | Graves | +0.06 | 0.06 | 0.00 |  |
| 95 | Thresh | +0.06 | 0.06 | 0.00 |  |
| 96 | Jarvan IV | +0.03 | 0.09 | 0.06 |  |
| 97 | LeBlanc | +0.02 | 0.10 | 0.08 |  |
| 98 | Hecarim | +0.01 | 0.09 | 0.08 |  |
| 99 | Ornn | +0.01 | 0.09 | 0.08 |  |
| 100 | Neeko | 0.00 | 0.11 | 0.11 |  |
| 101 | Volibear | 0.00 | 0.09 | 0.09 |  |
| 102 | Lillia | 0.00 | 0.00 | 0.00 |  |
| 103 | Rakan | 0.00 | 0.00 | 0.00 |  |
| 104 | Poppy | -0.01 | 0.54 | 0.55 | dash stop (Steadfast Presence) |
| 105 | Varus | -0.01 | 0.15 | 0.16 |  |
| 106 | Kayn | -0.02 | 0.96 | 0.98 |  |
| 107 | Aurelion Sol | -0.02 | 0.11 | 0.13 |  |
| 108 | Nasus | -0.03 | 0.27 | 0.30 |  |
| 109 | Shyvana | -0.04 | 0.09 | 0.13 |  |
| 110 | Illaoi | -0.06 | 0.09 | 0.15 |  |
| 111 | Sett | -0.06 | 0.09 | 0.15 |  |
| 112 | Sylas | -0.06 | 0.00 | 0.06 |  |
| 113 | Briar | -0.08 | 0.00 | 0.08 |  |
| 114 | Rell | -0.08 | 0.00 | 0.08 |  |
| 115 | Bel'Veth | -0.09 | 0.00 | 0.09 |  |
| 116 | Ambessa | -0.10 | 0.00 | 0.10 |  |
| 117 | Ekko | -0.10 | 0.00 | 0.10 |  |
| 118 | Irelia | -0.10 | 0.00 | 0.10 |  |
| 119 | Lee Sin | -0.10 | 0.00 | 0.10 |  |
| 120 | Riven | -0.10 | 0.00 | 0.10 |  |
| 121 | Ivern | -0.12 | 0.07 | 0.19 |  |
| 122 | Aatrox | -0.12 | 0.00 | 0.12 |  |
| 123 | Nautilus | -0.12 | 0.00 | 0.12 |  |
| 124 | Tryndamere | -0.12 | 0.00 | 0.12 |  |
| 125 | Diana | -0.13 | 0.00 | 0.13 |  |
| 126 | Kassadin | -0.13 | 0.00 | 0.13 |  |
| 127 | Sejuani | -0.13 | 0.00 | 0.13 |  |
| 128 | Quinn | -0.14 | 0.17 | 0.31 |  |
| 129 | Skarner | -0.14 | 0.13 | 0.27 |  |
| 130 | Warwick | -0.15 | 1.17 | 1.32 |  |
| 131 | Leona | -0.15 | 0.00 | 0.15 |  |
| 132 | Locke | -0.15 | 0.00 | 0.15 |  |
| 133 | Renekton | -0.15 | 0.00 | 0.15 |  |
| 134 | Akali | -0.21 | 0.00 | 0.21 |  |
| 135 | Darius | -0.23 | 0.00 | 0.23 |  |
| 136 | Trundle | -0.23 | 0.00 | 0.23 |  |
| 137 | Yorick | -0.23 | 0.00 | 0.23 |  |
| 138 | Talon | -0.24 | 0.00 | 0.24 |  |
| 139 | Rammus | -0.27 | 0.27 | 0.54 |  |
| 140 | Qiyana | -0.27 | 0.00 | 0.27 |  |
| 141 | Taric | -0.27 | 0.00 | 0.27 |  |
| 142 | Wukong | -0.28 | 0.00 | 0.28 |  |
| 143 | Caitlyn | -0.29 | 0.27 | 0.56 |  |
| 144 | Blitzcrank | -0.30 | 0.00 | 0.30 |  |
| 145 | Cho'Gath | -0.30 | 0.00 | 0.30 |  |
| 146 | Dr. Mundo | -0.30 | 0.00 | 0.30 |  |
| 147 | Rumble | -0.30 | 0.00 | 0.30 |  |
| 148 | Zac | -0.32 | 0.43 | 0.75 | dash stop (Stretching Strikes) |
| 149 | Viego | -0.33 | 0.09 | 0.42 |  |
| 150 | Kha'Zix | -0.36 | 0.00 | 0.36 |  |
| 151 | Pyke | -0.37 | 0.00 | 0.37 |  |
| 152 | Gragas | -0.39 | 0.00 | 0.39 |  |
| 153 | Miss Fortune | -0.40 | 0.16 | 0.56 |  |
| 154 | Lucian | -0.42 | 0.14 | 0.56 |  |
| 155 | Jhin | -0.43 | 0.13 | 0.56 |  |
| 156 | Vel'Koz | -0.44 | 0.12 | 0.56 |  |
| 157 | Pantheon | -0.46 | 0.59 | 1.05 |  |
| 158 | Akshan | -0.49 | 0.14 | 0.63 |  |
| 159 | Xerath | -0.50 | 0.12 | 0.62 |  |
| 160 | Karthus | -0.50 | 0.06 | 0.56 |  |
| 161 | Twisted Fate | -0.51 | 0.19 | 0.70 |  |
| 162 | Vi | -0.57 | 0.09 | 0.66 |  |
| 163 | Ryze | -0.58 | 0.12 | 0.70 |  |
| 164 | Shen | -0.62 | 0.38 | 1.00 |  |
| 165 | Janna | -0.62 | 0.18 | 0.80 |  |
| 166 | Katarina | -0.65 | 0.00 | 0.65 |  |
| 167 | Fiddlesticks | -0.77 | 0.07 | 0.84 |  |
| 168 | Taliyah | -0.84 | 0.12 | 0.96 |  |
| 169 | Nunu & Willump | -0.88 | 0.28 | 1.16 |  |
| 170 | Tahm Kench | -0.89 | 0.00 | 0.89 |  |
| 171 | Naafiri | -0.98 | 0.00 | 0.98 |  |
| 172 | Galio | -1.22 | 0.00 | 1.22 |  |

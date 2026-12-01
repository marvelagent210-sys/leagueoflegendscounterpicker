# Counters to Miss Fortune (patch 26.21)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Miss Fortune: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Miss Fortune wins every time) to +1 (the champion does). Run `npm run duel -- <champion> MissFortune --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Diana | +0.84 | +1.00 | +1.00 | +1.00 | +0.15 | +1.00 | +0.40 |
| 2 | Kled | +0.84 | +1.00 | +1.00 | +1.00 | +0.10 | +1.00 | +0.55 |
| 3 | K'Sante | +0.83 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.79 |
| 4 | Udyr | +0.83 | +1.00 | +1.00 | +1.00 | −0.10 | +1.00 | +0.95 |
| 5 | Master Yi | +0.83 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | +0.85 |
| 6 | Camille | +0.83 | +1.00 | +1.00 | +1.00 | +0.02 | +1.00 | +0.56 |
| 7 | Poppy | +0.83 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | +0.51 |
| 8 | Jax | +0.83 | +1.00 | +1.00 | +1.00 | +0.07 | +1.00 | +0.39 |
| 9 | Yorick | +0.83 | +1.00 | +1.00 | +1.00 | −0.12 | +1.00 | +0.94 |
| 10 | Malphite | +0.82 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | +0.69 |
| 11 | Tryndamere | +0.82 | +1.00 | +1.00 | +1.00 | −0.15 | +1.00 | +0.85 |
| 12 | Nasus | +0.82 | +1.00 | +1.00 | +1.00 | −0.12 | +1.00 | +0.72 |
| 13 | Volibear | +0.82 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | +0.62 |
| 14 | Shen | +0.82 | +1.00 | +1.00 | +1.00 | −0.00 | +1.00 | +0.34 |
| 15 | Vayne | +0.82 | +1.00 | +1.00 | +1.00 | −0.02 | – | +0.76 |
| 16 | Yasuo | +0.81 | +0.99 | +0.90 | +1.00 | −0.00 | +0.99 | +0.90 |
| 17 | Amumu | +0.81 | +1.00 | +1.00 | +1.00 | −0.05 | +0.98 | +0.46 |
| 18 | Zac | +0.81 | +1.00 | +1.00 | +1.00 | +0.09 | +1.00 | −0.07 |
| 19 | Sion | +0.81 | +1.00 | +1.00 | +1.00 | −0.14 | +1.00 | +0.63 |
| 20 | Sejuani | +0.81 | +1.00 | +1.00 | +1.00 | −0.12 | +1.00 | +0.49 |
| 21 | Dr. Mundo | +0.81 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | +0.40 |
| 22 | Tristana | +0.81 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.26 |
| 23 | Shyvana | +0.80 | +1.00 | +1.00 | +1.00 | −0.17 | +1.00 | +0.59 |
| 24 | Zaahen | +0.80 | +1.00 | +1.00 | +1.00 | −0.22 | +1.00 | +0.69 |
| 25 | Azir | +0.80 | +1.00 | +1.00 | +1.00 | +0.00 | – | +0.39 |
| 26 | Nocturne | +0.80 | +1.00 | +1.00 | +1.00 | −0.21 | +1.00 | +0.57 |
| 27 | Trundle | +0.80 | +1.00 | +1.00 | +1.00 | −0.26 | +1.00 | +0.67 |
| 28 | Fizz | +0.79 | +1.00 | +1.00 | +1.00 | −0.18 | +1.00 | +0.40 |
| 29 | Rammus | +0.79 | +1.00 | +1.00 | +1.00 | −0.19 | +1.00 | +0.36 |
| 30 | Tahm Kench | +0.79 | +1.00 | +1.00 | +0.99 | −0.07 | +0.99 | +0.07 |
| 31 | Renekton | +0.79 | +1.00 | +1.00 | +1.00 | −0.17 | +1.00 | +0.24 |
| 32 | Sett | +0.78 | +1.00 | +1.00 | +1.00 | −0.24 | +1.00 | +0.39 |
| 33 | Kayle | +0.78 | +1.00 | +1.00 | +1.00 | +0.10 | – | −0.29 |
| 34 | Ornn | +0.78 | +1.00 | +1.00 | +0.95 | −0.09 | +1.00 | −0.00 |
| 35 | Kog'Maw | +0.77 | +1.00 | +1.00 | +1.00 | −0.07 | – | +0.13 |
| 36 | Anivia | +0.77 | +1.00 | +1.00 | +1.00 | −0.15 | – | +0.36 |
| 37 | Fiora | +0.77 | +1.00 | +1.00 | +1.00 | −0.39 | +1.00 | +0.56 |
| 38 | Cho'Gath | +0.77 | +1.00 | +1.00 | +1.00 | −0.18 | +1.00 | −0.09 |
| 39 | Jhin | +0.77 | +1.00 | +1.00 | +1.00 | +0.00 | – | −0.23 |
| 40 | Yone | +0.76 | +1.00 | +1.00 | +1.00 | −0.35 | +1.00 | +0.23 |
| 41 | Warwick | +0.74 | +1.00 | +1.00 | +1.00 | −0.57 | +1.00 | +0.51 |
| 42 | Taric | +0.68 | +1.00 | +1.00 | +0.54 | +0.04 | +0.57 | +0.20 |
| 43 | Kayn | +0.61 | +1.00 | +0.25 | +1.00 | −0.13 | +1.00 | +0.44 |
| 44 | Vi | +0.57 | +1.00 | +0.00 | +1.00 | −0.04 | +1.00 | +0.41 |
| 45 | Rell | +0.56 | +1.00 | +0.00 | +1.00 | +0.10 | +1.00 | −0.11 |
| 46 | Irelia | +0.53 | +1.00 | −0.13 | +1.00 | −0.01 | +1.00 | +0.22 |
| 47 | Orianna | +0.52 | +1.00 | +0.00 | +1.00 | +0.01 | – | +0.38 |
| 48 | Xayah | +0.52 | +1.00 | +0.00 | +1.00 | −0.00 | – | +0.38 |
| 49 | Rengar | +0.48 | +1.00 | +1.00 | −1.00 | +0.42 | +1.00 | +0.37 |
| 50 | Zed | +0.44 | +1.00 | −0.50 | +1.00 | −0.21 | +1.00 | +0.92 |
| 51 | Mordekaiser | +0.36 | +0.41 | −0.15 | +1.00 | −0.20 | +0.99 | +0.52 |
| 52 | Braum | +0.35 | +0.54 | −0.35 | +1.00 | −0.04 | +1.00 | +0.18 |
| 53 | Xin Zhao | +0.33 | +1.00 | −1.00 | +1.00 | +0.07 | +1.00 | +0.41 |
| 54 | Riven | +0.32 | +1.00 | −1.00 | +1.00 | −0.05 | +1.00 | +0.52 |
| 55 | Heimerdinger | +0.30 | −1.00 | +1.00 | +1.00 | +0.01 | +1.00 | −0.04 |
| 56 | Kassadin | +0.30 | +1.00 | −1.00 | +1.00 | −0.21 | +1.00 | +0.57 |
| 57 | Lee Sin | +0.30 | −1.00 | +1.00 | +1.00 | −0.10 | +1.00 | +0.21 |
| 58 | Maokai | +0.29 | +1.00 | −1.00 | +1.00 | −0.02 | +1.00 | −0.06 |
| 59 | Rek'Sai | +0.28 | +1.00 | −1.00 | +1.00 | −0.12 | +1.00 | +0.03 |
| 60 | Darius | +0.28 | +1.00 | −1.00 | +1.00 | −0.28 | +1.00 | +0.34 |
| 61 | Wukong | +0.26 | +1.00 | −1.00 | +1.00 | −0.37 | +1.00 | +0.39 |
| 62 | Nautilus | +0.26 | +1.00 | −1.00 | +1.00 | +0.08 | +0.34 | +0.26 |
| 63 | Ambessa | +0.24 | −1.00 | +1.00 | +1.00 | −0.57 | +1.00 | +0.60 |
| 64 | Swain | +0.20 | +0.90 | −1.00 | +1.00 | +0.10 | – | −0.22 |
| 65 | Ashe | +0.17 | −0.18 | −0.18 | +1.00 | +0.02 | – | +0.75 |
| 66 | Lulu | +0.16 | +0.81 | −1.00 | +1.00 | +0.01 | – | −0.15 |
| 67 | Jarvan IV | +0.16 | +1.00 | −1.00 | +0.00 | +0.13 | +1.00 | +0.73 |
| 68 | Jayce | +0.14 | +1.00 | −1.00 | +1.00 | +0.04 | −1.00 | +0.63 |
| 69 | Gnar | +0.09 | +1.00 | −1.00 | +1.00 | −0.09 | −1.00 | −0.03 |
| 70 | Akali | +0.05 | +0.24 | −0.95 | +1.00 | −0.06 | +0.25 | +0.29 |
| 71 | Ekko | +0.05 | +1.00 | −1.00 | +1.00 | −0.20 | −1.00 | −0.33 |
| 72 | Garen | −0.04 | +0.00 | +1.00 | −1.00 | +0.02 | −1.00 | +0.10 |
| 73 | Hecarim | −0.09 | +1.00 | −1.00 | −1.00 | −0.11 | +1.00 | +0.63 |
| 74 | Brand | −0.15 | −0.60 | −0.80 | +1.00 | −0.06 | +0.22 | −0.23 |
| 75 | Naafiri | −0.18 | −1.00 | −1.00 | +1.00 | −0.03 | +1.00 | +0.39 |
| 76 | Gragas | −0.19 | −1.00 | −1.00 | +1.00 | −0.05 | +1.00 | +0.29 |
| 77 | Rumble | −0.20 | −1.00 | −1.00 | +1.00 | −0.13 | +1.00 | +0.39 |
| 78 | Kalista | −0.20 | −0.50 | −1.00 | +1.00 | −0.09 | – | +0.14 |
| 79 | Viego | −0.20 | −1.00 | −1.00 | +1.00 | −0.19 | +1.00 | +0.50 |
| 80 | Rakan | −0.21 | −1.00 | −1.00 | +1.00 | −0.24 | +1.00 | +0.59 |
| 81 | Leona | −0.21 | −1.00 | −1.00 | +1.00 | −0.05 | +0.88 | +0.25 |
| 82 | Gangplank | −0.21 | −1.00 | −1.00 | +1.00 | −0.02 | +1.00 | −0.17 |
| 83 | Urgot | −0.22 | −1.00 | −1.00 | +0.96 | −0.07 | +0.96 | +0.07 |
| 84 | Pantheon | −0.22 | −1.00 | −1.00 | +1.00 | −0.22 | +1.00 | +0.22 |
| 85 | Gwen | −0.23 | −1.00 | −1.00 | +1.00 | −0.43 | +1.00 | +0.60 |
| 86 | Olaf | −0.25 | −1.00 | −1.00 | +1.00 | −0.30 | +1.00 | −0.12 |
| 87 | Illaoi | −0.27 | −1.00 | −0.57 | +1.00 | −0.21 | −0.39 | −0.15 |
| 88 | Kennen | −0.30 | −1.00 | −1.00 | +1.00 | −0.01 | – | +0.55 |
| 89 | Aphelios | −0.33 | −1.00 | −1.00 | +1.00 | −0.03 | – | +0.15 |
| 90 | Lucian | −0.33 | −1.00 | −1.00 | +1.00 | −0.08 | – | +0.28 |
| 91 | Milio | −0.33 | −1.00 | −1.00 | +1.00 | +0.13 | – | −0.33 |
| 92 | Corki | −0.33 | −1.00 | −1.00 | +1.00 | +0.02 | – | −0.04 |
| 93 | Cassiopeia | −0.34 | −1.00 | −1.00 | +1.00 | −0.02 | – | −0.02 |
| 94 | Varus | −0.34 | −1.00 | −1.00 | +1.00 | +0.01 | – | −0.11 |
| 95 | Elise | −0.34 | −1.00 | −1.00 | +1.00 | −0.03 | – | −0.06 |
| 96 | Malzahar | −0.34 | −1.00 | −1.00 | +1.00 | −0.02 | – | −0.10 |
| 97 | Kindred | −0.35 | −1.00 | −1.00 | +1.00 | −0.10 | – | +0.06 |
| 98 | Samira | −0.35 | −1.00 | −1.00 | +1.00 | −0.02 | – | −0.20 |
| 99 | Hwei | −0.35 | −1.00 | −1.00 | +0.98 | −0.03 | – | −0.10 |
| 100 | Vel'Koz | −0.35 | −1.00 | −1.00 | +1.00 | +0.27 | −1.00 | +0.11 |
| 101 | Twisted Fate | −0.36 | −1.00 | −1.00 | +1.00 | −0.07 | – | −0.21 |
| 102 | Bard | −0.37 | −1.00 | −1.00 | +0.98 | −0.14 | – | −0.17 |
| 103 | Skarner | −0.38 | −1.00 | −1.00 | +1.00 | +0.14 | −1.00 | +0.08 |
| 104 | Kai'Sa | −0.38 | −1.00 | −1.00 | +1.00 | −0.15 | – | −0.42 |
| 105 | Ivern | −0.40 | −1.00 | −1.00 | +1.00 | −0.28 | – | −0.37 |
| 106 | Bel'Veth | −0.41 | −1.00 | −1.00 | +1.00 | −0.07 | −1.00 | −0.04 |
| 107 | Graves | −0.42 | −1.00 | −1.00 | +1.00 | −0.03 | −1.00 | −0.30 |
| 108 | Neeko | −0.42 | −1.00 | −1.00 | +1.00 | −0.07 | −1.00 | −0.24 |
| 109 | Locke | −0.42 | −1.00 | −1.00 | −0.05 | −0.13 | +0.93 | +0.22 |
| 110 | Caitlyn | −0.43 | −1.00 | −0.17 | −1.00 | −0.03 | +0.79 | −0.30 |
| 111 | Briar | −0.46 | −1.00 | −1.00 | +1.00 | −0.42 | −1.00 | +0.09 |
| 112 | Teemo | −0.48 | +0.00 | −1.00 | −1.00 | +0.01 | – | +0.27 |
| 113 | Nilah | −0.49 | −1.00 | −1.00 | +0.50 | −0.02 | −1.00 | +0.23 |
| 114 | Zilean | −0.57 | −1.00 | −1.00 | +0.00 | −0.07 | – | −0.07 |
| 115 | Jinx | −0.60 | −0.67 | −0.67 | −1.00 | +0.06 | – | −0.35 |
| 116 | Karthus | −0.60 | −1.00 | −1.00 | +0.00 | −0.00 | −1.00 | −0.08 |
| 117 | Alistar | −0.61 | −1.00 | −1.00 | −1.00 | −0.03 | +1.00 | −0.05 |
| 118 | Veigar | −0.69 | −1.00 | −1.00 | −0.36 | −0.07 | −1.00 | −0.07 |
| 119 | Aurelion Sol | −0.73 | −1.00 | −1.00 | −1.00 | +0.50 | −1.00 | −0.02 |
| 120 | Zeri | −0.74 | −1.00 | −1.00 | −1.00 | +0.02 | – | +0.63 |
| 121 | Ziggs | −0.75 | −1.00 | −1.00 | −1.00 | +0.16 | – | +0.03 |
| 122 | Syndra | −0.76 | −1.00 | −1.00 | −1.00 | +0.04 | – | +0.23 |
| 123 | Annie | −0.76 | −1.00 | −1.00 | −1.00 | +0.03 | – | +0.20 |
| 124 | Mel | −0.77 | −1.00 | −1.00 | −1.00 | +0.11 | – | −0.14 |
| 125 | Ahri | −0.77 | −1.00 | −1.00 | −1.00 | −0.06 | – | +0.33 |
| 126 | Aurora | −0.77 | −1.00 | −1.00 | −1.00 | −0.03 | – | +0.21 |
| 127 | Ezreal | −0.77 | −1.00 | −1.00 | −0.91 | −0.05 | – | −0.10 |
| 128 | Vex | −0.77 | −1.00 | −1.00 | −1.00 | −0.04 | – | +0.22 |
| 129 | Sona | −0.77 | −1.00 | −1.00 | −1.00 | +0.02 | – | +0.04 |
| 130 | Taliyah | −0.77 | −1.00 | −1.00 | −1.00 | +0.07 | – | −0.14 |
| 131 | Sylas | −0.78 | −1.00 | −1.00 | −1.00 | +0.25 | −1.00 | −0.34 |
| 132 | Yunara | −0.78 | −1.00 | −1.00 | −1.00 | +0.04 | – | −0.19 |
| 133 | Lissandra | −0.78 | −1.00 | −1.00 | −1.00 | −0.08 | – | +0.16 |
| 134 | Xerath | −0.78 | −1.00 | −1.00 | −1.00 | +0.00 | −1.00 | +0.33 |
| 135 | Twitch | −0.78 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.09 |
| 136 | Kha'Zix | −0.79 | −1.00 | −1.00 | −1.00 | −0.15 | −1.00 | +0.73 |
| 137 | Karma | −0.79 | −1.00 | −1.00 | −1.00 | −0.02 | – | −0.17 |
| 138 | Fiddlesticks | −0.79 | −1.00 | −1.00 | −1.00 | −0.07 | – | −0.04 |
| 139 | Nunu & Willump | −0.79 | −1.00 | −1.00 | −1.00 | +0.14 | −1.00 | −0.24 |
| 140 | Nami | −0.79 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.25 |
| 141 | Sivir | −0.79 | −1.00 | −1.00 | −1.00 | −0.11 | – | +0.04 |
| 142 | Akshan | −0.79 | −1.00 | −1.00 | −1.00 | −0.07 | – | −0.08 |
| 143 | Viktor | −0.79 | −1.00 | −1.00 | −1.00 | −0.08 | – | −0.07 |
| 144 | Draven | −0.79 | −1.00 | −1.00 | −1.00 | −0.06 | – | −0.14 |
| 145 | Senna | −0.80 | −1.00 | −1.00 | −1.00 | +0.02 | – | −0.38 |
| 146 | Janna | −0.80 | −1.00 | −1.00 | −1.00 | −0.04 | – | −0.26 |
| 147 | Lillia | −0.80 | −1.00 | −1.00 | −1.00 | −0.05 | −1.00 | +0.18 |
| 148 | Smolder | −0.80 | −1.00 | −1.00 | −1.00 | −0.07 | – | −0.19 |
| 149 | Zyra | −0.80 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.08 |
| 150 | Seraphine | −0.80 | −1.00 | −1.00 | −1.00 | −0.10 | – | −0.14 |
| 151 | Qiyana | −0.80 | −1.00 | −1.00 | −1.00 | −0.12 | −1.00 | +0.31 |
| 152 | Soraka | −0.80 | −1.00 | −1.00 | −1.00 | −0.00 | – | −0.44 |
| 153 | Katarina | −0.80 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | +0.04 |
| 154 | Lux | −0.80 | −1.00 | −1.00 | −1.00 | −0.06 | – | −0.28 |
| 155 | Zoe | −0.81 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | −0.17 |
| 156 | Nidalee | −0.81 | −1.00 | −1.00 | −1.00 | −0.09 | – | −0.34 |
| 157 | Renata Glasc | −0.81 | −1.00 | −1.00 | −1.00 | −0.08 | – | −0.39 |
| 158 | Singed | −0.81 | −1.00 | −1.00 | −1.00 | −0.10 | −1.00 | +0.04 |
| 159 | Ryze | −0.81 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | −0.16 |
| 160 | Blitzcrank | −0.81 | −1.00 | −1.00 | −1.00 | −0.12 | −1.00 | +0.06 |
| 161 | Talon | −0.82 | −1.00 | −1.00 | −1.00 | −0.12 | −1.00 | +0.01 |
| 162 | LeBlanc | −0.82 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | −0.24 |
| 163 | Evelynn | −0.83 | −1.00 | −1.00 | −1.00 | −0.10 | −1.00 | −0.36 |
| 164 | Galio | −0.83 | −1.00 | −1.00 | −1.00 | −0.13 | −1.00 | −0.29 |
| 165 | Quinn | −0.83 | −1.00 | −1.00 | −1.00 | −0.07 | – | −0.80 |
| 166 | Yuumi | −0.84 | −1.00 | −1.00 | −1.00 | −0.17 | −1.00 | −0.21 |
| 167 | Vladimir | −0.84 | −1.00 | −1.00 | −1.00 | −0.20 | −1.00 | −0.13 |
| 168 | Shaco | −0.85 | −1.00 | −1.00 | −1.00 | −0.24 | −1.00 | −0.20 |
| 169 | Morgana | −0.85 | −1.00 | −1.00 | −1.00 | −0.18 | −1.00 | −0.46 |
| 170 | Aatrox | −0.86 | −1.00 | −1.00 | −1.00 | −0.34 | −1.00 | −0.13 |
| 171 | Thresh | −0.87 | −1.00 | −1.00 | −1.00 | −0.28 | −1.00 | −0.60 |
| 172 | Pyke | −0.89 | −1.00 | −1.00 | −1.00 | −0.41 | −1.00 | −0.50 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Miss Fortune's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Miss Fortune's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> MissFortune` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Rell (net +1.20)

- **0.28** interrupt: Ferromancy: Crash Down's airborne interrupts Miss Fortune's Bullet Time (normal channel). Ferromancy: Crash Down must land during the channel. (Rell W Ferromancy: Crash Down → Miss Fortune R Bullet Time)
- **0.28** interrupt: Ferromancy: Mount Up's airborne interrupts Miss Fortune's Bullet Time (normal channel). Ferromancy: Mount Up must land during the channel. (Rell W Ferromancy: Mount Up → Miss Fortune R Bullet Time)
- **0.28** interrupt: Full Tilt's stun interrupts Miss Fortune's Bullet Time (normal channel). Full Tilt must land during the channel. (Rell E Full Tilt → Miss Fortune R Bullet Time)
- Watch out: Miss Fortune's basic attacks reach 375 units farther than Rell's (550 vs 175 attack range).

#### 2. Yasuo (net +1.16)

- **0.55** projectile block: Wind Wall blocks Miss Fortune's Bullet Time, a projectile. Wind Wall for 4 s, long enough to use ahead of Bullet Time. (Yasuo W Wind Wall → Miss Fortune R Bullet Time)
- **0.35** projectile block: Wind Wall blocks Miss Fortune's basic attacks, which are projectiles. Wind Wall lasts 4 s on a 17 s cooldown. (Yasuo W Wind Wall → Miss Fortune basic attacks)
- **0.28** interrupt: Last Breath's airborne interrupts Miss Fortune's Bullet Time (normal channel). Last Breath must land during the channel. (Yasuo R Last Breath → Miss Fortune R Bullet Time)
- Watch out: Miss Fortune's basic attacks reach 375 units farther than Yasuo's (550 vs 175 attack range).

#### 3. Braum (net +1.10)

- **0.55** projectile block: Unbreakable blocks Miss Fortune's Bullet Time, a projectile. Unbreakable for 4 s, long enough to use ahead of Bullet Time. (Braum E Unbreakable → Miss Fortune R Bullet Time)
- **0.45** projectile block: Unbreakable blocks Miss Fortune's basic attacks, which are projectiles. Unbreakable lasts 4 s on a 8 s cooldown. (Braum E Unbreakable → Miss Fortune basic attacks)
- **0.34** projectile block: Unbreakable blocks Miss Fortune's Double Up, a projectile. Unbreakable for 4 s, long enough to use ahead of Double Up. (Braum E Unbreakable → Miss Fortune Q Double Up)
- Watch out: Miss Fortune's basic attacks reach 425 units farther than Braum's (550 vs 125 attack range).

#### 4. Kayle (net +0.81)

- **0.55** invulnerable: Divine Judgment makes Kayle invulnerable to Miss Fortune's Bullet Time. Invulnerable for 2.5 s, long enough to use ahead of Bullet Time. (Kayle R Divine Judgment → Miss Fortune R Bullet Time)
- **0.23** invulnerable: Divine Judgment makes Kayle invulnerable to Miss Fortune's Double Up. Invulnerable for 2.5 s, long enough to use ahead of Double Up. (Kayle R Divine Judgment → Miss Fortune Q Double Up)
- **0.14** range: Kayle's basic attacks reach 75 units farther than Miss Fortune's (625 vs 550 attack range). Miss Fortune has no dash or blink to close the gap. (Kayle basic attacks → Miss Fortune basic attacks)

#### 5. Taliyah (net +0.81)

- **0.28** interrupt: Seismic Shove's airborne interrupts Miss Fortune's Bullet Time (normal channel). Seismic Shove must land during the channel. (Taliyah W Seismic Shove → Miss Fortune R Bullet Time)
- **0.28** interrupt: Unraveled Earth's stun interrupts Miss Fortune's Bullet Time (normal channel). Unraveled Earth must land during the channel. (Taliyah E Unraveled Earth → Miss Fortune R Bullet Time)
- **0.25** interrupt: Weaver's Wall's airborne interrupts Miss Fortune's Bullet Time (normal channel). Weaver's Wall must land during the channel. (Taliyah R Weaver's Wall → Miss Fortune R Bullet Time)

#### 6. Rek'Sai (net +0.75)

- **0.55** untargetable: Void Rush makes Rek'Sai untargetable, dodging Miss Fortune's Bullet Time. Untargetable for 1.5 s, long enough to use ahead of Bullet Time. (Rek'Sai R Void Rush → Miss Fortune R Bullet Time)
- **0.28** interrupt: Unburrow's airborne interrupts Miss Fortune's Bullet Time (normal channel). Unburrow must land during the channel. (Rek'Sai W Unburrow → Miss Fortune R Bullet Time)
- **0.23** untargetable: Void Rush makes Rek'Sai untargetable, dodging Miss Fortune's Double Up. Untargetable for 1.5 s, long enough to use ahead of Double Up. (Rek'Sai R Void Rush → Miss Fortune Q Double Up)
- Watch out: Miss Fortune's basic attacks reach 375 units farther than Rek'Sai's (550 vs 175 attack range).

#### 7. Bard (net +0.75)

- **0.55** untargetable: Tempered Fate makes Bard untargetable, dodging Miss Fortune's Bullet Time. Untargetable for 2.5 s, long enough to use ahead of Bullet Time. (Bard R Tempered Fate → Miss Fortune R Bullet Time)
- **0.28** interrupt: Tempered Fate's stasis interrupts Miss Fortune's Bullet Time (normal channel). Tempered Fate must land during the channel. (Bard R Tempered Fate → Miss Fortune R Bullet Time)
- **0.23** untargetable: Tempered Fate makes Bard untargetable, dodging Miss Fortune's Double Up. Untargetable for 2.5 s, long enough to use ahead of Double Up. (Bard R Tempered Fate → Miss Fortune Q Double Up)

#### 8. Lissandra (net +0.75)

- **0.55** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Miss Fortune's Bullet Time. Untargetable for 2.5 s, long enough to use ahead of Bullet Time. (Lissandra R Frozen Tomb → Miss Fortune R Bullet Time)
- **0.28** interrupt: Frozen Tomb's stun interrupts Miss Fortune's Bullet Time (normal channel). Frozen Tomb must land during the channel. (Lissandra R Frozen Tomb → Miss Fortune R Bullet Time)
- **0.23** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Miss Fortune's Double Up. Untargetable for 2.5 s, long enough to use ahead of Double Up. (Lissandra R Frozen Tomb → Miss Fortune Q Double Up)

#### 9. Xin Zhao (net +0.73)

- **0.55** invulnerable: Crescent Guard makes Xin Zhao invulnerable to Miss Fortune's Bullet Time. Invulnerable for 4 s, long enough to use ahead of Bullet Time. Only invulnerable to champions a certain distance away. (Xin Zhao R Crescent Guard → Miss Fortune R Bullet Time)
- **0.28** interrupt: Crescent Guard's airborne interrupts Miss Fortune's Bullet Time (normal channel). Crescent Guard must land during the channel. (Xin Zhao R Crescent Guard → Miss Fortune R Bullet Time)
- **0.28** interrupt: Three Talon Strike's airborne interrupts Miss Fortune's Bullet Time (normal channel). Three Talon Strike must land during the channel. (Xin Zhao Q Three Talon Strike → Miss Fortune R Bullet Time)
- Watch out: Miss Fortune's basic attacks reach 375 units farther than Xin Zhao's (550 vs 175 attack range).

#### 10. Lulu (net +0.72)

- **0.30** disarm: Whimsy disarms Miss Fortune for 2 s: no basic attacks. Disarm for 2 s on a 18 s cooldown. (Lulu W Whimsy → Miss Fortune basic attacks)
- **0.28** interrupt: Whimsy's polymorph interrupts Miss Fortune's Bullet Time (normal channel). Whimsy must land during the channel. (Lulu W Whimsy → Miss Fortune R Bullet Time)
- **0.28** interrupt: Wild Growth's airborne interrupts Miss Fortune's Bullet Time (normal channel). Wild Growth must land during the channel. (Lulu R Wild Growth → Miss Fortune R Bullet Time)

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Rell | +1.20 | 1.40 | 0.20 |  |
| 2 | Yasuo | +1.16 | 1.36 | 0.20 | projectile block (Wind Wall) |
| 3 | Braum | +1.10 | 1.42 | 0.32 | projectile block (Unbreakable), projectile block (Unbreakable) |
| 4 | Kayle | +0.81 | 0.81 | 0.00 |  |
| 5 | Taliyah | +0.81 | 0.81 | 0.00 |  |
| 6 | Rek'Sai | +0.75 | 0.95 | 0.20 |  |
| 7 | Bard | +0.75 | 0.75 | 0.00 |  |
| 8 | Lissandra | +0.75 | 0.75 | 0.00 |  |
| 9 | Xin Zhao | +0.73 | 1.03 | 0.30 |  |
| 10 | Lulu | +0.72 | 0.72 | 0.00 |  |
| 11 | K'Sante | +0.68 | 0.84 | 0.16 |  |
| 12 | Xayah | +0.67 | 0.67 | 0.00 |  |
| 13 | Camille | +0.65 | 0.81 | 0.16 |  |
| 14 | Fizz | +0.64 | 0.79 | 0.15 |  |
| 15 | Yuumi | +0.62 | 0.72 | 0.10 |  |
| 16 | Malzahar | +0.62 | 0.62 | 0.00 |  |
| 17 | Heimerdinger | +0.61 | 0.61 | 0.00 |  |
| 18 | Galio | +0.57 | 0.79 | 0.22 |  |
| 19 | Rammus | +0.56 | 0.88 | 0.32 |  |
| 20 | Anivia | +0.56 | 0.56 | 0.00 |  |
| 21 | Aurelion Sol | +0.56 | 0.56 | 0.00 |  |
| 22 | Fiddlesticks | +0.56 | 0.56 | 0.00 |  |
| 23 | Gnar | +0.56 | 0.56 | 0.00 |  |
| 24 | Janna | +0.56 | 0.56 | 0.00 |  |
| 25 | Nami | +0.56 | 0.56 | 0.00 |  |
| 26 | Viktor | +0.56 | 0.56 | 0.00 |  |
| 27 | Shen | +0.55 | 0.77 | 0.22 |  |
| 28 | Tristana | +0.55 | 0.55 | 0.00 |  |
| 29 | Tahm Kench | +0.54 | 0.84 | 0.30 |  |
| 30 | Zac | +0.54 | 0.84 | 0.30 |  |
| 31 | Renata Glasc | +0.54 | 0.54 | 0.00 |  |
| 32 | Kayn | +0.53 | 0.73 | 0.20 |  |
| 33 | Vladimir | +0.53 | 0.69 | 0.16 |  |
| 34 | Mel | +0.53 | 0.53 | 0.00 |  |
| 35 | Samira | +0.53 | 0.53 | 0.00 |  |
| 36 | Seraphine | +0.53 | 0.53 | 0.00 |  |
| 37 | Sejuani | +0.52 | 0.84 | 0.32 |  |
| 38 | Evelynn | +0.51 | 0.73 | 0.22 |  |
| 39 | Shaco | +0.51 | 0.73 | 0.22 |  |
| 40 | Thresh | +0.51 | 0.56 | 0.05 |  |
| 41 | Pantheon | +0.49 | 0.69 | 0.20 |  |
| 42 | Nilah | +0.46 | 0.72 | 0.26 |  |
| 43 | Maokai | +0.45 | 0.77 | 0.32 |  |
| 44 | Kled | +0.45 | 0.57 | 0.12 |  |
| 45 | Aurora | +0.45 | 0.45 | 0.00 |  |
| 46 | Teemo | +0.43 | 0.43 | 0.00 | blind (Blinding Dart) |
| 47 | Zaahen | +0.42 | 0.62 | 0.20 |  |
| 48 | Rakan | +0.42 | 0.56 | 0.14 |  |
| 49 | Viego | +0.42 | 0.56 | 0.14 |  |
| 50 | Yone | +0.41 | 0.56 | 0.15 |  |
| 51 | Urgot | +0.40 | 0.56 | 0.16 |  |
| 52 | Warwick | +0.37 | 0.59 | 0.22 |  |
| 53 | Ornn | +0.36 | 0.56 | 0.20 |  |
| 54 | Annie | +0.36 | 0.36 | 0.00 |  |
| 55 | Pyke | +0.34 | 0.56 | 0.22 |  |
| 56 | Riven | +0.34 | 0.56 | 0.22 |  |
| 57 | Vi | +0.34 | 0.56 | 0.22 |  |
| 58 | Milio | +0.34 | 0.34 | 0.00 |  |
| 59 | Alistar | +0.29 | 0.61 | 0.32 |  |
| 60 | Ahri | +0.28 | 0.28 | 0.00 |  |
| 61 | Ashe | +0.28 | 0.28 | 0.00 |  |
| 62 | Azir | +0.28 | 0.28 | 0.00 |  |
| 63 | Brand | +0.28 | 0.28 | 0.00 |  |
| 64 | Cassiopeia | +0.28 | 0.28 | 0.00 |  |
| 65 | Draven | +0.28 | 0.28 | 0.00 |  |
| 66 | Elise | +0.28 | 0.28 | 0.00 |  |
| 67 | Hwei | +0.28 | 0.28 | 0.00 |  |
| 68 | Jayce | +0.28 | 0.28 | 0.00 |  |
| 69 | Kennen | +0.28 | 0.28 | 0.00 |  |
| 70 | Neeko | +0.28 | 0.28 | 0.00 |  |
| 71 | Orianna | +0.28 | 0.28 | 0.00 |  |
| 72 | Quinn | +0.28 | 0.28 | 0.00 |  |
| 73 | Sona | +0.28 | 0.28 | 0.00 |  |
| 74 | Soraka | +0.28 | 0.28 | 0.00 |  |
| 75 | Swain | +0.28 | 0.28 | 0.00 |  |
| 76 | Syndra | +0.28 | 0.28 | 0.00 |  |
| 77 | Twisted Fate | +0.28 | 0.28 | 0.00 |  |
| 78 | Vayne | +0.28 | 0.28 | 0.00 |  |
| 79 | Veigar | +0.28 | 0.28 | 0.00 |  |
| 80 | Vel'Koz | +0.28 | 0.28 | 0.00 |  |
| 81 | Vex | +0.28 | 0.28 | 0.00 |  |
| 82 | Xerath | +0.28 | 0.28 | 0.00 |  |
| 83 | Ziggs | +0.28 | 0.28 | 0.00 |  |
| 84 | Zilean | +0.28 | 0.28 | 0.00 |  |
| 85 | Zoe | +0.28 | 0.28 | 0.00 |  |
| 86 | Zyra | +0.28 | 0.28 | 0.00 |  |
| 87 | Jax | +0.27 | 0.59 | 0.32 |  |
| 88 | Kalista | +0.27 | 0.27 | 0.00 |  |
| 89 | Amumu | +0.24 | 0.56 | 0.32 |  |
| 90 | Gragas | +0.24 | 0.56 | 0.32 |  |
| 91 | Leona | +0.24 | 0.56 | 0.32 |  |
| 92 | Sett | +0.24 | 0.56 | 0.32 |  |
| 93 | Master Yi | +0.24 | 0.54 | 0.30 |  |
| 94 | Zed | +0.23 | 0.45 | 0.22 |  |
| 95 | Blitzcrank | +0.19 | 0.84 | 0.65 |  |
| 96 | Caitlyn | +0.18 | 0.18 | 0.00 |  |
| 97 | Fiora | +0.17 | 0.49 | 0.32 |  |
| 98 | Malphite | +0.17 | 0.49 | 0.32 |  |
| 99 | Gwen | +0.15 | 0.47 | 0.32 |  |
| 100 | Sivir | +0.14 | 0.14 | 0.00 |  |
| 101 | Jarvan IV | +0.13 | 0.28 | 0.15 |  |
| 102 | Sylas | +0.13 | 0.28 | 0.15 |  |
| 103 | Briar | +0.12 | 0.28 | 0.16 |  |
| 104 | Nocturne | +0.11 | 0.43 | 0.32 |  |
| 105 | Hecarim | +0.08 | 0.28 | 0.20 |  |
| 106 | Wukong | +0.08 | 0.28 | 0.20 |  |
| 107 | Lillia | +0.08 | 0.26 | 0.18 |  |
| 108 | Ambessa | +0.06 | 0.28 | 0.22 |  |
| 109 | Bel'Veth | +0.06 | 0.28 | 0.22 |  |
| 110 | Lee Sin | +0.06 | 0.28 | 0.22 |  |
| 111 | Volibear | +0.06 | 0.28 | 0.22 |  |
| 112 | Aphelios | +0.05 | 0.05 | 0.00 |  |
| 113 | Qiyana | +0.03 | 0.25 | 0.22 |  |
| 114 | Udyr | +0.02 | 0.34 | 0.32 |  |
| 115 | Irelia | 0.00 | 0.28 | 0.28 |  |
| 116 | Akshan | 0.00 | 0.00 | 0.00 |  |
| 117 | Corki | 0.00 | 0.00 | 0.00 |  |
| 118 | Ezreal | 0.00 | 0.00 | 0.00 |  |
| 119 | Jhin | 0.00 | 0.00 | 0.00 |  |
| 120 | Jinx | 0.00 | 0.00 | 0.00 |  |
| 121 | Kai'Sa | 0.00 | 0.00 | 0.00 |  |
| 122 | Karma | 0.00 | 0.00 | 0.00 |  |
| 123 | Kindred | 0.00 | 0.00 | 0.00 |  |
| 124 | Kog'Maw | 0.00 | 0.00 | 0.00 |  |
| 125 | LeBlanc | 0.00 | 0.00 | 0.00 |  |
| 126 | Lucian | 0.00 | 0.00 | 0.00 |  |
| 127 | Lux | 0.00 | 0.00 | 0.00 |  |
| 128 | Nidalee | 0.00 | 0.00 | 0.00 |  |
| 129 | Ryze | 0.00 | 0.00 | 0.00 |  |
| 130 | Senna | 0.00 | 0.00 | 0.00 |  |
| 131 | Smolder | 0.00 | 0.00 | 0.00 |  |
| 132 | Twitch | 0.00 | 0.00 | 0.00 |  |
| 133 | Varus | 0.00 | 0.00 | 0.00 |  |
| 134 | Yunara | 0.00 | 0.00 | 0.00 |  |
| 135 | Zeri | 0.00 | 0.00 | 0.00 |  |
| 136 | Sion | -0.02 | 0.59 | 0.61 |  |
| 137 | Aatrox | -0.02 | 0.28 | 0.30 |  |
| 138 | Nautilus | -0.02 | 0.28 | 0.30 |  |
| 139 | Diana | -0.04 | 0.28 | 0.32 |  |
| 140 | Kassadin | -0.04 | 0.28 | 0.32 |  |
| 141 | Poppy | -0.04 | 0.28 | 0.32 |  |
| 142 | Renekton | -0.04 | 0.28 | 0.32 |  |
| 143 | Shyvana | -0.04 | 0.28 | 0.32 |  |
| 144 | Morgana | -0.06 | 0.10 | 0.16 |  |
| 145 | Ivern | -0.06 | 0.00 | 0.06 |  |
| 146 | Graves | -0.07 | 0.00 | 0.07 |  |
| 147 | Cho'Gath | -0.09 | 0.56 | 0.65 |  |
| 148 | Karthus | -0.16 | 0.00 | 0.16 |  |
| 149 | Naafiri | -0.16 | 0.00 | 0.16 |  |
| 150 | Akali | -0.22 | 0.00 | 0.22 |  |
| 151 | Ekko | -0.22 | 0.00 | 0.22 |  |
| 152 | Talon | -0.22 | 0.00 | 0.22 |  |
| 153 | Garen | -0.25 | 0.36 | 0.61 |  |
| 154 | Mordekaiser | -0.25 | 0.36 | 0.61 |  |
| 155 | Nunu & Willump | -0.30 | 0.35 | 0.65 |  |
| 156 | Tryndamere | -0.30 | 0.00 | 0.30 |  |
| 157 | Skarner | -0.31 | 0.34 | 0.65 |  |
| 158 | Nasus | -0.32 | 0.33 | 0.65 |  |
| 159 | Illaoi | -0.32 | 0.00 | 0.32 |  |
| 160 | Katarina | -0.32 | 0.00 | 0.32 |  |
| 161 | Kha'Zix | -0.32 | 0.00 | 0.32 |  |
| 162 | Locke | -0.32 | 0.00 | 0.32 |  |
| 163 | Darius | -0.33 | 0.28 | 0.61 |  |
| 164 | Trundle | -0.33 | 0.28 | 0.61 |  |
| 165 | Yorick | -0.33 | 0.28 | 0.61 |  |
| 166 | Singed | -0.37 | 0.28 | 0.65 |  |
| 167 | Taric | -0.37 | 0.28 | 0.65 |  |
| 168 | Gangplank | -0.56 | 0.09 | 0.65 |  |
| 169 | Rengar | -0.56 | 0.09 | 0.65 |  |
| 170 | Olaf | -0.59 | 0.06 | 0.65 |  |
| 171 | Dr. Mundo | -0.65 | 0.00 | 0.65 |  |
| 172 | Rumble | -0.65 | 0.00 | 0.65 |  |

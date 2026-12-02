# Counters to Azir (patch 26.23)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Azir: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Azir wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Azir --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Jarvan IV | +0.84 | +1.00 | +1.00 | +1.00 | +0.17 | +1.00 | +0.36 |
| 2 | Master Yi | +0.83 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | +0.58 |
| 3 | Poppy | +0.83 | +1.00 | +1.00 | +1.00 | +0.08 | +1.00 | +0.30 |
| 4 | Fizz | +0.82 | +1.00 | +1.00 | +1.00 | +0.03 | +1.00 | +0.34 |
| 5 | Camille | +0.82 | +1.00 | +1.00 | +1.00 | +0.06 | +1.00 | +0.23 |
| 6 | Lee Sin | +0.82 | +1.00 | +1.00 | +1.00 | +0.02 | +1.00 | +0.35 |
| 7 | Jax | +0.82 | +1.00 | +1.00 | +1.00 | +0.06 | +1.00 | +0.21 |
| 8 | Sylas | +0.82 | +1.00 | +0.94 | +1.00 | +0.22 | +1.00 | +0.00 |
| 9 | Nocturne | +0.82 | +1.00 | +1.00 | +1.00 | −0.10 | +1.00 | +0.61 |
| 10 | Galio | +0.81 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | +0.18 |
| 11 | Diana | +0.81 | +1.00 | +1.00 | +1.00 | +0.11 | +1.00 | −0.09 |
| 12 | Jayce | +0.81 | +1.00 | +0.90 | +1.00 | +0.11 | +1.00 | +0.40 |
| 13 | Vayne | +0.81 | +1.00 | +1.00 | +1.00 | −0.05 | – | +0.72 |
| 14 | Shen | +0.81 | +1.00 | +1.00 | +1.00 | −0.00 | +1.00 | +0.17 |
| 15 | Vi | +0.81 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | +0.09 |
| 16 | Kassadin | +0.81 | +1.00 | +1.00 | +1.00 | −0.15 | +1.00 | +0.58 |
| 17 | Xin Zhao | +0.81 | +1.00 | +1.00 | +1.00 | +0.09 | +1.00 | −0.14 |
| 18 | Irelia | +0.81 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | +0.15 |
| 19 | Tahm Kench | +0.80 | +1.00 | +1.00 | +1.00 | +0.02 | +1.00 | −0.01 |
| 20 | Alistar | +0.80 | +1.00 | +1.00 | +1.00 | +0.00 | +1.00 | +0.04 |
| 21 | Yasuo | +0.80 | +1.00 | +1.00 | +0.99 | +0.01 | +1.00 | +0.04 |
| 22 | Sett | +0.80 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | +0.08 |
| 23 | Volibear | +0.80 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | +0.04 |
| 24 | Udyr | +0.80 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | +0.03 |
| 25 | Rammus | +0.80 | +1.00 | +1.00 | +1.00 | −0.10 | +1.00 | +0.23 |
| 26 | Tryndamere | +0.79 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.00 |
| 27 | Gangplank | +0.79 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | −0.12 |
| 28 | Dr. Mundo | +0.79 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | +0.01 |
| 29 | Warwick | +0.79 | +1.00 | +1.00 | +1.00 | −0.12 | +1.00 | +0.20 |
| 30 | Yorick | +0.79 | +1.00 | +1.00 | +1.00 | −0.08 | +1.00 | +0.04 |
| 31 | Teemo | +0.79 | +1.00 | +1.00 | +1.00 | −0.02 | – | +0.25 |
| 32 | Fiora | +0.79 | +1.00 | +1.00 | +1.00 | −0.32 | +1.00 | +0.74 |
| 33 | Kog'Maw | +0.78 | +1.00 | +1.00 | +1.00 | +0.01 | – | +0.10 |
| 34 | Bel'Veth | +0.78 | +1.00 | +1.00 | +1.00 | −0.10 | +1.00 | −0.03 |
| 35 | Braum | +0.78 | +1.00 | +1.00 | +1.00 | −0.03 | +0.97 | −0.18 |
| 36 | Nasus | +0.78 | +1.00 | +1.00 | +1.00 | −0.08 | +1.00 | −0.11 |
| 37 | Heimerdinger | +0.78 | +1.00 | +1.00 | +1.00 | +0.03 | – | −0.02 |
| 38 | Shyvana | +0.78 | +1.00 | +1.00 | +1.00 | −0.12 | +1.00 | −0.02 |
| 39 | Lulu | +0.78 | +1.00 | +1.00 | +1.00 | +0.03 | – | −0.02 |
| 40 | Olaf | +0.78 | +1.00 | +1.00 | +1.00 | −0.14 | +1.00 | −0.07 |
| 41 | Anivia | +0.77 | +1.00 | +1.00 | +1.00 | −0.08 | – | +0.19 |
| 42 | Aphelios | +0.77 | +1.00 | +1.00 | +1.00 | −0.00 | – | −0.10 |
| 43 | Kayle | +0.77 | +1.00 | +1.00 | +1.00 | −0.04 | – | −0.06 |
| 44 | Elise | +0.77 | +1.00 | +1.00 | +1.00 | −0.04 | – | −0.09 |
| 45 | Kennen | +0.77 | +0.89 | +1.00 | +1.00 | +0.07 | – | +0.14 |
| 46 | Urgot | +0.76 | +0.94 | +1.00 | +1.00 | +0.01 | +0.89 | −0.30 |
| 47 | Pantheon | +0.76 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | −0.59 |
| 48 | Zac | +0.71 | +1.00 | +0.66 | +1.00 | −0.04 | +1.00 | +0.03 |
| 49 | Kayn | +0.66 | +0.67 | +0.83 | +0.93 | −0.09 | +0.98 | +0.32 |
| 50 | Yone | +0.61 | +1.00 | +1.00 | +0.57 | −0.13 | +0.13 | +0.09 |
| 51 | Viego | +0.60 | +1.00 | +1.00 | +1.00 | −0.04 | −1.00 | +0.18 |
| 52 | Trundle | +0.60 | +1.00 | +1.00 | +1.00 | −0.11 | −1.00 | +0.29 |
| 53 | Ekko | +0.58 | +1.00 | +1.00 | +1.00 | −0.07 | −1.00 | −0.26 |
| 54 | Renekton | +0.54 | +1.00 | +0.00 | +1.00 | −0.06 | +1.00 | +0.05 |
| 55 | Gragas | +0.54 | +0.00 | +1.00 | +1.00 | −0.06 | +1.00 | −0.09 |
| 56 | Mordekaiser | +0.53 | +0.96 | +0.54 | +0.99 | −0.08 | −0.32 | +0.09 |
| 57 | Gnar | +0.50 | +0.85 | +0.78 | +1.00 | −0.04 | −1.00 | +0.00 |
| 58 | Briar | +0.48 | +1.00 | +0.25 | +1.00 | −0.34 | +0.25 | −0.05 |
| 59 | Nilah | +0.45 | +0.00 | +1.00 | +1.00 | +0.01 | +0.00 | +0.07 |
| 60 | Vel'Koz | +0.42 | −0.39 | +1.00 | +1.00 | +0.20 | – | −0.11 |
| 61 | Kled | +0.41 | +1.00 | +1.00 | −1.00 | −0.04 | +1.00 | +0.25 |
| 62 | Rengar | +0.39 | −1.00 | +1.00 | +1.00 | +0.48 | +1.00 | +0.26 |
| 63 | Sion | +0.36 | +0.25 | +0.02 | +1.00 | −0.05 | +1.00 | −0.03 |
| 64 | Riven | +0.36 | +1.00 | +0.00 | +1.00 | −0.00 | −1.00 | +0.14 |
| 65 | Skarner | +0.33 | +0.18 | +0.18 | +1.00 | +0.21 | +0.00 | +0.10 |
| 66 | Sejuani | +0.32 | −0.92 | +1.00 | +1.00 | +0.01 | +1.00 | +0.04 |
| 67 | Malphite | +0.30 | −1.00 | +1.00 | +1.00 | −0.08 | +1.00 | +0.27 |
| 68 | Zaahen | +0.29 | −1.00 | +1.00 | +1.00 | −0.14 | +1.00 | +0.30 |
| 69 | Kindred | +0.23 | −1.00 | +1.00 | +1.00 | +0.00 | – | +0.10 |
| 70 | Neeko | +0.22 | +1.00 | −1.00 | +1.00 | +0.00 | – | −0.03 |
| 71 | Ivern | +0.22 | −0.97 | +1.00 | +1.00 | −0.06 | – | −0.01 |
| 72 | K'Sante | +0.22 | +0.50 | −1.00 | +1.00 | −0.02 | +1.00 | +0.94 |
| 73 | Cassiopeia | +0.21 | −1.00 | +1.00 | +1.00 | +0.00 | – | −0.17 |
| 74 | Wukong | +0.21 | +1.00 | +1.00 | −1.00 | −0.06 | −1.00 | +0.31 |
| 75 | Rumble | +0.21 | −1.00 | +1.00 | +1.00 | −0.04 | +0.11 | +0.01 |
| 76 | Quinn | +0.20 | −1.00 | +1.00 | +1.00 | −0.01 | – | −0.31 |
| 77 | Amumu | +0.20 | −1.00 | +0.70 | +1.00 | +0.04 | +0.77 | −0.17 |
| 78 | Twisted Fate | +0.18 | −1.00 | +1.00 | +1.00 | −0.05 | – | −0.71 |
| 79 | Aatrox | +0.16 | +1.00 | +1.00 | −1.00 | −0.12 | −1.00 | −0.38 |
| 80 | Cho'Gath | +0.15 | +1.00 | −0.92 | +1.00 | −0.07 | −0.51 | −0.23 |
| 81 | Zed | +0.12 | +1.00 | −1.00 | +1.00 | −0.10 | −1.00 | +0.64 |
| 82 | Hwei | +0.11 | −1.00 | +0.67 | +0.93 | +0.03 | – | −0.17 |
| 83 | Gwen | +0.07 | +0.96 | −1.00 | +1.00 | −0.20 | −1.00 | +0.17 |
| 84 | Swain | +0.00 | +0.27 | +0.24 | −0.55 | +0.06 | – | −0.47 |
| 85 | Malzahar | −0.05 | +0.85 | −1.00 | +0.00 | −0.01 | – | −0.09 |
| 86 | Yunara | −0.07 | −1.00 | +0.00 | +1.00 | +0.01 | – | −0.24 |
| 87 | Draven | −0.08 | +0.63 | −0.09 | −1.00 | −0.03 | – | −0.02 |
| 88 | Kai'Sa | −0.08 | −1.00 | −0.02 | +1.00 | −0.09 | – | −0.13 |
| 89 | Maokai | −0.10 | −1.00 | +1.00 | −1.00 | −0.05 | +1.00 | +0.06 |
| 90 | Tristana | −0.11 | −1.00 | +0.00 | +1.00 | +0.27 | −1.00 | +0.02 |
| 91 | Graves | −0.12 | +0.79 | −1.00 | −1.00 | +0.25 | +1.00 | −0.09 |
| 92 | Darius | −0.13 | −1.00 | +0.93 | −1.00 | −0.08 | +0.93 | +0.22 |
| 93 | Leona | −0.15 | +0.92 | −1.00 | −1.00 | −0.03 | +0.69 | +0.07 |
| 94 | Lillia | −0.24 | −1.00 | −1.00 | +0.81 | +0.03 | +0.81 | +0.29 |
| 95 | Samira | −0.27 | −0.93 | −0.80 | +1.00 | −0.03 | – | −0.07 |
| 96 | Rell | −0.28 | +1.00 | −1.00 | −1.00 | +0.18 | −1.00 | −0.17 |
| 97 | Ornn | −0.29 | −0.32 | −1.00 | +0.80 | −0.08 | −1.00 | −0.10 |
| 98 | Smolder | −0.32 | −1.00 | −1.00 | +1.00 | +0.10 | – | −0.09 |
| 99 | Corki | −0.33 | −1.00 | −1.00 | +1.00 | +0.02 | – | +0.00 |
| 100 | Orianna | −0.33 | −1.00 | −1.00 | +1.00 | +0.01 | – | −0.05 |
| 101 | Xayah | −0.34 | −1.00 | −1.00 | +1.00 | +0.01 | – | −0.09 |
| 102 | Kalista | −0.34 | −1.00 | −1.00 | +1.00 | −0.01 | – | −0.08 |
| 103 | Aurora | −0.35 | −1.00 | −1.00 | +1.00 | −0.03 | – | −0.13 |
| 104 | Jhin | −0.38 | −1.00 | −1.00 | +1.00 | −0.03 | – | −0.66 |
| 105 | Ambessa | −0.38 | −1.00 | −1.00 | +1.00 | +0.02 | −1.00 | +0.31 |
| 106 | Garen | −0.39 | −1.00 | −1.00 | +1.00 | +0.06 | −1.00 | −0.06 |
| 107 | Illaoi | −0.43 | −0.93 | −0.11 | −0.66 | −0.06 | −0.14 | −0.26 |
| 108 | Annie | −0.54 | −1.00 | −1.00 | +0.00 | +0.02 | – | +0.12 |
| 109 | Syndra | −0.56 | −1.00 | −1.00 | +0.00 | +0.02 | – | −0.06 |
| 110 | Brand | −0.57 | −1.00 | −1.00 | +0.00 | −0.01 | – | −0.23 |
| 111 | Taric | −0.60 | −1.00 | −1.00 | +0.00 | −0.01 | −1.00 | −0.01 |
| 112 | Aurelion Sol | −0.70 | −1.00 | −1.00 | −1.00 | +0.47 | – | −0.04 |
| 113 | Zeri | −0.73 | −1.00 | −1.00 | −1.00 | +0.11 | – | +0.53 |
| 114 | Rakan | −0.75 | −1.00 | −1.00 | −0.91 | +0.08 | −1.00 | +0.40 |
| 115 | Taliyah | −0.76 | −1.00 | −1.00 | −1.00 | +0.13 | – | −0.04 |
| 116 | Lucian | −0.76 | −1.00 | −1.00 | −1.00 | −0.00 | – | +0.28 |
| 117 | Ziggs | −0.76 | −1.00 | −1.00 | −1.00 | +0.07 | – | +0.05 |
| 118 | LeBlanc | −0.77 | −1.00 | −1.00 | −1.00 | +0.04 | – | +0.11 |
| 119 | Naafiri | −0.77 | −1.00 | −1.00 | −1.00 | +0.11 | −1.00 | +0.35 |
| 120 | Ahri | −0.77 | −1.00 | −1.00 | −1.00 | +0.00 | – | +0.17 |
| 121 | Nunu & Willump | −0.77 | −1.00 | −1.00 | −1.00 | +0.20 | −1.00 | +0.03 |
| 122 | Milio | −0.77 | −1.00 | −1.00 | −1.00 | +0.04 | – | −0.02 |
| 123 | Jinx | −0.77 | −1.00 | −1.00 | −1.00 | +0.05 | – | −0.04 |
| 124 | Karma | −0.77 | −1.00 | −1.00 | −1.00 | +0.03 | – | −0.00 |
| 125 | Sona | −0.77 | −1.00 | −1.00 | −1.00 | +0.03 | – | +0.00 |
| 126 | Zoe | −0.77 | −1.00 | −1.00 | −1.00 | +0.03 | – | −0.04 |
| 127 | Xerath | −0.77 | −1.00 | −1.00 | −1.00 | +0.01 | – | +0.01 |
| 128 | Akali | −0.77 | −1.00 | −1.00 | −0.90 | −0.02 | −1.00 | +0.14 |
| 129 | Janna | −0.78 | −1.00 | −1.00 | −1.00 | +0.04 | – | −0.07 |
| 130 | Sivir | −0.78 | −1.00 | −1.00 | −1.00 | −0.05 | – | +0.18 |
| 131 | Akshan | −0.78 | −1.00 | −1.00 | −1.00 | −0.04 | – | +0.11 |
| 132 | Ashe | −0.78 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.01 |
| 133 | Ezreal | −0.78 | −1.00 | −1.00 | −1.00 | −0.02 | – | +0.00 |
| 134 | Vex | −0.78 | −1.00 | −1.00 | −1.00 | −0.02 | – | −0.04 |
| 135 | Veigar | −0.78 | −1.00 | −1.00 | −1.00 | −0.02 | – | −0.04 |
| 136 | Ryze | −0.78 | −1.00 | −1.00 | −1.00 | −0.02 | – | −0.06 |
| 137 | Miss Fortune | −0.78 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.07 |
| 138 | Fiddlesticks | −0.79 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.09 |
| 139 | Qiyana | −0.79 | −1.00 | −1.00 | −1.00 | +0.08 | −1.00 | +0.02 |
| 140 | Soraka | −0.79 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.11 |
| 141 | Rek'Sai | −0.79 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | +0.30 |
| 142 | Zilean | −0.79 | −1.00 | −1.00 | −1.00 | −0.06 | – | +0.01 |
| 143 | Nami | −0.79 | −1.00 | −1.00 | −1.00 | +0.01 | – | −0.20 |
| 144 | Lissandra | −0.79 | −1.00 | −1.00 | −1.00 | −0.06 | – | −0.02 |
| 145 | Nautilus | −0.79 | −1.00 | −1.00 | −1.00 | +0.10 | −1.00 | −0.09 |
| 146 | Lux | −0.79 | −1.00 | −1.00 | −1.00 | +0.02 | – | −0.28 |
| 147 | Mel | −0.79 | −1.00 | −1.00 | −1.00 | −0.04 | – | −0.09 |
| 148 | Senna | −0.79 | −1.00 | −1.00 | −1.00 | +0.02 | – | −0.31 |
| 149 | Kha'Zix | −0.79 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | +0.14 |
| 150 | Seraphine | −0.79 | −1.00 | −1.00 | −1.00 | −0.04 | – | −0.17 |
| 151 | Hecarim | −0.80 | −1.00 | −1.00 | −1.00 | −0.02 | −1.00 | +0.15 |
| 152 | Varus | −0.80 | −1.00 | −1.00 | −1.00 | −0.04 | – | −0.21 |
| 153 | Nidalee | −0.80 | −1.00 | −1.00 | −1.00 | −0.04 | – | −0.24 |
| 154 | Evelynn | −0.80 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | +0.16 |
| 155 | Viktor | −0.80 | −1.00 | −1.00 | −1.00 | −0.03 | – | −0.30 |
| 156 | Morgana | −0.80 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | +0.02 |
| 157 | Twitch | −0.80 | −1.00 | −1.00 | −1.00 | −0.06 | – | −0.24 |
| 158 | Blitzcrank | −0.80 | −1.00 | −1.00 | −1.00 | +0.00 | −1.00 | −0.01 |
| 159 | Bard | −0.80 | −1.00 | −1.00 | −1.00 | −0.08 | – | −0.19 |
| 160 | Singed | −0.80 | −1.00 | −1.00 | −1.00 | −0.02 | −1.00 | +0.01 |
| 161 | Karthus | −0.80 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | −0.15 |
| 162 | Yuumi | −0.81 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | +0.02 |
| 163 | Katarina | −0.81 | −1.00 | −1.00 | −1.00 | −0.05 | −1.00 | −0.02 |
| 164 | Caitlyn | −0.81 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | −0.05 |
| 165 | Talon | −0.81 | −1.00 | −1.00 | −1.00 | −0.05 | −1.00 | −0.14 |
| 166 | Thresh | −0.82 | −1.00 | −1.00 | −1.00 | −0.09 | −1.00 | −0.03 |
| 167 | Shaco | −0.82 | −1.00 | −1.00 | −1.00 | −0.06 | −1.00 | −0.22 |
| 168 | Zyra | −0.82 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.74 |
| 169 | Vladimir | −0.82 | −1.00 | −1.00 | −1.00 | −0.17 | −1.00 | +0.01 |
| 170 | Pyke | −0.83 | −1.00 | −1.00 | −1.00 | −0.17 | −1.00 | −0.06 |
| 171 | Renata Glasc | −0.83 | −1.00 | −1.00 | −1.00 | −0.00 | – | −0.92 |
| 172 | Locke | −0.85 | −1.00 | −1.00 | −1.00 | −0.10 | −1.00 | −0.72 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Azir's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Azir's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Azir` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Sivir (net +1.08)

- **0.80** spell shield: Spell Shield's spell shield blocks Azir's Emperor's Divide. Spell shield for 1.5 s, long enough to use ahead of Emperor's Divide. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Azir R Emperor's Divide)
- **0.56** spell shield: Spell Shield's spell shield blocks Azir's Shifting Sands. Spell shield for 1.5 s, long enough to use ahead of Shifting Sands. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Azir E Shifting Sands)

#### 2. Lissandra (net +1.00)

- **0.80** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Azir's Emperor's Divide. Untargetable for 2.5 s, long enough to use ahead of Emperor's Divide. (Lissandra R Frozen Tomb → Azir R Emperor's Divide)
- **0.31** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Azir's Shifting Sands. Untargetable for 2.5 s, long enough to use ahead of Shifting Sands. (Lissandra R Frozen Tomb → Azir E Shifting Sands)
- **0.16** dash stop: Frozen Tomb's knockdown can stop Azir's Shifting Sands mid-dash. Must land during the dash. Fails if the dashing unit is crowd control immune, displacement immune, untargetable or spell shielded. (Lissandra R Frozen Tomb → Azir E Shifting Sands)

#### 3. Nocturne (net +0.99)

- **0.80** spell shield: Shroud of Darkness's spell shield blocks Azir's Emperor's Divide. Spell shield for 1.5 s, long enough to use ahead of Emperor's Divide. A spell shield blocks only the first enemy ability that reaches it. (Nocturne W Shroud of Darkness → Azir R Emperor's Divide)
- **0.60** spell shield: Shroud of Darkness's spell shield blocks Azir's Shifting Sands. Spell shield for 1.5 s, long enough to use ahead of Shifting Sands. A spell shield blocks only the first enemy ability that reaches it. (Nocturne W Shroud of Darkness → Azir E Shifting Sands)
- **0.16** cc immunity: Paranoia is displacement immune, ignoring Azir's Emperor's Divide (airborne) during it. Only during Paranoia. (Nocturne R Paranoia → Azir R Emperor's Divide)
- Watch out: Azir's basic attacks reach 425 units farther than Nocturne's (550 vs 125 attack range).

#### 4. Bard (net +0.96)

- **0.80** untargetable: Tempered Fate makes Bard untargetable, dodging Azir's Emperor's Divide. Untargetable for 2.5 s, long enough to use ahead of Emperor's Divide. (Bard R Tempered Fate → Azir R Emperor's Divide)
- **0.31** untargetable: Tempered Fate makes Bard untargetable, dodging Azir's Shifting Sands. Untargetable for 2.5 s, long enough to use ahead of Shifting Sands. (Bard R Tempered Fate → Azir E Shifting Sands)

#### 5. Vladimir (net +0.92)

- **0.80** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Azir's Emperor's Divide. Untargetable for 2 s, long enough to use ahead of Emperor's Divide. (Vladimir W Sanguine Pool → Azir R Emperor's Divide)
- **0.60** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Azir's Shifting Sands. Untargetable for 2 s, long enough to use ahead of Shifting Sands. (Vladimir W Sanguine Pool → Azir E Shifting Sands)
- Watch out: Azir's basic attacks reach 100 units farther than Vladimir's (550 vs 450 attack range).

#### 6. Xayah (net +0.90)

- **0.75** untargetable: Featherstorm makes Xayah untargetable, dodging Azir's Emperor's Divide. Untargetable for 1.5 s, long enough to use ahead of Emperor's Divide. (Xayah R Featherstorm → Azir R Emperor's Divide)
- **0.30** untargetable: Featherstorm makes Xayah untargetable, dodging Azir's Shifting Sands. Untargetable for 1.5 s, long enough to use ahead of Shifting Sands. (Xayah R Featherstorm → Azir E Shifting Sands)

#### 7. Aurora (net +0.88)

- **0.75** untargetable: Between Worlds makes Aurora untargetable, dodging Azir's Emperor's Divide. Untargetable for 0.4 s; Emperor's Divide takes 0.9 s to land, enough to react. Does not destroy inbound projectiles. (Aurora R Between Worlds → Azir R Emperor's Divide)
- **0.18** untargetable: Between Worlds makes Aurora untargetable, dodging Azir's Shifting Sands. Untargetable for 0.4 s; Shifting Sands lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. Does not destroy inbound projectiles. (Aurora R Between Worlds → Azir E Shifting Sands)
- **0.16** cc immunity: Between Worlds is displacement immune, ignoring Azir's Emperor's Divide (airborne) during it. Only during Between Worlds (0.4 s). (Aurora R Between Worlds → Azir R Emperor's Divide)

#### 8. Fizz (net +0.85)

- **0.80** untargetable: Playful makes Fizz untargetable, dodging Azir's Emperor's Divide. Untargetable for 0.75 s; Emperor's Divide takes 0.9 s to land, enough to react. (Fizz E Playful → Azir R Emperor's Divide)
- **0.36** untargetable: Playful makes Fizz untargetable, dodging Azir's Shifting Sands. Untargetable for 0.75 s; Shifting Sands lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. (Fizz E Playful → Azir E Shifting Sands)
- Watch out: Azir's basic attacks reach 375 units farther than Fizz's (550 vs 175 attack range).

#### 9. Fiora (net +0.83)

- **0.90** parry: Riposte parries Azir's Emperor's Divide and stuns back. Parry for 0.75 s; Emperor's Divide takes 0.9 s to land, enough to react. Negating Emperor's Divide's immobilizing effect turns Riposte's slow into a stun (2 s). (Fiora W Riposte → Azir R Emperor's Divide)
- **0.36** parry: Riposte parries Azir's Shifting Sands. Parry for 0.75 s; Shifting Sands lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. (Fiora W Riposte → Azir E Shifting Sands)
- **0.06** attack speed slow: Riposte cuts Azir's attack speed by 25% for 2 s. 2 s on a 16 s cooldown. (Fiora W Riposte → Azir basic attacks)
- Watch out: Azir's basic attacks reach 400 units farther than Fiora's (550 vs 150 attack range).

#### 10. Rek'Sai (net +0.83)

- **0.80** untargetable: Void Rush makes Rek'Sai untargetable, dodging Azir's Emperor's Divide. Untargetable for 1.5 s, long enough to use ahead of Emperor's Divide. (Rek'Sai R Void Rush → Azir R Emperor's Divide)
- **0.31** untargetable: Void Rush makes Rek'Sai untargetable, dodging Azir's Shifting Sands. Untargetable for 1.5 s, long enough to use ahead of Shifting Sands. (Rek'Sai R Void Rush → Azir E Shifting Sands)
- **0.16** cc immunity: Void Rush is displacement immune, ignoring Azir's Emperor's Divide (airborne) during it. Only during Void Rush (1.5 s). (Rek'Sai R Void Rush → Azir R Emperor's Divide)
- Watch out: Azir's basic attacks reach 375 units farther than Rek'Sai's (550 vs 175 attack range).

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Sivir | +1.08 | 1.08 | 0.00 |  |
| 2 | Lissandra | +1.00 | 1.00 | 0.00 |  |
| 3 | Nocturne | +0.99 | 1.26 | 0.27 |  |
| 4 | Bard | +0.96 | 0.96 | 0.00 |  |
| 5 | Vladimir | +0.92 | 1.10 | 0.18 |  |
| 6 | Xayah | +0.90 | 0.90 | 0.00 |  |
| 7 | Aurora | +0.88 | 0.88 | 0.00 |  |
| 8 | Fizz | +0.85 | 0.98 | 0.13 |  |
| 9 | Fiora | +0.83 | 1.10 | 0.27 |  |
| 10 | Rek'Sai | +0.83 | 1.00 | 0.17 |  |
| 11 | Camille | +0.80 | 0.93 | 0.13 |  |
| 12 | Evelynn | +0.72 | 0.90 | 0.18 |  |
| 13 | Shaco | +0.72 | 0.90 | 0.18 |  |
| 14 | Maokai | +0.71 | 0.98 | 0.27 |  |
| 15 | Morgana | +0.71 | 0.84 | 0.13 |  |
| 16 | Gwen | +0.70 | 0.97 | 0.27 |  |
| 17 | Master Yi | +0.68 | 1.04 | 0.36 |  |
| 18 | Zed | +0.66 | 0.84 | 0.18 |  |
| 19 | Zaahen | +0.66 | 0.83 | 0.17 |  |
| 20 | Kled | +0.64 | 0.74 | 0.10 |  |
| 21 | Kayle | +0.61 | 0.61 | 0.00 |  |
| 22 | Udyr | +0.59 | 0.86 | 0.27 |  |
| 23 | Kalista | +0.56 | 0.56 | 0.00 |  |
| 24 | Yuumi | +0.52 | 0.98 | 0.46 |  |
| 25 | Vex | +0.51 | 0.51 | 0.00 |  |
| 26 | Samira | +0.47 | 0.47 | 0.00 | projectile block (Blade Whirl) |
| 27 | Mel | +0.46 | 0.46 | 0.00 | projectile block (Rebuttal) |
| 28 | Alistar | +0.39 | 0.66 | 0.27 |  |
| 29 | Warwick | +0.36 | 1.06 | 0.70 |  |
| 30 | Ahri | +0.36 | 0.36 | 0.00 |  |
| 31 | Hwei | +0.36 | 0.36 | 0.00 |  |
| 32 | Jinx | +0.36 | 0.36 | 0.00 |  |
| 33 | Jax | +0.35 | 0.62 | 0.27 | attack dodge (Counter Strike) |
| 34 | Teemo | +0.35 | 0.35 | 0.00 |  |
| 35 | Veigar | +0.35 | 0.35 | 0.00 |  |
| 36 | Viktor | +0.35 | 0.35 | 0.00 |  |
| 37 | Kayn | +0.31 | 0.90 | 0.59 |  |
| 38 | Olaf | +0.30 | 0.83 | 0.53 |  |
| 39 | Yasuo | +0.30 | 0.47 | 0.17 | projectile block (Wind Wall) |
| 40 | Cassiopeia | +0.29 | 0.29 | 0.00 |  |
| 41 | Xin Zhao | +0.28 | 0.53 | 0.25 |  |
| 42 | Malzahar | +0.26 | 0.63 | 0.37 |  |
| 43 | Sion | +0.25 | 0.83 | 0.58 |  |
| 44 | Nilah | +0.25 | 0.47 | 0.22 |  |
| 45 | Lulu | +0.25 | 0.25 | 0.00 |  |
| 46 | Braum | +0.23 | 0.50 | 0.27 | projectile block (Unbreakable) |
| 47 | Yone | +0.23 | 0.36 | 0.13 |  |
| 48 | K'Sante | +0.19 | 0.32 | 0.13 |  |
| 49 | Rengar | +0.15 | 0.68 | 0.53 |  |
| 50 | Gangplank | +0.14 | 0.67 | 0.53 |  |
| 51 | Pantheon | +0.11 | 0.76 | 0.65 |  |
| 52 | Tristana | +0.09 | 0.09 | 0.00 |  |
| 53 | Malphite | +0.07 | 0.34 | 0.27 |  |
| 54 | Milio | +0.06 | 0.06 | 0.00 |  |
| 55 | Aphelios | +0.05 | 0.05 | 0.00 |  |
| 56 | Heimerdinger | +0.05 | 0.05 | 0.00 |  |
| 57 | Jarvan IV | +0.03 | 0.16 | 0.13 |  |
| 58 | Annie | +0.03 | 0.03 | 0.00 |  |
| 59 | Hecarim | 0.00 | 0.17 | 0.17 |  |
| 60 | Anivia | 0.00 | 0.00 | 0.00 |  |
| 61 | Ashe | 0.00 | 0.00 | 0.00 |  |
| 62 | Brand | 0.00 | 0.00 | 0.00 |  |
| 63 | Corki | 0.00 | 0.00 | 0.00 |  |
| 64 | Draven | 0.00 | 0.00 | 0.00 |  |
| 65 | Elise | 0.00 | 0.00 | 0.00 |  |
| 66 | Ezreal | 0.00 | 0.00 | 0.00 |  |
| 67 | Gnar | 0.00 | 0.00 | 0.00 |  |
| 68 | Jayce | 0.00 | 0.00 | 0.00 |  |
| 69 | Kai'Sa | 0.00 | 0.00 | 0.00 |  |
| 70 | Karma | 0.00 | 0.00 | 0.00 |  |
| 71 | Kennen | 0.00 | 0.00 | 0.00 |  |
| 72 | Kindred | 0.00 | 0.00 | 0.00 |  |
| 73 | Kog'Maw | 0.00 | 0.00 | 0.00 |  |
| 74 | LeBlanc | 0.00 | 0.00 | 0.00 |  |
| 75 | Lux | 0.00 | 0.00 | 0.00 |  |
| 76 | Nami | 0.00 | 0.00 | 0.00 |  |
| 77 | Neeko | 0.00 | 0.00 | 0.00 |  |
| 78 | Nidalee | 0.00 | 0.00 | 0.00 |  |
| 79 | Orianna | 0.00 | 0.00 | 0.00 |  |
| 80 | Renata Glasc | 0.00 | 0.00 | 0.00 |  |
| 81 | Senna | 0.00 | 0.00 | 0.00 |  |
| 82 | Seraphine | 0.00 | 0.00 | 0.00 |  |
| 83 | Smolder | 0.00 | 0.00 | 0.00 |  |
| 84 | Sona | 0.00 | 0.00 | 0.00 |  |
| 85 | Soraka | 0.00 | 0.00 | 0.00 |  |
| 86 | Swain | 0.00 | 0.00 | 0.00 |  |
| 87 | Syndra | 0.00 | 0.00 | 0.00 |  |
| 88 | Twitch | 0.00 | 0.00 | 0.00 |  |
| 89 | Vayne | 0.00 | 0.00 | 0.00 |  |
| 90 | Yunara | 0.00 | 0.00 | 0.00 |  |
| 91 | Zeri | 0.00 | 0.00 | 0.00 |  |
| 92 | Ziggs | 0.00 | 0.00 | 0.00 |  |
| 93 | Zilean | 0.00 | 0.00 | 0.00 |  |
| 94 | Zoe | 0.00 | 0.00 | 0.00 |  |
| 95 | Zyra | 0.00 | 0.00 | 0.00 |  |
| 96 | Ornn | -0.01 | 0.16 | 0.17 |  |
| 97 | Volibear | -0.02 | 0.16 | 0.18 |  |
| 98 | Shen | -0.03 | 0.60 | 0.63 | attack block (Spirit's Refuge) |
| 99 | Thresh | -0.04 | 0.00 | 0.04 |  |
| 100 | Varus | -0.05 | 0.00 | 0.05 |  |
| 101 | Poppy | -0.06 | 0.41 | 0.47 |  |
| 102 | Aurelion Sol | -0.06 | 0.00 | 0.06 |  |
| 103 | Graves | -0.06 | 0.00 | 0.06 |  |
| 104 | Viego | -0.07 | 0.16 | 0.23 |  |
| 105 | Amumu | -0.08 | 0.19 | 0.27 |  |
| 106 | Zac | -0.11 | 0.37 | 0.48 |  |
| 107 | Illaoi | -0.11 | 0.16 | 0.27 |  |
| 108 | Sett | -0.11 | 0.16 | 0.27 |  |
| 109 | Shyvana | -0.11 | 0.16 | 0.27 |  |
| 110 | Rakan | -0.11 | 0.00 | 0.11 |  |
| 111 | Ivern | -0.12 | 0.00 | 0.12 |  |
| 112 | Briar | -0.13 | 0.00 | 0.13 |  |
| 113 | Sylas | -0.13 | 0.00 | 0.13 |  |
| 114 | Urgot | -0.13 | 0.00 | 0.13 |  |
| 115 | Quinn | -0.14 | 0.00 | 0.14 |  |
| 116 | Rammus | -0.15 | 0.27 | 0.42 |  |
| 117 | Lillia | -0.15 | 0.00 | 0.15 |  |
| 118 | Wukong | -0.17 | 0.00 | 0.17 |  |
| 119 | Rell | -0.17 | 0.00 | 0.17 |  |
| 120 | Akali | -0.18 | 0.00 | 0.18 |  |
| 121 | Ambessa | -0.18 | 0.00 | 0.18 |  |
| 122 | Bel'Veth | -0.18 | 0.00 | 0.18 |  |
| 123 | Ekko | -0.18 | 0.00 | 0.18 |  |
| 124 | Lee Sin | -0.18 | 0.00 | 0.18 |  |
| 125 | Qiyana | -0.18 | 0.00 | 0.18 |  |
| 126 | Riven | -0.18 | 0.00 | 0.18 |  |
| 127 | Talon | -0.18 | 0.00 | 0.18 |  |
| 128 | Caitlyn | -0.22 | 0.06 | 0.28 |  |
| 129 | Singed | -0.23 | 0.30 | 0.53 |  |
| 130 | Irelia | -0.23 | 0.00 | 0.23 |  |
| 131 | Vi | -0.24 | 0.16 | 0.40 |  |
| 132 | Akshan | -0.24 | 0.00 | 0.24 |  |
| 133 | Aatrox | -0.25 | 0.00 | 0.25 |  |
| 134 | Nautilus | -0.25 | 0.00 | 0.25 |  |
| 135 | Tryndamere | -0.25 | 0.00 | 0.25 |  |
| 136 | Nasus | -0.26 | 0.27 | 0.53 |  |
| 137 | Pyke | -0.26 | 0.00 | 0.26 |  |
| 138 | Vel'Koz | -0.26 | 0.00 | 0.26 |  |
| 139 | Diana | -0.27 | 0.00 | 0.27 |  |
| 140 | Kassadin | -0.27 | 0.00 | 0.27 |  |
| 141 | Kha'Zix | -0.27 | 0.00 | 0.27 |  |
| 142 | Leona | -0.27 | 0.00 | 0.27 |  |
| 143 | Locke | -0.27 | 0.00 | 0.27 |  |
| 144 | Renekton | -0.27 | 0.00 | 0.27 |  |
| 145 | Sejuani | -0.27 | 0.00 | 0.27 |  |
| 146 | Jhin | -0.28 | 0.00 | 0.28 |  |
| 147 | Lucian | -0.28 | 0.00 | 0.28 |  |
| 148 | Miss Fortune | -0.28 | 0.00 | 0.28 |  |
| 149 | Xerath | -0.31 | 0.00 | 0.31 |  |
| 150 | Ryze | -0.35 | 0.00 | 0.35 |  |
| 151 | Twisted Fate | -0.35 | 0.00 | 0.35 |  |
| 152 | Gragas | -0.37 | 0.00 | 0.37 |  |
| 153 | Fiddlesticks | -0.38 | 0.00 | 0.38 |  |
| 154 | Garen | -0.39 | 0.11 | 0.50 |  |
| 155 | Janna | -0.40 | 0.00 | 0.40 |  |
| 156 | Karthus | -0.41 | 0.00 | 0.41 |  |
| 157 | Mordekaiser | -0.44 | 0.06 | 0.50 |  |
| 158 | Katarina | -0.46 | 0.00 | 0.46 |  |
| 159 | Skarner | -0.47 | 0.06 | 0.53 |  |
| 160 | Taliyah | -0.48 | 0.00 | 0.48 |  |
| 161 | Darius | -0.50 | 0.00 | 0.50 |  |
| 162 | Trundle | -0.50 | 0.00 | 0.50 |  |
| 163 | Yorick | -0.50 | 0.00 | 0.50 |  |
| 164 | Tahm Kench | -0.51 | 0.00 | 0.51 |  |
| 165 | Blitzcrank | -0.53 | 0.00 | 0.53 |  |
| 166 | Cho'Gath | -0.53 | 0.00 | 0.53 |  |
| 167 | Dr. Mundo | -0.53 | 0.00 | 0.53 |  |
| 168 | Rumble | -0.53 | 0.00 | 0.53 |  |
| 169 | Taric | -0.53 | 0.00 | 0.53 |  |
| 170 | Naafiri | -0.55 | 0.00 | 0.55 |  |
| 171 | Galio | -0.73 | 0.00 | 0.73 |  |
| 172 | Nunu & Willump | -0.78 | 0.12 | 0.90 |  |

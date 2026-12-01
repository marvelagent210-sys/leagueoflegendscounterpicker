# Counters to Vayne (patch 26.21)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Vayne: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Vayne wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Vayne --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Fiora | +0.86 | +1.00 | +1.00 | +1.00 | +0.31 | +1.00 | +0.18 |
| 2 | Kayle | +0.80 | +1.00 | +1.00 | +1.00 | +0.37 | – | −0.64 |
| 3 | Teemo | +0.79 | +1.00 | +1.00 | +1.00 | +0.05 | – | +0.01 |
| 4 | K'Sante | +0.78 | +1.00 | +1.00 | +1.00 | +0.05 | +1.00 | −0.59 |
| 5 | Heimerdinger | +0.69 | +1.00 | +0.67 | +1.00 | +0.08 | – | −0.23 |
| 6 | Yorick | +0.36 | −0.82 | +1.00 | +1.00 | −0.16 | +1.00 | +0.76 |
| 7 | Kog'Maw | +0.26 | +1.00 | +0.00 | +0.00 | +0.12 | – | −0.66 |
| 8 | Shyvana | +0.24 | −0.56 | +1.00 | +1.00 | −0.16 | +0.00 | −0.86 |
| 9 | Ivern | +0.23 | −0.11 | +1.00 | +0.00 | −0.08 | – | −0.06 |
| 10 | Camille | +0.03 | +1.00 | −1.00 | +1.00 | −0.17 | −1.00 | −0.93 |
| 11 | Aphelios | −0.06 | +1.00 | −1.00 | +0.00 | −0.02 | – | −0.93 |
| 12 | Graves | −0.10 | +1.00 | +0.00 | −1.00 | +0.01 | −1.00 | −0.94 |
| 13 | Azir | −0.24 | +1.00 | −1.00 | −1.00 | +0.04 | – | −0.48 |
| 14 | Gangplank | −0.36 | +1.00 | −1.00 | −1.00 | −0.30 | −1.00 | −0.20 |
| 15 | Bel'Veth | −0.41 | −1.00 | +0.83 | −1.00 | −0.10 | −1.00 | −0.98 |
| 16 | Nasus | −0.43 | −1.00 | −1.00 | +1.00 | −0.12 | −1.00 | −0.17 |
| 17 | Trundle | −0.44 | −1.00 | −1.00 | +1.00 | −0.32 | −1.00 | +0.20 |
| 18 | Yasuo | −0.45 | −0.39 | −0.47 | −0.71 | +0.03 | −1.00 | +0.05 |
| 19 | Darius | −0.46 | −1.00 | −1.00 | +1.00 | −0.15 | −1.00 | −0.82 |
| 20 | Nilah | −0.62 | −1.00 | −1.00 | +0.00 | +0.01 | −1.00 | −0.43 |
| 21 | Aatrox | −0.64 | −1.00 | −0.03 | −1.00 | −0.22 | −1.00 | −0.95 |
| 22 | Sion | −0.64 | −0.41 | −1.00 | −1.00 | −0.08 | −1.00 | +0.42 |
| 23 | Lulu | −0.66 | −1.00 | −1.00 | −0.24 | +0.03 | – | −0.93 |
| 24 | Aurelion Sol | −0.75 | −1.00 | −1.00 | −1.00 | +0.47 | – | −0.86 |
| 25 | Ziggs | −0.76 | −1.00 | −1.00 | −1.00 | +0.10 | – | +0.10 |
| 26 | Lissandra | −0.76 | −1.00 | −1.00 | −1.00 | +0.18 | – | −0.23 |
| 27 | Annie | −0.76 | −1.00 | −1.00 | −1.00 | +0.07 | – | +0.10 |
| 28 | Zeri | −0.76 | −1.00 | −1.00 | −1.00 | +0.07 | – | +0.04 |
| 29 | Poppy | −0.77 | −1.00 | −1.00 | −1.00 | +0.17 | −1.00 | +0.17 |
| 30 | Udyr | −0.77 | −1.00 | −1.00 | −1.00 | −0.10 | −1.00 | +0.95 |
| 31 | Orianna | −0.77 | −1.00 | −1.00 | −1.00 | +0.03 | – | +0.00 |
| 32 | Zac | −0.77 | −0.57 | −1.00 | −1.00 | −0.38 | −1.00 | −0.50 |
| 33 | Syndra | −0.78 | −1.00 | −1.00 | −1.00 | +0.01 | – | +0.01 |
| 34 | Varus | −0.78 | −1.00 | −1.00 | −1.00 | −0.03 | – | +0.11 |
| 35 | Hwei | −0.78 | −1.00 | −1.00 | −1.00 | +0.03 | – | −0.09 |
| 36 | Aurora | −0.78 | −1.00 | −1.00 | −1.00 | +0.03 | – | −0.09 |
| 37 | Fiddlesticks | −0.78 | −1.00 | −1.00 | −1.00 | +0.00 | – | −0.04 |
| 38 | Gragas | −0.78 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | +0.18 |
| 39 | Evelynn | −0.78 | −1.00 | −1.00 | −1.00 | +0.10 | −1.00 | +0.08 |
| 40 | Zilean | −0.78 | −1.00 | −1.00 | −1.00 | −0.04 | – | +0.06 |
| 41 | Karma | −0.78 | −1.00 | −1.00 | −1.00 | +0.02 | – | −0.16 |
| 42 | Corki | −0.78 | −1.00 | −1.00 | −1.00 | +0.08 | – | −0.35 |
| 43 | Lucian | −0.79 | −1.00 | −1.00 | −1.00 | −0.08 | – | +0.09 |
| 44 | Zyra | −0.79 | −1.00 | −1.00 | −1.00 | +0.03 | – | −0.25 |
| 45 | Milio | −0.79 | −1.00 | −1.00 | −1.00 | +0.18 | – | −0.70 |
| 46 | Cassiopeia | −0.79 | −1.00 | −1.00 | −1.00 | +0.04 | – | −0.30 |
| 47 | Taliyah | −0.79 | −1.00 | −1.00 | −1.00 | +0.01 | – | −0.22 |
| 48 | Ahri | −0.79 | −1.00 | −1.00 | −1.00 | −0.09 | – | +0.09 |
| 49 | Vel'Koz | −0.79 | −1.00 | −1.00 | −1.00 | +0.10 | – | −0.50 |
| 50 | Dr. Mundo | −0.79 | −1.00 | −1.00 | −1.00 | −0.08 | −1.00 | +0.48 |
| 51 | Gnar | −0.79 | −1.00 | −1.00 | −1.00 | −0.00 | −1.00 | +0.23 |
| 52 | Warwick | −0.79 | −1.00 | −1.00 | −1.00 | +0.29 | −1.00 | −0.70 |
| 53 | Senna | −0.79 | −1.00 | −1.00 | −1.00 | −0.00 | – | −0.28 |
| 54 | Soraka | −0.79 | −1.00 | −1.00 | −1.00 | +0.01 | – | −0.34 |
| 55 | Rakan | −0.80 | −1.00 | −1.00 | −1.00 | −0.05 | −1.00 | +0.23 |
| 56 | Jarvan IV | −0.80 | −1.00 | −1.00 | −1.00 | −0.10 | −1.00 | +0.38 |
| 57 | Ezreal | −0.80 | −1.00 | −1.00 | −1.00 | +0.03 | – | −0.41 |
| 58 | Veigar | −0.80 | −1.00 | −1.00 | −1.00 | −0.03 | – | −0.26 |
| 59 | Sivir | −0.80 | −1.00 | −1.00 | −1.00 | +0.06 | – | −0.54 |
| 60 | Zed | −0.80 | −1.00 | −1.00 | −1.00 | −0.23 | −1.00 | +0.71 |
| 61 | Kennen | −0.80 | −1.00 | −1.00 | −1.00 | −0.19 | – | +0.19 |
| 62 | Malzahar | −0.80 | −1.00 | −1.00 | −1.00 | +0.07 | – | −0.57 |
| 63 | Lillia | −0.80 | −1.00 | −1.00 | −1.00 | −0.05 | −1.00 | +0.16 |
| 64 | Bard | −0.80 | −1.00 | −1.00 | −1.00 | −0.09 | – | −0.14 |
| 65 | Ambessa | −0.80 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | +0.10 |
| 66 | Mel | −0.80 | −1.00 | −1.00 | −1.00 | +0.08 | – | −0.66 |
| 67 | Xayah | −0.80 | −1.00 | −1.00 | −1.00 | +0.14 | – | −0.84 |
| 68 | Lux | −0.80 | −1.00 | −1.00 | −1.00 | +0.02 | – | −0.49 |
| 69 | Ashe | −0.80 | −1.00 | −1.00 | −1.00 | +0.00 | – | −0.43 |
| 70 | Samira | −0.80 | −1.00 | −1.00 | −1.00 | +0.07 | – | −0.67 |
| 71 | Neeko | −0.80 | −1.00 | −1.00 | −1.00 | −0.09 | – | −0.19 |
| 72 | Twisted Fate | −0.80 | −1.00 | −1.00 | −1.00 | −0.00 | – | −0.46 |
| 73 | LeBlanc | −0.80 | −1.00 | −1.00 | −1.00 | +0.00 | – | −0.49 |
| 74 | Hecarim | −0.80 | −1.00 | −1.00 | −1.00 | −0.10 | −1.00 | +0.20 |
| 75 | Kassadin | −0.81 | −1.00 | −1.00 | −1.00 | −0.10 | −1.00 | +0.20 |
| 76 | Nautilus | −0.81 | −1.00 | −1.00 | −1.00 | +0.00 | −1.00 | −0.13 |
| 77 | Janna | −0.81 | −1.00 | −1.00 | −1.00 | +0.04 | – | −0.63 |
| 78 | Rengar | −0.81 | −1.00 | −1.00 | −1.00 | +0.13 | −1.00 | −0.54 |
| 79 | Master Yi | −0.81 | −1.00 | −1.00 | −1.00 | −0.11 | −1.00 | +0.19 |
| 80 | Morgana | −0.81 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −0.24 |
| 81 | Yuumi | −0.81 | −1.00 | −1.00 | −1.00 | −0.08 | −1.00 | +0.02 |
| 82 | Zoe | −0.81 | −1.00 | −1.00 | −1.00 | +0.02 | – | −0.65 |
| 83 | Jinx | −0.81 | −1.00 | −1.00 | −1.00 | +0.05 | – | −0.78 |
| 84 | Sona | −0.81 | −1.00 | −1.00 | −1.00 | −0.02 | – | −0.56 |
| 85 | Olaf | −0.81 | −1.00 | −1.00 | −1.00 | −0.12 | −1.00 | +0.09 |
| 86 | Elise | −0.81 | −1.00 | −1.00 | −1.00 | −0.15 | – | −0.21 |
| 87 | Miss Fortune | −0.82 | −1.00 | −1.00 | −1.00 | +0.02 | – | −0.76 |
| 88 | Yunara | −0.82 | −1.00 | −1.00 | −1.00 | +0.05 | – | −0.83 |
| 89 | Nocturne | −0.82 | −1.00 | −1.00 | −1.00 | −0.13 | −1.00 | +0.06 |
| 90 | Akshan | −0.82 | −1.00 | −1.00 | −1.00 | +0.03 | – | −0.79 |
| 91 | Jhin | −0.82 | −1.00 | −1.00 | −1.00 | +0.08 | – | −0.97 |
| 92 | Malphite | −0.82 | −1.00 | −1.00 | −1.00 | −0.17 | −1.00 | +0.13 |
| 93 | Lee Sin | −0.82 | −1.00 | −1.00 | −1.00 | −0.06 | −1.00 | −0.23 |
| 94 | Sylas | −0.82 | −1.00 | −1.00 | −1.00 | −0.08 | −1.00 | −0.18 |
| 95 | Zaahen | −0.82 | −1.00 | −1.00 | −0.94 | −0.20 | −1.00 | −0.07 |
| 96 | Anivia | −0.82 | −1.00 | −1.00 | −1.00 | −0.24 | – | −0.09 |
| 97 | Swain | −0.82 | −1.00 | −1.00 | −1.00 | −0.00 | – | −0.80 |
| 98 | Rammus | −0.82 | −1.00 | −1.00 | −1.00 | −0.16 | −1.00 | +0.04 |
| 99 | Nami | −0.83 | −1.00 | −1.00 | −1.00 | +0.02 | – | −0.93 |
| 100 | Vex | −0.83 | −1.00 | −1.00 | −1.00 | +0.03 | – | −0.98 |
| 101 | Tryndamere | −0.83 | −1.00 | −1.00 | −1.00 | −0.23 | −1.00 | +0.12 |
| 102 | Draven | −0.83 | −1.00 | −1.00 | −1.00 | +0.02 | – | −0.96 |
| 103 | Viktor | −0.83 | −1.00 | −1.00 | −1.00 | −0.00 | – | −0.93 |
| 104 | Sejuani | −0.83 | −1.00 | −1.00 | −1.00 | −0.17 | −1.00 | −0.10 |
| 105 | Jax | −0.83 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −0.63 |
| 106 | Kindred | −0.83 | −1.00 | −1.00 | −1.00 | +0.00 | – | −0.96 |
| 107 | Xerath | −0.83 | −1.00 | −1.00 | −1.00 | −0.00 | – | −0.94 |
| 108 | Quinn | −0.83 | −1.00 | −1.00 | −1.00 | −0.06 | – | −0.78 |
| 109 | Akali | −0.83 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | −0.60 |
| 110 | Jayce | −0.83 | −1.00 | −1.00 | −1.00 | −0.15 | −1.00 | −0.18 |
| 111 | Pyke | −0.83 | −1.00 | −1.00 | −1.00 | −0.24 | −1.00 | +0.06 |
| 112 | Kha'Zix | −0.83 | −1.00 | −1.00 | −1.00 | −0.31 | −1.00 | +0.28 |
| 113 | Nidalee | −0.83 | −1.00 | −1.00 | −1.00 | −0.03 | – | −0.90 |
| 114 | Blitzcrank | −0.83 | −1.00 | −1.00 | −1.00 | −0.14 | −1.00 | −0.29 |
| 115 | Smolder | −0.84 | −1.00 | −1.00 | −1.00 | −0.02 | – | −0.98 |
| 116 | Taric | −0.84 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | −0.50 |
| 117 | Ornn | −0.84 | −1.00 | −1.00 | −1.00 | −0.12 | −1.00 | −0.38 |
| 118 | Qiyana | −0.84 | −1.00 | −1.00 | −1.00 | −0.20 | −1.00 | −0.13 |
| 119 | Caitlyn | −0.84 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.85 |
| 120 | Seraphine | −0.84 | −1.00 | −1.00 | −1.00 | −0.11 | – | −0.76 |
| 121 | Tahm Kench | −0.84 | −1.00 | −1.00 | −1.00 | −0.18 | −1.00 | −0.25 |
| 122 | Ryze | −0.84 | −1.00 | −1.00 | −1.00 | −0.04 | – | −1.00 |
| 123 | Renata Glasc | −0.84 | −1.00 | −1.00 | −1.00 | −0.05 | – | −0.96 |
| 124 | Brand | −0.84 | −1.00 | −1.00 | −1.00 | −0.15 | – | −0.67 |
| 125 | Skarner | −0.84 | −1.00 | −1.00 | −1.00 | −0.25 | −1.00 | −0.05 |
| 126 | Shaco | −0.84 | −1.00 | −1.00 | −1.00 | −0.16 | −1.00 | −0.33 |
| 127 | Rek'Sai | −0.84 | −1.00 | −1.00 | −1.00 | −0.28 | −1.00 | +0.03 |
| 128 | Ekko | −0.84 | −1.00 | −1.00 | −1.00 | −0.14 | −1.00 | −0.45 |
| 129 | Leona | −0.84 | −1.00 | −1.00 | −1.00 | −0.12 | −1.00 | −0.52 |
| 130 | Twitch | −0.84 | −1.00 | −1.00 | −1.00 | −0.08 | – | −0.96 |
| 131 | Mordekaiser | −0.84 | −1.00 | −1.00 | −1.00 | −0.15 | −1.00 | −0.46 |
| 132 | Wukong | −0.85 | −1.00 | −1.00 | −1.00 | −0.33 | −1.00 | +0.07 |
| 133 | Rumble | −0.85 | −1.00 | −1.00 | −1.00 | −0.09 | −1.00 | −0.65 |
| 134 | Shen | −0.85 | −1.00 | −1.00 | −1.00 | −0.14 | −1.00 | −0.51 |
| 135 | Fizz | −0.85 | −1.00 | −1.00 | −1.00 | −0.12 | −1.00 | −0.59 |
| 136 | Xin Zhao | −0.85 | −1.00 | −1.00 | −1.00 | −0.18 | −1.00 | −0.44 |
| 137 | Kalista | −0.85 | −1.00 | −1.00 | −1.00 | −0.21 | – | −0.69 |
| 138 | Nunu & Willump | −0.85 | −1.00 | −1.00 | −1.00 | −0.12 | −1.00 | −0.67 |
| 139 | Tristana | −0.85 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | −0.89 |
| 140 | Braum | −0.85 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | −0.82 |
| 141 | Amumu | −0.85 | −1.00 | −1.00 | −1.00 | −0.21 | −1.00 | −0.46 |
| 142 | Naafiri | −0.85 | −1.00 | −1.00 | −1.00 | −0.13 | −1.00 | −0.69 |
| 143 | Pantheon | −0.86 | −1.00 | −1.00 | −1.00 | −0.13 | −1.00 | −0.72 |
| 144 | Thresh | −0.86 | −1.00 | −1.00 | −1.00 | −0.14 | −1.00 | −0.69 |
| 145 | Kai'Sa | −0.86 | −1.00 | −1.00 | −1.00 | −0.17 | – | −0.91 |
| 146 | Kayn | −0.86 | −1.00 | −1.00 | −1.00 | −0.21 | −1.00 | −0.54 |
| 147 | Irelia | −0.86 | −1.00 | −1.00 | −1.00 | −0.12 | −1.00 | −0.83 |
| 148 | Karthus | −0.86 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | −0.99 |
| 149 | Sett | −0.86 | −1.00 | −1.00 | −1.00 | −0.17 | −1.00 | −0.70 |
| 150 | Vi | −0.86 | −1.00 | −1.00 | −1.00 | −0.26 | −1.00 | −0.45 |
| 151 | Illaoi | −0.86 | −1.00 | −1.00 | −1.00 | −0.19 | −1.00 | −0.69 |
| 152 | Garen | −0.86 | −1.00 | −1.00 | −1.00 | −0.20 | −1.00 | −0.66 |
| 153 | Urgot | −0.86 | −1.00 | −1.00 | −1.00 | −0.16 | −1.00 | −0.82 |
| 154 | Vladimir | −0.86 | −1.00 | −1.00 | −1.00 | −0.26 | −1.00 | −0.53 |
| 155 | Maokai | −0.87 | −1.00 | −1.00 | −1.00 | −0.15 | −1.00 | −0.86 |
| 156 | Kled | −0.87 | −1.00 | −1.00 | −1.00 | −0.26 | −1.00 | −0.54 |
| 157 | Alistar | −0.87 | −1.00 | −1.00 | −1.00 | −0.27 | −1.00 | −0.54 |
| 158 | Locke | −0.87 | −1.00 | −1.00 | −1.00 | −0.28 | −1.00 | −0.53 |
| 159 | Cho'Gath | −0.87 | −1.00 | −1.00 | −1.00 | −0.16 | −1.00 | −0.89 |
| 160 | Volibear | −0.87 | −1.00 | −1.00 | −1.00 | −0.21 | −1.00 | −0.76 |
| 161 | Galio | −0.87 | −1.00 | −1.00 | −1.00 | −0.24 | −1.00 | −0.75 |
| 162 | Viego | −0.87 | −1.00 | −1.00 | −1.00 | −0.22 | −1.00 | −0.83 |
| 163 | Diana | −0.88 | −1.00 | −1.00 | −1.00 | −0.22 | −1.00 | −0.84 |
| 164 | Renekton | −0.88 | −1.00 | −1.00 | −1.00 | −0.32 | −1.00 | −0.58 |
| 165 | Katarina | −0.88 | −1.00 | −1.00 | −1.00 | −0.31 | −1.00 | −0.61 |
| 166 | Riven | −0.88 | −1.00 | −1.00 | −1.00 | −0.32 | −1.00 | −0.63 |
| 167 | Gwen | −0.88 | −1.00 | −1.00 | −1.00 | −0.52 | −1.00 | −0.05 |
| 168 | Singed | −0.88 | −1.00 | −1.00 | −1.00 | −0.54 | −1.00 | −0.04 |
| 169 | Rell | −0.89 | −1.00 | −1.00 | −1.00 | −0.25 | −1.00 | −1.00 |
| 170 | Yone | −0.90 | −1.00 | −1.00 | −1.00 | −0.38 | −1.00 | −0.79 |
| 171 | Talon | −0.91 | −1.00 | −1.00 | −1.00 | −0.40 | −1.00 | −0.93 |
| 172 | Briar | −0.91 | −1.00 | −1.00 | −1.00 | −0.48 | −1.00 | −0.69 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Vayne's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Vayne's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Vayne` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Fizz (net +0.84)

- **0.70** untargetable: Playful makes Fizz untargetable, dodging Vayne's Condemn. Untargetable for 0.75 s; Condemn takes 0.5 s to land, enough to react. (Fizz E Playful → Vayne E Condemn)
- **0.39** untargetable: Playful makes Fizz untargetable, dodging Vayne's Tumble. Untargetable for 0.75 s; Tumble takes 0.6 s to land, enough to react. (Fizz E Playful → Vayne Q Tumble)
- **0.14** reveal: Chum the Waters reveals Vayne through Final Hour's stealth. (Fizz R Chum the Waters → Vayne R Final Hour)
- Watch out: Vayne's basic attacks reach 375 units farther than Fizz's (550 vs 175 attack range).

#### 2. Teemo (net +0.80)

- **0.57** blind: Blinding Dart's blind makes Vayne's basic attacks miss for 3 s. Blind for 3 s on a 7 s cooldown. (Teemo Q Blinding Dart → Vayne basic attacks)
- **0.46** blind: Blinding Dart's blind makes Vayne's Tumble, an empowered attack, miss. Blind for 3 s. (Teemo Q Blinding Dart → Vayne Q Tumble)

#### 3. Yasuo (net +0.69)

- **0.58** projectile block: Wind Wall blocks Vayne's Condemn, a projectile. Wind Wall for 4 s, long enough to use ahead of Condemn. (Yasuo W Wind Wall → Vayne E Condemn)
- **0.47** projectile block: Wind Wall blocks Vayne's basic attacks, which are projectiles. Wind Wall lasts 4 s on a 17 s cooldown. (Yasuo W Wind Wall → Vayne basic attacks)
- **0.14** reveal: Last Breath reveals Vayne through Final Hour's stealth. (Yasuo R Last Breath → Vayne R Final Hour)
- Watch out: Vayne's basic attacks reach 375 units farther than Yasuo's (550 vs 175 attack range).

#### 4. Samira (net +0.69)

- **0.51** projectile block: Blade Whirl blocks Vayne's Condemn, a projectile. Blade Whirl for 0.75 s; Condemn takes 0.5 s to land, enough to react. (Samira W Blade Whirl → Vayne E Condemn)
- **0.36** projectile block: Blade Whirl blocks Vayne's basic attacks, which are projectiles. Blade Whirl lasts 0.75 s on a 22 s cooldown. (Samira W Blade Whirl → Vayne basic attacks)

#### 5. Mel (net +0.65)

- **0.47** projectile block: Rebuttal blocks Vayne's Condemn, a projectile. Rebuttal for 0.75 s; Condemn takes 0.5 s to land, enough to react. (Mel W Rebuttal → Vayne E Condemn)
- **0.36** projectile block: Rebuttal blocks Vayne's basic attacks, which are projectiles. Rebuttal lasts 0.75 s on a 26 s cooldown. (Mel W Rebuttal → Vayne basic attacks)

#### 6. Braum (net +0.57)

- **0.70** projectile block: Unbreakable blocks Vayne's Condemn, a projectile. Unbreakable for 4 s, long enough to use ahead of Condemn. (Braum E Unbreakable → Vayne E Condemn)
- **0.60** projectile block: Unbreakable blocks Vayne's basic attacks, which are projectiles. Unbreakable lasts 4 s on a 8 s cooldown. (Braum E Unbreakable → Vayne basic attacks)
- Watch out: Vayne's basic attacks reach 425 units farther than Braum's (550 vs 125 attack range).

#### 7. Sivir (net +0.56)

- **0.56** spell shield: Spell Shield's spell shield blocks Vayne's Condemn. Spell shield for 1.5 s, long enough to use ahead of Condemn. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Vayne E Condemn)

#### 8. Lulu (net +0.54)

- **0.40** disarm: Whimsy disarms Vayne for 2 s: no basic attacks. Disarm for 2 s on a 18 s cooldown. (Lulu W Whimsy → Vayne basic attacks)
- **0.14** reveal: Help, Pix! reveals Vayne through Final Hour's stealth. (Lulu E Help, Pix! → Vayne R Final Hour)

#### 9. Morgana (net +0.53)

- **0.60** cc immunity: Black Shield makes Morgana immune to Vayne's Condemn (airborne, stun). Immune for 5 s, long enough to use ahead of Condemn. (Morgana E Black Shield → Vayne E Condemn)
- **0.14** reveal: Soul Shackles reveals Vayne through Final Hour's stealth. (Morgana R Soul Shackles → Vayne R Final Hour)
- Watch out: Vayne's basic attacks reach 100 units farther than Morgana's (550 vs 450 attack range).

#### 10. Yuumi (net +0.52)

- **0.70** untargetable: You and Me! makes Yuumi untargetable, dodging Vayne's Condemn. Untargetable for ?; Condemn takes 0.5 s to land, enough to react. Does not destroy inbound projectiles, special cased to be targetable to turrets. (Yuumi W You and Me! → Vayne E Condemn)
- **0.70** untargetable: You and Me! makes Yuumi untargetable, dodging Vayne's Tumble. Untargetable for ?; Tumble takes 0.6 s to land, enough to react. Does not destroy inbound projectiles, special cased to be targetable to turrets. (Yuumi W You and Me! → Vayne Q Tumble)
- Watch out: Condemn's airborne interrupts Yuumi's Final Chapter (normal channel).

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Fizz | +0.84 | 1.04 | 0.20 |  |
| 2 | Teemo | +0.80 | 0.80 | 0.00 | blind (Blinding Dart), blind (Blinding Dart) |
| 3 | Yasuo | +0.69 | 0.96 | 0.27 | projectile block (Wind Wall), projectile block (Wind Wall) |
| 4 | Samira | +0.69 | 0.69 | 0.00 | projectile block (Blade Whirl) |
| 5 | Mel | +0.65 | 0.65 | 0.00 | projectile block (Rebuttal) |
| 6 | Braum | +0.57 | 1.00 | 0.43 | projectile block (Unbreakable), projectile block (Unbreakable) |
| 7 | Sivir | +0.56 | 0.56 | 0.00 |  |
| 8 | Lulu | +0.54 | 0.54 | 0.00 | disarm (Whimsy) |
| 9 | Morgana | +0.53 | 0.74 | 0.21 |  |
| 10 | Yuumi | +0.52 | 1.05 | 0.53 |  |
| 11 | Kled | +0.52 | 0.68 | 0.16 |  |
| 12 | Lissandra | +0.52 | 0.52 | 0.00 |  |
| 13 | Vladimir | +0.49 | 0.77 | 0.28 |  |
| 14 | Aurora | +0.49 | 0.49 | 0.00 |  |
| 15 | Bard | +0.49 | 0.49 | 0.00 |  |
| 16 | Xayah | +0.48 | 0.48 | 0.00 |  |
| 17 | Fiora | +0.46 | 0.89 | 0.43 |  |
| 18 | Hwei | +0.46 | 0.46 | 0.00 |  |
| 19 | Maokai | +0.45 | 0.88 | 0.43 |  |
| 20 | Kayle | +0.45 | 0.45 | 0.00 |  |
| 21 | Milio | +0.36 | 0.36 | 0.00 |  |
| 22 | Vex | +0.35 | 0.35 | 0.00 |  |
| 23 | Nocturne | +0.34 | 0.77 | 0.43 |  |
| 24 | Cassiopeia | +0.33 | 0.33 | 0.00 |  |
| 25 | Gwen | +0.30 | 0.73 | 0.43 |  |
| 26 | Camille | +0.29 | 0.50 | 0.21 |  |
| 27 | Karma | +0.28 | 0.28 | 0.00 |  |
| 28 | Udyr | +0.27 | 0.70 | 0.43 |  |
| 29 | Rek'Sai | +0.26 | 0.53 | 0.27 |  |
| 30 | Kalista | +0.26 | 0.26 | 0.00 |  |
| 31 | Jax | +0.22 | 0.65 | 0.43 | attack dodge (Counter Strike) |
| 32 | Nilah | +0.21 | 0.56 | 0.35 | attack dodge (Jubilant Veil) |
| 33 | Evelynn | +0.20 | 0.49 | 0.29 |  |
| 34 | Shaco | +0.20 | 0.49 | 0.29 |  |
| 35 | Zed | +0.19 | 0.48 | 0.29 |  |
| 36 | Ahri | +0.18 | 0.18 | 0.00 |  |
| 37 | Jinx | +0.18 | 0.18 | 0.00 |  |
| 38 | Malzahar | +0.17 | 0.57 | 0.40 |  |
| 39 | Veigar | +0.17 | 0.17 | 0.00 |  |
| 40 | Viktor | +0.17 | 0.17 | 0.00 |  |
| 41 | Elise | +0.14 | 0.14 | 0.00 |  |
| 42 | Kai'Sa | +0.14 | 0.14 | 0.00 |  |
| 43 | LeBlanc | +0.14 | 0.14 | 0.00 |  |
| 44 | Nidalee | +0.14 | 0.14 | 0.00 |  |
| 45 | Renata Glasc | +0.14 | 0.14 | 0.00 |  |
| 46 | Tristana | +0.14 | 0.14 | 0.00 |  |
| 47 | Zyra | +0.14 | 0.14 | 0.00 |  |
| 48 | Master Yi | +0.13 | 0.73 | 0.60 |  |
| 49 | Caitlyn | +0.09 | 0.37 | 0.28 |  |
| 50 | Zaahen | +0.07 | 0.34 | 0.27 |  |
| 51 | Thresh | +0.07 | 0.14 | 0.07 |  |
| 52 | Annie | +0.04 | 0.04 | 0.00 |  |
| 53 | Yone | +0.02 | 0.22 | 0.20 |  |
| 54 | Anivia | 0.00 | 0.00 | 0.00 |  |
| 55 | Aphelios | 0.00 | 0.00 | 0.00 |  |
| 56 | Ashe | 0.00 | 0.00 | 0.00 |  |
| 57 | Azir | 0.00 | 0.00 | 0.00 |  |
| 58 | Brand | 0.00 | 0.00 | 0.00 |  |
| 59 | Corki | 0.00 | 0.00 | 0.00 |  |
| 60 | Draven | 0.00 | 0.00 | 0.00 |  |
| 61 | Ezreal | 0.00 | 0.00 | 0.00 |  |
| 62 | Gnar | 0.00 | 0.00 | 0.00 |  |
| 63 | Heimerdinger | 0.00 | 0.00 | 0.00 |  |
| 64 | Jayce | 0.00 | 0.00 | 0.00 |  |
| 65 | Kennen | 0.00 | 0.00 | 0.00 |  |
| 66 | Kindred | 0.00 | 0.00 | 0.00 |  |
| 67 | Kog'Maw | 0.00 | 0.00 | 0.00 |  |
| 68 | Lux | 0.00 | 0.00 | 0.00 |  |
| 69 | Nami | 0.00 | 0.00 | 0.00 |  |
| 70 | Neeko | 0.00 | 0.00 | 0.00 |  |
| 71 | Orianna | 0.00 | 0.00 | 0.00 |  |
| 72 | Senna | 0.00 | 0.00 | 0.00 |  |
| 73 | Seraphine | 0.00 | 0.00 | 0.00 |  |
| 74 | Smolder | 0.00 | 0.00 | 0.00 |  |
| 75 | Sona | 0.00 | 0.00 | 0.00 |  |
| 76 | Soraka | 0.00 | 0.00 | 0.00 |  |
| 77 | Swain | 0.00 | 0.00 | 0.00 |  |
| 78 | Syndra | 0.00 | 0.00 | 0.00 |  |
| 79 | Twitch | 0.00 | 0.00 | 0.00 |  |
| 80 | Yunara | 0.00 | 0.00 | 0.00 |  |
| 81 | Zeri | 0.00 | 0.00 | 0.00 |  |
| 82 | Ziggs | 0.00 | 0.00 | 0.00 |  |
| 83 | Zilean | 0.00 | 0.00 | 0.00 |  |
| 84 | Zoe | 0.00 | 0.00 | 0.00 |  |
| 85 | Lee Sin | -0.01 | 0.28 | 0.29 |  |
| 86 | Rengar | -0.02 | 0.84 | 0.86 |  |
| 87 | Xin Zhao | -0.02 | 0.38 | 0.40 |  |
| 88 | Sylas | -0.06 | 0.14 | 0.20 |  |
| 89 | Briar | -0.07 | 0.14 | 0.21 |  |
| 90 | K'Sante | -0.07 | 0.14 | 0.21 |  |
| 91 | Urgot | -0.07 | 0.14 | 0.21 |  |
| 92 | Malphite | -0.08 | 0.35 | 0.43 |  |
| 93 | Aurelion Sol | -0.08 | 0.00 | 0.08 |  |
| 94 | Graves | -0.09 | 0.00 | 0.09 |  |
| 95 | Varus | -0.11 | 0.00 | 0.11 |  |
| 96 | Shen | -0.13 | 0.61 | 0.74 | attack block (Spirit's Refuge) |
| 97 | Jarvan IV | -0.13 | 0.07 | 0.20 |  |
| 98 | Akshan | -0.14 | 0.14 | 0.28 |  |
| 99 | Akali | -0.15 | 0.14 | 0.29 |  |
| 100 | Ambessa | -0.15 | 0.14 | 0.29 |  |
| 101 | Fiddlesticks | -0.16 | 0.28 | 0.44 |  |
| 102 | Alistar | -0.16 | 0.27 | 0.43 |  |
| 103 | Quinn | -0.18 | 0.00 | 0.18 |  |
| 104 | Rakan | -0.18 | 0.00 | 0.18 |  |
| 105 | Poppy | -0.19 | 0.44 | 0.63 |  |
| 106 | Kayn | -0.20 | 0.52 | 0.72 |  |
| 107 | Hecarim | -0.20 | 0.07 | 0.27 |  |
| 108 | Ornn | -0.20 | 0.07 | 0.27 |  |
| 109 | Twisted Fate | -0.21 | 0.14 | 0.35 |  |
| 110 | Illaoi | -0.22 | 0.21 | 0.43 |  |
| 111 | Volibear | -0.22 | 0.07 | 0.29 |  |
| 112 | Ivern | -0.22 | 0.00 | 0.22 |  |
| 113 | Rammus | -0.24 | 0.43 | 0.67 | attack reflect (Defensive Ball Curl) |
| 114 | Lillia | -0.24 | 0.00 | 0.24 |  |
| 115 | Sett | -0.25 | 0.18 | 0.43 |  |
| 116 | Aatrox | -0.26 | 0.14 | 0.40 |  |
| 117 | Wukong | -0.27 | 0.00 | 0.27 |  |
| 118 | Rell | -0.27 | 0.00 | 0.27 |  |
| 119 | Jhin | -0.28 | 0.00 | 0.28 |  |
| 120 | Lucian | -0.28 | 0.00 | 0.28 |  |
| 121 | Miss Fortune | -0.28 | 0.00 | 0.28 |  |
| 122 | Vel'Koz | -0.28 | 0.00 | 0.28 |  |
| 123 | Amumu | -0.29 | 0.14 | 0.43 |  |
| 124 | Bel'Veth | -0.29 | 0.00 | 0.29 |  |
| 125 | Ekko | -0.29 | 0.00 | 0.29 |  |
| 126 | Qiyana | -0.29 | 0.00 | 0.29 |  |
| 127 | Riven | -0.29 | 0.00 | 0.29 |  |
| 128 | Talon | -0.29 | 0.00 | 0.29 |  |
| 129 | Pantheon | -0.30 | 0.47 | 0.77 |  |
| 130 | Viego | -0.32 | 0.07 | 0.39 |  |
| 131 | Xerath | -0.32 | 0.00 | 0.32 |  |
| 132 | Gangplank | -0.35 | 0.51 | 0.86 |  |
| 133 | Ryze | -0.35 | 0.00 | 0.35 |  |
| 134 | Shyvana | -0.36 | 0.07 | 0.43 |  |
| 135 | Irelia | -0.38 | 0.00 | 0.38 |  |
| 136 | Warwick | -0.40 | 0.53 | 0.93 |  |
| 137 | Janna | -0.40 | 0.00 | 0.40 |  |
| 138 | Nautilus | -0.40 | 0.00 | 0.40 |  |
| 139 | Tryndamere | -0.40 | 0.00 | 0.40 |  |
| 140 | Nasus | -0.43 | 0.43 | 0.86 | attack speed slow (Wither) |
| 141 | Diana | -0.43 | 0.00 | 0.43 |  |
| 142 | Kassadin | -0.43 | 0.00 | 0.43 |  |
| 143 | Kha'Zix | -0.43 | 0.00 | 0.43 |  |
| 144 | Leona | -0.43 | 0.00 | 0.43 |  |
| 145 | Locke | -0.43 | 0.00 | 0.43 |  |
| 146 | Pyke | -0.43 | 0.00 | 0.43 |  |
| 147 | Renekton | -0.43 | 0.00 | 0.43 |  |
| 148 | Sejuani | -0.43 | 0.00 | 0.43 |  |
| 149 | Vi | -0.46 | 0.18 | 0.64 |  |
| 150 | Taliyah | -0.48 | 0.00 | 0.48 |  |
| 151 | Garen | -0.49 | 0.32 | 0.81 |  |
| 152 | Karthus | -0.49 | 0.00 | 0.49 |  |
| 153 | Olaf | -0.52 | 0.34 | 0.86 |  |
| 154 | Singed | -0.52 | 0.34 | 0.86 |  |
| 155 | Naafiri | -0.52 | 0.14 | 0.66 |  |
| 156 | Sion | -0.57 | 0.36 | 0.93 |  |
| 157 | Zac | -0.57 | 0.26 | 0.83 |  |
| 158 | Skarner | -0.58 | 0.28 | 0.86 |  |
| 159 | Gragas | -0.58 | 0.00 | 0.58 |  |
| 160 | Mordekaiser | -0.62 | 0.19 | 0.81 |  |
| 161 | Katarina | -0.71 | 0.00 | 0.71 |  |
| 162 | Darius | -0.81 | 0.00 | 0.81 |  |
| 163 | Trundle | -0.81 | 0.00 | 0.81 |  |
| 164 | Yorick | -0.81 | 0.00 | 0.81 |  |
| 165 | Blitzcrank | -0.86 | 0.00 | 0.86 |  |
| 166 | Cho'Gath | -0.86 | 0.00 | 0.86 |  |
| 167 | Dr. Mundo | -0.86 | 0.00 | 0.86 |  |
| 168 | Rumble | -0.86 | 0.00 | 0.86 |  |
| 169 | Taric | -0.86 | 0.00 | 0.86 |  |
| 170 | Galio | -0.88 | 0.00 | 0.88 |  |
| 171 | Tahm Kench | -0.90 | 0.00 | 0.90 |  |
| 172 | Nunu & Willump | -1.35 | 0.00 | 1.35 |  |

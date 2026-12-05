# Counters to Diana (patch 26.23)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Diana: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Diana wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Diana --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Vayne | +0.88 | +1.00 | +1.00 | +1.00 | +0.23 | +1.00 | +0.86 |
| 2 | Nilah | +0.85 | +1.00 | +1.00 | +1.00 | +0.39 | – | +0.18 |
| 3 | K'Sante | +0.84 | +1.00 | +1.00 | +1.00 | +0.16 | +1.00 | +0.38 |
| 4 | Nasus | +0.84 | +1.00 | +1.00 | +1.00 | +0.09 | – | +0.85 |
| 5 | Bel'Veth | +0.83 | +1.00 | +1.00 | +1.00 | +0.23 | – | +0.28 |
| 6 | Udyr | +0.83 | +1.00 | +1.00 | +1.00 | +0.05 | – | +0.77 |
| 7 | Master Yi | +0.83 | +1.00 | +1.00 | +1.00 | −0.01 | – | +0.93 |
| 8 | Poppy | +0.82 | +1.00 | +1.00 | +1.00 | +0.13 | – | +0.34 |
| 9 | Kog'Maw | +0.81 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.35 |
| 10 | Yorick | +0.81 | +1.00 | +1.00 | +1.00 | −0.04 | – | +0.74 |
| 11 | Fiora | +0.81 | +1.00 | +1.00 | +1.00 | −0.11 | – | +0.93 |
| 12 | Teemo | +0.81 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | +0.28 |
| 13 | Kayle | +0.80 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | +0.30 |
| 14 | Lulu | +0.80 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | −0.08 |
| 15 | Ambessa | +0.80 | +1.00 | +1.00 | +1.00 | +0.04 | – | +0.28 |
| 16 | Trundle | +0.80 | +1.00 | +1.00 | +1.00 | −0.10 | – | +0.69 |
| 17 | Ashe | +0.80 | +1.00 | +1.00 | +1.00 | −0.10 | +1.00 | +0.28 |
| 18 | Gwen | +0.80 | +1.00 | +1.00 | +1.00 | −0.05 | – | +0.49 |
| 19 | Aphelios | +0.80 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | +0.22 |
| 20 | Shyvana | +0.80 | +1.00 | +1.00 | +1.00 | −0.02 | – | +0.39 |
| 21 | Yasuo | +0.80 | +1.00 | +1.00 | +1.00 | −0.01 | – | +0.36 |
| 22 | Smolder | +0.80 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.03 |
| 23 | Malphite | +0.80 | +1.00 | +1.00 | +1.00 | +0.00 | – | +0.32 |
| 24 | Kalista | +0.79 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | −0.15 |
| 25 | Xayah | +0.79 | +1.00 | +1.00 | +1.00 | −0.11 | +1.00 | +0.16 |
| 26 | Jax | +0.79 | +1.00 | +1.00 | +1.00 | −0.02 | – | +0.23 |
| 27 | Corki | +0.78 | +1.00 | +1.00 | +1.00 | −0.10 | +1.00 | −0.02 |
| 28 | Volibear | +0.78 | +1.00 | +1.00 | +1.00 | −0.10 | – | +0.41 |
| 29 | Garen | +0.78 | +1.00 | +1.00 | +1.00 | +0.03 | – | +0.01 |
| 30 | Twisted Fate | +0.78 | +1.00 | +1.00 | +1.00 | −0.10 | +1.00 | −0.05 |
| 31 | Braum | +0.78 | +1.00 | +1.00 | +1.00 | −0.04 | – | +0.18 |
| 32 | Olaf | +0.78 | +1.00 | +1.00 | +1.00 | −0.20 | – | +0.65 |
| 33 | Tryndamere | +0.78 | +1.00 | +1.00 | +1.00 | −0.10 | – | +0.32 |
| 34 | Sivir | +0.78 | +1.00 | +1.00 | +1.00 | −0.15 | +1.00 | +0.04 |
| 35 | Warwick | +0.78 | +1.00 | +1.00 | +1.00 | −0.06 | – | +0.20 |
| 36 | Alistar | +0.78 | +1.00 | +1.00 | +1.00 | −0.04 | – | +0.12 |
| 37 | Xin Zhao | +0.77 | +1.00 | +1.00 | +1.00 | −0.01 | – | −0.03 |
| 38 | Zac | +0.77 | +1.00 | +1.00 | +1.00 | −0.05 | – | +0.07 |
| 39 | Kled | +0.77 | +1.00 | +1.00 | +1.00 | −0.11 | – | +0.18 |
| 40 | Yunara | +0.77 | +1.00 | +1.00 | +1.00 | −0.17 | +1.00 | −0.12 |
| 41 | Darius | +0.77 | +1.00 | +1.00 | +1.00 | −0.01 | – | −0.14 |
| 42 | Zaahen | +0.76 | +1.00 | +1.00 | +1.00 | −0.05 | – | −0.10 |
| 43 | Dr. Mundo | +0.76 | +1.00 | +1.00 | +1.00 | −0.16 | – | +0.16 |
| 44 | Cho'Gath | +0.75 | +1.00 | +1.00 | +1.00 | −0.11 | – | −0.21 |
| 45 | Illaoi | +0.75 | +1.00 | +1.00 | +1.00 | −0.14 | – | −0.13 |
| 46 | Aatrox | +0.75 | +1.00 | +1.00 | +1.00 | −0.06 | – | −0.38 |
| 47 | Neeko | +0.74 | +1.00 | +0.95 | +0.95 | −0.13 | +0.91 | −0.09 |
| 48 | Wukong | +0.74 | +1.00 | +1.00 | +1.00 | −0.12 | – | −0.24 |
| 49 | Karma | +0.74 | +0.81 | +1.00 | +1.00 | −0.09 | +1.00 | −0.01 |
| 50 | Ezreal | +0.73 | +0.96 | +0.91 | +0.91 | −0.10 | +1.00 | −0.08 |
| 51 | Sion | +0.70 | +0.74 | +1.00 | +1.00 | −0.11 | – | +0.30 |
| 52 | Quinn | +0.59 | +1.00 | +1.00 | +1.00 | −0.03 | −1.00 | −0.22 |
| 53 | Mordekaiser | +0.57 | +0.53 | +0.82 | +0.82 | −0.04 | – | +0.32 |
| 54 | Morgana | +0.50 | +0.61 | +0.56 | +0.57 | −0.15 | +0.95 | +0.28 |
| 55 | Jinx | +0.35 | +0.32 | +0.55 | +0.55 | −0.10 | +0.32 | +0.03 |
| 56 | Graves | +0.34 | +1.00 | +0.00 | +0.00 | +0.05 | +1.00 | −0.34 |
| 57 | Rammus | +0.31 | +1.00 | +1.00 | −1.00 | −0.18 | – | +0.20 |
| 58 | Zeri | +0.30 | −1.00 | +1.00 | +1.00 | −0.07 | +1.00 | +0.30 |
| 59 | Varus | +0.30 | −1.00 | +1.00 | +1.00 | −0.07 | +1.00 | +0.14 |
| 60 | Rakan | +0.26 | +1.00 | +0.00 | +0.00 | −0.04 | +0.00 | +0.33 |
| 61 | Kai'Sa | +0.25 | −1.00 | +0.95 | +0.95 | −0.12 | +0.95 | −0.14 |
| 62 | Taric | +0.23 | +0.30 | +0.30 | +0.30 | −0.02 | – | +0.09 |
| 63 | Vi | +0.21 | −1.00 | +1.00 | +1.00 | −0.10 | – | +0.14 |
| 64 | Viego | +0.21 | −1.00 | +1.00 | +1.00 | −0.06 | – | −0.06 |
| 65 | Ivern | +0.18 | +0.16 | +0.16 | +0.07 | −0.06 | +0.98 | +0.00 |
| 66 | Lillia | +0.09 | −0.04 | −0.01 | −0.01 | −0.06 | +1.00 | +0.31 |
| 67 | Tahm Kench | +0.07 | +0.13 | +0.09 | +0.09 | −0.08 | – | +0.03 |
| 68 | Milio | +0.01 | −1.00 | +0.84 | +0.84 | −0.12 | −1.00 | +0.01 |
| 69 | Singed | −0.02 | −0.01 | −0.01 | −0.00 | −0.04 | – | −0.07 |
| 70 | Annie | −0.10 | −0.03 | −0.18 | −0.20 | −0.04 | −0.06 | +0.14 |
| 71 | Swain | −0.11 | −0.14 | −0.10 | −0.10 | −0.07 | −0.14 | −0.14 |
| 72 | Senna | −0.13 | +1.00 | −1.00 | −1.00 | −0.07 | +0.93 | −0.13 |
| 73 | Anivia | −0.14 | −0.25 | −0.09 | −0.09 | −0.11 | −0.21 | +0.01 |
| 74 | Bard | −0.20 | +0.94 | −0.91 | −1.00 | −0.11 | +0.07 | +0.05 |
| 75 | Nocturne | −0.21 | +1.00 | −1.00 | −1.00 | −0.11 | – | +0.47 |
| 76 | Zilean | −0.22 | −1.00 | −1.00 | +1.00 | −0.10 | +1.00 | −0.10 |
| 77 | Yone | −0.22 | +1.00 | −1.00 | −1.00 | −0.10 | – | +0.33 |
| 78 | Pantheon | −0.23 | −1.00 | +1.00 | −1.00 | −0.03 | – | −0.02 |
| 79 | Renekton | −0.23 | +1.00 | −1.00 | −1.00 | −0.06 | – | −0.01 |
| 80 | Briar | −0.24 | +1.00 | −1.00 | −1.00 | −0.06 | – | −0.21 |
| 81 | Hwei | −0.25 | −1.00 | +0.01 | +0.01 | −0.09 | +0.07 | +0.16 |
| 82 | Veigar | −0.29 | −0.29 | −0.25 | −0.25 | −0.06 | −1.00 | +0.10 |
| 83 | Mel | −0.35 | +0.82 | −1.00 | −1.00 | +0.00 | −1.00 | −0.05 |
| 84 | Vel'Koz | −0.37 | −0.16 | −0.53 | −0.46 | −0.10 | −1.00 | +0.21 |
| 85 | Nami | −0.41 | −0.90 | −0.15 | −0.25 | −0.07 | −0.79 | −0.12 |
| 86 | Janna | −0.42 | −1.00 | −1.00 | +1.00 | −0.09 | −1.00 | −0.19 |
| 87 | Soraka | −0.48 | −0.26 | −0.78 | −0.65 | −0.03 | −0.78 | −0.24 |
| 88 | Lux | −0.51 | −0.55 | −0.58 | −0.54 | −0.12 | −1.00 | +0.03 |
| 89 | Jayce | −0.54 | −1.00 | −1.00 | +0.00 | +0.01 | – | +0.25 |
| 90 | Shen | −0.54 | −1.00 | −1.00 | +0.00 | +0.03 | – | +0.14 |
| 91 | Gnar | −0.59 | −1.00 | −1.00 | −0.93 | −0.10 | +1.00 | +0.16 |
| 92 | Lucian | −0.59 | −1.00 | −1.00 | −1.00 | −0.11 | +1.00 | +0.49 |
| 93 | Aurora | −0.61 | −1.00 | −1.00 | −1.00 | −0.15 | +1.00 | +0.25 |
| 94 | Vex | −0.62 | −1.00 | −0.60 | −0.60 | −0.07 | −1.00 | +0.17 |
| 95 | Irelia | −0.65 | −1.00 | −0.72 | −0.72 | −0.09 | – | +0.01 |
| 96 | Rengar | −0.71 | −1.00 | −1.00 | −1.00 | +0.38 | – | +0.16 |
| 97 | Lissandra | −0.73 | −1.00 | −1.00 | −1.00 | −0.09 | −0.18 | +0.05 |
| 98 | Gangplank | −0.74 | −1.00 | −1.00 | −1.00 | +0.02 | – | +0.64 |
| 99 | Aurelion Sol | −0.75 | −1.00 | −1.00 | −1.00 | +0.36 | −1.00 | +0.01 |
| 100 | Sylas | −0.75 | −1.00 | −1.00 | −1.00 | +0.15 | – | +0.05 |
| 101 | Jarvan IV | −0.75 | −1.00 | −1.00 | −1.00 | −0.02 | – | +0.53 |
| 102 | Zed | −0.75 | −1.00 | −1.00 | −1.00 | −0.05 | – | +0.57 |
| 103 | Camille | −0.76 | −1.00 | −1.00 | −1.00 | −0.04 | – | +0.50 |
| 104 | Sett | −0.76 | −1.00 | −1.00 | −1.00 | +0.07 | – | +0.10 |
| 105 | Ornn | −0.76 | −1.00 | −1.00 | −1.00 | +0.03 | – | +0.16 |
| 106 | Kassadin | −0.76 | −1.00 | −1.00 | −1.00 | −0.03 | – | +0.33 |
| 107 | Nunu & Willump | −0.77 | −1.00 | −1.00 | −1.00 | +0.02 | – | +0.10 |
| 108 | Kha'Zix | −0.77 | −1.00 | −1.00 | −1.00 | −0.13 | – | +0.50 |
| 109 | Sejuani | −0.77 | −1.00 | −1.00 | −1.00 | −0.05 | – | +0.24 |
| 110 | Kayn | −0.77 | −1.00 | −1.00 | −1.00 | −0.04 | – | +0.19 |
| 111 | Riven | −0.77 | −1.00 | −1.00 | −1.00 | −0.03 | – | +0.14 |
| 112 | Skarner | −0.78 | −1.00 | −1.00 | −1.00 | +0.02 | – | −0.02 |
| 113 | Lee Sin | −0.78 | −1.00 | −1.00 | −1.00 | −0.04 | – | +0.14 |
| 114 | Rek'Sai | −0.78 | −1.00 | −1.00 | −1.00 | −0.01 | – | +0.05 |
| 115 | Galio | −0.78 | −1.00 | −1.00 | −1.00 | −0.06 | – | +0.15 |
| 116 | Amumu | −0.78 | −1.00 | −1.00 | −1.00 | −0.10 | – | +0.29 |
| 117 | Fizz | −0.78 | −1.00 | −1.00 | −1.00 | −0.06 | – | +0.09 |
| 118 | Heimerdinger | −0.78 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | +0.37 |
| 119 | Maokai | −0.79 | −1.00 | −1.00 | −1.00 | −0.06 | – | +0.01 |
| 120 | Naafiri | −0.79 | −1.00 | −1.00 | −1.00 | −0.06 | – | +0.02 |
| 121 | Locke | −0.79 | −1.00 | −1.00 | −1.00 | −0.12 | – | +0.11 |
| 122 | Gragas | −0.79 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | +0.19 |
| 123 | Nautilus | −0.79 | −1.00 | −1.00 | −1.00 | −0.00 | −1.00 | +0.14 |
| 124 | Leona | −0.79 | −1.00 | −1.00 | −1.00 | −0.07 | – | −0.05 |
| 125 | Rell | −0.79 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.01 |
| 126 | Rumble | −0.80 | −1.00 | −1.00 | −1.00 | −0.16 | – | +0.15 |
| 127 | Urgot | −0.80 | −1.00 | −1.00 | −1.00 | +0.08 | −1.00 | −0.20 |
| 128 | Akali | −0.80 | −1.00 | −1.00 | −1.00 | −0.09 | – | −0.10 |
| 129 | Ahri | −0.80 | −1.00 | −1.00 | −1.00 | −0.08 | −1.00 | +0.26 |
| 130 | Cassiopeia | −0.80 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | +0.09 |
| 131 | Evelynn | −0.80 | −1.00 | −1.00 | −1.00 | −0.11 | – | −0.10 |
| 132 | Kindred | −0.80 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | −0.01 |
| 133 | Samira | −0.80 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | +0.15 |
| 134 | Orianna | −0.80 | −1.00 | −1.00 | −1.00 | −0.09 | −1.00 | +0.21 |
| 135 | Katarina | −0.80 | −1.00 | −1.00 | −1.00 | −0.09 | – | −0.18 |
| 136 | Talon | −0.80 | −1.00 | −1.00 | −1.00 | −0.13 | – | −0.08 |
| 137 | Hecarim | −0.80 | −1.00 | −1.00 | −1.00 | −0.08 | – | −0.25 |
| 138 | Ekko | −0.81 | −1.00 | −1.00 | −1.00 | −0.13 | – | −0.12 |
| 139 | Sona | −0.81 | −1.00 | −1.00 | −1.00 | −0.09 | −1.00 | +0.14 |
| 140 | Shaco | −0.81 | −1.00 | −1.00 | −1.00 | −0.11 | – | −0.18 |
| 141 | Ziggs | −0.81 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | +0.07 |
| 142 | LeBlanc | −0.81 | −1.00 | −1.00 | −1.00 | −0.09 | −1.00 | +0.11 |
| 143 | Tristana | −0.81 | −1.00 | −1.00 | −1.00 | −0.08 | −1.00 | +0.05 |
| 144 | Zyra | −0.81 | −1.00 | −1.00 | −1.00 | −0.11 | −1.00 | +0.13 |
| 145 | Azir | −0.81 | −1.00 | −1.00 | −1.00 | −0.10 | −1.00 | +0.12 |
| 146 | Brand | −0.81 | −1.00 | −1.00 | −1.00 | −0.08 | −1.00 | +0.03 |
| 147 | Malzahar | −0.81 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | −0.06 |
| 148 | Qiyana | −0.81 | −1.00 | −1.00 | −1.00 | −0.17 | – | −0.11 |
| 149 | Elise | −0.81 | −1.00 | −1.00 | −1.00 | −0.05 | −1.00 | −0.10 |
| 150 | Karthus | −0.81 | −1.00 | −1.00 | −1.00 | −0.08 | −1.00 | −0.02 |
| 151 | Xerath | −0.81 | −1.00 | −1.00 | −1.00 | −0.12 | −1.00 | +0.08 |
| 152 | Draven | −0.82 | −1.00 | −1.00 | −1.00 | −0.10 | −1.00 | −0.02 |
| 153 | Kennen | −0.82 | −1.00 | −1.00 | −1.00 | −0.10 | −1.00 | −0.00 |
| 154 | Blitzcrank | −0.82 | −1.00 | −1.00 | −1.00 | −0.08 | −1.00 | −0.08 |
| 155 | Akshan | −0.82 | −1.00 | −1.00 | −1.00 | −0.09 | −1.00 | −0.06 |
| 156 | Zoe | −0.82 | −1.00 | −1.00 | −1.00 | −0.10 | −1.00 | −0.06 |
| 157 | Syndra | −0.82 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | −0.15 |
| 158 | Taliyah | −0.82 | −1.00 | −1.00 | −1.00 | −0.11 | −1.00 | −0.04 |
| 159 | Jhin | −0.82 | −1.00 | −1.00 | −1.00 | −0.12 | −0.98 | −0.12 |
| 160 | Twitch | −0.82 | −1.00 | −1.00 | −1.00 | −0.14 | −1.00 | −0.03 |
| 161 | Miss Fortune | −0.82 | −1.00 | −1.00 | −1.00 | −0.13 | −1.00 | −0.06 |
| 162 | Viktor | −0.82 | −1.00 | −1.00 | −1.00 | −0.15 | −1.00 | −0.02 |
| 163 | Caitlyn | −0.83 | −1.00 | −1.00 | −1.00 | −0.14 | −1.00 | −0.11 |
| 164 | Seraphine | −0.83 | −1.00 | −1.00 | −1.00 | −0.14 | −1.00 | −0.14 |
| 165 | Thresh | −0.83 | −1.00 | −1.00 | −1.00 | −0.17 | −1.00 | −0.10 |
| 166 | Yuumi | −0.83 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | −0.41 |
| 167 | Nidalee | −0.83 | −1.00 | −1.00 | −1.00 | −0.16 | −1.00 | −0.17 |
| 168 | Vladimir | −0.83 | −1.00 | −1.00 | −1.00 | −0.17 | −1.00 | −0.14 |
| 169 | Fiddlesticks | −0.84 | −1.00 | −1.00 | −1.00 | −0.15 | −1.00 | −0.26 |
| 170 | Ryze | −0.85 | −1.00 | −1.00 | −1.00 | −0.15 | −1.00 | −0.45 |
| 171 | Pyke | −0.85 | −1.00 | −1.00 | −1.00 | −0.20 | −1.00 | −0.35 |
| 172 | Renata Glasc | −0.85 | −1.00 | −1.00 | −1.00 | −0.17 | −1.00 | −0.52 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Diana's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Diana's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Diana` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Sivir (net +1.33)

- **0.69** spell shield: Spell Shield's spell shield blocks Diana's Lunar Rush. Spell shield for 1.5 s, long enough to use ahead of Lunar Rush. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Diana E Lunar Rush)
- **0.44** range: Sivir's basic attacks reach 350 units farther than Diana's (500 vs 150 attack range). Diana closes the gap with Lunar Rush. (Sivir basic attacks → Diana basic attacks)
- **0.40** spell shield: Spell Shield's spell shield blocks part of Diana's Moonfall. Spell shield for 1.5 s, long enough to use ahead of Moonfall. A spell shield blocks only the first enemy ability that reaches it. The beam of moonlight does not crash down if champions hit blocked the initial effect with spell shield.
  - Enemy champions protected by spell shield do not count towards the damage increase. (Sivir E Spell Shield → Diana R Moonfall)

#### 2. Bard (net +1.24)

- **0.80** untargetable: Tempered Fate makes Bard untargetable, dodging Diana's Moonfall. Untargetable for 2.5 s, long enough to use ahead of Moonfall. (Bard R Tempered Fate → Diana R Moonfall)
- **0.34** range: Bard's basic attacks reach 350 units farther than Diana's (500 vs 150 attack range). Diana closes the gap with Lunar Rush. (Bard basic attacks → Diana basic attacks)
- **0.20** untargetable: Tempered Fate can deny the initial targeting of Diana's Lunar Rush, but untargetability does not stop its committed effect. Must be used before the enemy commits the attack, dash or mark. Lunar Rush will still deal damage even if the target is untargetable by the end of the dash. (Bard R Tempered Fate → Diana E Lunar Rush)

#### 3. Lissandra (net +1.17)

- **0.80** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Diana's Moonfall. Untargetable for 2.5 s, long enough to use ahead of Moonfall. (Lissandra R Frozen Tomb → Diana R Moonfall)
- **0.22** range: Lissandra's basic attacks reach 400 units farther than Diana's (550 vs 150 attack range). Diana closes the gap with Lunar Rush. (Lissandra basic attacks → Diana basic attacks)
- **0.20** dash stop: Frozen Tomb's knockdown can stop Diana's Lunar Rush mid-dash. Must land during the dash. Fails if the dashing unit is crowd control immune, displacement immune, untargetable or spell shielded. (Lissandra R Frozen Tomb → Diana E Lunar Rush)

#### 4. Xayah (net +1.15)

- **0.70** untargetable: Featherstorm makes Xayah untargetable, dodging Diana's Moonfall. Untargetable for 1.5 s, long enough to use ahead of Moonfall. (Xayah R Featherstorm → Diana R Moonfall)
- **0.36** range: Xayah's basic attacks reach 375 units farther than Diana's (525 vs 150 attack range). Diana closes the gap with Lunar Rush. (Xayah basic attacks → Diana basic attacks)
- **0.19** untargetable: Featherstorm can deny the initial targeting of Diana's Lunar Rush, but untargetability does not stop its committed effect. Must be used before the enemy commits the attack, dash or mark. Lunar Rush will still deal damage even if the target is untargetable by the end of the dash. (Xayah R Featherstorm → Diana E Lunar Rush)

#### 5. Fiora (net +1.14)

- **0.90** parry: Riposte parries Diana's Moonfall and stuns back. Parry for 0.75 s; Moonfall takes 0.25 s to land, enough to react. Negating Moonfall's immobilizing effect turns Riposte's slow into a stun (2 s). (Fiora W Riposte → Diana R Moonfall)
- **0.44** parry: Riposte parries Diana's Lunar Rush. Parry for 0.75 s; Lunar Rush lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. (Fiora W Riposte → Diana E Lunar Rush)
- **0.06** attack speed slow: Riposte cuts Diana's attack speed by 25% for 2 s. 2 s on a 16 s cooldown. (Fiora W Riposte → Diana basic attacks)

#### 6. Vladimir (net +1.10)

- **0.80** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Diana's Moonfall. Untargetable for 2 s, long enough to use ahead of Moonfall. (Vladimir W Sanguine Pool → Diana R Moonfall)
- **0.37** untargetable: Sanguine Pool can deny the initial targeting of Diana's Lunar Rush, but untargetability does not stop its committed effect. Must be used before the enemy commits the attack, dash or mark. Lunar Rush will still deal damage even if the target is untargetable by the end of the dash. (Vladimir W Sanguine Pool → Diana E Lunar Rush)
- **0.16** range: Vladimir's basic attacks reach 300 units farther than Diana's (450 vs 150 attack range). Diana closes the gap with Lunar Rush. (Vladimir basic attacks → Diana basic attacks)
- Watch out: Moonfall's airborne interrupts Vladimir's Tides of Blood (charge-up).

#### 7. Nocturne (net +1.08)

- **0.80** spell shield: Shroud of Darkness's spell shield blocks Diana's Lunar Rush. Spell shield for 1.5 s, long enough to use ahead of Lunar Rush. A spell shield blocks only the first enemy ability that reaches it. (Nocturne W Shroud of Darkness → Diana E Lunar Rush)
- **0.40** spell shield: Shroud of Darkness's spell shield blocks part of Diana's Moonfall. Spell shield for 1.5 s, long enough to use ahead of Moonfall. A spell shield blocks only the first enemy ability that reaches it. The beam of moonlight does not crash down if champions hit blocked the initial effect with spell shield.
  - Enemy champions protected by spell shield do not count towards the damage increase. (Nocturne W Shroud of Darkness → Diana R Moonfall)
- **0.08** cc immunity: Paranoia is displacement immune, ignoring Diana's Moonfall (airborne) during it. Only during Paranoia. (Nocturne R Paranoia → Diana R Moonfall)

#### 8. Aurora (net +1.07)

- **0.70** untargetable: Between Worlds makes Aurora untargetable, dodging Diana's Moonfall. Untargetable for 0.4 s; Moonfall takes 0.25 s to land, enough to react. Does not destroy inbound projectiles. (Aurora R Between Worlds → Diana R Moonfall)
- **0.29** range: Aurora's basic attacks reach 400 units farther than Diana's (550 vs 150 attack range). Diana closes the gap with Lunar Rush. (Aurora basic attacks → Diana basic attacks)
- **0.12** untargetable: Between Worlds can deny the initial targeting of Diana's Lunar Rush, but untargetability does not stop its committed effect. Must be used before the enemy commits the attack, dash or mark. Does not destroy inbound projectiles. Lunar Rush will still deal damage even if the target is untargetable by the end of the dash. (Aurora R Between Worlds → Diana E Lunar Rush)

#### 9. Master Yi (net +0.99)

- **0.80** untargetable: Alpha Strike makes Master Yi untargetable, dodging Diana's Moonfall. Untargetable for ?; Moonfall takes 0.25 s to land, enough to react. (Master Yi Q Alpha Strike → Diana R Moonfall)
- **0.21** untargetable: Alpha Strike can deny the initial targeting of Diana's Lunar Rush, but untargetability does not stop its committed effect. Must be used before the enemy commits the attack, dash or mark. Lunar Rush will still deal damage even if the target is untargetable by the end of the dash. (Master Yi Q Alpha Strike → Diana E Lunar Rush)
- **0.15** cleanse: Highlander cleanses Diana's Moonfall (slow) after it lands. 85 s cooldown; usable while crowd controlled. Doesn't remove airborne. (Master Yi R Highlander → Diana R Moonfall)
- Watch out: Moonfall's airborne interrupts Master Yi's Meditate (normal channel).

#### 10. Morgana (net +0.98)

- **0.80** cc immunity: Black Shield makes Morgana immune to Diana's Moonfall (airborne, slow). Immune for 5 s, long enough to use ahead of Moonfall. (Morgana E Black Shield → Diana R Moonfall)
- **0.18** range: Morgana's basic attacks reach 300 units farther than Diana's (450 vs 150 attack range). Diana closes the gap with Lunar Rush. (Morgana basic attacks → Diana basic attacks)

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Sivir | +1.33 | 1.33 | 0.00 |  |
| 2 | Bard | +1.24 | 1.24 | 0.00 |  |
| 3 | Lissandra | +1.17 | 1.17 | 0.00 |  |
| 4 | Xayah | +1.15 | 1.15 | 0.00 |  |
| 5 | Fiora | +1.14 | 1.14 | 0.00 |  |
| 6 | Vladimir | +1.10 | 1.15 | 0.05 |  |
| 7 | Nocturne | +1.08 | 1.08 | 0.00 |  |
| 8 | Aurora | +1.07 | 1.07 | 0.00 |  |
| 9 | Master Yi | +0.99 | 1.10 | 0.11 |  |
| 10 | Morgana | +0.98 | 0.98 | 0.00 |  |
| 11 | Kayle | +0.96 | 0.96 | 0.00 |  |
| 12 | Fizz | +0.92 | 0.92 | 0.00 |  |
| 13 | Maokai | +0.92 | 0.92 | 0.00 |  |
| 14 | Rek'Sai | +0.92 | 0.92 | 0.00 |  |
| 15 | Gwen | +0.91 | 0.91 | 0.00 |  |
| 16 | Evelynn | +0.86 | 0.86 | 0.00 |  |
| 17 | Shaco | +0.86 | 0.86 | 0.00 |  |
| 18 | Yuumi | +0.84 | 1.22 | 0.38 |  |
| 19 | Camille | +0.83 | 0.83 | 0.00 |  |
| 20 | Kalista | +0.81 | 0.81 | 0.00 |  |
| 21 | Olaf | +0.80 | 0.80 | 0.00 |  |
| 22 | Udyr | +0.80 | 0.80 | 0.00 |  |
| 23 | Zaahen | +0.80 | 0.80 | 0.00 |  |
| 24 | Kled | +0.77 | 0.77 | 0.00 |  |
| 25 | Zed | +0.76 | 0.76 | 0.00 |  |
| 26 | Sion | +0.72 | 0.80 | 0.08 |  |
| 27 | Vex | +0.72 | 0.72 | 0.00 |  |
| 28 | Viktor | +0.70 | 0.70 | 0.00 | dash stop (Gravity Field) |
| 29 | Jinx | +0.67 | 0.67 | 0.00 | dash stop (Flame Chompers!) |
| 30 | Teemo | +0.67 | 0.67 | 0.00 |  |
| 31 | Alistar | +0.64 | 0.64 | 0.00 |  |
| 32 | Braum | +0.64 | 0.64 | 0.00 | projectile block (Unbreakable) |
| 33 | Gangplank | +0.64 | 0.64 | 0.00 |  |
| 34 | Rengar | +0.64 | 0.64 | 0.00 |  |
| 35 | Veigar | +0.64 | 0.64 | 0.00 | dash stop (Event Horizon) |
| 36 | Hwei | +0.63 | 0.63 | 0.00 | dash stop (Grim Visage) |
| 37 | Ahri | +0.62 | 0.62 | 0.00 | dash stop (Charm) |
| 38 | Samira | +0.62 | 0.62 | 0.00 |  |
| 39 | Lulu | +0.61 | 0.61 | 0.00 |  |
| 40 | Mel | +0.61 | 0.61 | 0.00 |  |
| 41 | Cassiopeia | +0.60 | 0.60 | 0.00 |  |
| 42 | Xin Zhao | +0.56 | 0.56 | 0.00 |  |
| 43 | Milio | +0.51 | 0.51 | 0.00 |  |
| 44 | Aphelios | +0.46 | 0.46 | 0.00 |  |
| 45 | Yasuo | +0.46 | 0.46 | 0.00 |  |
| 46 | Warwick | +0.44 | 0.99 | 0.55 |  |
| 47 | Kindred | +0.44 | 0.44 | 0.00 |  |
| 48 | Zeri | +0.44 | 0.44 | 0.00 |  |
| 49 | Twitch | +0.43 | 0.43 | 0.00 |  |
| 50 | Vayne | +0.43 | 0.43 | 0.00 |  |
| 51 | Pantheon | +0.41 | 0.89 | 0.48 |  |
| 52 | Kayn | +0.41 | 0.86 | 0.45 |  |
| 53 | Sona | +0.41 | 0.41 | 0.00 |  |
| 54 | Malzahar | +0.39 | 0.79 | 0.40 |  |
| 55 | Singed | +0.39 | 0.39 | 0.00 |  |
| 56 | Renata Glasc | +0.38 | 0.38 | 0.00 |  |
| 57 | Ashe | +0.36 | 0.36 | 0.00 |  |
| 58 | Draven | +0.36 | 0.36 | 0.00 |  |
| 59 | Kai'Sa | +0.36 | 0.36 | 0.00 |  |
| 60 | Tristana | +0.36 | 0.36 | 0.00 |  |
| 61 | Yunara | +0.36 | 0.36 | 0.00 |  |
| 62 | Nilah | +0.34 | 0.34 | 0.00 |  |
| 63 | Corki | +0.32 | 0.32 | 0.00 |  |
| 64 | Elise | +0.32 | 0.32 | 0.00 |  |
| 65 | Ezreal | +0.32 | 0.32 | 0.00 |  |
| 66 | Senna | +0.32 | 0.32 | 0.00 |  |
| 67 | Smolder | +0.32 | 0.32 | 0.00 |  |
| 68 | Zilean | +0.32 | 0.32 | 0.00 |  |
| 69 | Zoe | +0.32 | 0.32 | 0.00 |  |
| 70 | Gnar | +0.31 | 0.31 | 0.00 |  |
| 71 | Poppy | +0.30 | 0.50 | 0.20 | dash stop (Steadfast Presence) |
| 72 | Kennen | +0.29 | 0.29 | 0.00 |  |
| 73 | Lux | +0.29 | 0.29 | 0.00 |  |
| 74 | Heimerdinger | +0.28 | 0.28 | 0.00 |  |
| 75 | Jax | +0.28 | 0.28 | 0.00 |  |
| 76 | Jayce | +0.28 | 0.28 | 0.00 |  |
| 77 | Nidalee | +0.28 | 0.28 | 0.00 |  |
| 78 | Yone | +0.28 | 0.28 | 0.00 |  |
| 79 | Azir | +0.27 | 0.27 | 0.00 |  |
| 80 | Nasus | +0.27 | 0.27 | 0.00 |  |
| 81 | Seraphine | +0.27 | 0.27 | 0.00 |  |
| 82 | Soraka | +0.27 | 0.27 | 0.00 |  |
| 83 | Ziggs | +0.27 | 0.27 | 0.00 |  |
| 84 | Malphite | +0.26 | 0.26 | 0.00 |  |
| 85 | Kog'Maw | +0.25 | 0.25 | 0.00 |  |
| 86 | Orianna | +0.25 | 0.25 | 0.00 |  |
| 87 | Anivia | +0.24 | 0.24 | 0.00 |  |
| 88 | Zyra | +0.24 | 0.24 | 0.00 |  |
| 89 | Quinn | +0.22 | 0.36 | 0.14 |  |
| 90 | Annie | +0.22 | 0.22 | 0.00 |  |
| 91 | Brand | +0.22 | 0.22 | 0.00 |  |
| 92 | Graves | +0.22 | 0.22 | 0.00 |  |
| 93 | Nami | +0.22 | 0.22 | 0.00 |  |
| 94 | Neeko | +0.22 | 0.22 | 0.00 |  |
| 95 | Syndra | +0.22 | 0.22 | 0.00 |  |
| 96 | Varus | +0.21 | 0.27 | 0.06 |  |
| 97 | Garen | +0.21 | 0.21 | 0.00 |  |
| 98 | Karma | +0.21 | 0.21 | 0.00 |  |
| 99 | LeBlanc | +0.21 | 0.21 | 0.00 |  |
| 100 | Swain | +0.20 | 0.20 | 0.00 |  |
| 101 | Amumu | +0.19 | 0.19 | 0.00 |  |
| 102 | Thresh | +0.18 | 0.18 | 0.00 |  |
| 103 | Zac | +0.17 | 0.40 | 0.23 | dash stop (Stretching Strikes) |
| 104 | Aurelion Sol | +0.16 | 0.22 | 0.06 |  |
| 105 | K'Sante | +0.16 | 0.16 | 0.00 |  |
| 106 | Urgot | +0.13 | 0.13 | 0.00 |  |
| 107 | Rammus | +0.11 | 0.27 | 0.16 |  |
| 108 | Ivern | +0.11 | 0.18 | 0.07 |  |
| 109 | Rakan | +0.11 | 0.11 | 0.00 |  |
| 110 | Lillia | +0.10 | 0.10 | 0.00 |  |
| 111 | Skarner | +0.10 | 0.10 | 0.00 |  |
| 112 | Caitlyn | +0.08 | 0.36 | 0.28 |  |
| 113 | Hecarim | +0.08 | 0.08 | 0.00 |  |
| 114 | Illaoi | +0.08 | 0.08 | 0.00 |  |
| 115 | Jarvan IV | +0.08 | 0.08 | 0.00 |  |
| 116 | Ornn | +0.08 | 0.08 | 0.00 |  |
| 117 | Sett | +0.08 | 0.08 | 0.00 |  |
| 118 | Shyvana | +0.08 | 0.08 | 0.00 |  |
| 119 | Volibear | +0.08 | 0.08 | 0.00 |  |
| 120 | Akshan | +0.07 | 0.32 | 0.25 |  |
| 121 | Lucian | +0.06 | 0.34 | 0.28 |  |
| 122 | Mordekaiser | +0.06 | 0.06 | 0.00 |  |
| 123 | Twisted Fate | +0.05 | 0.40 | 0.35 |  |
| 124 | Miss Fortune | +0.04 | 0.32 | 0.28 |  |
| 125 | Aatrox | 0.00 | 0.00 | 0.00 |  |
| 126 | Akali | 0.00 | 0.00 | 0.00 |  |
| 127 | Ambessa | 0.00 | 0.00 | 0.00 |  |
| 128 | Bel'Veth | 0.00 | 0.00 | 0.00 |  |
| 129 | Blitzcrank | 0.00 | 0.00 | 0.00 |  |
| 130 | Briar | 0.00 | 0.00 | 0.00 |  |
| 131 | Cho'Gath | 0.00 | 0.00 | 0.00 |  |
| 132 | Darius | 0.00 | 0.00 | 0.00 |  |
| 133 | Dr. Mundo | 0.00 | 0.00 | 0.00 |  |
| 134 | Ekko | 0.00 | 0.00 | 0.00 |  |
| 135 | Irelia | 0.00 | 0.00 | 0.00 |  |
| 136 | Kassadin | 0.00 | 0.00 | 0.00 |  |
| 137 | Kha'Zix | 0.00 | 0.00 | 0.00 |  |
| 138 | Lee Sin | 0.00 | 0.00 | 0.00 |  |
| 139 | Leona | 0.00 | 0.00 | 0.00 |  |
| 140 | Locke | 0.00 | 0.00 | 0.00 |  |
| 141 | Wukong | 0.00 | 0.00 | 0.00 |  |
| 142 | Nautilus | 0.00 | 0.00 | 0.00 |  |
| 143 | Qiyana | 0.00 | 0.00 | 0.00 |  |
| 144 | Rell | 0.00 | 0.00 | 0.00 |  |
| 145 | Renekton | 0.00 | 0.00 | 0.00 |  |
| 146 | Riven | 0.00 | 0.00 | 0.00 |  |
| 147 | Rumble | 0.00 | 0.00 | 0.00 |  |
| 148 | Sejuani | 0.00 | 0.00 | 0.00 |  |
| 149 | Sylas | 0.00 | 0.00 | 0.00 |  |
| 150 | Talon | 0.00 | 0.00 | 0.00 |  |
| 151 | Taric | 0.00 | 0.00 | 0.00 |  |
| 152 | Trundle | 0.00 | 0.00 | 0.00 |  |
| 153 | Tryndamere | 0.00 | 0.00 | 0.00 |  |
| 154 | Yorick | 0.00 | 0.00 | 0.00 |  |
| 155 | Jhin | -0.01 | 0.27 | 0.28 |  |
| 156 | Vel'Koz | -0.03 | 0.25 | 0.28 |  |
| 157 | Janna | -0.04 | 0.36 | 0.40 |  |
| 158 | Viego | -0.04 | 0.08 | 0.12 |  |
| 159 | Xerath | -0.06 | 0.25 | 0.31 |  |
| 160 | Pyke | -0.08 | 0.00 | 0.08 |  |
| 161 | Karthus | -0.10 | 0.18 | 0.28 |  |
| 162 | Gragas | -0.10 | 0.00 | 0.10 |  |
| 163 | Ryze | -0.11 | 0.24 | 0.35 |  |
| 164 | Nunu & Willump | -0.12 | 0.25 | 0.37 |  |
| 165 | Vi | -0.14 | 0.08 | 0.22 |  |
| 166 | Shen | -0.18 | 0.27 | 0.45 |  |
| 167 | Katarina | -0.20 | 0.00 | 0.20 |  |
| 168 | Fiddlesticks | -0.22 | 0.18 | 0.40 |  |
| 169 | Taliyah | -0.23 | 0.25 | 0.48 |  |
| 170 | Tahm Kench | -0.26 | 0.00 | 0.26 |  |
| 171 | Naafiri | -0.45 | 0.00 | 0.45 |  |
| 172 | Galio | -0.55 | 0.00 | 0.55 |  |

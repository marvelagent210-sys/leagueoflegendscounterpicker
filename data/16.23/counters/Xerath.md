# Counters to Xerath (patch 26.23)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Xerath: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Xerath wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Xerath --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Fiora | +0.86 | +1.00 | +1.00 | +1.00 | +0.18 | +1.00 | +0.62 |
| 2 | Master Yi | +0.85 | +1.00 | +1.00 | +1.00 | +0.03 | +1.00 | +1.00 |
| 3 | Jarvan IV | +0.85 | +1.00 | +1.00 | +1.00 | +0.12 | +1.00 | +0.60 |
| 4 | Jayce | +0.84 | +1.00 | +1.00 | +1.00 | +0.05 | +1.00 | +0.76 |
| 5 | Udyr | +0.84 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | +0.88 |
| 6 | Yorick | +0.83 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.81 |
| 7 | Camille | +0.83 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | +0.53 |
| 8 | Vayne | +0.83 | +1.00 | +1.00 | +1.00 | +0.01 | – | +0.96 |
| 9 | Nasus | +0.83 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.75 |
| 10 | Gangplank | +0.83 | +1.00 | +1.00 | +1.00 | +0.07 | +1.00 | +0.43 |
| 11 | Kassadin | +0.83 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | +0.56 |
| 12 | Lillia | +0.83 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | +0.47 |
| 13 | Yasuo | +0.83 | +1.00 | +1.00 | +1.00 | +0.03 | +1.00 | +0.52 |
| 14 | Poppy | +0.83 | +1.00 | +1.00 | +1.00 | +0.07 | +1.00 | +0.38 |
| 15 | Malphite | +0.83 | +1.00 | +1.00 | +1.00 | +0.09 | +1.00 | +0.27 |
| 16 | K'Sante | +0.83 | +1.00 | +1.00 | +1.00 | −0.08 | +1.00 | +0.76 |
| 17 | Nocturne | +0.83 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.60 |
| 18 | Zed | +0.82 | +1.00 | +1.00 | +1.00 | −0.10 | +1.00 | +0.78 |
| 19 | Hecarim | +0.82 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | +0.55 |
| 20 | Shyvana | +0.82 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.58 |
| 21 | Nautilus | +0.82 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | +0.32 |
| 22 | Zaahen | +0.82 | +1.00 | +1.00 | +1.00 | −0.00 | +1.00 | +0.41 |
| 23 | Trundle | +0.82 | +1.00 | +1.00 | +1.00 | −0.10 | +1.00 | +0.67 |
| 24 | Galio | +0.82 | +1.00 | +1.00 | +1.00 | +0.05 | +1.00 | +0.21 |
| 25 | Kindred | +0.82 | +1.00 | +1.00 | +1.00 | +0.06 | +1.00 | +0.16 |
| 26 | Warwick | +0.82 | +1.00 | +1.00 | +1.00 | +0.10 | +1.00 | +0.05 |
| 27 | Jax | +0.82 | +1.00 | +1.00 | +1.00 | −0.00 | +1.00 | +0.35 |
| 28 | Volibear | +0.82 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | +0.52 |
| 29 | Rammus | +0.82 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.43 |
| 30 | Nilah | +0.82 | +1.00 | +1.00 | +1.00 | +0.08 | +1.00 | +0.08 |
| 31 | Annie | +0.82 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | +0.17 |
| 32 | Ambessa | +0.82 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | +0.37 |
| 33 | Amumu | +0.82 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | +0.32 |
| 34 | Irelia | +0.81 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | +0.48 |
| 35 | Zeri | +0.81 | +1.00 | +1.00 | +1.00 | +0.03 | – | +0.59 |
| 36 | Gragas | +0.81 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | +0.44 |
| 37 | Nunu & Willump | +0.81 | +1.00 | +1.00 | +1.00 | +0.08 | +1.00 | +0.04 |
| 38 | Diana | +0.81 | +1.00 | +1.00 | +1.00 | +0.12 | +1.00 | −0.08 |
| 39 | Tryndamere | +0.81 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | +0.41 |
| 40 | Wukong | +0.81 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.36 |
| 41 | Olaf | +0.81 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | +0.49 |
| 42 | Shen | +0.81 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | +0.11 |
| 43 | Urgot | +0.81 | +1.00 | +1.00 | +1.00 | +0.02 | +1.00 | +0.14 |
| 44 | Dr. Mundo | +0.81 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | +0.23 |
| 45 | Vi | +0.81 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | +0.17 |
| 46 | Rakan | +0.81 | +1.00 | +1.00 | +1.00 | +0.00 | +1.00 | +0.18 |
| 47 | Rumble | +0.81 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.26 |
| 48 | Rengar | +0.81 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | +0.33 |
| 49 | Fizz | +0.80 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | +0.17 |
| 50 | Darius | +0.80 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | +0.14 |
| 51 | Sona | +0.80 | +1.00 | +1.00 | +1.00 | −0.00 | +1.00 | +0.09 |
| 52 | Rell | +0.80 | +1.00 | +1.00 | +1.00 | +0.06 | +1.00 | −0.10 |
| 53 | Sejuani | +0.80 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | +0.21 |
| 54 | Maokai | +0.80 | +1.00 | +1.00 | +1.00 | +0.03 | +1.00 | −0.01 |
| 55 | Riven | +0.80 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | +0.04 |
| 56 | Leona | +0.80 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | +0.20 |
| 57 | Mordekaiser | +0.80 | +1.00 | +1.00 | +1.00 | −0.08 | +1.00 | +0.28 |
| 58 | Taric | +0.80 | +1.00 | +1.00 | +1.00 | +0.03 | +1.00 | −0.05 |
| 59 | Ornn | +0.80 | +0.99 | +1.00 | +1.00 | −0.01 | +1.00 | +0.06 |
| 60 | Tristana | +0.80 | +1.00 | +1.00 | +1.00 | +0.05 | +1.00 | −0.14 |
| 61 | Viego | +0.80 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | +0.15 |
| 62 | Gnar | +0.80 | +0.99 | +1.00 | +1.00 | +0.00 | +1.00 | +0.04 |
| 63 | Sett | +0.80 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | +0.05 |
| 64 | Kled | +0.80 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | +0.15 |
| 65 | Rek'Sai | +0.80 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | +0.03 |
| 66 | Alistar | +0.80 | +1.00 | +1.00 | +1.00 | +0.00 | +1.00 | −0.05 |
| 67 | Ziggs | +0.80 | +1.00 | +1.00 | +1.00 | +0.03 | +1.00 | −0.16 |
| 68 | Braum | +0.80 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.07 |
| 69 | Corki | +0.80 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | +0.07 |
| 70 | Renekton | +0.80 | +1.00 | +1.00 | +1.00 | −0.00 | +1.00 | −0.09 |
| 71 | Swain | +0.79 | +1.00 | +1.00 | +1.00 | +0.05 | – | +0.12 |
| 72 | Singed | +0.79 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | −0.06 |
| 73 | Xayah | +0.79 | +1.00 | +1.00 | +1.00 | +0.03 | – | +0.18 |
| 74 | Sion | +0.79 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | +0.00 |
| 75 | Locke | +0.79 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | +0.09 |
| 76 | Orianna | +0.79 | +1.00 | +1.00 | +1.00 | −0.00 | +1.00 | −0.18 |
| 77 | Yunara | +0.79 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | −0.23 |
| 78 | Pantheon | +0.79 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | −0.14 |
| 79 | Shaco | +0.79 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | −0.00 |
| 80 | Sylas | +0.79 | +1.00 | +1.00 | +1.00 | +0.00 | +1.00 | −0.21 |
| 81 | Katarina | +0.79 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | −0.10 |
| 82 | Ashe | +0.79 | +1.00 | +1.00 | +1.00 | −0.00 | +1.00 | −0.21 |
| 83 | Smolder | +0.79 | +1.00 | +1.00 | +1.00 | +0.06 | – | +0.03 |
| 84 | Tahm Kench | +0.79 | +1.00 | +0.96 | +1.00 | +0.01 | +1.00 | −0.09 |
| 85 | Miss Fortune | +0.79 | +1.00 | +1.00 | +1.00 | +0.00 | +1.00 | −0.25 |
| 86 | Heimerdinger | +0.79 | +1.00 | +1.00 | +1.00 | +0.01 | – | +0.16 |
| 87 | Akali | +0.79 | +0.96 | +1.00 | +1.00 | +0.01 | +0.92 | +0.04 |
| 88 | Gwen | +0.79 | +1.00 | +1.00 | +1.00 | −0.11 | +1.00 | +0.09 |
| 89 | Kayn | +0.79 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | −0.20 |
| 90 | Evelynn | +0.79 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | −0.22 |
| 91 | Illaoi | +0.79 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | −0.24 |
| 92 | Aurora | +0.79 | +1.00 | +1.00 | +1.00 | −0.01 | – | +0.17 |
| 93 | Kayle | +0.78 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | −0.27 |
| 94 | Caitlyn | +0.78 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | −0.25 |
| 95 | Zyra | +0.78 | +1.00 | +1.00 | +1.00 | −0.01 | – | +0.08 |
| 96 | Lee Sin | +0.78 | +1.00 | +1.00 | +1.00 | −0.08 | +1.00 | −0.15 |
| 97 | Cho'Gath | +0.78 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | −0.22 |
| 98 | Ezreal | +0.78 | +1.00 | +0.99 | +1.00 | −0.04 | +0.86 | +0.02 |
| 99 | Bel'Veth | +0.78 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | −0.36 |
| 100 | Vel'Koz | +0.78 | +1.00 | +1.00 | +1.00 | +0.10 | – | −0.27 |
| 101 | Lucian | +0.78 | +1.00 | +1.00 | +1.00 | −0.04 | – | +0.10 |
| 102 | Xin Zhao | +0.78 | +1.00 | +1.00 | +1.00 | −0.10 | +1.00 | −0.18 |
| 103 | Azir | +0.78 | +1.00 | +1.00 | +1.00 | −0.02 | – | +0.02 |
| 104 | Varus | +0.78 | +1.00 | +1.00 | +1.00 | +0.01 | – | −0.08 |
| 105 | Aatrox | +0.77 | +1.00 | +1.00 | +1.00 | −0.11 | +1.00 | −0.17 |
| 106 | Zoe | +0.77 | +1.00 | +1.00 | +1.00 | +0.01 | – | −0.10 |
| 107 | Aphelios | +0.77 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | −0.38 |
| 108 | Karma | +0.77 | +1.00 | +1.00 | +1.00 | +0.00 | – | −0.10 |
| 109 | Teemo | +0.77 | +1.00 | +1.00 | +1.00 | −0.01 | – | −0.07 |
| 110 | Mel | +0.77 | +1.00 | +1.00 | +1.00 | +0.01 | – | −0.19 |
| 111 | Cassiopeia | +0.77 | +1.00 | +1.00 | +1.00 | −0.05 | – | −0.02 |
| 112 | Skarner | +0.77 | +1.00 | +1.00 | +1.00 | −0.10 | +1.00 | −0.32 |
| 113 | Senna | +0.77 | +1.00 | +1.00 | +1.00 | +0.01 | – | −0.21 |
| 114 | Milio | +0.77 | +1.00 | +1.00 | +1.00 | −0.02 | – | −0.14 |
| 115 | Lulu | +0.77 | +1.00 | +1.00 | +1.00 | −0.01 | – | −0.17 |
| 116 | Kog'Maw | +0.77 | +1.00 | +1.00 | +1.00 | −0.07 | – | −0.03 |
| 117 | Kalista | +0.76 | +1.00 | +1.00 | +1.00 | −0.02 | – | −0.18 |
| 118 | Briar | +0.76 | +1.00 | +1.00 | +1.00 | −0.23 | +1.00 | −0.04 |
| 119 | Neeko | +0.76 | +1.00 | +1.00 | +1.00 | −0.01 | – | −0.21 |
| 120 | Jhin | +0.76 | +1.00 | +1.00 | +1.00 | +0.01 | – | −0.30 |
| 121 | Ivern | +0.76 | +1.00 | +1.00 | +1.00 | −0.02 | – | −0.24 |
| 122 | Twitch | +0.76 | +1.00 | +1.00 | +1.00 | −0.02 | – | −0.23 |
| 123 | Draven | +0.76 | +1.00 | +1.00 | +1.00 | −0.04 | – | −0.27 |
| 124 | Quinn | +0.75 | +1.00 | +1.00 | +1.00 | −0.02 | – | −0.37 |
| 125 | Zac | +0.75 | +1.00 | +1.00 | +1.00 | −0.18 | +1.00 | −0.41 |
| 126 | Akshan | +0.75 | +1.00 | +1.00 | +1.00 | −0.11 | – | −0.15 |
| 127 | Twisted Fate | +0.75 | +1.00 | +1.00 | +1.00 | −0.05 | – | −0.35 |
| 128 | Nidalee | +0.75 | +1.00 | +1.00 | +1.00 | −0.06 | – | −0.34 |
| 129 | Kai'Sa | +0.74 | +1.00 | +1.00 | +1.00 | −0.07 | – | −0.40 |
| 130 | Hwei | +0.74 | +0.92 | +1.00 | +1.00 | −0.03 | – | −0.12 |
| 131 | Yone | +0.70 | +1.00 | +0.64 | +1.00 | −0.13 | +1.00 | +0.12 |
| 132 | Thresh | +0.67 | +0.72 | +1.00 | +0.99 | −0.11 | – | −0.14 |
| 133 | Graves | +0.66 | +0.46 | +1.00 | +1.00 | +0.08 | +1.00 | −0.32 |
| 134 | Jinx | +0.66 | +1.00 | +0.68 | +1.00 | −0.02 | +0.54 | −0.35 |
| 135 | Kennen | +0.65 | +0.49 | +1.00 | +1.00 | −0.06 | – | +0.39 |
| 136 | Ahri | +0.64 | +0.91 | +0.52 | +1.00 | +0.01 | – | +0.30 |
| 137 | Garen | +0.63 | +1.00 | +1.00 | +1.00 | +0.03 | −0.71 | −0.13 |
| 138 | Lissandra | +0.62 | +1.00 | +1.00 | +1.00 | +0.05 | −0.95 | +0.04 |
| 139 | Qiyana | +0.59 | +1.00 | +1.00 | +1.00 | −0.07 | −1.00 | −0.10 |
| 140 | Kha'Zix | +0.58 | +1.00 | +0.08 | +1.00 | −0.09 | +1.00 | +0.56 |
| 141 | Samira | +0.56 | +0.68 | +0.63 | +1.00 | −0.08 | – | −0.26 |
| 142 | Janna | +0.56 | +1.00 | +0.02 | +1.00 | +0.01 | +1.00 | +0.04 |
| 143 | Zilean | +0.52 | +0.06 | +1.00 | +1.00 | −0.08 | – | +0.30 |
| 144 | Brand | +0.52 | +0.46 | +0.65 | +1.00 | −0.01 | – | −0.18 |
| 145 | Morgana | +0.39 | +0.21 | +0.43 | +1.00 | +0.02 | – | −0.16 |
| 146 | Sivir | +0.35 | +0.92 | +0.92 | −0.69 | −0.05 | – | +0.12 |
| 147 | Ekko | +0.28 | +1.00 | −0.97 | +1.00 | −0.09 | +1.00 | −0.29 |
| 148 | Aurelion Sol | +0.27 | +0.10 | +0.08 | +1.00 | −0.00 | – | +0.00 |
| 149 | Blitzcrank | +0.26 | +0.96 | +0.83 | −1.00 | +0.01 | +0.11 | −0.06 |
| 150 | Nami | +0.25 | +0.90 | −0.73 | +1.00 | −0.00 | – | −0.25 |
| 151 | Talon | +0.25 | +0.00 | +1.00 | +0.00 | +0.01 | +0.00 | −0.11 |
| 152 | Vladimir | +0.20 | −1.00 | +1.00 | +1.00 | −0.16 | – | +0.07 |
| 153 | Veigar | +0.15 | +0.27 | −0.53 | +1.00 | −0.00 | – | +0.01 |
| 154 | Lux | +0.11 | −0.86 | +0.47 | +1.00 | +0.01 | – | −0.12 |
| 155 | Pyke | +0.10 | +1.00 | +0.20 | −1.00 | −0.13 | +0.21 | +0.03 |
| 156 | Anivia | +0.05 | +0.05 | +0.04 | +0.09 | −0.04 | +0.02 | +0.16 |
| 157 | Karthus | −0.04 | −0.07 | −0.03 | −0.03 | −0.01 | – | −0.13 |
| 158 | Ryze | −0.20 | −0.99 | −0.41 | +1.00 | −0.06 | – | −0.38 |
| 159 | Seraphine | −0.20 | −0.91 | +1.00 | −1.00 | −0.06 | – | +0.05 |
| 160 | Naafiri | −0.26 | −1.00 | +1.00 | −1.00 | +0.01 | −0.47 | −0.30 |
| 161 | Fiddlesticks | −0.26 | −0.79 | +0.77 | −1.00 | −0.03 | – | −0.53 |
| 162 | Bard | −0.28 | −0.92 | −0.80 | +1.00 | −0.02 | – | −0.43 |
| 163 | Viktor | −0.33 | −1.00 | −1.00 | +1.00 | −0.04 | – | +0.16 |
| 164 | Elise | −0.34 | −1.00 | −1.00 | +1.00 | −0.01 | – | +0.01 |
| 165 | Vex | −0.34 | −1.00 | −1.00 | +1.00 | −0.01 | – | −0.08 |
| 166 | Renata Glasc | −0.35 | −0.98 | −1.00 | +1.00 | −0.02 | – | −0.26 |
| 167 | Syndra | −0.57 | −0.22 | −1.00 | −1.00 | −0.02 | – | −0.07 |
| 168 | Taliyah | −0.71 | −0.79 | −1.00 | −1.00 | +0.04 | – | +0.08 |
| 169 | Malzahar | −0.77 | −1.00 | −1.00 | −1.00 | +0.00 | – | +0.15 |
| 170 | LeBlanc | −0.79 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.20 |
| 171 | Soraka | −0.82 | −1.00 | −1.00 | −1.00 | +0.00 | −1.00 | −0.36 |
| 172 | Yuumi | −0.82 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | −0.44 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Xerath's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Xerath's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Xerath` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Rell (net +1.43)

- **0.28** interrupt: Ferromancy: Crash Down's airborne interrupts Xerath's Rite of the Arcane (normal channel). Ferromancy: Crash Down must land during the channel. (Rell W Ferromancy: Crash Down → Xerath R Rite of the Arcane)
- **0.28** interrupt: Ferromancy: Mount Up's airborne interrupts Xerath's Rite of the Arcane (normal channel). Ferromancy: Mount Up must land during the channel. (Rell W Ferromancy: Mount Up → Xerath R Rite of the Arcane)
- **0.28** interrupt: Full Tilt's stun interrupts Xerath's Rite of the Arcane (normal channel). Full Tilt must land during the channel. (Rell E Full Tilt → Xerath R Rite of the Arcane)
- Watch out: Xerath's basic attacks reach 350 units farther than Rell's (525 vs 175 attack range).

#### 2. Braum (net +1.24)

- **0.70** projectile block: Unbreakable blocks Xerath's Shocking Orb, a projectile. Unbreakable for 4 s, long enough to use ahead of Shocking Orb. (Braum E Unbreakable → Xerath E Shocking Orb)
- **0.37** projectile block: Unbreakable blocks Xerath's basic attacks, which are projectiles. Unbreakable lasts 4 s on a 8 s cooldown. (Braum E Unbreakable → Xerath basic attacks)
- **0.28** interrupt: Concussive Blows's stun interrupts Xerath's Rite of the Arcane (normal channel). Concussive Blows must land during the channel. (Braum I Concussive Blows → Xerath R Rite of the Arcane)
- Watch out: Xerath's basic attacks reach 400 units farther than Braum's (525 vs 125 attack range).

#### 3. Yasuo (net +1.18)

- **0.55** projectile block: Wind Wall blocks Xerath's Shocking Orb, a projectile. Wind Wall for 4 s, long enough to use ahead of Shocking Orb. (Yasuo W Wind Wall → Xerath E Shocking Orb)
- **0.29** projectile block: Wind Wall blocks Xerath's basic attacks, which are projectiles. Wind Wall lasts 4 s on a 17 s cooldown. (Yasuo W Wind Wall → Xerath basic attacks)
- **0.28** interrupt: Last Breath's airborne interrupts Xerath's Rite of the Arcane (normal channel). Last Breath must land during the channel. (Yasuo R Last Breath → Xerath R Rite of the Arcane)
- Watch out: Xerath's basic attacks reach 350 units farther than Yasuo's (525 vs 175 attack range).

#### 4. Fizz (net +1.05)

- **0.70** untargetable: Playful makes Fizz untargetable, dodging Xerath's Shocking Orb. Untargetable for 0.75 s; Shocking Orb takes 1.05 s to land, enough to react. (Fizz E Playful → Xerath E Shocking Orb)
- **0.33** untargetable: Playful makes Fizz untargetable, dodging Xerath's Rite of the Arcane. Untargetable for 0.75 s; Rite of the Arcane lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. (Fizz E Playful → Xerath R Rite of the Arcane)
- **0.28** interrupt: Chum the Waters's airborne interrupts Xerath's Rite of the Arcane (normal channel). Chum the Waters must land during the channel. (Fizz R Chum the Waters → Xerath R Rite of the Arcane)
- Watch out: Xerath's basic attacks reach 350 units farther than Fizz's (525 vs 175 attack range).

#### 5. Nocturne (net +0.99)

- **0.66** spell shield: Shroud of Darkness's spell shield blocks Xerath's Shocking Orb. Spell shield for 1.5 s, long enough to use ahead of Shocking Orb. A spell shield blocks only the first enemy ability that reaches it. (Nocturne W Shroud of Darkness → Xerath E Shocking Orb)
- **0.55** spell shield: Shroud of Darkness's spell shield blocks Xerath's Rite of the Arcane. Spell shield for 1.5 s, long enough to use ahead of Rite of the Arcane. A spell shield blocks only the first enemy ability that reaches it. (Nocturne W Shroud of Darkness → Xerath R Rite of the Arcane)
- **0.28** interrupt: Unspeakable Horror's fear interrupts Xerath's Rite of the Arcane (normal channel). Unspeakable Horror must land during the channel. (Nocturne E Unspeakable Horror → Xerath R Rite of the Arcane)
- Watch out: Xerath's basic attacks reach 400 units farther than Nocturne's (525 vs 125 attack range).

#### 6. Maokai (net +0.93)

- **0.70** untargetable: Twisted Advance makes Maokai untargetable, dodging Xerath's Shocking Orb. Untargetable for 1.4 s; Shocking Orb takes 1.05 s to land, enough to react. (Maokai W Twisted Advance → Xerath E Shocking Orb)
- **0.33** untargetable: Twisted Advance makes Maokai untargetable, dodging Xerath's Rite of the Arcane. Untargetable for 1.4 s; Rite of the Arcane lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. (Maokai W Twisted Advance → Xerath R Rite of the Arcane)
- **0.28** interrupt: Bramble Smash's airborne interrupts Xerath's Rite of the Arcane (normal channel). Bramble Smash must land during the channel. (Maokai Q Bramble Smash → Xerath R Rite of the Arcane)
- Watch out: Xerath's basic attacks reach 400 units farther than Maokai's (525 vs 125 attack range).

#### 7. Rek'Sai (net +0.90)

- **0.55** untargetable: Void Rush makes Rek'Sai untargetable, dodging Xerath's Rite of the Arcane. Untargetable for 1.5 s, long enough to use ahead of Rite of the Arcane. (Rek'Sai R Void Rush → Xerath R Rite of the Arcane)
- **0.34** untargetable: Void Rush makes Rek'Sai untargetable, dodging Xerath's Shocking Orb. Untargetable for 1.5 s, long enough to use ahead of Shocking Orb. (Rek'Sai R Void Rush → Xerath E Shocking Orb)
- **0.28** interrupt: Unburrow's airborne interrupts Xerath's Rite of the Arcane (normal channel). Unburrow must land during the channel. (Rek'Sai W Unburrow → Xerath R Rite of the Arcane)
- Watch out: Xerath's basic attacks reach 350 units farther than Rek'Sai's (525 vs 175 attack range).

#### 8. Zaahen (net +0.85)

- **0.34** cc immunity: Grim Deliverance makes Zaahen immune to Xerath's Shocking Orb (stun). Immune for ?; Shocking Orb takes 1.05 s to land, enough to react. (Zaahen R Grim Deliverance → Xerath E Shocking Orb)
- **0.28** interrupt: Dreaded Return's airborne interrupts Xerath's Rite of the Arcane (normal channel). Dreaded Return must land during the channel. (Zaahen W Dreaded Return → Xerath R Rite of the Arcane)
- **0.28** interrupt: The Darkin Glaive's airborne interrupts Xerath's Rite of the Arcane (normal channel). The Darkin Glaive must land during the channel. (Zaahen Q The Darkin Glaive → Xerath R Rite of the Arcane)
- Watch out: Xerath's basic attacks reach 350 units farther than Zaahen's (525 vs 175 attack range).

#### 9. Xin Zhao (net +0.84)

- **0.55** invulnerable: Crescent Guard makes Xin Zhao invulnerable to Xerath's Rite of the Arcane. Invulnerable for 4 s, long enough to use ahead of Rite of the Arcane. Only invulnerable to champions a certain distance away. (Xin Zhao R Crescent Guard → Xerath R Rite of the Arcane)
- **0.28** interrupt: Crescent Guard's airborne interrupts Xerath's Rite of the Arcane (normal channel). Crescent Guard must land during the channel. (Xin Zhao R Crescent Guard → Xerath R Rite of the Arcane)
- **0.28** interrupt: Three Talon Strike's airborne interrupts Xerath's Rite of the Arcane (normal channel). Three Talon Strike must land during the channel. (Xin Zhao Q Three Talon Strike → Xerath R Rite of the Arcane)
- Watch out: Xerath's basic attacks reach 350 units farther than Xin Zhao's (525 vs 175 attack range).

#### 10. K'Sante (net +0.83)

- **0.28** interrupt: All Out's airborne interrupts Xerath's Rite of the Arcane (normal channel). All Out must land during the channel. (K'Sante R All Out → Xerath R Rite of the Arcane)
- **0.28** interrupt: Ntofo Strikes's airborne interrupts Xerath's Rite of the Arcane (normal channel). Ntofo Strikes must land during the channel. (K'Sante Q Ntofo Strikes → Xerath R Rite of the Arcane)
- **0.28** interrupt: Path Maker's airborne interrupts Xerath's Rite of the Arcane (normal channel). Path Maker must land during the channel. (K'Sante W Path Maker → Xerath R Rite of the Arcane)
- Watch out: Xerath's basic attacks reach 375 units farther than K'Sante's (525 vs 150 attack range).

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Rell | +1.43 | 1.59 | 0.16 |  |
| 2 | Braum | +1.24 | 1.51 | 0.27 | projectile block (Unbreakable) |
| 3 | Yasuo | +1.18 | 1.34 | 0.16 | projectile block (Wind Wall) |
| 4 | Fizz | +1.05 | 1.17 | 0.12 |  |
| 5 | Nocturne | +0.99 | 1.26 | 0.27 |  |
| 6 | Maokai | +0.93 | 1.20 | 0.27 |  |
| 7 | Rek'Sai | +0.90 | 1.06 | 0.16 |  |
| 8 | Zaahen | +0.85 | 1.01 | 0.16 |  |
| 9 | Xin Zhao | +0.84 | 1.07 | 0.23 |  |
| 10 | K'Sante | +0.83 | 0.96 | 0.13 |  |
| 11 | Kayle | +0.82 | 0.82 | 0.00 |  |
| 12 | Sivir | +0.82 | 0.82 | 0.00 |  |
| 13 | Bard | +0.80 | 0.80 | 0.00 |  |
| 14 | Lissandra | +0.80 | 0.80 | 0.00 |  |
| 15 | Camille | +0.76 | 0.89 | 0.13 |  |
| 16 | Anivia | +0.73 | 0.73 | 0.00 |  |
| 17 | Lulu | +0.73 | 0.73 | 0.00 |  |
| 18 | Xayah | +0.72 | 0.72 | 0.00 |  |
| 19 | Sejuani | +0.71 | 0.96 | 0.25 |  |
| 20 | Kled | +0.70 | 0.79 | 0.09 |  |
| 21 | Heimerdinger | +0.69 | 0.69 | 0.00 |  |
| 22 | Milio | +0.68 | 0.68 | 0.00 |  |
| 23 | Vladimir | +0.67 | 0.85 | 0.18 |  |
| 24 | Alistar | +0.66 | 0.93 | 0.27 |  |
| 25 | Evelynn | +0.65 | 0.83 | 0.18 |  |
| 26 | Shaco | +0.64 | 0.82 | 0.18 |  |
| 27 | Gnar | +0.64 | 0.64 | 0.00 |  |
| 28 | Nami | +0.63 | 0.63 | 0.00 |  |
| 29 | Tristana | +0.63 | 0.63 | 0.00 |  |
| 30 | Malzahar | +0.62 | 1.02 | 0.40 |  |
| 31 | Viktor | +0.62 | 0.62 | 0.00 |  |
| 32 | Udyr | +0.61 | 0.88 | 0.27 |  |
| 33 | Thresh | +0.61 | 0.64 | 0.03 |  |
| 34 | Fiora | +0.60 | 0.85 | 0.25 |  |
| 35 | Renata Glasc | +0.60 | 0.60 | 0.00 |  |
| 36 | Samira | +0.60 | 0.60 | 0.00 | projectile block (Blade Whirl) |
| 37 | Seraphine | +0.60 | 0.60 | 0.00 |  |
| 38 | Mel | +0.57 | 0.57 | 0.00 | projectile block (Rebuttal) |
| 39 | Aurelion Sol | +0.55 | 0.63 | 0.08 |  |
| 40 | Rakan | +0.53 | 0.63 | 0.10 |  |
| 41 | Yone | +0.52 | 0.64 | 0.12 |  |
| 42 | Morgana | +0.52 | 0.62 | 0.10 |  |
| 43 | Urgot | +0.50 | 0.62 | 0.12 |  |
| 44 | Aurora | +0.50 | 0.50 | 0.00 |  |
| 45 | Ornn | +0.47 | 0.63 | 0.16 |  |
| 46 | Gwen | +0.46 | 0.71 | 0.25 |  |
| 47 | Riven | +0.46 | 0.64 | 0.18 |  |
| 48 | Ashe | +0.45 | 0.45 | 0.00 |  |
| 49 | Taliyah | +0.44 | 0.92 | 0.48 |  |
| 50 | Blitzcrank | +0.43 | 0.96 | 0.53 |  |
| 51 | Annie | +0.43 | 0.43 | 0.00 |  |
| 52 | Rammus | +0.40 | 0.92 | 0.52 |  |
| 53 | Yuumi | +0.40 | 0.87 | 0.47 |  |
| 54 | Kalista | +0.39 | 0.39 | 0.00 |  |
| 55 | Leona | +0.37 | 0.64 | 0.27 |  |
| 56 | Sett | +0.36 | 0.63 | 0.27 |  |
| 57 | Nilah | +0.36 | 0.56 | 0.20 |  |
| 58 | Amumu | +0.35 | 0.62 | 0.27 |  |
| 59 | Teemo | +0.35 | 0.35 | 0.00 |  |
| 60 | Master Yi | +0.34 | 0.78 | 0.44 |  |
| 61 | Pyke | +0.33 | 0.65 | 0.32 |  |
| 62 | Brand | +0.33 | 0.33 | 0.00 |  |
| 63 | Zilean | +0.33 | 0.33 | 0.00 |  |
| 64 | Zed | +0.32 | 0.50 | 0.18 |  |
| 65 | Ahri | +0.32 | 0.32 | 0.00 |  |
| 66 | Draven | +0.32 | 0.32 | 0.00 |  |
| 67 | Elise | +0.32 | 0.32 | 0.00 |  |
| 68 | Hwei | +0.32 | 0.32 | 0.00 |  |
| 69 | Jayce | +0.32 | 0.32 | 0.00 |  |
| 70 | Kennen | +0.32 | 0.32 | 0.00 |  |
| 71 | Soraka | +0.32 | 0.32 | 0.00 |  |
| 72 | Swain | +0.32 | 0.32 | 0.00 |  |
| 73 | Syndra | +0.32 | 0.32 | 0.00 |  |
| 74 | Vayne | +0.32 | 0.32 | 0.00 |  |
| 75 | Veigar | +0.32 | 0.32 | 0.00 |  |
| 76 | Vex | +0.32 | 0.32 | 0.00 |  |
| 77 | Ziggs | +0.32 | 0.32 | 0.00 |  |
| 78 | Zoe | +0.32 | 0.32 | 0.00 |  |
| 79 | Viego | +0.31 | 0.63 | 0.32 |  |
| 80 | Azir | +0.31 | 0.31 | 0.00 |  |
| 81 | Cassiopeia | +0.31 | 0.31 | 0.00 |  |
| 82 | Neeko | +0.31 | 0.31 | 0.00 |  |
| 83 | Orianna | +0.31 | 0.31 | 0.00 |  |
| 84 | Sona | +0.31 | 0.31 | 0.00 |  |
| 85 | Zyra | +0.31 | 0.31 | 0.00 |  |
| 86 | Zac | +0.27 | 0.95 | 0.68 |  |
| 87 | Sion | +0.25 | 0.85 | 0.60 |  |
| 88 | Tahm Kench | +0.23 | 0.96 | 0.73 |  |
| 89 | Kayn | +0.22 | 0.83 | 0.61 |  |
| 90 | Janna | +0.22 | 0.62 | 0.40 |  |
| 91 | Malphite | +0.22 | 0.49 | 0.27 |  |
| 92 | Fiddlesticks | +0.21 | 0.65 | 0.44 |  |
| 93 | Gragas | +0.20 | 0.62 | 0.42 |  |
| 94 | Sylas | +0.20 | 0.32 | 0.12 |  |
| 95 | Jarvan IV | +0.19 | 0.31 | 0.12 |  |
| 96 | Briar | +0.18 | 0.31 | 0.13 |  |
| 97 | Jax | +0.17 | 0.44 | 0.27 |  |
| 98 | Bel'Veth | +0.16 | 0.33 | 0.17 |  |
| 99 | Lillia | +0.16 | 0.29 | 0.13 |  |
| 100 | Quinn | +0.15 | 0.33 | 0.18 |  |
| 101 | Volibear | +0.15 | 0.32 | 0.17 |  |
| 102 | Hecarim | +0.15 | 0.31 | 0.16 |  |
| 103 | Wukong | +0.15 | 0.31 | 0.16 |  |
| 104 | Galio | +0.14 | 0.90 | 0.76 |  |
| 105 | Ambessa | +0.13 | 0.31 | 0.18 |  |
| 106 | Lee Sin | +0.13 | 0.31 | 0.18 |  |
| 107 | Cho'Gath | +0.12 | 0.65 | 0.53 |  |
| 108 | Senna | +0.12 | 0.12 | 0.00 |  |
| 109 | Qiyana | +0.11 | 0.28 | 0.17 |  |
| 110 | Vi | +0.10 | 0.64 | 0.54 |  |
| 111 | Aatrox | +0.10 | 0.33 | 0.23 |  |
| 112 | Irelia | +0.10 | 0.32 | 0.22 |  |
| 113 | Rengar | +0.08 | 0.61 | 0.53 |  |
| 114 | Kassadin | +0.08 | 0.33 | 0.25 |  |
| 115 | Nautilus | +0.08 | 0.31 | 0.23 |  |
| 116 | Garen | +0.07 | 0.54 | 0.47 |  |
| 117 | Shyvana | +0.07 | 0.32 | 0.25 |  |
| 118 | Renekton | +0.06 | 0.33 | 0.27 |  |
| 119 | Diana | +0.06 | 0.31 | 0.25 |  |
| 120 | Aphelios | +0.05 | 0.05 | 0.00 |  |
| 121 | Vel'Koz | +0.04 | 0.32 | 0.28 |  |
| 122 | Pantheon | +0.03 | 0.69 | 0.66 |  |
| 123 | Warwick | 0.00 | 0.83 | 0.83 |  |
| 124 | Gangplank | 0.00 | 0.53 | 0.53 |  |
| 125 | Corki | 0.00 | 0.00 | 0.00 |  |
| 126 | Ezreal | 0.00 | 0.00 | 0.00 |  |
| 127 | Jinx | 0.00 | 0.00 | 0.00 |  |
| 128 | Kai'Sa | 0.00 | 0.00 | 0.00 |  |
| 129 | Karma | 0.00 | 0.00 | 0.00 |  |
| 130 | Kindred | 0.00 | 0.00 | 0.00 |  |
| 131 | Kog'Maw | 0.00 | 0.00 | 0.00 |  |
| 132 | LeBlanc | 0.00 | 0.00 | 0.00 |  |
| 133 | Lux | 0.00 | 0.00 | 0.00 |  |
| 134 | Nidalee | 0.00 | 0.00 | 0.00 |  |
| 135 | Smolder | 0.00 | 0.00 | 0.00 |  |
| 136 | Twitch | 0.00 | 0.00 | 0.00 |  |
| 137 | Yunara | 0.00 | 0.00 | 0.00 |  |
| 138 | Zeri | 0.00 | 0.00 | 0.00 |  |
| 139 | Twisted Fate | -0.02 | 0.33 | 0.35 |  |
| 140 | Shen | -0.04 | 0.59 | 0.63 |  |
| 141 | Graves | -0.04 | 0.00 | 0.04 |  |
| 142 | Caitlyn | -0.06 | 0.22 | 0.28 |  |
| 143 | Mordekaiser | -0.08 | 0.39 | 0.47 |  |
| 144 | Varus | -0.11 | 0.00 | 0.11 |  |
| 145 | Skarner | -0.13 | 0.37 | 0.50 |  |
| 146 | Ivern | -0.14 | 0.00 | 0.14 |  |
| 147 | Darius | -0.15 | 0.32 | 0.47 |  |
| 148 | Trundle | -0.15 | 0.32 | 0.47 |  |
| 149 | Yorick | -0.15 | 0.32 | 0.47 |  |
| 150 | Olaf | -0.16 | 0.37 | 0.53 |  |
| 151 | Poppy | -0.16 | 0.31 | 0.47 |  |
| 152 | Taric | -0.18 | 0.32 | 0.50 |  |
| 153 | Akali | -0.18 | 0.00 | 0.18 |  |
| 154 | Ekko | -0.18 | 0.00 | 0.18 |  |
| 155 | Talon | -0.18 | 0.00 | 0.18 |  |
| 156 | Singed | -0.20 | 0.33 | 0.53 |  |
| 157 | Tryndamere | -0.23 | 0.00 | 0.23 |  |
| 158 | Nasus | -0.26 | 0.27 | 0.53 |  |
| 159 | Illaoi | -0.27 | 0.00 | 0.27 |  |
| 160 | Kha'Zix | -0.27 | 0.00 | 0.27 |  |
| 161 | Locke | -0.27 | 0.00 | 0.27 |  |
| 162 | Akshan | -0.28 | 0.00 | 0.28 |  |
| 163 | Jhin | -0.28 | 0.00 | 0.28 |  |
| 164 | Lucian | -0.28 | 0.00 | 0.28 |  |
| 165 | Miss Fortune | -0.28 | 0.00 | 0.28 |  |
| 166 | Ryze | -0.35 | 0.00 | 0.35 |  |
| 167 | Karthus | -0.38 | 0.00 | 0.38 |  |
| 168 | Dr. Mundo | -0.53 | 0.00 | 0.53 |  |
| 169 | Rumble | -0.53 | 0.00 | 0.53 |  |
| 170 | Katarina | -0.55 | 0.00 | 0.55 |  |
| 171 | Naafiri | -0.58 | 0.00 | 0.58 |  |
| 172 | Nunu & Willump | -0.67 | 0.35 | 1.02 |  |

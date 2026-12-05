# Counters to Zyra (patch 26.23)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Zyra: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Zyra wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Zyra --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Sylas | +0.89 | +1.00 | +1.00 | +1.00 | +0.45 | +1.00 | +0.52 |
| 2 | Fiora | +0.88 | +1.00 | +1.00 | +1.00 | +0.29 | +1.00 | +0.74 |
| 3 | Rengar | +0.88 | +1.00 | +1.00 | +1.00 | +0.43 | +1.00 | +0.29 |
| 4 | Jarvan IV | +0.85 | +1.00 | +1.00 | +1.00 | +0.12 | +1.00 | +0.62 |
| 5 | Yorick | +0.85 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | +0.95 |
| 6 | Master Yi | +0.84 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.90 |
| 7 | Gangplank | +0.84 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | +0.58 |
| 8 | K'Sante | +0.83 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | +0.96 |
| 9 | Tristana | +0.83 | +1.00 | +1.00 | +1.00 | +0.09 | +1.00 | +0.35 |
| 10 | Camille | +0.83 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.62 |
| 11 | Irelia | +0.83 | +1.00 | +1.00 | +1.00 | +0.10 | +1.00 | +0.23 |
| 12 | Kindred | +0.83 | +1.00 | +1.00 | +1.00 | +0.12 | +1.00 | +0.14 |
| 13 | Nilah | +0.82 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.52 |
| 14 | Nasus | +0.82 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | +0.47 |
| 15 | Dr. Mundo | +0.82 | +1.00 | +1.00 | +1.00 | +0.02 | +1.00 | +0.33 |
| 16 | Nocturne | +0.82 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | +0.58 |
| 17 | Yunara | +0.82 | +1.00 | +1.00 | +1.00 | +0.08 | +1.00 | +0.13 |
| 18 | Orianna | +0.82 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | +0.26 |
| 19 | Briar | +0.82 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | +0.38 |
| 20 | Jax | +0.82 | +1.00 | +1.00 | +1.00 | +0.02 | +1.00 | +0.28 |
| 21 | Gwen | +0.82 | +1.00 | +1.00 | +1.00 | −0.08 | +1.00 | +0.56 |
| 22 | Volibear | +0.82 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.41 |
| 23 | Zeri | +0.82 | +1.00 | +1.00 | +1.00 | +0.05 | – | +0.52 |
| 24 | Aphelios | +0.81 | +1.00 | +1.00 | +1.00 | +0.10 | +1.00 | −0.01 |
| 25 | Trundle | +0.81 | +1.00 | +1.00 | +1.00 | −0.08 | +1.00 | +0.53 |
| 26 | Galio | +0.81 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | +0.22 |
| 27 | Jayce | +0.81 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | +0.21 |
| 28 | Kayle | +0.81 | +1.00 | +1.00 | +1.00 | +0.13 | – | +0.22 |
| 29 | Shyvana | +0.81 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | +0.52 |
| 30 | Ashe | +0.81 | +1.00 | +1.00 | +1.00 | +0.09 | +1.00 | −0.04 |
| 31 | Riven | +0.81 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.32 |
| 32 | Fizz | +0.81 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | +0.30 |
| 33 | Wukong | +0.81 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | +0.36 |
| 34 | Pantheon | +0.81 | +1.00 | +1.00 | +1.00 | +0.08 | +1.00 | −0.03 |
| 35 | Lillia | +0.81 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.34 |
| 36 | Diana | +0.81 | +1.00 | +1.00 | +1.00 | +0.11 | +1.00 | −0.13 |
| 37 | Zaahen | +0.81 | +1.00 | +1.00 | +1.00 | +0.09 | +1.00 | −0.09 |
| 38 | Udyr | +0.81 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | +0.36 |
| 39 | Lee Sin | +0.81 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | +0.21 |
| 40 | Tryndamere | +0.81 | +1.00 | +1.00 | +1.00 | −0.08 | +1.00 | +0.38 |
| 41 | Poppy | +0.81 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | +0.30 |
| 42 | Graves | +0.81 | +1.00 | +1.00 | +1.00 | +0.05 | +1.00 | +0.00 |
| 43 | Yasuo | +0.81 | +1.00 | +1.00 | +1.00 | +0.00 | +1.00 | +0.13 |
| 44 | Rakan | +0.81 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.24 |
| 45 | Kled | +0.81 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | +0.30 |
| 46 | Sion | +0.81 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | +0.30 |
| 47 | Rammus | +0.81 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | +0.30 |
| 48 | Sejuani | +0.80 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | +0.26 |
| 49 | Miss Fortune | +0.80 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.09 |
| 50 | Smolder | +0.80 | +1.00 | +1.00 | +1.00 | +0.07 | – | +0.20 |
| 51 | Bel'Veth | +0.80 | +1.00 | +1.00 | +1.00 | +0.03 | +1.00 | −0.09 |
| 52 | Xin Zhao | +0.80 | +1.00 | +1.00 | +1.00 | +0.09 | +1.00 | −0.28 |
| 53 | Warwick | +0.80 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | +0.25 |
| 54 | Corki | +0.80 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | +0.03 |
| 55 | Jinx | +0.80 | +1.00 | +1.00 | +1.00 | +0.02 | +1.00 | −0.08 |
| 56 | Rumble | +0.80 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | +0.19 |
| 57 | Shaco | +0.80 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.06 |
| 58 | Caitlyn | +0.80 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | −0.06 |
| 59 | Vi | +0.80 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | +0.15 |
| 60 | Azir | +0.80 | +1.00 | +1.00 | +1.00 | +0.02 | – | +0.27 |
| 61 | Kassadin | +0.80 | +1.00 | +1.00 | +1.00 | −0.08 | +1.00 | +0.14 |
| 62 | Viego | +0.79 | +1.00 | +1.00 | +1.00 | −0.12 | +1.00 | +0.24 |
| 63 | Heimerdinger | +0.79 | +1.00 | +1.00 | +1.00 | +0.08 | – | +0.04 |
| 64 | Evelynn | +0.79 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | +0.07 |
| 65 | Senna | +0.79 | +1.00 | +1.00 | +1.00 | +0.12 | – | −0.08 |
| 66 | Teemo | +0.79 | +1.00 | +1.00 | +1.00 | −0.01 | – | +0.25 |
| 67 | Twitch | +0.79 | +1.00 | +1.00 | +1.00 | +0.05 | – | +0.02 |
| 68 | Jhin | +0.79 | +1.00 | +1.00 | +1.00 | +0.07 | – | −0.05 |
| 69 | Swain | +0.79 | +1.00 | +1.00 | +1.00 | +0.04 | – | +0.04 |
| 70 | Varus | +0.79 | +1.00 | +1.00 | +1.00 | +0.04 | – | +0.07 |
| 71 | Mel | +0.79 | +1.00 | +1.00 | +1.00 | +0.04 | – | +0.03 |
| 72 | Lulu | +0.78 | +1.00 | +1.00 | +1.00 | −0.01 | – | +0.14 |
| 73 | Kennen | +0.78 | +1.00 | +1.00 | +1.00 | −0.06 | – | +0.28 |
| 74 | Ivern | +0.78 | +1.00 | +1.00 | +1.00 | −0.08 | +0.98 | −0.06 |
| 75 | Vayne | +0.78 | +1.00 | +1.00 | +1.00 | −0.06 | – | +0.26 |
| 76 | Xayah | +0.78 | +1.00 | +1.00 | +1.00 | +0.00 | – | +0.07 |
| 77 | Milio | +0.78 | +1.00 | +1.00 | +1.00 | +0.04 | – | −0.06 |
| 78 | Zilean | +0.78 | +1.00 | +1.00 | +1.00 | −0.01 | – | +0.06 |
| 79 | Kog'Maw | +0.78 | +1.00 | +1.00 | +1.00 | −0.06 | – | +0.21 |
| 80 | Sivir | +0.78 | +1.00 | +1.00 | +1.00 | −0.11 | – | +0.35 |
| 81 | Kayn | +0.78 | +0.92 | +1.00 | +1.00 | +0.01 | +1.00 | −0.05 |
| 82 | Akshan | +0.78 | +1.00 | +1.00 | +1.00 | −0.05 | – | +0.13 |
| 83 | Aurora | +0.78 | +1.00 | +1.00 | +1.00 | +0.02 | – | −0.08 |
| 84 | Draven | +0.77 | +1.00 | +1.00 | +1.00 | −0.04 | – | +0.07 |
| 85 | Samira | +0.77 | +0.99 | +1.00 | +1.00 | −0.03 | – | +0.03 |
| 86 | Mordekaiser | +0.77 | +0.94 | +0.99 | +0.98 | −0.06 | +0.85 | +0.33 |
| 87 | Neeko | +0.77 | +1.00 | +1.00 | +1.00 | −0.04 | – | −0.01 |
| 88 | Quinn | +0.77 | +1.00 | +1.00 | +1.00 | −0.04 | – | −0.01 |
| 89 | Ryze | +0.77 | +1.00 | +1.00 | +1.00 | −0.04 | – | −0.03 |
| 90 | Kalista | +0.77 | +1.00 | +1.00 | +1.00 | −0.05 | – | +0.00 |
| 91 | Lucian | +0.77 | +1.00 | +1.00 | +1.00 | −0.05 | – | −0.03 |
| 92 | Nidalee | +0.76 | +1.00 | +1.00 | +1.00 | −0.06 | – | −0.07 |
| 93 | Kai'Sa | +0.76 | +1.00 | +1.00 | +1.00 | −0.09 | – | −0.04 |
| 94 | Twisted Fate | +0.75 | +1.00 | +1.00 | +1.00 | −0.08 | – | −0.30 |
| 95 | Sona | +0.71 | +1.00 | +1.00 | +1.00 | −0.01 | +0.07 | +0.13 |
| 96 | Gnar | +0.71 | +1.00 | +1.00 | +1.00 | −0.03 | +0.12 | −0.02 |
| 97 | Hwei | +0.71 | +0.85 | +0.93 | +1.00 | −0.03 | – | −0.11 |
| 98 | Olaf | +0.69 | +1.00 | +0.48 | +1.00 | −0.06 | +1.00 | +0.62 |
| 99 | Cho'Gath | +0.69 | +1.00 | +0.93 | +0.72 | −0.00 | +0.64 | −0.07 |
| 100 | Ezreal | +0.66 | +1.00 | +0.55 | +1.00 | −0.01 | +0.77 | −0.03 |
| 101 | Amumu | +0.65 | +0.74 | +0.84 | +0.83 | −0.00 | +0.85 | +0.10 |
| 102 | Ziggs | +0.62 | +1.00 | +1.00 | +1.00 | +0.12 | −1.00 | +0.03 |
| 103 | Maokai | +0.60 | +1.00 | +0.88 | +0.14 | −0.04 | +1.00 | +0.07 |
| 104 | Renekton | +0.58 | +0.62 | +1.00 | +0.29 | −0.01 | +1.00 | +0.42 |
| 105 | Yone | +0.58 | +0.87 | +0.24 | +1.00 | −0.07 | +1.00 | +0.20 |
| 106 | Darius | +0.57 | +0.95 | +0.16 | +0.98 | −0.10 | +1.00 | +0.24 |
| 107 | Vel'Koz | +0.57 | +1.00 | +0.13 | +1.00 | +0.22 | – | −0.08 |
| 108 | Gragas | +0.52 | +0.63 | +0.26 | +1.00 | −0.04 | +1.00 | +0.05 |
| 109 | Aatrox | +0.51 | +0.18 | +1.00 | +1.00 | −0.17 | +0.42 | −0.02 |
| 110 | Rek'Sai | +0.50 | +0.96 | +0.12 | +1.00 | −0.13 | +0.47 | +0.00 |
| 111 | Leona | +0.49 | +0.73 | +0.18 | +0.90 | −0.03 | +0.89 | −0.05 |
| 112 | Nautilus | +0.49 | +0.43 | +0.64 | +0.85 | +0.06 | +0.41 | −0.02 |
| 113 | Singed | +0.47 | +1.00 | +0.09 | +1.00 | −0.18 | +0.12 | +0.31 |
| 114 | Tahm Kench | +0.40 | +0.20 | +0.23 | +0.95 | +0.11 | +0.85 | −0.08 |
| 115 | Zac | +0.39 | +0.33 | +0.34 | +0.99 | −0.19 | +0.57 | −0.08 |
| 116 | Locke | +0.38 | +0.16 | +0.22 | +1.00 | −0.12 | +1.00 | −0.03 |
| 117 | Janna | +0.37 | +1.00 | +1.00 | −0.54 | −0.01 | −0.25 | +0.10 |
| 118 | Malphite | +0.37 | +1.00 | +0.07 | +0.09 | +0.08 | +0.57 | +0.30 |
| 119 | Katarina | +0.35 | +1.00 | −0.81 | +1.00 | −0.03 | +1.00 | +0.14 |
| 120 | Sett | +0.33 | +0.66 | +0.15 | +0.13 | −0.06 | +1.00 | +0.23 |
| 121 | Aurelion Sol | +0.33 | +0.18 | +0.18 | +1.00 | +0.04 | – | +0.01 |
| 122 | Naafiri | +0.32 | +1.00 | +1.00 | −0.93 | −0.03 | +0.09 | −0.05 |
| 123 | Zed | +0.31 | +1.00 | −1.00 | +1.00 | −0.01 | +1.00 | +0.25 |
| 124 | Malzahar | +0.31 | +1.00 | +0.34 | −0.30 | −0.03 | – | +0.13 |
| 125 | Fiddlesticks | +0.25 | +0.07 | +0.02 | +1.00 | +0.02 | – | +0.06 |
| 126 | Rell | +0.23 | +0.24 | +0.24 | +0.24 | +0.09 | +0.56 | −0.09 |
| 127 | Skarner | +0.23 | +0.04 | −0.06 | +0.98 | −0.06 | +0.45 | −0.05 |
| 128 | Braum | +0.20 | +0.04 | +0.09 | +0.76 | −0.02 | +0.20 | +0.08 |
| 129 | Talon | +0.20 | +1.00 | −1.00 | +1.00 | −0.04 | +0.00 | +0.13 |
| 130 | Taric | +0.16 | +0.17 | +0.20 | +0.26 | +0.01 | +0.11 | +0.00 |
| 131 | Akali | +0.16 | +0.13 | +0.17 | +0.46 | −0.05 | −0.06 | +0.14 |
| 132 | Vladimir | +0.14 | −0.06 | +0.19 | +0.52 | −0.14 | +0.25 | +0.00 |
| 133 | Brand | +0.13 | +0.04 | −0.35 | +1.00 | −0.05 | – | +0.00 |
| 134 | Anivia | +0.10 | +0.32 | −0.01 | +0.02 | −0.07 | +0.24 | +0.14 |
| 135 | Ekko | +0.10 | −0.09 | −0.16 | +1.00 | −0.09 | −0.13 | −0.23 |
| 136 | Zoe | +0.09 | +1.00 | +0.09 | −1.00 | +0.03 | – | +0.06 |
| 137 | Illaoi | +0.07 | −0.82 | +0.14 | +1.00 | −0.02 | +0.50 | −0.10 |
| 138 | Nunu & Willump | +0.04 | +0.05 | −0.00 | +0.05 | +0.05 | +0.04 | +0.08 |
| 139 | Karthus | +0.03 | +0.07 | +0.03 | −0.01 | +0.07 | +0.01 | +0.01 |
| 140 | Ornn | +0.02 | −0.03 | −0.00 | +0.13 | −0.03 | −0.04 | +0.18 |
| 141 | Shen | +0.01 | −0.04 | +0.02 | −0.01 | +0.11 | −0.03 | +0.16 |
| 142 | Syndra | +0.01 | −1.00 | +0.21 | +1.00 | +0.02 | – | +0.07 |
| 143 | Alistar | +0.01 | −0.06 | +0.10 | +0.00 | −0.03 | +0.04 | −0.01 |
| 144 | Garen | −0.00 | −0.22 | −0.01 | −0.09 | −0.03 | +0.77 | +0.02 |
| 145 | Urgot | −0.01 | −0.07 | −0.04 | +0.05 | +0.09 | −0.04 | +0.01 |
| 146 | Renata Glasc | −0.02 | +0.22 | +0.55 | −1.00 | −0.02 | – | −0.11 |
| 147 | Kha'Zix | −0.05 | −0.09 | −0.10 | −0.00 | −0.05 | −0.04 | +0.24 |
| 148 | Hecarim | −0.10 | +1.00 | −0.94 | −1.00 | −0.12 | +1.00 | +0.14 |
| 149 | Nami | −0.11 | +0.01 | +0.04 | −0.55 | −0.02 | – | −0.02 |
| 150 | Lux | −0.14 | −1.00 | −0.29 | +1.00 | +0.01 | – | −0.09 |
| 151 | Blitzcrank | −0.14 | −0.17 | −0.17 | −0.21 | −0.06 | −0.12 | +0.05 |
| 152 | Veigar | −0.22 | +0.03 | −0.06 | −0.92 | −0.01 | – | −0.02 |
| 153 | Karma | −0.28 | −0.82 | −1.00 | +1.00 | −0.04 | – | +0.11 |
| 154 | Cassiopeia | −0.32 | −1.00 | −1.00 | +1.00 | +0.08 | – | +0.01 |
| 155 | Annie | −0.33 | −1.00 | −1.00 | +1.00 | −0.02 | – | +0.20 |
| 156 | Viktor | −0.33 | −1.00 | −1.00 | +1.00 | −0.01 | – | +0.09 |
| 157 | LeBlanc | −0.34 | −1.00 | −1.00 | +0.97 | −0.10 | – | +0.30 |
| 158 | Elise | −0.34 | −1.00 | −1.00 | +1.00 | −0.05 | – | −0.02 |
| 159 | Lissandra | −0.41 | +0.53 | −1.00 | −1.00 | +0.02 | −1.00 | +0.19 |
| 160 | Ahri | −0.41 | −0.36 | −0.37 | −0.93 | −0.04 | – | +0.17 |
| 161 | Morgana | −0.52 | −0.57 | −0.69 | −0.90 | −0.10 | −0.08 | +0.07 |
| 162 | Vex | −0.56 | −0.82 | −0.42 | −0.97 | −0.07 | – | +0.11 |
| 163 | Ambessa | −0.59 | −0.95 | −0.95 | −0.96 | −0.17 | +1.00 | +0.13 |
| 164 | Seraphine | −0.61 | −0.73 | −0.63 | −1.00 | −0.07 | – | −0.06 |
| 165 | Soraka | −0.63 | −0.99 | −0.87 | −0.53 | +0.03 | −0.49 | −0.27 |
| 166 | Thresh | −0.67 | −1.00 | −0.57 | −0.85 | −0.12 | −0.94 | +0.02 |
| 167 | Bard | −0.71 | −0.91 | −0.75 | −0.98 | −0.12 | – | −0.15 |
| 168 | Taliyah | −0.76 | −1.00 | −1.00 | −1.00 | +0.08 | – | +0.10 |
| 169 | Xerath | −0.78 | −1.00 | −1.00 | −1.00 | +0.01 | – | −0.08 |
| 170 | Qiyana | −0.79 | −1.00 | −1.00 | −0.96 | −0.09 | −0.95 | +0.21 |
| 171 | Yuumi | −0.80 | −1.00 | −1.00 | −1.00 | −0.09 | −0.89 | −0.00 |
| 172 | Pyke | −0.83 | −1.00 | −1.00 | −1.00 | −0.17 | −1.00 | −0.03 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Zyra's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Zyra's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Zyra` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Nocturne (net +1.05)

- **0.80** spell shield: Shroud of Darkness's spell shield blocks Zyra's Stranglethorns. Spell shield for 1.5 s, long enough to use ahead of Stranglethorns. A spell shield blocks only the first enemy ability that reaches it. (Nocturne W Shroud of Darkness → Zyra R Stranglethorns)
- **0.66** spell shield: Shroud of Darkness's spell shield blocks Zyra's Grasping Roots. Spell shield for 1.5 s, long enough to use ahead of Grasping Roots. A spell shield blocks only the first enemy ability that reaches it. (Nocturne W Shroud of Darkness → Zyra E Grasping Roots)
- **0.16** cc immunity: Paranoia is displacement immune, ignoring Zyra's Stranglethorns (airborne) during it. Only during Paranoia. (Nocturne R Paranoia → Zyra R Stranglethorns)
- Watch out: Zyra's basic attacks reach 450 units farther than Nocturne's (575 vs 125 attack range).

#### 2. Fizz (net +1.03)

- **0.80** untargetable: Playful makes Fizz untargetable, dodging Zyra's Stranglethorns. Untargetable for 0.75 s; Stranglethorns takes 0.25 s to land, enough to react. (Fizz E Playful → Zyra R Stranglethorns)
- **0.70** untargetable: Playful makes Fizz untargetable, dodging Zyra's Grasping Roots. Untargetable for 0.75 s; Grasping Roots takes 1.21 s to land, enough to react. (Fizz E Playful → Zyra E Grasping Roots)
- Watch out: Zyra's basic attacks reach 400 units farther than Fizz's (575 vs 175 attack range).

#### 3. Fiora (net +1.01)

- **0.90** parry: Riposte parries Zyra's Stranglethorns and stuns back. Parry for 0.75 s; Stranglethorns takes 0.25 s to land, enough to react. Negating Stranglethorns's immobilizing effect turns Riposte's slow into a stun (2 s). (Fiora W Riposte → Zyra R Stranglethorns)
- **0.67** parry: Riposte parries Zyra's Grasping Roots and stuns back. Parry for 0.75 s; Grasping Roots takes 1.21 s to land, enough to react. Negating Grasping Roots's immobilizing effect turns Riposte's slow into a stun (2 s). (Fiora W Riposte → Zyra E Grasping Roots)
- **0.06** attack speed slow: Riposte cuts Zyra's attack speed by 25% for 2 s. 2 s on a 16 s cooldown. (Fiora W Riposte → Zyra basic attacks)
- Watch out: Zyra's basic attacks reach 425 units farther than Fiora's (575 vs 150 attack range).

#### 4. Sivir (net +0.98)

- **0.80** spell shield: Spell Shield's spell shield blocks Zyra's Stranglethorns. Spell shield for 1.5 s, long enough to use ahead of Stranglethorns. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Zyra R Stranglethorns)
- **0.54** spell shield: Spell Shield's spell shield blocks Zyra's Grasping Roots. Spell shield for 1.5 s, long enough to use ahead of Grasping Roots. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Zyra E Grasping Roots)
- Watch out: Zyra's basic attacks reach 75 units farther than Sivir's (575 vs 500 attack range).

#### 5. Lissandra (net +0.97)

- **0.80** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Zyra's Stranglethorns. Untargetable for 2.5 s, long enough to use ahead of Stranglethorns. (Lissandra R Frozen Tomb → Zyra R Stranglethorns)
- **0.34** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Zyra's Grasping Roots. Untargetable for 2.5 s, long enough to use ahead of Grasping Roots. (Lissandra R Frozen Tomb → Zyra E Grasping Roots)

#### 6. Morgana (net +0.94)

- **0.80** cc immunity: Black Shield makes Morgana immune to Zyra's Stranglethorns (airborne). Immune for 5 s, long enough to use ahead of Stranglethorns. (Morgana E Black Shield → Zyra R Stranglethorns)
- **0.57** cc immunity: Black Shield makes Morgana immune to Zyra's Grasping Roots (root). Immune for 5 s, long enough to use ahead of Grasping Roots. (Morgana E Black Shield → Zyra E Grasping Roots)
- Watch out: Zyra's basic attacks reach 125 units farther than Morgana's (575 vs 450 attack range).

#### 7. Bard (net +0.93)

- **0.80** untargetable: Tempered Fate makes Bard untargetable, dodging Zyra's Stranglethorns. Untargetable for 2.5 s, long enough to use ahead of Stranglethorns. (Bard R Tempered Fate → Zyra R Stranglethorns)
- **0.34** untargetable: Tempered Fate makes Bard untargetable, dodging Zyra's Grasping Roots. Untargetable for 2.5 s, long enough to use ahead of Grasping Roots. (Bard R Tempered Fate → Zyra E Grasping Roots)
- Watch out: Zyra's basic attacks reach 75 units farther than Bard's (575 vs 500 attack range).

#### 8. Xayah (net +0.92)

- **0.75** untargetable: Featherstorm makes Xayah untargetable, dodging Zyra's Stranglethorns. Untargetable for 1.5 s, long enough to use ahead of Stranglethorns. (Xayah R Featherstorm → Zyra R Stranglethorns)
- **0.33** untargetable: Featherstorm makes Xayah untargetable, dodging Zyra's Grasping Roots. Untargetable for 1.5 s, long enough to use ahead of Grasping Roots. (Xayah R Featherstorm → Zyra E Grasping Roots)

#### 9. Maokai (net +0.91)

- **0.80** untargetable: Twisted Advance makes Maokai untargetable, dodging Zyra's Stranglethorns. Untargetable for 1.4 s; Stranglethorns takes 0.25 s to land, enough to react. (Maokai W Twisted Advance → Zyra R Stranglethorns)
- **0.70** untargetable: Twisted Advance makes Maokai untargetable, dodging Zyra's Grasping Roots. Untargetable for 1.4 s; Grasping Roots takes 1.21 s to land, enough to react. (Maokai W Twisted Advance → Zyra E Grasping Roots)
- Watch out: Zyra's basic attacks reach 450 units farther than Maokai's (575 vs 125 attack range).

#### 10. Udyr (net +0.91)

- **0.80** cc immunity: Blazing Stampede makes Udyr immune to Zyra's Stranglethorns (airborne). Immune for 1.5 s, long enough to use ahead of Stranglethorns. (Udyr E Blazing Stampede → Zyra R Stranglethorns)
- **0.70** cc immunity: Blazing Stampede makes Udyr immune to Zyra's Grasping Roots (root). Immune for 1.5 s, long enough to use ahead of Grasping Roots. (Udyr E Blazing Stampede → Zyra E Grasping Roots)
- Watch out: Zyra's basic attacks reach 450 units farther than Udyr's (575 vs 125 attack range).

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Nocturne | +1.05 | 1.29 | 0.24 |  |
| 2 | Fizz | +1.03 | 1.15 | 0.12 |  |
| 3 | Fiora | +1.01 | 1.25 | 0.24 |  |
| 4 | Sivir | +0.98 | 1.07 | 0.09 |  |
| 5 | Lissandra | +0.97 | 0.97 | 0.00 |  |
| 6 | Morgana | +0.94 | 1.09 | 0.15 |  |
| 7 | Bard | +0.93 | 0.97 | 0.04 |  |
| 8 | Xayah | +0.92 | 0.92 | 0.00 |  |
| 9 | Maokai | +0.91 | 1.15 | 0.24 |  |
| 10 | Udyr | +0.91 | 1.15 | 0.24 |  |
| 11 | Vladimir | +0.89 | 1.09 | 0.20 |  |
| 12 | Camille | +0.89 | 1.01 | 0.12 |  |
| 13 | Rek'Sai | +0.85 | 1.01 | 0.16 |  |
| 14 | Gwen | +0.83 | 1.07 | 0.24 |  |
| 15 | Zaahen | +0.81 | 0.97 | 0.16 |  |
| 16 | Aurora | +0.81 | 0.96 | 0.15 |  |
| 17 | Kled | +0.77 | 0.87 | 0.10 |  |
| 18 | Zed | +0.76 | 0.92 | 0.16 |  |
| 19 | Evelynn | +0.73 | 0.97 | 0.24 |  |
| 20 | Master Yi | +0.72 | 1.07 | 0.35 |  |
| 21 | Yuumi | +0.68 | 1.15 | 0.47 |  |
| 22 | Kalista | +0.67 | 0.67 | 0.00 |  |
| 23 | Braum | +0.63 | 0.87 | 0.24 | projectile block (Unbreakable) |
| 24 | Shaco | +0.61 | 0.97 | 0.36 |  |
| 25 | Samira | +0.56 | 0.59 | 0.03 | projectile block (Blade Whirl) |
| 26 | Mel | +0.56 | 0.56 | 0.00 | projectile block (Rebuttal) |
| 27 | Alistar | +0.54 | 0.78 | 0.24 |  |
| 28 | Yasuo | +0.52 | 0.68 | 0.16 | projectile block (Wind Wall) |
| 29 | Olaf | +0.49 | 0.97 | 0.48 |  |
| 30 | Kayle | +0.49 | 0.49 | 0.00 |  |
| 31 | Warwick | +0.46 | 1.14 | 0.68 |  |
| 32 | Sion | +0.42 | 0.98 | 0.56 |  |
| 33 | Gangplank | +0.41 | 0.89 | 0.48 |  |
| 34 | Kayn | +0.39 | 0.97 | 0.58 |  |
| 35 | Milio | +0.35 | 0.35 | 0.00 |  |
| 36 | Rengar | +0.30 | 0.92 | 0.62 |  |
| 37 | Xin Zhao | +0.22 | 0.46 | 0.24 |  |
| 38 | Lulu | +0.22 | 0.22 | 0.00 |  |
| 39 | Tristana | +0.22 | 0.22 | 0.00 |  |
| 40 | K'Sante | +0.20 | 0.32 | 0.12 |  |
| 41 | Vex | +0.16 | 0.16 | 0.00 |  |
| 42 | Teemo | +0.14 | 0.31 | 0.17 |  |
| 43 | Malzahar | +0.11 | 0.57 | 0.46 |  |
| 44 | Malphite | +0.08 | 0.32 | 0.24 |  |
| 45 | Jarvan IV | +0.04 | 0.16 | 0.12 |  |
| 46 | Yone | +0.04 | 0.16 | 0.12 |  |
| 47 | Jax | +0.01 | 0.25 | 0.24 |  |
| 48 | Nilah | +0.01 | 0.22 | 0.21 |  |
| 49 | Hecarim | +0.01 | 0.17 | 0.16 |  |
| 50 | Ornn | 0.00 | 0.16 | 0.16 |  |
| 51 | Volibear | 0.00 | 0.16 | 0.16 |  |
| 52 | Ahri | 0.00 | 0.00 | 0.00 |  |
| 53 | Anivia | 0.00 | 0.00 | 0.00 |  |
| 54 | Annie | 0.00 | 0.00 | 0.00 |  |
| 55 | Aphelios | 0.00 | 0.00 | 0.00 |  |
| 56 | Ashe | 0.00 | 0.00 | 0.00 |  |
| 57 | Azir | 0.00 | 0.00 | 0.00 |  |
| 58 | Brand | 0.00 | 0.00 | 0.00 |  |
| 59 | Cassiopeia | 0.00 | 0.00 | 0.00 |  |
| 60 | Corki | 0.00 | 0.00 | 0.00 |  |
| 61 | Draven | 0.00 | 0.00 | 0.00 |  |
| 62 | Elise | 0.00 | 0.00 | 0.00 |  |
| 63 | Ezreal | 0.00 | 0.00 | 0.00 |  |
| 64 | Gnar | 0.00 | 0.00 | 0.00 |  |
| 65 | Heimerdinger | 0.00 | 0.00 | 0.00 |  |
| 66 | Hwei | 0.00 | 0.00 | 0.00 |  |
| 67 | Jinx | 0.00 | 0.00 | 0.00 |  |
| 68 | Karma | 0.00 | 0.00 | 0.00 |  |
| 69 | Kennen | 0.00 | 0.00 | 0.00 |  |
| 70 | Lux | 0.00 | 0.00 | 0.00 |  |
| 71 | Nami | 0.00 | 0.00 | 0.00 |  |
| 72 | Nidalee | 0.00 | 0.00 | 0.00 |  |
| 73 | Orianna | 0.00 | 0.00 | 0.00 |  |
| 74 | Renata Glasc | 0.00 | 0.00 | 0.00 |  |
| 75 | Seraphine | 0.00 | 0.00 | 0.00 |  |
| 76 | Smolder | 0.00 | 0.00 | 0.00 |  |
| 77 | Sona | 0.00 | 0.00 | 0.00 |  |
| 78 | Soraka | 0.00 | 0.00 | 0.00 |  |
| 79 | Swain | 0.00 | 0.00 | 0.00 |  |
| 80 | Syndra | 0.00 | 0.00 | 0.00 |  |
| 81 | Veigar | 0.00 | 0.00 | 0.00 |  |
| 82 | Viktor | 0.00 | 0.00 | 0.00 |  |
| 83 | Yunara | 0.00 | 0.00 | 0.00 |  |
| 84 | Zeri | 0.00 | 0.00 | 0.00 |  |
| 85 | Ziggs | 0.00 | 0.00 | 0.00 |  |
| 86 | Zilean | 0.00 | 0.00 | 0.00 |  |
| 87 | Zoe | 0.00 | 0.00 | 0.00 |  |
| 88 | Jayce | -0.04 | 0.00 | 0.04 |  |
| 89 | Kindred | -0.04 | 0.00 | 0.04 |  |
| 90 | Thresh | -0.05 | 0.00 | 0.05 |  |
| 91 | Varus | -0.05 | 0.00 | 0.05 |  |
| 92 | Aurelion Sol | -0.06 | 0.00 | 0.06 |  |
| 93 | Graves | -0.06 | 0.00 | 0.06 |  |
| 94 | Illaoi | -0.08 | 0.16 | 0.24 |  |
| 95 | Sett | -0.08 | 0.16 | 0.24 |  |
| 96 | Shyvana | -0.08 | 0.16 | 0.24 |  |
| 97 | LeBlanc | -0.08 | 0.00 | 0.08 |  |
| 98 | Kog'Maw | -0.09 | 0.00 | 0.09 |  |
| 99 | Pantheon | -0.10 | 0.54 | 0.64 |  |
| 100 | Kai'Sa | -0.11 | 0.00 | 0.11 |  |
| 101 | Neeko | -0.11 | 0.00 | 0.11 |  |
| 102 | Rakan | -0.11 | 0.00 | 0.11 |  |
| 103 | Senna | -0.11 | 0.00 | 0.11 |  |
| 104 | Twitch | -0.11 | 0.00 | 0.11 |  |
| 105 | Briar | -0.12 | 0.00 | 0.12 |  |
| 106 | Sylas | -0.12 | 0.00 | 0.12 |  |
| 107 | Ivern | -0.13 | 0.00 | 0.13 |  |
| 108 | Urgot | -0.13 | 0.00 | 0.13 |  |
| 109 | Caitlyn | -0.14 | 0.14 | 0.28 |  |
| 110 | Quinn | -0.14 | 0.00 | 0.14 |  |
| 111 | Vayne | -0.14 | 0.00 | 0.14 |  |
| 112 | Rammus | -0.15 | 0.24 | 0.39 |  |
| 113 | Lillia | -0.15 | 0.00 | 0.15 |  |
| 114 | Ambessa | -0.16 | 0.00 | 0.16 |  |
| 115 | Bel'Veth | -0.16 | 0.00 | 0.16 |  |
| 116 | Ekko | -0.16 | 0.00 | 0.16 |  |
| 117 | Lee Sin | -0.16 | 0.00 | 0.16 |  |
| 118 | Rell | -0.16 | 0.00 | 0.16 |  |
| 119 | Riven | -0.16 | 0.00 | 0.16 |  |
| 120 | Viego | -0.17 | 0.16 | 0.33 |  |
| 121 | Vi | -0.22 | 0.16 | 0.38 |  |
| 122 | Irelia | -0.22 | 0.00 | 0.22 |  |
| 123 | Nasus | -0.24 | 0.24 | 0.48 |  |
| 124 | Aatrox | -0.24 | 0.00 | 0.24 |  |
| 125 | Amumu | -0.24 | 0.00 | 0.24 |  |
| 126 | Diana | -0.24 | 0.00 | 0.24 |  |
| 127 | Kassadin | -0.24 | 0.00 | 0.24 |  |
| 128 | Leona | -0.24 | 0.00 | 0.24 |  |
| 129 | Locke | -0.24 | 0.00 | 0.24 |  |
| 130 | Nautilus | -0.24 | 0.00 | 0.24 |  |
| 131 | Renekton | -0.24 | 0.00 | 0.24 |  |
| 132 | Sejuani | -0.24 | 0.00 | 0.24 |  |
| 133 | Tryndamere | -0.24 | 0.00 | 0.24 |  |
| 134 | Vel'Koz | -0.26 | 0.00 | 0.26 |  |
| 135 | Akali | -0.27 | 0.00 | 0.27 |  |
| 136 | Jhin | -0.28 | 0.00 | 0.28 |  |
| 137 | Miss Fortune | -0.28 | 0.00 | 0.28 |  |
| 138 | Garen | -0.30 | 0.18 | 0.48 |  |
| 139 | Talon | -0.30 | 0.00 | 0.30 |  |
| 140 | Xerath | -0.31 | 0.00 | 0.31 |  |
| 141 | Lucian | -0.32 | 0.00 | 0.32 |  |
| 142 | Gragas | -0.34 | 0.00 | 0.34 |  |
| 143 | Qiyana | -0.34 | 0.00 | 0.34 |  |
| 144 | Pyke | -0.35 | 0.00 | 0.35 |  |
| 145 | Ryze | -0.35 | 0.00 | 0.35 |  |
| 146 | Twisted Fate | -0.35 | 0.00 | 0.35 |  |
| 147 | Wukong | -0.36 | 0.00 | 0.36 |  |
| 148 | Shen | -0.37 | 0.24 | 0.61 |  |
| 149 | Janna | -0.40 | 0.00 | 0.40 |  |
| 150 | Mordekaiser | -0.42 | 0.06 | 0.48 |  |
| 151 | Akshan | -0.42 | 0.00 | 0.42 |  |
| 152 | Fiddlesticks | -0.42 | 0.00 | 0.42 |  |
| 153 | Karthus | -0.43 | 0.00 | 0.43 |  |
| 154 | Katarina | -0.43 | 0.00 | 0.43 |  |
| 155 | Poppy | -0.44 | 0.00 | 0.44 |  |
| 156 | Kha'Zix | -0.45 | 0.00 | 0.45 |  |
| 157 | Zac | -0.47 | 0.00 | 0.47 |  |
| 158 | Blitzcrank | -0.48 | 0.00 | 0.48 |  |
| 159 | Cho'Gath | -0.48 | 0.00 | 0.48 |  |
| 160 | Darius | -0.48 | 0.00 | 0.48 |  |
| 161 | Dr. Mundo | -0.48 | 0.00 | 0.48 |  |
| 162 | Rumble | -0.48 | 0.00 | 0.48 |  |
| 163 | Singed | -0.48 | 0.00 | 0.48 |  |
| 164 | Skarner | -0.48 | 0.00 | 0.48 |  |
| 165 | Taliyah | -0.48 | 0.00 | 0.48 |  |
| 166 | Taric | -0.48 | 0.00 | 0.48 |  |
| 167 | Trundle | -0.48 | 0.00 | 0.48 |  |
| 168 | Yorick | -0.48 | 0.00 | 0.48 |  |
| 169 | Tahm Kench | -0.50 | 0.00 | 0.50 |  |
| 170 | Naafiri | -0.54 | 0.00 | 0.54 |  |
| 171 | Galio | -0.71 | 0.00 | 0.71 |  |
| 172 | Nunu & Willump | -0.85 | 0.00 | 0.85 |  |

# Counters to Poppy (patch 26.23)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Poppy: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Poppy wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Poppy --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Olaf | +0.82 | +1.00 | +1.00 | +1.00 | +0.05 | – | +0.68 |
| 2 | Dr. Mundo | +0.77 | +1.00 | +1.00 | +1.00 | −0.13 | – | +0.29 |
| 3 | Taric | +0.77 | +1.00 | +1.00 | +1.00 | −0.02 | – | −0.06 |
| 4 | Nasus | +0.75 | +1.00 | +1.00 | +1.00 | −0.09 | – | −0.17 |
| 5 | K'Sante | +0.75 | +1.00 | +1.00 | +1.00 | −0.15 | +1.00 | −0.56 |
| 6 | Yorick | +0.75 | +1.00 | +1.00 | +1.00 | −0.14 | – | −0.15 |
| 7 | Darius | +0.74 | +1.00 | +1.00 | +1.00 | −0.14 | – | −0.25 |
| 8 | Trundle | +0.73 | +1.00 | +1.00 | +1.00 | −0.29 | – | −0.05 |
| 9 | Aatrox | +0.73 | +1.00 | +1.00 | +1.00 | −0.16 | – | −0.48 |
| 10 | Shyvana | +0.71 | +1.00 | +1.00 | +1.00 | −0.28 | – | −0.44 |
| 11 | Illaoi | +0.69 | +0.93 | +0.93 | +0.95 | −0.15 | – | −0.28 |
| 12 | Zaahen | +0.54 | +1.00 | +0.81 | +0.62 | −0.46 | – | −0.46 |
| 13 | Yasuo | +0.48 | +1.00 | +0.00 | +1.00 | −0.11 | – | −0.06 |
| 14 | Lulu | +0.39 | +1.00 | +1.00 | +0.00 | −0.04 | −1.00 | −0.11 |
| 15 | Quinn | +0.28 | +0.85 | +1.00 | −0.11 | −0.17 | −1.00 | −0.70 |
| 16 | Bel'Veth | +0.26 | +1.00 | +1.00 | −1.00 | −0.24 | – | −0.60 |
| 17 | Gangplank | +0.22 | −1.00 | +1.00 | +1.00 | −0.10 | – | +0.34 |
| 18 | Kog'Maw | +0.15 | +1.00 | +0.00 | +0.00 | +0.08 | −1.00 | −0.29 |
| 19 | Gwen | −0.00 | +0.00 | +1.00 | −1.00 | −0.25 | – | −0.26 |
| 20 | Anivia | −0.03 | −0.17 | +0.07 | +0.13 | −0.10 | −0.06 | −0.21 |
| 21 | Jax | −0.05 | +0.00 | +0.00 | +0.00 | −0.24 | – | −0.12 |
| 22 | Malphite | −0.05 | +0.00 | −1.00 | +1.00 | +0.01 | – | +0.04 |
| 23 | Cho'Gath | −0.13 | +0.63 | −0.93 | +0.01 | −0.18 | – | −0.36 |
| 24 | Vayne | −0.22 | −1.00 | −1.00 | +1.00 | −0.10 | +1.00 | −0.16 |
| 25 | Sivir | −0.23 | −1.00 | −1.00 | +1.00 | −0.11 | +1.00 | −0.18 |
| 26 | Tryndamere | −0.30 | −1.00 | +1.00 | −1.00 | −0.28 | – | −0.52 |
| 27 | Ashe | −0.30 | +1.00 | −1.00 | −1.00 | +0.07 | −1.00 | −0.27 |
| 28 | Annie | −0.31 | +1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.26 |
| 29 | Cassiopeia | −0.31 | +1.00 | −1.00 | −1.00 | −0.01 | −1.00 | −0.22 |
| 30 | Aphelios | −0.32 | +1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.58 |
| 31 | Milio | −0.33 | +0.89 | −1.00 | −1.00 | +0.04 | −1.00 | −0.25 |
| 32 | Ivern | −0.36 | +1.00 | −1.00 | −1.00 | −0.20 | −1.00 | −0.59 |
| 33 | Hwei | −0.38 | −1.00 | −0.07 | −0.04 | −0.10 | −1.00 | +0.15 |
| 34 | Jinx | −0.40 | +0.70 | −1.00 | −1.00 | −0.02 | −1.00 | −0.42 |
| 35 | Heimerdinger | −0.41 | −1.00 | −1.00 | +1.00 | +0.05 | −1.00 | −0.26 |
| 36 | Syndra | −0.44 | −1.00 | −1.00 | +0.87 | +0.08 | −1.00 | −0.51 |
| 37 | Maokai | −0.53 | +0.00 | −1.00 | −1.00 | −0.12 | – | −0.22 |
| 38 | Tahm Kench | −0.55 | −0.78 | −0.23 | −1.00 | −0.16 | – | −0.35 |
| 39 | Rell | −0.64 | −1.00 | −1.00 | −1.00 | −0.10 | +1.00 | −0.41 |
| 40 | Kalista | −0.65 | −1.00 | −1.00 | −1.00 | −0.16 | +1.00 | −0.49 |
| 41 | Zeri | −0.65 | −1.00 | −1.00 | −1.00 | −0.24 | +1.00 | −0.28 |
| 42 | Yunara | −0.65 | −1.00 | −1.00 | −1.00 | +0.05 | +0.66 | −0.48 |
| 43 | Volibear | −0.75 | −0.93 | −0.93 | −0.93 | −0.18 | – | +0.05 |
| 44 | Master Yi | −0.75 | −1.00 | −1.00 | −1.00 | −0.05 | – | +0.60 |
| 45 | Kayle | −0.76 | −1.00 | −1.00 | −1.00 | +0.41 | −1.00 | −0.34 |
| 46 | Aurelion Sol | −0.76 | −1.00 | −1.00 | −1.00 | +0.34 | −1.00 | −0.15 |
| 47 | Rengar | −0.76 | −1.00 | −1.00 | −1.00 | +0.23 | – | −0.31 |
| 48 | Udyr | −0.77 | −1.00 | −1.00 | −1.00 | −0.13 | – | +0.48 |
| 49 | Ambessa | −0.78 | −1.00 | −1.00 | −1.00 | −0.05 | – | +0.09 |
| 50 | Nunu & Willump | −0.78 | −1.00 | −1.00 | −1.00 | +0.07 | – | −0.32 |
| 51 | Fiora | −0.79 | −1.00 | −1.00 | −1.00 | −0.35 | – | +0.85 |
| 52 | Kennen | −0.79 | −1.00 | −1.00 | −1.00 | −0.32 | −0.26 | −0.30 |
| 53 | Ornn | −0.79 | −1.00 | −1.00 | −1.00 | +0.01 | – | −0.23 |
| 54 | Nautilus | −0.79 | −1.00 | −1.00 | −1.00 | +0.12 | −1.00 | −0.25 |
| 55 | Alistar | −0.79 | −1.00 | −1.00 | −1.00 | −0.07 | – | −0.10 |
| 56 | Hecarim | −0.80 | −1.00 | −1.00 | −1.00 | −0.03 | – | −0.25 |
| 57 | Sejuani | −0.80 | −1.00 | −1.00 | −1.00 | −0.08 | – | −0.12 |
| 58 | Shen | −0.80 | −1.00 | −1.00 | −1.00 | −0.07 | – | −0.17 |
| 59 | Sett | −0.80 | −1.00 | −1.00 | −1.00 | −0.14 | – | +0.01 |
| 60 | Aurora | −0.80 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | +0.20 |
| 61 | Rammus | −0.80 | −1.00 | −1.00 | −1.00 | −0.08 | – | −0.20 |
| 62 | Kha'Zix | −0.80 | −1.00 | −1.00 | −1.00 | −0.20 | – | +0.14 |
| 63 | Elise | −0.80 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.14 |
| 64 | Jayce | −0.80 | −1.00 | −1.00 | −1.00 | −0.06 | – | −0.30 |
| 65 | Zyra | −0.80 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.25 |
| 66 | Taliyah | −0.80 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.19 |
| 67 | Vel'Koz | −0.81 | −1.00 | −1.00 | −1.00 | +0.09 | −1.00 | −0.45 |
| 68 | Vex | −0.81 | −1.00 | −1.00 | −1.00 | −0.09 | −1.00 | +0.09 |
| 69 | Zed | −0.81 | −1.00 | −1.00 | −1.00 | −0.22 | – | +0.11 |
| 70 | Warwick | −0.81 | −1.00 | −1.00 | −1.00 | −0.10 | – | −0.27 |
| 71 | Ahri | −0.81 | −1.00 | −1.00 | −1.00 | −0.02 | −1.00 | −0.15 |
| 72 | Teemo | −0.81 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | −0.21 |
| 73 | Braum | −0.81 | −1.00 | −1.00 | −1.00 | −0.15 | – | −0.18 |
| 74 | Twitch | −0.81 | −1.00 | −1.00 | −1.00 | +0.08 | −1.00 | −0.50 |
| 75 | Draven | −0.81 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −0.31 |
| 76 | Jarvan IV | −0.81 | −1.00 | −1.00 | −1.00 | −0.09 | – | −0.39 |
| 77 | Corki | −0.81 | −1.00 | −1.00 | −1.00 | +0.08 | −1.00 | −0.54 |
| 78 | LeBlanc | −0.81 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −0.34 |
| 79 | Kassadin | −0.81 | −1.00 | −1.00 | −1.00 | −0.19 | – | −0.10 |
| 80 | Amumu | −0.81 | −1.00 | −1.00 | −1.00 | −0.14 | – | −0.26 |
| 81 | Soraka | −0.82 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | −0.29 |
| 82 | Diana | −0.82 | −1.00 | −1.00 | −1.00 | −0.12 | – | −0.32 |
| 83 | Veigar | −0.82 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | −0.25 |
| 84 | Morgana | −0.82 | −1.00 | −1.00 | −1.00 | −0.19 | −1.00 | +0.21 |
| 85 | Vi | −0.82 | −1.00 | −1.00 | −1.00 | −0.27 | – | +0.08 |
| 86 | Ezreal | −0.82 | −1.00 | −1.00 | −1.00 | −0.00 | −1.00 | −0.34 |
| 87 | Ziggs | −0.82 | −1.00 | −1.00 | −1.00 | +0.00 | −1.00 | −0.36 |
| 88 | Sylas | −0.82 | −1.00 | −1.00 | −1.00 | −0.08 | – | −0.51 |
| 89 | Senna | −0.82 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | −0.36 |
| 90 | Gnar | −0.82 | −1.00 | −1.00 | −1.00 | −0.05 | −1.00 | −0.24 |
| 91 | Singed | −0.82 | −1.00 | −1.00 | −1.00 | −0.22 | – | −0.11 |
| 92 | Shaco | −0.82 | −1.00 | −1.00 | −1.00 | −0.18 | – | −0.24 |
| 93 | Sion | −0.82 | −1.00 | −0.95 | −1.00 | −0.29 | – | −0.19 |
| 94 | Sona | −0.82 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | −0.39 |
| 95 | Rek'Sai | −0.82 | −1.00 | −1.00 | −1.00 | −0.14 | – | −0.41 |
| 96 | Nami | −0.82 | −1.00 | −1.00 | −1.00 | −0.06 | −1.00 | −0.29 |
| 97 | Galio | −0.82 | −1.00 | −1.00 | −1.00 | −0.21 | – | −0.23 |
| 98 | Nocturne | −0.83 | −1.00 | −1.00 | −1.00 | −0.24 | – | −0.12 |
| 99 | Varus | −0.83 | −1.00 | −1.00 | −1.00 | −0.09 | −1.00 | −0.22 |
| 100 | Zoe | −0.83 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | −0.30 |
| 101 | Xerath | −0.83 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | −0.31 |
| 102 | Neeko | −0.83 | −1.00 | −1.00 | −1.00 | −0.14 | −1.00 | −0.11 |
| 103 | Renekton | −0.83 | −1.00 | −1.00 | −1.00 | −0.20 | – | −0.28 |
| 104 | Swain | −0.83 | −1.00 | −1.00 | −1.00 | −0.10 | −1.00 | −0.23 |
| 105 | Malzahar | −0.83 | −1.00 | −1.00 | −1.00 | −0.09 | −1.00 | −0.27 |
| 106 | Azir | −0.83 | −1.00 | −1.00 | −1.00 | −0.08 | −1.00 | −0.30 |
| 107 | Evelynn | −0.83 | −1.00 | −1.00 | −1.00 | −0.16 | – | −0.42 |
| 108 | Xayah | −0.83 | −1.00 | −1.00 | −1.00 | −0.20 | −1.00 | +0.03 |
| 109 | Miss Fortune | −0.83 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | −0.49 |
| 110 | Karthus | −0.83 | −1.00 | −1.00 | −1.00 | −0.12 | −1.00 | −0.25 |
| 111 | Rakan | −0.83 | −1.00 | −1.00 | −1.00 | −0.10 | −1.00 | −0.31 |
| 112 | Yone | −0.83 | −1.00 | −1.00 | −1.00 | −0.14 | – | −0.55 |
| 113 | Irelia | −0.83 | −1.00 | −1.00 | −1.00 | −0.16 | – | −0.49 |
| 114 | Lee Sin | −0.83 | −1.00 | −1.00 | −1.00 | −0.22 | – | −0.30 |
| 115 | Fizz | −0.83 | −1.00 | −1.00 | −1.00 | −0.17 | – | −0.46 |
| 116 | Blitzcrank | −0.83 | −1.00 | −1.00 | −1.00 | −0.10 | −1.00 | −0.38 |
| 117 | Naafiri | −0.83 | −1.00 | −1.00 | −1.00 | −0.15 | – | −0.55 |
| 118 | Jhin | −0.83 | −1.00 | −1.00 | −1.00 | −0.09 | −1.00 | −0.42 |
| 119 | Viego | −0.83 | −1.00 | −1.00 | −1.00 | −0.23 | – | −0.33 |
| 120 | Rumble | −0.84 | −1.00 | −1.00 | −1.00 | −0.21 | – | −0.40 |
| 121 | Leona | −0.84 | −1.00 | −1.00 | −1.00 | −0.23 | – | −0.38 |
| 122 | Orianna | −0.84 | −1.00 | −1.00 | −1.00 | −0.12 | −1.00 | −0.38 |
| 123 | Mordekaiser | −0.84 | −1.00 | −1.00 | −1.00 | −0.20 | – | −0.46 |
| 124 | Zac | −0.84 | −1.00 | −1.00 | −1.00 | −0.29 | – | −0.20 |
| 125 | Skarner | −0.84 | −1.00 | −1.00 | −1.00 | −0.24 | – | −0.36 |
| 126 | Caitlyn | −0.84 | −1.00 | −1.00 | −1.00 | −0.08 | −1.00 | −0.52 |
| 127 | Smolder | −0.84 | −1.00 | −1.00 | −1.00 | −0.12 | −1.00 | −0.43 |
| 128 | Akshan | −0.84 | −1.00 | −1.00 | −1.00 | −0.11 | −1.00 | −0.45 |
| 129 | Fiddlesticks | −0.84 | −1.00 | −1.00 | −1.00 | −0.19 | −1.00 | −0.21 |
| 130 | Kled | −0.84 | −1.00 | −1.00 | −1.00 | −0.25 | – | −0.36 |
| 131 | Mel | −0.84 | −1.00 | −1.00 | −1.00 | −0.16 | −1.00 | −0.32 |
| 132 | Zilean | −0.84 | −1.00 | −1.00 | −1.00 | −0.10 | −1.00 | −0.50 |
| 133 | Graves | −0.84 | −1.00 | −1.00 | −1.00 | −0.02 | −1.00 | −0.77 |
| 134 | Ekko | −0.84 | −1.00 | −1.00 | −1.00 | −0.23 | – | −0.45 |
| 135 | Urgot | −0.84 | −1.00 | −1.00 | −1.00 | −0.10 | −1.00 | −0.53 |
| 136 | Lissandra | −0.84 | −1.00 | −1.00 | −1.00 | −0.24 | −1.00 | −0.10 |
| 137 | Qiyana | −0.84 | −1.00 | −1.00 | −1.00 | −0.32 | – | −0.21 |
| 138 | Talon | −0.84 | −1.00 | −1.00 | −1.00 | −0.27 | – | −0.37 |
| 139 | Brand | −0.84 | −1.00 | −1.00 | −1.00 | −0.18 | −1.00 | −0.34 |
| 140 | Katarina | −0.84 | −1.00 | −1.00 | −1.00 | −0.25 | – | −0.46 |
| 141 | Lillia | −0.85 | −1.00 | −1.00 | −1.00 | −0.17 | −1.00 | −0.40 |
| 142 | Xin Zhao | −0.85 | −1.00 | −1.00 | −1.00 | −0.15 | – | −0.77 |
| 143 | Kayn | −0.85 | −1.00 | −1.00 | −1.00 | −0.23 | – | −0.55 |
| 144 | Janna | −0.85 | −1.00 | −1.00 | −1.00 | −0.17 | −1.00 | −0.44 |
| 145 | Vladimir | −0.85 | −1.00 | −1.00 | −1.00 | −0.23 | −1.00 | −0.30 |
| 146 | Locke | −0.85 | −1.00 | −1.00 | −1.00 | −0.29 | – | −0.41 |
| 147 | Lux | −0.85 | −1.00 | −1.00 | −1.00 | −0.23 | −1.00 | −0.28 |
| 148 | Gragas | −0.85 | −1.00 | −1.00 | −1.00 | −0.27 | −1.00 | −0.17 |
| 149 | Seraphine | −0.85 | −1.00 | −1.00 | −1.00 | −0.23 | −1.00 | −0.34 |
| 150 | Ryze | −0.85 | −1.00 | −1.00 | −1.00 | −0.22 | −1.00 | −0.40 |
| 151 | Karma | −0.86 | −1.00 | −1.00 | −1.00 | −0.31 | −1.00 | −0.18 |
| 152 | Lucian | −0.86 | −1.00 | −1.00 | −1.00 | −0.22 | −1.00 | −0.46 |
| 153 | Twisted Fate | −0.86 | −1.00 | −1.00 | −1.00 | −0.26 | −1.00 | −0.36 |
| 154 | Viktor | −0.86 | −1.00 | −1.00 | −1.00 | −0.19 | −1.00 | −0.55 |
| 155 | Samira | −0.86 | −1.00 | −1.00 | −1.00 | −0.24 | −1.00 | −0.43 |
| 156 | Garen | −0.86 | −1.00 | −1.00 | −1.00 | −0.35 | – | −0.43 |
| 157 | Pantheon | −0.86 | −1.00 | −1.00 | −1.00 | −0.34 | – | −0.46 |
| 158 | Kai'Sa | −0.87 | −1.00 | −1.00 | −1.00 | −0.24 | −1.00 | −0.60 |
| 159 | Riven | −0.87 | −1.00 | −1.00 | −1.00 | −0.38 | – | −0.46 |
| 160 | Kindred | −0.87 | −1.00 | −1.00 | −1.00 | −0.28 | −1.00 | −0.54 |
| 161 | Camille | −0.87 | −1.00 | −1.00 | −1.00 | −0.37 | – | −0.57 |
| 162 | Renata Glasc | −0.87 | −1.00 | −1.00 | −1.00 | −0.20 | −1.00 | −0.84 |
| 163 | Tristana | −0.87 | −1.00 | −1.00 | −1.00 | −0.28 | −1.00 | −0.63 |
| 164 | Akali | −0.87 | −1.00 | −1.00 | −1.00 | −0.44 | – | −0.38 |
| 165 | Yuumi | −0.87 | −1.00 | −1.00 | −1.00 | −0.21 | −1.00 | −0.86 |
| 166 | Bard | −0.88 | −1.00 | −1.00 | −1.00 | −0.37 | −1.00 | −0.43 |
| 167 | Pyke | −0.88 | −1.00 | −1.00 | −1.00 | −0.34 | −1.00 | −0.56 |
| 168 | Thresh | −0.88 | −1.00 | −1.00 | −1.00 | −0.32 | −1.00 | −0.69 |
| 169 | Nidalee | −0.88 | −1.00 | −1.00 | −1.00 | −0.43 | −1.00 | −0.40 |
| 170 | Wukong | −0.89 | −1.00 | −1.00 | −1.00 | −0.34 | – | −0.94 |
| 171 | Nilah | −0.89 | −1.00 | −1.00 | −1.00 | −0.38 | −1.00 | −0.69 |
| 172 | Briar | −0.92 | −1.00 | −1.00 | −1.00 | −0.60 | – | −0.72 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Poppy's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Poppy's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Poppy` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Sivir (net +1.57)

- **0.80** spell shield: Spell Shield's spell shield blocks Poppy's Keeper's Verdict. Spell shield for 1.5 s, long enough to use ahead of Keeper's Verdict. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Poppy R Keeper's Verdict)
- **0.59** spell shield: Spell Shield's spell shield blocks Poppy's Heroic Charge. Spell shield for 1.5 s, long enough to use ahead of Heroic Charge. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Poppy E Heroic Charge)
- **0.47** range: Sivir's basic attacks reach 375 units farther than Poppy's (500 vs 125 attack range). Poppy closes the gap with Heroic Charge. (Sivir basic attacks → Poppy basic attacks)

#### 2. Nocturne (net +1.56)

- **0.80** spell shield: Shroud of Darkness's spell shield blocks Poppy's Keeper's Verdict. Spell shield for 1.5 s, long enough to use ahead of Keeper's Verdict. A spell shield blocks only the first enemy ability that reaches it. (Nocturne W Shroud of Darkness → Poppy R Keeper's Verdict)
- **0.72** spell shield: Shroud of Darkness's spell shield blocks Poppy's Heroic Charge. Spell shield for 1.5 s, long enough to use ahead of Heroic Charge. A spell shield blocks only the first enemy ability that reaches it. (Nocturne W Shroud of Darkness → Poppy E Heroic Charge)
- **0.20** interrupt: Unspeakable Horror's fear interrupts Poppy's Keeper's Verdict (charge-up). Unspeakable Horror must land during the charge-up. Poppy can release Keeper's Verdict early instead of charging it fully. (Nocturne E Unspeakable Horror → Poppy R Keeper's Verdict)

#### 3. Maokai (net +1.40)

- **0.80** untargetable: Twisted Advance makes Maokai untargetable, dodging Poppy's Heroic Charge. Untargetable for 1.4 s; Heroic Charge takes 0.26 s to land, enough to react. (Maokai W Twisted Advance → Poppy E Heroic Charge)
- **0.80** untargetable: Twisted Advance makes Maokai untargetable, dodging Poppy's Keeper's Verdict. Untargetable for 1.4 s; Keeper's Verdict takes 0.45 s to land, enough to react. (Maokai W Twisted Advance → Poppy R Keeper's Verdict)
- **0.20** interrupt: Bramble Smash's airborne interrupts Poppy's Keeper's Verdict (charge-up). Bramble Smash must land during the charge-up. Poppy can release Keeper's Verdict early instead of charging it fully. (Maokai Q Bramble Smash → Poppy R Keeper's Verdict)

#### 4. Xayah (net +1.37)

- **0.80** untargetable: Featherstorm makes Xayah untargetable, dodging Poppy's Keeper's Verdict. Untargetable for 1.5 s, long enough to use ahead of Keeper's Verdict. (Xayah R Featherstorm → Poppy R Keeper's Verdict)
- **0.38** range: Xayah's basic attacks reach 400 units farther than Poppy's (525 vs 125 attack range). Poppy closes the gap with Heroic Charge. (Xayah basic attacks → Poppy basic attacks)
- **0.37** untargetable: Featherstorm makes Xayah untargetable, dodging Poppy's Heroic Charge. Untargetable for 1.5 s, long enough to use ahead of Heroic Charge. (Xayah R Featherstorm → Poppy E Heroic Charge)

#### 5. Morgana (net +1.32)

- **0.80** cc immunity: Black Shield makes Morgana immune to Poppy's Keeper's Verdict (airborne). Immune for 5 s, long enough to use ahead of Keeper's Verdict. (Morgana E Black Shield → Poppy R Keeper's Verdict)
- **0.62** cc immunity: Black Shield makes Morgana immune to Poppy's Heroic Charge (airborne, stun). Immune for 5 s, long enough to use ahead of Heroic Charge. (Morgana E Black Shield → Poppy E Heroic Charge)
- **0.19** range: Morgana's basic attacks reach 325 units farther than Poppy's (450 vs 125 attack range). Poppy closes the gap with Heroic Charge. (Morgana basic attacks → Poppy basic attacks)

#### 6. Lissandra (net +1.28)

- **0.80** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Poppy's Keeper's Verdict. Untargetable for 2.5 s, long enough to use ahead of Keeper's Verdict. (Lissandra R Frozen Tomb → Poppy R Keeper's Verdict)
- **0.38** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Poppy's Heroic Charge. Untargetable for 2.5 s, long enough to use ahead of Heroic Charge. (Lissandra R Frozen Tomb → Poppy E Heroic Charge)
- **0.22** range: Lissandra's basic attacks reach 425 units farther than Poppy's (550 vs 125 attack range). Poppy closes the gap with Heroic Charge. (Lissandra basic attacks → Poppy basic attacks)

#### 7. Udyr (net +1.26)

- **0.80** cc immunity: Blazing Stampede makes Udyr immune to Poppy's Heroic Charge (airborne, stun). Immune for 1.5 s, long enough to use ahead of Heroic Charge. (Udyr E Blazing Stampede → Poppy E Heroic Charge)
- **0.80** cc immunity: Blazing Stampede makes Udyr immune to Poppy's Keeper's Verdict (airborne). Immune for 1.5 s, long enough to use ahead of Keeper's Verdict. (Udyr E Blazing Stampede → Poppy R Keeper's Verdict)
- **0.20** interrupt: Blazing Stampede's stun interrupts Poppy's Keeper's Verdict (charge-up). Blazing Stampede must land during the charge-up. Poppy can release Keeper's Verdict early instead of charging it fully. (Udyr E Blazing Stampede → Poppy R Keeper's Verdict)

#### 8. Vladimir (net +1.24)

- **0.80** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Poppy's Keeper's Verdict. Untargetable for 2 s, long enough to use ahead of Keeper's Verdict. (Vladimir W Sanguine Pool → Poppy R Keeper's Verdict)
- **0.62** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Poppy's Heroic Charge. Untargetable for 2 s, long enough to use ahead of Heroic Charge. (Vladimir W Sanguine Pool → Poppy E Heroic Charge)
- **0.18** range: Vladimir's basic attacks reach 325 units farther than Poppy's (450 vs 125 attack range). Poppy closes the gap with Heroic Charge. (Vladimir basic attacks → Poppy basic attacks)
- Watch out: Keeper's Verdict's airborne interrupts Vladimir's Tides of Blood (charge-up).

#### 9. Shaco (net +1.19)

- **0.80** untargetable: Hallucinate makes Shaco untargetable, dodging Poppy's Keeper's Verdict. Untargetable for 0.5 s; Keeper's Verdict takes 0.45 s to land, enough to react. (Shaco R Hallucinate → Poppy R Keeper's Verdict)
- **0.38** untargetable: Hallucinate makes Shaco untargetable, dodging Poppy's Heroic Charge. Untargetable for 0.5 s; Heroic Charge takes 0.26 s to land, enough to react. (Shaco R Hallucinate → Poppy E Heroic Charge)
- **0.20** interrupt: Jack in the Box's fear interrupts Poppy's Keeper's Verdict (charge-up). Jack in the Box must land during the charge-up. Poppy can release Keeper's Verdict early instead of charging it fully. (Shaco W Jack in the Box → Poppy R Keeper's Verdict)

#### 10. Sion (net +1.18)

- **0.80** cc immunity: Unstoppable Onslaught makes Sion immune to Poppy's Keeper's Verdict (airborne). Immune for 8 s, long enough to use ahead of Keeper's Verdict. (Sion R Unstoppable Onslaught → Poppy R Keeper's Verdict)
- **0.40** cc immunity: Unstoppable Onslaught makes Sion immune to Poppy's Heroic Charge (airborne, stun). Immune for 8 s, long enough to use ahead of Heroic Charge. (Sion R Unstoppable Onslaught → Poppy E Heroic Charge)
- **0.20** interrupt: Decimating Smash's airborne interrupts Poppy's Keeper's Verdict (charge-up). Decimating Smash must land during the charge-up. Poppy can release Keeper's Verdict early instead of charging it fully. (Sion Q Decimating Smash → Poppy R Keeper's Verdict)
- Watch out: Keeper's Verdict's airborne interrupts Sion's Decimating Smash (charge-up).

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Sivir | +1.57 | 1.57 | 0.00 |  |
| 2 | Nocturne | +1.56 | 1.56 | 0.00 |  |
| 3 | Maokai | +1.40 | 1.40 | 0.00 |  |
| 4 | Xayah | +1.37 | 1.37 | 0.00 |  |
| 5 | Morgana | +1.32 | 1.32 | 0.00 |  |
| 6 | Lissandra | +1.28 | 1.28 | 0.00 |  |
| 7 | Udyr | +1.26 | 1.26 | 0.00 |  |
| 8 | Vladimir | +1.24 | 1.29 | 0.05 |  |
| 9 | Shaco | +1.19 | 1.19 | 0.00 |  |
| 10 | Sion | +1.18 | 1.26 | 0.08 |  |
| 11 | Yuumi | +1.14 | 1.52 | 0.38 |  |
| 12 | Master Yi | +1.08 | 1.18 | 0.10 |  |
| 13 | Mel | +1.07 | 1.07 | 0.00 | projectile block (Rebuttal) |
| 14 | Bard | +1.06 | 1.40 | 0.34 |  |
| 15 | Milio | +1.00 | 1.00 | 0.00 |  |
| 16 | Olaf | +1.00 | 1.00 | 0.00 |  |
| 17 | Zed | +0.99 | 0.99 | 0.00 |  |
| 18 | Warwick | +0.97 | 1.47 | 0.50 |  |
| 19 | Malzahar | +0.97 | 1.32 | 0.35 |  |
| 20 | Viktor | +0.96 | 0.96 | 0.00 |  |
| 21 | Gangplank | +0.92 | 0.92 | 0.00 |  |
| 22 | Lulu | +0.91 | 0.91 | 0.00 |  |
| 23 | Vex | +0.88 | 0.88 | 0.00 |  |
| 24 | Kayle | +0.86 | 0.86 | 0.00 |  |
| 25 | Zaahen | +0.83 | 1.40 | 0.57 |  |
| 26 | Aurora | +0.83 | 1.33 | 0.50 |  |
| 27 | Kalista | +0.82 | 1.10 | 0.28 |  |
| 28 | Cassiopeia | +0.80 | 0.80 | 0.00 |  |
| 29 | Fiora | +0.77 | 1.27 | 0.50 |  |
| 30 | Renata Glasc | +0.77 | 0.77 | 0.00 |  |
| 31 | Hwei | +0.73 | 0.73 | 0.00 | dash stop (Grim Visage) |
| 32 | Fizz | +0.71 | 1.40 | 0.69 |  |
| 33 | Alistar | +0.70 | 1.20 | 0.50 |  |
| 34 | Braum | +0.70 | 1.20 | 0.50 | projectile block (Unbreakable) |
| 35 | Jinx | +0.69 | 0.69 | 0.00 | dash stop (Flame Chompers!) |
| 36 | Teemo | +0.69 | 0.69 | 0.00 |  |
| 37 | Rek'Sai | +0.67 | 1.24 | 0.57 |  |
| 38 | Seraphine | +0.67 | 0.67 | 0.00 |  |
| 39 | Veigar | +0.67 | 0.67 | 0.00 |  |
| 40 | Heimerdinger | +0.66 | 0.66 | 0.00 |  |
| 41 | Samira | +0.65 | 1.10 | 0.45 | projectile block (Blade Whirl) |
| 42 | Anivia | +0.64 | 0.64 | 0.00 |  |
| 43 | Kled | +0.63 | 1.32 | 0.69 |  |
| 44 | Evelynn | +0.62 | 1.19 | 0.57 |  |
| 45 | Rengar | +0.62 | 0.98 | 0.36 |  |
| 46 | Nami | +0.62 | 0.62 | 0.00 |  |
| 47 | Sona | +0.61 | 0.61 | 0.00 |  |
| 48 | Gwen | +0.60 | 1.10 | 0.50 |  |
| 49 | Blitzcrank | +0.60 | 0.60 | 0.00 |  |
| 50 | Singed | +0.59 | 0.59 | 0.00 |  |
| 51 | Yasuo | +0.57 | 1.20 | 0.63 | projectile block (Wind Wall) |
| 52 | Ashe | +0.56 | 0.56 | 0.00 |  |
| 53 | Draven | +0.56 | 0.56 | 0.00 |  |
| 54 | Rammus | +0.52 | 0.67 | 0.15 |  |
| 55 | Zilean | +0.52 | 0.52 | 0.00 |  |
| 56 | Zoe | +0.52 | 0.52 | 0.00 |  |
| 57 | Sett | +0.50 | 0.50 | 0.00 |  |
| 58 | Kennen | +0.49 | 0.49 | 0.00 |  |
| 59 | Camille | +0.48 | 1.26 | 0.78 |  |
| 60 | Malphite | +0.48 | 0.48 | 0.00 |  |
| 61 | Garen | +0.47 | 0.47 | 0.00 |  |
| 62 | Orianna | +0.47 | 0.47 | 0.00 |  |
| 63 | Soraka | +0.47 | 0.47 | 0.00 |  |
| 64 | Aphelios | +0.44 | 0.44 | 0.00 |  |
| 65 | Zyra | +0.44 | 0.44 | 0.00 |  |
| 66 | Twitch | +0.43 | 0.43 | 0.00 |  |
| 67 | Annie | +0.42 | 0.42 | 0.00 |  |
| 68 | Brand | +0.42 | 0.42 | 0.00 |  |
| 69 | Neeko | +0.42 | 0.42 | 0.00 |  |
| 70 | Syndra | +0.42 | 0.42 | 0.00 |  |
| 71 | Swain | +0.41 | 0.41 | 0.00 |  |
| 72 | Cho'Gath | +0.40 | 0.40 | 0.00 |  |
| 73 | Janna | +0.36 | 0.76 | 0.40 |  |
| 74 | Tahm Kench | +0.35 | 0.60 | 0.25 |  |
| 75 | Ezreal | +0.32 | 0.32 | 0.00 |  |
| 76 | Senna | +0.32 | 0.32 | 0.00 |  |
| 77 | Smolder | +0.32 | 0.32 | 0.00 |  |
| 78 | Rell | +0.31 | 1.00 | 0.69 |  |
| 79 | Shyvana | +0.30 | 0.30 | 0.00 |  |
| 80 | Lux | +0.29 | 0.29 | 0.00 |  |
| 81 | Twisted Fate | +0.28 | 0.63 | 0.35 |  |
| 82 | Kog'Maw | +0.27 | 0.27 | 0.00 |  |
| 83 | Nasus | +0.27 | 0.27 | 0.00 |  |
| 84 | Skarner | +0.27 | 0.27 | 0.00 |  |
| 85 | Mordekaiser | +0.26 | 0.26 | 0.00 |  |
| 86 | Xin Zhao | +0.25 | 0.75 | 0.50 |  |
| 87 | Ahri | +0.24 | 0.68 | 0.44 |  |
| 88 | Fiddlesticks | +0.24 | 0.60 | 0.36 |  |
| 89 | Vel'Koz | +0.23 | 0.47 | 0.24 |  |
| 90 | Kayn | +0.22 | 1.19 | 0.97 |  |
| 91 | Gnar | +0.22 | 0.73 | 0.51 |  |
| 92 | Varus | +0.22 | 0.27 | 0.05 |  |
| 93 | Karma | +0.22 | 0.22 | 0.00 |  |
| 94 | K'Sante | +0.21 | 0.80 | 0.59 |  |
| 95 | Darius | +0.20 | 0.20 | 0.00 |  |
| 96 | Kassadin | +0.20 | 0.20 | 0.00 |  |
| 97 | Taric | +0.20 | 0.20 | 0.00 |  |
| 98 | Trundle | +0.20 | 0.20 | 0.00 |  |
| 99 | Yorick | +0.20 | 0.20 | 0.00 |  |
| 100 | Vayne | +0.19 | 0.63 | 0.44 |  |
| 101 | Aurelion Sol | +0.18 | 0.62 | 0.44 |  |
| 102 | Tristana | +0.18 | 0.56 | 0.38 |  |
| 103 | Xerath | +0.16 | 0.47 | 0.31 |  |
| 104 | Jayce | +0.12 | 0.50 | 0.38 |  |
| 105 | Elise | +0.11 | 0.52 | 0.41 |  |
| 106 | Kindred | +0.09 | 0.47 | 0.38 |  |
| 107 | Nilah | +0.08 | 0.58 | 0.50 |  |
| 108 | Thresh | +0.06 | 0.59 | 0.53 |  |
| 109 | Azir | +0.06 | 0.47 | 0.41 |  |
| 110 | Zeri | +0.06 | 0.44 | 0.38 |  |
| 111 | Zac | +0.04 | 0.90 | 0.86 | dash stop (Stretching Strikes) |
| 112 | Miss Fortune | +0.04 | 0.32 | 0.28 |  |
| 113 | Volibear | +0.03 | 0.40 | 0.37 |  |
| 114 | Yone | +0.01 | 0.70 | 0.69 |  |
| 115 | Urgot | +0.01 | 0.55 | 0.54 |  |
| 116 | Jhin | +0.01 | 0.27 | 0.26 |  |
| 117 | Dr. Mundo | 0.00 | 0.00 | 0.00 |  |
| 118 | Rumble | 0.00 | 0.00 | 0.00 |  |
| 119 | Ziggs | -0.02 | 0.47 | 0.49 |  |
| 120 | Yunara | -0.02 | 0.36 | 0.38 |  |
| 121 | Sejuani | -0.03 | 0.60 | 0.63 |  |
| 122 | Kai'Sa | -0.06 | 0.38 | 0.44 |  |
| 123 | Corki | -0.06 | 0.32 | 0.38 |  |
| 124 | Hecarim | -0.07 | 0.31 | 0.38 |  |
| 125 | Lillia | -0.08 | 0.30 | 0.38 |  |
| 126 | Nidalee | -0.08 | 0.30 | 0.38 |  |
| 127 | Nunu & Willump | -0.08 | 0.27 | 0.35 |  |
| 128 | Illaoi | -0.09 | 0.20 | 0.29 |  |
| 129 | Karthus | -0.09 | 0.19 | 0.28 |  |
| 130 | Quinn | -0.10 | 0.58 | 0.68 |  |
| 131 | Ryze | -0.11 | 0.24 | 0.35 |  |
| 132 | Jax | -0.12 | 0.38 | 0.50 |  |
| 133 | Amumu | -0.14 | 0.49 | 0.63 |  |
| 134 | Taliyah | -0.17 | 0.85 | 1.02 |  |
| 135 | Ornn | -0.17 | 0.60 | 0.77 |  |
| 136 | Katarina | -0.18 | 0.00 | 0.18 |  |
| 137 | Viego | -0.21 | 0.59 | 0.80 |  |
| 138 | LeBlanc | -0.21 | 0.22 | 0.43 |  |
| 139 | Leona | -0.23 | 0.40 | 0.63 |  |
| 140 | Akshan | -0.23 | 0.34 | 0.57 |  |
| 141 | Irelia | -0.25 | 0.25 | 0.50 |  |
| 142 | Rakan | -0.26 | 0.53 | 0.79 |  |
| 143 | Caitlyn | -0.28 | 0.36 | 0.64 |  |
| 144 | Lucian | -0.28 | 0.36 | 0.64 |  |
| 145 | Jarvan IV | -0.28 | 0.30 | 0.58 |  |
| 146 | Ambessa | -0.29 | 0.20 | 0.49 |  |
| 147 | Aatrox | -0.30 | 0.20 | 0.50 |  |
| 148 | Diana | -0.30 | 0.20 | 0.50 |  |
| 149 | Nautilus | -0.30 | 0.20 | 0.50 |  |
| 150 | Renekton | -0.30 | 0.20 | 0.50 |  |
| 151 | Graves | -0.31 | 0.24 | 0.55 |  |
| 152 | Gragas | -0.33 | 0.40 | 0.73 |  |
| 153 | Pyke | -0.36 | 0.40 | 0.76 |  |
| 154 | Ivern | -0.36 | 0.19 | 0.55 |  |
| 155 | Riven | -0.39 | 0.40 | 0.79 |  |
| 156 | Galio | -0.41 | 0.57 | 0.98 |  |
| 157 | Vi | -0.41 | 0.50 | 0.91 |  |
| 158 | Bel'Veth | -0.47 | 0.20 | 0.67 |  |
| 159 | Lee Sin | -0.48 | 0.20 | 0.68 |  |
| 160 | Wukong | -0.48 | 0.20 | 0.68 |  |
| 161 | Pantheon | -0.49 | 0.55 | 1.04 |  |
| 162 | Briar | -0.50 | 0.20 | 0.70 |  |
| 163 | Qiyana | -0.50 | 0.18 | 0.68 |  |
| 164 | Kha'Zix | -0.50 | 0.00 | 0.50 |  |
| 165 | Locke | -0.50 | 0.00 | 0.50 |  |
| 166 | Tryndamere | -0.50 | 0.00 | 0.50 |  |
| 167 | Ekko | -0.57 | 0.00 | 0.57 |  |
| 168 | Sylas | -0.65 | 0.20 | 0.85 |  |
| 169 | Shen | -0.66 | 0.47 | 1.13 |  |
| 170 | Talon | -0.72 | 0.00 | 0.72 |  |
| 171 | Akali | -0.73 | 0.00 | 0.73 |  |
| 172 | Naafiri | -1.13 | 0.00 | 1.13 |  |

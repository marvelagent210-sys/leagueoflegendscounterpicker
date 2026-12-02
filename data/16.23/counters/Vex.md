# Counters to Vex (patch 26.23)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Vex: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Vex wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Vex --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Rengar | +0.88 | +1.00 | +1.00 | +1.00 | +0.51 | +0.99 | +0.20 |
| 2 | Gangplank | +0.86 | +1.00 | +1.00 | +1.00 | +0.15 | +1.00 | +0.82 |
| 3 | Master Yi | +0.85 | +1.00 | +1.00 | +1.00 | +0.03 | +1.00 | +0.89 |
| 4 | Olaf | +0.84 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.96 |
| 5 | Kled | +0.84 | +1.00 | +1.00 | +1.00 | +0.19 | +1.00 | +0.26 |
| 6 | Vayne | +0.83 | +1.00 | +1.00 | +1.00 | −0.01 | – | +0.98 |
| 7 | Kayle | +0.83 | +1.00 | +1.00 | +1.00 | +0.36 | – | −0.20 |
| 8 | Sylas | +0.83 | +1.00 | +1.00 | +1.00 | +0.24 | +1.00 | −0.18 |
| 9 | Aurelion Sol | +0.82 | +1.00 | +1.00 | +1.00 | +0.33 | – | −0.17 |
| 10 | Zeri | +0.82 | +1.00 | +1.00 | +1.00 | +0.06 | – | +0.61 |
| 11 | Vel'Koz | +0.82 | +1.00 | +1.00 | +1.00 | +0.32 | – | −0.18 |
| 12 | Lee Sin | +0.82 | +0.98 | +1.00 | +1.00 | −0.01 | +1.00 | +0.49 |
| 13 | Kennen | +0.82 | +1.00 | +1.00 | +1.00 | +0.06 | – | +0.54 |
| 14 | Shyvana | +0.82 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | +0.37 |
| 15 | Nocturne | +0.82 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | +0.38 |
| 16 | Tristana | +0.81 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | +0.17 |
| 17 | Dr. Mundo | +0.81 | +1.00 | +1.00 | +1.00 | +0.02 | +1.00 | +0.21 |
| 18 | Yasuo | +0.81 | +1.00 | +1.00 | +1.00 | +0.08 | +1.00 | +0.00 |
| 19 | K'Sante | +0.81 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.34 |
| 20 | Tryndamere | +0.81 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | +0.30 |
| 21 | Malphite | +0.81 | +1.00 | +1.00 | +1.00 | −0.00 | +1.00 | +0.23 |
| 22 | Zed | +0.81 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | +0.41 |
| 23 | Poppy | +0.81 | +1.00 | +1.00 | +1.00 | +0.09 | +1.00 | −0.09 |
| 24 | Camille | +0.81 | +1.00 | +1.00 | +1.00 | +0.03 | +1.00 | +0.10 |
| 25 | Fiora | +0.81 | +1.00 | +1.00 | +1.00 | +0.12 | +1.00 | −0.21 |
| 26 | Galio | +0.81 | +1.00 | +1.00 | +1.00 | +0.05 | +1.00 | −0.02 |
| 27 | Alistar | +0.81 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | +0.09 |
| 28 | Diana | +0.81 | +1.00 | +1.00 | +1.00 | +0.09 | +1.00 | −0.16 |
| 29 | Jayce | +0.81 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | −0.00 |
| 30 | Gwen | +0.81 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.23 |
| 31 | Warwick | +0.80 | +1.00 | +1.00 | +1.00 | +0.03 | +1.00 | +0.00 |
| 32 | Mel | +0.80 | +1.00 | +1.00 | +1.00 | +0.08 | – | +0.20 |
| 33 | Kassadin | +0.80 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | +0.21 |
| 34 | Yorick | +0.80 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.12 |
| 35 | Nasus | +0.80 | +1.00 | +1.00 | +1.00 | +0.00 | +1.00 | +0.02 |
| 36 | Gnar | +0.80 | +1.00 | +1.00 | +0.99 | +0.00 | +1.00 | +0.05 |
| 37 | Volibear | +0.80 | +1.00 | +1.00 | +1.00 | −0.00 | +1.00 | +0.03 |
| 38 | Jax | +0.80 | +1.00 | +1.00 | +1.00 | +0.05 | +1.00 | −0.17 |
| 39 | Xayah | +0.80 | +1.00 | +1.00 | +1.00 | +0.01 | – | +0.36 |
| 40 | Garen | +0.80 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | −0.15 |
| 41 | Udyr | +0.80 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | +0.10 |
| 42 | Rammus | +0.80 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | −0.11 |
| 43 | Rumble | +0.79 | +1.00 | +1.00 | +0.99 | −0.00 | +1.00 | −0.05 |
| 44 | Milio | +0.79 | +1.00 | +1.00 | +1.00 | +0.15 | – | −0.14 |
| 45 | Maokai | +0.79 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | −0.06 |
| 46 | Braum | +0.79 | +1.00 | +1.00 | +1.00 | −0.01 | +0.95 | +0.01 |
| 47 | Twitch | +0.79 | +1.00 | +1.00 | +1.00 | +0.16 | – | −0.21 |
| 48 | Kog'Maw | +0.79 | +1.00 | +1.00 | +1.00 | +0.04 | – | +0.15 |
| 49 | Sejuani | +0.79 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | +0.01 |
| 50 | Urgot | +0.79 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | −0.23 |
| 51 | Caitlyn | +0.79 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | −0.33 |
| 52 | Sion | +0.79 | +1.00 | +1.00 | +1.00 | −0.04 | +0.98 | −0.05 |
| 53 | Sett | +0.79 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | −0.07 |
| 54 | Mordekaiser | +0.79 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | −0.03 |
| 55 | Corki | +0.79 | +1.00 | +1.00 | +1.00 | +0.04 | – | +0.06 |
| 56 | Smolder | +0.79 | +1.00 | +1.00 | +1.00 | +0.08 | – | −0.06 |
| 57 | Swain | +0.79 | +1.00 | +1.00 | +1.00 | +0.08 | – | −0.06 |
| 58 | Neeko | +0.79 | +1.00 | +1.00 | +1.00 | +0.08 | – | −0.07 |
| 59 | Yunara | +0.79 | +1.00 | +1.00 | +1.00 | +0.06 | – | −0.01 |
| 60 | Darius | +0.79 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | −0.17 |
| 61 | Renekton | +0.79 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | −0.14 |
| 62 | Quinn | +0.79 | +1.00 | +1.00 | +1.00 | +0.01 | – | +0.09 |
| 63 | Zaahen | +0.78 | +1.00 | +1.00 | +1.00 | −0.10 | +1.00 | −0.03 |
| 64 | Lucian | +0.78 | +1.00 | +1.00 | +1.00 | +0.03 | – | +0.04 |
| 65 | Aurora | +0.78 | +1.00 | +1.00 | +1.00 | +0.03 | – | +0.01 |
| 66 | Annie | +0.78 | +1.00 | +1.00 | +1.00 | +0.02 | – | +0.05 |
| 67 | Irelia | +0.78 | +1.00 | +1.00 | +0.92 | +0.06 | +1.00 | −0.18 |
| 68 | Aphelios | +0.78 | +1.00 | +1.00 | +1.00 | +0.07 | – | −0.11 |
| 69 | Azir | +0.78 | +1.00 | +1.00 | +1.00 | +0.02 | – | +0.04 |
| 70 | Cassiopeia | +0.78 | +1.00 | +1.00 | +1.00 | +0.08 | – | −0.16 |
| 71 | Jinx | +0.78 | +1.00 | +1.00 | +0.97 | +0.13 | – | −0.22 |
| 72 | Gragas | +0.78 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | −0.22 |
| 73 | Viego | +0.78 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | −0.31 |
| 74 | Anivia | +0.78 | +1.00 | +1.00 | +1.00 | −0.02 | – | +0.12 |
| 75 | Akshan | +0.78 | +1.00 | +1.00 | +1.00 | +0.01 | – | +0.00 |
| 76 | Wukong | +0.78 | +1.00 | +1.00 | +1.00 | −0.13 | +1.00 | +0.00 |
| 77 | Shaco | +0.78 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | −0.17 |
| 78 | Lulu | +0.78 | +1.00 | +1.00 | +1.00 | +0.02 | – | −0.03 |
| 79 | Samira | +0.78 | +1.00 | +1.00 | +1.00 | +0.00 | – | +0.04 |
| 80 | Ivern | +0.78 | +1.00 | +1.00 | +1.00 | −0.02 | – | +0.10 |
| 81 | Orianna | +0.78 | +1.00 | +1.00 | +1.00 | +0.03 | – | −0.06 |
| 82 | Ashe | +0.78 | +1.00 | +1.00 | +1.00 | +0.06 | – | −0.16 |
| 83 | Varus | +0.78 | +1.00 | +1.00 | +1.00 | +0.04 | – | −0.10 |
| 84 | Heimerdinger | +0.78 | +1.00 | +1.00 | +1.00 | +0.04 | – | −0.08 |
| 85 | Trundle | +0.78 | +1.00 | +1.00 | +1.00 | −0.13 | +1.00 | −0.02 |
| 86 | Miss Fortune | +0.78 | +1.00 | +1.00 | +1.00 | +0.07 | – | −0.18 |
| 87 | Lillia | +0.78 | +0.95 | +0.95 | +1.00 | +0.04 | +1.00 | −0.02 |
| 88 | Hwei | +0.78 | +1.00 | +1.00 | +1.00 | +0.02 | – | −0.08 |
| 89 | Cho'Gath | +0.78 | +0.96 | +1.00 | +1.00 | −0.02 | +1.00 | −0.21 |
| 90 | Jhin | +0.78 | +1.00 | +1.00 | +1.00 | +0.04 | – | −0.15 |
| 91 | Brand | +0.78 | +1.00 | +1.00 | +1.00 | +0.03 | – | −0.14 |
| 92 | Draven | +0.77 | +1.00 | +1.00 | +1.00 | +0.03 | – | −0.14 |
| 93 | Bel'Veth | +0.77 | +1.00 | +0.97 | +0.97 | −0.01 | +1.00 | −0.25 |
| 94 | Twisted Fate | +0.77 | +1.00 | +1.00 | +1.00 | +0.01 | – | −0.16 |
| 95 | Teemo | +0.77 | +1.00 | +1.00 | +1.00 | −0.01 | – | −0.13 |
| 96 | Ryze | +0.77 | +1.00 | +1.00 | +1.00 | +0.02 | – | −0.22 |
| 97 | Riven | +0.77 | +1.00 | +0.93 | +1.00 | −0.02 | +1.00 | −0.21 |
| 98 | Kindred | +0.77 | +1.00 | +1.00 | +1.00 | −0.08 | – | +0.03 |
| 99 | Karma | +0.77 | +1.00 | +1.00 | +0.96 | +0.00 | – | −0.06 |
| 100 | Soraka | +0.76 | +1.00 | +1.00 | +0.96 | +0.03 | – | −0.21 |
| 101 | Kai'Sa | +0.76 | +1.00 | +1.00 | +1.00 | +0.00 | – | −0.33 |
| 102 | Xin Zhao | +0.75 | +1.00 | +1.00 | +0.64 | +0.14 | +1.00 | −0.01 |
| 103 | Taric | +0.72 | +1.00 | +0.85 | +1.00 | −0.01 | +0.58 | −0.03 |
| 104 | Ambessa | +0.70 | +1.00 | +1.00 | +0.32 | +0.06 | +1.00 | +0.55 |
| 105 | Aatrox | +0.68 | +1.00 | +0.96 | +0.80 | −0.07 | +0.55 | −0.26 |
| 106 | Kayn | +0.66 | +0.98 | +0.65 | +0.85 | −0.05 | +1.00 | −0.12 |
| 107 | Pantheon | +0.66 | +1.00 | +1.00 | +0.35 | −0.02 | +1.00 | −0.23 |
| 108 | Jarvan IV | +0.65 | +1.00 | +1.00 | +0.08 | +0.13 | +1.00 | +0.35 |
| 109 | Zac | +0.65 | +1.00 | +1.00 | +0.57 | +0.07 | +0.35 | −0.20 |
| 110 | Rakan | +0.65 | +1.00 | +0.44 | +0.94 | −0.02 | +1.00 | +0.05 |
| 111 | Ekko | +0.63 | +1.00 | +0.42 | +1.00 | −0.10 | +1.00 | −0.19 |
| 112 | Rek'Sai | +0.63 | +1.00 | +1.00 | +1.00 | −0.01 | −0.69 | +0.00 |
| 113 | Morgana | +0.63 | +0.93 | +0.99 | +0.56 | +0.00 | +0.39 | −0.04 |
| 114 | Nilah | +0.59 | +1.00 | +1.00 | +0.00 | +0.02 | +1.00 | −0.22 |
| 115 | Bard | +0.59 | +0.93 | +1.00 | +0.37 | −0.05 | – | −0.29 |
| 116 | Yone | +0.59 | +1.00 | +1.00 | +0.01 | −0.07 | +1.00 | −0.04 |
| 117 | Leona | +0.59 | +0.99 | +0.99 | +0.14 | −0.03 | +0.79 | −0.20 |
| 118 | Fizz | +0.58 | +1.00 | +1.00 | +0.00 | −0.08 | +1.00 | −0.17 |
| 119 | Fiddlesticks | +0.57 | +1.00 | +1.00 | +0.13 | +0.01 | – | −0.24 |
| 120 | Janna | +0.57 | +1.00 | +1.00 | +0.11 | −0.02 | – | −0.10 |
| 121 | Syndra | +0.57 | +1.00 | +1.00 | +0.00 | +0.09 | – | −0.06 |
| 122 | Zilean | +0.57 | +1.00 | +1.00 | +0.00 | +0.04 | – | +0.07 |
| 123 | Lux | +0.54 | +1.00 | +1.00 | −0.08 | +0.05 | – | −0.06 |
| 124 | Seraphine | +0.54 | +0.98 | +0.99 | −0.04 | +0.03 | – | −0.11 |
| 125 | Ahri | +0.53 | +0.74 | +0.83 | +0.35 | −0.01 | – | +0.27 |
| 126 | Elise | +0.52 | +0.92 | +0.96 | −0.01 | +0.01 | – | −0.06 |
| 127 | Rell | +0.49 | +0.30 | +1.00 | +0.27 | +0.11 | +1.00 | −0.13 |
| 128 | Ziggs | +0.48 | +0.65 | +1.00 | +0.00 | +0.10 | – | +0.07 |
| 129 | Tahm Kench | +0.44 | +0.29 | +0.29 | +0.94 | +0.23 | +0.77 | −0.03 |
| 130 | Viktor | +0.44 | +1.00 | +1.00 | −0.50 | −0.01 | – | −0.05 |
| 131 | Vi | +0.44 | +1.00 | +1.00 | −0.74 | −0.12 | +1.00 | +0.01 |
| 132 | Skarner | +0.41 | +1.00 | +1.00 | −0.01 | +0.18 | −1.00 | −0.17 |
| 133 | Illaoi | +0.41 | +1.00 | −0.47 | +0.92 | +0.00 | +1.00 | −0.09 |
| 134 | Evelynn | +0.40 | +1.00 | +1.00 | −1.00 | +0.19 | +0.85 | −0.19 |
| 135 | Nami | +0.40 | +1.00 | +1.00 | −0.72 | +0.08 | – | −0.23 |
| 136 | Ezreal | +0.37 | +0.67 | +0.67 | +0.00 | +0.00 | – | +0.02 |
| 137 | Shen | +0.37 | +1.00 | +0.14 | +0.48 | −0.01 | −0.07 | −0.11 |
| 138 | Graves | +0.35 | +0.21 | +1.00 | −0.09 | +0.10 | +0.74 | −0.51 |
| 139 | Sona | +0.34 | +1.00 | +1.00 | −1.00 | +0.03 | – | +0.09 |
| 140 | Amumu | +0.34 | +0.91 | +0.26 | +0.00 | +0.01 | +0.47 | −0.07 |
| 141 | Nidalee | +0.32 | +1.00 | +1.00 | −1.00 | +0.00 | – | −0.24 |
| 142 | Xerath | +0.31 | +0.93 | +0.95 | −1.00 | +0.02 | – | +0.13 |
| 143 | Zyra | +0.21 | +0.60 | +0.91 | −1.00 | +0.09 | – | −0.09 |
| 144 | Sivir | +0.18 | +0.66 | +0.83 | −1.00 | −0.02 | – | −0.18 |
| 145 | Zoe | +0.16 | −0.26 | +1.00 | −0.16 | −0.02 | – | −0.06 |
| 146 | Nautilus | +0.16 | +0.05 | +0.95 | −0.14 | +0.08 | −0.70 | −0.08 |
| 147 | Ornn | +0.15 | +0.31 | +0.26 | +0.00 | −0.03 | +0.14 | −0.10 |
| 148 | Renata Glasc | +0.11 | +0.58 | +0.58 | −1.00 | +0.14 | – | −0.21 |
| 149 | Senna | +0.07 | +0.52 | +0.52 | −1.00 | +0.09 | – | −0.10 |
| 150 | Briar | +0.06 | −0.14 | −0.14 | +0.40 | −0.24 | +1.00 | −0.26 |
| 151 | Nunu & Willump | −0.00 | −0.03 | −0.05 | −0.01 | +0.18 | +0.02 | −0.19 |
| 152 | Akali | −0.04 | +0.92 | −0.79 | −0.82 | −0.00 | +0.97 | −0.14 |
| 153 | Singed | −0.05 | −1.00 | +1.00 | −0.70 | −0.04 | +1.00 | −0.08 |
| 154 | Karthus | −0.10 | −0.09 | −0.16 | −0.13 | +0.06 | −0.12 | −0.13 |
| 155 | Talon | −0.12 | −1.00 | +1.00 | −1.00 | −0.07 | +1.00 | −0.21 |
| 156 | Blitzcrank | −0.13 | +0.56 | +0.11 | −1.00 | +0.05 | −1.00 | −0.13 |
| 157 | Vladimir | −0.18 | −0.45 | +0.33 | −0.43 | −0.07 | −0.52 | −0.03 |
| 158 | Veigar | −0.21 | −0.02 | +0.07 | −0.99 | +0.01 | – | −0.08 |
| 159 | Kha'Zix | −0.28 | −1.00 | +0.24 | −1.00 | −0.08 | +1.00 | +0.43 |
| 160 | Naafiri | −0.37 | −1.00 | +0.76 | −1.00 | +0.01 | −1.00 | −0.20 |
| 161 | Kalista | −0.44 | −0.91 | +0.09 | −0.87 | −0.05 | – | −0.18 |
| 162 | Lissandra | −0.45 | −0.81 | −0.02 | −1.00 | −0.01 | – | −0.01 |
| 163 | Katarina | −0.62 | −1.00 | −0.22 | −1.00 | −0.01 | −1.00 | −0.23 |
| 164 | Hecarim | −0.67 | −0.68 | −0.83 | −1.00 | +0.00 | −1.00 | +0.08 |
| 165 | Taliyah | −0.75 | −1.00 | −1.00 | −1.00 | +0.16 | – | +0.07 |
| 166 | LeBlanc | −0.77 | −0.95 | −0.99 | −0.98 | −0.03 | – | −0.17 |
| 167 | Malzahar | −0.78 | −1.00 | −1.00 | −1.00 | +0.01 | – | −0.00 |
| 168 | Qiyana | −0.80 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.14 |
| 169 | Yuumi | −0.81 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | −0.14 |
| 170 | Thresh | −0.81 | −1.00 | −1.00 | −1.00 | −0.06 | −1.00 | −0.09 |
| 171 | Locke | −0.82 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | −0.17 |
| 172 | Pyke | −0.83 | −1.00 | −1.00 | −1.00 | −0.18 | −1.00 | −0.01 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Vex's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Vex's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Vex` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Mel (net +0.96)

- **0.70** projectile block: Rebuttal blocks Vex's Shadow Surge, a projectile. Rebuttal for ?; Shadow Surge takes 2.13 s to land, enough to react. (Mel W Rebuttal → Vex R Shadow Surge)
- **0.32** projectile block: Rebuttal blocks Vex's Looming Darkness, a projectile. Rebuttal for ?; Looming Darkness takes 0.87 s to land, enough to react. (Mel W Rebuttal → Vex E Looming Darkness)
- **0.28** projectile block: Rebuttal blocks Vex's Mistral Bolt, a projectile. Rebuttal for ?; Mistral Bolt takes 2.15 s to land, enough to react. (Mel W Rebuttal → Vex Q Mistral Bolt)

#### 2. Sivir (net +0.70)

- **0.70** spell shield: Spell Shield's spell shield blocks Vex's Shadow Surge. Spell shield for 1.5 s, long enough to use ahead of Shadow Surge. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Vex R Shadow Surge)

#### 3. Xayah (net +0.70)

- **0.70** untargetable: Featherstorm makes Xayah untargetable, dodging Vex's Shadow Surge. Untargetable for 1.5 s, long enough to use ahead of Shadow Surge. (Xayah R Featherstorm → Vex R Shadow Surge)

#### 4. Lissandra (net +0.65)

- **0.70** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Vex's Shadow Surge. Untargetable for 2.5 s, long enough to use ahead of Shadow Surge. (Lissandra R Frozen Tomb → Vex R Shadow Surge)
- Watch out: Shadow Surge is displacement immune, ignoring Lissandra's Frozen Tomb (knockdown) during it.

#### 5. Samira (net +0.52)

- **0.70** projectile block: Blade Whirl blocks Vex's Shadow Surge, a projectile. Blade Whirl for 0.75 s; Shadow Surge takes 2.13 s to land, enough to react. (Samira W Blade Whirl → Vex R Shadow Surge)
- **0.33** projectile block: Blade Whirl blocks Vex's Looming Darkness, a projectile. Blade Whirl for 0.75 s; Looming Darkness takes 0.87 s to land, enough to react. (Samira W Blade Whirl → Vex E Looming Darkness)
- **0.28** projectile block: Blade Whirl blocks Vex's Mistral Bolt, a projectile. Blade Whirl for 0.75 s; Mistral Bolt takes 2.15 s to land, enough to react. (Samira W Blade Whirl → Vex Q Mistral Bolt)
- Watch out: Doom 'n Gloom's knockdown can stop Samira's Wild Rush mid-dash.

#### 6. Zed (net +0.52)

- **0.70** untargetable: Death Mark makes Zed untargetable, dodging Vex's Shadow Surge. Untargetable for 0.6 s; Shadow Surge takes 2.13 s to land, enough to react. (Zed R Death Mark → Vex R Shadow Surge)
- Watch out: Vex's basic attacks reach 425 units farther than Zed's (550 vs 125 attack range).

#### 7. Vladimir (net +0.50)

- **0.70** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Vex's Shadow Surge. Untargetable for 2 s, long enough to use ahead of Shadow Surge. (Vladimir W Sanguine Pool → Vex R Shadow Surge)
- Watch out: Vex's basic attacks reach 100 units farther than Vladimir's (550 vs 450 attack range).

#### 8. Morgana (net +0.47)

- **0.55** cc immunity: Black Shield makes Morgana immune to Vex's Doom 'n Gloom (fear, knockdown, slow). Immune for 5 s, long enough to use ahead of Doom 'n Gloom. (Morgana E Black Shield → Vex I Doom 'n Gloom)
- **0.10** cc immunity: Black Shield makes Morgana immune to Vex's Looming Darkness (slow). Immune for 5 s, long enough to use ahead of Looming Darkness. (Morgana E Black Shield → Vex E Looming Darkness)
- Watch out: Vex's basic attacks reach 100 units farther than Morgana's (550 vs 450 attack range).

#### 9. Nocturne (net +0.46)

- **0.70** spell shield: Shroud of Darkness's spell shield blocks Vex's Shadow Surge. Spell shield for 1.5 s, long enough to use ahead of Shadow Surge. A spell shield blocks only the first enemy ability that reaches it. (Nocturne W Shroud of Darkness → Vex R Shadow Surge)
- **0.03** cc immunity: Paranoia is displacement immune, ignoring Vex's Doom 'n Gloom (knockdown) during it. Only during Paranoia. (Nocturne R Paranoia → Vex I Doom 'n Gloom)
- Watch out: Vex's basic attacks reach 425 units farther than Nocturne's (550 vs 125 attack range).

#### 10. Braum (net +0.44)

- **0.70** projectile block: Unbreakable blocks Vex's Shadow Surge, a projectile. Unbreakable for 4 s, long enough to use ahead of Shadow Surge. (Braum E Unbreakable → Vex R Shadow Surge)
- **0.45** projectile block: Unbreakable blocks Vex's Looming Darkness, a projectile. Unbreakable for 4 s, long enough to use ahead of Looming Darkness. (Braum E Unbreakable → Vex E Looming Darkness)
- **0.39** projectile block: Unbreakable blocks Vex's Mistral Bolt, a projectile. Unbreakable for 4 s, long enough to use ahead of Mistral Bolt. (Braum E Unbreakable → Vex Q Mistral Bolt)
- Watch out: Doom 'n Gloom's knockdown can stop Braum's Stand Behind Me mid-dash.

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Mel | +0.96 | 0.96 | 0.00 | projectile block (Rebuttal) |
| 2 | Sivir | +0.70 | 0.70 | 0.00 |  |
| 3 | Xayah | +0.70 | 0.70 | 0.00 |  |
| 4 | Lissandra | +0.65 | 0.70 | 0.05 |  |
| 5 | Samira | +0.52 | 0.96 | 0.44 | projectile block (Blade Whirl) |
| 6 | Zed | +0.52 | 0.70 | 0.18 |  |
| 7 | Vladimir | +0.50 | 0.70 | 0.20 |  |
| 8 | Morgana | +0.47 | 0.60 | 0.13 |  |
| 9 | Nocturne | +0.46 | 0.73 | 0.27 |  |
| 10 | Braum | +0.44 | 1.07 | 0.63 | projectile block (Unbreakable), projectile block (Unbreakable) |
| 11 | Kayle | +0.42 | 0.42 | 0.00 |  |
| 12 | Master Yi | +0.39 | 0.81 | 0.42 |  |
| 13 | Yasuo | +0.37 | 1.00 | 0.63 | projectile block (Wind Wall) |
| 14 | Maokai | +0.36 | 0.70 | 0.34 |  |
| 15 | Udyr | +0.34 | 0.61 | 0.27 |  |
| 16 | Bard | +0.32 | 0.70 | 0.38 |  |
| 17 | Shaco | +0.32 | 0.70 | 0.38 |  |
| 18 | Teemo | +0.27 | 0.35 | 0.08 |  |
| 19 | Yuumi | +0.23 | 0.70 | 0.47 |  |
| 20 | Milio | +0.23 | 0.30 | 0.07 |  |
| 21 | Fiora | +0.21 | 0.73 | 0.52 |  |
| 22 | Lulu | +0.17 | 0.25 | 0.08 |  |
| 23 | Cassiopeia | +0.17 | 0.17 | 0.00 |  |
| 24 | Aurora | +0.15 | 0.72 | 0.57 |  |
| 25 | Evelynn | +0.13 | 0.70 | 0.57 |  |
| 26 | Gwen | +0.10 | 0.70 | 0.60 |  |
| 27 | Aphelios | +0.09 | 0.09 | 0.00 |  |
| 28 | Heimerdinger | +0.09 | 0.09 | 0.00 |  |
| 29 | Fizz | +0.06 | 0.70 | 0.64 |  |
| 30 | Annie | +0.04 | 0.04 | 0.00 |  |
| 31 | Rek'Sai | +0.02 | 0.72 | 0.70 |  |
| 32 | Ashe | 0.00 | 0.00 | 0.00 |  |
| 33 | Brand | 0.00 | 0.00 | 0.00 |  |
| 34 | Ezreal | 0.00 | 0.00 | 0.00 |  |
| 35 | Karma | 0.00 | 0.00 | 0.00 |  |
| 36 | Kennen | 0.00 | 0.00 | 0.00 |  |
| 37 | Kog'Maw | 0.00 | 0.00 | 0.00 |  |
| 38 | Lux | 0.00 | 0.00 | 0.00 |  |
| 39 | Seraphine | 0.00 | 0.00 | 0.00 |  |
| 40 | Smolder | 0.00 | 0.00 | 0.00 |  |
| 41 | Sona | 0.00 | 0.00 | 0.00 |  |
| 42 | Soraka | 0.00 | 0.00 | 0.00 |  |
| 43 | Zilean | 0.00 | 0.00 | 0.00 |  |
| 44 | Jinx | -0.04 | 0.00 | 0.04 |  |
| 45 | Veigar | -0.04 | 0.00 | 0.04 |  |
| 46 | Viktor | -0.04 | 0.00 | 0.04 |  |
| 47 | Gangplank | -0.05 | 0.48 | 0.53 |  |
| 48 | Draven | -0.07 | 0.00 | 0.07 |  |
| 49 | Hwei | -0.07 | 0.00 | 0.07 |  |
| 50 | Renata Glasc | -0.07 | 0.00 | 0.07 |  |
| 51 | Swain | -0.07 | 0.00 | 0.07 |  |
| 52 | Syndra | -0.07 | 0.00 | 0.07 |  |
| 53 | Zoe | -0.07 | 0.00 | 0.07 |  |
| 54 | Orianna | -0.08 | 0.00 | 0.08 |  |
| 55 | Varus | -0.10 | 0.00 | 0.10 |  |
| 56 | Kayn | -0.11 | 0.70 | 0.81 |  |
| 57 | Senna | -0.11 | 0.00 | 0.11 |  |
| 58 | Twitch | -0.11 | 0.00 | 0.11 |  |
| 59 | Camille | -0.12 | 0.72 | 0.84 |  |
| 60 | Kalista | -0.13 | 0.23 | 0.36 |  |
| 61 | Malzahar | -0.14 | 0.31 | 0.45 |  |
| 62 | Anivia | -0.14 | 0.00 | 0.14 |  |
| 63 | Neeko | -0.15 | 0.00 | 0.15 |  |
| 64 | Zyra | -0.16 | 0.00 | 0.16 |  |
| 65 | Nami | -0.18 | 0.00 | 0.18 |  |
| 66 | Garen | -0.19 | 0.31 | 0.50 |  |
| 67 | Elise | -0.19 | 0.00 | 0.19 |  |
| 68 | Nidalee | -0.19 | 0.00 | 0.19 |  |
| 69 | Olaf | -0.21 | 0.32 | 0.53 |  |
| 70 | Tristana | -0.22 | 0.14 | 0.36 |  |
| 71 | Kindred | -0.22 | 0.00 | 0.22 |  |
| 72 | Yunara | -0.22 | 0.00 | 0.22 |  |
| 73 | Jax | -0.24 | 0.28 | 0.52 |  |
| 74 | Shyvana | -0.24 | 0.03 | 0.27 |  |
| 75 | Nasus | -0.26 | 0.27 | 0.53 |  |
| 76 | Malphite | -0.26 | 0.21 | 0.47 |  |
| 77 | Corki | -0.26 | 0.00 | 0.26 |  |
| 78 | Jayce | -0.26 | 0.00 | 0.26 |  |
| 79 | Kassadin | -0.27 | 0.00 | 0.27 |  |
| 80 | Jhin | -0.28 | 0.00 | 0.28 |  |
| 81 | Miss Fortune | -0.28 | 0.00 | 0.28 |  |
| 82 | Caitlyn | -0.30 | 0.09 | 0.39 |  |
| 83 | Zeri | -0.30 | 0.00 | 0.30 |  |
| 84 | Zaahen | -0.31 | 0.32 | 0.63 |  |
| 85 | Sett | -0.31 | 0.03 | 0.34 |  |
| 86 | Xerath | -0.32 | 0.00 | 0.32 |  |
| 87 | Volibear | -0.34 | 0.03 | 0.37 |  |
| 88 | Rammus | -0.35 | 0.27 | 0.62 |  |
| 89 | Ryze | -0.35 | 0.00 | 0.35 |  |
| 90 | Twisted Fate | -0.35 | 0.00 | 0.35 |  |
| 91 | Vayne | -0.35 | 0.00 | 0.35 |  |
| 92 | Vel'Koz | -0.35 | 0.00 | 0.35 |  |
| 93 | Illaoi | -0.36 | 0.03 | 0.39 |  |
| 94 | Sion | -0.39 | 0.34 | 0.73 |  |
| 95 | Mordekaiser | -0.39 | 0.25 | 0.64 |  |
| 96 | Nilah | -0.39 | 0.25 | 0.64 |  |
| 97 | Ahri | -0.39 | 0.00 | 0.39 |  |
| 98 | LeBlanc | -0.40 | 0.00 | 0.40 |  |
| 99 | Xin Zhao | -0.41 | 0.35 | 0.76 |  |
| 100 | Aurelion Sol | -0.41 | 0.00 | 0.41 |  |
| 101 | Karthus | -0.41 | 0.00 | 0.41 |  |
| 102 | Hecarim | -0.42 | 0.03 | 0.45 |  |
| 103 | Lucian | -0.42 | 0.00 | 0.42 |  |
| 104 | Rengar | -0.43 | 0.49 | 0.92 |  |
| 105 | Singed | -0.43 | 0.17 | 0.60 |  |
| 106 | Skarner | -0.43 | 0.10 | 0.53 |  |
| 107 | Ambessa | -0.43 | 0.00 | 0.43 |  |
| 108 | Fiddlesticks | -0.43 | 0.00 | 0.43 |  |
| 109 | Pantheon | -0.44 | 0.35 | 0.79 |  |
| 110 | Ivern | -0.44 | 0.00 | 0.44 |  |
| 111 | Alistar | -0.45 | 0.25 | 0.70 |  |
| 112 | Ekko | -0.45 | 0.00 | 0.45 |  |
| 113 | Kai'Sa | -0.46 | 0.00 | 0.46 |  |
| 114 | Lillia | -0.46 | 0.00 | 0.46 |  |
| 115 | Gnar | -0.47 | 0.00 | 0.47 |  |
| 116 | Irelia | -0.48 | 0.00 | 0.48 |  |
| 117 | Quinn | -0.48 | 0.00 | 0.48 |  |
| 118 | Kled | -0.50 | 0.30 | 0.80 |  |
| 119 | Warwick | -0.51 | 0.36 | 0.87 |  |
| 120 | Azir | -0.51 | 0.00 | 0.51 |  |
| 121 | Bel'Veth | -0.51 | 0.00 | 0.51 |  |
| 122 | K'Sante | -0.52 | 0.06 | 0.58 |  |
| 123 | Dr. Mundo | -0.53 | 0.00 | 0.53 |  |
| 124 | Rumble | -0.53 | 0.00 | 0.53 |  |
| 125 | Taric | -0.53 | 0.00 | 0.53 |  |
| 126 | Tryndamere | -0.53 | 0.00 | 0.53 |  |
| 127 | Ziggs | -0.53 | 0.00 | 0.53 |  |
| 128 | Graves | -0.54 | 0.00 | 0.54 |  |
| 129 | Akshan | -0.55 | 0.00 | 0.55 |  |
| 130 | Katarina | -0.55 | 0.00 | 0.55 |  |
| 131 | Thresh | -0.55 | 0.00 | 0.55 |  |
| 132 | Shen | -0.56 | 0.27 | 0.83 |  |
| 133 | Darius | -0.57 | 0.00 | 0.57 |  |
| 134 | Trundle | -0.57 | 0.00 | 0.57 |  |
| 135 | Leona | -0.58 | 0.00 | 0.58 |  |
| 136 | Locke | -0.58 | 0.00 | 0.58 |  |
| 137 | Renekton | -0.58 | 0.00 | 0.58 |  |
| 138 | Cho'Gath | -0.60 | 0.00 | 0.60 |  |
| 139 | Urgot | -0.61 | 0.00 | 0.61 |  |
| 140 | Yone | -0.63 | 0.03 | 0.66 |  |
| 141 | Janna | -0.63 | 0.00 | 0.63 |  |
| 142 | Briar | -0.64 | 0.00 | 0.64 |  |
| 143 | Yorick | -0.64 | 0.00 | 0.64 |  |
| 144 | Aatrox | -0.66 | 0.00 | 0.66 |  |
| 145 | Nautilus | -0.68 | 0.00 | 0.68 |  |
| 146 | Talon | -0.68 | 0.00 | 0.68 |  |
| 147 | Viego | -0.69 | 0.03 | 0.72 |  |
| 148 | Jarvan IV | -0.71 | 0.03 | 0.74 |  |
| 149 | Blitzcrank | -0.71 | 0.00 | 0.71 |  |
| 150 | Lee Sin | -0.71 | 0.00 | 0.71 |  |
| 151 | Diana | -0.72 | 0.00 | 0.72 |  |
| 152 | Amumu | -0.75 | 0.00 | 0.75 |  |
| 153 | Pyke | -0.80 | 0.00 | 0.80 |  |
| 154 | Qiyana | -0.81 | 0.00 | 0.81 |  |
| 155 | Kha'Zix | -0.82 | 0.00 | 0.82 |  |
| 156 | Sylas | -0.83 | 0.00 | 0.83 |  |
| 157 | Nunu & Willump | -0.86 | 0.20 | 1.06 |  |
| 158 | Vi | -0.87 | 0.03 | 0.90 |  |
| 159 | Naafiri | -0.87 | 0.00 | 0.87 |  |
| 160 | Rakan | -0.87 | 0.00 | 0.87 |  |
| 161 | Poppy | -0.88 | 0.00 | 0.88 |  |
| 162 | Akali | -0.89 | 0.00 | 0.89 |  |
| 163 | Rell | -0.89 | 0.00 | 0.89 |  |
| 164 | Tahm Kench | -0.91 | 0.00 | 0.91 |  |
| 165 | Riven | -0.94 | 0.00 | 0.94 |  |
| 166 | Sejuani | -0.94 | 0.00 | 0.94 |  |
| 167 | Zac | -0.96 | 0.00 | 0.96 |  |
| 168 | Ornn | -0.97 | 0.03 | 1.00 |  |
| 169 | Gragas | -0.98 | 0.00 | 0.98 |  |
| 170 | Wukong | -0.99 | 0.00 | 0.99 |  |
| 171 | Taliyah | -1.00 | 0.00 | 1.00 |  |
| 172 | Galio | -1.11 | 0.00 | 1.11 |  |

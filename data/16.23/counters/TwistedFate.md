# Counters to Twisted Fate (patch 26.23)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Twisted Fate: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Twisted Fate wins every time) to +1 (the champion does). Run `npm run duel -- <champion> TwistedFate --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Fiora | +0.86 | +1.00 | +1.00 | +1.00 | +0.09 | +1.00 | +0.97 |
| 2 | Poppy | +0.85 | +1.00 | +1.00 | +1.00 | +0.24 | +1.00 | +0.37 |
| 3 | Nilah | +0.85 | +1.00 | +1.00 | +1.00 | +0.09 | +1.00 | +0.80 |
| 4 | Nocturne | +0.85 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | +1.00 |
| 5 | Ashe | +0.85 | +1.00 | +1.00 | +1.00 | +0.13 | – | +0.85 |
| 6 | Camille | +0.84 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.98 |
| 7 | Tristana | +0.84 | +1.00 | +1.00 | +1.00 | +0.11 | +1.00 | +0.41 |
| 8 | Kayle | +0.84 | +1.00 | +1.00 | +1.00 | +0.18 | +1.00 | +0.20 |
| 9 | K'Sante | +0.83 | +1.00 | +1.00 | +1.00 | −0.13 | +1.00 | +1.00 |
| 10 | Jax | +0.83 | +1.00 | +1.00 | +1.00 | +0.06 | +1.00 | +0.34 |
| 11 | Kindred | +0.82 | +1.00 | +1.00 | +1.00 | +0.20 | – | +0.20 |
| 12 | Shyvana | +0.82 | +1.00 | +1.00 | +1.00 | −0.14 | +1.00 | +0.85 |
| 13 | Heimerdinger | +0.82 | +1.00 | +1.00 | +1.00 | +0.04 | – | +0.63 |
| 14 | Nasus | +0.82 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | +0.55 |
| 15 | Irelia | +0.82 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | +0.31 |
| 16 | Gangplank | +0.82 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | +0.21 |
| 17 | Annie | +0.82 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | +0.19 |
| 18 | Senna | +0.81 | +1.00 | +1.00 | +1.00 | +0.14 | – | +0.15 |
| 19 | Olaf | +0.81 | +1.00 | +1.00 | +1.00 | −0.10 | +1.00 | +0.47 |
| 20 | Yorick | +0.81 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | +0.28 |
| 21 | Vayne | +0.80 | +1.00 | +1.00 | +1.00 | +0.00 | – | +0.46 |
| 22 | Cassiopeia | +0.80 | +1.00 | +1.00 | +1.00 | +0.12 | – | +0.12 |
| 23 | Aphelios | +0.80 | +1.00 | +1.00 | +1.00 | +0.10 | – | +0.15 |
| 24 | Orianna | +0.80 | +1.00 | +1.00 | +1.00 | +0.04 | – | +0.27 |
| 25 | Dr. Mundo | +0.80 | +1.00 | +1.00 | +1.00 | −0.10 | +1.00 | +0.28 |
| 26 | Trundle | +0.79 | +1.00 | +1.00 | +1.00 | −0.23 | +1.00 | +0.56 |
| 27 | Kog'Maw | +0.79 | +1.00 | +1.00 | +1.00 | +0.02 | – | +0.20 |
| 28 | Ivern | +0.79 | +1.00 | +1.00 | +1.00 | −0.02 | – | +0.28 |
| 29 | Tryndamere | +0.79 | +1.00 | +1.00 | +1.00 | −0.15 | +1.00 | +0.18 |
| 30 | Lulu | +0.79 | +1.00 | +1.00 | +1.00 | +0.02 | – | +0.10 |
| 31 | Teemo | +0.79 | +1.00 | +1.00 | +1.00 | −0.00 | – | +0.14 |
| 32 | Kalista | +0.77 | +1.00 | +1.00 | +1.00 | −0.09 | – | +0.14 |
| 33 | Swain | +0.69 | +0.78 | +1.00 | +0.80 | +0.07 | – | +0.07 |
| 34 | Yasuo | +0.47 | +1.00 | −0.33 | +1.00 | −0.10 | +1.00 | +0.28 |
| 35 | Sion | +0.45 | +0.33 | +0.98 | +0.00 | +0.05 | +1.00 | +0.31 |
| 36 | Kassadin | +0.44 | +0.50 | +1.00 | +0.00 | −0.08 | +0.50 | +0.56 |
| 37 | Graves | +0.42 | +1.00 | +1.00 | −1.00 | +0.13 | +1.00 | +0.11 |
| 38 | Caitlyn | +0.38 | +0.93 | +0.93 | −1.00 | +0.08 | +1.00 | +0.09 |
| 39 | Miss Fortune | +0.36 | +1.00 | +1.00 | −1.00 | +0.06 | – | +0.20 |
| 40 | Draven | +0.35 | +1.00 | +1.00 | −1.00 | +0.02 | – | +0.23 |
| 41 | Twitch | +0.35 | +1.00 | +1.00 | −1.00 | +0.05 | – | +0.10 |
| 42 | Jhin | +0.35 | +1.00 | +1.00 | −1.00 | +0.07 | – | +0.03 |
| 43 | Milio | +0.34 | +1.00 | +1.00 | −1.00 | −0.03 | – | +0.29 |
| 44 | Sylas | +0.31 | +1.00 | −1.00 | +1.00 | −0.06 | +1.00 | +0.27 |
| 45 | Ziggs | +0.26 | +0.00 | +0.00 | +1.00 | +0.17 | – | +0.10 |
| 46 | Corki | +0.23 | +0.00 | +0.00 | +1.00 | +0.03 | – | +0.07 |
| 47 | Kled | +0.21 | +1.00 | +1.00 | −1.00 | −0.02 | −1.00 | +0.23 |
| 48 | Zaahen | +0.11 | −0.29 | +0.09 | +1.00 | −0.18 | −0.22 | +0.21 |
| 49 | Darius | +0.11 | +1.00 | −1.00 | +1.00 | −0.19 | −1.00 | +0.69 |
| 50 | Bel'Veth | +0.10 | −1.00 | +1.00 | +1.00 | −0.11 | −1.00 | +0.23 |
| 51 | Quinn | +0.09 | −0.10 | −0.10 | +0.64 | +0.00 | – | +0.09 |
| 52 | Anivia | +0.05 | +0.05 | +0.03 | +0.10 | −0.07 | – | +0.35 |
| 53 | Volibear | +0.03 | +0.38 | −1.00 | +0.38 | −0.06 | +0.90 | +0.49 |
| 54 | Samira | −0.01 | −0.83 | +0.00 | +0.92 | +0.11 | – | +0.07 |
| 55 | Tahm Kench | −0.03 | −0.03 | −0.03 | −0.03 | −0.05 | −0.00 | +0.07 |
| 56 | Zilean | −0.05 | +0.00 | −1.00 | +1.00 | −0.03 | – | +0.26 |
| 57 | Alistar | −0.09 | −1.00 | +1.00 | −1.00 | −0.01 | +1.00 | +0.21 |
| 58 | Taric | −0.09 | −0.12 | −0.22 | −0.07 | +0.04 | −0.09 | +0.14 |
| 59 | Fizz | −0.11 | +1.00 | −1.00 | −1.00 | −0.12 | +1.00 | +0.22 |
| 60 | Zac | −0.13 | −0.55 | −0.55 | +0.58 | −0.20 | +0.50 | +0.13 |
| 61 | Zeri | −0.18 | +1.00 | −1.00 | −1.00 | +0.14 | – | +0.39 |
| 62 | Azir | −0.18 | −1.00 | +1.00 | −1.00 | +0.05 | – | +0.64 |
| 63 | Sejuani | −0.20 | −1.00 | −1.00 | +0.95 | −0.01 | +1.00 | +0.23 |
| 64 | Viego | −0.21 | −1.00 | −1.00 | +1.00 | −0.20 | +1.00 | +0.44 |
| 65 | Warwick | −0.24 | −1.00 | +1.00 | −1.00 | +0.29 | −1.00 | +0.37 |
| 66 | Mordekaiser | −0.29 | −1.00 | −0.38 | +0.22 | −0.10 | +0.07 | +0.47 |
| 67 | Mel | −0.30 | −1.00 | −1.00 | +1.00 | +0.09 | – | +0.36 |
| 68 | Udyr | −0.30 | +1.00 | −1.00 | −1.00 | −0.19 | −1.00 | +0.58 |
| 69 | Rammus | −0.31 | −1.00 | +1.00 | −1.00 | −0.13 | −1.00 | +0.29 |
| 70 | Pantheon | −0.32 | −1.00 | +1.00 | −1.00 | −0.13 | −1.00 | +0.06 |
| 71 | Xin Zhao | −0.33 | −1.00 | +0.50 | −1.00 | −0.09 | +0.02 | +0.12 |
| 72 | Hwei | −0.33 | −1.00 | −1.00 | +0.95 | +0.02 | – | +0.17 |
| 73 | Kai'Sa | −0.35 | −1.00 | −1.00 | +1.00 | −0.14 | – | +0.09 |
| 74 | Yunara | −0.36 | −1.00 | −1.00 | +0.73 | +0.06 | – | +0.30 |
| 75 | Riven | −0.39 | −1.00 | −1.00 | +1.00 | −0.09 | −1.00 | +0.49 |
| 76 | Wukong | −0.41 | −1.00 | −1.00 | +1.00 | −0.20 | −1.00 | +0.36 |
| 77 | Aatrox | −0.41 | −1.00 | −1.00 | +1.00 | −0.13 | −1.00 | +0.10 |
| 78 | Sett | −0.42 | −1.00 | −1.00 | +1.00 | −0.21 | −1.00 | +0.32 |
| 79 | Karthus | −0.56 | −1.00 | −1.00 | +0.00 | −0.04 | – | +0.05 |
| 80 | Jayce | −0.58 | −1.00 | −1.00 | −0.05 | +0.07 | −1.00 | +0.34 |
| 81 | Lee Sin | −0.60 | −1.00 | −1.00 | +0.00 | −0.08 | −1.00 | +0.27 |
| 82 | Cho'Gath | −0.65 | −0.76 | −0.97 | −0.71 | −0.10 | −0.55 | −0.05 |
| 83 | Veigar | −0.67 | −1.00 | −1.00 | −0.53 | −0.00 | – | +0.06 |
| 84 | Gwen | −0.69 | −1.00 | −1.00 | −0.25 | −0.34 | −1.00 | +0.25 |
| 85 | Aurelion Sol | −0.69 | −1.00 | −1.00 | −1.00 | +0.49 | – | +0.09 |
| 86 | Yone | −0.70 | −1.00 | −1.00 | −0.39 | −0.15 | −1.00 | +0.08 |
| 87 | Vel'Koz | −0.71 | −1.00 | −1.00 | −1.00 | +0.32 | – | +0.30 |
| 88 | Brand | −0.74 | −1.00 | −0.89 | −1.00 | +0.00 | – | +0.15 |
| 89 | Rengar | −0.74 | −1.00 | −1.00 | −1.00 | +0.37 | −1.00 | +0.06 |
| 90 | Taliyah | −0.74 | −1.00 | −1.00 | −1.00 | +0.12 | – | +0.26 |
| 91 | Zyra | −0.75 | −1.00 | −1.00 | −1.00 | +0.08 | – | +0.31 |
| 92 | Smolder | −0.75 | −1.00 | −1.00 | −1.00 | +0.11 | – | +0.18 |
| 93 | Malzahar | −0.75 | −1.00 | −1.00 | −1.00 | +0.01 | – | +0.48 |
| 94 | Jinx | −0.75 | −1.00 | −1.00 | −1.00 | +0.08 | – | +0.27 |
| 95 | Xerath | −0.75 | −1.00 | −1.00 | −1.00 | +0.03 | – | +0.34 |
| 96 | Ezreal | −0.75 | −0.99 | −0.99 | −0.97 | +0.00 | – | +0.23 |
| 97 | Zoe | −0.75 | −1.00 | −0.97 | −1.00 | +0.03 | – | +0.16 |
| 98 | Neeko | −0.75 | −1.00 | −1.00 | −1.00 | +0.09 | – | +0.15 |
| 99 | Varus | −0.76 | −1.00 | −1.00 | −1.00 | +0.04 | – | +0.27 |
| 100 | Lux | −0.76 | −1.00 | −1.00 | −1.00 | +0.02 | – | +0.33 |
| 101 | Xayah | −0.76 | −1.00 | −1.00 | −1.00 | +0.04 | – | +0.25 |
| 102 | Janna | −0.76 | −1.00 | −1.00 | −1.00 | +0.06 | – | +0.17 |
| 103 | Renata Glasc | −0.76 | −1.00 | −1.00 | −1.00 | +0.07 | – | +0.14 |
| 104 | Kayn | −0.76 | −0.85 | −1.00 | −1.00 | −0.04 | −1.00 | +0.19 |
| 105 | Ryze | −0.76 | −1.00 | −1.00 | −1.00 | +0.05 | – | +0.16 |
| 106 | Viktor | −0.76 | −1.00 | −1.00 | −1.00 | +0.01 | – | +0.27 |
| 107 | Aurora | −0.76 | −1.00 | −1.00 | −1.00 | +0.04 | – | +0.20 |
| 108 | Syndra | −0.76 | −1.00 | −1.00 | −1.00 | +0.06 | – | +0.12 |
| 109 | Nami | −0.76 | −1.00 | −1.00 | −1.00 | +0.04 | – | +0.13 |
| 110 | Ahri | −0.76 | −1.00 | −1.00 | −1.00 | +0.01 | – | +0.22 |
| 111 | Sivir | −0.76 | −1.00 | −1.00 | −1.00 | +0.02 | – | +0.18 |
| 112 | Elise | −0.77 | −1.00 | −1.00 | −1.00 | +0.04 | – | +0.08 |
| 113 | Sona | −0.77 | −1.00 | −1.00 | −1.00 | +0.03 | – | +0.12 |
| 114 | Karma | −0.77 | −1.00 | −1.00 | −1.00 | +0.03 | – | +0.09 |
| 115 | LeBlanc | −0.77 | −1.00 | −1.00 | −1.00 | +0.01 | – | +0.15 |
| 116 | Nidalee | −0.77 | −1.00 | −1.00 | −1.00 | −0.01 | – | +0.19 |
| 117 | Kennen | −0.77 | −1.00 | −1.00 | −1.00 | −0.09 | – | +0.39 |
| 118 | Morgana | −0.77 | −1.00 | −0.90 | −1.00 | −0.16 | – | +0.07 |
| 119 | Vex | −0.77 | −1.00 | −1.00 | −1.00 | −0.01 | – | +0.11 |
| 120 | Soraka | −0.78 | −1.00 | −1.00 | −1.00 | +0.01 | – | +0.00 |
| 121 | Diana | −0.78 | −1.00 | −1.00 | −1.00 | +0.11 | −1.00 | +0.07 |
| 122 | Lucian | −0.78 | −1.00 | −1.00 | −1.00 | −0.09 | – | +0.24 |
| 123 | Akshan | −0.78 | −1.00 | −1.00 | −1.00 | −0.04 | – | +0.05 |
| 124 | Lissandra | −0.78 | −1.00 | −1.00 | −1.00 | −0.12 | – | +0.25 |
| 125 | Jarvan IV | −0.78 | −1.00 | −1.00 | −1.00 | −0.06 | −1.00 | +0.48 |
| 126 | Evelynn | −0.79 | −1.00 | −1.00 | −1.00 | +0.10 | −1.00 | +0.00 |
| 127 | Briar | −0.79 | −1.00 | −1.00 | −0.68 | −0.40 | −1.00 | +0.17 |
| 128 | Thresh | −0.79 | −1.00 | −1.00 | −1.00 | −0.13 | – | +0.19 |
| 129 | Malphite | −0.79 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | +0.33 |
| 130 | Galio | −0.79 | −1.00 | −1.00 | −1.00 | −0.02 | −1.00 | +0.26 |
| 131 | Shaco | −0.79 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | +0.23 |
| 132 | Rell | −0.79 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | +0.15 |
| 133 | Naafiri | −0.79 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | +0.09 |
| 134 | Blitzcrank | −0.79 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | +0.08 |
| 135 | Vladimir | −0.79 | −1.00 | −1.00 | −1.00 | −0.13 | – | +0.13 |
| 136 | Katarina | −0.79 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | +0.26 |
| 137 | Seraphine | −0.79 | −1.00 | −1.00 | −1.00 | −0.12 | – | +0.11 |
| 138 | Gnar | −0.79 | −1.00 | −1.00 | −1.00 | +0.00 | −1.00 | +0.14 |
| 139 | Shen | −0.79 | −1.00 | −1.00 | −1.00 | −0.02 | −1.00 | +0.19 |
| 140 | Fiddlesticks | −0.79 | −1.00 | −1.00 | −1.00 | −0.17 | – | +0.23 |
| 141 | Akali | −0.79 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | +0.22 |
| 142 | Bard | −0.79 | −1.00 | −1.00 | −1.00 | −0.11 | – | +0.02 |
| 143 | Rek'Sai | −0.80 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | +0.30 |
| 144 | Maokai | −0.80 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | +0.27 |
| 145 | Renekton | −0.80 | −1.00 | −1.00 | −1.00 | −0.08 | −1.00 | +0.31 |
| 146 | Master Yi | −0.80 | −1.00 | −1.00 | −1.00 | −0.10 | −1.00 | +0.35 |
| 147 | Urgot | −0.80 | −1.00 | −1.00 | −1.00 | −0.05 | −1.00 | +0.18 |
| 148 | Rakan | −0.80 | −1.00 | −1.00 | −1.00 | −0.09 | −1.00 | +0.28 |
| 149 | Braum | −0.80 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | +0.11 |
| 150 | Garen | −0.80 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | +0.21 |
| 151 | Kha'Zix | −0.80 | −1.00 | −1.00 | −1.00 | −0.06 | −1.00 | +0.18 |
| 152 | Nautilus | −0.80 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | +0.09 |
| 153 | Rumble | −0.80 | −1.00 | −1.00 | −1.00 | −0.09 | −1.00 | +0.24 |
| 154 | Lillia | −0.80 | −1.00 | −1.00 | −1.00 | −0.06 | −1.00 | +0.15 |
| 155 | Yuumi | −0.80 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | +0.07 |
| 156 | Ambessa | −0.80 | −1.00 | −1.00 | −1.00 | −0.12 | −1.00 | +0.32 |
| 157 | Talon | −0.80 | −1.00 | −1.00 | −1.00 | −0.14 | −1.00 | +0.31 |
| 158 | Nunu & Willump | −0.81 | −1.00 | −1.00 | −1.00 | −0.06 | −1.00 | +0.08 |
| 159 | Illaoi | −0.81 | −1.00 | −1.00 | −1.00 | −0.05 | −1.00 | +0.04 |
| 160 | Amumu | −0.81 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | +0.10 |
| 161 | Ornn | −0.81 | −1.00 | −1.00 | −1.00 | −0.09 | −1.00 | +0.12 |
| 162 | Gragas | −0.81 | −1.00 | −1.00 | −1.00 | −0.12 | −1.00 | +0.18 |
| 163 | Hecarim | −0.81 | −1.00 | −1.00 | −1.00 | −0.21 | −1.00 | +0.45 |
| 164 | Zed | −0.81 | −1.00 | −1.00 | −1.00 | −0.19 | −1.00 | +0.33 |
| 165 | Leona | −0.81 | −1.00 | −1.00 | −1.00 | −0.09 | −1.00 | +0.01 |
| 166 | Ekko | −0.81 | −1.00 | −1.00 | −1.00 | −0.12 | −1.00 | +0.08 |
| 167 | Singed | −0.81 | −1.00 | −1.00 | −1.00 | −0.24 | −1.00 | +0.41 |
| 168 | Qiyana | −0.82 | −1.00 | −1.00 | −1.00 | −0.15 | −1.00 | +0.14 |
| 169 | Skarner | −0.82 | −1.00 | −1.00 | −1.00 | −0.17 | −1.00 | +0.14 |
| 170 | Locke | −0.82 | −1.00 | −1.00 | −1.00 | −0.16 | −1.00 | +0.05 |
| 171 | Vi | −0.82 | −1.00 | −1.00 | −1.00 | −0.13 | −1.00 | −0.09 |
| 172 | Pyke | −0.82 | −1.00 | −1.00 | −1.00 | −0.27 | −1.00 | +0.35 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Twisted Fate's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Twisted Fate's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> TwistedFate` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Rell (net +1.50)

- **0.35** interrupt: Ferromancy: Crash Down's airborne interrupts Twisted Fate's Destiny (movement channel). Ferromancy: Crash Down must land during the channel. (Rell W Ferromancy: Crash Down → Twisted Fate R Destiny)
- **0.35** interrupt: Ferromancy: Mount Up's airborne interrupts Twisted Fate's Destiny (movement channel). Ferromancy: Mount Up must land during the channel. (Rell W Ferromancy: Mount Up → Twisted Fate R Destiny)
- **0.35** interrupt: Full Tilt's stun interrupts Twisted Fate's Destiny (movement channel). Full Tilt must land during the channel. (Rell E Full Tilt → Twisted Fate R Destiny)
- Watch out: Twisted Fate's basic attacks reach 350 units farther than Rell's (525 vs 175 attack range).

#### 2. Braum (net +1.26)

- **0.60** projectile block: Unbreakable blocks Twisted Fate's basic attacks, which are projectiles. Unbreakable lasts 4 s on a 8 s cooldown. (Braum E Unbreakable → Twisted Fate basic attacks)
- **0.60** projectile block: Unbreakable blocks Twisted Fate's Pick a Card, a projectile. Unbreakable for 4 s, long enough to use ahead of Pick a Card. (Braum E Unbreakable → Twisted Fate W Pick a Card)
- **0.35** interrupt: Concussive Blows's stun interrupts Twisted Fate's Destiny (movement channel). Concussive Blows must land during the channel. (Braum I Concussive Blows → Twisted Fate R Destiny)
- Watch out: Twisted Fate's basic attacks reach 400 units farther than Braum's (525 vs 125 attack range).

#### 3. Yasuo (net +1.20)

- **0.47** projectile block: Wind Wall blocks Twisted Fate's basic attacks, which are projectiles. Wind Wall lasts 4 s on a 17 s cooldown. (Yasuo W Wind Wall → Twisted Fate basic attacks)
- **0.43** projectile block: Wind Wall blocks Twisted Fate's Pick a Card, a projectile. Wind Wall for 4 s, long enough to use ahead of Pick a Card. (Yasuo W Wind Wall → Twisted Fate W Pick a Card)
- **0.35** interrupt: Last Breath's airborne interrupts Twisted Fate's Destiny (movement channel). Last Breath must land during the channel. (Yasuo R Last Breath → Twisted Fate R Destiny)
- Watch out: Twisted Fate's basic attacks reach 350 units farther than Yasuo's (525 vs 175 attack range).

#### 4. Lulu (net +0.93)

- **0.40** disarm: Whimsy disarms Twisted Fate for 2 s: no basic attacks. Disarm for 2 s on a 18 s cooldown. (Lulu W Whimsy → Twisted Fate basic attacks)
- **0.35** interrupt: Whimsy's polymorph interrupts Twisted Fate's Destiny (movement channel). Whimsy must land during the channel. (Lulu W Whimsy → Twisted Fate R Destiny)
- **0.35** interrupt: Wild Growth's airborne interrupts Twisted Fate's Destiny (movement channel). Wild Growth must land during the channel. (Lulu R Wild Growth → Twisted Fate R Destiny)

#### 5. K'Sante (net +0.85)

- **0.35** interrupt: All Out's airborne interrupts Twisted Fate's Destiny (movement channel). All Out must land during the channel. (K'Sante R All Out → Twisted Fate R Destiny)
- **0.35** interrupt: Ntofo Strikes's airborne interrupts Twisted Fate's Destiny (movement channel). Ntofo Strikes must land during the channel. (K'Sante Q Ntofo Strikes → Twisted Fate R Destiny)
- **0.35** interrupt: Path Maker's airborne interrupts Twisted Fate's Destiny (movement channel). Path Maker must land during the channel. (K'Sante W Path Maker → Twisted Fate R Destiny)
- Watch out: Twisted Fate's basic attacks reach 375 units farther than K'Sante's (525 vs 150 attack range).

#### 6. Heimerdinger (net +0.77)

- **0.35** interrupt: CH-2 Electron Storm Grenade's stun interrupts Twisted Fate's Destiny (movement channel). CH-2 Electron Storm Grenade must land during the channel. (Heimerdinger E CH-2 Electron Storm Grenade → Twisted Fate R Destiny)
- **0.35** interrupt: CH-3X Lightning Grenade's stun interrupts Twisted Fate's Destiny (movement channel). CH-3X Lightning Grenade must land during the channel. (Heimerdinger E CH-3X Lightning Grenade → Twisted Fate R Destiny)
- **0.07** cc immunity: H-28G Evolution Turret makes Heimerdinger immune to Twisted Fate's Pick a Card (slow). H-28G Evolution Turret lasts ? on a 20 s cooldown. (Heimerdinger Q H-28G Evolution Turret → Twisted Fate W Pick a Card)

#### 7. Anivia (net +0.74)

- **0.35** interrupt: Crystallize's airborne interrupts Twisted Fate's Destiny (movement channel). Crystallize must land during the channel. (Anivia W Crystallize → Twisted Fate R Destiny)
- **0.35** interrupt: Flash Frost's stun interrupts Twisted Fate's Destiny (movement channel). Flash Frost must land during the channel. (Anivia Q Flash Frost → Twisted Fate R Destiny)
- **0.04** range: Anivia's basic attacks reach 75 units farther than Twisted Fate's (600 vs 525 attack range). Twisted Fate closes the gap with Destiny. (Anivia basic attacks → Twisted Fate basic attacks)

#### 8. Teemo (net +0.72)

- **0.57** blind: Blinding Dart's blind makes Twisted Fate's basic attacks miss for 3 s. Blind for 3 s on a 7 s cooldown. (Teemo Q Blinding Dart → Twisted Fate basic attacks)
- **0.46** blind: Blinding Dart's blind makes Twisted Fate's Pick a Card, an empowered attack, miss. Blind for 3 s. (Teemo Q Blinding Dart → Twisted Fate W Pick a Card)
- Watch out: Destiny reveals Teemo through Guerrilla Warfare's stealth.

#### 9. Gnar (net +0.70)

- **0.35** interrupt: GNAR!'s airborne interrupts Twisted Fate's Destiny (movement channel). GNAR! must land during the channel. (Gnar R GNAR! → Twisted Fate R Destiny)
- **0.35** interrupt: Wallop's stun interrupts Twisted Fate's Destiny (movement channel). Wallop must land during the channel. (Gnar W Wallop → Twisted Fate R Destiny)

#### 10. Nami (net +0.70)

- **0.35** interrupt: Aqua Prison's suspension interrupts Twisted Fate's Destiny (movement channel). Aqua Prison must land during the channel. (Nami Q Aqua Prison → Twisted Fate R Destiny)
- **0.35** interrupt: Tidal Wave's airborne interrupts Twisted Fate's Destiny (movement channel). Tidal Wave must land during the channel. (Nami R Tidal Wave → Twisted Fate R Destiny)

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Rell | +1.50 | 1.75 | 0.25 |  |
| 2 | Braum | +1.26 | 1.69 | 0.43 | projectile block (Unbreakable), projectile block (Unbreakable) |
| 3 | Yasuo | +1.20 | 1.45 | 0.25 | projectile block (Wind Wall), projectile block (Wind Wall) |
| 4 | Lulu | +0.93 | 0.93 | 0.00 | disarm (Whimsy) |
| 5 | K'Sante | +0.85 | 1.05 | 0.20 |  |
| 6 | Heimerdinger | +0.77 | 0.77 | 0.00 |  |
| 7 | Anivia | +0.74 | 0.74 | 0.00 |  |
| 8 | Teemo | +0.72 | 0.80 | 0.08 | blind (Blinding Dart), blind (Blinding Dart) |
| 9 | Gnar | +0.70 | 0.70 | 0.00 |  |
| 10 | Nami | +0.70 | 0.70 | 0.00 |  |
| 11 | Renata Glasc | +0.70 | 0.70 | 0.00 |  |
| 12 | Viktor | +0.70 | 0.70 | 0.00 |  |
| 13 | Milio | +0.69 | 0.69 | 0.00 |  |
| 14 | Seraphine | +0.68 | 0.68 | 0.00 |  |
| 15 | Malzahar | +0.65 | 1.05 | 0.40 |  |
| 16 | Sejuani | +0.65 | 1.05 | 0.40 |  |
| 17 | Thresh | +0.65 | 0.70 | 0.05 |  |
| 18 | Zaahen | +0.64 | 0.89 | 0.25 |  |
| 19 | Kled | +0.64 | 0.79 | 0.15 |  |
| 20 | Nilah | +0.63 | 0.95 | 0.32 | attack dodge (Jubilant Veil) |
| 21 | Aurelion Sol | +0.60 | 0.70 | 0.10 |  |
| 22 | Camille | +0.58 | 0.79 | 0.21 |  |
| 23 | Taliyah | +0.55 | 1.03 | 0.48 |  |
| 24 | Rakan | +0.54 | 0.70 | 0.16 |  |
| 25 | Samira | +0.54 | 0.54 | 0.00 |  |
| 26 | Alistar | +0.52 | 0.95 | 0.43 |  |
| 27 | Fizz | +0.52 | 0.71 | 0.19 |  |
| 28 | Cassiopeia | +0.52 | 0.52 | 0.00 |  |
| 29 | Mel | +0.52 | 0.52 | 0.00 |  |
| 30 | Urgot | +0.51 | 0.70 | 0.19 |  |
| 31 | Yone | +0.51 | 0.70 | 0.19 |  |
| 32 | Bard | +0.51 | 0.51 | 0.00 |  |
| 33 | Lissandra | +0.51 | 0.51 | 0.00 |  |
| 34 | Tristana | +0.51 | 0.51 | 0.00 |  |
| 35 | Jax | +0.45 | 0.88 | 0.43 | attack dodge (Counter Strike), attack dodge (Counter Strike) |
| 36 | Udyr | +0.45 | 0.88 | 0.43 |  |
| 37 | Ornn | +0.45 | 0.70 | 0.25 |  |
| 38 | Kalista | +0.45 | 0.45 | 0.00 |  |
| 39 | Ashe | +0.42 | 0.42 | 0.00 |  |
| 40 | Sivir | +0.42 | 0.42 | 0.00 |  |
| 41 | Nocturne | +0.41 | 0.84 | 0.43 |  |
| 42 | Riven | +0.41 | 0.70 | 0.29 |  |
| 43 | Rek'Sai | +0.41 | 0.66 | 0.25 |  |
| 44 | Annie | +0.40 | 0.40 | 0.00 |  |
| 45 | Xin Zhao | +0.39 | 0.77 | 0.38 |  |
| 46 | Shen | +0.36 | 1.10 | 0.74 | attack block (Spirit's Refuge), attack block (Spirit's Refuge) |
| 47 | Rammus | +0.35 | 1.13 | 0.78 | attack reflect (Defensive Ball Curl) |
| 48 | Ahri | +0.35 | 0.35 | 0.00 |  |
| 49 | Azir | +0.35 | 0.35 | 0.00 |  |
| 50 | Brand | +0.35 | 0.35 | 0.00 |  |
| 51 | Draven | +0.35 | 0.35 | 0.00 |  |
| 52 | Elise | +0.35 | 0.35 | 0.00 |  |
| 53 | Hwei | +0.35 | 0.35 | 0.00 |  |
| 54 | Jayce | +0.35 | 0.35 | 0.00 |  |
| 55 | Kennen | +0.35 | 0.35 | 0.00 |  |
| 56 | Orianna | +0.35 | 0.35 | 0.00 |  |
| 57 | Sona | +0.35 | 0.35 | 0.00 |  |
| 58 | Soraka | +0.35 | 0.35 | 0.00 |  |
| 59 | Swain | +0.35 | 0.35 | 0.00 |  |
| 60 | Syndra | +0.35 | 0.35 | 0.00 |  |
| 61 | Veigar | +0.35 | 0.35 | 0.00 |  |
| 62 | Vex | +0.35 | 0.35 | 0.00 |  |
| 63 | Ziggs | +0.35 | 0.35 | 0.00 |  |
| 64 | Zilean | +0.35 | 0.35 | 0.00 |  |
| 65 | Zoe | +0.35 | 0.35 | 0.00 |  |
| 66 | Zyra | +0.35 | 0.35 | 0.00 |  |
| 67 | Xayah | +0.31 | 0.31 | 0.00 |  |
| 68 | Janna | +0.30 | 0.70 | 0.40 |  |
| 69 | Morgana | +0.28 | 0.44 | 0.16 |  |
| 70 | Amumu | +0.27 | 0.70 | 0.43 |  |
| 71 | Leona | +0.27 | 0.70 | 0.43 |  |
| 72 | Sett | +0.27 | 0.70 | 0.43 |  |
| 73 | Kayle | +0.25 | 0.25 | 0.00 |  |
| 74 | Maokai | +0.24 | 0.67 | 0.43 |  |
| 75 | Neeko | +0.24 | 0.35 | 0.11 |  |
| 76 | Fiddlesticks | +0.23 | 0.70 | 0.47 |  |
| 77 | Vayne | +0.21 | 0.35 | 0.14 |  |
| 78 | Malphite | +0.20 | 0.63 | 0.43 |  |
| 79 | Blitzcrank | +0.19 | 1.05 | 0.86 |  |
| 80 | Vladimir | +0.18 | 0.44 | 0.26 |  |
| 81 | Tahm Kench | +0.17 | 1.05 | 0.88 |  |
| 82 | Zac | +0.17 | 1.05 | 0.88 |  |
| 83 | Viego | +0.17 | 0.70 | 0.53 |  |
| 84 | Evelynn | +0.17 | 0.54 | 0.37 |  |
| 85 | Jarvan IV | +0.16 | 0.35 | 0.19 |  |
| 86 | Sylas | +0.16 | 0.35 | 0.19 |  |
| 87 | Galio | +0.15 | 1.01 | 0.86 |  |
| 88 | Pyke | +0.14 | 0.70 | 0.56 |  |
| 89 | Briar | +0.14 | 0.35 | 0.21 |  |
| 90 | Lillia | +0.14 | 0.35 | 0.21 |  |
| 91 | Quinn | +0.12 | 0.35 | 0.23 |  |
| 92 | Hecarim | +0.10 | 0.35 | 0.25 |  |
| 93 | Bel'Veth | +0.08 | 0.35 | 0.27 |  |
| 94 | Volibear | +0.08 | 0.35 | 0.27 |  |
| 95 | Gragas | +0.07 | 0.70 | 0.63 |  |
| 96 | Vel'Koz | +0.07 | 0.35 | 0.28 |  |
| 97 | Aphelios | +0.07 | 0.07 | 0.00 |  |
| 98 | Ambessa | +0.06 | 0.35 | 0.29 |  |
| 99 | Lee Sin | +0.06 | 0.35 | 0.29 |  |
| 100 | Shaco | +0.05 | 0.54 | 0.49 |  |
| 101 | Aurora | +0.03 | 0.18 | 0.15 |  |
| 102 | Xerath | +0.02 | 0.35 | 0.33 |  |
| 103 | Fiora | +0.01 | 0.41 | 0.40 |  |
| 104 | Irelia | 0.00 | 0.35 | 0.35 |  |
| 105 | Corki | 0.00 | 0.00 | 0.00 |  |
| 106 | Ezreal | 0.00 | 0.00 | 0.00 |  |
| 107 | Jinx | 0.00 | 0.00 | 0.00 |  |
| 108 | Karma | 0.00 | 0.00 | 0.00 |  |
| 109 | Kindred | 0.00 | 0.00 | 0.00 |  |
| 110 | Kog'Maw | 0.00 | 0.00 | 0.00 |  |
| 111 | Lux | 0.00 | 0.00 | 0.00 |  |
| 112 | Nidalee | 0.00 | 0.00 | 0.00 |  |
| 113 | Smolder | 0.00 | 0.00 | 0.00 |  |
| 114 | Yunara | 0.00 | 0.00 | 0.00 |  |
| 115 | Zeri | 0.00 | 0.00 | 0.00 |  |
| 116 | Aatrox | -0.03 | 0.35 | 0.38 |  |
| 117 | Nautilus | -0.03 | 0.35 | 0.38 |  |
| 118 | Diana | -0.05 | 0.35 | 0.40 |  |
| 119 | Kassadin | -0.05 | 0.35 | 0.40 |  |
| 120 | Shyvana | -0.05 | 0.35 | 0.40 |  |
| 121 | Senna | -0.05 | 0.06 | 0.11 |  |
| 122 | Sion | -0.07 | 0.86 | 0.93 |  |
| 123 | Graves | -0.07 | 0.00 | 0.07 |  |
| 124 | Renekton | -0.08 | 0.35 | 0.43 |  |
| 125 | LeBlanc | -0.08 | 0.00 | 0.08 |  |
| 126 | Vi | -0.09 | 0.70 | 0.79 |  |
| 127 | Wukong | -0.10 | 0.35 | 0.45 |  |
| 128 | Zed | -0.11 | 0.18 | 0.29 |  |
| 129 | Kai'Sa | -0.11 | 0.00 | 0.11 |  |
| 130 | Twitch | -0.11 | 0.00 | 0.11 |  |
| 131 | Varus | -0.11 | 0.00 | 0.11 |  |
| 132 | Yuumi | -0.12 | 0.42 | 0.54 |  |
| 133 | Qiyana | -0.12 | 0.33 | 0.45 |  |
| 134 | Gwen | -0.15 | 0.25 | 0.40 |  |
| 135 | Ivern | -0.15 | 0.00 | 0.15 |  |
| 136 | Cho'Gath | -0.16 | 0.70 | 0.86 |  |
| 137 | Garen | -0.16 | 0.59 | 0.75 |  |
| 138 | Kayn | -0.16 | 0.54 | 0.70 |  |
| 139 | Caitlyn | -0.17 | 0.11 | 0.28 |  |
| 140 | Warwick | -0.19 | 0.80 | 0.99 |  |
| 141 | Master Yi | -0.25 | 0.36 | 0.61 |  |
| 142 | Poppy | -0.28 | 0.35 | 0.63 |  |
| 143 | Jhin | -0.28 | 0.00 | 0.28 |  |
| 144 | Lucian | -0.28 | 0.00 | 0.28 |  |
| 145 | Miss Fortune | -0.28 | 0.00 | 0.28 |  |
| 146 | Ekko | -0.29 | 0.00 | 0.29 |  |
| 147 | Mordekaiser | -0.30 | 0.45 | 0.75 |  |
| 148 | Singed | -0.34 | 0.52 | 0.86 |  |
| 149 | Ryze | -0.35 | 0.00 | 0.35 |  |
| 150 | Skarner | -0.37 | 0.44 | 0.81 |  |
| 151 | Tryndamere | -0.38 | 0.00 | 0.38 |  |
| 152 | Darius | -0.40 | 0.35 | 0.75 |  |
| 153 | Trundle | -0.40 | 0.35 | 0.75 |  |
| 154 | Yorick | -0.40 | 0.35 | 0.75 |  |
| 155 | Akali | -0.40 | 0.00 | 0.40 |  |
| 156 | Akshan | -0.42 | 0.00 | 0.42 |  |
| 157 | Nasus | -0.43 | 0.43 | 0.86 | attack speed slow (Wither) |
| 158 | Illaoi | -0.43 | 0.00 | 0.43 |  |
| 159 | Locke | -0.43 | 0.00 | 0.43 |  |
| 160 | Talon | -0.43 | 0.00 | 0.43 |  |
| 161 | Karthus | -0.44 | 0.00 | 0.44 |  |
| 162 | Taric | -0.46 | 0.35 | 0.81 |  |
| 163 | Gangplank | -0.49 | 0.37 | 0.86 |  |
| 164 | Olaf | -0.55 | 0.31 | 0.86 |  |
| 165 | Pantheon | -0.55 | 0.21 | 0.76 |  |
| 166 | Rengar | -0.57 | 0.43 | 1.00 |  |
| 167 | Kha'Zix | -0.64 | 0.00 | 0.64 |  |
| 168 | Naafiri | -0.66 | 0.00 | 0.66 |  |
| 169 | Katarina | -0.71 | 0.00 | 0.71 |  |
| 170 | Dr. Mundo | -0.86 | 0.00 | 0.86 |  |
| 171 | Rumble | -0.86 | 0.00 | 0.86 |  |
| 172 | Nunu & Willump | -0.91 | 0.44 | 1.35 |  |

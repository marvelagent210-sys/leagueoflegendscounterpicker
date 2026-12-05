# Counters to Zac (patch 26.23)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Zac: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Zac wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Zac --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Fiora | +0.91 | +1.00 | +1.00 | +1.00 | +0.56 | – | +0.71 |
| 2 | Nasus | +0.88 | +1.00 | +1.00 | +1.00 | +0.40 | – | +0.69 |
| 3 | Yorick | +0.88 | +1.00 | +1.00 | +1.00 | +0.34 | – | +0.88 |
| 4 | Vayne | +0.88 | +1.00 | +1.00 | +1.00 | +0.38 | +1.00 | +0.50 |
| 5 | Nilah | +0.86 | +1.00 | +1.00 | +1.00 | +0.56 | – | −0.21 |
| 6 | Kayle | +0.85 | +1.00 | +1.00 | +1.00 | +0.20 | +1.00 | +0.38 |
| 7 | Zeri | +0.84 | +1.00 | +1.00 | +1.00 | +0.10 | +1.00 | +0.42 |
| 8 | Corki | +0.84 | +1.00 | +1.00 | +1.00 | +0.27 | +1.00 | −0.10 |
| 9 | Quinn | +0.83 | +1.00 | +1.00 | +1.00 | +0.21 | +0.98 | +0.05 |
| 10 | Trundle | +0.83 | +1.00 | +1.00 | +1.00 | +0.04 | – | +0.85 |
| 11 | Ashe | +0.82 | +1.00 | +1.00 | +1.00 | +0.00 | +1.00 | +0.44 |
| 12 | Aphelios | +0.82 | +1.00 | +1.00 | +1.00 | +0.20 | +1.00 | −0.15 |
| 13 | Shyvana | +0.82 | +1.00 | +1.00 | +1.00 | +0.18 | – | +0.21 |
| 14 | Twisted Fate | +0.82 | +1.00 | +1.00 | +0.97 | +0.18 | +1.00 | −0.06 |
| 15 | Darius | +0.82 | +1.00 | +1.00 | +1.00 | +0.21 | – | +0.10 |
| 16 | Warwick | +0.81 | +1.00 | +1.00 | +1.00 | +0.22 | – | −0.03 |
| 17 | Zaahen | +0.81 | +1.00 | +1.00 | +1.00 | +0.16 | – | +0.05 |
| 18 | Wukong | +0.81 | +1.00 | +1.00 | +1.00 | +0.18 | – | −0.03 |
| 19 | Udyr | +0.81 | +1.00 | +1.00 | +1.00 | +0.15 | – | +0.04 |
| 20 | Yone | +0.80 | +1.00 | +1.00 | +1.00 | +0.20 | – | −0.13 |
| 21 | Nocturne | +0.80 | +1.00 | +1.00 | +1.00 | +0.02 | – | +0.37 |
| 22 | Olaf | +0.80 | +1.00 | +1.00 | +1.00 | +0.10 | – | +0.12 |
| 23 | Yasuo | +0.79 | +1.00 | +1.00 | +1.00 | +0.10 | – | +0.00 |
| 24 | Bel'Veth | +0.79 | +1.00 | +1.00 | +1.00 | +0.07 | – | +0.01 |
| 25 | Jax | +0.78 | +1.00 | +1.00 | +1.00 | +0.01 | – | +0.07 |
| 26 | Camille | +0.78 | +1.00 | +1.00 | +1.00 | +0.01 | – | +0.07 |
| 27 | Aatrox | +0.78 | +1.00 | +1.00 | +1.00 | +0.10 | – | −0.23 |
| 28 | Viego | +0.78 | +1.00 | +1.00 | +1.00 | +0.05 | – | −0.19 |
| 29 | Taric | +0.77 | +0.88 | +1.00 | +0.96 | +0.20 | – | +0.06 |
| 30 | Gwen | +0.76 | +1.00 | +0.72 | +0.96 | +0.43 | – | −0.02 |
| 31 | Xin Zhao | +0.76 | +1.00 | +1.00 | +1.00 | −0.02 | – | −0.23 |
| 32 | Teemo | +0.76 | +0.91 | +1.00 | +0.79 | +0.15 | +0.91 | +0.18 |
| 33 | Briar | +0.75 | +0.87 | +0.87 | +1.00 | +0.13 | – | +0.52 |
| 34 | Smolder | +0.75 | +1.00 | +1.00 | +1.00 | −0.03 | +0.31 | +0.39 |
| 35 | Volibear | +0.72 | +0.78 | +1.00 | +0.78 | +0.22 | – | +0.26 |
| 36 | Yunara | +0.66 | +0.78 | +0.72 | +0.97 | −0.04 | +0.98 | −0.06 |
| 37 | Poppy | +0.58 | +0.59 | +0.49 | +1.00 | +0.28 | – | +0.21 |
| 38 | Sivir | +0.55 | +0.85 | +0.19 | +1.00 | −0.13 | +0.99 | +0.18 |
| 39 | K'Sante | +0.55 | +0.00 | +1.00 | +1.00 | +0.27 | – | +0.01 |
| 40 | Ambessa | +0.52 | +0.54 | +0.75 | +0.54 | +0.20 | – | +0.12 |
| 41 | Xayah | +0.50 | +0.74 | +0.10 | +1.00 | −0.07 | +0.76 | +0.42 |
| 42 | Lulu | +0.49 | +0.92 | −0.25 | +0.97 | +0.12 | +0.96 | +0.33 |
| 43 | Rakan | +0.48 | +0.85 | +0.25 | +0.62 | +0.01 | +0.70 | +0.20 |
| 44 | Neeko | +0.48 | +0.01 | +1.00 | +0.52 | +0.22 | +0.78 | +0.18 |
| 45 | Milio | +0.46 | +0.27 | +0.24 | +1.00 | +0.20 | +1.00 | +0.12 |
| 46 | Graves | +0.46 | +1.00 | +1.00 | −0.80 | +0.17 | +0.99 | −0.13 |
| 47 | Ivern | +0.45 | +0.91 | +0.44 | +0.35 | +0.17 | +0.16 | −0.03 |
| 48 | Cho'Gath | +0.44 | −0.37 | +0.98 | +1.00 | +0.14 | – | +0.39 |
| 49 | Kled | +0.29 | +0.05 | +0.05 | +1.00 | +0.20 | – | +0.02 |
| 50 | Lucian | +0.28 | +0.96 | −0.14 | +0.13 | +0.17 | +0.26 | −0.07 |
| 51 | Elise | +0.26 | +1.00 | +1.00 | −0.84 | +0.13 | −1.00 | +0.24 |
| 52 | Singed | +0.21 | +0.20 | +0.25 | +0.18 | +0.21 | – | +0.21 |
| 53 | Hwei | +0.19 | +0.21 | +0.21 | +0.07 | +0.20 | +0.17 | +0.46 |
| 54 | Morgana | +0.19 | +0.48 | +0.15 | −0.14 | +0.26 | +0.04 | +0.27 |
| 55 | Varus | +0.15 | +0.83 | +0.83 | −1.00 | +0.03 | −1.00 | +0.58 |
| 56 | Rengar | +0.14 | −0.11 | +1.00 | −0.80 | +0.30 | – | +0.42 |
| 57 | Lillia | +0.14 | +0.06 | +0.06 | −0.02 | −0.08 | +1.00 | +0.54 |
| 58 | Kalista | +0.14 | −0.51 | −0.03 | +0.78 | +0.16 | +1.00 | −0.04 |
| 59 | Bard | +0.12 | +0.05 | +0.17 | +0.06 | +0.20 | +0.09 | +0.37 |
| 60 | Senna | +0.09 | +0.12 | +0.12 | +0.02 | −0.07 | +0.15 | +0.34 |
| 61 | Kog'Maw | +0.06 | −0.36 | −0.36 | +0.68 | +0.07 | +0.57 | +0.69 |
| 62 | Jayce | +0.05 | +1.00 | −0.97 | +0.02 | +0.20 | – | +0.17 |
| 63 | Karma | +0.04 | +0.08 | −0.06 | −0.04 | +0.03 | +0.14 | +0.47 |
| 64 | Maokai | +0.04 | −0.05 | −0.01 | +0.03 | +0.27 | – | +0.01 |
| 65 | Tristana | +0.03 | +0.23 | +0.23 | −0.93 | −0.09 | +1.00 | +0.34 |
| 66 | Gnar | −0.00 | +0.10 | +0.18 | −0.73 | +0.06 | +0.41 | +0.54 |
| 67 | Swain | −0.01 | −0.02 | −0.02 | −0.13 | +0.11 | −0.02 | +0.15 |
| 68 | Lux | −0.02 | −0.10 | −0.10 | −0.03 | +0.22 | −0.05 | +0.15 |
| 69 | Zoe | −0.03 | +0.12 | −0.28 | −0.07 | +0.05 | +0.12 | +0.15 |
| 70 | Nami | −0.03 | −0.12 | −0.12 | +0.09 | −0.12 | +0.11 | +0.30 |
| 71 | Lee Sin | −0.07 | −0.30 | +0.03 | −0.09 | +0.12 | – | +0.00 |
| 72 | Soraka | −0.12 | −0.01 | −0.40 | −0.15 | +0.09 | +0.04 | −0.03 |
| 73 | Jarvan IV | −0.14 | −0.92 | +1.00 | −0.92 | +0.18 | – | +0.19 |
| 74 | Riven | −0.14 | −0.99 | +1.00 | −0.94 | +0.34 | – | +0.16 |
| 75 | Dr. Mundo | −0.14 | −0.12 | −0.27 | −0.17 | +0.01 | – | +0.03 |
| 76 | Tahm Kench | −0.17 | −0.25 | −0.25 | −0.24 | +0.21 | – | −0.18 |
| 77 | Ezreal | −0.18 | +0.06 | +0.06 | −0.96 | +0.09 | −0.22 | −0.05 |
| 78 | Syndra | −0.20 | −0.30 | −1.00 | +0.26 | +0.18 | +0.17 | +0.57 |
| 79 | Kindred | −0.21 | −0.24 | −1.00 | +0.82 | +0.25 | −1.00 | +0.05 |
| 80 | Vex | −0.21 | −0.24 | −0.24 | −0.42 | −0.02 | −0.08 | +0.21 |
| 81 | Anivia | −0.22 | −0.27 | −0.28 | −0.39 | +0.02 | −0.24 | +0.34 |
| 82 | Zilean | −0.24 | −0.51 | −0.01 | −0.67 | +0.08 | +0.07 | +0.15 |
| 83 | Master Yi | −0.28 | −0.93 | +0.91 | −0.93 | −0.07 | −0.86 | +0.20 |
| 84 | Karthus | −0.32 | −0.35 | −0.35 | −0.46 | −0.08 | −0.40 | +0.12 |
| 85 | Malzahar | −0.33 | −0.20 | −0.56 | −0.64 | +0.07 | −0.29 | +0.07 |
| 86 | Janna | −0.34 | +0.01 | −0.82 | −1.00 | +0.21 | +0.11 | +0.34 |
| 87 | Mel | −0.35 | −0.33 | −1.00 | −0.14 | +0.20 | −0.20 | +0.05 |
| 88 | Annie | −0.37 | −1.00 | +0.16 | −0.55 | +0.19 | −0.94 | +0.28 |
| 89 | Zyra | −0.39 | −0.34 | −0.33 | −0.99 | +0.19 | −0.57 | +0.08 |
| 90 | Kai'Sa | −0.39 | −0.53 | −0.53 | −0.97 | −0.09 | +0.87 | −0.14 |
| 91 | Sion | −0.44 | −0.52 | −0.52 | −0.95 | +0.38 | – | +0.00 |
| 92 | Braum | −0.47 | −0.05 | −0.98 | −0.97 | +0.12 | – | +0.17 |
| 93 | Viktor | −0.47 | −0.95 | −0.93 | −0.12 | −0.08 | +0.24 | +0.18 |
| 94 | Ornn | −0.47 | −1.00 | −0.13 | −1.00 | +0.36 | – | +0.04 |
| 95 | Draven | −0.47 | −0.20 | −1.00 | −1.00 | +0.14 | −0.12 | +0.34 |
| 96 | Seraphine | −0.48 | −0.43 | −0.35 | −1.00 | +0.04 | −1.00 | +0.26 |
| 97 | Veigar | −0.49 | −0.44 | −0.43 | −0.99 | +0.07 | −0.99 | +0.28 |
| 98 | Ahri | −0.49 | −0.30 | −1.00 | −0.99 | +0.16 | −0.09 | +0.31 |
| 99 | Fiddlesticks | −0.50 | −1.00 | +0.06 | −1.00 | +0.21 | −1.00 | +0.13 |
| 100 | Thresh | −0.50 | −0.77 | −0.38 | −1.00 | +0.27 | −0.50 | +0.05 |
| 101 | Gangplank | −0.53 | −0.97 | −0.97 | −0.09 | +0.08 | – | +0.34 |
| 102 | Sona | −0.55 | −0.73 | −1.00 | −0.15 | −0.07 | −1.00 | +0.34 |
| 103 | Aurora | −0.56 | −0.19 | −0.90 | −1.00 | −0.06 | −1.00 | +0.30 |
| 104 | Rek'Sai | −0.57 | −0.68 | −0.77 | −0.68 | −0.06 | – | −0.15 |
| 105 | Tryndamere | −0.58 | −0.80 | −0.66 | −0.80 | −0.01 | – | +0.02 |
| 106 | Leona | −0.60 | −0.71 | −0.71 | −1.00 | +0.02 | – | +0.25 |
| 107 | Illaoi | −0.60 | −1.00 | −0.62 | −0.72 | +0.06 | – | −0.09 |
| 108 | Vel'Koz | −0.61 | −1.00 | −1.00 | −0.44 | −0.04 | −0.28 | +0.16 |
| 109 | Heimerdinger | −0.63 | −0.99 | −0.50 | −0.97 | +0.17 | −1.00 | +0.28 |
| 110 | Rell | −0.63 | −1.00 | −0.77 | −1.00 | +0.14 | +0.02 | −0.15 |
| 111 | Alistar | −0.63 | −0.82 | −1.00 | −0.82 | +0.27 | – | +0.17 |
| 112 | Jinx | −0.65 | −1.00 | −1.00 | −0.19 | −0.08 | −1.00 | +0.06 |
| 113 | Lissandra | −0.67 | −1.00 | −1.00 | −1.00 | +0.17 | −0.10 | +0.31 |
| 114 | Rammus | −0.68 | −0.95 | −0.84 | −0.99 | +0.16 | – | +0.18 |
| 115 | Caitlyn | −0.69 | −0.87 | −0.87 | −0.97 | +0.25 | −0.95 | −0.13 |
| 116 | Gragas | −0.71 | −1.00 | −1.00 | −1.00 | +0.31 | – | +0.37 |
| 117 | LeBlanc | −0.71 | −1.00 | −1.00 | −1.00 | −0.00 | −0.24 | +0.28 |
| 118 | Kassadin | −0.71 | −1.00 | −1.00 | −1.00 | +0.22 | – | +0.49 |
| 119 | Evelynn | −0.72 | −1.00 | −1.00 | −1.00 | +0.35 | – | +0.04 |
| 120 | Irelia | −0.72 | −0.98 | −0.96 | −0.96 | +0.09 | – | +0.39 |
| 121 | Kayn | −0.72 | −1.00 | −0.92 | −1.00 | +0.08 | – | +0.35 |
| 122 | Sylas | −0.74 | −1.00 | −1.00 | −1.00 | +0.12 | – | +0.30 |
| 123 | Aurelion Sol | −0.74 | −1.00 | −1.00 | −1.00 | −0.09 | −0.31 | +0.03 |
| 124 | Mordekaiser | −0.75 | −0.99 | −1.00 | −1.00 | +0.12 | – | +0.22 |
| 125 | Hecarim | −0.75 | −1.00 | −1.00 | −1.00 | +0.13 | – | +0.15 |
| 126 | Shen | −0.75 | −1.00 | −1.00 | −1.00 | +0.20 | – | −0.07 |
| 127 | Amumu | −0.75 | −1.00 | −1.00 | −1.00 | +0.12 | – | +0.17 |
| 128 | Orianna | −0.75 | −1.00 | −1.00 | −0.86 | +0.05 | −1.00 | +0.28 |
| 129 | Ziggs | −0.75 | −1.00 | −0.88 | −1.00 | +0.09 | −1.00 | +0.11 |
| 130 | Xerath | −0.75 | −1.00 | −1.00 | −1.00 | +0.18 | −1.00 | +0.41 |
| 131 | Galio | −0.76 | −1.00 | −1.00 | −1.00 | +0.15 | – | −0.06 |
| 132 | Pantheon | −0.76 | −1.00 | −1.00 | −0.89 | +0.07 | – | −0.25 |
| 133 | Brand | −0.76 | −0.93 | −0.94 | −0.93 | −0.06 | −0.91 | −0.00 |
| 134 | Rumble | −0.76 | −1.00 | −1.00 | −1.00 | +0.07 | – | +0.17 |
| 135 | Zed | −0.76 | −1.00 | −1.00 | −1.00 | +0.07 | – | +0.15 |
| 136 | Malphite | −0.76 | −1.00 | −1.00 | −1.00 | +0.06 | – | +0.19 |
| 137 | Sett | −0.76 | −1.00 | −1.00 | −1.00 | +0.14 | – | −0.10 |
| 138 | Vi | −0.76 | −1.00 | −0.98 | −1.00 | +0.11 | – | −0.10 |
| 139 | Blitzcrank | −0.76 | −1.00 | −1.00 | −1.00 | +0.27 | −1.00 | −0.04 |
| 140 | Nautilus | −0.77 | −1.00 | −1.00 | −1.00 | +0.17 | −1.00 | +0.18 |
| 141 | Garen | −0.77 | −1.00 | −0.99 | −1.00 | +0.09 | – | −0.16 |
| 142 | Fizz | −0.77 | −1.00 | −1.00 | −1.00 | −0.00 | – | +0.14 |
| 143 | Naafiri | −0.77 | −1.00 | −1.00 | −1.00 | +0.11 | – | −0.23 |
| 144 | Diana | −0.77 | −1.00 | −1.00 | −1.00 | +0.05 | – | −0.07 |
| 145 | Taliyah | −0.77 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | +0.31 |
| 146 | Nunu & Willump | −0.78 | −1.00 | −1.00 | −1.00 | +0.08 | – | −0.21 |
| 147 | Renata Glasc | −0.78 | −1.00 | −1.00 | −1.00 | +0.14 | −1.00 | +0.04 |
| 148 | Jhin | −0.78 | −1.00 | −1.00 | −0.87 | −0.01 | −0.99 | −0.09 |
| 149 | Samira | −0.78 | −1.00 | −0.98 | −1.00 | +0.13 | −1.00 | −0.05 |
| 150 | Sejuani | −0.78 | −1.00 | −1.00 | −1.00 | −0.06 | – | +0.12 |
| 151 | Akshan | −0.79 | −1.00 | −1.00 | −1.00 | +0.10 | −1.00 | −0.02 |
| 152 | Shaco | −0.79 | −1.00 | −1.00 | −1.00 | +0.02 | – | −0.23 |
| 153 | Twitch | −0.79 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | +0.16 |
| 154 | Akali | −0.79 | −1.00 | −1.00 | −1.00 | −0.13 | – | +0.18 |
| 155 | Locke | −0.79 | −1.00 | −1.00 | −1.00 | −0.08 | – | +0.03 |
| 156 | Cassiopeia | −0.79 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | +0.44 |
| 157 | Katarina | −0.79 | −1.00 | −1.00 | −1.00 | −0.07 | – | −0.04 |
| 158 | Kennen | −0.79 | −1.00 | −0.99 | −0.97 | −0.07 | −1.00 | +0.20 |
| 159 | Azir | −0.79 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | −0.03 |
| 160 | Kha'Zix | −0.80 | −1.00 | −1.00 | −1.00 | −0.15 | – | +0.12 |
| 161 | Qiyana | −0.80 | −1.00 | −1.00 | −1.00 | −0.15 | – | +0.12 |
| 162 | Urgot | −0.80 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | −0.17 |
| 163 | Renekton | −0.80 | −1.00 | −1.00 | −0.99 | −0.11 | – | −0.17 |
| 164 | Miss Fortune | −0.80 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | +0.16 |
| 165 | Ekko | −0.81 | −1.00 | −1.00 | −1.00 | −0.16 | – | −0.03 |
| 166 | Talon | −0.81 | −1.00 | −1.00 | −1.00 | −0.10 | – | −0.21 |
| 167 | Skarner | −0.81 | −1.00 | −1.00 | −1.00 | −0.12 | – | −0.19 |
| 168 | Pyke | −0.81 | −1.00 | −1.00 | −1.00 | −0.10 | – | −0.28 |
| 169 | Yuumi | −0.82 | −1.00 | −1.00 | −1.00 | −0.09 | −1.00 | −0.09 |
| 170 | Ryze | −0.82 | −1.00 | −1.00 | −1.00 | −0.13 | −1.00 | −0.06 |
| 171 | Nidalee | −0.83 | −1.00 | −1.00 | −1.00 | −0.18 | −1.00 | −0.08 |
| 172 | Vladimir | −0.86 | −1.00 | −1.00 | −1.00 | −0.37 | −1.00 | −0.12 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Zac's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Zac's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Zac` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Maokai (net +2.00)

- **0.94** untargetable: Twisted Advance makes Maokai untargetable, dodging Zac's Elastic Slingshot. Untargetable for 1.4 s; Elastic Slingshot takes 1.33 s to land, enough to react. (Maokai W Twisted Advance → Zac E Elastic Slingshot)
- **0.80** untargetable: Twisted Advance makes Maokai untargetable, dodging Zac's Let's Bounce!. Untargetable for 1.4 s; Let's Bounce! takes 0.3 s to land, enough to react. (Maokai W Twisted Advance → Zac R Let's Bounce!)
- **0.62** untargetable: Twisted Advance makes Maokai untargetable, dodging Zac's Stretching Strikes. Untargetable for 1.4 s; Stretching Strikes takes 0.62 s to land, enough to react. (Maokai W Twisted Advance → Zac Q Stretching Strikes)

#### 2. Nocturne (net +1.73)

- **0.85** spell shield: Shroud of Darkness's spell shield blocks Zac's Elastic Slingshot. Spell shield for 1.5 s, long enough to use ahead of Elastic Slingshot. A spell shield blocks only the first enemy ability that reaches it. (Nocturne W Shroud of Darkness → Zac E Elastic Slingshot)
- **0.45** interrupt: Unspeakable Horror's fear interrupts Zac's Elastic Slingshot (movement channel). Unspeakable Horror must land during the channel. (Nocturne E Unspeakable Horror → Zac E Elastic Slingshot)
- **0.40** spell shield: Shroud of Darkness's spell shield blocks part of Zac's Let's Bounce!. Spell shield for 1.5 s, long enough to use ahead of Let's Bounce!. A spell shield blocks only the first enemy ability that reaches it. Spell shield only blocks a single instance of damage. (Nocturne W Shroud of Darkness → Zac R Let's Bounce!)

#### 3. Zaahen (net +1.65)

- **0.80** cc immunity: Grim Deliverance makes Zaahen immune to Zac's Let's Bounce! (airborne, slow). Immune for ?; Let's Bounce! takes 0.3 s to land, enough to react. (Zaahen R Grim Deliverance → Zac R Let's Bounce!)
- **0.50** interrupt: The Darkin Glaive's airborne interrupts Zac's Elastic Slingshot (movement channel). The Darkin Glaive must land during the channel. (Zaahen Q The Darkin Glaive → Zac E Elastic Slingshot)
- **0.47** cc immunity: Grim Deliverance makes Zaahen immune to Zac's Elastic Slingshot (airborne, stun). Immune for ?; Elastic Slingshot takes 1.33 s to land, enough to react. (Zaahen R Grim Deliverance → Zac E Elastic Slingshot)
- Watch out: Stretching Strikes's knockdown can stop Zaahen's Aureate Rush mid-dash.

#### 4. Udyr (net +1.64)

- **1.00** cc immunity: Blazing Stampede makes Udyr immune to Zac's Elastic Slingshot (airborne, stun). Immune for 1.5 s, long enough to use ahead of Elastic Slingshot. (Udyr E Blazing Stampede → Zac E Elastic Slingshot)
- **0.80** cc immunity: Blazing Stampede makes Udyr immune to Zac's Let's Bounce! (airborne, slow). Immune for 1.5 s, long enough to use ahead of Let's Bounce!. (Udyr E Blazing Stampede → Zac R Let's Bounce!)
- **0.70** cc immunity: Blazing Stampede makes Udyr immune to Zac's Stretching Strikes (airborne, knockdown, slow, root, stun). Immune for 1.5 s, long enough to use ahead of Stretching Strikes. (Udyr E Blazing Stampede → Zac Q Stretching Strikes)

#### 5. Rell (net +1.51)

- **0.50** interrupt: Shattering Strike's stun interrupts Zac's Elastic Slingshot (movement channel). Shattering Strike must land during the channel. (Rell Q Shattering Strike → Zac E Elastic Slingshot)
- **0.47** interrupt: Ferromancy: Crash Down's airborne interrupts Zac's Elastic Slingshot (movement channel). Ferromancy: Crash Down must land during the channel. (Rell W Ferromancy: Crash Down → Zac E Elastic Slingshot)
- **0.47** interrupt: Ferromancy: Mount Up's airborne interrupts Zac's Elastic Slingshot (movement channel). Ferromancy: Mount Up must land during the channel. (Rell W Ferromancy: Mount Up → Zac E Elastic Slingshot)
- Watch out: Stretching Strikes's knockdown can stop Rell's Ferromancy: Crash Down mid-dash.

#### 6. Morgana (net +1.45)

- **0.80** cc immunity: Black Shield makes Morgana immune to Zac's Let's Bounce! (airborne, slow). Immune for 5 s, long enough to use ahead of Let's Bounce!. (Morgana E Black Shield → Zac R Let's Bounce!)
- **0.74** cc immunity: Black Shield makes Morgana immune to Zac's Elastic Slingshot (airborne, stun). Immune for 5 s, long enough to use ahead of Elastic Slingshot. (Morgana E Black Shield → Zac E Elastic Slingshot)
- **0.49** cc immunity: Black Shield makes Morgana immune to Zac's Stretching Strikes (airborne, knockdown, slow, root, stun). Immune for 5 s, long enough to use ahead of Stretching Strikes. (Morgana E Black Shield → Zac Q Stretching Strikes)

#### 7. Alistar (net +1.43)

- **0.64** cleanse: Unbreakable Will cleanses Zac's Let's Bounce! (airborne, slow) after it lands. 80 s cooldown; usable while crowd controlled. (Alistar R Unbreakable Will → Zac R Let's Bounce!)
- **0.47** interrupt: Pulverize's airborne interrupts Zac's Elastic Slingshot (movement channel). Pulverize must land during the channel. (Alistar Q Pulverize → Zac E Elastic Slingshot)
- **0.47** interrupt: Trample's stun interrupts Zac's Elastic Slingshot (movement channel). Trample must land during the channel. (Alistar E Trample → Zac E Elastic Slingshot)
- Watch out: Stretching Strikes's knockdown can stop Alistar's Headbutt mid-dash.

#### 8. Milio (net +1.39)

- **0.47** interrupt: Ultra Mega Fire Kick's airborne interrupts Zac's Elastic Slingshot (movement channel). Ultra Mega Fire Kick must land during the channel. (Milio Q Ultra Mega Fire Kick → Zac E Elastic Slingshot)
- **0.35** cleanse: Breath of Life cleanses Zac's Elastic Slingshot (stun) after it lands. 130 s cooldown; usable while crowd controlled. Doesn't remove airborne. (Milio R Breath of Life → Zac E Elastic Slingshot)
- **0.34** range: Milio's basic attacks reach 350 units farther than Zac's (525 vs 175 attack range). Zac closes the gap with Elastic Slingshot. (Milio basic attacks → Zac basic attacks)

#### 9. Xayah (net +1.39)

- **0.75** untargetable: Featherstorm makes Xayah untargetable, dodging Zac's Let's Bounce!. Untargetable for 1.5 s, long enough to use ahead of Let's Bounce!. (Xayah R Featherstorm → Zac R Let's Bounce!)
- **0.45** untargetable: Featherstorm makes Xayah untargetable, dodging Zac's Elastic Slingshot. Untargetable for 1.5 s, long enough to use ahead of Elastic Slingshot. (Xayah R Featherstorm → Zac E Elastic Slingshot)
- **0.34** range: Xayah's basic attacks reach 350 units farther than Zac's (525 vs 175 attack range). Zac closes the gap with Elastic Slingshot. (Xayah basic attacks → Zac basic attacks)

#### 10. Lissandra (net +1.37)

- **0.80** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Zac's Let's Bounce!. Untargetable for 2.5 s, long enough to use ahead of Let's Bounce!. (Lissandra R Frozen Tomb → Zac R Let's Bounce!)
- **0.47** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Zac's Elastic Slingshot. Untargetable for 2.5 s, long enough to use ahead of Elastic Slingshot. (Lissandra R Frozen Tomb → Zac E Elastic Slingshot)
- **0.32** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Zac's Stretching Strikes. Untargetable for 2.5 s, long enough to use ahead of Stretching Strikes. (Lissandra R Frozen Tomb → Zac Q Stretching Strikes)

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Maokai | +2.00 | 2.00 | 0.00 |  |
| 2 | Nocturne | +1.73 | 1.73 | 0.00 |  |
| 3 | Zaahen | +1.65 | 2.05 | 0.40 |  |
| 4 | Udyr | +1.64 | 1.64 | 0.00 |  |
| 5 | Rell | +1.51 | 2.14 | 0.63 |  |
| 6 | Morgana | +1.45 | 1.45 | 0.00 |  |
| 7 | Alistar | +1.43 | 1.83 | 0.40 |  |
| 8 | Milio | +1.39 | 1.39 | 0.00 |  |
| 9 | Xayah | +1.39 | 1.39 | 0.00 |  |
| 10 | Lissandra | +1.37 | 1.37 | 0.00 |  |
| 11 | Sivir | +1.37 | 1.37 | 0.00 |  |
| 12 | Shaco | +1.30 | 1.50 | 0.20 |  |
| 13 | Sion | +1.29 | 1.66 | 0.37 |  |
| 14 | Fizz | +1.24 | 1.81 | 0.57 |  |
| 15 | Rek'Sai | +1.23 | 1.63 | 0.40 |  |
| 16 | Vladimir | +1.22 | 1.44 | 0.22 |  |
| 17 | Blitzcrank | +1.21 | 1.21 | 0.00 |  |
| 18 | Heimerdinger | +1.21 | 1.21 | 0.00 |  |
| 19 | Singed | +1.17 | 1.17 | 0.00 | grounding (Mega Adhesive) |
| 20 | Bard | +1.15 | 1.45 | 0.30 |  |
| 21 | Fiora | +1.14 | 1.48 | 0.34 |  |
| 22 | Evelynn | +1.13 | 1.57 | 0.44 |  |
| 23 | Viktor | +1.13 | 1.13 | 0.00 | dash stop (Gravity Field) |
| 24 | Olaf | +1.12 | 1.12 | 0.00 |  |
| 25 | Anivia | +1.10 | 1.10 | 0.00 |  |
| 26 | Yasuo | +1.09 | 1.27 | 0.18 | projectile block (Wind Wall) |
| 27 | Gangplank | +1.06 | 1.06 | 0.00 |  |
| 28 | Lulu | +1.06 | 1.06 | 0.00 |  |
| 29 | Zed | +1.05 | 1.05 | 0.00 |  |
| 30 | Kled | +1.02 | 1.62 | 0.60 |  |
| 31 | Braum | +1.00 | 1.40 | 0.40 | projectile block (Unbreakable) |
| 32 | Cho'Gath | +1.00 | 1.00 | 0.00 |  |
| 33 | Garen | +0.98 | 0.98 | 0.00 |  |
| 34 | K'Sante | +0.96 | 1.36 | 0.40 |  |
| 35 | Vex | +0.96 | 0.96 | 0.00 |  |
| 36 | Renata Glasc | +0.95 | 0.95 | 0.00 |  |
| 37 | Nami | +0.94 | 0.94 | 0.00 |  |
| 38 | Master Yi | +0.93 | 1.50 | 0.57 |  |
| 39 | Camille | +0.92 | 1.62 | 0.70 |  |
| 40 | Cassiopeia | +0.92 | 0.92 | 0.00 | grounding (Miasma) |
| 41 | Kayle | +0.92 | 0.92 | 0.00 |  |
| 42 | Seraphine | +0.92 | 0.92 | 0.00 |  |
| 43 | Hwei | +0.91 | 0.91 | 0.00 | dash stop (Grim Visage) |
| 44 | Gwen | +0.87 | 1.27 | 0.40 |  |
| 45 | Kalista | +0.87 | 1.09 | 0.22 |  |
| 46 | Teemo | +0.86 | 0.94 | 0.08 | blind (Blinding Dart) |
| 47 | Aurora | +0.85 | 1.34 | 0.49 |  |
| 48 | Veigar | +0.81 | 0.81 | 0.00 |  |
| 49 | Rengar | +0.80 | 1.19 | 0.39 |  |
| 50 | Zilean | +0.80 | 0.80 | 0.00 |  |
| 51 | Sett | +0.78 | 0.78 | 0.00 |  |
| 52 | Kennen | +0.74 | 0.74 | 0.00 |  |
| 53 | Jinx | +0.72 | 0.72 | 0.00 | dash stop (Flame Chompers!) |
| 54 | Brand | +0.71 | 0.71 | 0.00 |  |
| 55 | Annie | +0.69 | 0.69 | 0.00 |  |
| 56 | Zoe | +0.69 | 0.69 | 0.00 |  |
| 57 | Xin Zhao | +0.67 | 1.07 | 0.40 |  |
| 58 | Mel | +0.67 | 0.67 | 0.00 | projectile block (Rebuttal) |
| 59 | Sejuani | +0.66 | 1.16 | 0.50 |  |
| 60 | Yuumi | +0.65 | 1.85 | 1.20 |  |
| 61 | Yone | +0.65 | 1.00 | 0.35 |  |
| 62 | Swain | +0.65 | 0.65 | 0.00 |  |
| 63 | Malzahar | +0.64 | 1.81 | 1.17 |  |
| 64 | Jax | +0.64 | 0.98 | 0.34 | attack dodge (Counter Strike) |
| 65 | Gnar | +0.63 | 1.08 | 0.45 |  |
| 66 | Thresh | +0.62 | 1.13 | 0.51 |  |
| 67 | Sona | +0.62 | 0.62 | 0.00 |  |
| 68 | Soraka | +0.62 | 0.62 | 0.00 |  |
| 69 | Ashe | +0.61 | 0.61 | 0.00 |  |
| 70 | Vayne | +0.57 | 0.83 | 0.26 |  |
| 71 | Mordekaiser | +0.57 | 0.57 | 0.00 |  |
| 72 | Shyvana | +0.55 | 0.55 | 0.00 |  |
| 73 | Draven | +0.52 | 0.77 | 0.25 |  |
| 74 | Ahri | +0.51 | 0.86 | 0.35 | dash stop (Charm) |
| 75 | Elise | +0.51 | 0.77 | 0.26 |  |
| 76 | Kassadin | +0.50 | 0.50 | 0.00 |  |
| 77 | Malphite | +0.50 | 0.50 | 0.00 |  |
| 78 | Rammus | +0.49 | 1.22 | 0.73 |  |
| 79 | Aphelios | +0.48 | 0.48 | 0.00 |  |
| 80 | Jayce | +0.47 | 0.73 | 0.26 |  |
| 81 | Zyra | +0.47 | 0.47 | 0.00 |  |
| 82 | Orianna | +0.46 | 0.46 | 0.00 |  |
| 83 | Taric | +0.43 | 0.43 | 0.00 |  |
| 84 | Yorick | +0.43 | 0.43 | 0.00 |  |
| 85 | Nilah | +0.40 | 0.80 | 0.40 | attack dodge (Jubilant Veil) |
| 86 | Volibear | +0.38 | 0.63 | 0.25 |  |
| 87 | Skarner | +0.38 | 0.38 | 0.00 |  |
| 88 | Trundle | +0.38 | 0.38 | 0.00 |  |
| 89 | Darius | +0.37 | 0.37 | 0.00 |  |
| 90 | Syndra | +0.34 | 0.59 | 0.25 |  |
| 91 | Neeko | +0.33 | 0.44 | 0.11 |  |
| 92 | Leona | +0.32 | 0.75 | 0.43 |  |
| 93 | Urgot | +0.32 | 0.75 | 0.43 |  |
| 94 | Ezreal | +0.30 | 0.30 | 0.00 |  |
| 95 | Tristana | +0.29 | 0.59 | 0.30 |  |
| 96 | Twitch | +0.29 | 0.40 | 0.11 |  |
| 97 | Nasus | +0.29 | 0.29 | 0.00 |  |
| 98 | Amumu | +0.28 | 0.78 | 0.50 |  |
| 99 | Samira | +0.28 | 0.69 | 0.41 | projectile block (Blade Whirl) |
| 100 | Aurelion Sol | +0.27 | 0.91 | 0.64 |  |
| 101 | Lux | +0.27 | 0.27 | 0.00 |  |
| 102 | Ziggs | +0.25 | 0.68 | 0.43 |  |
| 103 | Riven | +0.24 | 0.91 | 0.67 |  |
| 104 | Kog'Maw | +0.24 | 0.24 | 0.00 |  |
| 105 | Bel'Veth | +0.23 | 0.50 | 0.27 |  |
| 106 | Senna | +0.21 | 0.32 | 0.11 |  |
| 107 | Ornn | +0.19 | 0.89 | 0.70 |  |
| 108 | Aatrox | +0.19 | 0.50 | 0.31 |  |
| 109 | Karma | +0.19 | 0.19 | 0.00 |  |
| 110 | Kayn | +0.14 | 1.62 | 1.48 |  |
| 111 | Irelia | +0.13 | 0.47 | 0.34 |  |
| 112 | Varus | +0.12 | 0.39 | 0.27 |  |
| 113 | Smolder | +0.12 | 0.30 | 0.18 |  |
| 114 | Azir | +0.11 | 0.48 | 0.37 |  |
| 115 | Kindred | +0.11 | 0.41 | 0.30 |  |
| 116 | Zeri | +0.11 | 0.41 | 0.30 |  |
| 117 | Hecarim | +0.11 | 0.31 | 0.20 |  |
| 118 | Renekton | +0.10 | 0.50 | 0.40 |  |
| 119 | Rakan | +0.09 | 0.79 | 0.70 |  |
| 120 | Yunara | +0.06 | 0.36 | 0.30 |  |
| 121 | Corki | 0.00 | 0.30 | 0.30 |  |
| 122 | Lillia | 0.00 | 0.30 | 0.30 |  |
| 123 | Nidalee | 0.00 | 0.26 | 0.26 |  |
| 124 | Illaoi | 0.00 | 0.16 | 0.16 |  |
| 125 | Dr. Mundo | 0.00 | 0.00 | 0.00 |  |
| 126 | Rumble | 0.00 | 0.00 | 0.00 |  |
| 127 | Quinn | -0.03 | 0.84 | 0.87 |  |
| 128 | Poppy | -0.04 | 0.86 | 0.90 | dash stop (Steadfast Presence) |
| 129 | Tahm Kench | -0.06 | 1.20 | 1.26 |  |
| 130 | Warwick | -0.07 | 1.78 | 1.85 |  |
| 131 | Kai'Sa | -0.07 | 0.34 | 0.41 |  |
| 132 | Ambessa | -0.09 | 0.23 | 0.32 |  |
| 133 | Vel'Koz | -0.12 | 0.70 | 0.82 |  |
| 134 | Jarvan IV | -0.13 | 0.31 | 0.44 |  |
| 135 | Twisted Fate | -0.17 | 0.88 | 1.05 |  |
| 136 | Diana | -0.17 | 0.23 | 0.40 |  |
| 137 | Nautilus | -0.17 | 0.23 | 0.40 |  |
| 138 | Viego | -0.18 | 0.81 | 0.99 |  |
| 139 | Gragas | -0.19 | 0.67 | 0.86 |  |
| 140 | Fiddlesticks | -0.22 | 1.08 | 1.30 |  |
| 141 | LeBlanc | -0.22 | 0.19 | 0.41 |  |
| 142 | Janna | -0.24 | 0.96 | 1.20 |  |
| 143 | Xerath | -0.27 | 0.68 | 0.95 |  |
| 144 | Pyke | -0.30 | 0.95 | 1.25 |  |
| 145 | Graves | -0.30 | 0.20 | 0.50 |  |
| 146 | Sylas | -0.31 | 0.47 | 0.78 |  |
| 147 | Taliyah | -0.34 | 1.34 | 1.68 |  |
| 148 | Lee Sin | -0.35 | 0.25 | 0.60 |  |
| 149 | Briar | -0.37 | 0.23 | 0.60 |  |
| 150 | Ekko | -0.37 | 0.00 | 0.37 |  |
| 151 | Qiyana | -0.38 | 0.22 | 0.60 |  |
| 152 | Shen | -0.40 | 1.23 | 1.63 | attack block (Spirit's Refuge) |
| 153 | Tryndamere | -0.40 | 0.00 | 0.40 |  |
| 154 | Wukong | -0.41 | 0.23 | 0.64 |  |
| 155 | Vi | -0.45 | 0.81 | 1.26 |  |
| 156 | Talon | -0.50 | 0.00 | 0.50 |  |
| 157 | Kha'Zix | -0.51 | 0.00 | 0.51 |  |
| 158 | Miss Fortune | -0.54 | 0.30 | 0.84 |  |
| 159 | Ivern | -0.57 | 0.16 | 0.73 |  |
| 160 | Jhin | -0.59 | 0.25 | 0.84 |  |
| 161 | Katarina | -0.63 | 0.12 | 0.75 |  |
| 162 | Caitlyn | -0.64 | 0.36 | 1.00 |  |
| 163 | Locke | -0.65 | 0.00 | 0.65 |  |
| 164 | Galio | -0.68 | 1.11 | 1.79 |  |
| 165 | Karthus | -0.68 | 0.16 | 0.84 |  |
| 166 | Akali | -0.68 | 0.00 | 0.68 |  |
| 167 | Lucian | -0.69 | 0.31 | 1.00 |  |
| 168 | Akshan | -0.71 | 0.29 | 1.00 |  |
| 169 | Nunu & Willump | -0.81 | 0.54 | 1.35 |  |
| 170 | Ryze | -0.83 | 0.22 | 1.05 |  |
| 171 | Pantheon | -1.03 | 0.63 | 1.66 |  |
| 172 | Naafiri | -1.64 | 0.00 | 1.64 |  |

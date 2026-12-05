# Counters to Olaf (patch 26.23)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Olaf: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Olaf wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Olaf --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Kayle | +0.90 | +1.00 | +1.00 | +1.00 | +0.55 | +1.00 | +0.25 |
| 2 | Nasus | +0.88 | +1.00 | +1.00 | +1.00 | +0.31 | – | +0.90 |
| 3 | Fiora | +0.85 | +1.00 | +1.00 | +1.00 | +0.17 | – | +0.84 |
| 4 | Sivir | +0.85 | +1.00 | +1.00 | +1.00 | +0.19 | +1.00 | +0.46 |
| 5 | Corki | +0.84 | +1.00 | +1.00 | +1.00 | +0.33 | +1.00 | −0.13 |
| 6 | Kog'Maw | +0.84 | +1.00 | +1.00 | +1.00 | +0.27 | +1.00 | −0.12 |
| 7 | Kalista | +0.83 | +1.00 | +1.00 | +1.00 | +0.25 | +1.00 | −0.05 |
| 8 | Trundle | +0.83 | +1.00 | +1.00 | +1.00 | −0.03 | – | +0.97 |
| 9 | Vayne | +0.82 | +1.00 | +1.00 | +1.00 | +0.17 | +1.00 | −0.01 |
| 10 | Shyvana | +0.81 | +1.00 | +1.00 | +1.00 | +0.14 | – | +0.07 |
| 11 | Morgana | +0.81 | +1.00 | +1.00 | +1.00 | +0.13 | +1.00 | −0.28 |
| 12 | Tryndamere | +0.80 | +1.00 | +1.00 | +1.00 | −0.04 | – | +0.59 |
| 13 | Aphelios | +0.80 | +1.00 | +1.00 | +1.00 | +0.26 | +1.00 | −0.76 |
| 14 | Quinn | +0.80 | +1.00 | +1.00 | +1.00 | +0.20 | +1.00 | −0.68 |
| 15 | Jax | +0.79 | +1.00 | +1.00 | +1.00 | +0.03 | – | +0.12 |
| 16 | Kled | +0.79 | +1.00 | +1.00 | +1.00 | −0.03 | – | +0.22 |
| 17 | Taric | +0.79 | +1.00 | +1.00 | +1.00 | +0.09 | – | −0.15 |
| 18 | Cho'Gath | +0.76 | +1.00 | +1.00 | +1.00 | +0.10 | – | −0.60 |
| 19 | Darius | +0.75 | +1.00 | +1.00 | +1.00 | +0.10 | – | −0.73 |
| 20 | Yorick | +0.69 | +0.75 | +0.73 | +1.00 | +0.04 | – | +0.92 |
| 21 | Kai'Sa | +0.61 | +1.00 | +0.35 | +1.00 | −0.01 | +1.00 | −0.65 |
| 22 | Nilah | +0.52 | +0.56 | +1.00 | +0.00 | +0.27 | +1.00 | −0.27 |
| 23 | Teemo | +0.47 | +1.00 | +1.00 | −1.00 | +0.38 | +1.00 | +0.33 |
| 24 | Xayah | +0.47 | +1.00 | +1.00 | −0.77 | +0.33 | +1.00 | −0.53 |
| 25 | Smolder | +0.46 | +1.00 | +1.00 | −0.92 | +0.34 | +1.00 | −0.05 |
| 26 | Gwen | +0.41 | +1.00 | +1.00 | −1.00 | +0.20 | – | +0.71 |
| 27 | Illaoi | +0.40 | +0.32 | +0.30 | +1.00 | +0.08 | – | −0.12 |
| 28 | Yunara | +0.39 | +0.99 | +0.83 | −1.00 | +0.31 | +0.98 | −0.12 |
| 29 | Aurora | +0.34 | +0.84 | −0.10 | +0.92 | +0.10 | −0.58 | +0.28 |
| 30 | Miss Fortune | +0.31 | +1.00 | +1.00 | −1.00 | +0.29 | −0.39 | +0.18 |
| 31 | Draven | +0.23 | +0.26 | +0.30 | +1.00 | +0.19 | −1.00 | −0.76 |
| 32 | Sona | +0.19 | +0.96 | +0.96 | −1.00 | +0.16 | −1.00 | −0.20 |
| 33 | Jinx | +0.15 | +0.80 | +0.80 | −1.00 | +0.19 | −0.31 | −0.84 |
| 34 | Vel'Koz | +0.09 | −0.29 | +0.99 | −1.00 | +0.22 | +0.96 | −0.38 |
| 35 | Heimerdinger | +0.09 | −1.00 | +0.96 | +1.00 | +0.12 | −1.00 | −0.42 |
| 36 | Zilean | +0.05 | −0.53 | +1.00 | −1.00 | +0.27 | +1.00 | −0.10 |
| 37 | Zeri | +0.04 | −0.59 | +1.00 | −0.90 | +0.05 | +1.00 | +0.27 |
| 38 | Aatrox | +0.01 | +1.00 | −0.14 | −0.97 | +0.10 | – | −0.49 |
| 39 | Ashe | −0.07 | +1.00 | −0.15 | −1.00 | +0.33 | −0.81 | −0.90 |
| 40 | Lulu | −0.07 | +0.42 | −0.15 | −1.00 | +0.22 | +0.23 | +0.10 |
| 41 | Twitch | −0.15 | +0.36 | +0.00 | −1.00 | +0.21 | −0.75 | −0.02 |
| 42 | Milio | −0.16 | −0.09 | +0.57 | −1.00 | +0.27 | −0.81 | −0.70 |
| 43 | Rakan | −0.17 | −1.00 | −1.00 | +1.00 | +0.03 | +1.00 | +0.48 |
| 44 | Tristana | −0.17 | −1.00 | −1.00 | +1.00 | +0.23 | +1.00 | −0.18 |
| 45 | Karma | −0.26 | +0.03 | −0.18 | −0.78 | +0.07 | −0.61 | −0.44 |
| 46 | Ivern | −0.27 | −0.31 | +0.46 | −1.00 | +0.06 | −0.83 | −0.76 |
| 47 | Neeko | −0.28 | −0.33 | −0.11 | −1.00 | +0.23 | +0.08 | −0.29 |
| 48 | Ambessa | −0.45 | +0.00 | −1.00 | −1.00 | +0.55 | −1.00 | +0.44 |
| 49 | Volibear | −0.45 | −0.29 | −0.81 | −0.70 | +0.10 | – | −0.10 |
| 50 | Wukong | −0.52 | −1.00 | −0.35 | −1.00 | +0.21 | – | +0.69 |
| 51 | Karthus | −0.53 | −1.00 | +0.00 | −1.00 | +0.12 | −1.00 | +0.12 |
| 52 | Lucian | −0.55 | −1.00 | −1.00 | −1.00 | +0.20 | +1.00 | +0.36 |
| 53 | Orianna | −0.56 | −1.00 | −1.00 | −1.00 | +0.26 | +1.00 | −0.03 |
| 54 | Lillia | −0.57 | −0.98 | −0.95 | −1.00 | −0.00 | +0.99 | +0.24 |
| 55 | Kennen | −0.59 | −1.00 | −1.00 | −1.00 | +0.03 | +1.00 | +0.15 |
| 56 | Dr. Mundo | −0.61 | −1.00 | −0.49 | −1.00 | +0.02 | – | +0.45 |
| 57 | Caitlyn | −0.62 | −1.00 | −1.00 | −1.00 | +0.17 | +0.77 | −0.53 |
| 58 | Annie | −0.63 | −0.98 | −1.00 | −0.44 | +0.10 | −0.53 | −0.10 |
| 59 | Rengar | −0.68 | −1.00 | −1.00 | −1.00 | +0.35 | – | +0.71 |
| 60 | Zyra | −0.69 | −0.48 | −1.00 | −1.00 | +0.06 | −1.00 | −0.62 |
| 61 | Janna | −0.70 | −1.00 | −1.00 | −1.00 | +0.17 | −0.05 | −0.48 |
| 62 | Aurelion Sol | −0.71 | −1.00 | −1.00 | −1.00 | +0.63 | −1.00 | +0.02 |
| 63 | Nami | −0.73 | −0.89 | −0.80 | −1.00 | +0.17 | −0.94 | −0.79 |
| 64 | Yasuo | −0.73 | −1.00 | −1.00 | −1.00 | +0.16 | – | +0.36 |
| 65 | Udyr | −0.73 | −1.00 | −1.00 | −1.00 | +0.03 | – | +0.76 |
| 66 | Zed | −0.73 | −1.00 | −1.00 | −1.00 | −0.01 | – | +0.85 |
| 67 | Master Yi | −0.73 | −1.00 | −1.00 | −1.00 | +0.01 | – | +0.77 |
| 68 | Gangplank | −0.74 | −1.00 | −1.00 | −1.00 | +0.09 | – | +0.47 |
| 69 | Jayce | −0.74 | −1.00 | −1.00 | −1.00 | +0.18 | −1.00 | +0.72 |
| 70 | Hecarim | −0.74 | −1.00 | −1.00 | −1.00 | +0.08 | – | +0.43 |
| 71 | Graves | −0.75 | −1.00 | −1.00 | −1.00 | +0.32 | −0.52 | −0.87 |
| 72 | Zaahen | −0.75 | −1.00 | −1.00 | −1.00 | +0.16 | – | +0.03 |
| 73 | Gnar | −0.75 | −1.00 | −1.00 | −1.00 | +0.23 | −1.00 | +0.26 |
| 74 | Syndra | −0.75 | −1.00 | −0.91 | −1.00 | +0.16 | −1.00 | −0.03 |
| 75 | Rumble | −0.75 | −1.00 | −1.00 | −1.00 | +0.06 | – | +0.25 |
| 76 | Cassiopeia | −0.75 | −0.96 | −0.88 | −1.00 | +0.29 | −1.00 | −0.77 |
| 77 | Naafiri | −0.76 | −1.00 | −1.00 | −1.00 | +0.09 | – | +0.13 |
| 78 | Lee Sin | −0.76 | −1.00 | −1.00 | −1.00 | +0.08 | – | +0.17 |
| 79 | Kindred | −0.76 | −1.00 | −1.00 | −1.00 | +0.21 | −1.00 | +0.17 |
| 80 | Viego | −0.76 | −1.00 | −1.00 | −1.00 | +0.01 | – | +0.23 |
| 81 | Kassadin | −0.77 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | +0.58 |
| 82 | Malphite | −0.77 | −1.00 | −1.00 | −1.00 | +0.18 | −1.00 | +0.17 |
| 83 | Sejuani | −0.77 | −1.00 | −1.00 | −1.00 | +0.05 | – | +0.01 |
| 84 | Nocturne | −0.77 | −1.00 | −1.00 | −1.00 | −0.01 | – | +0.20 |
| 85 | Kayn | −0.77 | −1.00 | −1.00 | −1.00 | −0.02 | – | +0.19 |
| 86 | Sion | −0.77 | −1.00 | −1.00 | −1.00 | +0.02 | – | +0.05 |
| 87 | Renekton | −0.77 | −1.00 | −1.00 | −1.00 | −0.00 | – | +0.12 |
| 88 | Jarvan IV | −0.77 | −1.00 | −1.00 | −1.00 | −0.20 | – | +0.72 |
| 89 | Shen | −0.77 | −1.00 | −1.00 | −1.00 | +0.06 | – | −0.13 |
| 90 | Ezreal | −0.77 | −0.95 | −1.00 | −1.00 | +0.11 | −1.00 | −0.11 |
| 91 | Mel | −0.78 | −1.00 | −1.00 | −1.00 | +0.18 | −1.00 | −0.06 |
| 92 | Jhin | −0.78 | −1.00 | −0.93 | −1.00 | +0.10 | −0.96 | −0.26 |
| 93 | Locke | −0.78 | −1.00 | −1.00 | −1.00 | −0.06 | – | +0.19 |
| 94 | Diana | −0.78 | −1.00 | −1.00 | −1.00 | +0.20 | – | −0.65 |
| 95 | Ornn | −0.78 | −1.00 | −1.00 | −1.00 | +0.17 | −1.00 | −0.10 |
| 96 | Ziggs | −0.78 | −1.00 | −1.00 | −1.00 | +0.14 | −1.00 | −0.03 |
| 97 | Shaco | −0.78 | −1.00 | −1.00 | −1.00 | +0.03 | – | −0.13 |
| 98 | Ahri | −0.78 | −0.99 | −1.00 | −1.00 | +0.04 | −0.98 | +0.19 |
| 99 | Galio | −0.78 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.05 |
| 100 | Azir | −0.78 | −1.00 | −1.00 | −1.00 | +0.11 | −1.00 | −0.00 |
| 101 | Camille | −0.78 | −1.00 | −1.00 | −1.00 | +0.04 | – | −0.22 |
| 102 | Yuumi | −0.79 | −1.00 | −1.00 | −1.00 | +0.09 | −1.00 | +0.04 |
| 103 | Fizz | −0.79 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | +0.21 |
| 104 | Sylas | −0.79 | −1.00 | −1.00 | −1.00 | −0.10 | – | +0.09 |
| 105 | Akali | −0.79 | −1.00 | −1.00 | −1.00 | +0.05 | – | −0.42 |
| 106 | Riven | −0.79 | −1.00 | −1.00 | −1.00 | −0.03 | – | −0.18 |
| 107 | Samira | −0.79 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.09 |
| 108 | Irelia | −0.80 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.09 |
| 109 | Vi | −0.80 | −1.00 | −1.00 | −1.00 | −0.05 | – | −0.15 |
| 110 | Anivia | −0.80 | −1.00 | −1.00 | −1.00 | −0.11 | −1.00 | +0.39 |
| 111 | Singed | −0.80 | −1.00 | −0.99 | −0.99 | −0.13 | – | −0.01 |
| 112 | Mordekaiser | −0.80 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | −0.12 |
| 113 | Akshan | −0.80 | −1.00 | −1.00 | −1.00 | +0.24 | −1.00 | −0.69 |
| 114 | Rek'Sai | −0.80 | −1.00 | −1.00 | −1.00 | −0.12 | – | −0.01 |
| 115 | Senna | −0.80 | −1.00 | −1.00 | −1.00 | +0.20 | −1.00 | −0.57 |
| 116 | Swain | −0.80 | −1.00 | −1.00 | −1.00 | +0.11 | −1.00 | −0.32 |
| 117 | Thresh | −0.80 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.17 |
| 118 | Xin Zhao | −0.80 | −1.00 | −1.00 | −1.00 | −0.07 | – | −0.21 |
| 119 | Kha'Zix | −0.80 | −1.00 | −1.00 | −1.00 | −0.21 | – | +0.22 |
| 120 | Sett | −0.80 | −1.00 | −1.00 | −1.00 | −0.03 | – | −0.34 |
| 121 | Zac | −0.80 | −1.00 | −1.00 | −1.00 | −0.10 | – | −0.12 |
| 122 | Nidalee | −0.80 | −1.00 | −1.00 | −1.00 | +0.16 | −0.99 | −0.53 |
| 123 | Yone | −0.80 | −1.00 | −1.00 | −1.00 | +0.06 | – | −0.62 |
| 124 | Rell | −0.80 | −0.99 | −1.00 | −1.00 | +0.02 | −0.80 | −0.54 |
| 125 | Zoe | −0.80 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | −0.25 |
| 126 | Vladimir | −0.80 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | −0.20 |
| 127 | Poppy | −0.80 | −1.00 | −1.00 | −1.00 | +0.00 | – | −0.47 |
| 128 | Ryze | −0.80 | −1.00 | −1.00 | −1.00 | +0.09 | −1.00 | −0.35 |
| 129 | Soraka | −0.81 | −0.92 | −1.00 | −1.00 | +0.11 | −1.00 | −0.88 |
| 130 | Twisted Fate | −0.81 | −1.00 | −1.00 | −1.00 | +0.10 | −1.00 | −0.45 |
| 131 | Seraphine | −0.81 | −1.00 | −1.00 | −1.00 | +0.20 | −1.00 | −0.75 |
| 132 | Hwei | −0.81 | −1.00 | −1.00 | −1.00 | +0.09 | −1.00 | −0.41 |
| 133 | Talon | −0.81 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | +0.03 |
| 134 | Skarner | −0.81 | −1.00 | −1.00 | −1.00 | −0.09 | −1.00 | +0.08 |
| 135 | K'Sante | −0.81 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.29 |
| 136 | Bel'Veth | −0.81 | −1.00 | −1.00 | −1.00 | +0.08 | – | −0.83 |
| 137 | Pantheon | −0.81 | −1.00 | −1.00 | −1.00 | −0.11 | – | −0.28 |
| 138 | Xerath | −0.81 | −1.00 | −1.00 | −1.00 | +0.09 | −1.00 | −0.49 |
| 139 | Lux | −0.81 | −1.00 | −1.00 | −1.00 | +0.23 | −1.00 | −0.91 |
| 140 | Gragas | −0.81 | −1.00 | −1.00 | −1.00 | −0.10 | −1.00 | +0.01 |
| 141 | Renata Glasc | −0.82 | −1.00 | −1.00 | −1.00 | +0.21 | −1.00 | −0.94 |
| 142 | Garen | −0.82 | −1.00 | −1.00 | −1.00 | −0.05 | – | −0.55 |
| 143 | Elise | −0.82 | −1.00 | −1.00 | −1.00 | +0.09 | −1.00 | −0.60 |
| 144 | LeBlanc | −0.82 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | −0.30 |
| 145 | Taliyah | −0.82 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.47 |
| 146 | Braum | −0.82 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | −0.25 |
| 147 | Brand | −0.82 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.49 |
| 148 | Pyke | −0.82 | −1.00 | −1.00 | −1.00 | −0.13 | −1.00 | +0.01 |
| 149 | Viktor | −0.82 | −1.00 | −1.00 | −1.00 | +0.10 | −1.00 | −0.71 |
| 150 | Lissandra | −0.82 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.57 |
| 151 | Varus | −0.82 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | −0.59 |
| 152 | Nautilus | −0.82 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.55 |
| 153 | Evelynn | −0.82 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | −0.42 |
| 154 | Veigar | −0.82 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.53 |
| 155 | Blitzcrank | −0.82 | −1.00 | −1.00 | −1.00 | −0.02 | −1.00 | −0.39 |
| 156 | Urgot | −0.82 | −1.00 | −1.00 | −1.00 | +0.11 | −1.00 | −0.78 |
| 157 | Nunu & Willump | −0.82 | −1.00 | −1.00 | −1.00 | −0.19 | – | −0.26 |
| 158 | Maokai | −0.83 | −1.00 | −1.00 | −1.00 | −0.10 | −1.00 | −0.22 |
| 159 | Tahm Kench | −0.83 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | −0.44 |
| 160 | Ekko | −0.83 | −1.00 | −1.00 | −1.00 | −0.18 | – | −0.37 |
| 161 | Vex | −0.83 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | −0.78 |
| 162 | Fiddlesticks | −0.83 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | −0.87 |
| 163 | Rammus | −0.83 | −1.00 | −1.00 | −1.00 | −0.21 | −1.00 | −0.05 |
| 164 | Bard | −0.84 | −1.00 | −1.00 | −1.00 | +0.10 | −1.00 | −0.99 |
| 165 | Katarina | −0.84 | −1.00 | −1.00 | −1.00 | −0.13 | −1.00 | −0.34 |
| 166 | Warwick | −0.84 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −0.84 |
| 167 | Malzahar | −0.84 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.94 |
| 168 | Leona | −0.84 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | −0.75 |
| 169 | Amumu | −0.85 | −1.00 | −1.00 | −1.00 | −0.13 | −1.00 | −0.62 |
| 170 | Qiyana | −0.85 | −1.00 | −1.00 | −1.00 | −0.14 | −1.00 | −0.63 |
| 171 | Alistar | −0.86 | −1.00 | −1.00 | −1.00 | −0.16 | −1.00 | −0.64 |
| 172 | Briar | −0.87 | −1.00 | −1.00 | −1.00 | −0.45 | – | −0.38 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Olaf's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Olaf's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Olaf` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Sivir (net +1.22)

- **0.94** range: Sivir's basic attacks reach 375 units farther than Olaf's (500 vs 125 attack range). Olaf has no dash or blink to close the gap. (Sivir basic attacks → Olaf basic attacks)
- **0.28** spell shield: Spell Shield's spell shield blocks Olaf's Reckless Swing. Spell shield for 1.5 s, long enough to use ahead of Reckless Swing. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Olaf E Reckless Swing)

#### 2. Teemo (net +1.02)

- **0.68** range: Teemo's basic attacks reach 375 units farther than Olaf's (500 vs 125 attack range). Olaf has no dash or blink to close the gap. (Teemo basic attacks → Olaf basic attacks)
- **0.50** blind: Blinding Dart's blind makes Olaf's basic attacks miss for 3 s. Blind for 3 s on a 7 s cooldown. (Teemo Q Blinding Dart → Olaf basic attacks)
- Watch out: Ragnarok makes Olaf immune to Teemo's Blinding Dart (blind).

#### 3. Yuumi (net +0.92)

- **0.64** range: Yuumi's basic attacks reach 300 units farther than Olaf's (425 vs 125 attack range). Olaf has no dash or blink to close the gap. (Yuumi basic attacks → Olaf basic attacks)
- **0.45** untargetable: You and Me! makes Yuumi untargetable, dodging Olaf's Reckless Swing. Untargetable for ?; Reckless Swing takes 0.25 s to land, enough to react. Does not destroy inbound projectiles, special cased to be targetable to turrets. (Yuumi W You and Me! → Olaf E Reckless Swing)
- Watch out: Ragnarok makes Olaf immune to Yuumi's Final Chapter (slow).

#### 4. Kindred (net +0.89)

- **0.94** range: Kindred's basic attacks reach 375 units farther than Olaf's (500 vs 125 attack range). Olaf has no dash or blink to close the gap. (Kindred basic attacks → Olaf basic attacks)
- Watch out: Ragnarok makes Olaf immune to Kindred's Mounting Dread (slow).

#### 5. Kayle (net +0.87)

- **0.72** range: Kayle's basic attacks reach 500 units farther than Olaf's (625 vs 125 attack range). Olaf has no dash or blink to close the gap. (Kayle basic attacks → Olaf basic attacks)
- **0.20** invulnerable: Divine Judgment makes Kayle invulnerable to Olaf's Reckless Swing. Invulnerable for 2.5 s, long enough to use ahead of Reckless Swing. (Kayle R Divine Judgment → Olaf E Reckless Swing)
- Watch out: Ragnarok makes Olaf immune to Kayle's Radiant Blast (slow).

#### 6. Zeri (net +0.83)

- **0.88** range: Zeri's basic attacks reach 425 units farther than Olaf's (550 vs 125 attack range). Olaf has no dash or blink to close the gap. (Zeri basic attacks → Olaf basic attacks)
- Watch out: Ragnarok makes Olaf immune to Zeri's Ultrashock Laser (slow).

#### 7. Twitch (net +0.81)

- **0.86** range: Twitch's basic attacks reach 425 units farther than Olaf's (550 vs 125 attack range). Olaf has no dash or blink to close the gap. (Twitch basic attacks → Olaf basic attacks)
- Watch out: Ragnarok makes Olaf immune to Twitch's Venom Cask (slow).

#### 8. Kai'Sa (net +0.77)

- **0.77** range: Kai'Sa's basic attacks reach 400 units farther than Olaf's (525 vs 125 attack range). Olaf has no dash or blink to close the gap. (Kai'Sa basic attacks → Olaf basic attacks)

#### 9. Lucian (net +0.72)

- **0.72** range: Lucian's basic attacks reach 375 units farther than Olaf's (500 vs 125 attack range). Olaf has no dash or blink to close the gap. (Lucian basic attacks → Olaf basic attacks)

#### 10. Akshan (net +0.68)

- **0.68** range: Akshan's basic attacks reach 375 units farther than Olaf's (500 vs 125 attack range). Olaf has no dash or blink to close the gap. (Akshan basic attacks → Olaf basic attacks)

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Sivir | +1.22 | 1.22 | 0.00 | range (attacks) |
| 2 | Teemo | +1.02 | 1.18 | 0.16 | range (attacks), blind (Blinding Dart) |
| 3 | Yuumi | +0.92 | 1.09 | 0.17 | range (attacks) |
| 4 | Kindred | +0.89 | 0.94 | 0.05 | range (attacks) |
| 5 | Kayle | +0.87 | 0.92 | 0.05 | range (attacks) |
| 6 | Zeri | +0.83 | 0.88 | 0.05 | range (attacks) |
| 7 | Twitch | +0.81 | 0.86 | 0.05 | range (attacks) |
| 8 | Kai'Sa | +0.77 | 0.77 | 0.00 | range (attacks) |
| 9 | Lucian | +0.72 | 0.72 | 0.00 | range (attacks) |
| 10 | Akshan | +0.68 | 0.68 | 0.00 | range (attacks) |
| 11 | Xayah | +0.65 | 0.97 | 0.32 | range (attacks) |
| 12 | Corki | +0.65 | 0.65 | 0.00 | range (attacks) |
| 13 | Ezreal | +0.65 | 0.65 | 0.00 | range (attacks) |
| 14 | Yunara | +0.64 | 0.72 | 0.08 | range (attacks) |
| 15 | Nidalee | +0.60 | 0.60 | 0.00 | range (attacks) |
| 16 | Miss Fortune | +0.59 | 0.65 | 0.06 | range (attacks) |
| 17 | Vladimir | +0.57 | 0.66 | 0.09 |  |
| 18 | Aurora | +0.56 | 0.78 | 0.22 | range (attacks) |
| 19 | Twisted Fate | +0.55 | 0.86 | 0.31 | range (attacks) |
| 20 | Samira | +0.55 | 0.76 | 0.21 | range (attacks) |
| 21 | Vayne | +0.52 | 0.86 | 0.34 | range (attacks) |
| 22 | Milio | +0.50 | 0.83 | 0.33 | range (attacks) |
| 23 | Smolder | +0.48 | 0.65 | 0.17 | range (attacks) |
| 24 | Kog'Maw | +0.48 | 0.54 | 0.06 | range (attacks) |
| 25 | Graves | +0.43 | 0.49 | 0.06 |  |
| 26 | Draven | +0.38 | 0.72 | 0.34 | range (attacks) |
| 27 | Quinn | +0.35 | 0.77 | 0.42 | range (attacks) |
| 28 | Caitlyn | +0.35 | 0.72 | 0.37 | range (attacks) |
| 29 | Master Yi | +0.35 | 0.35 | 0.00 |  |
| 30 | Mel | +0.34 | 0.67 | 0.33 | range (attacks) |
| 31 | Nasus | +0.34 | 0.39 | 0.05 |  |
| 32 | Karthus | +0.33 | 0.39 | 0.06 |  |
| 33 | Elise | +0.32 | 0.65 | 0.33 | range (attacks) |
| 34 | Kennen | +0.32 | 0.58 | 0.26 | range (attacks) |
| 35 | Zilean | +0.30 | 0.65 | 0.35 | range (attacks) |
| 36 | Zoe | +0.30 | 0.65 | 0.35 | range (attacks) |
| 37 | Senna | +0.28 | 0.65 | 0.37 | range (attacks) |
| 38 | Jayce | +0.24 | 0.61 | 0.37 | range (attacks) |
| 39 | Jinx | +0.22 | 0.58 | 0.36 | range (attacks) |
| 40 | Lux | +0.22 | 0.58 | 0.36 | range (attacks) |
| 41 | LeBlanc | +0.22 | 0.44 | 0.22 |  |
| 42 | Vex | +0.21 | 0.53 | 0.32 | range (attacks) |
| 43 | Lulu | +0.20 | 1.08 | 0.88 | range (attacks) |
| 44 | Annie | +0.18 | 0.44 | 0.26 |  |
| 45 | Katarina | +0.18 | 0.18 | 0.00 |  |
| 46 | Xerath | +0.16 | 0.53 | 0.37 | range (attacks) |
| 47 | Ryze | +0.15 | 0.48 | 0.33 |  |
| 48 | Soraka | +0.14 | 0.53 | 0.39 | range (attacks) |
| 49 | Gwen | +0.14 | 0.28 | 0.14 |  |
| 50 | Zed | +0.14 | 0.20 | 0.06 |  |
| 51 | Viktor | +0.13 | 0.65 | 0.52 | range (attacks) |
| 52 | Veigar | +0.13 | 0.48 | 0.35 |  |
| 53 | Vel'Koz | +0.12 | 0.53 | 0.41 | range (attacks) |
| 54 | Jhin | +0.10 | 0.53 | 0.43 | range (attacks) |
| 55 | Ahri | +0.10 | 0.44 | 0.34 |  |
| 56 | Fiora | +0.09 | 0.35 | 0.26 |  |
| 57 | Ziggs | +0.08 | 0.53 | 0.45 | range (attacks) |
| 58 | Jax | +0.08 | 0.41 | 0.33 | attack dodge (Counter Strike) |
| 59 | Brand | +0.06 | 0.44 | 0.38 |  |
| 60 | Syndra | +0.05 | 0.44 | 0.39 |  |
| 61 | Swain | +0.04 | 0.42 | 0.38 |  |
| 62 | Sona | +0.03 | 0.83 | 0.80 | range (attacks) |
| 63 | Ashe | +0.02 | 0.72 | 0.70 | range (attacks) |
| 64 | Bard | 0.00 | 0.92 | 0.92 | range (attacks) |
| 65 | Varus | 0.00 | 0.71 | 0.71 | range (attacks) |
| 66 | Garen | 0.00 | 0.12 | 0.12 |  |
| 67 | Karma | -0.02 | 0.44 | 0.46 |  |
| 68 | Fiddlesticks | -0.02 | 0.39 | 0.41 |  |
| 69 | Gnar | -0.03 | 0.66 | 0.69 | range (attacks) |
| 70 | Ivern | -0.05 | 0.38 | 0.43 |  |
| 71 | Talon | -0.05 | 0.00 | 0.05 |  |
| 72 | Heimerdinger | -0.06 | 0.45 | 0.51 |  |
| 73 | Akali | -0.06 | 0.00 | 0.06 |  |
| 74 | Dr. Mundo | -0.06 | 0.00 | 0.06 |  |
| 75 | Illaoi | -0.06 | 0.00 | 0.06 |  |
| 76 | Tryndamere | -0.06 | 0.00 | 0.06 |  |
| 77 | Anivia | -0.07 | 0.48 | 0.55 |  |
| 78 | Kha'Zix | -0.07 | 0.00 | 0.07 |  |
| 79 | Gangplank | -0.10 | 0.07 | 0.17 |  |
| 80 | Hwei | -0.11 | 0.46 | 0.57 |  |
| 81 | Tristana | -0.12 | 0.72 | 0.84 | range (attacks) |
| 82 | Shen | -0.12 | 0.39 | 0.51 |  |
| 83 | Nocturne | -0.12 | 0.34 | 0.46 |  |
| 84 | Singed | -0.12 | 0.27 | 0.39 |  |
| 85 | Kayn | -0.13 | 0.20 | 0.33 |  |
| 86 | Rek'Sai | -0.13 | 0.20 | 0.33 |  |
| 87 | Evelynn | -0.14 | 0.20 | 0.34 |  |
| 88 | Kassadin | -0.15 | 0.00 | 0.15 |  |
| 89 | Aphelios | -0.16 | 0.82 | 0.98 | range (attacks) |
| 90 | Locke | -0.17 | 0.00 | 0.17 |  |
| 91 | Rumble | -0.17 | 0.00 | 0.17 |  |
| 92 | Shaco | -0.19 | 0.20 | 0.39 |  |
| 93 | Nilah | -0.20 | 0.60 | 0.80 |  |
| 94 | Thresh | -0.21 | 0.39 | 0.60 |  |
| 95 | Pantheon | -0.21 | 0.28 | 0.49 |  |
| 96 | Renata Glasc | -0.22 | 0.77 | 0.99 | range (attacks) |
| 97 | Naafiri | -0.23 | 0.00 | 0.23 |  |
| 98 | Morgana | -0.25 | 0.47 | 0.72 |  |
| 99 | Rengar | -0.25 | 0.08 | 0.33 |  |
| 100 | Ekko | -0.26 | 0.00 | 0.26 |  |
| 101 | Janna | -0.27 | 0.72 | 0.99 | range (attacks) |
| 102 | Kalista | -0.29 | 0.69 | 0.98 | range (attacks) |
| 103 | Azir | -0.30 | 0.53 | 0.83 | range (attacks) |
| 104 | Orianna | -0.30 | 0.53 | 0.83 | range (attacks) |
| 105 | Irelia | -0.30 | 0.10 | 0.40 |  |
| 106 | Mordekaiser | -0.30 | 0.09 | 0.39 |  |
| 107 | Renekton | -0.32 | 0.00 | 0.32 |  |
| 108 | Lissandra | -0.34 | 0.64 | 0.98 |  |
| 109 | Taric | -0.34 | 0.00 | 0.34 |  |
| 110 | Udyr | -0.37 | 0.11 | 0.48 |  |
| 111 | Bel'Veth | -0.37 | 0.00 | 0.37 |  |
| 112 | Yorick | -0.37 | 0.00 | 0.37 |  |
| 113 | Seraphine | -0.39 | 0.58 | 0.97 | range (attacks) |
| 114 | Malzahar | -0.39 | 0.47 | 0.86 |  |
| 115 | Cho'Gath | -0.39 | 0.00 | 0.39 |  |
| 116 | Darius | -0.39 | 0.00 | 0.39 |  |
| 117 | Trundle | -0.39 | 0.00 | 0.39 |  |
| 118 | Nunu & Willump | -0.42 | 0.13 | 0.55 |  |
| 119 | Aatrox | -0.42 | 0.00 | 0.42 |  |
| 120 | Cassiopeia | -0.43 | 0.44 | 0.87 |  |
| 121 | Fizz | -0.43 | 0.42 | 0.85 |  |
| 122 | Zaahen | -0.45 | 0.05 | 0.50 |  |
| 123 | Zyra | -0.49 | 0.48 | 0.97 |  |
| 124 | Shyvana | -0.51 | 0.00 | 0.51 |  |
| 125 | Sylas | -0.51 | 0.00 | 0.51 |  |
| 126 | Nami | -0.52 | 0.44 | 0.96 |  |
| 127 | Neeko | -0.53 | 0.44 | 0.97 |  |
| 128 | Aurelion Sol | -0.56 | 0.44 | 1.00 |  |
| 129 | Blitzcrank | -0.56 | 0.00 | 0.56 |  |
| 130 | Alistar | -0.59 | 0.04 | 0.63 |  |
| 131 | Lillia | -0.61 | 0.22 | 0.83 |  |
| 132 | Volibear | -0.61 | 0.00 | 0.61 |  |
| 133 | Yasuo | -0.64 | 0.16 | 0.80 |  |
| 134 | Pyke | -0.64 | 0.00 | 0.64 |  |
| 135 | Riven | -0.66 | 0.00 | 0.66 |  |
| 136 | Urgot | -0.67 | 0.30 | 0.97 |  |
| 137 | Taliyah | -0.68 | 0.53 | 1.21 | range (attacks) |
| 138 | Braum | -0.71 | 0.23 | 0.94 |  |
| 139 | Lee Sin | -0.71 | 0.00 | 0.71 |  |
| 140 | Maokai | -0.76 | 0.37 | 1.13 |  |
| 141 | Rammus | -0.77 | 0.38 | 1.15 |  |
| 142 | Malphite | -0.79 | 0.25 | 1.04 |  |
| 143 | Rakan | -0.79 | 0.25 | 1.04 |  |
| 144 | Xin Zhao | -0.79 | 0.20 | 0.99 |  |
| 145 | Sion | -0.79 | 0.06 | 0.85 |  |
| 146 | Diana | -0.80 | 0.00 | 0.80 |  |
| 147 | Wukong | -0.80 | 0.00 | 0.80 |  |
| 148 | Kled | -0.85 | 0.31 | 1.16 |  |
| 149 | Skarner | -0.88 | 0.06 | 0.94 |  |
| 150 | Qiyana | -0.97 | 0.00 | 0.97 |  |
| 151 | Leona | -0.98 | 0.00 | 0.98 |  |
| 152 | Gragas | -1.00 | 0.00 | 1.00 |  |
| 153 | Poppy | -1.00 | 0.00 | 1.00 |  |
| 154 | Ambessa | -1.02 | 0.00 | 1.02 |  |
| 155 | Viego | -1.04 | 0.19 | 1.23 |  |
| 156 | Camille | -1.05 | 0.20 | 1.25 |  |
| 157 | Warwick | -1.05 | 0.05 | 1.10 |  |
| 158 | Amumu | -1.05 | 0.00 | 1.05 |  |
| 159 | Nautilus | -1.06 | 0.00 | 1.06 |  |
| 160 | Tahm Kench | -1.07 | 0.00 | 1.07 |  |
| 161 | Zac | -1.12 | 0.00 | 1.12 |  |
| 162 | Sejuani | -1.13 | 0.00 | 1.13 |  |
| 163 | Sett | -1.17 | 0.00 | 1.17 |  |
| 164 | Jarvan IV | -1.19 | 0.00 | 1.19 |  |
| 165 | Hecarim | -1.21 | 0.00 | 1.21 |  |
| 166 | Rell | -1.22 | 0.00 | 1.22 |  |
| 167 | Yone | -1.22 | 0.00 | 1.22 |  |
| 168 | Vi | -1.23 | 0.00 | 1.23 |  |
| 169 | Briar | -1.24 | 0.00 | 1.24 |  |
| 170 | Ornn | -1.28 | 0.00 | 1.28 |  |
| 171 | Galio | -1.31 | 0.00 | 1.31 |  |
| 172 | K'Sante | -1.33 | 0.00 | 1.33 |  |

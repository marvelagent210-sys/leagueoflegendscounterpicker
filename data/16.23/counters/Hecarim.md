# Counters to Hecarim (patch 26.23)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Hecarim: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Hecarim wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Hecarim --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Rengar | +0.88 | +1.00 | +1.00 | +1.00 | +0.36 | – | +0.78 |
| 2 | Kayle | +0.87 | +1.00 | +1.00 | +1.00 | +0.58 | +1.00 | −0.38 |
| 3 | Zeri | +0.84 | +1.00 | +1.00 | +1.00 | +0.12 | +1.00 | +0.48 |
| 4 | Malphite | +0.84 | +1.00 | +1.00 | +1.00 | +0.18 | – | +0.55 |
| 5 | Vel'Koz | +0.84 | +1.00 | +1.00 | +1.00 | +0.32 | +1.00 | −0.22 |
| 6 | Annie | +0.84 | +1.00 | +1.00 | +1.00 | +0.21 | +1.00 | +0.09 |
| 7 | Ambessa | +0.83 | +1.00 | +1.00 | +1.00 | +0.25 | – | +0.23 |
| 8 | Rakan | +0.83 | +1.00 | +1.00 | +1.00 | +0.00 | +1.00 | +0.63 |
| 9 | Neeko | +0.82 | +1.00 | +1.00 | +1.00 | +0.20 | +1.00 | −0.15 |
| 10 | Milio | +0.82 | +1.00 | +0.95 | +1.00 | +0.26 | +1.00 | −0.15 |
| 11 | Morgana | +0.82 | +1.00 | +1.00 | +1.00 | +0.24 | +1.00 | −0.37 |
| 12 | Heimerdinger | +0.82 | +1.00 | +1.00 | +1.00 | +0.16 | +1.00 | −0.14 |
| 13 | Kog'Maw | +0.82 | +1.00 | +1.00 | +1.00 | +0.15 | +1.00 | −0.11 |
| 14 | Nautilus | +0.81 | +1.00 | +1.00 | +1.00 | +0.02 | +1.00 | +0.21 |
| 15 | Urgot | +0.81 | +1.00 | +1.00 | +1.00 | +0.25 | +1.00 | −0.49 |
| 16 | Nilah | +0.81 | +1.00 | +1.00 | +1.00 | +0.12 | – | +0.23 |
| 17 | Lucian | +0.81 | +1.00 | +1.00 | +1.00 | +0.12 | +1.00 | −0.15 |
| 18 | Lillia | +0.81 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.30 |
| 19 | Yorick | +0.81 | +1.00 | +1.00 | +1.00 | −0.10 | – | +0.88 |
| 20 | K'Sante | +0.81 | +1.00 | +1.00 | +1.00 | +0.23 | +1.00 | −0.50 |
| 21 | Camille | +0.81 | +1.00 | +1.00 | +1.00 | +0.00 | – | +0.53 |
| 22 | Teemo | +0.81 | +1.00 | +1.00 | +1.00 | +0.10 | +1.00 | −0.16 |
| 23 | Twisted Fate | +0.81 | +1.00 | +1.00 | +1.00 | +0.20 | +1.00 | −0.47 |
| 24 | Senna | +0.81 | +1.00 | +1.00 | +1.00 | +0.13 | +1.00 | −0.27 |
| 25 | Yunara | +0.81 | +1.00 | +1.00 | +1.00 | +0.13 | +1.00 | −0.28 |
| 26 | Aurora | +0.80 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | +0.07 |
| 27 | Ivern | +0.80 | +1.00 | +1.00 | +1.00 | +0.13 | +1.00 | −0.32 |
| 28 | Smolder | +0.80 | +1.00 | +1.00 | +1.00 | +0.17 | +1.00 | −0.46 |
| 29 | Ashe | +0.80 | +1.00 | +1.00 | +1.00 | +0.06 | +1.00 | −0.14 |
| 30 | Aphelios | +0.80 | +1.00 | +1.00 | +1.00 | +0.20 | +1.00 | −0.58 |
| 31 | Ahri | +0.80 | +1.00 | +1.00 | +1.00 | +0.06 | +1.00 | −0.18 |
| 32 | Warwick | +0.80 | +1.00 | +1.00 | +1.00 | +0.00 | – | +0.39 |
| 33 | Master Yi | +0.80 | +1.00 | +1.00 | +1.00 | −0.09 | – | +0.66 |
| 34 | Sejuani | +0.80 | +1.00 | +1.00 | +1.00 | +0.02 | – | +0.32 |
| 35 | Varus | +0.80 | +1.00 | +1.00 | +1.00 | +0.07 | +1.00 | −0.22 |
| 36 | Vayne | +0.80 | +1.00 | +1.00 | +1.00 | +0.08 | +1.00 | −0.28 |
| 37 | Draven | +0.80 | +1.00 | +1.00 | +1.00 | +0.06 | +1.00 | −0.20 |
| 38 | Poppy | +0.80 | +1.00 | +1.00 | +1.00 | +0.03 | – | +0.25 |
| 39 | Diana | +0.80 | +1.00 | +1.00 | +1.00 | +0.05 | – | +0.18 |
| 40 | Tristana | +0.80 | +1.00 | +1.00 | +1.00 | +0.07 | +1.00 | −0.29 |
| 41 | Jax | +0.80 | +1.00 | +1.00 | +1.00 | −0.15 | – | +0.77 |
| 42 | Lulu | +0.80 | +1.00 | +1.00 | +1.00 | +0.00 | +1.00 | −0.09 |
| 43 | Azir | +0.80 | +1.00 | +1.00 | +1.00 | +0.02 | +1.00 | −0.15 |
| 44 | Rell | +0.80 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | −0.03 |
| 45 | Cassiopeia | +0.79 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | −0.26 |
| 46 | Jayce | +0.79 | +1.00 | +1.00 | +1.00 | +0.05 | – | +0.14 |
| 47 | Brand | +0.79 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | −0.27 |
| 48 | Xayah | +0.79 | +1.00 | +1.00 | +1.00 | +0.14 | +1.00 | −0.55 |
| 49 | Swain | +0.79 | +1.00 | +1.00 | +1.00 | +0.06 | +1.00 | −0.33 |
| 50 | Jhin | +0.79 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | −0.27 |
| 51 | Yasuo | +0.79 | +1.00 | +1.00 | +1.00 | +0.03 | – | +0.19 |
| 52 | Udyr | +0.79 | +1.00 | +1.00 | +1.00 | −0.01 | – | +0.28 |
| 53 | Zilean | +0.79 | +1.00 | +1.00 | +1.00 | +0.02 | +1.00 | −0.24 |
| 54 | Mel | +0.79 | +1.00 | +1.00 | +0.95 | +0.08 | +1.00 | −0.21 |
| 55 | Trundle | +0.79 | +1.00 | +1.00 | +1.00 | −0.18 | – | +0.76 |
| 56 | Taric | +0.79 | +1.00 | +1.00 | +1.00 | +0.04 | – | +0.09 |
| 57 | Anivia | +0.79 | +1.00 | +1.00 | +1.00 | −0.15 | +1.00 | +0.24 |
| 58 | Hwei | +0.79 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | −0.13 |
| 59 | Janna | +0.79 | +1.00 | +1.00 | +1.00 | +0.03 | +1.00 | −0.31 |
| 60 | Shyvana | +0.79 | +1.00 | +1.00 | +1.00 | −0.06 | – | +0.37 |
| 61 | Shen | +0.79 | +1.00 | +1.00 | +1.00 | −0.01 | – | +0.23 |
| 62 | Nocturne | +0.79 | +1.00 | +1.00 | +1.00 | −0.17 | – | +0.69 |
| 63 | Mordekaiser | +0.79 | +1.00 | +1.00 | +1.00 | −0.03 | – | +0.25 |
| 64 | Kayn | +0.79 | +1.00 | +1.00 | +1.00 | −0.07 | – | +0.39 |
| 65 | Jinx | +0.79 | +0.99 | +0.99 | +1.00 | +0.07 | +0.94 | −0.28 |
| 66 | Malzahar | +0.79 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | −0.21 |
| 67 | Nasus | +0.79 | +1.00 | +1.00 | +1.00 | −0.11 | – | +0.49 |
| 68 | Sett | +0.79 | +1.00 | +1.00 | +1.00 | −0.01 | – | +0.20 |
| 69 | Gnar | +0.79 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | −0.32 |
| 70 | Amumu | +0.79 | +1.00 | +1.00 | +1.00 | −0.08 | – | +0.38 |
| 71 | Maokai | +0.78 | +1.00 | +1.00 | +1.00 | +0.06 | – | −0.05 |
| 72 | Ryze | +0.78 | +1.00 | +1.00 | +1.00 | +0.07 | +1.00 | −0.53 |
| 73 | Bel'Veth | +0.78 | +1.00 | +1.00 | +1.00 | +0.10 | – | −0.19 |
| 74 | Kled | +0.78 | +1.00 | +1.00 | +1.00 | −0.08 | – | +0.37 |
| 75 | Volibear | +0.78 | +1.00 | +1.00 | +1.00 | +0.02 | – | +0.06 |
| 76 | Fiora | +0.78 | +1.00 | +1.00 | +1.00 | −0.13 | – | +0.50 |
| 77 | Kennen | +0.78 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | −0.11 |
| 78 | Naafiri | +0.78 | +1.00 | +1.00 | +1.00 | +0.04 | – | −0.05 |
| 79 | Samira | +0.78 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | −0.31 |
| 80 | Ezreal | +0.78 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | −0.28 |
| 81 | Darius | +0.78 | +1.00 | +1.00 | +1.00 | +0.00 | – | +0.04 |
| 82 | Quinn | +0.78 | +1.00 | +1.00 | +1.00 | +0.07 | +1.00 | −0.64 |
| 83 | Tahm Kench | +0.78 | +1.00 | +1.00 | +1.00 | −0.08 | – | +0.24 |
| 84 | Leona | +0.78 | +1.00 | +1.00 | +1.00 | −0.04 | – | +0.09 |
| 85 | Bard | +0.78 | +0.95 | +0.95 | +1.00 | +0.10 | +1.00 | −0.29 |
| 86 | Ornn | +0.78 | +1.00 | +1.00 | +1.00 | +0.04 | – | −0.12 |
| 87 | Graves | +0.78 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | −0.61 |
| 88 | Zed | +0.78 | +1.00 | +1.00 | +1.00 | −0.14 | – | +0.36 |
| 89 | Kalista | +0.77 | +1.00 | +1.00 | +1.00 | −0.00 | +1.00 | −0.50 |
| 90 | Sivir | +0.77 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | −0.44 |
| 91 | Karma | +0.77 | +1.00 | +1.00 | +1.00 | −0.08 | +1.00 | −0.28 |
| 92 | Lee Sin | +0.77 | +1.00 | +1.00 | +1.00 | −0.13 | – | +0.29 |
| 93 | Corki | +0.77 | +1.00 | +1.00 | +1.00 | +0.00 | +1.00 | −0.55 |
| 94 | Garen | +0.77 | +1.00 | +1.00 | +1.00 | +0.07 | – | −0.29 |
| 95 | Rammus | +0.77 | +1.00 | +1.00 | +1.00 | −0.08 | – | +0.15 |
| 96 | Akali | +0.77 | +1.00 | +1.00 | +1.00 | +0.02 | – | −0.19 |
| 97 | Dr. Mundo | +0.77 | +1.00 | +1.00 | +1.00 | −0.07 | – | +0.06 |
| 98 | Illaoi | +0.77 | +1.00 | +1.00 | +1.00 | −0.06 | – | +0.01 |
| 99 | Renekton | +0.77 | +1.00 | +1.00 | +1.00 | −0.04 | – | −0.11 |
| 100 | Gwen | +0.77 | +1.00 | +1.00 | +1.00 | −0.07 | – | −0.01 |
| 101 | Pantheon | +0.76 | +1.00 | +1.00 | +1.00 | −0.08 | – | −0.02 |
| 102 | Viego | +0.76 | +1.00 | +1.00 | +1.00 | −0.05 | – | −0.12 |
| 103 | Braum | +0.76 | +1.00 | +1.00 | +1.00 | −0.10 | – | +0.01 |
| 104 | Olaf | +0.76 | +1.00 | +1.00 | +1.00 | −0.10 | – | −0.07 |
| 105 | Skarner | +0.76 | +1.00 | +1.00 | +1.00 | −0.09 | – | −0.13 |
| 106 | Singed | +0.76 | +1.00 | +1.00 | +1.00 | −0.09 | – | −0.11 |
| 107 | Kai'Sa | +0.76 | +1.00 | +1.00 | +1.00 | −0.11 | +1.00 | −0.56 |
| 108 | Rumble | +0.75 | +1.00 | +1.00 | +1.00 | −0.12 | – | −0.07 |
| 109 | Yone | +0.75 | +1.00 | +1.00 | +1.00 | −0.10 | – | −0.13 |
| 110 | Vi | +0.75 | +1.00 | +1.00 | +1.00 | −0.08 | – | −0.22 |
| 111 | Tryndamere | +0.75 | +1.00 | +1.00 | +1.00 | −0.15 | – | −0.04 |
| 112 | Alistar | +0.75 | +1.00 | +1.00 | +1.00 | −0.14 | – | −0.06 |
| 113 | Aatrox | +0.75 | +1.00 | +1.00 | +1.00 | −0.10 | – | −0.25 |
| 114 | Irelia | +0.75 | +1.00 | +1.00 | +1.00 | −0.12 | – | −0.20 |
| 115 | Zac | +0.74 | +1.00 | +1.00 | +1.00 | −0.15 | – | −0.21 |
| 116 | Xin Zhao | +0.74 | +1.00 | +1.00 | +1.00 | −0.18 | – | −0.13 |
| 117 | Ekko | +0.74 | +1.00 | +1.00 | +1.00 | −0.12 | – | −0.33 |
| 118 | Cho'Gath | +0.74 | +1.00 | +1.00 | +1.00 | −0.12 | – | −0.35 |
| 119 | Shaco | +0.74 | +1.00 | +1.00 | +1.00 | −0.12 | – | −0.34 |
| 120 | Zaahen | +0.74 | +1.00 | +1.00 | +1.00 | −0.18 | – | −0.20 |
| 121 | Wukong | +0.73 | +1.00 | +1.00 | +1.00 | −0.18 | – | −0.30 |
| 122 | Sion | +0.70 | +1.00 | +0.65 | +1.00 | −0.09 | – | +0.65 |
| 123 | Lux | +0.70 | +1.00 | +1.00 | +1.00 | +0.04 | +0.02 | −0.20 |
| 124 | Vex | +0.67 | +0.83 | +0.68 | +1.00 | −0.00 | +1.00 | −0.08 |
| 125 | Syndra | +0.62 | +1.00 | +1.00 | +1.00 | +0.28 | −1.00 | −0.38 |
| 126 | Elise | +0.61 | +1.00 | +1.00 | +1.00 | +0.11 | −1.00 | −0.06 |
| 127 | Caitlyn | +0.61 | +1.00 | +1.00 | +1.00 | +0.19 | −1.00 | −0.38 |
| 128 | Nidalee | +0.56 | +0.91 | +1.00 | +1.00 | −0.02 | −1.00 | −0.36 |
| 129 | Orianna | +0.55 | +0.00 | +1.00 | +1.00 | +0.07 | +1.00 | −0.22 |
| 130 | Miss Fortune | +0.51 | +1.00 | +1.00 | +0.00 | +0.10 | +0.00 | −0.05 |
| 131 | Akshan | +0.40 | +1.00 | +1.00 | −1.00 | +0.09 | +1.00 | −0.30 |
| 132 | Kassadin | +0.35 | +1.00 | +1.00 | −1.00 | −0.07 | – | +0.56 |
| 133 | Fizz | +0.33 | +1.00 | +1.00 | −1.00 | −0.07 | – | +0.10 |
| 134 | Jarvan IV | +0.28 | +1.00 | −1.00 | +1.00 | +0.06 | – | +0.76 |
| 135 | Gangplank | +0.24 | +1.00 | −1.00 | +1.00 | +0.09 | – | −0.04 |
| 136 | Rek'Sai | +0.21 | +1.00 | −1.00 | +1.00 | −0.01 | – | −0.13 |
| 137 | Blitzcrank | +0.21 | +1.00 | +1.00 | −1.00 | +0.01 | −1.00 | +0.09 |
| 138 | Gragas | +0.10 | +0.00 | +0.00 | +1.00 | −0.09 | −1.00 | +0.33 |
| 139 | Zyra | +0.10 | −1.00 | +0.94 | +1.00 | +0.12 | −1.00 | −0.15 |
| 140 | Karthus | −0.00 | +0.00 | +0.00 | +0.00 | +0.07 | +0.00 | −0.28 |
| 141 | Kindred | −0.06 | +0.00 | −1.00 | +1.00 | +0.09 | +0.00 | −0.43 |
| 142 | Zoe | −0.11 | +1.00 | −1.00 | −1.00 | −0.02 | +1.00 | −0.22 |
| 143 | Seraphine | −0.16 | −1.00 | +0.00 | +1.00 | +0.09 | −1.00 | −0.46 |
| 144 | Lissandra | −0.21 | −1.00 | −1.00 | +1.00 | −0.03 | +1.00 | −0.21 |
| 145 | Nami | −0.27 | −0.76 | −0.76 | +1.00 | +0.02 | −0.76 | −0.39 |
| 146 | LeBlanc | −0.31 | −1.00 | −1.00 | +1.00 | +0.02 | +0.00 | −0.23 |
| 147 | Riven | −0.34 | −1.00 | −1.00 | +1.00 | −0.12 | – | +0.30 |
| 148 | Yuumi | −0.34 | −1.00 | +1.00 | −1.00 | −0.09 | −1.00 | −0.58 |
| 149 | Viktor | −0.41 | −1.00 | −1.00 | +1.00 | +0.04 | −1.00 | −0.24 |
| 150 | Veigar | −0.53 | −0.38 | −1.00 | −1.00 | +0.17 | −0.03 | −0.23 |
| 151 | Ziggs | −0.56 | −1.00 | −1.00 | −1.00 | +0.35 | +1.00 | −0.24 |
| 152 | Briar | −0.57 | −1.00 | −1.00 | +0.24 | −0.29 | – | −0.35 |
| 153 | Twitch | −0.59 | −1.00 | −1.00 | +0.00 | +0.15 | −1.00 | −0.24 |
| 154 | Sona | −0.60 | −1.00 | −1.00 | +0.00 | +0.05 | −1.00 | −0.12 |
| 155 | Fiddlesticks | −0.60 | −1.00 | −1.00 | −1.00 | +0.02 | +1.00 | −0.12 |
| 156 | Soraka | −0.62 | −1.00 | −1.00 | −1.00 | −0.03 | +1.00 | −0.24 |
| 157 | Aurelion Sol | −0.73 | −1.00 | −1.00 | −1.00 | +0.49 | −1.00 | −0.10 |
| 158 | Sylas | −0.73 | −1.00 | −1.00 | −1.00 | +0.11 | – | +0.47 |
| 159 | Qiyana | −0.78 | −1.00 | −1.00 | −1.00 | −0.06 | – | +0.23 |
| 160 | Evelynn | −0.79 | −1.00 | −1.00 | −1.00 | +0.09 | – | −0.40 |
| 161 | Kha'Zix | −0.79 | −1.00 | −1.00 | −1.00 | −0.06 | – | +0.03 |
| 162 | Locke | −0.79 | −1.00 | −1.00 | −1.00 | −0.15 | – | +0.24 |
| 163 | Nunu & Willump | −0.80 | −1.00 | −1.00 | −1.00 | −0.05 | – | −0.15 |
| 164 | Vladimir | −0.80 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −0.09 |
| 165 | Taliyah | −0.81 | −1.00 | −1.00 | −1.00 | +0.08 | −1.00 | −0.36 |
| 166 | Galio | −0.81 | −1.00 | −1.00 | −1.00 | −0.09 | – | −0.26 |
| 167 | Talon | −0.81 | −1.00 | −1.00 | −1.00 | −0.14 | – | −0.17 |
| 168 | Xerath | −0.81 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −0.25 |
| 169 | Katarina | −0.81 | −1.00 | −1.00 | −1.00 | −0.15 | – | −0.16 |
| 170 | Thresh | −0.82 | −1.00 | −1.00 | −1.00 | −0.02 | −1.00 | −0.35 |
| 171 | Renata Glasc | −0.83 | −1.00 | −1.00 | −1.00 | +0.14 | −1.00 | −1.00 |
| 172 | Pyke | −0.85 | −1.00 | −1.00 | −1.00 | −0.22 | −1.00 | −0.32 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Hecarim's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Hecarim's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Hecarim` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Sivir (net +1.65)

- **1.00** spell shield: Spell Shield's spell shield blocks Hecarim's Onslaught of Shadows. Spell shield for 1.5 s, long enough to use ahead of Onslaught of Shadows. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Hecarim R Onslaught of Shadows)
- **0.75** spell shield: Spell Shield's spell shield blocks Hecarim's Devastating Charge. Spell shield for 1.5 s, long enough to use ahead of Devastating Charge. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Hecarim E Devastating Charge)
- **0.27** range: Sivir's basic attacks reach 325 units farther than Hecarim's (500 vs 175 attack range). Hecarim closes the gap with Devastating Charge, Onslaught of Shadows. (Sivir basic attacks → Hecarim basic attacks)

#### 2. Morgana (net +1.51)

- **1.00** cc immunity: Black Shield makes Morgana immune to Hecarim's Onslaught of Shadows (fear, slow). Immune for 5 s, long enough to use ahead of Onslaught of Shadows. (Morgana E Black Shield → Hecarim R Onslaught of Shadows)
- **0.80** cc immunity: Black Shield makes Morgana immune to Hecarim's Devastating Charge (airborne, stun). Immune for 5 s, long enough to use ahead of Devastating Charge. (Morgana E Black Shield → Hecarim E Devastating Charge)
- **0.11** range: Morgana's basic attacks reach 275 units farther than Hecarim's (450 vs 175 attack range). Hecarim closes the gap with Devastating Charge, Onslaught of Shadows. (Morgana basic attacks → Hecarim basic attacks)

#### 3. Nocturne (net +1.48)

- **1.00** spell shield: Shroud of Darkness's spell shield blocks Hecarim's Onslaught of Shadows. Spell shield for 1.5 s, long enough to use ahead of Onslaught of Shadows. A spell shield blocks only the first enemy ability that reaches it. (Nocturne W Shroud of Darkness → Hecarim R Onslaught of Shadows)
- **0.80** spell shield: Shroud of Darkness's spell shield blocks Hecarim's Devastating Charge. Spell shield for 1.5 s, long enough to use ahead of Devastating Charge. A spell shield blocks only the first enemy ability that reaches it. (Nocturne W Shroud of Darkness → Hecarim E Devastating Charge)
- **0.08** cc immunity: Paranoia is displacement immune, ignoring Hecarim's Devastating Charge (airborne) during it. Only during Paranoia. (Nocturne R Paranoia → Hecarim E Devastating Charge)

#### 4. Vladimir (net +1.45)

- **1.00** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Hecarim's Onslaught of Shadows. Untargetable for 2 s, long enough to use ahead of Onslaught of Shadows. (Vladimir W Sanguine Pool → Hecarim R Onslaught of Shadows)
- **0.80** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Hecarim's Devastating Charge. Untargetable for 2 s, long enough to use ahead of Devastating Charge. (Vladimir W Sanguine Pool → Hecarim E Devastating Charge)
- **0.10** range: Vladimir's basic attacks reach 275 units farther than Hecarim's (450 vs 175 attack range). Hecarim closes the gap with Devastating Charge, Onslaught of Shadows. (Vladimir basic attacks → Hecarim basic attacks)
- Watch out: Onslaught of Shadows's fear interrupts Vladimir's Tides of Blood (charge-up).

#### 5. Xayah (net +1.42)

- **1.00** untargetable: Featherstorm makes Xayah untargetable, dodging Hecarim's Onslaught of Shadows. Untargetable for 1.5 s, long enough to use ahead of Onslaught of Shadows. (Xayah R Featherstorm → Hecarim R Onslaught of Shadows)
- **0.40** untargetable: Featherstorm makes Xayah untargetable, dodging Hecarim's Devastating Charge. Untargetable for 1.5 s, long enough to use ahead of Devastating Charge. (Xayah R Featherstorm → Hecarim E Devastating Charge)
- **0.22** range: Xayah's basic attacks reach 350 units farther than Hecarim's (525 vs 175 attack range). Hecarim closes the gap with Devastating Charge, Onslaught of Shadows. (Xayah basic attacks → Hecarim basic attacks)

#### 6. Udyr (net +1.40)

- **1.00** cc immunity: Blazing Stampede makes Udyr immune to Hecarim's Onslaught of Shadows (fear, slow). Immune for 1.5 s, long enough to use ahead of Onslaught of Shadows. (Udyr E Blazing Stampede → Hecarim R Onslaught of Shadows)
- **0.80** cc immunity: Blazing Stampede makes Udyr immune to Hecarim's Devastating Charge (airborne, stun). Immune for 1.5 s, long enough to use ahead of Devastating Charge. (Udyr E Blazing Stampede → Hecarim E Devastating Charge)

#### 7. Master Yi (net +1.38)

- **1.00** untargetable: Alpha Strike makes Master Yi untargetable, dodging Hecarim's Onslaught of Shadows. Untargetable for ?; Onslaught of Shadows takes 1.37 s to land, enough to react. (Master Yi Q Alpha Strike → Hecarim R Onslaught of Shadows)
- **0.45** untargetable: Alpha Strike makes Master Yi untargetable, dodging Hecarim's Devastating Charge. Untargetable for ?; Devastating Charge lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. (Master Yi Q Alpha Strike → Hecarim E Devastating Charge)
- **0.20** cleanse: Highlander cleanses Hecarim's Onslaught of Shadows (slow) after it lands. 85 s cooldown; usable while crowd controlled. Doesn't remove fear. (Master Yi R Highlander → Hecarim R Onslaught of Shadows)
- Watch out: Onslaught of Shadows's fear interrupts Master Yi's Meditate (normal channel).

#### 8. Bard (net +1.34)

- **1.00** untargetable: Tempered Fate makes Bard untargetable, dodging Hecarim's Onslaught of Shadows. Untargetable for 2.5 s, long enough to use ahead of Onslaught of Shadows. (Bard R Tempered Fate → Hecarim R Onslaught of Shadows)
- **0.42** untargetable: Tempered Fate makes Bard untargetable, dodging Hecarim's Devastating Charge. Untargetable for 2.5 s, long enough to use ahead of Devastating Charge. (Bard R Tempered Fate → Hecarim E Devastating Charge)
- **0.21** range: Bard's basic attacks reach 325 units farther than Hecarim's (500 vs 175 attack range). Hecarim closes the gap with Devastating Charge, Onslaught of Shadows. (Bard basic attacks → Hecarim basic attacks)
- Watch out: Onslaught of Shadows is displacement immune, ignoring Bard's Tempered Fate (stasis) during it.

#### 9. Lissandra (net +1.33)

- **1.00** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Hecarim's Onslaught of Shadows. Untargetable for 2.5 s, long enough to use ahead of Onslaught of Shadows. (Lissandra R Frozen Tomb → Hecarim R Onslaught of Shadows)
- **0.42** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Hecarim's Devastating Charge. Untargetable for 2.5 s, long enough to use ahead of Devastating Charge. (Lissandra R Frozen Tomb → Hecarim E Devastating Charge)
- **0.14** range: Lissandra's basic attacks reach 375 units farther than Hecarim's (550 vs 175 attack range). Hecarim closes the gap with Devastating Charge, Onslaught of Shadows. (Lissandra basic attacks → Hecarim basic attacks)
- Watch out: Onslaught of Shadows is displacement immune, ignoring Lissandra's Frozen Tomb (knockdown) during it.

#### 10. Aurora (net +1.32)

- **1.00** untargetable: Between Worlds makes Aurora untargetable, dodging Hecarim's Onslaught of Shadows. Untargetable for 0.4 s; Onslaught of Shadows takes 1.37 s to land, enough to react. Does not destroy inbound projectiles. (Aurora R Between Worlds → Hecarim R Onslaught of Shadows)
- **0.24** untargetable: Between Worlds makes Aurora untargetable, dodging Hecarim's Devastating Charge. Untargetable for 0.4 s; Devastating Charge lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. Does not destroy inbound projectiles. (Aurora R Between Worlds → Hecarim E Devastating Charge)
- **0.18** range: Aurora's basic attacks reach 375 units farther than Hecarim's (550 vs 175 attack range). Hecarim closes the gap with Devastating Charge, Onslaught of Shadows. (Aurora basic attacks → Hecarim basic attacks)

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Sivir | +1.65 | 1.65 | 0.00 |  |
| 2 | Morgana | +1.51 | 1.51 | 0.00 |  |
| 3 | Nocturne | +1.48 | 1.48 | 0.00 |  |
| 4 | Vladimir | +1.45 | 1.50 | 0.05 |  |
| 5 | Xayah | +1.42 | 1.42 | 0.00 |  |
| 6 | Udyr | +1.40 | 1.40 | 0.00 |  |
| 7 | Master Yi | +1.38 | 1.48 | 0.10 |  |
| 8 | Bard | +1.34 | 1.42 | 0.08 |  |
| 9 | Lissandra | +1.33 | 1.38 | 0.05 |  |
| 10 | Aurora | +1.32 | 1.32 | 0.00 |  |
| 11 | Fiora | +1.31 | 1.31 | 0.00 |  |
| 12 | Gwen | +1.23 | 1.23 | 0.00 |  |
| 13 | Olaf | +1.21 | 1.21 | 0.00 |  |
| 14 | Maokai | +1.17 | 1.24 | 0.07 |  |
| 15 | Mel | +1.17 | 1.17 | 0.00 | projectile block (Rebuttal) |
| 16 | Fizz | +1.16 | 1.24 | 0.08 |  |
| 17 | Evelynn | +1.13 | 1.13 | 0.00 |  |
| 18 | Shaco | +1.13 | 1.13 | 0.00 |  |
| 19 | Gangplank | +1.12 | 1.12 | 0.00 |  |
| 20 | Rengar | +1.12 | 1.12 | 0.00 |  |
| 21 | Zed | +1.12 | 1.12 | 0.00 |  |
| 22 | Sion | +1.09 | 1.23 | 0.14 |  |
| 23 | Samira | +1.09 | 1.18 | 0.09 | projectile block (Blade Whirl) |
| 24 | Milio | +1.09 | 1.16 | 0.07 |  |
| 25 | Rek'Sai | +1.06 | 1.23 | 0.17 |  |
| 26 | Yuumi | +1.04 | 1.42 | 0.38 |  |
| 27 | Camille | +0.99 | 1.14 | 0.15 |  |
| 28 | Zaahen | +0.94 | 1.13 | 0.19 |  |
| 29 | Braum | +0.92 | 1.00 | 0.08 | projectile block (Unbreakable) |
| 30 | Kled | +0.87 | 1.12 | 0.25 |  |
| 31 | Kalista | +0.87 | 1.07 | 0.20 |  |
| 32 | Alistar | +0.85 | 0.97 | 0.12 |  |
| 33 | Kayle | +0.85 | 0.85 | 0.00 |  |
| 34 | Singed | +0.79 | 0.86 | 0.07 | grounding (Mega Adhesive) |
| 35 | Warwick | +0.73 | 1.24 | 0.51 |  |
| 36 | Cassiopeia | +0.72 | 0.72 | 0.00 | grounding (Miasma) |
| 37 | Yasuo | +0.70 | 1.00 | 0.30 | projectile block (Wind Wall) |
| 38 | Kayn | +0.69 | 1.13 | 0.44 |  |
| 39 | Mordekaiser | +0.69 | 0.84 | 0.15 |  |
| 40 | Teemo | +0.62 | 0.62 | 0.00 | blind (Blinding Dart) |
| 41 | Jax | +0.57 | 0.57 | 0.00 | attack dodge (Counter Strike) |
| 42 | Garen | +0.56 | 0.56 | 0.00 |  |
| 43 | Malzahar | +0.54 | 0.92 | 0.38 |  |
| 44 | Lulu | +0.44 | 0.52 | 0.08 |  |
| 45 | Vex | +0.42 | 0.45 | 0.03 |  |
| 46 | Xin Zhao | +0.41 | 0.60 | 0.19 |  |
| 47 | Nilah | +0.40 | 0.48 | 0.08 |  |
| 48 | Viktor | +0.35 | 0.39 | 0.04 |  |
| 49 | Aphelios | +0.34 | 0.34 | 0.00 |  |
| 50 | Jinx | +0.33 | 0.37 | 0.04 |  |
| 51 | Nasus | +0.33 | 0.33 | 0.00 |  |
| 52 | Varus | +0.31 | 0.36 | 0.05 |  |
| 53 | Veigar | +0.31 | 0.35 | 0.04 |  |
| 54 | Ahri | +0.30 | 0.34 | 0.04 |  |
| 55 | Zeri | +0.28 | 0.28 | 0.00 |  |
| 56 | Hwei | +0.27 | 0.34 | 0.07 |  |
| 57 | Kindred | +0.27 | 0.27 | 0.00 |  |
| 58 | Twitch | +0.27 | 0.27 | 0.00 |  |
| 59 | Sona | +0.26 | 0.26 | 0.00 |  |
| 60 | Ashe | +0.24 | 0.24 | 0.00 |  |
| 61 | Yunara | +0.24 | 0.24 | 0.00 |  |
| 62 | Heimerdinger | +0.22 | 0.22 | 0.00 |  |
| 63 | Kai'Sa | +0.22 | 0.22 | 0.00 |  |
| 64 | Senna | +0.22 | 0.22 | 0.00 |  |
| 65 | Pantheon | +0.21 | 0.69 | 0.48 |  |
| 66 | Vayne | +0.20 | 0.27 | 0.07 |  |
| 67 | Corki | +0.20 | 0.20 | 0.00 |  |
| 68 | Elise | +0.20 | 0.20 | 0.00 |  |
| 69 | Ezreal | +0.20 | 0.20 | 0.00 |  |
| 70 | Smolder | +0.20 | 0.20 | 0.00 |  |
| 71 | Zilean | +0.20 | 0.20 | 0.00 |  |
| 72 | Kennen | +0.18 | 0.18 | 0.00 |  |
| 73 | Lux | +0.18 | 0.18 | 0.00 |  |
| 74 | Nidalee | +0.18 | 0.18 | 0.00 |  |
| 75 | Renata Glasc | +0.17 | 0.24 | 0.07 |  |
| 76 | Seraphine | +0.17 | 0.17 | 0.00 |  |
| 77 | Soraka | +0.17 | 0.17 | 0.00 |  |
| 78 | Tristana | +0.16 | 0.24 | 0.08 |  |
| 79 | Kog'Maw | +0.16 | 0.16 | 0.00 |  |
| 80 | Draven | +0.15 | 0.22 | 0.07 |  |
| 81 | Annie | +0.15 | 0.15 | 0.00 |  |
| 82 | Brand | +0.14 | 0.14 | 0.00 |  |
| 83 | Graves | +0.14 | 0.14 | 0.00 |  |
| 84 | Zoe | +0.13 | 0.20 | 0.07 |  |
| 85 | Karma | +0.13 | 0.13 | 0.00 |  |
| 86 | LeBlanc | +0.13 | 0.13 | 0.00 |  |
| 87 | Shen | +0.12 | 0.57 | 0.45 | attack block (Spirit's Refuge) |
| 88 | Skarner | +0.12 | 0.12 | 0.00 |  |
| 89 | Rammus | +0.11 | 0.32 | 0.21 |  |
| 90 | Gnar | +0.11 | 0.19 | 0.08 |  |
| 91 | Jayce | +0.11 | 0.18 | 0.07 |  |
| 92 | Malphite | +0.08 | 0.29 | 0.21 |  |
| 93 | Orianna | +0.08 | 0.16 | 0.08 |  |
| 94 | Illaoi | +0.08 | 0.08 | 0.00 |  |
| 95 | Shyvana | +0.08 | 0.08 | 0.00 |  |
| 96 | Volibear | +0.08 | 0.08 | 0.00 |  |
| 97 | Poppy | +0.07 | 0.38 | 0.31 |  |
| 98 | Syndra | +0.07 | 0.14 | 0.07 |  |
| 99 | Neeko | +0.06 | 0.14 | 0.08 |  |
| 100 | Swain | +0.05 | 0.12 | 0.07 |  |
| 101 | Amumu | +0.05 | 0.10 | 0.05 |  |
| 102 | Ivern | +0.04 | 0.11 | 0.07 |  |
| 103 | Quinn | +0.03 | 0.22 | 0.19 |  |
| 104 | Aurelion Sol | +0.02 | 0.14 | 0.12 |  |
| 105 | Anivia | +0.01 | 0.16 | 0.15 |  |
| 106 | Sett | +0.01 | 0.08 | 0.07 |  |
| 107 | Katarina | 0.00 | 0.18 | 0.18 |  |
| 108 | Azir | 0.00 | 0.17 | 0.17 |  |
| 109 | Akali | 0.00 | 0.00 | 0.00 |  |
| 110 | Ambessa | 0.00 | 0.00 | 0.00 |  |
| 111 | Dr. Mundo | 0.00 | 0.00 | 0.00 |  |
| 112 | Ekko | 0.00 | 0.00 | 0.00 |  |
| 113 | Irelia | 0.00 | 0.00 | 0.00 |  |
| 114 | Kassadin | 0.00 | 0.00 | 0.00 |  |
| 115 | Kha'Zix | 0.00 | 0.00 | 0.00 |  |
| 116 | Leona | 0.00 | 0.00 | 0.00 |  |
| 117 | Locke | 0.00 | 0.00 | 0.00 |  |
| 118 | Renekton | 0.00 | 0.00 | 0.00 |  |
| 119 | Rumble | 0.00 | 0.00 | 0.00 |  |
| 120 | Talon | 0.00 | 0.00 | 0.00 |  |
| 121 | Taric | 0.00 | 0.00 | 0.00 |  |
| 122 | Tryndamere | 0.00 | 0.00 | 0.00 |  |
| 123 | Ziggs | -0.01 | 0.17 | 0.18 |  |
| 124 | K'Sante | -0.01 | 0.16 | 0.17 |  |
| 125 | Zyra | -0.01 | 0.16 | 0.17 |  |
| 126 | Urgot | -0.01 | 0.08 | 0.09 |  |
| 127 | Caitlyn | -0.02 | 0.24 | 0.26 |  |
| 128 | Thresh | -0.02 | 0.11 | 0.13 |  |
| 129 | Lillia | -0.03 | 0.05 | 0.08 |  |
| 130 | Akshan | -0.04 | 0.19 | 0.23 |  |
| 131 | Nunu & Willump | -0.05 | 0.31 | 0.36 |  |
| 132 | Lucian | -0.05 | 0.21 | 0.26 |  |
| 133 | Nami | -0.05 | 0.14 | 0.19 |  |
| 134 | Briar | -0.05 | 0.00 | 0.05 |  |
| 135 | Bel'Veth | -0.07 | 0.00 | 0.07 |  |
| 136 | Cho'Gath | -0.07 | 0.00 | 0.07 |  |
| 137 | Darius | -0.07 | 0.00 | 0.07 |  |
| 138 | Trundle | -0.07 | 0.00 | 0.07 |  |
| 139 | Miss Fortune | -0.08 | 0.20 | 0.28 |  |
| 140 | Yone | -0.08 | 0.18 | 0.26 |  |
| 141 | Ornn | -0.08 | 0.08 | 0.16 |  |
| 142 | Viego | -0.08 | 0.08 | 0.16 |  |
| 143 | Diana | -0.08 | 0.00 | 0.08 |  |
| 144 | Lee Sin | -0.08 | 0.00 | 0.08 |  |
| 145 | Qiyana | -0.08 | 0.00 | 0.08 |  |
| 146 | Jhin | -0.09 | 0.17 | 0.26 |  |
| 147 | Twisted Fate | -0.10 | 0.25 | 0.35 |  |
| 148 | Sylas | -0.10 | 0.00 | 0.10 |  |
| 149 | Zac | -0.11 | 0.20 | 0.31 |  |
| 150 | Vel'Koz | -0.12 | 0.16 | 0.28 |  |
| 151 | Nautilus | -0.12 | 0.00 | 0.12 |  |
| 152 | Pyke | -0.12 | 0.00 | 0.12 |  |
| 153 | Xerath | -0.15 | 0.16 | 0.31 |  |
| 154 | Rakan | -0.15 | 0.06 | 0.21 |  |
| 155 | Yorick | -0.15 | 0.00 | 0.15 |  |
| 156 | Karthus | -0.17 | 0.11 | 0.28 |  |
| 157 | Wukong | -0.17 | 0.00 | 0.17 |  |
| 158 | Aatrox | -0.18 | 0.00 | 0.18 |  |
| 159 | Blitzcrank | -0.19 | 0.00 | 0.19 |  |
| 160 | Ryze | -0.20 | 0.15 | 0.35 |  |
| 161 | Riven | -0.21 | 0.00 | 0.21 |  |
| 162 | Jarvan IV | -0.22 | 0.08 | 0.30 |  |
| 163 | Fiddlesticks | -0.25 | 0.11 | 0.36 |  |
| 164 | Gragas | -0.25 | 0.00 | 0.25 |  |
| 165 | Rell | -0.25 | 0.00 | 0.25 |  |
| 166 | Sejuani | -0.25 | 0.00 | 0.25 |  |
| 167 | Vi | -0.27 | 0.08 | 0.35 |  |
| 168 | Janna | -0.30 | 0.22 | 0.52 |  |
| 169 | Tahm Kench | -0.34 | 0.00 | 0.34 |  |
| 170 | Naafiri | -0.40 | 0.00 | 0.40 |  |
| 171 | Taliyah | -0.47 | 0.16 | 0.63 |  |
| 172 | Galio | -0.67 | 0.00 | 0.67 |  |

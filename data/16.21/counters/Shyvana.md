# Counters to Shyvana (patch 26.21)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Shyvana: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Shyvana wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Shyvana --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Kayle | +0.89 | +1.00 | +1.00 | +1.00 | +0.57 | +1.00 | +0.00 |
| 2 | K'Sante | +0.85 | +1.00 | +1.00 | +1.00 | +0.20 | +1.00 | +0.35 |
| 3 | Teemo | +0.84 | +1.00 | +1.00 | +1.00 | +0.21 | +1.00 | +0.17 |
| 4 | Ashe | +0.84 | +1.00 | +1.00 | +1.00 | +0.22 | +1.00 | +0.09 |
| 5 | Fiora | +0.81 | +1.00 | +1.00 | +1.00 | −0.14 | – | +1.00 |
| 6 | Sivir | +0.79 | +1.00 | +1.00 | +1.00 | +0.10 | +1.00 | −0.45 |
| 7 | Nasus | +0.77 | +1.00 | +1.00 | +1.00 | −0.17 | – | +0.44 |
| 8 | Yasuo | +0.77 | +0.94 | +0.92 | +0.93 | +0.07 | – | +0.64 |
| 9 | Trundle | +0.76 | +1.00 | +1.00 | +1.00 | −0.20 | – | +0.23 |
| 10 | Ivern | +0.75 | +1.00 | +1.00 | +1.00 | −0.01 | +0.83 | −0.60 |
| 11 | Lulu | +0.62 | +1.00 | +1.00 | +1.00 | +0.15 | −1.00 | −0.06 |
| 12 | Zaahen | +0.45 | +0.51 | +0.43 | +0.80 | −0.10 | – | +0.44 |
| 13 | Quinn | +0.36 | +1.00 | +1.00 | −1.00 | +0.03 | +1.00 | −0.95 |
| 14 | Annie | +0.33 | −1.00 | +1.00 | +1.00 | +0.19 | +1.00 | +0.10 |
| 15 | Tryndamere | +0.23 | +1.00 | −0.93 | +1.00 | −0.16 | – | +0.35 |
| 16 | Yunara | +0.11 | +0.84 | +0.81 | −1.00 | +0.22 | −1.00 | −0.73 |
| 17 | Corki | −0.13 | −1.00 | +1.00 | −1.00 | +0.07 | +1.00 | −0.88 |
| 18 | Gangplank | −0.17 | +1.00 | −1.00 | −1.00 | +0.23 | – | +0.23 |
| 19 | Hwei | −0.20 | +0.65 | −1.00 | −0.18 | +0.14 | −1.00 | +0.04 |
| 20 | Kog'Maw | −0.24 | −1.00 | +0.50 | +0.00 | +0.09 | −1.00 | −0.49 |
| 21 | Vayne | −0.24 | −1.00 | +0.56 | −1.00 | +0.16 | +0.00 | +0.86 |
| 22 | Aatrox | −0.27 | −1.00 | +1.00 | −1.00 | +0.00 | – | −0.93 |
| 23 | Yorick | −0.31 | −1.00 | −1.00 | +1.00 | −0.06 | – | +0.53 |
| 24 | Orianna | −0.40 | −1.00 | −1.00 | +1.00 | +0.18 | −1.00 | −0.57 |
| 25 | Heimerdinger | −0.41 | −1.00 | −1.00 | +1.00 | +0.16 | −1.00 | −0.59 |
| 26 | Milio | −0.46 | −1.00 | −1.00 | +0.71 | +0.29 | −1.00 | −0.86 |
| 27 | Karma | −0.49 | −1.00 | −1.00 | +0.63 | +0.02 | −1.00 | −0.46 |
| 28 | Jax | −0.54 | −0.67 | −0.49 | −1.00 | −0.01 | – | +0.20 |
| 29 | Jinx | −0.54 | −1.00 | −1.00 | +0.34 | +0.10 | −1.00 | −0.52 |
| 30 | Zeri | −0.54 | −1.00 | −1.00 | −0.73 | +0.02 | +1.00 | +0.00 |
| 31 | Aphelios | −0.57 | −1.00 | +0.00 | −0.99 | +0.12 | −1.00 | −0.91 |
| 32 | Malphite | −0.58 | −1.00 | −1.00 | −1.00 | +0.01 | +1.00 | +0.48 |
| 33 | Kalista | −0.58 | −1.00 | −1.00 | −1.00 | +0.12 | +1.00 | +0.00 |
| 34 | Jayce | −0.59 | −1.00 | −1.00 | −1.00 | +0.08 | +1.00 | −0.04 |
| 35 | Tahm Kench | −0.59 | −1.00 | −1.00 | −1.00 | +0.11 | +1.00 | −0.14 |
| 36 | Rell | −0.61 | −1.00 | −1.00 | −1.00 | +0.07 | +1.00 | −0.36 |
| 37 | Kennen | −0.61 | −0.74 | −1.00 | −1.00 | −0.12 | +0.28 | +0.30 |
| 38 | Anivia | −0.64 | −0.75 | −0.92 | −1.00 | −0.11 | +0.11 | −0.34 |
| 39 | Twisted Fate | −0.65 | −0.28 | −1.00 | −1.00 | +0.12 | −1.00 | −0.85 |
| 40 | Rammus | −0.65 | −1.00 | −1.00 | −1.00 | −0.27 | +1.00 | −0.13 |
| 41 | Nilah | −0.65 | −1.00 | −1.00 | −0.50 | +0.11 | – | +0.00 |
| 42 | Irelia | −0.67 | −1.00 | −1.00 | −1.00 | +0.10 | +0.32 | −0.40 |
| 43 | Ambessa | −0.67 | −1.00 | −1.00 | −1.00 | +0.11 | +0.00 | +0.20 |
| 44 | Poppy | −0.70 | −1.00 | −1.00 | −1.00 | +0.28 | – | +0.49 |
| 45 | Rengar | −0.72 | −1.00 | −1.00 | −1.00 | +0.34 | – | −0.04 |
| 46 | Morgana | −0.74 | −0.84 | −0.95 | −0.99 | +0.16 | −1.00 | −0.30 |
| 47 | Aurelion Sol | −0.75 | −1.00 | −1.00 | −1.00 | +0.49 | −1.00 | −0.44 |
| 48 | Udyr | −0.75 | −1.00 | −1.00 | −1.00 | −0.14 | – | +0.94 |
| 49 | Neeko | −0.75 | −1.00 | −1.00 | −0.83 | +0.19 | −1.00 | −0.24 |
| 50 | Camille | −0.75 | −1.00 | −1.00 | −1.00 | −0.00 | – | +0.44 |
| 51 | Riven | −0.75 | −1.00 | −1.00 | −1.00 | +0.15 | – | −0.03 |
| 52 | Dr. Mundo | −0.75 | −1.00 | −1.00 | −1.00 | −0.02 | – | +0.50 |
| 53 | Master Yi | −0.75 | −1.00 | −1.00 | −1.00 | −0.07 | – | +0.63 |
| 54 | Gnar | −0.76 | −1.00 | −1.00 | −1.00 | +0.21 | −1.00 | +0.27 |
| 55 | Xayah | −0.76 | −1.00 | −1.00 | −1.00 | +0.20 | −1.00 | +0.23 |
| 56 | Jarvan IV | −0.76 | −1.00 | −1.00 | −1.00 | +0.07 | – | +0.13 |
| 57 | Sion | −0.76 | −1.00 | −1.00 | −1.00 | −0.04 | – | +0.39 |
| 58 | Sett | −0.76 | −1.00 | −1.00 | −1.00 | +0.13 | – | −0.13 |
| 59 | Evelynn | −0.76 | −1.00 | −1.00 | −1.00 | +0.23 | −1.00 | +0.04 |
| 60 | Pantheon | −0.76 | −1.00 | −1.00 | −1.00 | +0.00 | – | +0.23 |
| 61 | Gwen | −0.77 | −1.00 | −1.00 | −1.00 | +0.02 | – | +0.15 |
| 62 | Kha'Zix | −0.77 | −1.00 | −1.00 | −1.00 | −0.09 | – | +0.46 |
| 63 | Diana | −0.77 | −1.00 | −1.00 | −1.00 | +0.03 | – | +0.09 |
| 64 | Viego | −0.77 | −1.00 | −1.00 | −1.00 | +0.08 | – | −0.07 |
| 65 | Kassadin | −0.77 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | +0.63 |
| 66 | Warwick | −0.77 | −1.00 | −1.00 | −1.00 | −0.00 | −1.00 | +0.55 |
| 67 | Hecarim | −0.77 | −1.00 | −1.00 | −1.00 | +0.02 | – | +0.01 |
| 68 | Azir | −0.77 | −1.00 | −1.00 | −1.00 | +0.09 | −1.00 | +0.25 |
| 69 | Zed | −0.78 | −1.00 | −1.00 | −1.00 | −0.15 | – | +0.48 |
| 70 | Amumu | −0.78 | −1.00 | −1.00 | −1.00 | +0.00 | −1.00 | +0.44 |
| 71 | Cassiopeia | −0.78 | −1.00 | −1.00 | −1.00 | +0.24 | −1.00 | −0.28 |
| 72 | Shen | −0.78 | −1.00 | −1.00 | −1.00 | −0.03 | – | +0.06 |
| 73 | Rakan | −0.78 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | +0.46 |
| 74 | Ahri | −0.78 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | +0.15 |
| 75 | Elise | −0.79 | −1.00 | −1.00 | −1.00 | +0.13 | −1.00 | −0.11 |
| 76 | Garen | −0.79 | −1.00 | −1.00 | −1.00 | +0.13 | – | −0.54 |
| 77 | Wukong | −0.79 | −1.00 | −1.00 | −1.00 | +0.06 | – | −0.34 |
| 78 | Lissandra | −0.79 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | +0.36 |
| 79 | Nocturne | −0.79 | −1.00 | −1.00 | −1.00 | −0.17 | – | +0.31 |
| 80 | Akali | −0.79 | −1.00 | −1.00 | −1.00 | +0.05 | – | −0.36 |
| 81 | Gragas | −0.79 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | +0.03 |
| 82 | Taric | −0.79 | −1.00 | −1.00 | −1.00 | −0.04 | – | −0.13 |
| 83 | Fiddlesticks | −0.79 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | +0.15 |
| 84 | Darius | −0.79 | −1.00 | −1.00 | −1.00 | +0.03 | – | −0.34 |
| 85 | Nautilus | −0.79 | −1.00 | −1.00 | −1.00 | +0.00 | −1.00 | +0.14 |
| 86 | Aurora | −0.79 | −1.00 | −1.00 | −1.00 | +0.09 | −1.00 | −0.13 |
| 87 | Sejuani | −0.80 | −1.00 | −1.00 | −1.00 | −0.12 | – | +0.01 |
| 88 | Renekton | −0.80 | −1.00 | −1.00 | −1.00 | −0.09 | – | −0.06 |
| 89 | Illaoi | −0.80 | −1.00 | −1.00 | −1.00 | −0.02 | – | −0.28 |
| 90 | Alistar | −0.80 | −1.00 | −1.00 | −1.00 | −0.02 | −1.00 | +0.09 |
| 91 | Galio | −0.80 | −1.00 | −1.00 | −1.00 | +0.02 | – | −0.42 |
| 92 | Bard | −0.80 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.15 |
| 93 | Singed | −0.80 | −1.00 | −1.00 | −1.00 | −0.14 | – | +0.04 |
| 94 | Lucian | −0.80 | −1.00 | −1.00 | −1.00 | +0.12 | −1.00 | −0.33 |
| 95 | Olaf | −0.80 | −1.00 | −1.00 | −1.00 | −0.09 | – | −0.11 |
| 96 | Varus | −0.80 | −1.00 | −1.00 | −1.00 | +0.12 | −1.00 | −0.35 |
| 97 | Naafiri | −0.80 | −1.00 | −1.00 | −1.00 | −0.03 | – | −0.31 |
| 98 | Ziggs | −0.80 | −1.00 | −1.00 | −1.00 | +0.27 | −1.00 | −0.82 |
| 99 | Volibear | −0.80 | −1.00 | −1.00 | −1.00 | −0.16 | – | +0.05 |
| 100 | Sylas | −0.80 | −1.00 | −1.00 | −1.00 | +0.01 | – | −0.49 |
| 101 | Urgot | −0.80 | −1.00 | −1.00 | −1.00 | +0.20 | −1.00 | −0.65 |
| 102 | Taliyah | −0.80 | −1.00 | −1.00 | −1.00 | +0.09 | −1.00 | −0.36 |
| 103 | Rek'Sai | −0.80 | −1.00 | −1.00 | −1.00 | −0.09 | – | −0.21 |
| 104 | Miss Fortune | −0.80 | −1.00 | −1.00 | −1.00 | +0.17 | −1.00 | −0.59 |
| 105 | Rumble | −0.81 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.46 |
| 106 | Lillia | −0.81 | −1.00 | −1.00 | −1.00 | −0.06 | −1.00 | +0.04 |
| 107 | Cho'Gath | −0.81 | −1.00 | −1.00 | −1.00 | +0.05 | – | −0.69 |
| 108 | Soraka | −0.81 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.32 |
| 109 | Zilean | −0.81 | −1.00 | −1.00 | −1.00 | +0.13 | −1.00 | −0.59 |
| 110 | Zac | −0.81 | −1.00 | −1.00 | −1.00 | −0.14 | – | −0.15 |
| 111 | Tristana | −0.81 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | −0.24 |
| 112 | Ornn | −0.81 | −1.00 | −1.00 | −1.00 | +0.11 | −1.00 | −0.54 |
| 113 | Seraphine | −0.81 | −1.00 | −1.00 | −1.00 | +0.08 | −1.00 | −0.44 |
| 114 | Twitch | −0.81 | −1.00 | −1.00 | −1.00 | +0.14 | −1.00 | −0.61 |
| 115 | Jhin | −0.81 | −1.00 | −1.00 | −1.00 | +0.09 | −1.00 | −0.49 |
| 116 | Shaco | −0.81 | −1.00 | −1.00 | −1.00 | −0.06 | – | −0.41 |
| 117 | Blitzcrank | −0.81 | −1.00 | −1.00 | −1.00 | +0.00 | −1.00 | −0.23 |
| 118 | Kled | −0.81 | −1.00 | −1.00 | −1.00 | −0.09 | – | −0.34 |
| 119 | Vex | −0.81 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.35 |
| 120 | Karthus | −0.81 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.34 |
| 121 | Renata Glasc | −0.81 | −1.00 | −1.00 | −1.00 | +0.21 | −1.00 | −0.88 |
| 122 | Locke | −0.81 | −1.00 | −1.00 | −1.00 | −0.18 | – | −0.08 |
| 123 | Sona | −0.81 | −1.00 | −1.00 | −1.00 | +0.12 | −1.00 | −0.62 |
| 124 | Nunu & Willump | −0.81 | −1.00 | −1.00 | −1.00 | −0.17 | – | −0.13 |
| 125 | Swain | −0.81 | −1.00 | −1.00 | −1.00 | +0.08 | −1.00 | −0.50 |
| 126 | Kayn | −0.81 | −1.00 | −1.00 | −1.00 | −0.05 | – | −0.51 |
| 127 | Leona | −0.81 | −1.00 | −1.00 | −1.00 | −0.11 | −1.00 | +0.03 |
| 128 | Xerath | −0.82 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | −0.45 |
| 129 | Lee Sin | −0.82 | −1.00 | −1.00 | −1.00 | −0.06 | – | −0.50 |
| 130 | Senna | −0.82 | −1.00 | −1.00 | −1.00 | +0.10 | −1.00 | −0.62 |
| 131 | Yone | −0.82 | −1.00 | −1.00 | −1.00 | −0.10 | – | −0.41 |
| 132 | Mel | −0.82 | −1.00 | −1.00 | −1.00 | +0.15 | −1.00 | −0.79 |
| 133 | Vel'Koz | −0.82 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.49 |
| 134 | Zoe | −0.82 | −1.00 | −1.00 | −1.00 | +0.10 | −1.00 | −0.66 |
| 135 | Bel'Veth | −0.82 | −1.00 | −1.00 | −1.00 | +0.06 | – | −0.92 |
| 136 | Mordekaiser | −0.82 | −1.00 | −1.00 | −1.00 | −0.06 | −1.00 | −0.22 |
| 137 | Akshan | −0.82 | −1.00 | −1.00 | −1.00 | +0.12 | −1.00 | −0.78 |
| 138 | Viktor | −0.82 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.58 |
| 139 | Vi | −0.82 | −1.00 | −1.00 | −1.00 | −0.07 | – | −0.58 |
| 140 | Zyra | −0.82 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | −0.60 |
| 141 | Smolder | −0.82 | −1.00 | −1.00 | −1.00 | +0.10 | −1.00 | −0.76 |
| 142 | Xin Zhao | −0.82 | −1.00 | −1.00 | −1.00 | −0.09 | – | −0.56 |
| 143 | Maokai | −0.82 | −1.00 | −1.00 | −1.00 | +0.10 | −1.00 | −0.77 |
| 144 | Briar | −0.82 | −1.00 | −1.00 | −1.00 | −0.09 | – | −0.55 |
| 145 | Syndra | −0.82 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.59 |
| 146 | Caitlyn | −0.83 | −1.00 | −1.00 | −1.00 | +0.09 | −1.00 | −0.79 |
| 147 | Braum | −0.83 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | −0.39 |
| 148 | Graves | −0.83 | −1.00 | −1.00 | −1.00 | +0.13 | −1.00 | −0.90 |
| 149 | Vladimir | −0.83 | −1.00 | −1.00 | −1.00 | −0.12 | −1.00 | −0.20 |
| 150 | Veigar | −0.83 | −1.00 | −1.00 | −1.00 | +0.08 | −1.00 | −0.80 |
| 151 | Janna | −0.83 | −1.00 | −1.00 | −1.00 | +0.14 | −1.00 | −1.00 |
| 152 | Malzahar | −0.83 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | −0.78 |
| 153 | Kindred | −0.83 | −1.00 | −1.00 | −1.00 | −0.02 | −1.00 | −0.56 |
| 154 | Ryze | −0.83 | −1.00 | −1.00 | −1.00 | +0.12 | −1.00 | −1.00 |
| 155 | Ekko | −0.83 | −1.00 | −1.00 | −1.00 | −0.22 | – | −0.32 |
| 156 | Nami | −0.83 | −1.00 | −1.00 | −1.00 | +0.11 | −1.00 | −0.99 |
| 157 | Ezreal | −0.83 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | −0.66 |
| 158 | Brand | −0.83 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.87 |
| 159 | Lux | −0.83 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.80 |
| 160 | Fizz | −0.84 | −1.00 | −1.00 | −1.00 | −0.12 | −1.00 | −0.34 |
| 161 | Yuumi | −0.84 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | −0.80 |
| 162 | Nidalee | −0.84 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −1.00 |
| 163 | Draven | −0.84 | −1.00 | −1.00 | −1.00 | +0.00 | −1.00 | −0.88 |
| 164 | Skarner | −0.84 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | −0.76 |
| 165 | Samira | −0.85 | −1.00 | −1.00 | −1.00 | −0.05 | −1.00 | −0.78 |
| 166 | LeBlanc | −0.86 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | −0.90 |
| 167 | Thresh | −0.86 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | −0.93 |
| 168 | Talon | −0.86 | −1.00 | −1.00 | −1.00 | −0.20 | −1.00 | −0.57 |
| 169 | Katarina | −0.86 | −1.00 | −1.00 | −1.00 | −0.19 | −1.00 | −0.67 |
| 170 | Qiyana | −0.86 | −1.00 | −1.00 | −1.00 | −0.20 | −1.00 | −0.66 |
| 171 | Kai'Sa | −0.87 | −1.00 | −1.00 | −1.00 | −0.17 | −1.00 | −0.97 |
| 172 | Pyke | −0.88 | −1.00 | −1.00 | −1.00 | −0.21 | −1.00 | −0.95 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Shyvana's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Shyvana's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Shyvana` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Sivir (net +1.17)

- **0.73** spell shield: Spell Shield's spell shield blocks Shyvana's Dragon's Descent. Spell shield for 1.5 s, long enough to use ahead of Dragon's Descent. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Shyvana R Dragon's Descent)
- **0.44** range: Sivir's basic attacks reach 350 units farther than Shyvana's (500 vs 150 attack range). Shyvana closes the gap with Dragon's Descent. (Sivir basic attacks → Shyvana basic attacks)

#### 2. Udyr (net +1.06)

- **1.00** cc immunity: Blazing Stampede makes Udyr immune to Shyvana's Dragon's Descent (fear, slow). Immune for 1.5 s, long enough to use ahead of Dragon's Descent. (Udyr E Blazing Stampede → Shyvana R Dragon's Descent)
- **0.11** cc immunity: Blazing Stampede makes Udyr immune to Shyvana's Molten Burst (slow). Immune for 1.5 s, long enough to use ahead of Molten Burst. (Udyr E Blazing Stampede → Shyvana E Molten Burst)

#### 3. Fizz (net +1.04)

- **1.00** untargetable: Playful makes Fizz untargetable, dodging Shyvana's Dragon's Descent. Untargetable for 0.75 s; Dragon's Descent takes 0.25 s to land, enough to react. (Fizz E Playful → Shyvana R Dragon's Descent)
- **0.23** untargetable: Playful makes Fizz untargetable, dodging Shyvana's Emberstrike. Untargetable for 0.75 s; Emberstrike lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. (Fizz E Playful → Shyvana Q Emberstrike)
- Watch out: Dragon's Descent is displacement immune, ignoring Fizz's Chum the Waters (airborne) during it.

#### 4. Maokai (net +1.04)

- **1.00** untargetable: Twisted Advance makes Maokai untargetable, dodging Shyvana's Dragon's Descent. Untargetable for 1.4 s; Dragon's Descent takes 0.25 s to land, enough to react. (Maokai W Twisted Advance → Shyvana R Dragon's Descent)
- **0.21** untargetable: Twisted Advance makes Maokai untargetable, dodging Shyvana's Emberstrike. Untargetable for 1.4 s; Emberstrike lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. (Maokai W Twisted Advance → Shyvana Q Emberstrike)
- Watch out: Dragon's Descent is displacement immune, ignoring Maokai's Bramble Smash (airborne) during it.

#### 5. Yuumi (net +1.03)

- **1.00** untargetable: You and Me! makes Yuumi untargetable, dodging Shyvana's Dragon's Descent. Untargetable for ?; Dragon's Descent takes 0.25 s to land, enough to react. Does not destroy inbound projectiles, special cased to be targetable to turrets. (Yuumi W You and Me! → Shyvana R Dragon's Descent)
- **0.30** range: Yuumi's basic attacks reach 275 units farther than Shyvana's (425 vs 150 attack range). Shyvana closes the gap with Dragon's Descent. (Yuumi basic attacks → Shyvana basic attacks)
- **0.27** untargetable: You and Me! makes Yuumi untargetable, dodging Shyvana's Emberstrike. Untargetable for ?; Emberstrike lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. Does not destroy inbound projectiles, special cased to be targetable to turrets. (Yuumi W You and Me! → Shyvana Q Emberstrike)
- Watch out: Dragon's Descent's fear interrupts Yuumi's Final Chapter (normal channel).

#### 6. Vladimir (net +1.00)

- **0.78** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Shyvana's Dragon's Descent. Untargetable for 2 s, long enough to use ahead of Dragon's Descent. (Vladimir W Sanguine Pool → Shyvana R Dragon's Descent)
- **0.28** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Shyvana's Emberstrike. Untargetable for 2 s, long enough to use ahead of Emberstrike. (Vladimir W Sanguine Pool → Shyvana Q Emberstrike)
- **0.16** range: Vladimir's basic attacks reach 300 units farther than Shyvana's (450 vs 150 attack range). Shyvana closes the gap with Dragon's Descent. (Vladimir basic attacks → Shyvana basic attacks)
- Watch out: Dragon's Descent's fear interrupts Vladimir's Tides of Blood (charge-up).

#### 7. Morgana (net +1.00)

- **0.78** cc immunity: Black Shield makes Morgana immune to Shyvana's Dragon's Descent (fear, slow). Immune for 5 s, long enough to use ahead of Dragon's Descent. (Morgana E Black Shield → Shyvana R Dragon's Descent)
- **0.18** range: Morgana's basic attacks reach 300 units farther than Shyvana's (450 vs 150 attack range). Shyvana closes the gap with Dragon's Descent. (Morgana basic attacks → Shyvana basic attacks)
- **0.08** cc immunity: Black Shield makes Morgana immune to Shyvana's Molten Burst (slow). Immune for 5 s, long enough to use ahead of Molten Burst. (Morgana E Black Shield → Shyvana E Molten Burst)

#### 8. Fiora (net +0.98)

- **0.88** parry: Riposte parries Shyvana's Dragon's Descent and stuns back. Parry for 0.75 s; Dragon's Descent takes 0.25 s to land, enough to react. Negating Dragon's Descent's immobilizing effect turns Riposte's slow into a stun (2 s). (Fiora W Riposte → Shyvana R Dragon's Descent)
- **0.17** parry: Riposte parries Shyvana's Emberstrike. Parry for 0.75 s; Emberstrike lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. (Fiora W Riposte → Shyvana Q Emberstrike)
- **0.07** attack speed slow: Riposte cuts Shyvana's attack speed by 25% for 2 s. 2 s on a 16 s cooldown. (Fiora W Riposte → Shyvana basic attacks)

#### 9. Xayah (net +0.92)

- **0.46** untargetable: Featherstorm makes Xayah untargetable, dodging Shyvana's Dragon's Descent. Untargetable for 1.5 s, long enough to use ahead of Dragon's Descent. (Xayah R Featherstorm → Shyvana R Dragon's Descent)
- **0.36** range: Xayah's basic attacks reach 375 units farther than Shyvana's (525 vs 150 attack range). Shyvana closes the gap with Dragon's Descent. (Xayah basic attacks → Shyvana basic attacks)
- **0.20** untargetable: Featherstorm makes Xayah untargetable, dodging Shyvana's Emberstrike. Untargetable for 1.5 s, long enough to use ahead of Emberstrike. (Xayah R Featherstorm → Shyvana Q Emberstrike)

#### 10. Nocturne (net +0.90)

- **0.90** spell shield: Shroud of Darkness's spell shield blocks Shyvana's Dragon's Descent. Spell shield for 1.5 s, long enough to use ahead of Dragon's Descent. A spell shield blocks only the first enemy ability that reaches it. (Nocturne W Shroud of Darkness → Shyvana R Dragon's Descent)

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Sivir | +1.17 | 1.17 | 0.00 |  |
| 2 | Udyr | +1.06 | 1.06 | 0.00 |  |
| 3 | Fizz | +1.04 | 1.12 | 0.08 |  |
| 4 | Maokai | +1.04 | 1.11 | 0.07 |  |
| 5 | Yuumi | +1.03 | 1.44 | 0.41 |  |
| 6 | Vladimir | +1.00 | 1.08 | 0.08 |  |
| 7 | Morgana | +1.00 | 1.00 | 0.00 |  |
| 8 | Fiora | +0.98 | 0.98 | 0.00 |  |
| 9 | Xayah | +0.92 | 0.92 | 0.00 |  |
| 10 | Nocturne | +0.90 | 0.90 | 0.00 |  |
| 11 | Bard | +0.84 | 0.92 | 0.08 |  |
| 12 | Rengar | +0.84 | 0.84 | 0.00 |  |
| 13 | Aurora | +0.81 | 0.81 | 0.00 |  |
| 14 | Gwen | +0.81 | 0.81 | 0.00 |  |
| 15 | Milio | +0.80 | 0.87 | 0.07 |  |
| 16 | Master Yi | +0.75 | 0.98 | 0.23 |  |
| 17 | Lissandra | +0.75 | 0.80 | 0.05 |  |
| 18 | Cassiopeia | +0.70 | 0.70 | 0.00 | grounding (Miasma) |
| 19 | Gangplank | +0.70 | 0.70 | 0.00 |  |
| 20 | Kayle | +0.70 | 0.70 | 0.00 |  |
| 21 | Teemo | +0.70 | 0.70 | 0.00 |  |
| 22 | Singed | +0.69 | 0.76 | 0.07 | grounding (Mega Adhesive) |
| 23 | Lulu | +0.55 | 0.63 | 0.08 |  |
| 24 | Evelynn | +0.54 | 0.54 | 0.00 |  |
| 25 | Shaco | +0.54 | 0.54 | 0.00 |  |
| 26 | Mel | +0.53 | 0.53 | 0.00 |  |
| 27 | Garen | +0.52 | 0.52 | 0.00 |  |
| 28 | Zed | +0.52 | 0.52 | 0.00 |  |
| 29 | Aphelios | +0.51 | 0.51 | 0.00 |  |
| 30 | Olaf | +0.51 | 0.51 | 0.00 |  |
| 31 | Kalista | +0.49 | 0.68 | 0.19 |  |
| 32 | Samira | +0.47 | 0.56 | 0.09 |  |
| 33 | Kindred | +0.44 | 0.44 | 0.00 |  |
| 34 | Zeri | +0.44 | 0.44 | 0.00 |  |
| 35 | Twitch | +0.43 | 0.43 | 0.00 |  |
| 36 | Rek'Sai | +0.42 | 0.58 | 0.16 |  |
| 37 | Sona | +0.41 | 0.41 | 0.00 |  |
| 38 | Camille | +0.38 | 0.53 | 0.15 |  |
| 39 | Braum | +0.37 | 0.45 | 0.08 | projectile block (Unbreakable) |
| 40 | Vayne | +0.36 | 0.43 | 0.07 |  |
| 41 | Ashe | +0.36 | 0.36 | 0.00 |  |
| 42 | Kai'Sa | +0.36 | 0.36 | 0.00 |  |
| 43 | Yunara | +0.36 | 0.36 | 0.00 |  |
| 44 | Kled | +0.34 | 0.58 | 0.24 |  |
| 45 | Sion | +0.34 | 0.53 | 0.19 |  |
| 46 | Varus | +0.34 | 0.45 | 0.11 |  |
| 47 | Zaahen | +0.33 | 0.51 | 0.18 |  |
| 48 | Heimerdinger | +0.33 | 0.33 | 0.00 |  |
| 49 | Corki | +0.32 | 0.32 | 0.00 |  |
| 50 | Elise | +0.32 | 0.32 | 0.00 |  |
| 51 | Ezreal | +0.32 | 0.32 | 0.00 |  |
| 52 | Senna | +0.32 | 0.32 | 0.00 |  |
| 53 | Smolder | +0.32 | 0.32 | 0.00 |  |
| 54 | Zilean | +0.32 | 0.32 | 0.00 |  |
| 55 | Renata Glasc | +0.31 | 0.38 | 0.07 |  |
| 56 | Jax | +0.31 | 0.31 | 0.00 |  |
| 57 | Malzahar | +0.29 | 0.72 | 0.43 |  |
| 58 | Draven | +0.29 | 0.36 | 0.07 |  |
| 59 | Kennen | +0.29 | 0.29 | 0.00 |  |
| 60 | Lux | +0.29 | 0.29 | 0.00 |  |
| 61 | Nasus | +0.29 | 0.29 | 0.00 |  |
| 62 | Alistar | +0.28 | 0.40 | 0.12 |  |
| 63 | Nilah | +0.28 | 0.36 | 0.08 |  |
| 64 | Tristana | +0.28 | 0.36 | 0.08 |  |
| 65 | Nidalee | +0.28 | 0.28 | 0.00 |  |
| 66 | Mordekaiser | +0.27 | 0.41 | 0.14 |  |
| 67 | Seraphine | +0.27 | 0.27 | 0.00 |  |
| 68 | Soraka | +0.27 | 0.27 | 0.00 |  |
| 69 | Viktor | +0.26 | 0.30 | 0.04 |  |
| 70 | Zoe | +0.25 | 0.32 | 0.07 |  |
| 71 | Kog'Maw | +0.25 | 0.25 | 0.00 |  |
| 72 | Vex | +0.24 | 0.27 | 0.03 |  |
| 73 | Gnar | +0.23 | 0.31 | 0.08 |  |
| 74 | Jinx | +0.23 | 0.27 | 0.04 |  |
| 75 | Annie | +0.22 | 0.22 | 0.00 |  |
| 76 | Brand | +0.22 | 0.22 | 0.00 |  |
| 77 | Graves | +0.22 | 0.22 | 0.00 |  |
| 78 | Jayce | +0.21 | 0.28 | 0.07 |  |
| 79 | Karma | +0.21 | 0.21 | 0.00 |  |
| 80 | LeBlanc | +0.21 | 0.21 | 0.00 |  |
| 81 | Veigar | +0.20 | 0.24 | 0.04 |  |
| 82 | Ahri | +0.18 | 0.22 | 0.04 |  |
| 83 | Orianna | +0.17 | 0.25 | 0.08 |  |
| 84 | Hwei | +0.16 | 0.23 | 0.07 |  |
| 85 | Xin Zhao | +0.15 | 0.33 | 0.18 |  |
| 86 | Syndra | +0.15 | 0.22 | 0.07 |  |
| 87 | Skarner | +0.15 | 0.15 | 0.00 |  |
| 88 | Neeko | +0.14 | 0.22 | 0.08 |  |
| 89 | Swain | +0.13 | 0.20 | 0.07 |  |
| 90 | Quinn | +0.12 | 0.36 | 0.24 |  |
| 91 | Ziggs | +0.10 | 0.27 | 0.17 |  |
| 92 | Anivia | +0.10 | 0.24 | 0.14 |  |
| 93 | Azir | +0.09 | 0.25 | 0.16 |  |
| 94 | Aurelion Sol | +0.09 | 0.22 | 0.13 |  |
| 95 | Caitlyn | +0.08 | 0.36 | 0.28 |  |
| 96 | Zyra | +0.08 | 0.24 | 0.16 |  |
| 97 | Lucian | +0.06 | 0.34 | 0.28 |  |
| 98 | Kayn | +0.05 | 0.54 | 0.49 |  |
| 99 | Twisted Fate | +0.05 | 0.40 | 0.35 |  |
| 100 | Thresh | +0.05 | 0.18 | 0.13 |  |
| 101 | Akshan | +0.04 | 0.32 | 0.28 |  |
| 102 | Miss Fortune | +0.04 | 0.32 | 0.28 |  |
| 103 | Nami | +0.04 | 0.22 | 0.18 |  |
| 104 | Urgot | +0.04 | 0.13 | 0.09 |  |
| 105 | Yasuo | +0.03 | 0.31 | 0.28 |  |
| 106 | Ivern | +0.03 | 0.18 | 0.15 |  |
| 107 | Lillia | +0.02 | 0.10 | 0.08 |  |
| 108 | Pantheon | +0.01 | 0.51 | 0.50 |  |
| 109 | Akali | 0.00 | 0.00 | 0.00 |  |
| 110 | Ambessa | 0.00 | 0.00 | 0.00 |  |
| 111 | Dr. Mundo | 0.00 | 0.00 | 0.00 |  |
| 112 | Ekko | 0.00 | 0.00 | 0.00 |  |
| 113 | Illaoi | 0.00 | 0.00 | 0.00 |  |
| 114 | Irelia | 0.00 | 0.00 | 0.00 |  |
| 115 | Kassadin | 0.00 | 0.00 | 0.00 |  |
| 116 | Kha'Zix | 0.00 | 0.00 | 0.00 |  |
| 117 | Leona | 0.00 | 0.00 | 0.00 |  |
| 118 | Locke | 0.00 | 0.00 | 0.00 |  |
| 119 | Renekton | 0.00 | 0.00 | 0.00 |  |
| 120 | Rumble | 0.00 | 0.00 | 0.00 |  |
| 121 | Talon | 0.00 | 0.00 | 0.00 |  |
| 122 | Taric | 0.00 | 0.00 | 0.00 |  |
| 123 | Tryndamere | 0.00 | 0.00 | 0.00 |  |
| 124 | Volibear | 0.00 | 0.00 | 0.00 |  |
| 125 | Jhin | -0.01 | 0.27 | 0.28 |  |
| 126 | Malphite | -0.01 | 0.19 | 0.20 |  |
| 127 | Rammus | -0.04 | 0.29 | 0.33 |  |
| 128 | Amumu | -0.05 | 0.00 | 0.05 |  |
| 129 | Briar | -0.05 | 0.00 | 0.05 |  |
| 130 | Vel'Koz | -0.07 | 0.25 | 0.32 |  |
| 131 | Xerath | -0.07 | 0.25 | 0.32 |  |
| 132 | Bel'Veth | -0.07 | 0.00 | 0.07 |  |
| 133 | Cho'Gath | -0.07 | 0.00 | 0.07 |  |
| 134 | Darius | -0.07 | 0.00 | 0.07 |  |
| 135 | Sett | -0.07 | 0.00 | 0.07 |  |
| 136 | Trundle | -0.07 | 0.00 | 0.07 |  |
| 137 | Diana | -0.08 | 0.00 | 0.08 |  |
| 138 | Hecarim | -0.08 | 0.00 | 0.08 |  |
| 139 | Lee Sin | -0.08 | 0.00 | 0.08 |  |
| 140 | Qiyana | -0.08 | 0.00 | 0.08 |  |
| 141 | Rakan | -0.09 | 0.11 | 0.20 |  |
| 142 | Karthus | -0.10 | 0.18 | 0.28 |  |
| 143 | Katarina | -0.10 | 0.18 | 0.28 |  |
| 144 | Sylas | -0.10 | 0.00 | 0.10 |  |
| 145 | Ryze | -0.11 | 0.24 | 0.35 |  |
| 146 | Nautilus | -0.12 | 0.00 | 0.12 |  |
| 147 | Yorick | -0.14 | 0.00 | 0.14 |  |
| 148 | Warwick | -0.15 | 0.52 | 0.67 |  |
| 149 | Janna | -0.16 | 0.36 | 0.52 |  |
| 150 | Shen | -0.16 | 0.29 | 0.45 |  |
| 151 | Wukong | -0.16 | 0.00 | 0.16 |  |
| 152 | Ornn | -0.16 | 0.00 | 0.16 |  |
| 153 | Aatrox | -0.17 | 0.00 | 0.17 |  |
| 154 | K'Sante | -0.17 | 0.00 | 0.17 |  |
| 155 | Nunu & Willump | -0.18 | 0.33 | 0.51 |  |
| 156 | Blitzcrank | -0.18 | 0.00 | 0.18 |  |
| 157 | Pyke | -0.19 | 0.00 | 0.19 |  |
| 158 | Riven | -0.20 | 0.00 | 0.20 |  |
| 159 | Rell | -0.24 | 0.00 | 0.24 |  |
| 160 | Sejuani | -0.24 | 0.00 | 0.24 |  |
| 161 | Yone | -0.25 | 0.00 | 0.25 |  |
| 162 | Fiddlesticks | -0.27 | 0.18 | 0.45 |  |
| 163 | Gragas | -0.27 | 0.00 | 0.27 |  |
| 164 | Viego | -0.27 | 0.00 | 0.27 |  |
| 165 | Jarvan IV | -0.28 | 0.00 | 0.28 |  |
| 166 | Poppy | -0.30 | 0.00 | 0.30 |  |
| 167 | Taliyah | -0.37 | 0.25 | 0.62 |  |
| 168 | Naafiri | -0.45 | 0.00 | 0.45 |  |
| 169 | Vi | -0.51 | 0.00 | 0.51 |  |
| 170 | Zac | -0.55 | 0.00 | 0.55 |  |
| 171 | Tahm Kench | -0.58 | 0.00 | 0.58 |  |
| 172 | Galio | -0.67 | 0.00 | 0.67 |  |

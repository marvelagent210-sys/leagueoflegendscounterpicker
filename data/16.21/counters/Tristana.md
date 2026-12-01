# Counters to Tristana (patch 26.21)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Tristana: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Tristana wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Tristana --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Poppy | +0.89 | +1.00 | +1.00 | +1.00 | +0.38 | +1.00 | +0.74 |
| 2 | Vayne | +0.85 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | +0.89 |
| 3 | Kog'Maw | +0.85 | +1.00 | +1.00 | +1.00 | +0.15 | +1.00 | +0.56 |
| 4 | Malphite | +0.85 | +1.00 | +1.00 | +1.00 | +0.07 | +1.00 | +0.75 |
| 5 | Teemo | +0.85 | +1.00 | +1.00 | +1.00 | +0.10 | +1.00 | +0.62 |
| 6 | Jax | +0.84 | +1.00 | +1.00 | +1.00 | +0.05 | +1.00 | +0.75 |
| 7 | Warwick | +0.84 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | +0.87 |
| 8 | Rengar | +0.84 | +1.00 | +1.00 | +1.00 | +0.18 | +1.00 | +0.27 |
| 9 | Nasus | +0.84 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.81 |
| 10 | Yorick | +0.83 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | +0.82 |
| 11 | Diana | +0.83 | +1.00 | +1.00 | +1.00 | +0.11 | +1.00 | +0.32 |
| 12 | K'Sante | +0.83 | +1.00 | +1.00 | +1.00 | +0.03 | +1.00 | +0.55 |
| 13 | Tahm Kench | +0.83 | +1.00 | +1.00 | +1.00 | +0.19 | +0.97 | +0.05 |
| 14 | Tryndamere | +0.82 | +1.00 | +1.00 | +1.00 | −0.13 | +1.00 | +0.84 |
| 15 | Dr. Mundo | +0.82 | +1.00 | +1.00 | +1.00 | +0.05 | +1.00 | +0.21 |
| 16 | Sion | +0.82 | +1.00 | +0.96 | +1.00 | −0.06 | +1.00 | +0.70 |
| 17 | Gangplank | +0.81 | +1.00 | +1.00 | +1.00 | −0.18 | +1.00 | +0.85 |
| 18 | Shyvana | +0.81 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | +0.24 |
| 19 | Trundle | +0.81 | +1.00 | +1.00 | +1.00 | −0.25 | +1.00 | +0.91 |
| 20 | Sejuani | +0.81 | +1.00 | +1.00 | +1.00 | −0.14 | +1.00 | +0.53 |
| 21 | Camille | +0.80 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | +0.24 |
| 22 | Rammus | +0.80 | +1.00 | +1.00 | +1.00 | −0.14 | +1.00 | +0.49 |
| 23 | Sylas | +0.80 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.05 |
| 24 | Ornn | +0.79 | +0.99 | +0.98 | +1.00 | +0.08 | +0.89 | +0.03 |
| 25 | Kayle | +0.78 | +1.00 | +1.00 | +1.00 | −0.07 | – | +0.33 |
| 26 | Azir | +0.77 | +1.00 | +1.00 | +1.00 | −0.20 | +1.00 | +0.06 |
| 27 | Vi | +0.77 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | −0.51 |
| 28 | Ivern | +0.76 | +1.00 | +1.00 | +1.00 | −0.23 | +1.00 | −0.21 |
| 29 | Braum | +0.75 | +1.00 | +1.00 | +1.00 | −0.06 | +0.55 | +0.14 |
| 30 | Mordekaiser | +0.74 | +1.00 | +1.00 | +0.92 | −0.04 | +0.53 | +0.17 |
| 31 | Taric | +0.73 | +1.00 | +1.00 | +1.00 | +0.02 | +0.19 | +0.21 |
| 32 | Kassadin | +0.73 | +1.00 | +1.00 | +1.00 | −0.03 | +0.00 | +0.68 |
| 33 | Fizz | +0.73 | +1.00 | +1.00 | +1.00 | +0.01 | +0.00 | +0.51 |
| 34 | Xin Zhao | +0.70 | +1.00 | +1.00 | +1.00 | +0.06 | −0.26 | +0.27 |
| 35 | Irelia | +0.68 | +1.00 | +0.90 | +1.00 | +0.01 | +0.00 | +0.13 |
| 36 | Jayce | +0.65 | +1.00 | +1.00 | +1.00 | +0.09 | −1.00 | +0.76 |
| 37 | Gragas | +0.65 | +1.00 | +1.00 | +1.00 | +0.30 | −1.00 | +0.12 |
| 38 | Riven | +0.65 | +1.00 | +1.00 | +1.00 | +0.04 | −1.00 | +0.79 |
| 39 | Udyr | +0.65 | +1.00 | +1.00 | +1.00 | −0.02 | −1.00 | +0.97 |
| 40 | Volibear | +0.64 | +1.00 | +1.00 | +1.00 | −0.03 | −1.00 | +0.86 |
| 41 | Shen | +0.64 | +1.00 | +1.00 | +1.00 | +0.13 | −1.00 | +0.35 |
| 42 | Gnar | +0.63 | +1.00 | +1.00 | +1.00 | −0.13 | −0.76 | +0.55 |
| 43 | Nunu & Willump | +0.63 | +1.00 | +1.00 | +1.00 | +0.10 | −1.00 | +0.34 |
| 44 | Galio | +0.63 | +1.00 | +1.00 | +1.00 | +0.01 | −1.00 | +0.60 |
| 45 | Fiora | +0.62 | +1.00 | +1.00 | +1.00 | −0.10 | −1.00 | +0.74 |
| 46 | Master Yi | +0.62 | +1.00 | +1.00 | +1.00 | −0.05 | −1.00 | +0.57 |
| 47 | Yasuo | +0.62 | +1.00 | +0.95 | +0.95 | −0.01 | −1.00 | +0.88 |
| 48 | Singed | +0.61 | +1.00 | +1.00 | +1.00 | −0.04 | −1.00 | +0.36 |
| 49 | Nautilus | +0.61 | +1.00 | +1.00 | +1.00 | +0.01 | −1.00 | +0.14 |
| 50 | Alistar | +0.61 | +1.00 | +1.00 | +1.00 | −0.04 | −1.00 | +0.26 |
| 51 | Wukong | +0.60 | +1.00 | +1.00 | +1.00 | −0.25 | −1.00 | +0.72 |
| 52 | Jhin | +0.60 | +1.00 | +1.00 | +1.00 | +0.10 | −0.96 | −0.47 |
| 53 | Aphelios | +0.59 | +1.00 | +1.00 | +1.00 | +0.01 | −1.00 | −0.13 |
| 54 | Olaf | +0.59 | +1.00 | +1.00 | +1.00 | −0.19 | −1.00 | +0.46 |
| 55 | Gwen | +0.59 | +1.00 | +1.00 | +0.74 | +0.04 | −1.00 | +0.78 |
| 56 | Sett | +0.59 | +1.00 | +1.00 | +1.00 | −0.01 | −1.00 | −0.15 |
| 57 | Renekton | +0.59 | +1.00 | +1.00 | +1.00 | −0.09 | −1.00 | +0.04 |
| 58 | Illaoi | +0.59 | +1.00 | +1.00 | +1.00 | +0.00 | −1.00 | −0.26 |
| 59 | Darius | +0.58 | +1.00 | +1.00 | +1.00 | −0.02 | −1.00 | −0.23 |
| 60 | Ekko | +0.58 | +1.00 | +1.00 | +1.00 | −0.06 | −1.00 | −0.15 |
| 61 | Zac | +0.58 | +1.00 | +1.00 | +0.95 | +0.07 | −1.00 | −0.39 |
| 62 | Briar | +0.58 | +1.00 | +1.00 | +1.00 | −0.21 | −1.00 | +0.19 |
| 63 | Anivia | +0.56 | +0.71 | +0.70 | +1.00 | −0.08 | +0.08 | +0.26 |
| 64 | Morgana | +0.56 | +1.00 | +0.96 | +1.00 | −0.07 | −1.00 | −0.45 |
| 65 | Bel'Veth | +0.56 | +0.95 | +1.00 | +1.00 | −0.13 | −1.00 | −0.21 |
| 66 | Aatrox | +0.54 | +1.00 | +1.00 | +1.00 | −0.21 | −1.00 | −0.59 |
| 67 | Elise | +0.49 | +1.00 | +1.00 | +0.30 | +0.20 | −1.00 | +0.02 |
| 68 | Rumble | +0.48 | +0.70 | +0.70 | +1.00 | +0.03 | −0.95 | +0.49 |
| 69 | Leona | +0.43 | +0.76 | +0.76 | +0.55 | −0.24 | −0.28 | +0.12 |
| 70 | Ashe | +0.40 | +1.00 | +1.00 | +0.00 | −0.05 | −1.00 | +0.14 |
| 71 | Yone | +0.36 | +1.00 | +1.00 | −0.12 | −0.18 | −1.00 | +0.21 |
| 72 | Varus | +0.33 | +0.91 | +0.91 | +0.00 | −0.04 | −1.00 | −0.30 |
| 73 | Maokai | +0.29 | +1.00 | −1.00 | +1.00 | −0.03 | +1.00 | −0.20 |
| 74 | Kennen | +0.28 | −0.50 | +1.00 | +1.00 | +0.15 | −1.00 | +0.60 |
| 75 | Graves | +0.26 | −1.00 | +1.00 | +1.00 | −0.03 | +1.00 | −0.80 |
| 76 | Zaahen | +0.22 | +1.00 | +1.00 | −1.00 | −0.14 | −1.00 | +0.90 |
| 77 | Kai'Sa | +0.19 | +1.00 | +1.00 | −1.00 | −0.01 | −1.00 | −0.18 |
| 78 | Lillia | +0.18 | +0.70 | +0.70 | −1.00 | +0.01 | +0.12 | +0.34 |
| 79 | Cho'Gath | +0.18 | +1.00 | +1.00 | −1.00 | −0.09 | −1.00 | −0.16 |
| 80 | Rek'Sai | +0.10 | −1.00 | +1.00 | +1.00 | −0.14 | −1.00 | +0.43 |
| 81 | Cassiopeia | +0.03 | +0.87 | −1.00 | +0.94 | −0.13 | −1.00 | −0.18 |
| 82 | Nilah | −0.00 | +0.50 | −1.00 | +1.00 | −0.05 | −1.00 | +0.61 |
| 83 | Locke | −0.02 | +0.63 | +0.60 | −1.00 | −0.19 | −1.00 | +0.03 |
| 84 | Zeri | −0.03 | +1.00 | +0.00 | −1.00 | −0.11 | −1.00 | +0.82 |
| 85 | Jarvan IV | −0.06 | −1.00 | +1.00 | −1.00 | −0.03 | +1.00 | +0.85 |
| 86 | Swain | −0.07 | −0.21 | +0.19 | +0.45 | −0.11 | −1.00 | −0.66 |
| 87 | Yunara | −0.08 | +1.00 | +0.00 | −1.00 | −0.01 | −1.00 | −0.49 |
| 88 | Lee Sin | −0.08 | −1.00 | +1.00 | −1.00 | −0.04 | +1.00 | +0.60 |
| 89 | Corki | −0.10 | +0.00 | +0.00 | +0.03 | −0.05 | −1.00 | −0.06 |
| 90 | Karthus | −0.13 | +0.00 | +0.00 | +0.00 | −0.06 | −1.00 | −0.39 |
| 91 | Akali | −0.17 | +1.00 | −0.72 | −0.83 | +0.02 | −1.00 | +0.51 |
| 92 | Nocturne | −0.17 | −1.00 | −1.00 | +1.00 | −0.12 | +1.00 | +0.87 |
| 93 | Rakan | −0.27 | −1.00 | +1.00 | −1.00 | +0.02 | −1.00 | +0.57 |
| 94 | Akshan | −0.28 | +0.00 | +0.00 | −1.00 | +0.10 | −1.00 | +0.20 |
| 95 | Amumu | −0.37 | −1.00 | −1.00 | +1.00 | +0.05 | −1.00 | +0.43 |
| 96 | Heimerdinger | −0.39 | −1.00 | −1.00 | +1.00 | +0.12 | −1.00 | −0.12 |
| 97 | Skarner | −0.39 | −1.00 | −1.00 | +0.95 | +0.10 | −1.00 | +0.03 |
| 98 | Zilean | −0.40 | −1.00 | −1.00 | +1.00 | −0.11 | −1.00 | +0.28 |
| 99 | Bard | −0.41 | +0.69 | −1.00 | −1.00 | −0.09 | −1.00 | −0.26 |
| 100 | Lulu | −0.43 | −0.76 | −0.09 | −0.56 | +0.10 | −1.00 | −0.43 |
| 101 | Orianna | −0.46 | −1.00 | −0.50 | +0.00 | −0.06 | −1.00 | +0.47 |
| 102 | Samira | −0.48 | +0.22 | −1.00 | −1.00 | +0.06 | −1.00 | +0.09 |
| 103 | Viego | −0.55 | −1.00 | −0.02 | −1.00 | −0.05 | −1.00 | +0.20 |
| 104 | Shaco | −0.55 | −1.00 | +0.00 | −1.00 | −0.02 | −1.00 | −0.03 |
| 105 | Kayn | −0.55 | −1.00 | +0.04 | −1.00 | −0.02 | −1.00 | −0.24 |
| 106 | Nidalee | −0.57 | −0.48 | −0.48 | −1.00 | −0.03 | −1.00 | −0.56 |
| 107 | Aurelion Sol | −0.59 | −1.00 | −1.00 | −1.00 | +0.07 | +1.00 | −0.02 |
| 108 | Rell | −0.61 | −1.00 | −1.00 | +0.00 | +0.02 | −1.00 | −0.23 |
| 109 | Kha'Zix | −0.69 | −1.00 | −1.00 | −1.00 | −0.14 | +0.00 | +0.63 |
| 110 | Zed | −0.74 | −1.00 | −1.00 | −1.00 | +0.09 | −1.00 | +1.00 |
| 111 | Annie | −0.75 | −1.00 | −1.00 | −1.00 | +0.08 | – | +0.28 |
| 112 | Garen | −0.76 | −1.00 | −1.00 | −1.00 | +0.17 | −1.00 | +0.30 |
| 113 | Kled | −0.76 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | +0.72 |
| 114 | Syndra | −0.76 | −1.00 | −1.00 | −1.00 | +0.15 | −1.00 | +0.34 |
| 115 | Hecarim | −0.77 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | +0.78 |
| 116 | Lucian | −0.77 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | +0.50 |
| 117 | Ahri | −0.77 | −1.00 | −1.00 | −1.00 | +0.12 | −1.00 | +0.21 |
| 118 | Naafiri | −0.77 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | +0.64 |
| 119 | Blitzcrank | −0.77 | −1.00 | −1.00 | −1.00 | +0.11 | −1.00 | +0.21 |
| 120 | Ziggs | −0.78 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | +0.20 |
| 121 | Sivir | −0.78 | −1.00 | −1.00 | −1.00 | −0.06 | −1.00 | +0.58 |
| 122 | Talon | −0.78 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | +0.23 |
| 123 | Urgot | −0.78 | −1.00 | −1.00 | −1.00 | +0.21 | −1.00 | −0.34 |
| 124 | Mel | −0.79 | −1.00 | −1.00 | −1.00 | +0.11 | −1.00 | −0.09 |
| 125 | Aurora | −0.79 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | +0.27 |
| 126 | Draven | −0.79 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | +0.04 |
| 127 | Caitlyn | −0.79 | −1.00 | −1.00 | −1.00 | +0.00 | – | −0.23 |
| 128 | Vel'Koz | −0.79 | −1.00 | −1.00 | −1.00 | +0.12 | −1.00 | −0.20 |
| 129 | Xerath | −0.79 | −1.00 | −1.00 | −1.00 | −0.02 | −1.00 | +0.23 |
| 130 | Fiddlesticks | −0.79 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | +0.26 |
| 131 | Milio | −0.79 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | +0.00 |
| 132 | Sona | −0.79 | −1.00 | −1.00 | −1.00 | −0.09 | −1.00 | +0.39 |
| 133 | Pantheon | −0.80 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.08 |
| 134 | Hwei | −0.80 | −1.00 | −1.00 | −1.00 | +0.00 | −1.00 | +0.05 |
| 135 | Xayah | −0.80 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.05 |
| 136 | Veigar | −0.80 | −1.00 | −1.00 | −1.00 | +0.00 | −1.00 | +0.03 |
| 137 | Kalista | −0.80 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | +0.14 |
| 138 | Quinn | −0.80 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.19 |
| 139 | Malzahar | −0.80 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | +0.05 |
| 140 | LeBlanc | −0.80 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | −0.02 |
| 141 | Katarina | −0.80 | −1.00 | −1.00 | −1.00 | −0.12 | −1.00 | +0.30 |
| 142 | Thresh | −0.80 | −1.00 | −1.00 | −1.00 | +0.00 | −1.00 | −0.08 |
| 143 | Zoe | −0.80 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | −0.06 |
| 144 | Neeko | −0.81 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | −0.08 |
| 145 | Qiyana | −0.81 | −1.00 | −1.00 | −1.00 | −0.17 | −1.00 | +0.39 |
| 146 | Vex | −0.81 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.24 |
| 147 | Ambessa | −0.81 | −1.00 | −1.00 | −1.00 | −0.18 | −1.00 | +0.41 |
| 148 | Miss Fortune | −0.81 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.26 |
| 149 | Karma | −0.81 | −1.00 | −1.00 | −0.87 | −0.08 | −1.00 | −0.45 |
| 150 | Kindred | −0.81 | −1.00 | −1.00 | −1.00 | −0.09 | −1.00 | +0.04 |
| 151 | Lissandra | −0.81 | −1.00 | −1.00 | −1.00 | −0.18 | −1.00 | +0.30 |
| 152 | Brand | −0.81 | −1.00 | −1.00 | −0.91 | −0.04 | −1.00 | −0.49 |
| 153 | Nami | −0.82 | −1.00 | −1.00 | −0.99 | +0.07 | −1.00 | −0.53 |
| 154 | Seraphine | −0.82 | −1.00 | −1.00 | −1.00 | −0.06 | −1.00 | −0.18 |
| 155 | Lux | −0.82 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −0.48 |
| 156 | Taliyah | −0.82 | −1.00 | −1.00 | −1.00 | −0.00 | −1.00 | −0.48 |
| 157 | Zyra | −0.82 | −1.00 | −1.00 | −1.00 | −0.06 | −1.00 | −0.32 |
| 158 | Pyke | −0.83 | −1.00 | −1.00 | −1.00 | −0.16 | −1.00 | −0.04 |
| 159 | Yuumi | −0.83 | −1.00 | −1.00 | −1.00 | −0.20 | −1.00 | +0.05 |
| 160 | Evelynn | −0.83 | −1.00 | −1.00 | −1.00 | −0.11 | −1.00 | −0.22 |
| 161 | Vladimir | −0.83 | −1.00 | −1.00 | −1.00 | −0.14 | −1.00 | −0.13 |
| 162 | Jinx | −0.83 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −0.61 |
| 163 | Viktor | −0.83 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | −0.39 |
| 164 | Twitch | −0.83 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | −0.51 |
| 165 | Ezreal | −0.83 | −1.00 | −1.00 | −1.00 | −0.18 | −1.00 | −0.12 |
| 166 | Twisted Fate | −0.84 | −1.00 | −1.00 | −1.00 | −0.10 | −1.00 | −0.42 |
| 167 | Soraka | −0.84 | −1.00 | −1.00 | −1.00 | −0.02 | −1.00 | −0.66 |
| 168 | Janna | −0.84 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | −0.73 |
| 169 | Smolder | −0.84 | −1.00 | −1.00 | −1.00 | −0.14 | −1.00 | −0.45 |
| 170 | Senna | −0.85 | −1.00 | −1.00 | −1.00 | −0.20 | −1.00 | −0.34 |
| 171 | Ryze | −0.86 | −1.00 | −1.00 | −1.00 | −0.14 | −1.00 | −0.69 |
| 172 | Renata Glasc | −0.88 | −1.00 | −1.00 | −1.00 | −0.28 | −1.00 | −0.69 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Tristana's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Tristana's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Tristana` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Samira (net +0.93)

- **0.80** projectile block: Blade Whirl blocks Tristana's Buster Shot, a projectile. Blade Whirl for 0.75 s; Buster Shot takes 0.6 s to land, enough to react. (Samira W Blade Whirl → Tristana R Buster Shot)
- **0.35** projectile block: Blade Whirl blocks Tristana's Explosive Charge, a projectile. Blade Whirl for 0.75 s; Explosive Charge takes 100.29 s to land, enough to react. (Samira W Blade Whirl → Tristana E Explosive Charge)
- **0.30** projectile block: Blade Whirl blocks Tristana's basic attacks, which are projectiles. Blade Whirl lasts 0.75 s on a 22 s cooldown. (Samira W Blade Whirl → Tristana basic attacks)
- Watch out: Tristana's basic attacks reach 200 units farther than Samira's (700 vs 500 attack range).

#### 2. Yasuo (net +0.86)

- **0.80** projectile block: Wind Wall blocks Tristana's Buster Shot, a projectile. Wind Wall for 4 s, long enough to use ahead of Buster Shot. (Yasuo W Wind Wall → Tristana R Buster Shot)
- **0.40** projectile block: Wind Wall blocks Tristana's Explosive Charge, a projectile. Wind Wall for 4 s, long enough to use ahead of Explosive Charge. (Yasuo W Wind Wall → Tristana E Explosive Charge)
- **0.39** projectile block: Wind Wall blocks Tristana's basic attacks, which are projectiles. Wind Wall lasts 4 s on a 17 s cooldown. (Yasuo W Wind Wall → Tristana basic attacks)
- Watch out: Tristana's basic attacks reach 525 units farther than Yasuo's (700 vs 175 attack range).

#### 3. Aurora (net +0.81)

- **0.80** untargetable: Between Worlds makes Aurora untargetable, dodging Tristana's Buster Shot. Untargetable for 0.4 s; Buster Shot takes 0.6 s to land, enough to react. Does not destroy inbound projectiles. (Aurora R Between Worlds → Tristana R Buster Shot)
- **0.11** untargetable: Between Worlds can deny the initial targeting of Tristana's Explosive Charge, but untargetability does not stop its committed effect. Must be used before the enemy commits the attack, dash or mark. Does not destroy inbound projectiles. Explosive Charge's detonation will deal damage to the primary target even if they have become untargetable. (Aurora R Between Worlds → Tristana E Explosive Charge)
- **0.08** cc immunity: Between Worlds is displacement immune, ignoring Tristana's Buster Shot (airborne) during it. Only during Between Worlds (0.4 s). (Aurora R Between Worlds → Tristana R Buster Shot)
- Watch out: Tristana's basic attacks reach 150 units farther than Aurora's (700 vs 550 attack range).

#### 4. Braum (net +0.80)

- **0.80** projectile block: Unbreakable blocks Tristana's Buster Shot, a projectile. Unbreakable for 4 s, long enough to use ahead of Buster Shot. (Braum E Unbreakable → Tristana R Buster Shot)
- **0.50** projectile block: Unbreakable blocks Tristana's basic attacks, which are projectiles. Unbreakable lasts 4 s on a 8 s cooldown. (Braum E Unbreakable → Tristana basic attacks)
- **0.45** projectile block: Unbreakable blocks Tristana's Explosive Charge, a projectile. Unbreakable for 4 s, long enough to use ahead of Explosive Charge. (Braum E Unbreakable → Tristana E Explosive Charge)
- Watch out: Tristana's basic attacks reach 575 units farther than Braum's (700 vs 125 attack range).

#### 5. Fiora (net +0.77)

- **0.90** parry: Riposte parries Tristana's Buster Shot and stuns back. Parry for 0.75 s; Buster Shot takes 0.6 s to land, enough to react. Negating Buster Shot's immobilizing effect turns Riposte's slow into a stun (2 s). (Fiora W Riposte → Tristana R Buster Shot)
- **0.42** parry: Riposte parries Tristana's Explosive Charge. Parry for 0.75 s; Explosive Charge takes 100.29 s to land, enough to react. (Fiora W Riposte → Tristana E Explosive Charge)
- **0.09** attack speed slow: Riposte cuts Tristana's attack speed by 25% for 2 s. 2 s on a 16 s cooldown. (Fiora W Riposte → Tristana basic attacks)
- Watch out: Tristana's basic attacks reach 550 units farther than Fiora's (700 vs 150 attack range).

#### 6. Mel (net +0.77)

- **0.80** projectile block: Rebuttal blocks Tristana's Buster Shot, a projectile. Rebuttal for 0.75 s; Buster Shot takes 0.6 s to land, enough to react. (Mel W Rebuttal → Tristana R Buster Shot)
- **0.33** projectile block: Rebuttal blocks Tristana's Explosive Charge, a projectile. Rebuttal for 0.75 s; Explosive Charge takes 100.29 s to land, enough to react. (Mel W Rebuttal → Tristana E Explosive Charge)
- **0.30** projectile block: Rebuttal blocks Tristana's basic attacks, which are projectiles. Rebuttal lasts 0.75 s on a 26 s cooldown. (Mel W Rebuttal → Tristana basic attacks)
- Watch out: Tristana's basic attacks reach 150 units farther than Mel's (700 vs 550 attack range).

#### 7. Lissandra (net +0.76)

- **0.80** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Tristana's Buster Shot. Untargetable for 2.5 s, long enough to use ahead of Buster Shot. (Lissandra R Frozen Tomb → Tristana R Buster Shot)
- **0.15** dash stop: Frozen Tomb's knockdown can stop Tristana's Rocket Jump mid-dash. Must land during the dash. Fails if the dashing unit is crowd control immune, displacement immune, untargetable or spell shielded. (Lissandra R Frozen Tomb → Tristana W Rocket Jump)
- **0.11** untargetable: Frozen Tomb can deny the initial targeting of Tristana's Explosive Charge, but untargetability does not stop its committed effect. Must be used before the enemy commits the attack, dash or mark. Explosive Charge's detonation will deal damage to the primary target even if they have become untargetable. (Lissandra R Frozen Tomb → Tristana E Explosive Charge)
- Watch out: Tristana's basic attacks reach 150 units farther than Lissandra's (700 vs 550 attack range).

#### 8. Nocturne (net +0.75)

- **0.80** spell shield: Shroud of Darkness's spell shield blocks Tristana's Buster Shot. Spell shield for 1.5 s, long enough to use ahead of Buster Shot. A spell shield blocks only the first enemy ability that reaches it. (Nocturne W Shroud of Darkness → Tristana R Buster Shot)
- **0.45** spell shield: Shroud of Darkness's spell shield blocks Tristana's Explosive Charge. Spell shield for 1.5 s, long enough to use ahead of Explosive Charge. A spell shield blocks only the first enemy ability that reaches it. (Nocturne W Shroud of Darkness → Tristana E Explosive Charge)
- **0.08** cc immunity: Paranoia is displacement immune, ignoring Tristana's Buster Shot (airborne) during it. Only during Paranoia. (Nocturne R Paranoia → Tristana R Buster Shot)
- Watch out: Tristana's basic attacks reach 575 units farther than Nocturne's (700 vs 125 attack range).

#### 9. Fizz (net +0.74)

- **0.80** untargetable: Playful makes Fizz untargetable, dodging Tristana's Buster Shot. Untargetable for 0.75 s; Buster Shot takes 0.6 s to land, enough to react. (Fizz E Playful → Tristana R Buster Shot)
- **0.23** untargetable: Playful can deny the initial targeting of Tristana's Explosive Charge, but untargetability does not stop its committed effect. Must be used before the enemy commits the attack, dash or mark. Explosive Charge's detonation will deal damage to the primary target even if they have become untargetable. (Fizz E Playful → Tristana E Explosive Charge)
- Watch out: Tristana's basic attacks reach 525 units farther than Fizz's (700 vs 175 attack range).

#### 10. Camille (net +0.70)

- **0.80** untargetable: The Hextech Ultimatum makes Camille untargetable, dodging Tristana's Buster Shot. Untargetable for 0.5 s; Buster Shot takes 0.6 s to land, enough to react. (Camille R The Hextech Ultimatum → Tristana R Buster Shot)
- **0.11** untargetable: The Hextech Ultimatum can deny the initial targeting of Tristana's Explosive Charge, but untargetability does not stop its committed effect. Must be used before the enemy commits the attack, dash or mark. Explosive Charge's detonation will deal damage to the primary target even if they have become untargetable. (Camille R The Hextech Ultimatum → Tristana E Explosive Charge)
- **0.08** cc immunity: The Hextech Ultimatum is displacement immune, ignoring Tristana's Buster Shot (airborne) during it. Only during The Hextech Ultimatum (0.5 s). (Camille R The Hextech Ultimatum → Tristana R Buster Shot)
- Watch out: Tristana's basic attacks reach 575 units farther than Camille's (700 vs 125 attack range).

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Samira | +0.93 | 1.05 | 0.12 | projectile block (Blade Whirl) |
| 2 | Yasuo | +0.86 | 1.10 | 0.24 | projectile block (Wind Wall), projectile block (Wind Wall) |
| 3 | Aurora | +0.81 | 0.88 | 0.07 |  |
| 4 | Braum | +0.80 | 1.16 | 0.36 | projectile block (Unbreakable), projectile block (Unbreakable), projectile block (Unbreakable) |
| 5 | Fiora | +0.77 | 1.13 | 0.36 |  |
| 6 | Mel | +0.77 | 1.04 | 0.27 | projectile block (Rebuttal) |
| 7 | Lissandra | +0.76 | 0.90 | 0.14 |  |
| 8 | Nocturne | +0.75 | 1.11 | 0.36 |  |
| 9 | Fizz | +0.74 | 0.92 | 0.18 |  |
| 10 | Camille | +0.70 | 0.88 | 0.18 |  |
| 11 | Bard | +0.68 | 0.86 | 0.18 |  |
| 12 | Sivir | +0.64 | 1.00 | 0.36 |  |
| 13 | Rek'Sai | +0.64 | 0.88 | 0.24 |  |
| 14 | Evelynn | +0.62 | 0.86 | 0.24 |  |
| 15 | Shaco | +0.62 | 0.86 | 0.24 |  |
| 16 | Zed | +0.62 | 0.86 | 0.24 |  |
| 17 | Kled | +0.62 | 0.80 | 0.18 |  |
| 18 | Zaahen | +0.60 | 0.84 | 0.24 |  |
| 19 | Maokai | +0.56 | 0.92 | 0.36 |  |
| 20 | Master Yi | +0.54 | 1.00 | 0.46 |  |
| 21 | Gwen | +0.54 | 0.90 | 0.36 |  |
| 22 | Xayah | +0.54 | 0.86 | 0.32 |  |
| 23 | Udyr | +0.52 | 0.88 | 0.36 |  |
| 24 | Kalista | +0.50 | 0.61 | 0.11 |  |
| 25 | Morgana | +0.42 | 0.87 | 0.45 |  |
| 26 | Vladimir | +0.41 | 0.91 | 0.50 |  |
| 27 | Kayle | +0.38 | 0.52 | 0.14 |  |
| 28 | Milio | +0.36 | 0.68 | 0.32 |  |
| 29 | Alistar | +0.31 | 0.67 | 0.36 |  |
| 30 | Yuumi | +0.29 | 0.92 | 0.63 |  |
| 31 | Warwick | +0.24 | 0.98 | 0.74 |  |
| 32 | Kayn | +0.22 | 0.86 | 0.64 |  |
| 33 | Vex | +0.22 | 0.36 | 0.14 |  |
| 34 | Ahri | +0.16 | 0.30 | 0.14 |  |
| 35 | Xin Zhao | +0.15 | 0.51 | 0.36 |  |
| 36 | Jax | +0.14 | 0.50 | 0.36 |  |
| 37 | Olaf | +0.12 | 0.84 | 0.72 |  |
| 38 | Teemo | +0.11 | 0.47 | 0.36 | blind (Blinding Dart) |
| 39 | Lulu | +0.07 | 0.34 | 0.27 |  |
| 40 | Nilah | +0.06 | 0.42 | 0.36 |  |
| 41 | Yone | +0.05 | 0.23 | 0.18 |  |
| 42 | Sion | +0.04 | 0.84 | 0.80 |  |
| 43 | Hwei | +0.03 | 0.30 | 0.27 |  |
| 44 | Veigar | +0.03 | 0.30 | 0.27 |  |
| 45 | Cassiopeia | +0.02 | 0.29 | 0.27 |  |
| 46 | Gangplank | -0.02 | 0.70 | 0.72 |  |
| 47 | Rengar | -0.02 | 0.70 | 0.72 |  |
| 48 | Jinx | -0.02 | 0.30 | 0.32 |  |
| 49 | Viktor | -0.02 | 0.30 | 0.32 |  |
| 50 | K'Sante | -0.02 | 0.16 | 0.18 |  |
| 51 | Malphite | -0.04 | 0.32 | 0.36 |  |
| 52 | Elise | -0.09 | 0.00 | 0.09 |  |
| 53 | Jarvan IV | -0.10 | 0.08 | 0.18 |  |
| 54 | Azir | -0.11 | 0.00 | 0.11 |  |
| 55 | Gnar | -0.11 | 0.00 | 0.11 |  |
| 56 | Yunara | -0.11 | 0.00 | 0.11 |  |
| 57 | Pantheon | -0.12 | 0.60 | 0.72 |  |
| 58 | Malzahar | -0.12 | 0.59 | 0.71 |  |
| 59 | Annie | -0.14 | 0.00 | 0.14 |  |
| 60 | Corki | -0.14 | 0.00 | 0.14 |  |
| 61 | Ezreal | -0.14 | 0.00 | 0.14 |  |
| 62 | Neeko | -0.14 | 0.00 | 0.14 |  |
| 63 | Vayne | -0.14 | 0.00 | 0.14 |  |
| 64 | Zeri | -0.14 | 0.00 | 0.14 |  |
| 65 | Ziggs | -0.14 | 0.00 | 0.14 |  |
| 66 | Zoe | -0.14 | 0.00 | 0.14 |  |
| 67 | Rammus | -0.15 | 0.36 | 0.51 |  |
| 68 | Thresh | -0.15 | 0.00 | 0.15 |  |
| 69 | Hecarim | -0.16 | 0.08 | 0.24 |  |
| 70 | Ornn | -0.16 | 0.08 | 0.24 |  |
| 71 | Volibear | -0.16 | 0.08 | 0.24 |  |
| 72 | Graves | -0.16 | 0.00 | 0.16 |  |
| 73 | Kai'Sa | -0.16 | 0.00 | 0.16 |  |
| 74 | LeBlanc | -0.16 | 0.00 | 0.16 |  |
| 75 | Nidalee | -0.16 | 0.00 | 0.16 |  |
| 76 | Poppy | -0.18 | 0.38 | 0.56 |  |
| 77 | Anivia | -0.18 | 0.00 | 0.18 |  |
| 78 | Ashe | -0.18 | 0.00 | 0.18 |  |
| 79 | Briar | -0.18 | 0.00 | 0.18 |  |
| 80 | Jayce | -0.18 | 0.00 | 0.18 |  |
| 81 | Kindred | -0.18 | 0.00 | 0.18 |  |
| 82 | Senna | -0.18 | 0.00 | 0.18 |  |
| 83 | Sylas | -0.18 | 0.00 | 0.18 |  |
| 84 | Aurelion Sol | -0.20 | 0.00 | 0.20 |  |
| 85 | Shen | -0.21 | 0.48 | 0.69 |  |
| 86 | Amumu | -0.21 | 0.15 | 0.36 |  |
| 87 | Viego | -0.21 | 0.08 | 0.29 |  |
| 88 | Aphelios | -0.21 | 0.06 | 0.27 |  |
| 89 | Heimerdinger | -0.21 | 0.06 | 0.27 |  |
| 90 | Zyra | -0.22 | 0.00 | 0.22 |  |
| 91 | Akali | -0.24 | 0.00 | 0.24 |  |
| 92 | Ambessa | -0.24 | 0.00 | 0.24 |  |
| 93 | Bel'Veth | -0.24 | 0.00 | 0.24 |  |
| 94 | Ekko | -0.24 | 0.00 | 0.24 |  |
| 95 | Lee Sin | -0.24 | 0.00 | 0.24 |  |
| 96 | Wukong | -0.24 | 0.00 | 0.24 |  |
| 97 | Qiyana | -0.24 | 0.00 | 0.24 |  |
| 98 | Rakan | -0.24 | 0.00 | 0.24 |  |
| 99 | Rell | -0.24 | 0.00 | 0.24 |  |
| 100 | Riven | -0.24 | 0.00 | 0.24 |  |
| 101 | Talon | -0.24 | 0.00 | 0.24 |  |
| 102 | Caitlyn | -0.26 | 0.00 | 0.26 |  |
| 103 | Brand | -0.27 | 0.00 | 0.27 |  |
| 104 | Draven | -0.27 | 0.00 | 0.27 |  |
| 105 | Ivern | -0.27 | 0.00 | 0.27 |  |
| 106 | Kennen | -0.27 | 0.00 | 0.27 |  |
| 107 | Lux | -0.27 | 0.00 | 0.27 |  |
| 108 | Nami | -0.27 | 0.00 | 0.27 |  |
| 109 | Renata Glasc | -0.27 | 0.00 | 0.27 |  |
| 110 | Smolder | -0.27 | 0.00 | 0.27 |  |
| 111 | Sona | -0.27 | 0.00 | 0.27 |  |
| 112 | Soraka | -0.27 | 0.00 | 0.27 |  |
| 113 | Syndra | -0.27 | 0.00 | 0.27 |  |
| 114 | Twitch | -0.27 | 0.00 | 0.27 |  |
| 115 | Varus | -0.27 | 0.00 | 0.27 |  |
| 116 | Zilean | -0.27 | 0.00 | 0.27 |  |
| 117 | Illaoi | -0.28 | 0.08 | 0.36 |  |
| 118 | Sett | -0.28 | 0.08 | 0.36 |  |
| 119 | Shyvana | -0.28 | 0.08 | 0.36 |  |
| 120 | Zac | -0.29 | 0.30 | 0.59 |  |
| 121 | Quinn | -0.30 | 0.00 | 0.30 |  |
| 122 | Karma | -0.32 | 0.00 | 0.32 |  |
| 123 | Orianna | -0.32 | 0.00 | 0.32 |  |
| 124 | Pyke | -0.32 | 0.00 | 0.32 |  |
| 125 | Seraphine | -0.32 | 0.00 | 0.32 |  |
| 126 | Swain | -0.32 | 0.00 | 0.32 |  |
| 127 | Urgot | -0.32 | 0.00 | 0.32 |  |
| 128 | Lillia | -0.34 | 0.00 | 0.34 |  |
| 129 | Nasus | -0.36 | 0.36 | 0.72 |  |
| 130 | Aatrox | -0.36 | 0.00 | 0.36 |  |
| 131 | Diana | -0.36 | 0.00 | 0.36 |  |
| 132 | Irelia | -0.36 | 0.00 | 0.36 |  |
| 133 | Kassadin | -0.36 | 0.00 | 0.36 |  |
| 134 | Kha'Zix | -0.36 | 0.00 | 0.36 |  |
| 135 | Kog'Maw | -0.36 | 0.00 | 0.36 |  |
| 136 | Leona | -0.36 | 0.00 | 0.36 |  |
| 137 | Locke | -0.36 | 0.00 | 0.36 |  |
| 138 | Nautilus | -0.36 | 0.00 | 0.36 |  |
| 139 | Renekton | -0.36 | 0.00 | 0.36 |  |
| 140 | Sejuani | -0.36 | 0.00 | 0.36 |  |
| 141 | Tryndamere | -0.36 | 0.00 | 0.36 |  |
| 142 | Garen | -0.37 | 0.35 | 0.72 |  |
| 143 | Vi | -0.38 | 0.08 | 0.46 |  |
| 144 | Akshan | -0.41 | 0.00 | 0.41 |  |
| 145 | Singed | -0.42 | 0.30 | 0.72 |  |
| 146 | Lucian | -0.44 | 0.00 | 0.44 |  |
| 147 | Gragas | -0.46 | 0.00 | 0.46 |  |
| 148 | Fiddlesticks | -0.49 | 0.00 | 0.49 |  |
| 149 | Ryze | -0.49 | 0.00 | 0.49 |  |
| 150 | Twisted Fate | -0.51 | 0.00 | 0.51 |  |
| 151 | Jhin | -0.53 | 0.00 | 0.53 |  |
| 152 | Katarina | -0.54 | 0.00 | 0.54 |  |
| 153 | Miss Fortune | -0.55 | 0.00 | 0.55 |  |
| 154 | Vel'Koz | -0.56 | 0.00 | 0.56 |  |
| 155 | Naafiri | -0.58 | 0.00 | 0.58 |  |
| 156 | Tahm Kench | -0.61 | 0.00 | 0.61 |  |
| 157 | Mordekaiser | -0.63 | 0.09 | 0.72 |  |
| 158 | Xerath | -0.63 | 0.00 | 0.63 |  |
| 159 | Taliyah | -0.64 | 0.00 | 0.64 |  |
| 160 | Skarner | -0.65 | 0.07 | 0.72 |  |
| 161 | Janna | -0.67 | 0.00 | 0.67 |  |
| 162 | Blitzcrank | -0.72 | 0.00 | 0.72 |  |
| 163 | Cho'Gath | -0.72 | 0.00 | 0.72 |  |
| 164 | Darius | -0.72 | 0.00 | 0.72 |  |
| 165 | Dr. Mundo | -0.72 | 0.00 | 0.72 |  |
| 166 | Rumble | -0.72 | 0.00 | 0.72 |  |
| 167 | Taric | -0.72 | 0.00 | 0.72 |  |
| 168 | Trundle | -0.72 | 0.00 | 0.72 |  |
| 169 | Yorick | -0.72 | 0.00 | 0.72 |  |
| 170 | Karthus | -0.73 | 0.00 | 0.73 |  |
| 171 | Galio | -0.78 | 0.00 | 0.78 |  |
| 172 | Nunu & Willump | -0.89 | 0.18 | 1.07 |  |

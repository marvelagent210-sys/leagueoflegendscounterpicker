# Counters to Sion (patch 26.21)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Sion: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Sion wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Sion --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Poppy | +0.84 | +1.00 | +1.00 | +1.00 | +0.31 | – | +0.20 |
| 2 | Fiora | +0.82 | +1.00 | +1.00 | +1.00 | +0.41 | – | −0.50 |
| 3 | Malphite | +0.80 | +1.00 | +1.00 | +1.00 | +0.10 | – | +0.07 |
| 4 | Warwick | +0.78 | +1.00 | +1.00 | +1.00 | +0.13 | – | −0.37 |
| 5 | Aphelios | +0.78 | +1.00 | +1.00 | +1.00 | +0.08 | +1.00 | −0.68 |
| 6 | Yorick | +0.78 | +1.00 | +1.00 | +1.00 | −0.03 | – | +0.06 |
| 7 | Jax | +0.78 | +1.00 | +1.00 | +1.00 | +0.05 | – | −0.18 |
| 8 | Illaoi | +0.78 | +1.00 | +1.00 | +1.00 | +0.08 | – | −0.29 |
| 9 | Dr. Mundo | +0.77 | +1.00 | +1.00 | +1.00 | −0.04 | – | −0.10 |
| 10 | Renekton | +0.76 | +1.00 | +1.00 | +1.00 | −0.01 | – | −0.21 |
| 11 | Shyvana | +0.76 | +1.00 | +1.00 | +1.00 | +0.04 | – | −0.39 |
| 12 | Nasus | +0.76 | +1.00 | +1.00 | +1.00 | −0.04 | – | −0.22 |
| 13 | Olaf | +0.76 | +0.98 | +0.97 | +1.00 | −0.04 | – | −0.04 |
| 14 | Ivern | +0.74 | +1.00 | +1.00 | +1.00 | −0.19 | +1.00 | −0.67 |
| 15 | Aatrox | +0.73 | +1.00 | +1.00 | +1.00 | −0.07 | – | −0.67 |
| 16 | Taric | +0.71 | +0.73 | +1.00 | +1.00 | +0.07 | – | −0.03 |
| 17 | Kog'Maw | +0.67 | +1.00 | +0.50 | +1.00 | +0.14 | +1.00 | −0.47 |
| 18 | Vayne | +0.64 | +1.00 | +0.41 | +1.00 | +0.08 | +1.00 | −0.42 |
| 19 | Lulu | +0.61 | +1.00 | +1.00 | +1.00 | +0.06 | −0.97 | +0.00 |
| 20 | Ashe | +0.59 | +0.37 | +0.90 | +0.95 | +0.10 | +0.95 | −0.50 |
| 21 | Morgana | +0.58 | +1.00 | +0.99 | +0.00 | −0.06 | +0.95 | −0.01 |
| 22 | Quinn | +0.58 | +1.00 | +1.00 | +1.00 | +0.10 | −1.00 | −0.65 |
| 23 | Zac | +0.58 | +0.96 | +0.55 | +0.99 | −0.37 | – | +0.00 |
| 24 | Braum | +0.54 | +0.63 | +1.00 | +0.50 | −0.02 | – | −0.32 |
| 25 | Kayle | +0.51 | +1.00 | +1.00 | −0.44 | +0.19 | +1.00 | −0.57 |
| 26 | Darius | +0.50 | +0.00 | +1.00 | +1.00 | +0.18 | – | −0.46 |
| 27 | Kled | +0.49 | +1.00 | +0.00 | +1.00 | +0.05 | – | −0.26 |
| 28 | Zaahen | +0.46 | +0.00 | +1.00 | +1.00 | −0.12 | – | −0.36 |
| 29 | Xin Zhao | +0.45 | +0.72 | +0.51 | +0.50 | +0.04 | – | −0.25 |
| 30 | Mordekaiser | +0.41 | +0.30 | +0.33 | +0.99 | +0.03 | – | +0.08 |
| 31 | Milio | +0.37 | +0.54 | +0.35 | +0.95 | +0.11 | −0.59 | +0.00 |
| 32 | Nocturne | +0.35 | +0.46 | +0.50 | +0.50 | +0.02 | – | −0.47 |
| 33 | Tahm Kench | +0.35 | +0.56 | +0.30 | +0.56 | +0.03 | – | −0.26 |
| 34 | Sivir | +0.32 | −0.19 | +1.00 | +0.05 | +0.08 | +1.00 | −0.12 |
| 35 | Ezreal | +0.31 | +0.17 | −0.01 | +0.84 | +0.04 | +0.90 | +0.10 |
| 36 | Heimerdinger | +0.30 | −0.59 | +0.74 | +1.00 | +0.17 | +0.51 | −0.29 |
| 37 | K'Sante | +0.30 | +0.50 | +0.24 | +0.50 | −0.03 | +0.50 | −0.67 |
| 38 | Udyr | +0.29 | +1.00 | −0.73 | +1.00 | −0.04 | – | −0.01 |
| 39 | Camille | +0.27 | +0.25 | +0.02 | +1.00 | +0.02 | – | −0.54 |
| 40 | Sett | +0.27 | +0.00 | +1.00 | +0.00 | +0.04 | – | −0.25 |
| 41 | Annie | +0.23 | +0.33 | +0.06 | +1.00 | +0.13 | −0.83 | −0.03 |
| 42 | Cho'Gath | +0.22 | +0.00 | +0.00 | +1.00 | +0.05 | – | −0.23 |
| 43 | Yasuo | +0.18 | +0.00 | +0.17 | +0.50 | +0.13 | – | +0.13 |
| 44 | Lucian | +0.16 | +0.68 | −0.17 | −0.41 | +0.06 | +1.00 | +0.09 |
| 45 | Tryndamere | +0.16 | +0.17 | +0.00 | +0.50 | −0.04 | – | +0.06 |
| 46 | Anivia | +0.11 | +0.12 | +0.28 | +0.07 | −0.05 | +0.08 | −0.02 |
| 47 | Neeko | +0.11 | −0.73 | +0.15 | +0.85 | +0.05 | +1.00 | −0.54 |
| 48 | Bard | +0.11 | −0.38 | −0.38 | +0.96 | +0.01 | +1.00 | +0.00 |
| 49 | Volibear | +0.11 | +0.00 | +0.58 | +0.00 | −0.21 | – | −0.37 |
| 50 | Trundle | +0.10 | +0.28 | +0.09 | +0.00 | −0.04 | – | +0.16 |
| 51 | Elise | +0.10 | +0.40 | +0.40 | +0.00 | +0.02 | −1.00 | +0.00 |
| 52 | Irelia | +0.05 | +0.00 | −0.11 | +0.39 | +0.11 | – | −0.42 |
| 53 | Pantheon | −0.01 | +0.00 | +0.00 | +0.00 | +0.07 | – | −0.37 |
| 54 | Garen | −0.01 | +0.00 | +0.13 | +0.00 | −0.12 | – | −0.46 |
| 55 | Wukong | −0.03 | +0.00 | +0.07 | +0.00 | −0.22 | – | −0.18 |
| 56 | Yone | −0.07 | −0.16 | +0.00 | +0.00 | +0.01 | – | −0.44 |
| 57 | Bel'Veth | −0.12 | +0.00 | +0.34 | −1.00 | +0.17 | – | −0.43 |
| 58 | Ornn | −0.14 | −0.01 | −0.07 | −0.56 | +0.08 | – | −0.15 |
| 59 | Hwei | −0.14 | −0.72 | +0.07 | +0.49 | +0.03 | −0.80 | +0.00 |
| 60 | Karma | −0.16 | −0.64 | −0.17 | +0.99 | −0.12 | −1.00 | −0.77 |
| 61 | Orianna | −0.17 | −0.89 | −0.23 | +1.00 | +0.09 | −0.77 | −0.55 |
| 62 | Jinx | −0.17 | −0.10 | −0.10 | −0.07 | +0.09 | −1.00 | −0.43 |
| 63 | Gangplank | −0.18 | −0.58 | +0.00 | +0.00 | +0.02 | – | −0.48 |
| 64 | Kalista | −0.19 | −0.64 | +0.33 | −1.00 | +0.05 | +1.00 | −0.50 |
| 65 | Xayah | −0.19 | −1.00 | +1.00 | −1.00 | +0.14 | +0.00 | −0.30 |
| 66 | Malzahar | −0.20 | −1.00 | −0.17 | +1.00 | +0.04 | −1.00 | −0.27 |
| 67 | Rek'Sai | −0.24 | +0.00 | +0.00 | −1.00 | −0.09 | – | +0.03 |
| 68 | Shen | −0.24 | −1.00 | +0.03 | +0.07 | +0.12 | – | −0.15 |
| 69 | Ambessa | −0.24 | −1.00 | +0.00 | +0.00 | +0.14 | – | +0.18 |
| 70 | Jayce | −0.25 | −0.13 | −0.66 | −0.18 | +0.14 | – | −0.30 |
| 71 | Alistar | −0.26 | −1.00 | −0.78 | +1.00 | +0.10 | – | −0.06 |
| 72 | Rakan | −0.27 | −0.50 | −0.50 | +0.00 | +0.11 | −0.42 | +0.13 |
| 73 | Twisted Fate | −0.28 | −0.27 | −0.33 | +0.00 | −0.04 | −1.00 | −0.38 |
| 74 | Rammus | −0.30 | +0.00 | −0.18 | −1.00 | −0.07 | – | −0.27 |
| 75 | Viego | −0.31 | −0.62 | −0.51 | +0.00 | +0.14 | – | −0.33 |
| 76 | Master Yi | −0.32 | −0.50 | −0.50 | +0.00 | −0.16 | – | −0.31 |
| 77 | Rengar | −0.32 | −0.69 | −0.72 | +0.00 | +0.41 | – | +0.01 |
| 78 | Singed | −0.33 | −0.67 | +0.09 | −0.68 | −0.06 | – | −0.13 |
| 79 | Caitlyn | −0.35 | −0.04 | −0.29 | −1.00 | +0.07 | −0.52 | −0.50 |
| 80 | Graves | −0.38 | +0.00 | −1.00 | −0.50 | +0.07 | +0.00 | −0.76 |
| 81 | Corki | −0.40 | −0.37 | −0.48 | −0.50 | +0.12 | −1.00 | +0.00 |
| 82 | Brand | −0.40 | −0.98 | −0.58 | +0.47 | +0.03 | −0.91 | −0.42 |
| 83 | Aurora | −0.42 | −0.94 | +0.43 | −0.94 | +0.07 | −1.00 | −0.28 |
| 84 | Gragas | −0.44 | −0.65 | −0.76 | −0.50 | +0.07 | +0.00 | +0.04 |
| 85 | Lee Sin | −0.44 | −0.95 | +0.19 | −1.00 | +0.06 | – | −0.32 |
| 86 | Varus | −0.45 | −0.54 | +0.00 | −1.00 | +0.03 | −1.00 | −0.32 |
| 87 | Zeri | −0.45 | −0.99 | −0.44 | −0.82 | −0.03 | +1.00 | −0.43 |
| 88 | Rell | −0.46 | +0.00 | −1.00 | −1.00 | +0.12 | +0.00 | −0.46 |
| 89 | Shaco | −0.51 | +0.00 | −0.94 | −1.00 | +0.02 | – | −0.50 |
| 90 | Kennen | −0.52 | −0.79 | −0.99 | −0.00 | +0.04 | −0.76 | −0.06 |
| 91 | Vi | −0.58 | −1.00 | −1.00 | +0.00 | +0.01 | – | −0.41 |
| 92 | Nami | −0.58 | −0.87 | −1.00 | −0.15 | +0.08 | −1.00 | +0.00 |
| 93 | Briar | −0.60 | −0.92 | −0.95 | +0.00 | −0.25 | – | −0.64 |
| 94 | Fiddlesticks | −0.60 | −1.00 | −1.00 | +0.00 | −0.01 | −1.00 | +0.04 |
| 95 | Leona | −0.62 | −0.94 | −0.41 | −1.00 | +0.00 | – | −0.28 |
| 96 | Lux | −0.62 | −0.86 | −0.41 | −1.00 | +0.11 | −0.91 | −0.46 |
| 97 | Rumble | −0.62 | −0.81 | −0.91 | −0.50 | −0.01 | – | −0.46 |
| 98 | Smolder | −0.62 | −0.58 | −1.00 | −0.50 | +0.07 | −1.00 | −0.72 |
| 99 | Gnar | −0.65 | −0.80 | −0.81 | −1.00 | +0.13 | −0.69 | +0.03 |
| 100 | Lillia | −0.66 | −1.00 | −0.94 | −1.00 | +0.03 | +0.40 | −0.41 |
| 101 | Azir | −0.68 | −0.98 | −0.55 | −1.00 | +0.04 | −1.00 | +0.02 |
| 102 | Kayn | −0.68 | −0.50 | −1.00 | −1.00 | −0.15 | – | −0.31 |
| 103 | Akshan | −0.71 | −0.55 | −0.99 | −1.00 | +0.04 | −1.00 | −0.60 |
| 104 | Jarvan IV | −0.71 | −1.00 | −0.95 | −1.00 | +0.16 | – | +0.53 |
| 105 | Gwen | −0.74 | −0.97 | −0.77 | −1.00 | −0.01 | – | −0.48 |
| 106 | Vel'Koz | −0.74 | −0.98 | −0.82 | −1.00 | +0.20 | −1.00 | −0.30 |
| 107 | Evelynn | −0.75 | −1.00 | −1.00 | −1.00 | +0.14 | – | +0.00 |
| 108 | Kassadin | −0.75 | −1.00 | −1.00 | −1.00 | +0.06 | – | +0.24 |
| 109 | Riven | −0.76 | −1.00 | −0.95 | −1.00 | +0.21 | – | −0.51 |
| 110 | Jhin | −0.76 | −0.99 | −0.90 | −0.91 | +0.08 | −1.00 | −0.35 |
| 111 | Aurelion Sol | −0.76 | −1.00 | −1.00 | −1.00 | +0.29 | −0.94 | −0.29 |
| 112 | Sejuani | −0.77 | −1.00 | −1.00 | −1.00 | +0.09 | – | −0.09 |
| 113 | Diana | −0.77 | −1.00 | −1.00 | −1.00 | +0.14 | – | −0.31 |
| 114 | Zed | −0.77 | −1.00 | −1.00 | −1.00 | −0.06 | – | +0.24 |
| 115 | Maokai | −0.78 | −1.00 | −1.00 | −1.00 | +0.03 | – | −0.05 |
| 116 | Lissandra | −0.78 | −1.00 | −1.00 | −1.00 | +0.15 | −1.00 | +0.00 |
| 117 | Cassiopeia | −0.78 | −1.00 | −1.00 | −1.00 | +0.15 | −1.00 | −0.12 |
| 118 | Ziggs | −0.79 | −1.00 | −1.00 | −1.00 | +0.08 | −1.00 | +0.03 |
| 119 | Galio | −0.79 | −1.00 | −1.00 | −1.00 | +0.05 | – | −0.31 |
| 120 | Kha'Zix | −0.79 | −1.00 | −1.00 | −1.00 | −0.11 | – | +0.15 |
| 121 | Xerath | −0.79 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | +0.03 |
| 122 | Mel | −0.79 | −1.00 | −1.00 | −0.90 | +0.09 | −1.00 | −0.49 |
| 123 | Nilah | −0.79 | −0.99 | −0.88 | −1.00 | −0.01 | – | −0.86 |
| 124 | Janna | −0.79 | −1.00 | −0.91 | −1.00 | +0.09 | −0.99 | −0.55 |
| 125 | Veigar | −0.79 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | +0.04 |
| 126 | Vex | −0.79 | −1.00 | −1.00 | −0.99 | +0.03 | −1.00 | +0.05 |
| 127 | Amumu | −0.79 | −1.00 | −1.00 | −1.00 | −0.03 | – | −0.18 |
| 128 | Sylas | −0.79 | −1.00 | −1.00 | −1.00 | +0.08 | – | −0.51 |
| 129 | Qiyana | −0.79 | −1.00 | −1.00 | −1.00 | −0.14 | – | +0.13 |
| 130 | Fizz | −0.80 | −1.00 | −1.00 | −1.00 | +0.02 | – | −0.40 |
| 131 | Nunu & Willump | −0.80 | −1.00 | −1.00 | −1.00 | +0.01 | – | −0.38 |
| 132 | Nautilus | −0.80 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.15 |
| 133 | Hecarim | −0.80 | −1.00 | −1.00 | −1.00 | +0.09 | – | −0.66 |
| 134 | Kai'Sa | −0.80 | −0.99 | −0.93 | −1.00 | +0.05 | −0.96 | −0.64 |
| 135 | Zoe | −0.81 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | −0.33 |
| 136 | Seraphine | −0.81 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.22 |
| 137 | Blitzcrank | −0.81 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | −0.26 |
| 138 | Skarner | −0.81 | −1.00 | −1.00 | −1.00 | −0.15 | – | −0.09 |
| 139 | Twitch | −0.81 | −1.00 | −1.00 | −1.00 | +0.10 | −1.00 | −0.49 |
| 140 | Urgot | −0.81 | −1.00 | −1.00 | −1.00 | +0.08 | −1.00 | −0.42 |
| 141 | Akali | −0.81 | −1.00 | −1.00 | −1.00 | −0.06 | – | −0.39 |
| 142 | Swain | −0.81 | −1.00 | −1.00 | −0.99 | +0.08 | −1.00 | −0.48 |
| 143 | Miss Fortune | −0.81 | −1.00 | −1.00 | −1.00 | +0.14 | −1.00 | −0.63 |
| 144 | Naafiri | −0.81 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.54 |
| 145 | Teemo | −0.81 | −1.00 | −1.00 | −0.98 | +0.14 | −1.00 | −0.72 |
| 146 | Yunara | −0.81 | −1.00 | −0.98 | −1.00 | +0.09 | −0.97 | −0.64 |
| 147 | Ekko | −0.81 | −1.00 | −1.00 | −1.00 | −0.14 | – | −0.18 |
| 148 | Karthus | −0.81 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | −0.43 |
| 149 | Soraka | −0.81 | −1.00 | −0.95 | −1.00 | −0.02 | −1.00 | −0.42 |
| 150 | Zyra | −0.81 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.42 |
| 151 | Talon | −0.81 | −1.00 | −1.00 | −1.00 | −0.08 | – | −0.43 |
| 152 | Locke | −0.82 | −1.00 | −1.00 | −1.00 | −0.06 | – | −0.49 |
| 153 | Zilean | −0.82 | −1.00 | −0.98 | −0.98 | +0.08 | −0.96 | −0.80 |
| 154 | Tristana | −0.82 | −0.96 | −1.00 | −1.00 | +0.06 | −1.00 | −0.70 |
| 155 | Katarina | −0.82 | −1.00 | −1.00 | −1.00 | −0.07 | – | −0.46 |
| 156 | Samira | −0.82 | −1.00 | −0.99 | −1.00 | +0.05 | −1.00 | −0.56 |
| 157 | Draven | −0.82 | −1.00 | −0.99 | −1.00 | +0.03 | −1.00 | −0.50 |
| 158 | Sona | −0.82 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.62 |
| 159 | Nidalee | −0.82 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | −0.55 |
| 160 | Senna | −0.83 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.62 |
| 161 | LeBlanc | −0.83 | −1.00 | −1.00 | −1.00 | +0.00 | −1.00 | −0.55 |
| 162 | Kindred | −0.83 | −1.00 | −1.00 | −1.00 | +0.00 | −1.00 | −0.58 |
| 163 | Ahri | −0.83 | −1.00 | −1.00 | −1.00 | −0.20 | −1.00 | +0.00 |
| 164 | Ryze | −0.83 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.82 |
| 165 | Vladimir | −0.84 | −1.00 | −1.00 | −1.00 | −0.15 | −1.00 | −0.27 |
| 166 | Viktor | −0.84 | −1.00 | −1.00 | −1.00 | −0.02 | −1.00 | −0.70 |
| 167 | Taliyah | −0.84 | −1.00 | −1.00 | −1.00 | −0.20 | −1.00 | −0.29 |
| 168 | Yuumi | −0.85 | −1.00 | −1.00 | −1.00 | −0.00 | −1.00 | −0.91 |
| 169 | Syndra | −0.86 | −1.00 | −1.00 | −1.00 | −0.20 | −1.00 | −0.54 |
| 170 | Thresh | −0.86 | −1.00 | −1.00 | −1.00 | −0.08 | −1.00 | −0.96 |
| 171 | Renata Glasc | −0.87 | −1.00 | −1.00 | −1.00 | −0.15 | −1.00 | −0.93 |
| 172 | Pyke | −0.90 | −1.00 | −1.00 | −1.00 | −0.44 | −1.00 | −0.58 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Sion's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Sion's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Sion` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Sivir (net +1.82)

- **0.81** range: Sivir's basic attacks reach 325 units farther than Sion's (500 vs 175 attack range). Sion has no dash or blink to close the gap. (Sivir basic attacks → Sion basic attacks)
- **0.80** spell shield: Spell Shield's spell shield blocks Sion's Unstoppable Onslaught. Spell shield for 1.5 s, long enough to use ahead of Unstoppable Onslaught. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Sion R Unstoppable Onslaught)
- **0.42** spell shield: Spell Shield's spell shield blocks Sion's Decimating Smash. Spell shield for 1.5 s, long enough to use ahead of Decimating Smash. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Sion Q Decimating Smash)

#### 2. Vladimir (net +1.12)

- **0.80** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Sion's Unstoppable Onslaught. Untargetable for 2 s, long enough to use ahead of Unstoppable Onslaught. (Vladimir W Sanguine Pool → Sion R Unstoppable Onslaught)
- **0.44** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Sion's Decimating Smash. Untargetable for 2 s, long enough to use ahead of Decimating Smash. (Vladimir W Sanguine Pool → Sion Q Decimating Smash)
- **0.30** range: Vladimir's basic attacks reach 275 units farther than Sion's (450 vs 175 attack range). Sion has no dash or blink to close the gap. (Vladimir basic attacks → Sion basic attacks)
- Watch out: Decimating Smash's airborne interrupts Vladimir's Tides of Blood (charge-up).

#### 3. Xayah (net +1.10)

- **0.67** range: Xayah's basic attacks reach 350 units farther than Sion's (525 vs 175 attack range). Sion has no dash or blink to close the gap. (Xayah basic attacks → Sion basic attacks)
- **0.61** untargetable: Featherstorm makes Xayah untargetable, dodging Sion's Unstoppable Onslaught. Untargetable for 1.5 s, long enough to use ahead of Unstoppable Onslaught. (Xayah R Featherstorm → Sion R Unstoppable Onslaught)
- **0.31** untargetable: Featherstorm makes Xayah untargetable, dodging Sion's Decimating Smash. Untargetable for 1.5 s, long enough to use ahead of Decimating Smash. (Xayah R Featherstorm → Sion Q Decimating Smash)
- Watch out: Unstoppable Onslaught makes Sion immune to Xayah's Bladecaller (root).

#### 4. Kayle (net +1.09)

- **0.72** range: Kayle's basic attacks reach 450 units farther than Sion's (625 vs 175 attack range). Sion has no dash or blink to close the gap. (Kayle basic attacks → Sion basic attacks)
- **0.34** invulnerable: Divine Judgment makes Kayle invulnerable to Sion's Unstoppable Onslaught (its crowd control still applies). Invulnerable for 2.5 s, long enough to use ahead of Unstoppable Onslaught. (Kayle R Divine Judgment → Sion R Unstoppable Onslaught)
- **0.16** invulnerable: Divine Judgment makes Kayle invulnerable to Sion's Decimating Smash (its crowd control still applies). Invulnerable for 2.5 s, long enough to use ahead of Decimating Smash. (Kayle R Divine Judgment → Sion Q Decimating Smash)
- Watch out: Unstoppable Onslaught makes Sion immune to Kayle's Radiant Blast (slow).

#### 5. Milio (net +1.08)

- **0.67** range: Milio's basic attacks reach 350 units farther than Sion's (525 vs 175 attack range). Sion has no dash or blink to close the gap. (Milio basic attacks → Sion basic attacks)
- **0.43** cleanse: Breath of Life cleanses Sion's Unstoppable Onslaught (slow, stun) after it lands. 130 s cooldown; usable while crowd controlled. Doesn't remove airborne. (Milio R Breath of Life → Sion R Unstoppable Onslaught)
- **0.24** cleanse: Breath of Life cleanses Sion's Decimating Smash (slow, stun) after it lands. 130 s cooldown; usable while crowd controlled. Doesn't remove airborne. (Milio R Breath of Life → Sion Q Decimating Smash)
- Watch out: Unstoppable Onslaught makes Sion immune to Milio's Ultra Mega Fire Kick (airborne, slow, stun).

#### 6. Nocturne (net +0.81)

- **0.80** spell shield: Shroud of Darkness's spell shield blocks Sion's Unstoppable Onslaught. Spell shield for 1.5 s, long enough to use ahead of Unstoppable Onslaught. A spell shield blocks only the first enemy ability that reaches it. (Nocturne W Shroud of Darkness → Sion R Unstoppable Onslaught)
- **0.49** spell shield: Shroud of Darkness's spell shield blocks Sion's Decimating Smash. Spell shield for 1.5 s, long enough to use ahead of Decimating Smash. A spell shield blocks only the first enemy ability that reaches it. (Nocturne W Shroud of Darkness → Sion Q Decimating Smash)
- **0.13** interrupt: Unspeakable Horror's fear interrupts Sion's Decimating Smash (charge-up). Unspeakable Horror must land during the charge-up. Sion can release Decimating Smash early instead of charging it fully. (Nocturne E Unspeakable Horror → Sion Q Decimating Smash)
- Watch out: Unstoppable Onslaught makes Sion immune to Nocturne's Unspeakable Horror (fear, slow).

#### 7. Aurora (net +0.80)

- **0.54** range: Aurora's basic attacks reach 375 units farther than Sion's (550 vs 175 attack range). Sion has no dash or blink to close the gap. (Aurora basic attacks → Sion basic attacks)
- **0.36** untargetable: Between Worlds makes Aurora untargetable, dodging Sion's Unstoppable Onslaught. Untargetable for 0.4 s; Unstoppable Onslaught lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. Does not destroy inbound projectiles. (Aurora R Between Worlds → Sion R Unstoppable Onslaught)
- **0.18** untargetable: Between Worlds makes Aurora untargetable, dodging Sion's Decimating Smash. Untargetable for 0.4 s; Decimating Smash lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. Does not destroy inbound projectiles. (Aurora R Between Worlds → Sion Q Decimating Smash)
- Watch out: Unstoppable Onslaught makes Sion immune to Aurora's Between Worlds (slow).

#### 8. Olaf (net +0.79)

- **0.68** cc immunity: Ragnarok makes Olaf immune to Sion's Unstoppable Onslaught (airborne, slow, stun). Immune for 3 s, long enough to use ahead of Unstoppable Onslaught. (Olaf R Ragnarok → Sion R Unstoppable Onslaught)
- **0.31** cc immunity: Ragnarok makes Olaf immune to Sion's Decimating Smash (airborne, slow, stun). Immune for 3 s, long enough to use ahead of Decimating Smash. (Olaf R Ragnarok → Sion Q Decimating Smash)
- **0.05** cc immunity: Ragnarok makes Olaf immune to Sion's Roar of the Slayer (slow). Immune for 3 s, long enough to use ahead of Roar of the Slayer. (Olaf R Ragnarok → Sion E Roar of the Slayer)
- Watch out: Unstoppable Onslaught makes Sion immune to Olaf's Undertow (slow).

#### 9. Zeri (net +0.78)

- **0.83** range: Zeri's basic attacks reach 375 units farther than Sion's (550 vs 175 attack range). Sion has no dash or blink to close the gap. (Zeri basic attacks → Sion basic attacks)
- Watch out: Unstoppable Onslaught makes Sion immune to Zeri's Ultrashock Laser (slow).

#### 10. Teemo (net +0.76)

- **0.59** range: Teemo's basic attacks reach 325 units farther than Sion's (500 vs 175 attack range). Sion has no dash or blink to close the gap. (Teemo basic attacks → Sion basic attacks)
- **0.35** blind: Blinding Dart's blind makes Sion's basic attacks miss for 3 s. Blind for 3 s on a 7 s cooldown. (Teemo Q Blinding Dart → Sion basic attacks)
- Watch out: Unstoppable Onslaught makes Sion immune to Teemo's Blinding Dart (blind).

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Sivir | +1.82 | 1.82 | 0.00 | range (attacks) |
| 2 | Vladimir | +1.12 | 1.32 | 0.20 |  |
| 3 | Xayah | +1.10 | 1.44 | 0.34 | range (attacks) |
| 4 | Kayle | +1.09 | 1.14 | 0.05 | range (attacks) |
| 5 | Milio | +1.08 | 1.43 | 0.35 | range (attacks) |
| 6 | Nocturne | +0.81 | 1.29 | 0.48 |  |
| 7 | Aurora | +0.80 | 1.02 | 0.22 | range (attacks) |
| 8 | Olaf | +0.79 | 0.85 | 0.06 |  |
| 9 | Zeri | +0.78 | 0.83 | 0.05 | range (attacks) |
| 10 | Teemo | +0.76 | 0.94 | 0.18 | range (attacks) |
| 11 | Kindred | +0.76 | 0.81 | 0.05 | range (attacks) |
| 12 | Twitch | +0.75 | 0.81 | 0.06 | range (attacks) |
| 13 | Udyr | +0.72 | 1.21 | 0.49 |  |
| 14 | Rek'Sai | +0.71 | 1.04 | 0.33 |  |
| 15 | Gangplank | +0.67 | 0.84 | 0.17 |  |
| 16 | Kai'Sa | +0.67 | 0.67 | 0.00 | range (attacks) |
| 17 | Morgana | +0.64 | 1.37 | 0.73 |  |
| 18 | Yunara | +0.63 | 0.72 | 0.09 | range (attacks) |
| 19 | Corki | +0.61 | 0.61 | 0.00 | range (attacks) |
| 20 | Ezreal | +0.61 | 0.61 | 0.00 | range (attacks) |
| 21 | Vayne | +0.57 | 0.93 | 0.36 | range (attacks) |
| 22 | Bard | +0.56 | 1.48 | 0.92 | range (attacks) |
| 23 | Rengar | +0.53 | 0.88 | 0.35 |  |
| 24 | Nidalee | +0.53 | 0.53 | 0.00 | range (attacks) |
| 25 | Fiora | +0.50 | 0.78 | 0.28 |  |
| 26 | Master Yi | +0.47 | 0.81 | 0.34 |  |
| 27 | Gwen | +0.47 | 0.61 | 0.14 |  |
| 28 | Samira | +0.45 | 0.67 | 0.22 | range (attacks) |
| 29 | Garen | +0.45 | 0.58 | 0.13 |  |
| 30 | Draven | +0.44 | 0.80 | 0.36 | range (attacks) |
| 31 | Smolder | +0.44 | 0.61 | 0.17 | range (attacks) |
| 32 | Kog'Maw | +0.41 | 0.47 | 0.06 |  |
| 33 | Yuumi | +0.40 | 1.23 | 0.83 | range (attacks) |
| 34 | Zilean | +0.39 | 0.76 | 0.37 | range (attacks) |
| 35 | Elise | +0.39 | 0.74 | 0.35 | range (attacks) |
| 36 | Vex | +0.39 | 0.73 | 0.34 | range (attacks) |
| 37 | Kennen | +0.39 | 0.67 | 0.28 | range (attacks) |
| 38 | Zed | +0.39 | 0.45 | 0.06 |  |
| 39 | Zoe | +0.35 | 0.73 | 0.38 | range (attacks) |
| 40 | Graves | +0.34 | 0.41 | 0.07 |  |
| 41 | Singed | +0.31 | 0.72 | 0.41 |  |
| 42 | Zaahen | +0.30 | 0.82 | 0.52 |  |
| 43 | Mel | +0.29 | 0.63 | 0.34 | range (attacks) |
| 44 | Annie | +0.29 | 0.57 | 0.28 |  |
| 45 | Lissandra | +0.28 | 1.27 | 0.99 |  |
| 46 | Alistar | +0.28 | 0.94 | 0.66 |  |
| 47 | Evelynn | +0.28 | 0.64 | 0.36 |  |
| 48 | Jayce | +0.27 | 0.66 | 0.39 | range (attacks) |
| 49 | Senna | +0.26 | 0.65 | 0.39 | range (attacks) |
| 50 | Viktor | +0.23 | 0.77 | 0.54 | range (attacks) |
| 51 | Heimerdinger | +0.22 | 0.76 | 0.54 |  |
| 52 | Nasus | +0.21 | 0.27 | 0.06 |  |
| 53 | Shaco | +0.20 | 0.62 | 0.42 |  |
| 54 | Brand | +0.20 | 0.59 | 0.39 |  |
| 55 | Kalista | +0.19 | 1.17 | 0.98 | range (attacks) |
| 56 | Soraka | +0.19 | 0.61 | 0.42 | range (attacks) |
| 57 | Veigar | +0.19 | 0.57 | 0.38 |  |
| 58 | Lulu | +0.18 | 1.07 | 0.89 | range (attacks) |
| 59 | Anivia | +0.17 | 0.75 | 0.58 |  |
| 60 | Ahri | +0.17 | 0.53 | 0.36 |  |
| 61 | Lux | +0.16 | 0.54 | 0.38 | range (attacks) |
| 62 | Ziggs | +0.15 | 0.62 | 0.47 | range (attacks) |
| 63 | LeBlanc | +0.15 | 0.38 | 0.23 |  |
| 64 | Jinx | +0.13 | 0.51 | 0.38 | range (attacks) |
| 65 | Syndra | +0.10 | 0.52 | 0.42 |  |
| 66 | Quinn | +0.09 | 0.82 | 0.73 | range (attacks) |
| 67 | Swain | +0.09 | 0.49 | 0.40 |  |
| 68 | Twisted Fate | +0.07 | 0.93 | 0.86 | range (attacks) |
| 69 | Gnar | +0.06 | 0.82 | 0.76 | range (attacks) |
| 70 | Lucian | +0.06 | 0.62 | 0.56 | range (attacks) |
| 71 | Illaoi | +0.06 | 0.12 | 0.06 |  |
| 72 | Sona | +0.05 | 0.85 | 0.80 | range (attacks) |
| 73 | Akshan | +0.03 | 0.59 | 0.56 | range (attacks) |
| 74 | Miss Fortune | +0.02 | 0.61 | 0.59 | range (attacks) |
| 75 | Jax | +0.01 | 0.35 | 0.34 |  |
| 76 | Kassadin | 0.00 | 0.16 | 0.16 |  |
| 77 | Cassiopeia | -0.01 | 0.87 | 0.88 |  |
| 78 | Ashe | -0.02 | 0.80 | 0.82 | range (attacks) |
| 79 | Thresh | -0.03 | 0.60 | 0.63 |  |
| 80 | Tristana | -0.04 | 0.80 | 0.84 | range (attacks) |
| 81 | Hwei | -0.04 | 0.56 | 0.60 |  |
| 82 | Talon | -0.05 | 0.00 | 0.05 |  |
| 83 | Akali | -0.06 | 0.00 | 0.06 |  |
| 84 | Dr. Mundo | -0.06 | 0.00 | 0.06 |  |
| 85 | Tryndamere | -0.06 | 0.00 | 0.06 |  |
| 86 | Caitlyn | -0.07 | 0.72 | 0.79 | range (attacks) |
| 87 | Cho'Gath | -0.08 | 0.32 | 0.40 |  |
| 88 | Kha'Zix | -0.08 | 0.00 | 0.08 |  |
| 89 | Renata Glasc | -0.10 | 0.91 | 1.01 | range (attacks) |
| 90 | Fizz | -0.11 | 0.74 | 0.85 |  |
| 91 | Karma | -0.11 | 0.38 | 0.49 |  |
| 92 | Aphelios | -0.14 | 0.85 | 0.99 | range (attacks) |
| 93 | Locke | -0.17 | 0.00 | 0.17 |  |
| 94 | Rumble | -0.17 | 0.00 | 0.17 |  |
| 95 | Renekton | -0.19 | 0.15 | 0.34 |  |
| 96 | Mordekaiser | -0.20 | 0.21 | 0.41 |  |
| 97 | Vel'Koz | -0.21 | 0.60 | 0.81 |  |
| 98 | Blitzcrank | -0.21 | 0.39 | 0.60 |  |
| 99 | Malzahar | -0.22 | 1.21 | 1.43 |  |
| 100 | Bel'Veth | -0.24 | 0.15 | 0.39 |  |
| 101 | Taric | -0.24 | 0.12 | 0.36 |  |
| 102 | Xerath | -0.25 | 0.60 | 0.85 |  |
| 103 | Seraphine | -0.26 | 0.72 | 0.98 | range (attacks) |
| 104 | Karthus | -0.26 | 0.33 | 0.59 |  |
| 105 | Aatrox | -0.26 | 0.18 | 0.44 |  |
| 106 | Yorick | -0.27 | 0.12 | 0.39 |  |
| 107 | Ekko | -0.27 | 0.00 | 0.27 |  |
| 108 | Azir | -0.28 | 0.55 | 0.83 |  |
| 109 | Orianna | -0.28 | 0.55 | 0.83 |  |
| 110 | Irelia | -0.29 | 0.13 | 0.42 |  |
| 111 | Ivern | -0.30 | 0.33 | 0.63 |  |
| 112 | Varus | -0.31 | 0.65 | 0.96 | range (attacks) |
| 113 | Darius | -0.31 | 0.11 | 0.42 |  |
| 114 | Trundle | -0.31 | 0.11 | 0.42 |  |
| 115 | Maokai | -0.32 | 0.82 | 1.14 |  |
| 116 | Jhin | -0.32 | 0.50 | 0.82 | range (attacks) |
| 117 | Nami | -0.33 | 0.64 | 0.97 |  |
| 118 | Shyvana | -0.34 | 0.19 | 0.53 |  |
| 119 | Volibear | -0.38 | 0.25 | 0.63 |  |
| 120 | Kled | -0.39 | 0.78 | 1.17 |  |
| 121 | Katarina | -0.39 | 0.12 | 0.51 |  |
| 122 | Sylas | -0.40 | 0.13 | 0.53 |  |
| 123 | Fiddlesticks | -0.41 | 0.64 | 1.05 |  |
| 124 | Kayn | -0.42 | 0.65 | 1.07 |  |
| 125 | Xin Zhao | -0.42 | 0.57 | 0.99 |  |
| 126 | Zyra | -0.42 | 0.56 | 0.98 |  |
| 127 | Ryze | -0.42 | 0.45 | 0.87 |  |
| 128 | Riven | -0.42 | 0.28 | 0.70 |  |
| 129 | Yasuo | -0.46 | 0.42 | 0.88 |  |
| 130 | Nilah | -0.47 | 0.33 | 0.80 |  |
| 131 | Neeko | -0.49 | 0.49 | 0.98 |  |
| 132 | Aurelion Sol | -0.50 | 0.62 | 1.12 |  |
| 133 | Braum | -0.51 | 0.44 | 0.95 |  |
| 134 | Lillia | -0.59 | 0.24 | 0.83 |  |
| 135 | Pyke | -0.60 | 0.28 | 0.88 |  |
| 136 | Urgot | -0.61 | 0.43 | 1.04 |  |
| 137 | Janna | -0.62 | 0.88 | 1.50 | range (attacks) |
| 138 | Camille | -0.63 | 0.63 | 1.26 |  |
| 139 | Rell | -0.63 | 0.61 | 1.24 |  |
| 140 | Rakan | -0.66 | 0.39 | 1.05 |  |
| 141 | Pantheon | -0.70 | 0.51 | 1.21 |  |
| 142 | Malphite | -0.72 | 0.32 | 1.04 |  |
| 143 | Skarner | -0.72 | 0.24 | 0.96 |  |
| 144 | Diana | -0.72 | 0.08 | 0.80 |  |
| 145 | Wukong | -0.72 | 0.08 | 0.80 |  |
| 146 | Lee Sin | -0.75 | 0.08 | 0.83 |  |
| 147 | Sejuani | -0.77 | 0.38 | 1.15 |  |
| 148 | Shen | -0.79 | 0.40 | 1.19 |  |
| 149 | K'Sante | -0.83 | 0.51 | 1.34 |  |
| 150 | Yone | -0.84 | 0.38 | 1.22 |  |
| 151 | Nunu & Willump | -0.84 | 0.31 | 1.15 |  |
| 152 | Leona | -0.85 | 0.26 | 1.11 |  |
| 153 | Amumu | -0.86 | 0.20 | 1.06 |  |
| 154 | Qiyana | -0.90 | 0.08 | 0.98 |  |
| 155 | Sett | -0.91 | 0.27 | 1.18 |  |
| 156 | Ornn | -0.93 | 0.36 | 1.29 |  |
| 157 | Ambessa | -0.95 | 0.08 | 1.03 |  |
| 158 | Rammus | -0.96 | 0.57 | 1.53 |  |
| 159 | Taliyah | -0.99 | 0.82 | 1.81 |  |
| 160 | Nautilus | -1.00 | 0.08 | 1.08 |  |
| 161 | Naafiri | -1.02 | 0.00 | 1.02 |  |
| 162 | Jarvan IV | -1.06 | 0.14 | 1.20 |  |
| 163 | Gragas | -1.09 | 0.20 | 1.29 |  |
| 164 | Hecarim | -1.09 | 0.14 | 1.23 |  |
| 165 | Briar | -1.18 | 0.08 | 1.26 |  |
| 166 | Poppy | -1.18 | 0.08 | 1.26 |  |
| 167 | Tahm Kench | -1.23 | 0.39 | 1.62 |  |
| 168 | Viego | -1.23 | 0.29 | 1.52 |  |
| 169 | Warwick | -1.25 | 0.81 | 2.06 |  |
| 170 | Zac | -1.29 | 0.37 | 1.66 |  |
| 171 | Vi | -1.47 | 0.32 | 1.79 |  |
| 172 | Galio | -1.66 | 0.35 | 2.01 |  |

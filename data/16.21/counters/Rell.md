# Counters to Rell (patch 26.21)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Rell: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Rell wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Rell --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Vayne | +0.89 | +1.00 | +1.00 | +1.00 | +0.25 | +1.00 | +1.00 |
| 2 | Nilah | +0.88 | +1.00 | +1.00 | +1.00 | +0.46 | +1.00 | +0.23 |
| 3 | Bel'Veth | +0.85 | +1.00 | +1.00 | +1.00 | +0.14 | +1.00 | +0.53 |
| 4 | Olaf | +0.84 | +1.00 | +1.00 | +1.00 | +0.12 | +1.00 | +0.47 |
| 5 | Yorick | +0.84 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | +0.90 |
| 6 | Poppy | +0.84 | +1.00 | +1.00 | +1.00 | +0.11 | +1.00 | +0.41 |
| 7 | Trundle | +0.83 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.78 |
| 8 | Nasus | +0.83 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | +0.72 |
| 9 | Fiora | +0.83 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.71 |
| 10 | Garen | +0.83 | +1.00 | +1.00 | +1.00 | +0.06 | +1.00 | +0.36 |
| 11 | Zeri | +0.82 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | +0.65 |
| 12 | Ashe | +0.82 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | +0.55 |
| 13 | Kog'Maw | +0.82 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.43 |
| 14 | Graves | +0.82 | +1.00 | +1.00 | +1.00 | +0.22 | +1.00 | −0.34 |
| 15 | Nocturne | +0.81 | +1.00 | +1.00 | +1.00 | −0.14 | +1.00 | +0.70 |
| 16 | Gwen | +0.81 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.37 |
| 17 | Lucian | +0.81 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | +0.50 |
| 18 | Udyr | +0.81 | +1.00 | +1.00 | +1.00 | −0.14 | +1.00 | +0.63 |
| 19 | Darius | +0.81 | +1.00 | +1.00 | +1.00 | +0.12 | +1.00 | −0.15 |
| 20 | Teemo | +0.81 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.31 |
| 21 | Aurora | +0.81 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.27 |
| 22 | Milio | +0.81 | +1.00 | +1.00 | +1.00 | +0.11 | +0.93 | −0.03 |
| 23 | Corki | +0.81 | +1.00 | +1.00 | +1.00 | +0.07 | +1.00 | −0.10 |
| 24 | Aphelios | +0.81 | +1.00 | +1.00 | +1.00 | −0.08 | +1.00 | +0.35 |
| 25 | Braum | +0.80 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | +0.24 |
| 26 | Kalista | +0.80 | +1.00 | +1.00 | +1.00 | −0.10 | +1.00 | +0.34 |
| 27 | Aatrox | +0.80 | +1.00 | +1.00 | +1.00 | −0.08 | +1.00 | +0.26 |
| 28 | Quinn | +0.80 | +1.00 | +1.00 | +1.00 | +0.14 | +0.95 | −0.29 |
| 29 | Kayle | +0.80 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | +0.02 |
| 30 | Tryndamere | +0.80 | +1.00 | +1.00 | +1.00 | −0.13 | +1.00 | +0.38 |
| 31 | Jax | +0.80 | +1.00 | +1.00 | +1.00 | −0.10 | +1.00 | +0.30 |
| 32 | Yunara | +0.80 | +1.00 | +1.00 | +1.00 | −0.00 | +1.00 | −0.02 |
| 33 | Ivern | +0.80 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | +0.19 |
| 34 | Dr. Mundo | +0.80 | +1.00 | +1.00 | +1.00 | −0.14 | +1.00 | +0.32 |
| 35 | Karma | +0.80 | +1.00 | +1.00 | +1.00 | −0.10 | +1.00 | +0.20 |
| 36 | Volibear | +0.79 | +1.00 | +1.00 | +1.00 | −0.16 | +1.00 | +0.36 |
| 37 | Kled | +0.79 | +1.00 | +1.00 | +1.00 | −0.13 | +1.00 | +0.26 |
| 38 | Orianna | +0.79 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | +0.01 |
| 39 | Annie | +0.79 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | +0.04 |
| 40 | Lulu | +0.79 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | +0.01 |
| 41 | Neeko | +0.79 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | −0.10 |
| 42 | Zilean | +0.79 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | +0.07 |
| 43 | Zaahen | +0.79 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | −0.02 |
| 44 | Sivir | +0.79 | +1.00 | +1.00 | +1.00 | −0.11 | +1.00 | +0.14 |
| 45 | Twisted Fate | +0.79 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | −0.15 |
| 46 | Vi | +0.79 | +1.00 | +1.00 | +1.00 | −0.14 | +1.00 | +0.18 |
| 47 | Lee Sin | +0.79 | +1.00 | +1.00 | +1.00 | −0.11 | +1.00 | +0.04 |
| 48 | Ezreal | +0.79 | +0.99 | +1.00 | +1.00 | −0.02 | +1.00 | −0.17 |
| 49 | Viego | +0.79 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | −0.03 |
| 50 | Jinx | +0.78 | +0.99 | +1.00 | +1.00 | −0.09 | +0.98 | +0.07 |
| 51 | Kennen | +0.78 | +1.00 | +0.93 | +0.93 | +0.01 | +0.92 | +0.47 |
| 52 | Xin Zhao | +0.78 | +1.00 | +1.00 | +1.00 | −0.14 | +1.00 | −0.01 |
| 53 | Gnar | +0.77 | +1.00 | +0.94 | +1.00 | −0.08 | +1.00 | +0.05 |
| 54 | Kai'Sa | +0.77 | +1.00 | +1.00 | +1.00 | −0.18 | +1.00 | −0.13 |
| 55 | Brand | +0.76 | +0.98 | +0.97 | +0.97 | −0.12 | +0.95 | +0.03 |
| 56 | Rengar | +0.73 | +0.56 | +0.83 | +1.00 | +0.38 | +1.00 | +0.45 |
| 57 | Mordekaiser | +0.71 | +1.00 | +1.00 | +1.00 | −0.04 | −0.03 | +0.42 |
| 58 | Yasuo | +0.71 | +1.00 | +1.00 | +1.00 | −0.07 | −0.01 | +0.37 |
| 59 | Morgana | +0.70 | +0.88 | +0.92 | +0.93 | −0.11 | +0.88 | −0.05 |
| 60 | Rek'Sai | +0.70 | +1.00 | +1.00 | +1.00 | −0.11 | +0.00 | +0.35 |
| 61 | Zac | +0.69 | +1.00 | +1.00 | +1.00 | −0.14 | +0.06 | +0.18 |
| 62 | Tahm Kench | +0.69 | +1.00 | +1.00 | +1.00 | −0.08 | −0.00 | +0.12 |
| 63 | Lillia | +0.69 | +0.50 | +1.00 | +1.00 | −0.04 | +1.00 | +0.43 |
| 64 | Heimerdinger | +0.66 | +0.50 | +0.99 | +1.00 | −0.06 | +0.99 | −0.00 |
| 65 | Gangplank | +0.64 | +1.00 | +1.00 | +1.00 | +0.04 | −1.00 | +0.75 |
| 66 | K'Sante | +0.64 | +1.00 | +1.00 | +1.00 | +0.15 | −1.00 | +0.37 |
| 67 | Warwick | +0.63 | +1.00 | +1.00 | +1.00 | −0.05 | −1.00 | +0.66 |
| 68 | Jarvan IV | +0.62 | +1.00 | +1.00 | +1.00 | −0.01 | −1.00 | +0.47 |
| 69 | Master Yi | +0.62 | +1.00 | +1.00 | +1.00 | −0.15 | −1.00 | +0.77 |
| 70 | Tristana | +0.61 | +1.00 | +1.00 | +0.00 | −0.02 | +1.00 | +0.23 |
| 71 | Wukong | +0.61 | +1.00 | +1.00 | +1.00 | +0.12 | −1.00 | −0.22 |
| 72 | Shyvana | +0.61 | +1.00 | +1.00 | +1.00 | −0.07 | −1.00 | +0.36 |
| 73 | Elise | +0.61 | +1.00 | +1.00 | +1.00 | +0.07 | −1.00 | −0.10 |
| 74 | Malphite | +0.60 | +1.00 | +1.00 | +1.00 | −0.08 | −1.00 | +0.26 |
| 75 | Diana | +0.60 | +1.00 | +1.00 | +1.00 | −0.04 | −1.00 | +0.04 |
| 76 | Yone | +0.59 | +1.00 | +1.00 | +1.00 | −0.13 | −1.00 | +0.24 |
| 77 | Renekton | +0.59 | +1.00 | +1.00 | +1.00 | −0.09 | −1.00 | +0.10 |
| 78 | Rammus | +0.59 | +1.00 | +1.00 | +1.00 | −0.11 | −1.00 | +0.15 |
| 79 | Camille | +0.59 | +1.00 | +1.00 | +1.00 | −0.11 | −1.00 | +0.08 |
| 80 | Urgot | +0.59 | +1.00 | +1.00 | +1.00 | −0.04 | −1.00 | −0.11 |
| 81 | Rumble | +0.58 | +0.99 | +0.95 | +0.95 | −0.10 | −1.00 | +0.31 |
| 82 | Cho'Gath | +0.57 | +1.00 | +1.00 | +1.00 | −0.12 | −1.00 | −0.14 |
| 83 | Illaoi | +0.57 | +1.00 | +0.83 | +0.07 | +0.01 | +0.89 | +0.07 |
| 84 | Janna | +0.53 | +1.00 | +0.00 | +1.00 | −0.05 | +1.00 | −0.14 |
| 85 | Irelia | +0.47 | +0.49 | +1.00 | +1.00 | −0.13 | −1.00 | +0.28 |
| 86 | Sion | +0.46 | +1.00 | +0.00 | +1.00 | −0.12 | +0.00 | +0.46 |
| 87 | Xayah | +0.35 | +1.00 | +0.00 | +0.00 | −0.06 | +1.00 | +0.24 |
| 88 | Smolder | +0.28 | −1.00 | +1.00 | +1.00 | −0.07 | +1.00 | −0.10 |
| 89 | Azir | +0.28 | +1.00 | −1.00 | +1.00 | −0.17 | +1.00 | +0.17 |
| 90 | Hwei | +0.24 | −0.01 | +0.47 | +0.48 | −0.01 | +0.20 | +0.22 |
| 91 | Jayce | +0.14 | +0.00 | +0.00 | +1.00 | +0.16 | −1.00 | +0.35 |
| 92 | Syndra | +0.13 | −1.00 | +1.00 | +1.00 | +0.06 | −1.00 | +0.48 |
| 93 | Anivia | +0.13 | +0.30 | +0.29 | −0.01 | −0.14 | +0.08 | +0.03 |
| 94 | Riven | +0.11 | −1.00 | +1.00 | +1.00 | −0.07 | −1.00 | +0.34 |
| 95 | Sejuani | +0.10 | −1.00 | +1.00 | +1.00 | −0.08 | −1.00 | +0.18 |
| 96 | Varus | +0.09 | −1.00 | +1.00 | +1.00 | −0.09 | −1.00 | +0.13 |
| 97 | Taric | +0.09 | +0.13 | +0.05 | −0.03 | −0.06 | +0.50 | +0.21 |
| 98 | Maokai | +0.09 | −1.00 | +1.00 | +1.00 | −0.08 | −1.00 | +0.03 |
| 99 | Pantheon | +0.08 | −1.00 | +1.00 | +1.00 | −0.15 | −1.00 | +0.02 |
| 100 | Vel'Koz | +0.07 | +0.99 | −0.01 | −0.42 | +0.02 | −1.00 | +0.14 |
| 101 | Ornn | +0.06 | −1.00 | +0.89 | +0.89 | +0.04 | −1.00 | +0.08 |
| 102 | Lux | −0.00 | −0.46 | −0.12 | +0.84 | −0.11 | −0.11 | −0.01 |
| 103 | Singed | −0.02 | +0.13 | +0.14 | +0.11 | −0.10 | −1.00 | +0.15 |
| 104 | Akshan | −0.11 | +1.00 | −1.00 | −1.00 | −0.07 | +1.00 | +0.05 |
| 105 | Malzahar | −0.12 | +1.00 | −1.00 | −1.00 | −0.08 | +1.00 | −0.08 |
| 106 | Bard | −0.17 | +0.89 | −1.00 | −1.00 | −0.12 | +0.73 | +0.03 |
| 107 | Swain | −0.19 | +0.79 | −1.00 | −0.98 | −0.12 | +0.79 | +0.04 |
| 108 | Rakan | −0.19 | −1.00 | −1.00 | +1.00 | −0.07 | +1.00 | +0.38 |
| 109 | Zyra | −0.28 | −0.24 | −0.32 | −0.32 | −0.09 | −0.65 | +0.05 |
| 110 | Caitlyn | −0.28 | +1.00 | −1.00 | −1.00 | +0.04 | −0.76 | −0.20 |
| 111 | Ambessa | −0.29 | +1.00 | −1.00 | −1.00 | −0.02 | −1.00 | +0.26 |
| 112 | Fizz | −0.29 | +1.00 | −1.00 | −1.00 | −0.01 | −1.00 | +0.20 |
| 113 | Sett | −0.30 | −1.00 | +1.00 | −1.00 | −0.03 | −1.00 | +0.06 |
| 114 | Draven | −0.31 | +1.00 | −1.00 | −1.00 | −0.06 | −1.00 | −0.03 |
| 115 | Briar | −0.32 | −1.00 | −1.00 | +1.00 | −0.21 | +0.00 | +0.23 |
| 116 | Gragas | −0.34 | +0.00 | −1.00 | −1.00 | +0.01 | +1.00 | +0.27 |
| 117 | Jhin | −0.35 | −0.97 | +0.02 | +0.02 | −0.10 | −0.93 | −0.08 |
| 118 | Shen | −0.36 | −1.00 | +0.00 | +0.00 | −0.05 | −1.00 | +0.01 |
| 119 | Leona | −0.42 | +0.56 | −1.00 | −1.00 | −0.08 | −1.00 | +0.06 |
| 120 | Soraka | −0.42 | −0.11 | −0.33 | −1.00 | −0.04 | −1.00 | −0.12 |
| 121 | Zoe | −0.45 | −1.00 | −0.21 | −0.15 | −0.09 | −1.00 | −0.02 |
| 122 | Twitch | −0.54 | +0.00 | −1.00 | −1.00 | −0.04 | −1.00 | +0.38 |
| 123 | Ziggs | −0.56 | −1.00 | −1.00 | +0.00 | +0.11 | −1.00 | +0.55 |
| 124 | Miss Fortune | −0.56 | +0.00 | −1.00 | −1.00 | −0.10 | −1.00 | +0.11 |
| 125 | Viktor | −0.62 | −1.00 | −1.00 | +0.02 | −0.14 | −1.00 | +0.03 |
| 126 | Aurelion Sol | −0.67 | −1.00 | −1.00 | −1.00 | +0.31 | −0.18 | +0.05 |
| 127 | Mel | −0.68 | −1.00 | −1.00 | −1.00 | −0.11 | +0.40 | −0.13 |
| 128 | Nami | −0.73 | −0.78 | −0.97 | −0.97 | −0.11 | −0.81 | −0.06 |
| 129 | Sylas | −0.76 | −1.00 | −1.00 | −1.00 | +0.19 | −1.00 | +0.29 |
| 130 | Blitzcrank | −0.76 | −1.00 | −1.00 | −1.00 | +0.05 | – | +0.11 |
| 131 | Nautilus | −0.78 | −1.00 | −1.00 | −1.00 | −0.09 | – | +0.23 |
| 132 | Ahri | −0.79 | −1.00 | −1.00 | −1.00 | +0.00 | −1.00 | +0.28 |
| 133 | Kassadin | −0.79 | −1.00 | −1.00 | −1.00 | −0.11 | −1.00 | +0.46 |
| 134 | Kayn | −0.79 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | +0.24 |
| 135 | Nunu & Willump | −0.79 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | +0.08 |
| 136 | Zed | −0.80 | −1.00 | −1.00 | −1.00 | −0.15 | −1.00 | +0.51 |
| 137 | Akali | −0.80 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | +0.27 |
| 138 | Amumu | −0.80 | −1.00 | −1.00 | −1.00 | −0.09 | −1.00 | +0.34 |
| 139 | Xerath | −0.80 | −1.00 | −1.00 | −1.00 | −0.05 | −1.00 | +0.18 |
| 140 | Kha'Zix | −0.80 | −1.00 | −1.00 | −1.00 | −0.18 | −1.00 | +0.53 |
| 141 | Hecarim | −0.80 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −0.03 |
| 142 | Lissandra | −0.80 | −1.00 | −1.00 | −1.00 | −0.06 | −1.00 | +0.15 |
| 143 | Alistar | −0.80 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | +0.03 |
| 144 | Samira | −0.80 | −1.00 | −1.00 | −1.00 | −0.00 | −1.00 | −0.06 |
| 145 | Galio | −0.80 | −1.00 | −1.00 | −1.00 | −0.06 | −1.00 | +0.10 |
| 146 | Evelynn | −0.80 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | +0.01 |
| 147 | Cassiopeia | −0.81 | −1.00 | −1.00 | −1.00 | −0.09 | −1.00 | +0.16 |
| 148 | Taliyah | −0.81 | −1.00 | −1.00 | −1.00 | −0.15 | −1.00 | +0.31 |
| 149 | Vex | −0.81 | −1.00 | −1.00 | −1.00 | −0.10 | −1.00 | +0.14 |
| 150 | Naafiri | −0.81 | −1.00 | −1.00 | −1.00 | −0.09 | −1.00 | +0.10 |
| 151 | Veigar | −0.81 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | −0.13 |
| 152 | Qiyana | −0.81 | −1.00 | −1.00 | −1.00 | −0.15 | −1.00 | +0.26 |
| 153 | Locke | −0.81 | −1.00 | −1.00 | −1.00 | −0.13 | −1.00 | +0.19 |
| 154 | Sona | −0.81 | −1.00 | −1.00 | −1.00 | −0.10 | −1.00 | +0.07 |
| 155 | Talon | −0.81 | −1.00 | −1.00 | −1.00 | −0.15 | −1.00 | +0.21 |
| 156 | Katarina | −0.81 | −1.00 | −1.00 | −1.00 | −0.06 | −1.00 | −0.10 |
| 157 | Shaco | −0.81 | −1.00 | −1.00 | −1.00 | −0.06 | −1.00 | −0.13 |
| 158 | Kindred | −0.81 | −1.00 | −1.00 | −1.00 | −0.12 | −1.00 | +0.06 |
| 159 | Karthus | −0.82 | −1.00 | −1.00 | −1.00 | −0.11 | −1.00 | −0.01 |
| 160 | Skarner | −0.82 | −1.00 | −1.00 | −1.00 | −0.13 | −1.00 | +0.04 |
| 161 | Seraphine | −0.82 | −1.00 | −1.00 | −1.00 | −0.11 | −1.00 | −0.03 |
| 162 | LeBlanc | −0.82 | −1.00 | −1.00 | −1.00 | −0.14 | −1.00 | −0.01 |
| 163 | Fiddlesticks | −0.83 | −1.00 | −1.00 | −1.00 | −0.16 | −1.00 | −0.02 |
| 164 | Ekko | −0.83 | −1.00 | −1.00 | −1.00 | −0.18 | −1.00 | −0.03 |
| 165 | Thresh | −0.83 | −1.00 | −1.00 | −1.00 | −0.10 | −1.00 | −0.25 |
| 166 | Nidalee | −0.83 | −1.00 | −1.00 | −1.00 | −0.16 | −1.00 | −0.11 |
| 167 | Ryze | −0.83 | −1.00 | −1.00 | −1.00 | −0.13 | −0.94 | −0.36 |
| 168 | Yuumi | −0.83 | −1.00 | −1.00 | −1.00 | −0.14 | −1.00 | −0.23 |
| 169 | Senna | −0.83 | −1.00 | −1.00 | −1.00 | −0.15 | −1.00 | −0.20 |
| 170 | Vladimir | −0.83 | −1.00 | −1.00 | −1.00 | −0.18 | −1.00 | −0.11 |
| 171 | Pyke | −0.84 | −1.00 | −1.00 | −1.00 | −0.17 | −1.00 | −0.24 |
| 172 | Renata Glasc | −0.84 | −1.00 | −1.00 | −1.00 | −0.12 | −1.00 | −0.44 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Rell's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Rell's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Rell` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Nocturne (net +1.84)

- **0.90** spell shield: Shroud of Darkness's spell shield blocks Rell's Ferromancy: Crash Down. Spell shield for 1.5 s, long enough to use ahead of Ferromancy: Crash Down. A spell shield blocks only the first enemy ability that reaches it. (Nocturne W Shroud of Darkness → Rell W Ferromancy: Crash Down)
- **0.90** spell shield: Shroud of Darkness's spell shield blocks Rell's Ferromancy: Mount Up. Spell shield for 1.5 s, long enough to use ahead of Ferromancy: Mount Up. A spell shield blocks only the first enemy ability that reaches it. (Nocturne W Shroud of Darkness → Rell W Ferromancy: Mount Up)
- **0.63** spell shield: Shroud of Darkness's spell shield blocks Rell's Full Tilt. Spell shield for 1.5 s, long enough to use ahead of Full Tilt. A spell shield blocks only the first enemy ability that reaches it. (Nocturne W Shroud of Darkness → Rell E Full Tilt)

#### 2. Udyr (net +1.83)

- **1.00** cc immunity: Blazing Stampede makes Udyr immune to Rell's Ferromancy: Crash Down (airborne, stun). Immune for 1.5 s, long enough to use ahead of Ferromancy: Crash Down. (Udyr E Blazing Stampede → Rell W Ferromancy: Crash Down)
- **1.00** cc immunity: Blazing Stampede makes Udyr immune to Rell's Ferromancy: Mount Up (airborne, stun). Immune for 1.5 s, long enough to use ahead of Ferromancy: Mount Up. (Udyr E Blazing Stampede → Rell W Ferromancy: Mount Up)
- **0.80** cc immunity: Blazing Stampede makes Udyr immune to Rell's Magnet Storm (airborne, kinematics). Immune for 1.5 s, long enough to use ahead of Magnet Storm. (Udyr E Blazing Stampede → Rell R Magnet Storm)

#### 3. Fizz (net +1.68)

- **1.00** untargetable: Playful makes Fizz untargetable, dodging Rell's Ferromancy: Crash Down. Untargetable for 0.75 s; Ferromancy: Crash Down takes 0.63 s to land, enough to react. (Fizz E Playful → Rell W Ferromancy: Crash Down)
- **0.80** untargetable: Playful makes Fizz untargetable, dodging Rell's Magnet Storm. Untargetable for 0.75 s; Magnet Storm takes 0.25 s to land, enough to react. (Fizz E Playful → Rell R Magnet Storm)
- **0.70** untargetable: Playful makes Fizz untargetable, dodging Rell's Shattering Strike. Untargetable for 0.75 s; Shattering Strike takes 0.4 s to land, enough to react. (Fizz E Playful → Rell Q Shattering Strike)

#### 4. Maokai (net +1.67)

- **1.00** untargetable: Twisted Advance makes Maokai untargetable, dodging Rell's Ferromancy: Crash Down. Untargetable for 1.4 s; Ferromancy: Crash Down takes 0.63 s to land, enough to react. (Maokai W Twisted Advance → Rell W Ferromancy: Crash Down)
- **0.80** untargetable: Twisted Advance makes Maokai untargetable, dodging Rell's Magnet Storm. Untargetable for 1.4 s; Magnet Storm takes 0.25 s to land, enough to react. (Maokai W Twisted Advance → Rell R Magnet Storm)
- **0.66** untargetable: Twisted Advance makes Maokai untargetable, dodging Rell's Shattering Strike. Untargetable for 1.4 s; Shattering Strike takes 0.4 s to land, enough to react. (Maokai W Twisted Advance → Rell Q Shattering Strike)

#### 5. Morgana (net +1.60)

- **0.80** cc immunity: Black Shield makes Morgana immune to Rell's Magnet Storm (airborne, kinematics). Immune for 5 s, long enough to use ahead of Magnet Storm. (Morgana E Black Shield → Rell R Magnet Storm)
- **0.78** cc immunity: Black Shield makes Morgana immune to Rell's Ferromancy: Crash Down (airborne, stun). Immune for 5 s, long enough to use ahead of Ferromancy: Crash Down. (Morgana E Black Shield → Rell W Ferromancy: Crash Down)
- **0.78** cc immunity: Black Shield makes Morgana immune to Rell's Ferromancy: Mount Up (airborne, stun). Immune for 5 s, long enough to use ahead of Ferromancy: Mount Up. (Morgana E Black Shield → Rell W Ferromancy: Mount Up)

#### 6. Fiora (net +1.59)

- **0.90** parry: Riposte parries Rell's Magnet Storm and stuns back. Parry for 0.75 s; Magnet Storm takes 0.25 s to land, enough to react. Negating Magnet Storm's immobilizing effect turns Riposte's slow into a stun (2 s). (Fiora W Riposte → Rell R Magnet Storm)
- **0.88** parry: Riposte parries Rell's Ferromancy: Crash Down and stuns back. Parry for 0.75 s; Ferromancy: Crash Down takes 0.63 s to land, enough to react. Negating Ferromancy: Crash Down's immobilizing effect turns Riposte's slow into a stun (2 s). (Fiora W Riposte → Rell W Ferromancy: Crash Down)
- **0.62** parry: Riposte parries Rell's Shattering Strike and stuns back. Parry for 0.75 s; Shattering Strike takes 0.4 s to land, enough to react. Negating Shattering Strike's immobilizing effect turns Riposte's slow into a stun (2 s). (Fiora W Riposte → Rell Q Shattering Strike)

#### 7. Sivir (net +1.58)

- **0.73** spell shield: Spell Shield's spell shield blocks Rell's Ferromancy: Crash Down. Spell shield for 1.5 s, long enough to use ahead of Ferromancy: Crash Down. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Rell W Ferromancy: Crash Down)
- **0.73** spell shield: Spell Shield's spell shield blocks Rell's Ferromancy: Mount Up. Spell shield for 1.5 s, long enough to use ahead of Ferromancy: Mount Up. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Rell W Ferromancy: Mount Up)
- **0.51** spell shield: Spell Shield's spell shield blocks Rell's Full Tilt. Spell shield for 1.5 s, long enough to use ahead of Full Tilt. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Rell E Full Tilt)

#### 8. Rengar (net +1.46)

- **0.80** cleanse: Battle Roar cleanses Rell's Ferromancy: Crash Down (airborne, stun) after it lands. 10 s cooldown; usable while crowd controlled. (Rengar W Battle Roar → Rell W Ferromancy: Crash Down)
- **0.80** cleanse: Battle Roar cleanses Rell's Ferromancy: Mount Up (airborne, stun) after it lands. 10 s cooldown; usable while crowd controlled. (Rengar W Battle Roar → Rell W Ferromancy: Mount Up)
- **0.64** cleanse: Battle Roar cleanses Rell's Magnet Storm (airborne) after it lands. 10 s cooldown; usable while crowd controlled. Doesn't remove kinematics. (Rengar W Battle Roar → Rell R Magnet Storm)

#### 9. Bard (net +1.43)

- **0.80** untargetable: Tempered Fate makes Bard untargetable, dodging Rell's Magnet Storm. Untargetable for 2.5 s, long enough to use ahead of Magnet Storm. (Bard R Tempered Fate → Rell R Magnet Storm)
- **0.48** untargetable: Tempered Fate makes Bard untargetable, dodging Rell's Ferromancy: Crash Down. Untargetable for 2.5 s, long enough to use ahead of Ferromancy: Crash Down. (Bard R Tempered Fate → Rell W Ferromancy: Crash Down)
- **0.48** untargetable: Tempered Fate makes Bard untargetable, dodging Rell's Ferromancy: Mount Up. Untargetable for 2.5 s, long enough to use ahead of Ferromancy: Mount Up. (Bard R Tempered Fate → Rell W Ferromancy: Mount Up)

#### 10. Lissandra (net +1.37)

- **0.80** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Rell's Magnet Storm. Untargetable for 2.5 s, long enough to use ahead of Magnet Storm. (Lissandra R Frozen Tomb → Rell R Magnet Storm)
- **0.48** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Rell's Ferromancy: Crash Down. Untargetable for 2.5 s, long enough to use ahead of Ferromancy: Crash Down. (Lissandra R Frozen Tomb → Rell W Ferromancy: Crash Down)
- **0.48** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Rell's Ferromancy: Mount Up. Untargetable for 2.5 s, long enough to use ahead of Ferromancy: Mount Up. (Lissandra R Frozen Tomb → Rell W Ferromancy: Mount Up)

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Nocturne | +1.84 | 1.84 | 0.00 |  |
| 2 | Udyr | +1.83 | 1.83 | 0.00 |  |
| 3 | Fizz | +1.68 | 1.68 | 0.00 |  |
| 4 | Maokai | +1.67 | 1.67 | 0.00 |  |
| 5 | Morgana | +1.60 | 1.60 | 0.00 |  |
| 6 | Fiora | +1.59 | 1.59 | 0.00 |  |
| 7 | Sivir | +1.58 | 1.58 | 0.00 |  |
| 8 | Rengar | +1.46 | 1.46 | 0.00 |  |
| 9 | Bard | +1.43 | 1.43 | 0.00 |  |
| 10 | Lissandra | +1.37 | 1.37 | 0.00 |  |
| 11 | Gwen | +1.36 | 1.36 | 0.00 |  |
| 12 | Xayah | +1.33 | 1.33 | 0.00 |  |
| 13 | Aurora | +1.24 | 1.24 | 0.00 |  |
| 14 | Gangplank | +1.24 | 1.24 | 0.00 |  |
| 15 | Rek'Sai | +1.23 | 1.23 | 0.00 |  |
| 16 | Vladimir | +1.22 | 1.59 | 0.37 |  |
| 17 | Olaf | +1.22 | 1.22 | 0.00 |  |
| 18 | Jax | +1.19 | 1.19 | 0.00 | attack dodge (Counter Strike) |
| 19 | Evelynn | +1.17 | 1.17 | 0.00 |  |
| 20 | Shaco | +1.17 | 1.17 | 0.00 |  |
| 21 | Zaahen | +1.17 | 1.17 | 0.00 |  |
| 22 | Camille | +1.12 | 1.12 | 0.00 |  |
| 23 | Teemo | +1.08 | 1.08 | 0.00 | blind (Blinding Dart), blind (Blinding Dart) |
| 24 | Kled | +1.07 | 1.07 | 0.00 |  |
| 25 | Zed | +1.06 | 1.06 | 0.00 |  |
| 26 | Kalista | +1.02 | 1.02 | 0.00 |  |
| 27 | Alistar | +0.98 | 0.98 | 0.00 |  |
| 28 | Milio | +0.89 | 0.89 | 0.00 |  |
| 29 | Vex | +0.89 | 0.89 | 0.00 |  |
| 30 | Kayle | +0.85 | 0.85 | 0.00 |  |
| 31 | Nilah | +0.83 | 0.83 | 0.00 | attack dodge (Jubilant Veil) |
| 32 | Jinx | +0.80 | 0.80 | 0.00 | dash stop (Flame Chompers!) |
| 33 | Hwei | +0.77 | 0.77 | 0.00 | dash stop (Grim Visage) |
| 34 | Viktor | +0.73 | 0.73 | 0.00 | dash stop (Gravity Field) |
| 35 | Ahri | +0.71 | 0.71 | 0.00 | dash stop (Charm) |
| 36 | Veigar | +0.67 | 0.67 | 0.00 | dash stop (Event Horizon) |
| 37 | Sion | +0.63 | 1.24 | 0.61 |  |
| 38 | Cassiopeia | +0.62 | 0.62 | 0.00 | grounding (Miasma) |
| 39 | Lulu | +0.55 | 0.55 | 0.00 |  |
| 40 | Xin Zhao | +0.55 | 0.55 | 0.00 |  |
| 41 | Yone | +0.54 | 0.54 | 0.00 |  |
| 42 | Singed | +0.49 | 0.49 | 0.00 | grounding (Mega Adhesive) |
| 43 | K'Sante | +0.47 | 0.47 | 0.00 |  |
| 44 | Malphite | +0.47 | 0.47 | 0.00 |  |
| 45 | Garen | +0.46 | 0.46 | 0.00 |  |
| 46 | Nasus | +0.35 | 0.35 | 0.00 |  |
| 47 | Master Yi | +0.33 | 1.36 | 1.03 |  |
| 48 | Amumu | +0.29 | 0.29 | 0.00 |  |
| 49 | Zeri | +0.28 | 0.28 | 0.00 |  |
| 50 | Kindred | +0.27 | 0.27 | 0.00 |  |
| 51 | Twitch | +0.27 | 0.27 | 0.00 |  |
| 52 | Vayne | +0.27 | 0.27 | 0.00 |  |
| 53 | Sona | +0.26 | 0.26 | 0.00 |  |
| 54 | Hecarim | +0.25 | 0.25 | 0.00 |  |
| 55 | Aphelios | +0.24 | 0.24 | 0.00 |  |
| 56 | Ashe | +0.24 | 0.24 | 0.00 |  |
| 57 | Illaoi | +0.24 | 0.24 | 0.00 |  |
| 58 | Jarvan IV | +0.24 | 0.24 | 0.00 |  |
| 59 | Ornn | +0.24 | 0.24 | 0.00 |  |
| 60 | Renata Glasc | +0.24 | 0.24 | 0.00 |  |
| 61 | Sett | +0.24 | 0.24 | 0.00 |  |
| 62 | Shyvana | +0.24 | 0.24 | 0.00 |  |
| 63 | Tristana | +0.24 | 0.24 | 0.00 |  |
| 64 | Volibear | +0.24 | 0.24 | 0.00 |  |
| 65 | Yunara | +0.24 | 0.24 | 0.00 |  |
| 66 | Draven | +0.22 | 0.22 | 0.00 |  |
| 67 | Kai'Sa | +0.22 | 0.22 | 0.00 |  |
| 68 | Senna | +0.22 | 0.22 | 0.00 |  |
| 69 | Corki | +0.20 | 0.20 | 0.00 |  |
| 70 | Elise | +0.20 | 0.20 | 0.00 |  |
| 71 | Ezreal | +0.20 | 0.20 | 0.00 |  |
| 72 | Smolder | +0.20 | 0.20 | 0.00 |  |
| 73 | Zilean | +0.20 | 0.20 | 0.00 |  |
| 74 | Zoe | +0.20 | 0.20 | 0.00 |  |
| 75 | Gnar | +0.19 | 0.19 | 0.00 |  |
| 76 | Jayce | +0.18 | 0.18 | 0.00 |  |
| 77 | Kennen | +0.18 | 0.18 | 0.00 |  |
| 78 | Lux | +0.18 | 0.18 | 0.00 |  |
| 79 | Nidalee | +0.18 | 0.18 | 0.00 |  |
| 80 | Samira | +0.18 | 0.18 | 0.00 |  |
| 81 | Mel | +0.17 | 0.17 | 0.00 |  |
| 82 | Seraphine | +0.17 | 0.17 | 0.00 |  |
| 83 | Soraka | +0.17 | 0.17 | 0.00 |  |
| 84 | Ziggs | +0.17 | 0.17 | 0.00 |  |
| 85 | Anivia | +0.16 | 0.16 | 0.00 |  |
| 86 | Azir | +0.16 | 0.16 | 0.00 |  |
| 87 | Kog'Maw | +0.16 | 0.16 | 0.00 |  |
| 88 | Orianna | +0.16 | 0.16 | 0.00 |  |
| 89 | Zyra | +0.16 | 0.16 | 0.00 |  |
| 90 | Annie | +0.15 | 0.15 | 0.00 |  |
| 91 | Brand | +0.14 | 0.14 | 0.00 |  |
| 92 | Graves | +0.14 | 0.14 | 0.00 |  |
| 93 | Nami | +0.14 | 0.14 | 0.00 |  |
| 94 | Neeko | +0.14 | 0.14 | 0.00 |  |
| 95 | Syndra | +0.14 | 0.14 | 0.00 |  |
| 96 | Karma | +0.13 | 0.13 | 0.00 |  |
| 97 | LeBlanc | +0.13 | 0.13 | 0.00 |  |
| 98 | Heimerdinger | +0.12 | 0.12 | 0.00 |  |
| 99 | Swain | +0.12 | 0.12 | 0.00 |  |
| 100 | Thresh | +0.11 | 0.11 | 0.00 |  |
| 101 | Mordekaiser | +0.08 | 0.08 | 0.00 |  |
| 102 | Urgot | +0.08 | 0.08 | 0.00 |  |
| 103 | Rakan | +0.06 | 0.06 | 0.00 |  |
| 104 | Lillia | +0.05 | 0.05 | 0.00 |  |
| 105 | Aatrox | 0.00 | 0.00 | 0.00 |  |
| 106 | Akali | 0.00 | 0.00 | 0.00 |  |
| 107 | Ambessa | 0.00 | 0.00 | 0.00 |  |
| 108 | Bel'Veth | 0.00 | 0.00 | 0.00 |  |
| 109 | Blitzcrank | 0.00 | 0.00 | 0.00 |  |
| 110 | Braum | 0.00 | 0.00 | 0.00 |  |
| 111 | Briar | 0.00 | 0.00 | 0.00 |  |
| 112 | Cho'Gath | 0.00 | 0.00 | 0.00 |  |
| 113 | Darius | 0.00 | 0.00 | 0.00 |  |
| 114 | Diana | 0.00 | 0.00 | 0.00 |  |
| 115 | Dr. Mundo | 0.00 | 0.00 | 0.00 |  |
| 116 | Ekko | 0.00 | 0.00 | 0.00 |  |
| 117 | Irelia | 0.00 | 0.00 | 0.00 |  |
| 118 | Kassadin | 0.00 | 0.00 | 0.00 |  |
| 119 | Kha'Zix | 0.00 | 0.00 | 0.00 |  |
| 120 | Lee Sin | 0.00 | 0.00 | 0.00 |  |
| 121 | Leona | 0.00 | 0.00 | 0.00 |  |
| 122 | Locke | 0.00 | 0.00 | 0.00 |  |
| 123 | Wukong | 0.00 | 0.00 | 0.00 |  |
| 124 | Nautilus | 0.00 | 0.00 | 0.00 |  |
| 125 | Qiyana | 0.00 | 0.00 | 0.00 |  |
| 126 | Renekton | 0.00 | 0.00 | 0.00 |  |
| 127 | Riven | 0.00 | 0.00 | 0.00 |  |
| 128 | Rumble | 0.00 | 0.00 | 0.00 |  |
| 129 | Sejuani | 0.00 | 0.00 | 0.00 |  |
| 130 | Skarner | 0.00 | 0.00 | 0.00 |  |
| 131 | Sylas | 0.00 | 0.00 | 0.00 |  |
| 132 | Talon | 0.00 | 0.00 | 0.00 |  |
| 133 | Taric | 0.00 | 0.00 | 0.00 |  |
| 134 | Trundle | 0.00 | 0.00 | 0.00 |  |
| 135 | Tryndamere | 0.00 | 0.00 | 0.00 |  |
| 136 | Yasuo | 0.00 | 0.00 | 0.00 |  |
| 137 | Yorick | 0.00 | 0.00 | 0.00 |  |
| 138 | Yuumi | -0.14 | 1.86 | 2.00 |  |
| 139 | Aurelion Sol | -0.24 | 0.14 | 0.38 |  |
| 140 | Poppy | -0.31 | 0.69 | 1.00 | dash stop (Steadfast Presence) |
| 141 | Varus | -0.32 | 0.18 | 0.50 |  |
| 142 | Ivern | -0.56 | 0.11 | 0.67 |  |
| 143 | Malzahar | -0.66 | 1.34 | 2.00 |  |
| 144 | Quinn | -0.69 | 0.22 | 0.91 |  |
| 145 | Pyke | -0.69 | 0.00 | 0.69 |  |
| 146 | Gragas | -0.75 | 0.00 | 0.75 |  |
| 147 | Viego | -0.77 | 0.24 | 1.01 |  |
| 148 | Rammus | -0.90 | 0.35 | 1.25 |  |
| 149 | Shen | -1.07 | 1.18 | 2.25 | attack block (Spirit's Refuge) |
| 150 | Kayn | -1.08 | 1.17 | 2.25 |  |
| 151 | Caitlyn | -1.16 | 0.24 | 1.40 |  |
| 152 | Akshan | -1.18 | 0.19 | 1.37 |  |
| 153 | Lucian | -1.19 | 0.21 | 1.40 |  |
| 154 | Miss Fortune | -1.20 | 0.20 | 1.40 |  |
| 155 | Jhin | -1.23 | 0.17 | 1.40 |  |
| 156 | Vel'Koz | -1.24 | 0.16 | 1.40 |  |
| 157 | Karthus | -1.29 | 0.11 | 1.40 |  |
| 158 | Katarina | -1.32 | 0.00 | 1.32 |  |
| 159 | Xerath | -1.43 | 0.16 | 1.59 |  |
| 160 | Twisted Fate | -1.50 | 0.25 | 1.75 |  |
| 161 | Zac | -1.51 | 0.63 | 2.14 | dash stop (Stretching Strikes) |
| 162 | Vi | -1.52 | 0.24 | 1.76 |  |
| 163 | Ryze | -1.60 | 0.15 | 1.75 |  |
| 164 | Warwick | -1.74 | 1.42 | 3.16 |  |
| 165 | Pantheon | -1.75 | 0.73 | 2.48 |  |
| 166 | Janna | -1.78 | 0.22 | 2.00 |  |
| 167 | Fiddlesticks | -2.10 | 0.11 | 2.21 |  |
| 168 | Taliyah | -2.24 | 0.16 | 2.40 |  |
| 169 | Naafiri | -2.25 | 0.00 | 2.25 |  |
| 170 | Tahm Kench | -2.26 | 0.00 | 2.26 |  |
| 171 | Nunu & Willump | -2.33 | 0.00 | 2.33 |  |
| 172 | Galio | -2.91 | 0.00 | 2.91 |  |

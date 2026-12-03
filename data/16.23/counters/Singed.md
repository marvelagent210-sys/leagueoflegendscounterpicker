# Counters to Singed (patch 26.23)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Singed: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Singed wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Singed --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Kayle | +0.90 | +1.00 | +1.00 | +1.00 | +0.70 | +1.00 | −0.02 |
| 2 | Vayne | +0.88 | +1.00 | +1.00 | +1.00 | +0.55 | +1.00 | +0.04 |
| 3 | Ashe | +0.88 | +1.00 | +1.00 | +1.00 | +0.51 | +1.00 | +0.00 |
| 4 | Teemo | +0.87 | +1.00 | +1.00 | +1.00 | +0.51 | +1.00 | −0.12 |
| 5 | Zilean | +0.87 | +1.00 | +1.00 | +1.00 | +0.47 | +1.00 | −0.07 |
| 6 | Smolder | +0.87 | +1.00 | +1.00 | +1.00 | +0.46 | +1.00 | −0.05 |
| 7 | Kog'Maw | +0.86 | +1.00 | +1.00 | +1.00 | +0.40 | +1.00 | −0.02 |
| 8 | Ambessa | +0.86 | +1.00 | +1.00 | +1.00 | +0.36 | – | +0.35 |
| 9 | Senna | +0.86 | +1.00 | +0.98 | +1.00 | +0.40 | +1.00 | +0.03 |
| 10 | Corki | +0.85 | +1.00 | +1.00 | +1.00 | +0.33 | +1.00 | +0.04 |
| 11 | Bard | +0.85 | +1.00 | +1.00 | +1.00 | +0.48 | +1.00 | −0.41 |
| 12 | Karma | +0.85 | +0.99 | +1.00 | +1.00 | +0.36 | +0.98 | +0.01 |
| 13 | Aphelios | +0.85 | +1.00 | +1.00 | +1.00 | +0.46 | +1.00 | −0.39 |
| 14 | K'Sante | +0.85 | +1.00 | +1.00 | +1.00 | +0.15 | +1.00 | +0.46 |
| 15 | Darius | +0.84 | +1.00 | +1.00 | +1.00 | +0.28 | – | +0.20 |
| 16 | Gnar | +0.83 | +1.00 | +1.00 | +1.00 | +0.22 | +1.00 | +0.00 |
| 17 | Orianna | +0.83 | +1.00 | +1.00 | +1.00 | +0.18 | +1.00 | +0.11 |
| 18 | Morgana | +0.83 | +1.00 | +0.99 | +0.99 | +0.34 | +1.00 | −0.28 |
| 19 | Poppy | +0.83 | +1.00 | +1.00 | +1.00 | +0.25 | – | +0.15 |
| 20 | Draven | +0.83 | +1.00 | +1.00 | +1.00 | +0.19 | +1.00 | −0.01 |
| 21 | Quinn | +0.83 | +1.00 | +1.00 | +1.00 | +0.33 | +1.00 | −0.50 |
| 22 | Thresh | +0.82 | +1.00 | +1.00 | +1.00 | +0.14 | +1.00 | +0.02 |
| 23 | Ivern | +0.82 | +1.00 | +1.00 | +1.00 | +0.18 | +1.00 | −0.10 |
| 24 | Urgot | +0.82 | +1.00 | +1.00 | +1.00 | +0.20 | +1.00 | −0.28 |
| 25 | Heimerdinger | +0.82 | +1.00 | +1.00 | +1.00 | +0.16 | +1.00 | −0.15 |
| 26 | Jayce | +0.82 | +1.00 | +1.00 | +1.00 | +0.17 | – | +0.17 |
| 27 | Twisted Fate | +0.81 | +1.00 | +1.00 | +1.00 | +0.24 | +1.00 | −0.41 |
| 28 | Trundle | +0.81 | +1.00 | +1.00 | +1.00 | +0.01 | – | +0.61 |
| 29 | Zeri | +0.81 | +1.00 | +1.00 | +1.00 | +0.06 | +1.00 | +0.05 |
| 30 | Nasus | +0.81 | +1.00 | +1.00 | +1.00 | +0.11 | – | +0.28 |
| 31 | Yunara | +0.81 | +0.89 | +1.00 | +1.00 | +0.25 | +1.00 | +0.01 |
| 32 | Kindred | +0.81 | +1.00 | +1.00 | +1.00 | +0.09 | +1.00 | −0.08 |
| 33 | Lulu | +0.81 | +1.00 | +1.00 | +1.00 | +0.07 | +1.00 | −0.03 |
| 34 | Shyvana | +0.81 | +1.00 | +1.00 | +1.00 | +0.14 | – | +0.14 |
| 35 | Sona | +0.81 | +1.00 | +1.00 | +1.00 | +0.05 | +1.00 | +0.01 |
| 36 | Riven | +0.81 | +1.00 | +1.00 | +1.00 | +0.14 | – | +0.14 |
| 37 | Graves | +0.81 | +1.00 | +1.00 | +1.00 | +0.20 | +1.00 | −0.42 |
| 38 | Yorick | +0.81 | +1.00 | +1.00 | +1.00 | +0.06 | – | +0.35 |
| 39 | Malphite | +0.81 | +1.00 | +1.00 | +1.00 | +0.13 | – | +0.14 |
| 40 | Kalista | +0.81 | +1.00 | +1.00 | +1.00 | +0.14 | +1.00 | −0.29 |
| 41 | Azir | +0.80 | +1.00 | +1.00 | +1.00 | +0.03 | +1.00 | −0.01 |
| 42 | Wukong | +0.80 | +1.00 | +1.00 | +1.00 | +0.16 | – | −0.02 |
| 43 | Ezreal | +0.80 | +1.00 | +0.99 | +0.98 | +0.06 | +1.00 | −0.04 |
| 44 | Sivir | +0.80 | +1.00 | +1.00 | +1.00 | +0.08 | +1.00 | −0.20 |
| 45 | Gangplank | +0.80 | +1.00 | +1.00 | +1.00 | +0.18 | – | −0.11 |
| 46 | Xayah | +0.80 | +1.00 | +1.00 | +1.00 | +0.13 | +1.00 | −0.35 |
| 47 | Samira | +0.80 | +1.00 | +1.00 | +1.00 | +0.03 | +1.00 | −0.14 |
| 48 | Milio | +0.80 | +1.00 | +0.86 | +0.90 | +0.38 | +0.97 | −0.08 |
| 49 | Sett | +0.80 | +1.00 | +1.00 | +1.00 | +0.05 | – | +0.18 |
| 50 | Olaf | +0.80 | +0.99 | +0.99 | +0.99 | +0.13 | – | +0.01 |
| 51 | Varus | +0.79 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | −0.02 |
| 52 | Udyr | +0.79 | +1.00 | +1.00 | +1.00 | +0.04 | – | +0.04 |
| 53 | Jhin | +0.79 | +1.00 | +1.00 | +1.00 | +0.02 | +1.00 | −0.34 |
| 54 | Yasuo | +0.79 | +1.00 | +1.00 | +1.00 | +0.05 | – | +0.03 |
| 55 | Yone | +0.78 | +1.00 | +1.00 | +1.00 | +0.08 | – | −0.12 |
| 56 | Nocturne | +0.78 | +1.00 | +1.00 | +1.00 | +0.03 | – | −0.00 |
| 57 | Dr. Mundo | +0.78 | +0.99 | +1.00 | +1.00 | +0.03 | – | +0.04 |
| 58 | Viego | +0.78 | +1.00 | +1.00 | +1.00 | +0.10 | – | −0.20 |
| 59 | Jax | +0.78 | +1.00 | +1.00 | +1.00 | +0.00 | – | +0.04 |
| 60 | Volibear | +0.78 | +1.00 | +1.00 | +1.00 | +0.04 | – | −0.12 |
| 61 | Kennen | +0.78 | +1.00 | +1.00 | +0.80 | +0.09 | +1.00 | +0.11 |
| 62 | Master Yi | +0.78 | +1.00 | +1.00 | +1.00 | −0.01 | – | −0.01 |
| 63 | Kai'Sa | +0.77 | +0.94 | +1.00 | +1.00 | +0.01 | +1.00 | −0.24 |
| 64 | Sylas | +0.77 | +1.00 | +1.00 | +1.00 | +0.02 | – | −0.14 |
| 65 | Rumble | +0.77 | +0.99 | +0.99 | +1.00 | +0.01 | – | −0.08 |
| 66 | Bel'Veth | +0.77 | +1.00 | +1.00 | +1.00 | −0.03 | – | −0.04 |
| 67 | Briar | +0.77 | +1.00 | +1.00 | +1.00 | +0.02 | – | −0.18 |
| 68 | Fiora | +0.76 | +1.00 | +1.00 | +1.00 | −0.02 | – | −0.20 |
| 69 | Kled | +0.76 | +1.00 | +1.00 | +1.00 | −0.11 | – | −0.08 |
| 70 | Illaoi | +0.75 | +0.92 | +1.00 | +0.98 | +0.01 | – | −0.04 |
| 71 | Jinx | +0.72 | +0.98 | +0.94 | +0.60 | +0.17 | +0.98 | −0.04 |
| 72 | Rengar | +0.70 | +0.68 | +1.00 | +1.00 | −0.05 | – | +0.34 |
| 73 | Neeko | +0.48 | +1.00 | +1.00 | −1.00 | +0.54 | +1.00 | −0.01 |
| 74 | Sion | +0.43 | +0.03 | +0.81 | +0.81 | +0.05 | – | +0.09 |
| 75 | Janna | +0.43 | +1.00 | +1.00 | −1.00 | +0.17 | +1.00 | +0.00 |
| 76 | Aurora | +0.41 | +1.00 | +1.00 | −1.00 | +0.09 | +1.00 | −0.01 |
| 77 | Miss Fortune | +0.34 | +1.00 | −1.00 | +1.00 | +0.26 | +1.00 | −0.01 |
| 78 | Cho'Gath | +0.31 | +0.04 | +0.32 | +1.00 | −0.02 | – | −0.15 |
| 79 | Tristana | +0.30 | −1.00 | +1.00 | +1.00 | +0.07 | +1.00 | −0.18 |
| 80 | Gragas | +0.28 | +0.46 | +0.23 | +0.01 | −0.00 | +1.00 | +0.15 |
| 81 | Maokai | +0.27 | +0.35 | +0.35 | +0.26 | +0.12 | – | +0.00 |
| 82 | Jarvan IV | +0.26 | +0.05 | +0.00 | +1.00 | +0.14 | – | +0.09 |
| 83 | Camille | +0.26 | +0.01 | +0.10 | +1.00 | +0.07 | – | −0.06 |
| 84 | Pantheon | +0.24 | −1.00 | +1.00 | +1.00 | +0.11 | – | −0.02 |
| 85 | Lux | +0.18 | +0.40 | +0.62 | −1.00 | +0.41 | +0.73 | −0.29 |
| 86 | Lillia | +0.17 | +0.59 | −1.00 | +0.77 | +0.03 | +1.00 | +0.33 |
| 87 | Rakan | +0.15 | +0.13 | +0.19 | +0.18 | +0.10 | +0.15 | +0.10 |
| 88 | Kassadin | +0.12 | +0.13 | +0.10 | +0.12 | +0.12 | – | +0.14 |
| 89 | Anivia | +0.09 | +0.22 | +0.05 | −0.05 | −0.02 | +0.28 | +0.15 |
| 90 | Elise | +0.08 | +0.67 | +0.77 | −1.00 | +0.15 | −1.00 | −0.02 |
| 91 | Galio | +0.08 | +0.10 | +0.11 | +0.11 | −0.02 | – | +0.00 |
| 92 | Twitch | +0.07 | +1.00 | +0.00 | −1.00 | +0.11 | +0.00 | −0.01 |
| 93 | Renekton | +0.06 | +0.08 | +0.08 | +0.11 | −0.05 | – | −0.07 |
| 94 | Shen | +0.06 | +0.08 | +0.03 | +0.00 | +0.14 | – | +0.04 |
| 95 | Ornn | +0.04 | +0.01 | +0.03 | −0.00 | +0.18 | – | −0.04 |
| 96 | Rell | +0.02 | −0.13 | −0.14 | −0.10 | +0.12 | +1.00 | −0.17 |
| 97 | Tahm Kench | +0.02 | +0.04 | +0.02 | −0.01 | −0.02 | – | +0.18 |
| 98 | Swain | +0.01 | +0.04 | +0.00 | +0.02 | +0.02 | +0.04 | −0.25 |
| 99 | Leona | +0.01 | +0.08 | +0.06 | −0.10 | −0.01 | – | −0.16 |
| 100 | Skarner | −0.00 | +0.00 | −0.01 | −0.02 | +0.07 | – | −0.07 |
| 101 | Xin Zhao | −0.01 | −0.13 | +0.24 | −0.06 | −0.07 | – | −0.21 |
| 102 | Garen | −0.01 | +0.05 | −0.04 | −0.05 | +0.03 | – | −0.10 |
| 103 | Fizz | −0.01 | −0.01 | −0.01 | −0.06 | +0.02 | – | −0.00 |
| 104 | Mordekaiser | −0.02 | +0.00 | −0.10 | −0.10 | +0.11 | – | +0.13 |
| 105 | Braum | −0.03 | −0.06 | +0.01 | −0.07 | +0.01 | – | −0.01 |
| 106 | Alistar | −0.03 | −0.05 | −0.05 | −0.00 | −0.01 | – | −0.01 |
| 107 | Taric | −0.03 | +0.05 | −0.22 | −0.04 | +0.11 | – | +0.05 |
| 108 | Diana | −0.05 | −0.09 | −0.09 | −0.10 | +0.08 | – | +0.08 |
| 109 | Annie | −0.06 | +1.00 | −1.00 | −1.00 | +0.26 | +1.00 | +0.08 |
| 110 | Nautilus | −0.06 | −0.19 | −0.26 | −0.27 | +0.06 | +1.00 | −0.03 |
| 111 | Akali | −0.06 | −0.11 | −0.07 | −0.06 | +0.04 | – | −0.11 |
| 112 | Sejuani | −0.07 | −0.10 | −0.11 | −0.12 | +0.04 | – | +0.09 |
| 113 | Lissandra | −0.07 | −0.20 | −0.30 | −0.01 | +0.37 | +0.02 | −0.03 |
| 114 | Amumu | −0.07 | −0.09 | −0.08 | −0.11 | −0.02 | – | +0.05 |
| 115 | Vel'Koz | −0.08 | +0.99 | −1.00 | −1.00 | +0.24 | +0.95 | −0.08 |
| 116 | Caitlyn | −0.08 | +1.00 | −1.00 | −0.94 | +0.16 | +1.00 | −0.28 |
| 117 | Ziggs | −0.08 | +1.00 | −1.00 | −1.00 | +0.12 | +1.00 | +0.01 |
| 118 | Viktor | −0.10 | +1.00 | −1.00 | −1.00 | +0.01 | +1.00 | −0.08 |
| 119 | Rek'Sai | −0.11 | −0.16 | −0.14 | −0.15 | +0.03 | – | +0.00 |
| 120 | Zac | −0.11 | +0.01 | −0.13 | −0.15 | −0.21 | – | −0.21 |
| 121 | Nunu & Willump | −0.13 | −0.17 | −0.17 | −0.14 | −0.01 | – | −0.03 |
| 122 | Brand | −0.13 | +0.99 | −1.00 | −1.00 | +0.03 | +0.85 | −0.39 |
| 123 | Zaahen | −0.14 | −0.36 | −0.11 | −0.12 | +0.07 | – | +0.15 |
| 124 | Mel | −0.15 | +0.89 | −1.00 | −1.00 | +0.15 | +0.67 | −0.27 |
| 125 | Seraphine | −0.17 | +0.81 | −1.00 | −1.00 | +0.16 | +0.77 | −0.47 |
| 126 | Lucian | −0.18 | −1.00 | −1.00 | +1.00 | +0.09 | +1.00 | +0.12 |
| 127 | Kha'Zix | −0.19 | −0.24 | −0.25 | −0.22 | −0.03 | – | +0.08 |
| 128 | Lee Sin | −0.21 | +1.00 | −1.00 | −1.00 | +0.05 | – | +0.01 |
| 129 | Vi | −0.23 | −0.02 | −0.02 | −1.00 | +0.07 | – | −0.07 |
| 130 | Syndra | −0.25 | −0.06 | −1.00 | −0.04 | +0.16 | +0.01 | −0.01 |
| 131 | Blitzcrank | −0.25 | −0.22 | −0.24 | −0.26 | +0.07 | −1.00 | +0.08 |
| 132 | Hwei | −0.26 | −1.00 | −0.08 | −0.14 | +0.35 | −0.16 | −0.01 |
| 133 | Aatrox | −0.36 | −1.00 | −1.00 | +0.88 | +0.07 | – | −0.22 |
| 134 | Gwen | −0.47 | −1.00 | −0.01 | −1.00 | +0.14 | – | +0.14 |
| 135 | Veigar | −0.49 | −0.12 | −1.00 | −1.00 | +0.03 | −0.11 | −0.03 |
| 136 | Kayn | −0.51 | −1.00 | −0.12 | −0.95 | +0.03 | – | +0.15 |
| 137 | Karthus | −0.53 | −0.23 | −1.00 | −1.00 | +0.03 | −0.18 | −0.17 |
| 138 | Zyra | −0.58 | −0.17 | −1.00 | −1.00 | +0.19 | −1.00 | −0.33 |
| 139 | Tryndamere | −0.59 | −1.00 | −1.00 | −0.17 | −0.01 | – | +0.02 |
| 140 | Ahri | −0.64 | −1.00 | −1.00 | −1.00 | +0.07 | +0.46 | +0.12 |
| 141 | Aurelion Sol | −0.75 | −1.00 | −1.00 | −1.00 | +0.38 | −1.00 | −0.04 |
| 142 | Nidalee | −0.75 | −1.00 | −1.00 | −1.00 | −0.03 | −0.20 | −0.42 |
| 143 | Hecarim | −0.76 | −1.00 | −1.00 | −1.00 | +0.05 | – | +0.12 |
| 144 | Ryze | −0.77 | −0.92 | −1.00 | −1.00 | +0.16 | −0.93 | −0.45 |
| 145 | Soraka | −0.77 | −1.00 | −1.00 | −1.00 | +0.18 | −1.00 | −0.00 |
| 146 | Zed | −0.77 | −1.00 | −1.00 | −1.00 | −0.01 | – | +0.07 |
| 147 | Rammus | −0.78 | −1.00 | −1.00 | −1.00 | −0.05 | – | +0.18 |
| 148 | Warwick | −0.78 | −1.00 | −1.00 | −1.00 | −0.01 | – | +0.00 |
| 149 | Nilah | −0.78 | −1.00 | −1.00 | −1.00 | +0.12 | −1.00 | +0.03 |
| 150 | Fiddlesticks | −0.78 | −1.00 | −1.00 | −1.00 | +0.09 | −1.00 | +0.07 |
| 151 | Irelia | −0.78 | −1.00 | −1.00 | −1.00 | +0.01 | – | −0.16 |
| 152 | Naafiri | −0.79 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.14 |
| 153 | Qiyana | −0.79 | −1.00 | −1.00 | −1.00 | −0.08 | – | +0.06 |
| 154 | Vex | −0.79 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | +0.09 |
| 155 | Xerath | −0.79 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | +0.05 |
| 156 | Evelynn | −0.79 | −1.00 | −1.00 | −1.00 | +0.00 | – | −0.23 |
| 157 | Shaco | −0.79 | −1.00 | −1.00 | −1.00 | −0.06 | – | −0.07 |
| 158 | Malzahar | −0.79 | −1.00 | −1.00 | −1.00 | +0.15 | −1.00 | −0.29 |
| 159 | Cassiopeia | −0.79 | −1.00 | −1.00 | −1.00 | +0.09 | −1.00 | −0.15 |
| 160 | Ekko | −0.79 | −1.00 | −1.00 | −1.00 | −0.07 | – | −0.09 |
| 161 | LeBlanc | −0.80 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | −0.12 |
| 162 | Katarina | −0.80 | −1.00 | −1.00 | −1.00 | −0.07 | – | −0.14 |
| 163 | Yuumi | −0.80 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | −0.09 |
| 164 | Zoe | −0.80 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.09 |
| 165 | Akshan | −0.80 | −1.00 | −1.00 | −1.00 | +0.09 | −1.00 | −0.25 |
| 166 | Pyke | −0.80 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | +0.01 |
| 167 | Locke | −0.80 | −1.00 | −1.00 | −1.00 | −0.11 | – | −0.16 |
| 168 | Renata Glasc | −0.81 | −1.00 | −1.00 | −1.00 | +0.16 | −1.00 | −0.64 |
| 169 | Talon | −0.81 | −1.00 | −1.00 | −1.00 | −0.12 | – | −0.18 |
| 170 | Taliyah | −0.81 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.37 |
| 171 | Vladimir | −0.82 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | −0.25 |
| 172 | Nami | −0.82 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | −0.46 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Singed's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Singed's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Singed` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Xayah (net +1.19)

- **0.77** range: Xayah's basic attacks reach 400 units farther than Singed's (525 vs 125 attack range). Singed has no dash or blink to close the gap. (Xayah basic attacks → Singed basic attacks)
- **0.31** untargetable: Featherstorm makes Xayah untargetable, dodging Singed's Fling. Untargetable for 1.5 s, long enough to use ahead of Fling. (Xayah R Featherstorm → Singed E Fling)
- **0.22** untargetable: Featherstorm makes Xayah untargetable, dodging Singed's Mega Adhesive. Untargetable for 1.5 s, long enough to use ahead of Mega Adhesive. (Xayah R Featherstorm → Singed W Mega Adhesive)

#### 2. Sivir (net +1.14)

- **0.94** range: Sivir's basic attacks reach 375 units farther than Singed's (500 vs 125 attack range). Singed has no dash or blink to close the gap. (Sivir basic attacks → Singed basic attacks)
- **0.47** spell shield: Spell Shield's spell shield blocks Singed's Fling. Spell shield for 1.5 s, long enough to use ahead of Fling. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Singed E Fling)
- Watch out: Insanity Potion's Grievous Wounds cuts Sivir's healing from Spell Shield by 40%.

#### 3. Teemo (net +1.03)

- **0.68** range: Teemo's basic attacks reach 375 units farther than Singed's (500 vs 125 attack range). Singed has no dash or blink to close the gap. (Teemo basic attacks → Singed basic attacks)
- **0.35** blind: Blinding Dart's blind makes Singed's basic attacks miss for 3 s. Blind for 3 s on a 7 s cooldown. (Teemo Q Blinding Dart → Singed basic attacks)

#### 4. Lulu (net +0.97)

- **0.72** range: Lulu's basic attacks reach 425 units farther than Singed's (550 vs 125 attack range). Singed has no dash or blink to close the gap. (Lulu basic attacks → Singed basic attacks)
- **0.25** disarm: Whimsy disarms Singed for 2 s: no basic attacks. Disarm for 2 s on a 18 s cooldown. (Lulu W Whimsy → Singed basic attacks)

#### 5. Kayle (net +0.88)

- **0.72** range: Kayle's basic attacks reach 500 units farther than Singed's (625 vs 125 attack range). Singed has no dash or blink to close the gap. (Kayle basic attacks → Singed basic attacks)
- **0.16** invulnerable: Divine Judgment makes Kayle invulnerable to Singed's Fling (its crowd control still applies). Invulnerable for 2.5 s, long enough to use ahead of Fling. (Kayle R Divine Judgment → Singed E Fling)

#### 6. Mel (net +0.86)

- **0.53** range: Mel's basic attacks reach 425 units farther than Singed's (550 vs 125 attack range). Singed has no dash or blink to close the gap. (Mel basic attacks → Singed basic attacks)
- **0.33** projectile block: Rebuttal blocks Singed's Mega Adhesive, a projectile. Rebuttal for ?; Mega Adhesive takes 0.25 s to land, enough to react. (Mel W Rebuttal → Singed W Mega Adhesive)

#### 7. Twitch (net +0.86)

- **0.86** range: Twitch's basic attacks reach 425 units farther than Singed's (550 vs 125 attack range). Singed has no dash or blink to close the gap. (Twitch basic attacks → Singed basic attacks)

#### 8. Morgana (net +0.82)

- **0.49** cc immunity: Black Shield makes Morgana immune to Singed's Fling (airborne, root). Immune for 5 s, long enough to use ahead of Fling. (Morgana E Black Shield → Singed E Fling)
- **0.39** range: Morgana's basic attacks reach 325 units farther than Singed's (450 vs 125 attack range). Singed has no dash or blink to close the gap. (Morgana basic attacks → Singed basic attacks)
- **0.24** cc immunity: Black Shield makes Morgana immune to Singed's Mega Adhesive (ground, slow). Immune for 5 s, long enough to use ahead of Mega Adhesive. (Morgana E Black Shield → Singed W Mega Adhesive)
- Watch out: Insanity Potion's Grievous Wounds cuts Morgana's healing from Soul Siphon by 40%.

#### 9. Milio (net +0.79)

- **0.77** range: Milio's basic attacks reach 400 units farther than Singed's (525 vs 125 attack range). Singed has no dash or blink to close the gap. (Milio basic attacks → Singed basic attacks)
- **0.24** cleanse: Breath of Life cleanses Singed's Fling (root) after it lands. 130 s cooldown; usable while crowd controlled. Doesn't remove airborne. (Milio R Breath of Life → Singed E Fling)
- **0.19** tenacity: Breath of Life's 65% tenacity shortens Singed's Fling (root). Breath of Life lasts 3 s on a 130 s cooldown. (Milio R Breath of Life → Singed E Fling)
- Watch out: Insanity Potion's Grievous Wounds cuts Milio's healing from Breath of Life by 40%.

#### 10. Renata Glasc (net +0.77)

- **0.77** range: Renata Glasc's basic attacks reach 425 units farther than Singed's (550 vs 125 attack range). Singed has no dash or blink to close the gap. (Renata Glasc basic attacks → Singed basic attacks)

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Xayah | +1.19 | 1.19 | 0.00 | range (attacks) |
| 2 | Sivir | +1.14 | 1.41 | 0.27 | range (attacks) |
| 3 | Teemo | +1.03 | 1.03 | 0.00 | range (attacks) |
| 4 | Lulu | +0.97 | 0.97 | 0.00 | range (attacks) |
| 5 | Kayle | +0.88 | 0.88 | 0.00 | range (attacks) |
| 6 | Mel | +0.86 | 0.86 | 0.00 | range (attacks) |
| 7 | Twitch | +0.86 | 0.86 | 0.00 | range (attacks) |
| 8 | Morgana | +0.82 | 1.00 | 0.18 |  |
| 9 | Milio | +0.79 | 1.12 | 0.33 | range (attacks) |
| 10 | Renata Glasc | +0.77 | 0.77 | 0.00 | range (attacks) |
| 11 | Bard | +0.73 | 1.15 | 0.42 | range (attacks) |
| 12 | Draven | +0.72 | 0.72 | 0.00 | range (attacks) |
| 13 | Kalista | +0.68 | 0.90 | 0.22 | range (attacks) |
| 14 | Viktor | +0.65 | 0.65 | 0.00 | range (attacks) |
| 15 | Jinx | +0.58 | 0.58 | 0.00 | range (attacks) |
| 16 | Kennen | +0.58 | 0.58 | 0.00 | range (attacks) |
| 17 | Lux | +0.58 | 0.58 | 0.00 | range (attacks) |
| 18 | Sona | +0.56 | 0.83 | 0.27 | range (attacks) |
| 19 | Kog'Maw | +0.54 | 0.54 | 0.00 | range (attacks) |
| 20 | Orianna | +0.53 | 0.53 | 0.00 | range (attacks) |
| 21 | Vayne | +0.52 | 0.86 | 0.34 | range (attacks) |
| 22 | Anivia | +0.48 | 0.48 | 0.00 |  |
| 23 | Veigar | +0.48 | 0.48 | 0.00 |  |
| 24 | Zyra | +0.48 | 0.48 | 0.00 |  |
| 25 | Hwei | +0.46 | 0.46 | 0.00 |  |
| 26 | Ashe | +0.45 | 0.72 | 0.27 | range (attacks) |
| 27 | Heimerdinger | +0.45 | 0.45 | 0.00 |  |
| 28 | Annie | +0.44 | 0.44 | 0.00 |  |
| 29 | Brand | +0.44 | 0.44 | 0.00 |  |
| 30 | Neeko | +0.44 | 0.44 | 0.00 |  |
| 31 | Syndra | +0.44 | 0.44 | 0.00 |  |
| 32 | Vladimir | +0.43 | 1.05 | 0.62 |  |
| 33 | Malzahar | +0.43 | 0.83 | 0.40 |  |
| 34 | Kai'Sa | +0.43 | 0.77 | 0.34 | range (attacks) |
| 35 | Vex | +0.43 | 0.60 | 0.17 | range (attacks) |
| 36 | Aurora | +0.42 | 1.02 | 0.60 | range (attacks) |
| 37 | Tristana | +0.42 | 0.72 | 0.30 | range (attacks) |
| 38 | Varus | +0.42 | 0.53 | 0.11 | range (attacks) |
| 39 | Gangplank | +0.42 | 0.42 | 0.00 |  |
| 40 | Miss Fortune | +0.37 | 0.65 | 0.28 | range (attacks) |
| 41 | Corki | +0.35 | 0.65 | 0.30 | range (attacks) |
| 42 | Ezreal | +0.35 | 0.65 | 0.30 | range (attacks) |
| 43 | Twisted Fate | +0.34 | 0.86 | 0.52 | range (attacks) |
| 44 | Udyr | +0.32 | 0.84 | 0.52 |  |
| 45 | Zilean | +0.32 | 0.65 | 0.33 | range (attacks) |
| 46 | Ziggs | +0.32 | 0.53 | 0.21 | range (attacks) |
| 47 | Zoe | +0.31 | 0.65 | 0.34 | range (attacks) |
| 48 | Jayce | +0.31 | 0.61 | 0.30 | range (attacks) |
| 49 | Seraphine | +0.31 | 0.58 | 0.27 | range (attacks) |
| 50 | Yuumi | +0.30 | 1.57 | 1.27 | range (attacks) |
| 51 | Senna | +0.29 | 0.65 | 0.36 | range (attacks) |
| 52 | Fizz | +0.25 | 0.93 | 0.68 |  |
| 53 | Aphelios | +0.25 | 0.82 | 0.57 | range (attacks) |
| 54 | Jhin | +0.25 | 0.53 | 0.28 | range (attacks) |
| 55 | Vel'Koz | +0.25 | 0.53 | 0.28 | range (attacks) |
| 56 | Lissandra | +0.24 | 0.87 | 0.63 |  |
| 57 | Nocturne | +0.23 | 0.63 | 0.40 |  |
| 58 | Azir | +0.23 | 0.53 | 0.30 | range (attacks) |
| 59 | Zeri | +0.22 | 0.88 | 0.66 | range (attacks) |
| 60 | Gnar | +0.21 | 0.66 | 0.45 | range (attacks) |
| 61 | Xerath | +0.20 | 0.53 | 0.33 | range (attacks) |
| 62 | Maokai | +0.18 | 0.85 | 0.67 |  |
| 63 | Thresh | +0.18 | 0.39 | 0.21 |  |
| 64 | Kindred | +0.17 | 0.94 | 0.77 | range (attacks) |
| 65 | Nami | +0.17 | 0.44 | 0.27 |  |
| 66 | Quinn | +0.15 | 0.77 | 0.62 | range (attacks) |
| 67 | Yunara | +0.15 | 0.72 | 0.57 | range (attacks) |
| 68 | Smolder | +0.15 | 0.65 | 0.50 | range (attacks) |
| 69 | Caitlyn | +0.14 | 0.72 | 0.58 | range (attacks) |
| 70 | LeBlanc | +0.14 | 0.44 | 0.30 |  |
| 71 | Olaf | +0.12 | 0.39 | 0.27 |  |
| 72 | Cassiopeia | +0.11 | 0.44 | 0.33 |  |
| 73 | Karthus | +0.11 | 0.39 | 0.28 |  |
| 74 | Gwen | +0.09 | 0.66 | 0.57 |  |
| 75 | Nasus | +0.09 | 0.27 | 0.18 |  |
| 76 | Rengar | +0.06 | 0.49 | 0.43 |  |
| 77 | Braum | +0.06 | 0.45 | 0.39 | projectile block (Unbreakable) |
| 78 | Skarner | +0.06 | 0.06 | 0.00 |  |
| 79 | Aurelion Sol | +0.05 | 0.44 | 0.39 |  |
| 80 | Shaco | +0.04 | 0.43 | 0.39 |  |
| 81 | Garen | +0.04 | 0.22 | 0.18 |  |
| 82 | Samira | +0.03 | 0.95 | 0.92 | range (attacks) |
| 83 | Nidalee | +0.03 | 0.60 | 0.57 | range (attacks) |
| 84 | Karma | +0.02 | 0.44 | 0.42 |  |
| 85 | Ivern | +0.02 | 0.38 | 0.36 |  |
| 86 | Fiora | 0.00 | 0.81 | 0.81 |  |
| 87 | Swain | 0.00 | 0.42 | 0.42 |  |
| 88 | Blitzcrank | 0.00 | 0.00 | 0.00 |  |
| 89 | Rumble | 0.00 | 0.00 | 0.00 |  |
| 90 | Lucian | -0.04 | 0.72 | 0.76 | range (attacks) |
| 91 | Soraka | -0.05 | 0.53 | 0.58 | range (attacks) |
| 92 | Graves | -0.07 | 0.49 | 0.56 |  |
| 93 | Ahri | -0.08 | 0.44 | 0.52 |  |
| 94 | Jax | -0.11 | 0.28 | 0.39 |  |
| 95 | Zed | -0.12 | 0.42 | 0.54 |  |
| 96 | Urgot | -0.12 | 0.30 | 0.42 |  |
| 97 | Janna | -0.16 | 0.72 | 0.88 | range (attacks) |
| 98 | Master Yi | -0.18 | 0.71 | 0.89 |  |
| 99 | Taliyah | -0.18 | 0.53 | 0.71 | range (attacks) |
| 100 | Cho'Gath | -0.18 | 0.00 | 0.18 |  |
| 101 | Ryze | -0.21 | 0.48 | 0.69 |  |
| 102 | Malphite | -0.24 | 0.25 | 0.49 |  |
| 103 | Lillia | -0.26 | 0.22 | 0.48 |  |
| 104 | Taric | -0.27 | 0.00 | 0.27 |  |
| 105 | Akshan | -0.28 | 0.68 | 0.96 | range (attacks) |
| 106 | Elise | -0.28 | 0.65 | 0.93 | range (attacks) |
| 107 | Kled | -0.28 | 0.64 | 0.92 |  |
| 108 | Sion | -0.31 | 0.41 | 0.72 |  |
| 109 | Yasuo | -0.32 | 0.39 | 0.71 |  |
| 110 | Illaoi | -0.33 | 0.07 | 0.40 |  |
| 111 | Yorick | -0.33 | 0.00 | 0.33 |  |
| 112 | Rek'Sai | -0.37 | 0.45 | 0.82 |  |
| 113 | Alistar | -0.37 | 0.26 | 0.63 |  |
| 114 | Evelynn | -0.39 | 0.43 | 0.82 |  |
| 115 | Diana | -0.39 | 0.00 | 0.39 |  |
| 116 | Nautilus | -0.39 | 0.00 | 0.39 |  |
| 117 | Mordekaiser | -0.41 | 0.06 | 0.47 |  |
| 118 | Jarvan IV | -0.42 | 0.07 | 0.49 |  |
| 119 | Ornn | -0.45 | 0.07 | 0.52 |  |
| 120 | Rammus | -0.47 | 0.27 | 0.74 |  |
| 121 | Camille | -0.49 | 0.45 | 0.94 |  |
| 122 | Amumu | -0.49 | 0.00 | 0.49 |  |
| 123 | Kassadin | -0.49 | 0.00 | 0.49 |  |
| 124 | Leona | -0.49 | 0.00 | 0.49 |  |
| 125 | Rell | -0.49 | 0.00 | 0.49 |  |
| 126 | Sejuani | -0.49 | 0.00 | 0.49 |  |
| 127 | Dr. Mundo | -0.51 | 0.00 | 0.51 |  |
| 128 | Trundle | -0.51 | 0.00 | 0.51 |  |
| 129 | Nilah | -0.58 | 0.50 | 1.08 |  |
| 130 | Xin Zhao | -0.59 | 0.16 | 0.75 |  |
| 131 | Poppy | -0.59 | 0.00 | 0.59 |  |
| 132 | Qiyana | -0.59 | 0.00 | 0.59 |  |
| 133 | Sett | -0.60 | 0.07 | 0.67 |  |
| 134 | Darius | -0.60 | 0.00 | 0.60 |  |
| 135 | K'Sante | -0.61 | 0.14 | 0.75 |  |
| 136 | Akali | -0.64 | 0.00 | 0.64 |  |
| 137 | Kha'Zix | -0.66 | 0.00 | 0.66 |  |
| 138 | Locke | -0.66 | 0.00 | 0.66 |  |
| 139 | Renekton | -0.66 | 0.00 | 0.66 |  |
| 140 | Tryndamere | -0.66 | 0.00 | 0.66 |  |
| 141 | Nunu & Willump | -0.67 | 0.09 | 0.76 |  |
| 142 | Katarina | -0.67 | 0.00 | 0.67 |  |
| 143 | Yone | -0.68 | 0.07 | 0.75 |  |
| 144 | Fiddlesticks | -0.69 | 0.39 | 1.08 |  |
| 145 | Shyvana | -0.69 | 0.07 | 0.76 |  |
| 146 | Rakan | -0.71 | 0.25 | 0.96 |  |
| 147 | Wukong | -0.76 | 0.00 | 0.76 |  |
| 148 | Irelia | -0.77 | 0.10 | 0.87 |  |
| 149 | Hecarim | -0.79 | 0.07 | 0.86 |  |
| 150 | Gragas | -0.84 | 0.00 | 0.84 |  |
| 151 | Lee Sin | -0.85 | 0.00 | 0.85 |  |
| 152 | Riven | -0.87 | 0.00 | 0.87 |  |
| 153 | Shen | -0.89 | 0.27 | 1.16 |  |
| 154 | Pantheon | -0.91 | 0.23 | 1.14 |  |
| 155 | Zaahen | -1.00 | 0.39 | 1.39 |  |
| 156 | Talon | -1.02 | 0.00 | 1.02 |  |
| 157 | Pyke | -1.07 | 0.00 | 1.07 |  |
| 158 | Aatrox | -1.08 | 0.00 | 1.08 |  |
| 159 | Vi | -1.10 | 0.07 | 1.17 |  |
| 160 | Volibear | -1.11 | 0.07 | 1.18 |  |
| 161 | Zac | -1.17 | 0.00 | 1.17 |  |
| 162 | Ekko | -1.18 | 0.00 | 1.18 |  |
| 163 | Sylas | -1.26 | 0.00 | 1.26 |  |
| 164 | Viego | -1.28 | 0.26 | 1.54 |  |
| 165 | Galio | -1.33 | 0.00 | 1.33 |  |
| 166 | Kayn | -1.37 | 0.43 | 1.80 |  |
| 167 | Ambessa | -1.45 | 0.00 | 1.45 |  |
| 168 | Tahm Kench | -1.58 | 0.00 | 1.58 |  |
| 169 | Briar | -1.61 | 0.00 | 1.61 |  |
| 170 | Bel'Veth | -1.65 | 0.00 | 1.65 |  |
| 171 | Naafiri | -1.70 | 0.00 | 1.70 |  |
| 172 | Warwick | -1.72 | 0.47 | 2.19 |  |

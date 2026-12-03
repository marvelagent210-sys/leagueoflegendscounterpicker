# Counters to Shaco (patch 26.23)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Shaco: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Shaco wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Shaco --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Kayle | +0.88 | +1.00 | +1.00 | +1.00 | +0.44 | +1.00 | +0.21 |
| 2 | K'Sante | +0.86 | +1.00 | +1.00 | +1.00 | +0.18 | +1.00 | +0.60 |
| 3 | Nasus | +0.85 | +1.00 | +1.00 | +1.00 | +0.17 | – | +0.85 |
| 4 | Rengar | +0.85 | +1.00 | +1.00 | +1.00 | +0.31 | – | +0.29 |
| 5 | Kog'Maw | +0.85 | +1.00 | +1.00 | +1.00 | +0.34 | +1.00 | −0.13 |
| 6 | Miss Fortune | +0.84 | +1.00 | +1.00 | +1.00 | +0.23 | +1.00 | +0.19 |
| 7 | Orianna | +0.84 | +1.00 | +1.00 | +1.00 | +0.21 | +1.00 | +0.24 |
| 8 | Yorick | +0.84 | +1.00 | +1.00 | +1.00 | +0.07 | – | +0.97 |
| 9 | Gnar | +0.84 | +1.00 | +1.00 | +1.00 | +0.28 | +1.00 | −0.07 |
| 10 | Ashe | +0.84 | +1.00 | +1.00 | +1.00 | +0.29 | +1.00 | −0.09 |
| 11 | Vayne | +0.84 | +1.00 | +1.00 | +1.00 | +0.15 | +1.00 | +0.29 |
| 12 | Yunara | +0.84 | +1.00 | +1.00 | +1.00 | +0.29 | +1.00 | −0.14 |
| 13 | Neeko | +0.83 | +1.00 | +1.00 | +1.00 | +0.19 | +1.00 | +0.05 |
| 14 | Urgot | +0.83 | +1.00 | +1.00 | +1.00 | +0.21 | +1.00 | −0.00 |
| 15 | Aurora | +0.83 | +1.00 | +1.00 | +1.00 | +0.15 | +1.00 | +0.13 |
| 16 | Udyr | +0.83 | +1.00 | +1.00 | +1.00 | +0.15 | – | +0.48 |
| 17 | Garen | +0.83 | +1.00 | +1.00 | +1.00 | +0.26 | – | +0.14 |
| 18 | Heimerdinger | +0.83 | +1.00 | +1.00 | +1.00 | +0.17 | +1.00 | +0.03 |
| 19 | Rakan | +0.83 | +1.00 | +1.00 | +1.00 | +0.10 | +1.00 | +0.23 |
| 20 | Jayce | +0.83 | +1.00 | +1.00 | +1.00 | +0.12 | – | +0.51 |
| 21 | Poppy | +0.83 | +1.00 | +1.00 | +1.00 | +0.23 | – | +0.16 |
| 22 | Lulu | +0.82 | +1.00 | +1.00 | +1.00 | +0.12 | +1.00 | +0.12 |
| 23 | Cassiopeia | +0.82 | +1.00 | +1.00 | +1.00 | +0.21 | +1.00 | −0.14 |
| 24 | Karma | +0.82 | +1.00 | +1.00 | +1.00 | +0.13 | +1.00 | +0.07 |
| 25 | Swain | +0.82 | +1.00 | +1.00 | +1.00 | +0.13 | +1.00 | +0.05 |
| 26 | Gragas | +0.82 | +1.00 | +1.00 | +1.00 | +0.00 | +1.00 | +0.39 |
| 27 | Teemo | +0.82 | +1.00 | +1.00 | +1.00 | +0.09 | +1.00 | +0.10 |
| 28 | Master Yi | +0.82 | +1.00 | +1.00 | +1.00 | −0.06 | – | +0.90 |
| 29 | Corki | +0.82 | +1.00 | +1.00 | +1.00 | +0.17 | +1.00 | −0.15 |
| 30 | Gangplank | +0.82 | +1.00 | +1.00 | +1.00 | +0.08 | – | +0.48 |
| 31 | Trundle | +0.82 | +1.00 | +1.00 | +1.00 | −0.10 | – | +1.00 |
| 32 | Azir | +0.82 | +1.00 | +1.00 | +1.00 | +0.05 | +1.00 | +0.20 |
| 33 | Mel | +0.82 | +1.00 | +1.00 | +1.00 | +0.13 | +1.00 | −0.06 |
| 34 | Lillia | +0.81 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | +0.34 |
| 35 | Ornn | +0.81 | +1.00 | +1.00 | +1.00 | +0.19 | – | +0.08 |
| 36 | Nocturne | +0.81 | +1.00 | +1.00 | +1.00 | −0.03 | – | +0.75 |
| 37 | Kalista | +0.81 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | +0.15 |
| 38 | Annie | +0.81 | +1.00 | +1.00 | +1.00 | +0.09 | +1.00 | +0.01 |
| 39 | Smolder | +0.81 | +1.00 | +1.00 | +1.00 | +0.13 | +1.00 | −0.18 |
| 40 | Fiora | +0.81 | +1.00 | +1.00 | +1.00 | +0.00 | – | +0.58 |
| 41 | Warwick | +0.81 | +1.00 | +1.00 | +1.00 | +0.08 | – | +0.35 |
| 42 | Akshan | +0.81 | +1.00 | +1.00 | +1.00 | +0.13 | +1.00 | −0.18 |
| 43 | Ambessa | +0.81 | +1.00 | +1.00 | +1.00 | +0.11 | – | +0.25 |
| 44 | Malphite | +0.81 | +1.00 | +1.00 | +1.00 | +0.09 | – | +0.26 |
| 45 | Bel'Veth | +0.81 | +1.00 | +1.00 | +1.00 | +0.22 | – | −0.12 |
| 46 | Diana | +0.81 | +1.00 | +1.00 | +1.00 | +0.11 | – | +0.22 |
| 47 | Tristana | +0.81 | +1.00 | +1.00 | +1.00 | +0.02 | +1.00 | +0.08 |
| 48 | Nilah | +0.81 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | +0.01 |
| 49 | Camille | +0.81 | +1.00 | +1.00 | +1.00 | −0.04 | – | +0.64 |
| 50 | Shen | +0.81 | +1.00 | +1.00 | +1.00 | +0.15 | – | +0.09 |
| 51 | Tryndamere | +0.81 | +1.00 | +1.00 | +1.00 | −0.03 | – | +0.61 |
| 52 | Aphelios | +0.81 | +1.00 | +1.00 | +1.00 | +0.20 | +1.00 | −0.47 |
| 53 | Jarvan IV | +0.80 | +1.00 | +1.00 | +1.00 | −0.01 | – | +0.53 |
| 54 | Sivir | +0.80 | +1.00 | +1.00 | +1.00 | +0.03 | +1.00 | −0.03 |
| 55 | Yasuo | +0.80 | +1.00 | +1.00 | +1.00 | +0.10 | – | +0.16 |
| 56 | Kindred | +0.80 | +1.00 | +1.00 | +1.00 | +0.05 | +1.00 | −0.18 |
| 57 | Jax | +0.80 | +1.00 | +1.00 | +1.00 | +0.04 | – | +0.24 |
| 58 | Thresh | +0.80 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | −0.08 |
| 59 | Ivern | +0.80 | +1.00 | +1.00 | +1.00 | +0.02 | +1.00 | −0.12 |
| 60 | Sion | +0.80 | +1.00 | +1.00 | +1.00 | −0.01 | – | +0.37 |
| 61 | Shyvana | +0.80 | +1.00 | +1.00 | +1.00 | −0.01 | – | +0.38 |
| 62 | Samira | +0.80 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | −0.12 |
| 63 | Riven | +0.79 | +1.00 | +1.00 | +1.00 | +0.01 | – | +0.27 |
| 64 | Amumu | +0.79 | +1.00 | +1.00 | +1.00 | −0.03 | – | +0.36 |
| 65 | Kha'Zix | +0.79 | +1.00 | +1.00 | +1.00 | −0.03 | – | +0.36 |
| 66 | Singed | +0.79 | +1.00 | +1.00 | +1.00 | +0.06 | – | +0.07 |
| 67 | Dr. Mundo | +0.79 | +1.00 | +1.00 | +1.00 | −0.04 | – | +0.35 |
| 68 | Twisted Fate | +0.79 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | −0.23 |
| 69 | Gwen | +0.79 | +1.00 | +1.00 | +1.00 | +0.00 | – | +0.19 |
| 70 | Zac | +0.79 | +1.00 | +1.00 | +1.00 | −0.05 | – | +0.35 |
| 71 | Darius | +0.79 | +1.00 | +1.00 | +1.00 | −0.04 | – | +0.29 |
| 72 | Fizz | +0.79 | +1.00 | +1.00 | +1.00 | +0.02 | – | +0.09 |
| 73 | Sejuani | +0.79 | +1.00 | +1.00 | +1.00 | −0.02 | – | +0.21 |
| 74 | Rek'Sai | +0.79 | +1.00 | +1.00 | +1.00 | −0.03 | – | +0.23 |
| 75 | Rammus | +0.78 | +1.00 | +1.00 | +1.00 | −0.07 | – | +0.33 |
| 76 | Taric | +0.78 | +1.00 | +1.00 | +1.00 | +0.01 | – | +0.08 |
| 77 | Pantheon | +0.78 | +1.00 | +1.00 | +1.00 | +0.00 | – | +0.12 |
| 78 | Zaahen | +0.78 | +1.00 | +1.00 | +1.00 | +0.04 | – | −0.03 |
| 79 | Volibear | +0.78 | +1.00 | +1.00 | +1.00 | +0.04 | – | −0.01 |
| 80 | Skarner | +0.78 | +1.00 | +1.00 | +1.00 | −0.02 | – | +0.15 |
| 81 | Naafiri | +0.78 | +1.00 | +1.00 | +1.00 | −0.01 | – | +0.08 |
| 82 | Zed | +0.78 | +1.00 | +1.00 | +1.00 | −0.07 | – | +0.25 |
| 83 | Lee Sin | +0.78 | +1.00 | +1.00 | +1.00 | −0.04 | – | +0.14 |
| 84 | Tahm Kench | +0.78 | +1.00 | +1.00 | +1.00 | −0.03 | – | +0.12 |
| 85 | Quinn | +0.78 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | −0.44 |
| 86 | Irelia | +0.78 | +1.00 | +1.00 | +1.00 | −0.00 | – | −0.04 |
| 87 | Morgana | +0.78 | +1.00 | +1.00 | +0.90 | +0.06 | +0.91 | −0.08 |
| 88 | Varus | +0.77 | +0.90 | +1.00 | +1.00 | −0.01 | +1.00 | −0.01 |
| 89 | Maokai | +0.77 | +1.00 | +1.00 | +1.00 | −0.06 | – | +0.07 |
| 90 | Alistar | +0.77 | +1.00 | +1.00 | +1.00 | +0.00 | – | −0.10 |
| 91 | Xin Zhao | +0.77 | +1.00 | +1.00 | +1.00 | −0.03 | – | +0.00 |
| 92 | Kayn | +0.77 | +1.00 | +1.00 | +1.00 | −0.12 | – | +0.26 |
| 93 | Mordekaiser | +0.77 | +1.00 | +1.00 | +1.00 | −0.04 | – | −0.01 |
| 94 | Olaf | +0.77 | +1.00 | +1.00 | +1.00 | −0.06 | – | +0.04 |
| 95 | Viego | +0.77 | +1.00 | +1.00 | +1.00 | −0.04 | – | −0.04 |
| 96 | Renekton | +0.77 | +1.00 | +1.00 | +1.00 | −0.00 | – | −0.18 |
| 97 | Braum | +0.76 | +1.00 | +1.00 | +1.00 | −0.08 | – | −0.01 |
| 98 | Sett | +0.76 | +1.00 | +1.00 | +1.00 | −0.14 | – | +0.17 |
| 99 | Illaoi | +0.76 | +1.00 | +1.00 | +1.00 | −0.04 | – | −0.14 |
| 100 | Kai'Sa | +0.76 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | −0.55 |
| 101 | Aatrox | +0.76 | +1.00 | +1.00 | +1.00 | −0.10 | – | −0.06 |
| 102 | Vi | +0.76 | +1.00 | +1.00 | +1.00 | −0.02 | – | −0.31 |
| 103 | Cho'Gath | +0.75 | +1.00 | +1.00 | +1.00 | −0.05 | – | −0.29 |
| 104 | Yone | +0.75 | +1.00 | +1.00 | +1.00 | −0.11 | – | −0.14 |
| 105 | Wukong | +0.75 | +1.00 | +1.00 | +1.00 | −0.11 | – | −0.18 |
| 106 | Kled | +0.74 | +1.00 | +1.00 | +1.00 | −0.17 | – | −0.11 |
| 107 | Brand | +0.63 | +1.00 | +0.32 | +1.00 | +0.12 | +1.00 | −0.35 |
| 108 | Sylas | +0.61 | +1.00 | +1.00 | +0.00 | +0.25 | – | +0.21 |
| 109 | Malzahar | +0.60 | +1.00 | +1.00 | +1.00 | +0.07 | −1.00 | −0.16 |
| 110 | Elise | +0.60 | +1.00 | +1.00 | +1.00 | +0.04 | −1.00 | −0.07 |
| 111 | Jhin | +0.60 | +1.00 | +1.00 | +1.00 | +0.10 | −1.00 | −0.29 |
| 112 | Rumble | +0.60 | +0.34 | +1.00 | +1.00 | +0.02 | – | +0.06 |
| 113 | Nidalee | +0.58 | +1.00 | +1.00 | +1.00 | +0.01 | −0.98 | −0.40 |
| 114 | Zilean | +0.58 | +0.00 | +1.00 | +1.00 | +0.15 | +1.00 | +0.19 |
| 115 | Ekko | +0.48 | +1.00 | +0.00 | +1.00 | −0.06 | – | −0.18 |
| 116 | Draven | +0.48 | +0.79 | +0.14 | +1.00 | +0.12 | +0.27 | −0.04 |
| 117 | Senna | +0.43 | +1.00 | +1.00 | −1.00 | +0.18 | +1.00 | +0.09 |
| 118 | Kennen | +0.40 | +1.00 | +1.00 | −1.00 | +0.04 | +0.85 | +0.19 |
| 119 | Kassadin | +0.37 | +1.00 | +1.00 | −1.00 | −0.01 | – | +0.73 |
| 120 | Rell | +0.36 | +0.00 | +1.00 | +0.00 | +0.04 | +1.00 | +0.11 |
| 121 | Leona | +0.35 | +1.00 | −0.47 | +1.00 | −0.10 | – | −0.03 |
| 122 | Ezreal | +0.32 | −0.91 | +1.00 | +1.00 | +0.07 | +0.92 | −0.03 |
| 123 | Lux | +0.32 | −1.00 | +1.00 | +1.00 | +0.15 | +1.00 | −0.03 |
| 124 | Jinx | +0.30 | −1.00 | +1.00 | +0.99 | +0.09 | +1.00 | −0.19 |
| 125 | Lucian | +0.30 | −1.00 | +1.00 | +1.00 | +0.01 | +1.00 | −0.05 |
| 126 | Vel'Koz | +0.23 | +1.00 | +1.00 | −1.00 | +0.26 | −1.00 | −0.12 |
| 127 | Sona | +0.21 | +1.00 | +1.00 | −1.00 | +0.05 | −1.00 | −0.02 |
| 128 | Fiddlesticks | +0.20 | +1.00 | +1.00 | −1.00 | −0.06 | −1.00 | +0.09 |
| 129 | Twitch | +0.17 | +1.00 | +0.00 | −0.50 | +0.16 | +0.00 | −0.09 |
| 130 | Pyke | +0.16 | +1.00 | +1.00 | −1.00 | −0.20 | −1.00 | −0.21 |
| 131 | Briar | +0.14 | −0.22 | +1.00 | −0.11 | −0.27 | – | −0.06 |
| 132 | Xayah | +0.12 | +1.00 | −1.00 | +1.00 | +0.20 | −1.00 | −0.14 |
| 133 | Ziggs | +0.11 | +1.00 | −1.00 | +1.00 | +0.08 | −1.00 | +0.00 |
| 134 | Hwei | +0.10 | −1.00 | +0.86 | +1.00 | +0.10 | −0.79 | +0.01 |
| 135 | Anivia | +0.09 | +0.12 | +0.00 | +0.23 | −0.09 | +0.21 | +0.15 |
| 136 | Nautilus | +0.09 | −0.11 | −0.74 | +1.00 | −0.01 | +1.00 | +0.07 |
| 137 | Graves | +0.08 | −1.00 | +1.00 | +1.00 | +0.03 | −1.00 | −0.55 |
| 138 | Viktor | +0.07 | −1.00 | +0.00 | +1.00 | +0.10 | +1.00 | +0.09 |
| 139 | Qiyana | −0.00 | −1.00 | +1.00 | +0.00 | −0.05 | – | +0.07 |
| 140 | Zeri | −0.19 | −1.00 | −1.00 | +1.00 | +0.06 | +1.00 | −0.07 |
| 141 | Locke | −0.23 | −1.00 | +1.00 | −1.00 | −0.13 | – | +0.19 |
| 142 | Syndra | −0.27 | −1.00 | +1.00 | −1.00 | +0.10 | −1.00 | +0.22 |
| 143 | Ryze | −0.29 | +1.00 | −1.00 | −1.00 | +0.10 | −1.00 | −0.17 |
| 144 | Katarina | −0.30 | +0.00 | −1.00 | +0.00 | −0.05 | – | −0.20 |
| 145 | Caitlyn | −0.35 | −0.85 | −1.00 | +1.00 | +0.20 | −1.00 | −0.29 |
| 146 | Milio | −0.38 | −1.00 | −1.00 | +0.97 | +0.14 | −1.00 | −0.01 |
| 147 | Janna | −0.47 | −0.96 | −1.00 | +0.00 | +0.19 | −0.06 | +0.03 |
| 148 | Karthus | −0.54 | −1.00 | +0.00 | −1.00 | +0.11 | −1.00 | −0.06 |
| 149 | Aurelion Sol | −0.64 | −1.00 | −1.00 | −1.00 | +0.47 | −0.15 | +0.03 |
| 150 | Hecarim | −0.75 | −1.00 | −1.00 | −1.00 | +0.10 | – | +0.29 |
| 151 | Nunu & Willump | −0.77 | −1.00 | −1.00 | −1.00 | +0.04 | – | +0.10 |
| 152 | Akali | −0.77 | −1.00 | −1.00 | −1.00 | +0.02 | – | +0.15 |
| 153 | Lissandra | −0.77 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | +0.31 |
| 154 | Vex | −0.78 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | +0.18 |
| 155 | Ahri | −0.79 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | +0.20 |
| 156 | Galio | −0.79 | −1.00 | −1.00 | −1.00 | −0.03 | – | −0.16 |
| 157 | Nami | −0.80 | −1.00 | −0.98 | −1.00 | +0.05 | −0.99 | −0.15 |
| 158 | Veigar | −0.80 | −0.95 | −1.00 | −1.00 | −0.02 | −1.00 | −0.17 |
| 159 | Taliyah | −0.80 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | −0.12 |
| 160 | Zoe | −0.80 | −1.00 | −1.00 | −1.00 | +0.08 | −1.00 | −0.22 |
| 161 | Soraka | −0.80 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | −0.07 |
| 162 | Zyra | −0.80 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.12 |
| 163 | Xerath | −0.80 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | −0.15 |
| 164 | Yuumi | −0.80 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | −0.01 |
| 165 | Bard | −0.80 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | −0.15 |
| 166 | Seraphine | −0.81 | −1.00 | −1.00 | −1.00 | +0.00 | −1.00 | −0.13 |
| 167 | Blitzcrank | −0.81 | −1.00 | −1.00 | −1.00 | −0.02 | −1.00 | −0.09 |
| 168 | Vladimir | −0.81 | −1.00 | −1.00 | −1.00 | −0.02 | −1.00 | −0.17 |
| 169 | Talon | −0.81 | −1.00 | −1.00 | −1.00 | −0.17 | – | −0.12 |
| 170 | Evelynn | −0.81 | −1.00 | −1.00 | −1.00 | −0.13 | – | −0.22 |
| 171 | Renata Glasc | −0.81 | −1.00 | −1.00 | −1.00 | +0.14 | −1.00 | −0.69 |
| 172 | LeBlanc | −0.82 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −0.41 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Shaco's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Shaco's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Shaco` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Sivir (net +1.09)

- **0.63** spell shield: Spell Shield's spell shield blocks Shaco's Jack in the Box. Spell shield for 1.5 s, long enough to use ahead of Jack in the Box. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Shaco W Jack in the Box)
- **0.31** range: Sivir's basic attacks reach 375 units farther than Shaco's (500 vs 125 attack range). Shaco closes the gap with Deceive, Hallucinate. (Sivir basic attacks → Shaco basic attacks)
- **0.30** spell shield: Spell Shield's spell shield blocks Shaco's Two-Shiv Poison. Spell shield for 1.5 s, long enough to use ahead of Two-Shiv Poison. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Shaco E Two-Shiv Poison)

#### 2. Fiora (net +0.77)

- **0.77** parry: Riposte parries Shaco's Jack in the Box and stuns back. Parry for 0.75 s; Jack in the Box takes 0.25 s to land, enough to react. Negating Jack in the Box's immobilizing effect turns Riposte's slow into a stun (2 s). (Fiora W Riposte → Shaco W Jack in the Box)
- **0.39** parry: Riposte parries Shaco's Deceive. Parry for 0.75 s; Deceive lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. (Fiora W Riposte → Shaco Q Deceive)
- **0.32** parry: Riposte parries Shaco's Two-Shiv Poison. Parry for 0.75 s; Two-Shiv Poison takes 0.67 s to land, enough to react. (Fiora W Riposte → Shaco E Two-Shiv Poison)
- Watch out: Hallucinate makes Shaco untargetable, dodging Fiora's Riposte.

#### 3. Vladimir (net +0.70)

- **0.67** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Shaco's Jack in the Box. Untargetable for 2 s, long enough to use ahead of Jack in the Box. (Vladimir W Sanguine Pool → Shaco W Jack in the Box)
- **0.65** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Shaco's Deceive. Untargetable for 2 s, long enough to use ahead of Deceive. (Vladimir W Sanguine Pool → Shaco Q Deceive)
- **0.32** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Shaco's Two-Shiv Poison. Untargetable for 2 s, long enough to use ahead of Two-Shiv Poison. (Vladimir W Sanguine Pool → Shaco E Two-Shiv Poison)
- Watch out: Hallucinate makes Shaco untargetable, dodging Vladimir's Hemoplague.

#### 4. Kayle (net +0.63)

- **0.39** invulnerable: Divine Judgment makes Kayle invulnerable to Shaco's Deceive. Invulnerable for 2.5 s, long enough to use ahead of Deceive. (Kayle R Divine Judgment → Shaco Q Deceive)
- **0.24** range: Kayle's basic attacks reach 500 units farther than Shaco's (625 vs 125 attack range). Shaco closes the gap with Deceive, Hallucinate. (Kayle basic attacks → Shaco basic attacks)
- **0.18** invulnerable: Divine Judgment makes Kayle invulnerable to Shaco's Jack in the Box (its crowd control still applies). Invulnerable for 2.5 s, long enough to use ahead of Jack in the Box. (Kayle R Divine Judgment → Shaco W Jack in the Box)
- Watch out: Hallucinate makes Shaco untargetable, dodging Kayle's Starfire Spellblade.

#### 5. Master Yi (net +0.58)

- **0.63** untargetable: Alpha Strike makes Master Yi untargetable, dodging Shaco's Jack in the Box. Untargetable for ?; Jack in the Box takes 0.25 s to land, enough to react. (Master Yi Q Alpha Strike → Shaco W Jack in the Box)
- **0.37** untargetable: Alpha Strike makes Master Yi untargetable, dodging Shaco's Deceive. Untargetable for ?; Deceive lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. (Master Yi Q Alpha Strike → Shaco Q Deceive)
- **0.30** untargetable: Alpha Strike makes Master Yi untargetable, dodging Shaco's Two-Shiv Poison. Untargetable for ?; Two-Shiv Poison takes 0.67 s to land, enough to react. (Master Yi Q Alpha Strike → Shaco E Two-Shiv Poison)
- Watch out: Hallucinate makes Shaco untargetable, dodging Master Yi's Alpha Strike.

#### 6. Teemo (net +0.55)

- **0.53** blind: Blinding Dart's blind makes Shaco's Deceive, an empowered attack, miss. Blind for 3 s. (Teemo Q Blinding Dart → Shaco Q Deceive)
- **0.43** blind: Blinding Dart's blind makes Shaco's basic attacks miss for 3 s. Blind for 3 s on a 7 s cooldown. (Teemo Q Blinding Dart → Shaco basic attacks)
- **0.22** range: Teemo's basic attacks reach 375 units farther than Shaco's (500 vs 125 attack range). Shaco closes the gap with Deceive, Hallucinate. (Teemo basic attacks → Shaco basic attacks)
- Watch out: Hallucinate makes Shaco untargetable, dodging Teemo's Noxious Trap.

#### 7. Rengar (net +0.50)

- **0.56** cleanse: Battle Roar cleanses Shaco's Jack in the Box (fear, slow, root) after it lands. 10 s cooldown; usable while crowd controlled. (Rengar W Battle Roar → Shaco W Jack in the Box)
- **0.20** reveal: Bola Strike reveals Shaco through Deceive's stealth. (Rengar E Bola Strike → Shaco Q Deceive)
- **0.20** reveal: Thrill of the Hunt reveals Shaco through Deceive's stealth. (Rengar R Thrill of the Hunt → Shaco Q Deceive)
- Watch out: Hallucinate makes Shaco untargetable, dodging Rengar's Bola Strike.

#### 8. Kai'Sa (net +0.46)

- **0.26** range: Kai'Sa's basic attacks reach 400 units farther than Shaco's (525 vs 125 attack range). Shaco closes the gap with Deceive, Hallucinate. (Kai'Sa basic attacks → Shaco basic attacks)
- **0.20** reveal: Void Seeker reveals Shaco through Deceive's stealth. (Kai'Sa W Void Seeker → Shaco Q Deceive)

#### 9. Xayah (net +0.42)

- **0.37** untargetable: Featherstorm makes Xayah untargetable, dodging Shaco's Deceive. Untargetable for 1.5 s, long enough to use ahead of Deceive. (Xayah R Featherstorm → Shaco Q Deceive)
- **0.34** untargetable: Featherstorm makes Xayah untargetable, dodging Shaco's Jack in the Box. Untargetable for 1.5 s, long enough to use ahead of Jack in the Box. (Xayah R Featherstorm → Shaco W Jack in the Box)
- **0.26** range: Xayah's basic attacks reach 400 units farther than Shaco's (525 vs 125 attack range). Shaco closes the gap with Deceive, Hallucinate. (Xayah basic attacks → Shaco basic attacks)
- Watch out: Hallucinate makes Shaco untargetable, dodging Xayah's Featherstorm.

#### 10. Udyr (net +0.41)

- **0.70** cc immunity: Blazing Stampede makes Udyr immune to Shaco's Jack in the Box (fear, slow, root). Immune for 1.5 s, long enough to use ahead of Jack in the Box. (Udyr E Blazing Stampede → Shaco W Jack in the Box)
- **0.11** cc immunity: Blazing Stampede makes Udyr immune to Shaco's Two-Shiv Poison (slow). Immune for 1.5 s, long enough to use ahead of Two-Shiv Poison. (Udyr E Blazing Stampede → Shaco E Two-Shiv Poison)
- Watch out: Hallucinate makes Shaco untargetable, dodging Udyr's Blazing Stampede.

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Sivir | +1.09 | 1.09 | 0.00 |  |
| 2 | Fiora | +0.77 | 1.06 | 0.29 |  |
| 3 | Vladimir | +0.70 | 1.20 | 0.50 |  |
| 4 | Kayle | +0.63 | 0.75 | 0.12 |  |
| 5 | Master Yi | +0.58 | 1.02 | 0.44 |  |
| 6 | Teemo | +0.55 | 0.97 | 0.42 | blind (Blinding Dart), blind (Blinding Dart) |
| 7 | Rengar | +0.50 | 1.00 | 0.50 |  |
| 8 | Kai'Sa | +0.46 | 0.46 | 0.00 |  |
| 9 | Xayah | +0.42 | 0.85 | 0.43 |  |
| 10 | Udyr | +0.41 | 0.76 | 0.35 |  |
| 11 | Gwen | +0.34 | 0.89 | 0.55 |  |
| 12 | Yuumi | +0.32 | 1.26 | 0.94 |  |
| 13 | Morgana | +0.32 | 1.04 | 0.72 |  |
| 14 | Fizz | +0.31 | 1.25 | 0.94 |  |
| 15 | Milio | +0.30 | 0.63 | 0.33 |  |
| 16 | Twitch | +0.29 | 0.29 | 0.00 |  |
| 17 | Aurora | +0.27 | 0.69 | 0.42 |  |
| 18 | Yunara | +0.24 | 0.24 | 0.00 |  |
| 19 | Olaf | +0.19 | 0.39 | 0.20 |  |
| 20 | Jax | +0.18 | 0.98 | 0.80 | attack dodge (Counter Strike) |
| 21 | Nidalee | +0.18 | 0.40 | 0.22 |  |
| 22 | Samira | +0.12 | 0.48 | 0.36 |  |
| 23 | Nilah | +0.11 | 0.79 | 0.68 | attack dodge (Jubilant Veil) |
| 24 | Lulu | +0.11 | 0.74 | 0.63 |  |
| 25 | Karma | +0.11 | 0.55 | 0.44 |  |
| 26 | Kindred | +0.10 | 0.31 | 0.21 |  |
| 27 | Nasus | +0.04 | 0.33 | 0.29 |  |
| 28 | LeBlanc | +0.03 | 0.35 | 0.32 |  |
| 29 | Bard | +0.01 | 0.86 | 0.85 |  |
| 30 | Tryndamere | 0.00 | 0.00 | 0.00 |  |
| 31 | Zilean | -0.01 | 0.22 | 0.23 |  |
| 32 | Shen | -0.02 | 0.97 | 0.99 | attack block (Spirit's Refuge) |
| 33 | Zed | -0.04 | 0.50 | 0.54 |  |
| 34 | Singed | -0.04 | 0.39 | 0.43 |  |
| 35 | Gangplank | -0.05 | 0.60 | 0.65 |  |
| 36 | Twisted Fate | -0.05 | 0.49 | 0.54 |  |
| 37 | Garen | -0.06 | 0.58 | 0.64 |  |
| 38 | Maokai | -0.08 | 1.04 | 1.12 |  |
| 39 | Corki | -0.08 | 0.22 | 0.30 |  |
| 40 | Kog'Maw | -0.08 | 0.18 | 0.26 |  |
| 41 | Elise | -0.10 | 0.42 | 0.52 |  |
| 42 | Nocturne | -0.12 | 0.88 | 1.00 |  |
| 43 | Dr. Mundo | -0.12 | 0.00 | 0.12 |  |
| 44 | Lissandra | -0.13 | 0.77 | 0.90 |  |
| 45 | Kalista | -0.13 | 0.51 | 0.64 |  |
| 46 | Zoe | -0.13 | 0.22 | 0.35 |  |
| 47 | Yasuo | -0.14 | 0.51 | 0.65 |  |
| 48 | Sylas | -0.15 | 0.20 | 0.35 |  |
| 49 | Soraka | -0.18 | 0.18 | 0.36 |  |
| 50 | Mel | -0.19 | 0.45 | 0.64 |  |
| 51 | Sion | -0.20 | 0.42 | 0.62 |  |
| 52 | Vayne | -0.20 | 0.29 | 0.49 |  |
| 53 | Taric | -0.21 | 0.00 | 0.21 |  |
| 54 | Kled | -0.22 | 0.94 | 1.16 |  |
| 55 | Zeri | -0.22 | 0.29 | 0.51 |  |
| 56 | Quinn | -0.22 | 0.26 | 0.48 |  |
| 57 | Aatrox | -0.22 | 0.20 | 0.42 |  |
| 58 | Jayce | -0.24 | 0.20 | 0.44 |  |
| 59 | Hwei | -0.28 | 0.55 | 0.83 |  |
| 60 | Lee Sin | -0.28 | 0.40 | 0.68 |  |
| 61 | Heimerdinger | -0.28 | 0.23 | 0.51 |  |
| 62 | Yorick | -0.28 | 0.00 | 0.28 |  |
| 63 | Alistar | -0.29 | 0.31 | 0.60 |  |
| 64 | Malzahar | -0.31 | 0.72 | 1.03 |  |
| 65 | Mordekaiser | -0.32 | 0.39 | 0.71 |  |
| 66 | Vex | -0.32 | 0.38 | 0.70 |  |
| 67 | Jinx | -0.32 | 0.19 | 0.51 |  |
| 68 | Pantheon | -0.33 | 0.81 | 1.14 |  |
| 69 | Camille | -0.34 | 0.52 | 0.86 |  |
| 70 | Braum | -0.35 | 0.45 | 0.80 | projectile block (Unbreakable) |
| 71 | Kha'Zix | -0.35 | 0.00 | 0.35 |  |
| 72 | Caitlyn | -0.36 | 0.64 | 1.00 |  |
| 73 | Kayn | -0.37 | 0.55 | 0.92 |  |
| 74 | Akshan | -0.37 | 0.42 | 0.79 |  |
| 75 | Lux | -0.37 | 0.19 | 0.56 |  |
| 76 | Skarner | -0.41 | 0.46 | 0.87 |  |
| 77 | Rek'Sai | -0.42 | 0.65 | 1.07 |  |
| 78 | Illaoi | -0.43 | 0.20 | 0.63 |  |
| 79 | Cassiopeia | -0.44 | 0.53 | 0.97 |  |
| 80 | Ashe | -0.44 | 0.24 | 0.68 |  |
| 81 | Ezreal | -0.44 | 0.22 | 0.66 |  |
| 82 | Gnar | -0.44 | 0.22 | 0.66 |  |
| 83 | Graves | -0.44 | 0.16 | 0.60 |  |
| 84 | Smolder | -0.45 | 0.22 | 0.67 |  |
| 85 | Anivia | -0.45 | 0.16 | 0.61 |  |
| 86 | Ivern | -0.45 | 0.13 | 0.58 |  |
| 87 | Kennen | -0.49 | 0.19 | 0.68 |  |
| 88 | Veigar | -0.49 | 0.16 | 0.65 |  |
| 89 | Thresh | -0.50 | 0.33 | 0.83 |  |
| 90 | Talon | -0.50 | 0.00 | 0.50 |  |
| 91 | Draven | -0.51 | 0.24 | 0.75 |  |
| 92 | Miss Fortune | -0.51 | 0.22 | 0.73 |  |
| 93 | Renata Glasc | -0.52 | 0.46 | 0.98 |  |
| 94 | Blitzcrank | -0.53 | 0.00 | 0.53 |  |
| 95 | Riven | -0.53 | 0.00 | 0.53 |  |
| 96 | Ziggs | -0.54 | 0.18 | 0.72 |  |
| 97 | Shyvana | -0.54 | 0.00 | 0.54 |  |
| 98 | Kassadin | -0.55 | 0.00 | 0.55 |  |
| 99 | Rumble | -0.55 | 0.00 | 0.55 |  |
| 100 | Fiddlesticks | -0.56 | 0.53 | 1.09 |  |
| 101 | Xin Zhao | -0.56 | 0.48 | 1.04 |  |
| 102 | Viktor | -0.56 | 0.22 | 0.78 |  |
| 103 | Akali | -0.57 | 0.20 | 0.77 |  |
| 104 | Bel'Veth | -0.57 | 0.00 | 0.57 |  |
| 105 | Senna | -0.58 | 0.22 | 0.80 |  |
| 106 | Sona | -0.59 | 0.27 | 0.86 |  |
| 107 | Sett | -0.60 | 0.20 | 0.80 |  |
| 108 | Varus | -0.60 | 0.18 | 0.78 |  |
| 109 | Vel'Koz | -0.60 | 0.18 | 0.78 |  |
| 110 | Zyra | -0.61 | 0.36 | 0.97 |  |
| 111 | Annie | -0.61 | 0.15 | 0.76 |  |
| 112 | Brand | -0.61 | 0.15 | 0.76 |  |
| 113 | Syndra | -0.61 | 0.15 | 0.76 |  |
| 114 | Tristana | -0.62 | 0.24 | 0.86 |  |
| 115 | Aurelion Sol | -0.62 | 0.15 | 0.77 |  |
| 116 | Katarina | -0.62 | 0.00 | 0.62 |  |
| 117 | Wukong | -0.62 | 0.00 | 0.62 |  |
| 118 | Aphelios | -0.64 | 0.36 | 1.00 |  |
| 119 | Xerath | -0.64 | 0.18 | 0.82 |  |
| 120 | Ryze | -0.64 | 0.16 | 0.80 |  |
| 121 | Swain | -0.64 | 0.14 | 0.78 |  |
| 122 | Renekton | -0.65 | 0.00 | 0.65 |  |
| 123 | Urgot | -0.66 | 0.30 | 0.96 |  |
| 124 | Evelynn | -0.67 | 0.53 | 1.20 |  |
| 125 | Lucian | -0.69 | 0.24 | 0.93 |  |
| 126 | Karthus | -0.70 | 0.13 | 0.83 |  |
| 127 | Cho'Gath | -0.71 | 0.00 | 0.71 |  |
| 128 | Azir | -0.72 | 0.18 | 0.90 |  |
| 129 | Ahri | -0.72 | 0.15 | 0.87 |  |
| 130 | Zaahen | -0.73 | 0.39 | 1.12 |  |
| 131 | Orianna | -0.73 | 0.18 | 0.91 |  |
| 132 | Lillia | -0.73 | 0.07 | 0.80 |  |
| 133 | Irelia | -0.73 | 0.03 | 0.76 |  |
| 134 | Locke | -0.74 | 0.00 | 0.74 |  |
| 135 | Darius | -0.76 | 0.00 | 0.76 |  |
| 136 | Trundle | -0.77 | 0.00 | 0.77 |  |
| 137 | Seraphine | -0.78 | 0.19 | 0.97 |  |
| 138 | Ambessa | -0.80 | 0.20 | 1.00 |  |
| 139 | Neeko | -0.82 | 0.15 | 0.97 |  |
| 140 | Nunu & Willump | -0.86 | 0.24 | 1.10 |  |
| 141 | Nami | -0.86 | 0.15 | 1.01 |  |
| 142 | Diana | -0.86 | 0.00 | 0.86 |  |
| 143 | Warwick | -0.87 | 0.48 | 1.35 |  |
| 144 | Janna | -0.87 | 0.24 | 1.11 |  |
| 145 | Ekko | -0.87 | 0.00 | 0.87 |  |
| 146 | Jhin | -0.89 | 0.18 | 1.07 |  |
| 147 | Malphite | -0.93 | 0.21 | 1.14 |  |
| 148 | Leona | -0.95 | 0.00 | 0.95 |  |
| 149 | Rakan | -0.96 | 0.08 | 1.04 |  |
| 150 | Nautilus | -0.99 | 0.00 | 0.99 |  |
| 151 | Rammus | -1.02 | 0.32 | 1.34 |  |
| 152 | Briar | -1.04 | 0.20 | 1.24 |  |
| 153 | Amumu | -1.05 | 0.00 | 1.05 |  |
| 154 | Qiyana | -1.06 | 0.00 | 1.06 |  |
| 155 | Volibear | -1.10 | 0.00 | 1.10 |  |
| 156 | Hecarim | -1.13 | 0.00 | 1.13 |  |
| 157 | Sejuani | -1.13 | 0.00 | 1.13 |  |
| 158 | Naafiri | -1.15 | 0.20 | 1.35 |  |
| 159 | Gragas | -1.15 | 0.00 | 1.15 |  |
| 160 | Rell | -1.17 | 0.00 | 1.17 |  |
| 161 | Jarvan IV | -1.18 | 0.00 | 1.18 |  |
| 162 | Poppy | -1.19 | 0.00 | 1.19 |  |
| 163 | Pyke | -1.19 | 0.00 | 1.19 |  |
| 164 | Yone | -1.22 | 0.00 | 1.22 |  |
| 165 | Ornn | -1.28 | 0.00 | 1.28 |  |
| 166 | Vi | -1.29 | 0.20 | 1.49 |  |
| 167 | Zac | -1.30 | 0.20 | 1.50 |  |
| 168 | K'Sante | -1.33 | 0.00 | 1.33 |  |
| 169 | Viego | -1.35 | 0.06 | 1.41 |  |
| 170 | Galio | -1.46 | 0.00 | 1.46 |  |
| 171 | Taliyah | -1.51 | 0.18 | 1.69 |  |
| 172 | Tahm Kench | -1.57 | 0.00 | 1.57 |  |

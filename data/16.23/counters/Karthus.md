# Counters to Karthus (patch 26.23)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Karthus: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Karthus wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Karthus --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Rengar | +0.87 | +1.00 | +1.00 | +1.00 | +0.37 | +1.00 | +0.27 |
| 2 | Vayne | +0.86 | +1.00 | +1.00 | +1.00 | +0.08 | +1.00 | +0.88 |
| 3 | Master Yi | +0.85 | +1.00 | +1.00 | +1.00 | +0.06 | +1.00 | +0.85 |
| 4 | K'Sante | +0.85 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | +0.98 |
| 5 | Zeri | +0.85 | +1.00 | +1.00 | +1.00 | +0.06 | +1.00 | +0.74 |
| 6 | Fiora | +0.84 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.95 |
| 7 | Jayce | +0.83 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | +0.53 |
| 8 | Poppy | +0.83 | +1.00 | +1.00 | +1.00 | +0.12 | +1.00 | +0.25 |
| 9 | Jarvan IV | +0.83 | +1.00 | +1.00 | +1.00 | +0.05 | +1.00 | +0.42 |
| 10 | Camille | +0.83 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.64 |
| 11 | Jax | +0.83 | +1.00 | +1.00 | +1.00 | +0.03 | +1.00 | +0.43 |
| 12 | Gwen | +0.82 | +1.00 | +1.00 | +1.00 | +0.09 | +1.00 | +0.18 |
| 13 | Lillia | +0.82 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | +0.33 |
| 14 | Fizz | +0.82 | +1.00 | +1.00 | +1.00 | +0.05 | +1.00 | +0.24 |
| 15 | Garen | +0.82 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | +0.37 |
| 16 | Yorick | +0.82 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | +0.58 |
| 17 | Rammus | +0.82 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | +0.38 |
| 18 | Diana | +0.82 | +1.00 | +1.00 | +1.00 | +0.09 | +1.00 | +0.05 |
| 19 | Kled | +0.82 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | +0.29 |
| 20 | Kassadin | +0.82 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | +0.36 |
| 21 | Sylas | +0.82 | +1.00 | +1.00 | +1.00 | +0.10 | +1.00 | −0.01 |
| 22 | Shyvana | +0.81 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | +0.32 |
| 23 | Yasuo | +0.81 | +1.00 | +1.00 | +1.00 | +0.03 | +1.00 | +0.16 |
| 24 | Lee Sin | +0.81 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | +0.22 |
| 25 | Pantheon | +0.81 | +1.00 | +1.00 | +1.00 | +0.02 | +1.00 | +0.18 |
| 26 | Naafiri | +0.81 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | +0.11 |
| 27 | Renekton | +0.81 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | +0.19 |
| 28 | Rumble | +0.81 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | +0.38 |
| 29 | Malphite | +0.81 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.29 |
| 30 | Mordekaiser | +0.81 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.26 |
| 31 | Irelia | +0.81 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | +0.14 |
| 32 | Udyr | +0.81 | +1.00 | +1.00 | +1.00 | −0.10 | +1.00 | +0.47 |
| 33 | Nocturne | +0.81 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | +0.34 |
| 34 | Wukong | +0.81 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | +0.32 |
| 35 | Azir | +0.80 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | +0.15 |
| 36 | Volibear | +0.80 | +0.99 | +1.00 | +0.99 | −0.05 | +1.00 | +0.28 |
| 37 | Zaahen | +0.80 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.16 |
| 38 | Corki | +0.80 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | +0.04 |
| 39 | Sion | +0.80 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | +0.29 |
| 40 | Lulu | +0.80 | +1.00 | +1.00 | +1.00 | +0.03 | +1.00 | −0.01 |
| 41 | Tryndamere | +0.80 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.14 |
| 42 | Dr. Mundo | +0.80 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.17 |
| 43 | Gangplank | +0.80 | +1.00 | +1.00 | +1.00 | +0.02 | +1.00 | −0.00 |
| 44 | Yone | +0.80 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.13 |
| 45 | Kayn | +0.80 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | +0.09 |
| 46 | Braum | +0.80 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | +0.16 |
| 47 | Warwick | +0.80 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | +0.17 |
| 48 | Aphelios | +0.80 | +1.00 | +1.00 | +1.00 | +0.00 | +1.00 | −0.02 |
| 49 | Trundle | +0.80 | +1.00 | +1.00 | +1.00 | −0.21 | +1.00 | +0.61 |
| 50 | Kayle | +0.80 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | −0.06 |
| 51 | Vi | +0.80 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.06 |
| 52 | Darius | +0.80 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | +0.06 |
| 53 | Xin Zhao | +0.80 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.02 |
| 54 | Jhin | +0.80 | +0.98 | +1.00 | +1.00 | +0.02 | +1.00 | −0.06 |
| 55 | Sett | +0.79 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | +0.16 |
| 56 | Orianna | +0.79 | +1.00 | +1.00 | +1.00 | +0.01 | – | +0.24 |
| 57 | Graves | +0.79 | +1.00 | +1.00 | +1.00 | +0.07 | – | +0.03 |
| 58 | Illaoi | +0.79 | +1.00 | +1.00 | +0.97 | −0.04 | +1.00 | +0.01 |
| 59 | Cho'Gath | +0.79 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | −0.03 |
| 60 | Kog'Maw | +0.79 | +1.00 | +1.00 | +1.00 | +0.00 | – | +0.18 |
| 61 | Shaco | +0.79 | +1.00 | +1.00 | +1.00 | −0.10 | +1.00 | +0.03 |
| 62 | Nasus | +0.79 | +1.00 | +1.00 | +1.00 | −0.15 | +1.00 | +0.14 |
| 63 | Twisted Fate | +0.78 | +1.00 | +1.00 | +1.00 | +0.04 | – | −0.04 |
| 64 | Samira | +0.78 | +1.00 | +1.00 | +1.00 | +0.02 | – | +0.01 |
| 65 | Olaf | +0.78 | +1.00 | +1.00 | +1.00 | −0.12 | +1.00 | −0.08 |
| 66 | Heimerdinger | +0.78 | +0.88 | +1.00 | +1.00 | +0.05 | +1.00 | −0.01 |
| 67 | Kalista | +0.78 | +1.00 | +1.00 | +1.00 | −0.02 | – | +0.00 |
| 68 | Gnar | +0.77 | +1.00 | +1.00 | +1.00 | +0.01 | +0.68 | +0.02 |
| 69 | Quinn | +0.77 | +1.00 | +1.00 | +1.00 | −0.04 | – | −0.10 |
| 70 | Bel'Veth | +0.76 | +1.00 | +1.00 | +1.00 | −0.20 | +1.00 | −0.16 |
| 71 | Rell | +0.75 | +1.00 | +1.00 | +1.00 | +0.12 | +0.30 | +0.06 |
| 72 | Kennen | +0.72 | +1.00 | +1.00 | +0.90 | +0.06 | +0.22 | +0.18 |
| 73 | Ziggs | +0.72 | +1.00 | +1.00 | +1.00 | +0.12 | +0.00 | +0.05 |
| 74 | Aurora | +0.70 | +1.00 | +1.00 | +0.53 | −0.05 | +1.00 | +0.11 |
| 75 | Elise | +0.69 | +1.00 | +1.00 | +1.00 | −0.02 | −0.07 | −0.04 |
| 76 | Zed | +0.66 | +0.50 | +1.00 | +1.00 | −0.19 | +1.00 | +0.32 |
| 77 | Yunara | +0.66 | +0.50 | +1.00 | +0.93 | −0.03 | +1.00 | −0.02 |
| 78 | Aatrox | +0.65 | +0.53 | +1.00 | +1.00 | −0.13 | +1.00 | −0.21 |
| 79 | Ryze | +0.65 | +0.79 | +0.89 | +0.98 | −0.03 | +0.40 | −0.03 |
| 80 | Maokai | +0.64 | +1.00 | +0.35 | +1.00 | −0.02 | +1.00 | +0.20 |
| 81 | Skarner | +0.64 | +1.00 | +0.26 | +1.00 | +0.11 | +1.00 | +0.08 |
| 82 | Hwei | +0.63 | +0.68 | +0.92 | +1.00 | −0.04 | +0.32 | −0.00 |
| 83 | Rek'Sai | +0.63 | +0.36 | +1.00 | +1.00 | −0.10 | +1.00 | +0.02 |
| 84 | Akali | +0.62 | +0.71 | +0.75 | +0.92 | −0.06 | +0.75 | +0.12 |
| 85 | Ezreal | +0.61 | +0.55 | +0.66 | +1.00 | +0.02 | +1.00 | +0.02 |
| 86 | Briar | +0.60 | +0.00 | +1.00 | +1.00 | +0.24 | +1.00 | +0.19 |
| 87 | Smolder | +0.56 | +1.00 | +0.00 | +1.00 | +0.05 | +1.00 | +0.09 |
| 88 | Teemo | +0.55 | +1.00 | +1.00 | +0.00 | +0.02 | – | −0.09 |
| 89 | Amumu | +0.55 | +0.00 | +0.97 | +1.00 | −0.00 | +1.00 | +0.14 |
| 90 | Riven | +0.55 | +1.00 | +0.00 | +1.00 | −0.11 | +1.00 | +0.26 |
| 91 | Ekko | +0.54 | +1.00 | +0.10 | +1.00 | −0.18 | +1.00 | −0.11 |
| 92 | Vel'Koz | +0.54 | +0.90 | +0.20 | +0.96 | +0.11 | – | +0.07 |
| 93 | Varus | +0.54 | +0.00 | +1.00 | +1.00 | −0.01 | +0.88 | +0.07 |
| 94 | Xayah | +0.52 | +1.00 | +0.00 | +1.00 | +0.02 | – | +0.35 |
| 95 | Twitch | +0.51 | +1.00 | +1.00 | +0.00 | +0.05 | +0.00 | +0.03 |
| 96 | Kindred | +0.51 | +0.03 | +1.00 | +1.00 | +0.01 | – | −0.04 |
| 97 | Miss Fortune | +0.51 | +1.00 | +1.00 | +0.00 | +0.01 | +0.00 | +0.09 |
| 98 | Ivern | +0.50 | +0.00 | +1.00 | +1.00 | −0.03 | – | −0.01 |
| 99 | Neeko | +0.48 | +0.19 | +0.50 | +1.00 | +0.04 | +1.00 | −0.01 |
| 100 | Ashe | +0.47 | +0.00 | +0.72 | +0.96 | +0.02 | +1.00 | −0.07 |
| 101 | Urgot | +0.41 | +0.18 | +0.19 | +1.00 | +0.05 | +1.00 | +0.11 |
| 102 | Shen | +0.39 | +0.32 | +0.26 | +0.62 | +0.10 | +1.00 | +0.18 |
| 103 | Nilah | +0.39 | +1.00 | +0.00 | +0.50 | +0.15 | +0.00 | +0.37 |
| 104 | Taric | +0.37 | +0.45 | +0.50 | +0.42 | −0.01 | +0.47 | +0.06 |
| 105 | Aurelion Sol | +0.37 | +1.00 | +0.20 | +0.19 | +0.18 | +0.00 | +0.02 |
| 106 | Swain | +0.36 | +0.46 | +0.48 | +0.43 | +0.03 | – | +0.01 |
| 107 | Rakan | +0.35 | +0.40 | +0.39 | +0.47 | +0.03 | +0.45 | +0.20 |
| 108 | Zac | +0.34 | +0.47 | +0.38 | +0.44 | +0.08 | +0.36 | −0.06 |
| 109 | Gragas | +0.34 | +0.00 | +0.34 | +1.00 | +0.06 | +0.36 | +0.15 |
| 110 | Jinx | +0.33 | +1.00 | +0.06 | +0.17 | +0.01 | – | −0.01 |
| 111 | Nautilus | +0.31 | +0.42 | +0.37 | +0.36 | +0.07 | +0.31 | −0.02 |
| 112 | Draven | +0.31 | +0.18 | +0.19 | +1.00 | −0.03 | +0.22 | −0.07 |
| 113 | Galio | +0.29 | +0.32 | +0.34 | +0.36 | +0.10 | +0.33 | +0.13 |
| 114 | Tristana | +0.28 | +1.00 | +0.00 | +0.00 | +0.10 | +0.00 | +0.36 |
| 115 | Lucian | +0.27 | +0.00 | +1.00 | +0.00 | −0.10 | – | +0.20 |
| 116 | Sona | +0.27 | +0.31 | +0.40 | +0.32 | −0.01 | +0.25 | +0.09 |
| 117 | Karma | +0.27 | +0.19 | +0.08 | +0.87 | −0.03 | – | +0.06 |
| 118 | Ornn | +0.25 | +0.24 | +0.25 | +0.24 | −0.04 | +0.81 | +0.00 |
| 119 | Singed | +0.24 | +0.28 | +0.35 | +0.24 | −0.03 | +0.30 | +0.16 |
| 120 | Viego | +0.24 | +0.50 | +0.04 | +0.00 | −0.16 | +1.00 | +0.48 |
| 121 | Caitlyn | +0.24 | +0.03 | +0.92 | +0.00 | −0.02 | +0.01 | −0.01 |
| 122 | Locke | +0.23 | +0.00 | +0.93 | +0.00 | −0.03 | +0.00 | +0.10 |
| 123 | Nunu & Willump | +0.23 | +0.27 | +0.27 | +0.26 | +0.10 | +0.13 | +0.23 |
| 124 | Janna | +0.23 | +0.23 | +0.30 | +0.34 | +0.03 | +0.20 | +0.01 |
| 125 | Leona | +0.23 | +0.18 | +0.20 | +0.22 | −0.05 | +0.93 | +0.04 |
| 126 | Tahm Kench | +0.22 | +0.00 | +0.36 | +0.36 | +0.14 | +0.35 | +0.07 |
| 127 | Alistar | +0.20 | +0.25 | +0.30 | +0.25 | −0.06 | +0.29 | −0.09 |
| 128 | Fiddlesticks | +0.20 | +0.28 | +0.22 | +0.30 | −0.06 | – | +0.11 |
| 129 | Senna | +0.20 | +0.25 | +0.33 | +0.14 | +0.02 | +0.27 | −0.03 |
| 130 | Annie | +0.20 | +0.24 | +0.25 | +0.23 | +0.01 | +0.25 | +0.10 |
| 131 | Sejuani | +0.20 | +0.23 | +0.20 | +0.23 | +0.02 | +0.23 | +0.35 |
| 132 | Milio | +0.19 | +0.28 | +0.36 | +0.05 | −0.02 | – | −0.01 |
| 133 | Nidalee | +0.18 | +0.24 | +0.27 | +0.27 | −0.08 | – | −0.12 |
| 134 | Zoe | +0.18 | +0.25 | +0.19 | +0.21 | +0.02 | +0.25 | +0.06 |
| 135 | Ahri | +0.17 | +0.27 | +0.18 | +0.21 | −0.05 | +0.17 | +0.07 |
| 136 | Soraka | +0.16 | +0.22 | +0.23 | +0.23 | −0.02 | +0.15 | −0.14 |
| 137 | Lux | +0.16 | +0.22 | +0.20 | +0.21 | +0.02 | +0.10 | +0.03 |
| 138 | Mel | +0.16 | +0.17 | +0.22 | +0.22 | −0.02 | +0.21 | +0.03 |
| 139 | Talon | +0.16 | +0.50 | +0.00 | +0.00 | −0.13 | +0.50 | +0.05 |
| 140 | Brand | +0.16 | +0.22 | +0.22 | +0.14 | +0.00 | +0.19 | −0.05 |
| 141 | Nami | +0.15 | +0.18 | +0.19 | +0.23 | −0.01 | +0.13 | −0.02 |
| 142 | Akshan | +0.14 | +0.21 | +0.17 | +0.16 | −0.03 | – | +0.10 |
| 143 | Xerath | +0.13 | +0.13 | +0.17 | +0.18 | +0.02 | – | +0.14 |
| 144 | Viktor | +0.13 | +0.17 | +0.17 | +0.14 | +0.02 | – | +0.08 |
| 145 | Cassiopeia | +0.13 | +0.19 | +0.15 | +0.17 | +0.00 | +0.13 | −0.07 |
| 146 | Kha'Zix | +0.12 | +0.21 | +0.14 | +0.12 | −0.07 | +0.17 | +0.15 |
| 147 | Blitzcrank | +0.12 | +0.15 | +0.16 | +0.15 | −0.03 | +0.15 | −0.01 |
| 148 | Qiyana | +0.12 | +0.15 | +0.12 | +0.18 | +0.00 | +0.09 | +0.09 |
| 149 | Lissandra | +0.11 | +0.15 | +0.15 | +0.15 | −0.12 | +0.15 | +0.22 |
| 150 | Vex | +0.10 | +0.16 | +0.09 | +0.13 | −0.06 | +0.12 | +0.13 |
| 151 | Seraphine | +0.10 | +0.17 | +0.14 | +0.08 | −0.03 | – | +0.01 |
| 152 | Anivia | +0.09 | +0.12 | +0.16 | +0.10 | −0.10 | +0.06 | +0.16 |
| 153 | Kai'Sa | +0.09 | +0.00 | +0.33 | +0.00 | −0.03 | – | −0.03 |
| 154 | Syndra | +0.08 | +0.10 | +0.11 | +0.15 | +0.00 | +0.02 | −0.01 |
| 155 | Morgana | +0.08 | +0.00 | +0.09 | +0.18 | +0.06 | – | +0.05 |
| 156 | Bard | +0.07 | +0.15 | +0.13 | +0.06 | −0.10 | – | −0.04 |
| 157 | Zilean | +0.07 | +0.07 | +0.10 | +0.09 | −0.05 | +0.14 | +0.01 |
| 158 | Katarina | +0.06 | +0.06 | +0.16 | +0.06 | −0.12 | +0.06 | +0.13 |
| 159 | Taliyah | +0.05 | +0.07 | +0.06 | +0.03 | +0.04 | – | +0.09 |
| 160 | LeBlanc | +0.04 | +0.01 | +0.08 | +0.03 | +0.01 | – | +0.01 |
| 161 | Veigar | +0.03 | +0.03 | +0.06 | +0.06 | +0.01 | +0.04 | −0.09 |
| 162 | Evelynn | +0.03 | +0.06 | +0.00 | +0.02 | −0.00 | +0.08 | +0.07 |
| 163 | Zyra | +0.02 | +0.04 | +0.01 | +0.07 | −0.05 | +0.05 | +0.01 |
| 164 | Sivir | +0.02 | +0.00 | +0.03 | +0.07 | −0.04 | – | −0.01 |
| 165 | Renata Glasc | +0.01 | +0.00 | +0.06 | +0.03 | +0.01 | −0.08 | −0.06 |
| 166 | Vladimir | +0.00 | +0.01 | +0.03 | +0.04 | −0.09 | – | −0.04 |
| 167 | Hecarim | +0.00 | +0.00 | +0.00 | +0.00 | −0.07 | +0.00 | +0.28 |
| 168 | Ambessa | −0.00 | +0.00 | +0.00 | +0.00 | −0.07 | +0.00 | +0.17 |
| 169 | Pyke | −0.28 | +0.00 | −1.00 | +0.00 | −0.21 | +0.00 | +0.01 |
| 170 | Yuumi | −0.55 | −1.00 | −1.00 | +0.01 | −0.02 | – | +0.15 |
| 171 | Malzahar | −0.55 | −1.00 | −1.00 | +0.03 | +0.01 | – | −0.00 |
| 172 | Thresh | −0.80 | −1.00 | −1.00 | −1.00 | −0.14 | – | +0.07 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Karthus's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Karthus's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Karthus` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Rell (net +1.29)

- **0.28** interrupt: Ferromancy: Crash Down's airborne interrupts Karthus's Requiem (normal channel). Ferromancy: Crash Down must land during the channel. (Rell W Ferromancy: Crash Down → Karthus R Requiem)
- **0.28** interrupt: Ferromancy: Mount Up's airborne interrupts Karthus's Requiem (normal channel). Ferromancy: Mount Up must land during the channel. (Rell W Ferromancy: Mount Up → Karthus R Requiem)
- **0.28** interrupt: Full Tilt's stun interrupts Karthus's Requiem (normal channel). Full Tilt must land during the channel. (Rell E Full Tilt → Karthus R Requiem)
- Watch out: Karthus's basic attacks reach 275 units farther than Rell's (450 vs 175 attack range).

#### 2. Taliyah (net +0.94)

- **0.28** interrupt: Seismic Shove's airborne interrupts Karthus's Requiem (normal channel). Seismic Shove must land during the channel. (Taliyah W Seismic Shove → Karthus R Requiem)
- **0.28** interrupt: Unraveled Earth's stun interrupts Karthus's Requiem (normal channel). Unraveled Earth must land during the channel. (Taliyah E Unraveled Earth → Karthus R Requiem)
- **0.28** interrupt: Weaver's Wall's airborne interrupts Karthus's Requiem (normal channel). Weaver's Wall must land during the channel. (Taliyah R Weaver's Wall → Karthus R Requiem)

#### 3. Camille (net +0.87)

- **0.55** untargetable: The Hextech Ultimatum makes Camille untargetable, dodging Karthus's Requiem. Untargetable for 0.5 s; Requiem takes 0.25 s to land, enough to react. (Camille R The Hextech Ultimatum → Karthus R Requiem)
- **0.28** interrupt: The Hextech Ultimatum's airborne interrupts Karthus's Requiem (normal channel). The Hextech Ultimatum must land during the channel. (Camille R The Hextech Ultimatum → Karthus R Requiem)
- **0.28** interrupt: Wall Dive's airborne interrupts Karthus's Requiem (normal channel). Wall Dive must land during the channel. (Camille E Wall Dive → Karthus R Requiem)
- Watch out: Karthus's basic attacks reach 325 units farther than Camille's (450 vs 125 attack range).

#### 4. Kayle (net +0.87)

- **0.55** invulnerable: Divine Judgment makes Kayle invulnerable to Karthus's Requiem. Invulnerable for 2.5 s, long enough to use ahead of Requiem. (Kayle R Divine Judgment → Karthus R Requiem)
- **0.32** range: Kayle's basic attacks reach 175 units farther than Karthus's (625 vs 450 attack range). Karthus has no dash or blink to close the gap. (Kayle basic attacks → Karthus basic attacks)

#### 5. Lulu (net +0.85)

- **0.28** interrupt: Whimsy's polymorph interrupts Karthus's Requiem (normal channel). Whimsy must land during the channel. (Lulu W Whimsy → Karthus R Requiem)
- **0.28** interrupt: Wild Growth's airborne interrupts Karthus's Requiem (normal channel). Wild Growth must land during the channel. (Lulu R Wild Growth → Karthus R Requiem)
- **0.22** disarm: Whimsy disarms Karthus for 2 s: no basic attacks. Disarm for 2 s on a 18 s cooldown. (Lulu W Whimsy → Karthus basic attacks)

#### 6. Xin Zhao (net +0.81)

- **0.55** invulnerable: Crescent Guard makes Xin Zhao invulnerable to Karthus's Requiem. Invulnerable for 4 s, long enough to use ahead of Requiem. Only invulnerable to champions a certain distance away. (Xin Zhao R Crescent Guard → Karthus R Requiem)
- **0.28** interrupt: Crescent Guard's airborne interrupts Karthus's Requiem (normal channel). Crescent Guard must land during the channel. (Xin Zhao R Crescent Guard → Karthus R Requiem)
- **0.28** interrupt: Three Talon Strike's airborne interrupts Karthus's Requiem (normal channel). Three Talon Strike must land during the channel. (Xin Zhao Q Three Talon Strike → Karthus R Requiem)
- Watch out: Karthus's basic attacks reach 275 units farther than Xin Zhao's (450 vs 175 attack range).

#### 7. Lissandra (net +0.80)

- **0.55** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Karthus's Requiem. Untargetable for 2.5 s, long enough to use ahead of Requiem. (Lissandra R Frozen Tomb → Karthus R Requiem)
- **0.28** interrupt: Frozen Tomb's stun interrupts Karthus's Requiem (normal channel). Frozen Tomb must land during the channel. (Lissandra R Frozen Tomb → Karthus R Requiem)
- **0.11** range: Lissandra's basic attacks reach 100 units farther than Karthus's (550 vs 450 attack range). Karthus has no dash or blink to close the gap. (Lissandra basic attacks → Karthus basic attacks)

#### 8. K'Sante (net +0.75)

- **0.28** interrupt: All Out's airborne interrupts Karthus's Requiem (normal channel). All Out must land during the channel. (K'Sante R All Out → Karthus R Requiem)
- **0.28** interrupt: Ntofo Strikes's airborne interrupts Karthus's Requiem (normal channel). Ntofo Strikes must land during the channel. (K'Sante Q Ntofo Strikes → Karthus R Requiem)
- **0.28** interrupt: Path Maker's airborne interrupts Karthus's Requiem (normal channel). Path Maker must land during the channel. (K'Sante W Path Maker → Karthus R Requiem)
- Watch out: Karthus's basic attacks reach 300 units farther than K'Sante's (450 vs 150 attack range).

#### 9. Fizz (net +0.75)

- **0.55** untargetable: Playful makes Fizz untargetable, dodging Karthus's Requiem. Untargetable for 0.75 s; Requiem takes 0.25 s to land, enough to react. (Fizz E Playful → Karthus R Requiem)
- **0.28** interrupt: Chum the Waters's airborne interrupts Karthus's Requiem (normal channel). Chum the Waters must land during the channel. (Fizz R Chum the Waters → Karthus R Requiem)
- Watch out: Karthus's basic attacks reach 275 units farther than Fizz's (450 vs 175 attack range).

#### 10. Renata Glasc (net +0.75)

- **0.28** interrupt: Handshake's airborne interrupts Karthus's Requiem (normal channel). Handshake must land during the channel. (Renata Glasc Q Handshake → Karthus R Requiem)
- **0.28** interrupt: Hostile Takeover's berserk interrupts Karthus's Requiem (normal channel). Hostile Takeover must land during the channel. (Renata Glasc R Hostile Takeover → Karthus R Requiem)
- **0.19** range: Renata Glasc's basic attacks reach 100 units farther than Karthus's (550 vs 450 attack range). Karthus has no dash or blink to close the gap. (Renata Glasc basic attacks → Karthus basic attacks)

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Rell | +1.29 | 1.40 | 0.11 |  |
| 2 | Taliyah | +0.94 | 0.94 | 0.00 |  |
| 3 | Camille | +0.87 | 0.97 | 0.10 |  |
| 4 | Kayle | +0.87 | 0.87 | 0.00 |  |
| 5 | Lulu | +0.85 | 0.85 | 0.00 |  |
| 6 | Xin Zhao | +0.81 | 0.97 | 0.16 |  |
| 7 | Lissandra | +0.80 | 0.80 | 0.00 |  |
| 8 | K'Sante | +0.75 | 0.84 | 0.09 |  |
| 9 | Fizz | +0.75 | 0.83 | 0.08 |  |
| 10 | Renata Glasc | +0.75 | 0.75 | 0.00 |  |
| 11 | Anivia | +0.74 | 0.74 | 0.00 |  |
| 12 | Janna | +0.74 | 0.74 | 0.00 |  |
| 13 | Tristana | +0.73 | 0.73 | 0.00 |  |
| 14 | Galio | +0.72 | 0.84 | 0.12 |  |
| 15 | Kayn | +0.72 | 0.83 | 0.11 |  |
| 16 | Rek'Sai | +0.72 | 0.83 | 0.11 |  |
| 17 | Yasuo | +0.71 | 0.82 | 0.11 |  |
| 18 | Heimerdinger | +0.71 | 0.71 | 0.00 |  |
| 19 | Braum | +0.70 | 0.89 | 0.19 |  |
| 20 | Evelynn | +0.70 | 0.83 | 0.13 |  |
| 21 | Shaco | +0.70 | 0.83 | 0.13 |  |
| 22 | Aurora | +0.69 | 0.69 | 0.00 |  |
| 23 | Bard | +0.69 | 0.69 | 0.00 |  |
| 24 | Xayah | +0.69 | 0.69 | 0.00 |  |
| 25 | Tahm Kench | +0.68 | 0.84 | 0.16 |  |
| 26 | Zac | +0.68 | 0.84 | 0.16 |  |
| 27 | Viktor | +0.68 | 0.68 | 0.00 |  |
| 28 | Aurelion Sol | +0.67 | 0.67 | 0.00 |  |
| 29 | Nami | +0.67 | 0.67 | 0.00 |  |
| 30 | Seraphine | +0.67 | 0.67 | 0.00 |  |
| 31 | Sejuani | +0.66 | 0.84 | 0.18 |  |
| 32 | Maokai | +0.64 | 0.83 | 0.19 |  |
| 33 | Nocturne | +0.64 | 0.83 | 0.19 |  |
| 34 | Malzahar | +0.62 | 0.62 | 0.00 |  |
| 35 | Rammus | +0.61 | 0.80 | 0.19 |  |
| 36 | Fiddlesticks | +0.56 | 0.56 | 0.00 |  |
| 37 | Gnar | +0.56 | 0.56 | 0.00 |  |
| 38 | Thresh | +0.56 | 0.56 | 0.00 |  |
| 39 | Ashe | +0.55 | 0.55 | 0.00 |  |
| 40 | Sivir | +0.55 | 0.55 | 0.00 |  |
| 41 | Vladimir | +0.55 | 0.55 | 0.00 |  |
| 42 | Yuumi | +0.55 | 0.55 | 0.00 |  |
| 43 | Kled | +0.53 | 0.59 | 0.06 |  |
| 44 | Zaahen | +0.51 | 0.62 | 0.11 |  |
| 45 | Rakan | +0.50 | 0.56 | 0.06 |  |
| 46 | Urgot | +0.50 | 0.56 | 0.06 |  |
| 47 | Viego | +0.49 | 0.56 | 0.07 |  |
| 48 | Sona | +0.49 | 0.49 | 0.00 |  |
| 49 | Vayne | +0.49 | 0.49 | 0.00 |  |
| 50 | Yone | +0.48 | 0.56 | 0.08 |  |
| 51 | Milio | +0.48 | 0.48 | 0.00 |  |
| 52 | Master Yi | +0.47 | 0.63 | 0.16 |  |
| 53 | Annie | +0.47 | 0.47 | 0.00 |  |
| 54 | Warwick | +0.46 | 0.59 | 0.13 |  |
| 55 | Draven | +0.46 | 0.46 | 0.00 |  |
| 56 | Blitzcrank | +0.45 | 0.84 | 0.39 |  |
| 57 | Ornn | +0.45 | 0.56 | 0.11 |  |
| 58 | Pyke | +0.44 | 0.56 | 0.12 |  |
| 59 | Pantheon | +0.44 | 0.55 | 0.11 |  |
| 60 | Elise | +0.44 | 0.44 | 0.00 |  |
| 61 | Twisted Fate | +0.44 | 0.44 | 0.00 |  |
| 62 | Zilean | +0.44 | 0.44 | 0.00 |  |
| 63 | Zoe | +0.44 | 0.44 | 0.00 |  |
| 64 | Riven | +0.43 | 0.56 | 0.13 |  |
| 65 | Vi | +0.43 | 0.56 | 0.13 |  |
| 66 | Zyra | +0.43 | 0.43 | 0.00 |  |
| 67 | Alistar | +0.42 | 0.61 | 0.19 |  |
| 68 | Zed | +0.42 | 0.55 | 0.13 |  |
| 69 | Kalista | +0.42 | 0.42 | 0.00 |  |
| 70 | Kennen | +0.42 | 0.42 | 0.00 |  |
| 71 | Quinn | +0.42 | 0.42 | 0.00 |  |
| 72 | Azir | +0.41 | 0.41 | 0.00 |  |
| 73 | Soraka | +0.41 | 0.41 | 0.00 |  |
| 74 | Vex | +0.41 | 0.41 | 0.00 |  |
| 75 | Ziggs | +0.41 | 0.41 | 0.00 |  |
| 76 | Fiora | +0.40 | 0.58 | 0.18 |  |
| 77 | Veigar | +0.40 | 0.40 | 0.00 |  |
| 78 | Shen | +0.39 | 0.52 | 0.13 |  |
| 79 | Ahri | +0.39 | 0.39 | 0.00 |  |
| 80 | Brand | +0.39 | 0.39 | 0.00 |  |
| 81 | Cassiopeia | +0.39 | 0.39 | 0.00 |  |
| 82 | Hwei | +0.39 | 0.39 | 0.00 |  |
| 83 | Neeko | +0.39 | 0.39 | 0.00 |  |
| 84 | Syndra | +0.39 | 0.39 | 0.00 |  |
| 85 | Orianna | +0.38 | 0.38 | 0.00 |  |
| 86 | Vel'Koz | +0.38 | 0.38 | 0.00 |  |
| 87 | Xerath | +0.38 | 0.38 | 0.00 |  |
| 88 | Amumu | +0.37 | 0.56 | 0.19 |  |
| 89 | Gragas | +0.37 | 0.56 | 0.19 |  |
| 90 | Leona | +0.37 | 0.56 | 0.19 |  |
| 91 | Sett | +0.37 | 0.56 | 0.19 |  |
| 92 | Gwen | +0.37 | 0.55 | 0.18 |  |
| 93 | Nilah | +0.37 | 0.50 | 0.13 |  |
| 94 | Caitlyn | +0.36 | 0.36 | 0.00 |  |
| 95 | Swain | +0.36 | 0.36 | 0.00 |  |
| 96 | Mel | +0.32 | 0.32 | 0.00 |  |
| 97 | Teemo | +0.31 | 0.31 | 0.00 |  |
| 98 | Jayce | +0.28 | 0.28 | 0.00 |  |
| 99 | Sion | +0.26 | 0.59 | 0.33 |  |
| 100 | Malphite | +0.25 | 0.44 | 0.19 |  |
| 101 | Aphelios | +0.24 | 0.24 | 0.00 |  |
| 102 | Senna | +0.24 | 0.24 | 0.00 |  |
| 103 | Jax | +0.22 | 0.41 | 0.19 |  |
| 104 | Yunara | +0.22 | 0.22 | 0.00 |  |
| 105 | Zeri | +0.22 | 0.22 | 0.00 |  |
| 106 | Lillia | +0.21 | 0.28 | 0.07 |  |
| 107 | Twitch | +0.21 | 0.21 | 0.00 |  |
| 108 | Jarvan IV | +0.20 | 0.28 | 0.08 |  |
| 109 | Sylas | +0.20 | 0.28 | 0.08 |  |
| 110 | Samira | +0.20 | 0.20 | 0.00 |  |
| 111 | Briar | +0.18 | 0.28 | 0.10 |  |
| 112 | Cho'Gath | +0.17 | 0.56 | 0.39 |  |
| 113 | Hecarim | +0.17 | 0.28 | 0.11 |  |
| 114 | Wukong | +0.17 | 0.28 | 0.11 |  |
| 115 | Varus | +0.17 | 0.17 | 0.00 |  |
| 116 | Bel'Veth | +0.16 | 0.28 | 0.12 |  |
| 117 | Qiyana | +0.16 | 0.28 | 0.12 |  |
| 118 | Volibear | +0.16 | 0.28 | 0.12 |  |
| 119 | Corki | +0.16 | 0.16 | 0.00 |  |
| 120 | Ezreal | +0.16 | 0.16 | 0.00 |  |
| 121 | Miss Fortune | +0.16 | 0.16 | 0.00 |  |
| 122 | Smolder | +0.16 | 0.16 | 0.00 |  |
| 123 | Udyr | +0.15 | 0.34 | 0.19 |  |
| 124 | Ambessa | +0.15 | 0.28 | 0.13 |  |
| 125 | Lee Sin | +0.15 | 0.28 | 0.13 |  |
| 126 | Kai'Sa | +0.14 | 0.14 | 0.00 |  |
| 127 | Lux | +0.14 | 0.14 | 0.00 |  |
| 128 | Irelia | +0.13 | 0.28 | 0.15 |  |
| 129 | Jhin | +0.13 | 0.13 | 0.00 |  |
| 130 | Aatrox | +0.12 | 0.28 | 0.16 |  |
| 131 | Nautilus | +0.12 | 0.28 | 0.16 |  |
| 132 | Ryze | +0.12 | 0.12 | 0.00 |  |
| 133 | Jinx | +0.11 | 0.11 | 0.00 |  |
| 134 | Morgana | +0.11 | 0.11 | 0.00 |  |
| 135 | Nidalee | +0.11 | 0.11 | 0.00 |  |
| 136 | Diana | +0.10 | 0.28 | 0.18 |  |
| 137 | Kassadin | +0.10 | 0.28 | 0.18 |  |
| 138 | Shyvana | +0.10 | 0.28 | 0.18 |  |
| 139 | Poppy | +0.09 | 0.28 | 0.19 |  |
| 140 | Renekton | +0.09 | 0.28 | 0.19 |  |
| 141 | Karma | +0.08 | 0.08 | 0.00 |  |
| 142 | LeBlanc | +0.08 | 0.08 | 0.00 |  |
| 143 | Garen | +0.03 | 0.36 | 0.33 |  |
| 144 | Mordekaiser | +0.01 | 0.34 | 0.33 |  |
| 145 | Akshan | 0.00 | 0.00 | 0.00 |  |
| 146 | Graves | 0.00 | 0.00 | 0.00 |  |
| 147 | Ivern | 0.00 | 0.00 | 0.00 |  |
| 148 | Kindred | 0.00 | 0.00 | 0.00 |  |
| 149 | Kog'Maw | 0.00 | 0.00 | 0.00 |  |
| 150 | Lucian | 0.00 | 0.00 | 0.00 |  |
| 151 | Skarner | -0.02 | 0.34 | 0.36 |  |
| 152 | Nunu & Willump | -0.04 | 0.35 | 0.39 |  |
| 153 | Darius | -0.05 | 0.28 | 0.33 |  |
| 154 | Trundle | -0.05 | 0.28 | 0.33 |  |
| 155 | Yorick | -0.05 | 0.28 | 0.33 |  |
| 156 | Taric | -0.08 | 0.28 | 0.36 |  |
| 157 | Naafiri | -0.10 | 0.00 | 0.10 |  |
| 158 | Singed | -0.11 | 0.28 | 0.39 |  |
| 159 | Akali | -0.13 | 0.00 | 0.13 |  |
| 160 | Ekko | -0.13 | 0.00 | 0.13 |  |
| 161 | Talon | -0.13 | 0.00 | 0.13 |  |
| 162 | Nasus | -0.15 | 0.24 | 0.39 |  |
| 163 | Tryndamere | -0.16 | 0.00 | 0.16 |  |
| 164 | Illaoi | -0.19 | 0.00 | 0.19 |  |
| 165 | Katarina | -0.19 | 0.00 | 0.19 |  |
| 166 | Kha'Zix | -0.19 | 0.00 | 0.19 |  |
| 167 | Locke | -0.19 | 0.00 | 0.19 |  |
| 168 | Gangplank | -0.30 | 0.09 | 0.39 |  |
| 169 | Rengar | -0.30 | 0.09 | 0.39 |  |
| 170 | Olaf | -0.33 | 0.06 | 0.39 |  |
| 171 | Dr. Mundo | -0.39 | 0.00 | 0.39 |  |
| 172 | Rumble | -0.39 | 0.00 | 0.39 |  |

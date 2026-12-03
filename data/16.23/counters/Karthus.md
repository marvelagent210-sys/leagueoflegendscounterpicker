# Counters to Karthus (patch 26.23)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Karthus: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Karthus wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Karthus --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Rengar | +0.88 | +1.00 | +1.00 | +1.00 | +0.41 | +1.00 | +0.30 |
| 2 | Vayne | +0.85 | +1.00 | +1.00 | +1.00 | +0.03 | +1.00 | +0.99 |
| 3 | K'Sante | +0.85 | +1.00 | +1.00 | +1.00 | +0.03 | +1.00 | +0.97 |
| 4 | Jayce | +0.85 | +1.00 | +1.00 | +1.00 | +0.16 | +1.00 | +0.53 |
| 5 | Master Yi | +0.85 | +1.00 | +1.00 | +1.00 | +0.06 | +1.00 | +0.78 |
| 6 | Zeri | +0.84 | +1.00 | +1.00 | +1.00 | +0.05 | +1.00 | +0.74 |
| 7 | Fiora | +0.84 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | +0.94 |
| 8 | Aurelion Sol | +0.84 | +1.00 | +1.00 | +1.00 | +0.22 | +1.00 | +0.05 |
| 9 | Yorick | +0.83 | +1.00 | +1.00 | +1.00 | −0.00 | +1.00 | +0.69 |
| 10 | Camille | +0.83 | +1.00 | +1.00 | +1.00 | +0.00 | +1.00 | +0.66 |
| 11 | Poppy | +0.83 | +1.00 | +1.00 | +1.00 | +0.12 | +1.00 | +0.26 |
| 12 | Jarvan IV | +0.83 | +1.00 | +1.00 | +1.00 | +0.07 | +1.00 | +0.39 |
| 13 | Lillia | +0.83 | +1.00 | +1.00 | +1.00 | +0.05 | +1.00 | +0.37 |
| 14 | Gwen | +0.83 | +1.00 | +1.00 | +1.00 | +0.13 | +1.00 | +0.13 |
| 15 | Fizz | +0.83 | +1.00 | +1.00 | +1.00 | +0.07 | +1.00 | +0.29 |
| 16 | Galio | +0.82 | +1.00 | +1.00 | +1.00 | +0.10 | +1.00 | +0.16 |
| 17 | Urgot | +0.82 | +1.00 | +1.00 | +1.00 | +0.12 | +1.00 | +0.11 |
| 18 | Garen | +0.82 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | +0.34 |
| 19 | Jax | +0.82 | +1.00 | +1.00 | +1.00 | +0.00 | +1.00 | +0.41 |
| 20 | Smolder | +0.82 | +1.00 | +1.00 | +1.00 | +0.10 | +1.00 | +0.12 |
| 21 | Lee Sin | +0.82 | +1.00 | +1.00 | +1.00 | +0.03 | +1.00 | +0.31 |
| 22 | Skarner | +0.82 | +1.00 | +1.00 | +1.00 | +0.10 | +1.00 | +0.09 |
| 23 | Kassadin | +0.82 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | +0.40 |
| 24 | Pantheon | +0.82 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | +0.25 |
| 25 | Yasuo | +0.82 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | +0.23 |
| 26 | Zac | +0.82 | +1.00 | +1.00 | +1.00 | +0.08 | +1.00 | +0.09 |
| 27 | Diana | +0.82 | +1.00 | +1.00 | +1.00 | +0.10 | +1.00 | +0.05 |
| 28 | Rammus | +0.82 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.41 |
| 29 | Shyvana | +0.82 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | +0.38 |
| 30 | Sylas | +0.81 | +1.00 | +1.00 | +1.00 | +0.10 | +1.00 | −0.01 |
| 31 | Renekton | +0.81 | +1.00 | +1.00 | +1.00 | +0.02 | +1.00 | +0.20 |
| 32 | Malphite | +0.81 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.35 |
| 33 | Nocturne | +0.81 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | +0.42 |
| 34 | Volibear | +0.81 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | +0.45 |
| 35 | Kled | +0.81 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.35 |
| 36 | Wukong | +0.81 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | +0.41 |
| 37 | Aurora | +0.81 | +1.00 | +1.00 | +1.00 | +0.02 | +1.00 | +0.15 |
| 38 | Kindred | +0.81 | +1.00 | +1.00 | +1.00 | +0.13 | – | +0.21 |
| 39 | Sion | +0.81 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | +0.40 |
| 40 | Darius | +0.81 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | +0.06 |
| 41 | Mordekaiser | +0.81 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.30 |
| 42 | Nasus | +0.81 | +1.00 | +1.00 | +1.00 | −0.13 | +1.00 | +0.51 |
| 43 | Corki | +0.81 | +1.00 | +1.00 | +1.00 | +0.03 | +1.00 | +0.04 |
| 44 | Azir | +0.81 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | +0.16 |
| 45 | Trundle | +0.80 | +1.00 | +1.00 | +1.00 | −0.24 | +1.00 | +0.83 |
| 46 | Udyr | +0.80 | +1.00 | +1.00 | +1.00 | −0.11 | +1.00 | +0.41 |
| 47 | Irelia | +0.80 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | +0.12 |
| 48 | Gangplank | +0.80 | +1.00 | +1.00 | +1.00 | +0.03 | +1.00 | −0.01 |
| 49 | Rumble | +0.80 | +1.00 | +1.00 | +1.00 | −0.08 | +1.00 | +0.31 |
| 50 | Zaahen | +0.80 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.17 |
| 51 | Jhin | +0.80 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | −0.08 |
| 52 | Dr. Mundo | +0.80 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.17 |
| 53 | Aphelios | +0.80 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | −0.03 |
| 54 | Kayle | +0.80 | +1.00 | +1.00 | +1.00 | +0.02 | +1.00 | −0.06 |
| 55 | Xin Zhao | +0.80 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | +0.02 |
| 56 | Lulu | +0.80 | +1.00 | +1.00 | +1.00 | −0.00 | +1.00 | −0.03 |
| 57 | Varus | +0.80 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.04 |
| 58 | Tryndamere | +0.80 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | +0.11 |
| 59 | Graves | +0.80 | +1.00 | +1.00 | +1.00 | +0.10 | – | +0.03 |
| 60 | Illaoi | +0.79 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.02 |
| 61 | Orianna | +0.79 | +1.00 | +1.00 | +1.00 | +0.03 | – | +0.21 |
| 62 | Katarina | +0.79 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | +0.11 |
| 63 | Sett | +0.79 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | +0.15 |
| 64 | Heimerdinger | +0.79 | +0.94 | +1.00 | +1.00 | +0.05 | +1.00 | −0.03 |
| 65 | Kog'Maw | +0.79 | +1.00 | +1.00 | +1.00 | +0.01 | – | +0.21 |
| 66 | Draven | +0.79 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | −0.07 |
| 67 | Braum | +0.79 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | +0.02 |
| 68 | Vi | +0.79 | +1.00 | +1.00 | +1.00 | −0.08 | +1.00 | +0.00 |
| 69 | Aatrox | +0.79 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | −0.10 |
| 70 | Cho'Gath | +0.78 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | −0.03 |
| 71 | Thresh | +0.78 | +1.00 | +1.00 | +1.00 | −0.00 | – | +0.10 |
| 72 | Gnar | +0.78 | +1.00 | +1.00 | +1.00 | +0.05 | +0.72 | +0.02 |
| 73 | Teemo | +0.78 | +1.00 | +1.00 | +1.00 | +0.02 | – | −0.11 |
| 74 | Bel'Veth | +0.77 | +1.00 | +1.00 | +1.00 | −0.13 | +1.00 | −0.20 |
| 75 | Ekko | +0.77 | +1.00 | +1.00 | +1.00 | −0.17 | +1.00 | −0.15 |
| 76 | Quinn | +0.76 | +1.00 | +1.00 | +1.00 | −0.05 | – | −0.08 |
| 77 | Sejuani | +0.76 | +0.75 | +1.00 | +1.00 | +0.03 | +1.00 | +0.39 |
| 78 | Kalista | +0.76 | +1.00 | +0.94 | +1.00 | −0.03 | – | +0.03 |
| 79 | Nidalee | +0.75 | +0.99 | +1.00 | +1.00 | −0.10 | – | −0.14 |
| 80 | Kennen | +0.74 | +1.00 | +1.00 | +1.00 | +0.09 | +0.20 | +0.19 |
| 81 | Ezreal | +0.73 | +0.75 | +0.95 | +1.00 | +0.03 | +1.00 | +0.02 |
| 82 | Briar | +0.63 | +0.14 | +1.00 | +1.00 | +0.23 | +1.00 | +0.18 |
| 83 | Rek'Sai | +0.63 | +1.00 | +0.35 | +1.00 | −0.08 | +1.00 | +0.02 |
| 84 | Neeko | +0.62 | +1.00 | +1.00 | +0.12 | +0.01 | +1.00 | −0.02 |
| 85 | Akali | +0.59 | +0.87 | +0.38 | +0.99 | −0.07 | +0.87 | +0.12 |
| 86 | Maokai | +0.59 | +1.00 | +0.38 | +1.00 | −0.02 | +0.37 | +0.17 |
| 87 | Annie | +0.58 | +0.08 | +1.00 | +1.00 | +0.05 | +1.00 | +0.10 |
| 88 | Twisted Fate | +0.56 | +1.00 | +1.00 | +0.00 | +0.04 | – | −0.05 |
| 89 | Ivern | +0.56 | +0.22 | +1.00 | +1.00 | −0.01 | – | −0.02 |
| 90 | Locke | +0.55 | +0.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.08 |
| 91 | Rell | +0.55 | +0.20 | +1.00 | +1.00 | +0.11 | +0.27 | +0.06 |
| 92 | Swain | +0.54 | +0.71 | +0.77 | +0.55 | +0.04 | – | +0.04 |
| 93 | Amumu | +0.54 | +0.00 | +0.97 | +1.00 | −0.05 | +1.00 | +0.16 |
| 94 | Shaco | +0.54 | +0.00 | +1.00 | +1.00 | −0.11 | +1.00 | +0.06 |
| 95 | Kayn | +0.54 | +0.92 | +0.00 | +1.00 | −0.01 | +0.99 | +0.16 |
| 96 | Leona | +0.54 | +0.60 | +1.00 | +0.20 | −0.03 | +0.93 | +0.13 |
| 97 | Singed | +0.53 | +1.00 | +0.23 | +1.00 | −0.03 | +0.18 | +0.17 |
| 98 | Olaf | +0.52 | +0.00 | +1.00 | +1.00 | −0.12 | +0.90 | −0.10 |
| 99 | Senna | +0.51 | +0.45 | +1.00 | +0.17 | +0.07 | +1.00 | +0.04 |
| 100 | Miss Fortune | +0.51 | +1.00 | +1.00 | +0.00 | +0.01 | +0.00 | +0.09 |
| 101 | Mel | +0.50 | +0.18 | +0.82 | +0.81 | +0.01 | +0.86 | +0.03 |
| 102 | Vel'Koz | +0.48 | +0.76 | +0.07 | +1.00 | +0.16 | – | +0.06 |
| 103 | Hwei | +0.48 | +0.80 | +0.09 | +1.00 | −0.01 | +0.61 | −0.01 |
| 104 | Elise | +0.46 | +0.06 | +1.00 | +1.00 | −0.02 | +0.03 | −0.05 |
| 105 | Riven | +0.45 | +1.00 | +0.00 | +1.00 | −0.10 | +0.00 | +0.30 |
| 106 | Rakan | +0.45 | +0.27 | +0.24 | +1.00 | +0.03 | +1.00 | +0.27 |
| 107 | Caitlyn | +0.40 | +0.83 | +0.00 | +0.95 | +0.00 | +0.00 | −0.01 |
| 108 | Taric | +0.39 | +0.50 | +0.50 | +0.49 | −0.02 | +0.48 | +0.06 |
| 109 | Shen | +0.38 | +0.32 | +0.22 | +0.61 | +0.10 | +1.00 | +0.18 |
| 110 | Viego | +0.37 | +1.00 | +0.00 | +0.00 | −0.15 | +1.00 | +0.78 |
| 111 | Kai'Sa | +0.35 | +0.65 | +0.64 | +0.00 | −0.02 | – | −0.03 |
| 112 | Ashe | +0.35 | +0.00 | +1.00 | +1.00 | −0.01 | −1.00 | −0.02 |
| 113 | Brand | +0.33 | +0.10 | +0.12 | +0.95 | −0.02 | +0.91 | −0.08 |
| 114 | Viktor | +0.32 | +1.00 | +0.09 | +0.06 | −0.01 | – | +0.06 |
| 115 | Yone | +0.31 | +0.00 | +1.00 | +0.00 | −0.04 | +0.56 | +0.15 |
| 116 | Xayah | +0.31 | +0.00 | +1.00 | +0.00 | +0.04 | – | +0.39 |
| 117 | Twitch | +0.30 | +0.00 | +0.00 | +1.00 | +0.02 | +1.00 | +0.01 |
| 118 | Morgana | +0.27 | +0.00 | +0.13 | +1.00 | +0.06 | – | +0.01 |
| 119 | Gragas | +0.26 | +0.33 | +0.29 | +0.31 | +0.03 | +0.31 | +0.16 |
| 120 | Yunara | +0.23 | +0.00 | +0.95 | +0.00 | −0.04 | +0.00 | −0.01 |
| 121 | Akshan | +0.22 | +0.00 | +0.00 | +1.00 | −0.02 | – | +0.12 |
| 122 | Ziggs | +0.22 | +0.00 | +0.00 | +1.00 | +0.12 | +0.00 | +0.05 |
| 123 | Fiddlesticks | +0.22 | +0.28 | +0.27 | +0.34 | −0.08 | – | +0.10 |
| 124 | Naafiri | +0.21 | +0.00 | +0.00 | +1.00 | +0.05 | +0.00 | +0.09 |
| 125 | Sona | +0.21 | +0.23 | +0.27 | +0.26 | +0.01 | +0.27 | +0.09 |
| 126 | Janna | +0.20 | +0.21 | +0.29 | +0.28 | +0.03 | +0.17 | −0.00 |
| 127 | Nunu & Willump | +0.20 | +0.28 | +0.15 | +0.24 | +0.08 | +0.21 | +0.22 |
| 128 | Ornn | +0.20 | +0.25 | +0.27 | +0.25 | −0.03 | +0.25 | −0.00 |
| 129 | Tahm Kench | +0.19 | +0.00 | +0.34 | +0.31 | +0.07 | +0.33 | +0.04 |
| 130 | Samira | +0.18 | +0.00 | +0.00 | +0.82 | +0.01 | – | −0.01 |
| 131 | Lux | +0.18 | +0.10 | +0.18 | +0.40 | +0.03 | +0.27 | +0.02 |
| 132 | Zoe | +0.17 | +0.23 | +0.19 | +0.20 | +0.02 | +0.23 | +0.06 |
| 133 | Nautilus | +0.17 | +0.21 | +0.21 | +0.22 | +0.04 | +0.19 | −0.07 |
| 134 | Jinx | +0.16 | +0.00 | +0.05 | +0.64 | +0.01 | – | −0.02 |
| 135 | Veigar | +0.14 | +0.16 | +0.19 | +0.17 | +0.04 | +0.18 | −0.07 |
| 136 | Nilah | +0.14 | +0.00 | +0.00 | +0.50 | +0.16 | +0.00 | +0.38 |
| 137 | Tristana | +0.14 | +0.00 | +0.00 | +0.00 | +0.09 | +1.00 | +0.54 |
| 138 | Seraphine | +0.13 | +0.01 | +0.09 | +0.49 | −0.01 | – | +0.02 |
| 139 | Alistar | +0.13 | +0.16 | +0.21 | +0.16 | −0.07 | +0.20 | −0.10 |
| 140 | Soraka | +0.11 | +0.16 | +0.18 | +0.13 | −0.02 | +0.09 | −0.16 |
| 141 | Kha'Zix | +0.10 | +0.15 | +0.11 | +0.11 | −0.06 | +0.10 | +0.19 |
| 142 | Xerath | +0.10 | +0.08 | +0.14 | +0.12 | +0.02 | – | +0.14 |
| 143 | Nami | +0.10 | +0.15 | +0.14 | +0.12 | −0.03 | +0.07 | −0.04 |
| 144 | Blitzcrank | +0.09 | +0.10 | +0.10 | +0.15 | −0.01 | +0.14 | +0.00 |
| 145 | Ahri | +0.08 | +0.12 | +0.05 | +0.15 | −0.05 | +0.13 | +0.08 |
| 146 | Milio | +0.08 | +0.15 | +0.14 | +0.01 | +0.00 | – | −0.04 |
| 147 | Evelynn | +0.08 | +0.11 | +0.08 | +0.11 | −0.02 | +0.08 | +0.07 |
| 148 | Karma | +0.08 | +0.16 | +0.00 | +0.12 | +0.02 | – | +0.04 |
| 149 | Bard | +0.07 | +0.13 | +0.09 | +0.09 | −0.06 | – | −0.02 |
| 150 | Cassiopeia | +0.07 | +0.09 | +0.07 | +0.08 | +0.03 | +0.11 | −0.07 |
| 151 | Ryze | +0.04 | +0.00 | +0.20 | +0.00 | −0.03 | +0.00 | −0.04 |
| 152 | Lissandra | +0.02 | +0.03 | +0.02 | +0.00 | −0.12 | +0.09 | +0.26 |
| 153 | Vex | +0.02 | +0.03 | +0.03 | +0.05 | −0.07 | −0.02 | +0.14 |
| 154 | Anivia | +0.01 | +0.03 | +0.07 | −0.03 | −0.08 | −0.06 | +0.20 |
| 155 | Syndra | +0.01 | +0.00 | +0.02 | +0.02 | −0.01 | +0.00 | −0.04 |
| 156 | Hecarim | +0.00 | +0.00 | +0.00 | +0.00 | −0.08 | +0.00 | +0.29 |
| 157 | Qiyana | +0.00 | +0.00 | +0.00 | +0.00 | −0.01 | +0.00 | +0.09 |
| 158 | Warwick | +0.00 | +0.00 | +0.00 | +0.00 | −0.06 | +0.00 | +0.24 |
| 159 | Vladimir | −0.00 | +0.03 | +0.01 | +0.02 | −0.09 | – | −0.05 |
| 160 | Ambessa | −0.00 | +0.00 | +0.00 | +0.00 | −0.09 | +0.00 | +0.17 |
| 161 | LeBlanc | −0.00 | −0.00 | −0.01 | +0.00 | −0.01 | – | −0.02 |
| 162 | Lucian | −0.01 | +0.00 | +0.00 | +0.00 | −0.10 | – | +0.22 |
| 163 | Zed | −0.01 | +0.00 | +0.00 | +0.00 | −0.20 | +0.00 | +0.45 |
| 164 | Sivir | −0.01 | +0.00 | +0.00 | +0.00 | −0.06 | – | −0.03 |
| 165 | Talon | −0.02 | +0.00 | +0.00 | +0.00 | −0.16 | +0.00 | +0.03 |
| 166 | Zyra | −0.06 | −0.04 | −0.04 | −0.12 | −0.05 | −0.07 | +0.00 |
| 167 | Taliyah | −0.08 | −0.01 | −0.03 | −0.35 | +0.01 | – | +0.08 |
| 168 | Zilean | −0.26 | −1.00 | +0.00 | +0.00 | −0.07 | +0.00 | +0.00 |
| 169 | Renata Glasc | −0.39 | +0.00 | −0.36 | −1.00 | −0.00 | −0.91 | −0.08 |
| 170 | Yuumi | −0.55 | −1.00 | −1.00 | +0.03 | −0.03 | – | +0.13 |
| 171 | Pyke | −0.73 | −1.00 | −1.00 | −1.00 | −0.19 | +0.00 | +0.03 |
| 172 | Malzahar | −0.78 | −1.00 | −1.00 | −1.00 | +0.01 | – | −0.07 |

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

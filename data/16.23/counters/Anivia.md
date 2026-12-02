# Counters to Anivia (patch 26.23)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Anivia: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Anivia wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Anivia --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Master Yi | +0.84 | +1.00 | +1.00 | +0.99 | +0.08 | +1.00 | +0.54 |
| 2 | Jax | +0.83 | +1.00 | +1.00 | +1.00 | +0.19 | +1.00 | +0.08 |
| 3 | Vayne | +0.82 | +1.00 | +1.00 | +1.00 | +0.23 | – | +0.11 |
| 4 | Corki | +0.81 | +1.00 | +1.00 | +1.00 | +0.19 | – | +0.06 |
| 5 | Bel'Veth | +0.73 | +1.00 | +0.76 | +1.00 | +0.04 | +1.00 | −0.23 |
| 6 | Olaf | +0.58 | +0.12 | +1.00 | +1.00 | +0.11 | +1.00 | −0.39 |
| 7 | K'Sante | +0.55 | −0.29 | +1.00 | +1.00 | +0.27 | +1.00 | +0.62 |
| 8 | Udyr | +0.51 | +0.07 | +1.00 | +1.00 | +0.26 | +0.12 | −0.20 |
| 9 | Shyvana | +0.45 | +0.02 | +0.94 | +1.00 | +0.07 | −0.12 | +0.26 |
| 10 | Lulu | +0.39 | +1.00 | −0.44 | +1.00 | +0.14 | – | −0.20 |
| 11 | Yorick | +0.38 | +0.15 | +0.15 | +1.00 | −0.01 | +1.00 | +0.21 |
| 12 | Zaahen | +0.27 | +0.30 | +0.06 | +0.65 | +0.15 | +0.03 | +0.46 |
| 13 | Kog'Maw | +0.26 | −0.04 | −0.16 | +1.00 | +0.11 | +1.00 | −0.11 |
| 14 | Ashe | +0.24 | −0.05 | −0.03 | +1.00 | +0.18 | – | +0.25 |
| 15 | Irelia | +0.24 | +0.62 | +0.02 | +0.13 | +0.09 | +0.39 | +0.08 |
| 16 | Swain | +0.23 | +0.26 | +0.28 | +0.27 | +0.13 | – | −0.01 |
| 17 | Xin Zhao | +0.23 | +0.36 | +0.24 | +0.25 | +0.13 | +0.14 | −0.13 |
| 18 | Nautilus | +0.21 | +0.21 | +0.20 | +0.33 | +0.10 | +0.29 | −0.06 |
| 19 | Kled | +0.21 | +0.30 | +0.29 | +0.22 | +0.09 | +0.03 | −0.00 |
| 20 | Wukong | +0.21 | +1.00 | −1.00 | +1.00 | +0.18 | −0.39 | +0.38 |
| 21 | Draven | +0.19 | −0.15 | −0.00 | +1.00 | +0.12 | – | −0.13 |
| 22 | Zac | +0.18 | +0.21 | +0.26 | +0.20 | +0.06 | +0.33 | −0.32 |
| 23 | Dr. Mundo | +0.18 | +0.30 | +0.22 | +0.17 | +0.04 | +0.08 | +0.09 |
| 24 | Rakan | +0.16 | +0.22 | +0.05 | +0.26 | +0.09 | +0.15 | +0.27 |
| 25 | Aurora | +0.16 | −0.04 | −0.08 | +0.86 | +0.10 | – | −0.29 |
| 26 | Yunara | +0.13 | −0.11 | −0.05 | +0.74 | +0.17 | – | −0.30 |
| 27 | Shen | +0.13 | +0.23 | +0.12 | +0.12 | +0.07 | −0.04 | +0.30 |
| 28 | Sylas | +0.13 | +0.11 | +0.14 | +0.03 | +0.25 | +0.20 | +0.03 |
| 29 | Maokai | +0.12 | +0.20 | −0.08 | +0.17 | +0.17 | +0.35 | −0.10 |
| 30 | Fiddlesticks | +0.12 | +0.20 | +0.13 | +0.20 | +0.05 | +0.03 | −0.25 |
| 31 | Nasus | +0.11 | +0.09 | +0.13 | +0.28 | +0.10 | −0.08 | −0.16 |
| 32 | Viego | +0.11 | +1.00 | −1.00 | +1.00 | +0.20 | −1.00 | −0.39 |
| 33 | Rell | +0.11 | +0.12 | +0.09 | +0.13 | +0.13 | +0.10 | +0.00 |
| 34 | Gangplank | +0.10 | +0.00 | −0.07 | +0.46 | +0.25 | −0.07 | −0.12 |
| 35 | Nunu & Willump | +0.07 | +0.15 | +0.02 | +0.12 | +0.22 | −0.12 | −0.28 |
| 36 | Volibear | +0.07 | +0.05 | −0.04 | +0.29 | +0.10 | −0.04 | −0.03 |
| 37 | Sejuani | +0.06 | +0.07 | +0.07 | −0.15 | +0.14 | +0.06 | +0.46 |
| 38 | Urgot | +0.05 | +0.20 | −0.23 | +0.17 | +0.13 | +0.17 | −0.18 |
| 39 | Gnar | +0.05 | −0.28 | −0.15 | +0.82 | +0.16 | −0.27 | +0.02 |
| 40 | Rumble | +0.05 | +0.08 | +0.08 | +0.19 | +0.12 | −0.33 | −0.24 |
| 41 | Heimerdinger | +0.05 | +0.11 | +0.09 | −0.01 | +0.17 | −0.17 | −0.10 |
| 42 | Braum | +0.05 | +0.06 | +0.14 | −0.07 | +0.12 | +0.07 | −0.18 |
| 43 | Yasuo | +0.05 | +0.13 | +0.06 | −0.01 | +0.12 | −0.17 | +0.03 |
| 44 | Renekton | +0.05 | −0.07 | +0.18 | −0.10 | +0.08 | +0.22 | +0.12 |
| 45 | Tahm Kench | +0.05 | +0.04 | +0.04 | +0.08 | +0.14 | −0.01 | −0.17 |
| 46 | Rammus | +0.04 | +0.09 | +0.07 | −0.12 | +0.07 | +0.07 | +0.12 |
| 47 | Diana | +0.04 | +0.14 | −0.22 | +0.14 | +0.16 | +0.07 | +0.03 |
| 48 | Ornn | +0.03 | −0.07 | +0.11 | +0.00 | +0.20 | −0.01 | −0.13 |
| 49 | Soraka | +0.03 | +0.04 | −0.05 | +0.17 | +0.04 | – | −0.21 |
| 50 | Poppy | +0.03 | −0.07 | +0.17 | −0.13 | +0.10 | +0.06 | +0.21 |
| 51 | Vi | +0.03 | −0.00 | +0.01 | +0.12 | +0.04 | −0.10 | +0.15 |
| 52 | Amumu | +0.02 | −0.05 | −0.06 | +0.08 | +0.09 | +0.06 | +0.23 |
| 53 | Kayn | +0.01 | +0.02 | +0.06 | −0.17 | +0.12 | +0.03 | +0.05 |
| 54 | Camille | +0.00 | −0.39 | −0.28 | +1.00 | +0.06 | −0.24 | −0.27 |
| 55 | Tristana | −0.00 | +0.02 | −0.01 | −0.02 | +0.10 | −0.09 | −0.14 |
| 56 | Taric | −0.00 | −0.06 | −0.01 | +0.06 | +0.10 | −0.09 | −0.05 |
| 57 | Pantheon | −0.00 | −0.17 | −0.19 | −0.18 | +0.10 | +1.00 | +0.16 |
| 58 | Malphite | −0.01 | +0.13 | −0.02 | −0.26 | +0.12 | −0.01 | +0.02 |
| 59 | Trundle | −0.01 | +0.04 | −0.08 | −0.03 | +0.05 | −0.03 | −0.02 |
| 60 | Kha'Zix | −0.02 | −0.00 | −0.10 | −0.04 | +0.04 | +0.03 | +0.07 |
| 61 | Tryndamere | −0.02 | −0.18 | +0.07 | +0.06 | +0.09 | −0.17 | +0.01 |
| 62 | Mordekaiser | −0.03 | −0.01 | −0.10 | −0.07 | +0.17 | −0.12 | −0.03 |
| 63 | Briar | −0.04 | −0.12 | −0.07 | +0.03 | +0.09 | −0.01 | −0.24 |
| 64 | Akshan | −0.04 | −0.06 | −0.04 | −0.04 | +0.07 | −0.15 | −0.16 |
| 65 | Naafiri | −0.05 | +0.03 | +0.11 | −0.32 | +0.13 | −0.29 | −0.24 |
| 66 | Fizz | −0.05 | −0.15 | −0.08 | −0.07 | +0.20 | −0.17 | +0.08 |
| 67 | Jayce | −0.05 | +0.05 | −0.29 | +0.05 | +0.11 | −0.09 | −0.26 |
| 68 | Galio | −0.06 | −0.17 | −0.15 | −0.07 | +0.14 | +0.25 | −0.10 |
| 69 | Gragas | −0.06 | −0.17 | −0.16 | −0.03 | +0.14 | −0.02 | +0.17 |
| 70 | Skarner | −0.07 | −0.10 | −0.13 | −0.03 | +0.10 | −0.10 | −0.15 |
| 71 | Illaoi | −0.07 | −0.12 | −0.03 | −0.14 | +0.10 | −0.11 | −0.15 |
| 72 | Veigar | −0.08 | −0.10 | −0.12 | −0.08 | +0.05 | −0.03 | −0.17 |
| 73 | Akali | −0.08 | −0.11 | −0.06 | −0.17 | +0.03 | −0.01 | −0.10 |
| 74 | Sett | −0.08 | −0.11 | −0.18 | +0.02 | +0.06 | −0.15 | −0.09 |
| 75 | Malzahar | −0.08 | −0.13 | −0.19 | −0.01 | +0.11 | −0.12 | −0.03 |
| 76 | Nami | −0.08 | −0.07 | −0.16 | −0.08 | +0.07 | – | −0.25 |
| 77 | Karma | −0.09 | −0.14 | −0.13 | −0.13 | +0.13 | – | −0.11 |
| 78 | Xerath | −0.09 | −0.15 | −0.11 | −0.06 | +0.07 | −0.13 | −0.15 |
| 79 | Karthus | −0.09 | −0.16 | −0.12 | −0.10 | +0.10 | −0.06 | −0.16 |
| 80 | Blitzcrank | −0.09 | −0.11 | −0.12 | −0.15 | +0.09 | −0.14 | −0.01 |
| 81 | Leona | −0.09 | −0.12 | −0.09 | −0.10 | +0.06 | −0.18 | −0.19 |
| 82 | Hwei | −0.09 | −0.07 | −0.08 | −0.25 | +0.08 | – | −0.14 |
| 83 | Lee Sin | −0.10 | +0.05 | −0.26 | +0.11 | +0.15 | −1.00 | +0.18 |
| 84 | Kassadin | −0.10 | −0.13 | −0.28 | −0.07 | +0.07 | −0.16 | +0.45 |
| 85 | Aphelios | −0.11 | −0.24 | −0.23 | +0.03 | +0.18 | – | −0.35 |
| 86 | Cho'Gath | −0.11 | −0.12 | −0.08 | −0.17 | −0.03 | −0.20 | −0.12 |
| 87 | Teemo | −0.13 | −0.07 | −0.07 | −0.38 | +0.09 | −0.15 | −0.22 |
| 88 | Kindred | −0.13 | −0.23 | +0.03 | −0.31 | +0.18 | −0.30 | −0.27 |
| 89 | Nocturne | −0.13 | −0.21 | −0.14 | −0.16 | +0.08 | −0.24 | +0.06 |
| 90 | Ekko | −0.13 | −0.08 | −0.12 | −0.32 | +0.02 | −0.02 | −0.30 |
| 91 | Vladimir | −0.13 | −0.14 | −0.15 | −0.06 | −0.04 | −0.31 | −0.16 |
| 92 | Kennen | −0.13 | −0.17 | −0.23 | −0.20 | +0.10 | – | +0.14 |
| 93 | Garen | −0.13 | −0.13 | −0.17 | −0.20 | +0.18 | −0.35 | −0.26 |
| 94 | Rengar | −0.14 | −0.01 | −0.06 | −1.00 | +0.50 | −0.03 | +0.12 |
| 95 | Fiora | −0.15 | −0.64 | −0.62 | +1.00 | +0.62 | −1.00 | −0.52 |
| 96 | Alistar | −0.15 | −0.17 | −0.28 | −0.17 | +0.08 | −0.14 | +0.02 |
| 97 | Ivern | −0.15 | −0.31 | −0.19 | −0.10 | +0.02 | +0.12 | −0.39 |
| 98 | Singed | −0.15 | −0.28 | −0.27 | +0.05 | +0.07 | −0.28 | −0.14 |
| 99 | Ambessa | −0.17 | +0.03 | +0.03 | −0.98 | +0.26 | −0.54 | +0.53 |
| 100 | Quinn | −0.18 | −0.07 | −0.01 | −0.71 | +0.10 | – | −0.34 |
| 101 | Nidalee | −0.19 | −0.24 | −0.25 | −0.17 | +0.03 | – | −0.33 |
| 102 | Darius | −0.19 | −0.65 | −0.52 | −0.09 | +0.25 | +0.98 | −0.26 |
| 103 | Sion | −0.19 | −0.26 | −0.25 | −0.25 | +0.06 | −0.21 | +0.02 |
| 104 | Vel'Koz | −0.22 | −0.33 | −0.36 | −0.33 | +0.23 | −0.14 | +0.02 |
| 105 | Janna | −0.23 | −0.05 | +0.01 | −1.00 | +0.09 | – | −0.18 |
| 106 | Orianna | −0.23 | −0.39 | −0.33 | −0.20 | +0.14 | – | −0.16 |
| 107 | Brand | −0.25 | −0.32 | −0.32 | −0.25 | +0.03 | −0.34 | −0.23 |
| 108 | Zoe | −0.26 | −0.32 | −0.34 | −0.36 | +0.10 | −0.30 | −0.19 |
| 109 | Shaco | −0.26 | −0.30 | −0.50 | −0.20 | +0.14 | −0.36 | −0.13 |
| 110 | Zilean | −0.27 | −0.27 | −0.35 | −0.47 | +0.06 | – | −0.11 |
| 111 | Sona | −0.29 | −0.40 | −0.40 | −0.35 | +0.08 | – | −0.01 |
| 112 | Graves | −0.30 | −0.23 | −0.37 | −0.65 | +0.18 | −0.29 | −0.28 |
| 113 | Zed | −0.31 | −0.64 | −0.09 | −0.68 | +0.03 | −0.20 | +0.50 |
| 114 | Aurelion Sol | −0.31 | −0.38 | −0.41 | −0.36 | +0.10 | −0.43 | −0.25 |
| 115 | Jhin | −0.33 | −0.21 | −0.21 | −1.00 | +0.13 | – | −0.23 |
| 116 | Neeko | −0.34 | −0.15 | −0.15 | −1.00 | +0.11 | −0.68 | −0.21 |
| 117 | Gwen | −0.37 | −0.34 | −0.46 | −0.93 | +0.31 | −0.17 | −0.37 |
| 118 | Yone | −0.37 | −0.32 | −0.52 | −0.78 | +0.13 | −0.29 | +0.10 |
| 119 | Sivir | −0.38 | −0.29 | −0.27 | −1.00 | +0.06 | −0.30 | −0.31 |
| 120 | Jinx | −0.38 | −0.28 | −0.28 | −1.00 | +0.11 | – | −0.34 |
| 121 | Samira | −0.40 | −0.59 | −0.99 | −0.14 | +0.20 | +0.01 | −0.07 |
| 122 | Nilah | −0.42 | −0.70 | −1.00 | −0.14 | +0.39 | −0.16 | −0.31 |
| 123 | Aatrox | −0.44 | −0.56 | −0.36 | −0.69 | +0.02 | −0.60 | −0.24 |
| 124 | Lillia | −0.45 | −0.70 | −0.70 | −0.50 | +0.09 | −0.20 | +0.08 |
| 125 | Annie | −0.45 | −1.00 | −0.38 | −0.37 | +0.07 | – | +0.01 |
| 126 | Evelynn | −0.46 | −0.05 | −0.96 | −1.00 | +0.05 | −0.02 | −0.29 |
| 127 | Rek'Sai | −0.47 | −1.00 | −1.00 | +0.21 | +0.13 | −0.29 | +0.02 |
| 128 | Talon | −0.49 | −1.00 | −0.02 | −0.65 | +0.04 | −1.00 | −0.26 |
| 129 | Jarvan IV | −0.51 | −0.43 | −1.00 | −0.43 | +0.14 | −1.00 | +0.21 |
| 130 | Elise | −0.52 | −1.00 | −0.68 | −0.21 | +0.04 | – | −0.23 |
| 131 | Qiyana | −0.52 | −0.99 | −0.82 | −0.35 | +0.11 | −0.10 | −0.08 |
| 132 | Kalista | −0.54 | −0.86 | −0.27 | −1.00 | +0.09 | – | −0.27 |
| 133 | Ahri | −0.57 | −0.73 | −1.00 | −0.45 | +0.04 | – | +0.12 |
| 134 | Xayah | −0.57 | −0.39 | −1.00 | −1.00 | +0.19 | – | +0.07 |
| 135 | Mel | −0.58 | −0.35 | −1.00 | −1.00 | +0.14 | – | −0.07 |
| 136 | Lissandra | −0.58 | −1.00 | −0.33 | −1.00 | +0.06 | – | −0.04 |
| 137 | Ezreal | −0.58 | −0.75 | −0.65 | −0.94 | +0.08 | – | +0.04 |
| 138 | Zyra | −0.59 | −1.00 | −0.43 | −1.00 | +0.11 | −0.43 | −0.15 |
| 139 | Syndra | −0.60 | −0.37 | −1.00 | −1.00 | +0.09 | – | −0.18 |
| 140 | Bard | −0.61 | −0.73 | −0.89 | −0.92 | +0.05 | −0.22 | −0.19 |
| 141 | Cassiopeia | −0.62 | −1.00 | −0.95 | −0.42 | +0.15 | – | −0.10 |
| 142 | Katarina | −0.66 | −1.00 | −1.00 | −0.35 | +0.10 | −1.00 | −0.13 |
| 143 | Morgana | −0.66 | −0.91 | −0.68 | −1.00 | +0.16 | −0.80 | −0.19 |
| 144 | Lucian | −0.69 | −1.00 | −0.97 | −1.00 | +0.09 | −0.13 | +0.04 |
| 145 | Riven | −0.70 | −1.00 | −1.00 | −0.55 | +0.16 | −1.00 | −0.24 |
| 146 | LeBlanc | −0.73 | −0.86 | −0.99 | −0.82 | +0.07 | −0.99 | −0.26 |
| 147 | Zeri | −0.73 | −1.00 | −1.00 | −1.00 | +0.12 | – | +0.42 |
| 148 | Taliyah | −0.74 | −0.96 | −1.00 | −1.00 | +0.14 | – | −0.02 |
| 149 | Ziggs | −0.75 | −1.00 | −1.00 | −1.00 | +0.20 | – | −0.16 |
| 150 | Smolder | −0.76 | −1.00 | −1.00 | −1.00 | +0.18 | – | −0.28 |
| 151 | Lux | −0.77 | −1.00 | −1.00 | −1.00 | +0.12 | – | −0.19 |
| 152 | Caitlyn | −0.77 | −1.00 | −0.98 | −1.00 | +0.08 | – | −0.19 |
| 153 | Yuumi | −0.77 | −1.00 | −1.00 | −1.00 | +0.03 | −0.51 | −0.48 |
| 154 | Kayle | −0.77 | −1.00 | −1.00 | −1.00 | +0.20 | – | −0.47 |
| 155 | Miss Fortune | −0.77 | −1.00 | −1.00 | −1.00 | +0.13 | – | −0.30 |
| 156 | Viktor | −0.77 | −1.00 | −0.98 | −1.00 | +0.06 | – | −0.19 |
| 157 | Azir | −0.77 | −1.00 | −1.00 | −1.00 | +0.08 | – | −0.19 |
| 158 | Seraphine | −0.78 | −1.00 | −1.00 | −1.00 | +0.07 | – | −0.17 |
| 159 | Renata Glasc | −0.78 | −1.00 | −1.00 | −1.00 | +0.09 | – | −0.22 |
| 160 | Varus | −0.78 | −1.00 | −1.00 | −1.00 | +0.08 | – | −0.20 |
| 161 | Twitch | −0.78 | −1.00 | −1.00 | −1.00 | +0.08 | – | −0.25 |
| 162 | Twisted Fate | −0.78 | −1.00 | −1.00 | −1.00 | +0.12 | – | −0.37 |
| 163 | Vex | −0.78 | −1.00 | −1.00 | −1.00 | +0.02 | – | −0.12 |
| 164 | Senna | −0.78 | −1.00 | −1.00 | −1.00 | +0.07 | – | −0.30 |
| 165 | Milio | −0.78 | −1.00 | −1.00 | −1.00 | +0.12 | – | −0.45 |
| 166 | Ryze | −0.78 | −1.00 | −1.00 | −1.00 | +0.21 | −1.00 | −0.32 |
| 167 | Kai'Sa | −0.79 | −1.00 | −1.00 | −1.00 | +0.08 | – | −0.45 |
| 168 | Hecarim | −0.79 | −1.00 | −1.00 | −1.00 | +0.15 | −1.00 | −0.24 |
| 169 | Warwick | −0.79 | −1.00 | −1.00 | −1.00 | +0.21 | −1.00 | −0.48 |
| 170 | Locke | −0.80 | −0.96 | −1.00 | −1.00 | +0.03 | −1.00 | −0.27 |
| 171 | Pyke | −0.81 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | −0.16 |
| 172 | Thresh | −0.82 | −1.00 | −1.00 | −1.00 | +0.09 | −1.00 | −0.68 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Anivia's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Anivia's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Anivia` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Fizz (net +1.03)

- **0.70** untargetable: Playful makes Fizz untargetable, dodging Anivia's Crystallize. Untargetable for 0.75 s; Crystallize takes 0.25 s to land, enough to react. (Fizz E Playful → Anivia W Crystallize)
- **0.65** untargetable: Playful makes Fizz untargetable, dodging Anivia's Flash Frost. Untargetable for 0.75 s; Flash Frost takes 1.41 s to land, enough to react. (Fizz E Playful → Anivia Q Flash Frost)
- **0.39** untargetable: Playful makes Fizz untargetable, dodging Anivia's Frostbite. Untargetable for 0.75 s; Frostbite takes 0.63 s to land, enough to react. (Fizz E Playful → Anivia E Frostbite)
- Watch out: Anivia's basic attacks reach 425 units farther than Fizz's (600 vs 175 attack range).

#### 2. Fiora (net +0.94)

- **0.80** parry: Riposte parries Anivia's Crystallize and stuns back. Parry for 0.75 s; Crystallize takes 0.25 s to land, enough to react. Negating Crystallize's immobilizing effect turns Riposte's slow into a stun (2 s). (Fiora W Riposte → Anivia W Crystallize)
- **0.56** parry: Riposte parries Anivia's Flash Frost and stuns back. Parry for 0.75 s; Flash Frost takes 1.41 s to land, enough to react. Negating Flash Frost's immobilizing effect turns Riposte's slow into a stun (2 s). (Fiora W Riposte → Anivia Q Flash Frost)
- **0.30** parry: Riposte parries Anivia's Frostbite. Parry for 0.75 s; Frostbite takes 0.63 s to land, enough to react. (Fiora W Riposte → Anivia E Frostbite)
- Watch out: Anivia's basic attacks reach 450 units farther than Fiora's (600 vs 150 attack range).

#### 3. Maokai (net +0.86)

- **0.70** untargetable: Twisted Advance makes Maokai untargetable, dodging Anivia's Crystallize. Untargetable for 1.4 s; Crystallize takes 0.25 s to land, enough to react. (Maokai W Twisted Advance → Anivia W Crystallize)
- **0.57** untargetable: Twisted Advance makes Maokai untargetable, dodging Anivia's Flash Frost. Untargetable for 1.4 s; Flash Frost takes 1.41 s to land, enough to react. (Maokai W Twisted Advance → Anivia Q Flash Frost)
- **0.35** untargetable: Twisted Advance makes Maokai untargetable, dodging Anivia's Frostbite. Untargetable for 1.4 s; Frostbite takes 0.63 s to land, enough to react. (Maokai W Twisted Advance → Anivia E Frostbite)
- Watch out: Anivia's basic attacks reach 475 units farther than Maokai's (600 vs 125 attack range).

#### 4. Udyr (net +0.83)

- **0.70** cc immunity: Blazing Stampede makes Udyr immune to Anivia's Crystallize (airborne). Immune for 1.5 s, long enough to use ahead of Crystallize. (Udyr E Blazing Stampede → Anivia W Crystallize)
- **0.70** cc immunity: Blazing Stampede makes Udyr immune to Anivia's Flash Frost (slow, stun). Immune for 1.5 s, long enough to use ahead of Flash Frost. (Udyr E Blazing Stampede → Anivia Q Flash Frost)
- **0.10** cc immunity: Blazing Stampede makes Udyr immune to Anivia's Glacial Storm (slow). Immune for 1.5 s, long enough to use ahead of Glacial Storm. (Udyr E Blazing Stampede → Anivia R Glacial Storm)
- Watch out: Anivia's basic attacks reach 475 units farther than Udyr's (600 vs 125 attack range).

#### 5. Morgana (net +0.77)

- **0.70** cc immunity: Black Shield makes Morgana immune to Anivia's Crystallize (airborne). Immune for 5 s, long enough to use ahead of Crystallize. (Morgana E Black Shield → Anivia W Crystallize)
- **0.46** cc immunity: Black Shield makes Morgana immune to Anivia's Flash Frost (slow, stun). Immune for 5 s, long enough to use ahead of Flash Frost. (Morgana E Black Shield → Anivia Q Flash Frost)
- **0.08** cc immunity: Black Shield makes Morgana immune to Anivia's Glacial Storm (slow). Immune for 5 s, long enough to use ahead of Glacial Storm. (Morgana E Black Shield → Anivia R Glacial Storm)
- Watch out: Anivia's basic attacks reach 150 units farther than Morgana's (600 vs 450 attack range).

#### 6. Gwen (net +0.76)

- **0.68** untargetable: Hallowed Mist makes Gwen untargetable, dodging Anivia's Crystallize. Untargetable for ?; Crystallize takes 0.25 s to land, enough to react. Does not destroy inbound projectiles for non-champion missiles but does so for champion missiles that attempt to pass through the mist, special cased to be targetable to turrets and monsters as well as enemies inside the mist. (Gwen W Hallowed Mist → Anivia W Crystallize)
- **0.44** untargetable: Hallowed Mist makes Gwen untargetable, dodging Anivia's Flash Frost. Untargetable for ?; Flash Frost takes 1.41 s to land, enough to react. Does not destroy inbound projectiles for non-champion missiles but does so for champion missiles that attempt to pass through the mist, special cased to be targetable to turrets and monsters as well as enemies inside the mist. (Gwen W Hallowed Mist → Anivia Q Flash Frost)
- **0.29** untargetable: Hallowed Mist makes Gwen untargetable, dodging Anivia's Frostbite. Untargetable for ?; Frostbite takes 0.63 s to land, enough to react. Does not destroy inbound projectiles for non-champion missiles but does so for champion missiles that attempt to pass through the mist, special cased to be targetable to turrets and monsters as well as enemies inside the mist. (Gwen W Hallowed Mist → Anivia E Frostbite)
- Watch out: Anivia's basic attacks reach 450 units farther than Gwen's (600 vs 150 attack range).

#### 7. Vladimir (net +0.72)

- **0.70** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Anivia's Crystallize. Untargetable for 2 s, long enough to use ahead of Crystallize. (Vladimir W Sanguine Pool → Anivia W Crystallize)
- **0.46** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Anivia's Flash Frost. Untargetable for 2 s, long enough to use ahead of Flash Frost. (Vladimir W Sanguine Pool → Anivia Q Flash Frost)
- **0.31** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Anivia's Glacial Storm. Untargetable for 2 s, long enough to use ahead of Glacial Storm. (Vladimir W Sanguine Pool → Anivia R Glacial Storm)
- Watch out: Anivia's basic attacks reach 150 units farther than Vladimir's (600 vs 450 attack range).

#### 8. Braum (net +0.69)

- **0.65** projectile block: Unbreakable blocks Anivia's Flash Frost, a projectile. Unbreakable for 4 s, long enough to use ahead of Flash Frost. (Braum E Unbreakable → Anivia Q Flash Frost)
- **0.39** projectile block: Unbreakable blocks Anivia's Frostbite, a projectile. Unbreakable for 4 s, long enough to use ahead of Frostbite. (Braum E Unbreakable → Anivia E Frostbite)
- **0.33** projectile block: Unbreakable blocks Anivia's basic attacks, which are projectiles. Unbreakable lasts 4 s on a 8 s cooldown. (Braum E Unbreakable → Anivia basic attacks)
- Watch out: Anivia's basic attacks reach 475 units farther than Braum's (600 vs 125 attack range).

#### 9. Lissandra (net +0.63)

- **0.37** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Anivia's Crystallize. Untargetable for 2.5 s, long enough to use ahead of Crystallize. (Lissandra R Frozen Tomb → Anivia W Crystallize)
- **0.32** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Anivia's Flash Frost. Untargetable for 2.5 s, long enough to use ahead of Flash Frost. (Lissandra R Frozen Tomb → Anivia Q Flash Frost)
- **0.27** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Anivia's Glacial Storm. Untargetable for 2.5 s, long enough to use ahead of Glacial Storm. (Lissandra R Frozen Tomb → Anivia R Glacial Storm)

#### 10. Aurora (net +0.59)

- **0.35** untargetable: Between Worlds makes Aurora untargetable, dodging Anivia's Crystallize. Untargetable for 0.4 s; Crystallize takes 0.25 s to land, enough to react. Does not destroy inbound projectiles. (Aurora R Between Worlds → Anivia W Crystallize)
- **0.31** untargetable: Between Worlds makes Aurora untargetable, dodging Anivia's Flash Frost. Untargetable for 0.4 s; Flash Frost takes 1.41 s to land, enough to react. Does not destroy inbound projectiles. (Aurora R Between Worlds → Anivia Q Flash Frost)
- **0.23** untargetable: Between Worlds makes Aurora untargetable, dodging Anivia's Frostbite. Untargetable for 0.4 s; Frostbite takes 0.63 s to land, enough to react. Does not destroy inbound projectiles. (Aurora R Between Worlds → Anivia E Frostbite)

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Fizz | +1.03 | 1.15 | 0.12 |  |
| 2 | Fiora | +0.94 | 1.18 | 0.24 |  |
| 3 | Maokai | +0.86 | 1.10 | 0.24 |  |
| 4 | Udyr | +0.83 | 1.07 | 0.24 |  |
| 5 | Morgana | +0.77 | 0.95 | 0.18 |  |
| 6 | Gwen | +0.76 | 1.00 | 0.24 |  |
| 7 | Vladimir | +0.72 | 1.05 | 0.33 |  |
| 8 | Braum | +0.69 | 0.93 | 0.24 | projectile block (Unbreakable) |
| 9 | Lissandra | +0.63 | 0.63 | 0.00 |  |
| 10 | Aurora | +0.59 | 0.59 | 0.00 |  |
| 11 | Mel | +0.59 | 0.59 | 0.00 | projectile block (Rebuttal) |
| 12 | Bard | +0.57 | 0.63 | 0.06 |  |
| 13 | Samira | +0.56 | 0.60 | 0.04 | projectile block (Blade Whirl) |
| 14 | Yasuo | +0.51 | 0.67 | 0.16 | projectile block (Wind Wall) |
| 15 | Xayah | +0.51 | 0.60 | 0.09 |  |
| 16 | Master Yi | +0.49 | 1.13 | 0.64 |  |
| 17 | Rek'Sai | +0.48 | 0.64 | 0.16 |  |
| 18 | Camille | +0.48 | 0.60 | 0.12 |  |
| 19 | Evelynn | +0.45 | 0.61 | 0.16 |  |
| 20 | Shaco | +0.45 | 0.61 | 0.16 |  |
| 21 | Zed | +0.42 | 0.58 | 0.16 |  |
| 22 | Kled | +0.41 | 0.51 | 0.10 |  |
| 23 | Zaahen | +0.38 | 0.54 | 0.16 |  |
| 24 | Kalista | +0.37 | 0.40 | 0.03 |  |
| 25 | Nocturne | +0.36 | 0.60 | 0.24 |  |
| 26 | Kayle | +0.35 | 0.35 | 0.00 |  |
| 27 | Yuumi | +0.33 | 1.24 | 0.91 |  |
| 28 | Rengar | +0.33 | 0.81 | 0.48 |  |
| 29 | Gangplank | +0.29 | 0.77 | 0.48 |  |
| 30 | Sivir | +0.28 | 0.40 | 0.12 |  |
| 31 | Milio | +0.26 | 0.35 | 0.09 |  |
| 32 | Lulu | +0.22 | 0.22 | 0.00 |  |
| 33 | Alistar | +0.20 | 0.44 | 0.24 |  |
| 34 | Teemo | +0.19 | 0.31 | 0.12 |  |
| 35 | Tristana | +0.18 | 0.18 | 0.00 |  |
| 36 | K'Sante | +0.16 | 0.28 | 0.12 |  |
| 37 | Vex | +0.14 | 0.14 | 0.00 |  |
| 38 | Aphelios | +0.11 | 0.11 | 0.00 |  |
| 39 | Heimerdinger | +0.11 | 0.11 | 0.00 |  |
| 40 | Xin Zhao | +0.10 | 0.34 | 0.24 |  |
| 41 | Olaf | +0.07 | 0.55 | 0.48 |  |
| 42 | Malphite | +0.06 | 0.30 | 0.24 |  |
| 43 | Jarvan IV | +0.02 | 0.14 | 0.12 |  |
| 44 | Yone | +0.02 | 0.14 | 0.12 |  |
| 45 | Jax | +0.01 | 0.25 | 0.24 |  |
| 46 | Nilah | 0.00 | 0.22 | 0.22 |  |
| 47 | Ahri | 0.00 | 0.00 | 0.00 |  |
| 48 | Annie | 0.00 | 0.00 | 0.00 |  |
| 49 | Ashe | 0.00 | 0.00 | 0.00 |  |
| 50 | Azir | 0.00 | 0.00 | 0.00 |  |
| 51 | Brand | 0.00 | 0.00 | 0.00 |  |
| 52 | Cassiopeia | 0.00 | 0.00 | 0.00 |  |
| 53 | Corki | 0.00 | 0.00 | 0.00 |  |
| 54 | Elise | 0.00 | 0.00 | 0.00 |  |
| 55 | Ezreal | 0.00 | 0.00 | 0.00 |  |
| 56 | Hwei | 0.00 | 0.00 | 0.00 |  |
| 57 | Kennen | 0.00 | 0.00 | 0.00 |  |
| 58 | Lux | 0.00 | 0.00 | 0.00 |  |
| 59 | Nami | 0.00 | 0.00 | 0.00 |  |
| 60 | Neeko | 0.00 | 0.00 | 0.00 |  |
| 61 | Renata Glasc | 0.00 | 0.00 | 0.00 |  |
| 62 | Senna | 0.00 | 0.00 | 0.00 |  |
| 63 | Sona | 0.00 | 0.00 | 0.00 |  |
| 64 | Soraka | 0.00 | 0.00 | 0.00 |  |
| 65 | Twitch | 0.00 | 0.00 | 0.00 |  |
| 66 | Vayne | 0.00 | 0.00 | 0.00 |  |
| 67 | Veigar | 0.00 | 0.00 | 0.00 |  |
| 68 | Yunara | 0.00 | 0.00 | 0.00 |  |
| 69 | Zeri | 0.00 | 0.00 | 0.00 |  |
| 70 | Ziggs | 0.00 | 0.00 | 0.00 |  |
| 71 | Zilean | 0.00 | 0.00 | 0.00 |  |
| 72 | Zoe | 0.00 | 0.00 | 0.00 |  |
| 73 | Zyra | 0.00 | 0.00 | 0.00 |  |
| 74 | Hecarim | -0.01 | 0.15 | 0.16 |  |
| 75 | Ornn | -0.02 | 0.14 | 0.16 |  |
| 76 | Volibear | -0.02 | 0.14 | 0.16 |  |
| 77 | Gnar | -0.03 | 0.00 | 0.03 |  |
| 78 | Kai'Sa | -0.04 | 0.00 | 0.04 |  |
| 79 | LeBlanc | -0.04 | 0.00 | 0.04 |  |
| 80 | Nidalee | -0.04 | 0.00 | 0.04 |  |
| 81 | Jayce | -0.06 | 0.00 | 0.06 |  |
| 82 | Kindred | -0.06 | 0.00 | 0.06 |  |
| 83 | Thresh | -0.06 | 0.00 | 0.06 |  |
| 84 | Graves | -0.07 | 0.00 | 0.07 |  |
| 85 | Jinx | -0.09 | 0.00 | 0.09 |  |
| 86 | Karma | -0.09 | 0.00 | 0.09 |  |
| 87 | Orianna | -0.09 | 0.00 | 0.09 |  |
| 88 | Seraphine | -0.09 | 0.00 | 0.09 |  |
| 89 | Swain | -0.09 | 0.00 | 0.09 |  |
| 90 | Viktor | -0.09 | 0.00 | 0.09 |  |
| 91 | Illaoi | -0.10 | 0.14 | 0.24 |  |
| 92 | Sett | -0.10 | 0.14 | 0.24 |  |
| 93 | Shyvana | -0.10 | 0.14 | 0.24 |  |
| 94 | Garen | -0.11 | 0.37 | 0.48 |  |
| 95 | Briar | -0.12 | 0.00 | 0.12 |  |
| 96 | Kog'Maw | -0.12 | 0.00 | 0.12 |  |
| 97 | Rakan | -0.12 | 0.00 | 0.12 |  |
| 98 | Sylas | -0.12 | 0.00 | 0.12 |  |
| 99 | Urgot | -0.15 | 0.00 | 0.15 |  |
| 100 | Akali | -0.16 | 0.00 | 0.16 |  |
| 101 | Ambessa | -0.16 | 0.00 | 0.16 |  |
| 102 | Bel'Veth | -0.16 | 0.00 | 0.16 |  |
| 103 | Ekko | -0.16 | 0.00 | 0.16 |  |
| 104 | Lee Sin | -0.16 | 0.00 | 0.16 |  |
| 105 | Lillia | -0.16 | 0.00 | 0.16 |  |
| 106 | Wukong | -0.16 | 0.00 | 0.16 |  |
| 107 | Qiyana | -0.16 | 0.00 | 0.16 |  |
| 108 | Rell | -0.16 | 0.00 | 0.16 |  |
| 109 | Riven | -0.16 | 0.00 | 0.16 |  |
| 110 | Talon | -0.16 | 0.00 | 0.16 |  |
| 111 | Sion | -0.17 | 0.58 | 0.75 |  |
| 112 | Smolder | -0.18 | 0.00 | 0.18 |  |
| 113 | Varus | -0.20 | 0.00 | 0.20 |  |
| 114 | Nasus | -0.24 | 0.24 | 0.48 |  |
| 115 | Aatrox | -0.24 | 0.00 | 0.24 |  |
| 116 | Amumu | -0.24 | 0.00 | 0.24 |  |
| 117 | Diana | -0.24 | 0.00 | 0.24 |  |
| 118 | Irelia | -0.24 | 0.00 | 0.24 |  |
| 119 | Kassadin | -0.24 | 0.00 | 0.24 |  |
| 120 | Kha'Zix | -0.24 | 0.00 | 0.24 |  |
| 121 | Leona | -0.24 | 0.00 | 0.24 |  |
| 122 | Nautilus | -0.24 | 0.00 | 0.24 |  |
| 123 | Renekton | -0.24 | 0.00 | 0.24 |  |
| 124 | Sejuani | -0.24 | 0.00 | 0.24 |  |
| 125 | Tryndamere | -0.24 | 0.00 | 0.24 |  |
| 126 | Draven | -0.26 | 0.00 | 0.26 |  |
| 127 | Syndra | -0.26 | 0.00 | 0.26 |  |
| 128 | Aurelion Sol | -0.31 | 0.00 | 0.31 |  |
| 129 | Ivern | -0.33 | 0.00 | 0.33 |  |
| 130 | Skarner | -0.35 | 0.13 | 0.48 |  |
| 131 | Malzahar | -0.38 | 0.54 | 0.92 |  |
| 132 | Viego | -0.40 | 0.14 | 0.54 |  |
| 133 | Quinn | -0.41 | 0.00 | 0.41 |  |
| 134 | Mordekaiser | -0.42 | 0.06 | 0.48 |  |
| 135 | Kayn | -0.45 | 0.61 | 1.06 |  |
| 136 | Blitzcrank | -0.48 | 0.00 | 0.48 |  |
| 137 | Cho'Gath | -0.48 | 0.00 | 0.48 |  |
| 138 | Darius | -0.48 | 0.00 | 0.48 |  |
| 139 | Dr. Mundo | -0.48 | 0.00 | 0.48 |  |
| 140 | Rumble | -0.48 | 0.00 | 0.48 |  |
| 141 | Singed | -0.48 | 0.00 | 0.48 |  |
| 142 | Taric | -0.48 | 0.00 | 0.48 |  |
| 143 | Trundle | -0.48 | 0.00 | 0.48 |  |
| 144 | Yorick | -0.48 | 0.00 | 0.48 |  |
| 145 | Locke | -0.50 | 0.00 | 0.50 |  |
| 146 | Rammus | -0.53 | 0.24 | 0.77 |  |
| 147 | Caitlyn | -0.56 | 0.00 | 0.56 |  |
| 148 | Gragas | -0.56 | 0.00 | 0.56 |  |
| 149 | Jhin | -0.56 | 0.00 | 0.56 |  |
| 150 | Miss Fortune | -0.56 | 0.00 | 0.56 |  |
| 151 | Akshan | -0.62 | 0.00 | 0.62 |  |
| 152 | Lucian | -0.62 | 0.00 | 0.62 |  |
| 153 | Poppy | -0.64 | 0.00 | 0.64 |  |
| 154 | Vel'Koz | -0.65 | 0.00 | 0.65 |  |
| 155 | Ryze | -0.70 | 0.00 | 0.70 |  |
| 156 | Pantheon | -0.72 | 0.44 | 1.16 |  |
| 157 | Xerath | -0.73 | 0.00 | 0.73 |  |
| 158 | Karthus | -0.74 | 0.00 | 0.74 |  |
| 159 | Twisted Fate | -0.74 | 0.00 | 0.74 |  |
| 160 | Warwick | -0.78 | 0.69 | 1.47 |  |
| 161 | Vi | -0.79 | 0.14 | 0.93 |  |
| 162 | Janna | -0.80 | 0.00 | 0.80 |  |
| 163 | Katarina | -0.80 | 0.00 | 0.80 |  |
| 164 | Shen | -0.82 | 0.24 | 1.06 |  |
| 165 | Pyke | -0.87 | 0.00 | 0.87 |  |
| 166 | Fiddlesticks | -0.94 | 0.00 | 0.94 |  |
| 167 | Taliyah | -1.00 | 0.00 | 1.00 |  |
| 168 | Naafiri | -1.02 | 0.00 | 1.02 |  |
| 169 | Zac | -1.10 | 0.00 | 1.10 |  |
| 170 | Nunu & Willump | -1.18 | 0.24 | 1.42 |  |
| 171 | Tahm Kench | -1.24 | 0.00 | 1.24 |  |
| 172 | Galio | -1.33 | 0.00 | 1.33 |  |

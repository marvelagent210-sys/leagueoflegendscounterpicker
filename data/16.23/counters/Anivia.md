# Counters to Anivia (patch 26.23)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Anivia: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Anivia wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Anivia --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Fiora | +0.87 | +1.00 | +1.00 | +1.00 | +0.60 | +1.00 | −0.44 |
| 2 | Kindred | +0.84 | +1.00 | +1.00 | +1.00 | +0.31 | +1.00 | −0.21 |
| 3 | Udyr | +0.82 | +1.00 | +1.00 | +1.00 | +0.21 | +1.00 | −0.24 |
| 4 | Vayne | +0.81 | +1.00 | +1.00 | +1.00 | +0.20 | – | +0.05 |
| 5 | Corki | +0.80 | +1.00 | +1.00 | +1.00 | +0.10 | – | +0.05 |
| 6 | Olaf | +0.80 | +1.00 | +1.00 | +1.00 | +0.11 | +1.00 | −0.39 |
| 7 | Rengar | +0.77 | +1.00 | +1.00 | +1.00 | +0.39 | +0.07 | +0.06 |
| 8 | Jax | +0.63 | +1.00 | +0.21 | +1.00 | +0.16 | +1.00 | +0.04 |
| 9 | Master Yi | +0.61 | +0.68 | +1.00 | +0.19 | +0.04 | +1.00 | +0.91 |
| 10 | Wukong | +0.48 | +1.00 | +0.05 | +1.00 | +0.12 | −0.21 | +0.38 |
| 11 | K'Sante | +0.47 | −0.08 | +1.00 | +1.00 | +0.22 | −0.24 | +0.71 |
| 12 | Darius | +0.47 | +0.34 | +0.74 | +1.00 | +0.19 | −0.18 | −0.23 |
| 13 | Yorick | +0.44 | +0.24 | +0.30 | +1.00 | −0.01 | +1.00 | +0.19 |
| 14 | Viego | +0.42 | +0.05 | +0.48 | +1.00 | +0.17 | +0.41 | +0.37 |
| 15 | Kayle | +0.33 | +1.00 | +0.98 | −1.00 | +0.12 | – | −0.39 |
| 16 | Swain | +0.29 | +0.35 | +0.34 | +0.34 | +0.15 | – | −0.01 |
| 17 | Yasuo | +0.27 | +0.12 | +0.46 | +0.51 | +0.09 | +0.04 | +0.03 |
| 18 | Ashe | +0.27 | +0.00 | +0.01 | +1.00 | +0.15 | – | +0.27 |
| 19 | Camille | +0.24 | +0.09 | +0.10 | +1.00 | +0.04 | +0.03 | −0.24 |
| 20 | Maokai | +0.24 | +0.27 | +0.36 | +0.16 | +0.12 | +0.35 | −0.12 |
| 21 | Zac | +0.22 | +0.28 | +0.27 | +0.39 | −0.02 | +0.24 | −0.34 |
| 22 | Bel'Veth | +0.19 | +1.00 | −0.07 | −0.04 | −0.01 | −0.22 | −0.21 |
| 23 | Xin Zhao | +0.18 | +0.32 | +0.18 | +0.10 | +0.16 | +0.16 | −0.14 |
| 24 | Rumble | +0.18 | +0.02 | +0.02 | +0.90 | +0.10 | −0.14 | −0.30 |
| 25 | Rek'Sai | +0.17 | +0.42 | −0.10 | +0.40 | +0.10 | −0.03 | +0.02 |
| 26 | Volibear | +0.17 | +0.29 | +0.26 | −0.03 | +0.03 | +0.24 | +0.16 |
| 27 | Malphite | +0.16 | +0.17 | +0.22 | +0.15 | +0.09 | +0.14 | +0.05 |
| 28 | Aphelios | +0.15 | −0.14 | −0.15 | +1.00 | +0.17 | – | −0.35 |
| 29 | Nautilus | +0.15 | +0.15 | +0.19 | +0.20 | +0.10 | +0.18 | −0.13 |
| 30 | Diana | +0.14 | +0.09 | +0.25 | +0.09 | +0.11 | +0.21 | −0.01 |
| 31 | Shyvana | +0.14 | −0.12 | −0.21 | +1.00 | +0.05 | +0.01 | +0.25 |
| 32 | Taric | +0.13 | +0.26 | +0.12 | +0.19 | +0.05 | −0.06 | −0.06 |
| 33 | Sylas | +0.13 | +0.12 | +0.09 | +0.12 | +0.28 | +0.11 | +0.03 |
| 34 | Zaahen | +0.12 | −0.13 | +0.47 | +0.01 | +0.10 | −0.03 | +0.44 |
| 35 | Warwick | +0.12 | +0.19 | +0.12 | +0.18 | +0.12 | +0.10 | −0.45 |
| 36 | Leona | +0.11 | +0.12 | +0.16 | +0.18 | +0.03 | +0.13 | −0.20 |
| 37 | Fiddlesticks | +0.11 | +0.28 | +0.04 | +0.23 | +0.01 | −0.10 | −0.22 |
| 38 | Dr. Mundo | +0.11 | +0.07 | +0.17 | +0.12 | +0.04 | +0.12 | +0.09 |
| 39 | Trundle | +0.10 | +0.26 | −0.00 | +0.07 | −0.02 | +0.22 | −0.01 |
| 40 | Quinn | +0.10 | +0.12 | +0.19 | +0.07 | +0.06 | – | −0.27 |
| 41 | Tahm Kench | +0.09 | +0.07 | +0.07 | +0.18 | +0.11 | +0.07 | −0.16 |
| 42 | Alistar | +0.09 | +0.17 | +0.26 | −0.05 | +0.07 | −0.23 | +0.02 |
| 43 | Sejuani | +0.08 | +0.11 | +0.13 | −0.10 | +0.11 | +0.07 | +0.40 |
| 44 | Yone | +0.08 | +0.59 | −0.06 | −0.38 | +0.18 | −0.07 | +0.15 |
| 45 | Gwen | +0.08 | −0.05 | +0.26 | +0.04 | +0.27 | −0.01 | −0.35 |
| 46 | Amumu | +0.08 | +0.07 | +0.01 | +0.17 | +0.05 | +0.12 | +0.17 |
| 47 | Galio | +0.07 | +0.11 | +0.09 | −0.08 | +0.11 | +0.29 | −0.11 |
| 48 | Mordekaiser | +0.07 | −0.04 | +0.06 | +0.30 | +0.13 | −0.08 | −0.06 |
| 49 | Hwei | +0.07 | +0.08 | +0.09 | +0.12 | +0.03 | – | −0.14 |
| 50 | Jarvan IV | +0.06 | +0.09 | −0.02 | +0.11 | +0.11 | +0.03 | +0.14 |
| 51 | Rakan | +0.06 | +0.00 | +0.19 | −0.11 | +0.08 | +0.15 | +0.23 |
| 52 | Shen | +0.06 | +0.06 | +0.02 | +0.15 | +0.03 | −0.04 | +0.21 |
| 53 | Nasus | +0.06 | +0.09 | −0.13 | +0.23 | +0.11 | +0.12 | −0.13 |
| 54 | Nilah | +0.05 | +0.01 | −0.01 | +0.16 | +0.27 | −0.11 | −0.27 |
| 55 | Irelia | +0.05 | +0.05 | −0.12 | +0.05 | +0.03 | +0.49 | +0.03 |
| 56 | Veigar | +0.04 | +0.06 | +0.04 | +0.05 | +0.06 | +0.08 | −0.12 |
| 57 | Kayn | +0.04 | +0.13 | −0.04 | −0.01 | +0.07 | +0.13 | +0.00 |
| 58 | Kled | +0.04 | +0.12 | +0.12 | −0.12 | +0.03 | −0.01 | +0.09 |
| 59 | Vel'Koz | +0.04 | +0.14 | +0.13 | −0.34 | +0.19 | +0.12 | +0.03 |
| 60 | Rell | +0.03 | +0.03 | +0.05 | +0.04 | +0.09 | −0.05 | −0.01 |
| 61 | Urgot | +0.03 | +0.09 | +0.13 | −0.18 | +0.13 | +0.03 | −0.18 |
| 62 | Naafiri | +0.03 | +0.13 | +0.09 | +0.01 | +0.13 | −0.32 | −0.25 |
| 63 | Ornn | +0.02 | +0.02 | −0.02 | +0.01 | +0.16 | +0.05 | −0.12 |
| 64 | Karthus | +0.02 | −0.03 | −0.01 | +0.05 | +0.09 | +0.13 | −0.17 |
| 65 | Braum | +0.02 | +0.01 | −0.02 | +0.10 | +0.11 | −0.01 | −0.23 |
| 66 | Heimerdinger | +0.02 | +0.14 | +0.13 | −0.18 | +0.11 | −0.21 | −0.13 |
| 67 | Karma | +0.02 | +0.01 | −0.03 | +0.07 | +0.08 | – | −0.13 |
| 68 | Vi | +0.01 | −0.03 | +0.01 | +0.04 | +0.01 | +0.01 | +0.12 |
| 69 | Nami | +0.01 | +0.04 | +0.01 | +0.02 | +0.05 | – | −0.23 |
| 70 | Gragas | +0.01 | −0.02 | −0.02 | −0.03 | +0.13 | −0.01 | +0.13 |
| 71 | Kha'Zix | +0.00 | −0.02 | +0.02 | +0.01 | −0.02 | −0.02 | +0.16 |
| 72 | Aurora | −0.00 | −0.01 | −0.02 | +0.04 | +0.07 | – | −0.26 |
| 73 | Evelynn | −0.00 | +0.07 | +0.08 | −0.12 | +0.02 | −0.03 | −0.29 |
| 74 | Nunu & Willump | −0.00 | −0.02 | +0.06 | −0.02 | +0.12 | −0.10 | −0.29 |
| 75 | Lulu | −0.01 | −0.01 | −0.10 | +0.05 | +0.10 | – | −0.14 |
| 76 | Garen | −0.01 | +0.02 | +0.08 | −0.20 | +0.12 | −0.01 | −0.23 |
| 77 | Kalista | −0.01 | −0.03 | +0.09 | −0.13 | +0.05 | – | −0.20 |
| 78 | Aatrox | −0.01 | −0.38 | +0.19 | +0.18 | +0.07 | +0.03 | −0.27 |
| 79 | Lee Sin | −0.02 | −0.04 | −0.29 | +0.16 | +0.12 | +0.14 | +0.07 |
| 80 | Draven | −0.02 | −0.02 | −0.02 | −0.05 | +0.07 | – | −0.11 |
| 81 | Sett | −0.02 | +0.04 | −0.11 | +0.09 | +0.03 | −0.16 | −0.14 |
| 82 | Renekton | −0.02 | −0.11 | +0.12 | −0.15 | +0.01 | −0.00 | +0.06 |
| 83 | Briar | −0.03 | −0.10 | −0.10 | +0.22 | +0.00 | −0.08 | −0.37 |
| 84 | Tristana | −0.03 | −0.02 | −0.01 | −0.09 | +0.05 | −0.03 | −0.21 |
| 85 | Akshan | −0.04 | −0.03 | −0.09 | +0.02 | +0.06 | −0.07 | −0.20 |
| 86 | Malzahar | −0.04 | −0.14 | −0.11 | +0.02 | +0.14 | +0.02 | +0.02 |
| 87 | Ambessa | −0.04 | −0.36 | −0.01 | +0.05 | +0.19 | −0.04 | +0.41 |
| 88 | Kog'Maw | −0.04 | −0.11 | −0.06 | +0.04 | +0.09 | −0.10 | −0.14 |
| 89 | Xerath | −0.05 | −0.04 | −0.05 | −0.09 | +0.04 | −0.02 | −0.16 |
| 90 | Sion | −0.05 | −0.06 | −0.12 | −0.03 | +0.03 | −0.04 | +0.01 |
| 91 | Brand | −0.05 | +0.06 | +0.08 | −0.27 | +0.02 | −0.22 | −0.24 |
| 92 | Graves | −0.05 | −0.29 | +0.21 | −0.18 | +0.20 | −0.10 | −0.27 |
| 93 | Akali | −0.05 | −0.08 | −0.08 | −0.03 | −0.00 | +0.00 | −0.11 |
| 94 | Illaoi | −0.06 | −0.09 | −0.05 | −0.06 | +0.07 | −0.11 | −0.18 |
| 95 | Soraka | −0.06 | −0.06 | −0.14 | +0.01 | +0.04 | – | −0.21 |
| 96 | Senna | −0.06 | −0.09 | −0.09 | −0.04 | +0.07 | – | −0.23 |
| 97 | Teemo | −0.06 | −0.05 | −0.00 | −0.19 | +0.05 | −0.10 | −0.18 |
| 98 | Pantheon | −0.06 | −0.08 | −0.08 | −0.05 | +0.01 | −0.18 | +0.11 |
| 99 | Skarner | −0.07 | −0.13 | −0.10 | −0.01 | +0.07 | −0.10 | −0.19 |
| 100 | Gnar | −0.07 | −0.10 | −0.18 | −0.05 | +0.14 | −0.08 | +0.03 |
| 101 | Blitzcrank | −0.07 | −0.14 | −0.08 | −0.06 | +0.04 | −0.06 | −0.10 |
| 102 | Poppy | −0.07 | −0.15 | −0.18 | −0.11 | +0.04 | +0.14 | +0.18 |
| 103 | Gangplank | −0.07 | −0.18 | −0.08 | −0.11 | +0.19 | −0.09 | −0.14 |
| 104 | Cho'Gath | −0.08 | −0.16 | −0.03 | −0.02 | −0.03 | −0.14 | −0.14 |
| 105 | LeBlanc | −0.08 | −0.12 | −0.05 | −0.02 | +0.05 | −0.24 | −0.29 |
| 106 | Rammus | −0.08 | +0.05 | −0.30 | −0.04 | +0.02 | −0.12 | +0.08 |
| 107 | Samira | −0.08 | −0.14 | −0.24 | −0.07 | +0.21 | +0.04 | −0.13 |
| 108 | Fizz | −0.09 | −0.17 | −0.13 | −0.12 | +0.15 | −0.12 | +0.04 |
| 109 | Tryndamere | −0.09 | −0.13 | −0.15 | +0.04 | +0.03 | −0.28 | +0.01 |
| 110 | Annie | −0.09 | +0.00 | +0.05 | −0.50 | +0.05 | – | −0.00 |
| 111 | Ekko | −0.09 | −0.06 | −0.16 | −0.04 | −0.05 | −0.01 | −0.33 |
| 112 | Ivern | −0.09 | −0.21 | −0.12 | −0.02 | +0.03 | +0.07 | −0.37 |
| 113 | Locke | −0.09 | −0.12 | −0.00 | −0.08 | −0.03 | −0.30 | −0.26 |
| 114 | Vex | −0.10 | −0.18 | −0.18 | +0.02 | −0.01 | – | −0.11 |
| 115 | Zyra | −0.10 | +0.01 | −0.32 | −0.02 | +0.07 | −0.24 | −0.14 |
| 116 | Janna | −0.10 | −0.28 | +0.14 | −0.29 | +0.05 | – | −0.17 |
| 117 | Singed | −0.11 | −0.10 | −0.26 | +0.08 | +0.04 | −0.32 | −0.15 |
| 118 | Jayce | −0.11 | −0.03 | −0.28 | −0.09 | +0.08 | −0.09 | −0.27 |
| 119 | Nidalee | −0.12 | −0.11 | −0.11 | −0.17 | +0.01 | – | −0.33 |
| 120 | Nocturne | −0.12 | −0.23 | −0.16 | −0.06 | +0.04 | −0.20 | +0.03 |
| 121 | Kennen | −0.13 | −0.18 | −0.20 | −0.13 | +0.05 | – | +0.04 |
| 122 | Twisted Fate | −0.13 | −0.06 | −0.18 | −0.23 | +0.07 | – | −0.36 |
| 123 | Sona | −0.14 | −0.20 | −0.21 | −0.19 | +0.10 | – | +0.07 |
| 124 | Vladimir | −0.14 | −0.18 | −0.18 | −0.08 | −0.06 | −0.17 | −0.14 |
| 125 | Kassadin | −0.14 | −0.20 | −0.17 | −0.20 | +0.06 | −0.33 | +0.36 |
| 126 | Caitlyn | −0.15 | −0.22 | −0.22 | −0.13 | +0.07 | – | −0.18 |
| 127 | Jhin | −0.15 | −0.19 | −0.18 | −0.24 | +0.12 | – | −0.25 |
| 128 | Bard | −0.17 | −0.21 | −0.26 | −0.18 | +0.06 | −0.20 | −0.19 |
| 129 | Ezreal | −0.18 | −0.28 | −0.26 | −0.18 | +0.04 | – | +0.03 |
| 130 | Jinx | −0.18 | −0.12 | −0.22 | −0.35 | +0.06 | – | −0.32 |
| 131 | Seraphine | −0.18 | −0.27 | −0.28 | −0.11 | +0.03 | – | −0.21 |
| 132 | Orianna | −0.19 | −0.27 | −0.27 | −0.22 | +0.12 | – | −0.17 |
| 133 | Lillia | −0.19 | −0.25 | −0.26 | −0.29 | +0.07 | −0.16 | +0.04 |
| 134 | Ziggs | −0.19 | −0.25 | −0.25 | −0.29 | +0.15 | – | −0.21 |
| 135 | Shaco | −0.19 | −0.19 | +0.01 | −0.63 | +0.03 | −0.21 | −0.14 |
| 136 | Zed | −0.21 | −0.62 | −0.00 | −0.35 | −0.01 | −0.05 | +0.55 |
| 137 | Elise | −0.21 | −0.24 | −0.38 | −0.13 | +0.01 | – | −0.19 |
| 138 | Azir | −0.22 | +0.00 | +0.00 | −1.00 | +0.09 | – | −0.17 |
| 139 | Mel | −0.22 | −0.30 | −0.31 | −0.29 | +0.12 | – | −0.07 |
| 140 | Aurelion Sol | −0.22 | −0.31 | −0.31 | −0.23 | +0.09 | −0.27 | −0.17 |
| 141 | Katarina | −0.22 | −0.18 | −0.33 | −0.44 | +0.04 | −0.08 | −0.15 |
| 142 | Viktor | −0.24 | +0.03 | −0.06 | −1.00 | +0.04 | – | −0.23 |
| 143 | Lux | −0.24 | −0.09 | −0.47 | −0.40 | +0.07 | – | −0.15 |
| 144 | Varus | −0.25 | −0.03 | −0.04 | −1.00 | +0.04 | – | −0.21 |
| 145 | Zoe | −0.25 | −0.30 | −0.31 | −0.38 | +0.07 | −0.27 | −0.19 |
| 146 | Twitch | −0.26 | −0.33 | −0.31 | −0.34 | +0.04 | – | −0.23 |
| 147 | Taliyah | −0.27 | −0.09 | −0.09 | −1.00 | +0.07 | – | −0.07 |
| 148 | Hecarim | −0.27 | −0.30 | −0.33 | −0.33 | +0.04 | −0.42 | −0.29 |
| 149 | Renata Glasc | −0.28 | −0.34 | −0.35 | −0.37 | +0.04 | – | −0.23 |
| 150 | Lucian | −0.30 | −0.20 | −0.19 | −1.00 | +0.05 | −0.10 | +0.03 |
| 151 | Neeko | −0.31 | −0.17 | −0.19 | −1.00 | +0.08 | −0.17 | −0.22 |
| 152 | Syndra | −0.33 | −0.41 | −0.42 | −0.45 | +0.05 | – | −0.18 |
| 153 | Miss Fortune | −0.33 | −0.20 | −0.19 | −1.00 | +0.09 | – | −0.28 |
| 154 | Xayah | −0.39 | −0.99 | −0.19 | −0.38 | +0.11 | – | +0.05 |
| 155 | Riven | −0.41 | −0.13 | −1.00 | −0.43 | +0.04 | −0.31 | −0.28 |
| 156 | Zilean | −0.42 | −0.23 | −0.46 | −1.00 | +0.02 | – | −0.15 |
| 157 | Milio | −0.47 | −0.82 | −0.04 | −1.00 | +0.10 | – | −0.48 |
| 158 | Cassiopeia | −0.51 | −1.00 | −0.06 | −1.00 | +0.10 | – | −0.13 |
| 159 | Ahri | −0.52 | −0.74 | −0.77 | −0.48 | +0.01 | – | +0.11 |
| 160 | Yuumi | −0.60 | −1.00 | −0.34 | −1.00 | +0.02 | −0.50 | −0.45 |
| 161 | Pyke | −0.62 | −1.00 | −0.19 | −1.00 | −0.07 | −1.00 | −0.16 |
| 162 | Ryze | −0.64 | −0.33 | −1.00 | −1.00 | +0.09 | −1.00 | −0.33 |
| 163 | Sivir | −0.65 | −1.00 | −0.82 | −0.60 | +0.01 | −0.55 | −0.34 |
| 164 | Kai'Sa | −0.66 | −1.00 | −0.50 | −1.00 | +0.03 | – | −0.43 |
| 165 | Talon | −0.67 | −1.00 | −0.41 | −1.00 | −0.01 | −1.00 | −0.27 |
| 166 | Morgana | −0.67 | −0.90 | −1.00 | −0.85 | +0.07 | −0.28 | −0.17 |
| 167 | Zeri | −0.76 | −1.00 | −1.00 | −1.00 | +0.07 | – | +0.10 |
| 168 | Smolder | −0.77 | −1.00 | −1.00 | −1.00 | +0.13 | – | −0.22 |
| 169 | Lissandra | −0.78 | −1.00 | −1.00 | −1.00 | +0.01 | – | −0.03 |
| 170 | Yunara | −0.78 | −1.00 | −1.00 | −1.00 | +0.11 | – | −0.34 |
| 171 | Thresh | −0.79 | −1.00 | −1.00 | −1.00 | +0.11 | −1.00 | −0.13 |
| 172 | Qiyana | −0.81 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | −0.08 |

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

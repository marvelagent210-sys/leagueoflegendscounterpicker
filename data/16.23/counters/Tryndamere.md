# Counters to Tryndamere (patch 26.23)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Tryndamere: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Tryndamere wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Tryndamere --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Vayne | +0.84 | +1.00 | +1.00 | +1.00 | +0.23 | +1.00 | +0.19 |
| 2 | Malphite | +0.83 | +1.00 | +1.00 | +1.00 | +0.14 | – | +0.46 |
| 3 | Teemo | +0.82 | +1.00 | +1.00 | +1.00 | +0.14 | +1.00 | +0.04 |
| 4 | Fiora | +0.82 | +1.00 | +1.00 | +1.00 | −0.01 | – | +0.74 |
| 5 | Jax | +0.81 | +1.00 | +1.00 | +1.00 | +0.09 | – | +0.34 |
| 6 | Yasuo | +0.81 | +1.00 | +1.00 | +1.00 | +0.10 | – | +0.30 |
| 7 | Kalista | +0.81 | +1.00 | +1.00 | +1.00 | +0.22 | +1.00 | −0.55 |
| 8 | Nasus | +0.79 | +1.00 | +1.00 | +1.00 | +0.01 | – | +0.21 |
| 9 | Tahm Kench | +0.79 | +1.00 | +1.00 | +1.00 | +0.10 | – | −0.11 |
| 10 | Darius | +0.79 | +1.00 | +1.00 | +1.00 | +0.09 | – | −0.10 |
| 11 | Illaoi | +0.79 | +1.00 | +1.00 | +1.00 | +0.10 | – | −0.13 |
| 12 | Dr. Mundo | +0.79 | +1.00 | +1.00 | +1.00 | +0.08 | – | −0.12 |
| 13 | Taric | +0.78 | +1.00 | +1.00 | +1.00 | +0.05 | – | −0.03 |
| 14 | Zaahen | +0.78 | +1.00 | +1.00 | +1.00 | +0.17 | – | −0.41 |
| 15 | Kled | +0.78 | +1.00 | +1.00 | +1.00 | −0.00 | – | +0.04 |
| 16 | Zac | +0.77 | +0.99 | +1.00 | +0.99 | +0.00 | – | −0.04 |
| 17 | Aatrox | +0.77 | +1.00 | +1.00 | +1.00 | +0.14 | – | −0.60 |
| 18 | Yorick | +0.76 | +1.00 | +1.00 | +1.00 | −0.03 | – | −0.17 |
| 19 | Braum | +0.76 | +1.00 | +1.00 | +1.00 | −0.01 | – | −0.33 |
| 20 | Trundle | +0.68 | +0.50 | +1.00 | +1.00 | −0.06 | – | +0.98 |
| 21 | Karma | +0.40 | +1.00 | +1.00 | −1.00 | +0.12 | +0.88 | −0.14 |
| 22 | Lulu | +0.36 | +0.00 | +1.00 | +1.00 | +0.14 | −1.00 | −0.24 |
| 23 | Ivern | +0.34 | +0.91 | +0.91 | −1.00 | +0.09 | +1.00 | −0.60 |
| 24 | Rumble | +0.33 | +1.00 | +1.00 | −1.00 | +0.08 | – | −0.30 |
| 25 | Poppy | +0.30 | −1.00 | +1.00 | +1.00 | +0.28 | – | +0.52 |
| 26 | Morgana | +0.28 | +0.87 | +1.00 | −1.00 | +0.19 | +0.00 | −0.27 |
| 27 | Quinn | +0.19 | +1.00 | +1.00 | −1.00 | +0.20 | −1.00 | −0.71 |
| 28 | Singed | +0.19 | +0.20 | +0.27 | +0.27 | −0.01 | – | −0.02 |
| 29 | Elise | +0.18 | +0.94 | +0.93 | −1.00 | +0.23 | −1.00 | −0.48 |
| 30 | Sivir | +0.17 | +1.00 | +1.00 | −1.00 | +0.04 | −1.00 | −0.63 |
| 31 | Heimerdinger | +0.10 | −1.00 | +1.00 | +1.00 | +0.12 | −1.00 | −0.27 |
| 32 | Warwick | +0.02 | +1.00 | −1.00 | +0.00 | +0.13 | – | +0.00 |
| 33 | Anivia | +0.02 | −0.07 | +0.18 | −0.06 | −0.09 | +0.17 | −0.01 |
| 34 | Kog'Maw | +0.02 | +0.00 | +0.00 | +0.00 | +0.28 | +0.00 | −0.53 |
| 35 | Sion | +0.00 | +0.00 | +0.00 | +0.00 | +0.02 | – | −0.06 |
| 36 | Jinx | −0.08 | +0.42 | +0.42 | −1.00 | +0.17 | −1.00 | −0.31 |
| 37 | Xayah | −0.20 | −1.00 | −1.00 | +1.00 | +0.18 | +1.00 | −0.59 |
| 38 | Master Yi | −0.22 | +0.00 | −1.00 | +0.00 | +0.10 | – | +0.84 |
| 39 | Cho'Gath | −0.28 | −1.00 | +0.80 | −1.00 | +0.06 | – | −0.23 |
| 40 | Twisted Fate | −0.29 | −1.00 | +1.00 | −1.00 | +0.12 | −1.00 | −0.18 |
| 41 | Ashe | −0.30 | −1.00 | +1.00 | −1.00 | +0.19 | −1.00 | −0.55 |
| 42 | Varus | −0.31 | +1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.34 |
| 43 | Hwei | −0.33 | −0.95 | +0.84 | −1.00 | +0.02 | −1.00 | −0.17 |
| 44 | Rakan | −0.38 | −1.00 | −1.00 | +1.00 | +0.15 | −1.00 | +0.02 |
| 45 | Kennen | −0.39 | −1.00 | −1.00 | +1.00 | +0.05 | −0.97 | −0.02 |
| 46 | Bard | −0.55 | −0.03 | −1.00 | −1.00 | +0.11 | −1.00 | −0.11 |
| 47 | Lillia | −0.59 | −1.00 | −1.00 | −1.00 | −0.00 | +1.00 | +0.27 |
| 48 | Annie | −0.59 | −1.00 | −1.00 | −1.00 | +0.13 | +1.00 | −0.19 |
| 49 | K'Sante | −0.61 | −1.00 | −1.00 | −1.00 | +0.24 | +1.00 | −0.94 |
| 50 | Aphelios | −0.62 | −1.00 | −1.00 | −1.00 | +0.11 | +1.00 | −0.74 |
| 51 | Zeri | −0.64 | −1.00 | −1.00 | −1.00 | −0.03 | +1.00 | −0.67 |
| 52 | Rengar | −0.68 | −1.00 | −1.00 | −1.00 | +0.49 | – | +0.36 |
| 53 | Nilah | −0.71 | −1.00 | −1.00 | −1.00 | +0.53 | – | −0.42 |
| 54 | Ambessa | −0.72 | −1.00 | −1.00 | −1.00 | +0.30 | – | +0.18 |
| 55 | Jarvan IV | −0.73 | −1.00 | −1.00 | −1.00 | +0.12 | – | +0.54 |
| 56 | Udyr | −0.74 | −1.00 | −1.00 | −1.00 | +0.01 | – | +0.60 |
| 57 | Skarner | −0.75 | −1.00 | −1.00 | −1.00 | +0.16 | – | +0.07 |
| 58 | Zed | −0.75 | −1.00 | −1.00 | −1.00 | +0.03 | – | +0.44 |
| 59 | Pantheon | −0.75 | −1.00 | −1.00 | −1.00 | +0.12 | – | +0.14 |
| 60 | Hecarim | −0.75 | −1.00 | −1.00 | −1.00 | +0.15 | – | +0.04 |
| 61 | Ornn | −0.75 | −1.00 | −1.00 | −1.00 | +0.23 | – | −0.22 |
| 62 | Cassiopeia | −0.75 | −0.85 | −1.00 | −1.00 | +0.09 | −1.00 | −0.10 |
| 63 | Lee Sin | −0.76 | −1.00 | −1.00 | −1.00 | +0.13 | – | −0.03 |
| 64 | Amumu | −0.76 | −1.00 | −1.00 | −1.00 | +0.08 | – | +0.11 |
| 65 | Xin Zhao | −0.76 | −1.00 | −1.00 | −1.00 | +0.17 | – | −0.14 |
| 66 | Nocturne | −0.76 | −1.00 | −1.00 | −1.00 | −0.03 | – | +0.43 |
| 67 | Sejuani | −0.76 | −1.00 | −1.00 | −1.00 | +0.05 | – | +0.18 |
| 68 | Camille | −0.76 | −1.00 | −1.00 | −1.00 | +0.05 | – | +0.15 |
| 69 | Riven | −0.76 | −1.00 | −1.00 | −1.00 | +0.15 | – | −0.18 |
| 70 | Shen | −0.77 | −1.00 | −1.00 | −1.00 | +0.13 | – | −0.17 |
| 71 | Gwen | −0.77 | −1.00 | −1.00 | −1.00 | +0.02 | – | +0.18 |
| 72 | Shyvana | −0.77 | −1.00 | −1.00 | −1.00 | +0.11 | – | −0.14 |
| 73 | Yone | −0.77 | −1.00 | −1.00 | −1.00 | +0.10 | – | −0.12 |
| 74 | Mordekaiser | −0.77 | −1.00 | −1.00 | −1.00 | +0.08 | – | −0.08 |
| 75 | Jayce | −0.77 | −1.00 | −1.00 | −1.00 | +0.10 | – | −0.17 |
| 76 | Rammus | −0.77 | −1.00 | −1.00 | −1.00 | −0.00 | – | +0.12 |
| 77 | Leona | −0.77 | −1.00 | −1.00 | −1.00 | +0.03 | – | +0.02 |
| 78 | Kha'Zix | −0.77 | −1.00 | −1.00 | −1.00 | −0.06 | – | +0.27 |
| 79 | Aurelion Sol | −0.77 | −1.00 | −1.00 | −1.00 | +0.19 | −1.00 | −0.03 |
| 80 | Maokai | −0.78 | −1.00 | −1.00 | −1.00 | +0.08 | – | −0.20 |
| 81 | Kayn | −0.78 | −1.00 | −1.00 | −1.00 | +0.14 | – | −0.38 |
| 82 | Fizz | −0.78 | −1.00 | −1.00 | −1.00 | +0.05 | – | −0.13 |
| 83 | Ahri | −0.78 | −1.00 | −1.00 | −1.00 | +0.11 | −1.00 | +0.08 |
| 84 | Nunu & Willump | −0.78 | −1.00 | −1.00 | −1.00 | +0.08 | – | −0.27 |
| 85 | Diana | −0.78 | −1.00 | −1.00 | −1.00 | +0.10 | – | −0.32 |
| 86 | Sylas | −0.78 | −1.00 | −1.00 | −1.00 | +0.17 | – | −0.55 |
| 87 | Nautilus | −0.78 | −1.00 | −1.00 | −1.00 | +0.08 | −1.00 | +0.17 |
| 88 | Kassadin | −0.78 | −1.00 | −1.00 | −1.00 | +0.00 | – | −0.07 |
| 89 | Ziggs | −0.78 | −1.00 | −1.00 | −1.00 | +0.10 | −1.00 | +0.06 |
| 90 | Sett | −0.78 | −1.00 | −1.00 | −1.00 | +0.05 | – | −0.24 |
| 91 | Garen | −0.78 | −1.00 | −1.00 | −1.00 | +0.12 | – | −0.48 |
| 92 | Gangplank | −0.79 | −1.00 | −1.00 | −1.00 | +0.09 | – | −0.40 |
| 93 | Neeko | −0.79 | −1.00 | −1.00 | −1.00 | +0.17 | −1.00 | −0.22 |
| 94 | Gnar | −0.79 | −1.00 | −1.00 | −1.00 | +0.24 | −1.00 | −0.47 |
| 95 | Volibear | −0.79 | −1.00 | −1.00 | −1.00 | +0.04 | – | −0.30 |
| 96 | Lissandra | −0.79 | −1.00 | −1.00 | −1.00 | +0.09 | −1.00 | −0.02 |
| 97 | Aurora | −0.79 | −1.00 | −1.00 | −1.00 | +0.11 | −1.00 | −0.10 |
| 98 | Alistar | −0.79 | −1.00 | −1.00 | −1.00 | +0.03 | – | −0.29 |
| 99 | Vel'Koz | −0.79 | −1.00 | −1.00 | −1.00 | +0.19 | −1.00 | −0.34 |
| 100 | Ryze | −0.79 | −1.00 | −1.00 | −1.00 | +0.11 | −1.00 | −0.15 |
| 101 | Briar | −0.79 | −1.00 | −1.00 | −1.00 | +0.12 | – | −0.61 |
| 102 | Bel'Veth | −0.79 | −1.00 | −1.00 | −1.00 | +0.09 | – | −0.52 |
| 103 | Kayle | −0.79 | −1.00 | −1.00 | −1.00 | +0.24 | −1.00 | −0.56 |
| 104 | Shaco | −0.79 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.24 |
| 105 | Taliyah | −0.79 | −1.00 | −1.00 | −1.00 | +0.08 | −1.00 | −0.10 |
| 106 | Qiyana | −0.79 | −1.00 | −1.00 | −1.00 | +0.09 | – | −0.55 |
| 107 | Janna | −0.79 | −1.00 | −1.00 | −1.00 | +0.15 | −1.00 | −0.32 |
| 108 | Azir | −0.79 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | +0.00 |
| 109 | Blitzcrank | −0.79 | −1.00 | −1.00 | −1.00 | +0.17 | −1.00 | −0.39 |
| 110 | Renekton | −0.80 | −1.00 | −1.00 | −1.00 | −0.04 | – | −0.23 |
| 111 | Rell | −0.80 | −1.00 | −1.00 | −1.00 | +0.10 | −1.00 | −0.25 |
| 112 | Gragas | −0.80 | −1.00 | −1.00 | −1.00 | +0.11 | −1.00 | −0.28 |
| 113 | Katarina | −0.80 | −1.00 | −1.00 | −1.00 | −0.05 | – | −0.24 |
| 114 | Naafiri | −0.80 | −1.00 | −1.00 | −1.00 | +0.06 | – | −0.58 |
| 115 | Swain | −0.80 | −1.00 | −1.00 | −1.00 | +0.13 | −1.00 | −0.38 |
| 116 | Veigar | −0.80 | −1.00 | −1.00 | −1.00 | +0.08 | −1.00 | −0.22 |
| 117 | Syndra | −0.80 | −1.00 | −1.00 | −1.00 | +0.10 | −1.00 | −0.30 |
| 118 | Akshan | −0.80 | −1.00 | −1.00 | −1.00 | +0.12 | −1.00 | −0.39 |
| 119 | Malzahar | −0.80 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.19 |
| 120 | Draven | −0.80 | −1.00 | −1.00 | −1.00 | +0.17 | −1.00 | −0.56 |
| 121 | Karthus | −0.80 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.14 |
| 122 | Lux | −0.80 | −1.00 | −1.00 | −1.00 | +0.15 | −1.00 | −0.50 |
| 123 | Senna | −0.80 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | −0.23 |
| 124 | Locke | −0.80 | −1.00 | −1.00 | −1.00 | +0.01 | – | −0.49 |
| 125 | Urgot | −0.80 | −1.00 | −1.00 | −1.00 | +0.18 | −1.00 | −0.61 |
| 126 | Viego | −0.80 | −1.00 | −1.00 | −1.00 | +0.06 | – | −0.67 |
| 127 | Vi | −0.81 | −1.00 | −1.00 | −1.00 | −0.09 | – | −0.23 |
| 128 | Zoe | −0.81 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.31 |
| 129 | Yunara | −0.81 | −1.00 | −1.00 | −1.00 | +0.18 | −1.00 | −0.66 |
| 130 | Soraka | −0.81 | −1.00 | −1.00 | −1.00 | +0.00 | −1.00 | −0.14 |
| 131 | Jhin | −0.81 | −1.00 | −1.00 | −1.00 | +0.08 | −1.00 | −0.39 |
| 132 | Lucian | −0.81 | −1.00 | −1.00 | −1.00 | +0.13 | −1.00 | −0.53 |
| 133 | LeBlanc | −0.81 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.34 |
| 134 | Caitlyn | −0.81 | −1.00 | −1.00 | −1.00 | +0.16 | −1.00 | −0.63 |
| 135 | Olaf | −0.81 | −1.00 | −1.00 | −1.00 | +0.03 | – | −0.62 |
| 136 | Galio | −0.81 | −1.00 | −1.00 | −1.00 | −0.03 | – | −0.48 |
| 137 | Zyra | −0.81 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.37 |
| 138 | Samira | −0.81 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | −0.34 |
| 139 | Talon | −0.81 | −1.00 | −1.00 | −1.00 | −0.02 | – | −0.51 |
| 140 | Rek'Sai | −0.81 | −1.00 | −1.00 | −1.00 | −0.14 | – | −0.16 |
| 141 | Fiddlesticks | −0.81 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | −0.17 |
| 142 | Mel | −0.81 | −1.00 | −1.00 | −1.00 | +0.10 | −1.00 | −0.53 |
| 143 | Irelia | −0.81 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.58 |
| 144 | Tristana | −0.81 | −1.00 | −1.00 | −1.00 | +0.13 | −1.00 | −0.62 |
| 145 | Zilean | −0.81 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.40 |
| 146 | Vex | −0.81 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | −0.30 |
| 147 | Corki | −0.81 | −1.00 | −1.00 | −1.00 | +0.14 | −1.00 | −0.64 |
| 148 | Seraphine | −0.81 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.41 |
| 149 | Wukong | −0.81 | −1.00 | −1.00 | −1.00 | −0.10 | – | −0.32 |
| 150 | Viktor | −0.81 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | −0.40 |
| 151 | Yuumi | −0.81 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.34 |
| 152 | Miss Fortune | −0.81 | −1.00 | −1.00 | −1.00 | +0.11 | −1.00 | −0.59 |
| 153 | Nami | −0.81 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | −0.49 |
| 154 | Ezreal | −0.81 | −1.00 | −1.00 | −1.00 | +0.10 | −1.00 | −0.59 |
| 155 | Twitch | −0.82 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.48 |
| 156 | Brand | −0.82 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.42 |
| 157 | Ekko | −0.82 | −1.00 | −1.00 | −1.00 | −0.06 | – | −0.52 |
| 158 | Xerath | −0.82 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.46 |
| 159 | Milio | −0.82 | −1.00 | −1.00 | −1.00 | +0.16 | −1.00 | −0.85 |
| 160 | Vladimir | −0.82 | −1.00 | −1.00 | −1.00 | −0.02 | −1.00 | −0.30 |
| 161 | Sona | −0.82 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | −0.58 |
| 162 | Orianna | −0.82 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | −0.51 |
| 163 | Smolder | −0.82 | −1.00 | −1.00 | −1.00 | +0.08 | −1.00 | −0.71 |
| 164 | Kindred | −0.83 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | −0.60 |
| 165 | Evelynn | −0.83 | −1.00 | −1.00 | −1.00 | −0.13 | – | −0.51 |
| 166 | Graves | −0.83 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | −0.78 |
| 167 | Thresh | −0.83 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | −0.43 |
| 168 | Akali | −0.83 | −1.00 | −1.00 | −1.00 | −0.18 | – | −0.43 |
| 169 | Renata Glasc | −0.84 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −1.00 |
| 170 | Kai'Sa | −0.85 | −1.00 | −1.00 | −1.00 | −0.13 | −1.00 | −0.64 |
| 171 | Nidalee | −0.85 | −1.00 | −1.00 | −1.00 | −0.21 | −1.00 | −0.46 |
| 172 | Pyke | −0.86 | −1.00 | −1.00 | −1.00 | −0.20 | −1.00 | −0.67 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Tryndamere's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Tryndamere's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Tryndamere` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Teemo (net +0.86)

- **0.57** blind: Blinding Dart's blind makes Tryndamere's basic attacks miss for 3 s. Blind for 3 s on a 7 s cooldown. (Teemo Q Blinding Dart → Tryndamere basic attacks)
- **0.29** range: Teemo's basic attacks reach 325 units farther than Tryndamere's (500 vs 175 attack range). Tryndamere closes the gap with Spinning Slash. (Teemo basic attacks → Tryndamere basic attacks)

#### 2. Lulu (net +0.74)

- **0.40** disarm: Whimsy disarms Tryndamere for 2 s: no basic attacks. Disarm for 2 s on a 18 s cooldown. (Lulu W Whimsy → Tryndamere basic attacks)
- **0.34** range: Lulu's basic attacks reach 375 units farther than Tryndamere's (550 vs 175 attack range). Tryndamere closes the gap with Spinning Slash. (Lulu basic attacks → Tryndamere basic attacks)

#### 3. Singed (net +0.66)

- **0.39** grounding: Mega Adhesive grounds Tryndamere, who then can't cast Spinning Slash. Grounded while in the area; 13 s cooldown. (Singed W Mega Adhesive → Tryndamere E Spinning Slash)
- **0.18** anti-heal: Insanity Potion's Grievous Wounds cuts Tryndamere's healing from Bloodlust by 40%. (Singed R Insanity Potion → Tryndamere Q Bloodlust)
- **0.09** anti-heal: Poison Trail's Grievous Wounds cuts Tryndamere's healing from Bloodlust by 40%. while under the effects of. (Singed Q Poison Trail → Tryndamere Q Bloodlust)

#### 4. Jinx (net +0.60)

- **0.35** dash stop: Flame Chompers!'s knockdown can stop Tryndamere's Spinning Slash mid-dash. Must land during the dash. Fails if the dashing unit is crowd control immune, displacement immune, untargetable or spell shielded. (Jinx E Flame Chompers! → Tryndamere E Spinning Slash)
- **0.25** range: Jinx's basic attacks reach 350 units farther than Tryndamere's (525 vs 175 attack range). Tryndamere closes the gap with Spinning Slash. (Jinx basic attacks → Tryndamere basic attacks)

#### 5. Cassiopeia (net +0.59)

- **0.38** grounding: Miasma grounds Tryndamere, who then can't cast Spinning Slash. Grounded while in the area; 16 s cooldown. (Cassiopeia W Miasma → Tryndamere E Spinning Slash)
- **0.21** range: Cassiopeia's basic attacks reach 375 units farther than Tryndamere's (550 vs 175 attack range). Tryndamere closes the gap with Spinning Slash. (Cassiopeia basic attacks → Tryndamere basic attacks)

#### 6. Viktor (net +0.59)

- **0.31** dash stop: Gravity Field's knockdown can stop Tryndamere's Spinning Slash mid-dash. Must land during the dash. Fails if the dashing unit is crowd control immune, displacement immune, untargetable or spell shielded. (Viktor W Gravity Field → Tryndamere E Spinning Slash)
- **0.28** range: Viktor's basic attacks reach 350 units farther than Tryndamere's (525 vs 175 attack range). Tryndamere closes the gap with Spinning Slash. (Viktor basic attacks → Tryndamere basic attacks)

#### 7. Hwei (net +0.56)

- **0.35** dash stop: Grim Visage's knockdown can stop Tryndamere's Spinning Slash mid-dash. Must land during the dash. Fails if the dashing unit is crowd control immune, displacement immune, untargetable or spell shielded. (Hwei Q Grim Visage → Tryndamere E Spinning Slash)
- **0.21** range: Hwei's basic attacks reach 375 units farther than Tryndamere's (550 vs 175 attack range). Tryndamere closes the gap with Spinning Slash. (Hwei basic attacks → Tryndamere basic attacks)

#### 8. Ahri (net +0.53)

- **0.32** dash stop: Charm's knockdown can stop Tryndamere's Spinning Slash mid-dash. Must land during the dash. Fails if the dashing unit is crowd control immune, displacement immune, untargetable or spell shielded. (Ahri E Charm → Tryndamere E Spinning Slash)
- **0.21** range: Ahri's basic attacks reach 375 units farther than Tryndamere's (550 vs 175 attack range). Tryndamere closes the gap with Spinning Slash. (Ahri basic attacks → Tryndamere basic attacks)

#### 9. Vex (net +0.53)

- **0.28** dash stop: Doom 'n Gloom's knockdown can stop Tryndamere's Spinning Slash mid-dash. Must land during the dash. Fails if the dashing unit is crowd control immune, displacement immune, untargetable or spell shielded. (Vex I Doom 'n Gloom → Tryndamere E Spinning Slash)
- **0.25** range: Vex's basic attacks reach 375 units farther than Tryndamere's (550 vs 175 attack range). Tryndamere closes the gap with Spinning Slash. (Vex basic attacks → Tryndamere basic attacks)

#### 10. Veigar (net +0.52)

- **0.30** dash stop: Event Horizon's knockdown can stop Tryndamere's Spinning Slash mid-dash. Must land during the dash. Fails if the dashing unit is crowd control immune, displacement immune, untargetable or spell shielded. (Veigar E Event Horizon → Tryndamere E Spinning Slash)
- **0.22** range: Veigar's basic attacks reach 375 units farther than Tryndamere's (550 vs 175 attack range). Tryndamere closes the gap with Spinning Slash. (Veigar basic attacks → Tryndamere basic attacks)

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Teemo | +0.86 | 0.86 | 0.00 | blind (Blinding Dart) |
| 2 | Lulu | +0.74 | 0.74 | 0.00 | disarm (Whimsy) |
| 3 | Singed | +0.66 | 0.66 | 0.00 |  |
| 4 | Jinx | +0.60 | 0.60 | 0.00 |  |
| 5 | Cassiopeia | +0.59 | 0.59 | 0.00 |  |
| 6 | Viktor | +0.59 | 0.59 | 0.00 |  |
| 7 | Hwei | +0.56 | 0.56 | 0.00 |  |
| 8 | Ahri | +0.53 | 0.53 | 0.00 |  |
| 9 | Vex | +0.53 | 0.53 | 0.00 |  |
| 10 | Veigar | +0.52 | 0.52 | 0.00 |  |
| 11 | Poppy | +0.50 | 0.50 | 0.00 | dash stop (Steadfast Presence) |
| 12 | Jax | +0.46 | 0.46 | 0.00 | attack dodge (Counter Strike) |
| 13 | Varus | +0.45 | 0.45 | 0.00 |  |
| 14 | Nasus | +0.43 | 0.43 | 0.00 | attack speed slow (Wither) |
| 15 | Rammus | +0.43 | 0.43 | 0.00 | attack reflect (Defensive Ball Curl) |
| 16 | Shen | +0.43 | 0.43 | 0.00 | attack block (Spirit's Refuge) |
| 17 | Malzahar | +0.42 | 0.42 | 0.00 |  |
| 18 | Aphelios | +0.41 | 0.41 | 0.00 |  |
| 19 | Kindred | +0.41 | 0.41 | 0.00 |  |
| 20 | Sivir | +0.41 | 0.41 | 0.00 |  |
| 21 | Zeri | +0.41 | 0.41 | 0.00 |  |
| 22 | Milio | +0.40 | 0.40 | 0.00 |  |
| 23 | Nilah | +0.40 | 0.40 | 0.00 | attack dodge (Jubilant Veil) |
| 24 | Twitch | +0.40 | 0.40 | 0.00 |  |
| 25 | Vayne | +0.40 | 0.40 | 0.00 |  |
| 26 | Zac | +0.40 | 0.40 | 0.00 | dash stop (Stretching Strikes) |
| 27 | Lissandra | +0.39 | 0.39 | 0.00 |  |
| 28 | Sona | +0.39 | 0.39 | 0.00 |  |
| 29 | Twisted Fate | +0.38 | 0.38 | 0.00 |  |
| 30 | Ashe | +0.36 | 0.36 | 0.00 |  |
| 31 | Caitlyn | +0.36 | 0.36 | 0.00 |  |
| 32 | Kayle | +0.36 | 0.36 | 0.00 |  |
| 33 | Renata Glasc | +0.36 | 0.36 | 0.00 |  |
| 34 | Tristana | +0.36 | 0.36 | 0.00 |  |
| 35 | Yunara | +0.36 | 0.36 | 0.00 |  |
| 36 | Janna | +0.34 | 0.34 | 0.00 |  |
| 37 | Kai'Sa | +0.34 | 0.34 | 0.00 |  |
| 38 | Quinn | +0.34 | 0.34 | 0.00 |  |
| 39 | Xayah | +0.34 | 0.34 | 0.00 |  |
| 40 | Kalista | +0.32 | 0.32 | 0.00 |  |
| 41 | Senna | +0.32 | 0.32 | 0.00 |  |
| 42 | Bard | +0.31 | 0.31 | 0.00 |  |
| 43 | Lucian | +0.31 | 0.31 | 0.00 |  |
| 44 | Corki | +0.30 | 0.30 | 0.00 |  |
| 45 | Elise | +0.30 | 0.30 | 0.00 |  |
| 46 | Ezreal | +0.30 | 0.30 | 0.00 |  |
| 47 | Miss Fortune | +0.30 | 0.30 | 0.00 |  |
| 48 | Zilean | +0.30 | 0.30 | 0.00 |  |
| 49 | Zoe | +0.30 | 0.30 | 0.00 |  |
| 50 | Akshan | +0.29 | 0.29 | 0.00 |  |
| 51 | Gnar | +0.29 | 0.29 | 0.00 |  |
| 52 | Malphite | +0.28 | 0.28 | 0.00 |  |
| 53 | Aurora | +0.27 | 0.27 | 0.00 |  |
| 54 | Kennen | +0.27 | 0.27 | 0.00 |  |
| 55 | Lux | +0.27 | 0.27 | 0.00 |  |
| 56 | Yuumi | +0.27 | 0.27 | 0.00 |  |
| 57 | Jayce | +0.26 | 0.26 | 0.00 |  |
| 58 | Morgana | +0.26 | 0.26 | 0.00 |  |
| 59 | Nidalee | +0.26 | 0.26 | 0.00 |  |
| 60 | Samira | +0.26 | 0.26 | 0.00 |  |
| 61 | Azir | +0.25 | 0.25 | 0.00 |  |
| 62 | Jhin | +0.25 | 0.25 | 0.00 |  |
| 63 | Mel | +0.25 | 0.25 | 0.00 |  |
| 64 | Seraphine | +0.25 | 0.25 | 0.00 |  |
| 65 | Soraka | +0.25 | 0.25 | 0.00 |  |
| 66 | Ziggs | +0.25 | 0.25 | 0.00 |  |
| 67 | Anivia | +0.24 | 0.24 | 0.00 |  |
| 68 | Heimerdinger | +0.24 | 0.24 | 0.00 |  |
| 69 | Kog'Maw | +0.24 | 0.24 | 0.00 |  |
| 70 | Zyra | +0.24 | 0.24 | 0.00 |  |
| 71 | Orianna | +0.23 | 0.23 | 0.00 |  |
| 72 | Taliyah | +0.23 | 0.23 | 0.00 |  |
| 73 | Vel'Koz | +0.23 | 0.23 | 0.00 |  |
| 74 | Xerath | +0.23 | 0.23 | 0.00 |  |
| 75 | Annie | +0.22 | 0.22 | 0.00 |  |
| 76 | Ryze | +0.22 | 0.22 | 0.00 |  |
| 77 | Warwick | +0.22 | 0.22 | 0.00 |  |
| 78 | Brand | +0.21 | 0.21 | 0.00 |  |
| 79 | Nami | +0.21 | 0.21 | 0.00 |  |
| 80 | Neeko | +0.21 | 0.21 | 0.00 |  |
| 81 | Graves | +0.20 | 0.20 | 0.00 |  |
| 82 | Karma | +0.19 | 0.19 | 0.00 |  |
| 83 | LeBlanc | +0.19 | 0.19 | 0.00 |  |
| 84 | Amumu | +0.18 | 0.18 | 0.00 |  |
| 85 | Katarina | +0.18 | 0.18 | 0.00 |  |
| 86 | Swain | +0.18 | 0.18 | 0.00 |  |
| 87 | Yone | +0.18 | 0.18 | 0.00 |  |
| 88 | Fiddlesticks | +0.17 | 0.17 | 0.00 |  |
| 89 | Ivern | +0.16 | 0.16 | 0.00 |  |
| 90 | Karthus | +0.16 | 0.16 | 0.00 |  |
| 91 | Thresh | +0.16 | 0.16 | 0.00 |  |
| 92 | Vladimir | +0.15 | 0.15 | 0.00 |  |
| 93 | Nunu & Willump | +0.14 | 0.14 | 0.00 |  |
| 94 | Kled | +0.13 | 0.13 | 0.00 |  |
| 95 | Garen | +0.12 | 0.12 | 0.00 |  |
| 96 | Urgot | +0.12 | 0.12 | 0.00 |  |
| 97 | Smolder | +0.11 | 0.30 | 0.19 |  |
| 98 | Udyr | +0.11 | 0.11 | 0.00 |  |
| 99 | Fiora | +0.10 | 0.10 | 0.00 |  |
| 100 | Mordekaiser | +0.10 | 0.10 | 0.00 |  |
| 101 | Gangplank | +0.09 | 0.09 | 0.00 |  |
| 102 | Rakan | +0.09 | 0.09 | 0.00 |  |
| 103 | Rengar | +0.09 | 0.09 | 0.00 |  |
| 104 | Lillia | +0.08 | 0.08 | 0.00 |  |
| 105 | Master Yi | +0.07 | 0.07 | 0.00 |  |
| 106 | Olaf | +0.06 | 0.06 | 0.00 |  |
| 107 | Sion | +0.06 | 0.06 | 0.00 |  |
| 108 | Skarner | +0.06 | 0.06 | 0.00 |  |
| 109 | Zaahen | +0.06 | 0.06 | 0.00 |  |
| 110 | Alistar | +0.05 | 0.05 | 0.00 |  |
| 111 | Aurelion Sol | +0.03 | 0.21 | 0.18 |  |
| 112 | Aatrox | 0.00 | 0.00 | 0.00 |  |
| 113 | Akali | 0.00 | 0.00 | 0.00 |  |
| 114 | Ambessa | 0.00 | 0.00 | 0.00 |  |
| 115 | Bel'Veth | 0.00 | 0.00 | 0.00 |  |
| 116 | Blitzcrank | 0.00 | 0.00 | 0.00 |  |
| 117 | Braum | 0.00 | 0.00 | 0.00 |  |
| 118 | Briar | 0.00 | 0.00 | 0.00 |  |
| 119 | Camille | 0.00 | 0.00 | 0.00 |  |
| 120 | Cho'Gath | 0.00 | 0.00 | 0.00 |  |
| 121 | Darius | 0.00 | 0.00 | 0.00 |  |
| 122 | Diana | 0.00 | 0.00 | 0.00 |  |
| 123 | Dr. Mundo | 0.00 | 0.00 | 0.00 |  |
| 124 | Ekko | 0.00 | 0.00 | 0.00 |  |
| 125 | Evelynn | 0.00 | 0.00 | 0.00 |  |
| 126 | Fizz | 0.00 | 0.00 | 0.00 |  |
| 127 | Galio | 0.00 | 0.00 | 0.00 |  |
| 128 | Gragas | 0.00 | 0.00 | 0.00 |  |
| 129 | Gwen | 0.00 | 0.00 | 0.00 |  |
| 130 | Hecarim | 0.00 | 0.00 | 0.00 |  |
| 131 | Illaoi | 0.00 | 0.00 | 0.00 |  |
| 132 | Irelia | 0.00 | 0.00 | 0.00 |  |
| 133 | Jarvan IV | 0.00 | 0.00 | 0.00 |  |
| 134 | Kassadin | 0.00 | 0.00 | 0.00 |  |
| 135 | Kayn | 0.00 | 0.00 | 0.00 |  |
| 136 | Kha'Zix | 0.00 | 0.00 | 0.00 |  |
| 137 | K'Sante | 0.00 | 0.00 | 0.00 |  |
| 138 | Lee Sin | 0.00 | 0.00 | 0.00 |  |
| 139 | Leona | 0.00 | 0.00 | 0.00 |  |
| 140 | Maokai | 0.00 | 0.00 | 0.00 |  |
| 141 | Wukong | 0.00 | 0.00 | 0.00 |  |
| 142 | Naafiri | 0.00 | 0.00 | 0.00 |  |
| 143 | Nautilus | 0.00 | 0.00 | 0.00 |  |
| 144 | Nocturne | 0.00 | 0.00 | 0.00 |  |
| 145 | Ornn | 0.00 | 0.00 | 0.00 |  |
| 146 | Pantheon | 0.00 | 0.00 | 0.00 |  |
| 147 | Qiyana | 0.00 | 0.00 | 0.00 |  |
| 148 | Rek'Sai | 0.00 | 0.00 | 0.00 |  |
| 149 | Rell | 0.00 | 0.00 | 0.00 |  |
| 150 | Renekton | 0.00 | 0.00 | 0.00 |  |
| 151 | Riven | 0.00 | 0.00 | 0.00 |  |
| 152 | Rumble | 0.00 | 0.00 | 0.00 |  |
| 153 | Sejuani | 0.00 | 0.00 | 0.00 |  |
| 154 | Sett | 0.00 | 0.00 | 0.00 |  |
| 155 | Shaco | 0.00 | 0.00 | 0.00 |  |
| 156 | Shyvana | 0.00 | 0.00 | 0.00 |  |
| 157 | Sylas | 0.00 | 0.00 | 0.00 |  |
| 158 | Tahm Kench | 0.00 | 0.00 | 0.00 |  |
| 159 | Talon | 0.00 | 0.00 | 0.00 |  |
| 160 | Taric | 0.00 | 0.00 | 0.00 |  |
| 161 | Trundle | 0.00 | 0.00 | 0.00 |  |
| 162 | Vi | 0.00 | 0.00 | 0.00 |  |
| 163 | Viego | 0.00 | 0.00 | 0.00 |  |
| 164 | Volibear | 0.00 | 0.00 | 0.00 |  |
| 165 | Xin Zhao | 0.00 | 0.00 | 0.00 |  |
| 166 | Yasuo | 0.00 | 0.00 | 0.00 |  |
| 167 | Yorick | 0.00 | 0.00 | 0.00 |  |
| 168 | Zed | 0.00 | 0.00 | 0.00 |  |
| 169 | Draven | -0.10 | 0.34 | 0.44 |  |
| 170 | Syndra | -0.23 | 0.21 | 0.44 |  |
| 171 | Locke | -0.44 | 0.00 | 0.44 |  |
| 172 | Pyke | -0.67 | 0.00 | 0.67 |  |

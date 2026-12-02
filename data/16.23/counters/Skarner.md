# Counters to Skarner (patch 26.23)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Skarner: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Skarner wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Skarner --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Udyr | +0.86 | +1.00 | +1.00 | +1.00 | +0.12 | +1.00 | +0.81 |
| 2 | Vayne | +0.84 | +1.00 | +1.00 | +1.00 | +0.26 | +1.00 | +0.08 |
| 3 | Poppy | +0.84 | +1.00 | +1.00 | +1.00 | +0.24 | – | +0.36 |
| 4 | Nilah | +0.84 | +1.00 | +1.00 | +1.00 | +0.24 | – | +0.36 |
| 5 | Trundle | +0.84 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.81 |
| 6 | K'Sante | +0.83 | +1.00 | +1.00 | +1.00 | +0.31 | – | +0.06 |
| 7 | Rakan | +0.83 | +1.00 | +1.00 | +1.00 | +0.09 | +1.00 | +0.30 |
| 8 | Shyvana | +0.83 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | +0.64 |
| 9 | Warwick | +0.83 | +1.00 | +1.00 | +1.00 | +0.18 | – | +0.38 |
| 10 | Bard | +0.83 | +1.00 | +1.00 | +1.00 | +0.09 | +1.00 | +0.22 |
| 11 | Kayn | +0.82 | +1.00 | +1.00 | +1.00 | +0.12 | – | +0.44 |
| 12 | Morgana | +0.82 | +1.00 | +1.00 | +1.00 | +0.07 | +1.00 | +0.20 |
| 13 | Riven | +0.82 | +1.00 | +1.00 | +1.00 | +0.13 | – | +0.38 |
| 14 | Jarvan IV | +0.82 | +1.00 | +1.00 | +1.00 | +0.14 | – | +0.33 |
| 15 | Fiora | +0.82 | +1.00 | +1.00 | +1.00 | +0.25 | – | +0.01 |
| 16 | Rell | +0.82 | +1.00 | +1.00 | +1.00 | +0.13 | +1.00 | +0.00 |
| 17 | Darius | +0.82 | +1.00 | +1.00 | +1.00 | +0.10 | – | +0.42 |
| 18 | Twisted Fate | +0.82 | +1.00 | +1.00 | +1.00 | +0.15 | +1.00 | −0.15 |
| 19 | Quinn | +0.82 | +1.00 | +1.00 | +1.00 | +0.08 | +1.00 | +0.06 |
| 20 | Aphelios | +0.82 | +1.00 | +1.00 | +1.00 | +0.14 | +1.00 | −0.13 |
| 21 | Kled | +0.81 | +1.00 | +1.00 | +1.00 | +0.15 | – | +0.19 |
| 22 | Gwen | +0.81 | +1.00 | +1.00 | +1.00 | +0.21 | – | +0.00 |
| 23 | Cho'Gath | +0.81 | +1.00 | +1.00 | +1.00 | +0.11 | – | +0.29 |
| 24 | Milio | +0.81 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | +0.12 |
| 25 | Yone | +0.81 | +1.00 | +1.00 | +1.00 | −0.01 | – | +0.61 |
| 26 | Neeko | +0.81 | +1.00 | +1.00 | +1.00 | +0.11 | +1.00 | −0.14 |
| 27 | Zac | +0.81 | +1.00 | +1.00 | +1.00 | +0.13 | – | +0.19 |
| 28 | Yorick | +0.81 | +1.00 | +1.00 | +1.00 | +0.08 | – | +0.31 |
| 29 | Camille | +0.81 | +1.00 | +1.00 | +1.00 | +0.01 | – | +0.50 |
| 30 | Olaf | +0.81 | +1.00 | +1.00 | +1.00 | +0.07 | +1.00 | −0.08 |
| 31 | Ambessa | +0.81 | +1.00 | +1.00 | +1.00 | +0.13 | – | +0.11 |
| 32 | Shen | +0.81 | +1.00 | +1.00 | +1.00 | +0.11 | – | +0.16 |
| 33 | Xayah | +0.81 | +1.00 | +1.00 | +1.00 | +0.06 | +1.00 | −0.06 |
| 34 | Ashe | +0.81 | +1.00 | +1.00 | +1.00 | −0.18 | +1.00 | +0.63 |
| 35 | Nasus | +0.81 | +1.00 | +1.00 | +1.00 | +0.05 | +1.00 | −0.05 |
| 36 | Sett | +0.80 | +1.00 | +1.00 | +1.00 | +0.10 | – | +0.19 |
| 37 | Draven | +0.80 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | −0.01 |
| 38 | Zaahen | +0.80 | +1.00 | +1.00 | +1.00 | +0.04 | – | +0.32 |
| 39 | Sion | +0.80 | +1.00 | +1.00 | +1.00 | +0.10 | – | +0.11 |
| 40 | Mordekaiser | +0.80 | +1.00 | +1.00 | +1.00 | +0.04 | – | +0.29 |
| 41 | Lux | +0.80 | +0.95 | +0.95 | +0.98 | +0.11 | +0.98 | +0.30 |
| 42 | Malphite | +0.80 | +1.00 | +1.00 | +1.00 | +0.08 | – | +0.13 |
| 43 | Corki | +0.80 | +1.00 | +1.00 | +1.00 | +0.03 | +1.00 | −0.13 |
| 44 | Ivern | +0.80 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | −0.15 |
| 45 | Pantheon | +0.80 | +1.00 | +1.00 | +1.00 | +0.06 | – | +0.18 |
| 46 | Kayle | +0.80 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | −0.11 |
| 47 | Gangplank | +0.80 | +1.00 | +1.00 | +1.00 | +0.11 | – | −0.01 |
| 48 | Garen | +0.80 | +1.00 | +1.00 | +1.00 | +0.12 | – | −0.04 |
| 49 | Zilean | +0.79 | +1.00 | +1.00 | +1.00 | +0.02 | +1.00 | −0.16 |
| 50 | Kog'Maw | +0.79 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | −0.04 |
| 51 | Sivir | +0.79 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | −0.06 |
| 52 | Illaoi | +0.79 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | −0.06 |
| 53 | Alistar | +0.79 | +1.00 | +1.00 | +1.00 | +0.03 | – | +0.12 |
| 54 | Taric | +0.79 | +1.00 | +1.00 | +1.00 | +0.03 | – | +0.11 |
| 55 | Jax | +0.79 | +1.00 | +1.00 | +1.00 | −0.12 | +1.00 | +0.10 |
| 56 | Volibear | +0.79 | +1.00 | +1.00 | +1.00 | +0.00 | – | +0.16 |
| 57 | Rammus | +0.79 | +1.00 | +1.00 | +1.00 | +0.01 | – | +0.11 |
| 58 | Zeri | +0.79 | +1.00 | +1.00 | +1.00 | −0.12 | +1.00 | +0.07 |
| 59 | Bel'Veth | +0.79 | +1.00 | +1.00 | +1.00 | +0.02 | – | +0.07 |
| 60 | Fizz | +0.78 | +1.00 | +1.00 | +1.00 | −0.02 | – | +0.18 |
| 61 | Yasuo | +0.78 | +1.00 | +1.00 | +1.00 | −0.01 | – | +0.13 |
| 62 | Briar | +0.78 | +1.00 | +1.00 | +1.00 | −0.04 | – | +0.21 |
| 63 | Dr. Mundo | +0.78 | +1.00 | +1.00 | +1.00 | +0.01 | – | +0.01 |
| 64 | Kalista | +0.78 | +1.00 | +1.00 | +1.00 | −0.12 | +1.00 | −0.04 |
| 65 | Smolder | +0.78 | +1.00 | +1.00 | +1.00 | −0.13 | +1.00 | −0.04 |
| 66 | Yunara | +0.78 | +1.00 | +1.00 | +1.00 | −0.12 | +1.00 | −0.06 |
| 67 | Lulu | +0.78 | +1.00 | +1.00 | +1.00 | −0.16 | +1.00 | +0.02 |
| 68 | Diana | +0.78 | +1.00 | +1.00 | +1.00 | −0.03 | – | +0.04 |
| 69 | Viego | +0.77 | +1.00 | +1.00 | +1.00 | −0.11 | – | +0.27 |
| 70 | Vi | +0.77 | +1.00 | +1.00 | +1.00 | −0.11 | – | +0.24 |
| 71 | Teemo | +0.77 | +1.00 | +1.00 | +1.00 | −0.08 | +1.00 | −0.31 |
| 72 | Kai'Sa | +0.77 | +1.00 | +1.00 | +1.00 | −0.15 | +1.00 | −0.12 |
| 73 | Karma | +0.77 | +1.00 | +1.00 | +1.00 | −0.19 | +1.00 | −0.07 |
| 74 | Aatrox | +0.77 | +1.00 | +1.00 | +1.00 | −0.13 | – | +0.19 |
| 75 | Gnar | +0.77 | +0.96 | +0.95 | +1.00 | −0.05 | +1.00 | −0.11 |
| 76 | Braum | +0.76 | +1.00 | +1.00 | +1.00 | −0.10 | – | +0.01 |
| 77 | Renekton | +0.76 | +1.00 | +1.00 | +1.00 | −0.08 | – | −0.07 |
| 78 | Lee Sin | +0.76 | +1.00 | +1.00 | +1.00 | −0.11 | – | −0.04 |
| 79 | Wukong | +0.75 | +1.00 | +1.00 | +1.00 | −0.13 | – | −0.15 |
| 80 | Tryndamere | +0.75 | +1.00 | +1.00 | +1.00 | −0.16 | – | −0.07 |
| 81 | Xin Zhao | +0.74 | +1.00 | +1.00 | +1.00 | −0.19 | – | −0.13 |
| 82 | Aurora | +0.67 | +1.00 | +0.50 | +1.00 | −0.05 | +1.00 | −0.06 |
| 83 | Ezreal | +0.66 | +0.97 | +0.97 | +0.57 | −0.12 | +0.86 | −0.15 |
| 84 | Hwei | +0.63 | +1.00 | +1.00 | +0.00 | +0.11 | +0.99 | +0.24 |
| 85 | Jayce | +0.52 | +1.00 | +0.00 | +1.00 | +0.03 | – | +0.19 |
| 86 | Annie | +0.47 | +0.31 | +1.00 | +0.06 | +0.12 | +1.00 | +0.19 |
| 87 | Elise | +0.41 | +1.00 | +1.00 | +0.00 | +0.03 | −0.97 | +0.09 |
| 88 | Varus | +0.40 | +1.00 | +1.00 | −1.00 | −0.12 | +1.00 | +0.43 |
| 89 | Tristana | +0.39 | +1.00 | +1.00 | −1.00 | −0.06 | +1.00 | +0.02 |
| 90 | Amumu | +0.36 | +1.00 | +1.00 | −1.00 | +0.05 | – | +0.35 |
| 91 | Senna | +0.36 | +0.90 | +0.90 | −1.00 | +0.06 | +0.95 | +0.01 |
| 92 | Master Yi | +0.33 | +0.00 | +1.00 | +0.00 | −0.13 | +1.00 | +0.01 |
| 93 | Leona | +0.32 | +1.00 | +1.00 | −1.00 | −0.04 | – | −0.07 |
| 94 | Rumble | +0.31 | +1.00 | +1.00 | −1.00 | −0.15 | – | −0.03 |
| 95 | Maokai | +0.28 | +0.00 | +1.00 | +0.00 | −0.01 | – | +0.16 |
| 96 | Orianna | +0.28 | +1.00 | −1.00 | +1.00 | −0.16 | +1.00 | +0.13 |
| 97 | Kassadin | +0.24 | +1.00 | −1.00 | +1.00 | +0.03 | – | +0.31 |
| 98 | Urgot | +0.21 | +1.00 | +1.00 | −1.00 | +0.13 | −1.00 | −0.26 |
| 99 | Tahm Kench | +0.11 | +0.15 | +0.15 | +0.05 | +0.10 | – | +0.02 |
| 100 | Singed | +0.10 | +0.16 | +0.11 | +0.17 | −0.10 | – | +0.07 |
| 101 | Brand | +0.07 | −0.93 | −0.02 | +1.00 | +0.09 | +1.00 | −0.13 |
| 102 | Anivia | +0.07 | +0.13 | +0.10 | +0.03 | −0.10 | +0.10 | +0.15 |
| 103 | Lucian | −0.01 | +1.00 | −0.55 | −1.00 | −0.13 | +1.00 | −0.00 |
| 104 | Graves | −0.03 | +1.00 | −1.00 | −0.50 | −0.10 | +1.00 | −0.37 |
| 105 | Nocturne | −0.05 | −1.00 | +0.00 | +1.00 | −0.02 | – | +0.19 |
| 106 | Viktor | −0.06 | −0.04 | −0.11 | −0.04 | −0.12 | +0.08 | −0.04 |
| 107 | Janna | −0.09 | +1.00 | −1.00 | −1.00 | +0.06 | +1.00 | +0.00 |
| 108 | Soraka | −0.10 | −0.17 | −0.10 | −0.12 | +0.03 | −0.14 | +0.00 |
| 109 | Nami | −0.15 | −0.02 | −0.02 | −0.01 | −0.20 | −0.98 | −0.18 |
| 110 | Gragas | −0.18 | +0.00 | +0.00 | −1.00 | +0.15 | – | +0.31 |
| 111 | Ornn | −0.21 | −1.00 | +1.00 | −1.00 | +0.10 | – | −0.04 |
| 112 | Irelia | −0.22 | +1.00 | −1.00 | −1.00 | −0.10 | – | +0.38 |
| 113 | Galio | −0.23 | −1.00 | +1.00 | −1.00 | −0.09 | – | +0.07 |
| 114 | Zyra | −0.23 | −0.13 | −0.09 | −0.96 | +0.06 | +0.01 | +0.04 |
| 115 | Rek'Sai | −0.25 | −1.00 | +1.00 | −1.00 | −0.10 | – | −0.17 |
| 116 | Ekko | −0.25 | +1.00 | −1.00 | −1.00 | −0.14 | – | −0.13 |
| 117 | Lillia | −0.27 | −0.33 | −0.33 | −1.00 | −0.10 | +1.00 | +0.22 |
| 118 | Zed | −0.27 | +0.00 | −1.00 | +0.00 | +0.01 | – | +0.04 |
| 119 | Azir | −0.33 | −0.18 | −0.18 | −1.00 | −0.21 | +0.00 | −0.10 |
| 120 | Syndra | −0.37 | −1.00 | −1.00 | +1.00 | +0.12 | −1.00 | +0.22 |
| 121 | Heimerdinger | −0.38 | +0.06 | −0.46 | −1.00 | +0.15 | −1.00 | −0.08 |
| 122 | Vex | −0.41 | −1.00 | −1.00 | +0.01 | −0.18 | +1.00 | +0.17 |
| 123 | Jinx | −0.44 | −0.96 | −0.96 | +0.88 | −0.17 | −1.00 | −0.26 |
| 124 | Mel | −0.46 | −1.00 | −0.50 | +0.00 | +0.09 | −1.00 | +0.04 |
| 125 | Jhin | −0.49 | −0.94 | −0.94 | −0.16 | −0.07 | +0.29 | −0.22 |
| 126 | Renata Glasc | −0.60 | −1.00 | −1.00 | −1.00 | +0.07 | +1.00 | −0.23 |
| 127 | Karthus | −0.64 | −0.26 | −1.00 | −1.00 | −0.11 | −1.00 | −0.08 |
| 128 | Veigar | −0.66 | −0.65 | −1.00 | −1.00 | +0.10 | −0.67 | +0.03 |
| 129 | Kennen | −0.67 | −1.00 | −1.00 | −1.00 | −0.08 | +0.30 | +0.21 |
| 130 | Rengar | −0.70 | −1.00 | −1.00 | −1.00 | +0.37 | – | +0.33 |
| 131 | Ahri | −0.75 | −1.00 | −1.00 | −1.00 | +0.13 | −0.86 | +0.31 |
| 132 | Hecarim | −0.76 | −1.00 | −1.00 | −1.00 | +0.09 | – | +0.13 |
| 133 | Blitzcrank | −0.76 | −1.00 | −1.00 | −1.00 | +0.10 | – | +0.02 |
| 134 | Nautilus | −0.76 | −1.00 | −1.00 | −1.00 | +0.07 | – | +0.09 |
| 135 | Caitlyn | −0.77 | −1.00 | −0.86 | −1.00 | +0.11 | −1.00 | −0.36 |
| 136 | Xerath | −0.77 | −1.00 | −1.00 | −1.00 | +0.09 | −1.00 | +0.31 |
| 137 | Nunu & Willump | −0.77 | −1.00 | −1.00 | −1.00 | +0.08 | – | −0.13 |
| 138 | Vel'Koz | −0.77 | −1.00 | −1.00 | −1.00 | +0.09 | −1.00 | +0.28 |
| 139 | Ziggs | −0.78 | −1.00 | −1.00 | −1.00 | +0.13 | −1.00 | +0.10 |
| 140 | Cassiopeia | −0.78 | −1.00 | −1.00 | −1.00 | +0.13 | −1.00 | +0.06 |
| 141 | Fiddlesticks | −0.79 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | +0.09 |
| 142 | Pyke | −0.79 | −1.00 | −1.00 | −1.00 | −0.05 | – | −0.02 |
| 143 | Shaco | −0.79 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.15 |
| 144 | Taliyah | −0.79 | −1.00 | −1.00 | −1.00 | −0.00 | −1.00 | +0.21 |
| 145 | Naafiri | −0.79 | −1.00 | −1.00 | −1.00 | −0.05 | – | −0.06 |
| 146 | Sejuani | −0.79 | −1.00 | −1.00 | −1.00 | −0.12 | – | +0.12 |
| 147 | Malzahar | −0.79 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | +0.09 |
| 148 | Lissandra | −0.79 | −1.00 | −1.00 | −1.00 | +0.11 | −1.00 | −0.18 |
| 149 | Zoe | −0.79 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.04 |
| 150 | Evelynn | −0.80 | −1.00 | −1.00 | −1.00 | −0.07 | – | −0.12 |
| 151 | Kha'Zix | −0.80 | −1.00 | −1.00 | −1.00 | −0.16 | – | +0.13 |
| 152 | Sylas | −0.80 | −1.00 | −1.00 | −1.00 | −0.05 | – | −0.25 |
| 153 | Qiyana | −0.80 | −1.00 | −1.00 | −1.00 | −0.17 | – | +0.12 |
| 154 | Swain | −0.80 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.13 |
| 155 | Akshan | −0.80 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | −0.00 |
| 156 | LeBlanc | −0.80 | −1.00 | −1.00 | −1.00 | +0.00 | −1.00 | −0.08 |
| 157 | Thresh | −0.81 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | −0.03 |
| 158 | Akali | −0.81 | −1.00 | −1.00 | −1.00 | −0.24 | – | +0.16 |
| 159 | Talon | −0.81 | −1.00 | −1.00 | −1.00 | −0.19 | – | −0.01 |
| 160 | Aurelion Sol | −0.81 | −1.00 | −1.00 | −1.00 | −0.08 | −1.00 | +0.03 |
| 161 | Katarina | −0.81 | −1.00 | −1.00 | −1.00 | −0.20 | – | −0.04 |
| 162 | Ryze | −0.81 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | −0.48 |
| 163 | Samira | −0.82 | −1.00 | −1.00 | −1.00 | −0.08 | −1.00 | −0.14 |
| 164 | Seraphine | −0.82 | −1.00 | −1.00 | −1.00 | −0.18 | −1.00 | +0.13 |
| 165 | Locke | −0.82 | −1.00 | −1.00 | −1.00 | −0.19 | – | −0.21 |
| 166 | Sona | −0.83 | −1.00 | −1.00 | −1.00 | −0.18 | −1.00 | +0.03 |
| 167 | Twitch | −0.83 | −1.00 | −1.00 | −1.00 | −0.13 | −1.00 | −0.12 |
| 168 | Kindred | −0.83 | −1.00 | −1.00 | −1.00 | −0.15 | −1.00 | −0.09 |
| 169 | Miss Fortune | −0.83 | −1.00 | −1.00 | −1.00 | −0.17 | −1.00 | −0.09 |
| 170 | Nidalee | −0.83 | −1.00 | −1.00 | −1.00 | −0.16 | −1.00 | −0.21 |
| 171 | Vladimir | −0.84 | −1.00 | −1.00 | −1.00 | −0.27 | −1.00 | −0.08 |
| 172 | Yuumi | −0.86 | −1.00 | −1.00 | −1.00 | −0.34 | −1.00 | −0.23 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Skarner's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Skarner's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Skarner` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Sivir (net +1.91)

- **0.88** range: Sivir's basic attacks reach 350 units farther than Skarner's (500 vs 150 attack range). Skarner has no dash or blink to close the gap. (Sivir basic attacks → Skarner basic attacks)
- **0.80** spell shield: Spell Shield's spell shield blocks Skarner's Impale. Spell shield for 1.5 s, long enough to use ahead of Impale. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Skarner R Impale)
- **0.45** spell shield: Spell Shield's spell shield blocks Skarner's Ixtal's Impact. Spell shield for 1.5 s, long enough to use ahead of Ixtal's Impact. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Skarner E Ixtal's Impact)

#### 2. Xayah (net +1.59)

- **0.75** untargetable: Featherstorm makes Xayah untargetable, dodging Skarner's Impale. Untargetable for 1.5 s, long enough to use ahead of Impale. (Xayah R Featherstorm → Skarner R Impale)
- **0.72** range: Xayah's basic attacks reach 375 units farther than Skarner's (525 vs 150 attack range). Skarner has no dash or blink to close the gap. (Xayah basic attacks → Skarner basic attacks)
- **0.23** untargetable: Featherstorm makes Xayah untargetable, dodging Skarner's Ixtal's Impact. Untargetable for 1.5 s, long enough to use ahead of Ixtal's Impact. (Xayah R Featherstorm → Skarner E Ixtal's Impact)

#### 3. Bard (net +1.51)

- **0.80** untargetable: Tempered Fate makes Bard untargetable, dodging Skarner's Impale. Untargetable for 2.5 s, long enough to use ahead of Impale. (Bard R Tempered Fate → Skarner R Impale)
- **0.67** range: Bard's basic attacks reach 350 units farther than Skarner's (500 vs 150 attack range). Skarner has no dash or blink to close the gap. (Bard basic attacks → Skarner basic attacks)
- **0.24** untargetable: Tempered Fate makes Bard untargetable, dodging Skarner's Ixtal's Impact. Untargetable for 2.5 s, long enough to use ahead of Ixtal's Impact. (Bard R Tempered Fate → Skarner E Ixtal's Impact)
- Watch out: Ixtal's Impact makes Skarner immune to Bard's Cosmic Binding (slow).

#### 4. Morgana (net +1.35)

- **0.80** cc immunity: Black Shield makes Morgana immune to Skarner's Impale (suppression). Immune for 5 s, long enough to use ahead of Impale. (Morgana E Black Shield → Skarner R Impale)
- **0.45** cc immunity: Black Shield makes Morgana immune to Skarner's Ixtal's Impact (stun, suppression). Immune for 5 s, long enough to use ahead of Ixtal's Impact. (Morgana E Black Shield → Skarner E Ixtal's Impact)
- **0.36** range: Morgana's basic attacks reach 300 units farther than Skarner's (450 vs 150 attack range). Skarner has no dash or blink to close the gap. (Morgana basic attacks → Skarner basic attacks)
- Watch out: Ixtal's Impact makes Skarner immune to Morgana's Soul Shackles (slow).

#### 5. Milio (net +1.28)

- **0.72** range: Milio's basic attacks reach 375 units farther than Skarner's (525 vs 150 attack range). Skarner has no dash or blink to close the gap. (Milio basic attacks → Skarner basic attacks)
- **0.52** cleanse: Breath of Life cleanses Skarner's Impale (suppression) after it lands. 130 s cooldown; usable while crowd controlled. (Milio R Breath of Life → Skarner R Impale)
- **0.17** cleanse: Breath of Life cleanses Skarner's Ixtal's Impact (stun, suppression) after it lands. 130 s cooldown; usable while crowd controlled. (Milio R Breath of Life → Skarner E Ixtal's Impact)
- Watch out: Ixtal's Impact makes Skarner immune to Milio's Ultra Mega Fire Kick (slow).

#### 6. Vladimir (net +1.22)

- **0.80** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Skarner's Impale. Untargetable for 2 s, long enough to use ahead of Impale. (Vladimir W Sanguine Pool → Skarner R Impale)
- **0.45** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Skarner's Ixtal's Impact. Untargetable for 2 s, long enough to use ahead of Ixtal's Impact. (Vladimir W Sanguine Pool → Skarner E Ixtal's Impact)
- **0.33** range: Vladimir's basic attacks reach 300 units farther than Skarner's (450 vs 150 attack range). Skarner has no dash or blink to close the gap. (Vladimir basic attacks → Skarner basic attacks)
- Watch out: Ixtal's Impact makes Skarner immune to Vladimir's Sanguine Pool (slow).

#### 7. Lissandra (net +1.21)

- **0.80** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Skarner's Impale. Untargetable for 2.5 s, long enough to use ahead of Impale. (Lissandra R Frozen Tomb → Skarner R Impale)
- **0.44** range: Lissandra's basic attacks reach 400 units farther than Skarner's (550 vs 150 attack range). Skarner has no dash or blink to close the gap. (Lissandra basic attacks → Skarner basic attacks)
- **0.24** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Skarner's Ixtal's Impact. Untargetable for 2.5 s, long enough to use ahead of Ixtal's Impact. (Lissandra R Frozen Tomb → Skarner E Ixtal's Impact)
- Watch out: Ixtal's Impact makes Skarner immune to Lissandra's Frozen Tomb (slow).

#### 8. Kalista (net +1.20)

- **0.61** range: Kalista's basic attacks reach 375 units farther than Skarner's (525 vs 150 attack range). Skarner has no dash or blink to close the gap. (Kalista basic attacks → Skarner basic attacks)
- **0.54** cleanse: Fate's Call cleanses Skarner's Impale (suppression) after it lands. 120 s cooldown; usable while crowd controlled. (Kalista R Fate's Call → Skarner R Impale)
- **0.18** cleanse: Fate's Call cleanses Skarner's Ixtal's Impact (stun, suppression) after it lands. 120 s cooldown; usable while crowd controlled. (Kalista R Fate's Call → Skarner E Ixtal's Impact)
- Watch out: Ixtal's Impact makes Skarner immune to Kalista's Rend (slow).

#### 9. Kayle (net +1.12)

- **0.72** range: Kayle's basic attacks reach 475 units farther than Skarner's (625 vs 150 attack range). Skarner has no dash or blink to close the gap. (Kayle basic attacks → Skarner basic attacks)
- **0.40** invulnerable: Divine Judgment makes Kayle invulnerable to Skarner's Impale (its crowd control still applies). Invulnerable for 2.5 s, long enough to use ahead of Impale. (Kayle R Divine Judgment → Skarner R Impale)
- **0.12** invulnerable: Divine Judgment makes Kayle invulnerable to Skarner's Ixtal's Impact (its crowd control still applies). Invulnerable for 2.5 s, long enough to use ahead of Ixtal's Impact. (Kayle R Divine Judgment → Skarner E Ixtal's Impact)
- Watch out: Ixtal's Impact makes Skarner immune to Kayle's Radiant Blast (slow).

#### 10. Yuumi (net +1.05)

- **0.80** untargetable: You and Me! makes Yuumi untargetable, dodging Skarner's Impale. Untargetable for ?; Impale takes 0.75 s to land, enough to react. Does not destroy inbound projectiles, special cased to be targetable to turrets. (Yuumi W You and Me! → Skarner R Impale)
- **0.59** range: Yuumi's basic attacks reach 275 units farther than Skarner's (425 vs 150 attack range). Skarner has no dash or blink to close the gap. (Yuumi basic attacks → Skarner basic attacks)
- **0.27** untargetable: You and Me! makes Yuumi untargetable, dodging Skarner's Ixtal's Impact. Untargetable for ?; Ixtal's Impact lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. Does not destroy inbound projectiles, special cased to be targetable to turrets. (Yuumi W You and Me! → Skarner E Ixtal's Impact)
- Watch out: Impale's suppression interrupts Yuumi's Final Chapter (normal channel).

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Sivir | +1.91 | 1.91 | 0.00 | range (attacks) |
| 2 | Xayah | +1.59 | 1.59 | 0.00 | range (attacks) |
| 3 | Bard | +1.51 | 1.59 | 0.08 | range (attacks) |
| 4 | Morgana | +1.35 | 1.42 | 0.07 |  |
| 5 | Milio | +1.28 | 1.37 | 0.09 | range (attacks) |
| 6 | Vladimir | +1.22 | 1.36 | 0.14 |  |
| 7 | Lissandra | +1.21 | 1.36 | 0.15 |  |
| 8 | Kalista | +1.20 | 1.26 | 0.06 | range (attacks) |
| 9 | Kayle | +1.12 | 1.18 | 0.06 | range (attacks) |
| 10 | Yuumi | +1.05 | 1.53 | 0.48 | range (attacks) |
| 11 | Aurora | +1.04 | 1.40 | 0.36 | range (attacks) |
| 12 | Fiora | +1.02 | 1.11 | 0.09 |  |
| 13 | Udyr | +1.00 | 1.07 | 0.07 |  |
| 14 | Nocturne | +0.94 | 1.03 | 0.09 |  |
| 15 | Master Yi | +0.93 | 1.04 | 0.11 |  |
| 16 | Kled | +0.92 | 1.01 | 0.09 |  |
| 17 | Rek'Sai | +0.92 | 0.92 | 0.00 |  |
| 18 | Zaahen | +0.89 | 0.89 | 0.00 |  |
| 19 | Olaf | +0.88 | 0.94 | 0.06 |  |
| 20 | Lulu | +0.87 | 1.02 | 0.15 | range (attacks) |
| 21 | Gwen | +0.87 | 0.94 | 0.07 |  |
| 22 | Samira | +0.87 | 0.87 | 0.00 | range (attacks) |
| 23 | Teemo | +0.86 | 1.06 | 0.20 | range (attacks), blind (Blinding Dart) |
| 24 | Sona | +0.83 | 0.83 | 0.00 | range (attacks) |
| 25 | Maokai | +0.82 | 0.94 | 0.12 |  |
| 26 | Kindred | +0.82 | 0.88 | 0.06 | range (attacks) |
| 27 | Zeri | +0.82 | 0.88 | 0.06 | range (attacks) |
| 28 | Camille | +0.81 | 0.87 | 0.06 |  |
| 29 | Fizz | +0.79 | 0.94 | 0.15 |  |
| 30 | Gangplank | +0.75 | 0.85 | 0.10 |  |
| 31 | Zed | +0.75 | 0.82 | 0.07 |  |
| 32 | Alistar | +0.75 | 0.75 | 0.00 |  |
| 33 | Mel | +0.73 | 0.82 | 0.09 | range (attacks) |
| 34 | Sion | +0.72 | 0.96 | 0.24 |  |
| 35 | Aphelios | +0.71 | 0.87 | 0.16 | range (attacks) |
| 36 | Renata Glasc | +0.71 | 0.77 | 0.06 | range (attacks) |
| 37 | Ashe | +0.68 | 0.72 | 0.04 | range (attacks) |
| 38 | Evelynn | +0.66 | 0.87 | 0.21 |  |
| 39 | Tristana | +0.65 | 0.72 | 0.07 | range (attacks) |
| 40 | Corki | +0.65 | 0.65 | 0.00 | range (attacks) |
| 41 | Elise | +0.65 | 0.65 | 0.00 | range (attacks) |
| 42 | Ezreal | +0.65 | 0.65 | 0.00 | range (attacks) |
| 43 | Draven | +0.63 | 0.72 | 0.09 | range (attacks) |
| 44 | Yunara | +0.63 | 0.72 | 0.09 | range (attacks) |
| 45 | Twitch | +0.61 | 0.86 | 0.25 | range (attacks) |
| 46 | Zilean | +0.59 | 0.65 | 0.06 | range (attacks) |
| 47 | Vayne | +0.58 | 0.86 | 0.28 | range (attacks) |
| 48 | Kennen | +0.58 | 0.58 | 0.00 | range (attacks) |
| 49 | Zoe | +0.56 | 0.65 | 0.09 | range (attacks) |
| 50 | Nidalee | +0.56 | 0.56 | 0.00 | range (attacks) |
| 51 | Malzahar | +0.55 | 0.92 | 0.37 |  |
| 52 | Smolder | +0.55 | 0.65 | 0.10 | range (attacks) |
| 53 | Rengar | +0.53 | 0.86 | 0.33 |  |
| 54 | Viktor | +0.52 | 0.61 | 0.09 | range (attacks) |
| 55 | Lux | +0.52 | 0.58 | 0.06 | range (attacks) |
| 56 | Kai'Sa | +0.50 | 0.72 | 0.22 | range (attacks) |
| 57 | Jayce | +0.50 | 0.57 | 0.07 | range (attacks) |
| 58 | Quinn | +0.48 | 0.72 | 0.24 | range (attacks) |
| 59 | Veigar | +0.48 | 0.48 | 0.00 |  |
| 60 | Zyra | +0.48 | 0.48 | 0.00 |  |
| 61 | Jinx | +0.47 | 0.54 | 0.07 | range (attacks) |
| 62 | Azir | +0.47 | 0.53 | 0.06 | range (attacks) |
| 63 | Ziggs | +0.47 | 0.53 | 0.06 | range (attacks) |
| 64 | Gnar | +0.46 | 0.62 | 0.16 | range (attacks) |
| 65 | Soraka | +0.46 | 0.53 | 0.07 | range (attacks) |
| 66 | Kog'Maw | +0.45 | 0.51 | 0.06 | range (attacks) |
| 67 | Orianna | +0.44 | 0.50 | 0.06 | range (attacks) |
| 68 | Annie | +0.44 | 0.44 | 0.00 |  |
| 69 | Vex | +0.43 | 0.53 | 0.10 | range (attacks) |
| 70 | Varus | +0.42 | 0.53 | 0.11 | range (attacks) |
| 71 | Shaco | +0.41 | 0.87 | 0.46 |  |
| 72 | Senna | +0.40 | 0.65 | 0.25 | range (attacks) |
| 73 | Lucian | +0.39 | 0.67 | 0.28 | range (attacks) |
| 74 | Seraphine | +0.39 | 0.54 | 0.15 | range (attacks) |
| 75 | Nilah | +0.39 | 0.49 | 0.10 |  |
| 76 | Graves | +0.39 | 0.45 | 0.06 |  |
| 77 | Twisted Fate | +0.37 | 0.81 | 0.44 | range (attacks) |
| 78 | Caitlyn | +0.37 | 0.72 | 0.35 | range (attacks) |
| 79 | Brand | +0.37 | 0.44 | 0.07 |  |
| 80 | Kayn | +0.36 | 0.87 | 0.51 |  |
| 81 | Heimerdinger | +0.36 | 0.50 | 0.14 |  |
| 82 | Anivia | +0.35 | 0.48 | 0.13 |  |
| 83 | Ahri | +0.35 | 0.44 | 0.09 |  |
| 84 | Jax | +0.35 | 0.35 | 0.00 |  |
| 85 | Nami | +0.34 | 0.44 | 0.10 |  |
| 86 | Yasuo | +0.34 | 0.34 | 0.00 |  |
| 87 | Braum | +0.32 | 0.45 | 0.13 | projectile block (Unbreakable) |
| 88 | Syndra | +0.32 | 0.44 | 0.12 |  |
| 89 | Karma | +0.32 | 0.41 | 0.09 |  |
| 90 | Miss Fortune | +0.31 | 0.65 | 0.34 | range (attacks) |
| 91 | Hwei | +0.31 | 0.46 | 0.15 |  |
| 92 | Cassiopeia | +0.31 | 0.44 | 0.13 |  |
| 93 | Xin Zhao | +0.31 | 0.44 | 0.13 |  |
| 94 | Garen | +0.30 | 0.30 | 0.00 |  |
| 95 | Warwick | +0.29 | 0.90 | 0.61 |  |
| 96 | Swain | +0.29 | 0.39 | 0.10 |  |
| 97 | Aurelion Sol | +0.28 | 0.44 | 0.16 |  |
| 98 | Nasus | +0.27 | 0.33 | 0.06 |  |
| 99 | Janna | +0.26 | 0.72 | 0.46 | range (attacks) |
| 100 | LeBlanc | +0.25 | 0.41 | 0.16 |  |
| 101 | Ivern | +0.23 | 0.36 | 0.13 |  |
| 102 | Thresh | +0.23 | 0.36 | 0.13 |  |
| 103 | Neeko | +0.22 | 0.44 | 0.22 |  |
| 104 | Akshan | +0.18 | 0.63 | 0.45 | range (attacks) |
| 105 | Jhin | +0.15 | 0.53 | 0.38 | range (attacks) |
| 106 | Malphite | +0.15 | 0.21 | 0.06 |  |
| 107 | Vel'Koz | +0.14 | 0.50 | 0.36 | range (attacks) |
| 108 | Urgot | +0.14 | 0.27 | 0.13 |  |
| 109 | Xerath | +0.13 | 0.50 | 0.37 | range (attacks) |
| 110 | Rakan | +0.12 | 0.22 | 0.10 |  |
| 111 | Lillia | +0.06 | 0.19 | 0.13 |  |
| 112 | Ryze | +0.04 | 0.48 | 0.44 |  |
| 113 | Karthus | +0.02 | 0.36 | 0.34 |  |
| 114 | Rammus | +0.01 | 0.32 | 0.31 |  |
| 115 | Mordekaiser | +0.01 | 0.08 | 0.07 |  |
| 116 | Amumu | 0.00 | 0.00 | 0.00 |  |
| 117 | Blitzcrank | 0.00 | 0.00 | 0.00 |  |
| 118 | Rell | 0.00 | 0.00 | 0.00 |  |
| 119 | Renekton | 0.00 | 0.00 | 0.00 |  |
| 120 | Riven | 0.00 | 0.00 | 0.00 |  |
| 121 | Taric | 0.00 | 0.00 | 0.00 |  |
| 122 | Yone | 0.00 | 0.00 | 0.00 |  |
| 123 | Aatrox | -0.06 | 0.00 | 0.06 |  |
| 124 | Ambessa | -0.06 | 0.00 | 0.06 |  |
| 125 | Illaoi | -0.06 | 0.00 | 0.06 |  |
| 126 | Jarvan IV | -0.06 | 0.00 | 0.06 |  |
| 127 | Kassadin | -0.06 | 0.00 | 0.06 |  |
| 128 | Lee Sin | -0.06 | 0.00 | 0.06 |  |
| 129 | Nautilus | -0.06 | 0.00 | 0.06 |  |
| 130 | Singed | -0.06 | 0.00 | 0.06 |  |
| 131 | Sylas | -0.06 | 0.00 | 0.06 |  |
| 132 | Tryndamere | -0.06 | 0.00 | 0.06 |  |
| 133 | Yorick | -0.06 | 0.00 | 0.06 |  |
| 134 | Pantheon | -0.07 | 0.52 | 0.59 |  |
| 135 | Dr. Mundo | -0.07 | 0.00 | 0.07 |  |
| 136 | Irelia | -0.07 | 0.00 | 0.07 |  |
| 137 | Ekko | -0.09 | 0.00 | 0.09 |  |
| 138 | Diana | -0.10 | 0.00 | 0.10 |  |
| 139 | K'Sante | -0.10 | 0.00 | 0.10 |  |
| 140 | Leona | -0.10 | 0.00 | 0.10 |  |
| 141 | Locke | -0.10 | 0.00 | 0.10 |  |
| 142 | Rumble | -0.10 | 0.00 | 0.10 |  |
| 143 | Taliyah | -0.11 | 0.50 | 0.61 | range (attacks) |
| 144 | Darius | -0.12 | 0.00 | 0.12 |  |
| 145 | Hecarim | -0.12 | 0.00 | 0.12 |  |
| 146 | Cho'Gath | -0.13 | 0.00 | 0.13 |  |
| 147 | Sejuani | -0.13 | 0.00 | 0.13 |  |
| 148 | Trundle | -0.13 | 0.00 | 0.13 |  |
| 149 | Fiddlesticks | -0.14 | 0.36 | 0.50 |  |
| 150 | Volibear | -0.14 | 0.00 | 0.14 |  |
| 151 | Briar | -0.15 | 0.00 | 0.15 |  |
| 152 | Shyvana | -0.15 | 0.00 | 0.15 |  |
| 153 | Bel'Veth | -0.16 | 0.00 | 0.16 |  |
| 154 | Gragas | -0.16 | 0.00 | 0.16 |  |
| 155 | Ornn | -0.16 | 0.00 | 0.16 |  |
| 156 | Sett | -0.16 | 0.00 | 0.16 |  |
| 157 | Shen | -0.18 | 0.33 | 0.51 |  |
| 158 | Katarina | -0.19 | 0.00 | 0.19 |  |
| 159 | Vi | -0.22 | 0.00 | 0.22 |  |
| 160 | Akali | -0.26 | 0.00 | 0.26 |  |
| 161 | Poppy | -0.27 | 0.00 | 0.27 |  |
| 162 | Nunu & Willump | -0.30 | 0.19 | 0.49 |  |
| 163 | Pyke | -0.31 | 0.00 | 0.31 |  |
| 164 | Talon | -0.31 | 0.00 | 0.31 |  |
| 165 | Viego | -0.34 | 0.00 | 0.34 |  |
| 166 | Tahm Kench | -0.35 | 0.00 | 0.35 |  |
| 167 | Zac | -0.38 | 0.00 | 0.38 |  |
| 168 | Wukong | -0.40 | 0.00 | 0.40 |  |
| 169 | Qiyana | -0.41 | 0.00 | 0.41 |  |
| 170 | Kha'Zix | -0.44 | 0.00 | 0.44 |  |
| 171 | Naafiri | -0.53 | 0.00 | 0.53 |  |
| 172 | Galio | -0.64 | 0.00 | 0.64 |  |

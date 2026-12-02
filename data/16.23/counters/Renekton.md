# Counters to Renekton (patch 26.23)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Renekton: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Renekton wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Renekton --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Vayne | +0.89 | +1.00 | +1.00 | +1.00 | +0.33 | +1.00 | +0.81 |
| 2 | Ashe | +0.85 | +1.00 | +1.00 | +1.00 | +0.22 | +1.00 | +0.36 |
| 3 | K'Sante | +0.83 | +1.00 | +1.00 | +1.00 | +0.23 | +1.00 | −0.03 |
| 4 | Poppy | +0.83 | +1.00 | +1.00 | +1.00 | +0.20 | – | +0.28 |
| 5 | Sivir | +0.82 | +1.00 | +1.00 | +1.00 | +0.09 | +1.00 | +0.15 |
| 6 | Nasus | +0.82 | +1.00 | +1.00 | +1.00 | +0.07 | – | +0.55 |
| 7 | Karma | +0.81 | +1.00 | +1.00 | +1.00 | +0.07 | +1.00 | +0.04 |
| 8 | Aphelios | +0.81 | +1.00 | +1.00 | +1.00 | +0.11 | +1.00 | −0.09 |
| 9 | Yorick | +0.81 | +1.00 | +1.00 | +1.00 | −0.01 | – | +0.62 |
| 10 | Neeko | +0.81 | +1.00 | +1.00 | +1.00 | +0.09 | +1.00 | −0.05 |
| 11 | Zac | +0.81 | +1.00 | +1.00 | +1.00 | +0.12 | – | +0.23 |
| 12 | Malphite | +0.81 | +1.00 | +1.00 | +1.00 | +0.09 | – | +0.29 |
| 13 | Trundle | +0.81 | +1.00 | +1.00 | +1.00 | −0.03 | – | +0.62 |
| 14 | Ivern | +0.81 | +1.00 | +1.00 | +1.00 | +0.00 | +1.00 | +0.14 |
| 15 | Kayle | +0.81 | +1.00 | +1.00 | +1.00 | +0.22 | +1.00 | −0.55 |
| 16 | Yasuo | +0.80 | +1.00 | +1.00 | +1.00 | +0.07 | – | +0.24 |
| 17 | Fiora | +0.80 | +1.00 | +1.00 | +1.00 | +0.05 | – | +0.30 |
| 18 | Shyvana | +0.80 | +1.00 | +1.00 | +1.00 | +0.10 | – | +0.11 |
| 19 | Quinn | +0.80 | +1.00 | +1.00 | +1.00 | +0.15 | +1.00 | −0.43 |
| 20 | Maokai | +0.80 | +1.00 | +1.00 | +1.00 | +0.12 | – | +0.03 |
| 21 | Kled | +0.80 | +1.00 | +1.00 | +1.00 | +0.03 | – | +0.28 |
| 22 | Tryndamere | +0.80 | +1.00 | +1.00 | +1.00 | +0.04 | – | +0.23 |
| 23 | Jax | +0.79 | +1.00 | +1.00 | +1.00 | +0.00 | – | +0.25 |
| 24 | Darius | +0.79 | +1.00 | +1.00 | +1.00 | +0.12 | – | −0.17 |
| 25 | Dr. Mundo | +0.79 | +1.00 | +1.00 | +1.00 | −0.07 | – | +0.33 |
| 26 | Illaoi | +0.78 | +1.00 | +1.00 | +1.00 | +0.05 | – | −0.03 |
| 27 | Braum | +0.78 | +1.00 | +1.00 | +1.00 | +0.02 | – | +0.01 |
| 28 | Zaahen | +0.78 | +1.00 | +1.00 | +1.00 | +0.07 | – | −0.23 |
| 29 | Bel'Veth | +0.78 | +1.00 | +1.00 | +1.00 | +0.02 | – | −0.09 |
| 30 | Taric | +0.78 | +1.00 | +1.00 | +1.00 | −0.01 | – | −0.02 |
| 31 | Xin Zhao | +0.78 | +1.00 | +1.00 | +1.00 | +0.02 | – | −0.09 |
| 32 | Volibear | +0.77 | +1.00 | +1.00 | +1.00 | −0.01 | – | −0.02 |
| 33 | Olaf | +0.77 | +1.00 | +1.00 | +1.00 | +0.00 | – | −0.21 |
| 34 | Aatrox | +0.75 | +1.00 | +1.00 | +1.00 | +0.04 | – | −0.63 |
| 35 | Kog'Maw | +0.65 | +1.00 | +1.00 | +0.00 | +0.29 | +1.00 | +0.13 |
| 36 | Lulu | +0.63 | +1.00 | +1.00 | +1.00 | +0.17 | −1.00 | +0.08 |
| 37 | Briar | +0.56 | +1.00 | +0.00 | +1.00 | +0.28 | – | +0.18 |
| 38 | Wukong | +0.51 | +1.00 | +0.00 | +1.00 | +0.18 | – | −0.33 |
| 39 | Xayah | +0.44 | +1.00 | +1.00 | −1.00 | +0.21 | +1.00 | +0.26 |
| 40 | Mordekaiser | +0.44 | +0.43 | +0.32 | +0.98 | +0.03 | – | +0.16 |
| 41 | Yunara | +0.42 | +1.00 | +1.00 | −1.00 | +0.23 | +1.00 | −0.32 |
| 42 | Gwen | +0.40 | +1.00 | +1.00 | −1.00 | +0.27 | – | +0.43 |
| 43 | Draven | +0.40 | +1.00 | +1.00 | −1.00 | +0.08 | +1.00 | −0.29 |
| 44 | Twisted Fate | +0.39 | +1.00 | +1.00 | −1.00 | +0.07 | +1.00 | −0.35 |
| 45 | Orianna | +0.33 | +0.00 | +0.00 | +1.00 | +0.12 | +1.00 | +0.17 |
| 46 | Kai'Sa | +0.31 | −1.00 | +1.00 | +1.00 | +0.16 | +0.94 | −0.12 |
| 47 | Teemo | +0.31 | −1.00 | +1.00 | +1.00 | +0.05 | +1.00 | +0.09 |
| 48 | Gangplank | +0.24 | −1.00 | +1.00 | +1.00 | +0.08 | – | +0.14 |
| 49 | Lee Sin | +0.24 | −1.00 | +1.00 | +1.00 | +0.02 | – | +0.24 |
| 50 | Gnar | +0.23 | +0.21 | +1.00 | −1.00 | +0.17 | +1.00 | +0.02 |
| 51 | Elise | +0.22 | +1.00 | +1.00 | −1.00 | +0.15 | −1.00 | −0.00 |
| 52 | Master Yi | +0.09 | +0.00 | +1.00 | −1.00 | −0.02 | – | +0.75 |
| 53 | Tahm Kench | −0.00 | +0.01 | −0.05 | −0.03 | +0.08 | – | −0.03 |
| 54 | Singed | −0.02 | −0.05 | −0.04 | −0.04 | +0.05 | – | +0.09 |
| 55 | Kalista | −0.04 | −0.80 | +1.00 | −1.00 | +0.10 | +1.00 | −0.05 |
| 56 | Anivia | −0.05 | −0.18 | +0.07 | +0.10 | −0.08 | −0.22 | −0.12 |
| 57 | Milio | −0.05 | +0.00 | +1.00 | −1.00 | +0.03 | −1.00 | −0.06 |
| 58 | Brand | −0.08 | −0.03 | −0.12 | −0.11 | +0.01 | −0.02 | −0.34 |
| 59 | Zilean | −0.10 | −1.00 | +1.00 | −1.00 | +0.10 | +1.00 | −0.30 |
| 60 | Corki | −0.11 | −1.00 | +1.00 | −1.00 | +0.15 | +1.00 | −0.61 |
| 61 | Morgana | −0.14 | −1.00 | +0.00 | +1.00 | +0.09 | −1.00 | −0.01 |
| 62 | Syndra | −0.17 | +0.04 | +0.09 | −1.00 | +0.12 | +0.09 | −0.52 |
| 63 | Garen | −0.18 | −1.00 | +1.00 | −1.00 | +0.14 | – | +0.32 |
| 64 | Varus | −0.29 | −1.00 | +1.00 | −1.00 | −0.01 | −1.00 | +0.13 |
| 65 | Cho'Gath | −0.32 | +0.72 | −1.00 | −1.00 | +0.01 | – | −0.32 |
| 66 | Annie | −0.37 | −0.07 | −1.00 | −0.54 | +0.09 | −0.09 | −0.03 |
| 67 | Zyra | −0.38 | −0.37 | −0.20 | −1.00 | +0.01 | −0.18 | −0.37 |
| 68 | Shen | −0.40 | −1.00 | −0.51 | −0.01 | +0.09 | – | +0.15 |
| 69 | Hwei | −0.41 | −1.00 | +0.55 | −1.00 | +0.02 | −1.00 | −0.10 |
| 70 | Janna | −0.50 | −1.00 | +0.16 | −1.00 | +0.12 | −1.00 | −0.22 |
| 71 | Ornn | −0.51 | −0.09 | −1.00 | −1.00 | +0.12 | – | +0.01 |
| 72 | Nilah | −0.54 | −1.00 | −1.00 | −1.00 | +0.33 | +1.00 | +0.30 |
| 73 | Azir | −0.54 | +0.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.05 |
| 74 | Zeri | −0.57 | −1.00 | −1.00 | −1.00 | +0.03 | +1.00 | +0.51 |
| 75 | Aurora | −0.58 | −1.00 | −1.00 | −1.00 | +0.10 | +1.00 | +0.16 |
| 76 | Lillia | −0.58 | −1.00 | −1.00 | −1.00 | +0.03 | +1.00 | +0.32 |
| 77 | Rell | −0.59 | −1.00 | −1.00 | −1.00 | +0.10 | +1.00 | −0.08 |
| 78 | Lux | −0.59 | −0.13 | −1.00 | −1.00 | +0.01 | −1.00 | −0.16 |
| 79 | Lucian | −0.59 | −1.00 | −1.00 | −1.00 | +0.08 | +1.00 | −0.06 |
| 80 | Soraka | −0.60 | −1.00 | −1.00 | −0.32 | +0.04 | −0.39 | +0.01 |
| 81 | Heimerdinger | −0.60 | −1.00 | −0.21 | −1.00 | +0.09 | −1.00 | −0.19 |
| 82 | Sion | −0.62 | −1.00 | −0.50 | −1.00 | +0.01 | – | +0.24 |
| 83 | Nami | −0.64 | −0.47 | −1.00 | −1.00 | +0.06 | −0.76 | −0.05 |
| 84 | Ezreal | −0.64 | −0.79 | −1.00 | −1.00 | +0.06 | +0.25 | −0.54 |
| 85 | Rengar | −0.70 | −1.00 | −1.00 | −1.00 | +0.49 | – | +0.01 |
| 86 | Aurelion Sol | −0.70 | −1.00 | −1.00 | −1.00 | +0.30 | −0.39 | −0.07 |
| 87 | Bard | −0.71 | −1.00 | −1.00 | −1.00 | −0.02 | −0.03 | −0.10 |
| 88 | Udyr | −0.73 | −1.00 | −1.00 | −1.00 | +0.01 | – | +0.76 |
| 89 | Ambessa | −0.73 | −1.00 | −1.00 | −1.00 | +0.24 | – | +0.06 |
| 90 | Jayce | −0.74 | −1.00 | −1.00 | −1.00 | +0.10 | – | +0.41 |
| 91 | Camille | −0.74 | −1.00 | −1.00 | −1.00 | −0.03 | – | +0.72 |
| 92 | Warwick | −0.75 | −1.00 | −1.00 | −1.00 | +0.10 | – | +0.28 |
| 93 | Jarvan IV | −0.75 | −1.00 | −1.00 | −1.00 | +0.04 | – | +0.42 |
| 94 | Yone | −0.75 | −1.00 | −1.00 | −1.00 | +0.06 | – | +0.33 |
| 95 | Nunu & Willump | −0.75 | −1.00 | −1.00 | −1.00 | +0.10 | – | +0.12 |
| 96 | Kayn | −0.75 | −1.00 | −1.00 | −1.00 | +0.05 | – | +0.25 |
| 97 | Kha'Zix | −0.75 | −1.00 | −1.00 | −1.00 | −0.00 | – | +0.41 |
| 98 | Sett | −0.76 | −1.00 | −1.00 | −1.00 | +0.06 | – | +0.20 |
| 99 | Fizz | −0.76 | −1.00 | −1.00 | −1.00 | +0.05 | – | +0.18 |
| 100 | Nocturne | −0.76 | −1.00 | −1.00 | −1.00 | −0.03 | – | +0.43 |
| 101 | Skarner | −0.76 | −1.00 | −1.00 | −1.00 | +0.08 | – | +0.07 |
| 102 | Naafiri | −0.76 | −1.00 | −1.00 | −1.00 | +0.01 | – | +0.27 |
| 103 | Irelia | −0.76 | −1.00 | −1.00 | −1.00 | +0.04 | – | +0.13 |
| 104 | Viego | −0.76 | −1.00 | −1.00 | −1.00 | +0.08 | – | −0.01 |
| 105 | Akali | −0.76 | −1.00 | −1.00 | −1.00 | +0.00 | – | +0.23 |
| 106 | Kassadin | −0.77 | −1.00 | −1.00 | −1.00 | −0.00 | – | +0.23 |
| 107 | Hecarim | −0.77 | −1.00 | −1.00 | −1.00 | +0.04 | – | +0.11 |
| 108 | Rumble | −0.77 | −1.00 | −1.00 | −1.00 | −0.02 | – | +0.26 |
| 109 | Sylas | −0.77 | −1.00 | −1.00 | −1.00 | +0.15 | – | −0.26 |
| 110 | Amumu | −0.77 | −1.00 | −1.00 | −1.00 | −0.01 | – | +0.19 |
| 111 | Galio | −0.77 | −1.00 | −1.00 | −1.00 | +0.03 | – | +0.09 |
| 112 | Rakan | −0.77 | −1.00 | −1.00 | −1.00 | +0.12 | −1.00 | +0.25 |
| 113 | Rek'Sai | −0.77 | −1.00 | −1.00 | −1.00 | +0.05 | – | −0.04 |
| 114 | Diana | −0.77 | −1.00 | −1.00 | −1.00 | +0.07 | – | −0.10 |
| 115 | Katarina | −0.77 | −1.00 | −1.00 | −1.00 | −0.03 | – | +0.15 |
| 116 | Riven | −0.77 | −1.00 | −1.00 | −1.00 | +0.00 | – | +0.05 |
| 117 | Qiyana | −0.77 | −1.00 | −1.00 | −1.00 | +0.03 | – | −0.04 |
| 118 | Sejuani | −0.78 | −1.00 | −1.00 | −1.00 | −0.04 | – | +0.15 |
| 119 | Shaco | −0.78 | −1.00 | −1.00 | −1.00 | −0.01 | – | +0.05 |
| 120 | Ekko | −0.78 | −1.00 | −1.00 | −1.00 | −0.06 | – | +0.18 |
| 121 | Locke | −0.78 | −1.00 | −1.00 | −1.00 | −0.06 | – | +0.19 |
| 122 | Ahri | −0.78 | −1.00 | −1.00 | −1.00 | +0.10 | −1.00 | +0.13 |
| 123 | Tristana | −0.78 | −1.00 | −1.00 | −1.00 | +0.13 | −1.00 | +0.02 |
| 124 | Jinx | −0.78 | −1.00 | −1.00 | −1.00 | +0.15 | −1.00 | −0.06 |
| 125 | Nautilus | −0.78 | −1.00 | −1.00 | −1.00 | +0.11 | −1.00 | +0.05 |
| 126 | Sona | −0.78 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | +0.20 |
| 127 | Vex | −0.79 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | +0.14 |
| 128 | Malzahar | −0.79 | −1.00 | −1.00 | −1.00 | +0.08 | −1.00 | −0.00 |
| 129 | Vel'Koz | −0.79 | −1.00 | −1.00 | −1.00 | +0.12 | −1.00 | −0.12 |
| 130 | Rammus | −0.79 | −1.00 | −1.00 | −1.00 | −0.07 | – | +0.00 |
| 131 | Viktor | −0.79 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | +0.01 |
| 132 | Zed | −0.79 | −1.00 | −1.00 | −1.00 | −0.06 | – | −0.04 |
| 133 | Alistar | −0.79 | −1.00 | −1.00 | −1.00 | −0.03 | – | −0.13 |
| 134 | Miss Fortune | −0.79 | −1.00 | −1.00 | −1.00 | +0.14 | −1.00 | −0.22 |
| 135 | Akshan | −0.79 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | +0.03 |
| 136 | Vi | −0.79 | −1.00 | −1.00 | −1.00 | +0.01 | – | −0.28 |
| 137 | Xerath | −0.79 | −1.00 | −1.00 | −1.00 | +0.00 | −1.00 | +0.13 |
| 138 | Fiddlesticks | −0.79 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | +0.09 |
| 139 | Senna | −0.79 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | +0.05 |
| 140 | Pantheon | −0.79 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.28 |
| 141 | LeBlanc | −0.79 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | +0.04 |
| 142 | Zoe | −0.79 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | +0.00 |
| 143 | Evelynn | −0.80 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.29 |
| 144 | Yuumi | −0.80 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | +0.06 |
| 145 | Cassiopeia | −0.80 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | −0.01 |
| 146 | Swain | −0.80 | −1.00 | −1.00 | −1.00 | +0.10 | −1.00 | −0.31 |
| 147 | Kennen | −0.80 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | +0.03 |
| 148 | Ryze | −0.80 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.07 |
| 149 | Veigar | −0.80 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | −0.05 |
| 150 | Lissandra | −0.80 | −1.00 | −1.00 | −1.00 | −0.05 | −1.00 | +0.15 |
| 151 | Leona | −0.80 | −1.00 | −1.00 | −1.00 | −0.04 | – | −0.27 |
| 152 | Urgot | −0.80 | −1.00 | −1.00 | −1.00 | +0.13 | −1.00 | −0.37 |
| 153 | Thresh | −0.80 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | −0.05 |
| 154 | Talon | −0.80 | −1.00 | −1.00 | −1.00 | −0.03 | – | −0.33 |
| 155 | Twitch | −0.80 | −1.00 | −1.00 | −1.00 | +0.14 | −1.00 | −0.46 |
| 156 | Smolder | −0.80 | −1.00 | −1.00 | −1.00 | +0.10 | −1.00 | −0.34 |
| 157 | Gragas | −0.80 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −0.11 |
| 158 | Jhin | −0.80 | −0.99 | −1.00 | −1.00 | +0.06 | −1.00 | −0.29 |
| 159 | Taliyah | −0.80 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | −0.29 |
| 160 | Samira | −0.81 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | −0.03 |
| 161 | Ziggs | −0.81 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.24 |
| 162 | Kindred | −0.81 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −0.24 |
| 163 | Karthus | −0.81 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | −0.19 |
| 164 | Seraphine | −0.81 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | −0.29 |
| 165 | Blitzcrank | −0.81 | −1.00 | −1.00 | −1.00 | +0.00 | −1.00 | −0.25 |
| 166 | Graves | −0.82 | −1.00 | −1.00 | −1.00 | +0.08 | −1.00 | −0.56 |
| 167 | Mel | −0.82 | −1.00 | −1.00 | −1.00 | −0.00 | −1.00 | −0.37 |
| 168 | Renata Glasc | −0.82 | −1.00 | −1.00 | −1.00 | +0.09 | −1.00 | −0.73 |
| 169 | Vladimir | −0.82 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | −0.25 |
| 170 | Pyke | −0.82 | −1.00 | −1.00 | −1.00 | −0.14 | −1.00 | −0.09 |
| 171 | Caitlyn | −0.83 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.65 |
| 172 | Nidalee | −0.83 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | −0.42 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Renekton's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Renekton's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Renekton` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Bard (net +1.07)

- **0.55** untargetable: Tempered Fate makes Bard untargetable, dodging Renekton's Dominus. Untargetable for 2.5 s, long enough to use ahead of Dominus. (Bard R Tempered Fate → Renekton R Dominus)
- **0.36** range: Bard's basic attacks reach 375 units farther than Renekton's (500 vs 125 attack range). Renekton closes the gap with Slice and Dice. (Bard basic attacks → Renekton basic attacks)
- **0.32** untargetable: Tempered Fate makes Bard untargetable, dodging Renekton's Ruthless Predator. Untargetable for 2.5 s, long enough to use ahead of Ruthless Predator. (Bard R Tempered Fate → Renekton W Ruthless Predator)

#### 2. Teemo (net +1.02)

- **0.46** blind: Blinding Dart's blind makes Renekton's Ruthless Predator, an empowered attack, miss. Blind for 3 s. Even if empowered Ruthless Predator is blocked by a spell shield, it will still destroy any existing damage shields on the target. (Teemo Q Blinding Dart → Renekton W Ruthless Predator)
- **0.43** blind: Blinding Dart's blind makes Renekton's basic attacks miss for 3 s. Blind for 3 s on a 7 s cooldown. (Teemo Q Blinding Dart → Renekton basic attacks)
- **0.34** range: Teemo's basic attacks reach 375 units farther than Renekton's (500 vs 125 attack range). Renekton closes the gap with Slice and Dice. (Teemo basic attacks → Renekton basic attacks)

#### 3. Xayah (net +1.02)

- **0.48** untargetable: Featherstorm makes Xayah untargetable, dodging Renekton's Dominus. Untargetable for 1.5 s, long enough to use ahead of Dominus. (Xayah R Featherstorm → Renekton R Dominus)
- **0.38** range: Xayah's basic attacks reach 400 units farther than Renekton's (525 vs 125 attack range). Renekton closes the gap with Slice and Dice. (Xayah basic attacks → Renekton basic attacks)
- **0.31** untargetable: Featherstorm makes Xayah untargetable, dodging Renekton's Ruthless Predator. Untargetable for 1.5 s, long enough to use ahead of Ruthless Predator. (Xayah R Featherstorm → Renekton W Ruthless Predator)

#### 4. Kayle (net +0.99)

- **0.55** invulnerable: Divine Judgment makes Kayle invulnerable to Renekton's Dominus. Invulnerable for 2.5 s, long enough to use ahead of Dominus. (Kayle R Divine Judgment → Renekton R Dominus)
- **0.36** range: Kayle's basic attacks reach 500 units farther than Renekton's (625 vs 125 attack range). Renekton closes the gap with Slice and Dice. (Kayle basic attacks → Renekton basic attacks)
- **0.16** invulnerable: Divine Judgment makes Kayle invulnerable to Renekton's Ruthless Predator (its crowd control still applies). Invulnerable for 2.5 s, long enough to use ahead of Ruthless Predator. (Kayle R Divine Judgment → Renekton W Ruthless Predator)

#### 5. Lissandra (net +0.98)

- **0.55** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Renekton's Dominus. Untargetable for 2.5 s, long enough to use ahead of Dominus. (Lissandra R Frozen Tomb → Renekton R Dominus)
- **0.32** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Renekton's Ruthless Predator. Untargetable for 2.5 s, long enough to use ahead of Ruthless Predator. (Lissandra R Frozen Tomb → Renekton W Ruthless Predator)
- **0.22** range: Lissandra's basic attacks reach 425 units farther than Renekton's (550 vs 125 attack range). Renekton closes the gap with Slice and Dice. (Lissandra basic attacks → Renekton basic attacks)

#### 6. Sivir (net +0.94)

- **0.47** range: Sivir's basic attacks reach 375 units farther than Renekton's (500 vs 125 attack range). Renekton closes the gap with Slice and Dice. (Sivir basic attacks → Renekton basic attacks)
- **0.47** spell shield: Spell Shield's spell shield blocks Renekton's Ruthless Predator. Spell shield for 1.5 s, long enough to use ahead of Ruthless Predator. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Renekton W Ruthless Predator)

#### 7. Vladimir (net +0.89)

- **0.55** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Renekton's Dominus. Untargetable for 2 s, long enough to use ahead of Dominus. (Vladimir W Sanguine Pool → Renekton R Dominus)
- **0.49** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Renekton's Ruthless Predator. Untargetable for 2 s, long enough to use ahead of Ruthless Predator. (Vladimir W Sanguine Pool → Renekton W Ruthless Predator)
- **0.18** range: Vladimir's basic attacks reach 325 units farther than Renekton's (450 vs 125 attack range). Renekton closes the gap with Slice and Dice. (Vladimir basic attacks → Renekton basic attacks)
- Watch out: Ruthless Predator's stun interrupts Vladimir's Tides of Blood (charge-up).

#### 8. Aurora (net +0.87)

- **0.48** untargetable: Between Worlds makes Aurora untargetable, dodging Renekton's Dominus. Untargetable for 0.4 s; Dominus takes 0.25 s to land, enough to react. Does not destroy inbound projectiles. (Aurora R Between Worlds → Renekton R Dominus)
- **0.29** range: Aurora's basic attacks reach 425 units farther than Renekton's (550 vs 125 attack range). Renekton closes the gap with Slice and Dice. (Aurora basic attacks → Renekton basic attacks)
- **0.19** untargetable: Between Worlds makes Aurora untargetable, dodging Renekton's Ruthless Predator. Untargetable for 0.4 s; Ruthless Predator lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. Does not destroy inbound projectiles. (Aurora R Between Worlds → Renekton W Ruthless Predator)

#### 9. Jax (net +0.83)

- **0.65** attack dodge: Counter Strike dodges Renekton's Ruthless Predator, an empowered attack. Counter Strike lasts 2 s on a 9 s cooldown. Even if empowered Ruthless Predator is blocked by a spell shield, it will still destroy any existing damage shields on the target. (Jax E Counter Strike → Renekton W Ruthless Predator)
- **0.35** attack dodge: Counter Strike dodges Renekton's basic attacks (with Reign of Anger). Counter Strike lasts 2 s on a 9 s cooldown. (Jax E Counter Strike → Renekton basic attacks)

#### 10. Fiora (net +0.77)

- **0.55** parry: Riposte parries Renekton's Dominus. Parry for 0.75 s; Dominus takes 0.25 s to land, enough to react. (Fiora W Riposte → Renekton R Dominus)
- **0.39** parry: Riposte parries Renekton's Ruthless Predator and stuns back. Parry for 0.75 s; Ruthless Predator lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. Negating Ruthless Predator's immobilizing effect turns Riposte's slow into a stun (2 s). (Fiora W Riposte → Renekton W Ruthless Predator)
- **0.08** attack speed slow: Riposte cuts Renekton's attack speed by 25% for 2 s. 2 s on a 16 s cooldown. (Fiora W Riposte → Renekton basic attacks)

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Bard | +1.07 | 1.07 | 0.00 |  |
| 2 | Teemo | +1.02 | 1.02 | 0.00 | blind (Blinding Dart), blind (Blinding Dart) |
| 3 | Xayah | +1.02 | 1.02 | 0.00 |  |
| 4 | Kayle | +0.99 | 0.99 | 0.00 |  |
| 5 | Lissandra | +0.98 | 0.98 | 0.00 |  |
| 6 | Sivir | +0.94 | 0.94 | 0.00 |  |
| 7 | Vladimir | +0.89 | 0.98 | 0.09 |  |
| 8 | Aurora | +0.87 | 0.87 | 0.00 |  |
| 9 | Jax | +0.83 | 0.83 | 0.00 | attack dodge (Counter Strike) |
| 10 | Fiora | +0.77 | 0.77 | 0.00 |  |
| 11 | Fizz | +0.76 | 0.76 | 0.00 |  |
| 12 | Maokai | +0.74 | 0.74 | 0.00 |  |
| 13 | Milio | +0.72 | 0.72 | 0.00 |  |
| 14 | Nilah | +0.71 | 0.71 | 0.00 | attack dodge (Jubilant Veil) |
| 15 | Rek'Sai | +0.71 | 0.71 | 0.00 |  |
| 16 | Udyr | +0.70 | 0.70 | 0.00 |  |
| 17 | Gwen | +0.69 | 0.69 | 0.00 |  |
| 18 | Jinx | +0.69 | 0.69 | 0.00 | dash stop (Flame Chompers!) |
| 19 | Morgana | +0.68 | 0.68 | 0.00 |  |
| 20 | Yuumi | +0.66 | 1.08 | 0.42 |  |
| 21 | Lulu | +0.66 | 0.66 | 0.00 |  |
| 22 | Singed | +0.66 | 0.66 | 0.00 |  |
| 23 | Viktor | +0.66 | 0.66 | 0.00 |  |
| 24 | Evelynn | +0.65 | 0.65 | 0.00 |  |
| 25 | Shaco | +0.65 | 0.65 | 0.00 |  |
| 26 | Hwei | +0.63 | 0.63 | 0.00 | dash stop (Grim Visage) |
| 27 | Camille | +0.61 | 0.61 | 0.00 |  |
| 28 | Cassiopeia | +0.60 | 0.60 | 0.00 |  |
| 29 | Ahri | +0.58 | 0.58 | 0.00 |  |
| 30 | Vex | +0.58 | 0.58 | 0.00 |  |
| 31 | Kalista | +0.57 | 0.57 | 0.00 |  |
| 32 | Veigar | +0.57 | 0.57 | 0.00 |  |
| 33 | Zed | +0.57 | 0.57 | 0.00 |  |
| 34 | Nocturne | +0.56 | 0.56 | 0.00 |  |
| 35 | Xin Zhao | +0.56 | 0.56 | 0.00 |  |
| 36 | Rengar | +0.49 | 0.49 | 0.00 |  |
| 37 | Kindred | +0.47 | 0.47 | 0.00 |  |
| 38 | Master Yi | +0.46 | 0.69 | 0.23 |  |
| 39 | Zeri | +0.44 | 0.44 | 0.00 |  |
| 40 | Twitch | +0.43 | 0.43 | 0.00 |  |
| 41 | Vayne | +0.43 | 0.43 | 0.00 |  |
| 42 | Gangplank | +0.42 | 0.42 | 0.00 |  |
| 43 | Sona | +0.41 | 0.41 | 0.00 |  |
| 44 | Aphelios | +0.38 | 0.38 | 0.00 |  |
| 45 | Kai'Sa | +0.38 | 0.38 | 0.00 |  |
| 46 | Renata Glasc | +0.38 | 0.38 | 0.00 |  |
| 47 | Ashe | +0.36 | 0.36 | 0.00 |  |
| 48 | Draven | +0.36 | 0.36 | 0.00 |  |
| 49 | Tristana | +0.36 | 0.36 | 0.00 |  |
| 50 | Yunara | +0.36 | 0.36 | 0.00 |  |
| 51 | Malzahar | +0.35 | 0.75 | 0.40 |  |
| 52 | Shen | +0.34 | 0.79 | 0.45 | attack block (Spirit's Refuge) |
| 53 | Varus | +0.34 | 0.45 | 0.11 |  |
| 54 | Gnar | +0.33 | 0.33 | 0.00 |  |
| 55 | Nasus | +0.33 | 0.33 | 0.00 |  |
| 56 | Corki | +0.32 | 0.32 | 0.00 |  |
| 57 | Elise | +0.32 | 0.32 | 0.00 |  |
| 58 | Ezreal | +0.32 | 0.32 | 0.00 |  |
| 59 | Kled | +0.32 | 0.32 | 0.00 |  |
| 60 | Olaf | +0.32 | 0.32 | 0.00 |  |
| 61 | Senna | +0.32 | 0.32 | 0.00 |  |
| 62 | Smolder | +0.32 | 0.32 | 0.00 |  |
| 63 | Zilean | +0.32 | 0.32 | 0.00 |  |
| 64 | Zoe | +0.32 | 0.32 | 0.00 |  |
| 65 | Poppy | +0.30 | 0.50 | 0.20 | dash stop (Steadfast Presence) |
| 66 | Jayce | +0.30 | 0.30 | 0.00 |  |
| 67 | Nidalee | +0.30 | 0.30 | 0.00 |  |
| 68 | Samira | +0.30 | 0.30 | 0.00 |  |
| 69 | Kennen | +0.29 | 0.29 | 0.00 |  |
| 70 | Lux | +0.29 | 0.29 | 0.00 |  |
| 71 | Seraphine | +0.29 | 0.29 | 0.00 |  |
| 72 | Azir | +0.27 | 0.27 | 0.00 |  |
| 73 | Kog'Maw | +0.27 | 0.27 | 0.00 |  |
| 74 | Mel | +0.27 | 0.27 | 0.00 |  |
| 75 | Orianna | +0.27 | 0.27 | 0.00 |  |
| 76 | Soraka | +0.27 | 0.27 | 0.00 |  |
| 77 | Ziggs | +0.27 | 0.27 | 0.00 |  |
| 78 | Alistar | +0.26 | 0.26 | 0.00 |  |
| 79 | Anivia | +0.24 | 0.24 | 0.00 |  |
| 80 | Graves | +0.24 | 0.24 | 0.00 |  |
| 81 | Zyra | +0.24 | 0.24 | 0.00 |  |
| 82 | Annie | +0.22 | 0.22 | 0.00 |  |
| 83 | Brand | +0.22 | 0.22 | 0.00 |  |
| 84 | Karma | +0.22 | 0.22 | 0.00 |  |
| 85 | LeBlanc | +0.22 | 0.22 | 0.00 |  |
| 86 | Nami | +0.22 | 0.22 | 0.00 |  |
| 87 | Neeko | +0.22 | 0.22 | 0.00 |  |
| 88 | Syndra | +0.22 | 0.22 | 0.00 |  |
| 89 | Malphite | +0.21 | 0.21 | 0.00 |  |
| 90 | Swain | +0.21 | 0.21 | 0.00 |  |
| 91 | Kayn | +0.20 | 0.65 | 0.45 |  |
| 92 | Heimerdinger | +0.20 | 0.20 | 0.00 |  |
| 93 | Sion | +0.19 | 0.34 | 0.15 |  |
| 94 | Thresh | +0.19 | 0.19 | 0.00 |  |
| 95 | Yone | +0.19 | 0.19 | 0.00 |  |
| 96 | Zaahen | +0.19 | 0.19 | 0.00 |  |
| 97 | Quinn | +0.18 | 0.38 | 0.20 |  |
| 98 | Amumu | +0.18 | 0.18 | 0.00 |  |
| 99 | Garen | +0.18 | 0.18 | 0.00 |  |
| 100 | Pantheon | +0.16 | 0.67 | 0.51 |  |
| 101 | Urgot | +0.15 | 0.15 | 0.00 |  |
| 102 | Aurelion Sol | +0.13 | 0.22 | 0.09 |  |
| 103 | Rakan | +0.13 | 0.13 | 0.00 |  |
| 104 | Lillia | +0.11 | 0.11 | 0.00 |  |
| 105 | Twisted Fate | +0.08 | 0.43 | 0.35 |  |
| 106 | Caitlyn | +0.08 | 0.36 | 0.28 |  |
| 107 | Lucian | +0.08 | 0.36 | 0.28 |  |
| 108 | Mordekaiser | +0.08 | 0.08 | 0.00 |  |
| 109 | Akshan | +0.06 | 0.34 | 0.28 |  |
| 110 | Irelia | +0.05 | 0.05 | 0.00 |  |
| 111 | Miss Fortune | +0.04 | 0.32 | 0.28 |  |
| 112 | Ivern | +0.04 | 0.19 | 0.15 |  |
| 113 | Rammus | +0.02 | 0.32 | 0.30 |  |
| 114 | Aatrox | 0.00 | 0.00 | 0.00 |  |
| 115 | Akali | 0.00 | 0.00 | 0.00 |  |
| 116 | Ambessa | 0.00 | 0.00 | 0.00 |  |
| 117 | Bel'Veth | 0.00 | 0.00 | 0.00 |  |
| 118 | Blitzcrank | 0.00 | 0.00 | 0.00 |  |
| 119 | Braum | 0.00 | 0.00 | 0.00 |  |
| 120 | Briar | 0.00 | 0.00 | 0.00 |  |
| 121 | Cho'Gath | 0.00 | 0.00 | 0.00 |  |
| 122 | Darius | 0.00 | 0.00 | 0.00 |  |
| 123 | Diana | 0.00 | 0.00 | 0.00 |  |
| 124 | Dr. Mundo | 0.00 | 0.00 | 0.00 |  |
| 125 | Ekko | 0.00 | 0.00 | 0.00 |  |
| 126 | Hecarim | 0.00 | 0.00 | 0.00 |  |
| 127 | Illaoi | 0.00 | 0.00 | 0.00 |  |
| 128 | Jarvan IV | 0.00 | 0.00 | 0.00 |  |
| 129 | Kassadin | 0.00 | 0.00 | 0.00 |  |
| 130 | Kha'Zix | 0.00 | 0.00 | 0.00 |  |
| 131 | K'Sante | 0.00 | 0.00 | 0.00 |  |
| 132 | Lee Sin | 0.00 | 0.00 | 0.00 |  |
| 133 | Leona | 0.00 | 0.00 | 0.00 |  |
| 134 | Locke | 0.00 | 0.00 | 0.00 |  |
| 135 | Wukong | 0.00 | 0.00 | 0.00 |  |
| 136 | Nautilus | 0.00 | 0.00 | 0.00 |  |
| 137 | Ornn | 0.00 | 0.00 | 0.00 |  |
| 138 | Qiyana | 0.00 | 0.00 | 0.00 |  |
| 139 | Rell | 0.00 | 0.00 | 0.00 |  |
| 140 | Riven | 0.00 | 0.00 | 0.00 |  |
| 141 | Rumble | 0.00 | 0.00 | 0.00 |  |
| 142 | Sejuani | 0.00 | 0.00 | 0.00 |  |
| 143 | Sett | 0.00 | 0.00 | 0.00 |  |
| 144 | Shyvana | 0.00 | 0.00 | 0.00 |  |
| 145 | Skarner | 0.00 | 0.00 | 0.00 |  |
| 146 | Sylas | 0.00 | 0.00 | 0.00 |  |
| 147 | Talon | 0.00 | 0.00 | 0.00 |  |
| 148 | Taric | 0.00 | 0.00 | 0.00 |  |
| 149 | Trundle | 0.00 | 0.00 | 0.00 |  |
| 150 | Tryndamere | 0.00 | 0.00 | 0.00 |  |
| 151 | Volibear | 0.00 | 0.00 | 0.00 |  |
| 152 | Yasuo | 0.00 | 0.00 | 0.00 |  |
| 153 | Yorick | 0.00 | 0.00 | 0.00 |  |
| 154 | Jhin | -0.01 | 0.27 | 0.28 |  |
| 155 | Vel'Koz | -0.01 | 0.27 | 0.28 |  |
| 156 | Janna | -0.04 | 0.36 | 0.40 |  |
| 157 | Xerath | -0.06 | 0.27 | 0.33 |  |
| 158 | Karthus | -0.09 | 0.19 | 0.28 |  |
| 159 | Zac | -0.10 | 0.40 | 0.50 | dash stop (Stretching Strikes) |
| 160 | Katarina | -0.10 | 0.18 | 0.28 |  |
| 161 | Ryze | -0.11 | 0.24 | 0.35 |  |
| 162 | Viego | -0.16 | 0.09 | 0.25 |  |
| 163 | Gragas | -0.17 | 0.00 | 0.17 |  |
| 164 | Pyke | -0.18 | 0.00 | 0.18 |  |
| 165 | Taliyah | -0.21 | 0.27 | 0.48 |  |
| 166 | Fiddlesticks | -0.27 | 0.20 | 0.47 |  |
| 167 | Warwick | -0.37 | 0.30 | 0.67 |  |
| 168 | Vi | -0.43 | 0.00 | 0.43 |  |
| 169 | Naafiri | -0.45 | 0.00 | 0.45 |  |
| 170 | Nunu & Willump | -0.49 | 0.00 | 0.49 |  |
| 171 | Tahm Kench | -0.50 | 0.00 | 0.50 |  |
| 172 | Galio | -0.59 | 0.00 | 0.59 |  |

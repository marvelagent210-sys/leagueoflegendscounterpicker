# Counters to Fiddlesticks (patch 26.23)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Fiddlesticks: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Fiddlesticks wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Fiddlesticks --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Fiora | +0.91 | +1.00 | +1.00 | +1.00 | +0.53 | +1.00 | +0.65 |
| 2 | Kayle | +0.88 | +1.00 | +1.00 | +1.00 | +0.24 | +1.00 | +0.90 |
| 3 | Jarvan IV | +0.86 | +1.00 | +1.00 | +1.00 | +0.14 | +1.00 | +0.86 |
| 4 | Ashe | +0.86 | +1.00 | +1.00 | +1.00 | +0.20 | +1.00 | +0.60 |
| 5 | Gangplank | +0.86 | +1.00 | +1.00 | +1.00 | +0.11 | +1.00 | +0.84 |
| 6 | Vel'Koz | +0.86 | +1.00 | +1.00 | +1.00 | +0.35 | – | +0.38 |
| 7 | Zaahen | +0.86 | +1.00 | +1.00 | +1.00 | +0.39 | +1.00 | −0.03 |
| 8 | Pantheon | +0.85 | +1.00 | +1.00 | +1.00 | +0.31 | +1.00 | +0.08 |
| 9 | Rengar | +0.85 | +1.00 | +1.00 | +1.00 | +0.13 | +1.00 | +0.59 |
| 10 | Galio | +0.85 | +1.00 | +1.00 | +1.00 | +0.20 | +1.00 | +0.39 |
| 11 | Irelia | +0.85 | +1.00 | +1.00 | +1.00 | +0.16 | +1.00 | +0.47 |
| 12 | Gragas | +0.85 | +1.00 | +1.00 | +1.00 | +0.15 | +1.00 | +0.48 |
| 13 | Ambessa | +0.85 | +1.00 | +1.00 | +1.00 | +0.15 | +1.00 | +0.47 |
| 14 | Udyr | +0.84 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +1.00 |
| 15 | Rell | +0.84 | +1.00 | +1.00 | +1.00 | +0.19 | +1.00 | +0.30 |
| 16 | Volibear | +0.84 | +1.00 | +1.00 | +1.00 | +0.08 | +1.00 | +0.59 |
| 17 | K'Sante | +0.84 | +1.00 | +1.00 | +1.00 | +0.05 | +1.00 | +0.63 |
| 18 | Senna | +0.84 | +1.00 | +1.00 | +1.00 | +0.23 | +1.00 | +0.09 |
| 19 | Nocturne | +0.84 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | +0.88 |
| 20 | Briar | +0.84 | +1.00 | +1.00 | +1.00 | +0.07 | +1.00 | +0.49 |
| 21 | Diana | +0.84 | +1.00 | +1.00 | +1.00 | +0.15 | +1.00 | +0.26 |
| 22 | Nautilus | +0.83 | +1.00 | +1.00 | +1.00 | +0.09 | +1.00 | +0.40 |
| 23 | Olaf | +0.83 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | +0.87 |
| 24 | Trundle | +0.83 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | +0.93 |
| 25 | Xin Zhao | +0.83 | +1.00 | +1.00 | +1.00 | +0.13 | +1.00 | +0.27 |
| 26 | Ziggs | +0.83 | +1.00 | +1.00 | +1.00 | +0.26 | – | +0.18 |
| 27 | Sylas | +0.83 | +1.00 | +1.00 | +1.00 | +0.15 | +1.00 | +0.17 |
| 28 | Viego | +0.83 | +1.00 | +1.00 | +1.00 | +0.17 | +1.00 | +0.10 |
| 29 | Gnar | +0.83 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | +0.55 |
| 30 | Caitlyn | +0.82 | +1.00 | +1.00 | +1.00 | +0.25 | +1.00 | −0.25 |
| 31 | Zeri | +0.82 | +1.00 | +1.00 | +1.00 | +0.04 | – | +0.72 |
| 32 | Tristana | +0.82 | +1.00 | +1.00 | +1.00 | +0.23 | +1.00 | −0.19 |
| 33 | Yorick | +0.82 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.61 |
| 34 | Camille | +0.82 | +1.00 | +1.00 | +1.00 | +0.09 | +1.00 | +0.21 |
| 35 | Leona | +0.82 | +1.00 | +1.00 | +1.00 | +0.03 | +1.00 | +0.38 |
| 36 | Zed | +0.82 | +1.00 | +1.00 | +1.00 | −0.11 | +1.00 | +0.77 |
| 37 | Jayce | +0.82 | +1.00 | +1.00 | +1.00 | −0.08 | +1.00 | +0.67 |
| 38 | Jax | +0.82 | +1.00 | +1.00 | +1.00 | +0.08 | +1.00 | +0.17 |
| 39 | Morgana | +0.82 | +1.00 | +1.00 | +1.00 | +0.12 | – | +0.38 |
| 40 | Shen | +0.82 | +1.00 | +1.00 | +1.00 | +0.16 | +1.00 | −0.09 |
| 41 | Rammus | +0.82 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | +0.40 |
| 42 | Master Yi | +0.82 | +1.00 | +1.00 | +1.00 | +0.07 | +1.00 | +0.12 |
| 43 | Blitzcrank | +0.82 | +1.00 | +1.00 | +0.99 | +0.10 | +0.95 | +0.17 |
| 44 | Poppy | +0.81 | +1.00 | +1.00 | +1.00 | +0.00 | +1.00 | +0.28 |
| 45 | Vi | +0.81 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | +0.47 |
| 46 | Smolder | +0.81 | +1.00 | +1.00 | +1.00 | +0.26 | – | −0.12 |
| 47 | Kennen | +0.81 | +1.00 | +1.00 | +1.00 | +0.17 | – | +0.12 |
| 48 | Kindred | +0.81 | +1.00 | +1.00 | +1.00 | +0.27 | – | −0.18 |
| 49 | Tryndamere | +0.81 | +1.00 | +1.00 | +1.00 | +0.02 | +1.00 | +0.17 |
| 50 | Malphite | +0.81 | +1.00 | +1.00 | +1.00 | +0.03 | +1.00 | +0.15 |
| 51 | Dr. Mundo | +0.81 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.32 |
| 52 | Lee Sin | +0.81 | +1.00 | +1.00 | +1.00 | +0.08 | +1.00 | −0.06 |
| 53 | Yone | +0.81 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.27 |
| 54 | Alistar | +0.81 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.23 |
| 55 | Illaoi | +0.81 | +1.00 | +1.00 | +1.00 | +0.06 | +1.00 | −0.06 |
| 56 | Janna | +0.81 | +1.00 | +1.00 | +1.00 | +0.06 | – | +0.30 |
| 57 | Riven | +0.80 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.22 |
| 58 | Mordekaiser | +0.80 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | +0.34 |
| 59 | Lulu | +0.80 | +1.00 | +1.00 | +1.00 | +0.01 | – | +0.43 |
| 60 | Twitch | +0.80 | +1.00 | +1.00 | +1.00 | +0.09 | – | +0.20 |
| 61 | Hecarim | +0.80 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | +0.12 |
| 62 | Kog'Maw | +0.80 | +1.00 | +1.00 | +1.00 | −0.01 | – | +0.47 |
| 63 | Warwick | +0.80 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.15 |
| 64 | Gwen | +0.80 | +1.00 | +1.00 | +1.00 | +0.05 | +1.00 | −0.12 |
| 65 | Taric | +0.80 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | +0.05 |
| 66 | Cho'Gath | +0.80 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | +0.06 |
| 67 | Shyvana | +0.80 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | −0.02 |
| 68 | Milio | +0.80 | +1.00 | +1.00 | +1.00 | +0.10 | – | +0.07 |
| 69 | Kayn | +0.80 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.10 |
| 70 | Garen | +0.80 | +1.00 | +1.00 | +1.00 | +0.03 | +1.00 | −0.12 |
| 71 | Yasuo | +0.80 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.08 |
| 72 | Rek'Sai | +0.80 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.04 |
| 73 | Shaco | +0.80 | +1.00 | +1.00 | +1.00 | +0.05 | +1.00 | −0.20 |
| 74 | Wukong | +0.80 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | +0.14 |
| 75 | Thresh | +0.80 | +1.00 | +1.00 | +1.00 | +0.07 | – | +0.15 |
| 76 | Sona | +0.80 | +1.00 | +1.00 | +1.00 | +0.01 | – | +0.30 |
| 77 | Fizz | +0.80 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | −0.06 |
| 78 | Singed | +0.79 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | −0.05 |
| 79 | Ivern | +0.79 | +1.00 | +1.00 | +1.00 | +0.00 | – | +0.28 |
| 80 | Kled | +0.79 | +1.00 | +1.00 | +1.00 | −0.00 | +1.00 | −0.13 |
| 81 | Rakan | +0.79 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | +0.14 |
| 82 | Heimerdinger | +0.79 | +1.00 | +1.00 | +1.00 | +0.03 | – | +0.20 |
| 83 | Draven | +0.79 | +1.00 | +1.00 | +1.00 | −0.03 | – | +0.38 |
| 84 | Sett | +0.79 | +1.00 | +1.00 | +1.00 | −0.10 | +1.00 | +0.15 |
| 85 | Swain | +0.79 | +1.00 | +1.00 | +1.00 | +0.11 | – | −0.06 |
| 86 | Sejuani | +0.79 | +1.00 | +1.00 | +1.00 | −0.08 | +1.00 | +0.07 |
| 87 | Aphelios | +0.79 | +1.00 | +1.00 | +1.00 | +0.15 | – | −0.22 |
| 88 | Braum | +0.79 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | −0.09 |
| 89 | Bel'Veth | +0.79 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | −0.02 |
| 90 | Renekton | +0.79 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | −0.09 |
| 91 | Talon | +0.79 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | +0.04 |
| 92 | Ezreal | +0.79 | +1.00 | +1.00 | +0.97 | +0.07 | – | +0.05 |
| 93 | Kassadin | +0.79 | +1.00 | +1.00 | +1.00 | −0.14 | +1.00 | +0.11 |
| 94 | Locke | +0.78 | +1.00 | +1.00 | +1.00 | −0.10 | +1.00 | −0.01 |
| 95 | Miss Fortune | +0.78 | +1.00 | +1.00 | +1.00 | +0.01 | – | +0.10 |
| 96 | Maokai | +0.78 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | −0.20 |
| 97 | Varus | +0.78 | +1.00 | +1.00 | +1.00 | −0.02 | – | +0.18 |
| 98 | Nasus | +0.78 | +1.00 | +1.00 | +1.00 | −0.10 | +1.00 | −0.04 |
| 99 | Skarner | +0.78 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | −0.09 |
| 100 | Aatrox | +0.78 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | −0.18 |
| 101 | Zilean | +0.78 | +1.00 | +1.00 | +1.00 | −0.06 | – | +0.22 |
| 102 | Neeko | +0.78 | +1.00 | +1.00 | +1.00 | +0.00 | – | +0.04 |
| 103 | Yunara | +0.78 | +1.00 | +1.00 | +1.00 | +0.01 | – | +0.01 |
| 104 | Nilah | +0.78 | +1.00 | +1.00 | +1.00 | −0.08 | +1.00 | −0.20 |
| 105 | Jhin | +0.78 | +1.00 | +1.00 | +1.00 | +0.09 | – | −0.26 |
| 106 | Rumble | +0.78 | +1.00 | +1.00 | +1.00 | −0.13 | +1.00 | −0.07 |
| 107 | Darius | +0.78 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | −0.27 |
| 108 | Corki | +0.78 | +1.00 | +1.00 | +1.00 | −0.03 | – | +0.07 |
| 109 | Vayne | +0.77 | +1.00 | +1.00 | +1.00 | −0.05 | – | +0.06 |
| 110 | Aurora | +0.77 | +0.86 | +1.00 | +1.00 | +0.10 | – | +0.22 |
| 111 | Samira | +0.76 | +1.00 | +0.98 | +1.00 | −0.02 | – | −0.15 |
| 112 | Twisted Fate | +0.76 | +1.00 | +1.00 | +1.00 | −0.02 | – | −0.26 |
| 113 | Quinn | +0.76 | +1.00 | +1.00 | +1.00 | −0.02 | – | −0.27 |
| 114 | Sion | +0.70 | +1.00 | +1.00 | +0.42 | +0.08 | +1.00 | +0.00 |
| 115 | Tahm Kench | +0.66 | +1.00 | +1.00 | +0.19 | +0.17 | +1.00 | −0.18 |
| 116 | Urgot | +0.62 | +1.00 | +1.00 | +1.00 | +0.10 | −1.00 | +0.07 |
| 117 | Qiyana | +0.60 | +1.00 | +1.00 | +1.00 | −0.02 | −1.00 | +0.14 |
| 118 | Amumu | +0.60 | +1.00 | +1.00 | +1.00 | −0.04 | −1.00 | +0.12 |
| 119 | Zoe | +0.60 | +0.93 | +0.35 | +1.00 | +0.09 | – | +0.07 |
| 120 | Xayah | +0.53 | +1.00 | +0.00 | +1.00 | +0.01 | – | +0.54 |
| 121 | Sivir | +0.52 | +0.00 | +1.00 | +1.00 | −0.05 | – | +0.43 |
| 122 | Hwei | +0.50 | −0.05 | +1.00 | +1.00 | −0.01 | – | +0.23 |
| 123 | Zac | +0.50 | −0.06 | +1.00 | +1.00 | −0.21 | +1.00 | −0.13 |
| 124 | Elise | +0.43 | −0.25 | +0.93 | +1.00 | +0.05 | – | +0.12 |
| 125 | Pyke | +0.38 | +1.00 | +1.00 | −1.00 | −0.08 | +1.00 | −0.09 |
| 126 | Mel | +0.28 | −0.51 | +0.75 | +1.00 | +0.01 | – | −0.09 |
| 127 | Ekko | +0.27 | +1.00 | −1.00 | +1.00 | −0.08 | +1.00 | −0.31 |
| 128 | Xerath | +0.26 | −0.77 | +0.79 | +1.00 | +0.03 | – | +0.53 |
| 129 | Syndra | +0.26 | −1.00 | +1.00 | +1.00 | +0.05 | – | +0.49 |
| 130 | Azir | +0.24 | +1.00 | −1.00 | +1.00 | +0.07 | – | +0.11 |
| 131 | Seraphine | +0.23 | −1.00 | +1.00 | +1.00 | −0.03 | – | +0.26 |
| 132 | Graves | +0.23 | +1.00 | −1.00 | +1.00 | +0.10 | – | −0.21 |
| 133 | Teemo | +0.23 | +1.00 | −1.00 | +1.00 | −0.01 | – | +0.10 |
| 134 | Viktor | +0.22 | −1.00 | +1.00 | +1.00 | −0.02 | – | −0.00 |
| 135 | Orianna | +0.21 | +1.00 | −1.00 | +1.00 | −0.02 | – | −0.09 |
| 136 | Kai'Sa | +0.21 | −1.00 | +1.00 | +1.00 | −0.04 | – | −0.18 |
| 137 | Ornn | +0.19 | +0.11 | +0.10 | +0.18 | +0.05 | +1.00 | −0.08 |
| 138 | Nami | +0.15 | −0.07 | −0.24 | +1.00 | −0.02 | – | +0.23 |
| 139 | Veigar | +0.15 | −0.06 | −0.18 | +0.94 | +0.01 | – | +0.06 |
| 140 | Katarina | +0.08 | +1.00 | −1.00 | +1.00 | −0.13 | −1.00 | +0.03 |
| 141 | Bard | −0.02 | +0.00 | −1.00 | +1.00 | +0.08 | – | +0.36 |
| 142 | Anivia | −0.11 | −0.04 | −0.28 | −0.23 | −0.01 | +0.10 | +0.22 |
| 143 | Ahri | −0.12 | +0.52 | −1.00 | −0.08 | +0.08 | – | +0.33 |
| 144 | Soraka | −0.16 | −0.13 | −0.60 | +0.13 | +0.04 | – | +0.08 |
| 145 | Annie | −0.17 | −1.00 | +0.14 | +0.10 | +0.00 | +0.05 | +0.43 |
| 146 | Malzahar | −0.21 | +1.00 | −1.00 | −1.00 | +0.00 | – | +0.23 |
| 147 | Zyra | −0.25 | −0.02 | −0.07 | −1.00 | −0.02 | – | −0.06 |
| 148 | Lucian | −0.29 | −1.00 | −0.95 | +1.00 | +0.01 | – | +0.54 |
| 149 | Cassiopeia | −0.32 | −1.00 | −1.00 | +1.00 | +0.03 | – | +0.23 |
| 150 | Karthus | −0.33 | −1.00 | −0.10 | −0.20 | +0.10 | – | −0.04 |
| 151 | Renata Glasc | −0.34 | −1.00 | −1.00 | +1.00 | +0.02 | – | −0.16 |
| 152 | Kalista | −0.35 | −1.00 | −1.00 | +1.00 | −0.05 | – | −0.10 |
| 153 | Ryze | −0.35 | −1.00 | −1.00 | +1.00 | +0.01 | – | −0.38 |
| 154 | Akali | −0.42 | −1.00 | −1.00 | +1.00 | −0.10 | −0.97 | −0.18 |
| 155 | Kha'Zix | −0.55 | −1.00 | +0.00 | −1.00 | −0.13 | −1.00 | +0.43 |
| 156 | Vex | −0.55 | −0.80 | −0.87 | −0.44 | −0.01 | – | +0.26 |
| 157 | Lux | −0.55 | −1.00 | −1.00 | +0.00 | +0.03 | – | −0.06 |
| 158 | Brand | −0.61 | −0.90 | −0.47 | −1.00 | +0.00 | – | −0.12 |
| 159 | Lillia | −0.61 | −1.00 | −1.00 | −1.00 | −0.05 | +0.74 | +0.41 |
| 160 | Naafiri | −0.62 | −1.00 | −1.00 | −1.00 | −0.10 | +1.00 | −0.19 |
| 161 | Taliyah | −0.72 | −1.00 | −1.00 | −1.00 | +0.30 | – | +0.15 |
| 162 | Aurelion Sol | −0.73 | −1.00 | −1.00 | −1.00 | +0.25 | – | +0.11 |
| 163 | Lissandra | −0.75 | −1.00 | −1.00 | −1.00 | +0.09 | – | +0.18 |
| 164 | Akshan | −0.76 | −1.00 | −1.00 | −1.00 | +0.09 | – | +0.00 |
| 165 | Karma | −0.77 | −1.00 | −1.00 | −1.00 | +0.04 | – | +0.11 |
| 166 | Evelynn | −0.77 | −1.00 | −1.00 | −1.00 | +0.17 | −1.00 | +0.15 |
| 167 | Jinx | −0.77 | −1.00 | −1.00 | −1.00 | +0.07 | – | −0.13 |
| 168 | LeBlanc | −0.79 | −1.00 | −1.00 | −1.00 | −0.03 | – | −0.12 |
| 169 | Vladimir | −0.80 | −1.00 | −1.00 | −1.00 | −0.13 | – | +0.06 |
| 170 | Nunu & Willump | −0.80 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.02 |
| 171 | Yuumi | −0.80 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.34 |
| 172 | Nidalee | −0.80 | −1.00 | −1.00 | −1.00 | −0.04 | – | −0.30 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Fiddlesticks's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Fiddlesticks's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Fiddlesticks` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Rell (net +2.10)

- **0.35** interrupt: Ferromancy: Crash Down's airborne interrupts Fiddlesticks's Crowstorm (movement channel). Ferromancy: Crash Down must land during the channel. (Rell W Ferromancy: Crash Down → Fiddlesticks R Crowstorm)
- **0.35** interrupt: Ferromancy: Mount Up's airborne interrupts Fiddlesticks's Crowstorm (movement channel). Ferromancy: Mount Up must land during the channel. (Rell W Ferromancy: Mount Up → Fiddlesticks R Crowstorm)
- **0.35** interrupt: Full Tilt's stun interrupts Fiddlesticks's Crowstorm (movement channel). Full Tilt must land during the channel. (Rell E Full Tilt → Fiddlesticks R Crowstorm)
- Watch out: Fiddlesticks's basic attacks reach 305 units farther than Rell's (480 vs 175 attack range).

#### 2. Yasuo (net +1.52)

- **0.60** projectile block: Wind Wall blocks Fiddlesticks's Terrify, a projectile. Wind Wall for 4 s, long enough to use ahead of Terrify. (Yasuo W Wind Wall → Fiddlesticks Q Terrify)
- **0.35** interrupt: Last Breath's airborne interrupts Fiddlesticks's Crowstorm (movement channel). Last Breath must land during the channel. (Yasuo R Last Breath → Fiddlesticks R Crowstorm)
- **0.35** interrupt: Steel Tempest's airborne interrupts Fiddlesticks's Crowstorm (movement channel). Steel Tempest must land during the channel. (Yasuo Q Steel Tempest → Fiddlesticks R Crowstorm)
- Watch out: Fiddlesticks's basic attacks reach 305 units farther than Yasuo's (480 vs 175 attack range).

#### 3. Braum (net +1.50)

- **0.70** projectile block: Unbreakable blocks Fiddlesticks's Terrify, a projectile. Unbreakable for 4 s, long enough to use ahead of Terrify. (Braum E Unbreakable → Fiddlesticks Q Terrify)
- **0.35** interrupt: Concussive Blows's stun interrupts Fiddlesticks's Crowstorm (movement channel). Concussive Blows must land during the channel. (Braum I Concussive Blows → Fiddlesticks R Crowstorm)
- **0.31** interrupt: Glacial Fissure's airborne interrupts Fiddlesticks's Crowstorm (movement channel). Glacial Fissure must land during the channel. (Braum R Glacial Fissure → Fiddlesticks R Crowstorm)
- Watch out: Fiddlesticks's basic attacks reach 355 units farther than Braum's (480 vs 125 attack range).

#### 4. Fizz (net +1.36)

- **0.70** untargetable: Playful makes Fizz untargetable, dodging Fiddlesticks's Terrify. Untargetable for 0.75 s; Terrify takes 0.35 s to land, enough to react. (Fizz E Playful → Fiddlesticks Q Terrify)
- **0.42** untargetable: Playful makes Fizz untargetable, dodging Fiddlesticks's Crowstorm. Untargetable for 0.75 s; Crowstorm lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. (Fizz E Playful → Fiddlesticks R Crowstorm)
- **0.38** untargetable: Playful makes Fizz untargetable, dodging Fiddlesticks's Reap. Untargetable for 0.75 s; Reap takes 0.4 s to land, enough to react. (Fizz E Playful → Fiddlesticks E Reap)
- Watch out: Fiddlesticks's basic attacks reach 305 units farther than Fizz's (480 vs 175 attack range).

#### 5. Maokai (net +1.30)

- **0.70** untargetable: Twisted Advance makes Maokai untargetable, dodging Fiddlesticks's Terrify. Untargetable for 1.4 s; Terrify takes 0.35 s to land, enough to react. (Maokai W Twisted Advance → Fiddlesticks Q Terrify)
- **0.42** untargetable: Twisted Advance makes Maokai untargetable, dodging Fiddlesticks's Crowstorm. Untargetable for 1.4 s; Crowstorm lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. (Maokai W Twisted Advance → Fiddlesticks R Crowstorm)
- **0.35** interrupt: Bramble Smash's airborne interrupts Fiddlesticks's Crowstorm (movement channel). Bramble Smash must land during the channel. (Maokai Q Bramble Smash → Fiddlesticks R Crowstorm)
- Watch out: Fiddlesticks's basic attacks reach 355 units farther than Maokai's (480 vs 125 attack range).

#### 6. Rek'Sai (net +1.30)

- **0.70** untargetable: Void Rush makes Rek'Sai untargetable, dodging Fiddlesticks's Crowstorm. Untargetable for 1.5 s, long enough to use ahead of Crowstorm. (Rek'Sai R Void Rush → Fiddlesticks R Crowstorm)
- **0.35** interrupt: Unburrow's airborne interrupts Fiddlesticks's Crowstorm (movement channel). Unburrow must land during the channel. (Rek'Sai W Unburrow → Fiddlesticks R Crowstorm)
- **0.35** untargetable: Void Rush makes Rek'Sai untargetable, dodging Fiddlesticks's Terrify. Untargetable for 1.5 s, long enough to use ahead of Terrify. (Rek'Sai R Void Rush → Fiddlesticks Q Terrify)
- Watch out: Fiddlesticks's basic attacks reach 305 units farther than Rek'Sai's (480 vs 175 attack range).

#### 7. K'Sante (net +1.23)

- **0.35** interrupt: All Out's airborne interrupts Fiddlesticks's Crowstorm (movement channel). All Out must land during the channel. (K'Sante R All Out → Fiddlesticks R Crowstorm)
- **0.35** interrupt: Ntofo Strikes's airborne interrupts Fiddlesticks's Crowstorm (movement channel). Ntofo Strikes must land during the channel. (K'Sante Q Ntofo Strikes → Fiddlesticks R Crowstorm)
- **0.35** interrupt: Path Maker's airborne interrupts Fiddlesticks's Crowstorm (movement channel). Path Maker must land during the channel. (K'Sante W Path Maker → Fiddlesticks R Crowstorm)
- Watch out: Fiddlesticks's basic attacks reach 330 units farther than K'Sante's (480 vs 150 attack range).

#### 8. Zaahen (net +1.21)

- **0.35** cc immunity: Grim Deliverance makes Zaahen immune to Fiddlesticks's Terrify (fear, slow). Immune for ?; Terrify takes 0.35 s to land, enough to react. (Zaahen R Grim Deliverance → Fiddlesticks Q Terrify)
- **0.35** interrupt: Dreaded Return's airborne interrupts Fiddlesticks's Crowstorm (movement channel). Dreaded Return must land during the channel. (Zaahen W Dreaded Return → Fiddlesticks R Crowstorm)
- **0.35** interrupt: The Darkin Glaive's airborne interrupts Fiddlesticks's Crowstorm (movement channel). The Darkin Glaive must land during the channel. (Zaahen Q The Darkin Glaive → Fiddlesticks R Crowstorm)
- Watch out: Fiddlesticks's basic attacks reach 305 units farther than Zaahen's (480 vs 175 attack range).

#### 9. Xin Zhao (net +1.14)

- **0.62** invulnerable: Crescent Guard makes Xin Zhao invulnerable to Fiddlesticks's Crowstorm. Invulnerable for 4 s, long enough to use ahead of Crowstorm. Only invulnerable to champions a certain distance away. (Xin Zhao R Crescent Guard → Fiddlesticks R Crowstorm)
- **0.35** interrupt: Three Talon Strike's airborne interrupts Fiddlesticks's Crowstorm (movement channel). Three Talon Strike must land during the channel. (Xin Zhao Q Three Talon Strike → Fiddlesticks R Crowstorm)
- **0.31** interrupt: Crescent Guard's airborne interrupts Fiddlesticks's Crowstorm (movement channel). Crescent Guard must land during the channel. (Xin Zhao R Crescent Guard → Fiddlesticks R Crowstorm)
- Watch out: Fiddlesticks's basic attacks reach 305 units farther than Xin Zhao's (480 vs 175 attack range).

#### 10. Nocturne (net +1.11)

- **0.70** spell shield: Shroud of Darkness's spell shield blocks Fiddlesticks's Terrify. Spell shield for 1.5 s, long enough to use ahead of Terrify. A spell shield blocks only the first enemy ability that reaches it. (Nocturne W Shroud of Darkness → Fiddlesticks Q Terrify)
- **0.35** interrupt: Unspeakable Horror's fear interrupts Fiddlesticks's Crowstorm (movement channel). Unspeakable Horror must land during the channel. (Nocturne E Unspeakable Horror → Fiddlesticks R Crowstorm)
- **0.32** spell shield: Shroud of Darkness's spell shield blocks Fiddlesticks's Reap. Spell shield for 1.5 s, long enough to use ahead of Reap. A spell shield blocks only the first enemy ability that reaches it. (Nocturne W Shroud of Darkness → Fiddlesticks E Reap)
- Watch out: Fiddlesticks's basic attacks reach 355 units farther than Nocturne's (480 vs 125 attack range).

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Rell | +2.10 | 2.21 | 0.11 |  |
| 2 | Yasuo | +1.52 | 1.63 | 0.11 | projectile block (Wind Wall) |
| 3 | Braum | +1.50 | 1.70 | 0.20 | projectile block (Unbreakable) |
| 4 | Fizz | +1.36 | 1.44 | 0.08 |  |
| 5 | Maokai | +1.30 | 1.50 | 0.20 |  |
| 6 | Rek'Sai | +1.30 | 1.41 | 0.11 |  |
| 7 | K'Sante | +1.23 | 1.32 | 0.09 |  |
| 8 | Zaahen | +1.21 | 1.32 | 0.11 |  |
| 9 | Xin Zhao | +1.14 | 1.31 | 0.17 |  |
| 10 | Nocturne | +1.11 | 1.31 | 0.20 |  |
| 11 | Sejuani | +1.11 | 1.29 | 0.18 |  |
| 12 | Alistar | +1.03 | 1.23 | 0.20 |  |
| 13 | Camille | +1.03 | 1.13 | 0.10 |  |
| 14 | Bard | +1.00 | 1.00 | 0.00 |  |
| 15 | Lissandra | +1.00 | 1.00 | 0.00 |  |
| 16 | Heimerdinger | +0.99 | 0.99 | 0.00 |  |
| 17 | Vladimir | +0.94 | 1.11 | 0.17 |  |
| 18 | Anivia | +0.94 | 0.94 | 0.00 |  |
| 19 | Blitzcrank | +0.93 | 1.32 | 0.39 |  |
| 20 | Kled | +0.92 | 0.98 | 0.06 |  |
| 21 | Kayle | +0.92 | 0.92 | 0.00 |  |
| 22 | Thresh | +0.90 | 0.90 | 0.00 |  |
| 23 | Lulu | +0.89 | 0.89 | 0.00 |  |
| 24 | Gnar | +0.88 | 0.88 | 0.00 |  |
| 25 | Fiora | +0.85 | 1.03 | 0.18 |  |
| 26 | Xayah | +0.85 | 0.85 | 0.00 |  |
| 27 | Milio | +0.84 | 0.84 | 0.00 |  |
| 28 | Viktor | +0.84 | 0.84 | 0.00 |  |
| 29 | Nami | +0.83 | 0.83 | 0.00 |  |
| 30 | Evelynn | +0.82 | 1.11 | 0.29 |  |
| 31 | Yone | +0.79 | 0.87 | 0.08 |  |
| 32 | Seraphine | +0.78 | 0.78 | 0.00 |  |
| 33 | Udyr | +0.77 | 0.97 | 0.20 |  |
| 34 | Riven | +0.77 | 0.90 | 0.13 |  |
| 35 | Urgot | +0.77 | 0.84 | 0.07 |  |
| 36 | Renata Glasc | +0.77 | 0.77 | 0.00 |  |
| 37 | Rakan | +0.76 | 0.83 | 0.07 |  |
| 38 | Cassiopeia | +0.73 | 0.73 | 0.00 |  |
| 39 | Ornn | +0.72 | 0.83 | 0.11 |  |
| 40 | Sivir | +0.72 | 0.72 | 0.00 |  |
| 41 | Morgana | +0.71 | 0.71 | 0.00 |  |
| 42 | Gwen | +0.70 | 0.88 | 0.18 |  |
| 43 | Singed | +0.69 | 1.08 | 0.39 |  |
| 44 | Leona | +0.67 | 0.87 | 0.20 |  |
| 45 | Sett | +0.65 | 0.85 | 0.20 |  |
| 46 | Samira | +0.65 | 0.65 | 0.00 | projectile block (Blade Whirl) |
| 47 | Aurelion Sol | +0.64 | 0.81 | 0.17 |  |
| 48 | Mel | +0.63 | 0.63 | 0.00 | projectile block (Rebuttal) |
| 49 | Amumu | +0.60 | 0.80 | 0.20 |  |
| 50 | Shaco | +0.56 | 1.09 | 0.53 |  |
| 51 | Cho'Gath | +0.53 | 0.92 | 0.39 |  |
| 52 | Annie | +0.50 | 0.50 | 0.00 |  |
| 53 | Malzahar | +0.49 | 1.29 | 0.80 |  |
| 54 | Tristana | +0.49 | 0.49 | 0.00 |  |
| 55 | Ashe | +0.48 | 0.48 | 0.00 |  |
| 56 | Zed | +0.47 | 0.60 | 0.13 |  |
| 57 | Brand | +0.47 | 0.47 | 0.00 |  |
| 58 | Zilean | +0.47 | 0.47 | 0.00 |  |
| 59 | Nilah | +0.46 | 0.60 | 0.14 |  |
| 60 | Elise | +0.45 | 0.45 | 0.00 |  |
| 61 | Hwei | +0.45 | 0.45 | 0.00 |  |
| 62 | Jayce | +0.45 | 0.45 | 0.00 |  |
| 63 | Kalista | +0.45 | 0.45 | 0.00 |  |
| 64 | Kennen | +0.45 | 0.45 | 0.00 |  |
| 65 | Swain | +0.45 | 0.45 | 0.00 |  |
| 66 | Ahri | +0.44 | 0.44 | 0.00 |  |
| 67 | Draven | +0.44 | 0.44 | 0.00 |  |
| 68 | Veigar | +0.44 | 0.44 | 0.00 |  |
| 69 | Ziggs | +0.44 | 0.44 | 0.00 |  |
| 70 | Zoe | +0.44 | 0.44 | 0.00 |  |
| 71 | Master Yi | +0.43 | 1.02 | 0.59 |  |
| 72 | Soraka | +0.43 | 0.43 | 0.00 |  |
| 73 | Syndra | +0.43 | 0.43 | 0.00 |  |
| 74 | Vex | +0.43 | 0.43 | 0.00 |  |
| 75 | Mordekaiser | +0.42 | 0.76 | 0.34 |  |
| 76 | Zyra | +0.42 | 0.42 | 0.00 |  |
| 77 | Sion | +0.41 | 1.05 | 0.64 |  |
| 78 | Orianna | +0.40 | 0.40 | 0.00 |  |
| 79 | Garen | +0.39 | 0.73 | 0.34 |  |
| 80 | Azir | +0.38 | 0.38 | 0.00 |  |
| 81 | Sylas | +0.37 | 0.45 | 0.08 |  |
| 82 | Sona | +0.36 | 0.36 | 0.00 |  |
| 83 | Bel'Veth | +0.35 | 0.47 | 0.12 |  |
| 84 | Rammus | +0.34 | 1.13 | 0.79 |  |
| 85 | Volibear | +0.33 | 0.45 | 0.12 |  |
| 86 | Jax | +0.32 | 0.52 | 0.20 |  |
| 87 | Gragas | +0.31 | 0.85 | 0.54 |  |
| 88 | Aurora | +0.30 | 0.60 | 0.30 |  |
| 89 | Malphite | +0.30 | 0.50 | 0.20 |  |
| 90 | Aatrox | +0.30 | 0.47 | 0.17 |  |
| 91 | Irelia | +0.30 | 0.45 | 0.15 |  |
| 92 | Briar | +0.30 | 0.40 | 0.10 |  |
| 93 | Jarvan IV | +0.30 | 0.38 | 0.08 |  |
| 94 | Kassadin | +0.29 | 0.47 | 0.18 |  |
| 95 | Lee Sin | +0.28 | 0.41 | 0.13 |  |
| 96 | Taliyah | +0.27 | 1.23 | 0.96 |  |
| 97 | Renekton | +0.27 | 0.47 | 0.20 |  |
| 98 | Shyvana | +0.27 | 0.45 | 0.18 |  |
| 99 | Pyke | +0.26 | 0.91 | 0.65 |  |
| 100 | Hecarim | +0.25 | 0.36 | 0.11 |  |
| 101 | Lillia | +0.25 | 0.34 | 0.09 |  |
| 102 | Yuumi | +0.24 | 1.07 | 0.83 |  |
| 103 | Nautilus | +0.23 | 0.40 | 0.17 |  |
| 104 | Ambessa | +0.23 | 0.36 | 0.13 |  |
| 105 | Zac | +0.22 | 1.30 | 1.08 |  |
| 106 | Gangplank | +0.22 | 0.61 | 0.39 |  |
| 107 | Diana | +0.22 | 0.40 | 0.18 |  |
| 108 | Vayne | +0.16 | 0.44 | 0.28 |  |
| 109 | Neeko | +0.16 | 0.38 | 0.22 |  |
| 110 | Tahm Kench | +0.15 | 1.32 | 1.17 |  |
| 111 | Skarner | +0.14 | 0.50 | 0.36 |  |
| 112 | Viego | +0.13 | 0.87 | 0.74 |  |
| 113 | Teemo | +0.13 | 0.29 | 0.16 |  |
| 114 | Kayn | +0.11 | 1.12 | 1.01 |  |
| 115 | Yorick | +0.10 | 0.44 | 0.34 |  |
| 116 | Aphelios | +0.10 | 0.10 | 0.00 |  |
| 117 | Darius | +0.09 | 0.43 | 0.34 |  |
| 118 | Trundle | +0.09 | 0.43 | 0.34 |  |
| 119 | Taric | +0.08 | 0.44 | 0.36 |  |
| 120 | Quinn | +0.06 | 0.47 | 0.41 |  |
| 121 | Yunara | +0.06 | 0.06 | 0.00 |  |
| 122 | Olaf | +0.02 | 0.41 | 0.39 |  |
| 123 | Janna | 0.00 | 0.80 | 0.80 |  |
| 124 | Varus | 0.00 | 0.22 | 0.22 |  |
| 125 | Corki | 0.00 | 0.00 | 0.00 |  |
| 126 | Ezreal | 0.00 | 0.00 | 0.00 |  |
| 127 | Graves | 0.00 | 0.00 | 0.00 |  |
| 128 | Jinx | 0.00 | 0.00 | 0.00 |  |
| 129 | Karma | 0.00 | 0.00 | 0.00 |  |
| 130 | Kindred | 0.00 | 0.00 | 0.00 |  |
| 131 | Kog'Maw | 0.00 | 0.00 | 0.00 |  |
| 132 | Lux | 0.00 | 0.00 | 0.00 |  |
| 133 | Nidalee | 0.00 | 0.00 | 0.00 |  |
| 134 | Smolder | 0.00 | 0.00 | 0.00 |  |
| 135 | Zeri | 0.00 | 0.00 | 0.00 |  |
| 136 | Rengar | -0.03 | 0.64 | 0.67 |  |
| 137 | Galio | -0.09 | 1.21 | 1.30 |  |
| 138 | Vel'Koz | -0.11 | 0.45 | 0.56 |  |
| 139 | Vi | -0.12 | 0.85 | 0.97 |  |
| 140 | Wukong | -0.13 | 0.38 | 0.51 |  |
| 141 | Ekko | -0.13 | 0.00 | 0.13 |  |
| 142 | Qiyana | -0.15 | 0.33 | 0.48 |  |
| 143 | Senna | -0.16 | 0.06 | 0.22 |  |
| 144 | LeBlanc | -0.16 | 0.00 | 0.16 |  |
| 145 | Nasus | -0.17 | 0.22 | 0.39 |  |
| 146 | Tryndamere | -0.17 | 0.00 | 0.17 |  |
| 147 | Pantheon | -0.19 | 0.92 | 1.11 |  |
| 148 | Illaoi | -0.20 | 0.00 | 0.20 |  |
| 149 | Locke | -0.20 | 0.00 | 0.20 |  |
| 150 | Xerath | -0.21 | 0.44 | 0.65 |  |
| 151 | Kai'Sa | -0.22 | 0.00 | 0.22 |  |
| 152 | Twitch | -0.22 | 0.00 | 0.22 |  |
| 153 | Twisted Fate | -0.23 | 0.47 | 0.70 |  |
| 154 | Poppy | -0.24 | 0.36 | 0.60 |  |
| 155 | Ivern | -0.28 | 0.00 | 0.28 |  |
| 156 | Akali | -0.35 | 0.00 | 0.35 |  |
| 157 | Shen | -0.36 | 0.67 | 1.03 |  |
| 158 | Dr. Mundo | -0.39 | 0.00 | 0.39 |  |
| 159 | Rumble | -0.39 | 0.00 | 0.39 |  |
| 160 | Talon | -0.41 | 0.00 | 0.41 |  |
| 161 | Warwick | -0.45 | 1.02 | 1.47 |  |
| 162 | Caitlyn | -0.46 | 0.10 | 0.56 |  |
| 163 | Jhin | -0.56 | 0.00 | 0.56 |  |
| 164 | Karthus | -0.56 | 0.00 | 0.56 |  |
| 165 | Lucian | -0.56 | 0.00 | 0.56 |  |
| 166 | Miss Fortune | -0.56 | 0.00 | 0.56 |  |
| 167 | Katarina | -0.58 | 0.18 | 0.76 |  |
| 168 | Kha'Zix | -0.62 | 0.00 | 0.62 |  |
| 169 | Ryze | -0.70 | 0.00 | 0.70 |  |
| 170 | Akshan | -0.84 | 0.00 | 0.84 |  |
| 171 | Nunu & Willump | -0.88 | 0.49 | 1.37 |  |
| 172 | Naafiri | -1.00 | 0.00 | 1.00 |  |

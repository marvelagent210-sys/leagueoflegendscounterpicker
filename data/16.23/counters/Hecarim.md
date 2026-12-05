# Counters to Hecarim (patch 26.23)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Hecarim: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Hecarim wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Hecarim --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Jarvan IV | +0.84 | +1.00 | +1.00 | +1.00 | +0.09 | – | +0.81 |
| 2 | Malphite | +0.84 | +1.00 | +1.00 | +1.00 | +0.16 | – | +0.59 |
| 3 | Kayle | +0.84 | +1.00 | +1.00 | +1.00 | +0.51 | +1.00 | −0.80 |
| 4 | Sylas | +0.84 | +0.96 | +0.91 | +1.00 | +0.40 | – | +0.48 |
| 5 | Senna | +0.83 | +1.00 | +1.00 | +1.00 | +0.30 | +1.00 | −0.23 |
| 6 | Annie | +0.83 | +1.00 | +1.00 | +1.00 | +0.18 | +1.00 | +0.13 |
| 7 | Ambessa | +0.83 | +1.00 | +1.00 | +1.00 | +0.25 | – | +0.21 |
| 8 | Vel'Koz | +0.82 | +1.00 | +1.00 | +1.00 | +0.32 | +1.00 | −0.46 |
| 9 | Zeri | +0.82 | +1.00 | +1.00 | +1.00 | +0.11 | +1.00 | +0.12 |
| 10 | Yorick | +0.82 | +1.00 | +1.00 | +1.00 | −0.05 | – | +0.93 |
| 11 | Rakan | +0.82 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | +0.35 |
| 12 | Urgot | +0.82 | +1.00 | +1.00 | +1.00 | +0.30 | +1.00 | −0.53 |
| 13 | Teemo | +0.82 | +1.00 | +1.00 | +1.00 | +0.13 | +1.00 | −0.03 |
| 14 | Jayce | +0.82 | +1.00 | +1.00 | +1.00 | +0.04 | – | +0.55 |
| 15 | Ashe | +0.81 | +1.00 | +1.00 | +1.00 | +0.11 | +1.00 | −0.03 |
| 16 | Nasus | +0.81 | +1.00 | +1.00 | +1.00 | −0.06 | – | +0.84 |
| 17 | Aurora | +0.81 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | +0.14 |
| 18 | Nilah | +0.81 | +1.00 | +1.00 | +1.00 | +0.15 | – | +0.20 |
| 19 | Twisted Fate | +0.81 | +1.00 | +1.00 | +1.00 | +0.23 | +1.00 | −0.44 |
| 20 | Master Yi | +0.81 | +1.00 | +1.00 | +1.00 | −0.03 | – | +0.70 |
| 21 | Kog'Maw | +0.81 | +1.00 | +1.00 | +1.00 | +0.19 | +1.00 | −0.35 |
| 22 | Kindred | +0.81 | +1.00 | +1.00 | +1.00 | +0.12 | +1.00 | −0.19 |
| 23 | Kalista | +0.81 | +1.00 | +1.00 | +1.00 | +0.18 | +1.00 | −0.38 |
| 24 | Shyvana | +0.81 | +1.00 | +1.00 | +1.00 | +0.03 | – | +0.45 |
| 25 | Morgana | +0.81 | +1.00 | +1.00 | +1.00 | +0.17 | +1.00 | −0.38 |
| 26 | K'Sante | +0.81 | +1.00 | +1.00 | +1.00 | +0.25 | +1.00 | −0.63 |
| 27 | Vayne | +0.81 | +1.00 | +1.00 | +1.00 | +0.10 | +1.00 | −0.18 |
| 28 | Diana | +0.80 | +1.00 | +1.00 | +1.00 | +0.08 | – | +0.25 |
| 29 | Varus | +0.80 | +1.00 | +1.00 | +1.00 | +0.08 | +1.00 | −0.15 |
| 30 | Poppy | +0.80 | +1.00 | +1.00 | +1.00 | +0.05 | – | +0.32 |
| 31 | Sion | +0.80 | +1.00 | +1.00 | +1.00 | −0.09 | – | +0.65 |
| 32 | Trundle | +0.80 | +1.00 | +1.00 | +1.00 | −0.14 | – | +0.81 |
| 33 | Warwick | +0.80 | +1.00 | +1.00 | +1.00 | +0.01 | – | +0.34 |
| 34 | Taric | +0.80 | +1.00 | +1.00 | +1.00 | +0.06 | – | +0.17 |
| 35 | Ivern | +0.80 | +1.00 | +1.00 | +1.00 | +0.13 | +1.00 | −0.45 |
| 36 | Rell | +0.80 | +1.00 | +1.00 | +1.00 | +0.02 | +1.00 | −0.13 |
| 37 | Maokai | +0.80 | +1.00 | +1.00 | +1.00 | +0.11 | – | +0.01 |
| 38 | Yasuo | +0.80 | +1.00 | +1.00 | +1.00 | +0.04 | – | +0.19 |
| 39 | Jax | +0.79 | +1.00 | +1.00 | +1.00 | −0.09 | – | +0.57 |
| 40 | Udyr | +0.79 | +1.00 | +1.00 | +1.00 | −0.01 | – | +0.31 |
| 41 | Lucian | +0.79 | +1.00 | +1.00 | +1.00 | +0.11 | +1.00 | −0.52 |
| 42 | Camille | +0.79 | +1.00 | +1.00 | +1.00 | +0.03 | – | +0.14 |
| 43 | Nocturne | +0.79 | +1.00 | +1.00 | +1.00 | −0.14 | – | +0.66 |
| 44 | Mordekaiser | +0.79 | +1.00 | +1.00 | +1.00 | −0.02 | – | +0.25 |
| 45 | Swain | +0.79 | +1.00 | +1.00 | +1.00 | +0.08 | +1.00 | −0.49 |
| 46 | Sett | +0.79 | +1.00 | +1.00 | +1.00 | −0.01 | – | +0.20 |
| 47 | Darius | +0.79 | +1.00 | +1.00 | +1.00 | +0.04 | – | +0.05 |
| 48 | Amumu | +0.79 | +1.00 | +1.00 | +1.00 | −0.08 | – | +0.42 |
| 49 | Brand | +0.79 | +1.00 | +1.00 | +1.00 | +0.04 | +0.93 | −0.26 |
| 50 | Ezreal | +0.78 | +1.00 | +0.99 | +0.98 | −0.02 | +1.00 | −0.14 |
| 51 | Zed | +0.78 | +1.00 | +1.00 | +1.00 | −0.09 | – | +0.38 |
| 52 | Aphelios | +0.78 | +1.00 | +1.00 | +1.00 | +0.20 | +1.00 | −0.93 |
| 53 | Shen | +0.78 | +1.00 | +1.00 | +1.00 | −0.03 | – | +0.18 |
| 54 | Mel | +0.78 | +1.00 | +0.96 | +0.94 | +0.09 | +1.00 | −0.20 |
| 55 | Gwen | +0.78 | +1.00 | +1.00 | +1.00 | −0.00 | – | +0.06 |
| 56 | Kennen | +0.78 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | −0.21 |
| 57 | Ornn | +0.78 | +1.00 | +1.00 | +1.00 | +0.06 | – | −0.12 |
| 58 | Tahm Kench | +0.78 | +1.00 | +1.00 | +1.00 | −0.06 | – | +0.19 |
| 59 | Thresh | +0.78 | +1.00 | +1.00 | +1.00 | +0.03 | +1.00 | −0.53 |
| 60 | Xayah | +0.78 | +1.00 | +1.00 | +1.00 | +0.13 | +1.00 | −0.85 |
| 61 | Kled | +0.78 | +1.00 | +1.00 | +1.00 | −0.12 | – | +0.33 |
| 62 | Dr. Mundo | +0.78 | +1.00 | +1.00 | +1.00 | −0.04 | – | +0.10 |
| 63 | Leona | +0.77 | +1.00 | +1.00 | +1.00 | −0.02 | – | −0.01 |
| 64 | Garen | +0.77 | +1.00 | +1.00 | +1.00 | +0.06 | – | −0.25 |
| 65 | Tristana | +0.77 | +1.00 | +1.00 | +1.00 | +0.06 | +1.00 | −0.70 |
| 66 | Karma | +0.77 | +1.00 | +1.00 | +1.00 | −0.10 | +1.00 | −0.25 |
| 67 | Illaoi | +0.77 | +1.00 | +1.00 | +1.00 | −0.03 | – | −0.01 |
| 68 | Akali | +0.77 | +1.00 | +1.00 | +1.00 | +0.03 | – | −0.18 |
| 69 | Fiora | +0.77 | +1.00 | +1.00 | +1.00 | −0.09 | – | +0.14 |
| 70 | Quinn | +0.77 | +1.00 | +1.00 | +1.00 | +0.11 | +1.00 | −0.97 |
| 71 | Bel'Veth | +0.77 | +1.00 | +1.00 | +1.00 | −0.00 | – | −0.16 |
| 72 | Graves | +0.77 | +1.00 | +1.00 | +1.00 | +0.08 | +1.00 | −0.90 |
| 73 | Rammus | +0.77 | +1.00 | +1.00 | +1.00 | −0.07 | – | −0.02 |
| 74 | Renekton | +0.77 | +1.00 | +1.00 | +1.00 | −0.04 | – | −0.11 |
| 75 | Gnar | +0.76 | +1.00 | +1.00 | +1.00 | +0.02 | +1.00 | −0.78 |
| 76 | Bard | +0.76 | +1.00 | +1.00 | +0.81 | +0.12 | +1.00 | −0.30 |
| 77 | Singed | +0.76 | +1.00 | +1.00 | +1.00 | −0.04 | – | −0.13 |
| 78 | Volibear | +0.76 | +1.00 | +1.00 | +1.00 | −0.02 | – | −0.21 |
| 79 | Wukong | +0.76 | +1.00 | +1.00 | +1.00 | −0.08 | – | −0.03 |
| 80 | Braum | +0.76 | +1.00 | +1.00 | +1.00 | −0.10 | – | +0.01 |
| 81 | Kayn | +0.76 | +1.00 | +1.00 | +1.00 | −0.07 | – | −0.12 |
| 82 | Corki | +0.76 | +1.00 | +1.00 | +1.00 | +0.02 | +1.00 | −0.90 |
| 83 | Sivir | +0.76 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | −0.74 |
| 84 | Samira | +0.76 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | −0.75 |
| 85 | Fizz | +0.75 | +1.00 | +1.00 | +1.00 | −0.05 | – | −0.27 |
| 86 | Alistar | +0.75 | +1.00 | +1.00 | +1.00 | −0.12 | – | −0.10 |
| 87 | Vi | +0.75 | +1.00 | +1.00 | +1.00 | −0.09 | – | −0.21 |
| 88 | Rek'Sai | +0.75 | +1.00 | +1.00 | +1.00 | +0.03 | – | −0.58 |
| 89 | Cassiopeia | +0.75 | +0.99 | +0.75 | +1.00 | +0.13 | +1.00 | −0.11 |
| 90 | Yone | +0.75 | +1.00 | +1.00 | +1.00 | −0.10 | – | −0.28 |
| 91 | Viego | +0.75 | +1.00 | +1.00 | +1.00 | −0.02 | – | −0.50 |
| 92 | Zac | +0.75 | +1.00 | +1.00 | +1.00 | −0.13 | – | −0.15 |
| 93 | Cho'Gath | +0.75 | +1.00 | +1.00 | +1.00 | −0.09 | – | −0.31 |
| 94 | Locke | +0.74 | +1.00 | +1.00 | +1.00 | −0.12 | – | −0.23 |
| 95 | Lulu | +0.74 | +1.00 | +1.00 | +1.00 | +0.02 | +0.45 | −0.09 |
| 96 | Olaf | +0.74 | +1.00 | +1.00 | +1.00 | −0.08 | – | −0.43 |
| 97 | Lee Sin | +0.74 | +1.00 | +1.00 | +1.00 | −0.12 | – | −0.33 |
| 98 | Kai'Sa | +0.74 | +1.00 | +1.00 | +1.00 | −0.10 | +1.00 | −0.91 |
| 99 | Tryndamere | +0.74 | +1.00 | +1.00 | +1.00 | −0.15 | – | −0.27 |
| 100 | Rumble | +0.74 | +1.00 | +1.00 | +1.00 | −0.11 | – | −0.40 |
| 101 | Shaco | +0.74 | +1.00 | +1.00 | +1.00 | −0.12 | – | −0.38 |
| 102 | Zaahen | +0.74 | +1.00 | +1.00 | +1.00 | −0.04 | – | −0.62 |
| 103 | Xin Zhao | +0.73 | +1.00 | +1.00 | +1.00 | −0.15 | – | −0.35 |
| 104 | Irelia | +0.73 | +1.00 | +1.00 | +1.00 | −0.13 | – | −0.46 |
| 105 | Aatrox | +0.72 | +1.00 | +1.00 | +1.00 | −0.09 | – | −0.77 |
| 106 | Lux | +0.69 | +1.00 | +1.00 | +0.95 | +0.05 | −0.02 | −0.17 |
| 107 | Jinx | +0.67 | +0.88 | +0.88 | +0.99 | +0.07 | +0.51 | −0.67 |
| 108 | Hwei | +0.66 | +0.86 | +1.00 | +1.00 | −0.02 | +0.00 | −0.09 |
| 109 | Heimerdinger | +0.65 | +0.60 | +0.73 | +1.00 | +0.15 | +1.00 | −0.14 |
| 110 | Elise | +0.62 | +1.00 | +1.00 | +1.00 | +0.14 | −1.00 | −0.00 |
| 111 | Zilean | +0.58 | +1.00 | +1.00 | +0.00 | +0.03 | +1.00 | −0.48 |
| 112 | Sejuani | +0.52 | +0.00 | +1.00 | +1.00 | +0.01 | – | +0.33 |
| 113 | Lillia | +0.40 | +1.00 | +0.95 | −1.00 | −0.02 | +1.00 | +0.35 |
| 114 | Rengar | +0.40 | +1.00 | +1.00 | −1.00 | +0.30 | – | +0.27 |
| 115 | Zoe | +0.39 | +1.00 | +1.00 | −1.00 | −0.01 | +1.00 | −0.24 |
| 116 | Veigar | +0.32 | +1.00 | −1.00 | +1.00 | +0.19 | +1.00 | −0.16 |
| 117 | Smolder | +0.29 | +0.00 | +0.00 | +1.00 | +0.23 | +1.00 | −0.82 |
| 118 | Anivia | +0.27 | +0.33 | +0.30 | +0.33 | −0.04 | +0.42 | +0.29 |
| 119 | Gangplank | +0.24 | +1.00 | −1.00 | +1.00 | +0.10 | – | +0.03 |
| 120 | Neeko | +0.23 | −1.00 | +1.00 | +1.00 | +0.22 | +0.00 | −0.14 |
| 121 | Caitlyn | +0.20 | +1.00 | +1.00 | −1.00 | +0.18 | −1.00 | −0.45 |
| 122 | Ahri | +0.20 | −1.00 | +0.78 | +0.86 | +0.05 | +0.86 | −0.18 |
| 123 | Akshan | +0.19 | +1.00 | +1.00 | −1.00 | +0.17 | −1.00 | −0.65 |
| 124 | Katarina | +0.18 | +1.00 | −1.00 | +1.00 | −0.11 | – | −0.47 |
| 125 | Milio | +0.17 | −1.00 | +0.95 | +0.77 | +0.27 | +0.00 | −0.19 |
| 126 | Ekko | +0.16 | +1.00 | −1.00 | +1.00 | −0.12 | – | −0.72 |
| 127 | Gragas | +0.11 | +0.00 | +0.00 | +1.00 | −0.07 | −1.00 | +0.37 |
| 128 | Zyra | +0.10 | +0.94 | −1.00 | +1.00 | +0.12 | −1.00 | −0.14 |
| 129 | Nautilus | +0.07 | +0.00 | −1.00 | +1.00 | +0.03 | +1.00 | +0.25 |
| 130 | Karthus | −0.00 | +0.00 | +0.00 | +0.00 | +0.08 | +0.00 | −0.28 |
| 131 | Yunara | −0.05 | +0.54 | +0.54 | −1.00 | +0.14 | −1.00 | −0.81 |
| 132 | Naafiri | −0.06 | −1.00 | +0.00 | +1.00 | +0.06 | – | −0.24 |
| 133 | Twitch | −0.09 | +0.00 | +0.00 | +0.00 | +0.15 | −1.00 | −0.21 |
| 134 | Kassadin | −0.20 | +1.00 | −1.00 | −1.00 | −0.04 | – | +0.58 |
| 135 | Lissandra | −0.24 | −1.00 | −1.00 | +0.94 | −0.00 | +0.86 | −0.21 |
| 136 | Draven | −0.30 | −1.00 | +1.00 | −1.00 | +0.09 | −1.00 | −0.21 |
| 137 | Nidalee | −0.32 | +0.58 | −0.50 | −1.00 | −0.03 | −1.00 | −0.70 |
| 138 | Ryze | −0.33 | −1.00 | +1.00 | −1.00 | +0.07 | −1.00 | −0.70 |
| 139 | Syndra | −0.37 | −1.00 | −1.00 | +1.00 | +0.31 | −1.00 | −0.29 |
| 140 | Pantheon | −0.37 | −1.00 | −1.00 | +1.00 | −0.08 | – | −0.52 |
| 141 | Azir | −0.40 | −1.00 | −1.00 | +1.00 | +0.03 | −1.00 | −0.12 |
| 142 | Miss Fortune | −0.41 | −1.00 | −1.00 | +1.00 | +0.12 | −1.00 | −0.54 |
| 143 | Orianna | −0.42 | −1.00 | −1.00 | +1.00 | +0.09 | −1.00 | −0.58 |
| 144 | Sona | −0.42 | −1.00 | −1.00 | +1.00 | +0.06 | −1.00 | −0.53 |
| 145 | Janna | −0.43 | −1.00 | −1.00 | +1.00 | +0.04 | −1.00 | −0.66 |
| 146 | Viktor | −0.44 | −1.00 | −1.00 | +1.00 | +0.02 | −1.00 | −0.89 |
| 147 | Aurelion Sol | −0.45 | −1.00 | −1.00 | +0.43 | +0.50 | −1.00 | −0.12 |
| 148 | Riven | −0.48 | −1.00 | −1.00 | +0.50 | −0.11 | – | −0.28 |
| 149 | Jhin | −0.50 | −1.00 | −1.00 | +0.06 | +0.11 | +0.00 | −0.63 |
| 150 | Galio | −0.69 | −1.00 | −1.00 | −0.50 | −0.09 | – | −0.23 |
| 151 | Briar | −0.72 | −1.00 | −1.00 | −0.34 | −0.27 | – | −0.81 |
| 152 | Ziggs | −0.78 | −1.00 | −1.00 | −1.00 | +0.35 | −1.00 | −0.57 |
| 153 | Qiyana | −0.78 | −1.00 | −1.00 | −1.00 | −0.10 | – | +0.23 |
| 154 | Kha'Zix | −0.79 | −1.00 | −1.00 | −1.00 | −0.05 | – | +0.01 |
| 155 | Nami | −0.79 | −1.00 | −1.00 | −0.77 | +0.03 | −1.00 | −0.75 |
| 156 | Blitzcrank | −0.79 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | +0.11 |
| 157 | Nunu & Willump | −0.80 | −1.00 | −1.00 | −1.00 | −0.07 | – | −0.19 |
| 158 | Malzahar | −0.80 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −0.06 |
| 159 | Fiddlesticks | −0.80 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | −0.12 |
| 160 | Vex | −0.80 | −1.00 | −1.00 | −1.00 | +0.00 | −1.00 | −0.08 |
| 161 | Vladimir | −0.80 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | −0.14 |
| 162 | Evelynn | −0.81 | −1.00 | −1.00 | −1.00 | +0.07 | – | −0.73 |
| 163 | Skarner | −0.81 | −1.00 | −1.00 | −1.00 | −0.07 | – | −0.31 |
| 164 | Seraphine | −0.81 | −1.00 | −1.00 | −1.00 | +0.08 | −1.00 | −0.41 |
| 165 | LeBlanc | −0.82 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | −0.33 |
| 166 | Taliyah | −0.82 | −1.00 | −1.00 | −1.00 | +0.10 | −1.00 | −0.77 |
| 167 | Xerath | −0.82 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | −0.55 |
| 168 | Renata Glasc | −0.83 | −1.00 | −1.00 | −1.00 | +0.16 | −1.00 | −1.00 |
| 169 | Talon | −0.83 | −1.00 | −1.00 | −1.00 | −0.11 | – | −0.66 |
| 170 | Soraka | −0.84 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | −0.65 |
| 171 | Yuumi | −0.86 | −1.00 | −1.00 | −1.00 | −0.08 | −1.00 | −0.94 |
| 172 | Pyke | −0.86 | −1.00 | −1.00 | −1.00 | −0.20 | −1.00 | −0.64 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Hecarim's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Hecarim's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Hecarim` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Sivir (net +1.65)

- **1.00** spell shield: Spell Shield's spell shield blocks Hecarim's Onslaught of Shadows. Spell shield for 1.5 s, long enough to use ahead of Onslaught of Shadows. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Hecarim R Onslaught of Shadows)
- **0.75** spell shield: Spell Shield's spell shield blocks Hecarim's Devastating Charge. Spell shield for 1.5 s, long enough to use ahead of Devastating Charge. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Hecarim E Devastating Charge)
- **0.27** range: Sivir's basic attacks reach 325 units farther than Hecarim's (500 vs 175 attack range). Hecarim closes the gap with Devastating Charge, Onslaught of Shadows. (Sivir basic attacks → Hecarim basic attacks)

#### 2. Morgana (net +1.51)

- **1.00** cc immunity: Black Shield makes Morgana immune to Hecarim's Onslaught of Shadows (fear, slow). Immune for 5 s, long enough to use ahead of Onslaught of Shadows. (Morgana E Black Shield → Hecarim R Onslaught of Shadows)
- **0.80** cc immunity: Black Shield makes Morgana immune to Hecarim's Devastating Charge (airborne, stun). Immune for 5 s, long enough to use ahead of Devastating Charge. (Morgana E Black Shield → Hecarim E Devastating Charge)
- **0.11** range: Morgana's basic attacks reach 275 units farther than Hecarim's (450 vs 175 attack range). Hecarim closes the gap with Devastating Charge, Onslaught of Shadows. (Morgana basic attacks → Hecarim basic attacks)

#### 3. Nocturne (net +1.48)

- **1.00** spell shield: Shroud of Darkness's spell shield blocks Hecarim's Onslaught of Shadows. Spell shield for 1.5 s, long enough to use ahead of Onslaught of Shadows. A spell shield blocks only the first enemy ability that reaches it. (Nocturne W Shroud of Darkness → Hecarim R Onslaught of Shadows)
- **0.80** spell shield: Shroud of Darkness's spell shield blocks Hecarim's Devastating Charge. Spell shield for 1.5 s, long enough to use ahead of Devastating Charge. A spell shield blocks only the first enemy ability that reaches it. (Nocturne W Shroud of Darkness → Hecarim E Devastating Charge)
- **0.08** cc immunity: Paranoia is displacement immune, ignoring Hecarim's Devastating Charge (airborne) during it. Only during Paranoia. (Nocturne R Paranoia → Hecarim E Devastating Charge)

#### 4. Vladimir (net +1.45)

- **1.00** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Hecarim's Onslaught of Shadows. Untargetable for 2 s, long enough to use ahead of Onslaught of Shadows. (Vladimir W Sanguine Pool → Hecarim R Onslaught of Shadows)
- **0.80** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Hecarim's Devastating Charge. Untargetable for 2 s, long enough to use ahead of Devastating Charge. (Vladimir W Sanguine Pool → Hecarim E Devastating Charge)
- **0.10** range: Vladimir's basic attacks reach 275 units farther than Hecarim's (450 vs 175 attack range). Hecarim closes the gap with Devastating Charge, Onslaught of Shadows. (Vladimir basic attacks → Hecarim basic attacks)
- Watch out: Onslaught of Shadows's fear interrupts Vladimir's Tides of Blood (charge-up).

#### 5. Xayah (net +1.42)

- **1.00** untargetable: Featherstorm makes Xayah untargetable, dodging Hecarim's Onslaught of Shadows. Untargetable for 1.5 s, long enough to use ahead of Onslaught of Shadows. (Xayah R Featherstorm → Hecarim R Onslaught of Shadows)
- **0.40** untargetable: Featherstorm makes Xayah untargetable, dodging Hecarim's Devastating Charge. Untargetable for 1.5 s, long enough to use ahead of Devastating Charge. (Xayah R Featherstorm → Hecarim E Devastating Charge)
- **0.22** range: Xayah's basic attacks reach 350 units farther than Hecarim's (525 vs 175 attack range). Hecarim closes the gap with Devastating Charge, Onslaught of Shadows. (Xayah basic attacks → Hecarim basic attacks)

#### 6. Udyr (net +1.40)

- **1.00** cc immunity: Blazing Stampede makes Udyr immune to Hecarim's Onslaught of Shadows (fear, slow). Immune for 1.5 s, long enough to use ahead of Onslaught of Shadows. (Udyr E Blazing Stampede → Hecarim R Onslaught of Shadows)
- **0.80** cc immunity: Blazing Stampede makes Udyr immune to Hecarim's Devastating Charge (airborne, stun). Immune for 1.5 s, long enough to use ahead of Devastating Charge. (Udyr E Blazing Stampede → Hecarim E Devastating Charge)

#### 7. Master Yi (net +1.38)

- **1.00** untargetable: Alpha Strike makes Master Yi untargetable, dodging Hecarim's Onslaught of Shadows. Untargetable for ?; Onslaught of Shadows takes 1.37 s to land, enough to react. (Master Yi Q Alpha Strike → Hecarim R Onslaught of Shadows)
- **0.45** untargetable: Alpha Strike makes Master Yi untargetable, dodging Hecarim's Devastating Charge. Untargetable for ?; Devastating Charge lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. (Master Yi Q Alpha Strike → Hecarim E Devastating Charge)
- **0.20** cleanse: Highlander cleanses Hecarim's Onslaught of Shadows (slow) after it lands. 85 s cooldown; usable while crowd controlled. Doesn't remove fear. (Master Yi R Highlander → Hecarim R Onslaught of Shadows)
- Watch out: Onslaught of Shadows's fear interrupts Master Yi's Meditate (normal channel).

#### 8. Bard (net +1.34)

- **1.00** untargetable: Tempered Fate makes Bard untargetable, dodging Hecarim's Onslaught of Shadows. Untargetable for 2.5 s, long enough to use ahead of Onslaught of Shadows. (Bard R Tempered Fate → Hecarim R Onslaught of Shadows)
- **0.42** untargetable: Tempered Fate makes Bard untargetable, dodging Hecarim's Devastating Charge. Untargetable for 2.5 s, long enough to use ahead of Devastating Charge. (Bard R Tempered Fate → Hecarim E Devastating Charge)
- **0.21** range: Bard's basic attacks reach 325 units farther than Hecarim's (500 vs 175 attack range). Hecarim closes the gap with Devastating Charge, Onslaught of Shadows. (Bard basic attacks → Hecarim basic attacks)
- Watch out: Onslaught of Shadows is displacement immune, ignoring Bard's Tempered Fate (stasis) during it.

#### 9. Lissandra (net +1.33)

- **1.00** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Hecarim's Onslaught of Shadows. Untargetable for 2.5 s, long enough to use ahead of Onslaught of Shadows. (Lissandra R Frozen Tomb → Hecarim R Onslaught of Shadows)
- **0.42** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Hecarim's Devastating Charge. Untargetable for 2.5 s, long enough to use ahead of Devastating Charge. (Lissandra R Frozen Tomb → Hecarim E Devastating Charge)
- **0.14** range: Lissandra's basic attacks reach 375 units farther than Hecarim's (550 vs 175 attack range). Hecarim closes the gap with Devastating Charge, Onslaught of Shadows. (Lissandra basic attacks → Hecarim basic attacks)
- Watch out: Onslaught of Shadows is displacement immune, ignoring Lissandra's Frozen Tomb (knockdown) during it.

#### 10. Aurora (net +1.32)

- **1.00** untargetable: Between Worlds makes Aurora untargetable, dodging Hecarim's Onslaught of Shadows. Untargetable for 0.4 s; Onslaught of Shadows takes 1.37 s to land, enough to react. Does not destroy inbound projectiles. (Aurora R Between Worlds → Hecarim R Onslaught of Shadows)
- **0.24** untargetable: Between Worlds makes Aurora untargetable, dodging Hecarim's Devastating Charge. Untargetable for 0.4 s; Devastating Charge lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. Does not destroy inbound projectiles. (Aurora R Between Worlds → Hecarim E Devastating Charge)
- **0.18** range: Aurora's basic attacks reach 375 units farther than Hecarim's (550 vs 175 attack range). Hecarim closes the gap with Devastating Charge, Onslaught of Shadows. (Aurora basic attacks → Hecarim basic attacks)

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Sivir | +1.65 | 1.65 | 0.00 |  |
| 2 | Morgana | +1.51 | 1.51 | 0.00 |  |
| 3 | Nocturne | +1.48 | 1.48 | 0.00 |  |
| 4 | Vladimir | +1.45 | 1.50 | 0.05 |  |
| 5 | Xayah | +1.42 | 1.42 | 0.00 |  |
| 6 | Udyr | +1.40 | 1.40 | 0.00 |  |
| 7 | Master Yi | +1.38 | 1.48 | 0.10 |  |
| 8 | Bard | +1.34 | 1.42 | 0.08 |  |
| 9 | Lissandra | +1.33 | 1.38 | 0.05 |  |
| 10 | Aurora | +1.32 | 1.32 | 0.00 |  |
| 11 | Fiora | +1.31 | 1.31 | 0.00 |  |
| 12 | Gwen | +1.23 | 1.23 | 0.00 |  |
| 13 | Olaf | +1.21 | 1.21 | 0.00 |  |
| 14 | Maokai | +1.17 | 1.24 | 0.07 |  |
| 15 | Mel | +1.17 | 1.17 | 0.00 | projectile block (Rebuttal) |
| 16 | Fizz | +1.16 | 1.24 | 0.08 |  |
| 17 | Evelynn | +1.13 | 1.13 | 0.00 |  |
| 18 | Shaco | +1.13 | 1.13 | 0.00 |  |
| 19 | Gangplank | +1.12 | 1.12 | 0.00 |  |
| 20 | Rengar | +1.12 | 1.12 | 0.00 |  |
| 21 | Zed | +1.12 | 1.12 | 0.00 |  |
| 22 | Sion | +1.09 | 1.23 | 0.14 |  |
| 23 | Samira | +1.09 | 1.18 | 0.09 | projectile block (Blade Whirl) |
| 24 | Milio | +1.09 | 1.16 | 0.07 |  |
| 25 | Rek'Sai | +1.06 | 1.23 | 0.17 |  |
| 26 | Yuumi | +1.04 | 1.42 | 0.38 |  |
| 27 | Camille | +0.99 | 1.14 | 0.15 |  |
| 28 | Zaahen | +0.94 | 1.13 | 0.19 |  |
| 29 | Braum | +0.92 | 1.00 | 0.08 | projectile block (Unbreakable) |
| 30 | Kled | +0.87 | 1.12 | 0.25 |  |
| 31 | Kalista | +0.87 | 1.07 | 0.20 |  |
| 32 | Alistar | +0.85 | 0.97 | 0.12 |  |
| 33 | Kayle | +0.85 | 0.85 | 0.00 |  |
| 34 | Singed | +0.79 | 0.86 | 0.07 | grounding (Mega Adhesive) |
| 35 | Warwick | +0.73 | 1.24 | 0.51 |  |
| 36 | Cassiopeia | +0.72 | 0.72 | 0.00 | grounding (Miasma) |
| 37 | Yasuo | +0.70 | 1.00 | 0.30 | projectile block (Wind Wall) |
| 38 | Kayn | +0.69 | 1.13 | 0.44 |  |
| 39 | Mordekaiser | +0.69 | 0.84 | 0.15 |  |
| 40 | Teemo | +0.62 | 0.62 | 0.00 | blind (Blinding Dart) |
| 41 | Jax | +0.57 | 0.57 | 0.00 | attack dodge (Counter Strike) |
| 42 | Garen | +0.56 | 0.56 | 0.00 |  |
| 43 | Malzahar | +0.54 | 0.92 | 0.38 |  |
| 44 | Lulu | +0.44 | 0.52 | 0.08 |  |
| 45 | Vex | +0.42 | 0.45 | 0.03 |  |
| 46 | Xin Zhao | +0.41 | 0.60 | 0.19 |  |
| 47 | Nilah | +0.40 | 0.48 | 0.08 |  |
| 48 | Viktor | +0.35 | 0.39 | 0.04 |  |
| 49 | Aphelios | +0.34 | 0.34 | 0.00 |  |
| 50 | Jinx | +0.33 | 0.37 | 0.04 |  |
| 51 | Nasus | +0.33 | 0.33 | 0.00 |  |
| 52 | Varus | +0.31 | 0.36 | 0.05 |  |
| 53 | Veigar | +0.31 | 0.35 | 0.04 |  |
| 54 | Ahri | +0.30 | 0.34 | 0.04 |  |
| 55 | Zeri | +0.28 | 0.28 | 0.00 |  |
| 56 | Hwei | +0.27 | 0.34 | 0.07 |  |
| 57 | Kindred | +0.27 | 0.27 | 0.00 |  |
| 58 | Twitch | +0.27 | 0.27 | 0.00 |  |
| 59 | Sona | +0.26 | 0.26 | 0.00 |  |
| 60 | Ashe | +0.24 | 0.24 | 0.00 |  |
| 61 | Yunara | +0.24 | 0.24 | 0.00 |  |
| 62 | Heimerdinger | +0.22 | 0.22 | 0.00 |  |
| 63 | Kai'Sa | +0.22 | 0.22 | 0.00 |  |
| 64 | Senna | +0.22 | 0.22 | 0.00 |  |
| 65 | Pantheon | +0.21 | 0.69 | 0.48 |  |
| 66 | Vayne | +0.20 | 0.27 | 0.07 |  |
| 67 | Corki | +0.20 | 0.20 | 0.00 |  |
| 68 | Elise | +0.20 | 0.20 | 0.00 |  |
| 69 | Ezreal | +0.20 | 0.20 | 0.00 |  |
| 70 | Smolder | +0.20 | 0.20 | 0.00 |  |
| 71 | Zilean | +0.20 | 0.20 | 0.00 |  |
| 72 | Kennen | +0.18 | 0.18 | 0.00 |  |
| 73 | Lux | +0.18 | 0.18 | 0.00 |  |
| 74 | Nidalee | +0.18 | 0.18 | 0.00 |  |
| 75 | Renata Glasc | +0.17 | 0.24 | 0.07 |  |
| 76 | Seraphine | +0.17 | 0.17 | 0.00 |  |
| 77 | Soraka | +0.17 | 0.17 | 0.00 |  |
| 78 | Tristana | +0.16 | 0.24 | 0.08 |  |
| 79 | Kog'Maw | +0.16 | 0.16 | 0.00 |  |
| 80 | Draven | +0.15 | 0.22 | 0.07 |  |
| 81 | Annie | +0.15 | 0.15 | 0.00 |  |
| 82 | Brand | +0.14 | 0.14 | 0.00 |  |
| 83 | Graves | +0.14 | 0.14 | 0.00 |  |
| 84 | Zoe | +0.13 | 0.20 | 0.07 |  |
| 85 | Karma | +0.13 | 0.13 | 0.00 |  |
| 86 | LeBlanc | +0.13 | 0.13 | 0.00 |  |
| 87 | Shen | +0.12 | 0.57 | 0.45 | attack block (Spirit's Refuge) |
| 88 | Skarner | +0.12 | 0.12 | 0.00 |  |
| 89 | Rammus | +0.11 | 0.32 | 0.21 |  |
| 90 | Gnar | +0.11 | 0.19 | 0.08 |  |
| 91 | Jayce | +0.11 | 0.18 | 0.07 |  |
| 92 | Malphite | +0.08 | 0.29 | 0.21 |  |
| 93 | Orianna | +0.08 | 0.16 | 0.08 |  |
| 94 | Illaoi | +0.08 | 0.08 | 0.00 |  |
| 95 | Shyvana | +0.08 | 0.08 | 0.00 |  |
| 96 | Volibear | +0.08 | 0.08 | 0.00 |  |
| 97 | Poppy | +0.07 | 0.38 | 0.31 |  |
| 98 | Syndra | +0.07 | 0.14 | 0.07 |  |
| 99 | Neeko | +0.06 | 0.14 | 0.08 |  |
| 100 | Swain | +0.05 | 0.12 | 0.07 |  |
| 101 | Amumu | +0.05 | 0.10 | 0.05 |  |
| 102 | Ivern | +0.04 | 0.11 | 0.07 |  |
| 103 | Quinn | +0.03 | 0.22 | 0.19 |  |
| 104 | Aurelion Sol | +0.02 | 0.14 | 0.12 |  |
| 105 | Anivia | +0.01 | 0.16 | 0.15 |  |
| 106 | Sett | +0.01 | 0.08 | 0.07 |  |
| 107 | Katarina | 0.00 | 0.18 | 0.18 |  |
| 108 | Azir | 0.00 | 0.17 | 0.17 |  |
| 109 | Akali | 0.00 | 0.00 | 0.00 |  |
| 110 | Ambessa | 0.00 | 0.00 | 0.00 |  |
| 111 | Dr. Mundo | 0.00 | 0.00 | 0.00 |  |
| 112 | Ekko | 0.00 | 0.00 | 0.00 |  |
| 113 | Irelia | 0.00 | 0.00 | 0.00 |  |
| 114 | Kassadin | 0.00 | 0.00 | 0.00 |  |
| 115 | Kha'Zix | 0.00 | 0.00 | 0.00 |  |
| 116 | Leona | 0.00 | 0.00 | 0.00 |  |
| 117 | Locke | 0.00 | 0.00 | 0.00 |  |
| 118 | Renekton | 0.00 | 0.00 | 0.00 |  |
| 119 | Rumble | 0.00 | 0.00 | 0.00 |  |
| 120 | Talon | 0.00 | 0.00 | 0.00 |  |
| 121 | Taric | 0.00 | 0.00 | 0.00 |  |
| 122 | Tryndamere | 0.00 | 0.00 | 0.00 |  |
| 123 | Ziggs | -0.01 | 0.17 | 0.18 |  |
| 124 | K'Sante | -0.01 | 0.16 | 0.17 |  |
| 125 | Zyra | -0.01 | 0.16 | 0.17 |  |
| 126 | Urgot | -0.01 | 0.08 | 0.09 |  |
| 127 | Caitlyn | -0.02 | 0.24 | 0.26 |  |
| 128 | Thresh | -0.02 | 0.11 | 0.13 |  |
| 129 | Lillia | -0.03 | 0.05 | 0.08 |  |
| 130 | Akshan | -0.04 | 0.19 | 0.23 |  |
| 131 | Nunu & Willump | -0.05 | 0.31 | 0.36 |  |
| 132 | Lucian | -0.05 | 0.21 | 0.26 |  |
| 133 | Nami | -0.05 | 0.14 | 0.19 |  |
| 134 | Briar | -0.05 | 0.00 | 0.05 |  |
| 135 | Bel'Veth | -0.07 | 0.00 | 0.07 |  |
| 136 | Cho'Gath | -0.07 | 0.00 | 0.07 |  |
| 137 | Darius | -0.07 | 0.00 | 0.07 |  |
| 138 | Trundle | -0.07 | 0.00 | 0.07 |  |
| 139 | Miss Fortune | -0.08 | 0.20 | 0.28 |  |
| 140 | Yone | -0.08 | 0.18 | 0.26 |  |
| 141 | Ornn | -0.08 | 0.08 | 0.16 |  |
| 142 | Viego | -0.08 | 0.08 | 0.16 |  |
| 143 | Diana | -0.08 | 0.00 | 0.08 |  |
| 144 | Lee Sin | -0.08 | 0.00 | 0.08 |  |
| 145 | Qiyana | -0.08 | 0.00 | 0.08 |  |
| 146 | Jhin | -0.09 | 0.17 | 0.26 |  |
| 147 | Twisted Fate | -0.10 | 0.25 | 0.35 |  |
| 148 | Sylas | -0.10 | 0.00 | 0.10 |  |
| 149 | Zac | -0.11 | 0.20 | 0.31 |  |
| 150 | Vel'Koz | -0.12 | 0.16 | 0.28 |  |
| 151 | Nautilus | -0.12 | 0.00 | 0.12 |  |
| 152 | Pyke | -0.12 | 0.00 | 0.12 |  |
| 153 | Xerath | -0.15 | 0.16 | 0.31 |  |
| 154 | Rakan | -0.15 | 0.06 | 0.21 |  |
| 155 | Yorick | -0.15 | 0.00 | 0.15 |  |
| 156 | Karthus | -0.17 | 0.11 | 0.28 |  |
| 157 | Wukong | -0.17 | 0.00 | 0.17 |  |
| 158 | Aatrox | -0.18 | 0.00 | 0.18 |  |
| 159 | Blitzcrank | -0.19 | 0.00 | 0.19 |  |
| 160 | Ryze | -0.20 | 0.15 | 0.35 |  |
| 161 | Riven | -0.21 | 0.00 | 0.21 |  |
| 162 | Jarvan IV | -0.22 | 0.08 | 0.30 |  |
| 163 | Fiddlesticks | -0.25 | 0.11 | 0.36 |  |
| 164 | Gragas | -0.25 | 0.00 | 0.25 |  |
| 165 | Rell | -0.25 | 0.00 | 0.25 |  |
| 166 | Sejuani | -0.25 | 0.00 | 0.25 |  |
| 167 | Vi | -0.27 | 0.08 | 0.35 |  |
| 168 | Janna | -0.30 | 0.22 | 0.52 |  |
| 169 | Tahm Kench | -0.34 | 0.00 | 0.34 |  |
| 170 | Naafiri | -0.40 | 0.00 | 0.40 |  |
| 171 | Taliyah | -0.47 | 0.16 | 0.63 |  |
| 172 | Galio | -0.67 | 0.00 | 0.67 |  |

# Counters to Seraphine (patch 26.23)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Seraphine: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Seraphine wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Seraphine --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Rengar | +0.90 | +1.00 | +1.00 | +1.00 | +0.42 | +1.00 | +0.80 |
| 2 | Jarvan IV | +0.87 | +1.00 | +1.00 | +1.00 | +0.17 | +1.00 | +0.96 |
| 3 | Sylas | +0.87 | +1.00 | +1.00 | +1.00 | +0.28 | +1.00 | +0.59 |
| 4 | Aurelion Sol | +0.87 | +1.00 | +1.00 | +1.00 | +0.50 | – | +0.10 |
| 5 | Poppy | +0.85 | +1.00 | +1.00 | +1.00 | +0.22 | +1.00 | +0.31 |
| 6 | Ambessa | +0.85 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +1.00 |
| 7 | Camille | +0.84 | +1.00 | +1.00 | +1.00 | +0.02 | +1.00 | +0.83 |
| 8 | Xayah | +0.84 | +1.00 | +1.00 | +1.00 | +0.15 | – | +0.75 |
| 9 | Yorick | +0.84 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.96 |
| 10 | Pantheon | +0.84 | +1.00 | +1.00 | +1.00 | +0.20 | +1.00 | +0.29 |
| 11 | K'Sante | +0.84 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.91 |
| 12 | Master Yi | +0.84 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | +1.00 |
| 13 | Xin Zhao | +0.84 | +1.00 | +1.00 | +1.00 | +0.13 | +1.00 | +0.31 |
| 14 | Kled | +0.84 | +1.00 | +1.00 | +1.00 | +0.14 | +1.00 | +0.29 |
| 15 | Nocturne | +0.83 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | +0.98 |
| 16 | Viego | +0.83 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | +0.90 |
| 17 | Kindred | +0.83 | +1.00 | +1.00 | +1.00 | +0.23 | – | +0.31 |
| 18 | Sejuani | +0.83 | +1.00 | +1.00 | +1.00 | +0.06 | +1.00 | +0.49 |
| 19 | Kayle | +0.83 | +1.00 | +1.00 | +1.00 | +0.16 | +1.00 | +0.19 |
| 20 | Irelia | +0.83 | +1.00 | +1.00 | +1.00 | +0.14 | +1.00 | +0.25 |
| 21 | Annie | +0.83 | +1.00 | +1.00 | +1.00 | +0.17 | +1.00 | +0.13 |
| 22 | Nasus | +0.83 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.72 |
| 23 | Diana | +0.83 | +1.00 | +1.00 | +1.00 | +0.15 | +1.00 | +0.15 |
| 24 | Zeri | +0.83 | +1.00 | +1.00 | +1.00 | +0.05 | – | +0.79 |
| 25 | Zed | +0.83 | +1.00 | +1.00 | +1.00 | −0.12 | +1.00 | +0.91 |
| 26 | Jax | +0.83 | +1.00 | +1.00 | +1.00 | +0.05 | +1.00 | +0.38 |
| 27 | Graves | +0.83 | +1.00 | +1.00 | +1.00 | +0.17 | +1.00 | +0.01 |
| 28 | Jayce | +0.83 | +1.00 | +1.00 | +1.00 | +0.02 | +1.00 | +0.43 |
| 29 | Lillia | +0.83 | +1.00 | +1.00 | +1.00 | +0.02 | +1.00 | +0.43 |
| 30 | Riven | +0.82 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.53 |
| 31 | Kha'Zix | +0.82 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | +0.58 |
| 32 | Vayne | +0.82 | +1.00 | +1.00 | +1.00 | +0.06 | – | +0.56 |
| 33 | Rumble | +0.82 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | +0.57 |
| 34 | Fiora | +0.82 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | +0.64 |
| 35 | Yunara | +0.82 | +1.00 | +1.00 | +1.00 | +0.15 | – | +0.26 |
| 36 | Tristana | +0.82 | +1.00 | +1.00 | +1.00 | +0.08 | +1.00 | +0.13 |
| 37 | Yasuo | +0.82 | +1.00 | +1.00 | +1.00 | +0.05 | +1.00 | +0.22 |
| 38 | Nautilus | +0.82 | +1.00 | +1.00 | +1.00 | +0.09 | +1.00 | +0.07 |
| 39 | Skarner | +0.82 | +1.00 | +1.00 | +1.00 | +0.16 | +1.00 | −0.15 |
| 40 | Kassadin | +0.82 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | +0.49 |
| 41 | Vel'Koz | +0.82 | +1.00 | +1.00 | +1.00 | +0.28 | – | −0.15 |
| 42 | Rell | +0.82 | +1.00 | +1.00 | +1.00 | +0.11 | +1.00 | −0.01 |
| 43 | Nilah | +0.82 | +1.00 | +1.00 | +1.00 | +0.07 | +1.00 | +0.10 |
| 44 | Trundle | +0.82 | +1.00 | +1.00 | +1.00 | −0.20 | +1.00 | +0.90 |
| 45 | Mordekaiser | +0.82 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | +0.46 |
| 46 | Orianna | +0.82 | +1.00 | +1.00 | +1.00 | +0.10 | – | +0.37 |
| 47 | Malphite | +0.81 | +1.00 | +1.00 | +1.00 | −0.00 | +1.00 | +0.30 |
| 48 | Wukong | +0.81 | +1.00 | +1.00 | +1.00 | −0.12 | +1.00 | +0.66 |
| 49 | Shen | +0.81 | +1.00 | +1.00 | +1.00 | +0.02 | +1.00 | +0.23 |
| 50 | Fizz | +0.81 | +1.00 | +1.00 | +1.00 | −0.15 | +1.00 | +0.73 |
| 51 | Gangplank | +0.81 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | +0.13 |
| 52 | Braum | +0.81 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | +0.33 |
| 53 | Udyr | +0.81 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | +0.50 |
| 54 | Rammus | +0.81 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | +0.43 |
| 55 | Gragas | +0.81 | +1.00 | +1.00 | +1.00 | +0.00 | +1.00 | +0.23 |
| 56 | Vi | +0.81 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | +0.38 |
| 57 | Olaf | +0.81 | +1.00 | +1.00 | +1.00 | −0.19 | +1.00 | +0.77 |
| 58 | Ashe | +0.81 | +1.00 | +1.00 | +1.00 | +0.14 | – | +0.14 |
| 59 | Cassiopeia | +0.81 | +1.00 | +1.00 | +1.00 | +0.14 | – | +0.14 |
| 60 | Hecarim | +0.81 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | +0.41 |
| 61 | Kennen | +0.81 | +1.00 | +1.00 | +1.00 | +0.05 | – | +0.42 |
| 62 | Volibear | +0.81 | +1.00 | +1.00 | +1.00 | −0.11 | +1.00 | +0.50 |
| 63 | Mel | +0.81 | +1.00 | +1.00 | +1.00 | +0.10 | – | +0.26 |
| 64 | Aphelios | +0.81 | +1.00 | +1.00 | +1.00 | +0.23 | – | −0.13 |
| 65 | Senna | +0.81 | +1.00 | +1.00 | +1.00 | +0.17 | – | +0.04 |
| 66 | Ahri | +0.81 | +1.00 | +1.00 | +1.00 | +0.02 | – | +0.48 |
| 67 | Lee Sin | +0.81 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | +0.41 |
| 68 | Alistar | +0.81 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | +0.18 |
| 69 | Dr. Mundo | +0.81 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.22 |
| 70 | Shaco | +0.81 | +1.00 | +1.00 | +1.00 | +0.00 | +1.00 | +0.13 |
| 71 | Heimerdinger | +0.81 | +1.00 | +1.00 | +1.00 | +0.14 | – | +0.10 |
| 72 | Teemo | +0.81 | +1.00 | +1.00 | +1.00 | +0.02 | – | +0.45 |
| 73 | Milio | +0.81 | +1.00 | +1.00 | +1.00 | +0.14 | – | +0.09 |
| 74 | Galio | +0.81 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | +0.18 |
| 75 | Lulu | +0.81 | +1.00 | +1.00 | +1.00 | +0.09 | – | +0.24 |
| 76 | Corki | +0.80 | +1.00 | +1.00 | +1.00 | +0.14 | – | +0.08 |
| 77 | Tryndamere | +0.80 | +1.00 | +1.00 | +1.00 | −0.08 | +1.00 | +0.33 |
| 78 | Twitch | +0.80 | +1.00 | +1.00 | +1.00 | +0.14 | – | +0.04 |
| 79 | Ziggs | +0.80 | +1.00 | +1.00 | +1.00 | +0.18 | – | −0.08 |
| 80 | Darius | +0.80 | +1.00 | +1.00 | +1.00 | −0.12 | +1.00 | +0.43 |
| 81 | Garen | +0.80 | +1.00 | +1.00 | +1.00 | −0.00 | +1.00 | +0.07 |
| 82 | Urgot | +0.80 | +0.98 | +0.98 | +1.00 | +0.04 | +0.98 | +0.17 |
| 83 | Viktor | +0.80 | +1.00 | +1.00 | +1.00 | +0.06 | – | +0.21 |
| 84 | Locke | +0.80 | +1.00 | +1.00 | +1.00 | −0.06 | +0.98 | +0.20 |
| 85 | Sona | +0.80 | +1.00 | +1.00 | +1.00 | +0.06 | – | +0.19 |
| 86 | Miss Fortune | +0.80 | +1.00 | +1.00 | +1.00 | +0.09 | – | +0.11 |
| 87 | Azir | +0.80 | +1.00 | +1.00 | +1.00 | +0.06 | – | +0.19 |
| 88 | Renekton | +0.80 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | +0.02 |
| 89 | Smolder | +0.80 | +1.00 | +1.00 | +1.00 | +0.11 | – | +0.04 |
| 90 | Jhin | +0.80 | +1.00 | +1.00 | +1.00 | +0.16 | – | −0.12 |
| 91 | Kog'Maw | +0.80 | +1.00 | +1.00 | +1.00 | +0.01 | – | +0.30 |
| 92 | Kayn | +0.80 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | +0.21 |
| 93 | Karma | +0.80 | +1.00 | +1.00 | +1.00 | +0.09 | – | +0.08 |
| 94 | Illaoi | +0.80 | +0.99 | +1.00 | +1.00 | −0.02 | +1.00 | +0.04 |
| 95 | Zaahen | +0.80 | +1.00 | +1.00 | +1.00 | −0.16 | +1.00 | +0.40 |
| 96 | Sion | +0.79 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | −0.03 |
| 97 | Shyvana | +0.79 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | +0.17 |
| 98 | Varus | +0.79 | +1.00 | +1.00 | +1.00 | +0.06 | – | +0.12 |
| 99 | Neeko | +0.79 | +1.00 | +1.00 | +1.00 | +0.06 | – | +0.10 |
| 100 | Twisted Fate | +0.79 | +1.00 | +1.00 | +1.00 | +0.12 | – | −0.11 |
| 101 | Talon | +0.79 | +1.00 | +1.00 | +1.00 | −0.14 | +1.00 | +0.27 |
| 102 | Maokai | +0.79 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | −0.01 |
| 103 | Zilean | +0.79 | +1.00 | +1.00 | +1.00 | −0.03 | – | +0.30 |
| 104 | Cho'Gath | +0.79 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | −0.05 |
| 105 | Caitlyn | +0.79 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | −0.34 |
| 106 | Draven | +0.79 | +1.00 | +1.00 | +1.00 | +0.05 | – | +0.00 |
| 107 | Aurora | +0.79 | +1.00 | +1.00 | +1.00 | +0.05 | – | +0.02 |
| 108 | Samira | +0.79 | +1.00 | +1.00 | +1.00 | −0.01 | – | +0.19 |
| 109 | Kalista | +0.79 | +1.00 | +1.00 | +1.00 | +0.04 | – | +0.01 |
| 110 | Ezreal | +0.79 | +0.99 | +1.00 | +1.00 | +0.03 | – | +0.08 |
| 111 | Zoe | +0.79 | +1.00 | +1.00 | +1.00 | +0.01 | – | +0.10 |
| 112 | Swain | +0.79 | +1.00 | +1.00 | +1.00 | +0.07 | – | −0.08 |
| 113 | Akshan | +0.79 | +1.00 | +1.00 | +1.00 | −0.00 | – | +0.14 |
| 114 | Bel'Veth | +0.79 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | −0.19 |
| 115 | Sett | +0.78 | +1.00 | +1.00 | +1.00 | −0.16 | +1.00 | +0.16 |
| 116 | Malzahar | +0.78 | +1.00 | +1.00 | +1.00 | −0.00 | – | +0.12 |
| 117 | Kai'Sa | +0.78 | +1.00 | +1.00 | +1.00 | −0.01 | – | +0.13 |
| 118 | Lucian | +0.78 | +1.00 | +1.00 | +1.00 | −0.04 | – | +0.18 |
| 119 | Brand | +0.78 | +1.00 | +1.00 | +1.00 | +0.03 | – | −0.02 |
| 120 | Ivern | +0.78 | +1.00 | +1.00 | +1.00 | −0.02 | – | +0.13 |
| 121 | Leona | +0.78 | +0.97 | +0.97 | +1.00 | −0.03 | +1.00 | +0.03 |
| 122 | Zac | +0.78 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | −0.27 |
| 123 | Warwick | +0.78 | +1.00 | +1.00 | +1.00 | −0.25 | +1.00 | +0.36 |
| 124 | Jinx | +0.78 | +1.00 | +1.00 | +1.00 | +0.08 | – | −0.26 |
| 125 | Gwen | +0.77 | +1.00 | +1.00 | +1.00 | −0.21 | +1.00 | +0.12 |
| 126 | Nidalee | +0.77 | +1.00 | +1.00 | +1.00 | +0.02 | – | −0.13 |
| 127 | Hwei | +0.77 | +0.95 | +0.94 | +1.00 | +0.10 | – | +0.16 |
| 128 | Quinn | +0.77 | +1.00 | +1.00 | +1.00 | −0.02 | – | −0.16 |
| 129 | Ryze | +0.76 | +1.00 | +1.00 | +1.00 | +0.07 | – | −0.44 |
| 130 | Gnar | +0.68 | +1.00 | +1.00 | +1.00 | −0.02 | −0.20 | +0.01 |
| 131 | Bard | +0.64 | +0.80 | +0.76 | +1.00 | −0.10 | – | −0.06 |
| 132 | Evelynn | +0.63 | +1.00 | +1.00 | +0.00 | +0.19 | +1.00 | +0.00 |
| 133 | Ekko | +0.61 | +1.00 | +1.00 | +1.00 | −0.11 | −0.62 | −0.17 |
| 134 | Rakan | +0.61 | +1.00 | +0.26 | +1.00 | −0.15 | +1.00 | +0.40 |
| 135 | Tahm Kench | +0.58 | +0.15 | +0.98 | +1.00 | +0.01 | +1.00 | −0.07 |
| 136 | Naafiri | +0.58 | +0.00 | +1.00 | +1.00 | +0.09 | +1.00 | +0.23 |
| 137 | Akali | +0.57 | +1.00 | +1.00 | −0.08 | −0.03 | +0.79 | +0.23 |
| 138 | Lux | +0.57 | +0.81 | +0.40 | +1.00 | +0.10 | – | −0.18 |
| 139 | Zyra | +0.56 | +0.97 | +0.98 | +0.00 | +0.08 | – | +0.06 |
| 140 | Taric | +0.55 | +1.00 | +0.26 | +1.00 | +0.04 | +0.30 | +0.07 |
| 141 | Ornn | +0.49 | +0.90 | +0.08 | +1.00 | −0.05 | +0.33 | +0.31 |
| 142 | Nami | +0.48 | +0.45 | +0.51 | +0.93 | +0.05 | – | +0.05 |
| 143 | Amumu | +0.46 | +0.34 | +0.23 | +1.00 | +0.02 | +1.00 | +0.25 |
| 144 | Veigar | +0.44 | +1.00 | −0.23 | +1.00 | +0.03 | – | +0.01 |
| 145 | Elise | +0.41 | +0.12 | +0.51 | +1.00 | +0.03 | – | +0.04 |
| 146 | Yone | +0.40 | +0.53 | +0.07 | +1.00 | −0.22 | +0.56 | +0.53 |
| 147 | Sivir | +0.40 | +1.00 | +1.00 | −0.82 | −0.11 | – | +0.72 |
| 148 | Syndra | +0.37 | +0.05 | +0.37 | +1.00 | +0.12 | – | +0.16 |
| 149 | Katarina | +0.31 | +1.00 | −1.00 | +1.00 | −0.00 | +1.00 | +0.23 |
| 150 | Briar | +0.22 | +0.23 | +0.22 | +0.51 | −0.30 | +0.28 | +0.35 |
| 151 | Singed | +0.17 | +1.00 | −0.81 | +1.00 | −0.16 | −0.77 | +0.47 |
| 152 | Qiyana | +0.16 | −0.59 | +0.93 | +0.95 | −0.08 | −1.00 | +0.02 |
| 153 | Rek'Sai | +0.13 | +1.00 | −0.86 | +1.00 | −0.15 | −0.84 | +0.03 |
| 154 | Anivia | +0.11 | +0.18 | +0.14 | +0.08 | −0.03 | – | +0.22 |
| 155 | Fiddlesticks | +0.07 | −0.69 | +1.00 | +0.00 | −0.03 | – | −0.24 |
| 156 | Soraka | +0.06 | −0.27 | −0.30 | +1.00 | +0.01 | – | −0.18 |
| 157 | Janna | +0.02 | +0.04 | +0.69 | −0.91 | +0.08 | – | +0.16 |
| 158 | Aatrox | −0.03 | −0.68 | +0.31 | +1.00 | −0.18 | −1.00 | −0.09 |
| 159 | Vladimir | −0.09 | −0.97 | +1.00 | −0.40 | −0.12 | – | +0.13 |
| 160 | Karthus | −0.13 | −0.09 | −0.01 | −0.49 | +0.01 | – | −0.02 |
| 161 | Morgana | −0.24 | −0.37 | −0.37 | −0.19 | −0.01 | – | +0.12 |
| 162 | Nunu & Willump | −0.27 | −0.96 | +1.00 | −1.00 | +0.10 | −1.00 | +0.05 |
| 163 | Renata Glasc | −0.29 | −0.10 | −0.10 | −1.00 | +0.04 | – | −0.34 |
| 164 | Xerath | −0.41 | −0.59 | −0.15 | −1.00 | +0.06 | – | +0.24 |
| 165 | Thresh | −0.49 | −0.66 | −0.66 | −0.47 | −0.13 | – | +0.03 |
| 166 | Pyke | −0.65 | −1.00 | −1.00 | −1.00 | −0.40 | +1.00 | +0.14 |
| 167 | Taliyah | −0.74 | −1.00 | −1.00 | −1.00 | +0.17 | – | +0.18 |
| 168 | Lissandra | −0.76 | −1.00 | −1.00 | −1.00 | +0.01 | – | +0.29 |
| 169 | LeBlanc | −0.76 | −1.00 | −1.00 | −1.00 | −0.08 | – | +0.52 |
| 170 | Vex | −0.78 | −1.00 | −1.00 | −1.00 | −0.02 | – | +0.11 |
| 171 | Blitzcrank | −0.79 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | +0.12 |
| 172 | Yuumi | −0.80 | −1.00 | −1.00 | −1.00 | −0.02 | −1.00 | −0.04 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Seraphine's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Seraphine's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Seraphine` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Samira (net +1.14)

- **0.80** projectile block: Blade Whirl blocks Seraphine's Encore, a projectile. Blade Whirl for 0.75 s; Encore takes 1.31 s to land, enough to react. (Samira W Blade Whirl → Seraphine R Encore)
- **0.49** projectile block: Blade Whirl blocks Seraphine's Beat Drop, a projectile. Blade Whirl for 0.75 s; Beat Drop takes 1.33 s to land, enough to react. (Samira W Blade Whirl → Seraphine E Beat Drop)
- **0.25** projectile block: Blade Whirl blocks Seraphine's High Note, a projectile. Blade Whirl for 0.75 s; High Note takes 0.94 s to land, enough to react. (Samira W Blade Whirl → Seraphine Q High Note)

#### 2. Mel (net +1.13)

- **0.80** projectile block: Rebuttal blocks Seraphine's Encore, a projectile. Rebuttal for ?; Encore takes 1.31 s to land, enough to react. (Mel W Rebuttal → Seraphine R Encore)
- **0.47** projectile block: Rebuttal blocks Seraphine's Beat Drop, a projectile. Rebuttal for ?; Beat Drop takes 1.33 s to land, enough to react. (Mel W Rebuttal → Seraphine E Beat Drop)
- **0.25** projectile block: Rebuttal blocks Seraphine's High Note, a projectile. Rebuttal for ?; High Note takes 0.94 s to land, enough to react. (Mel W Rebuttal → Seraphine Q High Note)

#### 3. Sivir (net +1.07)

- **0.80** spell shield: Spell Shield's spell shield blocks Seraphine's Encore. Spell shield for 1.5 s, long enough to use ahead of Encore. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Seraphine R Encore)
- **0.54** spell shield: Spell Shield's spell shield blocks Seraphine's Beat Drop. Spell shield for 1.5 s, long enough to use ahead of Beat Drop. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Seraphine E Beat Drop)

#### 4. Yasuo (net +1.02)

- **0.80** projectile block: Wind Wall blocks Seraphine's Encore, a projectile. Wind Wall for 4 s, long enough to use ahead of Encore. (Yasuo W Wind Wall → Seraphine R Encore)
- **0.55** projectile block: Wind Wall blocks Seraphine's Beat Drop, a projectile. Wind Wall for 4 s, long enough to use ahead of Beat Drop. (Yasuo W Wind Wall → Seraphine E Beat Drop)
- **0.31** projectile block: Wind Wall blocks Seraphine's basic attacks, which are projectiles. Wind Wall lasts 4 s on a 17 s cooldown. (Yasuo W Wind Wall → Seraphine basic attacks)
- Watch out: Seraphine's basic attacks reach 350 units farther than Yasuo's (525 vs 175 attack range).

#### 5. Fizz (net +1.02)

- **0.80** untargetable: Playful makes Fizz untargetable, dodging Seraphine's Encore. Untargetable for 0.75 s; Encore takes 1.31 s to land, enough to react. (Fizz E Playful → Seraphine R Encore)
- **0.70** untargetable: Playful makes Fizz untargetable, dodging Seraphine's Beat Drop. Untargetable for 0.75 s; Beat Drop takes 1.33 s to land, enough to react. (Fizz E Playful → Seraphine E Beat Drop)
- Watch out: Seraphine's basic attacks reach 350 units farther than Fizz's (525 vs 175 attack range).

#### 6. Braum (net +1.01)

- **0.80** projectile block: Unbreakable blocks Seraphine's Encore, a projectile. Unbreakable for 4 s, long enough to use ahead of Encore. (Braum E Unbreakable → Seraphine R Encore)
- **0.70** projectile block: Unbreakable blocks Seraphine's Beat Drop, a projectile. Unbreakable for 4 s, long enough to use ahead of Beat Drop. (Braum E Unbreakable → Seraphine E Beat Drop)
- **0.41** projectile block: Unbreakable blocks Seraphine's basic attacks, which are projectiles. Unbreakable lasts 4 s on a 8 s cooldown. (Braum E Unbreakable → Seraphine basic attacks)
- Watch out: Seraphine's basic attacks reach 400 units farther than Braum's (525 vs 125 attack range).

#### 7. Fiora (net +0.98)

- **0.90** parry: Riposte parries Seraphine's Encore and stuns back. Parry for 0.75 s; Encore takes 1.31 s to land, enough to react. Negating Encore's immobilizing effect turns Riposte's slow into a stun (2 s). (Fiora W Riposte → Seraphine R Encore)
- **0.67** parry: Riposte parries Seraphine's Beat Drop and stuns back. Parry for 0.75 s; Beat Drop takes 1.33 s to land, enough to react. Negating Beat Drop's immobilizing effect turns Riposte's slow into a stun (2 s). (Fiora W Riposte → Seraphine E Beat Drop)
- **0.07** attack speed slow: Riposte cuts Seraphine's attack speed by 25% for 2 s. 2 s on a 16 s cooldown. (Fiora W Riposte → Seraphine basic attacks)
- Watch out: Seraphine's basic attacks reach 375 units farther than Fiora's (525 vs 150 attack range).

#### 8. Morgana (net +0.98)

- **0.80** cc immunity: Black Shield makes Morgana immune to Seraphine's Encore (charm, slow). Immune for 5 s, long enough to use ahead of Encore. (Morgana E Black Shield → Seraphine R Encore)
- **0.57** cc immunity: Black Shield makes Morgana immune to Seraphine's Beat Drop (slow, root, stun). Immune for 5 s, long enough to use ahead of Beat Drop. (Morgana E Black Shield → Seraphine E Beat Drop)
- Watch out: Seraphine's basic attacks reach 75 units farther than Morgana's (525 vs 450 attack range).

#### 9. Aurora (net +0.97)

- **0.80** untargetable: Between Worlds makes Aurora untargetable, dodging Seraphine's Encore. Untargetable for 0.4 s; Encore takes 1.31 s to land, enough to react. Does not destroy inbound projectiles. (Aurora R Between Worlds → Seraphine R Encore)
- **0.33** untargetable: Between Worlds makes Aurora untargetable, dodging Seraphine's Beat Drop. Untargetable for 0.4 s; Beat Drop takes 1.33 s to land, enough to react. Does not destroy inbound projectiles. (Aurora R Between Worlds → Seraphine E Beat Drop)

#### 10. Bard (net +0.97)

- **0.80** untargetable: Tempered Fate makes Bard untargetable, dodging Seraphine's Encore. Untargetable for 2.5 s, long enough to use ahead of Encore. (Bard R Tempered Fate → Seraphine R Encore)
- **0.34** untargetable: Tempered Fate makes Bard untargetable, dodging Seraphine's Beat Drop. Untargetable for 2.5 s, long enough to use ahead of Beat Drop. (Bard R Tempered Fate → Seraphine E Beat Drop)

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Samira | +1.14 | 1.14 | 0.00 | projectile block (Blade Whirl), projectile block (Blade Whirl) |
| 2 | Mel | +1.13 | 1.13 | 0.00 | projectile block (Rebuttal), projectile block (Rebuttal) |
| 3 | Sivir | +1.07 | 1.07 | 0.00 |  |
| 4 | Yasuo | +1.02 | 1.19 | 0.17 | projectile block (Wind Wall), projectile block (Wind Wall) |
| 5 | Fizz | +1.02 | 1.15 | 0.13 |  |
| 6 | Braum | +1.01 | 1.30 | 0.29 | projectile block (Unbreakable), projectile block (Unbreakable), projectile block (Unbreakable) |
| 7 | Fiora | +0.98 | 1.25 | 0.27 |  |
| 8 | Morgana | +0.98 | 1.09 | 0.11 |  |
| 9 | Aurora | +0.97 | 0.97 | 0.00 |  |
| 10 | Bard | +0.97 | 0.97 | 0.00 |  |
| 11 | Lissandra | +0.97 | 0.97 | 0.00 |  |
| 12 | Xayah | +0.97 | 0.97 | 0.00 |  |
| 13 | Maokai | +0.86 | 1.15 | 0.29 |  |
| 14 | Udyr | +0.86 | 1.15 | 0.29 |  |
| 15 | Kled | +0.86 | 0.96 | 0.10 |  |
| 16 | Vladimir | +0.85 | 1.09 | 0.24 |  |
| 17 | Nocturne | +0.84 | 1.13 | 0.29 |  |
| 18 | Camille | +0.83 | 0.97 | 0.14 |  |
| 19 | Milio | +0.81 | 0.81 | 0.00 |  |
| 20 | Gwen | +0.80 | 1.07 | 0.27 |  |
| 21 | Rek'Sai | +0.80 | 0.97 | 0.17 |  |
| 22 | Zaahen | +0.80 | 0.97 | 0.17 |  |
| 23 | Evelynn | +0.78 | 0.97 | 0.19 |  |
| 24 | Shaco | +0.78 | 0.97 | 0.19 |  |
| 25 | Zed | +0.78 | 0.97 | 0.19 |  |
| 26 | Kalista | +0.77 | 0.77 | 0.00 |  |
| 27 | Master Yi | +0.74 | 1.30 | 0.56 |  |
| 28 | Kayle | +0.67 | 0.67 | 0.00 |  |
| 29 | Alistar | +0.49 | 0.78 | 0.29 |  |
| 30 | Olaf | +0.39 | 0.97 | 0.58 |  |
| 31 | Teemo | +0.38 | 0.38 | 0.00 |  |
| 32 | Rengar | +0.34 | 0.92 | 0.58 |  |
| 33 | Yuumi | +0.33 | 1.15 | 0.82 |  |
| 34 | Tristana | +0.32 | 0.32 | 0.00 |  |
| 35 | Gangplank | +0.31 | 0.89 | 0.58 |  |
| 36 | Lulu | +0.27 | 0.27 | 0.00 |  |
| 37 | Sion | +0.26 | 0.98 | 0.72 |  |
| 38 | Xin Zhao | +0.23 | 0.48 | 0.25 |  |
| 39 | Mordekaiser | +0.17 | 0.68 | 0.51 |  |
| 40 | Ashe | +0.14 | 0.14 | 0.00 |  |
| 41 | Aphelios | +0.12 | 0.12 | 0.00 |  |
| 42 | Heimerdinger | +0.12 | 0.12 | 0.00 |  |
| 43 | Senna | +0.12 | 0.12 | 0.00 |  |
| 44 | Annie | +0.11 | 0.11 | 0.00 |  |
| 45 | Anivia | +0.09 | 0.09 | 0.00 |  |
| 46 | Nilah | +0.05 | 0.27 | 0.22 |  |
| 47 | Garen | +0.02 | 0.53 | 0.51 |  |
| 48 | Jax | +0.02 | 0.31 | 0.29 |  |
| 49 | Varus | +0.02 | 0.18 | 0.16 |  |
| 50 | Ahri | 0.00 | 0.00 | 0.00 |  |
| 51 | Azir | 0.00 | 0.00 | 0.00 |  |
| 52 | Brand | 0.00 | 0.00 | 0.00 |  |
| 53 | Cassiopeia | 0.00 | 0.00 | 0.00 |  |
| 54 | Corki | 0.00 | 0.00 | 0.00 |  |
| 55 | Draven | 0.00 | 0.00 | 0.00 |  |
| 56 | Elise | 0.00 | 0.00 | 0.00 |  |
| 57 | Ezreal | 0.00 | 0.00 | 0.00 |  |
| 58 | Gnar | 0.00 | 0.00 | 0.00 |  |
| 59 | Hwei | 0.00 | 0.00 | 0.00 |  |
| 60 | Jayce | 0.00 | 0.00 | 0.00 |  |
| 61 | Jinx | 0.00 | 0.00 | 0.00 |  |
| 62 | Kai'Sa | 0.00 | 0.00 | 0.00 |  |
| 63 | Karma | 0.00 | 0.00 | 0.00 |  |
| 64 | Kennen | 0.00 | 0.00 | 0.00 |  |
| 65 | Kindred | 0.00 | 0.00 | 0.00 |  |
| 66 | Kog'Maw | 0.00 | 0.00 | 0.00 |  |
| 67 | LeBlanc | 0.00 | 0.00 | 0.00 |  |
| 68 | Lux | 0.00 | 0.00 | 0.00 |  |
| 69 | Nami | 0.00 | 0.00 | 0.00 |  |
| 70 | Neeko | 0.00 | 0.00 | 0.00 |  |
| 71 | Nidalee | 0.00 | 0.00 | 0.00 |  |
| 72 | Orianna | 0.00 | 0.00 | 0.00 |  |
| 73 | Renata Glasc | 0.00 | 0.00 | 0.00 |  |
| 74 | Smolder | 0.00 | 0.00 | 0.00 |  |
| 75 | Sona | 0.00 | 0.00 | 0.00 |  |
| 76 | Soraka | 0.00 | 0.00 | 0.00 |  |
| 77 | Swain | 0.00 | 0.00 | 0.00 |  |
| 78 | Syndra | 0.00 | 0.00 | 0.00 |  |
| 79 | Twitch | 0.00 | 0.00 | 0.00 |  |
| 80 | Vayne | 0.00 | 0.00 | 0.00 |  |
| 81 | Veigar | 0.00 | 0.00 | 0.00 |  |
| 82 | Vex | 0.00 | 0.00 | 0.00 |  |
| 83 | Viktor | 0.00 | 0.00 | 0.00 |  |
| 84 | Yunara | 0.00 | 0.00 | 0.00 |  |
| 85 | Zeri | 0.00 | 0.00 | 0.00 |  |
| 86 | Ziggs | 0.00 | 0.00 | 0.00 |  |
| 87 | Zilean | 0.00 | 0.00 | 0.00 |  |
| 88 | Zoe | 0.00 | 0.00 | 0.00 |  |
| 89 | Zyra | 0.00 | 0.00 | 0.00 |  |
| 90 | Kayn | -0.01 | 0.97 | 0.98 |  |
| 91 | Thresh | -0.04 | 0.00 | 0.04 |  |
| 92 | Graves | -0.05 | 0.00 | 0.05 |  |
| 93 | Malphite | -0.10 | 0.19 | 0.29 |  |
| 94 | Rakan | -0.11 | 0.00 | 0.11 |  |
| 95 | Jarvan IV | -0.13 | 0.00 | 0.13 |  |
| 96 | Sylas | -0.13 | 0.00 | 0.13 |  |
| 97 | Urgot | -0.13 | 0.00 | 0.13 |  |
| 98 | Yone | -0.13 | 0.00 | 0.13 |  |
| 99 | Aurelion Sol | -0.14 | 0.00 | 0.14 |  |
| 100 | Briar | -0.14 | 0.00 | 0.14 |  |
| 101 | K'Sante | -0.14 | 0.00 | 0.14 |  |
| 102 | Lillia | -0.14 | 0.00 | 0.14 |  |
| 103 | Malzahar | -0.15 | 0.57 | 0.72 |  |
| 104 | Hecarim | -0.17 | 0.00 | 0.17 |  |
| 105 | Wukong | -0.17 | 0.00 | 0.17 |  |
| 106 | Ornn | -0.17 | 0.00 | 0.17 |  |
| 107 | Rell | -0.17 | 0.00 | 0.17 |  |
| 108 | Bel'Veth | -0.18 | 0.00 | 0.18 |  |
| 109 | Qiyana | -0.18 | 0.00 | 0.18 |  |
| 110 | Volibear | -0.18 | 0.00 | 0.18 |  |
| 111 | Akali | -0.19 | 0.00 | 0.19 |  |
| 112 | Ambessa | -0.19 | 0.00 | 0.19 |  |
| 113 | Ekko | -0.19 | 0.00 | 0.19 |  |
| 114 | Lee Sin | -0.19 | 0.00 | 0.19 |  |
| 115 | Riven | -0.19 | 0.00 | 0.19 |  |
| 116 | Talon | -0.19 | 0.00 | 0.19 |  |
| 117 | Ivern | -0.21 | 0.00 | 0.21 |  |
| 118 | Irelia | -0.24 | 0.00 | 0.24 |  |
| 119 | Aatrox | -0.25 | 0.00 | 0.25 |  |
| 120 | Nautilus | -0.25 | 0.00 | 0.25 |  |
| 121 | Tryndamere | -0.25 | 0.00 | 0.25 |  |
| 122 | Diana | -0.27 | 0.00 | 0.27 |  |
| 123 | Kassadin | -0.27 | 0.00 | 0.27 |  |
| 124 | Sejuani | -0.27 | 0.00 | 0.27 |  |
| 125 | Shyvana | -0.27 | 0.00 | 0.27 |  |
| 126 | Nasus | -0.29 | 0.29 | 0.58 |  |
| 127 | Caitlyn | -0.29 | 0.22 | 0.51 |  |
| 128 | Amumu | -0.29 | 0.00 | 0.29 |  |
| 129 | Illaoi | -0.29 | 0.00 | 0.29 |  |
| 130 | Kha'Zix | -0.29 | 0.00 | 0.29 |  |
| 131 | Leona | -0.29 | 0.00 | 0.29 |  |
| 132 | Locke | -0.29 | 0.00 | 0.29 |  |
| 133 | Renekton | -0.29 | 0.00 | 0.29 |  |
| 134 | Sett | -0.29 | 0.00 | 0.29 |  |
| 135 | Singed | -0.31 | 0.27 | 0.58 |  |
| 136 | Quinn | -0.31 | 0.00 | 0.31 |  |
| 137 | Warwick | -0.32 | 0.98 | 1.30 |  |
| 138 | Skarner | -0.39 | 0.15 | 0.54 |  |
| 139 | Rammus | -0.40 | 0.29 | 0.69 |  |
| 140 | Pyke | -0.41 | 0.00 | 0.41 |  |
| 141 | Viego | -0.44 | 0.00 | 0.44 |  |
| 142 | Akshan | -0.49 | 0.00 | 0.49 |  |
| 143 | Vel'Koz | -0.50 | 0.00 | 0.50 |  |
| 144 | Darius | -0.51 | 0.00 | 0.51 |  |
| 145 | Jhin | -0.51 | 0.00 | 0.51 |  |
| 146 | Lucian | -0.51 | 0.00 | 0.51 |  |
| 147 | Trundle | -0.51 | 0.00 | 0.51 |  |
| 148 | Yorick | -0.51 | 0.00 | 0.51 |  |
| 149 | Miss Fortune | -0.53 | 0.00 | 0.53 |  |
| 150 | Gragas | -0.54 | 0.00 | 0.54 |  |
| 151 | Taric | -0.54 | 0.00 | 0.54 |  |
| 152 | Katarina | -0.56 | 0.18 | 0.74 |  |
| 153 | Blitzcrank | -0.58 | 0.00 | 0.58 |  |
| 154 | Cho'Gath | -0.58 | 0.00 | 0.58 |  |
| 155 | Dr. Mundo | -0.58 | 0.00 | 0.58 |  |
| 156 | Rumble | -0.58 | 0.00 | 0.58 |  |
| 157 | Pantheon | -0.60 | 0.54 | 1.14 |  |
| 158 | Xerath | -0.60 | 0.00 | 0.60 |  |
| 159 | Karthus | -0.67 | 0.00 | 0.67 |  |
| 160 | Poppy | -0.67 | 0.00 | 0.67 |  |
| 161 | Twisted Fate | -0.68 | 0.00 | 0.68 |  |
| 162 | Ryze | -0.70 | 0.00 | 0.70 |  |
| 163 | Janna | -0.76 | 0.00 | 0.76 |  |
| 164 | Vi | -0.77 | 0.00 | 0.77 |  |
| 165 | Fiddlesticks | -0.78 | 0.00 | 0.78 |  |
| 166 | Shen | -0.80 | 0.29 | 1.09 |  |
| 167 | Zac | -0.92 | 0.00 | 0.92 |  |
| 168 | Naafiri | -0.95 | 0.00 | 0.95 |  |
| 169 | Taliyah | -0.96 | 0.00 | 0.96 |  |
| 170 | Tahm Kench | -0.99 | 0.00 | 0.99 |  |
| 171 | Nunu & Willump | -1.08 | 0.30 | 1.38 |  |
| 172 | Galio | -1.31 | 0.00 | 1.31 |  |

# Counters to Aurora (patch 26.23)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Aurora: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Aurora wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Aurora --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Rengar | +0.88 | +1.00 | +1.00 | +1.00 | +0.43 | +1.00 | +0.39 |
| 2 | Aurelion Sol | +0.87 | +1.00 | +1.00 | +1.00 | +0.56 | – | −0.07 |
| 3 | Sylas | +0.83 | +1.00 | +1.00 | +1.00 | +0.05 | +1.00 | +0.38 |
| 4 | K'Sante | +0.82 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | +0.73 |
| 5 | Fiora | +0.82 | +1.00 | +1.00 | +1.00 | +0.02 | +1.00 | +0.25 |
| 6 | Zac | +0.81 | +1.00 | +1.00 | +1.00 | +0.18 | +1.00 | −0.27 |
| 7 | Master Yi | +0.81 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | +0.11 |
| 8 | Yorick | +0.80 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | +0.34 |
| 9 | Galio | +0.80 | +1.00 | +1.00 | +1.00 | +0.02 | +1.00 | −0.01 |
| 10 | Ambessa | +0.80 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | +0.30 |
| 11 | Sion | +0.80 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | +0.24 |
| 12 | Kled | +0.80 | +1.00 | +1.00 | +1.00 | +0.03 | +1.00 | −0.11 |
| 13 | Poppy | +0.80 | +1.00 | +1.00 | +1.00 | +0.05 | +1.00 | −0.19 |
| 14 | Jinx | +0.80 | +1.00 | +1.00 | +1.00 | +0.07 | – | +0.12 |
| 15 | Heimerdinger | +0.80 | +1.00 | +1.00 | +1.00 | +0.06 | – | +0.14 |
| 16 | Lucian | +0.80 | +1.00 | +1.00 | +1.00 | −0.02 | – | +0.39 |
| 17 | Tristana | +0.79 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | −0.17 |
| 18 | Shyvana | +0.79 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | +0.12 |
| 19 | Annie | +0.79 | +1.00 | +1.00 | +1.00 | +0.03 | – | +0.18 |
| 20 | Jax | +0.79 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | −0.09 |
| 21 | Nasus | +0.79 | +1.00 | +1.00 | +1.00 | −0.08 | +1.00 | +0.07 |
| 22 | Corki | +0.79 | +1.00 | +1.00 | +1.00 | +0.05 | – | +0.07 |
| 23 | Dr. Mundo | +0.79 | +1.00 | +0.99 | +1.00 | −0.07 | +1.00 | +0.04 |
| 24 | Nocturne | +0.79 | +1.00 | +1.00 | +1.00 | −0.10 | +1.00 | +0.08 |
| 25 | Lee Sin | +0.79 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | −0.08 |
| 26 | Udyr | +0.79 | +1.00 | +1.00 | +1.00 | −0.10 | +1.00 | +0.03 |
| 27 | Zeri | +0.79 | +1.00 | +1.00 | +1.00 | +0.05 | – | −0.02 |
| 28 | Kassadin | +0.79 | +1.00 | +1.00 | +1.00 | −0.17 | +1.00 | +0.22 |
| 29 | Trundle | +0.79 | +1.00 | +1.00 | +1.00 | −0.14 | +1.00 | +0.12 |
| 30 | Kennen | +0.78 | +1.00 | +1.00 | +1.00 | −0.07 | – | +0.33 |
| 31 | Graves | +0.78 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | −0.32 |
| 32 | Kindred | +0.78 | +1.00 | +1.00 | +1.00 | +0.06 | – | −0.14 |
| 33 | Orianna | +0.78 | +1.00 | +1.00 | +1.00 | +0.04 | – | −0.06 |
| 34 | Tryndamere | +0.78 | +1.00 | +1.00 | +1.00 | −0.15 | +1.00 | +0.07 |
| 35 | Nilah | +0.78 | +1.00 | +1.00 | +0.96 | −0.07 | +1.00 | −0.07 |
| 36 | Warwick | +0.78 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | −0.17 |
| 37 | Ashe | +0.78 | +1.00 | +1.00 | +1.00 | −0.00 | – | −0.01 |
| 38 | Kayle | +0.78 | +1.00 | +1.00 | +1.00 | +0.07 | – | −0.22 |
| 39 | Yunara | +0.78 | +1.00 | +1.00 | +1.00 | +0.04 | – | −0.15 |
| 40 | Camille | +0.77 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | −0.29 |
| 41 | Miss Fortune | +0.77 | +1.00 | +1.00 | +1.00 | +0.02 | – | −0.13 |
| 42 | Vayne | +0.77 | +1.00 | +1.00 | +1.00 | −0.04 | – | +0.04 |
| 43 | Mordekaiser | +0.77 | +0.99 | +0.94 | +1.00 | −0.09 | +0.78 | +0.51 |
| 44 | Sett | +0.77 | +1.00 | +1.00 | +1.00 | −0.17 | +1.00 | −0.11 |
| 45 | Draven | +0.77 | +1.00 | +1.00 | +1.00 | −0.05 | – | −0.04 |
| 46 | Senna | +0.77 | +1.00 | +1.00 | +1.00 | +0.05 | – | −0.35 |
| 47 | Kog'Maw | +0.76 | +1.00 | +1.00 | +1.00 | −0.02 | – | −0.19 |
| 48 | Lulu | +0.76 | +1.00 | +1.00 | +1.00 | +0.00 | – | −0.27 |
| 49 | Smolder | +0.76 | +1.00 | +1.00 | +1.00 | +0.03 | – | −0.36 |
| 50 | Twisted Fate | +0.76 | +1.00 | +1.00 | +1.00 | −0.04 | – | −0.20 |
| 51 | Kalista | +0.76 | +1.00 | +1.00 | +1.00 | −0.07 | – | −0.12 |
| 52 | Teemo | +0.76 | +1.00 | +1.00 | +1.00 | −0.01 | – | −0.32 |
| 53 | Xayah | +0.76 | +1.00 | +1.00 | +1.00 | −0.02 | – | −0.30 |
| 54 | Aphelios | +0.76 | +1.00 | +1.00 | +1.00 | −0.01 | – | −0.36 |
| 55 | Swain | +0.75 | +0.97 | +1.00 | +0.98 | −0.03 | – | −0.19 |
| 56 | Quinn | +0.75 | +1.00 | +1.00 | +1.00 | −0.04 | – | −0.42 |
| 57 | Volibear | +0.73 | +1.00 | +0.76 | +1.00 | −0.08 | +1.00 | −0.01 |
| 58 | Garen | +0.59 | +1.00 | +1.00 | +1.00 | +0.02 | −1.00 | −0.20 |
| 59 | Rakan | +0.58 | +1.00 | +0.14 | +1.00 | −0.06 | +1.00 | +0.17 |
| 60 | Malphite | +0.58 | +1.00 | +1.00 | +1.00 | −0.13 | −1.00 | +0.01 |
| 61 | Olaf | +0.57 | +1.00 | +1.00 | +1.00 | −0.09 | −1.00 | −0.26 |
| 62 | Renekton | +0.57 | +1.00 | +1.00 | +1.00 | −0.13 | −1.00 | −0.20 |
| 63 | Caitlyn | +0.54 | +0.29 | +0.79 | +1.00 | +0.00 | +0.90 | −0.32 |
| 64 | Zilean | +0.47 | +0.78 | +0.17 | +1.00 | −0.04 | – | −0.20 |
| 65 | Jhin | +0.44 | +1.00 | +0.99 | −0.44 | −0.05 | – | −0.08 |
| 66 | Azir | +0.35 | +1.00 | +1.00 | −1.00 | +0.06 | – | +0.10 |
| 67 | Neeko | +0.28 | −0.03 | +0.31 | +1.00 | −0.07 | – | −0.12 |
| 68 | Gwen | +0.25 | +1.00 | +1.00 | −0.97 | +0.29 | −1.00 | +0.01 |
| 69 | Zaahen | +0.25 | −0.13 | +1.00 | −0.23 | −0.17 | +0.91 | +0.23 |
| 70 | Kai'Sa | +0.19 | +1.00 | −0.99 | +1.00 | −0.08 | – | −0.39 |
| 71 | Varus | +0.19 | +0.79 | −0.94 | +1.00 | −0.01 | – | +0.19 |
| 72 | Rumble | +0.18 | +0.29 | +0.18 | +0.61 | −0.09 | −0.33 | −0.19 |
| 73 | Jayce | +0.15 | +1.00 | −0.77 | +1.00 | +0.01 | −1.00 | −0.13 |
| 74 | Ziggs | +0.14 | −1.00 | +0.62 | +1.00 | +0.13 | – | +0.03 |
| 75 | Sivir | +0.12 | −0.09 | +0.35 | +0.30 | −0.01 | – | −0.21 |
| 76 | Gragas | +0.10 | +1.00 | −1.00 | +1.00 | −0.01 | −1.00 | +0.02 |
| 77 | Shen | +0.09 | −1.00 | +1.00 | +1.00 | −0.01 | −1.00 | −0.06 |
| 78 | Riven | +0.09 | −1.00 | +1.00 | +0.00 | −0.02 | +1.00 | −0.15 |
| 79 | Braum | +0.09 | −0.87 | +0.88 | +1.00 | −0.06 | −1.00 | −0.21 |
| 80 | Bel'Veth | +0.07 | −1.00 | +1.00 | +1.00 | −0.04 | −1.00 | −0.47 |
| 81 | Wukong | +0.07 | +1.00 | −1.00 | +1.00 | −0.24 | −1.00 | +0.11 |
| 82 | Irelia | +0.06 | −1.00 | +0.89 | +1.00 | −0.01 | −1.00 | −0.18 |
| 83 | Mel | +0.06 | −0.54 | −0.06 | +1.00 | +0.11 | – | −0.20 |
| 84 | Yone | +0.00 | +0.00 | −1.00 | +1.00 | −0.20 | +1.00 | −0.35 |
| 85 | Anivia | −0.05 | −0.02 | −0.07 | −0.15 | −0.06 | – | +0.28 |
| 86 | Jarvan IV | −0.10 | −1.00 | +1.00 | −1.00 | −0.04 | +1.00 | +0.16 |
| 87 | Zed | −0.10 | +1.00 | −1.00 | +0.00 | −0.12 | −1.00 | +0.29 |
| 88 | Kayn | −0.13 | −0.86 | +0.82 | −1.00 | −0.10 | +0.98 | −0.09 |
| 89 | Vel'Koz | −0.14 | −1.00 | +0.66 | −0.35 | +0.15 | – | +0.15 |
| 90 | Tahm Kench | −0.15 | −0.19 | −0.16 | −0.19 | −0.06 | −0.12 | −0.15 |
| 91 | Sejuani | −0.18 | +0.98 | −1.00 | −1.00 | −0.12 | +0.37 | +0.10 |
| 92 | Malzahar | −0.24 | +1.00 | −1.00 | −1.00 | −0.04 | – | −0.14 |
| 93 | Samira | −0.25 | −0.83 | −0.80 | +1.00 | +0.03 | – | −0.35 |
| 94 | Lillia | −0.25 | −0.89 | −0.63 | +0.16 | −0.02 | +0.86 | +0.30 |
| 95 | Ivern | −0.28 | −0.54 | −0.27 | −0.10 | −0.09 | – | −0.26 |
| 96 | Taric | −0.29 | −0.39 | −0.31 | −0.23 | −0.03 | −0.60 | −0.09 |
| 97 | Gangplank | −0.30 | +1.00 | −1.00 | −1.00 | +0.09 | −1.00 | −0.24 |
| 98 | Vi | −0.31 | +0.00 | +0.05 | −1.00 | −0.06 | −1.00 | −0.16 |
| 99 | Maokai | −0.32 | −1.00 | +1.00 | −1.00 | −0.01 | −1.00 | −0.30 |
| 100 | Alistar | −0.32 | −1.00 | +1.00 | −1.00 | −0.04 | −1.00 | −0.28 |
| 101 | Rammus | −0.32 | −1.00 | +1.00 | −1.00 | −0.23 | −1.00 | +0.20 |
| 102 | Naafiri | −0.34 | +0.89 | −1.00 | −1.00 | −0.01 | −1.00 | −0.31 |
| 103 | Rek'Sai | −0.38 | −1.00 | −1.00 | +1.00 | +0.00 | −1.00 | +0.34 |
| 104 | Singed | −0.41 | −1.00 | −1.00 | +1.00 | −0.09 | −1.00 | +0.01 |
| 105 | Skarner | −0.43 | +0.00 | −0.50 | −1.00 | −0.02 | −1.00 | +0.03 |
| 106 | Milio | −0.47 | −0.92 | −0.88 | +0.17 | +0.04 | – | −0.27 |
| 107 | Bard | −0.50 | −1.00 | −1.00 | +0.39 | −0.09 | – | −0.25 |
| 108 | Akali | −0.55 | −0.45 | −0.60 | −0.97 | −0.03 | −0.96 | +0.10 |
| 109 | Brand | −0.57 | −1.00 | −1.00 | +0.04 | −0.03 | – | −0.30 |
| 110 | Hwei | −0.62 | −0.71 | −0.84 | −0.81 | +0.01 | – | −0.15 |
| 111 | Fizz | −0.63 | −1.00 | −1.00 | −1.00 | −0.13 | +1.00 | −0.22 |
| 112 | Xin Zhao | −0.64 | −1.00 | −0.56 | −0.64 | −0.01 | −1.00 | −0.32 |
| 113 | Lux | −0.64 | −1.00 | −1.00 | −0.38 | +0.00 | – | −0.08 |
| 114 | Briar | −0.64 | −1.00 | −1.00 | −1.00 | −0.30 | +1.00 | −0.01 |
| 115 | Twitch | −0.72 | −0.73 | −1.00 | −1.00 | −0.00 | – | −0.27 |
| 116 | Janna | −0.73 | −0.88 | −0.95 | −0.94 | −0.00 | – | −0.21 |
| 117 | Lissandra | −0.77 | −1.00 | −1.00 | −1.00 | −0.03 | – | +0.32 |
| 118 | Taliyah | −0.77 | −1.00 | −1.00 | −1.00 | +0.06 | – | −0.02 |
| 119 | Ahri | −0.77 | −1.00 | −1.00 | −1.00 | −0.01 | – | +0.20 |
| 120 | Cho'Gath | −0.77 | −0.99 | −1.00 | −0.84 | −0.06 | −0.87 | −0.14 |
| 121 | Veigar | −0.77 | −1.00 | −1.00 | −1.00 | +0.08 | – | −0.14 |
| 122 | Ezreal | −0.77 | −1.00 | −1.00 | −1.00 | −0.01 | – | +0.10 |
| 123 | Cassiopeia | −0.78 | −1.00 | −1.00 | −1.00 | +0.02 | – | −0.04 |
| 124 | Zyra | −0.78 | −1.00 | −1.00 | −1.00 | −0.01 | – | +0.07 |
| 125 | Nunu & Willump | −0.78 | −1.00 | −1.00 | −1.00 | +0.25 | −1.00 | −0.34 |
| 126 | Karma | −0.78 | −1.00 | −1.00 | −1.00 | −0.02 | – | −0.02 |
| 127 | Sona | −0.78 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.07 |
| 128 | Soraka | −0.78 | −1.00 | −1.00 | −1.00 | +0.02 | – | −0.16 |
| 129 | Xerath | −0.79 | −1.00 | −1.00 | −1.00 | +0.01 | – | −0.16 |
| 130 | Viktor | −0.79 | −1.00 | −1.00 | −1.00 | −0.03 | – | −0.06 |
| 131 | Seraphine | −0.79 | −1.00 | −1.00 | −1.00 | −0.05 | – | −0.02 |
| 132 | Kha'Zix | −0.79 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | +0.18 |
| 133 | Diana | −0.79 | −1.00 | −1.00 | −1.00 | +0.17 | −1.00 | −0.28 |
| 134 | Vex | −0.79 | −1.00 | −1.00 | −0.99 | −0.04 | – | −0.14 |
| 135 | Nami | −0.79 | −1.00 | −1.00 | −1.00 | −0.02 | – | −0.17 |
| 136 | Morgana | −0.79 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | +0.21 |
| 137 | Zoe | −0.79 | −1.00 | −1.00 | −1.00 | −0.03 | – | −0.17 |
| 138 | Elise | −0.79 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.21 |
| 139 | Ryze | −0.79 | −1.00 | −1.00 | −1.00 | −0.05 | – | −0.14 |
| 140 | Akshan | −0.79 | −1.00 | −1.00 | −1.00 | −0.06 | – | −0.14 |
| 141 | Yasuo | −0.80 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | +0.19 |
| 142 | Gnar | −0.80 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | +0.07 |
| 143 | LeBlanc | −0.80 | −1.00 | −1.00 | −1.00 | −0.06 | – | −0.22 |
| 144 | Fiddlesticks | −0.80 | −1.00 | −1.00 | −1.00 | −0.05 | – | −0.28 |
| 145 | Evelynn | −0.80 | −1.00 | −1.00 | −1.00 | −0.00 | −1.00 | −0.07 |
| 146 | Nautilus | −0.80 | −1.00 | −1.00 | −1.00 | +0.00 | −1.00 | −0.08 |
| 147 | Amumu | −0.80 | −1.00 | −1.00 | −1.00 | −0.05 | −1.00 | +0.07 |
| 148 | Rell | −0.81 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | −0.18 |
| 149 | Nidalee | −0.81 | −1.00 | −1.00 | −1.00 | −0.07 | – | −0.34 |
| 150 | Syndra | −0.81 | −1.00 | −1.00 | −1.00 | −0.02 | – | −0.50 |
| 151 | Blitzcrank | −0.81 | −1.00 | −1.00 | −1.00 | −0.10 | −1.00 | +0.10 |
| 152 | Pantheon | −0.81 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | +0.00 |
| 153 | Darius | −0.81 | −1.00 | −1.00 | −1.00 | −0.11 | −1.00 | +0.11 |
| 154 | Karthus | −0.81 | −1.00 | −1.00 | −1.00 | −0.02 | −1.00 | −0.15 |
| 155 | Renata Glasc | −0.81 | −1.00 | −1.00 | −1.00 | −0.08 | – | −0.34 |
| 156 | Hecarim | −0.81 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | −0.13 |
| 157 | Yuumi | −0.81 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | −0.26 |
| 158 | Qiyana | −0.82 | −1.00 | −1.00 | −1.00 | −0.15 | −1.00 | +0.14 |
| 159 | Katarina | −0.82 | −1.00 | −1.00 | −1.00 | −0.05 | −1.00 | −0.18 |
| 160 | Illaoi | −0.82 | −1.00 | −1.00 | −1.00 | −0.08 | −1.00 | −0.08 |
| 161 | Ornn | −0.82 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | −0.15 |
| 162 | Thresh | −0.82 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | −0.18 |
| 163 | Leona | −0.82 | −1.00 | −1.00 | −1.00 | −0.06 | −1.00 | −0.21 |
| 164 | Talon | −0.82 | −1.00 | −1.00 | −1.00 | −0.10 | −1.00 | −0.14 |
| 165 | Urgot | −0.82 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | −0.29 |
| 166 | Locke | −0.83 | −1.00 | −1.00 | −1.00 | −0.12 | −1.00 | −0.17 |
| 167 | Viego | −0.83 | −1.00 | −1.00 | −1.00 | −0.12 | −1.00 | −0.19 |
| 168 | Shaco | −0.83 | −1.00 | −1.00 | −1.00 | −0.15 | −1.00 | −0.13 |
| 169 | Vladimir | −0.83 | −1.00 | −1.00 | −1.00 | −0.16 | −1.00 | −0.18 |
| 170 | Pyke | −0.84 | −1.00 | −1.00 | −1.00 | −0.20 | −1.00 | −0.23 |
| 171 | Ekko | −0.84 | −1.00 | −1.00 | −1.00 | −0.16 | −1.00 | −0.41 |
| 172 | Aatrox | −0.85 | −1.00 | −1.00 | −1.00 | −0.17 | −1.00 | −0.52 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Aurora's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Aurora's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Aurora` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Sivir (net +0.70)

- **0.70** spell shield: Spell Shield's spell shield blocks Aurora's Between Worlds. Spell shield for 1.5 s, long enough to use ahead of Between Worlds. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Aurora R Between Worlds)

#### 2. Xayah (net +0.27)

- **0.70** untargetable: Featherstorm makes Xayah untargetable, dodging Aurora's Between Worlds. Untargetable for 1.5 s, long enough to use ahead of Between Worlds. (Xayah R Featherstorm → Aurora R Between Worlds)
- Watch out: Between Worlds makes Aurora untargetable, dodging Xayah's Featherstorm.

#### 3. Kayle (net +0.26)

- **0.35** invulnerable: Divine Judgment makes Kayle invulnerable to Aurora's Between Worlds (its crowd control still applies). Invulnerable for 2.5 s, long enough to use ahead of Between Worlds. (Kayle R Divine Judgment → Aurora R Between Worlds)
- **0.03** range: Kayle's basic attacks reach 75 units farther than Aurora's (625 vs 550 attack range). Aurora closes the gap with Across the Veil, Between Worlds, The Weirding. (Kayle basic attacks → Aurora basic attacks)
- Watch out: Between Worlds makes Aurora untargetable, dodging Kayle's Starfire Spellblade.

#### 4. Kai'Sa (net +0.15)

- **0.15** reveal: Void Seeker reveals Aurora through Across the Veil's stealth. (Kai'Sa W Void Seeker → Aurora W Across the Veil)

#### 5. Vladimir (net +0.13)

- **0.70** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Aurora's Between Worlds. Untargetable for 2 s, long enough to use ahead of Between Worlds. (Vladimir W Sanguine Pool → Aurora R Between Worlds)
- Watch out: Between Worlds makes Aurora untargetable, dodging Vladimir's Hemoplague.

#### 6. Master Yi (net +0.12)

- **0.42** untargetable: Alpha Strike makes Master Yi untargetable, dodging Aurora's Between Worlds. Untargetable for ?; Between Worlds lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. (Master Yi Q Alpha Strike → Aurora R Between Worlds)
- **0.14** cleanse: Highlander cleanses Aurora's Between Worlds (slow) after it lands. 85 s cooldown; usable while crowd controlled. (Master Yi R Highlander → Aurora R Between Worlds)
- **0.08** cc immunity: Highlander makes Master Yi immune to Aurora's Between Worlds (slow). Highlander lasts 7 s on a 85 s cooldown. (Master Yi R Highlander → Aurora R Between Worlds)
- Watch out: Aurora's basic attacks reach 375 units farther than Master Yi's (550 vs 175 attack range).

#### 7. Samira (net +0.02)

- **0.27** projectile block: Blade Whirl blocks Aurora's Twofold Hex, a projectile. Blade Whirl for 0.75 s; Twofold Hex takes 0.81 s to land, enough to react. (Samira W Blade Whirl → Aurora Q Twofold Hex)
- **0.24** projectile block: Blade Whirl blocks Aurora's basic attacks, which are projectiles. Blade Whirl lasts 0.75 s on a 22 s cooldown. (Samira W Blade Whirl → Aurora basic attacks)
- Watch out: Between Worlds makes Aurora untargetable, dodging Samira's Wild Rush.

#### 8. Lissandra (net +0.01)

- **0.70** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Aurora's Between Worlds. Untargetable for 2.5 s, long enough to use ahead of Between Worlds. (Lissandra R Frozen Tomb → Aurora R Between Worlds)
- **0.16** dash stop: Frozen Tomb's knockdown can stop Aurora's Across the Veil mid-dash. Must land during the dash. Fails if the dashing unit is crowd control immune, displacement immune, untargetable or spell shielded. (Lissandra R Frozen Tomb → Aurora W Across the Veil)
- **0.14** dash stop: Frozen Tomb's knockdown can stop Aurora's The Weirding mid-dash. Must land during the dash. Fails if the dashing unit is crowd control immune, displacement immune, untargetable or spell shielded. (Lissandra R Frozen Tomb → Aurora E The Weirding)
- Watch out: Between Worlds makes Aurora untargetable, dodging Lissandra's Frozen Tomb.

#### 9. Twitch (net 0.00)

- No interaction in Twitch's favor.

#### 10. Yunara (net 0.00)

- No interaction in Yunara's favor.

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Sivir | +0.70 | 0.70 | 0.00 |  |
| 2 | Xayah | +0.27 | 0.70 | 0.43 |  |
| 3 | Kayle | +0.26 | 0.38 | 0.12 |  |
| 4 | Kai'Sa | +0.15 | 0.15 | 0.00 |  |
| 5 | Vladimir | +0.13 | 0.70 | 0.57 |  |
| 6 | Master Yi | +0.12 | 0.63 | 0.51 |  |
| 7 | Samira | +0.02 | 0.39 | 0.37 |  |
| 8 | Lissandra | +0.01 | 0.82 | 0.81 |  |
| 9 | Twitch | 0.00 | 0.00 | 0.00 |  |
| 10 | Yunara | 0.00 | 0.00 | 0.00 |  |
| 11 | Hwei | -0.01 | 0.75 | 0.76 |  |
| 12 | Teemo | -0.02 | 0.38 | 0.40 |  |
| 13 | Jinx | -0.03 | 0.45 | 0.48 |  |
| 14 | Twisted Fate | -0.03 | 0.15 | 0.18 |  |
| 15 | Bard | -0.07 | 0.70 | 0.77 |  |
| 16 | Nidalee | -0.07 | 0.15 | 0.22 |  |
| 17 | Fiora | -0.12 | 0.45 | 0.57 |  |
| 18 | Karma | -0.13 | 0.30 | 0.43 |  |
| 19 | Kayn | -0.14 | 0.50 | 0.64 |  |
| 20 | Vex | -0.15 | 0.57 | 0.72 |  |
| 21 | Lulu | -0.16 | 0.42 | 0.58 |  |
| 22 | LeBlanc | -0.16 | 0.15 | 0.31 |  |
| 23 | Veigar | -0.17 | 0.43 | 0.60 |  |
| 24 | Malzahar | -0.18 | 0.40 | 0.58 |  |
| 25 | Mel | -0.20 | 0.38 | 0.58 |  |
| 26 | Milio | -0.20 | 0.16 | 0.36 |  |
| 27 | Kindred | -0.20 | 0.00 | 0.20 |  |
| 28 | Yuumi | -0.22 | 0.42 | 0.64 |  |
| 29 | Yasuo | -0.23 | 0.61 | 0.84 |  |
| 30 | Zilean | -0.23 | 0.00 | 0.23 |  |
| 31 | Viktor | -0.26 | 0.44 | 0.70 |  |
| 32 | Kog'Maw | -0.26 | 0.00 | 0.26 |  |
| 33 | Shaco | -0.27 | 0.42 | 0.69 |  |
| 34 | Tryndamere | -0.27 | 0.00 | 0.27 |  |
| 35 | Corki | -0.29 | 0.00 | 0.29 |  |
| 36 | Fiddlesticks | -0.30 | 0.30 | 0.60 |  |
| 37 | Akshan | -0.30 | 0.15 | 0.45 |  |
| 38 | Zed | -0.31 | 0.42 | 0.73 |  |
| 39 | Caitlyn | -0.33 | 0.35 | 0.68 |  |
| 40 | Quinn | -0.33 | 0.00 | 0.33 |  |
| 41 | Gwen | -0.35 | 0.42 | 0.77 |  |
| 42 | Elise | -0.35 | 0.15 | 0.50 |  |
| 43 | Sylas | -0.35 | 0.15 | 0.50 |  |
| 44 | Soraka | -0.35 | 0.00 | 0.35 |  |
| 45 | Udyr | -0.36 | 0.26 | 0.62 |  |
| 46 | Rek'Sai | -0.38 | 0.77 | 1.15 |  |
| 47 | Zoe | -0.38 | 0.00 | 0.38 |  |
| 48 | Heimerdinger | -0.40 | 0.10 | 0.50 |  |
| 49 | Singed | -0.42 | 0.60 | 1.02 |  |
| 50 | Fizz | -0.42 | 0.57 | 0.99 |  |
| 51 | Shen | -0.42 | 0.29 | 0.71 |  |
| 52 | Ahri | -0.44 | 0.44 | 0.88 |  |
| 53 | Jayce | -0.44 | 0.00 | 0.44 |  |
| 54 | Ryze | -0.44 | 0.00 | 0.44 |  |
| 55 | Miss Fortune | -0.45 | 0.00 | 0.45 |  |
| 56 | Zeri | -0.45 | 0.00 | 0.45 |  |
| 57 | Cassiopeia | -0.46 | 0.41 | 0.87 |  |
| 58 | Morgana | -0.46 | 0.39 | 0.85 |  |
| 59 | Pantheon | -0.48 | 0.35 | 0.83 |  |
| 60 | Vel'Koz | -0.48 | 0.00 | 0.48 |  |
| 61 | Katarina | -0.49 | 0.12 | 0.61 |  |
| 62 | Varus | -0.49 | 0.12 | 0.61 |  |
| 63 | Vayne | -0.49 | 0.00 | 0.49 |  |
| 64 | Braum | -0.50 | 0.63 | 1.13 | projectile block (Unbreakable), projectile block (Unbreakable) |
| 65 | Ivern | -0.50 | 0.00 | 0.50 |  |
| 66 | Xerath | -0.50 | 0.00 | 0.50 |  |
| 67 | Lux | -0.51 | 0.00 | 0.51 |  |
| 68 | Lee Sin | -0.54 | 0.30 | 0.84 |  |
| 69 | Warwick | -0.54 | 0.30 | 0.84 |  |
| 70 | Kalista | -0.54 | 0.16 | 0.70 |  |
| 71 | Rengar | -0.55 | 0.50 | 1.05 |  |
| 72 | Camille | -0.55 | 0.42 | 0.97 |  |
| 73 | Olaf | -0.56 | 0.22 | 0.78 |  |
| 74 | Nasus | -0.57 | 0.29 | 0.86 |  |
| 75 | Aatrox | -0.58 | 0.15 | 0.73 |  |
| 76 | Nocturne | -0.59 | 0.70 | 1.29 |  |
| 77 | Anivia | -0.59 | 0.00 | 0.59 |  |
| 78 | Graves | -0.59 | 0.00 | 0.59 |  |
| 79 | Nilah | -0.60 | 0.27 | 0.87 |  |
| 80 | Ashe | -0.61 | 0.00 | 0.61 |  |
| 81 | Ezreal | -0.62 | 0.00 | 0.62 |  |
| 82 | Lucian | -0.62 | 0.00 | 0.62 |  |
| 83 | Kha'Zix | -0.63 | 0.00 | 0.63 |  |
| 84 | Gnar | -0.64 | 0.00 | 0.64 |  |
| 85 | Thresh | -0.67 | 0.15 | 0.82 |  |
| 86 | Smolder | -0.67 | 0.00 | 0.67 |  |
| 87 | Talon | -0.67 | 0.00 | 0.67 |  |
| 88 | Draven | -0.68 | 0.00 | 0.68 |  |
| 89 | Kennen | -0.68 | 0.00 | 0.68 |  |
| 90 | Garen | -0.69 | 0.42 | 1.11 |  |
| 91 | Brand | -0.69 | 0.00 | 0.69 |  |
| 92 | Karthus | -0.69 | 0.00 | 0.69 |  |
| 93 | Syndra | -0.69 | 0.00 | 0.69 |  |
| 94 | Ziggs | -0.69 | 0.00 | 0.69 |  |
| 95 | Dr. Mundo | -0.70 | 0.00 | 0.70 |  |
| 96 | Alistar | -0.71 | 0.17 | 0.88 |  |
| 97 | Illaoi | -0.71 | 0.15 | 0.86 |  |
| 98 | Aurelion Sol | -0.71 | 0.00 | 0.71 |  |
| 99 | Akali | -0.72 | 0.15 | 0.87 |  |
| 100 | Annie | -0.73 | 0.02 | 0.75 |  |
| 101 | Janna | -0.73 | 0.00 | 0.73 |  |
| 102 | Riven | -0.73 | 0.00 | 0.73 |  |
| 103 | Jax | -0.74 | 0.31 | 1.05 |  |
| 104 | Jhin | -0.75 | 0.00 | 0.75 |  |
| 105 | Bel'Veth | -0.77 | 0.00 | 0.77 |  |
| 106 | Naafiri | -0.78 | 0.15 | 0.93 |  |
| 107 | Swain | -0.78 | 0.00 | 0.78 |  |
| 108 | Taric | -0.78 | 0.00 | 0.78 |  |
| 109 | Wukong | -0.79 | 0.00 | 0.79 |  |
| 110 | Senna | -0.79 | 0.00 | 0.79 |  |
| 111 | Kled | -0.80 | 0.52 | 1.32 |  |
| 112 | Sion | -0.80 | 0.22 | 1.02 |  |
| 113 | Zyra | -0.81 | 0.15 | 0.96 |  |
| 114 | Tristana | -0.81 | 0.07 | 0.88 |  |
| 115 | Shyvana | -0.81 | 0.00 | 0.81 |  |
| 116 | Orianna | -0.82 | 0.00 | 0.82 |  |
| 117 | Poppy | -0.83 | 0.50 | 1.33 |  |
| 118 | Kassadin | -0.83 | 0.00 | 0.83 |  |
| 119 | Renata Glasc | -0.84 | 0.15 | 0.99 |  |
| 120 | Zac | -0.85 | 0.49 | 1.34 |  |
| 121 | Evelynn | -0.85 | 0.42 | 1.27 |  |
| 122 | Yorick | -0.85 | 0.00 | 0.85 |  |
| 123 | Sona | -0.86 | 0.00 | 0.86 |  |
| 124 | Sett | -0.87 | 0.15 | 1.02 |  |
| 125 | Renekton | -0.87 | 0.00 | 0.87 |  |
| 126 | Urgot | -0.88 | 0.15 | 1.03 |  |
| 127 | Azir | -0.88 | 0.00 | 0.88 |  |
| 128 | Aphelios | -0.90 | 0.10 | 1.00 |  |
| 129 | Maokai | -0.93 | 0.42 | 1.35 |  |
| 130 | Neeko | -0.93 | 0.00 | 0.93 |  |
| 131 | Nunu & Willump | -0.94 | 0.25 | 1.19 |  |
| 132 | Irelia | -0.95 | 0.00 | 0.95 |  |
| 133 | Locke | -0.96 | 0.00 | 0.96 |  |
| 134 | Xin Zhao | -0.97 | 0.35 | 1.32 |  |
| 135 | Seraphine | -0.97 | 0.00 | 0.97 |  |
| 136 | Ekko | -0.98 | 0.00 | 0.98 |  |
| 137 | Lillia | -1.00 | 0.00 | 1.00 |  |
| 138 | Gangplank | -1.03 | 0.19 | 1.22 |  |
| 139 | Nami | -1.03 | 0.00 | 1.03 |  |
| 140 | Skarner | -1.04 | 0.36 | 1.40 |  |
| 141 | Ambessa | -1.04 | 0.15 | 1.19 |  |
| 142 | Zaahen | -1.05 | 0.15 | 1.20 |  |
| 143 | Yone | -1.06 | 0.23 | 1.29 |  |
| 144 | Rumble | -1.06 | 0.00 | 1.06 |  |
| 145 | Diana | -1.07 | 0.00 | 1.07 |  |
| 146 | Rammus | -1.08 | 0.29 | 1.37 |  |
| 147 | Mordekaiser | -1.09 | 0.19 | 1.28 |  |
| 148 | Briar | -1.10 | 0.15 | 1.25 |  |
| 149 | Galio | -1.10 | 0.00 | 1.10 |  |
| 150 | Amumu | -1.12 | 0.22 | 1.34 |  |
| 151 | Blitzcrank | -1.13 | 0.00 | 1.13 |  |
| 152 | Rakan | -1.15 | 0.00 | 1.15 |  |
| 153 | Pyke | -1.16 | 0.00 | 1.16 |  |
| 154 | Leona | -1.17 | 0.00 | 1.17 |  |
| 155 | Vi | -1.18 | 0.15 | 1.33 |  |
| 156 | Nautilus | -1.19 | 0.00 | 1.19 |  |
| 157 | Darius | -1.23 | 0.00 | 1.23 |  |
| 158 | Taliyah | -1.23 | 0.00 | 1.23 |  |
| 159 | Trundle | -1.23 | 0.00 | 1.23 |  |
| 160 | Cho'Gath | -1.24 | 0.00 | 1.24 |  |
| 161 | Rell | -1.24 | 0.00 | 1.24 |  |
| 162 | Gragas | -1.25 | 0.00 | 1.25 |  |
| 163 | Tahm Kench | -1.25 | 0.00 | 1.25 |  |
| 164 | Qiyana | -1.26 | 0.00 | 1.26 |  |
| 165 | Viego | -1.26 | 0.00 | 1.26 |  |
| 166 | Malphite | -1.27 | 0.19 | 1.46 |  |
| 167 | Volibear | -1.28 | 0.00 | 1.28 |  |
| 168 | Hecarim | -1.32 | 0.00 | 1.32 |  |
| 169 | Jarvan IV | -1.33 | 0.00 | 1.33 |  |
| 170 | K'Sante | -1.36 | 0.00 | 1.36 |  |
| 171 | Sejuani | -1.39 | 0.00 | 1.39 |  |
| 172 | Ornn | -1.47 | 0.00 | 1.47 |  |

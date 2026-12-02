# Counters to Aurora (patch 26.23)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Aurora: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Aurora wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Aurora --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Rengar | +0.89 | +1.00 | +1.00 | +1.00 | +0.47 | +1.00 | +0.38 |
| 2 | Sylas | +0.84 | +1.00 | +1.00 | +1.00 | +0.06 | +1.00 | +0.58 |
| 3 | Zeri | +0.83 | +1.00 | +1.00 | +1.00 | +0.10 | – | +0.61 |
| 4 | K'Sante | +0.83 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | +0.73 |
| 5 | Fiora | +0.82 | +1.00 | +1.00 | +1.00 | +0.03 | +1.00 | +0.27 |
| 6 | Master Yi | +0.82 | +1.00 | +1.00 | +1.00 | +0.05 | +1.00 | +0.19 |
| 7 | Nasus | +0.81 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | +0.41 |
| 8 | Tristana | +0.80 | +1.00 | +1.00 | +1.00 | +0.07 | +1.00 | −0.12 |
| 9 | Yorick | +0.80 | +1.00 | +1.00 | +1.00 | −0.10 | +1.00 | +0.33 |
| 10 | Sion | +0.80 | +1.00 | +1.00 | +1.00 | −0.08 | +1.00 | +0.25 |
| 11 | Poppy | +0.80 | +1.00 | +1.00 | +1.00 | +0.07 | +1.00 | −0.20 |
| 12 | Nocturne | +0.80 | +1.00 | +1.00 | +1.00 | −0.11 | +1.00 | +0.33 |
| 13 | Jax | +0.80 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | −0.05 |
| 14 | Kled | +0.80 | +1.00 | +1.00 | +0.92 | +0.09 | +1.00 | −0.03 |
| 15 | Volibear | +0.80 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | −0.03 |
| 16 | Udyr | +0.80 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.04 |
| 17 | Shyvana | +0.79 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | +0.16 |
| 18 | Dr. Mundo | +0.79 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | +0.09 |
| 19 | Annie | +0.79 | +1.00 | +1.00 | +1.00 | +0.03 | – | +0.18 |
| 20 | Corki | +0.79 | +1.00 | +1.00 | +1.00 | +0.05 | – | +0.07 |
| 21 | Camille | +0.79 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | −0.02 |
| 22 | Lee Sin | +0.79 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | −0.03 |
| 23 | Tryndamere | +0.79 | +1.00 | +1.00 | +1.00 | −0.11 | +1.00 | +0.10 |
| 24 | Nilah | +0.79 | +1.00 | +1.00 | +1.00 | −0.08 | +1.00 | −0.03 |
| 25 | Vi | +0.79 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | −0.11 |
| 26 | Trundle | +0.79 | +1.00 | +1.00 | +1.00 | −0.15 | +1.00 | +0.17 |
| 27 | Kayle | +0.78 | +1.00 | +1.00 | +1.00 | +0.10 | – | −0.23 |
| 28 | Ashe | +0.78 | +1.00 | +1.00 | +1.00 | +0.02 | – | +0.01 |
| 29 | Kassadin | +0.78 | +1.00 | +1.00 | +1.00 | −0.23 | +1.00 | +0.26 |
| 30 | Vayne | +0.78 | +1.00 | +1.00 | +1.00 | −0.03 | – | +0.09 |
| 31 | Yunara | +0.78 | +1.00 | +1.00 | +1.00 | +0.04 | – | −0.12 |
| 32 | Miss Fortune | +0.78 | +1.00 | +1.00 | +1.00 | +0.03 | – | −0.13 |
| 33 | Lulu | +0.78 | +1.00 | +1.00 | +1.00 | +0.02 | – | −0.12 |
| 34 | Teemo | +0.77 | +1.00 | +1.00 | +1.00 | +0.01 | – | −0.09 |
| 35 | Sett | +0.77 | +1.00 | +1.00 | +1.00 | −0.19 | +1.00 | −0.09 |
| 36 | Kalista | +0.76 | +1.00 | +1.00 | +1.00 | −0.05 | – | −0.11 |
| 37 | Kog'Maw | +0.76 | +1.00 | +1.00 | +1.00 | −0.04 | – | −0.14 |
| 38 | Xayah | +0.76 | +1.00 | +1.00 | +1.00 | −0.00 | – | −0.27 |
| 39 | Kindred | +0.76 | +1.00 | +1.00 | +1.00 | +0.01 | – | −0.31 |
| 40 | Vel'Koz | +0.76 | +1.00 | +0.85 | +0.96 | +0.14 | – | +0.18 |
| 41 | Twisted Fate | +0.76 | +1.00 | +1.00 | +1.00 | −0.05 | – | −0.19 |
| 42 | Smolder | +0.76 | +1.00 | +1.00 | +1.00 | +0.03 | – | −0.43 |
| 43 | Kai'Sa | +0.74 | +1.00 | +1.00 | +1.00 | −0.09 | – | −0.44 |
| 44 | Lucian | +0.72 | +0.71 | +1.00 | +1.00 | −0.01 | – | +0.41 |
| 45 | Kennen | +0.72 | +0.94 | +0.88 | +0.91 | −0.07 | – | +0.39 |
| 46 | Braum | +0.72 | +1.00 | +1.00 | +1.00 | −0.05 | +0.32 | −0.14 |
| 47 | Caitlyn | +0.65 | +0.97 | +0.97 | +0.78 | +0.00 | +0.20 | −0.26 |
| 48 | Aphelios | +0.64 | +0.58 | +1.00 | +1.00 | +0.01 | – | −0.38 |
| 49 | Gwen | +0.64 | +1.00 | +1.00 | +0.61 | +0.35 | −0.67 | +0.56 |
| 50 | Jhin | +0.62 | +1.00 | +1.00 | +0.35 | −0.04 | – | −0.06 |
| 51 | Zac | +0.61 | +1.00 | +0.93 | +0.16 | +0.12 | +0.93 | −0.27 |
| 52 | Galio | +0.61 | +1.00 | +1.00 | +1.00 | +0.04 | −1.00 | +0.05 |
| 53 | Quinn | +0.59 | +0.71 | +0.71 | +1.00 | −0.03 | – | −0.46 |
| 54 | Malphite | +0.58 | +1.00 | +1.00 | +1.00 | −0.13 | −1.00 | +0.04 |
| 55 | Warwick | +0.58 | +1.00 | +1.00 | +1.00 | −0.09 | −1.00 | −0.16 |
| 56 | Renekton | +0.58 | +1.00 | +1.00 | +1.00 | −0.10 | −1.00 | −0.16 |
| 57 | Graves | +0.58 | +1.00 | +1.00 | +1.00 | −0.03 | −1.00 | −0.41 |
| 58 | Heimerdinger | +0.53 | +1.00 | +0.04 | +1.00 | +0.06 | – | +0.14 |
| 59 | Rumble | +0.48 | +0.86 | +0.19 | +1.00 | −0.08 | +0.31 | −0.01 |
| 60 | Jinx | +0.41 | +1.00 | +1.00 | −0.75 | +0.09 | – | +0.18 |
| 61 | Jayce | +0.40 | +1.00 | +0.19 | +1.00 | +0.05 | −1.00 | −0.04 |
| 62 | Azir | +0.35 | +1.00 | +1.00 | −1.00 | +0.03 | – | +0.13 |
| 63 | Orianna | +0.32 | +1.00 | −0.67 | +1.00 | +0.07 | – | −0.03 |
| 64 | Yasuo | +0.27 | +0.26 | +0.09 | +0.83 | +0.01 | +0.05 | +0.26 |
| 65 | Mordekaiser | +0.22 | +0.56 | −0.76 | +0.98 | −0.09 | +0.72 | +0.39 |
| 66 | Draven | +0.20 | −0.55 | +0.49 | +1.00 | −0.07 | – | +0.16 |
| 67 | Pantheon | +0.19 | +1.00 | +1.00 | −1.00 | −0.09 | −1.00 | +0.01 |
| 68 | Rammus | +0.18 | +1.00 | +1.00 | −1.00 | −0.20 | −1.00 | +0.25 |
| 69 | Cassiopeia | +0.18 | +0.49 | +0.87 | −0.87 | +0.01 | – | −0.10 |
| 70 | Zaahen | +0.15 | +0.09 | +1.00 | −1.00 | −0.17 | +0.91 | +0.27 |
| 71 | Olaf | +0.14 | +1.00 | −0.91 | +0.34 | −0.11 | +0.79 | −0.25 |
| 72 | Zed | +0.10 | +1.00 | −1.00 | +1.00 | −0.09 | −1.00 | +0.34 |
| 73 | Wukong | +0.08 | +1.00 | −1.00 | +1.00 | −0.22 | −1.00 | +0.27 |
| 74 | Zilean | +0.06 | +0.31 | −0.28 | +0.29 | −0.04 | – | −0.16 |
| 75 | Yone | +0.01 | +0.00 | −1.00 | +1.00 | −0.17 | +1.00 | −0.37 |
| 76 | Shen | −0.10 | −1.00 | +1.00 | +0.00 | +0.02 | −1.00 | +0.02 |
| 77 | Maokai | −0.11 | −1.00 | +1.00 | −1.00 | +0.00 | +1.00 | −0.18 |
| 78 | Alistar | −0.12 | −1.00 | +1.00 | −1.00 | −0.03 | +1.00 | −0.27 |
| 79 | Neeko | −0.13 | −0.31 | −0.91 | +1.00 | −0.04 | – | −0.10 |
| 80 | Irelia | −0.13 | −1.00 | −0.23 | +1.00 | +0.00 | −0.20 | −0.16 |
| 81 | Anivia | −0.16 | +0.08 | +0.04 | −0.86 | −0.10 | – | +0.29 |
| 82 | Kayn | −0.16 | −1.00 | +0.82 | −1.00 | −0.08 | +0.98 | −0.04 |
| 83 | Sejuani | −0.17 | +0.99 | −1.00 | −1.00 | −0.10 | +0.37 | +0.14 |
| 84 | Jarvan IV | −0.19 | −1.00 | +1.00 | −1.00 | −0.03 | +0.00 | +0.23 |
| 85 | Gragas | −0.20 | −1.00 | −1.00 | +1.00 | −0.04 | +1.00 | +0.07 |
| 86 | Fiddlesticks | −0.26 | +0.98 | −1.00 | −1.00 | −0.12 | – | −0.14 |
| 87 | Diana | −0.28 | −1.00 | +1.00 | −1.00 | +0.18 | −1.00 | −0.23 |
| 88 | Xin Zhao | −0.29 | +0.05 | +0.07 | −1.00 | +0.01 | −1.00 | −0.36 |
| 89 | Evelynn | −0.29 | +1.00 | −1.00 | −1.00 | +0.08 | −1.00 | −0.07 |
| 90 | Gangplank | −0.31 | +1.00 | −1.00 | −1.00 | +0.02 | −1.00 | −0.25 |
| 91 | Varus | −0.32 | −1.00 | −1.00 | +1.00 | −0.00 | – | +0.22 |
| 92 | Aatrox | −0.34 | +1.00 | −1.00 | −1.00 | −0.12 | −1.00 | −0.43 |
| 93 | Samira | −0.35 | −1.00 | −1.00 | +1.00 | +0.03 | – | −0.36 |
| 94 | Tahm Kench | −0.35 | −0.33 | −0.42 | −0.56 | −0.05 | −0.37 | −0.14 |
| 95 | Twitch | −0.42 | −1.00 | +0.36 | −1.00 | −0.02 | – | −0.24 |
| 96 | Singed | −0.43 | −1.00 | −1.00 | +0.91 | −0.08 | −1.00 | +0.05 |
| 97 | Leona | −0.46 | −0.94 | −1.00 | +0.72 | −0.07 | −1.00 | −0.13 |
| 98 | Akali | −0.50 | +0.18 | −1.00 | −1.00 | −0.04 | −1.00 | +0.16 |
| 99 | Riven | −0.51 | −1.00 | −1.00 | +0.00 | +0.01 | +0.00 | −0.17 |
| 100 | Gnar | −0.51 | −0.73 | −0.09 | −1.00 | −0.03 | −1.00 | +0.08 |
| 101 | Garen | −0.58 | −0.89 | −1.00 | +0.00 | +0.03 | −1.00 | −0.23 |
| 102 | Fizz | −0.62 | −1.00 | −1.00 | −1.00 | −0.12 | +1.00 | +0.01 |
| 103 | Hwei | −0.62 | −1.00 | −0.98 | −0.32 | +0.03 | – | −0.06 |
| 104 | Briar | −0.64 | −1.00 | −1.00 | −1.00 | −0.28 | +1.00 | +0.10 |
| 105 | Skarner | −0.67 | −0.50 | −1.00 | −1.00 | +0.05 | −1.00 | +0.06 |
| 106 | Swain | −0.68 | −0.68 | −0.95 | −0.94 | −0.00 | – | −0.32 |
| 107 | Rakan | −0.68 | −0.95 | −0.96 | −0.53 | −0.06 | −0.98 | +0.17 |
| 108 | Aurelion Sol | −0.69 | −1.00 | −1.00 | −1.00 | +0.56 | – | −0.07 |
| 109 | Lillia | −0.69 | −0.99 | −0.77 | −0.88 | −0.03 | −0.82 | +0.21 |
| 110 | Karthus | −0.70 | −1.00 | −1.00 | −0.53 | +0.05 | −1.00 | −0.11 |
| 111 | Milio | −0.74 | −0.94 | −0.95 | −0.98 | +0.06 | – | −0.20 |
| 112 | Ziggs | −0.75 | −1.00 | −1.00 | −1.00 | +0.13 | – | +0.07 |
| 113 | Taliyah | −0.76 | −1.00 | −1.00 | −1.00 | +0.09 | – | +0.01 |
| 114 | Ahri | −0.76 | −1.00 | −1.00 | −1.00 | +0.01 | – | +0.23 |
| 115 | Lissandra | −0.77 | −1.00 | −1.00 | −1.00 | −0.06 | – | +0.36 |
| 116 | Nunu & Willump | −0.77 | −1.00 | −1.00 | −1.00 | +0.33 | −1.00 | −0.36 |
| 117 | Mel | −0.77 | −1.00 | −1.00 | −1.00 | +0.09 | – | −0.13 |
| 118 | Karma | −0.77 | −1.00 | −1.00 | −0.98 | −0.02 | – | +0.06 |
| 119 | Ezreal | −0.77 | −1.00 | −1.00 | −1.00 | −0.01 | – | +0.11 |
| 120 | Lux | −0.77 | −1.00 | −1.00 | −1.00 | +0.01 | – | +0.04 |
| 121 | Illaoi | −0.77 | −1.00 | −1.00 | −1.00 | −0.09 | −0.55 | −0.13 |
| 122 | Kha'Zix | −0.78 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | +0.29 |
| 123 | Zyra | −0.78 | −1.00 | −1.00 | −1.00 | +0.01 | – | −0.03 |
| 124 | Sona | −0.78 | −1.00 | −1.00 | −1.00 | +0.01 | – | −0.06 |
| 125 | Xerath | −0.78 | −1.00 | −1.00 | −1.00 | +0.01 | – | −0.08 |
| 126 | Seraphine | −0.78 | −1.00 | −1.00 | −1.00 | −0.04 | – | +0.03 |
| 127 | Viktor | −0.78 | −1.00 | −1.00 | −1.00 | −0.02 | – | −0.03 |
| 128 | Brand | −0.78 | −1.00 | −1.00 | −0.95 | −0.02 | – | −0.24 |
| 129 | Vex | −0.78 | −1.00 | −1.00 | −1.00 | −0.03 | – | −0.01 |
| 130 | Elise | −0.79 | −1.00 | −1.00 | −1.00 | +0.01 | – | −0.17 |
| 131 | Sivir | −0.79 | −1.00 | −1.00 | −1.00 | −0.00 | – | −0.16 |
| 132 | Malzahar | −0.79 | −1.00 | −1.00 | −1.00 | −0.02 | – | −0.11 |
| 133 | LeBlanc | −0.79 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.15 |
| 134 | Veigar | −0.79 | −1.00 | −1.00 | −1.00 | +0.00 | – | −0.18 |
| 135 | Nami | −0.79 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.15 |
| 136 | Rek'Sai | −0.79 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | +0.36 |
| 137 | Zoe | −0.79 | −1.00 | −1.00 | −1.00 | −0.00 | – | −0.19 |
| 138 | Ryze | −0.79 | −1.00 | −1.00 | −1.00 | −0.02 | – | −0.15 |
| 139 | Ivern | −0.79 | −1.00 | −1.00 | −0.85 | −0.16 | – | −0.33 |
| 140 | Soraka | −0.79 | −1.00 | −1.00 | −1.00 | −0.03 | – | −0.15 |
| 141 | Janna | −0.79 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.20 |
| 142 | Akshan | −0.79 | −1.00 | −1.00 | −1.00 | −0.04 | – | −0.13 |
| 143 | Morgana | −0.79 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | +0.13 |
| 144 | Ambessa | −0.79 | −1.00 | −1.00 | −1.00 | −0.08 | −1.00 | +0.36 |
| 145 | Senna | −0.80 | −1.00 | −1.00 | −1.00 | +0.01 | – | −0.39 |
| 146 | Nautilus | −0.80 | −1.00 | −1.00 | −1.00 | +0.00 | −1.00 | +0.06 |
| 147 | Qiyana | −0.80 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | +0.17 |
| 148 | Amumu | −0.80 | −1.00 | −1.00 | −1.00 | −0.05 | −1.00 | +0.10 |
| 149 | Renata Glasc | −0.80 | −1.00 | −1.00 | −1.00 | −0.06 | – | −0.27 |
| 150 | Rell | −0.80 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.20 |
| 151 | Hecarim | −0.80 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | −0.07 |
| 152 | Taric | −0.81 | −1.00 | −1.00 | −1.00 | +0.00 | −1.00 | −0.12 |
| 153 | Blitzcrank | −0.81 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | +0.09 |
| 154 | Syndra | −0.81 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.50 |
| 155 | Nidalee | −0.81 | −1.00 | −1.00 | −1.00 | −0.07 | – | −0.34 |
| 156 | Darius | −0.81 | −1.00 | −1.00 | −1.00 | −0.10 | −1.00 | +0.16 |
| 157 | Locke | −0.81 | −1.00 | −1.00 | −1.00 | −0.13 | −1.00 | +0.15 |
| 158 | Katarina | −0.81 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | −0.23 |
| 159 | Naafiri | −0.81 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −0.28 |
| 160 | Talon | −0.81 | −1.00 | −1.00 | −1.00 | −0.06 | −1.00 | −0.09 |
| 161 | Bard | −0.81 | −1.00 | −1.00 | −1.00 | −0.11 | – | −0.31 |
| 162 | Yuumi | −0.82 | −1.00 | −1.00 | −1.00 | −0.02 | −1.00 | −0.24 |
| 163 | Cho'Gath | −0.82 | −1.00 | −1.00 | −1.00 | −0.06 | −1.00 | −0.14 |
| 164 | Ornn | −0.82 | −1.00 | −1.00 | −1.00 | −0.08 | −1.00 | −0.13 |
| 165 | Viego | −0.82 | −1.00 | −1.00 | −1.00 | −0.11 | −1.00 | −0.13 |
| 166 | Shaco | −0.82 | −1.00 | −1.00 | −1.00 | −0.12 | −1.00 | −0.12 |
| 167 | Thresh | −0.83 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | −0.34 |
| 168 | Urgot | −0.83 | −1.00 | −1.00 | −1.00 | −0.11 | −1.00 | −0.22 |
| 169 | Bel'Veth | −0.83 | −1.00 | −1.00 | −1.00 | −0.06 | −1.00 | −0.47 |
| 170 | Ekko | −0.84 | −1.00 | −1.00 | −1.00 | −0.14 | −1.00 | −0.37 |
| 171 | Pyke | −0.84 | −1.00 | −1.00 | −1.00 | −0.20 | −1.00 | −0.25 |
| 172 | Vladimir | −0.85 | −1.00 | −1.00 | −1.00 | −0.24 | −1.00 | −0.25 |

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

# Counters to Aurora (patch 26.23)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Aurora: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Aurora wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Aurora --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Rengar | +0.88 | +1.00 | +1.00 | +1.00 | +0.43 | +1.00 | +0.38 |
| 2 | Fiora | +0.83 | +1.00 | +1.00 | +1.00 | +0.11 | +1.00 | +0.26 |
| 3 | Sylas | +0.83 | +1.00 | +1.00 | +1.00 | +0.03 | +1.00 | +0.48 |
| 4 | K'Sante | +0.82 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | +0.72 |
| 5 | Nasus | +0.82 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | +0.57 |
| 6 | Master Yi | +0.81 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | +0.16 |
| 7 | Mordekaiser | +0.81 | +1.00 | +1.00 | +1.00 | −0.09 | +0.99 | +0.49 |
| 8 | Yorick | +0.81 | +1.00 | +1.00 | +1.00 | −0.08 | +1.00 | +0.33 |
| 9 | Poppy | +0.80 | +1.00 | +1.00 | +1.00 | +0.05 | +1.00 | −0.14 |
| 10 | Jax | +0.80 | +1.00 | +1.00 | +1.00 | +0.00 | +1.00 | −0.06 |
| 11 | Shyvana | +0.80 | +1.00 | +1.00 | +1.00 | −0.08 | +1.00 | +0.19 |
| 12 | Lucian | +0.79 | +1.00 | +1.00 | +1.00 | −0.02 | – | +0.38 |
| 13 | Garen | +0.79 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | −0.16 |
| 14 | Heimerdinger | +0.79 | +1.00 | +1.00 | +1.00 | +0.05 | – | +0.10 |
| 15 | Zeri | +0.79 | +1.00 | +1.00 | +1.00 | +0.06 | – | +0.08 |
| 16 | Udyr | +0.79 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | −0.01 |
| 17 | Nocturne | +0.79 | +1.00 | +1.00 | +1.00 | −0.10 | +1.00 | +0.13 |
| 18 | Tristana | +0.79 | +1.00 | +1.00 | +1.00 | +0.00 | +1.00 | −0.18 |
| 19 | Corki | +0.79 | +1.00 | +1.00 | +1.00 | +0.06 | – | +0.08 |
| 20 | Trundle | +0.79 | +1.00 | +1.00 | +1.00 | −0.11 | +1.00 | +0.13 |
| 21 | Vi | +0.79 | +1.00 | +1.00 | +1.00 | −0.05 | +1.00 | −0.10 |
| 22 | Camille | +0.78 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | −0.15 |
| 23 | Tryndamere | +0.78 | +1.00 | +1.00 | +1.00 | −0.14 | +1.00 | +0.06 |
| 24 | Ashe | +0.78 | +1.00 | +1.00 | +1.00 | +0.01 | – | +0.04 |
| 25 | Dr. Mundo | +0.78 | +1.00 | +0.95 | +1.00 | −0.06 | +1.00 | +0.06 |
| 26 | Warwick | +0.78 | +1.00 | +1.00 | +1.00 | −0.09 | +1.00 | −0.16 |
| 27 | Kayle | +0.78 | +1.00 | +1.00 | +1.00 | +0.06 | – | −0.18 |
| 28 | Kindred | +0.78 | +1.00 | +1.00 | +1.00 | +0.06 | – | −0.19 |
| 29 | Miss Fortune | +0.78 | +1.00 | +1.00 | +1.00 | +0.04 | – | −0.11 |
| 30 | Sion | +0.78 | +1.00 | +1.00 | +0.89 | −0.07 | +1.00 | +0.20 |
| 31 | Teemo | +0.78 | +1.00 | +1.00 | +1.00 | +0.01 | – | −0.06 |
| 32 | Senna | +0.78 | +1.00 | +1.00 | +1.00 | +0.05 | – | −0.18 |
| 33 | Vayne | +0.77 | +1.00 | +1.00 | +1.00 | −0.04 | – | +0.04 |
| 34 | Yunara | +0.77 | +1.00 | +1.00 | +1.00 | +0.02 | – | −0.16 |
| 35 | Smolder | +0.77 | +1.00 | +1.00 | +1.00 | +0.03 | – | −0.25 |
| 36 | Kog'Maw | +0.76 | +1.00 | +1.00 | +1.00 | −0.04 | – | −0.18 |
| 37 | Lulu | +0.76 | +1.00 | +1.00 | +1.00 | +0.00 | – | −0.30 |
| 38 | Kalista | +0.76 | +1.00 | +1.00 | +1.00 | −0.06 | – | −0.13 |
| 39 | Xayah | +0.76 | +1.00 | +1.00 | +1.00 | −0.03 | – | −0.25 |
| 40 | Twisted Fate | +0.76 | +1.00 | +1.00 | +1.00 | −0.05 | – | −0.20 |
| 41 | Caitlyn | +0.76 | +0.95 | +0.94 | +1.00 | −0.00 | +0.97 | −0.25 |
| 42 | Yasuo | +0.75 | +1.00 | +0.91 | +0.81 | −0.02 | +1.00 | +0.19 |
| 43 | Gwen | +0.74 | +1.00 | +1.00 | +0.58 | +0.28 | +0.67 | +0.32 |
| 44 | Kennen | +0.72 | +0.89 | +0.90 | +1.00 | −0.10 | – | +0.30 |
| 45 | Galio | +0.70 | +1.00 | +1.00 | +1.00 | +0.03 | −0.06 | +0.03 |
| 46 | Nilah | +0.69 | +1.00 | +1.00 | +1.00 | −0.06 | +0.07 | −0.06 |
| 47 | Jinx | +0.67 | +1.00 | +1.00 | +0.45 | +0.07 | – | +0.11 |
| 48 | Annie | +0.67 | +0.94 | +0.63 | +1.00 | +0.01 | – | +0.18 |
| 49 | Diana | +0.61 | +1.00 | +1.00 | +1.00 | +0.15 | −1.00 | −0.25 |
| 50 | Vel'Koz | +0.61 | +1.00 | +0.97 | +0.13 | +0.14 | – | +0.16 |
| 51 | Kled | +0.60 | +1.00 | +1.00 | +1.00 | +0.03 | −1.00 | −0.04 |
| 52 | Rumble | +0.60 | +0.91 | +0.78 | +1.00 | −0.07 | −0.16 | +0.00 |
| 53 | Swain | +0.59 | +1.00 | +0.40 | +0.99 | −0.03 | – | −0.18 |
| 54 | Darius | +0.59 | +1.00 | +1.00 | +1.00 | −0.10 | −1.00 | +0.07 |
| 55 | Malphite | +0.59 | +1.00 | +1.00 | +1.00 | −0.09 | −1.00 | +0.02 |
| 56 | Bel'Veth | +0.57 | +1.00 | +1.00 | +1.00 | −0.07 | −1.00 | −0.42 |
| 57 | Quinn | +0.57 | +0.73 | +0.61 | +1.00 | −0.04 | – | −0.42 |
| 58 | Zac | +0.56 | +0.90 | +0.19 | +1.00 | +0.06 | +1.00 | −0.30 |
| 59 | Draven | +0.56 | +0.23 | +1.00 | +1.00 | −0.06 | – | +0.13 |
| 60 | Braum | +0.53 | +0.99 | +0.80 | +1.00 | −0.06 | −1.00 | −0.21 |
| 61 | Xin Zhao | +0.48 | +1.00 | +1.00 | +0.45 | +0.01 | −1.00 | −0.20 |
| 62 | Aurelion Sol | +0.47 | +1.00 | +0.00 | +0.49 | +0.56 | – | −0.09 |
| 63 | Rakan | +0.45 | +1.00 | +0.00 | +1.00 | −0.07 | +0.04 | +0.15 |
| 64 | Graves | +0.34 | +1.00 | −0.74 | +1.00 | −0.03 | +1.00 | −0.31 |
| 65 | Azir | +0.34 | +1.00 | +1.00 | −1.00 | +0.03 | – | +0.09 |
| 66 | Volibear | +0.34 | +1.00 | −0.81 | +1.00 | −0.07 | +1.00 | +0.03 |
| 67 | Lee Sin | +0.33 | +1.00 | −0.02 | +1.00 | −0.06 | −1.00 | −0.08 |
| 68 | Sivir | +0.33 | +0.90 | +0.26 | +0.09 | −0.01 | – | −0.18 |
| 69 | Jhin | +0.32 | +1.00 | +1.00 | −1.00 | −0.04 | – | −0.06 |
| 70 | Orianna | +0.27 | +1.00 | −0.81 | +1.00 | +0.02 | – | −0.05 |
| 71 | Maokai | +0.27 | +1.00 | +1.00 | −1.00 | −0.04 | −0.08 | −0.24 |
| 72 | Renekton | +0.27 | −1.00 | +1.00 | +1.00 | −0.14 | +1.00 | −0.20 |
| 73 | Ziggs | +0.24 | −1.00 | +0.98 | +1.00 | +0.11 | – | +0.04 |
| 74 | Zaahen | +0.23 | −0.15 | +1.00 | −0.18 | −0.15 | +0.62 | +0.21 |
| 75 | Aphelios | +0.19 | −0.00 | +0.00 | +1.00 | −0.04 | – | −0.42 |
| 76 | Pantheon | +0.18 | +1.00 | +1.00 | −1.00 | −0.09 | −1.00 | −0.06 |
| 77 | Rammus | +0.18 | +1.00 | +1.00 | −1.00 | −0.19 | −1.00 | +0.19 |
| 78 | Zed | +0.10 | +1.00 | −1.00 | +1.00 | −0.12 | −1.00 | +0.29 |
| 79 | Kai'Sa | +0.09 | +0.63 | −0.99 | +1.00 | −0.08 | – | −0.39 |
| 80 | Kassadin | +0.08 | +1.00 | −1.00 | +1.00 | −0.19 | −1.00 | +0.24 |
| 81 | Wukong | +0.07 | +1.00 | −1.00 | +1.00 | −0.24 | −1.00 | +0.19 |
| 82 | Yone | +0.01 | +0.00 | −1.00 | +1.00 | −0.18 | +1.00 | −0.32 |
| 83 | Jayce | +0.00 | +1.00 | −0.77 | +0.17 | +0.02 | −1.00 | +0.15 |
| 84 | Anivia | +0.00 | +0.02 | +0.01 | −0.04 | −0.07 | – | +0.26 |
| 85 | Tahm Kench | −0.04 | −0.10 | +0.06 | −0.03 | −0.06 | −0.05 | −0.18 |
| 86 | Zilean | −0.08 | +0.44 | +0.10 | −0.97 | −0.03 | – | −0.18 |
| 87 | Lillia | −0.10 | −0.68 | −0.60 | +0.81 | −0.03 | +0.46 | +0.33 |
| 88 | Ivern | −0.11 | +0.03 | +0.30 | −0.76 | −0.09 | – | −0.26 |
| 89 | Riven | −0.12 | −1.00 | +1.00 | +0.00 | −0.04 | −1.00 | −0.19 |
| 90 | Gragas | −0.20 | −1.00 | −1.00 | +1.00 | −0.01 | +1.00 | +0.03 |
| 91 | Taric | −0.29 | −0.27 | −0.29 | −0.60 | +0.00 | −0.24 | −0.11 |
| 92 | Jarvan IV | −0.30 | −1.00 | +1.00 | −1.00 | −0.04 | −1.00 | +0.14 |
| 93 | Neeko | −0.30 | −0.95 | −0.88 | +1.00 | −0.07 | – | −0.11 |
| 94 | Gangplank | −0.32 | +1.00 | −1.00 | −1.00 | −0.02 | −1.00 | −0.26 |
| 95 | Varus | −0.32 | −1.00 | −1.00 | +1.00 | −0.01 | – | +0.18 |
| 96 | Olaf | −0.34 | +0.10 | −0.84 | −0.92 | −0.10 | +0.58 | −0.28 |
| 97 | Samira | −0.35 | −1.00 | −1.00 | +1.00 | +0.03 | – | −0.34 |
| 98 | Irelia | −0.37 | −1.00 | −1.00 | +1.00 | −0.01 | −0.61 | −0.18 |
| 99 | Singed | −0.41 | −1.00 | −1.00 | +1.00 | −0.08 | −1.00 | +0.04 |
| 100 | Twitch | −0.47 | −1.00 | +0.13 | −1.00 | +0.02 | – | −0.21 |
| 101 | Fizz | −0.62 | −1.00 | −1.00 | −1.00 | −0.11 | +1.00 | −0.03 |
| 102 | Illaoi | −0.64 | −1.00 | −0.97 | −1.00 | −0.09 | +0.76 | −0.13 |
| 103 | Briar | −0.64 | −1.00 | −1.00 | −1.00 | −0.27 | +1.00 | −0.05 |
| 104 | Sett | −0.65 | −0.52 | −0.98 | −0.80 | −0.19 | −0.81 | −0.08 |
| 105 | Soraka | −0.66 | −0.87 | −0.89 | −0.69 | −0.04 | – | −0.18 |
| 106 | Janna | −0.69 | −0.95 | −0.70 | −0.98 | −0.03 | – | −0.18 |
| 107 | Sejuani | −0.71 | −1.00 | −1.00 | −1.00 | −0.13 | +0.03 | +0.09 |
| 108 | Leona | −0.72 | −0.65 | −1.00 | −1.00 | −0.06 | −0.94 | −0.17 |
| 109 | Cho'Gath | −0.76 | −0.81 | −1.00 | −1.00 | −0.06 | −0.90 | −0.12 |
| 110 | Lissandra | −0.76 | −1.00 | −1.00 | −1.00 | −0.02 | – | +0.31 |
| 111 | Fiddlesticks | −0.77 | −1.00 | −0.86 | −1.00 | −0.10 | – | −0.22 |
| 112 | Taliyah | −0.77 | −1.00 | −1.00 | −1.00 | +0.07 | – | −0.02 |
| 113 | Ahri | −0.77 | −1.00 | −1.00 | −1.00 | −0.01 | – | +0.21 |
| 114 | Ezreal | −0.77 | −1.00 | −1.00 | −0.99 | −0.01 | – | +0.09 |
| 115 | Mel | −0.77 | −1.00 | −1.00 | −1.00 | +0.07 | – | −0.14 |
| 116 | Veigar | −0.77 | −1.00 | −1.00 | −1.00 | +0.07 | – | −0.16 |
| 117 | Lux | −0.78 | −1.00 | −1.00 | −1.00 | +0.00 | – | +0.03 |
| 118 | Zyra | −0.78 | −1.00 | −1.00 | −1.00 | −0.02 | – | +0.08 |
| 119 | Karma | −0.78 | −1.00 | −1.00 | −1.00 | −0.02 | – | +0.05 |
| 120 | Sona | −0.78 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.04 |
| 121 | Cassiopeia | −0.78 | −1.00 | −1.00 | −1.00 | +0.01 | – | −0.10 |
| 122 | Hwei | −0.78 | −1.00 | −1.00 | −0.99 | −0.03 | – | −0.05 |
| 123 | Milio | −0.78 | −1.00 | −1.00 | −1.00 | +0.03 | – | −0.22 |
| 124 | Rek'Sai | −0.78 | −1.00 | −1.00 | −1.00 | −0.00 | −1.00 | +0.33 |
| 125 | Nami | −0.78 | −1.00 | −0.98 | −1.00 | −0.01 | – | −0.15 |
| 126 | Elise | −0.78 | −1.00 | −1.00 | −1.00 | −0.02 | – | −0.07 |
| 127 | Vex | −0.79 | −1.00 | −1.00 | −1.00 | −0.03 | – | −0.04 |
| 128 | Xerath | −0.79 | −1.00 | −1.00 | −1.00 | +0.01 | – | −0.17 |
| 129 | Seraphine | −0.79 | −1.00 | −1.00 | −1.00 | −0.05 | – | −0.01 |
| 130 | Locke | −0.79 | −1.00 | −0.87 | −1.00 | −0.12 | −1.00 | −0.01 |
| 131 | Nautilus | −0.79 | −1.00 | −1.00 | −1.00 | +0.00 | −1.00 | +0.21 |
| 132 | Kha'Zix | −0.79 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | +0.13 |
| 133 | Zoe | −0.79 | −1.00 | −1.00 | −1.00 | −0.02 | – | −0.17 |
| 134 | Viktor | −0.79 | −1.00 | −1.00 | −1.00 | −0.05 | – | −0.09 |
| 135 | Evelynn | −0.79 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.06 |
| 136 | Malzahar | −0.79 | −1.00 | −1.00 | −1.00 | −0.04 | – | −0.17 |
| 137 | Brand | −0.79 | −0.99 | −1.00 | −1.00 | −0.03 | – | −0.28 |
| 138 | Akshan | −0.80 | −1.00 | −1.00 | −1.00 | −0.04 | – | −0.19 |
| 139 | Ryze | −0.80 | −1.00 | −1.00 | −1.00 | −0.05 | – | −0.15 |
| 140 | Akali | −0.80 | −1.00 | −1.00 | −1.00 | −0.05 | −1.00 | +0.25 |
| 141 | LeBlanc | −0.80 | −1.00 | −1.00 | −1.00 | −0.07 | – | −0.16 |
| 142 | Morgana | −0.80 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | +0.05 |
| 143 | Bard | −0.80 | −1.00 | −1.00 | −0.97 | −0.08 | – | −0.28 |
| 144 | Ambessa | −0.80 | −1.00 | −1.00 | −1.00 | −0.09 | −1.00 | +0.28 |
| 145 | Gnar | −0.80 | −1.00 | −1.00 | −1.00 | −0.02 | −1.00 | +0.06 |
| 146 | Nunu & Willump | −0.80 | −1.00 | −1.00 | −1.00 | +0.10 | −1.00 | −0.34 |
| 147 | Rell | −0.80 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.15 |
| 148 | Skarner | −0.80 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | +0.00 |
| 149 | Shen | −0.80 | −1.00 | −1.00 | −1.00 | −0.02 | −1.00 | −0.01 |
| 150 | Renata Glasc | −0.80 | −1.00 | −1.00 | −1.00 | −0.07 | – | −0.27 |
| 151 | Nidalee | −0.81 | −1.00 | −1.00 | −1.00 | −0.06 | – | −0.32 |
| 152 | Amumu | −0.81 | −1.00 | −1.00 | −1.00 | −0.06 | −1.00 | +0.07 |
| 153 | Syndra | −0.81 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.47 |
| 154 | Blitzcrank | −0.81 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | +0.06 |
| 155 | Karthus | −0.81 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | −0.13 |
| 156 | Naafiri | −0.81 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | −0.30 |
| 157 | Hecarim | −0.81 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | −0.14 |
| 158 | Katarina | −0.82 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | −0.20 |
| 159 | Qiyana | −0.82 | −1.00 | −1.00 | −1.00 | −0.15 | −1.00 | +0.13 |
| 160 | Yuumi | −0.82 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | −0.25 |
| 161 | Alistar | −0.82 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | −0.26 |
| 162 | Ornn | −0.82 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | −0.15 |
| 163 | Kayn | −0.82 | −1.00 | −1.00 | −1.00 | −0.11 | −1.00 | −0.08 |
| 164 | Talon | −0.82 | −1.00 | −1.00 | −1.00 | −0.09 | −1.00 | −0.17 |
| 165 | Thresh | −0.82 | −1.00 | −1.00 | −1.00 | −0.09 | −1.00 | −0.18 |
| 166 | Viego | −0.82 | −0.99 | −1.00 | −1.00 | −0.12 | −1.00 | −0.17 |
| 167 | Urgot | −0.82 | −1.00 | −1.00 | −1.00 | −0.11 | −1.00 | −0.16 |
| 168 | Shaco | −0.83 | −1.00 | −1.00 | −1.00 | −0.13 | −1.00 | −0.15 |
| 169 | Pyke | −0.84 | −1.00 | −1.00 | −1.00 | −0.19 | −1.00 | −0.21 |
| 170 | Vladimir | −0.84 | −1.00 | −1.00 | −1.00 | −0.21 | −1.00 | −0.17 |
| 171 | Ekko | −0.84 | −1.00 | −1.00 | −1.00 | −0.16 | −1.00 | −0.40 |
| 172 | Aatrox | −0.85 | −1.00 | −1.00 | −1.00 | −0.17 | −1.00 | −0.49 |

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

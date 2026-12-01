# Counters to Annie (patch 26.21)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Annie: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Annie wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Annie --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Rengar | +0.87 | +1.00 | +1.00 | +1.00 | +0.40 | +1.00 | +0.18 |
| 2 | Aurelion Sol | +0.85 | +1.00 | +1.00 | +1.00 | +0.45 | – | −0.08 |
| 3 | Sylas | +0.84 | +1.00 | +1.00 | +1.00 | +0.24 | +1.00 | +0.15 |
| 4 | Kayle | +0.84 | +1.00 | +1.00 | +1.00 | +0.45 | – | −0.20 |
| 5 | Gangplank | +0.84 | +1.00 | +1.00 | +1.00 | +0.18 | +1.00 | +0.29 |
| 6 | Galio | +0.81 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | +0.18 |
| 7 | Dr. Mundo | +0.81 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | +0.32 |
| 8 | Yorick | +0.81 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | +0.29 |
| 9 | Yasuo | +0.80 | +1.00 | +1.00 | +1.00 | +0.01 | +1.00 | −0.01 |
| 10 | Kassadin | +0.80 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | +0.19 |
| 11 | Camille | +0.80 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | +0.05 |
| 12 | Jinx | +0.79 | +1.00 | +1.00 | +1.00 | +0.03 | +1.00 | −0.19 |
| 13 | Trundle | +0.79 | +1.00 | +1.00 | +1.00 | −0.20 | +1.00 | +0.42 |
| 14 | Azir | +0.79 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | −0.12 |
| 15 | Jax | +0.79 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | −0.00 |
| 16 | Nasus | +0.78 | +1.00 | +1.00 | +1.00 | −0.08 | +1.00 | −0.14 |
| 17 | Gragas | +0.78 | +1.00 | +1.00 | +0.98 | −0.04 | +0.85 | +0.10 |
| 18 | Kog'Maw | +0.78 | +1.00 | +1.00 | +1.00 | −0.10 | +1.00 | −0.08 |
| 19 | Aphelios | +0.78 | +1.00 | +1.00 | +1.00 | +0.11 | – | −0.30 |
| 20 | Lee Sin | +0.78 | +1.00 | +1.00 | +1.00 | −0.12 | +1.00 | −0.12 |
| 21 | Miss Fortune | +0.76 | +1.00 | +1.00 | +1.00 | −0.03 | – | −0.20 |
| 22 | Fiora | +0.76 | +1.00 | +1.00 | +1.00 | −0.20 | +1.00 | −0.20 |
| 23 | Vayne | +0.76 | +1.00 | +1.00 | +1.00 | −0.07 | – | −0.10 |
| 24 | Ivern | +0.76 | +1.00 | +1.00 | +1.00 | −0.13 | +0.90 | −0.24 |
| 25 | Diana | +0.76 | +1.00 | +1.00 | +1.00 | +0.02 | +0.53 | −0.01 |
| 26 | Ashe | +0.75 | +1.00 | +1.00 | +1.00 | −0.06 | – | −0.25 |
| 27 | Tristana | +0.75 | +1.00 | +1.00 | +1.00 | −0.08 | – | −0.28 |
| 28 | Maokai | +0.69 | +1.00 | +1.00 | +0.62 | −0.16 | +1.00 | −0.13 |
| 29 | Singed | +0.69 | +1.00 | +1.00 | +1.00 | −0.11 | +0.03 | −0.01 |
| 30 | Sett | +0.66 | +0.46 | +1.00 | +1.00 | −0.08 | +1.00 | +0.03 |
| 31 | Zac | +0.65 | +0.71 | +1.00 | +0.84 | −0.19 | +0.97 | −0.28 |
| 32 | Fizz | +0.60 | +1.00 | +1.00 | +0.00 | −0.11 | +1.00 | +0.42 |
| 33 | Graves | +0.60 | +1.00 | +1.00 | +0.00 | +0.06 | +1.00 | −0.20 |
| 34 | Anivia | +0.60 | +0.40 | +1.00 | +1.00 | −0.08 | – | −0.01 |
| 35 | Varus | +0.54 | +1.00 | +1.00 | +0.00 | −0.04 | – | −0.15 |
| 36 | Yunara | +0.49 | +0.90 | +0.95 | +0.00 | −0.03 | – | −0.27 |
| 37 | Renekton | +0.48 | +1.00 | +0.16 | +0.49 | −0.08 | +1.00 | +0.08 |
| 38 | Tahm Kench | +0.45 | +0.37 | +0.41 | +0.78 | +0.10 | +0.94 | −0.23 |
| 39 | Xin Zhao | +0.45 | +0.35 | +1.00 | +0.91 | −0.17 | −0.40 | −0.14 |
| 40 | Sejuani | +0.42 | −0.49 | +1.00 | +1.00 | −0.10 | +1.00 | +0.15 |
| 41 | Rek'Sai | +0.39 | +0.56 | +0.61 | +0.58 | −0.11 | −0.02 | −0.05 |
| 42 | Darius | +0.38 | +1.00 | +1.00 | −0.30 | −0.13 | −0.28 | −0.17 |
| 43 | Caitlyn | +0.34 | +1.00 | +1.00 | −1.00 | +0.14 | – | −0.24 |
| 44 | Poppy | +0.30 | −1.00 | +1.00 | +1.00 | −0.06 | +1.00 | +0.16 |
| 45 | Tryndamere | +0.28 | +1.00 | −1.00 | +1.00 | −0.17 | +1.00 | +0.02 |
| 46 | Corki | +0.24 | −0.15 | +1.00 | +0.01 | +0.04 | – | −0.10 |
| 47 | Vel'Koz | +0.24 | +1.00 | +1.00 | −1.00 | +0.23 | −1.00 | +0.06 |
| 48 | Shen | +0.23 | +1.00 | −0.07 | −0.04 | −0.04 | +0.03 | +0.13 |
| 49 | Braum | +0.22 | +0.06 | +0.47 | +0.34 | −0.03 | +0.25 | −0.07 |
| 50 | Senna | +0.14 | +0.39 | +1.00 | −1.00 | −0.06 | – | −0.30 |
| 51 | K'Sante | +0.13 | +1.00 | −1.00 | +1.00 | −0.01 | −1.00 | +0.66 |
| 52 | Alistar | +0.10 | +1.00 | −1.00 | +1.00 | −0.04 | −1.00 | +0.09 |
| 53 | Nocturne | +0.08 | −1.00 | +1.00 | +0.00 | −0.15 | +1.00 | +0.02 |
| 54 | Riven | +0.07 | +1.00 | −1.00 | +1.00 | −0.22 | −1.00 | +0.07 |
| 55 | Jhin | +0.07 | −0.12 | −0.06 | +0.53 | +0.04 | – | −0.15 |
| 56 | Taric | +0.06 | +0.20 | +0.01 | +0.07 | −0.01 | +0.01 | −0.01 |
| 57 | Nunu & Willump | +0.05 | +0.03 | +0.10 | +0.02 | +0.11 | +0.01 | −0.09 |
| 58 | Fiddlesticks | +0.04 | +0.14 | +0.15 | −0.07 | −0.02 | −0.04 | −0.31 |
| 59 | Swain | +0.02 | −0.13 | +0.05 | +0.40 | −0.02 | −0.21 | −0.26 |
| 60 | Leona | +0.02 | +0.33 | +0.49 | −0.53 | −0.07 | −0.61 | −0.14 |
| 61 | Zeri | −0.01 | −1.00 | +1.00 | +0.00 | −0.01 | – | −0.21 |
| 62 | Urgot | −0.02 | −0.03 | −0.02 | −0.01 | −0.03 | −0.08 | +0.08 |
| 63 | Rakan | −0.06 | −0.79 | +1.00 | +0.00 | −0.08 | −1.00 | +0.00 |
| 64 | Rammus | −0.10 | +1.00 | −0.94 | −1.00 | −0.14 | +1.00 | +0.21 |
| 65 | Lillia | −0.10 | −0.93 | +1.00 | +0.00 | −0.09 | −1.00 | −0.01 |
| 66 | Kled | −0.12 | +1.00 | −1.00 | +0.00 | −0.19 | −1.00 | +0.21 |
| 67 | Ornn | −0.12 | −0.18 | −0.17 | −0.04 | −0.06 | −0.17 | −0.02 |
| 68 | Karthus | −0.15 | −0.24 | −0.18 | −0.09 | −0.05 | −0.19 | −0.08 |
| 69 | Zaahen | −0.16 | −1.00 | +0.03 | +0.00 | −0.23 | +1.00 | +0.29 |
| 70 | Zyra | −0.19 | +0.04 | +0.11 | −1.00 | −0.00 | – | −0.18 |
| 71 | Sion | −0.23 | −0.06 | −0.33 | −1.00 | −0.13 | +0.83 | +0.03 |
| 72 | Irelia | −0.24 | −0.96 | +1.00 | −0.93 | −0.00 | −0.66 | +0.01 |
| 73 | Twitch | −0.26 | −1.00 | +1.00 | −1.00 | −0.17 | – | −0.24 |
| 74 | Master Yi | −0.27 | −1.00 | +1.00 | −1.00 | −0.10 | −1.00 | +0.81 |
| 75 | Ezreal | −0.32 | −0.23 | −0.26 | −0.78 | −0.01 | – | −0.10 |
| 76 | Akshan | −0.32 | +1.00 | −1.00 | −1.00 | −0.14 | −1.00 | −0.05 |
| 77 | Akali | −0.32 | −0.18 | −0.97 | −0.01 | −0.07 | −0.19 | −0.14 |
| 78 | Heimerdinger | −0.33 | −1.00 | −1.00 | +1.00 | +0.09 | – | −0.16 |
| 79 | Shyvana | −0.33 | −1.00 | +1.00 | −1.00 | −0.19 | −1.00 | −0.10 |
| 80 | Wukong | −0.38 | +0.00 | −1.00 | +0.00 | −0.23 | −1.00 | +0.12 |
| 81 | Vladimir | −0.39 | −1.00 | −0.01 | −0.04 | −0.16 | −1.00 | −0.03 |
| 82 | Briar | −0.39 | −1.00 | −1.00 | +1.00 | +0.02 | −1.00 | +0.12 |
| 83 | Jayce | −0.41 | −0.01 | −0.68 | −0.65 | −0.04 | −1.00 | +0.02 |
| 84 | Udyr | −0.42 | −1.00 | −1.00 | +1.00 | −0.14 | −1.00 | −0.06 |
| 85 | Kalista | −0.48 | −0.03 | −0.59 | −1.00 | −0.11 | −1.00 | −0.19 |
| 86 | Garen | −0.49 | −0.74 | −0.49 | −0.35 | −0.07 | −1.00 | −0.13 |
| 87 | Gnar | −0.51 | −1.00 | −1.00 | +0.44 | −0.06 | −0.84 | −0.10 |
| 88 | Hwei | −0.53 | −0.90 | −0.58 | −0.49 | −0.03 | – | −0.10 |
| 89 | Rumble | −0.54 | −0.94 | −0.51 | −0.31 | −0.12 | −0.90 | −0.12 |
| 90 | Zoe | −0.54 | −0.94 | −0.33 | −0.77 | −0.05 | – | −0.14 |
| 91 | Gwen | −0.57 | −1.00 | −0.12 | −1.00 | −0.28 | −0.36 | −0.24 |
| 92 | Olaf | −0.59 | −1.00 | −1.00 | +0.00 | −0.06 | −1.00 | +0.48 |
| 93 | Illaoi | −0.63 | −0.82 | −0.70 | −0.84 | −0.09 | −0.56 | −0.15 |
| 94 | Yone | −0.64 | −1.00 | −0.24 | −1.00 | −0.14 | −1.00 | −0.22 |
| 95 | Bel'Veth | −0.64 | −1.00 | −1.00 | −0.03 | −0.16 | −1.00 | −0.22 |
| 96 | Mordekaiser | −0.64 | −1.00 | −0.67 | −0.54 | −0.14 | −1.00 | +0.05 |
| 97 | Brand | −0.68 | −1.00 | −0.59 | −1.00 | −0.05 | – | −0.18 |
| 98 | Nautilus | −0.73 | −1.00 | −0.89 | −0.75 | −0.03 | −1.00 | −0.07 |
| 99 | Lulu | −0.75 | −0.95 | −0.98 | −0.90 | −0.01 | – | −0.20 |
| 100 | Ziggs | −0.77 | −1.00 | −1.00 | −1.00 | +0.09 | – | −0.22 |
| 101 | Syndra | −0.78 | −1.00 | −1.00 | −1.00 | +0.04 | – | −0.07 |
| 102 | Elise | −0.78 | −1.00 | −1.00 | −0.88 | −0.12 | – | −0.12 |
| 103 | Karma | −0.78 | −1.00 | −0.91 | −1.00 | −0.02 | −1.00 | −0.08 |
| 104 | Vex | −0.79 | −1.00 | −1.00 | −1.00 | −0.06 | – | +0.01 |
| 105 | Evelynn | −0.79 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | −0.01 |
| 106 | Ahri | −0.79 | −1.00 | −1.00 | −1.00 | −0.13 | – | +0.15 |
| 107 | Jarvan IV | −0.79 | −1.00 | −1.00 | −1.00 | −0.05 | −1.00 | +0.34 |
| 108 | Rell | −0.79 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | −0.04 |
| 109 | Lissandra | −0.79 | −1.00 | −1.00 | −1.00 | −0.09 | – | +0.01 |
| 110 | Amumu | −0.79 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | +0.07 |
| 111 | Soraka | −0.79 | −1.00 | −1.00 | −1.00 | −0.04 | – | −0.18 |
| 112 | Veigar | −0.79 | −1.00 | −1.00 | −1.00 | −0.04 | – | −0.19 |
| 113 | Zed | −0.79 | −1.00 | −1.00 | −1.00 | −0.14 | −1.00 | +0.54 |
| 114 | Lux | −0.79 | −1.00 | −1.00 | −1.00 | −0.03 | – | −0.22 |
| 115 | Aurora | −0.80 | −1.00 | −1.00 | −1.00 | −0.04 | – | −0.19 |
| 116 | Cassiopeia | −0.80 | −1.00 | −1.00 | −1.00 | −0.04 | – | −0.20 |
| 117 | Mel | −0.80 | −1.00 | −1.00 | −1.00 | −0.05 | – | −0.18 |
| 118 | Samira | −0.80 | −1.00 | −1.00 | −0.87 | −0.10 | −1.00 | −0.18 |
| 119 | Kennen | −0.80 | −1.00 | −1.00 | −1.00 | −0.18 | – | +0.17 |
| 120 | Blitzcrank | −0.80 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | +0.12 |
| 121 | Zilean | −0.80 | −1.00 | −1.00 | −1.00 | −0.05 | – | −0.25 |
| 122 | Milio | −0.80 | −1.00 | −1.00 | −1.00 | +0.11 | −1.00 | −0.32 |
| 123 | Sona | −0.80 | −1.00 | −1.00 | −1.00 | −0.07 | – | −0.19 |
| 124 | Taliyah | −0.80 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.15 |
| 125 | Draven | −0.80 | −1.00 | −1.00 | −1.00 | −0.06 | – | −0.26 |
| 126 | Malphite | −0.80 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | +0.17 |
| 127 | Nami | −0.80 | −1.00 | −1.00 | −1.00 | −0.08 | – | −0.19 |
| 128 | Neeko | −0.80 | −1.00 | −1.00 | −1.00 | −0.11 | – | −0.15 |
| 129 | Ryze | −0.80 | −1.00 | −1.00 | −1.00 | −0.09 | – | −0.22 |
| 130 | Malzahar | −0.80 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | −0.01 |
| 131 | Kha'Zix | −0.81 | −1.00 | −1.00 | −1.00 | −0.10 | −1.00 | +0.19 |
| 132 | Janna | −0.81 | −1.00 | −1.00 | −1.00 | −0.10 | – | −0.22 |
| 133 | Ambessa | −0.81 | −1.00 | −1.00 | −1.00 | −0.14 | −1.00 | +0.25 |
| 134 | Morgana | −0.81 | −1.00 | −1.00 | −1.00 | −0.05 | −1.00 | −0.04 |
| 135 | Vi | −0.81 | −1.00 | −1.00 | −1.00 | −0.09 | −1.00 | +0.06 |
| 136 | Teemo | −0.81 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | −0.17 |
| 137 | Orianna | −0.81 | −1.00 | −1.00 | −1.00 | −0.02 | −1.00 | −0.24 |
| 138 | Twisted Fate | −0.82 | −1.00 | −1.00 | −1.00 | −0.05 | −1.00 | −0.19 |
| 139 | Renata Glasc | −0.82 | −1.00 | −1.00 | −1.00 | −0.12 | – | −0.33 |
| 140 | Xayah | −0.82 | −1.00 | −1.00 | −1.00 | −0.14 | −1.00 | +0.10 |
| 141 | Xerath | −0.82 | −1.00 | −1.00 | −1.00 | −0.05 | −1.00 | −0.19 |
| 142 | Lucian | −0.82 | −1.00 | −1.00 | −1.00 | −0.13 | −1.00 | +0.06 |
| 143 | Naafiri | −0.82 | −1.00 | −1.00 | −1.00 | −0.06 | −1.00 | −0.16 |
| 144 | Smolder | −0.82 | −1.00 | −1.00 | −1.00 | −0.18 | – | −0.20 |
| 145 | Katarina | −0.82 | −1.00 | −1.00 | −1.00 | −0.09 | −1.00 | −0.15 |
| 146 | Shaco | −0.82 | −1.00 | −1.00 | −1.00 | −0.09 | −1.00 | −0.15 |
| 147 | Cho'Gath | −0.82 | −1.00 | −1.00 | −1.00 | −0.09 | −1.00 | −0.16 |
| 148 | Nidalee | −0.82 | −1.00 | −1.00 | −1.00 | −0.08 | −1.00 | −0.20 |
| 149 | Viktor | −0.82 | −1.00 | −1.00 | −1.00 | −0.08 | −1.00 | −0.21 |
| 150 | Locke | −0.82 | −1.00 | −1.00 | −1.00 | −0.16 | −1.00 | +0.01 |
| 151 | LeBlanc | −0.82 | −1.00 | −1.00 | −1.00 | −0.09 | −1.00 | −0.18 |
| 152 | Thresh | −0.82 | −1.00 | −1.00 | −1.00 | −0.11 | −1.00 | −0.16 |
| 153 | Qiyana | −0.83 | −1.00 | −1.00 | −1.00 | −0.17 | −1.00 | +0.00 |
| 154 | Sivir | −0.83 | −1.00 | −1.00 | −1.00 | −0.09 | −1.00 | −0.25 |
| 155 | Warwick | −0.83 | −1.00 | −1.00 | −1.00 | −0.20 | −1.00 | +0.08 |
| 156 | Kindred | −0.83 | −1.00 | −1.00 | −1.00 | −0.09 | −1.00 | −0.25 |
| 157 | Kayn | −0.83 | −1.00 | −1.00 | −1.00 | −0.14 | −1.00 | −0.11 |
| 158 | Quinn | −0.83 | −1.00 | −1.00 | −1.00 | −0.10 | −1.00 | −0.23 |
| 159 | Pantheon | −0.83 | −1.00 | −1.00 | −1.00 | −0.14 | −1.00 | −0.13 |
| 160 | Viego | −0.83 | −1.00 | −1.00 | −1.00 | −0.13 | −1.00 | −0.18 |
| 161 | Talon | −0.83 | −1.00 | −1.00 | −1.00 | −0.15 | −1.00 | −0.17 |
| 162 | Skarner | −0.83 | −1.00 | −1.00 | −1.00 | −0.14 | −1.00 | −0.21 |
| 163 | Seraphine | −0.83 | −1.00 | −1.00 | −1.00 | −0.17 | −1.00 | −0.18 |
| 164 | Volibear | −0.83 | −1.00 | −1.00 | −1.00 | −0.17 | −1.00 | −0.17 |
| 165 | Nilah | −0.84 | −1.00 | −1.00 | −1.00 | −0.15 | −1.00 | −0.25 |
| 166 | Kai'Sa | −0.84 | −1.00 | −1.00 | −1.00 | −0.13 | −1.00 | −0.30 |
| 167 | Hecarim | −0.84 | −1.00 | −1.00 | −1.00 | −0.22 | −1.00 | −0.09 |
| 168 | Pyke | −0.84 | −1.00 | −1.00 | −1.00 | −0.18 | −1.00 | −0.20 |
| 169 | Ekko | −0.84 | −1.00 | −1.00 | −1.00 | −0.17 | −1.00 | −0.31 |
| 170 | Yuumi | −0.84 | −1.00 | −1.00 | −1.00 | −0.12 | −1.00 | −0.48 |
| 171 | Bard | −0.85 | −1.00 | −1.00 | −1.00 | −0.25 | −1.00 | −0.21 |
| 172 | Aatrox | −0.85 | −1.00 | −1.00 | −1.00 | −0.21 | −1.00 | −0.41 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Annie's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Annie's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Annie` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Fizz (net +0.85)

- **0.55** untargetable: Playful makes Fizz untargetable, dodging Annie's Pyromania. Untargetable for 0.75 s, timed to Pyromania. (Fizz E Playful → Annie I Pyromania)
- **0.55** untargetable: Playful makes Fizz untargetable, dodging Annie's Summon: Tibbers. Untargetable for 0.75 s; Summon: Tibbers takes 0.25 s to land, enough to react. (Fizz E Playful → Annie R Summon: Tibbers)
- **0.39** untargetable: Playful makes Fizz untargetable, dodging Annie's Disintegrate. Untargetable for 0.75 s; Disintegrate takes 0.7 s to land, enough to react. (Fizz E Playful → Annie Q Disintegrate)
- Watch out: Annie's basic attacks reach 450 units farther than Fizz's (625 vs 175 attack range).

#### 2. Maokai (net +0.73)

- **0.55** untargetable: Twisted Advance makes Maokai untargetable, dodging Annie's Pyromania. Untargetable for 1.4 s, timed to Pyromania. (Maokai W Twisted Advance → Annie I Pyromania)
- **0.55** untargetable: Twisted Advance makes Maokai untargetable, dodging Annie's Summon: Tibbers. Untargetable for 1.4 s; Summon: Tibbers takes 0.25 s to land, enough to react. (Maokai W Twisted Advance → Annie R Summon: Tibbers)
- **0.35** untargetable: Twisted Advance makes Maokai untargetable, dodging Annie's Disintegrate. Untargetable for 1.4 s; Disintegrate takes 0.7 s to land, enough to react. (Maokai W Twisted Advance → Annie Q Disintegrate)
- Watch out: Annie's basic attacks reach 500 units farther than Maokai's (625 vs 125 attack range).

#### 3. Lissandra (net +0.73)

- **0.55** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Annie's Summon: Tibbers. Untargetable for 2.5 s, long enough to use ahead of Summon: Tibbers. (Lissandra R Frozen Tomb → Annie R Summon: Tibbers)
- **0.26** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Annie's Pyromania. Untargetable for 2.5 s, long enough to use ahead of Pyromania. (Lissandra R Frozen Tomb → Annie I Pyromania)
- **0.24** untargetable: Frozen Tomb makes Lissandra untargetable, dodging Annie's Disintegrate. Untargetable for 2.5 s, long enough to use ahead of Disintegrate. (Lissandra R Frozen Tomb → Annie Q Disintegrate)
- Watch out: Annie's basic attacks reach 75 units farther than Lissandra's (625 vs 550 attack range).

#### 4. Aurora (net +0.73)

- **0.55** untargetable: Between Worlds makes Aurora untargetable, dodging Annie's Summon: Tibbers. Untargetable for 0.4 s; Summon: Tibbers takes 0.25 s to land, enough to react. Does not destroy inbound projectiles. (Aurora R Between Worlds → Annie R Summon: Tibbers)
- **0.25** untargetable: Between Worlds makes Aurora untargetable, dodging Annie's Pyromania. Untargetable for 0.4 s, timed to Pyromania. Does not destroy inbound projectiles. (Aurora R Between Worlds → Annie I Pyromania)
- **0.23** untargetable: Between Worlds makes Aurora untargetable, dodging Annie's Disintegrate. Untargetable for 0.4 s; Disintegrate takes 0.7 s to land, enough to react. Does not destroy inbound projectiles. (Aurora R Between Worlds → Annie Q Disintegrate)
- Watch out: Annie's basic attacks reach 75 units farther than Aurora's (625 vs 550 attack range).

#### 5. Kayle (net +0.72)

- **0.55** invulnerable: Divine Judgment makes Kayle invulnerable to Annie's Summon: Tibbers. Invulnerable for 2.5 s, long enough to use ahead of Summon: Tibbers. (Kayle R Divine Judgment → Annie R Summon: Tibbers)
- **0.24** invulnerable: Divine Judgment makes Kayle invulnerable to Annie's Disintegrate. Invulnerable for 2.5 s, long enough to use ahead of Disintegrate. (Kayle R Divine Judgment → Annie Q Disintegrate)
- **0.21** invulnerable: Divine Judgment makes Kayle invulnerable to Annie's Molten Shield. Invulnerable for 2.5 s, long enough to use ahead of Molten Shield. (Kayle R Divine Judgment → Annie E Molten Shield)

#### 6. Fiora (net +0.70)

- **0.55** parry: Riposte parries Annie's Summon: Tibbers. Parry for 0.75 s; Summon: Tibbers takes 0.25 s to land, enough to react. (Fiora W Riposte → Annie R Summon: Tibbers)
- **0.53** parry: Riposte parries Annie's Pyromania and stuns back. Parry for 0.75 s, timed to Pyromania. Negating Pyromania's immobilizing effect turns Riposte's slow into a stun (2 s). (Fiora W Riposte → Annie I Pyromania)
- **0.30** parry: Riposte parries Annie's Disintegrate. Parry for 0.75 s; Disintegrate takes 0.7 s to land, enough to react. (Fiora W Riposte → Annie Q Disintegrate)
- Watch out: Annie's basic attacks reach 475 units farther than Fiora's (625 vs 150 attack range).

#### 7. Bard (net +0.70)

- **0.55** untargetable: Tempered Fate makes Bard untargetable, dodging Annie's Summon: Tibbers. Untargetable for 2.5 s, long enough to use ahead of Summon: Tibbers. (Bard R Tempered Fate → Annie R Summon: Tibbers)
- **0.26** untargetable: Tempered Fate makes Bard untargetable, dodging Annie's Pyromania. Untargetable for 2.5 s, long enough to use ahead of Pyromania. (Bard R Tempered Fate → Annie I Pyromania)
- **0.24** untargetable: Tempered Fate makes Bard untargetable, dodging Annie's Disintegrate. Untargetable for 2.5 s, long enough to use ahead of Disintegrate. (Bard R Tempered Fate → Annie Q Disintegrate)
- Watch out: Annie's basic attacks reach 125 units farther than Bard's (625 vs 500 attack range).

#### 8. Sivir (net +0.68)

- **0.55** spell shield: Spell Shield's spell shield blocks Annie's Summon: Tibbers. Spell shield for 1.5 s, long enough to use ahead of Summon: Tibbers. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Annie R Summon: Tibbers)
- **0.40** spell shield: Spell Shield's spell shield blocks Annie's Pyromania. Spell shield for 1.5 s, long enough to use ahead of Pyromania. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Annie I Pyromania)
- **0.29** spell shield: Spell Shield's spell shield blocks Annie's Disintegrate. Spell shield for 1.5 s, long enough to use ahead of Disintegrate. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Annie Q Disintegrate)
- Watch out: Annie's basic attacks reach 125 units farther than Sivir's (625 vs 500 attack range).

#### 9. Nocturne (net +0.66)

- **0.55** spell shield: Shroud of Darkness's spell shield blocks Annie's Summon: Tibbers. Spell shield for 1.5 s, long enough to use ahead of Summon: Tibbers. A spell shield blocks only the first enemy ability that reaches it. (Nocturne W Shroud of Darkness → Annie R Summon: Tibbers)
- **0.50** spell shield: Shroud of Darkness's spell shield blocks Annie's Pyromania. Spell shield for 1.5 s, long enough to use ahead of Pyromania. A spell shield blocks only the first enemy ability that reaches it. (Nocturne W Shroud of Darkness → Annie I Pyromania)
- **0.33** spell shield: Shroud of Darkness's spell shield blocks Annie's Disintegrate. Spell shield for 1.5 s, long enough to use ahead of Disintegrate. A spell shield blocks only the first enemy ability that reaches it. (Nocturne W Shroud of Darkness → Annie Q Disintegrate)
- Watch out: Annie's basic attacks reach 500 units farther than Nocturne's (625 vs 125 attack range).

#### 10. Xayah (net +0.65)

- **0.55** untargetable: Featherstorm makes Xayah untargetable, dodging Annie's Summon: Tibbers. Untargetable for 1.5 s, long enough to use ahead of Summon: Tibbers. (Xayah R Featherstorm → Annie R Summon: Tibbers)
- **0.25** untargetable: Featherstorm makes Xayah untargetable, dodging Annie's Pyromania. Untargetable for 1.5 s, long enough to use ahead of Pyromania. (Xayah R Featherstorm → Annie I Pyromania)
- **0.23** untargetable: Featherstorm makes Xayah untargetable, dodging Annie's Disintegrate. Untargetable for 1.5 s, long enough to use ahead of Disintegrate. (Xayah R Featherstorm → Annie Q Disintegrate)
- Watch out: Annie's basic attacks reach 100 units farther than Xayah's (625 vs 525 attack range).

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Fizz | +0.85 | 0.96 | 0.11 |  |
| 2 | Maokai | +0.73 | 0.95 | 0.22 |  |
| 3 | Lissandra | +0.73 | 0.77 | 0.04 |  |
| 4 | Aurora | +0.73 | 0.75 | 0.02 |  |
| 5 | Kayle | +0.72 | 0.72 | 0.00 |  |
| 6 | Fiora | +0.70 | 0.92 | 0.22 |  |
| 7 | Bard | +0.70 | 0.77 | 0.07 |  |
| 8 | Sivir | +0.68 | 0.82 | 0.14 |  |
| 9 | Nocturne | +0.66 | 0.88 | 0.22 |  |
| 10 | Xayah | +0.65 | 0.76 | 0.11 |  |
| 11 | Camille | +0.64 | 0.75 | 0.11 |  |
| 12 | Gwen | +0.63 | 0.85 | 0.22 |  |
| 13 | Vladimir | +0.62 | 0.89 | 0.27 |  |
| 14 | Rek'Sai | +0.62 | 0.77 | 0.15 |  |
| 15 | Evelynn | +0.61 | 0.76 | 0.15 |  |
| 16 | Shaco | +0.61 | 0.76 | 0.15 |  |
| 17 | Zed | +0.60 | 0.75 | 0.15 |  |
| 18 | Xin Zhao | +0.50 | 0.72 | 0.22 |  |
| 19 | Yuumi | +0.48 | 1.00 | 0.52 |  |
| 20 | Master Yi | +0.40 | 0.85 | 0.45 |  |
| 21 | Braum | +0.33 | 0.55 | 0.22 |  |
| 22 | Udyr | +0.33 | 0.55 | 0.22 |  |
| 23 | Samira | +0.33 | 0.38 | 0.05 |  |
| 24 | Mel | +0.28 | 0.36 | 0.08 |  |
| 25 | Yasuo | +0.27 | 0.42 | 0.15 |  |
| 26 | Morgana | +0.24 | 0.43 | 0.19 |  |
| 27 | Milio | +0.17 | 0.28 | 0.11 |  |
| 28 | Kayn | +0.16 | 0.76 | 0.60 |  |
| 29 | Kalista | +0.16 | 0.20 | 0.04 |  |
| 30 | Teemo | +0.15 | 0.29 | 0.14 |  |
| 31 | Kled | +0.15 | 0.25 | 0.10 |  |
| 32 | Pantheon | +0.14 | 0.79 | 0.65 |  |
| 33 | Tristana | +0.14 | 0.14 | 0.00 |  |
| 34 | Lulu | +0.13 | 0.21 | 0.08 |  |
| 35 | Zaahen | +0.11 | 0.26 | 0.15 |  |
| 36 | Jax | +0.01 | 0.23 | 0.22 |  |
| 37 | Rengar | 0.00 | 0.44 | 0.44 |  |
| 38 | Anivia | 0.00 | 0.00 | 0.00 |  |
| 39 | Ashe | 0.00 | 0.00 | 0.00 |  |
| 40 | Senna | 0.00 | 0.00 | 0.00 |  |
| 41 | Yunara | 0.00 | 0.00 | 0.00 |  |
| 42 | Zyra | 0.00 | 0.00 | 0.00 |  |
| 43 | Alistar | -0.01 | 0.21 | 0.22 |  |
| 44 | Nilah | -0.02 | 0.20 | 0.22 |  |
| 45 | Elise | -0.03 | 0.00 | 0.03 |  |
| 46 | Ahri | -0.04 | 0.00 | 0.04 |  |
| 47 | Azir | -0.04 | 0.00 | 0.04 |  |
| 48 | Corki | -0.04 | 0.00 | 0.04 |  |
| 49 | Ezreal | -0.04 | 0.00 | 0.04 |  |
| 50 | Gnar | -0.04 | 0.00 | 0.04 |  |
| 51 | Neeko | -0.04 | 0.00 | 0.04 |  |
| 52 | Vayne | -0.04 | 0.00 | 0.04 |  |
| 53 | Vex | -0.04 | 0.00 | 0.04 |  |
| 54 | Zeri | -0.04 | 0.00 | 0.04 |  |
| 55 | Ziggs | -0.04 | 0.00 | 0.04 |  |
| 56 | Zoe | -0.04 | 0.00 | 0.04 |  |
| 57 | Kai'Sa | -0.05 | 0.00 | 0.05 |  |
| 58 | LeBlanc | -0.05 | 0.00 | 0.05 |  |
| 59 | Nidalee | -0.05 | 0.00 | 0.05 |  |
| 60 | Thresh | -0.06 | 0.00 | 0.06 |  |
| 61 | Graves | -0.07 | 0.00 | 0.07 |  |
| 62 | Jayce | -0.07 | 0.00 | 0.07 |  |
| 63 | Kindred | -0.07 | 0.00 | 0.07 |  |
| 64 | Gangplank | -0.08 | 0.36 | 0.44 |  |
| 65 | Malphite | -0.08 | 0.14 | 0.22 |  |
| 66 | Aphelios | -0.08 | 0.00 | 0.08 |  |
| 67 | Brand | -0.08 | 0.00 | 0.08 |  |
| 68 | Cassiopeia | -0.08 | 0.00 | 0.08 |  |
| 69 | Draven | -0.08 | 0.00 | 0.08 |  |
| 70 | Heimerdinger | -0.08 | 0.00 | 0.08 |  |
| 71 | Hwei | -0.08 | 0.00 | 0.08 |  |
| 72 | Kennen | -0.08 | 0.00 | 0.08 |  |
| 73 | Lux | -0.08 | 0.00 | 0.08 |  |
| 74 | Nami | -0.08 | 0.00 | 0.08 |  |
| 75 | Renata Glasc | -0.08 | 0.00 | 0.08 |  |
| 76 | Smolder | -0.08 | 0.00 | 0.08 |  |
| 77 | Sona | -0.08 | 0.00 | 0.08 |  |
| 78 | Soraka | -0.08 | 0.00 | 0.08 |  |
| 79 | Syndra | -0.08 | 0.00 | 0.08 |  |
| 80 | Twitch | -0.08 | 0.00 | 0.08 |  |
| 81 | Veigar | -0.08 | 0.00 | 0.08 |  |
| 82 | Zilean | -0.08 | 0.00 | 0.08 |  |
| 83 | Briar | -0.11 | 0.00 | 0.11 |  |
| 84 | Jarvan IV | -0.11 | 0.00 | 0.11 |  |
| 85 | Jinx | -0.11 | 0.00 | 0.11 |  |
| 86 | Karma | -0.11 | 0.00 | 0.11 |  |
| 87 | K'Sante | -0.11 | 0.00 | 0.11 |  |
| 88 | Orianna | -0.11 | 0.00 | 0.11 |  |
| 89 | Seraphine | -0.11 | 0.00 | 0.11 |  |
| 90 | Swain | -0.11 | 0.00 | 0.11 |  |
| 91 | Sylas | -0.11 | 0.00 | 0.11 |  |
| 92 | Varus | -0.11 | 0.00 | 0.11 |  |
| 93 | Viktor | -0.11 | 0.00 | 0.11 |  |
| 94 | Yone | -0.11 | 0.00 | 0.11 |  |
| 95 | Aurelion Sol | -0.12 | 0.00 | 0.12 |  |
| 96 | Rakan | -0.12 | 0.00 | 0.12 |  |
| 97 | Kog'Maw | -0.14 | 0.00 | 0.14 |  |
| 98 | Akali | -0.15 | 0.00 | 0.15 |  |
| 99 | Ambessa | -0.15 | 0.00 | 0.15 |  |
| 100 | Bel'Veth | -0.15 | 0.00 | 0.15 |  |
| 101 | Ekko | -0.15 | 0.00 | 0.15 |  |
| 102 | Hecarim | -0.15 | 0.00 | 0.15 |  |
| 103 | Lee Sin | -0.15 | 0.00 | 0.15 |  |
| 104 | Wukong | -0.15 | 0.00 | 0.15 |  |
| 105 | Ornn | -0.15 | 0.00 | 0.15 |  |
| 106 | Qiyana | -0.15 | 0.00 | 0.15 |  |
| 107 | Rell | -0.15 | 0.00 | 0.15 |  |
| 108 | Riven | -0.15 | 0.00 | 0.15 |  |
| 109 | Talon | -0.15 | 0.00 | 0.15 |  |
| 110 | Urgot | -0.15 | 0.00 | 0.15 |  |
| 111 | Volibear | -0.15 | 0.00 | 0.15 |  |
| 112 | Lillia | -0.16 | 0.00 | 0.16 |  |
| 113 | Olaf | -0.18 | 0.26 | 0.44 |  |
| 114 | Nasus | -0.22 | 0.22 | 0.44 |  |
| 115 | Aatrox | -0.22 | 0.00 | 0.22 |  |
| 116 | Amumu | -0.22 | 0.00 | 0.22 |  |
| 117 | Diana | -0.22 | 0.00 | 0.22 |  |
| 118 | Illaoi | -0.22 | 0.00 | 0.22 |  |
| 119 | Irelia | -0.22 | 0.00 | 0.22 |  |
| 120 | Kassadin | -0.22 | 0.00 | 0.22 |  |
| 121 | Kha'Zix | -0.22 | 0.00 | 0.22 |  |
| 122 | Leona | -0.22 | 0.00 | 0.22 |  |
| 123 | Locke | -0.22 | 0.00 | 0.22 |  |
| 124 | Nautilus | -0.22 | 0.00 | 0.22 |  |
| 125 | Renekton | -0.22 | 0.00 | 0.22 |  |
| 126 | Sejuani | -0.22 | 0.00 | 0.22 |  |
| 127 | Sett | -0.22 | 0.00 | 0.22 |  |
| 128 | Shyvana | -0.22 | 0.00 | 0.22 |  |
| 129 | Tryndamere | -0.22 | 0.00 | 0.22 |  |
| 130 | Ivern | -0.23 | 0.00 | 0.23 |  |
| 131 | Quinn | -0.24 | 0.00 | 0.24 |  |
| 132 | Malzahar | -0.26 | 0.28 | 0.54 |  |
| 133 | Rammus | -0.27 | 0.22 | 0.49 |  |
| 134 | Caitlyn | -0.28 | 0.00 | 0.28 |  |
| 135 | Sion | -0.29 | 0.28 | 0.57 |  |
| 136 | Garen | -0.30 | 0.14 | 0.44 |  |
| 137 | Pyke | -0.30 | 0.00 | 0.30 |  |
| 138 | Viego | -0.33 | 0.00 | 0.33 |  |
| 139 | Akshan | -0.35 | 0.00 | 0.35 |  |
| 140 | Lucian | -0.35 | 0.00 | 0.35 |  |
| 141 | Jhin | -0.36 | 0.00 | 0.36 |  |
| 142 | Miss Fortune | -0.36 | 0.00 | 0.36 |  |
| 143 | Shen | -0.38 | 0.22 | 0.60 |  |
| 144 | Gragas | -0.38 | 0.00 | 0.38 |  |
| 145 | Mordekaiser | -0.39 | 0.05 | 0.44 |  |
| 146 | Ryze | -0.39 | 0.00 | 0.39 |  |
| 147 | Vel'Koz | -0.39 | 0.00 | 0.39 |  |
| 148 | Twisted Fate | -0.40 | 0.00 | 0.40 |  |
| 149 | Poppy | -0.42 | 0.00 | 0.42 |  |
| 150 | Xerath | -0.43 | 0.00 | 0.43 |  |
| 151 | Blitzcrank | -0.44 | 0.00 | 0.44 |  |
| 152 | Cho'Gath | -0.44 | 0.00 | 0.44 |  |
| 153 | Darius | -0.44 | 0.00 | 0.44 |  |
| 154 | Dr. Mundo | -0.44 | 0.00 | 0.44 |  |
| 155 | Rumble | -0.44 | 0.00 | 0.44 |  |
| 156 | Singed | -0.44 | 0.00 | 0.44 |  |
| 157 | Skarner | -0.44 | 0.00 | 0.44 |  |
| 158 | Taric | -0.44 | 0.00 | 0.44 |  |
| 159 | Trundle | -0.44 | 0.00 | 0.44 |  |
| 160 | Yorick | -0.44 | 0.00 | 0.44 |  |
| 161 | Karthus | -0.47 | 0.00 | 0.47 |  |
| 162 | Janna | -0.48 | 0.00 | 0.48 |  |
| 163 | Fiddlesticks | -0.50 | 0.00 | 0.50 |  |
| 164 | Katarina | -0.50 | 0.00 | 0.50 |  |
| 165 | Warwick | -0.53 | 0.27 | 0.80 |  |
| 166 | Taliyah | -0.53 | 0.00 | 0.53 |  |
| 167 | Vi | -0.53 | 0.00 | 0.53 |  |
| 168 | Naafiri | -0.56 | 0.00 | 0.56 |  |
| 169 | Zac | -0.69 | 0.00 | 0.69 |  |
| 170 | Tahm Kench | -0.72 | 0.00 | 0.72 |  |
| 171 | Galio | -0.74 | 0.00 | 0.74 |  |
| 172 | Nunu & Willump | -0.93 | 0.00 | 0.93 |  |

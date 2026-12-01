# Counters to Heimerdinger (patch 26.21)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Heimerdinger: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Heimerdinger wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Heimerdinger --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Fiora | +0.84 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.81 |
| 2 | Trundle | +0.82 | +1.00 | +1.00 | +1.00 | −0.11 | +1.00 | +0.69 |
| 3 | Jax | +0.82 | +1.00 | +1.00 | +1.00 | +0.00 | +1.00 | +0.35 |
| 4 | Poppy | +0.82 | +1.00 | +1.00 | +1.00 | −0.00 | +1.00 | +0.35 |
| 5 | Udyr | +0.82 | +1.00 | +1.00 | +1.00 | −0.15 | +1.00 | +0.77 |
| 6 | Yorick | +0.81 | +1.00 | +1.00 | +1.00 | −0.14 | +1.00 | +0.69 |
| 7 | Dr. Mundo | +0.81 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | +0.23 |
| 8 | Sylas | +0.80 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | +0.20 |
| 9 | Gangplank | +0.80 | +1.00 | +1.00 | +1.00 | −0.01 | +1.00 | +0.07 |
| 10 | Yasuo | +0.80 | +1.00 | +1.00 | +1.00 | −0.10 | +1.00 | +0.24 |
| 11 | Caitlyn | +0.80 | +1.00 | +1.00 | +1.00 | −0.02 | +1.00 | −0.04 |
| 12 | Lee Sin | +0.79 | +1.00 | +1.00 | +1.00 | −0.04 | +1.00 | −0.02 |
| 13 | Kayle | +0.79 | +1.00 | +1.00 | +1.00 | +0.09 | – | −0.02 |
| 14 | Irelia | +0.79 | +1.00 | +1.00 | +0.97 | −0.09 | +1.00 | +0.21 |
| 15 | Zaahen | +0.79 | +1.00 | +1.00 | +1.00 | −0.21 | +1.00 | +0.39 |
| 16 | Lillia | +0.79 | +1.00 | +1.00 | +0.98 | −0.11 | +1.00 | +0.15 |
| 17 | Warwick | +0.79 | +1.00 | +1.00 | +1.00 | −0.24 | +1.00 | +0.43 |
| 18 | Volibear | +0.78 | +1.00 | +1.00 | +1.00 | −0.25 | +1.00 | +0.42 |
| 19 | Nasus | +0.78 | +1.00 | +1.00 | +1.00 | −0.14 | +1.00 | +0.08 |
| 20 | Milio | +0.77 | +1.00 | +1.00 | +1.00 | −0.03 | – | +0.01 |
| 21 | Corki | +0.77 | +1.00 | +0.95 | +0.86 | +0.04 | +1.00 | +0.04 |
| 22 | Jayce | +0.75 | +1.00 | +1.00 | +0.80 | −0.13 | +1.00 | +0.15 |
| 23 | Gnar | +0.74 | +1.00 | +1.00 | +1.00 | −0.07 | +0.42 | +0.06 |
| 24 | Mordekaiser | +0.73 | +0.93 | +1.00 | +1.00 | −0.14 | +0.53 | +0.24 |
| 25 | Graves | +0.61 | +1.00 | +0.98 | +0.20 | −0.13 | +1.00 | −0.10 |
| 26 | Renekton | +0.61 | +0.23 | +1.00 | +1.00 | −0.07 | +1.00 | +0.23 |
| 27 | Kled | +0.59 | +1.00 | +1.00 | +1.00 | −0.17 | −1.00 | +0.39 |
| 28 | Pantheon | +0.59 | +1.00 | +1.00 | +1.00 | −0.06 | −0.78 | −0.53 |
| 29 | Darius | +0.57 | +0.17 | +1.00 | +1.00 | −0.23 | +1.00 | +0.19 |
| 30 | Sett | +0.52 | +1.00 | +0.21 | +1.00 | −0.15 | +0.35 | +0.16 |
| 31 | Nocturne | +0.49 | +1.00 | +1.00 | −0.59 | −0.16 | +1.00 | +0.58 |
| 32 | Master Yi | +0.43 | +1.00 | +1.00 | −1.00 | −0.12 | +1.00 | +0.98 |
| 33 | Nilah | +0.41 | +1.00 | +1.00 | −0.99 | −0.06 | +1.00 | +0.29 |
| 34 | Shyvana | +0.41 | +1.00 | +1.00 | −1.00 | −0.16 | +1.00 | +0.59 |
| 35 | Camille | +0.40 | +1.00 | +1.00 | −1.00 | −0.11 | +1.00 | +0.42 |
| 36 | Rumble | +0.40 | +1.00 | +1.00 | −0.98 | −0.08 | +1.00 | +0.24 |
| 37 | Aphelios | +0.40 | +1.00 | +1.00 | −1.00 | +0.05 | +1.00 | −0.14 |
| 38 | Tristana | +0.39 | +1.00 | +1.00 | −1.00 | −0.12 | +1.00 | +0.12 |
| 39 | Rammus | +0.37 | +1.00 | +1.00 | −1.00 | −0.27 | +1.00 | +0.28 |
| 40 | Naafiri | +0.37 | +1.00 | −0.71 | +1.00 | −0.10 | +1.00 | +0.30 |
| 41 | Locke | +0.37 | +1.00 | +1.00 | −1.00 | −0.10 | +0.73 | +0.14 |
| 42 | Xin Zhao | +0.36 | +1.00 | +1.00 | −1.00 | −0.15 | +1.00 | −0.32 |
| 43 | Zac | +0.36 | +0.33 | +0.42 | +0.50 | −0.15 | +0.99 | −0.11 |
| 44 | Swain | +0.35 | +1.00 | +1.00 | −0.76 | −0.10 | – | −0.36 |
| 45 | Gragas | +0.35 | +0.02 | +0.90 | +1.00 | −0.04 | −0.83 | +0.16 |
| 46 | Kassadin | +0.35 | +1.00 | +1.00 | −0.86 | −0.10 | +0.14 | +0.39 |
| 47 | Sivir | +0.34 | +1.00 | +1.00 | −1.00 | −0.05 | – | +0.21 |
| 48 | Amumu | +0.33 | +0.91 | +0.90 | −0.78 | −0.12 | +0.45 | +0.16 |
| 49 | Singed | +0.33 | +0.74 | +0.00 | +1.00 | −0.12 | −0.49 | +0.18 |
| 50 | Annie | +0.33 | +1.00 | +1.00 | −1.00 | −0.09 | – | +0.16 |
| 51 | Twitch | +0.33 | +1.00 | +1.00 | −1.00 | −0.03 | – | −0.07 |
| 52 | Jhin | +0.33 | +1.00 | +1.00 | −1.00 | −0.03 | – | −0.05 |
| 53 | Kog'Maw | +0.32 | +1.00 | +1.00 | −1.00 | −0.07 | – | −0.01 |
| 54 | K'Sante | +0.32 | +1.00 | −1.00 | +1.00 | −0.19 | +1.00 | +0.91 |
| 55 | Garen | +0.29 | −0.00 | +1.00 | −0.30 | −0.07 | +1.00 | +0.20 |
| 56 | Sejuani | +0.29 | +0.62 | +0.74 | −0.79 | −0.04 | +1.00 | +0.21 |
| 57 | Malphite | +0.27 | −0.88 | +1.00 | +0.68 | −0.12 | +1.00 | +0.34 |
| 58 | Skarner | +0.26 | −0.12 | +0.04 | +1.00 | −0.14 | +1.00 | +0.11 |
| 59 | Diana | +0.23 | −0.03 | +1.00 | −0.06 | +0.05 | +0.06 | −0.29 |
| 60 | Maokai | +0.20 | +0.23 | +0.11 | +0.22 | −0.21 | +1.00 | +0.02 |
| 61 | Braum | +0.20 | −0.01 | −0.01 | +0.90 | −0.04 | +0.27 | −0.07 |
| 62 | Gwen | +0.19 | +1.00 | +1.00 | −1.00 | −0.09 | −0.99 | −0.00 |
| 63 | Briar | +0.17 | +1.00 | +1.00 | −1.00 | −0.33 | −0.80 | −0.01 |
| 64 | Galio | +0.13 | +0.21 | +0.12 | +0.09 | +0.05 | +0.15 | +0.18 |
| 65 | Tahm Kench | +0.12 | +0.19 | +0.20 | +0.21 | −0.11 | +0.09 | −0.23 |
| 66 | Anivia | +0.08 | +0.07 | +0.05 | +0.18 | −0.17 | +0.27 | +0.14 |
| 67 | Taric | +0.07 | +0.03 | +0.11 | +0.19 | −0.13 | +0.18 | +0.03 |
| 68 | Rek'Sai | +0.06 | +0.94 | −0.91 | +0.32 | −0.13 | +0.04 | +0.07 |
| 69 | Nunu & Willump | +0.00 | −0.07 | +0.09 | −0.01 | −0.06 | +0.10 | −0.04 |
| 70 | Ryze | +0.00 | −0.17 | +1.00 | −1.00 | −0.03 | – | −0.07 |
| 71 | Rakan | +0.00 | +0.33 | +1.00 | −1.00 | −0.30 | −1.00 | +0.27 |
| 72 | Olaf | −0.01 | −0.61 | +1.00 | −1.00 | −0.11 | +0.98 | +0.30 |
| 73 | Akali | −0.02 | +0.01 | +0.04 | −0.11 | −0.05 | −0.07 | +0.15 |
| 74 | Ezreal | −0.06 | +0.12 | +0.10 | −0.61 | −0.04 | +0.09 | +0.00 |
| 75 | Shen | −0.08 | −0.12 | −0.01 | −0.18 | −0.02 | −0.09 | +0.03 |
| 76 | Tryndamere | −0.10 | −1.00 | +1.00 | −1.00 | −0.13 | +1.00 | +0.41 |
| 77 | Ivern | −0.17 | −0.02 | +0.30 | −1.00 | −0.11 | – | −0.12 |
| 78 | Urgot | −0.20 | −0.14 | −0.11 | −1.00 | −0.05 | +0.84 | −0.22 |
| 79 | Vladimir | −0.21 | −0.05 | −0.01 | −0.92 | −0.09 | +0.03 | +0.00 |
| 80 | Vi | −0.23 | −0.79 | +0.61 | −1.00 | −0.13 | +0.44 | −0.25 |
| 81 | Zeri | −0.25 | −1.00 | +1.00 | −1.00 | −0.22 | – | +0.12 |
| 82 | Ornn | −0.26 | −0.21 | −0.10 | −0.74 | −0.13 | −0.16 | −0.01 |
| 83 | Alistar | −0.28 | +0.10 | −0.90 | −0.80 | −0.12 | +1.00 | −0.08 |
| 84 | Wukong | −0.29 | −1.00 | +1.00 | −1.00 | −0.29 | −0.63 | +0.33 |
| 85 | Sion | −0.30 | −0.74 | +0.59 | −1.00 | −0.17 | −0.51 | +0.29 |
| 86 | Miss Fortune | −0.30 | −1.00 | +1.00 | −1.00 | −0.01 | −1.00 | +0.04 |
| 87 | Blitzcrank | −0.34 | −0.17 | −0.27 | −1.00 | −0.05 | −0.28 | +0.03 |
| 88 | Aatrox | −0.43 | −1.00 | −0.18 | −1.00 | −0.19 | +1.00 | −0.16 |
| 89 | Cho'Gath | −0.47 | −0.84 | −0.12 | −0.89 | −0.14 | −0.24 | −0.09 |
| 90 | Rengar | −0.52 | −1.00 | −1.00 | −1.00 | +0.36 | +1.00 | +0.47 |
| 91 | Kayn | −0.54 | −0.54 | −0.73 | −0.54 | −0.34 | −0.69 | +0.18 |
| 92 | Ambessa | −0.55 | −0.85 | −0.85 | −1.00 | −0.23 | +1.00 | +0.35 |
| 93 | Karthus | −0.58 | −0.97 | −0.14 | −1.00 | −0.04 | −1.00 | +0.04 |
| 94 | Illaoi | −0.59 | −0.65 | −0.40 | −1.00 | −0.20 | −1.00 | +0.02 |
| 95 | Riven | −0.60 | −1.00 | −1.00 | −1.00 | −0.08 | +1.00 | +0.15 |
| 96 | Jinx | −0.62 | −1.00 | −1.00 | −1.00 | −0.06 | +1.00 | −0.17 |
| 97 | Kha'Zix | −0.64 | −1.00 | −1.00 | −1.00 | −0.45 | +1.00 | +0.49 |
| 98 | Rell | −0.66 | −0.99 | −0.50 | −1.00 | +0.06 | −0.99 | +0.00 |
| 99 | Vayne | −0.69 | −0.67 | −1.00 | −1.00 | −0.08 | – | +0.23 |
| 100 | Lulu | −0.69 | −1.00 | −0.67 | −1.00 | −0.02 | – | −0.01 |
| 101 | Aurora | −0.70 | −0.80 | −0.88 | −1.00 | −0.06 | – | −0.03 |
| 102 | Nidalee | −0.73 | −1.00 | −0.76 | −1.00 | −0.04 | – | −0.17 |
| 103 | Aurelion Sol | −0.74 | −1.00 | −1.00 | −1.00 | +0.24 | – | +0.01 |
| 104 | Kennen | −0.74 | −0.89 | −1.00 | −1.00 | −0.06 | – | +0.23 |
| 105 | Bel'Veth | −0.75 | −0.75 | −1.00 | −1.00 | −0.25 | −0.74 | −0.07 |
| 106 | Jarvan IV | −0.76 | −1.00 | −0.83 | −1.00 | −0.21 | −0.99 | +0.48 |
| 107 | Syndra | −0.77 | −1.00 | −1.00 | −1.00 | +0.01 | – | +0.15 |
| 108 | Karma | −0.77 | −1.00 | −0.96 | −1.00 | −0.01 | – | −0.01 |
| 109 | Azir | −0.77 | −1.00 | −1.00 | −1.00 | −0.03 | – | +0.16 |
| 110 | Vex | −0.77 | −1.00 | −1.00 | −1.00 | −0.01 | – | +0.08 |
| 111 | Zilean | −0.78 | −1.00 | −1.00 | −1.00 | −0.01 | – | +0.08 |
| 112 | Akshan | −0.78 | −1.00 | −1.00 | −1.00 | −0.02 | – | +0.07 |
| 113 | Xayah | −0.78 | −1.00 | −1.00 | −1.00 | +0.01 | – | −0.09 |
| 114 | Nami | −0.78 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.04 |
| 115 | Orianna | −0.78 | −0.94 | −1.00 | −1.00 | −0.04 | −1.00 | +0.18 |
| 116 | Ahri | −0.78 | −1.00 | −1.00 | −1.00 | −0.08 | – | +0.16 |
| 117 | Hwei | −0.78 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.06 |
| 118 | Varus | −0.78 | −1.00 | −1.00 | −1.00 | −0.03 | – | +0.00 |
| 119 | Malzahar | −0.78 | −1.00 | −1.00 | −1.00 | −0.00 | – | −0.09 |
| 120 | Mel | −0.78 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.06 |
| 121 | Viktor | −0.79 | −1.00 | −1.00 | −1.00 | −0.04 | – | −0.02 |
| 122 | Ziggs | −0.79 | −1.00 | −1.00 | −1.00 | +0.09 | −1.00 | +0.02 |
| 123 | Veigar | −0.79 | −1.00 | −1.00 | −1.00 | −0.03 | – | −0.06 |
| 124 | Fiddlesticks | −0.79 | −1.00 | −1.00 | −1.00 | −0.01 | – | −0.16 |
| 125 | Neeko | −0.79 | −1.00 | −1.00 | −1.00 | −0.06 | – | −0.03 |
| 126 | Xerath | −0.79 | −1.00 | −1.00 | −1.00 | +0.00 | – | −0.22 |
| 127 | Zyra | −0.79 | −1.00 | −1.00 | −1.00 | −0.07 | – | −0.02 |
| 128 | Draven | −0.79 | −1.00 | −1.00 | −1.00 | −0.05 | – | −0.09 |
| 129 | Lux | −0.79 | −1.00 | −1.00 | −1.00 | −0.04 | – | −0.15 |
| 130 | Vel'Koz | −0.79 | −1.00 | −1.00 | −1.00 | +0.05 | – | −0.41 |
| 131 | LeBlanc | −0.79 | −1.00 | −1.00 | −1.00 | −0.06 | – | −0.09 |
| 132 | Brand | −0.79 | −1.00 | −1.00 | −1.00 | −0.07 | – | −0.07 |
| 133 | Senna | −0.79 | −1.00 | −1.00 | −1.00 | −0.08 | – | −0.04 |
| 134 | Taliyah | −0.79 | −1.00 | −1.00 | −1.00 | −0.02 | – | −0.23 |
| 135 | Lucian | −0.79 | −1.00 | −1.00 | −1.00 | −0.11 | – | +0.03 |
| 136 | Samira | −0.79 | −1.00 | −1.00 | −1.00 | −0.06 | – | −0.11 |
| 137 | Renata Glasc | −0.79 | −1.00 | −1.00 | −1.00 | −0.03 | – | −0.22 |
| 138 | Zoe | −0.79 | −1.00 | −1.00 | −1.00 | −0.08 | – | −0.07 |
| 139 | Talon | −0.80 | −1.00 | −0.85 | −1.00 | −0.32 | −0.93 | +0.14 |
| 140 | Kalista | −0.80 | −1.00 | −1.00 | −1.00 | −0.13 | – | +0.05 |
| 141 | Teemo | −0.80 | −1.00 | −1.00 | −1.00 | −0.10 | – | −0.08 |
| 142 | Kai'Sa | −0.80 | −1.00 | −1.00 | −1.00 | −0.07 | – | −0.16 |
| 143 | Seraphine | −0.80 | −1.00 | −1.00 | −1.00 | −0.09 | – | −0.10 |
| 144 | Sona | −0.80 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | +0.04 |
| 145 | Elise | −0.80 | −1.00 | −1.00 | −1.00 | −0.10 | – | −0.09 |
| 146 | Quinn | −0.80 | −1.00 | −1.00 | −1.00 | −0.10 | – | −0.09 |
| 147 | Nautilus | −0.80 | −0.94 | −0.96 | −1.00 | −0.06 | −1.00 | −0.34 |
| 148 | Smolder | −0.80 | −1.00 | −1.00 | −1.00 | −0.16 | – | +0.04 |
| 149 | Fizz | −0.80 | −1.00 | −1.00 | −1.00 | −0.09 | −1.00 | +0.22 |
| 150 | Zed | −0.80 | −1.00 | −1.00 | −1.00 | −0.16 | −1.00 | +0.40 |
| 151 | Ashe | −0.81 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | −0.02 |
| 152 | Qiyana | −0.81 | −1.00 | −1.00 | −1.00 | −0.17 | −0.86 | +0.12 |
| 153 | Janna | −0.81 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | −0.00 |
| 154 | Viego | −0.81 | −1.00 | −1.00 | −1.00 | −0.23 | −0.80 | +0.14 |
| 155 | Yunara | −0.81 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | −0.03 |
| 156 | Hecarim | −0.81 | −1.00 | −1.00 | −1.00 | −0.13 | −1.00 | +0.17 |
| 157 | Bard | −0.81 | −1.00 | −1.00 | −1.00 | −0.15 | – | −0.12 |
| 158 | Evelynn | −0.81 | −1.00 | −1.00 | −1.00 | −0.09 | −1.00 | +0.07 |
| 159 | Cassiopeia | −0.81 | −1.00 | −1.00 | −1.00 | −0.09 | – | −0.32 |
| 160 | Soraka | −0.81 | −1.00 | −1.00 | −1.00 | −0.00 | −1.00 | −0.20 |
| 161 | Leona | −0.81 | −0.99 | −1.00 | −1.00 | −0.10 | −1.00 | +0.06 |
| 162 | Lissandra | −0.81 | −1.00 | −1.00 | −1.00 | −0.10 | −1.00 | +0.03 |
| 163 | Yuumi | −0.81 | −1.00 | −1.00 | −1.00 | −0.11 | −1.00 | +0.04 |
| 164 | Twisted Fate | −0.82 | −1.00 | −1.00 | −1.00 | −0.04 | – | −0.56 |
| 165 | Kindred | −0.82 | −1.00 | −1.00 | −1.00 | −0.19 | −0.98 | +0.09 |
| 166 | Yone | −0.82 | −1.00 | −1.00 | −1.00 | −0.20 | −1.00 | +0.16 |
| 167 | Shaco | −0.82 | −1.00 | −1.00 | −1.00 | −0.14 | −1.00 | −0.02 |
| 168 | Thresh | −0.82 | −1.00 | −1.00 | −1.00 | −0.13 | −1.00 | −0.08 |
| 169 | Morgana | −0.83 | −1.00 | −1.00 | −1.00 | −0.18 | −1.00 | +0.04 |
| 170 | Katarina | −0.84 | −1.00 | −1.00 | −1.00 | −0.26 | −1.00 | −0.01 |
| 171 | Ekko | −0.84 | −1.00 | −1.00 | −1.00 | −0.26 | −1.00 | −0.09 |
| 172 | Pyke | −0.86 | −1.00 | −1.00 | −1.00 | −0.41 | −1.00 | −0.01 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Heimerdinger's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Heimerdinger's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Heimerdinger` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Braum (net +0.94)

- **0.70** projectile block: Unbreakable blocks Heimerdinger's CH-2 Electron Storm Grenade, a projectile. Unbreakable for 4 s, long enough to use ahead of CH-2 Electron Storm Grenade. (Braum E Unbreakable → Heimerdinger E CH-2 Electron Storm Grenade)
- **0.70** projectile block: Unbreakable blocks Heimerdinger's CH-3X Lightning Grenade, a projectile. Unbreakable for 4 s, long enough to use ahead of CH-3X Lightning Grenade. (Braum E Unbreakable → Heimerdinger E CH-3X Lightning Grenade)
- **0.45** projectile block: Unbreakable blocks Heimerdinger's H-28G Evolution Turret, a projectile. Unbreakable for 4 s, long enough to use ahead of H-28G Evolution Turret. (Braum E Unbreakable → Heimerdinger Q H-28G Evolution Turret)
- Watch out: Heimerdinger's basic attacks reach 425 units farther than Braum's (550 vs 125 attack range).

#### 2. Samira (net +0.90)

- **0.49** projectile block: Blade Whirl blocks Heimerdinger's CH-2 Electron Storm Grenade, a projectile. Blade Whirl for 0.75 s; CH-2 Electron Storm Grenade takes 1.02 s to land, enough to react. (Samira W Blade Whirl → Heimerdinger E CH-2 Electron Storm Grenade)
- **0.49** projectile block: Blade Whirl blocks Heimerdinger's CH-3X Lightning Grenade, a projectile. Blade Whirl for 0.75 s; CH-3X Lightning Grenade takes 1.02 s to land, enough to react. (Samira W Blade Whirl → Heimerdinger E CH-3X Lightning Grenade)
- **0.43** projectile block: Blade Whirl blocks Heimerdinger's H-28G Evolution Turret, a projectile. Blade Whirl for 0.75 s; H-28G Evolution Turret takes 0.25 s to land, enough to react. (Samira W Blade Whirl → Heimerdinger Q H-28G Evolution Turret)

#### 3. Yasuo (net +0.88)

- **0.55** projectile block: Wind Wall blocks Heimerdinger's CH-2 Electron Storm Grenade, a projectile. Wind Wall for 4 s, long enough to use ahead of CH-2 Electron Storm Grenade. (Yasuo W Wind Wall → Heimerdinger E CH-2 Electron Storm Grenade)
- **0.55** projectile block: Wind Wall blocks Heimerdinger's CH-3X Lightning Grenade, a projectile. Wind Wall for 4 s, long enough to use ahead of CH-3X Lightning Grenade. (Yasuo W Wind Wall → Heimerdinger E CH-3X Lightning Grenade)
- **0.45** projectile block: Wind Wall blocks Heimerdinger's H-28G Evolution Turret, a projectile. Wind Wall for 4 s, long enough to use ahead of H-28G Evolution Turret. (Yasuo W Wind Wall → Heimerdinger Q H-28G Evolution Turret)
- Watch out: Heimerdinger's basic attacks reach 375 units farther than Yasuo's (550 vs 175 attack range).

#### 4. Fizz (net +0.84)

- **0.70** untargetable: Playful makes Fizz untargetable, dodging Heimerdinger's CH-2 Electron Storm Grenade. Untargetable for 0.75 s; CH-2 Electron Storm Grenade takes 1.02 s to land, enough to react. (Fizz E Playful → Heimerdinger E CH-2 Electron Storm Grenade)
- **0.70** untargetable: Playful makes Fizz untargetable, dodging Heimerdinger's CH-3X Lightning Grenade. Untargetable for 0.75 s; CH-3X Lightning Grenade takes 1.02 s to land, enough to react. (Fizz E Playful → Heimerdinger E CH-3X Lightning Grenade)
- Watch out: Heimerdinger's basic attacks reach 375 units farther than Fizz's (550 vs 175 attack range).

#### 5. Sivir (net +0.81)

- **0.54** spell shield: Spell Shield's spell shield blocks Heimerdinger's CH-2 Electron Storm Grenade. Spell shield for 1.5 s, long enough to use ahead of CH-2 Electron Storm Grenade. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Heimerdinger E CH-2 Electron Storm Grenade)
- **0.54** spell shield: Spell Shield's spell shield blocks Heimerdinger's CH-3X Lightning Grenade. Spell shield for 1.5 s, long enough to use ahead of CH-3X Lightning Grenade. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Heimerdinger E CH-3X Lightning Grenade)

#### 6. Udyr (net +0.79)

- **0.70** cc immunity: Blazing Stampede makes Udyr immune to Heimerdinger's CH-2 Electron Storm Grenade (slow, stun). Immune for 1.5 s, long enough to use ahead of CH-2 Electron Storm Grenade. (Udyr E Blazing Stampede → Heimerdinger E CH-2 Electron Storm Grenade)
- **0.70** cc immunity: Blazing Stampede makes Udyr immune to Heimerdinger's CH-3X Lightning Grenade (slow, stun). Immune for 1.5 s, long enough to use ahead of CH-3X Lightning Grenade. (Udyr E Blazing Stampede → Heimerdinger E CH-3X Lightning Grenade)
- Watch out: Heimerdinger's basic attacks reach 425 units farther than Udyr's (550 vs 125 attack range).

#### 7. Mel (net +0.77)

- **0.46** projectile block: Rebuttal blocks Heimerdinger's CH-2 Electron Storm Grenade, a projectile. Rebuttal for 0.75 s; CH-2 Electron Storm Grenade takes 1.02 s to land, enough to react. (Mel W Rebuttal → Heimerdinger E CH-2 Electron Storm Grenade)
- **0.46** projectile block: Rebuttal blocks Heimerdinger's CH-3X Lightning Grenade, a projectile. Rebuttal for 0.75 s; CH-3X Lightning Grenade takes 1.02 s to land, enough to react. (Mel W Rebuttal → Heimerdinger E CH-3X Lightning Grenade)
- **0.39** projectile block: Rebuttal blocks Heimerdinger's H-28G Evolution Turret, a projectile. Rebuttal for 0.75 s; H-28G Evolution Turret takes 0.25 s to land, enough to react. (Mel W Rebuttal → Heimerdinger Q H-28G Evolution Turret)
- Watch out: H-28G Evolution Turret makes Heimerdinger immune to Mel's Solar Snare (slow).

#### 8. Maokai (net +0.75)

- **0.70** untargetable: Twisted Advance makes Maokai untargetable, dodging Heimerdinger's CH-2 Electron Storm Grenade. Untargetable for 1.4 s; CH-2 Electron Storm Grenade takes 1.02 s to land, enough to react. (Maokai W Twisted Advance → Heimerdinger E CH-2 Electron Storm Grenade)
- **0.70** untargetable: Twisted Advance makes Maokai untargetable, dodging Heimerdinger's CH-3X Lightning Grenade. Untargetable for 1.4 s; CH-3X Lightning Grenade takes 1.02 s to land, enough to react. (Maokai W Twisted Advance → Heimerdinger E CH-3X Lightning Grenade)
- Watch out: Heimerdinger's basic attacks reach 425 units farther than Maokai's (550 vs 125 attack range).

#### 9. Fiora (net +0.74)

- **0.67** parry: Riposte parries Heimerdinger's CH-2 Electron Storm Grenade and stuns back. Parry for 0.75 s; CH-2 Electron Storm Grenade takes 1.02 s to land, enough to react. Negating CH-2 Electron Storm Grenade's immobilizing effect turns Riposte's slow into a stun (2 s). (Fiora W Riposte → Heimerdinger E CH-2 Electron Storm Grenade)
- **0.67** parry: Riposte parries Heimerdinger's CH-3X Lightning Grenade and stuns back. Parry for 0.75 s; CH-3X Lightning Grenade takes 1.02 s to land, enough to react. Negating CH-3X Lightning Grenade's immobilizing effect turns Riposte's slow into a stun (2 s). (Fiora W Riposte → Heimerdinger E CH-3X Lightning Grenade)
- **0.05** attack speed slow: Riposte cuts Heimerdinger's attack speed by 25% for 2 s. 2 s on a 16 s cooldown. (Fiora W Riposte → Heimerdinger basic attacks)
- Watch out: Heimerdinger's basic attacks reach 400 units farther than Fiora's (550 vs 150 attack range).

#### 10. Nocturne (net +0.72)

- **0.66** spell shield: Shroud of Darkness's spell shield blocks Heimerdinger's CH-2 Electron Storm Grenade. Spell shield for 1.5 s, long enough to use ahead of CH-2 Electron Storm Grenade. A spell shield blocks only the first enemy ability that reaches it. (Nocturne W Shroud of Darkness → Heimerdinger E CH-2 Electron Storm Grenade)
- **0.66** spell shield: Shroud of Darkness's spell shield blocks Heimerdinger's CH-3X Lightning Grenade. Spell shield for 1.5 s, long enough to use ahead of CH-3X Lightning Grenade. A spell shield blocks only the first enemy ability that reaches it. (Nocturne W Shroud of Darkness → Heimerdinger E CH-3X Lightning Grenade)
- Watch out: Heimerdinger's basic attacks reach 425 units farther than Nocturne's (550 vs 125 attack range).

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Braum | +0.94 | 1.25 | 0.31 | projectile block (Unbreakable), projectile block (Unbreakable), projectile block (Unbreakable), projectile block (Unbreakable), projectile block (Unbreakable) |
| 2 | Samira | +0.90 | 0.90 | 0.00 | projectile block (Blade Whirl), projectile block (Blade Whirl), projectile block (Blade Whirl) |
| 3 | Yasuo | +0.88 | 1.00 | 0.12 | projectile block (Wind Wall), projectile block (Wind Wall), projectile block (Wind Wall) |
| 4 | Fizz | +0.84 | 1.05 | 0.21 |  |
| 5 | Sivir | +0.81 | 0.81 | 0.00 |  |
| 6 | Udyr | +0.79 | 1.05 | 0.26 |  |
| 7 | Mel | +0.77 | 0.84 | 0.07 | projectile block (Rebuttal), projectile block (Rebuttal) |
| 8 | Maokai | +0.75 | 1.05 | 0.30 |  |
| 9 | Fiora | +0.74 | 1.02 | 0.28 |  |
| 10 | Nocturne | +0.72 | 0.99 | 0.27 |  |
| 11 | Morgana | +0.70 | 0.86 | 0.16 |  |
| 12 | Gwen | +0.55 | 0.81 | 0.26 |  |
| 13 | Vladimir | +0.52 | 0.86 | 0.34 |  |
| 14 | Xayah | +0.50 | 0.50 | 0.00 |  |
| 15 | Bard | +0.44 | 0.51 | 0.07 |  |
| 16 | Aurora | +0.40 | 0.50 | 0.10 |  |
| 17 | Lissandra | +0.39 | 0.51 | 0.12 |  |
| 18 | Rek'Sai | +0.39 | 0.51 | 0.12 |  |
| 19 | Zaahen | +0.39 | 0.51 | 0.12 |  |
| 20 | Milio | +0.38 | 0.45 | 0.07 |  |
| 21 | Rengar | +0.37 | 0.84 | 0.47 |  |
| 22 | Master Yi | +0.35 | 0.96 | 0.61 |  |
| 23 | Camille | +0.35 | 0.50 | 0.15 |  |
| 24 | Kayle | +0.35 | 0.40 | 0.05 |  |
| 25 | Kled | +0.33 | 0.48 | 0.15 |  |
| 26 | Kalista | +0.33 | 0.38 | 0.05 |  |
| 27 | Evelynn | +0.31 | 0.51 | 0.20 |  |
| 28 | Zed | +0.31 | 0.50 | 0.19 |  |
| 29 | Shaco | +0.28 | 0.51 | 0.23 |  |
| 30 | Gangplank | +0.25 | 0.74 | 0.49 |  |
| 31 | Alistar | +0.21 | 0.41 | 0.20 |  |
| 32 | Tristana | +0.21 | 0.27 | 0.06 |  |
| 33 | Teemo | +0.20 | 0.26 | 0.06 |  |
| 34 | Garen | +0.11 | 0.48 | 0.37 |  |
| 35 | Yuumi | +0.10 | 1.05 | 0.95 |  |
| 36 | Annie | +0.08 | 0.08 | 0.00 |  |
| 37 | Lulu | +0.07 | 0.19 | 0.12 |  |
| 38 | Olaf | +0.06 | 0.51 | 0.45 |  |
| 39 | Jax | +0.01 | 0.21 | 0.20 |  |
| 40 | Corki | 0.00 | 0.00 | 0.00 |  |
| 41 | Elise | 0.00 | 0.00 | 0.00 |  |
| 42 | Ezreal | 0.00 | 0.00 | 0.00 |  |
| 43 | Kai'Sa | 0.00 | 0.00 | 0.00 |  |
| 44 | Kennen | 0.00 | 0.00 | 0.00 |  |
| 45 | LeBlanc | 0.00 | 0.00 | 0.00 |  |
| 46 | Neeko | 0.00 | 0.00 | 0.00 |  |
| 47 | Nidalee | 0.00 | 0.00 | 0.00 |  |
| 48 | Sona | 0.00 | 0.00 | 0.00 |  |
| 49 | Vayne | 0.00 | 0.00 | 0.00 |  |
| 50 | Veigar | 0.00 | 0.00 | 0.00 |  |
| 51 | Zyra | 0.00 | 0.00 | 0.00 |  |
| 52 | Aphelios | -0.01 | 0.11 | 0.12 |  |
| 53 | Ashe | -0.03 | 0.00 | 0.03 |  |
| 54 | Azir | -0.05 | 0.00 | 0.05 |  |
| 55 | Kindred | -0.05 | 0.00 | 0.05 |  |
| 56 | Kog'Maw | -0.05 | 0.00 | 0.05 |  |
| 57 | Lux | -0.05 | 0.00 | 0.05 |  |
| 58 | Orianna | -0.05 | 0.00 | 0.05 |  |
| 59 | Renata Glasc | -0.05 | 0.00 | 0.05 |  |
| 60 | Senna | -0.05 | 0.00 | 0.05 |  |
| 61 | Twitch | -0.05 | 0.00 | 0.05 |  |
| 62 | Zeri | -0.05 | 0.00 | 0.05 |  |
| 63 | Ziggs | -0.05 | 0.00 | 0.05 |  |
| 64 | Zilean | -0.05 | 0.00 | 0.05 |  |
| 65 | Xin Zhao | -0.06 | 0.24 | 0.30 |  |
| 66 | Nilah | -0.06 | 0.18 | 0.24 |  |
| 67 | Brand | -0.06 | 0.00 | 0.06 |  |
| 68 | Jayce | -0.06 | 0.00 | 0.06 |  |
| 69 | Jinx | -0.06 | 0.00 | 0.06 |  |
| 70 | Soraka | -0.06 | 0.00 | 0.06 |  |
| 71 | Ahri | -0.07 | 0.00 | 0.07 |  |
| 72 | Draven | -0.07 | 0.00 | 0.07 |  |
| 73 | Viktor | -0.07 | 0.00 | 0.07 |  |
| 74 | Zoe | -0.07 | 0.00 | 0.07 |  |
| 75 | Karma | -0.08 | 0.00 | 0.08 |  |
| 76 | Nami | -0.08 | 0.00 | 0.08 |  |
| 77 | Yunara | -0.08 | 0.00 | 0.08 |  |
| 78 | Graves | -0.09 | 0.00 | 0.09 |  |
| 79 | Smolder | -0.09 | 0.00 | 0.09 |  |
| 80 | Swain | -0.09 | 0.00 | 0.09 |  |
| 81 | Vex | -0.09 | 0.00 | 0.09 |  |
| 82 | Yone | -0.09 | 0.00 | 0.09 |  |
| 83 | Syndra | -0.10 | 0.00 | 0.10 |  |
| 84 | Anivia | -0.11 | 0.00 | 0.11 |  |
| 85 | Cassiopeia | -0.11 | 0.00 | 0.11 |  |
| 86 | Malphite | -0.12 | 0.13 | 0.25 |  |
| 87 | Hwei | -0.12 | 0.00 | 0.12 |  |
| 88 | Wukong | -0.12 | 0.00 | 0.12 |  |
| 89 | Rell | -0.12 | 0.00 | 0.12 |  |
| 90 | Seraphine | -0.12 | 0.00 | 0.12 |  |
| 91 | Gnar | -0.13 | 0.00 | 0.13 |  |
| 92 | Riven | -0.13 | 0.00 | 0.13 |  |
| 93 | Thresh | -0.13 | 0.00 | 0.13 |  |
| 94 | Jarvan IV | -0.14 | 0.00 | 0.14 |  |
| 95 | Sylas | -0.14 | 0.00 | 0.14 |  |
| 96 | Rakan | -0.16 | 0.00 | 0.16 |  |
| 97 | Ambessa | -0.18 | 0.00 | 0.18 |  |
| 98 | K'Sante | -0.18 | 0.00 | 0.18 |  |
| 99 | Lee Sin | -0.18 | 0.00 | 0.18 |  |
| 100 | Talon | -0.18 | 0.00 | 0.18 |  |
| 101 | Akali | -0.19 | 0.00 | 0.19 |  |
| 102 | Amumu | -0.20 | 0.00 | 0.20 |  |
| 103 | Qiyana | -0.20 | 0.00 | 0.20 |  |
| 104 | Renekton | -0.20 | 0.00 | 0.20 |  |
| 105 | Ekko | -0.21 | 0.00 | 0.21 |  |
| 106 | Urgot | -0.21 | 0.00 | 0.21 |  |
| 107 | Sion | -0.22 | 0.54 | 0.76 |  |
| 108 | Hecarim | -0.22 | 0.00 | 0.22 |  |
| 109 | Lillia | -0.22 | 0.00 | 0.22 |  |
| 110 | Briar | -0.23 | 0.00 | 0.23 |  |
| 111 | Aatrox | -0.24 | 0.00 | 0.24 |  |
| 112 | Aurelion Sol | -0.24 | 0.00 | 0.24 |  |
| 113 | Irelia | -0.24 | 0.00 | 0.24 |  |
| 114 | Nautilus | -0.24 | 0.00 | 0.24 |  |
| 115 | Tryndamere | -0.24 | 0.00 | 0.24 |  |
| 116 | Nasus | -0.25 | 0.20 | 0.45 |  |
| 117 | Illaoi | -0.25 | 0.00 | 0.25 |  |
| 118 | Kassadin | -0.25 | 0.00 | 0.25 |  |
| 119 | Volibear | -0.25 | 0.00 | 0.25 |  |
| 120 | Ornn | -0.26 | 0.00 | 0.26 |  |
| 121 | Bel'Veth | -0.27 | 0.00 | 0.27 |  |
| 122 | Kha'Zix | -0.27 | 0.00 | 0.27 |  |
| 123 | Varus | -0.27 | 0.00 | 0.27 |  |
| 124 | Malzahar | -0.28 | 0.52 | 0.80 |  |
| 125 | Diana | -0.28 | 0.00 | 0.28 |  |
| 126 | Leona | -0.28 | 0.00 | 0.28 |  |
| 127 | Locke | -0.29 | 0.00 | 0.29 |  |
| 128 | Sejuani | -0.31 | 0.00 | 0.31 |  |
| 129 | Shyvana | -0.33 | 0.00 | 0.33 |  |
| 130 | Sett | -0.34 | 0.00 | 0.34 |  |
| 131 | Skarner | -0.36 | 0.14 | 0.50 |  |
| 132 | Ivern | -0.37 | 0.00 | 0.37 |  |
| 133 | Mordekaiser | -0.38 | 0.05 | 0.43 |  |
| 134 | Blitzcrank | -0.40 | 0.00 | 0.40 |  |
| 135 | Taric | -0.40 | 0.00 | 0.40 |  |
| 136 | Yorick | -0.42 | 0.00 | 0.42 |  |
| 137 | Caitlyn | -0.44 | 0.18 | 0.62 |  |
| 138 | Quinn | -0.45 | 0.00 | 0.45 |  |
| 139 | Singed | -0.45 | 0.00 | 0.45 |  |
| 140 | Dr. Mundo | -0.46 | 0.00 | 0.46 |  |
| 141 | Darius | -0.47 | 0.00 | 0.47 |  |
| 142 | Trundle | -0.47 | 0.00 | 0.47 |  |
| 143 | Rumble | -0.49 | 0.00 | 0.49 |  |
| 144 | Cho'Gath | -0.50 | 0.00 | 0.50 |  |
| 145 | Pyke | -0.50 | 0.00 | 0.50 |  |
| 146 | Gragas | -0.55 | 0.00 | 0.55 |  |
| 147 | Akshan | -0.56 | 0.00 | 0.56 |  |
| 148 | Lucian | -0.56 | 0.00 | 0.56 |  |
| 149 | Kayn | -0.58 | 0.51 | 1.09 |  |
| 150 | Miss Fortune | -0.61 | 0.00 | 0.61 |  |
| 151 | Viego | -0.61 | 0.00 | 0.61 |  |
| 152 | Rammus | -0.63 | 0.20 | 0.83 |  |
| 153 | Jhin | -0.65 | 0.00 | 0.65 |  |
| 154 | Vel'Koz | -0.65 | 0.00 | 0.65 |  |
| 155 | Poppy | -0.66 | 0.00 | 0.66 |  |
| 156 | Xerath | -0.69 | 0.00 | 0.69 |  |
| 157 | Karthus | -0.71 | 0.00 | 0.71 |  |
| 158 | Katarina | -0.76 | 0.00 | 0.76 |  |
| 159 | Ryze | -0.77 | 0.00 | 0.77 |  |
| 160 | Twisted Fate | -0.77 | 0.00 | 0.77 |  |
| 161 | Pantheon | -0.79 | 0.41 | 1.20 |  |
| 162 | Janna | -0.85 | 0.00 | 0.85 |  |
| 163 | Vi | -0.85 | 0.00 | 0.85 |  |
| 164 | Shen | -0.88 | 0.20 | 1.08 |  |
| 165 | Warwick | -0.97 | 0.52 | 1.49 |  |
| 166 | Fiddlesticks | -0.99 | 0.00 | 0.99 |  |
| 167 | Taliyah | -1.06 | 0.00 | 1.06 |  |
| 168 | Naafiri | -1.09 | 0.00 | 1.09 |  |
| 169 | Zac | -1.21 | 0.00 | 1.21 |  |
| 170 | Nunu & Willump | -1.22 | 0.26 | 1.48 |  |
| 171 | Tahm Kench | -1.26 | 0.00 | 1.26 |  |
| 172 | Galio | -1.38 | 0.00 | 1.38 |  |

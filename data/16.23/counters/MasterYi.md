# Counters to Master Yi (patch 26.23)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Master Yi: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Master Yi wins every time) to +1 (the champion does). Run `npm run duel -- <champion> MasterYi --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Nilah | +0.84 | +1.00 | +1.00 | +1.00 | +0.47 | +1.00 | −0.61 |
| 2 | Riven | +0.82 | +1.00 | +1.00 | +1.00 | +0.22 | +1.00 | −0.27 |
| 3 | K'Sante | +0.82 | +1.00 | +1.00 | +1.00 | +0.12 | +1.00 | +0.00 |
| 4 | Yorick | +0.82 | +1.00 | +1.00 | +1.00 | +0.11 | +1.00 | +0.04 |
| 5 | Vayne | +0.81 | +1.00 | +1.00 | +1.00 | +0.11 | +1.00 | −0.20 |
| 6 | Udyr | +0.80 | +1.00 | +1.00 | +1.00 | +0.05 | – | +0.20 |
| 7 | Twisted Fate | +0.79 | +1.00 | +1.00 | +1.00 | +0.07 | +1.00 | −0.34 |
| 8 | Darius | +0.79 | +1.00 | +1.00 | +1.00 | +0.06 | +1.00 | −0.45 |
| 9 | Jax | +0.78 | +1.00 | +1.00 | +1.00 | −0.01 | – | +0.10 |
| 10 | Ivern | +0.78 | +1.00 | +1.00 | +1.00 | +0.20 | +1.00 | −1.00 |
| 11 | Fiora | +0.77 | +1.00 | +1.00 | +1.00 | +0.01 | – | −0.09 |
| 12 | Pantheon | +0.77 | +1.00 | +1.00 | +1.00 | −0.02 | – | −0.10 |
| 13 | Teemo | +0.77 | +1.00 | +1.00 | +1.00 | +0.04 | +1.00 | −0.79 |
| 14 | Tahm Kench | +0.76 | +1.00 | +1.00 | +1.00 | −0.03 | +0.97 | −0.65 |
| 15 | Volibear | +0.76 | +1.00 | +1.00 | +1.00 | −0.07 | +1.00 | −0.59 |
| 16 | Kayn | +0.76 | +1.00 | +1.00 | +1.00 | −0.06 | +1.00 | −0.67 |
| 17 | Wukong | +0.76 | +1.00 | +1.00 | +1.00 | −0.23 | +1.00 | −0.19 |
| 18 | Camille | +0.75 | +1.00 | +1.00 | +1.00 | −0.11 | +1.00 | −0.59 |
| 19 | Poppy | +0.75 | +1.00 | +1.00 | +1.00 | +0.05 | – | −0.60 |
| 20 | Nasus | +0.75 | +1.00 | +1.00 | +1.00 | +0.00 | – | −0.47 |
| 21 | Gangplank | +0.75 | +1.00 | +1.00 | +1.00 | +0.01 | – | −0.50 |
| 22 | Kalista | +0.75 | +1.00 | +1.00 | +1.00 | −0.00 | +1.00 | −0.99 |
| 23 | Trundle | +0.75 | +1.00 | +1.00 | +1.00 | −0.03 | – | −0.42 |
| 24 | Shyvana | +0.75 | +1.00 | +1.00 | +1.00 | +0.04 | – | −0.66 |
| 25 | Gnar | +0.75 | +1.00 | +1.00 | +1.00 | −0.03 | +1.00 | −1.00 |
| 26 | Dr. Mundo | +0.74 | +1.00 | +1.00 | +1.00 | −0.08 | – | −0.36 |
| 27 | Olaf | +0.74 | +1.00 | +1.00 | +1.00 | −0.01 | – | −0.72 |
| 28 | Braum | +0.73 | +1.00 | +1.00 | +1.00 | −0.09 | +0.94 | −0.95 |
| 29 | Taric | +0.73 | +1.00 | +1.00 | +1.00 | +0.17 | +0.00 | +0.07 |
| 30 | Bel'Veth | +0.73 | +1.00 | +0.77 | +1.00 | −0.01 | +1.00 | −0.21 |
| 31 | Zaahen | +0.72 | +1.00 | +1.00 | +1.00 | −0.06 | – | −0.81 |
| 32 | Xin Zhao | +0.72 | +1.00 | +1.00 | +1.00 | −0.12 | – | −0.63 |
| 33 | Illaoi | +0.70 | +0.93 | +0.97 | +0.97 | −0.02 | – | −0.74 |
| 34 | Warwick | +0.58 | +1.00 | +1.00 | +1.00 | +0.04 | −1.00 | −0.48 |
| 35 | Yasuo | +0.58 | +1.00 | +1.00 | +0.00 | +0.13 | – | +0.07 |
| 36 | Kennen | +0.58 | +1.00 | +0.87 | +1.00 | −0.11 | −0.63 | −0.17 |
| 37 | Vi | +0.57 | +1.00 | +1.00 | +1.00 | −0.01 | −1.00 | −0.56 |
| 38 | Sion | +0.54 | +0.00 | +1.00 | +1.00 | +0.13 | – | +0.25 |
| 39 | Aphelios | +0.53 | +1.00 | +0.00 | +1.00 | +0.16 | +1.00 | −0.94 |
| 40 | Aatrox | +0.42 | +1.00 | −0.07 | +1.00 | −0.12 | – | −0.84 |
| 41 | Alistar | +0.33 | +1.00 | +0.00 | +1.00 | −0.01 | −1.00 | −0.46 |
| 42 | Lulu | +0.30 | +1.00 | +0.00 | +1.00 | +0.02 | −1.00 | −1.00 |
| 43 | Cho'Gath | +0.29 | +1.00 | −0.71 | +1.00 | +0.02 | – | −0.21 |
| 44 | Corki | +0.26 | −0.15 | +1.00 | +1.00 | +0.01 | −1.00 | −1.00 |
| 45 | Xayah | +0.26 | −1.00 | +1.00 | +1.00 | +0.06 | +1.00 | −0.98 |
| 46 | Zac | +0.25 | −0.20 | +0.93 | +0.93 | +0.11 | −1.00 | −0.57 |
| 47 | Tryndamere | +0.22 | +1.00 | +0.00 | +0.00 | −0.10 | – | −0.84 |
| 48 | Nocturne | +0.20 | −1.00 | +1.00 | +1.00 | −0.05 | – | −0.21 |
| 49 | Fizz | +0.14 | +1.00 | +1.00 | −1.00 | −0.11 | −1.00 | −0.94 |
| 50 | Sett | +0.12 | +0.00 | +1.00 | +0.00 | +0.06 | −1.00 | −0.68 |
| 51 | Elise | +0.05 | +1.00 | −1.00 | +0.94 | +0.08 | −1.00 | −1.00 |
| 52 | Neeko | −0.03 | +0.81 | −0.50 | −1.00 | +0.15 | +1.00 | −0.56 |
| 53 | Kled | −0.06 | −1.00 | +1.00 | +0.00 | −0.10 | – | −0.80 |
| 54 | Renekton | −0.09 | −1.00 | +0.00 | +1.00 | +0.02 | – | −0.75 |
| 55 | Kayle | −0.10 | +1.00 | −1.00 | −1.00 | +0.36 | +1.00 | −1.00 |
| 56 | Ashe | −0.24 | +0.25 | +0.00 | −1.00 | +0.26 | −1.00 | −0.91 |
| 57 | Viego | −0.26 | +1.00 | −1.00 | −1.00 | −0.01 | – | −0.68 |
| 58 | Yone | −0.27 | +0.00 | +0.00 | −1.00 | −0.11 | – | −0.61 |
| 59 | Lee Sin | −0.28 | +1.00 | −1.00 | −1.00 | −0.10 | – | −0.72 |
| 60 | Cassiopeia | −0.30 | +1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.10 |
| 61 | Skarner | −0.33 | −1.00 | +0.00 | +0.00 | +0.13 | −1.00 | −0.01 |
| 62 | Malphite | −0.35 | −1.00 | +0.00 | +0.00 | +0.12 | −1.00 | −0.46 |
| 63 | Zilean | −0.39 | −1.00 | +0.00 | +0.00 | −0.04 | −1.00 | −0.59 |
| 64 | Amumu | −0.39 | −1.00 | +0.00 | +0.00 | −0.07 | −1.00 | −0.51 |
| 65 | Heimerdinger | −0.43 | −1.00 | −1.00 | +1.00 | +0.13 | −1.00 | −0.95 |
| 66 | Irelia | −0.46 | −1.00 | −1.00 | +1.00 | −0.12 | −1.00 | −0.86 |
| 67 | Kog'Maw | −0.49 | +0.00 | −1.00 | −0.50 | +0.08 | −1.00 | −0.97 |
| 68 | Jayce | −0.52 | −0.80 | −0.80 | −1.00 | +0.07 | +1.00 | −0.70 |
| 69 | Ambessa | −0.56 | −1.00 | −0.50 | −0.50 | +0.32 | −1.00 | −0.66 |
| 70 | Maokai | −0.57 | +0.00 | −1.00 | −1.00 | +0.07 | −1.00 | −0.61 |
| 71 | Bard | −0.58 | −1.00 | −1.00 | +0.00 | +0.20 | −1.00 | −0.22 |
| 72 | Karma | −0.59 | −1.00 | −0.52 | −0.54 | −0.03 | −0.62 | −0.65 |
| 73 | Urgot | −0.61 | −1.00 | −1.00 | +0.00 | +0.21 | −1.00 | −0.75 |
| 74 | Rell | −0.61 | −1.00 | −1.00 | −1.00 | +0.16 | +1.00 | −0.78 |
| 75 | Tristana | −0.62 | −1.00 | −1.00 | −1.00 | +0.07 | +1.00 | −0.59 |
| 76 | Annie | −0.63 | −1.00 | −1.00 | −1.00 | +0.09 | +1.00 | −0.85 |
| 77 | Caitlyn | −0.64 | −1.00 | −1.00 | +0.00 | −0.01 | −1.00 | −0.74 |
| 78 | Morgana | −0.64 | −1.00 | −1.00 | +0.00 | −0.11 | −1.00 | −0.54 |
| 79 | Rengar | −0.73 | −1.00 | −1.00 | −1.00 | +0.42 | – | −0.32 |
| 80 | Aurelion Sol | −0.75 | −1.00 | −1.00 | −1.00 | +0.35 | −1.00 | −0.08 |
| 81 | Singed | −0.78 | −1.00 | −1.00 | −1.00 | −0.02 | – | +0.01 |
| 82 | Nautilus | −0.79 | −1.00 | −1.00 | −1.00 | +0.11 | −1.00 | −0.07 |
| 83 | Taliyah | −0.80 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | −0.12 |
| 84 | Ryze | −0.80 | −1.00 | −1.00 | −1.00 | +0.10 | −1.00 | −0.27 |
| 85 | Hecarim | −0.80 | −1.00 | −1.00 | −1.00 | +0.09 | – | −0.66 |
| 86 | Kassadin | −0.80 | −1.00 | −1.00 | −1.00 | −0.05 | −1.00 | +0.13 |
| 87 | Ahri | −0.80 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.15 |
| 88 | Ornn | −0.80 | −1.00 | −1.00 | −1.00 | +0.10 | −1.00 | −0.36 |
| 89 | Kha'Zix | −0.81 | −1.00 | −1.00 | −1.00 | −0.12 | – | −0.14 |
| 90 | Nunu & Willump | −0.81 | −1.00 | −1.00 | −1.00 | +0.09 | – | −0.83 |
| 91 | Sylas | −0.81 | −1.00 | −1.00 | −1.00 | +0.06 | −1.00 | −0.39 |
| 92 | Vel'Koz | −0.81 | −1.00 | −1.00 | −1.00 | +0.22 | −1.00 | −0.89 |
| 93 | Graves | −0.81 | −1.00 | −1.00 | −1.00 | +0.17 | −1.00 | −0.77 |
| 94 | Jarvan IV | −0.81 | −1.00 | −1.00 | −1.00 | −0.02 | −1.00 | −0.23 |
| 95 | Garen | −0.81 | −1.00 | −1.00 | −1.00 | +0.14 | −1.00 | −0.72 |
| 96 | Akali | −0.82 | −1.00 | −1.00 | −1.00 | −0.04 | – | −0.58 |
| 97 | Aurora | −0.82 | −1.00 | −1.00 | −1.00 | −0.05 | −1.00 | −0.19 |
| 98 | Diana | −0.82 | −1.00 | −1.00 | −1.00 | +0.04 | – | −0.87 |
| 99 | Veigar | −0.82 | −1.00 | −1.00 | −1.00 | −0.05 | −1.00 | −0.26 |
| 100 | Ziggs | −0.82 | −1.00 | −1.00 | −1.00 | +0.17 | −1.00 | −0.90 |
| 101 | Rumble | −0.82 | −1.00 | −1.00 | −1.00 | +0.01 | – | −0.83 |
| 102 | Renata Glasc | −0.82 | −1.00 | −1.00 | −1.00 | +0.18 | −1.00 | −1.00 |
| 103 | Mordekaiser | −0.82 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −0.52 |
| 104 | Rakan | −0.82 | −1.00 | −1.00 | −1.00 | −0.11 | −1.00 | −0.16 |
| 105 | Shaco | −0.82 | −1.00 | −1.00 | −1.00 | +0.03 | – | −0.93 |
| 106 | Zeri | −0.83 | −1.00 | −1.00 | −1.00 | +0.10 | −1.00 | −0.84 |
| 107 | Lissandra | −0.83 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −0.59 |
| 108 | Rammus | −0.83 | −1.00 | −1.00 | −1.00 | −0.15 | −1.00 | −0.12 |
| 109 | Briar | −0.83 | −1.00 | −1.00 | −1.00 | −0.18 | −1.00 | −0.03 |
| 110 | Smolder | −0.83 | −1.00 | −1.00 | −1.00 | +0.14 | −1.00 | −1.00 |
| 111 | Jhin | −0.83 | −1.00 | −1.00 | −1.00 | +0.13 | −1.00 | −0.97 |
| 112 | Senna | −0.83 | −1.00 | −1.00 | −1.00 | +0.12 | −1.00 | −0.96 |
| 113 | Sejuani | −0.83 | −1.00 | −1.00 | −1.00 | −0.05 | −1.00 | −0.45 |
| 114 | Akshan | −0.83 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | −0.83 |
| 115 | Azir | −0.83 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | −0.58 |
| 116 | Gwen | −0.83 | −1.00 | −1.00 | −1.00 | −0.12 | −0.65 | −0.95 |
| 117 | Shen | −0.83 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.74 |
| 118 | Rek'Sai | −0.83 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.72 |
| 119 | Miss Fortune | −0.83 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | −0.87 |
| 120 | Lillia | −0.83 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | −0.59 |
| 121 | Blitzcrank | −0.83 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.81 |
| 122 | Anivia | −0.84 | −1.00 | −1.00 | −0.99 | −0.08 | −1.00 | −0.54 |
| 123 | Twitch | −0.84 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | −0.97 |
| 124 | Malzahar | −0.84 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | −0.74 |
| 125 | Fiddlesticks | −0.84 | −1.00 | −1.00 | −1.00 | −0.21 | −1.00 | −0.11 |
| 126 | Zyra | −0.84 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.91 |
| 127 | Zed | −0.84 | −1.00 | −1.00 | −1.00 | −0.09 | – | −0.84 |
| 128 | Seraphine | −0.84 | −1.00 | −1.00 | −1.00 | +0.07 | −1.00 | −1.00 |
| 129 | Sona | −0.84 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −0.85 |
| 130 | Mel | −0.84 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −0.85 |
| 131 | Qiyana | −0.84 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | −0.72 |
| 132 | Soraka | −0.84 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | −0.97 |
| 133 | Orianna | −0.84 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | −1.00 |
| 134 | Lucian | −0.84 | −1.00 | −1.00 | −1.00 | −0.02 | −1.00 | −0.79 |
| 135 | Hwei | −0.84 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −0.97 |
| 136 | Yunara | −0.84 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −0.87 |
| 137 | Syndra | −0.84 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.95 |
| 138 | Zoe | −0.84 | −1.00 | −1.00 | −1.00 | +0.05 | −1.00 | −1.00 |
| 139 | Jinx | −0.84 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −0.94 |
| 140 | Janna | −0.84 | −1.00 | −1.00 | −1.00 | +0.04 | −1.00 | −1.00 |
| 141 | Leona | −0.84 | −1.00 | −1.00 | −1.00 | −0.09 | −1.00 | −0.62 |
| 142 | Viktor | −0.85 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −0.93 |
| 143 | Kindred | −0.85 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −1.00 |
| 144 | Swain | −0.85 | −1.00 | −1.00 | −1.00 | +0.02 | −1.00 | −0.98 |
| 145 | Milio | −0.85 | −1.00 | −1.00 | −1.00 | +0.03 | −1.00 | −1.00 |
| 146 | Varus | −0.85 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −0.99 |
| 147 | Katarina | −0.85 | −1.00 | −1.00 | −1.00 | −0.05 | −1.00 | −0.81 |
| 148 | Naafiri | −0.85 | −1.00 | −1.00 | −1.00 | −0.06 | −1.00 | −0.77 |
| 149 | Vex | −0.85 | −1.00 | −1.00 | −1.00 | −0.03 | −1.00 | −0.89 |
| 150 | Nami | −0.85 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −1.00 |
| 151 | LeBlanc | −0.85 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −1.00 |
| 152 | Brand | −0.85 | −1.00 | −1.00 | −1.00 | +0.01 | −1.00 | −1.00 |
| 153 | Sivir | −0.85 | −1.00 | −1.00 | −1.00 | −0.00 | −1.00 | −0.98 |
| 154 | Talon | −0.85 | −1.00 | −1.00 | −1.00 | −0.07 | −1.00 | −0.81 |
| 155 | Lux | −0.85 | −1.00 | −1.00 | −1.00 | −0.02 | −1.00 | −0.96 |
| 156 | Karthus | −0.85 | −1.00 | −1.00 | −1.00 | −0.06 | −1.00 | −0.85 |
| 157 | Xerath | −0.85 | −1.00 | −1.00 | −1.00 | −0.01 | −1.00 | −1.00 |
| 158 | Ezreal | −0.85 | −0.96 | −1.00 | −1.00 | −0.09 | −1.00 | −1.00 |
| 159 | Evelynn | −0.85 | −1.00 | −1.00 | −1.00 | −0.04 | −1.00 | −0.92 |
| 160 | Draven | −0.85 | −1.00 | −1.00 | −1.00 | −0.02 | −1.00 | −1.00 |
| 161 | Nidalee | −0.85 | −1.00 | −1.00 | −1.00 | −0.02 | −1.00 | −1.00 |
| 162 | Locke | −0.86 | −1.00 | −1.00 | −1.00 | −0.09 | −1.00 | −0.85 |
| 163 | Galio | −0.86 | −1.00 | −1.00 | −1.00 | −0.13 | −1.00 | −0.75 |
| 164 | Samira | −0.86 | −1.00 | −1.00 | −1.00 | −0.05 | −1.00 | −0.99 |
| 165 | Gragas | −0.86 | −1.00 | −1.00 | −1.00 | −0.10 | −1.00 | −0.88 |
| 166 | Vladimir | −0.86 | −1.00 | −1.00 | −1.00 | −0.11 | −1.00 | −0.87 |
| 167 | Quinn | −0.86 | −1.00 | −1.00 | −1.00 | −0.10 | −1.00 | −0.91 |
| 168 | Ekko | −0.86 | −1.00 | −1.00 | −1.00 | −0.11 | −1.00 | −0.94 |
| 169 | Yuumi | −0.87 | −1.00 | −1.00 | −1.00 | −0.15 | −1.00 | −0.88 |
| 170 | Kai'Sa | −0.87 | −1.00 | −1.00 | −1.00 | −0.13 | −1.00 | −1.00 |
| 171 | Thresh | −0.87 | −1.00 | −1.00 | −1.00 | −0.18 | −1.00 | −0.88 |
| 172 | Pyke | −0.87 | −1.00 | −1.00 | −1.00 | −0.17 | −1.00 | −0.90 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Master Yi's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Master Yi's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> MasterYi` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Sivir (net +0.81)

- **0.41** range: Sivir's basic attacks reach 325 units farther than Master Yi's (500 vs 175 attack range). Master Yi closes the gap with Alpha Strike. (Sivir basic attacks → Master Yi basic attacks)
- **0.40** spell shield: Spell Shield's spell shield blocks part of Master Yi's Alpha Strike. Spell shield for 1.5 s, long enough to use ahead of Alpha Strike. A spell shield blocks only the first enemy ability that reaches it. Spell shield will only block a single instance of damage. (Sivir E Spell Shield → Master Yi Q Alpha Strike)

#### 2. Kayle (net +0.56)

- **0.43** invulnerable: Divine Judgment makes Kayle invulnerable to Master Yi's Alpha Strike. Invulnerable for 2.5 s, long enough to use ahead of Alpha Strike. (Kayle R Divine Judgment → Master Yi Q Alpha Strike)
- **0.36** range: Kayle's basic attacks reach 450 units farther than Master Yi's (625 vs 175 attack range). Master Yi closes the gap with Alpha Strike. (Kayle basic attacks → Master Yi basic attacks)
- Watch out: Alpha Strike makes Master Yi untargetable, dodging Kayle's Starfire Spellblade.

#### 3. Vladimir (net +0.40)

- **0.80** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Master Yi's Alpha Strike. Untargetable for 2 s, long enough to use ahead of Alpha Strike. (Vladimir W Sanguine Pool → Master Yi Q Alpha Strike)
- **0.15** range: Vladimir's basic attacks reach 275 units farther than Master Yi's (450 vs 175 attack range). Master Yi closes the gap with Alpha Strike. (Vladimir basic attacks → Master Yi basic attacks)
- Watch out: Alpha Strike makes Master Yi untargetable, dodging Vladimir's Hemoplague.

#### 4. Kai'Sa (net +0.34)

- **0.34** range: Kai'Sa's basic attacks reach 350 units farther than Master Yi's (525 vs 175 attack range). Master Yi closes the gap with Alpha Strike. (Kai'Sa basic attacks → Master Yi basic attacks)

#### 5. Twitch (net +0.33)

- **0.40** range: Twitch's basic attacks reach 375 units farther than Master Yi's (550 vs 175 attack range). Master Yi closes the gap with Alpha Strike. (Twitch basic attacks → Master Yi basic attacks)
- Watch out: Highlander makes Master Yi immune to Twitch's Venom Cask (slow).

#### 6. Xayah (net +0.28)

- **0.41** untargetable: Featherstorm makes Xayah untargetable, dodging Master Yi's Alpha Strike. Untargetable for 1.5 s, long enough to use ahead of Alpha Strike. (Xayah R Featherstorm → Master Yi Q Alpha Strike)
- **0.34** range: Xayah's basic attacks reach 350 units farther than Master Yi's (525 vs 175 attack range). Master Yi closes the gap with Alpha Strike. (Xayah basic attacks → Master Yi basic attacks)
- Watch out: Alpha Strike makes Master Yi untargetable, dodging Xayah's Featherstorm.

#### 7. Yunara (net +0.27)

- **0.36** range: Yunara's basic attacks reach 400 units farther than Master Yi's (575 vs 175 attack range). Master Yi closes the gap with Alpha Strike. (Yunara basic attacks → Master Yi basic attacks)
- Watch out: Highlander makes Master Yi immune to Yunara's Arc of Judgment (slow).

#### 8. Twisted Fate (net +0.25)

- **0.38** range: Twisted Fate's basic attacks reach 350 units farther than Master Yi's (525 vs 175 attack range). Master Yi closes the gap with Alpha Strike. (Twisted Fate basic attacks → Master Yi basic attacks)
- **0.23** interrupt: Pick a Card's stun interrupts Master Yi's Meditate (normal channel). Pick a Card must land during the channel. (Twisted Fate W Pick a Card → Master Yi W Meditate)
- Watch out: Alpha Strike makes Master Yi untargetable, dodging Twisted Fate's Pick a Card.

#### 9. Singed (net +0.18)

- **0.39** grounding: Mega Adhesive grounds Master Yi, who then can't cast Alpha Strike. Grounded while in the area; 13 s cooldown. (Singed W Mega Adhesive → Master Yi Q Alpha Strike)
- **0.23** interrupt: Fling's airborne interrupts Master Yi's Meditate (normal channel). Fling must land during the channel. (Singed E Fling → Master Yi W Meditate)
- **0.18** anti-heal: Insanity Potion's Grievous Wounds cuts Master Yi's healing from Meditate by 40%. (Singed R Insanity Potion → Master Yi W Meditate)
- Watch out: Alpha Strike makes Master Yi untargetable, dodging Singed's Fling.

#### 10. Zilean (net +0.10)

- **0.30** range: Zilean's basic attacks reach 375 units farther than Master Yi's (550 vs 175 attack range). Master Yi closes the gap with Alpha Strike. (Zilean basic attacks → Master Yi basic attacks)
- **0.23** interrupt: Time Bomb's stun interrupts Master Yi's Meditate (normal channel). Time Bomb must land during the channel. (Zilean Q Time Bomb → Master Yi W Meditate)
- Watch out: Alpha Strike makes Master Yi untargetable, dodging Zilean's Time Warp.

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Sivir | +0.81 | 0.81 | 0.00 |  |
| 2 | Kayle | +0.56 | 0.79 | 0.23 |  |
| 3 | Vladimir | +0.40 | 0.95 | 0.55 |  |
| 4 | Kai'Sa | +0.34 | 0.34 | 0.00 |  |
| 5 | Twitch | +0.33 | 0.40 | 0.07 |  |
| 6 | Xayah | +0.28 | 0.75 | 0.47 |  |
| 7 | Yunara | +0.27 | 0.36 | 0.09 |  |
| 8 | Twisted Fate | +0.25 | 0.61 | 0.36 |  |
| 9 | Singed | +0.18 | 0.89 | 0.71 |  |
| 10 | Zilean | +0.10 | 0.53 | 0.43 |  |
| 11 | Yuumi | +0.04 | 0.75 | 0.71 |  |
| 12 | Kindred | +0.04 | 0.41 | 0.37 |  |
| 13 | Teemo | +0.01 | 0.79 | 0.78 | blind (Blinding Dart) |
| 14 | Quinn | -0.03 | 0.57 | 0.60 |  |
| 15 | Nidalee | -0.04 | 0.26 | 0.30 |  |
| 16 | Shen | -0.05 | 0.83 | 0.88 | attack block (Spirit's Refuge) |
| 17 | Milio | -0.06 | 0.57 | 0.63 |  |
| 18 | Lulu | -0.07 | 0.90 | 0.97 |  |
| 19 | Fiora | -0.07 | 0.53 | 0.60 |  |
| 20 | Tryndamere | -0.07 | 0.00 | 0.07 |  |
| 21 | Kog'Maw | -0.11 | 0.24 | 0.35 |  |
| 22 | Aurora | -0.12 | 0.51 | 0.63 |  |
| 23 | Nasus | -0.12 | 0.39 | 0.51 |  |
| 24 | Vayne | -0.13 | 0.60 | 0.73 |  |
| 25 | Pantheon | -0.14 | 0.80 | 0.94 |  |
| 26 | Taric | -0.14 | 0.20 | 0.34 |  |
| 27 | Bard | -0.16 | 0.80 | 0.96 |  |
| 28 | Malzahar | -0.17 | 0.52 | 0.69 |  |
| 29 | Jax | -0.21 | 0.67 | 0.88 | attack dodge (Counter Strike), attack dodge (Counter Strike) |
| 30 | Gwen | -0.21 | 0.48 | 0.69 |  |
| 31 | Zeri | -0.21 | 0.41 | 0.62 |  |
| 32 | Elise | -0.23 | 0.53 | 0.76 |  |
| 33 | Zoe | -0.24 | 0.49 | 0.73 |  |
| 34 | Miss Fortune | -0.24 | 0.30 | 0.54 |  |
| 35 | Kennen | -0.25 | 0.50 | 0.75 |  |
| 36 | Kayn | -0.25 | 0.49 | 0.74 |  |
| 37 | Corki | -0.25 | 0.30 | 0.55 |  |
| 38 | Dr. Mundo | -0.25 | 0.00 | 0.25 |  |
| 39 | Jayce | -0.26 | 0.49 | 0.75 |  |
| 40 | Akshan | -0.26 | 0.29 | 0.55 |  |
| 41 | Katarina | -0.29 | 0.18 | 0.47 |  |
| 42 | Yorick | -0.30 | 0.20 | 0.50 |  |
| 43 | LeBlanc | -0.30 | 0.19 | 0.49 |  |
| 44 | Samira | -0.31 | 0.26 | 0.57 |  |
| 45 | Soraka | -0.32 | 0.42 | 0.74 |  |
| 46 | Udyr | -0.32 | 0.23 | 0.55 |  |
| 47 | Rell | -0.33 | 1.03 | 1.36 |  |
| 48 | Xerath | -0.34 | 0.44 | 0.78 |  |
| 49 | Heimerdinger | -0.35 | 0.61 | 0.96 |  |
| 50 | Olaf | -0.35 | 0.00 | 0.35 |  |
| 51 | Janna | -0.36 | 0.63 | 0.99 |  |
| 52 | Sylas | -0.36 | 0.23 | 0.59 |  |
| 53 | Vel'Koz | -0.37 | 0.46 | 0.83 |  |
| 54 | Kalista | -0.37 | 0.38 | 0.75 |  |
| 55 | Lucian | -0.37 | 0.31 | 0.68 |  |
| 56 | Ashe | -0.38 | 0.47 | 0.85 |  |
| 57 | Vex | -0.39 | 0.42 | 0.81 |  |
| 58 | Zed | -0.39 | 0.24 | 0.63 |  |
| 59 | Blitzcrank | -0.40 | 0.56 | 0.96 |  |
| 60 | Sona | -0.40 | 0.49 | 0.89 |  |
| 61 | Annie | -0.40 | 0.45 | 0.85 |  |
| 62 | Riven | -0.40 | 0.42 | 0.82 |  |
| 63 | Ezreal | -0.40 | 0.30 | 0.70 |  |
| 64 | Varus | -0.42 | 0.45 | 0.87 |  |
| 65 | Fiddlesticks | -0.43 | 0.59 | 1.02 |  |
| 66 | Nilah | -0.44 | 0.64 | 1.08 |  |
| 67 | Aatrox | -0.44 | 0.23 | 0.67 |  |
| 68 | Rek'Sai | -0.45 | 0.66 | 1.11 |  |
| 69 | Viktor | -0.45 | 0.58 | 1.03 |  |
| 70 | Garen | -0.45 | 0.23 | 0.68 |  |
| 71 | Lissandra | -0.46 | 0.70 | 1.16 |  |
| 72 | Draven | -0.46 | 0.54 | 1.00 |  |
| 73 | Alistar | -0.46 | 0.46 | 0.92 |  |
| 74 | Renekton | -0.46 | 0.23 | 0.69 |  |
| 75 | Aurelion Sol | -0.47 | 0.54 | 1.01 |  |
| 76 | Sion | -0.47 | 0.34 | 0.81 |  |
| 77 | Karthus | -0.47 | 0.16 | 0.63 |  |
| 78 | Veigar | -0.48 | 0.41 | 0.89 |  |
| 79 | Anivia | -0.49 | 0.64 | 1.13 |  |
| 80 | Kassadin | -0.50 | 0.23 | 0.73 |  |
| 81 | Ryze | -0.52 | 0.22 | 0.74 |  |
| 82 | Yasuo | -0.53 | 0.37 | 0.90 |  |
| 83 | Gnar | -0.54 | 0.66 | 1.20 |  |
| 84 | Tristana | -0.54 | 0.46 | 1.00 |  |
| 85 | Brand | -0.54 | 0.44 | 0.98 |  |
| 86 | Caitlyn | -0.54 | 0.36 | 0.90 |  |
| 87 | Jinx | -0.54 | 0.25 | 0.79 |  |
| 88 | Cho'Gath | -0.55 | 0.46 | 1.01 |  |
| 89 | Smolder | -0.55 | 0.30 | 0.85 |  |
| 90 | Thresh | -0.56 | 0.62 | 1.18 |  |
| 91 | Wukong | -0.56 | 0.11 | 0.67 |  |
| 92 | Kha'Zix | -0.56 | 0.00 | 0.56 |  |
| 93 | Cassiopeia | -0.57 | 0.70 | 1.27 |  |
| 94 | Renata Glasc | -0.57 | 0.63 | 1.20 |  |
| 95 | Nocturne | -0.57 | 0.61 | 1.18 |  |
| 96 | Camille | -0.58 | 0.54 | 1.12 |  |
| 97 | Ziggs | -0.58 | 0.45 | 1.03 |  |
| 98 | Shaco | -0.58 | 0.44 | 1.02 |  |
| 99 | Graves | -0.58 | 0.20 | 0.78 |  |
| 100 | Swain | -0.59 | 0.41 | 1.00 |  |
| 101 | Karma | -0.59 | 0.19 | 0.78 |  |
| 102 | Mordekaiser | -0.61 | 0.32 | 0.93 |  |
| 103 | Lux | -0.61 | 0.27 | 0.88 |  |
| 104 | Xin Zhao | -0.62 | 0.69 | 1.31 |  |
| 105 | Fizz | -0.62 | 0.59 | 1.21 |  |
| 106 | Galio | -0.62 | 0.52 | 1.14 |  |
| 107 | Ivern | -0.62 | 0.16 | 0.78 |  |
| 108 | Warwick | -0.63 | 0.32 | 0.95 |  |
| 109 | Bel'Veth | -0.63 | 0.23 | 0.86 |  |
| 110 | Mel | -0.66 | 0.25 | 0.91 |  |
| 111 | Maokai | -0.68 | 0.71 | 1.39 |  |
| 112 | Azir | -0.68 | 0.36 | 1.04 |  |
| 113 | Rammus | -0.69 | 0.81 | 1.50 |  |
| 114 | Ahri | -0.69 | 0.41 | 1.10 |  |
| 115 | Syndra | -0.69 | 0.39 | 1.08 |  |
| 116 | Orianna | -0.69 | 0.34 | 1.03 |  |
| 117 | Braum | -0.69 | 0.33 | 1.02 |  |
| 118 | Senna | -0.70 | 0.32 | 1.02 |  |
| 119 | Rumble | -0.71 | 0.00 | 0.71 |  |
| 120 | Zyra | -0.72 | 0.35 | 1.07 |  |
| 121 | Talon | -0.72 | 0.00 | 0.72 |  |
| 122 | Hwei | -0.73 | 0.44 | 1.17 |  |
| 123 | Tahm Kench | -0.74 | 0.57 | 1.31 |  |
| 124 | Seraphine | -0.74 | 0.56 | 1.30 |  |
| 125 | Neeko | -0.74 | 0.32 | 1.06 |  |
| 126 | Shyvana | -0.75 | 0.23 | 0.98 |  |
| 127 | Taliyah | -0.76 | 0.75 | 1.51 |  |
| 128 | Lee Sin | -0.76 | 0.11 | 0.87 |  |
| 129 | Irelia | -0.77 | 0.23 | 1.00 |  |
| 130 | Illaoi | -0.77 | 0.00 | 0.77 |  |
| 131 | Nami | -0.78 | 0.54 | 1.32 |  |
| 132 | Morgana | -0.79 | 0.16 | 0.95 |  |
| 133 | Rengar | -0.79 | 0.00 | 0.79 |  |
| 134 | Zaahen | -0.81 | 0.43 | 1.24 |  |
| 135 | Sett | -0.83 | 0.34 | 1.17 |  |
| 136 | Gangplank | -0.83 | 0.00 | 0.83 |  |
| 137 | Jhin | -0.84 | 0.25 | 1.09 |  |
| 138 | Lillia | -0.84 | 0.18 | 1.02 |  |
| 139 | Vi | -0.88 | 0.34 | 1.22 |  |
| 140 | Amumu | -0.90 | 0.30 | 1.20 |  |
| 141 | Trundle | -0.90 | 0.18 | 1.08 |  |
| 142 | Pyke | -0.92 | 0.44 | 1.36 |  |
| 143 | Kled | -0.92 | 0.41 | 1.33 |  |
| 144 | Darius | -0.92 | 0.17 | 1.09 |  |
| 145 | Zac | -0.93 | 0.57 | 1.50 |  |
| 146 | Malphite | -0.93 | 0.35 | 1.28 |  |
| 147 | Yone | -0.93 | 0.34 | 1.27 |  |
| 148 | Skarner | -0.93 | 0.11 | 1.04 |  |
| 149 | Rakan | -0.94 | 0.43 | 1.37 |  |
| 150 | Urgot | -0.95 | 0.42 | 1.37 |  |
| 151 | Sejuani | -0.97 | 0.54 | 1.51 |  |
| 152 | Nunu & Willump | -0.97 | 0.19 | 1.16 |  |
| 153 | Ambessa | -0.97 | 0.10 | 1.07 |  |
| 154 | Aphelios | -0.99 | 0.36 | 1.35 |  |
| 155 | Diana | -0.99 | 0.11 | 1.10 |  |
| 156 | Akali | -0.99 | 0.00 | 0.99 |  |
| 157 | Leona | -1.00 | 0.34 | 1.34 |  |
| 158 | Gragas | -1.00 | 0.31 | 1.31 |  |
| 159 | Evelynn | -1.01 | 0.47 | 1.48 |  |
| 160 | K'Sante | -1.02 | 0.57 | 1.59 |  |
| 161 | Locke | -1.02 | 0.00 | 1.02 |  |
| 162 | Nautilus | -1.06 | 0.11 | 1.17 |  |
| 163 | Poppy | -1.08 | 0.10 | 1.18 |  |
| 164 | Naafiri | -1.12 | 0.00 | 1.12 |  |
| 165 | Volibear | -1.20 | 0.23 | 1.43 |  |
| 166 | Jarvan IV | -1.20 | 0.11 | 1.31 |  |
| 167 | Qiyana | -1.20 | 0.10 | 1.30 |  |
| 168 | Viego | -1.24 | 0.34 | 1.58 |  |
| 169 | Ekko | -1.26 | 0.00 | 1.26 |  |
| 170 | Ornn | -1.38 | 0.33 | 1.71 |  |
| 171 | Hecarim | -1.38 | 0.10 | 1.48 |  |
| 172 | Briar | -1.52 | 0.11 | 1.63 |  |

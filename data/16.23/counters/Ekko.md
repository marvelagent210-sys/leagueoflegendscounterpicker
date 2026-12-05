# Counters to Ekko (patch 26.23)

## Simulated duels

The duel simulator played each of the 172 other champions with a simulator kit against Ekko: both at level 20 with 15,000 gold of plain stats, each side's spent against the other's, through six scenarios (PLAN.md §6). Scores run from −1 (Ekko wins every time) to +1 (the champion does). Run `npm run duel -- <champion> Ekko --log brawl` to watch a fight.

| # | Champion | Score | You engage | Enemy engages | Brawl | Short trade | Spacing | Escape |
|--:|---|--:|--:|--:|--:|--:|--:|--:|
| 1 | Nasus | +0.88 | +1.00 | +1.00 | +1.00 | +0.26 | – | +0.98 |
| 2 | Nilah | +0.87 | +1.00 | +1.00 | +1.00 | +0.38 | +1.00 | +0.34 |
| 3 | Yorick | +0.87 | +1.00 | +1.00 | +1.00 | +0.25 | – | +0.99 |
| 4 | Gwen | +0.87 | +1.00 | +1.00 | +1.00 | +0.34 | – | +0.66 |
| 5 | Rengar | +0.87 | +1.00 | +1.00 | +1.00 | +0.32 | – | +0.68 |
| 6 | Master Yi | +0.87 | +1.00 | +1.00 | +1.00 | +0.14 | +1.00 | +0.96 |
| 7 | Ashe | +0.87 | +1.00 | +1.00 | +1.00 | +0.27 | +1.00 | +0.54 |
| 8 | Smolder | +0.87 | +1.00 | +1.00 | +1.00 | +0.35 | +1.00 | +0.26 |
| 9 | Kayle | +0.86 | +1.00 | +1.00 | +1.00 | +0.30 | +1.00 | +0.28 |
| 10 | Udyr | +0.86 | +1.00 | +1.00 | +1.00 | +0.16 | – | +0.98 |
| 11 | Ambessa | +0.86 | +1.00 | +1.00 | +1.00 | +0.35 | – | +0.36 |
| 12 | Jayce | +0.86 | +1.00 | +1.00 | +1.00 | +0.20 | – | +0.79 |
| 13 | Lillia | +0.85 | +1.00 | +1.00 | +1.00 | +0.16 | +1.00 | +0.60 |
| 14 | Kog'Maw | +0.85 | +1.00 | +1.00 | +1.00 | +0.34 | +1.00 | +0.03 |
| 15 | Gangplank | +0.85 | +1.00 | +1.00 | +1.00 | +0.14 | – | +0.87 |
| 16 | Orianna | +0.85 | +1.00 | +1.00 | +1.00 | +0.20 | +1.00 | +0.38 |
| 17 | Heimerdinger | +0.85 | +1.00 | +1.00 | +1.00 | +0.27 | +1.00 | +0.11 |
| 18 | Volibear | +0.85 | +1.00 | +1.00 | +1.00 | +0.18 | – | +0.67 |
| 19 | Darius | +0.84 | +1.00 | +1.00 | +1.00 | +0.32 | – | +0.25 |
| 20 | Aurora | +0.84 | +1.00 | +1.00 | +1.00 | +0.16 | +1.00 | +0.40 |
| 21 | Kassadin | +0.84 | +1.00 | +1.00 | +1.00 | +0.16 | – | +0.70 |
| 22 | Milio | +0.84 | +1.00 | +1.00 | +1.00 | +0.27 | +1.00 | +0.04 |
| 23 | Kindred | +0.84 | +1.00 | +1.00 | +1.00 | +0.26 | +1.00 | +0.09 |
| 24 | Urgot | +0.84 | +1.00 | +1.00 | +1.00 | +0.24 | +1.00 | +0.09 |
| 25 | Fiora | +0.84 | +1.00 | +1.00 | +1.00 | +0.12 | – | +0.76 |
| 26 | Wukong | +0.84 | +1.00 | +1.00 | +1.00 | +0.13 | – | +0.74 |
| 27 | Draven | +0.84 | +1.00 | +1.00 | +1.00 | +0.19 | +1.00 | +0.23 |
| 28 | Vayne | +0.84 | +1.00 | +1.00 | +1.00 | +0.14 | +1.00 | +0.36 |
| 29 | Quinn | +0.84 | +1.00 | +1.00 | +1.00 | +0.20 | +1.00 | +0.18 |
| 30 | Annie | +0.84 | +1.00 | +1.00 | +1.00 | +0.15 | +1.00 | +0.31 |
| 31 | Jarvan IV | +0.84 | +1.00 | +1.00 | +1.00 | +0.21 | – | +0.44 |
| 32 | Janna | +0.84 | +1.00 | +1.00 | +1.00 | +0.19 | +1.00 | +0.18 |
| 33 | Aatrox | +0.84 | +1.00 | +1.00 | +1.00 | +0.34 | – | +0.06 |
| 34 | Corki | +0.84 | +1.00 | +1.00 | +1.00 | +0.22 | +1.00 | +0.06 |
| 35 | Senna | +0.83 | +1.00 | +1.00 | +1.00 | +0.16 | +1.00 | +0.23 |
| 36 | Shyvana | +0.83 | +1.00 | +1.00 | +1.00 | +0.23 | – | +0.29 |
| 37 | Yasuo | +0.83 | +1.00 | +1.00 | +1.00 | +0.13 | – | +0.61 |
| 38 | Xayah | +0.83 | +1.00 | +1.00 | +1.00 | +0.17 | +1.00 | +0.14 |
| 39 | Kennen | +0.83 | +1.00 | +1.00 | +1.00 | +0.13 | +1.00 | +0.27 |
| 40 | Kalista | +0.83 | +1.00 | +1.00 | +1.00 | +0.23 | +1.00 | −0.04 |
| 41 | Xin Zhao | +0.83 | +1.00 | +1.00 | +1.00 | +0.14 | – | +0.54 |
| 42 | Trundle | +0.83 | +1.00 | +1.00 | +1.00 | +0.09 | – | +0.71 |
| 43 | Malphite | +0.83 | +1.00 | +1.00 | +1.00 | +0.15 | – | +0.50 |
| 44 | Rakan | +0.83 | +1.00 | +1.00 | +1.00 | +0.09 | +1.00 | +0.35 |
| 45 | Lulu | +0.83 | +1.00 | +1.00 | +1.00 | +0.15 | +1.00 | +0.16 |
| 46 | Camille | +0.83 | +1.00 | +1.00 | +1.00 | +0.05 | – | +0.78 |
| 47 | Rell | +0.83 | +1.00 | +1.00 | +1.00 | +0.17 | +1.00 | +0.07 |
| 48 | Jinx | +0.83 | +1.00 | +1.00 | +1.00 | +0.16 | +1.00 | +0.10 |
| 49 | Bel'Veth | +0.83 | +1.00 | +1.00 | +1.00 | +0.29 | – | +0.07 |
| 50 | Ivern | +0.83 | +1.00 | +1.00 | +1.00 | +0.07 | +1.00 | +0.37 |
| 51 | Zeri | +0.83 | +1.00 | +1.00 | +1.00 | +0.06 | +1.00 | +0.41 |
| 52 | Nocturne | +0.83 | +1.00 | +1.00 | +1.00 | +0.05 | – | +0.79 |
| 53 | Olaf | +0.83 | +1.00 | +1.00 | +1.00 | +0.18 | – | +0.37 |
| 54 | Karma | +0.83 | +1.00 | +1.00 | +1.00 | +0.10 | +1.00 | +0.29 |
| 55 | Poppy | +0.83 | +1.00 | +1.00 | +1.00 | +0.26 | – | +0.13 |
| 56 | Zed | +0.83 | +1.00 | +1.00 | +1.00 | +0.04 | – | +0.77 |
| 57 | Zaahen | +0.83 | +1.00 | +1.00 | +1.00 | +0.15 | – | +0.41 |
| 58 | Zilean | +0.83 | +1.00 | +1.00 | +1.00 | +0.12 | +1.00 | +0.18 |
| 59 | Samira | +0.82 | +1.00 | +1.00 | +1.00 | +0.10 | +1.00 | +0.20 |
| 60 | Azir | +0.82 | +1.00 | +1.00 | +1.00 | +0.08 | +1.00 | +0.26 |
| 61 | Morgana | +0.82 | +1.00 | +1.00 | +1.00 | +0.14 | +1.00 | +0.08 |
| 62 | Rumble | +0.82 | +1.00 | +1.00 | +1.00 | +0.12 | – | +0.48 |
| 63 | Tahm Kench | +0.82 | +1.00 | +1.00 | +1.00 | +0.23 | – | +0.12 |
| 64 | Swain | +0.82 | +1.00 | +1.00 | +1.00 | +0.10 | +1.00 | +0.18 |
| 65 | Gnar | +0.82 | +1.00 | +1.00 | +1.00 | +0.13 | +1.00 | +0.07 |
| 66 | Aphelios | +0.82 | +1.00 | +1.00 | +1.00 | +0.13 | +1.00 | +0.06 |
| 67 | Irelia | +0.82 | +1.00 | +1.00 | +1.00 | +0.15 | – | +0.33 |
| 68 | Bard | +0.82 | +1.00 | +1.00 | +1.00 | +0.14 | +1.00 | −0.00 |
| 69 | Ornn | +0.82 | +1.00 | +1.00 | +1.00 | +0.18 | – | +0.22 |
| 70 | Sona | +0.82 | +1.00 | +1.00 | +1.00 | +0.08 | +1.00 | +0.16 |
| 71 | Varus | +0.82 | +1.00 | +1.00 | +1.00 | +0.05 | +1.00 | +0.21 |
| 72 | Tryndamere | +0.82 | +1.00 | +1.00 | +1.00 | +0.06 | – | +0.54 |
| 73 | Sett | +0.82 | +1.00 | +1.00 | +1.00 | +0.13 | – | +0.33 |
| 74 | Caitlyn | +0.82 | +1.00 | +1.00 | +1.00 | +0.12 | +1.00 | −0.03 |
| 75 | Jax | +0.82 | +1.00 | +1.00 | +1.00 | +0.09 | – | +0.43 |
| 76 | Teemo | +0.81 | +1.00 | +1.00 | +1.00 | +0.15 | +1.00 | −0.15 |
| 77 | Twisted Fate | +0.81 | +1.00 | +1.00 | +1.00 | +0.12 | +1.00 | −0.07 |
| 78 | Garen | +0.81 | +1.00 | +1.00 | +1.00 | +0.14 | – | +0.23 |
| 79 | Viktor | +0.81 | +1.00 | +1.00 | +1.00 | +0.06 | +1.00 | +0.10 |
| 80 | Rammus | +0.81 | +1.00 | +1.00 | +1.00 | +0.03 | – | +0.54 |
| 81 | Sylas | +0.81 | +1.00 | +1.00 | +1.00 | +0.18 | – | +0.09 |
| 82 | Viego | +0.81 | +1.00 | +1.00 | +1.00 | +0.12 | – | +0.25 |
| 83 | Shen | +0.81 | +1.00 | +1.00 | +1.00 | +0.16 | – | +0.13 |
| 84 | Rek'Sai | +0.81 | +1.00 | +1.00 | +1.00 | +0.12 | – | +0.25 |
| 85 | Pantheon | +0.81 | +1.00 | +1.00 | +1.00 | +0.10 | – | +0.29 |
| 86 | Sion | +0.81 | +1.00 | +1.00 | +1.00 | +0.14 | – | +0.17 |
| 87 | Warwick | +0.81 | +1.00 | +1.00 | +1.00 | +0.06 | – | +0.40 |
| 88 | Ezreal | +0.81 | +1.00 | +1.00 | +1.00 | +0.05 | +1.00 | +0.04 |
| 89 | Locke | +0.81 | +1.00 | +1.00 | +1.00 | +0.04 | – | +0.44 |
| 90 | Skarner | +0.81 | +1.00 | +1.00 | +1.00 | +0.14 | – | +0.14 |
| 91 | Thresh | +0.81 | +1.00 | +1.00 | +1.00 | +0.11 | +1.00 | −0.18 |
| 92 | Vi | +0.81 | +1.00 | +1.00 | +1.00 | +0.14 | – | +0.10 |
| 93 | Syndra | +0.81 | +1.00 | +1.00 | +1.00 | +0.00 | +1.00 | +0.12 |
| 94 | Braum | +0.81 | +1.00 | +1.00 | +1.00 | +0.07 | – | +0.29 |
| 95 | Zac | +0.81 | +1.00 | +1.00 | +1.00 | +0.16 | – | +0.03 |
| 96 | Galio | +0.81 | +1.00 | +1.00 | +1.00 | +0.14 | – | +0.07 |
| 97 | Diana | +0.81 | +1.00 | +1.00 | +1.00 | +0.13 | – | +0.12 |
| 98 | Yone | +0.80 | +1.00 | +1.00 | +1.00 | +0.17 | – | −0.01 |
| 99 | Illaoi | +0.80 | +1.00 | +1.00 | +1.00 | +0.14 | – | +0.04 |
| 100 | Lee Sin | +0.80 | +1.00 | +1.00 | +1.00 | +0.16 | – | −0.03 |
| 101 | Sejuani | +0.80 | +1.00 | +1.00 | +1.00 | +0.02 | – | +0.38 |
| 102 | Alistar | +0.80 | +1.00 | +1.00 | +1.00 | +0.08 | – | +0.21 |
| 103 | Kai'Sa | +0.80 | +1.00 | +1.00 | +1.00 | +0.14 | +1.00 | −0.38 |
| 104 | Zoe | +0.80 | +1.00 | +0.99 | +0.99 | +0.10 | +1.00 | −0.14 |
| 105 | Graves | +0.80 | +1.00 | +1.00 | +1.00 | +0.17 | +1.00 | −0.49 |
| 106 | Leona | +0.80 | +1.00 | +1.00 | +1.00 | +0.08 | – | +0.17 |
| 107 | Mordekaiser | +0.80 | +1.00 | +1.00 | +1.00 | +0.15 | – | −0.04 |
| 108 | Dr. Mundo | +0.80 | +1.00 | +1.00 | +1.00 | +0.12 | – | −0.02 |
| 109 | Kled | +0.79 | +1.00 | +1.00 | +1.00 | +0.09 | – | +0.04 |
| 110 | Kayn | +0.79 | +1.00 | +1.00 | +1.00 | +0.07 | – | +0.07 |
| 111 | Elise | +0.79 | +1.00 | +1.00 | +1.00 | +0.13 | +0.71 | +0.04 |
| 112 | Taric | +0.79 | +1.00 | +1.00 | +1.00 | +0.06 | – | +0.06 |
| 113 | Gragas | +0.79 | +1.00 | +1.00 | +1.00 | +0.04 | – | +0.07 |
| 114 | Shaco | +0.79 | +1.00 | +1.00 | +1.00 | +0.02 | – | +0.10 |
| 115 | Cho'Gath | +0.79 | +1.00 | +1.00 | +1.00 | +0.05 | – | +0.01 |
| 116 | Fizz | +0.79 | +1.00 | +1.00 | +1.00 | +0.07 | – | −0.09 |
| 117 | Neeko | +0.78 | +1.00 | +1.00 | +0.74 | +0.22 | +1.00 | +0.04 |
| 118 | Renekton | +0.78 | +1.00 | +1.00 | +1.00 | +0.07 | – | −0.11 |
| 119 | Amumu | +0.77 | +1.00 | +0.95 | +0.95 | +0.02 | – | +0.24 |
| 120 | K'Sante | +0.77 | +1.00 | +1.00 | +1.00 | +0.16 | – | −0.65 |
| 121 | Maokai | +0.76 | +1.00 | +1.00 | +1.00 | +0.01 | – | −0.29 |
| 122 | Brand | +0.74 | +0.86 | +0.95 | +0.96 | +0.04 | +0.99 | −0.10 |
| 123 | Akali | +0.65 | +0.82 | +1.00 | +0.54 | +0.09 | – | +0.19 |
| 124 | Mel | +0.64 | +1.00 | +1.00 | +1.00 | +0.19 | −1.00 | +0.22 |
| 125 | Riven | +0.56 | +0.00 | +1.00 | +1.00 | +0.15 | – | +0.59 |
| 126 | Nami | +0.52 | +0.19 | +1.00 | +0.97 | +0.06 | +0.28 | −0.13 |
| 127 | Miss Fortune | +0.44 | +1.00 | +1.00 | −1.00 | +0.17 | +1.00 | +0.29 |
| 128 | Lucian | +0.44 | +1.00 | +1.00 | −1.00 | +0.13 | +1.00 | +0.41 |
| 129 | Singed | +0.39 | +0.28 | +0.28 | +1.00 | +0.05 | – | +0.08 |
| 130 | Kha'Zix | +0.37 | +1.00 | +1.00 | −1.00 | +0.04 | – | +0.56 |
| 131 | Yunara | +0.35 | +1.00 | −1.00 | +1.00 | +0.27 | +1.00 | +0.26 |
| 132 | Ziggs | +0.33 | +1.00 | −1.00 | +1.00 | +0.19 | +1.00 | +0.05 |
| 133 | Twitch | +0.33 | +1.00 | −1.00 | +1.00 | +0.13 | +1.00 | +0.17 |
| 134 | Sivir | +0.30 | +1.00 | −1.00 | +1.00 | +0.08 | +1.00 | −0.18 |
| 135 | Lux | +0.26 | +0.99 | −0.24 | −0.27 | +0.12 | +1.00 | +0.15 |
| 136 | Ahri | +0.26 | +0.14 | +0.60 | +0.13 | +0.13 | +0.16 | +0.26 |
| 137 | Hwei | +0.22 | +0.23 | +0.05 | +0.53 | +0.11 | +0.21 | +0.15 |
| 138 | Malzahar | +0.15 | +1.00 | +0.79 | −1.00 | +0.04 | −1.00 | −0.14 |
| 139 | Anivia | +0.09 | +0.16 | +0.06 | +0.04 | +0.05 | +0.01 | +0.33 |
| 140 | Veigar | +0.02 | +0.02 | −0.03 | +0.01 | +0.08 | +0.04 | −0.02 |
| 141 | Briar | −0.00 | −0.06 | −0.68 | +1.00 | −0.12 | – | +0.04 |
| 142 | Karthus | −0.07 | −0.14 | −0.12 | −0.13 | +0.20 | −0.12 | +0.16 |
| 143 | Ryze | −0.07 | +0.99 | −1.00 | −1.00 | +0.20 | +1.00 | +0.09 |
| 144 | Seraphine | −0.08 | +1.00 | −1.00 | −1.00 | +0.11 | +1.00 | +0.17 |
| 145 | Jhin | −0.09 | +1.00 | −1.00 | −0.94 | +0.09 | +1.00 | −0.23 |
| 146 | Zyra | −0.10 | +0.16 | +0.09 | −1.00 | +0.09 | +0.13 | +0.23 |
| 147 | Lissandra | −0.11 | +0.19 | −1.00 | +0.23 | +0.06 | +0.29 | +0.25 |
| 148 | Aurelion Sol | −0.11 | +1.00 | −1.00 | −1.00 | +0.51 | +0.07 | +0.16 |
| 149 | Nidalee | −0.15 | +1.00 | −1.00 | −1.00 | +0.02 | +0.61 | −0.19 |
| 150 | Hecarim | −0.16 | +1.00 | −1.00 | −1.00 | +0.12 | – | +0.72 |
| 151 | Renata Glasc | −0.18 | +0.72 | −1.00 | −1.00 | +0.14 | +0.75 | −0.01 |
| 152 | LeBlanc | −0.21 | −1.00 | +0.00 | +0.00 | +0.00 | +0.42 | −0.01 |
| 153 | Naafiri | −0.22 | +1.00 | −1.00 | −1.00 | +0.08 | – | −0.17 |
| 154 | Nautilus | −0.27 | +1.00 | −1.00 | −1.00 | +0.17 | −1.00 | +0.17 |
| 155 | Fiddlesticks | −0.27 | +1.00 | −1.00 | −1.00 | +0.08 | −1.00 | +0.31 |
| 156 | Xerath | −0.28 | +0.97 | −1.00 | −1.00 | +0.09 | −1.00 | +0.29 |
| 157 | Blitzcrank | −0.28 | +1.00 | −1.00 | −1.00 | +0.07 | −1.00 | +0.17 |
| 158 | Akshan | −0.29 | +1.00 | −1.00 | −1.00 | +0.11 | −1.00 | −0.21 |
| 159 | Vel'Koz | −0.35 | +0.22 | −1.00 | −1.00 | +0.21 | +0.14 | +0.08 |
| 160 | Soraka | −0.40 | +0.15 | −1.00 | −1.00 | +0.09 | +0.08 | −0.11 |
| 161 | Yuumi | −0.54 | +0.00 | −1.00 | −1.00 | +0.04 | −1.00 | +0.18 |
| 162 | Tristana | −0.58 | −1.00 | −1.00 | −1.00 | +0.08 | +1.00 | +0.22 |
| 163 | Cassiopeia | −0.59 | −0.32 | −1.00 | −1.00 | +0.16 | −1.00 | +0.30 |
| 164 | Vex | −0.60 | −0.69 | −1.00 | −1.00 | +0.10 | +0.01 | +0.16 |
| 165 | Qiyana | −0.75 | −1.00 | −1.00 | −1.00 | +0.05 | – | +0.30 |
| 166 | Nunu & Willump | −0.77 | −1.00 | −1.00 | −1.00 | +0.14 | – | −0.19 |
| 167 | Talon | −0.77 | −1.00 | −1.00 | −1.00 | +0.01 | – | +0.07 |
| 168 | Katarina | −0.78 | −1.00 | −1.00 | −1.00 | +0.02 | – | −0.04 |
| 169 | Evelynn | −0.78 | −1.00 | −1.00 | −1.00 | −0.05 | – | +0.14 |
| 170 | Taliyah | −0.79 | −1.00 | −1.00 | −1.00 | +0.08 | −1.00 | +0.04 |
| 171 | Pyke | −0.80 | −1.00 | −1.00 | −1.00 | −0.14 | – | +0.00 |
| 172 | Vladimir | −0.80 | −1.00 | −1.00 | −1.00 | +0.00 | −1.00 | −0.09 |

## Interaction ledger estimates

Every champion ranked by what its kit does against Ekko's, from the interaction ledger: projectile blocks, spell shields,
parries, dash stops, crowd control and its defenses, range and more (PLAN.md §5). This ranking is **partial**: it weighs the
interactions but doesn't play the fight out. The duel simulator replaces it as each champion's behavior is verified.

"For" sums the interactions in the champion's favor, "against" those in Ekko's; net = for − against.
A hard counter shuts down part of a kit every time it is used (projectile block, attack dodge, attack block, blind, disarm, attack speed slow, attack reflect, dash stop, grounding, range) with an impact of 0.4 or more (0.5 for range).
Run `npm run matchup -- <champion> Ekko` for the full ledger of a matchup, with sources.

### Top 10

#### 1. Sivir (net +1.56)

- **0.90** spell shield: Spell Shield's spell shield blocks Ekko's Chronobreak. Spell shield for 1.5 s, long enough to use ahead of Chronobreak. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Ekko R Chronobreak)
- **0.51** spell shield: Spell Shield's spell shield blocks Ekko's Phase Dive. Spell shield for 1.5 s, long enough to use ahead of Phase Dive. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Ekko E Phase Dive)
- **0.39** spell shield: Spell Shield's spell shield blocks Ekko's Parallel Convergence. Spell shield for 1.5 s, long enough to use ahead of Parallel Convergence. A spell shield blocks only the first enemy ability that reaches it. (Sivir E Spell Shield → Ekko W Parallel Convergence)

#### 2. Yuumi (net +1.46)

- **0.90** untargetable: You and Me! makes Yuumi untargetable, dodging Ekko's Chronobreak. Untargetable for ?; Chronobreak takes 0.5 s to land, enough to react. Does not destroy inbound projectiles, special cased to be targetable to turrets. (Yuumi W You and Me! → Ekko R Chronobreak)
- **0.48** untargetable: You and Me! makes Yuumi untargetable, dodging Ekko's Phase Dive. Untargetable for ?; Phase Dive lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. Does not destroy inbound projectiles, special cased to be targetable to turrets. (Yuumi W You and Me! → Ekko E Phase Dive)
- **0.45** untargetable: You and Me! makes Yuumi untargetable, dodging Ekko's Parallel Convergence. Untargetable for ?; Parallel Convergence takes 0.25 s to land, enough to react. Does not destroy inbound projectiles, special cased to be targetable to turrets. (Yuumi W You and Me! → Ekko W Parallel Convergence)

#### 3. Vladimir (net +1.39)

- **0.90** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Ekko's Chronobreak. Untargetable for 2 s, long enough to use ahead of Chronobreak. (Vladimir W Sanguine Pool → Ekko R Chronobreak)
- **0.53** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Ekko's Phase Dive. Untargetable for 2 s, long enough to use ahead of Phase Dive. (Vladimir W Sanguine Pool → Ekko E Phase Dive)
- **0.42** untargetable: Sanguine Pool makes Vladimir untargetable, dodging Ekko's Parallel Convergence. Untargetable for 2 s, long enough to use ahead of Parallel Convergence. (Vladimir W Sanguine Pool → Ekko W Parallel Convergence)

#### 4. Nocturne (net +1.31)

- **0.90** spell shield: Shroud of Darkness's spell shield blocks Ekko's Chronobreak. Spell shield for 1.5 s, long enough to use ahead of Chronobreak. A spell shield blocks only the first enemy ability that reaches it. (Nocturne W Shroud of Darkness → Ekko R Chronobreak)
- **0.60** spell shield: Shroud of Darkness's spell shield blocks Ekko's Phase Dive. Spell shield for 1.5 s, long enough to use ahead of Phase Dive. A spell shield blocks only the first enemy ability that reaches it. (Nocturne W Shroud of Darkness → Ekko E Phase Dive)
- **0.45** spell shield: Shroud of Darkness's spell shield blocks Ekko's Parallel Convergence. Spell shield for 1.5 s, long enough to use ahead of Parallel Convergence. A spell shield blocks only the first enemy ability that reaches it. (Nocturne W Shroud of Darkness → Ekko W Parallel Convergence)

#### 5. Master Yi (net +1.26)

- **0.90** untargetable: Alpha Strike makes Master Yi untargetable, dodging Ekko's Chronobreak. Untargetable for ?; Chronobreak takes 0.5 s to land, enough to react. (Master Yi Q Alpha Strike → Ekko R Chronobreak)
- **0.39** untargetable: Alpha Strike makes Master Yi untargetable, dodging Ekko's Parallel Convergence. Untargetable for ?; Parallel Convergence takes 0.25 s to land, enough to react. (Master Yi Q Alpha Strike → Ekko W Parallel Convergence)
- **0.30** untargetable: Alpha Strike makes Master Yi untargetable, dodging Ekko's Phase Dive. Untargetable for ?; Phase Dive lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. (Master Yi Q Alpha Strike → Ekko E Phase Dive)

#### 6. Fiora (net +1.25)

- **0.90** parry: Riposte parries Ekko's Chronobreak. Parry for 0.75 s; Chronobreak takes 0.5 s to land, enough to react. (Fiora W Riposte → Ekko R Chronobreak)
- **0.52** parry: Riposte parries Ekko's Parallel Convergence and stuns back. Parry for 0.75 s; Parallel Convergence takes 0.25 s to land, enough to react. Negating Parallel Convergence's immobilizing effect turns Riposte's slow into a stun (2 s). (Fiora W Riposte → Ekko W Parallel Convergence)
- **0.32** parry: Riposte parries Ekko's Phase Dive. Parry for 0.75 s; Phase Dive lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. (Fiora W Riposte → Ekko E Phase Dive)

#### 7. Fizz (net +1.24)

- **0.90** untargetable: Playful makes Fizz untargetable, dodging Ekko's Chronobreak. Untargetable for 0.75 s; Chronobreak takes 0.5 s to land, enough to react. (Fizz E Playful → Ekko R Chronobreak)
- **0.45** untargetable: Playful makes Fizz untargetable, dodging Ekko's Parallel Convergence. Untargetable for 0.75 s; Parallel Convergence takes 0.25 s to land, enough to react. (Fizz E Playful → Ekko W Parallel Convergence)
- **0.44** untargetable: Playful makes Fizz untargetable, dodging Ekko's Phase Dive. Untargetable for 0.75 s; Phase Dive lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. (Fizz E Playful → Ekko E Phase Dive)

#### 8. Maokai (net +1.22)

- **0.90** untargetable: Twisted Advance makes Maokai untargetable, dodging Ekko's Chronobreak. Untargetable for 1.4 s; Chronobreak takes 0.5 s to land, enough to react. (Maokai W Twisted Advance → Ekko R Chronobreak)
- **0.45** untargetable: Twisted Advance makes Maokai untargetable, dodging Ekko's Parallel Convergence. Untargetable for 1.4 s; Parallel Convergence takes 0.25 s to land, enough to react. (Maokai W Twisted Advance → Ekko W Parallel Convergence)
- **0.39** untargetable: Twisted Advance makes Maokai untargetable, dodging Ekko's Phase Dive. Untargetable for 1.4 s; Phase Dive lands within 0 s, faster than a 0.25 s reaction, so it needs prediction. (Maokai W Twisted Advance → Ekko E Phase Dive)

#### 9. Pantheon (net +1.21)

- **0.90** invulnerable: Aegis Assault makes Pantheon invulnerable to Ekko's Chronobreak. Invulnerable for 1.5 s, long enough to use ahead of Chronobreak. Only invulnerable to non-turret damage coming from a specific direction. (Pantheon E Aegis Assault → Ekko R Chronobreak)
- **0.51** invulnerable: Aegis Assault makes Pantheon invulnerable to Ekko's Phase Dive. Invulnerable for 1.5 s, long enough to use ahead of Phase Dive. Only invulnerable to non-turret damage coming from a specific direction. (Pantheon E Aegis Assault → Ekko E Phase Dive)
- **0.20** invulnerable: Aegis Assault makes Pantheon invulnerable to Ekko's Parallel Convergence (its crowd control still applies). Invulnerable for 1.5 s, long enough to use ahead of Parallel Convergence. Only invulnerable to non-turret damage coming from a specific direction. (Pantheon E Aegis Assault → Ekko W Parallel Convergence)

#### 10. Bard (net +1.18)

- **0.70** untargetable: Tempered Fate makes Bard untargetable, dodging Ekko's Chronobreak. Untargetable for 2.5 s, long enough to use ahead of Chronobreak. (Bard R Tempered Fate → Ekko R Chronobreak)
- **0.36** untargetable: Tempered Fate makes Bard untargetable, dodging Ekko's Phase Dive. Untargetable for 2.5 s, long enough to use ahead of Phase Dive. (Bard R Tempered Fate → Ekko E Phase Dive)
- **0.24** range: Bard's basic attacks reach 375 units farther than Ekko's (500 vs 125 attack range). Ekko closes the gap with Chronobreak, Phase Dive. (Bard basic attacks → Ekko basic attacks)

### Full ranking

| # | Champion | Net | For | Against | Hard counters |
|--:|---|--:|--:|--:|---|
| 1 | Sivir | +1.56 | 1.56 | 0.00 |  |
| 2 | Yuumi | +1.46 | 1.46 | 0.00 |  |
| 3 | Vladimir | +1.39 | 1.39 | 0.00 |  |
| 4 | Nocturne | +1.31 | 1.31 | 0.00 |  |
| 5 | Master Yi | +1.26 | 1.26 | 0.00 |  |
| 6 | Fiora | +1.25 | 1.25 | 0.00 |  |
| 7 | Fizz | +1.24 | 1.24 | 0.00 |  |
| 8 | Maokai | +1.22 | 1.22 | 0.00 |  |
| 9 | Pantheon | +1.21 | 1.21 | 0.00 |  |
| 10 | Bard | +1.18 | 1.18 | 0.00 |  |
| 11 | Singed | +1.18 | 1.18 | 0.00 | grounding (Mega Adhesive) |
| 12 | Gwen | +1.17 | 1.17 | 0.00 |  |
| 13 | Kayle | +1.15 | 1.15 | 0.00 |  |
| 14 | Xayah | +1.12 | 1.12 | 0.00 |  |
| 15 | Lissandra | +1.11 | 1.11 | 0.00 |  |
| 16 | Aurora | +0.98 | 0.98 | 0.00 |  |
| 17 | Teemo | +0.97 | 0.97 | 0.00 | blind (Blinding Dart), blind (Blinding Dart) |
| 18 | Rek'Sai | +0.94 | 0.94 | 0.00 |  |
| 19 | Evelynn | +0.87 | 0.87 | 0.00 |  |
| 20 | Jax | +0.87 | 0.87 | 0.00 | attack dodge (Counter Strike) |
| 21 | Kayn | +0.87 | 0.87 | 0.00 |  |
| 22 | Shaco | +0.87 | 0.87 | 0.00 |  |
| 23 | Shen | +0.83 | 0.83 | 0.00 | attack block (Spirit's Refuge) |
| 24 | Xin Zhao | +0.83 | 0.83 | 0.00 |  |
| 25 | Camille | +0.82 | 0.82 | 0.00 |  |
| 26 | Zed | +0.79 | 0.79 | 0.00 |  |
| 27 | Cassiopeia | +0.77 | 0.77 | 0.00 | grounding (Miasma) |
| 28 | Nilah | +0.70 | 0.70 | 0.00 | attack dodge (Jubilant Veil) |
| 29 | Morgana | +0.59 | 0.59 | 0.00 |  |
| 30 | Malzahar | +0.58 | 0.58 | 0.00 |  |
| 31 | Poppy | +0.57 | 0.57 | 0.00 | dash stop (Steadfast Presence) |
| 32 | Lulu | +0.54 | 0.54 | 0.00 |  |
| 33 | Varus | +0.54 | 0.54 | 0.00 |  |
| 34 | Jinx | +0.52 | 0.52 | 0.00 |  |
| 35 | Udyr | +0.51 | 0.51 | 0.00 |  |
| 36 | Viktor | +0.51 | 0.51 | 0.00 |  |
| 37 | Milio | +0.50 | 0.50 | 0.00 |  |
| 38 | Hwei | +0.48 | 0.48 | 0.00 |  |
| 39 | Samira | +0.47 | 0.47 | 0.00 |  |
| 40 | Ahri | +0.45 | 0.45 | 0.00 |  |
| 41 | Vex | +0.45 | 0.45 | 0.00 |  |
| 42 | Mel | +0.44 | 0.44 | 0.00 |  |
| 43 | Veigar | +0.44 | 0.44 | 0.00 |  |
| 44 | Braum | +0.42 | 0.42 | 0.00 | projectile block (Unbreakable) |
| 45 | Kalista | +0.41 | 0.41 | 0.00 |  |
| 46 | Rengar | +0.40 | 0.40 | 0.00 |  |
| 47 | Gangplank | +0.39 | 0.39 | 0.00 |  |
| 48 | Zac | +0.37 | 0.37 | 0.00 |  |
| 49 | Katarina | +0.36 | 0.36 | 0.00 |  |
| 50 | Aphelios | +0.34 | 0.34 | 0.00 |  |
| 51 | Nasus | +0.33 | 0.33 | 0.00 |  |
| 52 | Warwick | +0.33 | 0.33 | 0.00 |  |
| 53 | Kled | +0.32 | 0.32 | 0.00 |  |
| 54 | Rammus | +0.32 | 0.32 | 0.00 |  |
| 55 | Kindred | +0.31 | 0.31 | 0.00 |  |
| 56 | Twisted Fate | +0.29 | 0.29 | 0.00 |  |
| 57 | Twitch | +0.29 | 0.29 | 0.00 |  |
| 58 | Vayne | +0.29 | 0.29 | 0.00 |  |
| 59 | Yasuo | +0.29 | 0.29 | 0.00 |  |
| 60 | Zeri | +0.29 | 0.29 | 0.00 |  |
| 61 | Garen | +0.27 | 0.27 | 0.00 |  |
| 62 | Sion | +0.27 | 0.27 | 0.00 |  |
| 63 | Sona | +0.27 | 0.27 | 0.00 |  |
| 64 | Kai'Sa | +0.26 | 0.26 | 0.00 |  |
| 65 | Olaf | +0.26 | 0.26 | 0.00 |  |
| 66 | Quinn | +0.26 | 0.26 | 0.00 |  |
| 67 | Renata Glasc | +0.26 | 0.26 | 0.00 |  |
| 68 | Zaahen | +0.26 | 0.26 | 0.00 |  |
| 69 | Ashe | +0.24 | 0.24 | 0.00 |  |
| 70 | Caitlyn | +0.24 | 0.24 | 0.00 |  |
| 71 | Draven | +0.24 | 0.24 | 0.00 |  |
| 72 | Janna | +0.24 | 0.24 | 0.00 |  |
| 73 | Lucian | +0.24 | 0.24 | 0.00 |  |
| 74 | Tristana | +0.24 | 0.24 | 0.00 |  |
| 75 | Yunara | +0.24 | 0.24 | 0.00 |  |
| 76 | Akshan | +0.22 | 0.22 | 0.00 |  |
| 77 | Corki | +0.22 | 0.22 | 0.00 |  |
| 78 | Elise | +0.22 | 0.22 | 0.00 |  |
| 79 | Ezreal | +0.22 | 0.22 | 0.00 |  |
| 80 | Gnar | +0.22 | 0.22 | 0.00 |  |
| 81 | Miss Fortune | +0.22 | 0.22 | 0.00 |  |
| 82 | Senna | +0.22 | 0.22 | 0.00 |  |
| 83 | Smolder | +0.22 | 0.22 | 0.00 |  |
| 84 | Zilean | +0.22 | 0.22 | 0.00 |  |
| 85 | Zoe | +0.22 | 0.22 | 0.00 |  |
| 86 | Heimerdinger | +0.21 | 0.21 | 0.00 |  |
| 87 | Malphite | +0.21 | 0.21 | 0.00 |  |
| 88 | Alistar | +0.20 | 0.20 | 0.00 |  |
| 89 | Jayce | +0.20 | 0.20 | 0.00 |  |
| 90 | Nidalee | +0.20 | 0.20 | 0.00 |  |
| 91 | Kennen | +0.19 | 0.19 | 0.00 |  |
| 92 | Lux | +0.19 | 0.19 | 0.00 |  |
| 93 | Seraphine | +0.19 | 0.19 | 0.00 |  |
| 94 | Amumu | +0.18 | 0.18 | 0.00 |  |
| 95 | Azir | +0.18 | 0.18 | 0.00 |  |
| 96 | Jhin | +0.18 | 0.18 | 0.00 |  |
| 97 | Kog'Maw | +0.18 | 0.18 | 0.00 |  |
| 98 | Orianna | +0.18 | 0.18 | 0.00 |  |
| 99 | Soraka | +0.18 | 0.18 | 0.00 |  |
| 100 | Taliyah | +0.18 | 0.18 | 0.00 |  |
| 101 | Vel'Koz | +0.18 | 0.18 | 0.00 |  |
| 102 | Xerath | +0.18 | 0.18 | 0.00 |  |
| 103 | Yone | +0.18 | 0.18 | 0.00 |  |
| 104 | Ziggs | +0.18 | 0.18 | 0.00 |  |
| 105 | Nunu & Willump | +0.17 | 0.17 | 0.00 |  |
| 106 | Anivia | +0.16 | 0.16 | 0.00 |  |
| 107 | Graves | +0.16 | 0.16 | 0.00 |  |
| 108 | Ryze | +0.16 | 0.16 | 0.00 |  |
| 109 | Zyra | +0.16 | 0.16 | 0.00 |  |
| 110 | Annie | +0.15 | 0.15 | 0.00 |  |
| 111 | Aurelion Sol | +0.15 | 0.15 | 0.00 |  |
| 112 | Brand | +0.15 | 0.15 | 0.00 |  |
| 113 | Karma | +0.15 | 0.15 | 0.00 |  |
| 114 | LeBlanc | +0.15 | 0.15 | 0.00 |  |
| 115 | Nami | +0.15 | 0.15 | 0.00 |  |
| 116 | Neeko | +0.15 | 0.15 | 0.00 |  |
| 117 | Syndra | +0.15 | 0.15 | 0.00 |  |
| 118 | Swain | +0.14 | 0.14 | 0.00 |  |
| 119 | Fiddlesticks | +0.13 | 0.13 | 0.00 |  |
| 120 | Ivern | +0.13 | 0.13 | 0.00 |  |
| 121 | Karthus | +0.13 | 0.13 | 0.00 |  |
| 122 | Thresh | +0.13 | 0.13 | 0.00 |  |
| 123 | Urgot | +0.10 | 0.10 | 0.00 |  |
| 124 | Skarner | +0.09 | 0.09 | 0.00 |  |
| 125 | Mordekaiser | +0.08 | 0.08 | 0.00 |  |
| 126 | Rakan | +0.08 | 0.08 | 0.00 |  |
| 127 | Lillia | +0.07 | 0.07 | 0.00 |  |
| 128 | Viego | +0.06 | 0.06 | 0.00 |  |
| 129 | Irelia | +0.03 | 0.03 | 0.00 |  |
| 130 | Aatrox | 0.00 | 0.00 | 0.00 |  |
| 131 | Akali | 0.00 | 0.00 | 0.00 |  |
| 132 | Ambessa | 0.00 | 0.00 | 0.00 |  |
| 133 | Bel'Veth | 0.00 | 0.00 | 0.00 |  |
| 134 | Blitzcrank | 0.00 | 0.00 | 0.00 |  |
| 135 | Briar | 0.00 | 0.00 | 0.00 |  |
| 136 | Cho'Gath | 0.00 | 0.00 | 0.00 |  |
| 137 | Darius | 0.00 | 0.00 | 0.00 |  |
| 138 | Diana | 0.00 | 0.00 | 0.00 |  |
| 139 | Dr. Mundo | 0.00 | 0.00 | 0.00 |  |
| 140 | Galio | 0.00 | 0.00 | 0.00 |  |
| 141 | Gragas | 0.00 | 0.00 | 0.00 |  |
| 142 | Hecarim | 0.00 | 0.00 | 0.00 |  |
| 143 | Illaoi | 0.00 | 0.00 | 0.00 |  |
| 144 | Jarvan IV | 0.00 | 0.00 | 0.00 |  |
| 145 | Kassadin | 0.00 | 0.00 | 0.00 |  |
| 146 | Kha'Zix | 0.00 | 0.00 | 0.00 |  |
| 147 | K'Sante | 0.00 | 0.00 | 0.00 |  |
| 148 | Lee Sin | 0.00 | 0.00 | 0.00 |  |
| 149 | Leona | 0.00 | 0.00 | 0.00 |  |
| 150 | Locke | 0.00 | 0.00 | 0.00 |  |
| 151 | Wukong | 0.00 | 0.00 | 0.00 |  |
| 152 | Naafiri | 0.00 | 0.00 | 0.00 |  |
| 153 | Nautilus | 0.00 | 0.00 | 0.00 |  |
| 154 | Ornn | 0.00 | 0.00 | 0.00 |  |
| 155 | Pyke | 0.00 | 0.00 | 0.00 |  |
| 156 | Qiyana | 0.00 | 0.00 | 0.00 |  |
| 157 | Rell | 0.00 | 0.00 | 0.00 |  |
| 158 | Renekton | 0.00 | 0.00 | 0.00 |  |
| 159 | Riven | 0.00 | 0.00 | 0.00 |  |
| 160 | Rumble | 0.00 | 0.00 | 0.00 |  |
| 161 | Sejuani | 0.00 | 0.00 | 0.00 |  |
| 162 | Sett | 0.00 | 0.00 | 0.00 |  |
| 163 | Shyvana | 0.00 | 0.00 | 0.00 |  |
| 164 | Sylas | 0.00 | 0.00 | 0.00 |  |
| 165 | Tahm Kench | 0.00 | 0.00 | 0.00 |  |
| 166 | Talon | 0.00 | 0.00 | 0.00 |  |
| 167 | Taric | 0.00 | 0.00 | 0.00 |  |
| 168 | Trundle | 0.00 | 0.00 | 0.00 |  |
| 169 | Tryndamere | 0.00 | 0.00 | 0.00 |  |
| 170 | Vi | 0.00 | 0.00 | 0.00 |  |
| 171 | Volibear | 0.00 | 0.00 | 0.00 |  |
| 172 | Yorick | 0.00 | 0.00 | 0.00 |  |

/** Each fighter supplies the starting history required by their selected runes. */
export interface RuneEquipOptions {
  legendPoints?: number;
  /** Explicit pre-duel Energized history for Fleet Footwork, from 0 through 100. */
  energizedCharges?: number;
  /** Qualifying deaths already absorbed by Overgrowth before the duel. */
  overgrowthDeaths?: number;
  /** Elapsed match time at duel start for Conditioning. */
  matchSeconds?: number;
}

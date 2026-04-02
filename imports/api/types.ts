/** Row shape pushed by the reactive MySQL publication (joined query). */
export interface CustomerRow {
  id: number;
  fname: string;
  lname: string;
  /** FK to positions.id (for edit form). */
  position_id: number;
  position_name: string;
}

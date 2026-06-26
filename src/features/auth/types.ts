/**
 * A row from the `profiles` table (auto-created by a DB trigger from sign-up
 * metadata). Regenerate database.types.ts to get the exact schema-derived type.
 */
export type Profile = {
  id: string;
  first_name: string | null;
  last_name: string | null;
  date_of_birth: string | null;
  created_at?: string | null;
  updated_at?: string | null;
};

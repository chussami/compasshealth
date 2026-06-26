/**
 * Placeholder Supabase schema types.
 *
 * Regenerate once the database schema exists:
 *   npx supabase login          # or export SUPABASE_ACCESS_TOKEN=...
 *   npm run db:types
 *
 * Until then this permissive shape lets the typed client compile and query
 * any table without per-table type errors.
 */
export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
  public: {
    Tables: {
      [table: string]: {
        Row: Record<string, Json>;
        Insert: Record<string, Json>;
        Update: Record<string, Json>;
        Relationships: [];
      };
    };
    Views: {
      [view: string]: {
        Row: Record<string, Json>;
      };
    };
    Functions: {
      [fn: string]: {
        Args: Record<string, Json>;
        Returns: Json;
      };
    };
    Enums: {
      [name: string]: string;
    };
    CompositeTypes: {
      [name: string]: Record<string, Json>;
    };
  };
};

import { getPool } from "@/lib/db";

export type User = {
  id: number;
  name: string;
  email: string;
  created_at: string;
};

export async function listUsers(): Promise<User[]> {
  const pool = getPool();
  const result = await pool.query<User>(
    `SELECT id, name, email, created_at
     FROM users
     ORDER BY id DESC`
  );
  return result.rows;
}

export async function createUser(input: { name: string; email: string }): Promise<User> {
  const pool = getPool();

  const result = await pool.query<User>(
    `INSERT INTO users (name, email)
     VALUES ($1, $2)
     RETURNING id, name, email, created_at`,
    [input.name.trim(), input.email.trim().toLowerCase()]
  );

  return result.rows[0];
}

export async function updateUser(
  id: number,
  input: { name: string; email: string }
): Promise<User | null> {
  const pool = getPool();

  const result = await pool.query<User>(
    `UPDATE users
     SET name = $1,
         email = $2
     WHERE id = $3
     RETURNING id, name, email, created_at`,
    [input.name.trim(), input.email.trim().toLowerCase(), id]
  );

  return result.rows[0] ?? null;
}

export async function deleteUser(id: number): Promise<boolean> {
  const pool = getPool();
  const result = await pool.query(`DELETE FROM users WHERE id = $1`, [id]);
  return (result.rowCount ?? 0) > 0;
}

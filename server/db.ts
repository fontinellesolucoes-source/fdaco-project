import { ENV } from "./_core/env";
import { drizzle } from "drizzle-orm/mysql2";
import mysql from "mysql2/promise";
import { users } from "../drizzle/schema";
import { eq } from "drizzle-orm";

const pool = mysql.createPool({
  uri: ENV.databaseUrl,
  waitForConnections: true,
  connectionLimit: 10,
});

export const database = drizzle(pool);

export async function getUserByOpenId(openId: string) {
  const result = await database
    .select()
    .from(users)
    .where(eq(users.openId, openId))
    .limit(1);
  return result[0] ?? null;
}

export async function upsertUser(data: {
  openId: string;
  name?: string | null;
  email?: string | null;
  loginMethod?: string | null;
  lastSignedIn?: Date;
}) {
  const existing = await getUserByOpenId(data.openId);

  if (existing) {
    await database
      .update(users)
      .set({
        ...(data.name !== undefined && { name: data.name }),
        ...(data.email !== undefined && { email: data.email }),
        ...(data.loginMethod !== undefined && { loginMethod: data.loginMethod }),
        ...(data.lastSignedIn !== undefined && { lastSignedIn: data.lastSignedIn }),
      })
      .where(eq(users.openId, data.openId));
  } else {
    await database.insert(users).values({
      openId: data.openId,
      name: data.name ?? null,
      email: data.email ?? null,
      loginMethod: data.loginMethod ?? null,
      lastSignedIn: data.lastSignedIn ?? new Date(),
    });
  }

  return getUserByOpenId(data.openId);
}

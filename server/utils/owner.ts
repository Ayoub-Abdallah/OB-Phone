import { eq } from 'drizzle-orm';
import { users } from '../database/schema';

/**
 * Owner account bootstrapped from the environment.
 *
 * Set OWNER_EMAIL / OWNER_PASSWORD and that account can always sign in as an
 * admin, on any deployment, even against a fresh database. The environment is
 * the source of truth: the account is created if missing, re-activated and
 * re-promoted to admin if someone changed it, and its password is re-hashed
 * whenever OWNER_PASSWORD changes.
 *
 * This is the recovery hatch for a locked-out shop. Because anyone holding
 * these env vars holds the admin account, keep OWNER_PASSWORD strong and treat
 * it like any other production secret.
 */
export function ownerCredentials(): { email: string; password: string; name: string } | null {
  const email = process.env.OWNER_EMAIL?.toLowerCase().trim();
  const password = process.env.OWNER_PASSWORD;
  if (!email || !password) return null;
  return {
    email,
    password,
    name: process.env.OWNER_NAME?.trim() || 'Owner',
  };
}

/**
 * Make sure the env-defined owner exists and matches the environment.
 * Safe to call on every login attempt: it only writes when something differs.
 */
export async function ensureOwnerUser(): Promise<void> {
  const owner = ownerCredentials();
  if (!owner) return;

  const db = useDB();
  const existing = await db
    .select()
    .from(users)
    .where(eq(users.email, owner.email))
    .get();

  if (!existing) {
    await db.insert(users).values({
      id: generateId('user'),
      email: owner.email,
      passwordHash: await hashPassword(owner.password),
      name: owner.name,
      role: 'admin',
      isActive: true,
    });
    return;
  }

  // Re-sync anything that drifted from the environment
  const passwordMatches = await verifyPassword(existing.passwordHash, owner.password).catch(
    () => false
  );
  const needsUpdate =
    !passwordMatches || existing.role !== 'admin' || existing.isActive !== true;

  if (needsUpdate) {
    await db
      .update(users)
      .set({
        passwordHash: passwordMatches
          ? existing.passwordHash
          : await hashPassword(owner.password),
        role: 'admin',
        isActive: true,
        updatedAt: new Date(),
      })
      .where(eq(users.id, existing.id));
  }
}

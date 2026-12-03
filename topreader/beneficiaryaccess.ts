// import { prisma } from "@/lib/prisma"; // ADAPT: path to your Prisma client singleton
// import { requireSession } from "@/lib/session"; // ADAPT: your session guard

// export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// /**
//  * Resolve the logged-in lead author to a User row.
//  * ADAPT: I haven't seen requireSession(). This assumes the session exposes the
//  * user's email. User.id may not equal the Keycloak `sub`, so email is used.
//  */
// export async function getCaller(): Promise<{ id: string } | null> {
//   try {
//     const session = (await requireSession()) as unknown as { email?: string };
//     if (!session?.email) return null;
//     return await prisma.user.findFirst({
//       where: { email: { equals: session.email, mode: "insensitive" }, role: "AUTHOR" },
//       select: { id: true },
//     });
//   } catch {
//     return null;
//   }
// }

// /**
//  * Returns the co-author's verified bank info ONLY if every check passes:
//  *  - a user with that email exists and is an AUTHOR
//  *  - they are not the caller
//  *  - they are a co-author on a book where the caller is the primary author
//  *  - their bank info has been verified
//  * Any failure returns null, so callers can't tell "no such user" from "not allowed".
//  * To allow lookups of any author, remove the `shares` check (not recommended).
//  */
// export async function findLinkableAccount(callerId: string, email: string) {
//   const target = await prisma.user.findFirst({
//     where: { email: { equals: email.trim(), mode: "insensitive" }, role: "AUTHOR" },
//     select: { id: true, authorBankInfo: true },
//   });
//   if (!target?.authorBankInfo?.verifiedAt) return null;
//   if (target.id === callerId) return null;

//   const shares = await prisma.book.findFirst({
//     where: { authorId: callerId, coAuthors: { some: { id: target.id } } },
//     select: { id: true },
//   });
//   if (!shares) return null;

//   return target.authorBankInfo;
// }

// export function maskAccount(accountNumber: string) {
//   return `******${accountNumber.slice(-4)}`;
// }
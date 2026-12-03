// // app/api/beneficiary/link/route.ts
// export const runtime = "nodejs";

// import { NextRequest, NextResponse } from "next/server";
// import { EMAIL_RE, findLinkableAccount, getCaller } from "@/lib/beneficiaryAccess";

// type BeneficiaryPayload = {
//   account_name: string;
//   account_number: string;
//   acct_type: string;
//   bank_code: string;
//   bank_name: string;
//   currency: string;
//   email: string;
// };

// // TODO (needs your input): create the beneficiary in your backend, server-side, using the
// // caller's session token. This is the same call addBeneficiaryAccount() ends up making.
// async function createBeneficiaryInBackend(_payload: BeneficiaryPayload): Promise<void> {
//   throw new Error("createBeneficiaryInBackend is not implemented yet");
// }

// export async function POST(request: NextRequest) {
//   const caller = await getCaller();
//   if (!caller) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });

//   const body = await request.json().catch(() => null);
//   const email = typeof body?.email === "string" ? body.email : "";
//   const accountId = typeof body?.account_id === "string" ? body.account_id : "";
//   if (!EMAIL_RE.test(email) || !accountId) {
//     return NextResponse.json({ message: "Invalid request" }, { status: 400 });
//   }

//   // Re-run every authorization check; never trust the id sent by the browser.
//   const info = await findLinkableAccount(caller.id, email);
//   if (!info || info.id !== accountId) {
//     return NextResponse.json({ message: "Account not available" }, { status: 404 });
//   }

//   try {
//     await createBeneficiaryInBackend({
//       account_name: info.verifiedAccountName ?? info.accountHolderName,
//       account_number: info.accountNumber,
//       acct_type: "INTERNAL",
//       bank_code: info.bankCode,
//       bank_name: info.bankName,
//       currency: "NGN",
//       email: info.email,
//     });
//   } catch {
//     return NextResponse.json({ message: "Could not add beneficiary" }, { status: 502 });
//   }

//   return NextResponse.json({ status: "linked" });
// }
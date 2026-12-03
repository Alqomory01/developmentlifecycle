// // app/api/beneficiary/lookup/route.ts
// export const runtime = "nodejs";

// import { NextRequest, NextResponse } from "next/server";
// import { EMAIL_RE, findLinkableAccount, getCaller, maskAccount } from "@/lib/beneficiaryAccess";

// export async function POST(request: NextRequest) {
//   const caller = await getCaller();
//   if (!caller) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });

//   const body = await request.json().catch(() => null);
//   const email = typeof body?.email === "string" ? body.email : "";
//   if (!EMAIL_RE.test(email)) {
//     return NextResponse.json({ message: "Enter a valid email" }, { status: 400 });
//   }

//   // TODO: rate-limit this route (e.g. 10 requests/minute per caller.id)
//   const info = await findLinkableAccount(caller.id, email);

//   // Masked fields only. Never return the full account number to the browser.
//   const accounts = info
//     ? [
//         {
//           id: info.id,
//           account_name: info.verifiedAccountName ?? info.accountHolderName,
//           bank_name: info.bankName,
//           account_number_masked: maskAccount(info.accountNumber),
//         //   currency: "NGN",
//         },
//       ]
//     : [];

//   return NextResponse.json({ accounts });
// }
import type { Metadata } from "next";
import { AccountView } from "@/components/AccountView";

export const metadata: Metadata = { title: "Sign In" };

export default function AccountPage() {
  return <AccountView />;
}

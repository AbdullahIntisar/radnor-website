import type { Metadata } from "next";
import { PolicyPage } from "@/components/policies/PolicyPage";
import { getPolicy } from "@/data/policies";

const policy = getPolicy("privacy-policy");

export const metadata: Metadata = {
  title: policy.title,
  description: policy.description,
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return <PolicyPage policy={policy} />;
}

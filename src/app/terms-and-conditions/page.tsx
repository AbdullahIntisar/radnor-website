import type { Metadata } from "next";
import { PolicyPage } from "@/components/policies/PolicyPage";
import { getPolicy } from "@/data/policies";

const policy = getPolicy("terms-and-conditions");

export const metadata: Metadata = {
  title: policy.title,
  description: policy.description,
  alternates: { canonical: "/terms-and-conditions" },
};

export default function TermsPage() {
  return <PolicyPage policy={policy} />;
}

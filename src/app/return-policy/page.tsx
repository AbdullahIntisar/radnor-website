import type { Metadata } from "next";
import { PolicyPage } from "@/components/policies/PolicyPage";
import { getPolicy } from "@/data/policies";

const policy = getPolicy("return-policy");

export const metadata: Metadata = {
  title: policy.title,
  description: policy.description,
  alternates: { canonical: "/return-policy" },
};

export default function ReturnPolicyPage() {
  return <PolicyPage policy={policy} />;
}

import { redirect } from "next/navigation";

/** Old address: the quote list and the request form are now one page at /quote. */
export default function QuoteRequestRedirect() {
  redirect("/quote");
}

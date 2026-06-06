import { redirect } from "next/navigation";

// Root redirects straight to the auth page
export default function Home() {
  redirect("/auth");
}

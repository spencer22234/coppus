import { redirect } from "next/navigation"

export default function InstructionsPage() {
  // Instructions page is disabled - redirect to homepage
  redirect("/")
}

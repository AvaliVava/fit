import { redirect } from "next/navigation";

export default function HomeRedirect() {
  // If anyone tries to access the old blank homepage (/), 
  // they are immediately sent to the new landing page.
  redirect('/generate-program');
}

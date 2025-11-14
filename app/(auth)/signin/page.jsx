// app/signin/page.jsx (Server Component by default)
import { getServerSession } from "next-auth";
// import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { redirect } from "next/navigation";
import SignInForm from "@/componets/SigninForm";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
// import SignInForm from "@/components/SigninForm";
// import SignInForm from "./SignInForm"; // client component

export default async function SignInPage() {
  const session = await getServerSession(authOptions);

  if (session) {
    redirect("/");
  }

  return <SignInForm />;
}

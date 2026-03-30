import Link from "next/link";
import { Clock8 } from "lucide-react";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <header className="public-header">
        <nav>
          <Link href="/" className="public-header-logo">
            P<Clock8 className="logo" size={18} strokeWidth={2.75} />
            cket Heist
          </Link>
          <ul>
            <li>
              <Link href="/about">About</Link>
            </li>
            <li>
              <Link href="/members">Members</Link>
            </li>
            <li>
              <Link href="/login">Log In</Link>
            </li>
            <li>
              <Link href="/signup">Sign Up</Link>
            </li>
          </ul>
        </nav>
      </header>
      <main className="public">{children}</main>
    </>
  );
}

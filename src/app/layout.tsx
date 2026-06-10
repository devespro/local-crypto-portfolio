"use client";
import "./globals.css";
import { Provider } from "@/components/ui/provider";
import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";

const VALID_ROUTES = ["/login", "/dashboard"] as const;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const isAuth = localStorage.getItem("user_session") === "authenticated";
    const isValidRoute = (VALID_ROUTES as readonly string[]).includes(pathname);

    if (!isValidRoute) {
      router.replace(isAuth ? "/dashboard" : "/login");
    } else if (!isAuth && pathname !== "/login") {
      router.replace("/login");
    } else if (isAuth && pathname === "/login") {
      router.replace("/dashboard");
    }
  }, [pathname, router]);

  return (
    <html lang="en" suppressHydrationWarning={true}>
      <body>
        <Provider>{children}</Provider>
      </body>
    </html>
  );
}

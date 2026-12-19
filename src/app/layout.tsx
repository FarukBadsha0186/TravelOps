
// src/app/layout.tsx

import { AppShell } from "../components/layout/AppShell";
import { RoleProvider } from "./context/RoleContext";
import "./globals.css";

export const metadata = {
  title: "TravelOps ENT",
  description: "Multi-tenant CRM for travel agencies",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // return (
  //   <html lang="en">
  //     <body>
  //       <RoleProvider>
  //         <AppShell>{children}</AppShell>
  //       </RoleProvider>
  //     </body>
  //   </html>
  // );

  // src/app/layout.tsx
return (
  <html lang="en" suppressHydrationWarning>
    <body suppressHydrationWarning>
      <RoleProvider>
        <AppShell>{children}</AppShell>
      </RoleProvider>
    </body>
  </html>
);
}
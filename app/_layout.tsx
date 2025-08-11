import { AuthProvider } from "@/lib/auth-context";
import { Stack, useRouter } from "expo-router";
import React, { useEffect, useRef } from "react";

function RouteGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const isAuth = false; // replace with real auth state
  const didRun = useRef(false);

  useEffect(() => {
    if (didRun.current) return;
    didRun.current = true;

    if (!isAuth) {
      // Defer one tick to ensure navigator is mounted
      setTimeout(() => {
        router.replace("/auth");
      }, 0);
    }
  }, [isAuth, router]);

  // Important: still render children so the navigator mounts
  return <>{children}</>;
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <RouteGuard>
        <Stack>
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          {/* Make sure you have an /auth screen/route defined */}
          {/* <Stack.Screen name="auth" options={{ headerShown: false }} /> */}
        </Stack>
      </RouteGuard>
    </AuthProvider>
  );
}

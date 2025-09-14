import "../global.css";
import { Stack, useRouter, useSegments } from "expo-router";
import { AuthProvider, useAuth } from "@/components/AuthContext";
import { useEffect } from "react";

const InitialLayout = () => {
  const { user, isLoading } = useAuth();
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    if (isLoading) return;

    const inAuthGroup = segments[0] === "(auth)";

    if (user && inAuthGroup) {
      // User is logged in, but is on an auth screen (e.g., /login, /signup)
      // Redirect them to the main app.
      router.replace("/main");
    } else if (!user && !inAuthGroup) {
      // User is NOT logged in AND is currently NOT on an auth screen (e.g., / or /main)
      // Redirect them to the root (welcome screen, which leads to login/signup).
      router.replace("/");
    }
    // If user is logged in and not in auth group (e.g., on /main), do nothing.
    // If user is not logged in and is in auth group (e.g., on /login), do nothing.
  }, [user, isLoading, segments, router]);

  return <Stack screenOptions={{ headerShown: false }} />;
};

export default function RootLayout() {
  return (
    <AuthProvider>
      <InitialLayout />
    </AuthProvider>
  );
}
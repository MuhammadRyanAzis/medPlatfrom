"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getUser, getToken } from "./api";

export function useAuth(allowedRoles?: string[]) {
  const router = useRouter();
  const [user, setUserData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Defer the check to the next tick so localStorage is reliably accessible
    // after hydration on the client side
    const timer = setTimeout(() => {
      const token = getToken();
      const currentUser = getUser();

      if (!token || !currentUser) {
        router.replace("/auth/login");
        return;
      }

      if (allowedRoles && !allowedRoles.includes(currentUser.role)) {
        // Redirect to the right dashboard based on role
        if (currentUser.role === "DOKTER") {
          router.replace("/dashboard/dokter");
        } else if (currentUser.role === "PASIEN") {
          router.replace("/dashboard/pasien");
        } else {
          router.replace("/");
        }
        return;
      }

      setUserData(currentUser);
      setIsLoading(false);
    }, 50);

    return () => clearTimeout(timer);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { user, isLoading };
}

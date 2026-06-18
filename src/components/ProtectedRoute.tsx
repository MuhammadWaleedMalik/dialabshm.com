"use client";

import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

interface ProtectedRouteProps {
  children: React.ReactNode;
  allowedRoles?: ("user" | "admin")[];
}

export default function ProtectedRoute({ children, allowedRoles }: ProtectedRouteProps) {
  const { isLoggedIn, user, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading) {
      if (!isLoggedIn) {
        router.push("/login?redirect=" + encodeURIComponent(window.location.pathname));
      } else if (allowedRoles && user && !allowedRoles.includes(user.role)) {
        // Forbidden: redirect based on their role
        if (user.role === "admin") {
          router.push("/dashboard");
        } else {
          router.push("/");
        }
      }
    }
  }, [isLoggedIn, user, isLoading, allowedRoles, router]);

  if (isLoading || !isLoggedIn || (allowedRoles && user && !allowedRoles.includes(user.role))) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-[#090e1a] transition-colors duration-300">
        <div className="text-center">
          <div className="w-10 h-10 border-3 border-amber-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-slate-600 dark:text-slate-400 text-xs font-semibold tracking-wider uppercase font-sans animate-pulse">
            Verifying Access...
          </p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}

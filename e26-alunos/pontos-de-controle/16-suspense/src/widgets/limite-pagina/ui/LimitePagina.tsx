import { QueryErrorResetBoundary } from "@tanstack/react-query";
import { Suspense, type ReactNode } from "react";
import { ErrorBoundary } from "react-error-boundary";
import { useLocation } from "react-router";
import { Skeleton } from "@/shared/ui/skeleton";
import FalhaPagina from "./FalhaPagina";

type LimitePaginaProps = {
  children: ReactNode;
};

export default function LimitePagina({ children }: LimitePaginaProps) {
  const { pathname } = useLocation();

  return (
    <QueryErrorResetBoundary>
      {({ reset }) => (
        <ErrorBoundary FallbackComponent={FalhaPagina} onReset={reset} resetKeys={[pathname]}>
          <Suspense fallback={<Skeleton className="h-64 w-full" />}>{children}</Suspense>
        </ErrorBoundary>
      )}
    </QueryErrorResetBoundary>
  );
}

type ErrorReportOptions = {
  mechanism?: "manual" | "onerror" | "unhandledrejection" | "react_error_boundary";
  handled?: boolean;
  severity?: "error" | "warning" | "info";
};

type ErrorEventsBridge = {
  captureException?: (
    error: unknown,
    context?: Record<string, unknown>,
    options?: ErrorReportOptions,
  ) => void;
};

declare global {
  interface Window {
    __errorEvents?: ErrorEventsBridge;
  }
}

export function reportError(error: unknown, context: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;

  const enrichedContext = {
    source: "react_error_boundary",
    route: window.location.pathname,
    ...context,
  };

  const bridge = window.__errorEvents;
  if (bridge?.captureException) {
    bridge.captureException(error, enrichedContext, {
      mechanism: "react_error_boundary",
      handled: false,
      severity: "error",
    });
    return;
  }

  console.error("[FlexTenure] Unhandled error", error, enrichedContext);
}

import { OTLPLogExporter } from "@opentelemetry/exporter-logs-otlp-http";
import { resourceFromAttributes } from "@opentelemetry/resources";
import { BatchLogRecordProcessor, LoggerProvider } from "@opentelemetry/sdk-logs";

const posthogKey = process.env.NEXT_PUBLIC_POSTHOG_KEY;
const posthogHost = process.env.NEXT_PUBLIC_POSTHOG_HOST?.replace(/\/$/, "");
const serviceName = "hangry-ui-catalog";

export const posthogLoggerProvider =
  process.env.VERCEL_ENV === "production" && posthogKey && posthogHost
    ? new LoggerProvider({
        resource: resourceFromAttributes({ "service.name": serviceName }),
        processors: [
          new BatchLogRecordProcessor({
            exporter: new OTLPLogExporter({
              url: `${posthogHost}/i/v1/logs`,
              headers: {
                Authorization: `Bearer ${posthogKey}`,
                "Content-Type": "application/json",
              },
            }),
          }),
        ],
      })
    : undefined;

export async function register() {
  if (
    process.env.NEXT_RUNTIME !== "nodejs" ||
    !posthogLoggerProvider ||
    !posthogKey ||
    !posthogHost
  )
    return;

  const [{ registerOTel }, { OTLPTraceExporter }] = await Promise.all([
    import("@vercel/otel"),
    import("@opentelemetry/exporter-trace-otlp-proto"),
  ]);

  registerOTel({
    serviceName,
    traceExporter: new OTLPTraceExporter({
      url: `${posthogHost}/i/v1/traces`,
      headers: { Authorization: `Bearer ${posthogKey}` },
    }),
  });
}

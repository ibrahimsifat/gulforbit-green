import { jsonLdScriptValue } from "@/lib/json-ld";

export function JsonLd({ data }: { data: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScriptValue(data) }} />;
}

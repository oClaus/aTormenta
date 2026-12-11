import { conditions } from "@/data/conditions";

// Lista de condições do site para as páginas em /public (Mesa do Mestre e mapa).
// É gerada no build: toda condição nova em data/conditions.ts aparece aqui no próximo deploy.
export const dynamic = "force-static";

export function GET() {
  return Response.json(conditions, {
    headers: { "Cache-Control": "public, max-age=0, s-maxage=86400, stale-while-revalidate=604800" },
  });
}
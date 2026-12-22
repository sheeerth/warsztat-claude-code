import express from "express";
import { timingSafeEqual } from "node:crypto";
import { z } from "zod";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/streamableHttp.js";

const PORT = Number(process.env.PORT ?? 3333);
const TOKEN = process.env.MCP_TOKEN;
if (!TOKEN) {
  console.error("Ustaw MCP_TOKEN w pliku .env");
  process.exit(1);
}
const MAX_ZADAN = 500;

// Wszystkie dane są zmyślone. Nie podmieniaj ich na prawdziwe.
const kluby = [
  { id: "orly", nazwa: "KS Orły", dyscyplina: "siatkówka", miasto: "Lipowo", zawodnicy: 24, etap: "po demo", uwagi: "Czekają na ofertę. Trener prosi o krótkie materiały." },
  { id: "fala", nazwa: "Fala Zalesie", dyscyplina: "siatkówka", miasto: "Zalesie", zawodnicy: 18, etap: "pierwszy kontakt", uwagi: "Zainteresowani od nowego sezonu." },
  { id: "iskra", nazwa: "HK Iskra", dyscyplina: "hokej", miasto: "Brzozów Górny", zawodnicy: 30, etap: "wdrożenie", uwagi: "Start w marcu. Potrzebne szkolenie sztabu." },
  { id: "granit", nazwa: "Granit Skałki", dyscyplina: "hokej", miasto: "Skałki", zawodnicy: 27, etap: "wstrzymane", uwagi: "Brak budżetu, wrócić do rozmowy w maju." },
];

let zadania = [];
let nastepneId = 1;

const tekst = (dane) => ({ content: [{ type: "text", text: typeof dane === "string" ? dane : JSON.stringify(dane, null, 2) }] });
const blad = (t) => ({ ...tekst(t), isError: true });
const pole = (max) => z.string().trim().min(1).max(max);

function zbudujSerwer() {
  const s = new McpServer({ name: "warsztat", version: "1.0.0" });

  s.registerTool("lista_klubow", {
    title: "Lista klubów",
    description: "Zwraca zmyślone kluby z warsztatu: id, nazwę, dyscyplinę i etap rozmów.",
    annotations: { readOnlyHint: true },
  }, async () => tekst(kluby.map(({ id, nazwa, dyscyplina, etap }) => ({ id, nazwa, dyscyplina, etap }))));

  s.registerTool("szczegoly_klubu", {
    title: "Szczegóły klubu",
    description: "Zwraca wszystkie informacje o jednym klubie. Id pochodzi z lista_klubow.",
    inputSchema: { id: pole(40) },
    annotations: { readOnlyHint: true },
  }, async ({ id }) => {
    const k = kluby.find((x) => x.id === id.toLowerCase());
    return k ? tekst(k) : blad(`Nie ma klubu „${id}”. Dostępne: ${kluby.map((x) => x.id).join(", ")}.`);
  });

  s.registerTool("lista_zadan", {
    title: "Lista zadań",
    description: "Zwraca zadania ze wspólnej tablicy warsztatowej.",
    annotations: { readOnlyHint: true },
  }, async () => tekst(zadania.length ? zadania : "Tablica jest pusta."));

  s.registerTool("dodaj_zadania", {
    title: "Dodaj zadania",
    description: "Dopisuje zadania do wspólnej tablicy, którą widzą wszyscy. Gdy osoba lub termin nie są znane, wpisz „do ustalenia”.",
    inputSchema: {
      autor: pole(40).describe("Imię osoby, która dodaje zadania. Jeśli go nie znasz, zapytaj."),
      zadania: z.array(z.object({ zadanie: pole(200), osoba: pole(60), termin: pole(60) })).min(1).max(20),
    },
    annotations: { readOnlyHint: false, destructiveHint: false },
  }, async ({ autor, zadania: nowe }) => {
    if (zadania.length + nowe.length > MAX_ZADAN) return blad("Tablica jest pełna.");
    const dodane = nowe.map((n) => ({ id: nastepneId++, ...n, autor, zrobione: false }));
    zadania.push(...dodane);
    return tekst(`Dodano ${dodane.length}. Numery: ${dodane.map((d) => d.id).join(", ")}.`);
  });

  s.registerTool("oznacz_zrobione", {
    title: "Oznacz jako zrobione",
    description: "Oznacza jedno zadanie z tablicy jako zrobione.",
    inputSchema: { id: z.number().int().positive() },
    annotations: { readOnlyHint: false, destructiveHint: false, idempotentHint: true },
  }, async ({ id }) => {
    const z1 = zadania.find((x) => x.id === id);
    if (!z1) return blad(`Nie ma zadania ${id}.`);
    z1.zrobione = true;
    return tekst(`Zadanie ${id} jest zrobione.`);
  });

  return s;
}

const oczekiwany = Buffer.from(`Bearer ${TOKEN}`);
function sprawdzToken(req, res, next) {
  const dany = Buffer.from(req.headers.authorization ?? "");
  if (dany.length === oczekiwany.length && timingSafeEqual(dany, oczekiwany)) return next();
  res.status(401).json({ jsonrpc: "2.0", error: { code: -32001, message: "Zły albo brakujący token" }, id: null });
}

const app = express();
app.disable("x-powered-by");
app.get("/health", (_req, res) => res.send("ok"));
app.get("/api/zadania", (_req, res) => res.json(zadania));
app.get("/", (_req, res) => res.sendFile("tablica.html", { root: import.meta.dirname }));

app.post("/mcp", sprawdzToken, express.json({ limit: "100kb" }), async (req, res) => {
  const serwer = zbudujSerwer();
  const transport = new StreamableHTTPServerTransport({ sessionIdGenerator: undefined, enableJsonResponse: true });
  res.on("close", () => { transport.close(); serwer.close(); });
  try {
    await serwer.connect(transport);
    await transport.handleRequest(req, res, req.body);
  } catch (e) {
    console.error(e);
    if (!res.headersSent) res.status(500).json({ jsonrpc: "2.0", error: { code: -32603, message: "Błąd serwera" }, id: null });
  }
});
app.all("/mcp", (_req, res) => res.status(405).set("Allow", "POST").end());

const http = app.listen(PORT, "0.0.0.0", () => console.log(`MCP: http://<IP>:${PORT}/mcp   Tablica: http://localhost:${PORT}`));
for (const sygnal of ["SIGTERM", "SIGINT"]) process.on(sygnal, () => { http.close(); process.exit(0); });

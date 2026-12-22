# Serwer MCP na warsztat

Wspólna tablica zadań i zmyślone kluby. Uczestnicy podłączają się z Claude Code, a zadania pojawiają się na tablicy, którą pokazujesz na projektorze.

**Tylko na czas warsztatu i tylko zmyślone dane.** Ruch w sieci nie jest szyfrowany (http), a tablicę widzi każdy w tej samej sieci, bez tokenu. Nie wystawiaj portu 3333 do internetu.

## Uruchomienie (prowadzący)

    cp .env.example .env

Wpisz w `.env` własny token (litery i cyfry, bez spacji), a potem:

    docker compose up -d --build
    docker compose ps

Status ma być `healthy`. Tablica: http://localhost:3333

**Twój adres w sieci:**
- Mac: `ipconfig getifaddr en0`
- Windows: `ipconfig`, pole IPv4 karty Wi-Fi
- Linux: `hostname -I`

Z drugiego urządzenia w tej samej sieci otwórz `http://TWOJE-IP:3333`. Widać tablicę? Uczestnicy też się połączą.

## Podłączenie (uczestnik)
W folderze `warsztat`, **poza** `claude`. Zamień `IP` i `TOKEN`:

    claude mcp add --transport http warsztat http://IP:3333/mcp --header "Authorization: Bearer TOKEN"
    claude mcp list

Przy `warsztat` ma być `Connected`.

## Ćwiczenie (7 min)
Uruchom `claude` w folderze `warsztat` i wpisuj po kolei. Claude zapyta o zgodę na użycie narzędzi: przeczytaj, co chce wysłać.

    Jakie kluby są na serwerze warsztat i na jakim są etapie?

    /notatka-na-zadania notatka-1.md

    Dodaj te zadania na tablicę warsztatu. Jestem [imię]

    Które zadania na tablicy nie mają osoby lub terminu?

**Wniosek:** skill wiedział, jak zrobić listę, a MCP dał dostęp do miejsca, w które trafiła.

Po warsztacie: `claude mcp remove warsztat`

## Narzędzia
| Nazwa | Co robi |
|---|---|
| `lista_klubow`, `szczegoly_klubu` | tylko odczyt |
| `lista_zadan` | tylko odczyt |
| `dodaj_zadania` | dopisuje do tablicy |
| `oznacz_zrobione` | zmienia status zadania |

Nie ma narzędzia do usuwania. Tablicę czyści `docker compose restart`, bo zadania są trzymane tylko w pamięci.

## Gdy nie działa
- **U Ciebie działa, u innych nie:** zapora na Twoim komputerze musi przepuścić port 3333. Sprawdź też, czy wszyscy są w tej samej sieci i bez VPN.
- **Nadal nie działa:** sieci dla gości i biurowe często blokują ruch między urządzeniami. Użyj hotspotu z telefonu.
- **HTTP 401:** zły token. `claude mcp remove warsztat` i dodaj ponownie.
- **Przestało działać po przerwie:** zmienił się Twój adres IP. Sprawdź go i podłączcie się ponownie.
- **Plan awaryjny:** pokazujesz ćwiczenie sam, z adresem `http://localhost:3333/mcp`.

Logi: `docker compose logs -f` | Koniec: `docker compose down`

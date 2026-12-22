# Instalacja: zrób PRZED warsztatem
Zajmuje ok. 30-40 minut. Na warsztacie mamy tylko 10 minut na sprawdzenie. Utkniesz? Napisz do prowadzącego od razu, a nie na miejscu.

## 1. Konta
- [ ] Konto na https://github.com, nazwa użytkownika wysłana prowadzącemu
- [ ] Własne konto Claude z płatnym planem
- [ ] Laptop z prawem do instalowania programów

## 2. Warp
Pobierz z https://www.warp.dev i uruchom. Warp ma własnego agenta AI. My używamy Claude Code. Masz już terminal, który lubisz? Warp nie jest konieczny.

## 3. Git
- **Mac:** wpisz `xcode-select --install` i potwierdź
- **Windows:** zainstaluj z https://git-scm.com/downloads/win (opcje domyślne)

Przedstaw się Gitowi:

    git config --global user.name "Imię Nazwisko"
    git config --global user.email "adres@z-githuba.pl"

## 4. GitHub
Zainstaluj GitHub CLI z https://cli.github.com, otwórz nowe okno terminala i wpisz:

    gh auth login

Wybierz GitHub.com, HTTPS i logowanie przez przeglądarkę.

## 5. Claude Code
**Mac:**

    curl -fsSL https://claude.ai/install.sh | bash

Na końcu instalator może pokazać ostrzeżenie, że `~/.local/bin is not in your PATH`. Wtedy wpisz komendę, którą podaje:

    echo 'export PATH="$HOME/.local/bin:$PATH"' >> ~/.zshrc && source ~/.zshrc

**Windows (PowerShell, czyli wiersz zaczyna się od `PS`):**

    irm https://claude.ai/install.ps1 | iex

Instalator może przez chwilę nic nie pokazywać. Potem otwórz **nowe** okno.

## 6. Folder warsztat i wspólne repo
1. Rozpakuj paczkę i przenieś z niej folder `warsztat` do folderu domowego. Przenieś **cały folder**, bo w środku jest ukryty folder `.claude` z ustawieniami bezpieczeństwa.
2. Przyjmij zaproszenie do repo, które przyszło mailem z GitHuba.
3. Pobierz wspólne repo obok niego. Zamień `WLASCICIEL` na nazwę od prowadzącego:

        cd ~
        gh repo clone WLASCICIEL/firma-baza

## 7. Sprawdzenie
Wpisz po kolei. Każda komenda ma odpowiedzieć bez błędu:

    claude --version
    git --version
    gh auth status
    cd ~/warsztat
    claude

Zaloguj się, potwierdź, że ufasz temu folderowi, i napisz: „Utwórz plik test.md z jednym zdaniem o mnie”.

- [ ] Claude zapytał o zgodę na zapis
- [ ] plik `test.md` jest w folderze
- [ ] zrzut ekranu wysłany prowadzącemu

**Nie zapytał o zgodę?** Pewnie jesteś w innym folderze albo zgubił się folder `.claude`. Naciskaj `Shift+Tab`, aż na dole ekranu zobaczysz tryb ręczny (Manual).

## Gdy coś nie działa
- **`claude` nie znaleziono:** na Macu wpisz komendę z ostrzeżenia o PATH (punkt 5). Na Windowsie otwórz nowe okno terminala. Dalej nic? https://code.claude.com/docs/en/troubleshoot-install
- **`irm` nie rozpoznano:** jesteś w CMD, otwórz PowerShell

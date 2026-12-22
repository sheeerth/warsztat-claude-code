# Instalacja

## Dzień wcześniej
- [ ] Konto na https://github.com i nazwa użytkownika wysłana prowadzącemu
- [ ] Własne konto Claude z płatnym planem i sprawdzone logowanie
- [ ] Laptop z prawem do instalowania programów

## Na warsztacie

### 1. Warp
Pobierz z https://www.warp.dev i uruchom. Warp ma własnego agenta AI. My używamy Claude Code.

### 2. Git
- **Mac:** wpisz `xcode-select --install` i potwierdź
- **Windows:** zainstaluj z https://git-scm.com/downloads/win (opcje domyślne)

Sprawdź: `git --version`

Przedstaw się Gitowi:

    git config --global user.name "Imię Nazwisko"
    git config --global user.email "adres@z-githuba.pl"

### 3. Logowanie do GitHuba
Zainstaluj GitHub CLI z https://cli.github.com, otwórz nowe okno terminala i wpisz:

    gh auth login

Wybierz GitHub.com, HTTPS i logowanie przez przeglądarkę.

### 4. Claude Code
**Mac:**

    curl -fsSL https://claude.ai/install.sh | bash

Na końcu instalator może pokazać ostrzeżenie, że `~/.local/bin is not in your PATH`. Wtedy wpisz komendę, którą podaje:

    echo 'export PATH="$HOME/.local/bin:$PATH"' >> ~/.zshrc && source ~/.zshrc

**Windows (PowerShell, czyli wiersz zaczyna się od `PS`):**

    irm https://claude.ai/install.ps1 | iex

Instalator może przez chwilę nic nie pokazywać. Potem otwórz **nowe** okno i sprawdź: `claude --version`

### 5. Test końcowy

    mkdir warsztat
    cd warsztat
    claude

Zaloguj się. Claude zapyta, czy ufasz temu folderowi: potwierdź. Potem napisz: „Utwórz plik test.md z jednym zdaniem o mnie”. Claude poprosi o zgodę na utworzenie pliku: wybierz **Yes**. Jest plik? Gotowe.

## Gdy coś nie działa
- **`claude` nie znaleziono:** na Macu wpisz komendę z ostrzeżenia o PATH (punkt 4). Na Windowsie otwórz nowe okno terminala. Dalej nic? https://code.claude.com/docs/en/troubleshoot-install
- **`irm` nie rozpoznano:** jesteś w CMD, otwórz PowerShell

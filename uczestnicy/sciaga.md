# Ściąga

## Terminal
| Wpisz | Co robi |
|---|---|
| `pwd` | Gdzie jestem |
| `ls` | Co tu jest |
| `cd nazwa` / `cd ..` | Wejdź do folderu / wyjdź poziom wyżej |
| `mkdir nazwa` | Utwórz folder |
| `Ctrl+C` | Przerwij |
| Tab / strzałka w górę | Dokończ nazwę / poprzednia komenda |

## Git
| Pojęcie | Po ludzku |
|---|---|
| Repo | Folder z pełną historią |
| Commit | Punkt zapisu |
| Branch | Kopia robocza |
| Push / pull | Wyślij swoje / pobierz cudze |
| Pull request (PR) | „Sprawdźcie, zanim to wejdzie” |

Możesz poprosić Claude: „Pobierz najnowsze zmiany”, „Zapisz zmiany na nowym branchu i otwórz PR”.

## Claude Code
| Wpisz | Co robi |
|---|---|
| `claude` | Start w bieżącym folderze |
| `/nazwa-skilla` | Uruchom skill |
| `/clear` | Zacznij z czystą rozmową |
| `Esc` | Zatrzymaj Claude |

## Gdzie leżą skille
- **Dla zespołu:** `.claude/skills/nazwa-skilla/SKILL.md` w repo
- **Tylko dla mnie:** `~/.claude/skills/nazwa-skilla/SKILL.md`

## Zasady
1. Czytam, na co się zgadzam.
2. Haseł, kluczy i danych zawodników nie wrzucam do repo. Usunięcie pliku nie usuwa go z historii.
3. Widzę `--force`, `reset --hard` albo `rm -rf`? Zatrzymuję się i pytam.

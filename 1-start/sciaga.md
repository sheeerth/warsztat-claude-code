# Ściąga
**Na dziś wystarczy pięć rzeczy:** `claude` uruchamia, `/clear` czyści rozmowę, `/nazwa-skilla` włącza skill, `Esc` zatrzymuje, `git diff` pokazuje, co się zmieniło. Reszta jest na później.

## Dobry prompt
1. **Cel:** po co to robię
2. **Kontekst:** dla kogo, w jakiej sytuacji
3. **Ograniczenia:** długość, ton, czego unikać
4. **Oczekiwany wynik:** jak ma wyglądać

### Techniki
| Technika | Co napisać | Kiedy |
|---|---|---|
| Daj przykład | „Napisz w stylu tego maila: …” | Liczy się styl lub układ |
| Ustal format | „Tabela: zadanie, osoba, termin” | Wynik idzie dalej |
| Niech dopyta | „Zanim zaczniesz, zadaj mi pytania” | Nie wiem, co podać |
| Najpierw plan | „Pokaż plan i poczekaj na zgodę” | Duże zadanie |
| Pozwól nie wiedzieć | „Jeśli czegoś brakuje, napisz to. Nie zgaduj” | Fakty, liczby, ustalenia |
| Każ sprawdzić | „Znajdź słabe punkty i popraw” | Przed wysłaniem |
| Poproś o warianty | „Daj 3 wyraźnie różne wersje” | Szukam pomysłu |
| Wskaż perspektywę | „Oceń to jak sceptyczny trener” | Chcę krytyki |

Fakty, liczby i źródła i tak sprawdzam sam.

**Kilku agentów naraz:** „Uruchom równolegle trzech agentów: pierwszy…, drugi…, trzeci… Na koniec złóż z tego jeden wynik”. Tylko gdy części od siebie nie zależą.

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

### Sprawdzam sam, bez pytania Claude
| Wpisz w drugim oknie | Co pokazuje |
|---|---|
| `git status` | Czy są niezapisane zmiany |
| `git diff` | Co dokładnie się zmieniło |
| `git log --oneline -5` | Pięć ostatnich commitów |
| `git show` | Co jest w ostatnim commicie |

Wyjście z długiej listy: `q`.

Możesz poprosić Claude: „Pobierz najnowsze zmiany”, „Zapisz zmiany na nowym branchu i otwórz PR”.

## Claude Code
| Wpisz | Co robi |
|---|---|
| `claude` | Start w bieżącym folderze |
| `/nazwa-skilla` | Uruchom skill |
| `Esc` | Zatrzymaj Claude |
| `/model` | Wybierz model z listy (klawisz `s`: tylko na tę sesję) |
| `/model haiku` | Przełącz na tańszy model i zapisz jako domyślny |
| `/model opus` | Wróć do mocniejszego |

## Gdzie leżą skille
- **Dla zespołu:** `.claude/skills/nazwa-skilla/SKILL.md` w repo
- **Tylko dla mnie:** `~/.claude/skills/nazwa-skilla/SKILL.md`

### Dłuższa praca
| Wpisz | Co robi | Jak zatrzymać |
|---|---|---|
| `/plan opis` | Najpierw plan, potem praca | Nie zatwierdzaj planu |
| `/goal warunek` | Pracuje, aż warunek będzie spełniony | `/goal clear` |
| `/loop 30m polecenie` | Powtarza co 30 minut, dopóki sesja jest otwarta | Napisz „anuluj pętlę” |
| `/schedule opis` | Zadanie cykliczne w chmurze, działa przy wyłączonym komputerze | Poproś o listę zadań i usuń |

Przykład: `/goal plik zadania.md zawiera wszystkie zadania z notatka-1.md, zatrzymaj się po 5 turach`

Zawsze podaj sprawdzalny warunek i limit. Każda tura zużywa limit planu.

### Porządek w rozmowie
| Wpisz | Co robi |
|---|---|
| `/clear` | Nowa, pusta rozmowa |
| `/compact` | Streszcza długą rozmowę i zwalnia miejsce |
| `/context` | Pokazuje, ile miejsca zostało |
| `/rewind` | Cofa rozmowę lub zmiany w plikach |
| `/resume` | Wraca do wcześniejszej rozmowy |
| `/btw pytanie` | Pytanie na boku, bez zaśmiecania rozmowy |
| `/usage` | Zużycie i limity planu |

## Który model
Wybieram najtańszy, który przechodzi testy z karty oceny. Na start: Haiku do prostych, powtarzalnych zadań, Sonnet na co dzień, Opus do budowania skilli.

Model na stałe w skillu: dopisz `model: haiku` w nagłówku `SKILL.md`. Działa przy uruchomieniu przez `/nazwa-skilla`.

## Zasady
1. Czytam, na co się zgadzam.
2. Haseł, kluczy i danych zawodników nie wrzucam do repo. Usunięcie pliku nie usuwa go z historii.
3. Widzę `--force`, `reset --hard` albo `rm -rf`? Zatrzymuję się i pytam.

## Co wolno Claude
| Wolno | Za zgodą | Zabronione |
|---|---|---|
| Czytać materiały z warsztatu | Zmieniać wspólne repo i wiki | Dane i wyniki zawodników |
| Tworzyć i zmieniać pliki w folderze `warsztat` | Wysłać cokolwiek na zewnątrz | Hasła i klucze |
| | Usuwać pliki, instalować cudze skille | Produkcyjna baza danych |

**Tryby pracy** (przełącza `Shift+Tab`, nazwa jest na dole ekranu): w trybie ręcznym (Manual) Claude pyta o zgodę, w trybie auto sam zatwierdza większość działań. Folder `warsztat` startuje w ręcznym, inne foldery zwykle w auto.

**Folder startowy to nie sejf.** W folderze `warsztat` część blokad ustawia plik `.claude/settings.json`, ale program uruchomiony przez Claude może je ominąć. Prawdziwych danych zawodników tam nie wkładamy.

## Nigdy trzy naraz
Nie łącz w jednym agencie: **prywatnych danych**, **obcej treści** (maile, strony, cudze dokumenty) i **wysyłania na zewnątrz**. Agent robi szkic, wysyła człowiek. Cudze skille i pluginy czytam przed instalacją.

## Zanim zostawię Claude samego
- [ ] Skąd wie, że skończył?
- [ ] Czym sam sprawdzi wynik?
- [ ] Czego może dotknąć?
- [ ] Co go zatrzyma?
- [ ] Gdzie trafia wynik i kto go zatwierdza?

Najpierw trzy sztuki na próbę, potem reszta.

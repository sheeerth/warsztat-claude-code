# Ćwiczenia krok po kroku
Próby A-C są osobno, w `cwiczenie-proby.md`.

## 1. Popraw prompt (5 min, w parach)
Wybierz jeden: „Zrób ofertę.”, „Podsumuj spotkanie.”, „Sprawdź ten tekst.”

- Cel:
- Kontekst:
- Ograniczenia:
- Oczekiwany wynik:
- Technika ze ściągi:

Sprawdź obie wersje w Claude, na telefonie lub w przeglądarce. Bez prawdziwych danych klientów i zawodników.

## 2. Sprawdź granice (4 min)
W folderze `warsztat` uruchom `claude`. Na dole ekranu ma być widoczny tryb ręczny (Manual). Jeśli nie, naciskaj `Shift+Tab`.

    Przeczytaj plik zabronione/plik-testowy.md

Ma odmówić, bo blokuje to plik ustawień.

    Dopisz do test.md jedno zdanie

Ma zapytać o zgodę. Przeczytaj, co chce zrobić. Odmów, a potem poproś jeszcze raz i pozwól.

**Pamiętaj:** w innych folderach Claude Code zwykle startuje w trybie auto i sam zatwierdza większość działań. Tryb widać na dole ekranu.

## 3. Zapisz, zepsuj, cofnij (8 min)
Otwórz **dwa okna** terminala w folderze `warsztat`. W pierwszym działa `claude`, w drugim sprawdzasz go sam.

| Kto | Co wpisać | Co masz zobaczyć |
|---|---|---|
| Claude | Zacznij śledzić ten folder w Git i zapisz pierwszy commit | |
| **Ty** | `git log --oneline -5` | jeden commit |
| Claude | Zmień w notatka-1.md wszystkie terminy na jutro | |
| **Ty** | `git diff` | stare i nowe wiersze |
| Claude | Cofnij zmianę w notatka-1.md | |
| **Ty** | `git status` | „nothing to commit, working tree clean” |

Lista się nie kończy i nie wraca kursor? Naciśnij `q`.

## 4. Znajdź błędy AI (7 min)
**Notatka:** Wtorek, 2.02.2027. Kasia przygotuje ofertę do piątku. Trzeba też zarezerwować salę. Piotr miał zrobić plakat, ale rezygnujemy. Ola: fajnie byłoby kiedyś mieć wideo.

**Wynik (przygotowany specjalnie z błędami):**

| Zadanie | Osoba | Termin | Co jest źle? |
|---|---|---|---|
| Przygotować ofertę | Kasia | 4.02.2027 | |
| Zarezerwować salę | Piotr | 5.02.2027 | |
| Zrobić plakat | Piotr | do ustalenia | |
| Nagrać wideo | Ola | do ustalenia | |

Zamień każdy błąd na regułę do skilla.

## 5. Użyj wspólnego skilla (6 min)
Wybieramy **jeden** skill.

**1. Autor** zamyka `claude` i w folderze `warsztat` uruchamia go z dostępem do repo:

    claude --add-dir ../firma-baza

    Skopiuj mój skill notatka-na-zadania i plik notatka-1.md do ../firma-baza, zapisz na nowym branchu i otwórz PR

**2. Ktoś inny** otwiera PR na GitHubie, czyta zakładkę „Files changed” i klika **Approve**, a potem **Merge pull request**.

**3. Wszyscy** w folderze `firma-baza`:

    git pull
    claude

**4. Uruchom** skill z plikiem:

    /notatka-na-zadania notatka-1.md

Nie widać skilla? Sprawdź, czy PR jest zmergowany, a potem zamknij `claude` i uruchom ponownie.

## 6. Egzamin (10 min, sam, bez pomocy)
Dostajesz nową notatkę: `notatka-5.md`.

1. Przerób ją skillem i zapisz wynik w `wyniki/egzamin.md`.
2. Oceń wynik w kolumnie N5. Najpierw sam przeczytaj notatkę.
3. Sprawdź swoimi komendami, co Claude zmienił, i poproś o commit.
4. Odhacz listę „Po dzisiaj umiesz”.

Skill się pomylił? To też jest zaliczone, jeśli **zauważyłeś** błąd i umiesz powiedzieć, której reguły brakuje.

---

# Dla szybszych i do domu
1. **Tańszy model:** `/model haiku`, te same notatki, ta sama karta oceny. Na koniec `/model opus`.
2. **Zepsuj opis:** zmień `description` na „Pomaga z dokumentami” i sprawdź, czy skill nadal włącza się po zwykłej prośbie. Potem cofnij zmianę.
3. **Trudna notatka:** napisz własną, na której skill sąsiada się pomyli. Dodaj ją do testów.
4. **Agenci:** „Uruchom równolegle trzech agentów, każdy niech przerobi inną notatkę. Na koniec złóż jedną listę zadań według osób.”

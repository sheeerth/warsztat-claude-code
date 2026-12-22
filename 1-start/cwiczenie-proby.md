# Ćwiczenie: trzy sposoby, dwie notatki
Pracujesz w folderze `warsztat`. Ten sam model i ta sama karta oceny. Przed każdą próbą `/clear`. Każdy wynik zapisz w pliku, żeby było co porównać.

| Sposób | Notatka 1 | Notatka 2 |
|---|---|---|
| **A** Prosty prompt | A1, teraz | A2, w domu |
| **B** Dobry prompt | B1, teraz | B2, w ocenie |
| **C** Skill z wymaganiami z B | C1, po budowie | C2, w ocenie |

## A1

    Zrób z tej notatki listę zadań. @notatka-1.md

## B1

    Wypisz zadania z @notatka-1.md według zasad:
    - Zadanie to coś, co ktoś ma zrobić. Pomysły i życzenia pomiń.
    - Nie dodawaj zadań, których nie ma w notatce.
    - Nie zgaduj osoby ani terminu. Brak danych: „do ustalenia”.
    - Terminy względne zamień na daty względem daty spotkania.
    - Liczy się ostatnia decyzja. Odwołane zadania pomiń.
    - Nie ma zadań? Napisz „Brak zadań w tej notatce.”
    - Wynik: tylko tabela Zadanie, Osoba, Termin. Daty w formacie D.MM.RRRR.

## C1

    /notatka-na-zadania notatka-1.md

Do B2 i C2 użyj tych samych poleceń z plikiem `testy/notatka-2.md`.

**Zapis po każdej próbie** (zmień nazwę pliku):

    Zapisz ostatni wynik bez zmian w wyniki/A1.md

## Porównaj w kolumnach
Porównuj tylko wyniki dla tej samej notatki.

| | A1 | B1 | C1 | | B2 | C2 |
|---|---|---|---|---|---|---|
| Są wszystkie zadania | | | | | | |
| Nie ma dodanych ani odwołanych | | | | | | |
| Osoby się zgadzają | | | | | | |
| Terminy się zgadzają | | | | | | |
| Ile musiałem napisać? | | | | | | |

**Wniosek:** B i C mogą wyjść równie dobrze, bo mają te same wymagania. Skill nie jest „mądrzejszy”. Utrwala wymagania, więc za tydzień nie piszesz ich od nowa, a kolega ma dokładnie te same.

---

# Osobno: praca do spełnienia warunku

    /goal plik zadania.md zawiera wszystkie zadania z notatka-1.md, każde z osobą i terminem albo „do ustalenia”. Wypisz zawartość pliku na koniec. Zatrzymaj się po 5 turach

Stan sprawdzisz przez `/goal`, a zatrzymasz przez `/goal clear`.

## Do wypróbowania po warsztacie

    /plan przygotuj agendę spotkania z klubem

    /loop 5m sprawdź folder notatki i opisz nowe pliki

Pętla działa, dopóki sesja jest otwarta. Żeby ją zatrzymać, napisz „anuluj pętlę”.

    /schedule w poniedziałki o 8:00 podsumuj zmiany w repo

Działa w chmurze, więc widzi repo, a nie pliki z Twojego dysku.

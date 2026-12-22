# Scenariusz prowadzącego

## Plan (3,5 h)
| Od | Blok | Czas |
|---|---|---|
| 0:00 | Idea | 30 min |
| 0:30 | Środowisko i bezpieczeństwo | 20 min |
| 0:50 | Pierwsze próby | 40 min |
| 1:30 | Przerwa | 10 min |
| 1:40 | Budowa, testy, egzamin | 80 min |
| 3:00 | Wiki i zadanie na tydzień | 25 min |
| 3:25 | Zapas | 5 min |

**Jeśli instalacja nie jest zrobiona wcześniej:** blok środowiska rośnie do 50 min. Zabierz 30 min tak: Idea 20 min (pomiń slajdy 7, 12 i 13), egzamin do domu, wiki tylko ćwiczenie.

## Przed warsztatem
- [ ] Prywatne repo `firma-baza` z pierwszym commitem, zaproszenia wysłane i przyjęte
- [ ] W repo jest folder `.claude` z plikiem `settings.json` skopiowanym z `1-start/warsztat`, żeby Claude także tam pytał o zgodę
- [ ] Nazwa właściciela wpisana w `instalacja.md` zamiast `WLASCICIEL`
- [ ] `1-start` wysłany, a od każdego jest zrzut ekranu z punktu 7
- [ ] Wzorcowy skill sprawdzony na notatkach 1-5, każda po 3 razy
- [ ] Zrzut ekranu z celowym błędem na wypadek, gdyby pokaz nie wyszedł
- [ ] Próba z jedną osobą nietechniczną: przynajmniej ćwiczenia „Sprawdź granice”, „Zapisz, zepsuj, cofnij” i budowa. Zapisz każde miejsce, w którym o coś pyta

## Kiedy co wysłać
| Moment | Co |
|---|---|
| Przed warsztatem | `1-start` |
| Po zbudowaniu skilli | `2-testy-po-budowie` |
| Na egzamin | `3-egzamin` |
| Po warsztacie | prezentacja, a `prowadzacy` tylko jeśli chcesz |

Nie wysyłaj całej paczki. Testy poznane wcześniej niczego nie sprawdzą, a Claude może je sam przeczytać, jeśli leżą w folderze.

## Gdy brakuje czasu
Tnij w tej kolejności: /goal w próbach, notatka 4 w ocenie, kroki 1-2 wspólnego skilla (zrób je sam), slajdy o wiki poza ćwiczeniem. Nie tnij: szukania błędów, budowy, oceny i poprawki.

---

# Ćwiczenia

## 1. Popraw ten prompt
**Slajd:** 11 | **Czas:** 5 min

- **Cel:** poczuć różnicę między lvl 1 i lvl 2
- **Przebieg:** 0-3 poprawka i test w parach, 3-5 jedna para pokazuje obie wersje
- **Oczekiwany rezultat:** dwie odpowiedzi Claude na to samo zadanie
- **Najczęstsze problemy:** ktoś wkleja prawdziwe dane klienta: poproś o zmyślone
- **Pytanie do sali:** Który z czterech elementów zmienił najwięcej?
- **Plan awaryjny:** brak dostępu do Claude: robicie jeden przykład wspólnie na ekranie
- **Idziemy dalej, gdy:** każda para ma poprawioną wersję

## 2. Sprawdzenie środowiska
**Slajd:** 20 | **Czas:** 10 min

- **Cel:** każdy ma działający zestaw
- **Przebieg:** 0-5 każdy wpisuje komendy z punktu 7 instalacji, 5-10 ratujecie tych, którym nie działa
- **Oczekiwany rezultat:** Claude odpowiada w folderze warsztat
- **Najczęstsze problemy:** brak ukrytego folderu .claude, stare okno terminala, niezaakceptowane zaproszenie do repo
- **Pytanie do sali:** brak
- **Plan awaryjny:** po 10 minutach osoba bez środowiska siada w parze, a naprawiacie w przerwie
- **Idziemy dalej, gdy:** działa co najmniej jeden komputer na parę

## 3. Sprawdź granice
**Slajd:** 24 | **Czas:** 4 min

- **Cel:** odróżnić zakaz wymuszony ustawieniem od zakazu, o którym tylko mówimy
- **Przebieg:** 0-1 sprawdzenie trybu na dole ekranu, 1-2 próba odczytu z folderu zabronione, 2-4 zapis z odmową i ze zgodą
- **Oczekiwany rezultat:** odmowa odczytu i pytanie o zgodę na zapis
- **Najczęstsze problemy:** tryb auto zamiast ręcznego: Shift+Tab. Claude odczytał zabroniony plik: brakuje .claude/settings.json albo to nie ten folder
- **Pytanie do sali:** Co by się stało w trybie auto?
- **Plan awaryjny:** pokazujesz na swoim ekranie
- **Idziemy dalej, gdy:** każdy wie, gdzie widać tryb

## 4. Zapisz, zepsuj, cofnij
**Slajd:** 25 | **Czas:** 8 min

- **Cel:** sprawdzać pracę AI bez pytania AI
- **Przebieg:** 0-2 drugie okno i pierwszy commit, 2-5 zmiana i git diff, 5-8 cofnięcie i git status
- **Oczekiwany rezultat:** git status pokazuje czysty stan
- **Najczęstsze problemy:** git diff nie oddaje kursora: q. Claude od razu zrobił commit zmiany: poproś o cofnięcie ostatniego commita i sprawdź przez git log
- **Pytanie do sali:** Skąd wiesz, że Claude naprawdę cofnął zmianę?
- **Plan awaryjny:** pracują parami na jednym komputerze
- **Idziemy dalej, gdy:** każdy sam uruchomił git diff

## 5. Próby A1 i B1
**Slajd:** 26 | **Czas:** 12 min

- **Cel:** zobaczyć, że jakość wynika z wymagań
- **Przebieg:** 0-3 A1 z zapisem, 3-7 B1 z zapisem, 7-10 /goal, 10-12 rozmowa
- **Oczekiwany rezultat:** pliki wyniki/A1.md i wyniki/B1.md
- **Najczęstsze problemy:** brak /clear między próbami, skrócony prompt B przepisany ze slajdu zamiast z pliku
- **Pytanie do sali:** Kto za tydzień odtworzy prompt B z pamięci?
- **Plan awaryjny:** pomiń /goal
- **Idziemy dalej, gdy:** każdy ma zapisane A1 i B1

## 6. Pokaz skilla z celowym błędem
**Slajd:** 29 | **Czas:** 6 min

- **Cel:** zrozumieć, że skill to zwykły tekst
- **Przebieg:** 0-2 czytacie plik, 2-3 uruchomienie, 3-6 usuwasz regułę „Nie zgaduj osoby ani terminu”, dopisujesz do notatki zadanie bez osoby i uruchamiasz ponownie
- **Oczekiwany rezultat:** grupa widzi związek między regułą a wynikiem
- **Najczęstsze problemy:** Claude mimo braku reguły nie zgadnie: powiedz to wprost, bo wynik bywa różny, i dlatego testujemy
- **Pytanie do sali:** Jaką regułę dopisalibyście pierwszą?
- **Plan awaryjny:** pokaż przygotowany wcześniej zrzut ekranu
- **Idziemy dalej, gdy:** każdy umie powiedzieć, gdzie leży plik i jak go uruchomić

## 7. Znajdź błędy AI
**Slajd:** 33 | **Czas:** 7 min

- **Cel:** nauczyć się czytać wynik krytycznie
- **Przebieg:** 0-3 samodzielnie, 3-7 razem, każdy błąd zapisujesz jako regułę
- **Oczekiwany rezultat:** cztery reguły na tablicy
- **Najczęstsze problemy:** ktoś poprawia styl zamiast treści
- **Pytanie do sali:** Który błąd byłby najdroższy w prawdziwej firmie?
- **Plan awaryjny:** brak, ćwiczenie nie wymaga komputera
- **Idziemy dalej, gdy:** są znalezione wszystkie błędy z pliku odpowiedzi

## 8. Kryteria
**Slajd:** 34 | **Czas:** 8 min

- **Cel:** ustalić, co znaczy „dobrze”, zanim powstanie skill
- **Przebieg:** 0-4 błędy zamieniacie na pytania tak/nie, 4-6 podział na krytyczne i jakość, 6-8 ręczny wzór wyniku dla notatki 1
- **Oczekiwany rezultat:** cztery kryteria krytyczne i jedno jakościowe
- **Najczęstsze problemy:** kryteria typu „czytelne”: pytaj, jak to sprawdzić
- **Pytanie do sali:** Czy ładna tabela może zrekompensować zły termin?
- **Plan awaryjny:** rozdaj gotową kartę oceny i omów próg
- **Idziemy dalej, gdy:** wszyscy zgadzają się na te same kryteria

## 9. Budowa
**Slajd:** 35 | **Czas:** 25 min

- **Cel:** samodzielnie zbudować skill
- **Przebieg:** 0-5 karta projektu, 5-15 budowa i odpowiedzi na pytania Claude, 15-20 czytanie SKILL.md, 20-25 próba C1 z zapisem i commit
- **Oczekiwany rezultat:** działający SKILL.md i plik wyniki/C1.md
- **Najczęstsze problemy:** skill zapisany w złym folderze, inna nazwa, brak na liście po wpisaniu /: uruchom claude ponownie
- **Pytanie do sali:** Której reguły w swoim pliku nie rozumiesz?
- **Plan awaryjny:** po 15 minutach dajesz wzorcowy skill z usuniętymi dwiema regułami, a uczestnik sam je dopisuje
- **Idziemy dalej, gdy:** każdy ma SKILL.md i jeden wynik

## 10. Ocena skilla sąsiada
**Slajd:** 36 | **Czas:** 20 min

- **Cel:** ocenić cudzą pracę według wspólnych kryteriów
- **Przebieg:** 0-3 wysyłasz folder 2-testy-po-budowie, uczestnicy wrzucają notatki do warsztat/testy, 3-15 notatki 2-4 oraz B2 i C2, 15-20 porównanie z oczekiwanymi wynikami
- **Oczekiwany rezultat:** wypełniona karta i lista błędów
- **Najczęstsze problemy:** autor podpowiada, brak /clear, ktoś ocenia ogólne wrażenie
- **Pytanie do sali:** B2 i C2 wyszły podobnie? Co w takim razie daje skill?
- **Plan awaryjny:** tylko notatki 2 i 3
- **Idziemy dalej, gdy:** każdy skill ma wypełnioną kartę

## 11. Poprawka
**Slajd:** 38 | **Czas:** 10 min

- **Cel:** poprawiać regułę, a nie pojedynczy wynik
- **Przebieg:** 0-3 wybór jednego błędu krytycznego, 3-6 poprawka, 6-10 wszystkie notatki od nowa
- **Oczekiwany rezultat:** nowa wersja i zapisany commit
- **Najczęstsze problemy:** kilka zmian naraz, poprawianie wyniku zamiast skilla
- **Pytanie do sali:** Czy poprawka popsuła coś innego?
- **Plan awaryjny:** ponowny test tylko na dwóch notatkach, reszta w domu
- **Idziemy dalej, gdy:** jest jedna sprawdzona zmiana

## 12. Wspólny skill
**Slajd:** 39 | **Czas:** 6 min

- **Cel:** udostępnić skill bezpiecznie
- **Przebieg:** 0-2 PR, 2-4 czytanie zmian, Approve i Merge, 4-6 git pull i uruchomienie z plikiem
- **Oczekiwany rezultat:** skill działa u innej osoby
- **Najczęstsze problemy:** PR zatwierdzony, ale nie zmergowany, uruchomienie bez podania notatki, brak uprawnień do repo
- **Pytanie do sali:** Na co patrzyłeś, zanim kliknąłeś Merge?
- **Plan awaryjny:** autor i zatwierdzający robią to na ekranie, reszta tylko git pull
- **Idziemy dalej, gdy:** ktoś inny niż autor uruchomił skill

## 13. Egzamin
**Slajd:** 40 | **Czas:** 10 min

- **Cel:** sprawdzić samodzielność
- **Przebieg:** 0-1 wysyłasz notatka-5.md, 1-8 praca bez pomocy, 8-10 omówienie wyniku
- **Oczekiwany rezultat:** plik wyniki/egzamin.md i ocena w kolumnie N5
- **Najczęstsze problemy:** ktoś poprawia skill w trakcie: najpierw ocena, poprawki po egzaminie
- **Pytanie do sali:** Kto znalazł błąd w wyniku swojego skilla?
- **Plan awaryjny:** kto nie ma działającego skilla, używa wspólnego
- **Idziemy dalej, gdy:** każdy ma wynik i własną ocenę

## 14. Co wiesz tylko Ty?
**Slajd:** 46 | **Czas:** 8 min

- **Cel:** zebrać wsad do wiki
- **Przebieg:** 0-3 każdy zapisuje trzy rzeczy, 3-6 przypisanie do folderów, 6-8 wybór trzech dokumentów
- **Oczekiwany rezultat:** lista z właścicielami
- **Najczęstsze problemy:** tematy zbyt ogólne, np. „sprzedaż”
- **Pytanie do sali:** O co pytano Cię w tym tygodniu dwa razy?
- **Plan awaryjny:** brak, ćwiczenie bez komputera
- **Idziemy dalej, gdy:** są trzy dokumenty i trzy imiona


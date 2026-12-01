# XIV — Quality Audit 2.0 (1.12.2026)

**Status:** audyt częściowy jakościowy; pełny przegląd strukturalny danych oraz testy funkcji JS, nie pełna recenzja językowa lub test przeglądarkowy. Serwis pozostaje niezależnym projektem w wersji rozwojowej.

## Punkt odniesienia
Informator CKE od 2024/2025: https://bip.cke.gov.pl/attachments/download/9818, s. 7–10, 15, 17–19. Sprawdzono czasy, zakres struktur, format arkusza, kryteria krótkich odpowiedzi oraz ograniczenia pisania. Pięć arkuszy zachowuje układ 12/10/14/9/10, 46 zadań, 14 wiązek, 110 min. Słuchanie syntetyczne nie jest pełnym nagraniem egzaminacyjnym.

## Zakres i wyniki
- 169 lekcji, 1935 zadań treningowych, 230 egzaminacyjnych (225 krótkich + 5 pisania), 1558 haseł tematycznych.
- 18/18 kontroli przekrojowych danych: identyfikatory, typy zadań, niepuste klucze i polecenia, przypisania do matrycy, zgodność słownika, format arkuszy i modele pisania.
- 30/30 kontroli funkcji na kodzie odczytanym z repozytorium (engine-core, revision-core, exam-core): wszystkie odpowiedzi wzorcowe i jawne warianty, puste odpowiedzi, zakres punktacji, ręczna korekta, limity pisania, harmonogram powtórek, historia, czasomierz i dobór zadań.
- 21 kombinacji selekcji kart pracy (7 kategorii × 3 liczebności), 8 zestawów obrazkowych po 6 zadań. Nie każdy dział ma wystarczająco wiele odrębnych źródeł, by wygenerować 20 pozycji.
- 9 stron, 285 wewnętrznych odsyłaczy i źródeł zasobów bez braków; 11/11 plików JS przeszło kontrolę składni po usunięciu deklaracji import/export na potrzeby parsowania; 5 importów prowadzi do istniejących plików.
- 49/49 wewnętrznych pozycji gramatycznych oraz 13/13 tematów słownictwa ma powiązania. 114/128 wszystkich pozycji matrycy jest powiązanych bezpośrednio z lekcjami. To wskaźnik przypisania, nie stopnia opanowania ani pełnej realizacji CKE.

## Poprawki
- Teacher override for nonblank short open exam responses; raw and corrected scores stored separately
- SRS early practice does not advance due date
- Cancel exam audio and playback timeout
- Wait for images before printing worksheets; afterprint reset
- 19 targeted corrections of existing question or vocabulary positions; explicit answer variants
- Lesson bank request timeout and cache busting
- Homepage coverage loaded from compact summary rather than entire training bank

Zachowano identyfikatory pytań, klucze zapisów lokalnych i kolejność odpowiedzi zamkniętych. Nie zmieniano wersji istniejących arkuszy. Zapisana próba może być ponownie przeliczona po otwarciu raportu, zgodnie z bieżącym kluczem. Ręczna korekta nie umożliwia przyznania punktu za brak odpowiedzi ani zmiany punktów za zadanie zamknięte.

## Niepowiązane pozycje matrycy
- IV.1 — Opis
- IV.2 — Relacjonowanie wydarzeń i doświadczeń
- IV.3 — Przedstawianie faktów
- IV.4 — Przyszłe zamierzenia i nadzieje
- IV.5 — Preferencje
- IV.6 — Opinie i argumenty
- IV.7 — Emocje
- IV.8 — Dobór rejestru
- IX.1 — Wiedza o krajach anglojęzycznych i Polsce
- IX.2 — Porównanie kultur i wrażliwość międzykulturowa
- X — Samoocena i samodzielna nauka
- XI — Współpraca z innymi
- XII — Korzystanie ze źródeł anglojęzycznych
- XIII — Strategie rozumienia i radzenia sobie z brakami językowymi

Wśród nich są m.in. wymagania mówienia oraz ogólne kompetencje kulturowe i uczenia się, nie wszystkie bezpośrednio sprawdzane na pisemnym egzaminie. Nie oznaczono ich sztucznie jako zrealizowanych.

## Otwarte zadania
- Full manual proofreading of all items and independent review of translations, IPA and acceptable answers
- No real browser UI, device audio, accessibility or physical print tests
- No native-speaker 20–30-minute exam recording
- Mock exam difficulty not calibrated; similar structures and recurring answer-position patterns
- 14 internal curriculum entries without direct lesson links, including oral production and general learning/cultural competencies
- Worksheet selection excludes repeated passages: 6 distinct reading sources; use 11 questions; functions 19, when asking for larger sets
- Automatic grading cannot recognise every valid open answer; teacher review remains necessary

## Uwaga techniczna
Testy wykonano na funkcjach i strukturze odczytanych z repozytorium. Nie uruchomiono kompletnej aplikacji w rzeczywistym silniku przeglądarki ani nie odsłuchano głosów. Nie należy interpretować wyników jako certyfikacji jakości lub kompletności materiału językowego.

# Anglicarium

Interaktywny, bezpłatny serwis przygotowujący do polskiego egzaminu ósmoklasisty z języka angielskiego. Pierwsza wersja celuje w egzamin 2027, wariant II.1, poziom A2 / A2+ w rozumieniu.

## Zasada nadrzędna

Kompletność, poprawność i zgodność z CKE mają pierwszeństwo przed wyglądem i dodatkami. Serwis nie jest oficjalnym produktem CKE. Anglicarium używa autorskich materiałów; źródła urzędowe służą do wyznaczania zakresu.

## Plan modułów

| Moduł | Cel |
|---|---|
| Grammar | Struktury z informatora, od podstaw do zadań egzaminacyjnych |
| Vocabulary | 13 tematów II.1, słowa w kontekście, wymowa i powtórki |
| Listening | Rozumienie nagrań, odpowiedzi zamknięte i otwarte |
| Reading | Różne gatunki tekstów, wnioskowanie i wyszukiwanie danych |
| Language Functions | Reakcje sytuacyjne, dialogi i luki |
| Use of English | Luki, parafrazy, tłumaczenia, układanie fragmentów |
| Writing | E-maile i blogi, trzy rozwinięte podpunkty, kryteria CKE |
| Mediation | Przekazywanie informacji między językami i formami |
| Revision | Diagnoza, powtórki, karty pracy i postęp według wymagań |
| Exam Simulator | Kompletne arkusze, 110 min, stałe nagrania, klucze i kryteria |

Mówienie, dyktando i kultura wspierają naukę, ale nie są odrębnymi częściami egzaminu.

## Matryca pokrycia

Plik [data/curriculum-2027.json](data/curriculum-2027.json) zawiera roboczą mapę 79 pozycji podstawy (w tym wspierających) i 49 pozycji wykazu gramatycznego CKE. Wszystkie mają status planned — nie oznacza on gotowej treści. Numery G są identyfikatorami projektu.

Każda lekcja oraz każde zadanie otrzyma stabilny identyfikator, listę requirementIds, ewentualnie grammarIds, temat, poziom, tryb, typ zadania, klucz lub kryteria, wyjaśnienie i status weryfikacji. Jeden identyfikator może wymagać wielu lekcji i typów zadań. Przykładowe podtematy słownictwa z podstawy nie są zamkniętą listą wyrazów.

Warunek ukończenia wymagania: materiał wyjaśniający, praktyka na różnych przykładach, sprawdzian bez podpowiedzi i kontrola językowa. Generator arkuszy oraz kart pracy może pobierać tylko zweryfikowane zadania ze wspólnej bazy; zakres i typy zadań muszą odpowiadać właściwemu trybowi.

## Silnik i jakość

- HTML, CSS, modularny JavaScript, statyczne pliki JSON, GitHub Pages; ścieżki względne.
- Nauka: przykład, wyjaśnienie po polsku, praktyka, informacja zwrotna, powtórka. Poziom od podstaw A1 do A2/A2+.
- Domyślna odmiana en-GB. Poprawne alternatywy, m.in. en-US, uznawane zależnie od kontekstu i polecenia. Nie usuwamy znaczących błędów przy normalizacji odpowiedzi.
- Odrębne reguły oceniania środków językowych i rozumienia; odpowiedzi otwarte z alternatywami. Długie wypowiedzi: samoocena według rubryki i przykłady, bez pozorowania wiarygodnej automatycznej oceny przez prosty algorytm.
- Synteza mowy do nauki, z komunikatem przy braku odpowiedniego głosu; w symulatorze zweryfikowane, stałe nagrania i dwukrotny odsłuch z przerwami. Dyktanda wyłącznie jako trening. Bez wymogu mikrofonu.
- Postępy lokalnie, bez logowania i bez zbierania danych dzieci; możliwość resetu i eksportu.
- Dostępność: klawiatura, kontrast, semantyczny HTML, czytelne komunikaty, podpisy ilustracji i transkrypcje dostępne po ćwiczeniu (nie przed odsłuchem w trybie egzaminu).
- Sprawdzenie na urządzeniach mobilnych i w Firefox, Chrome/Edge; kontrola błędów JS i ścieżek przed publikacją.

## Wygląd

British Editorial: granat #012169, czerwień #C8102E, papier #F9F7F2, biel. Bez złotych akcentów. Nagłówki inspirowane Baskerville, czytelny krój tekstu, fonty lokalne po weryfikacji licencji. Własne ilustracje akwarelowo-rysunkowe, związane z zadaniem lub tematem. Cudze grafiki tylko z udokumentowaną licencją; rejestr pochodzenia zasobów. Bez kopiowania grafik inspiracyjnych. Żadna dekoracja nie może utrudniać nauki.

## Etapy

1. Matryca zakresu i dokumentacja (wersja robocza zapisana).
2. Architektura treści i strona główna.
3. Silnik lekcji, sprawdzania, postępu i dźwięku.
4. Moduły dydaktyczne, audyt pokrycia w trakcie.
5. Powtórki adaptacyjne i karty pracy.
6. Symulator arkusza i nagrania.
7. Końcowy audyt zakresu, języka, dostępności, licencji i działania.

## Źródła

- [Informator CKE od 2024/2025](https://bip.cke.gov.pl/attachments/download/9818), w tym s. 17–19.
- [Podstawa programowa, Dz.U. 2024 poz. 996](https://eli.gov.pl/api/acts/DU/2024/996/text.html), wariant II.1.
- [Aktualna strona CKE z podstawą programową](https://egzaminy.gov.pl/cke/egzamin-osmoklasisty/podstawa-programowa).
- [Komunikaty CKE 2026/2027](https://bip.cke.gov.pl/artykul/295/1998/2026-2027).

Stan: 30.11.2026. Matryca jest punktem wyjścia, nie deklaracją kompletności gotowego serwisu. Przed kolejnymi edycjami egzaminu należy zweryfikować obowiązujące wymagania.

## Quality Audit 2.0

Raport z 1.12.2026: [docs/stage14-audit.md](docs/stage14-audit.md), dane kontroli: [data/audit-stage14.json](data/audit-stage14.json). Status: audyt strukturalny i funkcji, korekta wybranych treści; nadal wymagane testy w przeglądarkach i pełna recenzja językowa.

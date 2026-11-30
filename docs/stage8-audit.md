# Etap VIII — audyt 2026-11-30

Status: audyt częściowy; serwis treningowy w wersji rozwojowej, nie gotowy certyfikowany kurs CKE.

## Źródła
- Informator CKE od 2024/2025: https://bip.cke.gov.pl/attachments/download/9818, s. 7–10, 14–19. Sprawdzono strukturę egzaminu, wykaz gramatyki i ograniczenia punktacji pisania.
- https://egzaminy.gov.pl/cke/egzamin-osmoklasisty/o-egzaminie (110 min).

## Poprawki
Uzupełniono zaimki nieokreślone, modalne, there will be, zdania miejsca/skutku, pytania i przeczenia bierne, how, szyk przysłówka oraz rozkłady. Usunięto część niejednoznacznych poleceń, poprawiono tłumaczenia i akceptowane warianty, dodano 26 ćwiczeń słownictwa w kontekście. Poprawiono dystraktory i klucz arkusza A01. Wprowadzenie ograniczeń punktacji pisania (treść 0/1, poniżej 40 wyrazów, brak tekstu); licznik orientacyjny, decyzja oceniającego nadal wymagana. Zachowano identyfikatory istniejących zadań i klucze pamięci lokalnej. Nie zmieniono statusów draft na verified.

## Wyniki
- PASS: unique lessons
- PASS: unique training items
- PASS: unique exam items
- PASS: training key shapes
- PASS: exam key shapes
- PASS: all refs exist
- PASS: all grammar mapped
- PASS: all topics mapped
- PASS: 14 groups
- PASS: 45 short items
- PASS: all exam parts
- PASS: open bundle each
- PASS: 110 min
- PASS: reading length
- PASS: writing models length
- PASS: writing zero
- PASS: writing one
- PASS: writing short
- PASS: writing empty
- PASS: word count

582 ćwiczeń, 75 lekcji, 331 haseł tematycznych; arkusz A01: 46 zadań, 55 pkt. 49/49 pozycji gramatycznych ma powiązanie; to nie pełne sprawdzenie opanowania ani wyczerpanie podpunktów. Nie przeprowadzono pełnej ręcznej korekty wszystkich zadań, uruchomienia JS w przeglądarce ani sprawdzenia fizycznego wydruku. Synteza mowy nadal nie odtwarza rzeczywistej części egzaminacyjnej CKE. Wymagany kolejny cykl jakościowy.

## Otwarte zadania
- Full manual proofreading of all items and variants
- Expand vocabulary and exam-context bank, including more listening and writing formats
- Native speaker audio 20–30 min including instructions and pauses
- Browser, mobile, printing, screen reader and listening tests
- Complete detailed II.1 mapping and official rubric checks
- Additional independent mock exams

## Poprawka 8.1
Wykryto błędne ścieżki modułów w worksheets.html i revision.html (brak rozszerzenia .js). Poprawiono, dodano wersjonowanie adresów, obsługę błędu ładowania modułu, 15-sekundowy limit pobierania danych oraz blokadę generowania do czasu wczytania. Zweryfikowano istnienie wszystkich pięciu skryptów wejściowych. Nie wykonano testu przeglądarkowego.

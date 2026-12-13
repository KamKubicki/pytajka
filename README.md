# 🎯 Pytajka

[![Node.js](https://img.shields.io/badge/Node.js-18%2B-green)](https://nodejs.org/)
[![React](https://img.shields.io/badge/React-18-blue)](https://reactjs.org/)
[![Socket.io](https://img.shields.io/badge/Socket.io-4.7-black)](https://socket.io/)
[![License](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

**Interaktywny teleturniej dla Ciebie i Twoich znajomych.** Jeden ekran na TV, reszta gra telefonami — jak familijny teleturniej, tylko że prowadzi go animowany, złośliwie dowcipny prowadzący, a gracze mogą się nawzajem sabotować w trakcie gry.

Odpalasz TV + telefony w tej samej sieci Wi-Fi, gracze skanują kod QR i gra się zaczyna — bez instalowania czegokolwiek na telefonie.

## 📸 Jak to wygląda

| Lobby + kod QR | Dołączanie z telefonu |
|---|---|
| ![Lobby](docs/screenshots/01-lobby.png) | ![Dołączanie](docs/screenshots/02-join.png) |

| Głosowanie na kategorię | Pytanie na TV |
|---|---|
| ![Głosowanie](docs/screenshots/03-category-vote.png) | ![Pytanie TV](docs/screenshots/04-question-tv.png) |

| Pytanie na telefonie | Karta sabotażu |
|---|---|
| ![Pytanie mobile](docs/screenshots/05-question-mobile.png) | ![Sabotaż](docs/screenshots/06-sabotage.png) |

| Wyniki rundy | Podium |
|---|---|
| ![Ranking po rundzie](docs/screenshots/07-round-summary.png) | ![Podium](docs/screenshots/08-podium.png) |

## 🎮 Funkcjonalności

### 🖥️ Interfejs TV (host)
- Lobby z kodem gry, kodem QR i listą dołączających graczy w czasie rzeczywistym
- **Prof. Pytajek** — animowany prowadzący z własnymi komentarzami do każdej fazy gry (setki wariantów tekstu), regulowaną częstotliwością komentarzy, głosem (synteza mowy) i trzema poziomami humoru: grzeczny / z jajem / chamski 🌶️
- Głosowanie graczy na kategorię pytań przed każdą rundą
- Show-style ekran pytania: kolorowe kafle odpowiedzi, licznik czasu, śledzenie kto już odpowiedział
- Ranking po każdej rundzie i wielki finał z podium (złoto/srebro/brąz) i konfetti
- Konfigurowalna liczba rund i pytań na rundę przed startem gry

### 📱 Aplikacja mobilna (gracze)
- Dołączanie przez zeskanowanie kodu QR lub ręczne wpisanie kodu gry
- Wybór nicku i awatara — emoji albo własne selfie zrobione telefonem (z lekkim efektem "AI")
- Duże, czytelne kafle odpowiedzi z ochroną przed przypadkowym stuknięciem
- Natychmiastowy feedback po każdym pytaniu (poprawna/błędna odpowiedź, zdobyte punkty, bonus za szybkość)
- Odporność na utratę połączenia — telefon wraca do gry po zgaszeniu ekranu czy zerwaniu Wi-Fi

### 😈 Karty sabotażu
Każdy gracz dostaje losowe karty, które może rzucić na przeciwnika w trakcie gry — ofiara musi najpierw przejść minigrę, zanim odpowie na pytanie:

| Karta | Minigra |
|---|---|
| 🌫️ Mgła | zetrzyj zasłonę, żeby zobaczyć odpowiedzi |
| 🫧 Bąbelki | poprzebijaj bąbelki zanim znikną |
| 🧮 Szybka matma | rozwiąż serię szybkich działań |
| 👆 Klikacz | klikaj w przycisk na czas |
| 🔢 Kolejność | ułóż elementy we właściwej kolejności |
| 🏃 Uciekinier | złap uciekający cel |

### 🧠 System pytań
- **3029+ pytań** w **33 kategoriach** (historia, geografia, sport, film, muzyka, technologia, kosmos, mitologia, PRL, język polski, kuchnia, moda i wiele innych)
- Pytania wizualne z obrazkami (np. mapy geograficzne)
- Wyjaśnienia dodawane po odpowiedzi
- Pytania wczytywane automatycznie ze wszystkich plików JSON w katalogu `questions/` — wrzucenie nowego pliku wystarczy, żeby pula pytań się powiększyła
- System pilnuje, żeby ta sama grupa pytań nie powtarzała się zbyt szybko w kolejnych grach

## 🚀 Szybki start

### Wymagania
- Node.js 18+
- npm
- Urządzenia (TV/laptop + telefony) w tej samej sieci lokalnej

### Instalacja i uruchomienie

```bash
git clone https://github.com/KamKubicki/pytajka.git
cd pytajka
npm run install:all
```

Uruchomienie wszystkiego naraz (backend + TV + mobile):

```bash
npm run dev
```

Albo osobno, w trzech terminalach:

```bash
cd backend && npm run dev          # http://localhost:3001
cd frontend-tv && npm run dev      # http://localhost:3000
cd frontend-mobile && npm run dev  # http://localhost:3002
```

### Dostęp do aplikacji
- **Interfejs TV (host)**: http://localhost:3000 — otwórz na komputerze/TV podłączonych do rzutnika
- **Aplikacja mobilna**: http://localhost:3002 — adres, pod którym dołączają gracze (telefony dostają go automatycznie przez kod QR)
- **Backend API**: http://localhost:3001

> Grając z telefonów w sieci lokalnej (nie na `localhost`), upewnij się, że telefony i komputer hosta są w tej samej sieci Wi-Fi. Zobacz [`HTTPS_SETUP.md`](HTTPS_SETUP.md), jeśli potrzebujesz dostępu do kamery (selfie) przez HTTPS.

## 🎮 Jak grać

1. **Host** otwiera interfejs TV w przeglądarce — gra od razu tworzy nową sesję z kodem i kodem QR
2. **Gracze** skanują kod QR (lub wchodzą na adres mobilny i wpisują kod ręcznie)
3. Wybierają nick i awatar (emoji albo selfie)
4. **Host** ustawia liczbę rund/pytań i klika "Start gry"
5. Przed każdą rundą gracze **głosują na kategorię**
6. **Gracze odpowiadają** na pytania na telefonach (15 s na pytanie), mogą też rzucić kartę sabotażu na przeciwnika
7. Punktacja: 100 pkt za poprawną odpowiedź + bonus za szybkość
8. Po ostatniej rundzie — **podium** i zwycięzca na ekranie TV

## 🏗️ Architektura

```
pytajka/
├── backend/                 # Serwer Node.js + Socket.io
│   ├── server.js            # Punkt wejścia HTTP/Socket.io
│   ├── game.js               # Logika sesji, rund, pytań, sabotażu i punktacji
│   ├── socket.js             # Obsługa zdarzeń WebSocket
│   ├── routes.js             # REST API (np. sprawdzanie kodu sesji)
│   ├── validation.js          # Walidacja danych wejściowych i typy sabotażu
│   └── utils.js
├── frontend-tv/              # Interfejs dla TV/projektora
│   └── src/
│       ├── components/        # Lobby, Question, CategoryVote, Podium, Host (Prof. Pytajek)...
│       ├── hostLines*.js      # Baza komentarzy prowadzącego
│       └── sabotage.js
├── frontend-mobile/          # Aplikacja mobilna graczy
│   └── src/
│       ├── components/        # JoinScreen, QuestionScreen, SabotagePanel...
│       └── minigames/         # Mgła, Bąbelki, Szybka matma, Klikacz, Kolejność, Uciekinier
└── questions/                 # Baza pytań (pliki JSON, wczytywane automatycznie)
```

## 🔧 Stack technologiczny

- **Backend**: Node.js, Express, Socket.io, UUID, QRCode
- **Frontend**: React 18, Vite, Socket.io-client, React Router (mobile)
- **Styling**: Vanilla CSS z gradientami i animacjami
- **Real-time**: WebSockets (Socket.io)

## 📋 Backlog

Pomysły i planowane funkcje (tryb drużynowy, własne zestawy pytań, poziomy trudności i inne) są opisane w [`BACKLOG.md`](BACKLOG.md).

## 📄 Licencja

[MIT](LICENSE)

# Naprendszer – React / TypeScript frontend

A **PDF 6–13. oldalának frontend követelményei** és a kapott `WEB.zip` alapján készült. A már létrehozott Vite + React Compiler + TypeScript projektet használja, nem kell új Vite-projektet létrehozni.

## Indítás

1. A meglévő `Naprendszerek/backend` mappából indítsd el az Express szervert: `node src/server.js`. Alapértelmezés szerint a 5000-es porton figyel. A MySQL-adatbázisnak is működnie kell.
2. A `Naprendszerek/frontend` mappában futtasd: `npm install`, majd `npm run dev`.
3. Nyisd meg a Vite által kiírt címet (alapesetben `http://localhost:5173`).

A fejlesztői proxy a `/api` hívásokat átirányítja a `http://localhost:5000` címre, és leveszi az `/api` előtagot. Az éles API alapcíme a `VITE_API_BASE_URL` értékkel állítható be.

## Oldalak

- `/` – kezdőoldal, a csatolt mintából származó Naprendszer-háttérrel
- `/bolygok` – bolygók adatainak megjelenítése (1/2/4 hasáb) és utazási idő
- `/hozzaadas` – új bolygó felvitele szerverről lekért típusokkal és URL típusú fényképmezővel
- `/bolygotorles` – bolygó kiválasztása és törlése megerősítéssel

A backend jelenlegi végpontjai: `GET /bolygok`, `GET /tipusok`, `POST /ujbolygo`, `DELETE /torles/:id`.

## Fontos különbségek a PDF és a meglévő backend között

- A frontend elküldi az új bolygó fénykép-URL-jét, **de a backend INSERT lekérdezése nem menti az `url` mezőt**. Emiatt az újonnan felvitt bolygó képe ugyanabban a böngészőben, `localStorage` segítségével jelenhet meg, más eszközön nem. Tartós mentéshez backendmódosítás szükséges; a backend mappát nem változtattuk meg.
- A mellékelt `ujbolygok.txt` az Eriszt és a Plutót **Törpebolygó** típussal adja meg, de a mintában szereplő típus-adatbázis ezt nem tartalmazza. A legördülő kizárólag a szervertől kapott típusokat mutatja. A típus felvitele adatbázisoldali feladat.
- Az utazási idő a vizsgaminta **egyszerűsített, 1 AU ≈ 1 nap** elvét követi. A valóságban fénysebességnél 1 AU kb. 8 perc 19 másodperc.

A Bootstrap 5.3.9 CSS- és JS-fájlja CDN-ről töltődik be. Internetkapcsolat szükséges a stíluslaphoz.

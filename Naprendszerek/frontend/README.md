# Naprendszer – React frontend

A frontend a `naprendszer_gyakorlo` PDF (frontend rész, 6–13. oldal) és a `WEB.zip` mintafájljai alapján készült. Meglévő Vite / React Compiler / TypeScript projekt.

## Indítás

1. Indítsd el a meglévő backend szervert (`backend/src/server.js`, alapértelmezett port 5000), és gondoskodj a MySQL-kapcsolatról.
2. A `frontend` mappában futtasd: `npm install`, majd `npm run dev`.
3. Nyisd meg a Vite által kiírt URL-t (általában http://localhost:5173).

A Vite a `/api` útvonalakat a `http://localhost:5000` backendhez továbbítja, eltávolítva a `/api` előtagot. A React oldalak útvonalai: `/`, `/bolygok`, `/hozzaadas`, `/bolygotorles`.

## API

- `GET /bolygok`
- `GET /tipusok`
- `POST /ujbolygo`
- `DELETE /torles/:id`

A kép URL-jének űrlapmezője szerepel a frontendben, és a POST-kérésben is továbbítódik. **A jelenlegi backend nem menti el az `url` mezőt**, ezért a frontend a hozzáadott bolygó képét átmenetileg a böngésző `localStorage` tárolójában őrzi. Tartós, minden felhasználó számára látható mentéshez backend- és adatbázis-módosítás szükséges; a backend mappát ez a változtatás nem érinti.

A fénysebességű utazás számítása a PDF mintájának egyszerűsített `1 AU ≈ 1 nap` becslését követi. Ez tudományosan nem valós: fénysebességnél 1 AU kb. 8 perc 19 másodperc.

A Bootstrap 5.3.9 CSS- és JS-fájlja CDN-ről töltődik be; offline futtatáshoz a fájlokat helyben kell kiszolgálni.

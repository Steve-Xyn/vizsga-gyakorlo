
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();

app.use(cors());
app.use(express.json());


// 6. Zenekarok lekérdezése

app.get("/zenekarok", (req, res) => {

    const sql = `
        SELECT
            id,
            nev,
            stilus_id,
            orszag,
            varos,
            aktiv_evek,
            tagok,
            legsikeresebb_album,
            kep_url
        FROM zenekarok
    `;

    db.query(sql, (err, results) => {

        if (err) {
            console.log(err);
            return res.status(500).json(err);
        }

        res.status(200).json(results);
    });
});


// 7. Új zenekar hozzáadása

// Új zenekar felvétele
app.post("/ujzenekar", (req, res) => {

    const {
        nev,
        stilus_id,
        orszag,
        varos,
        aktiv_evek,
        tagok,
        legsikeresebb_album,
        kep_url
    } = req.body;

    const sql = `
        INSERT INTO zenekarok
        (
            nev,
            stilus_id,
            orszag,
            varos,
            aktiv_evek,
            tagok,
            legsikeresebb_album,
            kep_url
        )
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `;

    db.query(
        sql,
        [
            nev,
            stilus_id,
            orszag,
            varos,
            aktiv_evek,
            tagok,
            legsikeresebb_album,
            kep_url
        ],
        (err, result) => {

            if (err) {
                return res.status(500).json(err);
            }

            res.status(201).json({
                id: result.insertId
            });
        }
    );
});

// 8. Zenei stílusok lekérdezése

app.get("/stilus", (req, res) => {

    const sql = `
        SELECT *
        FROM stilusok
    `;

    db.query(sql, (err, results) => {

        if (err) {
            console.log(err);
            return res.status(500).json(err);
        }

        res.status(200).json(results);
    });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Szerver fut a http://localhost:${PORT} porton`);
});

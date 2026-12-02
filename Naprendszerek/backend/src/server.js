require("dotenv").config();

const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();

app.use(cors());
app.use(express.json());


// Összes bolygó lekérése
app.get("/bolygok", (req, res) => {

    const sql = `
        SELECT
            bolygok.*,
            bolygo_tipusok.tipus_neve
        FROM bolygok
        INNER JOIN bolygo_tipusok
            ON bolygok.tipus_id = bolygo_tipusok.tipus_id
    `;

    db.query(sql, (err, results) => {

        if (err) {
            console.log(err);
            return res.status(500).json(err);
        }

        res.json(results);
    });
});


// Törlés
app.delete("/torles/:id", (req, res) => {

    const id = req.params.id;

    db.query(
        "DELETE FROM bolygok WHERE bolygo_id = ?",
        [id],
        (err, result) => {

            if (err) {
                return res.status(500).json(err);
            }

            if (result.affectedRows === 0) {
                return res.status(404).json({
                    message: "Nincs ilyen bolygó"
                });
            }

            res.json({
                message: "Sikeres törlés"
            });
        }
    );
});


// Új bolygó felvétele
app.post("/ujbolygo", (req, res) => {

    const {
        neve,
        tipus_id,
        tomeg,
        egyenlitori_sugar,
        holdak_szama,
        nap_tavolsag,
        fold_tavolsag,
        leiras
    } = req.body;

    const sql = `
        INSERT INTO bolygok
        (
            neve,
            tipus_id,
            tomeg,
            egyenlitori_sugar,
            holdak_szama,
            nap_tavolsag,
            fold_tavolsag,
            leiras
        )
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `;

    db.query(
        sql,
        [
            neve,
            tipus_id,
            tomeg,
            egyenlitori_sugar,
            holdak_szama,
            nap_tavolsag,
            fold_tavolsag,
            leiras
        ],
        (err, result) => {

            if (err) {
                return res.status(500).json(err);
            }

            res.status(201).json({
                id: result.insertId,
                message: "Bolygó sikeresen létrehozva"
            });
        }
    );
});


// Bolygótípusok lekérése
app.get("/tipusok", (req, res) => {

    db.query(
        "SELECT * FROM bolygo_tipusok",
        (err, results) => {

            if (err) {
                return res.status(500).json(err);
            }

            res.json(results);
        }
    );
});


const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Szerver fut a http://localhost:${PORT} porton`);
});
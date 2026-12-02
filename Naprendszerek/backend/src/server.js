require("dotenv").config();

const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();

app.use(cors());
app.use(express.json());


// 1. Bolygók listázása

app.get("/api/bolygok", (req, res) => {

    const sql = `
        SELECT
            b.*,
            t.tipus_neve
        FROM bolygok b
        INNER JOIN tipusok t
        ON b.tipus_id = t.tipus_id
    `;

    db.query(sql, (err, results) => {
        if (err) {
            return res.status(500).json(err);
        }

        res.json(results);
    });
});


app.delete("/torles/:id", (req, res) => {

    const { id } = req.params;

    db.query(
        "DELETE FROM bolygok WHERE bolygo_id = ?",
        [id],
        (err, result) => {

            if (err) {
                return res.status(500).json(err);
            }

            res.json({
                message: "Sikeres törlés"
            });
        }
    );
});



app.post("/api/ujbolygo", (req, res) => {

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



app.get("/api/tipusok", (req, res) => {

    db.query(
        "SELECT * FROM tipusok",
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
    console.log(`Szerver fut a http://${PORT} porton`);
});
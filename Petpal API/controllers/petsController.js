// controllers/petsController.js
const db = require("../config/db");

exports.getPets = (req, res) => {
    db.query("SELECT * FROM pets", (err, rows) => {
        if (err) throw err;
        res.json(rows);
    });
};

exports.createPet = (req, res) => {
    const { name, type, breed, gender, birthday, owner_id } = req.body;

    db.query(
        "INSERT INTO pets (name, type, breed, gender, birthday, owner_id) VALUES (?,?,?,?,?,?)",
        [name, type, breed, gender, birthday, owner_id],
        (err, result) => {
            if (err) throw err;
            res.json({ id: result.insertId, ...req.body });
        }
    );
};

// Optional: add these placeholders to prevent undefined errors
exports.getPetById = (req, res) => res.send("getPetById not implemented");
exports.updatePet = (req, res) => res.send("updatePet not implemented");
exports.deletePet = (req, res) => res.send("deletePet not implemented");

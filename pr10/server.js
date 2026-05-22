const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

let users = [
    { id: 1, name: "Андрій", role: "USER", blocked: false },
    { id: 2, name: "Олена", role: "ADMIN", blocked: false },
    { id: 3, name: "Максим", role: "USER", blocked: true },
    { id: 4, name: "Ірина", role: "USER", blocked: false }
];

let logs = ["Система запущена"];

app.get("/", (req, res) => {
    res.send("Express сервер працює");
});

app.get("/api/users", (req, res) => {
    res.json(users);
});

app.get("/api/logs", (req, res) => {
    res.json(logs);
});

app.post("/api/logs", (req, res) => {
    const { text } = req.body;
    logs = [`${new Date().toLocaleTimeString()} — ${text}`, ...logs];
    res.json(logs);
});

app.put("/api/users/:id/block", (req, res) => {
    const id = Number(req.params.id);

    users = users.map((user) =>
        user.id === id ? { ...user, blocked: !user.blocked } : user
    );

    const changedUser = users.find((user) => user.id === id);

    logs = [
        `${new Date().toLocaleTimeString()} — ADMIN змінив статус користувача "${changedUser.name}"`,
        ...logs
    ];

    res.json({ users, logs });
});

app.put("/api/users/:id/role", (req, res) => {
    const id = Number(req.params.id);
    const { role } = req.body;

    users = users.map((user) =>
        user.id === id ? { ...user, role } : user
    );

    const changedUser = users.find((user) => user.id === id);

    logs = [
        `${new Date().toLocaleTimeString()} — SUPER ADMIN змінив роль "${changedUser.name}" на ${role}`,
        ...logs
    ];

    res.json({ users, logs });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
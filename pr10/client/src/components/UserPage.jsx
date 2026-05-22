import { useState } from "react";

function UserPage({ addLog }) {
    const [name, setName] = useState("Звичайний користувач");
    const [newName, setNewName] = useState("");

    function updateName() {
        if (!newName.trim()) return;

        setName(newName);
        addLog(`USER змінив ім'я профілю на "${newName}"`);
        setNewName("");
    }

    return (
        <div className="card user">
            <h2>Сторінка USER</h2>

            <p>Користувач може переглядати та редагувати свій профіль.</p>

            <div className="profile-box">
                <p><strong>Ім'я:</strong> {name}</p>
                <p><strong>Роль:</strong> USER</p>
                <p><strong>Статус:</strong> активний</p>
            </div>

            <input
                type="text"
                placeholder="Нове ім'я"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
            />

            <button onClick={updateName}>Оновити профіль</button>
        </div>
    );
}

export default UserPage;
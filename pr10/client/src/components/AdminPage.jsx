import { useMemo, useState } from "react";
import debounce from "lodash.debounce";

function AdminPage({ users, toggleBlockFromServer }) {
    const [searchText, setSearchText] = useState("");
    const [debouncedSearchText, setDebouncedSearchText] = useState("");

    const debouncedSearch = useMemo(
        () =>
            debounce((value) => {
                setDebouncedSearchText(value);
            }, 500),
        []
    );

    function handleSearchChange(e) {
        const value = e.target.value;
        setSearchText(value);
        debouncedSearch(value);
    }

    const filteredUsers = users.filter((user) =>
        user.name.toLowerCase().includes(debouncedSearchText.toLowerCase()) ||
        user.role.toLowerCase().includes(debouncedSearchText.toLowerCase())
    );

    return (
        <div className="card admin">
            <h2>Сторінка ADMIN</h2>

            <p>
                Адміністратор отримує список користувачів із Express сервера
                та може змінювати їхній статус.
            </p>

            <input
                type="text"
                placeholder="Пошук користувача..."
                value={searchText}
                onChange={handleSearchChange}
            />

            <p className="hint">
                Пошук використовує debounce: фільтрація спрацьовує через 500 мс після
                останнього введення.
            </p>

            <table>
                <thead>
                <tr>
                    <th>Ім'я</th>
                    <th>Роль</th>
                    <th>Статус</th>
                    <th>Дія</th>
                </tr>
                </thead>

                <tbody>
                {filteredUsers.map((user) => (
                    <tr key={user.id}>
                        <td>{user.name}</td>
                        <td>{user.role}</td>
                        <td>{user.blocked ? "Заблокований" : "Активний"}</td>
                        <td>
                            <button onClick={() => toggleBlockFromServer(user.id)}>
                                {user.blocked ? "Розблокувати" : "Заблокувати"}
                            </button>
                        </td>
                    </tr>
                ))}
                </tbody>
            </table>

            {filteredUsers.length === 0 && (
                <p className="empty">Користувачів не знайдено.</p>
            )}
        </div>
    );
}

export default AdminPage;
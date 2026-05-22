function SuperAdminPage({ users, logs, changeRoleFromServer }) {
    return (
        <div className="card super-admin">
            <h2>Сторінка SUPER ADMIN</h2>

            <p>
                Super Admin може змінювати ролі користувачів.
                Зміни надсилаються на Express сервер.
            </p>

            <table>
                <thead>
                <tr>
                    <th>Ім'я</th>
                    <th>Поточна роль</th>
                    <th>Змінити роль</th>
                </tr>
                </thead>

                <tbody>
                {users.map((user) => (
                    <tr key={user.id}>
                        <td>{user.name}</td>
                        <td>{user.role}</td>
                        <td>
                            <select
                                value={user.role}
                                onChange={(e) =>
                                    changeRoleFromServer(user.id, e.target.value)
                                }
                            >
                                <option value="USER">USER</option>
                                <option value="ADMIN">ADMIN</option>
                                <option value="SUPER_ADMIN">SUPER ADMIN</option>
                            </select>
                        </td>
                    </tr>
                ))}
                </tbody>
            </table>

            <h3>Журнал дій</h3>

            <div className="logs">
                {logs.length === 0 ? (
                    <p>Журнал поки порожній.</p>
                ) : (
                    logs.map((log, index) => <p key={index}>{log}</p>)
                )}
            </div>
        </div>
    );
}

export default SuperAdminPage;
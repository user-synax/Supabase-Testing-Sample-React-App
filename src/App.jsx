import { useState } from "react";
import { supabase } from "./supabaseClient";
import "./App.css"

function App() {
    const [users, setUsers] = useState([]);
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [loading, setLoading] = useState(false);

    // READ - Data fetch karo

    const fetchUsers = async () => {
        setLoading(true);
        const { data, error } = await supabase
            .from("users")
            .select("*")
            .order("created_at", { ascending: false });

        if (error) console.log("Error:", error);
        else setUsers(data);
        setLoading(false);
    };

    // CREATE - Naya user add karo
    const addUser = async (e) => {
        e.preventDefault();
        const { error } = await supabase
            .from("users")
            .insert([{ name, email }]);

        if (error) alert("Error: " + error.message);
        else {
            setName("");
            setEmail("");
            fetchUsers();
        }
    };

    // DELETE - User remove karo
    const deleteUser = async (id) => {
        const { error } = await supabase.from("users").delete().eq("id", id);

        if (error) alert("Error: " + error.message);
        else fetchUsers();
    };

    return (
        <div className="app-container">
            <div className="card">
                <header className="header">
                    <h1>
                        User Management
                    </h1>
                    <p className="subtitle">Manage your users with Supabase</p>
                </header>

                {/* Form */}
                <form onSubmit={addUser} className="user-form">
                    <div className="form-group">
                        <input
                            type="text"
                            placeholder="Enter name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                            className="form-input"
                        />
                    </div>
                    <div className="form-group">
                        <input
                            type="email"
                            placeholder="Enter email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            className="form-input"
                        />
                    </div>
                    <button type="submit" className="btn-primary">
                        Add User
                    </button>
                </form>

                {/* User List */}
                <div className="user-list-section">
                    <div className="list-header">
                        <h2>Users</h2>
                        <span className="badge">{users.length}</span>
                    </div>

                    {loading && <div className="loading">Loading users...</div>}

                    {!loading && users.length === 0 && (
                        <div className="empty-state">
                            <p>No users found. Add your first user!</p>
                        </div>
                    )}

                    <ul className="user-list">
                        {users.map((user) => (
                            <li key={user.id} className="user-item">
                                <div className="user-info">
                                    <div className="user-avatar">
                                        {user.name.charAt(0).toUpperCase()}
                                    </div>
                                    <div className="user-details">
                                        <strong className="user-name">
                                            {user.name}
                                        </strong>
                                        <span className="user-email">
                                            {user.email}
                                        </span>
                                    </div>
                                </div>
                                <button
                                    onClick={() => deleteUser(user.id)}
                                    className="btn-delete"
                                    title="Delete user"
                                >
                                    🗑️
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
}

export default App;

import React, { useEffect, useState } from "react";

function ThemeToggle({ currentUser, setUser }) {
    const [theme, setTheme] = useState(() => {
        // Prefer user's saved theme, fallback to stored users or 'light'
        if (currentUser && currentUser.theme) return currentUser.theme;
        try {
            const users = JSON.parse(localStorage.getItem("users") || "{}");
            if (currentUser && users[currentUser.username] && users[currentUser.username].theme) {
                return users[currentUser.username].theme;
            }
        } catch (e) {
            // ignore parse errors and fall back
        }
        return "light";
    });

    useEffect(() => {
        // Apply theme immediately
        document.body.className = theme;

        // If there's no current user, don't persist
        if (!currentUser) return;

        // Update user theme in localStorage safely
        let users = {};
        try {
            users = JSON.parse(localStorage.getItem("users") || "{}");
        } catch (e) {
            users = {};
        }

        if (!users[currentUser.username]) {
            users[currentUser.username] = { username: currentUser.username };
        }
        users[currentUser.username].theme = theme;
        localStorage.setItem("users", JSON.stringify(users));

        if (typeof setUser === "function") {
            setUser(users[currentUser.username]); // Update App state
        }
    }, [theme, currentUser, setUser]);

    return (
        <div className="theme-toggle">
            <h2>{theme === "light" ? "🌞 Light Mode" : "🌙 Dark Mode"}</h2>
            <button onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
                Switch to {theme === "light" ? "Dark" : "Light"} Mode
            </button>
        </div>
    );
}

export default ThemeToggle;
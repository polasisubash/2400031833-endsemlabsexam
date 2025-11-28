import React, { useState } from "react";

function Register({ onRegister }) {
    const [formData, setFormData] = useState({
        username: "",
        password: "",
        theme: "light",
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const users = JSON.parse(localStorage.getItem("users")) || {};
        if (users[formData.username]) {
            alert("User already exists!");
            return;
        }
        users[formData.username] = formData;
        localStorage.setItem("users", JSON.stringify(users));
        alert("Registration Successful!");
        onRegister(formData.username);
    };

    return (
        <form onSubmit={handleSubmit}>
            <h2>Register</h2>
            <input
                type="text"
                name="username"
                placeholder="Username"
                value={formData.username}
                onChange={handleChange}
                required
            />
            <input
                type="password"
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                required
            />
            <select name="theme" value={formData.theme} onChange={handleChange}>
                <option value="light">Light Mode</option>
                <option value="dark">Dark Mode</option>
            </select>
            <button type="submit">Register</button>
        </form>
    );
}

export default Register;
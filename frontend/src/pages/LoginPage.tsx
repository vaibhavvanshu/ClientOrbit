import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../services/authService";

function LoginPage() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const navigate = useNavigate();

    const handleLogin = async (
        e: React.FormEvent
    ) => {

        e.preventDefault();

        console.log("Button clicked");

        try {

            const response = await login({
                email,
                password
            });

            localStorage.setItem("token", response.token);
            localStorage.setItem("tokenType", response.type);

            console.log("Logged In");

            navigate("/dashboard");

        } catch (error) {
            console.error(error);
        }

    };

    return (
        <div>
            <h1>Login</h1>

            <form onSubmit={handleLogin}>

                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <br /><br />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                <br /><br />

                <button type="submit">
                    Login
                </button>

            </form>

        </div>
    );
}

export default LoginPage;
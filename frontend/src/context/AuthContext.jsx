import {
    createContext,
    useEffect,
    useState
} from "react";

import {
    getCurrentUser
} from "../api/authApi";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

    const [user, setUser] = useState(null);

    const [loading, setLoading] = useState(true);

    useEffect(() => {

        const loadUser = async () => {

            const token = localStorage.getItem("token");

            if (token) {

                try {

                    const response = await getCurrentUser();

                    setUser(response.data);

                }

                catch (error) {

                    localStorage.removeItem("token");

                    setUser(null);

                }

            }

            setLoading(false);

        };

        loadUser();

    }, []);

    const login = async (token) => {

        localStorage.setItem("token", token);

        const response = await getCurrentUser();

        setUser(response.data);

        return response.data;

    };

    const logout = () => {

        localStorage.removeItem("token");

        setUser(null);

    };

    return (

        <AuthContext.Provider

            value={{

                user,

                setUser,

                login,

                logout,

                loading

            }}

        >

            {children}

        </AuthContext.Provider>

    );

};
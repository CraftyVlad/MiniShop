import {useEffect, useState} from "react";
import ThemeContext from "../contexts/themeContext";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function ThemeProvider({children}) {
    const [theme, setTheme] = useState("light");

    useEffect(() => {
        const loadTheme = async () => {
            try {
                const storedTheme = await AsyncStorage.getItem("theme");
                if (storedTheme) {
                    setTheme(storedTheme);
                }
            } catch (e) {
                console.error(e);
            }
        };
        loadTheme();
    }, []);

    useEffect(() => {
        const saveTheme = async () => {
            try {
                await AsyncStorage.setItem("theme", theme);
            } catch (e) {
                console.error(e);
            }
        };
        saveTheme();
    }, [theme]);

    const toggleTheme = () => {
        setTheme(theme === "light" ? "dark" : "light");
    };

    return <ThemeContext.Provider value={{theme, toggleTheme}}>{children}</ThemeContext.Provider>;
}
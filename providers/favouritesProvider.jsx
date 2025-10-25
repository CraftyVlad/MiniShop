import AsyncStorage from "@react-native-async-storage/async-storage";
import {useEffect, useState} from "react";
import FavouritesContext from "../contexts/favouritesContext";

export default function FavouritesProvider({children}) {
    const [favourites, setFavourites] = useState([]);

    useEffect(() => {
        const loadFavourites = async () => {
            try {
                const stored = await AsyncStorage.getItem("favourites");
                if (stored) {
                    setFavourites(JSON.parse(stored));
                }
            } catch (e) {
                console.log(e);
            }
        };
        loadFavourites();
    }, []);

    useEffect(() => {
        AsyncStorage.setItem("favourites", JSON.stringify(favourites))
    }, [favourites]);

    const toggleFavourite = (product) => 
        setFavourites((p) => (p.some((f) => f.id === product.id) ? p.filter((f) => f.id !== product.id) : [...p, product]));

    const isFavourite = (id) => favourites.some((f) => f.id === id);

    return <FavouritesContext.Provider value={{favourites, toggleFavourite, isFavourite}}>{children}</FavouritesContext.Provider>;
}

import {createContext} from "react";

const FavouritesContext = createContext({
    favourites: [],
    toggleFavourite: (item) => {},
    isFavourite: (id) => false,
});

export default FavouritesContext;
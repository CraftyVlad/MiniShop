import {useContext} from "react";
import {FlatList} from "react-native";
import FavouritesContext from "../contexts/favouritesContext";
import ThemeView from "../components/ThemeView";
import ThemeText from "../components/ThemeText";
import ProductCard from "../components/productCard";

export default function FavouritesScreen() {
    const {favourites} = useContext(FavouritesContext);

    if (!favourites.length)
        return (
            <ThemeView style={{padding: 20, flex: 1}}>
                <ThemeText>No favourites yet.</ThemeText>
            </ThemeView>
        );

    return (
        <ThemeView style={{flex: 1}}>
            <FlatList data={favourites} renderItem={({item}) => <ProductCard product={item} />} />
        </ThemeView>
    );
}

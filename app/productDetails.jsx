import {useLocalSearchParams} from "expo-router";
import {Image, Text, TouchableOpacity} from "react-native";
import ThemeView from "../components/ThemeView";
import ThemeText from "../components/ThemeText";
import {useContext} from "react";
import FavouritesContext from "../contexts/favouritesContext";

export default function ProductDetails() {
    const product = useLocalSearchParams();
    const {toggleFavourite, isFavourite} = useContext(FavouritesContext);
    const favourite = isFavourite(product.id);

    return (
        <ThemeView style={{flex: 1, alignItems: "center", padding: 10}}>
            <ThemeText style={{fontWeight: "bold", marginBottom: 5, fontSize: 24}}>{product.title}</ThemeText>
            <Image
                source={{uri: product.image}}
                style={{width: "100%", height: 100, padding: 5, borderRadius: 5, objectFit: "contain", backgroundColor: "white", marginTop: 10, marginBottom: 10}}
            />
            <ThemeText>{product.description}</ThemeText>
            <ThemeText style={{fontWeight: "bold", marginBottom: 10, marginTop: 10}}>${product.price}</ThemeText>
            <TouchableOpacity onPress={() => toggleFavourite(product)} style={{backgroundColor: "dodgerblue", padding: 10, borderRadius: 5}}>
                <Text style={{color: "white"}}>{favourite ? "Remove from favourites" : "Add to favourites"}</Text>
            </TouchableOpacity>
        </ThemeView>
    );
}

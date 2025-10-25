import {ActivityIndicator, FlatList, Pressable, StyleSheet, TextInput} from "react-native";
import ThemeView from "../components/ThemeView";
import {useContext, useEffect, useState} from "react";
import axios from "axios";
import ProductCard from "../components/productCard";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import ThemeContext from "../contexts/themeContext";
import {useRouter} from "expo-router";

export default function Home() {
    const {theme} = useContext(ThemeContext);
    const [storeData, setStoreData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const router = useRouter();

    useEffect(() => {
        axios
            .get("https://fakestoreapi.com/products")
            .then((res) => setStoreData(res.data))
            .catch((err) => console.log(err))
            .finally(() => setLoading(false));
    });

    if (loading) {
        return <ActivityIndicator size="large" />;
    }

    const filteredItems = storeData.filter((product) => product.title.toLowerCase().includes(search.toLowerCase()));

    return (
        <ThemeView style={styles.container}>
            <ThemeView style={styles.searchContainer}>
                <TextInput
                    style={[
                        styles.searchBar,
                        {
                            borderColor: theme === "light" ? "black" : "white",
                            color: theme === "light" ? "black" : "white",
                        },
                    ]}
                    placeholder="Search products..."
                    placeholderTextColor={theme === "light" ? "grey" : "white"}
                    value={search}
                    onChangeText={setSearch}
                />
                <Pressable
                    onPress={() => {
                        router.push({pathname: "favourites"});
                    }}
                >
                    <FontAwesome name="heart" size={24} style={{color: theme === "light" ? "black" : "white", marginRight: 20}} />
                </Pressable>
            </ThemeView>
            <FlatList data={filteredItems} renderItem={({item}) => <ProductCard product={item} />} />
        </ThemeView>
    );
}
const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 10,
    },
    searchContainer: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 10,
    },
    searchBar: {
        placeholderTextColor: "blue",
        borderWidth: 2,
        borderRadius: 5,
        padding: 10,
        width: "70%",
    },
});

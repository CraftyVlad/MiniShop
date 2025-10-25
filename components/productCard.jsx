import {useRouter} from "expo-router";
import {Image, Pressable} from "react-native";
import ThemeText from "./ThemeText";
import ThemeView from "./ThemeView";

export default function ProductCard({product}) {
    const router = useRouter();
    return (
        <ThemeView>
            <Pressable
                onPress={() => {
                    router.push({
                        pathname: "productDetails",
                        params: {id: product.id, title: product.title, image: product.image, price: product.price, description: product.description},
                    });
                }} style={{flexDirection: "row", padding: 5, alignItems: "center", marginBottom: 10}}
            >
                <Image source={{uri: product.image}} style={{width: 100, height: 100, padding: 5, borderRadius: 5, objectFit: "contain", backgroundColor: "white"}} />
                <ThemeView style={{flex: 1, flexDirection: "column", marginLeft: 10}}>
                    <ThemeText style={{fontWeight: "bold", marginBottom: 5}}>{product.title}</ThemeText>
                    <ThemeText>${product.price}</ThemeText>
                </ThemeView>
            </Pressable>
        </ThemeView>
    );
}
import {DrawerContentScrollView, DrawerItemList} from "@react-navigation/drawer";
import {Pressable, StyleSheet} from "react-native";
import ThemeText from "./ThemeText";
import ThemeContext from "../contexts/themeContext";
import {useContext} from "react";
import ThemeView from "./ThemeView";
import AntDesign from "@expo/vector-icons/AntDesign";

export default function DrawerTitleBlock(props) {
    const {theme, toggleTheme} = useContext(ThemeContext);
    return (
        <DrawerContentScrollView {...props}>
            <ThemeView style={{marginBottom: 10, flexDirection: "row", alignItems: "center", justifyContent: "space-between"}}>
                <ThemeText style={{fontWeight: "bold", fontSize: 36}}>MiniShop</ThemeText>
                <Pressable onPress={toggleTheme}>
                    <ThemeText>{theme === "light" ? <AntDesign name="moon" size={24} /> : <AntDesign name="sun" size={24} />}</ThemeText>
                </Pressable>
            </ThemeView>
            <DrawerItemList {...props} />
        </DrawerContentScrollView>
    );
}
const styles = StyleSheet.create({});

import {StatusBar, StyleSheet} from "react-native";
import {Drawer} from "expo-router/drawer";
import {useContext} from "react";
import ThemeContext from "../contexts/themeContext";
import Colors from "../constants/Color";
import ThemeProvider from "../providers/themeProvider";
import FavouritesProvider from "../providers/favouritesProvider";
import DrawerTitleBlock from "../components/drawerTitleBlock";

const DrawerLayoutContent = () => {
    const {theme} = useContext(ThemeContext);
    const themeColor = Colors[theme];

    return (
        <Drawer
            drawerContent={(props) => <DrawerTitleBlock {...props} />}
            screenOptions={{
                drawerActiveTintColor: themeColor.primary,
                drawerStyle: {backgroundColor: themeColor.bgColor},
                drawerLabelStyle: {
                    color: themeColor.textColor,
                },
                headerStyle: {backgroundColor: themeColor.bgColor},
                headerTitleStyle: {color: themeColor.textColor},
                headerTintColor: themeColor.textColor,
            }}
        >
            <Drawer.Screen name="index" options={{title: "Home", headerTitle: "MiniShop"}} />
            <Drawer.Screen name="favourites" options={{title: "Favourites"}} />
            <Drawer.Screen name="productDetails" options={{drawerItemStyle: {display: "none"}, headerTitle: "Details"}} />
        </Drawer>
    );
};

export default function RootLayout() {
    return (
        <ThemeProvider>
            <FavouritesProvider>
                <StatusBar/>
                <DrawerLayoutContent />
            </FavouritesProvider>
        </ThemeProvider>
    );
}
const styles = StyleSheet.create({});

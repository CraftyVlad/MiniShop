import {useContext} from "react";
import {View} from "react-native";
import ThemeContext from "../contexts/themeContext";
import Colors from "../constants/Color";

export default function ThemeView({children, style, ...props}) {
    const {theme} = useContext(ThemeContext);
    const themeColor = Colors[theme];

    return (
        <View style={[{backgroundColor: themeColor.bgColor}, style]} {...props}>
            {children}
        </View>
    );
}

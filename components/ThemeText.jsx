import {useContext} from "react";
import {Text} from "react-native";
import ThemeContext from "../contexts/themeContext";
import Colors from "../constants/Color";

export default function ThemeText({children, style, ...props}) {
    const {theme} = useContext(ThemeContext);
    const themeColor = Colors[theme];

    return (
        <Text style={[{color: themeColor.textColor}, style]} {...props}>
            {children}
        </Text>
    );
};
import { Switch, Text, View ,StyleSheet,Image,Button} from "react-native";
import { useState, useEffect} from "react";

export default function Index() {
  const [useDark, setUseDark] = useState(false);
  
  return (
    <View>
    <Text>Mode Dark</Text>
    <Switch value={useDark} onValueChange={setUseDark}></Switch>

    <View style={useDark ? styles.boxDark : styles.boxLight}>
    <Text style={useDark ? styles.TextDark : styles.TextLight}>
      Hello World
    </Text>
    </View>
    </View>
  );
}

const styles = StyleSheet.create({
  boxLight: {
    backgroundColor: "grey"
  },
  TextLight: {
    color: "black"
  },
  boxDark: {
    backgroundColor: "black"
  },
  TextDark: {
    color: "white"
  },
});
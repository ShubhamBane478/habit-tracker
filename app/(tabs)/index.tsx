import { Link } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

export default function Index() {
  return (
    <View
      style={styles.view}
    >
      <Text>Shubham bane</Text>
      <Link href="/login" style={styles.navButton} >Login Screen</Link>
    </View>
  );
}


const styles = StyleSheet.create({
  view: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      },
  navButton : {
        padding: 10,
        backgroundColor: "lightblue",
        borderRadius: 5,
        color: "black",
        textDecorationLine: "none",
      }
})
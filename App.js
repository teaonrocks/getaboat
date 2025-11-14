import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, ScrollView, View } from "react-native";
import Boat from "./components/boat";

const boats = [
	{
		name: "Sea Ray 500 Sundancer",
		description:
			"Contoured lines and dramatic styling reveal a refined and powerful presence that will take your breath away.",
		picture: require("./assets/img/sea_ray.jpg"),
	},

	{
		name: "Four Winns Horizon 180",
		description:
			"A sporty look and refined details truly set the Horizon 180 above all others.",
		picture: require("./assets/img/four_winns.jpg"),
	},

	{
		name: "Flipper 640 ST",
		description:
			"A modern take on the classic, traditional hardtop and perfect for a family picnic.",
		picture: require("./assets/img/flipper.jpg"),
	},

	{
		name: "Princess V48",
		description:
			"There is the option for an open design with a full-length cockpit and sunroof, or the enclosed deck saloon model, available with the option of a climate controlled interior.",
		picture: require("./assets/img/princess.jpg"),
	},

	{
		name: "Bayliner 175 Bowrider",
		description:
			"Its outboard power gives you increased cockpit space and quiet, fuel-efficient performance.",
		picture: require("./assets/img/bayliner.jpg"),
	},

	{
		name: "Fairline Targa 47",
		description:
			"Stretch out on the large sun bed aft while friends lounge in the generously appointed cockpit.",
		picture: require("./assets/img/fairline.jpg"),
	},
];

export default function App() {
	return (
		<View style={styles.container}>
			<View style={styles.header}>
				<Text style={styles.headerTitle}>GetABoat</Text>
			</View>
			<ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
				{boats.map((boat, index) => (
					<Boat
						key={index}
						name={boat.name}
						desc={boat.description}
						pic={boat.picture}
					/>
				))}
			</ScrollView>
			<StatusBar style="auto" />
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: "#f5f5f5",
	},
	header: {
		backgroundColor: "#0066cc",
		paddingTop: 50,
		paddingBottom: 20,
		paddingHorizontal: 20,
		alignItems: "center",
		justifyContent: "center",
	},
	headerTitle: {
		fontSize: 28,
		fontWeight: "bold",
		color: "#ffffff",
	},
	scrollView: {
		flex: 1,
	},
	scrollContent: {
		padding: 16,
		paddingBottom: 32,
	},
});

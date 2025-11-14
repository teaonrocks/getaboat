import { StyleSheet, Text, View, Image } from "react-native";
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";

const Boat = ({ name, desc, pic }) => {
	return (
		<View style={styles.boatContainer}>
			<View style={styles.imageContainer}>
				<Image source={pic} style={styles.boatImage} />
			</View>
			<View style={styles.contentContainer}>
				<View style={styles.boatHeader}>
					<FontAwesome6 name="sailboat" size={24} color="#0066cc" />
					<Text style={styles.boatName}>{name}</Text>
				</View>
				<Text style={styles.boatDesc}>{desc}</Text>
			</View>
		</View>
	);
};

const styles = StyleSheet.create({
	boatContainer: {
		marginBottom: 24,
		backgroundColor: "#ffffff",
		borderRadius: 16,
		overflow: "hidden",
		shadowColor: "#000",
		shadowOffset: {
			width: 0,
			height: 2,
		},
		shadowOpacity: 0.1,
		shadowRadius: 4,
		elevation: 3,
	},
	imageContainer: {
		width: "100%",
		overflow: "hidden",
	},
	boatImage: {
		width: "100%",
		height: 220,
		resizeMode: "cover",
	},
	contentContainer: {
		padding: 16,
		flex: 1,
	},
	boatHeader: {
		flexDirection: "row",
		alignItems: "center",
		marginBottom: 12,
		gap: 12,
	},
	boatName: {
		flex: 1,
		fontSize: 20,
		fontWeight: "bold",
		color: "#1a1a1a",
	},
	boatDesc: {
		fontSize: 15,
		lineHeight: 22,
		color: "#666666",
		textAlign: "left",
	},
});

export default Boat;

import { StyleSheet, TouchableOpacity, View } from "react-native";
import { QRCodeIcon } from "./qr-code-icon";
import { ThemedText } from "./themed-text";
import { IconSymbol } from "./ui/icon-symbol";

export function SearchBar() {
  return (
    <View style={styles.container}>
      <View style={styles.searchBar}>
        <IconSymbol name="magnifyingglass" size={18} color="#9BA1A6" />
        <ThemedText style={styles.placeholder}>
          Find a person or business
        </ThemedText>
      </View>
      <TouchableOpacity style={styles.qrButton}>
        <View style={styles.qrIconContainer}>
          <QRCodeIcon size={20} color="#2F3033" />
        </View>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    paddingHorizontal: 12,
    paddingVertical: 12,
    alignItems: "center",
    gap: 2,
    backgroundColor: "#fff",
  },
  searchBar: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F5F5F5",
    borderRadius: 24,
    paddingHorizontal: 12,
    paddingVertical: 10,
    gap: 8,
  },
  placeholder: {
    fontSize: 15,
    color: "#9BA1A6",
  },
  qrButton: {
    padding: 8,
  },
  qrIconContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F5F5F5",
  },
});

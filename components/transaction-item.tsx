import { Image } from "expo-image";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import { ThemedText } from "./themed-text";
import { IconSymbol } from "./ui/icon-symbol";

export interface Transaction {
  id: string;
  payerName: string;
  payeeName: string;
  description: string;
  timeAgo: string;
  privacy: "public" | "friends";
  profileImage?: string;
}

interface TransactionItemProps {
  transaction: Transaction;
}

export function TransactionItem({ transaction }: TransactionItemProps) {
  const privacyIcon =
    transaction.privacy === "public" ? "globe.americas.fill" : "person.2.fill";

  return (
    <View style={styles.container}>
      <View style={styles.leftSection}>
        {transaction.profileImage ? (
          <Image
            source={{ uri: transaction.profileImage }}
            style={styles.profileImage}
          />
        ) : (
          <View style={styles.profileImagePlaceholder}>
            <ThemedText style={styles.initials}>
              {transaction.payerName.charAt(0)}
              {transaction.payeeName.charAt(0)}
            </ThemedText>
          </View>
        )}
      </View>

      <View style={styles.middleSection}>
        <ThemedText style={styles.names}>
          <ThemedText style={styles.nameBold}>
            {transaction.payerName}
          </ThemedText>
          {" paid "}
          <ThemedText style={styles.nameBold}>
            {transaction.payeeName}
          </ThemedText>
        </ThemedText>
        <View style={styles.metaRow}>
          <ThemedText style={styles.timeAgo}>{transaction.timeAgo}</ThemedText>
          <View style={styles.privacyIcon}>
            <IconSymbol
              name={privacyIcon}
              size={20}
              color="#9BA1A6"
              weight="bold"
            />
          </View>
        </View>
        <ThemedText style={styles.description}>
          {transaction.description}
        </ThemedText>
      </View>

      <View style={styles.rightSection}>
        <TouchableOpacity style={styles.actionButton}>
          <IconSymbol name="heart" size={20} color="#9BA1A6" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton}>
          <IconSymbol name="bubble.left" size={20} color="#9BA1A6" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton}>
          <IconSymbol name="ellipsis" size={20} color="#9BA1A6" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#E5E5E5",
  },
  leftSection: {
    marginRight: 12,
  },
  profileImage: {
    width: 48,
    height: 48,
    borderRadius: 24,
  },
  profileImagePlaceholder: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#E5E5E5",
    justifyContent: "center",
    alignItems: "center",
  },
  initials: {
    fontSize: 14,
    fontWeight: "600",
    color: "#9BA1A6",
  },
  middleSection: {
    flex: 1,
    justifyContent: "center",
  },
  names: {
    fontSize: 15,
    color: "#11181C",
    marginBottom: 4,
  },
  nameBold: {
    fontWeight: "500",
  },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 4,
  },
  timeAgo: {
    fontSize: 13,
    color: "#9BA1A6",
    marginRight: 6,
  },
  privacyIcon: {
    marginLeft: 2,
  },
  description: {
    fontSize: 14,
    color: "#11181C",
  },
  rightSection: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingLeft: 8,
  },
  actionButton: {
    padding: 4,
  },
});

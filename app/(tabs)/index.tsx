import { SearchBar } from "@/components/search-bar";
import { ThemedView } from "@/components/themed-view";
import { Transaction, TransactionItem } from "@/components/transaction-item";
import { FlatList, SafeAreaView, StyleSheet } from "react-native";

// Random names pool
const names = [
  "Alex Morgan",
  "Jordan Kim",
  "Sam Taylor",
  "Casey Martinez",
  "Riley Chen",
  "Avery Johnson",
  "Quinn Williams",
  "Morgan Davis",
  "Sage Anderson",
  "Blake Thompson",
  "River Wilson",
  "Skyler Brown",
  "Phoenix Miller",
  "Rowan Garcia",
  "Indigo Rodriguez",
  "Emery Lopez",
  "Finley Lee",
  "Kai Walker",
  "Jaden Hall",
  "Zoe Young",
  "Maya Patel",
  "Noah Kumar",
  "Luna Singh",
  "Ethan Gupta",
  "Ava Sharma",
  "Liam O'Brien",
  "Sophia Nguyen",
  "Olivia Chang",
  "Emma Wilson",
  "James Park",
];

// Random messages pool
const messages = [
  "Dinner",
  "Lunch",
  "Coffee",
  "Uber ride",
  "Groceries",
  "Concert tickets",
  "Movie tickets",
  "Brunch",
  "Drinks",
  "Split the bill",
  "Thanks for covering",
  "Movie night",
  "Game night",
  "Study group",
  "Project expenses",
  "Taxi",
  "Parking",
  "Event tickets",
  "Restaurant",
  "Food delivery",
  "Utilities",
  "Rent",
  "Bills",
  "Gift",
  "Birthday present",
  "Wedding gift",
  "Bar tab",
  "Weekend trip",
  "Gas money",
  "Car repair",
  "Pizza",
  "Sushi",
  "Thai food",
  "Mexican food",
  "Italian food",
  "Fast food",
  "Dessert",
  "Snacks",
  "Road trip",
  "Hotel",
  "Flight",
  "Shopping",
  "Clothes",
  "Books",
  "Supplies",
  "Equipment",
  "Tools",
  "Electronics",
  "Repairs",
  "Maintenance",
];

// Time options
const timeOptions = [
  "5m",
  "15m",
  "1h",
  "2h",
  "5h",
  "6h",
  "12h",
  "1d",
  "2d",
  "3d",
  "1w",
];

// Privacy options
const privacyOptions: ("public" | "friends")[] = ["public", "friends"];

// Generate random transaction
function generateRandomTransaction(id: string): Transaction {
  const payerIndex = Math.floor(Math.random() * names.length);
  let payeeIndex = Math.floor(Math.random() * names.length);
  // Ensure payer and payee are different
  while (payeeIndex === payerIndex) {
    payeeIndex = Math.floor(Math.random() * names.length);
  }

  return {
    id,
    payerName: names[payerIndex],
    payeeName: names[payeeIndex],
    description: messages[Math.floor(Math.random() * messages.length)],
    timeAgo: timeOptions[Math.floor(Math.random() * timeOptions.length)],
    privacy: privacyOptions[Math.floor(Math.random() * privacyOptions.length)],
  };
}

// Generate 20 random transactions
const mockTransactions: Transaction[] = Array.from({ length: 20 }, (_, i) =>
  generateRandomTransaction(`${i + 1}`)
);

export default function HomeScreen() {
  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <SearchBar />
        <FlatList
          data={mockTransactions}
          renderItem={({ item }) => <TransactionItem transaction={item} />}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  safeArea: {
    flex: 1,
  },
  listContent: {
    paddingBottom: 100, // Space for bottom navigation
  },
});

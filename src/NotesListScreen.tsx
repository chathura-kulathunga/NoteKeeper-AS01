import React, { useState } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Text, View, Button, FlatList, StyleSheet, TouchableOpacity, TextInput } from "react-native";

export function NotesListScreen({ navigation, route }: any) {
  const [notes, setNotes] = useState([
    { id: "1", title: "Shopping List", description: "Buy milk, eggs, bread" },
    { id: "2", title: "Study Plan", description: "Revise React Native basics" },
  ]);

  // Handle new note from AddNoteScreen
  React.useEffect(() => {
    if (route.params?.newNote) {
      setNotes((prevNotes) => [
        ...prevNotes,
        { id: Date.now().toString(), ...route.params.newNote },
      ]);
    }
    // Handle updated note from EditNoteScreen
    if (route.params?.updatedNote) {
      setNotes((prevNotes) =>
        prevNotes.map((note) =>
          note.id === route.params.updatedNote.id ? route.params.updatedNote : note
        )
      );
    }
  }, [route.params?.newNote, route.params?.updatedNote]);

  // Delete note function
  const deleteNote = (id: string) => {
    setNotes((prevNotes) => prevNotes.filter((note) => note.id !== id));
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={notes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.noteCard}>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.description}>{item.description}</Text>

            {/* Edit & Delete Buttons */}
            <View style={{ flexDirection: "row", marginTop: 5 }}>
              <Button
                title="Edit"
                onPress={() => navigation.navigate("AddNote", { note: item })}
              />
              <View style={{ width: 10 }} />
              <Button title="Delete" color="red" onPress={() => deleteNote(item.id)} />
            </View>
          </View>
        )}
      />

      <TouchableOpacity
        style={styles.addButton}
        onPress={() => navigation.navigate("AddNote")}
      >
        <Text style={styles.addButtonText}>+</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#fff" },
  noteCard: {
    backgroundColor: "#f2f2f2",
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
  },
  title: { fontSize: 18, fontWeight: "bold" },
  description: { fontSize: 14, color: "#555" },
  addButton: {
    backgroundColor: "#007AFF",
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    position: "absolute",
    bottom: 20,
    right: 20,
  },
  addButtonText: { fontSize: 28, color: "white", fontWeight: "bold" },
  heading: { fontSize: 22, fontWeight: "bold", marginBottom: 20 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
    marginBottom: 15,
    fontSize: 16,
  },
  textArea: { height: 100, textAlignVertical: "top" },
  saveButton: {
    backgroundColor: "#007AFF",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
  },
  saveButtonText: { color: "white", fontSize: 18, fontWeight: "bold" },
});
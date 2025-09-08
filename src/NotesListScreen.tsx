import React, { useState } from "react";
import { NavigationContainer, useIsFocused } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Text, View, Button, FlatList, StyleSheet, TouchableOpacity, TextInput } from "react-native";
import { ALERT_TYPE, AlertNotificationRoot, Toast } from "react-native-alert-notification";
import * as Updates from 'expo-updates';

const public_url = process.env.EXPO_PUBLIC_APP_PUBLIC_URL;

type Note = {
  id: number;
  title: string;
  description: string;
  time: number;
}

export function NotesListScreen({ navigation, route }: any) {
  const [notes, setNotes] = useState<Note[]>([]);
  const searchNote = async () => {
    try {
      console.log("Fetching notes from server...");
      const response = await fetch(public_url + '/NoteKeeper/NotesServlet');
      if (response.ok) {
        const json = await response.json();
        setNotes(json.Notes as Note[]);
      } 
    } catch (error) {
      console.error('Error fetching notes:', error);
    }
  };

  const isFocused = useIsFocused();

  React.useEffect(() => {
    searchNote();
  }, [isFocused]);

  const deleteNote = async (id: string) => {
    try {
      const response = await fetch(public_url + '/NoteKeeper/NotesServlet?id=' + id, {
        method: 'DELETE',
      });

      if (response.ok) {
        const json = await response.json();
        if (json.status) {
          setNotes((prevNotes) => prevNotes.filter((note) => note.id !== Number(id)));

          Toast.show({
            type: ALERT_TYPE.SUCCESS,
            title: 'Success',
            textBody: 'Note deleted successfully',
          });
        } else {
          Toast.show({
            type: ALERT_TYPE.DANGER,
            title: 'Warning',
            textBody: json.message,
          });
        }
      } else {
        Toast.show({
          type: ALERT_TYPE.DANGER,
          title: 'Error',
          textBody: 'Could not delete note. Please try again later.',
        });
      }
    } catch (err) {
      console.error('Delete error:', err);
      Toast.show({
        type: ALERT_TYPE.DANGER,
        title: 'Error',
        textBody: 'Something went wrong while deleting.',
      });
    }
  };

  return (
    <View style={styles.container}>
      <AlertNotificationRoot>
        <FlatList
          data={notes}
          keyExtractor={(item) => String(item.id)}
          renderItem={({ item }) => (
            <View style={styles.noteCard}>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.description}>{item.description}</Text>

              <View style={{ flexDirection: "row", marginTop: 5 }}>
                <Button
                  title="Edit"
                  onPress={() => navigation.navigate("AddNote", { note: item })}
                />
                <View style={{ width: 10 }} />
                <Button
                  title="Delete" color="red"
                  onPress={() => deleteNote(String(item.id))} />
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
      </AlertNotificationRoot>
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
import React, { useState } from "react";
import { NavigationContainer, useIsFocused } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Text, View, Button, FlatList, StyleSheet, TouchableOpacity, TextInput } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { ALERT_TYPE, AlertNotificationRoot, Toast } from "react-native-alert-notification";

const public_url = process.env.EXPO_PUBLIC_APP_PUBLIC_URL;

export function AddNoteScreen({ navigation, route }: any) {
    const note = route.params?.note;
    const [title, setTitle] = useState(note ? note.title : "");
    const [description, setDescription] = useState(note ? note.description : "");
    const isFocused = useIsFocused();

    React.useEffect(() => {

    }, [isFocused]);

    const saveNote = async () => {
        if (!title.trim() || !description.trim()) {
            alert("Please enter title and description!");
            return;
        }

        if (note) {
            // Updating existing note
            navigation.navigate("NotesList", {
                updatedNote: { id: note.id, title, description },
            });
        } else {
            // Adding new note
            const nowMillis = new Date().getTime();
            const note = {
                title: title,
                description: description,
                created: nowMillis
            }

            //AsyncStorage.setItem(nowMillis.toString(), JSON.stringify({ title, description }));
            try {
                const response = await fetch(public_url + '/NoteKeeper/NotesServlet', {
                    method: 'POST',
                    body: JSON.stringify(note),
                    headers: {
                        'Content-Type': 'application/json',
                    }
                });
                if (response.ok) {
                    const json = await response.json();
                    if (json.status) {

                        Toast.show({
                            type: ALERT_TYPE.SUCCESS,
                            title: 'Success',
                            textBody: "Congrats! Account created succussfully",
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
                        title: 'Warning',
                        textBody: 'Something went wrong. Account creation failed!',
                    });
                }
            } catch (error) {
                console.log('Error occurred while saving note:', error);
            }

        }
    };

    return (
        <AlertNotificationRoot>
            <View style={styles.container}>
                <Text style={styles.heading}>{note ? "Edit Note" : "Add a New Note"}</Text>

                <TextInput
                    style={styles.input}
                    placeholder="Title"
                    value={title}
                    onChangeText={setTitle}
                />
                <TextInput
                    style={[styles.input, styles.textArea]}
                    placeholder="Description"
                    value={description}
                    onChangeText={setDescription}
                    multiline
                />

                <TouchableOpacity style={styles.saveButton} onPress={saveNote}>
                    <Text style={styles.saveButtonText}>{note ? "Update" : "Save"}</Text>
                </TouchableOpacity>
            </View>
        </AlertNotificationRoot>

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
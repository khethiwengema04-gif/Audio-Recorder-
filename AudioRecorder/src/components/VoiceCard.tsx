
import React, { useState } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    Modal,
    TextInput,
    Alert,
} from 'react-native';

import { VoiceNote } from '@/types/VoiceNote';
import AudioPlayer from '@/components/AudioPlayer';

interface VoiceNoteCardProps {
    recording: VoiceNote;
    onRename: (id: string, newName: string) => void;
    onDelete: (id: string) => void;
}

interface RenameModalProps {
    visible: boolean;
    currentName: string;
    onCancel: () => void;
    onSave: (newName: string) => void;
}

function RenameModal({
    visible,
    currentName,
    onCancel,
    onSave,
}: RenameModalProps) {
    const [name, setName] = useState(currentName);

    const handleSave = () => {
        const trimmedName = name.trim();

        if (!trimmedName) {
            Alert.alert('Invalid name', 'Please enter a recording name.');
            return;
        }

        onSave(trimmedName);
    };

    return (
        <Modal visible={visible} transparent animationType="fade">
            <View style={styles.modalBackground}>
                <View style={styles.modalContainer}>
                    <Text style={styles.modalTitle}>Rename recording</Text>

                    <TextInput
                        style={styles.input}
                        value={name}
                        onChangeText={setName}
                        placeholder="Enter a new name"
                        placeholderTextColor="#858B85"
                        autoFocus
                    />

                    <View style={styles.modalButtons}>
                        <TouchableOpacity
                            style={styles.cancelButton}
                            onPress={onCancel}
                        >
                            <Text style={styles.cancelText}>Cancel</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={styles.saveButton}
                            onPress={handleSave}
                        >
                            <Text style={styles.saveText}>Save</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </Modal>
    );
}

export default function VoiceNoteCard({
    recording,
    onRename,
    onDelete,
}: VoiceNoteCardProps) {
    const [renameVisible, setRenameVisible] = useState(false);
    const [deleteVisible, setDeleteVisible] = useState(false);

    const formatDuration = (milliseconds: number) => {
        const totalSeconds = Math.floor(milliseconds / 1000);
        const minutes = Math.floor(totalSeconds / 60);
        const seconds = totalSeconds % 60;

        return `${minutes.toString().padStart(2, '0')}:${seconds
            .toString()
            .padStart(2, '0')}`;
    };

    const handleDelete = () => {
        setDeleteVisible(true);
    };

    const confirmDelete = () => {
        onDelete(recording.id);
        setDeleteVisible(false);
    };

    const handleRename = (newName: string) => {
        onRename(recording.id, newName);
        setRenameVisible(false);
    };

    return (
        <View style={styles.card}>
            <View style={styles.recordingHeader}>
                <View style={styles.audioIcon}>
                    <Text style={styles.audioIconText}>♫</Text>
                </View>

                <View style={styles.recordingInfo}>
                    <Text style={styles.recordingName}>
                        {recording.name}
                    </Text>

                    <Text style={styles.recordingDate}>
                        {new Date(recording.createdAt).toLocaleDateString()}
                    </Text>
                </View>

                <Text style={styles.duration}>
                    {formatDuration(recording.duration)}
                </Text>
            </View>

            <AudioPlayer uri={recording.uri} />

            <View style={styles.actions}>
                <TouchableOpacity
                    style={styles.renameButton}
                    onPress={() => setRenameVisible(true)}
                >
                    <Text style={styles.renameText}>Rename</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.deleteButton}
                    onPress={handleDelete}
                >
                    <Text style={styles.deleteText}>Delete</Text>
                </TouchableOpacity>
            </View>

            <RenameModal
                visible={renameVisible}
                currentName={recording.name}
                onCancel={() => setRenameVisible(false)}
                onSave={handleRename}
            />

            {/* Delete confirmation popup */}
            <Modal
                visible={deleteVisible}
                transparent
                animationType="fade"
                onRequestClose={() => setDeleteVisible(false)}
            >
                <View style={styles.modalBackground}>
                    <View style={styles.modalContainer}>
                        <Text style={styles.modalTitle}>
                            Delete recording?
                        </Text>

                        <Text style={styles.recordingDate}>
                            Are you sure you want to delete "{recording.name}"?
                        </Text>

                        <View style={styles.modalButtons}>
                            <TouchableOpacity
                                style={styles.cancelButton}
                                onPress={() => setDeleteVisible(false)}
                            >
                                <Text style={styles.cancelText}>Cancel</Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                                style={styles.deleteButton}
                                onPress={confirmDelete}
                            >
                                <Text style={styles.deleteText}>Delete</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 15,
        marginBottom: 12,
    },
    recordingHeader: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    audioIcon: {
        width: 45,
        height: 45,
        borderRadius: 14,
        backgroundColor: '#E3EDE0',
        alignItems: 'center',
        justifyContent: 'center',
    },
    audioIconText: {
        fontSize: 23,
        color: '#183D35',
    },
    recordingInfo: {
        flex: 1,
        marginLeft: 12,
    },
    recordingName: {
        fontSize: 15,
        fontWeight: '600',
        color: '#252B28',
    },
    recordingDate: {
        fontSize: 12,
        color: '#858B85',
        marginTop: 5,
    },
    duration: {
        fontSize: 13,
        fontWeight: '600',
        color: '#647B68',
    },
    actions: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        gap: 10,
        marginTop: 15,
    },
    renameButton: {
        paddingVertical: 8,
        paddingHorizontal: 16,
        borderRadius: 8,
        backgroundColor: '#E3EDE0',
    },
    renameText: {
        color: '#183D35',
        fontWeight: '600',
        fontSize: 13,
    },
    deleteButton: {
        paddingVertical: 8,
        paddingHorizontal: 16,
        borderRadius: 8,
        backgroundColor: '#F8E8E5',
    },
    deleteText: {
        color: '#A34D43',
        fontWeight: '600',
        fontSize: 13,
    },
    modalBackground: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.45)',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    modalContainer: {
        backgroundColor: '#F7F5EF',
        width: '100%',
        borderRadius: 18,
        padding: 22,
    },
    modalTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#183D35',
        marginBottom: 18,
    },
    input: {
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#B7CDB5',
        borderRadius: 10,
        padding: 13,
        color: '#252B28',
        fontSize: 15,
    },
    modalButtons: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        gap: 10,
        marginTop: 20,
    },
    cancelButton: {
        paddingVertical: 10,
        paddingHorizontal: 16,
    },
    cancelText: {
        color: '#647B68',
        fontWeight: '600',
    },
    saveButton: {
        backgroundColor: '#183D35',
        paddingVertical: 10,
        paddingHorizontal: 22,
        borderRadius: 8,
    },
    saveText: {
        color: '#E8D9B8',
        fontWeight: '600',
    },
});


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

    const formatDuration = (milliseconds: number) => {
        const totalSeconds = Math.floor(milliseconds / 1000);
        const minutes = Math.floor(totalSeconds / 60);
        const seconds = totalSeconds % 60;

        return `${minutes.toString().padStart(2, '0')}:${seconds
            .toString()
            .padStart(2, '0')}`;
    };

    const handleDelete = () => {
        Alert.alert(
            'Delete recording',
            `Are you sure you want to delete "${recording.name}"?`,
            [
                {
                    text: 'Cancel',
                    style: 'cancel',
                },
                {
                    text: 'Delete',
                    style: 'destructive',
                    onPress: () => onDelete(recording.id),
                },
            ]
        );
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
        </View>
    );
}


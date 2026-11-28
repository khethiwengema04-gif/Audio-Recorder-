import AsyncStorage from '@react-native-async-storage/async-storage';
import { VoiceNote } from '../types/VoiceNote';

const AUDIO_KEY = 'audio_recordings';

// Get all saved recordings
export const getVoiceNotes = async (): Promise<VoiceNote[]> => {
    try {
        const recordings = await AsyncStorage.getItem(AUDIO_KEY);

        return recordings ? JSON.parse(recordings) : [];
    } catch (error) {
        console.log('Error loading recordings:', error);
        return [];
    }
};

// Save recordings
export const saveVoiceNotes = async (recordings: VoiceNote[]): Promise<void> => {
    try {
        await AsyncStorage.setItem(AUDIO_KEY, JSON.stringify(recordings));
    } catch (error) {
        console.log('Error saving recordings:', error);
        throw error;
    }
};

// Rename a recording
export const renameVoiceNote = async (
    id: string,
    newName: string
): Promise<VoiceNote[]> => {
    const recordings = await getVoiceNotes();

    const updatedRecordings = recordings.map((recording) =>
        recording.id === id
            ? { ...recording, name: newName }
            : recording
    );

    await saveVoiceNotes(updatedRecordings);

    return updatedRecordings;
};

export const deleteVoiceNote = async (id: string): Promise<VoiceNote[]> => {
    const recordings = await getVoiceNotes();

    const updatedRecordings = recordings.filter(
        (recording) => recording.id !== id
    );

    await saveVoiceNotes(updatedRecordings);

    return updatedRecordings;
};

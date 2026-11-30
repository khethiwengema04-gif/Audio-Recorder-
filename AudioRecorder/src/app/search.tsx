
import React, { useEffect, useState } from 'react';
import {
    View,
    Text,
    TextInput,
    ScrollView,
    StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { VoiceNote } from '@/types/VoiceNote';
import { getVoiceNotes } from '@/storage/AudioStorage';
import AudioPlayer from '@/components/AudioPlayer';

export default function SearchScreen() {
    const [recordings, setRecordings] = useState<VoiceNote[]>([]);
    const [searchText, setSearchText] = useState('');

    useEffect(() => {
        const loadRecordings = async () => {
            const savedRecordings = await getVoiceNotes();
            setRecordings(savedRecordings);
        };

        loadRecordings();
    }, []);

    const filteredRecordings = recordings.filter((recording) =>
        recording.name.toLowerCase().includes(searchText.toLowerCase())
    );

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>Search recordings</Text>
                <Text style={styles.subtitle}>
                    Find your saved voice notes.
                </Text>
            </View>

            <TextInput
                style={styles.searchInput}
                placeholder="Search by recording name..."
                placeholderTextColor="#858B85"
                value={searchText}
                onChangeText={setSearchText}
            />

            <ScrollView style={styles.results}>
                {filteredRecordings.length === 0 ? (
                    <Text style={styles.emptyText}>
                        {searchText
                            ? 'No matching recordings found.'
                            : 'No recordings available yet.'}
                    </Text>
                ) : (
                    filteredRecordings.map((recording) => (
                        <View key={recording.id} style={styles.card}>
                            <Text style={styles.recordingName}>
                                {recording.name}
                            </Text>

                            <Text style={styles.date}>
                                {new Date(
                                    recording.createdAt
                                ).toLocaleString()}
                            </Text>

                            <AudioPlayer uri={recording.uri} />
                        </View>
                    ))
                )}
            </ScrollView>
        </SafeAreaView>
    );
}



const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F7F5EF',
    },
    header: {
        padding: 25,
    },
    title: {
        fontSize: 25,
        fontWeight: 'bold',
        color: '#183D35',
    },
    subtitle: {
        fontSize: 14,
        color: '#647B68',
        marginTop: 6,
    }
});
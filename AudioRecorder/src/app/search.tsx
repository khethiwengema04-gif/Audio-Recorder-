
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
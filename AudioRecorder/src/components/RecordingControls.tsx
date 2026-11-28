
import React from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    Alert,
} from 'react-native';

import {
    useAudioRecorder,
    useAudioRecorderState,
    RecordingPresets,
    AudioModule,
    setAudioModeAsync,
} from 'expo-audio';

interface RecordingControlsProps {
    onRecordingSaved: (uri: string, duration: number) => void;
}
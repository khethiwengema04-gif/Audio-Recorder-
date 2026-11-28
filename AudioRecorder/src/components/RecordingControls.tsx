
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

export default function RecordingControls({
    onRecordingSaved,
}: RecordingControlsProps) {

    const recorder = useAudioRecorder({
        ...RecordingPresets.HIGH_QUALITY,
        directory: 'document',
    });

    const recorderState = useAudioRecorderState(recorder);

    const formatTime = (milliseconds: number) => {
        const totalSeconds = Math.floor(milliseconds / 1000);
        const minutes = Math.floor(totalSeconds / 60);
        const seconds = totalSeconds % 60;

        return `${minutes.toString().padStart(2, '0')}:${seconds
            .toString()
            .padStart(2, '0')}`;
    };

    const startRecording = async () => {
        try {
            const permission =
                await AudioModule.requestRecordingPermissionsAsync();

            if (!permission.granted) {
                Alert.alert(
                    'Permission Required',
                    'Please allow microphone access to record audio.'
                );
                return;
            }

            await setAudioModeAsync({
                playsInSilentMode: true,
                allowsRecording: true,
            });

            await recorder.prepareToRecordAsync();
            recorder.record();

        } catch (error) {
            console.log('Recording error:', error);
            Alert.alert('Error', 'Could not start recording.');
        }
    };

    const stopRecording = async () => {
        try {
            const duration = recorder.getStatus().durationMillis;

            await recorder.stop();

            const uri = recorder.uri;

            if (uri) {
                onRecordingSaved(uri, duration);
                Alert.alert('Saved', 'Your recording has been saved!');
            }

        } catch (error) {
            console.log('Stopping error:', error);
            Alert.alert('Error', 'Could not save your recording.');
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.heading}>
                {recorderState.isRecording
                    ? 'Recording in progress'
                    : 'Ready to record?'}
            </Text>

            <Text style={styles.timer}>
                {formatTime(recorderState.durationMillis)}
            </Text>

            <TouchableOpacity
                style={[
                    styles.recordButton,
                    recorderState.isRecording && styles.stopButton,
                ]}
                onPress={
                    recorderState.isRecording
                        ? stopRecording
                        : startRecording
                }
            >
                <View style={styles.innerCircle} />
            </TouchableOpacity>

            <Text style={styles.instruction}>
                {recorderState.isRecording
                    ? 'Tap to stop recording'
                    : 'Tap the button to start recording'}
            </Text>
        </View>
    );
}


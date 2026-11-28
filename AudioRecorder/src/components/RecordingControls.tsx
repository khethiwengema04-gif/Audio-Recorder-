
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

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        padding: 25,
        backgroundColor: '#F7F5EF',
        borderRadius: 20,
    },
    heading: {
        fontSize: 20,
        fontWeight: '600',
        color: '#183D35',
        marginBottom: 15,
    },
    timer: {
        fontSize: 36,
        fontWeight: 'bold',
        color: '#252B28',
        marginBottom: 25,
    },
    recordButton: {
        width: 90,
        height: 90,
        borderRadius: 45,
        backgroundColor: '#183D35',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 6,
        borderColor: '#B7CDB5',
    },
    stopButton: {
        backgroundColor: '#A34D43',
    },
    innerCircle: {
        width: 30,
        height: 30,
        borderRadius: 15,
        backgroundColor: '#E8D9B8',
    },
    instruction: {
        marginTop: 18,
        fontSize: 14,
        color: '#555D57',
    },
});

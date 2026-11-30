
import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function SettingsScreen() {
    return (
        <SafeAreaView style={styles.container}>
            <ScrollView>
                <View style={styles.header}>
                    <Text style={styles.title}>Settings</Text>
                    <Text style={styles.subtitle}>
                        Manage your AudioRecorder app.
                    </Text>
                </View>

                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>
                        About the app
                    </Text>

                    <View style={styles.card}>
                        <Text style={styles.itemTitle}>
                            AudioRecorder
                        </Text>
                        <Text style={styles.description}>
                            Your voice, your moments.
                        </Text>
                        <Text style={styles.version}>
                            Version 1.0.0
                        </Text>
                    </View>
                </View>

                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>
                        Storage
                    </Text>

                    <View style={styles.card}>
                        <Text style={styles.itemTitle}>
                            Recording storage
                        </Text>
                        <Text style={styles.description}>
                            Your recordings are saved locally on your device.
                        </Text>
                    </View>
                </View>

                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>
                        Privacy
                    </Text>

                    <View style={styles.card}>
                        <Text style={styles.itemTitle}>
                            Microphone permission
                        </Text>
                        <Text style={styles.description}>
                            AudioRecorder needs microphone access to record
                            your voice notes.
                        </Text>
                    </View>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}
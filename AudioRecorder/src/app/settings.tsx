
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

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F7F5EF',
    },
    header: {
        padding: 25,
    },
    title: {
        fontSize: 26,
        fontWeight: 'bold',
        color: '#183D35',
    },
    subtitle: {
        fontSize: 14,
        color: '#647B68',
        marginTop: 6,
    },
    section: {
        paddingHorizontal: 20,
        marginBottom: 25,
    },
    sectionTitle: {
        fontSize: 17,
        fontWeight: 'bold',
        color: '#183D35',
        marginBottom: 12,
    },
    card: {
        backgroundColor: '#FFFFFF',
        padding: 18,
        borderRadius: 14,
    },
    itemTitle: {
        fontSize: 15,
        fontWeight: '600',
        color: '#252B28',
    },
    description: {
        fontSize: 13,
        color: '#647B68',
        marginTop: 7,
        lineHeight: 20,
    },
    version: {
        fontSize: 12,
        color: '#858B85',
        marginTop: 10,
    },
});

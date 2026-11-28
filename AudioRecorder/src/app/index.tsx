
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import RecordingControls from '@/components/RecordingControls';
import { VoiceNote } from '@/types/VoiceNote';
import {
  getVoiceNotes,
  saveVoiceNotes,
} from '@/storage/AudioStorage';

export default function HomeScreen() {
  const [recordings, setRecordings] = useState<VoiceNote[]>([]);

  // Load saved recordings when the screen opens
  useEffect(() => {
    const loadRecordings = async () => {
      const savedRecordings = await getVoiceNotes();
      setRecordings(savedRecordings);
    };

    loadRecordings();
  }, []);

  // Add a new recording to the saved list
  const handleRecordingSaved = async (
    uri: string,
    duration: number
  ) => {
    const newRecording: VoiceNote = {
      id: Date.now().toString(),
      name: `Voice Note ${recordings.length + 1}`,
      uri: uri,
      duration: duration,
      createdAt: new Date().toISOString(),
    };

    const updatedRecordings = [newRecording, ...recordings];

    setRecordings(updatedRecordings);

    await saveVoiceNotes(updatedRecordings);
  };

  // Format recording duration
  const formatDuration = (milliseconds: number) => {
    const totalSeconds = Math.floor(milliseconds / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;

    return `${minutes.toString().padStart(2, '0')}:${seconds
      .toString()
      .padStart(2, '0')}`;
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.appName}>AudioRecorder</Text>
          <Text style={styles.tagline}>
            Your voice, your moments.
          </Text>
        </View>

        <View style={styles.welcomeSection}>
          <Text style={styles.welcomeTitle}>
            Capture your thoughts
          </Text>

          <Text style={styles.welcomeText}>
            Record your ideas, memories and important moments
            whenever inspiration strikes.
          </Text>
        </View>

        <RecordingControls
          onRecordingSaved={handleRecordingSaved}
        />

        <View style={styles.recordingsSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>
              My Recordings
            </Text>

            <Text style={styles.recordingCount}>
              {recordings.length} saved
            </Text>
          </View>

          {recordings.length === 0 ? (
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyIcon}>♫</Text>
              <Text style={styles.emptyTitle}>
                No recordings yet
              </Text>
              <Text style={styles.emptyText}>
                Your saved voice notes will appear here.
              </Text>
            </View>
          ) : (
            recordings.map((recording) => (
              <View
                key={recording.id}
                style={styles.recordingCard}
              >
                <View style={styles.audioIcon}>
                  <Text style={styles.audioIconText}>
                    ♫
                  </Text>
                </View>

                <View style={styles.recordingInfo}>
                  <Text style={styles.recordingName}>
                    {recording.name}
                  </Text>

                  <Text style={styles.recordingDate}>
                    {new Date(
                      recording.createdAt
                    ).toLocaleDateString()}
                  </Text>
                </View>

                <Text style={styles.duration}>
                  {formatDuration(recording.duration)}
                </Text>
              </View>
            ))
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}


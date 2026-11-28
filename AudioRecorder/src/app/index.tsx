
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import RecordingControls from '@/components/RecordingControls';
import AudioPlayer from '@/components/AudioPlayer';
import { VoiceNote } from '@/types/VoiceNote';
import {
  getVoiceNotes,
  saveVoiceNotes,
} from '@/storage/AudioStorage';

export default function HomeScreen() {
  const [recordings, setRecordings] = useState<VoiceNote[]>([]);

  useEffect(() => {
    const loadRecordings = async () => {
      const savedRecordings = await getVoiceNotes();
      setRecordings(savedRecordings);
    };

    loadRecordings();
  }, []);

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
                <View style={styles.recordingHeader}>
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

                <AudioPlayer uri={recording.uri} />
              </View>
            ))
          )}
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
    backgroundColor: '#183D35',
    paddingHorizontal: 25,
    paddingTop: 25,
    paddingBottom: 35,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
  },
  appName: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#E8D9B8',
  },
  tagline: {
    fontSize: 14,
    color: '#B7CDB5',
    marginTop: 5,
  },
  welcomeSection: {
    paddingHorizontal: 25,
    paddingTop: 30,
    paddingBottom: 25,
  },
  welcomeTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#183D35',
  },
  welcomeText: {
    fontSize: 14,
    color: '#626A64',
    lineHeight: 22,
    marginTop: 8,
  },
  recordingsSection: {
    paddingHorizontal: 20,
    paddingTop: 30,
    paddingBottom: 30,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 18,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#183D35',
  },
  recordingCount: {
    fontSize: 13,
    color: '#647B68',
  },
  emptyContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 30,
    alignItems: 'center',
  },
  emptyIcon: {
    fontSize: 35,
    color: '#8DA98C',
    marginBottom: 10,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#183D35',
  },
  emptyText: {
    fontSize: 13,
    color: '#777777',
    marginTop: 6,
    textAlign: 'center',
  },
  recordingCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 15,
    marginBottom: 12,
  },
  recordingHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  audioIcon: {
    width: 45,
    height: 45,
    borderRadius: 14,
    backgroundColor: '#E3EDE0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  audioIconText: {
    fontSize: 23,
    color: '#183D35',
  },
  recordingInfo: {
    flex: 1,
    marginLeft: 12,
  },
  recordingName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#252B28',
  },
  recordingDate: {
    fontSize: 12,
    color: '#858B85',
    marginTop: 5,
  },
  duration: {
    fontSize: 13,
    fontWeight: '600',
    color: '#647B68',
  },
});

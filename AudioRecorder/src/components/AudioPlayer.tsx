
import React from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
} from 'react-native';

import {
    useAudioPlayer,
    useAudioPlayerStatus,
} from 'expo-audio';

interface AudioPlayerProps {
    uri: string;
}

export default function AudioPlayer({ uri }: AudioPlayerProps) {
    const player = useAudioPlayer(uri, {
        updateInterval: 250,
    });

    const status = useAudioPlayerStatus(player);

    const formatTime = (seconds: number) => {
        const totalSeconds = Math.floor(seconds);
        const minutes = Math.floor(totalSeconds / 60);
        const remainingSeconds = totalSeconds % 60;

        return `${minutes.toString().padStart(2, '0')}:${remainingSeconds
            .toString()
            .padStart(2, '0')}`;
    };

    const handlePlayback = () => {
        if (status.playing) {
            player.pause();
        } else {
            if (status.didJustFinish) {
                player.seekTo(0);
            }

            player.play();
        }
    };

    const progress =
        status.duration > 0
            ? Math.min(status.currentTime / status.duration, 1)
            : 0;

    return (
        <View style={styles.container}>
            <TouchableOpacity
                style={styles.playButton}
                onPress={handlePlayback}
                disabled={!status.isLoaded}
            >
                <Text style={styles.playIcon}>
                    {status.playing ? 'Ⅱ' : '▶'}
                </Text>
            </TouchableOpacity>

            <View style={styles.progressContainer}>
                <View style={styles.progressBackground}>
                    <View
                        style={[
                            styles.progressFill,
                            { width: `${progress * 100}%` },
                        ]}
                    />
                </View>

                <View style={styles.timeContainer}>
                    <Text style={styles.timeText}>
                        {formatTime(status.currentTime)}
                    </Text>

                    <Text style={styles.timeText}>
                        {formatTime(status.duration)}
                    </Text>
                </View>
            </View>
        </View>
    );
}


import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native';
import { Camera, CameraType } from 'expo-camera';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

export default function RoomCaptureScreen() {
    const [hasPermission, setHasPermission] = useState<boolean | null>(null);
    const [isScanning, setIsScanning] = useState(true);
    const [isProcessing, setIsProcessing] = useState(false);

    useEffect(() => {
        (async () => {
            const { status } = await Camera.requestCameraPermissionsAsync();
            setHasPermission(status === 'granted');
        })();
    }, []);

    const handleStopScanning = () => {
        setIsScanning(false);
        setIsProcessing(true);
        // Simulate processing
        setTimeout(() => {
            setIsProcessing(false);
        }, 2000);
    };

    if (hasPermission === null) {
        return <ActivityIndicator style={styles.centered} />;
    }
    if (hasPermission === false) {
        return <Text style={styles.centered}>No access to camera</Text>;
    }

    return (
        <>
            <StatusBar style="light" />
            <Stack.Screen
                options={{
                    title: 'Room Scan',
                    headerBackTitle: 'Cancel',
                    headerStyle: {
                        backgroundColor: '#000',
                    },
                    headerTintColor: '#fff',
                }}
            />
            <View style={styles.container}>
                <Camera style={styles.camera} type={CameraType.back}>
                    <View style={styles.overlay}>
                        {isScanning && (
                            <Text style={styles.scanningText}>
                                Point your camera at walls, windows, and doors
                            </Text>
                        )}
                        {isProcessing && (
                            <View style={styles.processingContainer}>
                                <ActivityIndicator color="#fff" size="large" />
                                <Text style={styles.processingText}>Processing scan...</Text>
                            </View>
                        )}
                        {isScanning && (
                            <TouchableOpacity
                                style={styles.doneButton}
                                onPress={handleStopScanning}
                            >
                                <Text style={styles.doneButtonText}>Done</Text>
                            </TouchableOpacity>
                        )}
                    </View>
                </Camera>
            </View>
        </>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#000',
    },
    camera: {
        flex: 1,
    },
    centered: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.1)',
        padding: 20,
        justifyContent: 'space-between',
    },
    scanningText: {
        color: '#fff',
        fontSize: 18,
        textAlign: 'center',
        marginTop: 20,
        backgroundColor: 'rgba(0,0,0,0.6)',
        padding: 10,
        borderRadius: 8,
    },
    processingContainer: {
        position: 'absolute',
        top: '50%',
        left: 0,
        right: 0,
        alignItems: 'center',
    },
    processingText: {
        color: '#fff',
        fontSize: 18,
        marginTop: 10,
    },
    doneButton: {
        backgroundColor: '#007AFF',
        paddingHorizontal: 30,
        paddingVertical: 12,
        borderRadius: 25,
        alignSelf: 'center',
        marginBottom: 40,
    },
    doneButtonText: {
        color: '#fff',
        fontSize: 17,
        fontWeight: '600',
    },
});

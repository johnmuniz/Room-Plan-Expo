import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView } from 'react-native';
import { router } from 'expo-router';

export default function OnboardingScreen() {
    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.content}>
                <Text style={styles.title}>RoomPlan</Text>
                <Text style={styles.description}>
                    To scan your room, point your device at all the walls, windows, doors and furniture in your space until your scan is complete.{'\n\n'}
                    You can see a preview of your scan at the bottom of the screen so you can make sure your scan is correct.
                </Text>
            </View>
            <TouchableOpacity
                style={styles.button}
                onPress={() => router.push('/room-capture')}
            >
                <Text style={styles.buttonText}>Start Scanning</Text>
            </TouchableOpacity>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    content: {
        flex: 1,
        paddingHorizontal: 40,
        paddingTop: 130,
    },
    title: {
        fontSize: 34,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 15,
    },
    description: {
        fontSize: 16,
        textAlign: 'center',
        lineHeight: 24,
    },
    button: {
        backgroundColor: '#007AFF',
        marginHorizontal: 40,
        marginBottom: 33,
        height: 50,
        borderRadius: 25,
        justifyContent: 'center',
        alignItems: 'center',
    },
    buttonText: {
        color: '#fff',
        fontSize: 17,
        fontWeight: '600',
    },
});

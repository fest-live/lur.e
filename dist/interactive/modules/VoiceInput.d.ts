export interface VoiceInputOptions {
    language?: string;
    continuous?: boolean;
    interimResults?: boolean;
    maxAlternatives?: number;
}
export declare class VoiceInputManager {
    private recognition;
    private isListening;
    private options;
    constructor(options?: VoiceInputOptions);
    /**
     * Initialize speech recognition if supported
     */
    private initializeRecognition;
    /**
     * Check if speech recognition is supported
     */
    isSupported(): boolean;
    /**
     * Start listening for speech input
     */
    startListening(): Promise<string>;
    /**
     * Stop listening
     */
    stopListening(): void;
    /**
     * Check if currently listening
     */
    getIsListening(): boolean;
    /**
     * Set recognition language
     */
    setLanguage(language: string): void;
    /**
     * Get available languages (limited support in browsers)
     */
    getAvailableLanguages(): string[];
    /**
     * Clean up resources
     */
    destroy(): void;
}
/**
 * Get speech prompt with timeout
 */
export declare function getSpeechPrompt(options?: VoiceInputOptions & {
    timeout?: number;
}): Promise<string | null>;
/**
 * Check if speech recognition is available
 */
export declare function isSpeechRecognitionAvailable(): boolean;
/**
 * Get user media permission for microphone (if needed)
 */
export declare function requestMicrophonePermission(): Promise<boolean>;
//# sourceMappingURL=VoiceInput.d.ts.map
export interface HistoryEntry {
    id?: string;
    ts: number;
    prompt: string;
    before: string;
    after: string;
    ok: boolean;
    error?: string;
    duration?: number;
    model?: string;
    tokens?: number;
}
export interface HistoryManagerOptions {
    storageKey?: string;
    maxEntries?: number;
    autoSave?: boolean;
}
export declare class HistoryManager {
    private storageKey;
    private maxEntries;
    private autoSave;
    private entries;
    constructor(options?: HistoryManagerOptions);
    /**
     * Add a new history entry
     */
    addEntry(entry: Omit<HistoryEntry, 'id' | 'ts'>): HistoryEntry;
    /**
     * Get all history entries
     */
    getAllEntries(): HistoryEntry[];
    /**
     * Get recent entries (last N)
     */
    getRecentEntries(limit?: number): HistoryEntry[];
    /**
     * Get entry by ID
     */
    getEntryById(id: string): HistoryEntry | undefined;
    /**
     * Remove entry by ID
     */
    removeEntry(id: string): boolean;
    /**
     * Clear all history
     */
    clearHistory(): void;
    /**
     * Search history entries
     */
    searchEntries(query: string): HistoryEntry[];
    /**
     * Get successful entries only
     */
    getSuccessfulEntries(): HistoryEntry[];
    /**
     * Get failed entries only
     */
    getFailedEntries(): HistoryEntry[];
    /**
     * Get statistics
     */
    getStatistics(): {
        total: number;
        successful: number;
        failed: number;
        successRate: number;
        averageDuration: number;
    };
    /**
     * Export history as JSON
     */
    exportHistory(): string;
    /**
     * Import history from JSON
     */
    importHistory(jsonData: string): boolean;
    /**
     * Create history view component
     */
    createHistoryView(onEntrySelect?: (entry: HistoryEntry) => void): HTMLElement;
    /**
     * Create compact history display (for recent activity)
     */
    createRecentHistoryView(limit?: number, onEntrySelect?: (entry: HistoryEntry) => void): HTMLElement;
    private createStatsDisplay;
    private createHistoryItem;
    private createCompactHistoryItem;
    private exportHistoryToFile;
    private generateId;
    private loadHistory;
    private saveHistory;
}
/**
 * Utility function to create a history manager
 */
export declare function createHistoryManager(options?: HistoryManagerOptions): HistoryManager;
//# sourceMappingURL=HistoryManager.d.ts.map
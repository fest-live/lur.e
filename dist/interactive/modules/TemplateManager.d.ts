export interface PromptTemplate {
    id?: string;
    name: string;
    prompt: string;
    category?: string;
    tags?: string[];
    createdAt?: number;
    updatedAt?: number;
    usageCount?: number;
}
export interface TemplateManagerOptions {
    storageKey?: string;
    defaultTemplates?: PromptTemplate[];
}
export declare class TemplateManager {
    private storageKey;
    private templates;
    private defaultTemplates;
    constructor(options?: TemplateManagerOptions);
    /**
     * Get all templates
     */
    getAllTemplates(): PromptTemplate[];
    /**
     * Get template by ID
     */
    getTemplateById(id: string): PromptTemplate | undefined;
    /**
     * Add a new template
     */
    addTemplate(template: Omit<PromptTemplate, 'id' | 'createdAt' | 'updatedAt'>): PromptTemplate;
    /**
     * Update an existing template
     */
    updateTemplate(id: string, updates: Partial<PromptTemplate>): boolean;
    /**
     * Remove a template
     */
    removeTemplate(id: string): boolean;
    /**
     * Increment usage count for a template
     */
    incrementUsageCount(id: string): void;
    /**
     * Search templates by name or content
     */
    searchTemplates(query: string): PromptTemplate[];
    /**
     * Get templates by category
     */
    getTemplatesByCategory(category: string): PromptTemplate[];
    /**
     * Get most used templates
     */
    getMostUsedTemplates(limit?: number): PromptTemplate[];
    /**
     * Export templates as JSON
     */
    exportTemplates(): string;
    /**
     * Import templates from JSON
     */
    importTemplates(jsonData: string): boolean;
    /**
     * Reset to default templates
     */
    resetToDefaults(): void;
    /**
     * Create template editor modal
     */
    createTemplateEditor(container: HTMLElement, onSave?: () => void): void;
    /**
     * Create template selector dropdown
     */
    createTemplateSelect(selectedPrompt?: string): HTMLSelectElement;
    private getDefaultTemplates;
    private generateId;
    private loadTemplates;
    private saveTemplates;
}
/**
 * Utility function to create a template manager
 */
export declare function createTemplateManager(options?: TemplateManagerOptions): TemplateManager;
//# sourceMappingURL=TemplateManager.d.ts.map
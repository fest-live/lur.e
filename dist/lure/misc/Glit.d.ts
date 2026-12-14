export declare const propStore: any;
export declare const CSM: any;
/**
 * Интерфейс lifecycle callbacks для Custom Elements
 */
export interface CustomElementLifecycle {
    connectedCallback?(): this | void | undefined;
    disconnectedCallback?(): this | void | undefined;
    adoptedCallback?(): this | void | undefined;
    attributeChangedCallback?(name: string, oldValue: string | null, newValue: string | null): this | void | undefined;
}
/**
 * Статические свойства Custom Element
 */
export interface CustomElementStatic {
    observedAttributes?: string[];
    formAssociated?: boolean;
}
/**
 * Базовый интерфейс для Custom Element с lifecycle
 */
export interface CustomElementBase extends HTMLElement, CustomElementLifecycle {
}
/**
 * Интерфейс для расширенных свойств GLitElement
 */
export interface GLitElementInstance extends CustomElementLifecycle {
    styles?: any;
    initialAttributes?: Record<string, any> | (() => Record<string, any>);
    styleLibs: HTMLStyleElement[];
    adoptedStyleSheets: CSSStyleSheet[];
    styleLayers(): string[];
    render(weak?: WeakRef<any>): Node | PromiseLike<Node>;
    onInitialize(weak?: WeakRef<any>): this | void | undefined;
    onRender(weak?: WeakRef<any>): this | void | undefined;
    loadStyleLibrary(module: any): this | void | undefined;
    createShadowRoot(): ShadowRoot;
    $init?(): void;
}
/**
 * Тип конструктора для HTMLElement и его наследников с поддержкой lifecycle
 */
export type HTMLElementConstructor<T extends HTMLElement = HTMLElement> = {
    new (...args: any[]): T & CustomElementLifecycle;
    prototype: T & CustomElementLifecycle;
} & CustomElementStatic;
/**
 * Тип для результата GLitElement - конструктор с полной поддержкой lifecycle
 */
export type GLitElementConstructor<T extends HTMLElement = HTMLElement> = {
    new (...args: any[]): T & GLitElementInstance;
    prototype: T & GLitElementInstance;
} & CustomElementStatic;
/**
 * Тип для класса, который можно расширять
 */
export type GLitElementClass<T extends HTMLElement = HTMLElement> = GLitElementConstructor<T> & {
    new (...args: any[]): T & GLitElementInstance & CustomElementLifecycle;
};
export declare function withProperties<T extends HTMLElementConstructor>(ctr: T): T;
export declare function generateName(length?: number): string;
export declare function defineElement(name: string, options?: ElementDefinitionOptions): <T extends HTMLElementConstructor | HTMLElement>(target: T, _key?: string) => T;
export interface PropertyOptions {
    attribute?: string | boolean;
    source?: string | any;
    name?: string | null;
    from?: any | null;
}
export declare function property(options?: PropertyOptions): (target: any, key: string) => void;
export declare const isNotExtended: (el: HTMLElement) => boolean;
export declare const customElement: typeof defineElement;
/**
 * GLitElement: Создаёт базовый класс для кастомных элементов с расширенными возможностями.
 * Поддерживает все lifecycle callbacks Web Components.
 *
 * @param derivate - Базовый класс для расширения (по умолчанию HTMLElement).
 * @returns Конструктор расширенного класса с полной поддержкой lifecycle.
 *
 * @example
 * ```typescript
 * // Базовое использование
 * class MyElement extends GLitElement() {
 *     connectedCallback() {
 *         super.connectedCallback();
 *         console.log('Connected!');
 *     }
 *
 *     render() {
 *         return H`<div>Hello</div>`;
 *     }
 * }
 *
 * // С наследованием от другого элемента
 * class MyButton extends GLitElement(HTMLButtonElement) {
 *     static observedAttributes = ['disabled'];
 *
 *     attributeChangedCallback(name, oldVal, newVal) {
 *         console.log(`${name} changed from ${oldVal} to ${newVal}`);
 *     }
 * }
 *
 * // С декоратором
 * @defineElement('my-element')
 * class MyElement extends GLitElement() {
 *     @property({ source: 'attr', name: 'value' })
 *     value: string = '';
 *
 *     disconnectedCallback() {
 *         console.log('Disconnected!');
 *     }
 * }
 * ```
 */
export declare function GLitElement<T extends HTMLElement = HTMLElement>(derivate?: HTMLElementConstructor<T>): GLitElementClass<T>;
/**
 * Тип для использования в декораторах классов
 */
export type GLitElementDecorated<T extends HTMLElement = HTMLElement> = InstanceType<GLitElementClass<T>>;
/**
 * Хелпер для типизации observedAttributes
 */
export type ObservedAttributes<T extends string[]> = {
    observedAttributes: T;
    attributeChangedCallback(name: T[number], oldValue: string | null, newValue: string | null): void;
};
//# sourceMappingURL=Glit.d.ts.map
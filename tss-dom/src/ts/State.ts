export class State<T> {
    private value: T;
    private listeners: Array<(newValue: T) => void> = [];

    constructor(initialValue: T) {
        this.value = initialValue;
    }

    get(): T {
        return this.value;
    }

    set(newValue: T): void {
        if (this.value !== newValue) {
            this.value = newValue;
            this.notifyListeners();
        }
    }

    private notifyListeners(): void {
        this.listeners.forEach(listener => listener(this.value));
    }

    subscribe(listener: (newValue: T) => void): void {
        this.listeners.push(listener);
    }

    unsubscribe(listener: (newValue: T) => void): void {
        this.listeners = this.listeners.filter(l => l !== listener);
    }

    destroy(): void {
        this.listeners = [];
    }
}
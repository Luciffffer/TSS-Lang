export default class TSSDOM {
    private static rootComponent: any = null;
    private static isInitialized: boolean = false;

    /**
     * Register the root component of the application
     */
    static registerRoot(RootComponentClass: any): void {
        this.rootComponent = RootComponentClass;

        // Auto-initalize on DOMContentLoaded
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.initialize());
        } else {
            this.initialize();
        }
    }

    /**
     * Initialize the TSSDOM application by mounting the root component
     */
    private static initialize(): void {
        if (this.isInitialized) {
            console.warn("[TSS] TSSDOM is already initialized.");
            return;
        }

        if (!this.rootComponent) {
            console.error("[TSS] No root component registered for TSSDOM.");
            return;
        }

        const rootContainer = document.getElementById('root');

        if (!rootContainer) {
            console.error("[TSS] No root container found with id 'root'.");
            return;
        }

        try {
            const instance = new this.rootComponent();
            console.log(instance);
            instance.mount(rootContainer);
            this.isInitialized = true;
            console.log("[TSS] TSSDOM initialized successfully.");
        } catch (error) {
            console.error("[TSS] Error initializing TSSDOM:", error);
        }
    }
}
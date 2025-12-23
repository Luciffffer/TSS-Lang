import { State } from "./State.js";

export interface ComponentProps {
    [key: string]: any;
}

export abstract class TSSComponent {
    protected container: HTMLElement | null = null;
    protected props: ComponentProps;

    private stateVariables: State<any>[] = [];
    private childComponents: TSSComponent[] = [];
    private isDestroyed: boolean = false;

    constructor(props: ComponentProps = {}) {
        this.props = props;
    }

    /**
     * Initializes the component.
     * Runs script block logic
     */
    protected abstract initializeComponent(): void;

    /**
     * Abstract method that each generated component must implement to render its content.
     * Should return the root DOM element for this component.
     */
    protected abstract render(): HTMLElement;

    /**
     * Mount the component to a container element
     */
    mount(containerElement: HTMLElement): HTMLElement {
        if (this.isDestroyed) {
            throw new Error("Cannot mount a destroyed component.");
        }

        if (!this.container) this.initializeComponent();

        const content = this.render();

        if (containerElement) {
            this.container = containerElement;
            this.container.appendChild(content);
        }

        return content;
    }

    /**
     * Register a state variable so it can trigger rerenders
     */
    protected registerState<T>(state: State<T>): State<T> {
        this.stateVariables.push(state);

        state.subscribe(() => {
            if (!this.isDestroyed) this.rerender();
        });

        return state;
    } 

    /**
     * Rerender the component and all its children
     */
    protected rerender(): void {
        if (!this.container || this.isDestroyed) return;

        // Cleanup
        this.destroyChildren();
        this.container.innerHTML = '';

        const newElement = this.render();
        this.container.appendChild(newElement);
    }

    /**
     * Register a child component
     */
    protected registerChild(component: TSSComponent): TSSComponent {
        this.childComponents.push(component);
        return component;
    }

    /**
     * Destroy child components
     */
    private destroyChildren(): void {
        this.childComponents.forEach(child => child.destroy());
        this.childComponents = [];
    }

    /**
     * Update component props
     */
    updateProps(newProps: ComponentProps): void {
        this.props = { ...this.props, ...newProps };
        this.rerender();
    }

    /**
     * Clean up when component is destroyed
     */
    destroy(): void {
        if (this.isDestroyed) return;
        this.isDestroyed = true;

        this.destroyChildren();

        this.stateVariables.forEach(state => state.destroy());
        this.stateVariables = [];

        if (this.container) {
            this.container.innerHTML = '';
            this.container = null;
        }
    }
}
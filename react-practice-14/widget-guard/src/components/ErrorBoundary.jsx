import { Component } from "react";
import ErrorFallback from "./ErrorFallback";

class ErrorBoundary extends Component {
    constructor(props) {
        super(props);
        this.state = {
            hasError: false,
            error: null,
        };
    }
    static getDerivedStateFromError(error) {
        return {
            hasError: true,
            error: error,
        };
    }
    componentDidCatch(error, info) {
        console.error(`[${this.props.name ?? "ErrorBoundary..."}]`);
        console.error(error);
        console.error(info.componentStack);
        // this.props.onError?.(arg1, arg2);
        this.props.onError?.(this.props.name, error.message);
    }
    // Yeh ek lifecycle method hai; jo har update ke baad chalta hai 
    // (props ya state change hone par).
    // React isko purane props "prevProps" ke saath call karta hai, isiliye
    // hum purane aur naye props compare kar sakte hain.
    componentDidUpdate(prevProps) {
        if (this.state.hasError && prevProps.resetKey !== this.props.resetKey) {
            this.reset();
        }
    }
    reset =() => this.setState({hasError: false, error: null});

    render() {
        if(this.state.hasError) {
            const Fallback = this.props.fallback ?? ErrorFallback;
            return <Fallback 
                error={this.state.error} 
                reset={this.reset}
            />
        }
        return this.props.children;
    }
}
export default ErrorBoundary;
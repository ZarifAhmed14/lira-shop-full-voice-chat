import React, { Component, ErrorInfo, ReactNode } from "react";

interface Props {
    children: ReactNode;
}

interface State {
    hasError: boolean;
    error: Error | null;
    errorInfo: ErrorInfo | null;
}

class GlobalError extends Component<Props, State> {
    public state: State = {
        hasError: false,
        error: null,
        errorInfo: null,
    };

    public static getDerivedStateFromError(error: Error): State {
        return { hasError: true, error, errorInfo: null };
    }

    public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
        console.error("Uncaught error:", error, errorInfo);
        this.setState({ error, errorInfo });
    }

    public render() {
        if (this.state.hasError) {
            return (
                <div className="p-8 max-w-2xl mx-auto mt-10 border border-red-200 rounded-lg bg-red-50">
                    <h1 className="text-2xl font-bold text-red-600 mb-4">Something went wrong</h1>
                    <div className="mb-4">
                        <h2 className="font-semibold">Error Message:</h2>
                        <pre className="bg-white p-4 rounded border mt-2 text-sm overflow-auto text-red-800">
                            {this.state.error && this.state.error.toString()}
                        </pre>
                    </div>
                    <div>
                        <h2 className="font-semibold">Component Stack:</h2>
                        <pre className="bg-white p-4 rounded border mt-2 text-xs overflow-auto h-64">
                            {this.state.errorInfo && this.state.errorInfo.componentStack}
                        </pre>
                    </div>
                </div>
            );
        }

        return this.props.children;
    }
}

export default GlobalError;

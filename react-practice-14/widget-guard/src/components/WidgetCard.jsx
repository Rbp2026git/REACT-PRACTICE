import ErrorBoundary from "./ErrorBoundary";

function WidgetCard ({title,resetKey, onError, children}) {
    return (
        <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <h2 className="mb-3 font-semibold text-slate-800">{title}</h2>
            <ErrorBoundary 
                name={title} 
                resetKey={resetKey}
                onError={onError}
                // fallback={({error, reset}) => (
                //     <div className="text-red-500">
                //         <p>An error occurred: {error.message}</p>
                //         <button onClick={reset} className="mt-2 rounded bg-red-600 px-3 py-1 text-white hover:bg-red-700">
                //             Try Again
                //         </button>
                //     </div>
                // )}
            >
                {children}
            </ErrorBoundary>
        </section>
    )
}
export default WidgetCard;
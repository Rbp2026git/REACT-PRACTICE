// Fallback UI: kya hua + user ab kya kare -- dono batao

function ErrorFallback ({error, reset}) {
    return (
        <div className="rounded-lg border border-red-300 bg-red-50 p-4 text-sm">
            <p className="font-semibold text-red-700">Ye widget load nahi ho payega.</p>
            <p className="mt-1 text-red-600">{error.message}</p>
            <button 
                onClick={reset} 
                className="mt-3 rounded bg-red-600 px-3 py-1 text-white hover:bg-red-700"
            >
                Dobara try karo
            </button>
        </div>
    );
}
export default ErrorFallback;
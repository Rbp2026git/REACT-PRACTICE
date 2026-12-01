import {useState} from "react";
function ErrorLab () {
    const [, setState] = useState();
    const [msg, setMsg] = useState("");

    const uncaught = () => {
        throw new Error("Handler error -- boundary ne nahi pakda");
    };

    const withTryCatch = () => {
        try {
            JSON.parse("{bad json");
        } catch (e) {
            setMsg ("Handled:" + e.message);
        }
    };

    const asyncToBoundary = () => {
        setTimeout(() => {
            setState(() => {
                throw new Error("Async error boundary tak pahunch gaya");
            });
        }, 500);
    };

    return (
        <div className="flex flex-col gap-2 text-sm">
            <button 
                className="rounded bg-slate-200 px-3 py-1" 
                onClick={uncaught}
            >
                1. Handler me throw (console check karo)
            </button>
            <button 
                className="rounded bg-emerald-200 px-3 py-1" 
                onClick={withTryCatch}
            >
                2. try/catch + state
            </button>
            <button 
                className="rounded bg-amber-200 px-3 py-1" 
                onClick={asyncToBoundary}
            >
                3. Async error = boundary
            </button>

            {msg && <p className="text-emerald-700">{msg}</p>}
        </div>
    )
}

export default ErrorLab;
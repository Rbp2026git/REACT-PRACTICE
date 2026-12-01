import {useState} from "react";
function CrashCounter() {
    const [count, setCount] = useState(0);

    if (count >= 5) {
        throw new Error("Counter 3 se aage nahi ja sakta!");
    }
     return (
        <button 
            className="rounded bg-indigo-600 px-4 py-2 text-white"
            onClick={() => setCount((prev) => prev + 1)}
        >
            Clicks: {count} (5 pe crash)
        </button>
     )
}

export default CrashCounter;
import {useSyncExternalStore} from "react";
import {subscribe, getSnapshot, clearErrors} from "../utils/logError";

function ErrorLogPanel() {
    const errors = useSyncExternalStore(subscribe, getSnapshot);

    return (
        <section>
            <header>
                <h2>Error log ({errors.length})</h2>
                {errors.length > 0 && <button onClick={clearErrors}>
                    Clear Errors
                </button>}
            </header>

            {errors.length === 0 ? (
                <p>No errors yet. Crash a weight to see entries here.</p>
            ) : (
                <table>
                    <thead>
                        <tr>
                            <th>Time</th>
                            <th>Widget</th>
                            <th>Message</th>
                        </tr>
                    </thead>
                    <tbody>
                        {errors.map((e) => (
                            <tr key={e.id}>
                                <td>{e.time}</td>
                                <td>{e.widget}</td>
                                <td>{e.message}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </section>
    );
}
export default ErrorLogPanel;
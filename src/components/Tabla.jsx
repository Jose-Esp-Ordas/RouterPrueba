import React from 'react'

const Tabla = ({ info = [] }) => {
    if (!info) {
        return <div>No hay datos disponibles</div>;
    }

    // If info is not an array, render it safely (stringify objects)
    if (!Array.isArray(info)) {
        return (
            <div>
                <h2 className="text-lg font-semibold mb-2">Datos</h2>
                <pre className="whitespace-pre-wrap">{JSON.stringify(info, null, 2)}</pre>
            </div>
        );
    }

    // If array is empty
    if (info.length === 0) {
        return <div>No hay datos disponibles</div>;
    }

    // If first item is an object, render table headers and rows
    const first = info[0];
    const isObjectItem = first && typeof first === 'object' && !Array.isArray(first);

    if (isObjectItem) {
        const headers = Object.keys(first);
        return (
            <div className="overflow-auto">
                <table className="min-w-full table-auto border-collapse">
                    <thead>
                        <tr>
                            {headers.map((key) => (
                                <th key={key} className="px-2 py-1 border">{key}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {info.map((item, idx) => (
                            <tr key={item.id || idx}>
                                {headers.map((h) => {
                                    const value = item[h];
                                    return (
                                        <td key={h} className="px-2 py-1 border">
                                            {value && typeof value === 'object' ? JSON.stringify(value) : String(value)}
                                        </td>
                                    );
                                })}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        );
    }

    // For arrays of non-objects, render a simple list
    return (
        <ul>
            {info.map((item, idx) => (
                <li key={idx}>{typeof item === 'object' ? JSON.stringify(item) : String(item)}</li>
            ))}
        </ul>
    );
}

export default Tabla
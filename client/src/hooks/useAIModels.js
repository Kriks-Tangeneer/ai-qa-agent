import { useEffect, useState } from "react";

// LocalStorage helpers
export function saveModel(modelId) {
    localStorage.setItem("selectedModel", modelId);
}

export function loadModel() {
    return localStorage.getItem("selectedModel") || "gpt-4o-mini";
}

export default function useAiModels() {
    const [models, setModels] = useState([]);
    const [selectedModel, setSelectedModel] = useState(loadModel());
    const [modelError, setModelError] = useState("");

    useEffect(() => {
        async function fetchModels() {
            try {
                const res = await fetch("http://localhost:4000/models");
                const data = await res.json();
                setModels(data);

                // Validate persisted model
                const exists = data.find((m) => m.id === loadModel());
                if (!exists) {
                    setSelectedModel("gpt-4o-mini");
                    saveModel("gpt-4o-mini");
                }
            } catch (err) {
                console.error("Model fetch failed:", err);
                setModelError("Failed to load model list. Using fallback models.");

                // Fallback list with descriptions
                setModels([
                    { id: "gpt-4o-mini", description: "Fast and affordable" },
                    { id: "gpt-4o", description: "High-quality reasoning" },
                    { id: "gpt-4.1", description: "Advanced reasoning & creativity" }
                ]);
            }
        }

        fetchModels();
    }, []);

    // Update selected model + persist
    function updateModel(value) {
        setSelectedModel(value);
        saveModel(value);
    }

    return {
        models,
        selectedModel,
        updateModel,
        modelError
    };
}

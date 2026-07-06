import axios from "axios";

export const askAI = async (prompt) => {

    const response = await axios.post(
        "https://ai-task-manager-33lg.onrender.com/api/ai/ask",
        { prompt }
    );

    return response.data.response;
};
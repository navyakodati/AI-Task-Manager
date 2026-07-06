import axios from "axios";

export const askAI = async (prompt) => {

    const response = await axios.post(
        "http://localhost:5000/api/ai/ask",
        { prompt }
    );

    return response.data.response;
};
import express from "express";
// import ollama from "ollama";
import axios from "axios";

const app = express();
// const url = "";

app.use(express.json());

app.get("/", (req, res) => {
    res.send("heyy i am body")
})

// app.get("/chat", (req, res) => {
//     res.send("heyy i am sending response before ollama");

// })

app.post("/api/chat", async (req, res) => {

    try {

        const usermessage = req.body.message;

        console.log("Sending to axios")
        const response = await axios.post("http://localhost:11434/api/chat", {
            model: "llama3",
            messages: [
                { role: "user", content: usermessage }
            ],
            stream: false

        });

        const botReply = response.data.message.content;
        res.json({
            user: usermessage,
            reply: botReply
        });

    } catch (error) {
        console.error("error", error.message);
        res.status(500).json({ error: "Ollama not responding" });
    }

}
)



app.listen(3000, () => {
    console.log("heyy i am listening")
})
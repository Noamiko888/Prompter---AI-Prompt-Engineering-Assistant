
# Prompter - AI Prompt Engineering Assistant

Prompter is a sophisticated React application powered by Google's Gemini 2.0 Flash model. It helps users generate, refine, and optimize effective prompts for a wide variety of AI models and tools, including ChatGPT (o1/GPT-4o), Claude 3.5 Sonnet, Midjourney, Perplexity, and more.

## 🚀 Features

*   **Multi-Model Expertise**: Tailored prompting strategies for over 15+ specific tools (OpenAI, Anthropic, Google, DeepSeek, Cursor, etc.).
*   **Context-Aware Generation**: Uses an extensive internal "Knowledge Base" to apply 2025 best practices (e.g., avoiding Chain-of-Thought for o1, using XML tags for Claude).
*   **Iterative Refinement**: Allows users to select specific improvements and regenerate prompts to perfection.
*   **Personalized Toolbelt**: Save your frequently used tools for quick access.
*   **Version History**: Track iterations of your prompts within a session.
*   **Privacy Focused**: Your API keys are stored in your local environment variables.

## 🛠️ Tech Stack

*   **Frontend**: React 19, TypeScript, Vite
*   **Styling**: Tailwind CSS
*   **AI Engine**: Google GenAI SDK (`@google/genai`) using `gemini-2.0-flash`

## ⚙️ Installation & Setup

### Prerequisites

*   Node.js (v18 or higher)
*   A Google AI Studio API Key (Get one [here](https://aistudio.google.com/))

### Steps

1.  **Clone the repository**
    ```bash
    git clone https://github.com/yourusername/prompter.git
    cd prompter
    ```

2.  **Install dependencies**
    ```bash
    npm install
    ```

3.  **Environment Configuration**
    
    ⚠️ **IMPORTANT**: Never commit your API key to GitHub.

    Create a `.env` file in the root directory by copying the example file:
    ```bash
    cp .env.example .env
    ```

    Open `.env` and paste your Google API Key:
    ```env
    API_KEY=your_actual_api_key_here
    ```

4.  **Run the development server**
    ```bash
    npm run dev
    ```

    The app should now be running at `http://localhost:5173`.

## 🔒 Security Note

This project uses a `.gitignore` file to ensure sensitive files like `.env` are **not** uploaded to the public repository. 

*   **Do not** remove `.env` from your `.gitignore`.
*   **Do not** hardcode your API key in the code.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

MIT

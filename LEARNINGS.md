# LEARNINGS.md — Honest Reflections

## New Concepts Encountered
During this challenge, the most significant new technology for me was **.NET 10**. While I have worked with C# before, implementing a Web API with the latest .NET 10 features for an AI-centric application was a great way to see how the framework has evolved in terms of performance and simplicity.

Additionally, working with the **Web Speech API** (`webkitSpeechRecognition`) was a first for me. I had to learn how to handle asynchronous voice results and integrate them into a React state-controlled input.

## How I Figured It Out
*   **Intent Detection**: I initially tried a very complex regex approach, but realized that for a dealership context, a prioritized keyword strategy (State-to-Action) was more robust and easier to maintain. 
*   **Mobile Responsiveness**: I learned that a "mobile-first" approach for the AI Assistant is critical. Making the assistant collapsible saved significant screen real estate while keeping the core functionality a single tap away.
*   **Environment Management**: Preparing the app for deployment taught me the importance of environment variables (`VITE_API_URL`). Ensuring the frontend can seamlessly switch between `localhost` and a production API URL is a fundamental skill for reliable software delivery.
*   **CORS & API Strategy**: I gained a deeper understanding of CORS policies in ASP.NET Core, specifically how to balance security with accessibility when connecting a separately hosted React frontend to a .NET backend.
*   **CSS Layout**: Solving the "layout gap" issues was a learning moment in modern responsive design. I used the browser's DevTools extensively to realize that `100vh` is often too much for content-rich sections, leading me to switch to a more balanced `min-height`/`padding` approach.

## Documentation and Sources Used
*   **Microsoft .NET 10 Docs**: For setting up the API Controller correctly.
*   **MDN Web Docs (Web Speech API)**: To understand the lifecycle of speech recognition (start, result, end).
*   **CSS-Tricks**: For refreshing my knowledge on glassmorphism and backdrop-filters.
*   **A11Y Guidelines**: To ensure the mobile hamburger menu remains accessible via `aria-label` and correct focus management.

## Final Thoughts
This challenge showed me that an AI assistant isn't just a "chatbot" on the side; when integrated correctly into the application state, it can completely redefine how users interact with a website. I'm proud of how the "Zenith Intelligence" system makes navigation feel like a conversation.

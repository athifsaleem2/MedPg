# PROMPTS.md — AI Development Journey

This file chronicles the interaction with the AI coding assistant used to build **Zenith Motors**.

### 1. Initial UI Scaffold
*   **Prompt**: *"Create a premium dark-mode car dealership website for a fictional brand called Zenith Motors. Include a hero section and a grid for 5 models."*
*   **Outcome**: Worked the first time, but required follow-up styling to achieve the glassmorphism look I wanted.

### 2. AI Navigation Logic
*   **Prompt**: *"Implement a React function that takes an 'action' and 'message' from a backend, scrolls to the correct section, and updates the car list state."*
*   **Outcome**: Worked the first time. Used `scrollIntoView` for the navigation.

### 3. Backend Intent Detection
*   **Prompt**: *"Write a .NET 10 controller that parses user queries into JSON actions like 'filter', 'book', and 'compare'."*
*   **Outcome**: Worked, but I had to manually add `ToLower()` and refine the keyword matching to handle overlapping requests.

### 4. Layout Spacing Fix
*   **Prompt**: *"Reduce the vertical gaps between sections in index.css. Change min-height from 100vh to something more compact."*
*   **Outcome**: Worked the first time. Changed `min-height` to `40vh`.

### 5. Voice Recognition Integration
*   **Prompt**: *"Add a microphone button to the AI assistant that uses the Web Speech API to listen to the user and auto-fill the query."*
*   **Outcome**: Worked, but I had to fix a syntax error where logic was placed inside the return block incorrectly.

### 6. Logic Priority Fix
*   **Prompt**: *"Fix the backend priority so that 'Booking' takes precedence over 'Filtering' if the user mentions an electric car in a booking request."*
*   **Outcome**: Worked perfectly. Resolved the "intent collision" issue.

### 7. Mobile-Responsive Design
*   **Prompt**: *"make it also mobile oriented"*
*   **Outcome**: Successfully introduced a hamburger menu and transformed multi-column grids (booking form, footer) into single-column stacks for better usability on small screens.

### 8. Footer Contact Optimization
*   **Prompt**: *"Global Headquarters: Cyber City, Kochi. Email: contact@zenithmotors.ai. set this in the footer not any weere elose"*
*   **Outcome**: Cleaned up the layout by consolidating contact info into the footer and removing the redundant section.

### 9. Deployment Readiness
*   **Prompt**: *"can you make this deplyment"*
*   **Outcome**: Configured environment variables for the API URL and established a robust deployment guide in the README to ensure a smooth transition to production tiers.

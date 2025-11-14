# The Crystal Chronicles - Interactive Storybook

An immersive, web-based choose-your-own-adventure storybook featuring AI-generated illustrations and multiple story paths.

## 🌟 Features

- **Interactive Storytelling**: Make choices that affect the story's outcome
- **AI-Generated Illustrations**: Each page features unique, dynamically generated artwork
- **Multiple Endings**: 16 different endings based on your choices
- **Beautiful UI**: Responsive design with smooth animations and transitions
- **Progress Tracking**: Visual progress bar and choice counter
- **Navigation**: Go back to previous choices or restart your adventure
- **Consistent Art Style**: All images generated with a cohesive fantasy aesthetic

## 🎮 How to Play

1. Open `index.html` in your web browser
2. Read the story text and view the AI-generated illustration
3. Choose from 2+ options at the end of each page
4. Your choices determine which path the story takes
5. Reach one of 16 possible endings before the 10th choice

## 📖 Story Overview

You wake up in a mystical forest with a magical crystal that holds the key to saving the kingdom of Lumaria from eternal darkness. Your choices will determine:

- **Which path you take** (Mountains vs. Desert)
- **Which powers you gain** (Wisdom, Spirit, Strength, etc.)
- **How you save the kingdom** (Light, Shadow, Balance, etc.)
- **Your ultimate destiny** (16 different endings)

## 🎨 Features Implemented

### Story Structure
- Opening scene with narrative setup
- 20+ unique story nodes
- Multiple branching paths
- 16 distinct endings
- Story concludes within 10 choices

### Technical Features
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Image Loading States**: Smooth transitions with loading animations
- **Progress Tracking**: Visual indicators of story progress
- **Choice History**: Navigate back through previous choices
- **Image Caching**: Improves performance when revisiting pages
- **Smooth Animations**: CSS animations for all UI elements

### Visual Design
- Gradient backgrounds with fantasy theme
- Card-based layout for content
- Animated choice buttons with hover effects
- Progress bar showing story advancement
- Consistent purple/blue color scheme
- Professional typography with serif fonts for story text

## 🛠️ Technologies Used

- **HTML5**: Semantic structure
- **CSS3**: Modern styling with animations and gradients
- **JavaScript (ES6+)**: Interactive game logic and state management
- **AI Image Generation**: Simulated (using placeholder API)

## 🔧 Customization

### To use real AI image generation:

Replace the `generateImage()` function in `app.js` with your preferred AI image API:

```javascript
async generateImage(prompt) {
    // Example with OpenAI DALL-E
    const response = await fetch('https://api.openai.com/v1/images/generations', {
        method: 'POST',
        headers: {
            'Authorization': 'Bearer YOUR_API_KEY',
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            prompt: prompt,
            n: 1,
            size: "1024x1024"
        })
    });
    const data = await response.json();
    return data.data[0].url;
}
```

### Supported AI Image Services:
- OpenAI DALL-E
- Stability AI
- Midjourney (via Discord API)
- Replicate
- Hugging Face Stable Diffusion

## 📱 Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers

## 🎯 Project Structure

```
VibeCode/
├── index.html          # Main HTML structure
├── style.css           # Styling and animations
├── story-data.js       # Story content and branching logic
├── app.js             # Game engine and interactivity
└── README.md          # This file
```

## 🚀 Future Enhancements

- Save/load game progress to localStorage
- Sound effects and background music
- Achievement system
- Story statistics (paths taken, endings reached)
- Multiple story campaigns
- Multiplayer choice voting
- Print-friendly version

## 📄 License

This project is open source and available for educational purposes.

## 👏 Credits

Created for the Vibe Coding Challenge - Choose-Your-Own-Adventure Storybook

---

**Enjoy your adventure through The Crystal Chronicles!** 🌟✨

// Game State Management
class StoryGame {
    constructor() {
        this.currentNode = 'start';
        this.choiceHistory = [];
        this.choiceCount = 0;
        this.maxChoices = 10;
        this.imageCache = {};
        this.vibeScore = 0;
        
        // DOM Elements
        this.storyText = document.getElementById('storyText');
        this.choicesContainer = document.getElementById('choicesContainer');
        this.storyImage = document.getElementById('storyImage');
        this.imageLoader = document.getElementById('imageLoader');
        this.progressBar = document.getElementById('progressBar');
        this.choiceCountDisplay = document.getElementById('choiceCount');
        this.restartBtn = document.getElementById('restartBtn');
        this.backBtn = document.getElementById('backBtn');
        this.vibeMeter = document.getElementById('vibeMeter');
        
        this.init();
    }
    
    init() {
        // Event Listeners
        this.restartBtn.addEventListener('click', () => this.restart());
        this.backBtn.addEventListener('click', () => this.goBack());
        
        // Start the vibe meter animation
        this.startVibeMeter();
        
        // Start the story
        this.displayNode(this.currentNode);
    }
    
    startVibeMeter() {
        // Smooth but steady vibe meter increase
        setInterval(() => {
            this.vibeScore += Math.floor(Math.random() * 150) + 75; // Random increase between 75-225
            this.vibeMeter.textContent = this.vibeScore.toLocaleString();
            
            // Add animation trigger
            this.vibeMeter.style.animation = 'none';
            setTimeout(() => {
                this.vibeMeter.style.animation = 'countUp 0.1s linear';
            }, 10);
        }, 150); // Update every 150ms for smooth counting
    }
    
    async displayNode(nodeId) {
        const node = storyData[nodeId];
        if (!node) {
            console.error('Node not found:', nodeId);
            return;
        }
        
        this.currentNode = nodeId;
        
        // Update progress
        this.updateProgress();
        
        // Scroll to top smoothly
        window.scrollTo({ top: 0, behavior: 'smooth' });
        
        // Display story text with animation
        this.storyText.style.opacity = '0';
        setTimeout(() => {
            this.storyText.innerHTML = `<p>${node.text.replace(/\n\n/g, '</p><p>')}</p>`;
            this.storyText.style.opacity = '1';
        }, 300);
        
        // Load and display image
        await this.loadImage(node.imagePrompt, nodeId);
        
        // Display choices or ending
        this.choicesContainer.style.opacity = '0';
        setTimeout(() => {
            if (node.ending) {
                this.displayEnding(node.ending);
            } else {
                this.displayChoices(node.choices);
            }
            this.choicesContainer.style.opacity = '1';
        }, 600);
        
        // Show/hide back button
        this.backBtn.style.display = this.choiceHistory.length > 0 ? 'inline-block' : 'none';
    }
    
    async loadImage(prompt, nodeId) {
        // Show loader
        this.imageLoader.style.display = 'flex';
        this.storyImage.style.display = 'none';
        
        // Check cache first
        if (this.imageCache[nodeId]) {
            this.displayImage(this.imageCache[nodeId]);
            return;
        }
        
        try {
            // Generate image using AI
            const imageUrl = await this.generateImage(prompt);
            this.imageCache[nodeId] = imageUrl;
            this.displayImage(imageUrl);
        } catch (error) {
            console.error('Error generating image:', error);
            // Fallback: Use a gradient placeholder
            this.displayPlaceholder(nodeId);
        }
    }
    
    async generateImage(prompt) {
        // Using Pollinations.ai - Free AI image generation API
        // No API key required!
        
        try {
            // Clean and encode the prompt
            const cleanPrompt = prompt.replace(/[^a-zA-Z0-9\s,.-]/g, '');
            const encodedPrompt = encodeURIComponent(cleanPrompt);
            
            // Pollinations.ai endpoint - generates images on the fly
            const imageUrl = `https://image.pollinations.ai/prompt/${encodedPrompt}?width=800&height=600&nologo=true&seed=${Date.now()}`;
            
            // Add a small delay to simulate processing
            await new Promise(resolve => setTimeout(resolve, 800));
            
            return imageUrl;
        } catch (error) {
            console.error('Error generating image:', error);
            // Fallback to another free API
            const encodedPrompt = encodeURIComponent(prompt);
            return `https://image.pollinations.ai/prompt/${encodedPrompt}?width=800&height=600`;
        }
    }
    
    displayImage(imageUrl) {
        this.storyImage.src = imageUrl;
        this.storyImage.onload = () => {
            this.imageLoader.style.display = 'none';
            this.storyImage.style.display = 'block';
        };
    }
    
    displayPlaceholder(nodeId) {
        // Create a gradient placeholder based on node ID
        const gradients = [
            'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
            'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
            'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
            'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
        ];
        const index = nodeId.length % gradients.length;
        document.querySelector('.image-container').style.background = gradients[index];
        this.imageLoader.style.display = 'none';
    }
    
    displayChoices(choices) {
        this.choicesContainer.innerHTML = '';
        
        if (this.choiceCount >= this.maxChoices) {
            // Force ending if max choices reached
            this.displayEnding({
                title: "Your Journey Continues...",
                message: "Though your adventure must pause here, the story of Lumaria lives on in your imagination."
            });
            return;
        }
        
        choices.forEach((choice, index) => {
            const button = document.createElement('button');
            button.className = 'choice-btn';
            button.textContent = choice.text;
            button.style.animationDelay = `${index * 0.1}s`;
            
            button.addEventListener('click', () => {
                this.makeChoice(choice.next);
            });
            
            this.choicesContainer.appendChild(button);
        });
    }
    
    displayEnding(ending) {
        const endingHTML = `
            <div class="ending">
                <h2>${ending.title}</h2>
                <p>${ending.message}</p>
            </div>
        `;
        this.choicesContainer.innerHTML = endingHTML;
        
        // Show restart button
        this.restartBtn.style.display = 'inline-block';
    }
    
    makeChoice(nextNodeId) {
        // Save current state to history
        this.choiceHistory.push({
            nodeId: this.currentNode,
            choiceCount: this.choiceCount
        });
        
        // Increment choice counter
        this.choiceCount++;
        
        // Display next node
        this.displayNode(nextNodeId);
    }
    
    goBack() {
        if (this.choiceHistory.length === 0) return;
        
        // Get previous state
        const previousState = this.choiceHistory.pop();
        this.choiceCount = previousState.choiceCount;
        
        // Display previous node
        this.displayNode(previousState.nodeId);
    }
    
    updateProgress() {
        // Update progress bar
        const progress = (this.choiceCount / this.maxChoices) * 100;
        this.progressBar.style.width = `${progress}%`;
        
        // Update choice counter
        this.choiceCountDisplay.textContent = this.choiceCount;
    }
    
    restart() {
        // Confirm restart
        if (this.choiceCount > 0) {
            const confirmed = confirm('Are you sure you want to start a new adventure? Your current progress will be lost.');
            if (!confirmed) return;
        }
        
        // Reset state
        this.currentNode = 'start';
        this.choiceHistory = [];
        this.choiceCount = 0;
        
        // Hide restart button
        this.restartBtn.style.display = 'none';
        
        // Display start node
        this.displayNode('start');
    }
}

// Initialize the game when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new StoryGame();
});

// Add some helpful console messages
console.log('%c💰 The Lowball Chronicles 💰', 'font-size: 20px; font-weight: bold; color: #6366f1;');
console.log('%cWelcome to the ultimate Facebook Marketplace adventure!', 'font-size: 14px; color: #764ba2;');
console.log('Featuring Professor Kawell, John Cena, The Pawn Stars, and the evil Grant King!');

# Magic Pizza 🍕✨

[日本語版 README はこちら (Japanese)](./README.ja.md)

An **interactive web game for children** where players choose pizza dough, shapes, and toppings to bake their own magical pizza.  
This project was built entirely through prompt-driven instructions using **Claude (Generative AI)** to explore and validate the workflow and potential of **AI-Driven Development (AI Coding)**.

## 📌 Background & Purpose

The primary goal of this project was to test how far a complete full-stack web application—from UI design to backend implementation—can be built solely through structured AI prompts.

- **Validating AI-Driven Development Workflows:** Instead of writing code manually, I focused on clearly defining requirements, UI structures, and interactive features in prompts for Claude, iterating on the generated code through hands-on testing and feedback.
- **Designing Kid-Friendly UX:** I aimed to improve my product direction skills by translating playful, intuitive user experiences for children into clear, actionable specifications for the AI.

## 🎮 Gameplay & Key Features

1. **Ingredient Customization**
   - Players can freely mix and match different types of pizza dough, shapes, and toppings.
2. **Magical Cooking Stages (Interactive Animations)**
   - Once baking starts, fairies, dragons, and unicorns appear step-by-step with playful messages and animations to finish the pizza:
     - 🥣 _Kneading the dough..._ (`生地をこねこね中…`)
     - 🧚 _A fairy is sprinkling magic sparkles..._ (`妖精がキラキラをふりかけているよ…`)
     - 🐉 _A dragon is roasting it with fire..._ (`ドラゴンが炎であぶっているよ…`)
     - 🦄 _A unicorn is casting the final magic spell..._ (`ユニコーンがさいごの魔法をかけているよ…`)
3. **Randomized Results**
   - Generates a unique, randomized pizza name and fun message upon completion.
4. **Save & Publish Creations**
   - Players can save their custom-made pizzas to the database and publish them for others to view.

## 🛠 Tech Stack & Tools

- **AI & Development Environment:** Claude (Anthropic) / Visual Studio Code / Docker (Laravel Sail) / Git & GitHub
- **Frontend:** React / Vite / JavaScript (ES6+) / HTML5 / CSS3
- **Backend:** Laravel / PHP 8.5
- **Database:** MySQL 8.4

## 💡 Key Takeaways & Approach

- **Iterative Prompt Engineering:** Rather than generating everything at once, I broke the development down into clear milestones (Base UI → Character Stage Animations → Backend API & Save/Publish Features) to maintain control over behavior and quality.
- **Translating Tone & UX into Prompts:** Specified child-friendly language (gentle, hiragana-focused Japanese text) and engaging visual pacing to match the target audience.
- **Testing & Refinement Loop:** Continuously tested the running application to identify UX friction (such as animation timing and layout clarity) and refined the output through targeted follow-up prompts.

## 🚀 Getting Started (Local Setup with Docker / Laravel Sail)

### 1. Clone the Repository

```bash
git clone git@github.com:O-Yukine/Magic_Pizza.git
cd Magic_Pizza
```

### 2. Start the Backend (Docker / Laravel Sail)

```bash
cd backend

# Set up environment variables
cp .env.example .env

# Install Composer dependencies (first time only)
docker run --rm \
    -u "(id -u):(id -g)" \
    -v "\$(pwd):/var/www/html" \
    -w /var/www/html \
    laravelsail/php85-composer:latest \
    composer install --ignore-platform-reqs

# Start Docker containers
./vendor/bin/sail up -d

# Generate application key and run database migrations
./vendor/bin/sail artisan key:generate
./vendor/bin/sail artisan migrate
```

### 3. Start the Frontend (React + Vite)

Open a new terminal window and run the following inside the `frontend` directory:

```bash
cd frontend

# Install npm packages
npm install

# Start the development server
npm run dev
```

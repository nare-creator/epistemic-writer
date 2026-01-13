# Epistemic Writer

A tool for perspectival writing and knowledge exploration powered by Claude AI.

## Features

- **Writer**: A distraction-free writing environment with auto-save to library
- **Lenses**: Analyze your writing through different epistemic perspectives using Claude AI
- **Library**: Store and export your documents as Markdown files
- **Keyboard Shortcuts**:
  - `Cmd/Ctrl+1`: Switch to Writer
  - `Cmd/Ctrl+2`: Switch to Lenses
  - `Cmd/Ctrl+3`: Switch to Library
- **Theme Toggle**: Dark/Light mode support

## Getting Started

### Prerequisites

- Node.js 18+ installed
- An Anthropic API key ([get one here](https://console.anthropic.com/))

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env.local` file and add your Anthropic API key:
   ```bash
   cp .env.local.example .env.local
   ```

   Then edit `.env.local` and add your key:
   ```
   ANTHROPIC_API_KEY=your_actual_api_key_here
   ```

4. Run the development server:
   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## How to Use

### Writer Tab
1. Type or paste your content
2. Click "Save to Library" to store your document

### Lenses Tab
1. Enter or paste content to analyze
2. Specify a perspective or lens (e.g., "critical thinking perspective", "identify assumptions", "ethical considerations")
3. Click "Analyze Through Lens" to get AI-powered perspectival analysis

### Library Tab
1. View all your saved documents
2. Click "Export MD" to download any document as a Markdown file

## Technology Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **AI**: Claude 3.5 Sonnet (via Anthropic SDK)
- **Icons**: Lucide React

## License

MIT

# Trip Planner

A modern web application that generates personalized travel itineraries using AI. Built with Next.js and powered by Hugging Face's Inference API.

## Features

- 🌍 **Smart Itinerary Generation**: AI-powered travel planning for any destination
- 📱 **Responsive Design**: Beautiful, modern UI that works on all devices
- ⚡ **Fast & Efficient**: Built with Next.js for optimal performance
- 🎯 **Personalized**: Custom itineraries based on location and duration

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Hugging Face account and API token

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd trip_planner
```

2. Install dependencies:
```bash
npm install
# or
yarn install
```

3. Set up environment variables:
```bash
cp .env.local.example .env.local
```

4. Get your Hugging Face API token:
   - Go to [Hugging Face Settings](https://huggingface.co/settings/tokens)
   - Create a new token
   - Copy the token and paste it in your `.env.local` file

5. Run the development server:
```bash
npm run dev
# or
yarn dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser

## Usage

1. Enter your desired destination (e.g., "Paris, France")
2. Select the number of days for your trip (1-30 days)
3. Click "Generate Itinerary"
4. View your personalized travel plan!

## API Endpoints

### POST /api/itinerary

Generates a travel itinerary based on location and duration.

**Request Body:**
```json
{
  "location": "Paris, France",
  "days": 5
}
```

**Response:**
```json
{
  "itinerary": "Your detailed travel itinerary..."
}
```

## Technology Stack

- **Frontend**: Next.js 14, React, TypeScript
- **Styling**: Tailwind CSS
- **AI**: Hugging Face Inference API
- **Deployment**: Vercel (recommended)

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `HUGGING_FACE_API_TOKEN` | Your Hugging Face API token | Yes |

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

MIT License - see LICENSE file for details

## Support

If you encounter any issues or have questions, please open an issue on GitHub.

"use client";

import { useState } from "react";
import { Wand2, Copy, Download, Sparkles, Film, Eye } from "lucide-react";

interface VeoPrompt {
  scene_description: string;
  cinematography: {
    shot_type: string;
    camera_movement: string;
    lighting: string;
    color_grading: string;
    depth_of_field: string;
  };
  characters: Array<{
    id: string;
    description: string;
    appearance: string;
    clothing: string;
    action: string;
  }>;
  environment: {
    location: string;
    time_of_day: string;
    weather: string;
    atmosphere: string;
  };
  motion: {
    primary_motion: string;
    speed: string;
    camera_motion: string;
  };
  style: {
    genre: string;
    mood: string;
    references: string[];
  };
  technical: {
    aspect_ratio: string;
    duration: string;
    resolution: string;
  };
}

export default function Home() {
  const [input, setInput] = useState("");
  const [generatedPrompt, setGeneratedPrompt] = useState<VeoPrompt | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const generatePrompt = () => {
    setIsGenerating(true);

    setTimeout(() => {
      const ideas = input.toLowerCase();

      // Extract key concepts
      const hasCharacter = ideas.match(/person|man|woman|character|hero|protagonist|girl|boy|actor/);
      const hasAction = ideas.match(/run|walk|fight|dance|jump|fly|move|chase|escape/);
      const hasLocation = ideas.match(/city|forest|beach|mountain|space|room|street|building|desert|ocean/);
      const hasMood = ideas.match(/dark|bright|sad|happy|tense|peaceful|dramatic|intense|calm|mysterious/);
      const hasTime = ideas.match(/night|day|sunset|sunrise|morning|evening|dawn|dusk/);

      // Intelligent prompt generation
      const shotTypes = ["wide shot", "medium shot", "close-up", "extreme close-up", "over-the-shoulder", "dutch angle", "bird's eye view"];
      const cameraMovements = ["smooth dolly", "tracking shot", "crane shot", "handheld", "steadicam glide", "orbital rotation", "slow push-in"];
      const lightingStyles = ["cinematic rim lighting", "high-contrast dramatic", "soft natural light", "volumetric god rays", "neon-lit", "golden hour", "chiaroscuro"];
      const colorGrades = ["teal and orange", "desaturated thriller", "warm nostalgic", "cold futuristic", "vibrant fantasy", "noir black contrast"];

      const prompt: VeoPrompt = {
        scene_description: input.slice(0, 200) || "A cinematic scene unfolds with professional composition and storytelling",
        cinematography: {
          shot_type: shotTypes[Math.floor(Math.random() * shotTypes.length)],
          camera_movement: hasAction ? "dynamic tracking shot" : cameraMovements[Math.floor(Math.random() * cameraMovements.length)],
          lighting: hasMood && ideas.includes("dark") ? "low-key dramatic lighting with shadows" : lightingStyles[Math.floor(Math.random() * lightingStyles.length)],
          color_grading: colorGrades[Math.floor(Math.random() * colorGrades.length)],
          depth_of_field: "shallow depth of field with bokeh background"
        },
        characters: hasCharacter ? [
          {
            id: "character_001",
            description: "Protagonist with distinctive features",
            appearance: "mid-30s, athletic build, expressive face",
            clothing: "modern cinematic wardrobe with attention to detail",
            action: hasAction ? input.match(/run|walk|fight|dance|jump|fly|move|chase|escape/)?.[0] || "purposeful movement" : "contemplative stillness"
          }
        ] : [],
        environment: {
          location: hasLocation ? ideas.match(/city|forest|beach|mountain|space|room|street|building|desert|ocean/)?.[0] || "cinematic location" : "professional studio environment",
          time_of_day: hasTime ? ideas.match(/night|day|sunset|sunrise|morning|evening|dawn|dusk/)?.[0] || "golden hour" : "golden hour",
          weather: "atmospheric with volumetric effects",
          atmosphere: hasMood ? ideas.match(/dark|bright|sad|happy|tense|peaceful|dramatic|intense|calm|mysterious/)?.[0] || "cinematic" : "cinematic and immersive"
        },
        motion: {
          primary_motion: hasAction ? "dynamic character movement with fluid choreography" : "subtle environmental motion and character micro-expressions",
          speed: hasAction && ideas.includes("fast") ? "high-speed dynamic" : "controlled cinematic pace",
          camera_motion: "professional-grade smooth motion with intentional framing"
        },
        style: {
          genre: ideas.includes("sci-fi") ? "science fiction" :
                 ideas.includes("horror") ? "psychological thriller" :
                 ideas.includes("romance") ? "romantic drama" : "cinematic drama",
          mood: hasMood ? ideas.match(/dark|bright|sad|happy|tense|peaceful|dramatic|intense|calm|mysterious/)?.[0] || "dramatic" : "emotionally resonant",
          references: [
            "Roger Deakins cinematography",
            "Emmanuel Lubezki lighting",
            "Hoyte van Hoytema composition"
          ]
        },
        technical: {
          aspect_ratio: "2.39:1 anamorphic widescreen",
          duration: "5-8 seconds",
          resolution: "4K high-fidelity"
        }
      };

      setGeneratedPrompt(prompt);
      setIsGenerating(false);
    }, 1500);
  };

  const copyToClipboard = () => {
    if (generatedPrompt) {
      navigator.clipboard.writeText(JSON.stringify(generatedPrompt, null, 2));
    }
  };

  const downloadJSON = () => {
    if (generatedPrompt) {
      const blob = new Blob([JSON.stringify(generatedPrompt, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "veo-3.1-prompt.json";
      a.click();
    }
  };

  return (
    <main className="min-h-screen p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-4">
            <Film className="w-12 h-12 text-purple-400 mr-3" />
            <h1 className="text-5xl font-bold gradient-text">Veo 3.1 Cinematic Brain</h1>
          </div>
          <p className="text-xl text-purple-200">Transform messy ideas into professional structured JSON prompts for high-budget cinematography</p>
          <div className="flex items-center justify-center gap-2 mt-4 text-sm text-purple-300">
            <Sparkles className="w-4 h-4" />
            <span>AI-Powered • Consistent Characters • Professional Cinematography</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Input Section */}
          <div className="glass-effect rounded-2xl p-8">
            <div className="flex items-center mb-4">
              <Eye className="w-6 h-6 text-purple-400 mr-2" />
              <h2 className="text-2xl font-semibold text-purple-100">Your Unorganized Ideas</h2>
            </div>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Just dump your raw ideas here... e.g., 'hero running through neon city at night, rain, dramatic, cyberpunk vibes, close up face, breathing heavy, purple and blue lights'"
              className="w-full h-80 bg-slate-900/50 border border-purple-500/30 rounded-xl p-4 text-white placeholder-purple-300/50 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 resize-none"
            />

            <button
              onClick={generatePrompt}
              disabled={!input.trim() || isGenerating}
              className={`w-full mt-6 py-4 rounded-xl font-semibold text-lg flex items-center justify-center gap-3 transition-all ${
                !input.trim() || isGenerating
                  ? "bg-slate-700 text-slate-400 cursor-not-allowed"
                  : "bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:from-purple-700 hover:to-pink-700 pulse-glow"
              }`}
            >
              <Wand2 className={`w-6 h-6 ${isGenerating ? "animate-spin" : ""}`} />
              {isGenerating ? "Structuring Your Vision..." : "Generate Cinematic Prompt"}
            </button>
          </div>

          {/* Output Section */}
          <div className="glass-effect rounded-2xl p-8">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center">
                <Sparkles className="w-6 h-6 text-purple-400 mr-2" />
                <h2 className="text-2xl font-semibold text-purple-100">Structured JSON Output</h2>
              </div>
              {generatedPrompt && (
                <div className="flex gap-2">
                  <button
                    onClick={copyToClipboard}
                    className="p-2 bg-purple-600 hover:bg-purple-700 rounded-lg transition-colors"
                    title="Copy to clipboard"
                  >
                    <Copy className="w-5 h-5" />
                  </button>
                  <button
                    onClick={downloadJSON}
                    className="p-2 bg-pink-600 hover:bg-pink-700 rounded-lg transition-colors"
                    title="Download JSON"
                  >
                    <Download className="w-5 h-5" />
                  </button>
                </div>
              )}
            </div>

            {generatedPrompt ? (
              <pre className="w-full h-80 bg-slate-900/50 border border-purple-500/30 rounded-xl p-4 text-purple-100 text-sm overflow-auto custom-scrollbar">
                {JSON.stringify(generatedPrompt, null, 2)}
              </pre>
            ) : (
              <div className="w-full h-80 bg-slate-900/50 border border-purple-500/30 border-dashed rounded-xl flex items-center justify-center text-purple-300/50">
                <div className="text-center">
                  <Film className="w-16 h-16 mx-auto mb-4 opacity-30" />
                  <p>Your structured prompt will appear here</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          <div className="glass-effect rounded-xl p-6 text-center">
            <div className="w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <Film className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-semibold mb-2 text-purple-100">Professional Cinematography</h3>
            <p className="text-purple-300 text-sm">High-budget shot composition, lighting, and camera movement specifications</p>
          </div>

          <div className="glass-effect rounded-xl p-6 text-center">
            <div className="w-12 h-12 bg-pink-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <Sparkles className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-semibold mb-2 text-purple-100">Consistent Characters</h3>
            <p className="text-purple-300 text-sm">Detailed character descriptions for maintaining visual consistency across scenes</p>
          </div>

          <div className="glass-effect rounded-xl p-6 text-center">
            <div className="w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <Wand2 className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-semibold mb-2 text-purple-100">AI Brain Processing</h3>
            <p className="text-purple-300 text-sm">Transforms chaos into structure with intelligent parsing and organization</p>
          </div>
        </div>
      </div>
    </main>
  );
}

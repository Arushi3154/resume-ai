import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-slate-50">
      <h1 className="text-5xl font-bold mb-4">ResumeAI</h1>

      <p className="text-gray-600 text-lg mb-8">
        AI-powered resume reviews in under 30 seconds.
      </p>

      <Button size="lg">Get Started</Button>
    </main>
  );
}
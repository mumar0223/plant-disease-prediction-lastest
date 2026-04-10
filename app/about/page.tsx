export default function About() {
  return (
    <div className="py-20 px-8 max-w-3xl mx-auto flex-1">
      <div className="text-center mb-12">
        <h1 className="font-[var(--font-serif)] text-4xl md:text-5xl font-bold text-[var(--ink)] mb-4">About AgroVision</h1>
        <p className="text-[17px] text-[var(--ink2)] font-light">Empowering agriculture through AI.</p>
      </div>

      <div className="bg-[var(--card)] border border-[var(--border)] rounded-[var(--radius)] p-8 shadow-[var(--shadow)] mb-10">
        <h2 className="font-[var(--font-serif)] text-2xl font-semibold mb-4 text-[var(--ink)]">Our Mission</h2>
        <p className="text-[15px] leading-relaxed text-[var(--ink2)] mb-0">
          Plant diseases cause significant yield losses annually, particularly affecting smallholder farmers who lack immediate access to agricultural experts. AgroVision bridges this gap by providing instant, AI-driven diagnostics using just a smartphone camera.
        </p>
      </div>

      <div className="bg-[var(--card)] border border-[var(--border)] rounded-[var(--radius)] p-8 shadow-[var(--shadow)]">
        <h2 className="font-[var(--font-serif)] text-2xl font-semibold mb-4 text-[var(--ink)]">The Technology</h2>
        <p className="text-[15px] leading-relaxed text-[var(--ink2)] mb-4">
          Our core engine is a Convolutional Neural Network (CNN) trained on over 35,000 expertly curated images of plant leaves—both healthy and diseased. 
        </p>
        <p className="text-[15px] leading-relaxed text-[var(--ink2)] mb-0">
          By leveraging state-of-the-art Deep Learning combined with Large Language Models (Gemini & OpenRouter), we provide not only classification but contextual, actionable advice specifically tailored to the detected pathogen.
        </p>
      </div>
    </div>
  );
}

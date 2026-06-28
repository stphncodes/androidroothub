import type { GuideStep } from "@/types";
import { CodeBlock } from "@/components/shared/code-block";
import { Reveal } from "@/components/motion/reveal";

export function StepList({ steps }: { steps: GuideStep[] }) {
  return (
    <ol className="relative space-y-5 border-l border-border/70 pl-0">
      {steps.map((step, i) => (
        <Reveal as="li" key={step.title} delay={i * 0.04} className="relative pl-8">
          <span className="absolute -left-[13px] top-0 flex size-6 items-center justify-center rounded-full border border-primary/40 bg-background text-xs font-bold text-primary glow-primary">
            {i + 1}
          </span>
          <div className="glass card-hover rounded-2xl p-5 hover:border-primary/30">
            <h4 className="font-semibold tracking-tight">{step.title}</h4>
            <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">
              {step.description}
            </p>
            {step.command ? (
              <CodeBlock code={step.command} className="mt-3.5" />
            ) : null}
            {step.note ? (
              <p className="mt-3 text-xs text-warning/90">⚠ {step.note}</p>
            ) : null}
          </div>
        </Reveal>
      ))}
    </ol>
  );
}

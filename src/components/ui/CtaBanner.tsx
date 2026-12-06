import { LinkButton } from "./LinkButton";

export function CtaBanner({
  title = "Let’s Build Your Business Technology Infrastructure.",
  label = "Request a Business Quote",
  href = "/request-quote",
}: { title?: string; label?: string; href?: string }) {
  return (
    <section className="mx-auto mt-20 max-w-[1200px] px-5">
      <div className="rounded-[36px] bg-[linear-gradient(130deg,#0a1a4a,#1d4ed8_62%,#e11d2e_140%)] px-6 py-16 text-center text-white">
        <h2 className="mx-auto mb-7 max-w-3xl text-[clamp(28px,4.4vw,52px)]">{title}</h2>
        <LinkButton href={href} variant="white">{label}</LinkButton>
      </div>
    </section>
  );
}

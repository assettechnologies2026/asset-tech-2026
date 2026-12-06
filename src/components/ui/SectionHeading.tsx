export function SectionHeading({
  title, text, as: Tag = "h2",
}: { title: string; text?: string; as?: "h1" | "h2" }) {
  return (
    <div className="mb-8 max-w-2xl">
      <Tag className="text-3xl sm:text-4xl lg:text-5xl">{title}</Tag>
      {text && <p className="mt-3 text-mu">{text}</p>}
    </div>
  );
}

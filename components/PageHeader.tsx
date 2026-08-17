export function PageHeader({
  eyebrow,
  title,
  description,
  imageSrc,
  imageAlt,
  bgImage,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  imageSrc?: string;
  imageAlt?: string;
  bgImage?: string;
}) {
  return (
    <section className="relative bg-paper pt-32 pb-20 px-4 sm:px-6 md:px-10 overflow-hidden border-b border-line">
      {bgImage ? (
        <>
          <div
            className="absolute inset-0 bg-cover bg-center opacity-5"
            style={{ backgroundImage: `url(${bgImage})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-paper/80 via-paper/90 to-paper" />
        </>
      ) : (
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_top_right,_rgba(5,150,105,0.08),_transparent_50%)]" />
      )}

      <div
        className={`relative max-w-7xl mx-auto ${
          imageSrc ? "grid md:grid-cols-2 gap-12 lg:gap-16 items-center" : "max-w-4xl"
        }`}
      >
        <div>
          <p className="font-mono text-[11px] sm:text-xs tracking-[0.25em] uppercase text-brand-emerald font-semibold mb-6">
            {eyebrow}
          </p>
          
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-semibold text-brand-charcoal mb-6 tracking-tight">
            {title}
          </h1>
          
          {description && (
            <p className="text-lg md:text-xl text-mist leading-relaxed font-light max-w-lg">
              {description}
            </p>
          )}
        </div>

        {imageSrc && (
          <div className="relative rounded-xl overflow-hidden border border-line shadow-2xl shadow-brand-charcoal/10 transform md:-rotate-2 hover:rotate-0 transition-transform duration-500 max-w-2xl ml-auto bg-zinc-900">
            <img 
              src={imageSrc} 
              alt={imageAlt || title} 
              className="w-full h-auto object-cover" 
            />
            <div className="absolute inset-0 border border-black/10 rounded-xl pointer-events-none" />
          </div>
        )}
      </div>
    </section>
  );
}
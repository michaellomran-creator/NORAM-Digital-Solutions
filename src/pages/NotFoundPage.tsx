import { SeoHead } from '@/components/SeoHead';
import { MagneticButton } from '@/components/MagneticButton';

export function NotFoundPage() {
  return (
    <>
      <SeoHead
        title="Page Not Found"
        description="The page you requested could not be found on NORAM DIGITAL SOLUTIONS."
        path="/404"
      />

      <section className="relative flex min-h-[75vh] items-center justify-center px-5 pt-28 pb-20 sm:px-8">
        <div className="max-w-xl text-center">
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#5BC0DE]">
            Error // 404
          </span>
          <h1 className="mt-4 font-display text-4xl font-bold tracking-[-0.03em] text-[#F4D6B0] sm:text-5xl">
            Page Not Found
          </h1>
          <p className="mt-4 text-base text-[#F4D6B0]/80">
            The page you are looking for may have moved or does not exist.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <MagneticButton to="/" variant="primary" size="md">
              Return Home
            </MagneticButton>
            <MagneticButton to="/services" variant="secondary" size="md">
              Explore Services
            </MagneticButton>
          </div>
        </div>
      </section>
    </>
  );
}

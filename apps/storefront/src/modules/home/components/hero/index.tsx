import LocalizedClientLink from "@modules/common/components/localized-client-link";

const Hero = () => {
  return (
    <div className="w-full bg-paper">
      <div className="content-container grid grid-cols-1 small:grid-cols-[1.05fr_0.95fr] gap-7 small:gap-14 items-center py-12 xsmall:py-16 small:py-24">
        <div className="flex flex-col gap-5">
          <div className="text-brandred font-bold uppercase tracking-[0.12em] text-xs">
            Vienna · Custom Garage
          </div>
          <h1 className="picaro-heading text-[32px] leading-[1.03] xsmall:text-[40px] small:text-[60px]">
            Parts. Bikes.
            <br />
            Paperwork. Sorted.
          </h1>
          <p className="text-[16px] xsmall:text-[17px] small:text-[19px] leading-relaxed max-w-[540px] text-ink/80">
            Picaro Works is a small Vienna outfit that hunts down rare parts,
            sources classic bikes from Japan and Europe, and coordinates
            everything they need for Austrian roads — registration included.
          </p>
          <div className="flex flex-col xsmall:flex-row gap-3 xsmall:gap-4 flex-wrap mt-2">
            <LocalizedClientLink
              href="/store"
              className="picaro-btn picaro-btn-primary w-full xsmall:w-auto text-center"
            >
              Browse Spare Parts →
            </LocalizedClientLink>
            <LocalizedClientLink
              href="/import-a-bike"
              className="picaro-btn picaro-btn-outline w-full xsmall:w-auto text-center"
            >
              Request a Bike Import →
            </LocalizedClientLink>
          </div>
        </div>
        <div className="picaro-frame">
          <img
            src="/hero-illustration.jpg"
            alt="Illustrated cafe racer rider"
            className="block w-full h-auto"
          />
        </div>
      </div>
    </div>
  );
};

export default Hero;

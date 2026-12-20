import { ReactNode } from "react";

const SectionDescription = ({ children }: { children: ReactNode }) => {
  return (
    <p className="text-base leading-relaxed text-yellowishWhite sm:max-w-[24rem] sm:text-[18px] sm:leading-normal md:max-w-[26rem] lg:max-w-[36rem]">
      {children}
    </p>
  );
};

export default SectionDescription;

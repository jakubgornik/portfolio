import LinkedIn from "@/app/components/svg/LinkedinIcon";
import GitHub from "@/app/components/svg/GithubIcon";

export const SocialLinks = () => {
  return (
    <div className="relative z-20 hidden sm:block">
      <GitHub />
      <LinkedIn />
      <div className="fixed bottom-0 left-8 h-[45px] w-[1px] bg-lightGray"></div>
    </div>
  );
};

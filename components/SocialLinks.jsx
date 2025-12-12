import {
  FacebookIcon,
  GithubIcon,
  InstagramIcon,
  TwitterIcon,
} from "lucide-react";
import Link from "next/link";

const SocialLinks = ({ additionalClasses }) => {
  const iconClasses = "cursor-pointer hover:text-gray-500";

  const socialLinks = {
    facebook: "https://www.facebook.com/profile.php?id=100017192357822",
    instagram: "https://www.instagram.com/naseem_khan005",
    linkedin: "https://www.linkedin.com/in/naseemkhann/",
    github: "https://github.com/naseemkhandev",
    twitter: "https://naseemkhan.vercel.app/",
  };

  return (
    <div className="flex items-center gap-3 text-xl">
      <Link href={socialLinks?.facebook} target="_blank">
        <FacebookIcon className={`${iconClasses} ${additionalClasses}`} />
      </Link>
      <Link href={socialLinks?.instagram} target="_blank">
        <InstagramIcon className={`${iconClasses} ${additionalClasses}`} />
      </Link>
      <Link href={socialLinks?.twitter} target="_blank">
        <TwitterIcon className={`${iconClasses} ${additionalClasses}`} />
      </Link>
      <Link href={socialLinks?.github} target="_blank">
        <GithubIcon className={`${iconClasses} ${additionalClasses}`} />
      </Link>
    </div>
  );
};

export default SocialLinks;

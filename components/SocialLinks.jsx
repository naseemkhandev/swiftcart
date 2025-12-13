import {
  GithubIcon,
  InstagramIcon,
  LinkedinIcon,
  TwitterIcon,
} from "lucide-react";
import Link from "next/link";

const SocialLinks = () => {
  const socialLinks = {
    facebook: "https://www.facebook.com/profile.php?id=100017192357822",
    instagram: "https://www.instagram.com/naseem_khan005",
    linkedin: "https://www.linkedin.com/in/naseemkhann/",
    github: "https://github.com/naseemkhandev",
    twitter: "https://x.com/naseemkhandev",
  };

  return (
    <div className="flex items-center gap-3 text-xl">
      <Link
        href={socialLinks?.github}
        target="_blank"
        className="size-9 flex items-center justify-center border rounded-full p-2 hover:bg-emerald-50 hover:border-emerald-600 hover:text-emerald-600"
      >
        <GithubIcon className="size-6" />
      </Link>
      <Link
        href={socialLinks?.linkedin}
        target="_blank"
        className="size-9 flex items-center justify-center border rounded-full p-2 hover:bg-emerald-50 hover:border-emerald-600 hover:text-emerald-600"
      >
        <LinkedinIcon className="size-6" />
      </Link>
      <Link
        href={socialLinks?.instagram}
        target="_blank"
        className="size-9 flex items-center justify-center border rounded-full p-2 hover:bg-emerald-50 hover:border-emerald-600 hover:text-emerald-600"
      >
        <InstagramIcon className="size-6" />
      </Link>
      <Link
        href={socialLinks?.twitter}
        target="_blank"
        className="size-9 flex items-center justify-center border rounded-full p-2 hover:bg-emerald-50 hover:border-emerald-600 hover:text-emerald-600"
      >
        <TwitterIcon className="size-6" />
      </Link>
    </div>
  );
};

export default SocialLinks;

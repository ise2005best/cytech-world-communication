import Image from "next/image";
import Link from "next/link";
import { FaInstagram, FaYoutube } from "react-icons/fa";
import { stegaClean } from "next-sanity";
import type { SETTINGS_QUERY_RESULT } from "@/sanity/types";

const socialIcons = {
  instagram: FaInstagram,
  youtube: FaYoutube,
};

const Footer = ({ settings }: { settings: SETTINGS_QUERY_RESULT }) => {
  return (
    <div>
      <div className="bg-[#141414] flex flex-row md:gap-10 gap-4 px-2 py-10 md:px-8">
        <div className="flex w-1/2 flex-col gap-5 border-r border-dashed border-[#474747] md:px-8 px-4 md:w-2/5">
          <Image
            src="/logos/WHITE_LOGO.png"
            alt="Logo"
            width={853}
            height={466}
            loading="eager"
            className="h-20 w-auto xl:h-64 lg:h-56 md:h-44 mix-blend-overlay"
          />
          <div className="flex flex-col gap-2 mt-6">
            <p className="font-tertiary capitalize text-sm font-light text-[#474747]">
              © {new Date().getFullYear()} {settings?.copyrightHolder},
            </p>
            <p className="font-tertiary capitalize text-sm font-light text-[#474747]">
              All Rights Reserved.
            </p>
          </div>

          <div className="mt-auto flex flex-row gap-5 pt-8">
            {settings?.socialLinks?.map((link) => {
              const Icon = socialIcons[stegaClean(link.platform)];
              return (
                <a
                  key={link._key}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={stegaClean(link.platform)}
                >
                  <Icon
                    className="text-[#474747] transition duration-300"
                    size={24}
                  />
                </a>
              );
            })}
          </div>
        </div>
        <div className="flex w-1/2 md:flex-row flex-col gap-6 text-[#474747] md:w-3/5 xl:gap-16 md:gap-6">
          <div className="flex flex-col gap-3">
            <Link
              href="/"
              className="font-secondary font-medium uppercase text-sm transition duration-300 hover:text-white"
            >
              Home
            </Link>
            <Link
              href="/portfolio"
              className="font-secondary font-medium uppercase text-sm transition duration-300 hover:text-white"
            >
              Portfolio
            </Link>
          </div>
          <div className="flex flex-col gap-3">
            <Link
              href="/about-us"
              className="font-secondary font-medium uppercase text-sm transition duration-300 hover:text-white"
            >
              About
            </Link>
            <Link
              href="/services"
              className="font-secondary font-medium uppercase text-sm transition duration-300 hover:text-white"
            >
              Services
            </Link>
            <Link
              href="/book-us"
              className="font-secondary font-medium uppercase text-sm transition duration-300 hover:text-white"
            >
              Book Us
            </Link>
          </div>
          <div className="flex flex-col gap-3">
            <p className="font-secondary font-medium uppercase text-sm ">
              Contact Us
            </p>
            {settings?.phone && (
              <Link
                href={`tel:${stegaClean(settings.phone)}`}
                className="font-secondary font-medium uppercase text-sm transition duration-300 hover:text-white"
              >
                {settings.phone}
              </Link>
            )}
            {settings?.email && (
              <Link
                href={`mailto:${settings.email}`}
                className="font-secondary font-medium uppercase text-sm transition duration-300 hover:text-white"
              >
                {settings.email}
              </Link>
            )}
          </div>
           <div className="flex flex-col gap-3">
            <p className="font-secondary font-medium uppercase text-sm ">
             Main Office
            </p>
            <p
              className="font-secondary font-medium uppercase xl:max-w-5/6 text-sm "
            >
              {settings?.address?.display}
            </p>
           
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;

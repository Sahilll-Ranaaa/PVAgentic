import Image from "next/image";
import Link from "next/link";
import { Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="pt-14 md:pt-16 pb-6 md:pb-8 bg-[#FFFFFF] border-t border-[#E5E5E5] text-[#555E70]">
      <div className="wrap">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.8fr_1.15fr_1.15fr_1fr] gap-12 lg:gap-16 items-start">
          {/* Brand Info */}
          <div className="max-w-[380px] sm:col-span-2 lg:col-span-1">
            <Link href="#top" className="inline-flex items-center">
              <Image
                src="/pv-logo.png"
                alt="PVAdvisory"
                width={52}
                height={42}
                className="h-[42px] w-auto object-contain"
                unoptimized
              />
            </Link>

            <p className="mt-4 text-[14.5px] leading-[1.6] text-[#555E70]">
              Software, AI and automation built around the way your business works.
            </p>

            <div className="flex flex-col gap-3.5 mt-6">
              <a
                href="mailto:info@pvadvisory.in"
                className="inline-flex items-start gap-3 text-[14.5px] text-[#4B5364] hover:text-[#8A2332] transition-colors group"
              >
                <Mail className="w-[18px] h-[18px] text-[#8A2332] shrink-0 mt-0.5" />
                <div>
                  <b className="block font-semibold text-[13.5px] text-[#1C1A19] leading-tight mb-0.5">
                    Talk to us
                  </b>
                  <span className="text-[13.5px] text-[#5E6778] group-hover:text-[#8A2332] group-hover:underline transition-colors">
                    info@pvadvisory.in
                  </span>
                </div>
              </a>

              <a
                href="mailto:careers@pvadvisory.in"
                className="inline-flex items-start gap-3 text-[14.5px] text-[#4B5364] hover:text-[#8A2332] transition-colors group"
              >
                <Mail className="w-[18px] h-[18px] text-[#8A2332] shrink-0 mt-0.5" />
                <div>
                  <b className="block font-semibold text-[13.5px] text-[#1C1A19] leading-tight mb-0.5">
                    Careers
                  </b>
                  <span className="text-[13.5px] text-[#5E6778] group-hover:text-[#8A2332] group-hover:underline transition-colors">
                    careers@pvadvisory.in
                  </span>
                </div>
              </a>
            </div>
          </div>

          {/* Products Column */}
          <div>
            <h4 className="text-[13px] font-bold tracking-[0.05em] uppercase text-[#1C1A19] mb-5">
              Products
            </h4>
            <ul className="flex flex-col gap-2.5 p-0 m-0 list-none text-[14.5px]">
              <li>
                <Link
                  href="/pay-ally"
                  className="text-[#555E70] hover:text-[#8A2332] hover:underline transition-colors"
                >
                  Pay-Ally
                </Link>
              </li>
              <li>
                <Link
                  href="/expense"
                  className="text-[#555E70] hover:text-[#8A2332] hover:underline transition-colors"
                >
                  Expense
                </Link>
              </li>
              <li>
                <Link
                  href="/comp-ally"
                  className="text-[#555E70] hover:text-[#8A2332] hover:underline transition-colors"
                >
                  Comp-Ally
                </Link>
              </li>
              <li>
                <Link
                  href="/ap-automation"
                  className="text-[#555E70] hover:text-[#8A2332] hover:underline transition-colors"
                >
                  AP automation
                </Link>
              </li>
              <li>
                <Link
                  href="/fam-ally"
                  className="text-[#555E70] hover:text-[#8A2332] hover:underline transition-colors"
                >
                  Fam-Ally
                </Link>
              </li>
              <li>
                <Link
                  href="/task"
                  className="text-[#555E70] hover:text-[#8A2332] hover:underline transition-colors"
                >
                  Task
                </Link>
              </li>
              <li>
                <Link
                  href="/crm"
                  className="text-[#555E70] hover:text-[#8A2332] hover:underline transition-colors"
                >
                  CRM
                </Link>
              </li>
              <li>
                <Link
                  href="/vendor-portal"
                  className="text-[#555E70] hover:text-[#8A2332] hover:underline transition-colors"
                >
                  Vendor portal
                </Link>
              </li>
            </ul>
          </div>

          {/* Solutions Column */}
          <div>
            <h4 className="text-[13px] font-bold tracking-[0.05em] uppercase text-[#1C1A19] mb-5">
              Solutions
            </h4>
            <ul className="flex flex-col gap-2.5 p-0 m-0 list-none text-[14.5px]">
              <li>
                <Link
                  href="/#ai-automation"
                  className="text-[#555E70] hover:text-[#8A2332] hover:underline transition-colors"
                >
                  AI &amp; Automation
                </Link>
              </li>
              <li>
                <Link
                  href="/#custom-technology"
                  className="text-[#555E70] hover:text-[#8A2332] hover:underline transition-colors"
                >
                  Custom Solutions
                </Link>
              </li>
              <li>
                <Link
                  href="/case-studies"
                  className="text-[#555E70] hover:text-[#8A2332] hover:underline transition-colors"
                >
                  Case Studies
                </Link>
              </li>
            </ul>
          </div>

          {/* Company Column */}
          <div>
            <h4 className="text-[13px] font-bold tracking-[0.05em] uppercase text-[#1C1A19] mb-5">
              Company
            </h4>
            <ul className="flex flex-col gap-2.5 p-0 m-0 list-none text-[14.5px]">
              <li>
                <Link
                  href="/about"
                  className="text-[#555E70] hover:text-[#8A2332] hover:underline transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/#implementation"
                  className="text-[#555E70] hover:text-[#8A2332] hover:underline transition-colors"
                >
                  Implementation
                </Link>
              </li>
              <li>
                <a
                  href="https://thepvhub.com/career/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#555E70] hover:text-[#8A2332] hover:underline transition-colors"
                >
                  Careers
                </a>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-[#555E70] hover:text-[#8A2332] hover:underline transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 border-t border-[#E5E5E5] mt-10 md:mt-12 pt-5 text-[13.5px] text-[#6C7689]">
          <span>
            © 2026 PVAdvisory · Panchavaktra Advisory LLP. All rights reserved.
          </span>
          <div className="flex gap-6 flex-wrap">
            <a
              href="https://thepvhub.com/privacy-policy/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#8A2332] hover:underline transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="https://thepvhub.com/terms-conditions/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#8A2332] hover:underline transition-colors"
            >
              Terms &amp; Conditions
            </a>
            <a
              href="https://thepvhub.com/refund-policy/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#8A2332] hover:underline transition-colors"
            >
              Refund Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

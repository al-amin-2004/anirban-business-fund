"use client";

import { FC, ReactNode, useState } from "react";
import { Button } from "@/components/ui/button";
import { Option, Select } from "@/app/_components/ui/Select";
import { notifications, securityPrivacy } from "@/constants/setting";
import { cn } from "cn";
import Link from "next/link";
import PagesTitle from "@/app/_components/ui/PagesTitle";
import {
  Settings,
  Bell,
  Palette,
  Languages,
  Download,
  UserRoundX,
  ChevronRight,
  Sun,
  Moon,
  Monitor,
  Shield,
  ArrowUpRight,
  LucideProps,
} from "lucide-react";

type Theme = "light" | "dark" | "system";
type Language = "en" | "bn";

const Page = () => {
  const [theme, setTheme] = useState<Theme>("dark");
  const [language, setLanguage] = useState<Language>("en");

  const handleDownload = async () => {
    alert("Data export feature will be available soon.");
  };

  return (
    <div className="space-y-4 pb-4">
      {/* Page heading */}
      <PagesTitle
        title="Settings"
        description="Manage your account preferences and security settings."
      />

      <div className="grid gap-4 xl:grid-cols-5">
        {/* Security & Privacy */}
        <SectionComponent
          headTitle="Security & Privacy"
          headDescription="Keep your account safe and secure"
          headIcon={Shield}
          className="xl:col-span-3"
        >
          {securityPrivacy.map((item) => {
            const ItemIcon = item.icon;

            return (
              <div
                key={item.title}
                className="flex flex-wrap items-center gap-2 sm:gap-3 border-t py-3"
              >
                <div className="flex p-2 md:p-2.5 items-center justify-center rounded-full bg-emerald-50 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-400">
                  <ItemIcon size={20} />
                </div>

                <div className="flex-1">
                  <h3 className="text-sm font-semibold">{item.title}</h3>
                  <p className="mt-0.5 text-xs text-muted-foreground sm:text-sm">
                    {item.description}
                  </p>
                </div>

                <Button variant="outline">
                  <Link
                    href={item.href || "#"}
                    className="flex items-center gap-2 text-xs font-semibold sm:text-sm"
                  >
                    <p className="hidden sm:block">{item.action}</p>
                    <ArrowUpRight className="sm:hidden" />
                    <ChevronRight className="hidden sm:block" />
                  </Link>
                </Button>
              </div>
            );
          })}
        </SectionComponent>

        {/* Preferences */}
        <SectionComponent
          headTitle="Preferences"
          headDescription="Customize your experience"
          headIcon={Palette}
          className="xl:col-span-2"
        >
          {/* Appearance */}
          <div className="flex flex-wrap items-center gap-2 sm:gap-3 py-2.5 md:py-4 border-t">
            <div className="flex p-2 md:p-2.5 items-center justify-center rounded-full bg-emerald-50 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-400">
              <Palette size={20} />
            </div>

            <div className="flex-1">
              <h3 className="text-sm font-semibold">Appearance</h3>
              <p className="text-xs text-muted-foreground">
                Switch between light and dark mode.
              </p>
            </div>

            <div className="flex flex-wrap gap-1 rounded-xl bg-muted p-1">
              {[
                { value: "light", label: "Light", icon: Sun },
                { value: "dark", label: "Dark", icon: Moon },
                { value: "system", label: "System", icon: Monitor },
              ].map((option) => {
                const Icon = option.icon;

                return (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => setTheme(option.value as Theme)}
                    className={`flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-medium transition ${
                      theme === option.value
                        ? "bg-emerald-800 text-white shadow-sm"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <Icon size={14} />
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Language */}
          <div className="flex flex-wrap items-center gap-2 sm:gap-3 py-2.5 md:py-4 border-t">
            <div className="flex p-2.5 justify-center rounded-full bg-emerald-50 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-400">
              <Languages size={20} />
            </div>

            <div className="flex-1">
              <h3 className="text-sm font-semibold">Language</h3>
              <p className="text-xs text-muted-foreground">
                Choose your preferred language.
              </p>
            </div>

            <Select
              value={language}
              onChange={(e) => setLanguage(e.target.value as Language)}
              className="w-auto"
            >
              <Option value="en">English</Option>
              <Option value="bn">বাংলা</Option>
            </Select>
          </div>
        </SectionComponent>

        {/* Notifications */}
        <SectionComponent
          headTitle="Notifications"
          headDescription="Manage your notification preferences"
          headIcon={Bell}
          className="xl:col-span-5"
        >
          {notifications.map((item) => {
            const ItemIcon = item.icon;

            return (
              <div
                key={item.title}
                className="flex flex-wrap items-center gap-2 sm:gap-3 border-t py-3"
              >
                <div className="flex p-2 md:p-2.5 items-center justify-center rounded-full bg-emerald-50 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-400">
                  <ItemIcon size={20} />
                </div>

                <div className="flex-1">
                  <h3 className="text-sm font-semibold">{item.title}</h3>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {item.description}
                  </p>
                </div>

                <Button variant="outline">
                  <Link
                    href={item.href || "#"}
                    className="flex items-center gap-2 text-xs font-semibold sm:text-sm"
                  >
                    <p className="hidden sm:block">{item.action}</p>
                    <ArrowUpRight className="sm:hidden" />
                    <ChevronRight className="hidden sm:flex" />
                  </Link>
                </Button>
              </div>
            );
          })}
        </SectionComponent>

        {/* Account Management */}
        <SectionComponent
          headTitle="Account Management"
          headDescription="Manage your account lifecycle."
          headIcon={Settings}
          className="xl:col-span-5"
        >
          {/* Download */}
          <div className="flex flex-wrap items-center gap-3 border-t py-3">
            <div className="hidden sm:flex p-2.5 items-center justify-center rounded-full bg-emerald-50 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-400">
              <Download size={20} />
            </div>

            <div className="flex-1">
              <h3 className="text-sm font-semibold">Download My Data</h3>
              <p className="text-xs text-muted-foreground">
                Export your account information.
              </p>
            </div>

            <Button type="button" disabled onClick={handleDownload}>
              Download
            </Button>
          </div>

          {/* Deactivate */}
          <div className="flex flex-wrap items-center gap-3 border-t py-3">
            <div className="hidden sm:flex p-2.5 items-center justify-center rounded-full bg-red-50 text-destructive dark:bg-red-950">
              <UserRoundX size={20} />
            </div>

            <div className="flex-1">
              <h3 className="text-sm font-semibold">
                Deactivate / Delete Account
              </h3>
              <p className="text-xs text-muted-foreground">
                Request to deactivate or delete your account.
              </p>
            </div>

            <Button
              variant="destructive"
              disabled
              className="ring-destructive ring-1"
            >
              Request
            </Button>
          </div>
        </SectionComponent>
      </div>
    </div>
  );
};

export default Page;

interface ISectionComponent {
  children: ReactNode;
  className?: string;
  headIcon: FC<LucideProps>;
  headTitle: string;
  headDescription: string;
}
const SectionComponent: FC<ISectionComponent> = ({
  children,
  className,
  headIcon: HeadIcon,
  headTitle,
  headDescription,
}) => {
  return (
    <section
      className={cn(
        "rounded-2xl border bg-card shadow-sm p-2.5 md:p-5 h-fit",
        className,
      )}
    >
      <div className="flex items-center gap-2.5 md:gap-4 pb-3">
        <HeadIcon className="text-accent size-8 md:size-9" />

        <div>
          <h2 className="md:text-lg font-bold">{headTitle}</h2>
          <p className="text-xs md:text-sm text-muted-foreground">
            {headDescription}
          </p>
        </div>
      </div>

      {children}
    </section>
  );
};

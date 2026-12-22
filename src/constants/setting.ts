import { FC } from "react";
import {
  Bell,
  Clock,
  LockKeyhole,
  LucideProps,
  Mail,
  MonitorSmartphone,
  Phone,
  ShieldCheck,
} from "lucide-react";

type SecurityPrivacyType = {
  title: string;
  description: string;
  icon: FC<LucideProps>;
  action: string;
  href: string;
};

export const securityPrivacy: SecurityPrivacyType[] = [
  {
    title: "Change Password",
    description: "Update your account password for better security.",
    icon: LockKeyhole,
    action: "Change",
    href: "/profile/settings/change-password",
  },
  {
    title: "Add Number",
    description: "Add a new phone number to your account.",
    icon: Phone,
    action: "Add",
    href: "/profile/settings",
  },
  {
    title: "Two-Factor Authentication",
    description: "Add an extra layer of security to your account.",
    icon: ShieldCheck,
    action: "Manage",
    href: "/profile/settings",
  },
  {
    title: "Active Sessions",
    description: "View and manage devices where you are logged in.",
    icon: MonitorSmartphone,
    action: "View",
    href: "/profile/settings",
  },
  {
    title: "Login Activity",
    description: "Check your recent login history.",
    icon: Clock,
    action: "View",
    href: "/profile/settings",
  },
];

export const notifications: SecurityPrivacyType[] = [
  {
    title: "Notification Preferences",
    description: "Control what kind of notifications you want to get.",
    icon: Bell,
    action: "Manage",
    href: "/profile/settings",
  },
  {
    title: "Email & SMS Preferences",
    description: "Manage email and SMS notifications.",
    icon: Mail,
    action: "Manage",
    href: "/profile/settings",
  },
];

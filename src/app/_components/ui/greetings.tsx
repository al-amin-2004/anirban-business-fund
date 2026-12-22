// Time base Greetings component
import { FC } from "react";

export const Greetings: FC = () => {
  const getGreeting = () => {
    const currentHour = new Date().getHours();
    if (currentHour < 12) {
      return "Good Morning";
    } else if (currentHour < 18) {
      return "Good Afternoon";
    } else if (currentHour < 22) {
      return "Good Evening";
    } else {
      return "Good Night";
    }
  };

  return <span className="font-medium">{getGreeting()} 👋</span>;
};

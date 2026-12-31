import { telegramBotHref } from "../lib/config";

type Props = {
  start?: string;
  children?: string;
  variant?: "gold" | "buy";
};

export function BuyLink({
  start,
  children = "Купить в Telegram-боте",
  variant = "buy",
}: Props) {
  return (
    <a
      className={variant === "gold" ? "btn btn-gold" : "btn btn-buy"}
      href={telegramBotHref(start)}
      rel="noopener noreferrer"
    >
      {children}
    </a>
  );
}

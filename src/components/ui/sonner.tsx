import { useTheme } from "next-themes";
import { Toaster as Sonner, toast } from "sonner";

type ToasterProps = React.ComponentProps<typeof Sonner>;

const Toaster = ({ ...props }: ToasterProps) => {
  const { theme = "system" } = useTheme();

  return (
    <Sonner
      theme={theme as ToasterProps["theme"]}
      className="toaster group"
      toastOptions={{
        classNames: {
          toast:
            "group toast group-[.toaster]:bg-almostwhite group-[.toaster]:text-green1 group-[.toaster]:border-green3 group-[.toaster]:shadow-lg",
          description: "group-[.toast]:text-green2",
          actionButton: "group-[.toast]:bg-green1 group-[.toast]:text-almostwhite",
          cancelButton: "group-[.toast]:bg-almostwhite group-[.toast]:text-green2",
        },
      }}
      {...props}
    />
  );
};

export { Toaster, toast };

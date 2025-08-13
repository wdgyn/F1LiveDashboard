
import { useTheme } from "next-themes";
import { Sun, Moon } from "lucide-react";

export function ModeToggleButton() {
    const { setTheme, resolvedTheme } = useTheme();

    return (
        <button
            onClick={() =>
                setTheme(resolvedTheme === "dark" ? "light" : "dark")
            }
        >
            {resolvedTheme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
        </button>
    );
}


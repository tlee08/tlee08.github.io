import { MantineProvider } from "@mantine/core";
import { useEffect } from "react";
import { useParams } from "react-router";
import { ThemeSwitcher } from "~/components/ThemeSwitcher";
import { useThemeStore } from "~/stores/theme";
import type { ThemeName } from "~/themes";
import { themes } from "~/themes";

function isTheme(value: string | undefined): value is ThemeName {
  return (
    value === "dark" ||
    value === "editorial" ||
    value === "bold" ||
    value === "experimental"
  );
}

export default function Home() {
  const params = useParams();
  const theme = useThemeStore((state) => state.theme);
  const setTheme = useThemeStore((state) => state.setTheme);

  const active: ThemeName = isTheme(params.theme) ? params.theme : theme;

  useEffect(() => {
    if (isTheme(params.theme)) setTheme(params.theme);
  }, [params.theme, setTheme]);

  const T = themes[active];

  return (
    <MantineProvider
      theme={T.theme}
      forceColorScheme={active === "editorial" ? "light" : "dark"}
      key={active}
    >
      <div className={`theme-${active}`}>
        <ThemeSwitcher current={active} />
        <T.Layout>
          <T.Home />
        </T.Layout>
      </div>
    </MantineProvider>
  );
}

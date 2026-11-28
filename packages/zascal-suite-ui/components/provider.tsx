import "@mantine/core/styles.css";
import "@mantine/dates/styles.css";
import {
  colorsTuple,
  createTheme,
  MantineProvider,
  virtualColor,
} from "@mantine/core";

const theme = createTheme({
  colors: {
    white: colorsTuple("#FFFFFF"),
    black: colorsTuple("#000000"),
    adaptive: virtualColor({
      name: "adaptive",
      dark: "white",
      light: "black",
    }),
    reverseAdaptive: virtualColor({
      name: "reverseAdaptive",
      dark: "black",
      light: "white",
    }),
  },
  autoContrast: true,
  primaryColor: "adaptive",
});

export function ZascalSuiteUIProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <MantineProvider theme={theme} forceColorScheme="dark">
      {children}
    </MantineProvider>
  );
}

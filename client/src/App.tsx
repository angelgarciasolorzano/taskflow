import { ThemeProvider } from "@/context";
import { HomeLayout } from "@/layouts";

function App() {
  return (
    <ThemeProvider defaultTheme="system" storageKey="vite-ui-theme">
      <div className="flex h-screen w-full justify-center">
        <HomeLayout />
      </div>
    </ThemeProvider>
  );
}

export default App;

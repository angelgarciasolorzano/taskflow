import { Header } from "@/components";
import { cn } from "@/lib";
import { Home } from "@/views";

function HomeLayout() {
  return (
    <div
      className={cn(
        "flex flex-col items-center w-full",
        "h-screen w-screen bg-neutral-950 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.3),rgba(255,255,255,0))]"
      )}
    >
      <Header />
      <Home />
    </div>
  );
}

export default HomeLayout;

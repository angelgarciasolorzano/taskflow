import { Header } from "@/components";

function HomeLayout() {
  return (
    <div className="flex flex-col items-center w-full">
      <Header />
      <div className="flex-1">
        Home
      </div>
    </div>
  )
}

export default HomeLayout;
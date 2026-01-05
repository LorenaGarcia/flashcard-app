import Link from "next/link";
import Logo from "@/public/assets/logo";

function Header() {
  return (
    <header className="w-full">
      <nav className="flex flex-row items-center justify-between">
        <Link href="/">
          <Logo style={{ cursor: "pointer" }} />
        </Link>

        <div className="border-color: var(--color-black) flex h-[52px] w-[245px] flex-row items-center justify-between rounded-[100px] border p-[4px] shadow-md shadow-black">
          <Link
            className="border-color: var(--color-black) flex h-full w-[50%] items-center justify-center rounded-[100px] border bg-yellow-500 font-bold"
            href="/perfil"
          >
            Study Mode
          </Link>
          <Link
            className="flex h-full w-[50%] items-center justify-center font-bold"
            href="/contacto"
          >
            All Cards
          </Link>
        </div>
      </nav>
    </header>
  );
}

export { Header };

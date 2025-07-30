function Header() {
  return (
    <header className="w-full p-2">
      <nav className="flex justify-between border rounded-xl py-2.5 px-6">
        <div>
          <span>TaskFlow</span>
        </div>

        <div className="flex gap-8">
          <button>
            Iniciar sesion
          </button>

          <button>
            Cerrar sesion
          </button>
        </div>
      </nav>
    </header>
  )
}

export default Header;
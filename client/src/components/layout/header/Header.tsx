import { headerItems } from "src/constants/headerItems";
import { Link, useNavigate } from "react-router";
import MobileMenu from "./MobileMenu";
import { searchStorage, cartStorage, menuStorage } from "src/stores/menuStore";
import clsx from "clsx";
import { CartMenu } from "./CartMenu";
import { UserIcon } from "src/components/icons/UserIcon";
import { useEffect, useRef, type KeyboardEvent } from "react";
import pluginLogo from "../../../assets/logos/largeLogo.svg"
import searchIcon from "../../../assets/icons/header/Search.svg"
import closeMenuIcon from "../../../assets/icons/header/CloseMenu.svg"
import headerMenuIcon from "../../../assets/icons/header/HeaderMenu.svg"
import shoppingCartIcon from "../../../assets/icons/header/ShoppingCart.svg"
import { Show, useUser } from "@clerk/react";

export default function Header() {
  const searchInputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  const { toggleCart } = cartStorage();
  const { openedMenu, toggleMenu, closeMenu } = menuStorage();
  const { searchInput, toggleSearchInput, outSearch } = searchStorage();
  const { user } = useUser();

  const handleSearch = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key !== "Enter" || event.nativeEvent.isComposing) return;

    event.preventDefault();
    const query = event.currentTarget.value.trim();
    if (!query) return;

    navigate(`/tienda?search=${encodeURIComponent(query)}`);
    outSearch();
  };

  useEffect(() => {
    if (searchInput) {
      searchInputRef.current?.focus();
    }
  }, [searchInput]);

  return (
    <>
      <header className="flex-between items-center border-b-2 border-black max-h-[15vh] relative overflow-x-clip px-4 sm:px-8 xl:px-15">
        <Link to="/">
          <img src={pluginLogo} alt="Logo icon" className="h-14 sm:h-16 xl:h-20"/>
        </Link>
        <nav className="hidden md:block">
          <ul className="flex gap-5 lg:gap-8 xl:gap-10">
            {headerItems.map((item, i) => (
              <li key={item.id} className="hover:scale-110 duration-100">
                <Link className="text-[#163461] hover:text-" to={item.to}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex-between gap-4 relative px-2.5">
          <div className="relative">
            <input
              ref={searchInputRef}
              name="search"
              type="search"
              placeholder="Buscar"
              aria-label="Buscar productos"
              onKeyDown={handleSearch}
              className={clsx(
                "fixed left-4 right-4 top-20 w-auto border-2 border-[#ccc] bg-white px-3 py-2 rounded-[50px] shadow-sm focus:outline-none focus:border-blue-500 focus:shadow-md duration-300 xl:absolute xl:top-1/2 xl:w-56",
                searchInput
                  ? "z-50 translate-x-0 translate-y-0 opacity-100 xl:z-auto xl:left-auto xl:right-full xl:mr-3 xl:-translate-y-1/2"
                  : "-z-10 -translate-y-full opacity-0 pointer-events-none xl:left-0 xl:right-auto xl:mr-0 xl:-translate-y-1/2"
              )}
            />
            <button
              type="button"
              className="header-button z-10"
              onClick={toggleSearchInput}
              aria-label={searchInput ? "Buscar productos" : "Abrir búsqueda"}
            >
              <img src={searchIcon} alt="" />
            </button>
          </div>
          <button className="header-button relative" onClick={toggleCart}>
            <img src={shoppingCartIcon} alt="Shopping cart icon" />
          </button>
          <Show when="signed-in">
            <Link
              to="/perfil"
              className="header-button flex items-center text-[#163461]"
              aria-label={user?.username ? `Perfil de ${user.username}` : "Perfil"}
              title={user?.username ?? "Perfil"}
            >
              <UserIcon className="h-6 w-6 text-[#1E1E1E]" />
            </Link>
          </Show>
          {openedMenu ? (
            <button
              className=" block md:hidden header-button z-100"
              onClick={closeMenu}
            >
              <img
                src={closeMenuIcon}
                alt="CloseMenuIcon"
                className="w-6 h-6"
              />
            </button>
          ) : (
            <button
              className="block md:hidden header-button z-10"
              onClick={toggleMenu}
            >
              <img src={headerMenuIcon} alt="MenuIcon" />
            </button>
          )}
        </div>
        <CartMenu />
        
      </header>
      <MobileMenu />
    </>
  );
}

export default function BurgerButton({ isOpen }) {
  return (
    <button
      type="button"
      aria-label={isOpen ? 'Закрыть меню' : 'Открыть меню'}
      className="flex lg:hidden hamburger-lines cursor-pointer"
    >
      <span
        className={`line transition-transform duration-200 ${
          isOpen ? 'rotate-45 translate-y-[8.5px]' : 'origin-[0%_0%]'
        }`}
      ></span>
      <span
        className={`line transition-opacity duration-200 ${
          isOpen ? 'opacity-0' : 'opacity-100'
        }`}
      ></span>
      <span
        className={`line transition-transform duration-200 ${
          isOpen ? '-rotate-45 -translate-y-[8.5px]' : 'origin-[0%_100%]'
        }`}
      ></span>
    </button>
  );
}

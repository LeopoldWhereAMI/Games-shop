import { Logo } from '../../ui/Logo/Logo';

export const Footer = () => {
  return (
    <footer className="border-t border-black bg-blue-950 p-7">
      <div className="grid place-items-center text-white">
        <Logo />
        <div className="mt-8 text-center text-sm text-white/80">
          © 2025 Games-Shop. Все права защищены.
        </div>
      </div>
    </footer>
  );
};

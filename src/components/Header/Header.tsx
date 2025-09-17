import Logo from "../Logo/Logo";
import UserMenu from "../UserMenu/UserMenu";

export const Header = () => {
  const isLoggedIn = true;

  return (
    <header>
      <Logo />
      {isLoggedIn ? (
        <UserMenu />
      ) : (
        <>
          <a href="#">Login</a>
          <a href="#">Register</a>
        </>
      )}
    </header>
  );
};

export default Header;

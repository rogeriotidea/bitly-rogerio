import logo from "../assets/logo.png";

export default function Logo() {
  return (
    <header className="p-4">
      <img src={logo} alt="brev.ly logo" className="pl-2 h-6" />
    </header>
  );
}

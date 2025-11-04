import logo from '../assets/investment-calculator-logo.png';

export default function Header() {
  return (
    <header id="header">
      <img src={logo} alt="bag of money image" />
      <h1>Invesment Calculator</h1>
    </header>
  );
}

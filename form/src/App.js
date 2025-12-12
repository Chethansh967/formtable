import logo from './logo.svg';
import './App.css';
import DemoForm from './component/DemoForm';
import LoginForm from './loginform/LoginForm';
import RegisterForm from './registerform/RegisterForm';

function App() {
  return (
    <div className="App">
      <LoginForm/>
      <RegisterForm/>
    </div>
  );
}

export default App;

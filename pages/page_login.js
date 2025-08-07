import { By } from 'selenium-webdriver';

class LoginPage {
  static usernameInput = By.css('[data-test="username"]');
  static passwordInput = By.xpath('//*[@data-test="password"]');
  static loginButton = By.className('submit-button btn_action');
  
}

export default LoginPage;
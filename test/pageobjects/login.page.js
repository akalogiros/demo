import { $ } from '@wdio/globals'
import Page from './page.js';

class LoginPage extends Page {

    get inputUsername () {
        return $('#username'); 
    }

    get inputPassword () {
        return $('#password');
    }

    get btnSubmit () {
        return $('#submit');
    }

    async login (username, password) {
        await this.inputUsername.setValue(username);
        await this.inputPassword.setValue(password);
        await this.btnSubmit.click();
    }

    open () {
        return super.open('/practice-test-login/');
    }

    
}

export default new LoginPage();

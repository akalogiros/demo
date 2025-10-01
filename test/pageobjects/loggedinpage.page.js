import { $ } from '@wdio/globals'
import Page from './page.js';


class LoggedInPage extends Page {

    get loginSuccessMessage () {
        return $('#loop-container > div > article > div.post-header > h1');
    }

     async verifyLoginMessage() {
       (await expect(this.loginSuccessMessage).toHaveText('Logged In Successfully'))
    }
}

export default new LoggedInPage();

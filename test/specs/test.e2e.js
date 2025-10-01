import { expect } from '@wdio/globals'
import LoginPage from '../pageobjects/login.page.js'
import LoggedInPage from '../pageobjects/loggedinpage.page.js'

describe('My Login application', () => {
    it('should login to  practicetestautomation.com and verify the login text', async () => {
        await LoginPage.open()
        await LoginPage.login(process.env.USERNAME, process.env.PASSWORD)
        await LoggedInPage.verifyLoginMessage();
    })
})

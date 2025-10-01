import { browser } from '@wdio/globals'
export default class Page {

    open (path) {
        return browser.url(`https://practicetestautomation.com//${path}`)
    }
}

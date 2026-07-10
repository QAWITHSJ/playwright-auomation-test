import {test,Locator, Page, expect} from '@playwright/test'
import { Default_MediumTimeOut } from "../utils/helpers";

export class DeleteCustomerPage{

    readonly page:Page
    readonly deleteCustomerMenuItem : Locator
    readonly customerIdInput : Locator
    readonly accountSubmitBtn : Locator
    

    constructor(page:Page){

        this.page=page
        this.deleteCustomerMenuItem = page.getByRole('link',{name:'Delete Customer', exact:true})
        this.customerIdInput = page.locator("input[name='cusid']")
        this.accountSubmitBtn = page.locator("[name='AccSubmit']")

    }

    async navigateToDeleteCustomerPage(){
        await expect(this.deleteCustomerMenuItem).toBeEnabled({timeout:Default_MediumTimeOut})
        await this.deleteCustomerMenuItem.click()
    }
    async enterCustomerIdInput(customerIdInput:string){
        await this.customerIdInput.fill(customerIdInput,{timeout:Default_MediumTimeOut})
    }
    async clickOnAccountSubmit(){
        await this.page.waitForTimeout(2000)
         await this.accountSubmitBtn.click({timeout:Default_MediumTimeOut})
    }

    async handleAlertWithAccept(){
        this.page.once('dialog', async dialog=>{
            console.log(dialog.message())
            await dialog.accept()
        })
    }

        async handleAlertWithAcceptForDelete(){
        this.page.on('dialog', async dialog=>{
            console.log(dialog.message())
            await dialog.accept()
        })
    }


    
}
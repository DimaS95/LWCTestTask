import { LightningElement } from 'lwc';
import { NavigationMixin } from "lightning/navigation";

export default class CreateAccountButton extends NavigationMixin(LightningElement) {
    createAccount() {
        this[NavigationMixin.Navigate]({
            type: "standard__objectPage",
            attributes: {
                objectApiName: "Account",
                actionName: "new"
            }
        });
    }
}
import { LightningElement, api } from 'lwc';

export default class AppWrapper extends LightningElement {
    @api recordId; 
    get userId() {
        return this.recordId;
    }
}

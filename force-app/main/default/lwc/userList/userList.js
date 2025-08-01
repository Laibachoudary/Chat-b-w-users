import { LightningElement, api, wire, track } from 'lwc';
import { getListUi } from 'lightning/uiListApi';
import USER_OBJECT from '@salesforce/schema/User';
import pubsub from 'c/pubsub';
export default class userList extends LightningElement {
    @api recordId; 
    @track users = [];

    @wire(getListUi, {
        objectApiName: USER_OBJECT,
        listViewApiName: 'AllUsers',
        pageSize: 50
    })
    wiredUsers({ error, data }) {
        if (data) {
            this.users = data.records.records
                .filter(record => record.id !== this.recordId) 
                .map(record => ({
                    Id: record.id,
                    Name: record.fields.Name.value
                }));
        } else if (error) {
            console.error('Error fetching users:', error);
        }
    }
    handleMsg(event){
        const userId = event.target.dataset.userId;
        const userName = event.target.dataset.userName;
        pubsub.publish('userSelected', { userId, userName });
    }
}

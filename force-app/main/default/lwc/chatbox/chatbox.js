import { LightningElement, track, api } from 'lwc';
import pubsub from 'c/pubsub';
import SaveMsg from '@salesforce/apex/MessageController.SaveMsg';
import getMessages from '@salesforce/apex/MessageController.getMessages';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
import { subscribeToChat } from 'c/chatSubscriber';

export default class Chatbox extends LightningElement {
    @api currentUserId;
    @track selectedUser;
    @track messages = [];
    @track messageInput = '';
    channelName = '/event/Chat_Event__e';

    connectedCallback() {
        pubsub.subscribe('userSelected', this.loadChat.bind(this));
        subscribeToChat(this.channelName, this.handleIncomingEvent.bind(this));
    }

    get chatTitle() {
        return this.selectedUser ? `Chat with ${this.selectedUser.userName}` : 'Chat';
    }

    loadChat(user) {
        this.selectedUser = user;
        if (!user || !user.userId) return;

        getMessages({ user1: this.currentUserId, user2: user.userId })
            .then(data => {
                this.messages = data.map(msg => {
                    let senderId = typeof msg.Sender__c === 'object' && msg.Sender__c.Id ? msg.Sender__c.Id : msg.Sender__c;
                    return {
                        id: msg.Id,
                        text: msg.Text__c,
                        sender: senderId,
                        cssClass: senderId === this.currentUserId ? 'slds-text-align_right' : 'slds-text-align_left'
                    };
                });
                this.scrollToBottom();
            })
            .catch(error => {
                this.showToast('Error loading messages', error.body.message, 'error');
            });
    }

    handleInputChange(event) {
        this.messageInput = event.target.value;
    }

    handleKeyPress(event) {
        if (event.key === 'Enter') {
            this.sendMessage();
        }
    }
    handleIncomingEvent(payload) {
    console.log('Platform Event received:', payload);
    if (
        payload.SenderId__c === this.selectedUser.userId ||
        payload.ReceiverId__c === this.selectedUser.userId
    ) {
        console.log('Reloading chat...');
        this.loadChat(this.selectedUser);
    }
}

    sendMessage() {
        if (this.messageInput.trim() === '' || !this.selectedUser) return;

        SaveMsg({
            Text: this.messageInput,
            Sender: this.currentUserId,
            Receiver: this.selectedUser.userId
        })
            .then(() => {
                this.messageInput = '';
                
            })
            .catch(error => {
                this.showToast('Error sending message', error.body.message, 'error');
            });
    }

    scrollToBottom() {
        setTimeout(() => {
            const container = this.template.querySelector('div[style*="overflow-y"]');
            if (container) {
                container.scrollTop = container.scrollHeight;
            }
        }, 0);
    }

    showToast(title, message, variant) {
        this.dispatchEvent(new ShowToastEvent({
            title,
            message,
            variant
        }));
    }
}

# Salesforce DX Project: 

creating a real-time internal chat system in Salesforce using Lightning Web Components (LWC), a custom Message__c object to store chat data (Sender, Receiver, Text), and Apex methods for saving and retrieving messages. For real-time updates, we used Platform Events (Chat_Event__e) and subscribed to them using the EMP API (lightning/empApi) in LWC. Additionally, we used a custom pub-sub mechanism for component communication (like selecting users). Messages are shown instantly on both sender and receiver sides without refreshing, and they are also saved in Salesforce for record-keeping.

## note: There’s still some issue—if you have to resolve it, then let me know too. 🙂

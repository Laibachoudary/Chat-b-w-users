public with sharing class MessageController {
    @AuraEnabled
    public static void SaveMsg(String Text, String Sender, String Receiver){
        Message__c msg = new Message__c();
        msg.Sender__c = Sender;
        msg.Text__c = Text;
        msg.Receiver__c = Receiver;
        insert msg;
        Chat_Event__e chatEvent = new Chat_Event__e(
        Text__c = Text,
        Sender__c = Sender,
        Receiver__c = Receiver
    );
    EventBus.publish(chatEvent);
   }
    @AuraEnabled
    public static List<Message__c> getMessages(String u1, String u2) {
        return [
            SELECT Id, Sender__c, Receiver__c, Text__c, CreatedDate
            FROM Message__c
            WHERE 
                (Sender__c = :u1 AND Receiver__c = :u2) OR (Sender__c = :u2 AND Receiver__c = :u1)
            ORDER BY CreatedDate ASC
        ];
    }
}
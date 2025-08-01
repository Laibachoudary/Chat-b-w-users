trigger FireChatEvent on Message__c (before insert) {
    List<Chat_Event__e> events = new List<Chat_Event__e>();
    
    for (Message__c msg : Trigger.new) {
        Chat_Event__e evt = new Chat_Event__e(
            Text__c = msg.Text__c,
            SenderId__c = msg.Sender__c,
            ReceiverId__c = msg.Receiver__c
        );
        events.add(evt);
    }

    if (!events.isEmpty()) {
        EventBus.publish(events);
    }
}
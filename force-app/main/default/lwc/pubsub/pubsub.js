const events={};
const pubsub={
    subscribe(eventName, callback){
        if(!events[eventName]){
            events[eventName] =[];
        }
        events[eventName].push(callback);
    },
    publish(eventName, payload){
        if(events[eventName]){
            events[eventName].forEach(callback=>callback(payload));
        }

    }
}
export default pubsub;
import { subscribe, onError } from 'lightning/empApi';

let subscription = null;

export function subscribeToChat(channel, callback) {
    if (subscription) return;

    const messageCallback = function (response) {
        callback(response.data.payload);
    };

    subscribe(channel, -1, messageCallback).then((response) => {
        subscription = response;
        console.log('Subscribed to channel:', channel);
    });

    onError((error) => {
        console.error('EMP API Error:', JSON.stringify(error));
    });
}

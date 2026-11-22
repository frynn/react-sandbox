export class EventEmitter {
    constructor(){};
    private listeners: Map<string, any> = new Map();

    on(eventName: string, callback: any){
        if(!this.listeners.has(eventName)){
            this.listeners.set(eventName, new Set());
        }
        this.listeners.get(eventName).add(callback);
        return () => this.off(eventName, callback); // тут не совсем понимаю, что значит снаружи легко отписываться
    };

    off(eventName: string, callback: any){
        if(this.listeners.has(eventName)){
            this.listeners. get(eventName).delete(callback);
        }
    };

    emit(eventName: string, payload: any){
        if(this.listeners.has(eventName)){
            this.listeners.get(eventName).forEach((cb: any) => cb(payload)) 
        }
    };

    once(eventName: string, callback: any){
        const onceWrapper = (payload: any) => {
            callback(payload);
            this.off(eventName, onceWrapper)
        }
        return this.on(eventName, onceWrapper);
    };
}
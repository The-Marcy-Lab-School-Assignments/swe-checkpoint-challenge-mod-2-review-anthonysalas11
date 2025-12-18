// Problem 1: Inheritance and Polymorphism - Notification System
// Implement your Notification, EmailNotification, and PushNotification classes below

class Notification {

    constructor(recipient, message, newDate) {
        this.recipient = recipient
        this.message = message
        this.newDate = newDate
    }


    send() {
        return `sending notification to ${recipient}: ${message}`
    }
    

    getFormattedTimestamp() {
        return this.newDate
    }

}

class EmailNotification {
    class subject extends Notification()


}

class PushNotification {

}

const test = () => {

}

module.exports = { Notification, EmailNotification, PushNotification };

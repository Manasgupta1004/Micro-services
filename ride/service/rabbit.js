import amqplib from 'amqplib';


let connection, channel;

export const connect = async () => {
    try {
        connection = await amqplib.connect(process.env.RABBITMQ_URI);
        channel = await connection.createChannel();
        console.log('Connected to RabbitMQ');
    } catch (error) {
        console.log('Error connecting to RabbitMQ:', error);
    }
}

export const subscribeToQueue = async (queueName, callback) => {
    try {
        if (!channel) {
            await connect();
        }
        await channel.assertQueue(queueName)
        channel.consume(queueName, (message) => {
            callback(message.content.toString())
            channel.ack(message)
        })
    } catch (error) {
        console.log('Error subscribing to queue:', error);
    }
}

export const publishToQueue = async (queueName, message) => {
    try {
        if (!channel) {
            await connect();
        }
        await channel.assertQueue(queueName);
        channel.sendToQueue(queueName, Buffer.from(message));
    } catch (error) {
        console.log('Error publishing to queue:', error);
    }
}



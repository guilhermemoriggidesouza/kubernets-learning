import amqp from 'amqplib'
let channel;

export async function publish(queue, job) {
    console.log('sending queue', job.number)
    const channel = getChannel();
    await channel.assertQueue(queue, { durable: true });
    const payload = Buffer.from(JSON.stringify(job));
    channel.sendToQueue(queue, payload, { persistent: true });
}

export async function startConsumer(queue, callback) {
    const channel = getChannel();
    await channel.assertQueue(queue, { durable: true });
    channel.consume(queue, callback);

    console.log("Consumer rodando...");
}

export async function connectRabbit() {
    const conn = await amqp.connect("amqp://localhost");
    channel = await conn.createChannel();
    return channel;
}

export function getChannel() {
    if (!channel) throw new Error("RabbitMQ não conectado");
    return channel;
}
export function getConnection() {
    conn
}
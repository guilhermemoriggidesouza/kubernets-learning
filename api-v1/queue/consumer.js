import { process } from "../infra/bagulhoLokoEProcessoLento.js";
import { connectRabbit, getChannel, startConsumer } from "../infra/queue.js";

const HandlerProcessoLento = async (msg) => {
    if (!msg) return;
    const channel = getChannel()
    try {
        const payload = JSON.parse(msg.content.toString());
        console.log("Processando:", payload);
        process()
        console.log("processed")
        channel.ack(msg);
    } catch (err) {
        console.error(err);
        channel.nack(msg, false, false); // descarta
    }
}

await connectRabbit()
await startConsumer("processo-lento", HandlerProcessoLento)

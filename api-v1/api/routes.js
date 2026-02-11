import { v4 } from 'uuid'
import { process } from '../infra/bagulhoLokoEProcessoLento.js';
import { runWorker } from '../infra/worker.js';
import { publish } from '../infra/queue.js';

const MAGIC_NUMBER_OR_ARRAY_OR_ANYTHING = 2500000
const THRESHOLD_BATCH_VALUE = 500

const createRoutes = (app) => {

    // Problema: quando disparamos varias vezes o processo (exemplo: 200) o /process processa tudo na mainThread,
    // isso faz com que trave a aplicação, e a rota /health não retorna até terminar o processamento
    app.post('/process', (req, res) => {
        const processId = v4();
        for (let i = 0; i < MAGIC_NUMBER_OR_ARRAY_OR_ANYTHING; i++) {
            process()
        }
        res.json({ processId, data: "finished" });
    });

    //Solucão 2: aqui rodamos um worker, criando outro processo do node, que terá um event loop proprio
    //Problema: aumenta o consumo de memória e processamento, pois cria um worker por request, oque não escala nem um pouco bem
    app.post('/process/worker', async (req, res) => {
        const processId = v4();
        const response = await runWorker("../workers/worker_1.js", { times: MAGIC_NUMBER_OR_ARRAY_OR_ANYTHING })
        res.json({ processId, data: response });
    });

    //Solução 3: aqui rodamos os processos em sistemas distribuidos, separando o processamento em um consumer 
    //Problema: solução de arquitetura complexa e não temos a resposta em tempo real, precisa de um pooling, socket ou algum domain event posteriormente
    app.post('/process/produce', async (req, res) => {
        const processId = v4();
        const batchedData = MAGIC_NUMBER_OR_ARRAY_OR_ANYTHING / THRESHOLD_BATCH_VALUE
        console.log(batchedData)
        for (let i = 0; i < batchedData; i++) {
            await publish('processo-lento', { processId, number: i, quantity: THRESHOLD_BATCH_VALUE }).catch(error => console.log('error', error))
        }

        res.json({ processId, data: "processing" });
    });

    app.get('/health', async (req, res) => {
        res.json({ ok: "ok" });
    });
}

export default createRoutes
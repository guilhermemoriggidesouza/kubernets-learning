import { parentPort } from "worker_threads";
import { process } from "../infra/bagulhoLokoEProcessoLento";

process()

parentPort.postMessage(
    "finished"
);
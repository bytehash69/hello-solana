import * as anchor from "@coral-xyz/anchor"
import { PublicKey } from "@solana/web3.js"
import { startAnchor } from "solana-bankrun"
import { HelloSolana } from "../target/types/hello_solana";
import { BankrunProvider } from "anchor-bankrun";

const IDL = require('../target/idl/hello_solana.json');
const PROGRAM_ID = new PublicKey(IDL.address)

describe('hello-solana', () => {
    let provider: BankrunProvider;
    let program: anchor.Program;

    before(async () => {
        const context = await startAnchor('', [
            { 
                name: 'hello_solana', 
                programId: PROGRAM_ID
            }
        ], []);
        provider = new BankrunProvider(context);
        anchor.setProvider(provider);
        program = anchor.workspace.hello_solana;
    });

    it('Says hello from Byte', async () => {
        const tx = await program.methods.hello().rpc();
        console.log("Your transaction signature", tx);
    });
});
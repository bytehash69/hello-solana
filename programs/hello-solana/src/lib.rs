use anchor_lang::prelude::*;

declare_id!("AyEfcdKogqg96RPNczniBCtYLSYk7unuJCcUJFYj6oXS");

#[program]
pub mod hello_solana {
    use super::*;

    pub fn hello(ctx: Context<Hello>) -> Result<()> {
        msg!("Hello, Solana from Byte!");

        msg!("Greetings from program: {:?}", ctx.program_id);
        Ok(())
    }
}

#[derive(Accounts)]
pub struct Hello {}
